import OBR, { type Item } from "@owlbear-rodeo/sdk";
import { CHAVE_INICIATIVA, CHAVE_RECURSOS } from "./constantes";
import {
  concluirTurno, normalizarCombate, prepararParticipantes, serializarCombate,
  voltarTurno, type Combate, type Grupo, type ModoConcluir, type QuemComanda,
} from "./iniciativa";
import { PADRAO, normalizar, restaurarFolego, type Recursos } from "./recursos";

/**
 * Armazenamento da iniciativa: metadados da CENA, como string JSON
 * atômica (setMetadata faz merge profundo; string evita estado meio
 * atualizado). Toda escrita relê o estado mais novo, valida a transição
 * sobre ele e incrementa a revisão — cliques quase simultâneos de
 * mestre/jogador não se sobrescrevem com cópia velha do desenho.
 */

export async function lerCombate(): Promise<Combate> {
  const metadados = await OBR.scene.getMetadata();
  return normalizarCombate(metadados[CHAVE_INICIATIVA]);
}

/**
 * Aplica a mutação sobre o estado relido. Retorna o novo estado, ou
 * null se a transição era inválida/sem efeito (nada é gravado).
 */
export async function atualizarCombate(
  mutacao: (atual: Combate) => Combate | null,
): Promise<Combate | null> {
  const atual = await lerCombate();
  const novo = mutacao(atual);
  if (!novo) return null;
  const gravado: Combate = { ...novo, revisao: atual.revisao + 1 };
  if (serializarCombate({ ...gravado, revisao: atual.revisao }) === serializarCombate(atual)) {
    return null;
  }
  await OBR.scene.setMetadata({ [CHAVE_INICIATIVA]: serializarCombate(gravado) });
  return gravado;
}

export async function quemAtual(): Promise<QuemComanda> {
  return { id: await OBR.player.getId(), papel: await OBR.player.getRole() };
}

/** Dono do token = quem detém a ficha (donoId dos recursos). Sem perguntar. */
export function donoIdDoToken(token: Item | undefined): string | null {
  if (!token) return null;
  const bruto = token.metadata[CHAVE_RECURSOS] as Partial<Recursos> | undefined;
  return bruto ? normalizar(bruto).donoId : null;
}

export async function tokensDaCena(): Promise<Map<string, Item>> {
  const itens = await OBR.scene.items.getItems<Item>(
    (item) => item.layer === "CHARACTER",
  );
  return new Map(itens.map((i) => [i.id, i]));
}

export function recursosDoToken(token: Item | undefined): Recursos | null {
  const bruto = token?.metadata[CHAVE_RECURSOS] as Partial<Recursos> | undefined;
  return bruto ? normalizar(bruto) : null;
}

async function gravarRecursos(tokenId: string, mutacao: (r: Recursos) => Recursos) {
  await OBR.scene.items.updateItems<Item>([tokenId], (itens) => {
    for (const item of itens) {
      const atual = normalizar(
        item.metadata[CHAVE_RECURSOS] as Partial<Recursos> | undefined);
      item.metadata[CHAVE_RECURSOS] = mutacao(atual);
    }
  });
}

/**
 * Concluir turno + fôlego de combate: PA/PAr de quem acabou de agir
 * voltam cheios imediatamente, passe ou perca a iniciativa. A virada
 * de rodada NÃO renova ninguém — só o fim do turno do próprio
 * personagem. O valor de antes vai na foto, para o voltar desfazer.
 */
export async function concluirComFolego(
  tokenId: string, modo: ModoConcluir, nome = "Token",
): Promise<Combate | null> {
  const [token] = await OBR.scene.items.getItems<Item>([tokenId]);
  const antes = recursosDoToken(token) ?? { ...PADRAO };
  const novo = await atualizarCombate((atual) => concluirTurno(
    atual, tokenId, modo, nome, { tokenId, pa: antes.pa, par: antes.par }));
  if (!novo) return null;
  await gravarRecursos(tokenId, restaurarFolego).catch(() => undefined);
  return novo;
}

/** Voltar turno desfaz a transição e o fôlego que ela recuperou. */
export async function voltarComFolego(): Promise<Combate | null> {
  const atual = await lerCombate();
  const folego = atual.pilha[atual.pilha.length - 1]?.folegoAntes;
  const novo = await atualizarCombate(voltarTurno);
  if (!novo) return null;
  if (folego) {
    await gravarRecursos(folego.tokenId,
      (r) => normalizar({ ...r, pa: folego.pa, par: folego.par }))
      .catch(() => undefined);
  }
  return novo;
}

/**
 * Botão Preparar (mestre): puxa todos os tokens CHARACTER da cena —
 * inclusive ocultos —, do mestre para Ameaças e dos jogadores para
 * Aliados, e garante recursos em todos (padrão 15/8/2/1 ou o que a
 * ficha futura registrar na mesma fonte). Dono sem dono vira o jogador
 * criador (dono do token = quem detém a ficha). Valores existentes
 * são preservados; mover de grupo depois continua possível.
 */
export async function prepararCena(): Promise<Combate | null> {
  const [tokens, jogadores, quem] = await Promise.all([
    tokensDaCena(), OBR.party.getPlayers().catch(() => []), quemAtual(),
  ]);
  const mestres = new Set(jogadores.filter((j) => j.role === "GM").map((j) => j.id));
  if (quem.papel === "GM") mestres.add(quem.id);
  const conhecidos = new Set(jogadores.map((j) => j.id));
  const entradas: { tokenId: string; grupo: Grupo }[] = [];
  const donos = new Map<string, string>();
  for (const token of tokens.values()) {
    const dono = donoIdDoToken(token);
    const criador = token.createdUserId;
    const grupo: Grupo = dono && !mestres.has(dono)
      ? "aliados"
      : mestres.has(criador)
        ? "ameacas"
        : conhecidos.has(criador)
          ? "aliados"
          : "ameacas";
    entradas.push({ tokenId: token.id, grupo });
    if (!dono && grupo === "aliados" && conhecidos.has(criador)) {
      donos.set(token.id, criador);
    }
  }
  if (!entradas.length) return null;
  await OBR.scene.items.updateItems<Item>(
    entradas.map((e) => e.tokenId), (itens) => {
      for (const item of itens) {
        const atual = recursosDoToken(item);
        if (!atual) {
          item.metadata[CHAVE_RECURSOS] = { ...PADRAO, donoId: donos.get(item.id) ?? null };
        } else if (!atual.donoId && donos.has(item.id)) {
          item.metadata[CHAVE_RECURSOS] = { ...atual, donoId: donos.get(item.id)! };
        }
      }
    });
  return atualizarCombate((atual) => prepararParticipantes(atual, entradas));
}
