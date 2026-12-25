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
  v === Infinity ? max
    : v === -Infinity || Number.isNaN(v) ? 0
    : Math.max(0, Math.min(max, Math.round(v)));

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
  else base.donoId = base.donoId.slice(0, 200);
  return base;
}

/**
 * Recursos a partir dos metadados crus do token (antes duplicado
 * em combate.ts e bandeiras.ts — revisão, sujeira 4). Fica aqui,
 * sem SDK, para as bandeiras não importarem combate/ficha.
 */
export function recursosDosMetadados(
  metadados: Record<string, unknown> | undefined,
  chaveRecursos: string,
): Recursos | null {
  const bruto = metadados?.[chaveRecursos] as Partial<Recursos> | undefined;
  return bruto ? normalizar(bruto) : null;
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
  // Dígitos demais virariam Infinity e o clamp zerava o recurso
  // em vez de recusar a entrada (revisão P2 33).
  if (!texto || texto.length > 12) return null;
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

/** Dano aplicado no PV (0.0.19): desconta da fonte única sem
 *  passar de 0; devolve antes/depois para o log. */
export function aplicarDanoPv(r: Recursos, dano: number) {
  const pvAntes = r.pv;
  const recursos = normalizar({
    ...r, pv: Math.max(0, r.pv - Math.max(0, Math.round(dano))),
  });
  return { recursos, pvAntes, pvDepois: recursos.pv,
    aplicado: pvAntes - recursos.pv };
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
 * Roda indicativa única (desenho aprovado pelo Mestre na v0.10.0):
 * o círculo inteiro é 100% — PV 35% (126°), PM 35% (126°), PA 20%
 * cortado em 2 arcos de 10% (36° cada) e PAr 10% (36°), um pedaço
 * colado no outro, sem sobra nem respiro entre setores. Convenção
 * de ângulo: 0° = direita, sentido horário. PA à direita em cima
 * (−54°..18°), PAr à direita embaixo (18°..54°), PM base/esquerda
 * (54°..180°) e PV esquerda/topo (180°..306°). Cada arco esvazia
 * dentro do seu pedaço conforme o recurso.
 *
 * A face externa dos arcos termina EXATAMENTE na borda visível do
 * token: nem afundada na imagem, nem invadindo o vizinho. Calibração
 * pelo teste visual: 82% (v0.8.1) lia "muito dentro" e 87% (v0.10.0)
 * ainda deixava um anel escuro entre o arco e a borda externa — os
 * limites do item praticamente coincidem com o círculo visível dos
 * tokens. A face externa fica em 99% do diâmetro dos limites: encosta
 * na borda visível sem passar dela (vizinho encostado não é invadido).
 */
export const ESPESSURA_ARCO_RECURSO = 7;
/** Fração do diâmetro dos limites ocupada pelo círculo visível/roda. */
export const FRACAO_DIAMETRO_VISIVEL_TOKEN = 0.99;
export const SETOR_ARCO_PA = { inicio: -54, fim: 18 } as const;
export const SETOR_ARCO_PAR = { inicio: 18, fim: 54 } as const;
export const SETOR_ARCO_PM = { inicio: 54, fim: 180 } as const;
export const SETOR_ARCO_PV = { inicio: 180, fim: 306 } as const;

/** Espessura do arco escalada com o token, para a roda continuar
 *  legível em token grande sem engolir token pequeno. */
export function espessuraArcoRecurso(larguraToken: number): number {
  const escala = Math.max(0.55, Math.min(1.8, (larguraToken || 140) / 140));
  return ESPESSURA_ARCO_RECURSO * escala;
}

/**
 * Assinatura de um indicador (leveza v0.11.0): SEM posição (cx,cy).
 * O anexo com POSITION livre já acompanha o token ao mover/arrastar;
 * incluir o centro fazia cada posição nova reescrever os ~10 itens
 * de indicadores na cena. A geometria só é recalculada quando
 * largura (escala), rotação, visibilidade ou o recurso (`extra`)
 * mudam. Indicador antigo (v13, com centro) tem assinatura
 * diferente: a primeira reconciliação o atualiza no lugar (mesmo
 * id, sem duplicar nem sumir) e daí em diante mover não reescreve.
 */
export function assinaturaIndicador(
  tokenId: string,
  largura: number,
  rotacao: number,
  visivel: boolean,
  extra: string,
): string {
  return ["v14", tokenId, Math.round(largura),
    Math.round(rotacao), visivel, extra].join("|");
}

export function raioRodaIndicativa(larguraToken: number): number {
  const espessura = espessuraArcoRecurso(larguraToken);
  return Math.max(
    espessura,
    (larguraToken * FRACAO_DIAMETRO_VISIVEL_TOKEN) / 2 - espessura / 2,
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
  // Barrinhas sobre a roda na borda visível do token (99% dos
  // limites, mesma calibração dos arcos).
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
 * PA/PAr na mesma roda de PV/PM (v0.10.0): PA ocupa 20% do círculo
 * cortado em segmentos iguais (2 de 10% no padrão; Elite com 3 PA
 * divide os mesmos 20% em 3) e PAr ocupa 10%. O corte entre
 * segmentos é um respiro visível (v0.10.1: com 3° o corte sumia —
 * as pontas arredondadas da curva fecham ~3° de cada lado; 9° no
 * padrão deixa o corte legível com os dois PA cheios ou gastos),
 * dentro dos mesmos 20% do setor. Chefe sem PAr não gera segmento (quem
 * desenha mantém só a trilha do pedaço). Os menus do editor seguem
 * com pips clicáveis.
 */
export function segmentosArcosAcoes(r: Recursos): SegmentoArcoAcao[] {
  const faixa = (
    recurso: "pa" | "par", atual: number, max: number,
    setor: { inicio: number; fim: number }, cor: string,
  ): SegmentoArcoAcao[] => {
    if (max <= 0) return []; // Chefe sem PAr: nenhum arco/pip
    const total = Math.max(1, Math.min(12, Math.round(max) || 1));
    const extensao = setor.fim - setor.inicio;
    const respiro = total > 1 ? Math.min(9, extensao / (total * 4)) : 0;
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

/**
 * Pílulas do editor × token movido (v0.10.1): o popover do Owlbear
 * ancora numa POSIÇÃO de tela fixa — não há âncora em item da cena
 * no SDK (anchorReference só ELEMENT/POSITION). Ao mover o token
 * selecionado, as pílulas ficavam flutuando na posição antiga.
 * Quem chama observa os itens e, quando a posição/escala do token
 * do editor muda de verdade, reabre as pílulas no destino (com
 * debounce, para não recarregar a cada quadro do arrasto nem
 * perder edição em curso — arrastar o token não é editar a pílula).
 */
export interface PosicaoEditorToken {
  tokenId: string; x: number; y: number; escalaX: number; escalaY: number;
}
export function editorPrecisaReposicionar(
  anterior: PosicaoEditorToken | null,
  atual: PosicaoEditorToken | null,
): boolean {
  if (!anterior || !atual || anterior.tokenId !== atual.tokenId) return false;
  return Math.abs(atual.x - anterior.x) > 0.5
    || Math.abs(atual.y - anterior.y) > 0.5
    || Math.abs(atual.escalaX - anterior.escalaX) > 0.001
    || Math.abs(atual.escalaY - anterior.escalaY) > 0.001;
}

/** Custo do Teste de Dificuldade (0.0.12): desconta da fonte
 *  única o recurso escolhido (PA no turno; fora dele PAr
 *  primeiro, depois PA); sem o recurso retorna null. */
export function consumirCustoTeste(
  r: Recursos, recurso: "pa" | "par",
): Recursos | null {
  if (r[recurso] <= 0) return null;
  return normalizar({ ...r, [recurso]: r[recurso] - 1 });
}
