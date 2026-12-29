import { noProprioTurno, type Combate } from "./iniciativa";
import type { GrauMacro } from "./macros";

/**
 * Defesa e bloqueios gratuitos (v1.10, decisões do Mestre em
 * 2026-12-29): escudo leve fornece 1 bloqueio gratuito por
 * turno, escudo pesado 2; talento também fornece, custando
 * 1 PM na construção por bloqueio (subir de categoria, +1 PM).
 * O contador renova no início do turno do DEFENSOR; esgotados
 * os gratuitos, bloquear custa 1 PR ou 1 PA. Quem escolhe
 * esquiva ou bloqueio é o ALVO (no cliente dele), nunca quem
 * ataca por ele. Lógica pura, sem SDK.
 *
 * Fontes separadas no contador (item × talento) para o selo
 * de restantes mostrar a origem pela borda: cinza = item,
 * azul = talento. O gasto consome o item primeiro (o escudo é
 * a fonte natural; o talento fica de reserva).
 */

export type FonteBloqueioGratuito = "item" | "talento";

export interface CapacidadeBloqueios {
  item: number;
  talento: number;
  total: number;
}

export interface RestantesBloqueios {
  item: number;
  talento: number;
}

const inteiro = (v: unknown, min: number, max: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : min;
};

/** Teto de bloqueios gratuitos vindos de talentos somados. */
export const MAX_BLOQUEIOS_TALENTO = 6;

interface FichaBrutaBloqueios {
  equipamentos?: unknown;
  talentos?: unknown;
  bloqueiosRestantes?: unknown;
}

/**
 * Capacidade por turno a partir da ficha (crua ou normalizada,
 * mesma forma): item é o MAIOR escudo declarado (leve 1,
 * pesado 2 — dois escudos não somam); talento soma as casas
 * de todos os talentos que fornecem (cada um 0–2, pagos em PM
 * na construção).
 */
export function capacidadeBloqueios(
  fichaBruta: unknown,
): CapacidadeBloqueios {
  const f = (fichaBruta && typeof fichaBruta === "object"
    ? fichaBruta : {}) as FichaBrutaBloqueios;
  let item = 0;
  if (Array.isArray(f.equipamentos)) {
    for (const e of f.equipamentos) {
      const macro = (e as { macro?: { bloqueiosGratuitos?: unknown } })
        ?.macro;
      item = Math.max(item, inteiro(macro?.bloqueiosGratuitos, 0, 2));
    }
  }
  let talento = 0;
  if (Array.isArray(f.talentos)) {
    for (const t of f.talentos) {
      const casas = (t as { casas?: { bloqueiosGratuitos?: unknown } })
        ?.casas;
      talento += inteiro(casas?.bloqueiosGratuitos, 0, 2);
    }
  }
  talento = Math.min(MAX_BLOQUEIOS_TALENTO, talento);
  return { item, talento, total: item + talento };
}

/**
 * Restantes agora: contador guardado na ficha, limitado à
 * capacidade atual (trocar de escudo/talento não cria nem
 * ressuscita bloqueio). Sem contador guardado (ficha antiga,
 * recém-criada/invocada) = cheio.
 */
export function restantesBloqueios(
  fichaBruta: unknown,
): RestantesBloqueios {
  const capacidade = capacidadeBloqueios(fichaBruta);
  const guardado = (fichaBruta as FichaBrutaBloqueios | null)
    ?.bloqueiosRestantes;
  if (!guardado || typeof guardado !== "object") {
    return { item: capacidade.item, talento: capacidade.talento };
  }
  const g = guardado as Partial<RestantesBloqueios>;
  return {
    item: Math.min(capacidade.item, inteiro(g.item, 0, 6)),
    talento: Math.min(capacidade.talento, inteiro(g.talento, 0, 6)),
  };
}

export const totalRestantes = (r: RestantesBloqueios) => r.item + r.talento;

/**
 * Consome um bloqueio gratuito, item primeiro. Sem restantes,
 * fonte null e contador intacto — quem chama cobra PR/PA.
 */
export function consumirBloqueioGratuito(
  restantes: RestantesBloqueios,
): { restantes: RestantesBloqueios; fonte: FonteBloqueioGratuito | null } {
  if (restantes.item > 0) {
    return {
      restantes: { ...restantes, item: restantes.item - 1 },
      fonte: "item",
    };
  }
  if (restantes.talento > 0) {
    return {
      restantes: { ...restantes, talento: restantes.talento - 1 },
      fonte: "talento",
    };
  }
  return { restantes, fonte: null };
}

/** Renovação no início do turno do defensor: volta à capacidade. */
export function renovarBloqueios(
  fichaBruta: unknown,
): RestantesBloqueios {
  const capacidade = capacidadeBloqueios(fichaBruta);
  return { item: capacidade.item, talento: capacidade.talento };
}

/** Normaliza o contador guardado; inválido/ausente vira null (cheio). */
export function normalizarRestantesBloqueios(
  bruto: unknown,
): RestantesBloqueios | null {
  if (!bruto || typeof bruto !== "object") return null;
  const g = bruto as Partial<RestantesBloqueios>;
  return {
    item: inteiro(g.item, 0, 6),
    talento: inteiro(g.talento, 0, 6),
  };
}

/**
 * Quem escolhe a defesa e onde a pergunta abre (Mestre: o
 * alvo escolhe, no cliente dele):
 * - dono do alvo neste cliente (ou mestre mirando token que
 *   ele comanda sem dono jogador): pergunta local;
 * - dono jogador em outro cliente: pedido remoto para ele;
 * - sem dono jogador (Ameaça sem atribuição, dono fora da
 *   sala): o mestre escolhe — local se este cliente é o
 *   mestre, remoto para o mestre senão.
 * `destinatarioId` null = cliente do mestre.
 */
export function quemEscolheDefesa(entrada: {
  donoId: string | null;
  euId: string;
  souMestre: boolean;
  /** Dono está na sala (party) agora. */
  donoPresente: boolean;
  /** Dono é mestre (token do mestre com dono gravado). */
  donoEhMestre: boolean;
}): { local: boolean; destinatarioId: string | null } {
  const { donoId, euId, souMestre, donoPresente, donoEhMestre } = entrada;
  if (donoId && donoId === euId) {
    return { local: true, destinatarioId: euId };
  }
  if (donoId && !donoEhMestre && donoPresente) {
    return { local: false, destinatarioId: donoId };
  }
  // Sem dono jogador presente: decide o mestre.
  return souMestre
    ? { local: true, destinatarioId: null }
    : { local: false, destinatarioId: null };
}

/**
 * Este cliente deve abrir a pergunta de defesa recebida?
 * Só o destinatário: o dono nomeado, ou o mestre quando o
 * pedido é para o mestre (destinatarioId null).
 */
export function devoAbrirDefesaRemota(entrada: {
  destinatarioId: string | null;
  euId: string;
  souMestre: boolean;
}): boolean {
  return entrada.destinatarioId
    ? entrada.destinatarioId === entrada.euId
    : entrada.souMestre;
}

/**
 * Teste vinculado a dano é ataque (Mestre): só ataque pergunta
 * esquiva/bloqueio antes da rolagem. Item SEM dano não é
 * ataque para defesa — não pergunta (item menor da auditoria).
 * Talento sem teste, sem dano ou em si também não pergunta.
 */
export function ehAtaqueComDefesa(entrada: {
  contexto: "casas" | "item";
  danoFaces: number;
  atributo?: string;
  alvoTipo?: "si" | "aliados" | "ameacas";
}): boolean {
  if (entrada.danoFaces <= 0) return false;
  if (entrada.contexto === "item") return true;
  return entrada.atributo !== "sem-teste"
    && entrada.alvoTipo !== "si";
}

/* ---------- Crítico do autor e aviso de turno ---------- */

/**
 * Crítico é do AUTOR (decisão do Mestre): ele escolhe entre
 * maximizar o dano ou desvantagem no alvo. Nas casas, quem
 * testa é o alvo — falha crítica dele é o crítico do autor;
 * sucesso crítico do alvo não pergunta nada (o autor falhou).
 * No item, quem testa é o autor — sucesso crítico dele.
 * Em si não há alvo oposto: sem pergunta.
 */
export function criticoDoAutor(entrada: {
  contexto: "casas" | "item";
  grau: GrauMacro;
  alvoTipo?: "si" | "aliados" | "ameacas";
}): boolean {
  if (entrada.contexto === "item") {
    return entrada.grau === "sucesso-critico";
  }
  return entrada.alvoTipo !== "si"
    && entrada.grau === "falha-critica";
}

/**
 * Turno só avisa, não bloqueia (decisão do Mestre): macro
 * própria fora do próprio turno e reação dentro dele avisam
 * e usam mesmo assim. Fora de combate não há turno: sem aviso.
 */
export function avisoTurno(
  combate: Combate | null, tokenId: string,
  quando: "propria" | "reacao",
): string | null {
  if (!combate || combate.fase !== "combate") return null;
  const proprio = noProprioTurno(combate, tokenId);
  if (quando === "propria" && !proprio) {
    return "Fora do próprio turno — usando mesmo assim.";
  }
  if (quando === "reacao" && proprio) {
    return "Reação no próprio turno — usando mesmo assim.";
  }
  return null;
}
