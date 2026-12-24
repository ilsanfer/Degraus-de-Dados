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
    // PA/PAr podem ter máximo 0 (Chefe não tem PAr próprio, v1.9 5.2);
    // PV/PM sempre têm pelo menos 1.
    const pisoMax = k === "pa" || k === "par" ? 0 : 1;
    const brutoMax = Number(base[maxKey]);
    (base[maxKey] as number) = Math.min(MAXIMO_RECURSO,
      Math.max(pisoMax, Number.isFinite(brutoMax) ? Math.round(brutoMax) : 1));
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
 * Roda indicativa única (v0.8.1): PV, PM, PA e PAr ocupam o mesmo
 * raio, dentro da borda preta visível do token. Os limites do item
 * no Owlbear incluem respiro transparente ao redor do círculo, então
 * ancorar a face externa neles (v0.8.0) punha os arcos POR FORA da
 * borda preta. A roda usa 82% do diâmetro dos limites: a face externa
 * fica recolhida para dentro da borda, sem atravessar vizinhos.
 * Setores sem sobreposição: PV no topo/esquerda, PA no quadrante
 * superior direito, PAr no inferior direito e PM na base/esquerda.
 */
export const ESPESSURA_ARCO_RECURSO = 7;
/** Fração do diâmetro dos limites ocupada pelo círculo visível/roda. */
export const FRACAO_DIAMETRO_VISIVEL_TOKEN = 0.82;
export const SETOR_ARCO_PV = { inicio: 180, fim: 282 } as const;
export const SETOR_ARCO_PM = { inicio: 180, fim: 78 } as const;
export const SETOR_ARCO_PA = { inicio: 286, fim: 354 } as const;
export const SETOR_ARCO_PAR = { inicio: 6, fim: 74 } as const;

export function raioRodaIndicativa(larguraToken: number): number {
  return Math.max(
    ESPESSURA_ARCO_RECURSO,
    (larguraToken * FRACAO_DIAMETRO_VISIVEL_TOKEN) / 2
      - ESPESSURA_ARCO_RECURSO / 2,
  );
}

/**
 * Layout em pixels de TELA das três barrinhas ao redor do token,
 * sobre a roda indicativa interna: PV no topo, PM na base (recuada
 * para não cair atrás do menu nativo) e PA/PAr na borda direita.
 * anchorOrigin/transformOrigin CENTER nos popovers (docs Popover API).
 */
export function layoutEditorTela(
  centro: { x: number; y: number },
  raioTokenTela: number,
  escala = 1,
) {
  // Barrinhas sobre a roda recolhida (82% dos limites), não sobre o
  // respiro transparente ao redor do círculo visível do token.
  const r = Math.max(24, raioTokenTela * FRACAO_DIAMETRO_VISIVEL_TOKEN);
  return {
    pv: { x: centro.x, y: centro.y - r + 4 * escala },
    pm: { x: centro.x, y: centro.y + r - 12 * escala },
    acoes: { x: centro.x + r - 4 * escala, y: centro.y },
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
 * PA/PAr na mesma roda indicativa de PV/PM (v0.8.0): ocupam os
 * quadrantes direitos do mesmo raio, cada segmento com seu status.
 * No padrão são 2 arcos laranja de PA e 1 verde de PAr. Máximos
 * diferentes dividem o setor do recurso em segmentos iguais com
 * respiro; os menus do editor seguem com pips clicáveis.
 */
export function segmentosArcosAcoes(r: Recursos): SegmentoArcoAcao[] {
  const faixa = (
    recurso: "pa" | "par", atual: number, max: number,
    setor: { inicio: number; fim: number }, cor: string,
  ): SegmentoArcoAcao[] => {
    if (max <= 0) return []; // Chefe sem PAr: nenhum arco/pip
    const total = Math.max(1, Math.min(12, Math.round(max) || 1));
    const extensao = setor.fim - setor.inicio;
    const respiro = total > 1 ? Math.min(6, extensao / (total * 4)) : 0;
    const largura = (extensao - respiro * (total - 1)) / total;
    return Array.from({ length: total }, (_, indice) => {
      const inicio = setor.inicio + indice * (largura + respiro);
      return {
        recurso, indice, aceso: indice < atual,
        inicio, fim: inicio + largura, cor,
      };
    });
  };
  return [
    ...faixa("pa", r.pa, r.paMax, SETOR_ARCO_PA, ESTILO_ARCO_RECURSO.pa),
    ...faixa("par", r.par, r.parMax, SETOR_ARCO_PAR, ESTILO_ARCO_RECURSO.par),
  ];
}
