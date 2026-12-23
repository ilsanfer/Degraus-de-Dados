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

const clamp = (v: number, max: number) => Math.max(0, Math.min(max, Math.round(v)));

export function normalizar(r: Partial<Recursos> | undefined): Recursos {
  const base = { ...PADRAO, ...(r ?? {}) };
  for (const k of ["pv", "pm", "pa", "par"] as Recurso[]) {
    const maxKey = MAX[k];
    (base[maxKey] as number) = Math.max(1, Math.round(Number(base[maxKey]) || 1));
    base[k] = clamp(Number(base[k]) || 0, base[maxKey] as number);
  }
  if (typeof base.donoId !== "string") base.donoId = null;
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
 * Posição de item de texto no Owlbear é o canto superior-esquerdo da caixa
 * (largura/altura), não o centro como nas formas. Para o texto ficar centrado
 * em (cx, cy) com textAlign CENTER / textAlignVertical MIDDLE, a posição
 * precisa recuar metade da caixa.
 */
export function caixaTextoCentrado(cx: number, cy: number, largura: number, altura: number) {
  return { x: cx - largura / 2, y: cy - altura / 2 };
}


export interface LimitesToken {
  min: { x: number; y: number };
  max: { x: number; y: number };
}

/**
 * Âncoras (cena) das barrinhas minimalistas, exatamente sobre o limite do
 * token onde ficam as representações visuais: PV sobre o arco do topo,
 * PM sobre o arco da base e pips sobre os pips desenhados à direita.
 * O fundo ancora cada popover pelo centro dessa âncora (PM ainda sobe
 * em pixels de tela para ficar acima da toolbar nativa).
 */
export function ancorasEditor(limites: LimitesToken) {
  const cx = (limites.min.x + limites.max.x) / 2;
  const cy = (limites.min.y + limites.max.y) / 2;
  const largura = limites.max.x - limites.min.x;
  const raio = largura / 2 + 16; // mesmo raio dos arcos desenhados no mapa
  return {
    pv: { x: cx, y: cy - raio - 14 },
    pm: { x: cx, y: cy + raio + 14 },
    acoes: { x: cx + raio + 24, y: cy }, // centro da coluna de pips desenhada
  };
}

/**
 * A barra nativa do Owlbear aparece sob o token selecionado em pixels de
 * tela, independentemente do zoom. A barrinha de PM fica ACIMA desse menu,
 * entre o token e a toolbar: sobe em pixels de tela a partir do arco azul,
 * o bastante para a base dela terminar antes do menu nativo começar, sem
 * ficar atrás dele nem longe do limite inferior do token.
 */
export const AFASTAMENTO_PM_TELA = -30;

export function ancoraPmNaTela(ponto: { x: number; y: number }) {
  return { x: ponto.x, y: ponto.y + AFASTAMENTO_PM_TELA };
}
