import {
  COR_FUNDO_SELO_CONDICAO, FRACAO_DIAMETRO_SELO_CONDICAO,
  FRACAO_GLIFO_SELO_CONDICAO,
} from "./constantes";
import { espessuraArcoRecurso, raioRodaIndicativa } from "./recursos";
import { nivelCondicao, type CondicaoAtiva, type GravidadeCondicao } from "./talentos";
import { restantesBloqueios } from "./defesa";
import { normalizarCargasEfeito } from "./ficha";

/**
 * Selos de condições no token (mockup v9 aprovado pelo Mestre).
 * Lógica pura, sem SDK: catálogo, ordem/posições, geometria
 * tangente e glifos simplificados. Quem desenha é o fundo, com
 * itens LOCAIS por cliente (scene.local), como os arcos de
 * status — nada aqui é sincronizado.
 *
 * Desenho aprovado:
 * - Selos redondos pequenos, borda externa TANGENTE ao limite
 *   interno do anel de status, sem sobrepor o anel.
 * - Tamanho padrão fixo (proporção do token): não encolhe
 *   conforme os estados acumulam, sem "+N".
 * - Condições na ordem de aplicação: 6h → 5h → 7h → 4h → 8h →
 *   2h → 10h → 1h → 11h. Vantagem sempre às 3h, desvantagem
 *   sempre às 9h — nunca deslocam condição nenhuma.
 * - Saída reorganiza: posição é derivada da ordem atual a cada
 *   reconciliação (nada de posição guardada), então quem foi
 *   aplicado depois avança e não fica buraco.
 * - Anel do selo LISO, sem divisões. Nível/acúmulo acima de 1
 *   vira número exato em mini-selo voltado ao centro do token;
 *   nível 1 sem número.
 * - Catálogo de 12 ícones simplificados + personalizada como
 *   losango genérico. O nome da personalizada NÃO entra no
 *   selo, na assinatura nem em metadado local: para o jogador
 *   olhando uma Ameaça ela é só o losango, sem inicial e sem
 *   nome (privacidade por construção, não por filtro).
 */

export interface DefinicaoSelo {
  id: string;
  nome: string;
  cor: string;
}

export const CATALOGO_CONDICOES: readonly DefinicaoSelo[] = [
  { id: "sangrando", nome: "Sangrando", cor: "#e5484d" },
  { id: "queimando", nome: "Queimando", cor: "#f0762b" },
  { id: "congelado", nome: "Congelado", cor: "#56b8d8" },
  { id: "envenenado", nome: "Envenenado", cor: "#69a84f" },
  { id: "atordoado", nome: "Atordoado", cor: "#e3b341" },
  { id: "enredado", nome: "Enredado", cor: "#8a9a5b" },
  { id: "cego", nome: "Cego", cor: "#9aa7b4" },
  { id: "amedrontado", nome: "Amedrontado", cor: "#9b7ed9" },
  { id: "lento", nome: "Lento", cor: "#b08968" },
  { id: "dormindo", nome: "Dormindo", cor: "#6b8afd" },
  { id: "silenciado", nome: "Silenciado", cor: "#c26d9e" },
  { id: "caido", nome: "Caído", cor: "#c9b18c" },
];

export const SELO_PERSONALIZADA: DefinicaoSelo = {
  id: "personalizada", nome: "Personalizada", cor: "#e8e8ec",
};
export const SELO_VANTAGEM: DefinicaoSelo = {
  id: "vantagem", nome: "Vantagem", cor: "#2fbf9b",
};
export const SELO_DESVANTAGEM: DefinicaoSelo = {
  id: "desvantagem", nome: "Desvantagem", cor: "#e05d44",
};
/** Selo de bloqueios gratuitos restantes (v1.10): escudo com
 *  o número de restantes; borda cinza = item (escudo leve 1,
 *  pesado 2), borda azul = talento. Um selo por fonte com
 *  restantes, na sequência das condições. */
export const SELO_BLOQUEIO_ITEM: DefinicaoSelo = {
  id: "bloqueio", nome: "Bloqueios gratuitos (item)", cor: "#9aa7b4",
};
export const SELO_BLOQUEIO_TALENTO: DefinicaoSelo = {
  id: "bloqueio", nome: "Bloqueios gratuitos (talento)", cor: "#4da3ff",
};

/**
 * Posições das condições em horas do relógio, na ordem de
 * aplicação aprovada. A 10ª (12h) é só transbordo defensivo:
 * sem ela, uma 10ª condição distinta sumiria ou sobreporia
 * outra; acima de 10 distintas simultâneas não há posição sem
 * sobreposição no tamanho padrão, e as extras não desenham
 * (ver montarSelosCondicoes).
 */
export const POSICOES_CONDICAO_HORAS = [6, 5, 7, 4, 8, 2, 10, 1, 11, 12] as const;
export const HORA_VANTAGEM = 3;
export const HORA_DESVANTAGEM = 9;
export const MAX_SELOS_CONDICAO = POSICOES_CONDICAO_HORAS.length;

export interface SeloCondicao {
  /** Id do catálogo, "personalizada", "vantagem" ou "desvantagem". */
  id: string;
  /** Chave de agrupamento. Personalizada: hash do nome, nunca o nome. */
  chave: string;
  nome: string;
  cor: string;
  /** Nível/acúmulo numérico, sem limite; repetições somam. */
  nivel: number;
  /** Hora do relógio onde o selo cola (3/9 fixos p/ vantagem/desv.). */
  hora: number;
  /** Bloqueio: número de restantes aparece mesmo sendo 1. */
  numeroSempre?: boolean;
}

const normalizarNome = (nome: string): string =>
  nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().trim().replace(/\s+/g, " ");

const CATALOGO_POR_NOME = new Map(
  CATALOGO_CONDICOES.map((c) => [normalizarNome(c.nome), c]),
);

/** Condição do catálogo pelo nome (sem acento/caixa); senão null. */
export function condicaoDoCatalogo(nome: string): DefinicaoSelo | null {
  return CATALOGO_POR_NOME.get(normalizarNome(nome)) ?? null;
}

/** Hash curto e estável (FNV-1a) p/ distinguir personalizadas
 *  sem guardar o nome delas em selo/assinatura/metadado. */
function hashNome(nomeNormalizado: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < nomeNormalizado.length; i++) {
    h = Math.imul(h ^ nomeNormalizado.charCodeAt(i), 0x01000193);
  }
  return (h >>> 0).toString(36);
}


interface FichaBrutaSelos {
  condicoes?: unknown;
  vantagem?: unknown;
  desvantagem?: unknown;
  equipamentos?: unknown;
  talentos?: unknown;
  bloqueiosRestantes?: unknown;
}

/** Há algum selo para desenhar nesta ficha crua? (checagem
 *  barata, sem normalizar a ficha inteira na reconciliação) */
export function temSelosCondicao(fichaBruta: unknown): boolean {
  if (!fichaBruta || typeof fichaBruta !== "object") return false;
  const f = fichaBruta as FichaBrutaSelos;
  if (normalizarCargasEfeito(f.vantagem) > 0
    || normalizarCargasEfeito(f.desvantagem) > 0) return true;
  const restantes = restantesBloqueios(fichaBruta);
  if (restantes.item > 0 || restantes.talento > 0) return true;
  return Array.isArray(f.condicoes) && f.condicoes.some((c) =>
    !!c && typeof c === "object"
    && typeof (c as { nome?: unknown }).nome === "string"
    && !!(c as { nome: string }).nome.trim());
}

/**
 * Selos a desenhar a partir da ficha crua do token, na ordem de
 * aplicação (a ordem do array `condicoes`, que é a ordem em que
 * foram aplicadas). A mesma condição aplicada de novo ACUMULA
 * no mesmo selo (níveis somam: leve+leve = 2, grave+leve = 4),
 * mantendo a posição da primeira aplicação. Nome fora do
 * catálogo (inclusive "condição leve/média/grave" genérica dos
 * talentos) vira personalizada: losango, sem inicial. Vantagem
 * e desvantagem entram nos pontos fixos, sem deslocar ninguém.
 * Acima de MAX_SELOS_CONDICAO condições distintas, as extras
 * não desenham: não há posição aprovada sem sobreposição.
 */
export function montarSelosCondicoes(fichaBruta: unknown): SeloCondicao[] {
  if (!fichaBruta || typeof fichaBruta !== "object") return [];
  const f = fichaBruta as FichaBrutaSelos;
  const agrupados = new Map<string, Omit<SeloCondicao, "hora">>();
  const brutas = Array.isArray(f.condicoes) ? f.condicoes.slice(0, 30) : [];
  for (const bruta of brutas) {
    if (!bruta || typeof bruta !== "object") continue;
    const nome = (bruta as { nome?: unknown }).nome;
    if (typeof nome !== "string" || !nome.trim()) continue;
    // Catálogo pelo nome; `catalogoId` opcional (se quem aplica
    // gravar o id) tem precedência e dispensa nome exato.
    const catalogoId = (bruta as { catalogoId?: unknown }).catalogoId;
    const catalogo = CATALOGO_CONDICOES.find((c) => c.id === catalogoId)
      ?? condicaoDoCatalogo(nome);
    const definicao = catalogo ?? SELO_PERSONALIZADA;
    const chave = catalogo
      ? catalogo.id
      : `personalizada:${hashNome(normalizarNome(nome))}`;
    const nivel = nivelCondicao(
      bruta as { nivel?: unknown; gravidade?: unknown });
    const existente = agrupados.get(chave);
    if (existente) existente.nivel += nivel;
    else {
      agrupados.set(chave, {
        id: definicao.id, chave, nome: definicao.nome,
        cor: definicao.cor, nivel,
      });
    }
  }
  // Bloqueios gratuitos restantes depois das condições, um
  // selo por fonte (cinza item, azul talento), número sempre.
  const restantes = restantesBloqueios(fichaBruta);
  const bloqueios: Omit<SeloCondicao, "hora">[] = [
    ...(restantes.item > 0 ? [{
      ...SELO_BLOQUEIO_ITEM, chave: "bloqueio-item",
      nivel: restantes.item, numeroSempre: true,
    }] : []),
    ...(restantes.talento > 0 ? [{
      ...SELO_BLOQUEIO_TALENTO, chave: "bloqueio-talento",
      nivel: restantes.talento, numeroSempre: true,
    }] : []),
  ];
  const selos: SeloCondicao[] = [...agrupados.values(), ...bloqueios]
    .slice(0, MAX_SELOS_CONDICAO)
    .map((selo, indice) => ({
      ...selo, hora: POSICOES_CONDICAO_HORAS[indice],
    }));
  // Cargas (teto 4): os dois selos coexistem no token, com o
  // número exato acima de 1; a anulação pela diferença é só
  // no menu de dados (Mestre, 2026-12-29).
  const cargasVantagem = normalizarCargasEfeito(f.vantagem);
  if (cargasVantagem > 0) {
    selos.push({
      ...SELO_VANTAGEM, chave: SELO_VANTAGEM.id,
      nivel: cargasVantagem, hora: HORA_VANTAGEM,
    });
  }
  const cargasDesvantagem = normalizarCargasEfeito(f.desvantagem);
  if (cargasDesvantagem > 0) {
    selos.push({
      ...SELO_DESVANTAGEM, chave: SELO_DESVANTAGEM.id,
      nivel: cargasDesvantagem, hora: HORA_DESVANTAGEM,
    });
  }
  return selos;
}

/**
 * Assinatura do selo para a reconciliação local: muda quando
 * condição, nível ou posição mudam (saída reorganiza = posição
 * nova = redesenha no lugar). Nunca contém nome de
 * personalizada — só o hash da chave.
 */
export function assinaturaSelo(selo: SeloCondicao): string {
  return `selo-${selo.chave}-${selo.nivel}-${selo.hora}h`;
}

export interface GeometriaSelo {
  hora: number;
  /** Ângulo na convenção dos arcos: 0° = direita, horário. */
  anguloGraus: number;
  /** Diâmetro padrão fixo do selo (proporção da largura do token). */
  diametro: number;
  raio: number;
  /** Distância do centro do token ao centro do selo. */
  distanciaCentro: number;
  /** Deslocamento do centro do selo em relação ao centro do token. */
  dx: number;
  dy: number;
  /** Raio do limite interno do anel de status. */
  limiteInternoStatus: number;
  /** Traço do anel liso do selo. */
  tracoAnel: number;
  /** Traço do glifo (grade 24, traço 3 no mockup). */
  tracoGlifo: number;
  corFundo: string;
}

/**
 * Geometria tangente: a borda externa do selo encosta EXATAMENTE
 * no limite interno do anel de status (centro do anel de status
 * menos meia espessura), sem sobrepor o anel e sem flutuar para
 * o centro. Diâmetro é função só da largura do token — mesmo
 * tamanho com 1 ou com 10 estados.
 */
export function geometriaSelo(
  larguraToken: number, hora: number,
): GeometriaSelo {
  const largura = Math.max(1, larguraToken || 140);
  const diametro = largura * FRACAO_DIAMETRO_SELO_CONDICAO;
  const raio = diametro / 2;
  const limiteInternoStatus = raioRodaIndicativa(largura)
    - espessuraArcoRecurso(largura) / 2;
  const distanciaCentro = Math.max(0, limiteInternoStatus - raio);
  const anguloGraus = hora * 30 - 90;
  const rad = (anguloGraus * Math.PI) / 180;
  return {
    hora, anguloGraus, diametro, raio, distanciaCentro,
    dx: distanciaCentro * Math.cos(rad),
    dy: distanciaCentro * Math.sin(rad),
    limiteInternoStatus,
    tracoAnel: diametro * 0.085,
    tracoGlifo: (3 * FRACAO_GLIFO_SELO_CONDICAO * diametro) / 24,
    corFundo: COR_FUNDO_SELO_CONDICAO,
  };
}

export interface GeometriaNumeroSelo {
  texto: string;
  largura: number;
  altura: number;
  /** Centro do mini-selo em relação ao centro do token. */
  dx: number;
  dy: number;
  tamanhoFonte: number;
  traco: number;
}

/**
 * Mini-selo com o número do nível/acúmulo, voltado ao centro do
 * token (canto interno do selo). Nível 1 não tem número: null.
 * Proporções do mockup v9 (mini-selo de 10,25×12,5 num selo de
 * 27; dois dígitos alargam a cápsula, fonte igual).
 */
export function geometriaNumeroSelo(
  geometria: GeometriaSelo, nivel: number, sempre = false,
): GeometriaNumeroSelo | null {
  if (nivel <= 1 && !sempre) return null;
  if (nivel <= 0) return null;
  const texto = String(Math.round(nivel));
  const altura = geometria.diametro * 0.38;
  const largura = geometria.diametro * (texto.length > 1 ? 0.52 : 0.38);
  const rad = (geometria.anguloGraus * Math.PI) / 180;
  const recuo = geometria.raio * 0.78;
  return {
    texto, largura, altura,
    dx: geometria.dx - Math.cos(rad) * recuo,
    dy: geometria.dy - Math.sin(rad) * recuo,
    tamanhoFonte: geometria.diametro * 0.26,
    traco: geometria.diametro * 0.05,
  };
}

/* ---------- Glifos simplificados (grade 24×24 do mockup) ---------- */

/** Comando de caminho no formato do Owlbear: [tipo, ...coords]
 *  0 mover, 1 linha, 2 quadrática, 4 cúbica, 5 fechar. */
export type ComandoGlifo = [number, ...number[]];

export interface GrupoGlifo {
  modo: "traco" | "preenchido";
  comandos: ComandoGlifo[];
}

const M = (x: number, y: number): ComandoGlifo => [0, x, y];
const L = (x: number, y: number): ComandoGlifo => [1, x, y];
const Q = (cx: number, cy: number, x: number, y: number): ComandoGlifo =>
  [2, cx, cy, x, y];
const C = (
  c1x: number, c1y: number, c2x: number, c2y: number,
  x: number, y: number,
): ComandoGlifo => [4, c1x, c1y, c2x, c2y, x, y];
const Z: ComandoGlifo = [5];

const circulo = (cx: number, cy: number, r: number): ComandoGlifo[] => {
  const k = r * 0.5523;
  return [
    M(cx + r, cy),
    C(cx + r, cy + k, cx + k, cy + r, cx, cy + r),
    C(cx - k, cy + r, cx - r, cy + k, cx - r, cy),
    C(cx - r, cy - k, cx - k, cy - r, cx, cy - r),
    C(cx + k, cy - r, cx + r, cy - k, cx + r, cy),
    Z,
  ];
};

/** Espiral do Atordoado: só a espiral, sem marcas decorativas. */
const espiral = (): ComandoGlifo[] => {
  const comandos: ComandoGlifo[] = [];
  const voltas = 1.75, passos = 28;
  for (let i = 0; i <= passos; i++) {
    const t = i / passos;
    const ang = t * voltas * Math.PI * 2 - Math.PI / 2;
    const r = 0.8 + t * 8.6;
    const x = 12 + r * Math.cos(ang), y = 12 + r * Math.sin(ang);
    comandos.push(i === 0 ? M(x, y) : L(x, y));
  }
  return comandos;
};

/**
 * Uma silhueta grossa por condição, sem detalhe interno miúdo
 * (catálogo simplificado do v9). Grupos separados só onde o
 * mockup mistura traço e preenchimento.
 */
export const GLIFOS_SELO: Record<string, GrupoGlifo[]> = {
  sangrando: [{ modo: "preenchido", comandos: [
    M(12, 2.4),
    C(9, 6, 4.8, 10.5, 4.8, 15),
    C(4.8, 19, 8, 21.6, 12, 21.6),
    C(16, 21.6, 19.2, 19, 19.2, 15),
    C(19.2, 10.5, 15, 6, 12, 2.4),
    Z,
  ] }],
  queimando: [{ modo: "preenchido", comandos: [
    M(12.4, 2),
    C(13.6, 6.2, 11.6, 8.2, 10, 10.2),
    C(8.4, 12.2, 7.4, 13.8, 7.4, 15.8),
    C(7.4, 18.6, 9.6, 20.8, 12.4, 20.8),
    C(15.2, 20.8, 17.4, 18.6, 17.4, 15.8),
    C(17.4, 14.2, 16.8, 12.9, 16, 11.7),
    C(15.5, 12.9, 14.7, 13.8, 13.6, 14.3),
    C(14.1, 10.4, 13.4, 6, 12.4, 2),
    Z,
  ] }],
  congelado: [{ modo: "traco", comandos: [
    M(12, 2.8), L(12, 21.2),
    M(4, 7.4), L(20, 16.6),
    M(20, 7.4), L(4, 16.6),
  ] }],
  envenenado: [
    { modo: "traco", comandos: [
      M(10, 3), L(14, 3),
      M(11, 3), L(11, 8.2), L(5.8, 18),
      Q(5.2, 21.6, 8, 21.6), L(16, 21.6),
      Q(18.8, 21.6, 18.2, 18), L(13, 8.2), L(13, 3),
    ] },
    { modo: "preenchido", comandos: [
      M(7.6, 15), L(16.4, 15), L(17.6, 17.6), L(6.4, 17.6), Z,
    ] },
  ],
  atordoado: [{ modo: "traco", comandos: espiral() }],
  enredado: [{ modo: "traco", comandos: [
    ...circulo(12, 12, 8.6),
    M(5.8, 5.8), L(18.2, 18.2),
    M(18.2, 5.8), L(5.8, 18.2),
  ] }],
  cego: [
    { modo: "traco", comandos: [
      M(2.6, 12), Q(12, 3.4, 21.4, 12), Q(12, 20.6, 2.6, 12), Z,
      M(4.4, 19.6), L(19.6, 4.4),
    ] },
    { modo: "preenchido", comandos: circulo(12, 12, 2.8) },
  ],
  amedrontado: [
    { modo: "traco", comandos: [
      M(6.2, 20.8), L(6.2, 12.2),
      C(6.2, 8.5, 8.8, 6, 12, 6),
      C(15.2, 6, 17.8, 8.5, 17.8, 12.2),
      L(17.8, 20.8), L(14.9, 18.4), L(12, 20.8), L(9.1, 18.4), Z,
    ] },
    { modo: "preenchido", comandos: [
      ...circulo(9.7, 11.4, 1.5), ...circulo(14.3, 11.4, 1.5),
    ] },
  ],
  lento: [{ modo: "traco", comandos: [
    M(6.5, 3.4), L(17.5, 3.4),
    M(6.5, 20.6), L(17.5, 20.6),
    M(8, 3.4), C(8, 8.4, 16, 8.5, 16, 12),
    C(16, 15.5, 8, 15.6, 8, 20.6),
    M(16, 3.4), C(16, 8.4, 8, 8.5, 8, 12),
    C(8, 15.5, 16, 15.6, 16, 20.6),
  ] }],
  dormindo: [{ modo: "traco", comandos: [
    M(20, 15.2),
    C(16.5, 17.5, 11.5, 17, 8.2, 13.8),
    C(5, 10.7, 5.2, 5.8, 9, 3.4),
    C(7, 6.8, 7.6, 10.6, 10, 13),
    C(12.6, 15.6, 16.6, 16.2, 20, 15.2),
    Z,
  ] }],
  silenciado: [{ modo: "traco", comandos: [
    M(4, 9.4), L(4, 14.6), L(7.6, 14.6), L(14, 19.4),
    L(14, 4.6), L(7.6, 9.4), Z,
    M(16.6, 9.6), L(21.4, 14.4),
    M(21.4, 9.6), L(16.6, 14.4),
  ] }],
  caido: [
    { modo: "preenchido", comandos: circulo(5.2, 15.8, 3.1) },
    { modo: "traco", comandos: [
      M(8.6, 17.4), L(15.6, 17.4), L(18.4, 13.4), L(21.2, 17.4),
      M(2.8, 21), L(21.2, 21),
    ] },
  ],
  personalizada: [
    { modo: "traco", comandos: [
      M(12, 3), L(21, 12), L(12, 21), L(3, 12), Z,
    ] },
    { modo: "preenchido", comandos: circulo(12, 12, 2.2) },
  ],
  vantagem: [{ modo: "traco", comandos: [
    M(4.4, 13.6), L(12, 6), L(19.6, 13.6),
    M(4.4, 19.8), L(12, 12.2), L(19.6, 19.8),
  ] }],
  bloqueio: [
    { modo: "traco", comandos: [
      M(12, 2.6), L(19.4, 5.2), L(19.4, 11.4),
      C(19.4, 16.6, 16.2, 20, 12, 21.6),
      C(7.8, 20, 4.6, 16.6, 4.6, 11.4),
      L(4.6, 5.2), Z,
    ] },
    { modo: "preenchido", comandos: circulo(12, 11.4, 2.4) },
  ],
  desvantagem: [{ modo: "traco", comandos: [
    M(4.4, 10.4), L(12, 18), L(19.6, 10.4),
    M(4.4, 4.2), L(12, 11.8), L(19.6, 4.2),
  ] }],
};

/**
 * Comandos do glifo já na cena: grade 24 escalada para 62% do
 * diâmetro do selo e centrada no centro do selo.
 */
export function comandosGlifoSelo(
  id: string, centro: { x: number; y: number }, diametroSelo: number,
): GrupoGlifo[] {
  const escala = (diametroSelo * FRACAO_GLIFO_SELO_CONDICAO) / 24;
  const tx = (x: number) => centro.x + (x - 12) * escala;
  const ty = (y: number) => centro.y + (y - 12) * escala;
  return (GLIFOS_SELO[id] ?? GLIFOS_SELO.personalizada).map((grupo) => ({
    modo: grupo.modo,
    comandos: grupo.comandos.map((comando) => {
      const [tipo, ...coords] = comando;
      return [tipo,
        ...coords.map((v, i) => (i % 2 === 0 ? tx(v) : ty(v)))] as ComandoGlifo;
    }),
  }));
}

/* ---------- Aplicação manual (Bastidores, sem macro) ---------- */

/**
 * Condição colocada à mão (Bastidores > Tokens e menu nativo
 * do token): entra na mesma lista `condicoes` da ficha que o
 * macro grava, então o selo no token, o chip na ficha e a
 * reorganização de posições funcionam igual — sem teste, sem
 * custo, sem fila. Duração "manual": não expira por turno nem
 * pede sustentação; sai quando alguém remove (chip na ficha
 * ou × no editor).
 * O nível é NÚMERO com + e −, sem limite superior (Mestre,
 * 2026-12-29) — nada de leve/média/grave aqui. Aplicar a
 * mesma de novo ACUMULA (nova entrada; o selo soma os níveis
 * e mostra o número). Nome vazio, nível inválido ou lista
 * cheia (30, teto da normalização) não muda nada.
 */
export function aplicarCondicaoManual(
  condicoes: CondicaoAtiva[],
  nova: { id: string; nome: string; nivel: number },
): CondicaoAtiva[] {
  const nome = nova.nome.trim().slice(0, 200);
  const nivel = Math.floor(Number(nova.nivel));
  if (!nome || !Number.isFinite(nivel) || nivel < 1
    || condicoes.length >= 30) return condicoes;
  const gravidade: GravidadeCondicao =
    nivel === 1 ? "leve" : nivel === 2 ? "media" : "grave";
  return [...condicoes, {
    id: nova.id, nome, gravidade, nivel,
    duracao: "manual", fonte: "Bastidores",
    aplicadaRodada: 0, aplicadaAgindoId: null,
    autorId: "", autorNome: "", sustentacaoPm: 0,
    aplicadaRevisao: -1, ultimaSustentacaoRevisao: -1,
  }];
}

/** Remove uma condição pelo id; as demais mantêm a ordem de
 *  aplicação (os selos se reorganizam sem buraco). */
export function removerCondicao(
  condicoes: CondicaoAtiva[], id: string,
): CondicaoAtiva[] {
  return condicoes.filter((c) => c.id !== id);
}
