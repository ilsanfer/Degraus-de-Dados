import OBR, { type Item } from "@owlbear-rodeo/sdk";
import { CHAVE_INICIATIVA, CHAVE_RECURSOS } from "./constantes";
import {
  normalizarCombate, serializarCombate, type Combate, type QuemComanda,
} from "./iniciativa";
import { normalizar, type Recursos } from "./recursos";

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
