import OBR, { type Item } from "@owlbear-rodeo/sdk";
import { CHAVE_FICHA, CHAVE_INICIATIVA, CHAVE_RECURSOS } from "./constantes";
import {
  compactarFicha, normalizarFicha, novoId, podeAcessarFicha,
  prepararFichaParaGravar, tipoFichaCru, type Ficha,
} from "./ficha";
import {
  concluirTurno, normalizarCombate, novoIdLog, prepararParticipantes, serializarCombate,
  voltarTurno, type Combate, type FolegoAntes, type Grupo, type ModoConcluir,
  type QuemComanda,
} from "./iniciativa";
import {
  PADRAO, normalizar, podeEditar, recursosDosMetadados, restaurarFolego,
  type Recursos,
} from "./recursos";

/**
 * Armazenamento da iniciativa: metadados da CENA, como string JSON
 * atômica (setMetadata faz merge profundo; string evita estado meio
 * atualizado). Toda escrita relê o estado mais novo, valida a transição
 * sobre ele e incrementa a revisão — cliques quase simultâneos não se
 * sobrescrevem com cópia velha do desenho. A fila abaixo serializa as
 * escritas deste cliente/contexto; entre clientes diferentes não há
 * compare-and-swap no SDK, então a revisão detecta regressão, mas não
 * torna a escrita distribuída atômica (risco documentado no README).
 */

export async function lerCombate(): Promise<Combate> {
  const metadados = await OBR.scene.getMetadata();
  const combate = normalizarCombate(metadados[CHAVE_INICIATIVA]);
  // Log é desta mesa: estado herdado/copiado de outra mesa (ou legado
  // sem mesa) não mostra entradas anteriores. A primeira escrita nesta
  // mesa grava o vínculo; até lá, a leitura já devolve o log limpo.
  if (combate.logMesaId !== OBR.room.id) {
    return { ...combate, logMesaId: OBR.room.id, logSessaoId: novoIdLog(), historico: [] };
  }
  return combate;
}

/**
 * Aplica a mutação sobre o estado relido. Retorna o novo estado, ou
 * null se a transição era inválida/sem efeito (nada é gravado).
 */
let filaEscritaCombate: Promise<void> = Promise.resolve();

export function atualizarCombate(
  mutacao: (atual: Combate) => Combate | null,
): Promise<Combate | null> {
  const execucao = filaEscritaCombate.then(async () => {
    const atual = await lerCombate();
    const novo = mutacao(atual);
    if (!novo) return null;
    // Serializa o novo uma vez (varredura P9): compara com o atual
    // na mesma revisão e grava trocando só o número da revisão na
    // string (a chave "revisao" sem escape só existe uma vez no
    // JSON; texto de log viria escapado). Antes eram 3 serializações.
    const serializadoNovo = serializarCombate(
      { ...novo, revisao: atual.revisao });
    if (serializadoNovo === serializarCombate(atual)) return null;
    const gravado: Combate = { ...novo, revisao: atual.revisao + 1 };
    const paraGravar = serializadoNovo.replace(
      `"revisao":${atual.revisao}`, `"revisao":${gravado.revisao}`);
    await OBR.scene.setMetadata({ [CHAVE_INICIATIVA]:
      paraGravar !== serializadoNovo
        ? paraGravar : serializarCombate(gravado) });
    return gravado;
  });
  // Uma falha não pode travar as próximas escritas deste contexto.
  filaEscritaCombate = execucao.then(() => undefined, () => undefined);
  return execucao;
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
  // Character ou item com recursos: participante que mudou de camada
  // continua nomeado/recuperável no painel até voltar a Character.
  const itens = await OBR.scene.items.getItems<Item>(
    (item) => item.layer === "CHARACTER" || !!item.metadata[CHAVE_RECURSOS],
  );
  return new Map(itens.map((i) => [i.id, i]));
}

export function recursosDoToken(token: Item | undefined): Recursos | null {
  return recursosDosMetadados(token?.metadata, CHAVE_RECURSOS);
}

/**
 * Edição de recursos do token: mesma fonte da ficha/barrinhas,
 * mutação sobre o estado relido na escrita e permissão revalidada
 * sobre ele (mestre todos; jogador só o próprio token visível e
 * que não seja Ameaça — revisão P0 1/5). Retorna false se recusada.
 */
export async function editarRecursosToken(
  tokenId: string,
  mutacao: (r: Recursos) => Recursos,
  quem: QuemComanda,
): Promise<boolean> {
  let aplicado = false;
  await OBR.scene.items.updateItems<Item>([tokenId], (itens) => {
    for (const item of itens) {
      const atual = normalizar(
        item.metadata[CHAVE_RECURSOS] as Partial<Recursos> | undefined);
      if (!podeEditar(atual, quem)) return;
      if (quem.papel !== "GM"
          && (!item.visible
            || tipoFichaCru(item.metadata[CHAVE_FICHA]) === "ameaca")) return;
      item.metadata[CHAVE_RECURSOS] = normalizar(mutacao(atual));
      aplicado = true;
    }
  });
  return aplicado;
}

export function fichaDoToken(token: Item | undefined): Ficha | null {
  return token ? normalizarFicha(token.metadata[CHAVE_FICHA]) : null;
}

/**
 * Escrita da ficha (Etapa 3): relê token/ficha/recursos na hora de
 * gravar, revalida permissão sobre o estado relido e grava ficha e
 * recursos na MESMA atualização do item — subida de N não deixa
 * ficha nova com recursos velhos. Mutação retorna null = recusa.
 */
export async function editarFichaToken(
  tokenId: string,
  mutacao: (ficha: Ficha | null, recursos: Recursos) =>
    { ficha: Ficha; recursos?: Recursos; nome?: string } | null,
  quem: QuemComanda,
): Promise<{ ok: boolean; truncou: boolean }> {
  let aplicado = false;
  let truncou = false;
  await OBR.scene.items.updateItems<Item>([tokenId], (itens) => {
    for (const item of itens) {
      const recursos = normalizar(
        item.metadata[CHAVE_RECURSOS] as Partial<Recursos> | undefined);
      const fichaAtual = normalizarFicha(item.metadata[CHAVE_FICHA]);
      if (!podeAcessarFicha(item, recursos.donoId, quem,
        fichaAtual?.tipo ?? null)) return;
      const resultado = mutacao(fichaAtual, recursos);
      if (!resultado) return;
      // Identidade da ficha (v0.10.0): nasce com id e o token onde
      // nasceu gravados — é o que permite detectar a cópia feita
      // pelo duplicar nativo e distinguir original de duplicata.
      if (!resultado.ficha.id) resultado.ficha.id = novoId("ficha");
      if (!resultado.ficha.tokenId) resultado.ficha.tokenId = item.id;
      // Teto na escrita (P1 19): normaliza/trunca antes de gravar;
      // compacta (P9): leitura normaliza e repõe padrões.
      const preparada = prepararFichaParaGravar(resultado.ficha);
      if (!preparada) return;
      truncou = preparada.truncou;
      item.metadata[CHAVE_FICHA] = compactarFicha(preparada.ficha);
      if (resultado.recursos) {
        item.metadata[CHAVE_RECURSOS] = normalizar(resultado.recursos);
      } else if (!item.metadata[CHAVE_RECURSOS]) {
        item.metadata[CHAVE_RECURSOS] = recursos;
      }
      if (resultado.nome !== undefined && resultado.nome.trim()) {
        item.name = resultado.nome.trim().slice(0, 200);
      }
      aplicado = true;
    }
  });
  return { ok: aplicado, truncou };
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
 * voltam cheios imediatamente. O destino da iniciativa vem dos
 * testes do turno (modo omitido = automático). A virada
 * de rodada NÃO renova ninguém — só o fim do turno do próprio
 * personagem. O valor de antes vai na foto, para o voltar desfazer.
 *
 * Chefe (Beta v1.9 §5.2): o Chefe é detectado na ficha fresca de
 * todos os participantes (combate montado antes da marca também
 * obedece) e passado ao núcleo puro. Fôlego dele NÃO é cheio:
 * +1 PA ao fim de cada turno dele; na virada de rodada, 2 PA
 * (primeiro turno da rodada). Se ele assume a vez sem PA, não
 * age: recupera 1 PA e passa o turno na hora.
 */
export async function concluirComFolego(
  tokenId: string, modo?: ModoConcluir, nome = "Token",
  interno: { semFolego?: boolean; folegoAntesPa?: number } = {},
): Promise<Combate | null> {
  const [token] = await OBR.scene.items.getItems<Item>([tokenId]);
  const antes = recursosDoToken(token) ?? { ...PADRAO };
  const combateAntes = await lerCombate().catch(() => null);
  const tokens = await tokensDaCena().catch(() => new Map<string, Item>());
  const ehChefe = (t: Item | undefined) => {
    const ficha = fichaDoToken(t);
    return ficha?.tipo === "ameaca" && ficha.categoria === "chefe";
  };
  const chefeId = combateAntes?.participantes.find(
    (p) => p.grupo === "ameacas"
      && (p.chefe || ehChefe(tokens.get(p.tokenId))))?.tokenId ?? null;
  // Nome e privacidade do estado FRESCO (revisão P0 3): Ameaça/
  // oculto conclui sem o nome na entrada pública do log.
  const soMestre = !!token && (!token.visible
    || tipoFichaCru(token.metadata[CHAVE_FICHA]) === "ameaca");
  const novo = await atualizarCombate((atual) => concluirTurno(
    atual, tokenId, modo, token?.name || nome,
    { tokenId, pa: interno.folegoAntesPa ?? antes.pa, par: antes.par },
    { soMestre, chefeId }));
  if (!novo) return null;
  const rodadaVirou = !!combateAntes && novo.rodada > combateAntes.rodada;
  const mutacaoFolego = tokenId === chefeId
    ? (r: Recursos) => normalizar({ ...r,
        pa: rodadaVirou ? r.paMax
          : interno.semFolego ? r.pa
          : Math.min(r.paMax, r.pa + 1) })
    : restaurarFolego;
  await gravarRecursos(tokenId, mutacaoFolego).catch((erro) => {
    // Turno e recursos são escritas separadas no SDK: se esta falhar,
    // o turno já concluiu. Registrar em vez de esconder a divergência.
    console.error("Degraus: fôlego não gravou após concluir o turno", erro);
  });
  // Chefe assumiu a vez sem PA (§5.2): não age, recupera 1 PA e
  // passa — sem o +1 de fim de turno por cima (semFolego), e o
  // voltar turno restaura o 0 de antes (folegoAntesPa).
  if (chefeId && chefeId !== tokenId && novo.agindoId === chefeId) {
    const chefe = tokens.get(chefeId);
    const recursosChefe = recursosDoToken(chefe);
    if (recursosChefe && recursosChefe.pa <= 0) {
      await gravarRecursos(chefeId,
        (r) => normalizar({ ...r, pa: Math.min(r.paMax, r.pa + 1) }))
        .catch(() => undefined);
      return concluirComFolego(chefeId, undefined,
        chefe?.name || "Chefe", { semFolego: true, folegoAntesPa: 0 });
    }
  }
  return novo;
}

/** Voltar turno desfaz a transição e o fôlego que ela recuperou. */
export async function voltarComFolego(): Promise<Combate | null> {
  let folego: FolegoAntes | null = null;
  const novo = await atualizarCombate((atual) => {
    // Captura da foto do estado efetivamente relido para a escrita,
    // não de uma leitura anterior que outra transição pode ter mudado.
    folego = atual.pilha[atual.pilha.length - 1]?.folegoAntes ?? null;
    return voltarTurno(atual);
  });
  if (!novo) return null;
  if (folego) {
    const restaurar = folego as FolegoAntes;
    await gravarRecursos(restaurar.tokenId,
      (r) => normalizar({ ...r, pa: restaurar.pa, par: restaurar.par }))
      .catch((erro) => {
        console.error("Degraus: fôlego não restaurou ao voltar o turno", erro);
      });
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
  // Em combate, Preparar também funciona: readiciona quem voltou a
  // ser Character e ficou fora, sem reiniciar/reclassificar quem já
  // estava (máquina de estados preserva o combate em andamento).
  // Sem catch virando [] (revisão P2 27): lista de jogadores que
  // falha classificaria Aliados como Ameaças; melhor abortar.
  const [todosTokens, jogadores, quem] = await Promise.all([
    tokensDaCena(), OBR.party.getPlayers(), quemAtual(),
  ]);
  const tokens = new Map([...todosTokens]
    .filter(([, token]) => token.layer === "CHARACTER"));
  const mestres = new Set(jogadores.filter((j) => j.role === "GM").map((j) => j.id));
  if (quem.papel === "GM") mestres.add(quem.id);
  const conhecidos = new Set(jogadores.map((j) => j.id));
  const entradas: { tokenId: string; grupo: Grupo; chefe?: boolean }[] = [];
  const donos = new Map<string, string>();
  for (const token of tokens.values()) {
    const dono = donoIdDoToken(token);
    const criador = token.createdUserId;
    // Ficha manda na classificação: ameaça é Ameaça, jogador é Aliado,
    // mesmo que o mestre tenha criado o token do personagem.
    const ficha = fichaDoToken(token);
    const grupo: Grupo = ficha
      ? ficha.tipo === "ameaca" ? "ameacas" : "aliados"
      : dono && !mestres.has(dono)
        ? "aliados"
        : mestres.has(criador)
          ? "ameacas"
          : conhecidos.has(criador)
            ? "aliados"
            : "ameacas";
    entradas.push({ tokenId: token.id, grupo,
      ...(ficha?.tipo === "ameaca" && ficha.categoria === "chefe"
        ? { chefe: true } : {}) });
    if (!dono && grupo === "aliados" && conhecidos.has(criador)) {
      donos.set(token.id, criador);
    }
  }
  if (!entradas.length) return null;
  await OBR.scene.items.updateItems<Item>(
    entradas.map((e) => e.tokenId), (itens) => {
      for (const item of itens) {
        const atual = recursosDoToken(item);
        // Ameaça não tem dono jogador (revisão P0 5): limpa dono
        // herdado de quando o token era do jogador.
        const ehAmeaca =
          tipoFichaCru(item.metadata[CHAVE_FICHA]) === "ameaca";
        if (!atual) {
          item.metadata[CHAVE_RECURSOS] = { ...PADRAO,
            donoId: ehAmeaca ? null : donos.get(item.id) ?? null };
        } else if (ehAmeaca && atual.donoId && !mestres.has(atual.donoId)) {
          item.metadata[CHAVE_RECURSOS] = { ...atual, donoId: null };
        } else if (!atual.donoId && donos.has(item.id)) {
          item.metadata[CHAVE_RECURSOS] = { ...atual, donoId: donos.get(item.id)! };
        }
      }
    });
  return atualizarCombate((atual) => prepararParticipantes(atual, entradas));
}
