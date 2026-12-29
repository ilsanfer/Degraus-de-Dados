import type { Equipamento, Ficha, Talento } from "./ficha";
import type { Recursos } from "./recursos";
import {
  contaCasas, podeSalvarCasas, rotuloAcaoCasas, rotuloAlcance,
} from "./talentos";
import { restantesBloqueios, totalRestantes } from "./defesa";

/**
 * Macros flutuantes à esquerda (mockup v4 aprovado): em repouso
 * só as pílulas Talentos/Itens no limite esquerdo; abrir uma
 * categoria faz os submenus sumirem e só a lista de macros fica
 * no mesmo limite, com ← Voltar como último item; Voltar
 * recolhe e os submenus reaparecem. Lógica pura, sem SDK: a
 * página do popover desenha, o fundo abre/fecha e revalida.
 */

export type CategoriaFlutuante = "talentos" | "itens";
export type AcaoItemFlutuante = "ataque" | "dano" | "bloqueio";

export interface MacroFlutuante {
  /** Id do talento ou do equipamento na ficha. */
  id: string;
  categoria: CategoriaFlutuante;
  /** Item: qual ação do macro esta pílula representa. */
  acao?: AcaoItemFlutuante;
  nome: string;
  /** Custo declarado na pílula: PA/PR + PM (mockup v4). */
  custoRotulo: string;
  /** Sem saldo/acima do teto: pílula apagada com o motivo,
   *  mas clicável — o cartão abre e explica (mockup v4). */
  motivo: string | null;
}

export interface ListasFlutuantes {
  talentos: MacroFlutuante[];
  itens: MacroFlutuante[];
}

export interface CategoriaVisivel {
  categoria: CategoriaFlutuante;
  rotulo: string;
  quantidade: number;
  /** Todas apagadas: a pílula da categoria apaga junto. */
  apagada: boolean;
  motivo: string | null;
}

type Saldos = Pick<Recursos, "pa" | "par" | "pm">;

/** Motivo curto de falta de saldo, ou null se dá para pagar.
 *  Reação/bloqueio pagam PR e, sem PR, PA (regra do fundo):
 *  só falta quando os dois estão zerados. */
export function motivoSemSaldo(
  custo: { pa?: number; prOuPa?: boolean; pm?: number },
  saldos: Saldos,
): string | null {
  const faltas: string[] = [];
  if (custo.pa && saldos.pa < custo.pa) {
    faltas.push(custo.pa > 1 ? `sem ${custo.pa} PA` : "sem PA");
  }
  if (custo.prOuPa && saldos.par < 1 && saldos.pa < 1) {
    faltas.push("sem PR/PA");
  }
  if (custo.pm && saldos.pm < custo.pm) faltas.push("sem PM");
  return faltas.length ? faltas.join(" · ") : null;
}

function macroTalento(t: Talento, saldos: Saldos): MacroFlutuante | null {
  // Só talento com macro por casas flutua: é ele que declara
  // consumo PA/PR + PM. Sem casas, sem macro (chips removidos).
  if (!t.casas) return null;
  const casas = t.casas;
  const custoPm = contaCasas(casas).custo;
  const motivo = !podeSalvarCasas(casas)
    ? "acima do teto"
    : motivoSemSaldo({
      pa: casas.quando === "propria" ? 1
        : casas.quando === "propria-2pa" ? 2 : 0,
      prOuPa: casas.quando === "reacao",
      pm: custoPm,
    }, saldos);
  return {
    id: t.id,
    categoria: "talentos",
    nome: t.nome.trim() || "Talento",
    custoRotulo: `${rotuloAcaoCasas(casas.quando)} · ${custoPm} PM`,
    motivo,
  };
}

function macrosItem(
  e: Equipamento, saldos: Saldos, bloqueiosGratuitosRestantes = 0,
): MacroFlutuante[] {
  if (!e.macro) return [];
  const nome = e.nome.trim() || "Item";
  const macro = e.macro;
  const macros: MacroFlutuante[] = [];
  if (macro.ataque !== "sem") {
    macros.push({
      id: e.id, categoria: "itens", acao: "ataque",
      nome: `${nome} · Ataque ${macro.ataque}`,
      custoRotulo: "1 PA · 0 PM",
      motivo: motivoSemSaldo({ pa: 1 }, saldos),
    });
  }
  if (macro.danoFaces) {
    macros.push({
      id: e.id, categoria: "itens", acao: "dano",
      nome: `${nome} · Dano d${macro.danoFaces}`,
      custoRotulo: "sem custo",
      motivo: null,
    });
  }
  if (macro.bloqueioFaces) {
    // Grátis só com contador restante (v1.10): esgotado, PR/PA.
    const gratuito = bloqueiosGratuitosRestantes > 0;
    macros.push({
      id: e.id, categoria: "itens", acao: "bloqueio",
      nome: `${nome} · Bloqueio d${macro.bloqueioFaces}`,
      custoRotulo: gratuito
        ? `grátis (${bloqueiosGratuitosRestantes} restam) · 0 PM`
        : "1 PR/PA · 0 PM",
      motivo: gratuito ? null : motivoSemSaldo({ prOuPa: true }, saldos),
    });
  }
  return macros;
}

/** Macros flutuáveis da ficha, já com custo e motivo por saldo. */
export function listarMacrosFlutuantes(
  ficha: Ficha, saldos: Saldos,
): ListasFlutuantes {
  return {
    talentos: ficha.talentos
      .map((t) => macroTalento(t, saldos))
      .filter((m): m is MacroFlutuante => m !== null),
    itens: ficha.equipamentos.flatMap((e) => macrosItem(
      e, saldos, totalRestantes(restantesBloqueios(ficha)))),
  };
}

export const temMacrosFlutuantes = (listas: ListasFlutuantes) =>
  listas.talentos.length > 0 || listas.itens.length > 0;

/** Repouso: só categoria com macro flutua (vazia não vira
 *  botão morto na borda — mockup v4, cenário sem itens). */
export function categoriasVisiveis(
  listas: ListasFlutuantes,
): CategoriaVisivel[] {
  const montar = (
    categoria: CategoriaFlutuante, rotulo: string,
    macros: MacroFlutuante[],
  ): CategoriaVisivel | null => {
    if (!macros.length) return null;
    const apagada = macros.every((m) => m.motivo !== null);
    const motivos = [...new Set(macros.map((m) => m.motivo))];
    return {
      categoria, rotulo, quantidade: macros.length, apagada,
      motivo: apagada
        ? motivos.length === 1 ? motivos[0] : "sem saldo"
        : null,
    };
  };
  return [
    montar("talentos", "Talentos", listas.talentos),
    montar("itens", "Itens", listas.itens),
  ].filter((c): c is CategoriaVisivel => c !== null);
}

export interface EstadoFlutuante {
  faseCombate: string;
  /** Quantidade de itens na seleção nativa. */
  selecaoQuantidade: number;
  /** Token único selecionado é participante da iniciativa. */
  participante: boolean;
  /** Quem está neste cliente comanda o token (dono/mestre). */
  podeComandar: boolean;
  temMacros: boolean;
  painelAberto: boolean;
  /** Escolhendo alvos/resolvendo macro: nada flutua por cima. */
  macroEmCurso: boolean;
}

/**
 * Quando as pílulas existem (mockup v4): token único
 * selecionado, combate com iniciativa iniciada, participante,
 * comandável neste cliente e com macro. Painel aberto esconde;
 * fora de combate ou em seleção de grupo, nada.
 */
export function deveMostrarFlutuantes(estado: EstadoFlutuante): boolean {
  return estado.faseCombate === "combate"
    && estado.selecaoQuantidade === 1
    && estado.participante
    && estado.podeComandar
    && estado.temMacros
    && !estado.painelAberto
    && !estado.macroEmCurso;
}

export type AcaoSubmenu =
  | { tipo: "abrir"; categoria: CategoriaFlutuante }
  | { tipo: "voltar" }
  | { tipo: "macro" }
  | { tipo: "desselecionar" };

/**
 * Submenu aberto (v4): abrir troca o repouso pela lista da
 * categoria (os submenus somem, sem expandir para a direita);
 * Voltar e clicar num macro recolhem para o repouso;
 * desselecionar fecha tudo (null aqui + popover fechado).
 */
export function proximoSubmenu(
  _atual: CategoriaFlutuante | null, acao: AcaoSubmenu,
): CategoriaFlutuante | null {
  return acao.tipo === "abrir" ? acao.categoria : null;
}

/** Nota apagada no topo da lista quando TODOS os macros da
 *  categoria estão sem saldo (mockup v4, cenário sem PA/PR). */
export function notaListaApagada(macros: MacroFlutuante[]): string | null {
  if (!macros.length || !macros.every((m) => m.motivo !== null)) {
    return null;
  }
  const motivos = [...new Set(macros.map((m) => m.motivo))];
  return motivos.length === 1
    ? `Indisponível agora — ${motivos[0]}`
    : "Indisponível agora — sem saldo para estes macros";
}

/** Descrição curta do macro de item para o cartão inferior
 *  esquerdo (mesmas ações/custos da ficha). */
export function detalheItemFlutuante(e: Equipamento): string {
  if (!e.macro) return e.descricao.trim();
  const partes: string[] = [];
  if (e.macro.ataque !== "sem") {
    partes.push(`Ataque ${e.macro.ataque} · 1 PA · alcance `
      + rotuloAlcance(e.macro.alcance)
      + (e.macro.danoFaces ? ` · dano d${e.macro.danoFaces}` : ""));
  } else if (e.macro.danoFaces) {
    partes.push(`Dano d${e.macro.danoFaces}`);
  }
  if (e.macro.bloqueioFaces) {
    partes.push(`Bloqueio d${e.macro.bloqueioFaces} · ${
      e.macro.bloqueiosGratuitos > 0
        ? `${e.macro.bloqueiosGratuitos} grátis/turno` : "1 PR/PA"}`);
  }
  const descricao = e.descricao.trim();
  return [descricao, partes.join(" · ")].filter(Boolean).join("\n");
}

/** Topo das pílulas: abaixo do botão do plugin (mockup v4;
 *  no celular desce mais para não disputar a barra nativa). */
export const topoFlutuantes = (larguraTela: number) =>
  larguraTela <= 700 ? 86 : 56;

/**
 * Tamanho do popover contido na tela: largura das pílulas sem
 * invadir a mesa, altura até antes da borda inferior — lista
 * gigante rola dentro do popover em vez de sair da tela.
 */
export function tamanhoFlutuantes(
  medido: { largura: number; altura: number },
  tela: { largura: number; altura: number },
): { largura: number; altura: number } {
  const topo = topoFlutuantes(tela.largura);
  return {
    largura: Math.round(Math.max(96,
      Math.min(medido.largura, 300, tela.largura - 20))),
    altura: Math.round(Math.max(34,
      Math.min(medido.altura, tela.altura - topo - 12))),
  };
}
