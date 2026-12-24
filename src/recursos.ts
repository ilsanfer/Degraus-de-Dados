export interface Recursos {
  pv: number; pvMax: number;
  pm: number; pmMax: number;
  pa: number; paMax: number;
  par: number; parMax: number;
  /** Dono que pode editar. null = padrão mestre (só o mestre edita). */
  donoId: string | null;
}

export const PADRAO: Recursos = {
  pv: 15, pvMax: 15,
  pm: 8, pmMax: 8,
  pa: 2, paMax: 2,
  par: 1, parMax: 1,
  donoId: null,
};

export type Recurso = "pv" | "pm" | "pa" | "par";
const MAX: Record<Recurso, keyof Recursos> = { pv: "pvMax", pm: "pmMax", pa: "paMax", par: "parMax" };

const clamp = (v: number, max: number) =>
  Number.isFinite(v) ? Math.max(0, Math.min(max, Math.round(v))) : 0;

/** Teto defensivo: metadado corrompido/ficha futura não pode gerar
 *  milhares de pips/itens na reconciliação. Bem acima de qualquer uso real. */
export const MAXIMO_RECURSO = 999;

export function normalizar(r: Partial<Recursos> | undefined): Recursos {
  const base = { ...PADRAO, ...(r ?? {}) };
  for (const k of ["pv", "pm", "pa", "par"] as Recurso[]) {
    const maxKey = MAX[k];
    (base[maxKey] as number) = Math.min(MAXIMO_RECURSO,
      Math.max(1, Math.round(Number(base[maxKey]) || 1)));
    base[k] = clamp(Number(base[k]) || 0, base[maxKey] as number);
  }
  if (typeof base.donoId !== "string" || !base.donoId) base.donoId = null;
  return base;
}

/**
 * Interpreta o que foi digitado no número:
 *  "-3" / "+2"  -> soma ao atual
 *  "12"         -> define o atual
 *  "12/20"      -> define atual e máximo
 * Retorna null se não entender.
 */
export function aplicarEntrada(r: Recursos, recurso: Recurso, entrada: string): Recursos | null {
  const texto = entrada.trim().replace(/\s+/g, "");
  if (!texto) return null;
  const maxKey = MAX[recurso];
  const fracao = texto.match(/^(-?\d+)\/(\d+)$/);
  if (fracao) {
    const novoMax = Math.max(1, parseInt(fracao[2], 10));
    return normalizar({ ...r, [maxKey]: novoMax, [recurso]: clamp(parseInt(fracao[1], 10), novoMax) });
  }
  const delta = texto.match(/^([+-])(\d+)$/);
  if (delta) {
    const d = parseInt(delta[2], 10) * (delta[1] === "-" ? -1 : 1);
    return normalizar({ ...r, [recurso]: clamp(r[recurso] + d, r[maxKey] as number) });
  }
  if (/^-?\d+$/.test(texto)) {
    return normalizar({ ...r, [recurso]: clamp(parseInt(texto, 10), r[maxKey] as number) });
  }
  return null;
}

export function ajustar(r: Recursos, recurso: Recurso, delta: number): Recursos {
  return normalizar({ ...r, [recurso]: clamp(r[recurso] + delta, r[MAX[recurso]] as number) });
}

/** Clicar num pip: se ele está aceso, apaga até antes dele; se apagado, acende até ele. */
export function clicarPip(r: Recursos, recurso: "pa" | "par", indice: number): Recursos {
  const alvo = r[recurso] === indice + 1 ? indice : indice + 1;
  return normalizar({ ...r, [recurso]: clamp(alvo, r[MAX[recurso]] as number) });
}

export interface QuemEdita { id: string; papel: "GM" | "PLAYER"; }

/** Mestre edita todos. Jogador edita só o token do qual é dono. Sem dono = só mestre. */
export function podeEditar(r: Recursos, quem: QuemEdita): boolean {
  if (quem.papel === "GM") return true;
  return r.donoId !== null && r.donoId === quem.id;
}

export const fracao = (atual: number, max: number) => (max <= 0 ? 0 : Math.max(0, Math.min(1, atual / max)));

/**
 * Leitura visual dos arcos representativos PV/PM.
 *
 * A trilha e o valor têm a mesma espessura e ocupam exatamente o mesmo
 * caminho. Sem ordem explícita, a trilha escura pode ser desenhada sobre
 * o arco colorido e um recurso cheio parece esgotado. Por isso o valor
 * fica sempre numa camada acima da trilha, com opacidade total; a parte
 * gasta aparece só como trilha bem apagada.
 */
export const ESTILO_ARCO_RECURSO = {
  pv: "#e5484d",
  pm: "#3e8bff",
  pa: "#f59e0b",
  par: "#22c55e",
  trilha: "#2a2140",
  opacidadeValor: 1,
  opacidadeTrilha: 0.38,
  camadaTrilha: 0,
  camadaValor: 10,
} as const;

/**
 * Posição de item de texto no Owlbear é o canto superior-esquerdo da caixa
 * (largura/altura), não o centro como nas formas. Para o texto ficar centrado
 * em (cx, cy) com textAlign CENTER / textAlignVertical MIDDLE, a posição
 * precisa recuar metade da caixa.
 */
export function caixaTextoCentrado(cx: number, cy: number, largura: number, altura: number) {
  return { x: cx - largura / 2, y: cy - altura / 2 };
}


/**
 * Layout em pixels de TELA das três barrinhas ao redor do token.
 * PV/PM centradas EXATAMENTE onde estão os números representativos no
 * mapa (mesma fórmula de fundo.ts: cy ∓ raio ∓ fonte*0.7; o número de
 * PM fica logo acima do arco da base para não cair atrás do menu
 * nativo). Ações centradas na coluna de pips (cx + raio + 8).
 * anchorOrigin/transformOrigin CENTER nos popovers (docs Popover API).
 */
export function layoutEditorTela(
  centro: { x: number; y: number },
  raioTela: number,
  fonteTela: number,
  escala = 1,
) {
  const r = Math.max(24, raioTela);
  return {
    pv: { x: centro.x, y: centro.y - r - fonteTela * 0.7 },
    pm: { x: centro.x, y: centro.y + r - fonteTela * 0.7 },
    acoes: { x: centro.x + r + 8 * escala, y: centro.y },
  };
}

/**
 * Enquanto o número está sendo editado, eventos do Owlbear (jogador/itens)
 * não podem redesenhar a barrinha: substituir o innerHTML destrói o
 * <input> focado e o clique/digitação se perde. O redesenho volta a
 * acontecer ao confirmar (Enter/blur), quando `editando` é liberado.
 */
export function deveIgnorarRedesenho(editando: boolean, tagElementoAtivo: string | undefined): boolean {
  return editando || tagElementoAtivo === "INPUT" || tagElementoAtivo === "SELECT";
}

/**
 * Fôlego de combate: ao passar/perder o turno, PA e PAr de quem acabou
 * de agir voltam CHEIOS na hora. Não renova na virada de rodada — só
 * no fim do turno do próprio personagem (quem chama garante o momento).
 */
export function restaurarFolego(r: Recursos): Recursos {
  return normalizar({ ...r, pa: r.paMax, par: r.parMax });
}

export interface SegmentoArcoAcao {
  recurso: "pa" | "par";
  indice: number;
  aceso: boolean;
  inicio: number;
  fim: number;
  cor: string;
}

/**
 * PA/PAr integrados aos arcos representativos (design do usuário):
 * nada de pips soltos destoando ao lado do token. No padrão são 3
 * arcos à direita, na mesma estética/espessura de PV/PM — 2 laranja
 * de PA na metade superior direita e 1 verde de PAr na inferior —
 * concêntricos e logo fora dos arcos PV/PM, sem cobri-los. Máximos
 * diferentes dividem a faixa angular do recurso em segmentos iguais
 * com respiro entre eles. Os menus do editor não mudam (pips
 * clicáveis continuam lá).
 */
export function segmentosArcosAcoes(r: Recursos): SegmentoArcoAcao[] {
  const faixa = (
    recurso: "pa" | "par", atual: number, max: number,
    inicioFaixa: number, fimFaixa: number, cor: string,
  ): SegmentoArcoAcao[] => {
    const total = Math.max(1, Math.min(12, Math.round(max) || 1));
    const respiro = total > 1 ? 6 : 0;
    const largura = (fimFaixa - inicioFaixa - respiro * (total - 1)) / total;
    return Array.from({ length: total }, (_, indice) => {
      const inicio = inicioFaixa + indice * (largura + respiro);
      return {
        recurso, indice, aceso: indice < atual,
        inicio, fim: inicio + largura, cor,
      };
    });
  };
  // Cada arco nasce com ~32° (2 PA + 1 PAr no padrão); máximos
  // maiores expandem a faixa até perto do topo/base, sem invadir
  // os números de PV/PM.
  const extensao = (max: number) => {
    const total = Math.max(1, Math.min(12, Math.round(max) || 1));
    return Math.min(78, total * 32 + (total - 1) * 6);
  };
  return [
    // Ângulos Owlbear/canvas: 0 = direita, -90 = topo, 90 = base.
    ...faixa("pa", r.pa, r.paMax, -4 - extensao(r.paMax), -4, ESTILO_ARCO_RECURSO.pa),
    ...faixa("par", r.par, r.parMax, 4, 4 + extensao(r.parMax), ESTILO_ARCO_RECURSO.par),
  ];
}

/** Raio dos arcos PA/PAr: concêntrico, logo fora dos arcos PV/PM. */
export const DESLOCAMENTO_RAIO_ARCOS_ACOES = 11;
