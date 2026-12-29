/**
 * Rolador nativo do Degraus de Dados (adotado na v0.13.0).
 * Lógica pura, sem SDK e sem
 * biblioteca: conjunto escolhido por botões (padrão 2d8, menu que
 * só abre no clique de rolagem), degraus do sistema
 * d4/d6/d8/d10/d12, bônus de atributo somado à parte, dados
 * individuais no resumo. Dados poliédricos verdadeiros com física
 * própria em passo fixo (ver pesquisa-geometria-dados.md), desenhados
 * em Canvas 2D na mesa: sem biblioteca, sem WebGL, sem contexto
 * gráfico para perder.
 */

export const CONJUNTO_PADRAO = "2d8";
/** Degraus do sistema: únicos dados aceitos no conjunto. */
export const DEGRAUS = [4, 6, 8, 10, 12] as const;
/** Teto de dados por rolagem: protege a animação e o log. */
export const MAX_DADOS = 12;
/** Duração da animação CSS 3D (ms), igual no estilo.css. */
export const DURACAO_ANIMACAO_MS = 1500;
/** Notificação de resultado no centro superior: fica 5 s após
 *  assentar e some; nova rolagem substitui e reinicia os 5 s.
 *  O resultado persistente é o do log. */
export const DURACAO_NOTIFICACAO_MS = 5000;
/** CD padrão do popup de rolagem (0.0.8), ajustável antes de rolar. */
export const CD_PADRAO_POPUP = 9;

/**
 * Popup condensado de rolagem: atributo só é perguntado quando o
 * macro não o definiu; CD nasce no padrão e é ajustável.
 */
export function precisaPerguntarAtributo(
  atributoDefinido: string | null | undefined,
): boolean {
  return !atributoDefinido;
}
export function definirCd(cd: number): number {
  return Math.min(99, Math.max(0, Math.round(cd) || 0));
}
export function ajustarCd(cd: number, delta: number): number {
  return definirCd(Math.round(cd) + delta);
}

/**
 * Tipos de rolagem do popup (0.0.8): só Teste de Dificuldade pede
 * atributo/CD e conta para a iniciativa. Comum, Dano e
 * Riqueza têm rolagem própria — não contam para testes nem mexem
 * na iniciativa.
 */
export type TipoRolagem = "comum" | "teste" | "dano" | "riqueza";
export const TIPOS_ROLAGEM: { id: TipoRolagem; rotulo: string; icone: string }[] = [
  { id: "comum", rotulo: "Comum", icone: "🎲" },
  { id: "teste", rotulo: "Teste de Dificuldade", icone: "🎯" },
  { id: "dano", rotulo: "Dano", icone: "💥" },
  { id: "riqueza", rotulo: "Riqueza", icone: "🪙" },
];
export const tipoRolagemValido = (v: unknown): TipoRolagem =>
  TIPOS_ROLAGEM.some((t) => t.id === v) ? v as TipoRolagem : "teste";
export const tipoContaIniciativa = (tipo: TipoRolagem) => tipo === "teste";
export const tipoPedeAtributoCd = (tipo: TipoRolagem) => tipo === "teste";

/**
 * Dano (PDF Beta v1.9 §1.8): atributo não entra, só o Dado de
 * Dano da fonte. Alvo único tem Piso de Dano — resultado
 * individual abaixo da metade do máximo sobe para a metade.
 * Área NÃO usa piso: valor bruto (Esquiva do defensor reduz à
 * metade, isso é dele — não aplicar sozinho). Não aplica PV.
 */
export const pisoDado = (faces: number, valor: number): number =>
  Math.max(valor, faces / 2);
export function aplicarPisoDano(
  dados: DadoRolado[], emArea: boolean,
): { bruto: number; final: number; dadosFinais: DadoRolado[] } {
  const bruto = dados.reduce((soma, d) => soma + d.valor, 0);
  const dadosFinais = emArea ? dados
    : dados.map((d) => ({ faces: d.faces, valor: pisoDado(d.faces, d.valor) }));
  return { bruto, dadosFinais,
    final: dadosFinais.reduce((soma, d) => soma + d.valor, 0) };
}

/**
 * Riqueza (PDF §4.1): custo é categoria (1–5) e quantidade de
 * rolagens (x1–x4) do Dado de Riqueza da categoria do custo.
 * Resultado ≠1 mantém o dado; 1 reduz um degrau
 * (d10→d8→d6→d4); 1 no d4 esgota a categoria (categoria 1
 * esgota a riqueza; demais caem 1 categoria). Esgotar antes de
 * completar: compra não se realiza e nada se perde. Conversão
 * de categoria menor fica manual por ora.
 */
export interface PassoRiqueza { dado: number; valor: number; depois: number | null }
export interface ResultadoCustoRiqueza {
  passos: PassoRiqueza[];
  completou: boolean;
  compraRealiza: boolean;
  esgotou: boolean;
  /** Dado final da categoria do custo; null se esgotou. */
  dadoFinal: number | null;
  /** Categoria após a compra (0 = riqueza esgotada). */
  categoriaFinal: number;
}
const DEGRAUS_RIQUEZA = [4, 6, 8, 10];
export function simularCustoRiqueza(
  categoria: number, dadoInicial: number, quantidade: number,
  rolar: (faces: number) => number,
): ResultadoCustoRiqueza {
  const cat = Math.min(5, Math.max(1, Math.round(categoria)));
  const qtd = Math.min(4, Math.max(1, Math.round(quantidade)));
  let dado: number | null = DEGRAUS_RIQUEZA.includes(dadoInicial)
    ? dadoInicial : null;
  const passos: PassoRiqueza[] = [];
  while (dado !== null && passos.length < qtd) {
    const valor = rolar(dado);
    const depois: number | null = valor !== 1 ? dado
      : dado === 4 ? null
      : DEGRAUS_RIQUEZA[DEGRAUS_RIQUEZA.indexOf(dado) - 1];
    passos.push({ dado, valor, depois });
    dado = depois;
  }
  const esgotou = dado === null;
  const completou = passos.length === qtd;
  const compraRealiza = completou;
  return {
    passos, completou, compraRealiza, esgotou,
    // Não realizou = nada se perde: dado e categoria intactos.
    dadoFinal: compraRealiza ? dado : dadoInicial,
    categoriaFinal: compraRealiza && esgotou ? cat - 1 : cat,
  };
}

export interface DadoRolado { faces: number; valor: number }

/**
 * Valida dados vindos de broadcast/URL para a mesa (revisão
 * P0 9): só degraus do sistema, valor inteiro em 1..faces e no
 * máximo MAX_DADOS — dado inválido/ilimitado congelava todos os
 * clientes ou prendia o modal tela-cheia para sempre.
 */
export function validarDadosMesa(bruto: unknown): DadoRolado[] {
  if (!Array.isArray(bruto)) return [];
  const validos: DadoRolado[] = [];
  for (const d of bruto) {
    if (!d || typeof d !== "object") continue;
    const faces = (d as { faces?: unknown }).faces;
    const valor = (d as { valor?: unknown }).valor;
    if (typeof faces !== "number" || typeof valor !== "number") continue;
    if (!(DEGRAUS as readonly number[]).includes(faces)) continue;
    if (!Number.isInteger(valor) || valor < 1 || valor > faces) continue;
    validos.push({ faces, valor });
    if (validos.length >= MAX_DADOS) break;
  }
  return validos;
}
export interface ResultadoNativo {
  dados: DadoRolado[];
  somaDados: number;
  bonus: number;
  total: number;
  /** Notação completa, ex.: "2d8+1" (conjunto + bônus). */
  notacao: string;
  /** Resumo com dados individuais, ex.: "[7, 2] 9 + 1 = 10". */
  resumo: string;
}

export class ErroRolador extends Error {
  constructor(mensagem: string) {
    super(mensagem);
    this.name = "ErroRolador";
  }
}

interface Termo { quantidade: number; faces: number }

/**
 * Lê o conjunto ("2d8", "d8+d10", "3d6", "1d12") em termos.
 * Só degraus do sistema; qualquer outra coisa é erro claro,
 * nunca rolagem silenciosa errada.
 */
export function analisarConjunto(conjunto: string): Termo[] {
  const limpo = conjunto.replace(/\s+/g, "").toLowerCase();
  if (!limpo) {
    throw new ErroRolador(`Escreva o conjunto, ex.: ${CONJUNTO_PADRAO}.`);
  }
  const termos: Termo[] = [];
  let total = 0;
  for (const parte of limpo.split("+")) {
    const m = /^(\d*)d(\d+)$/.exec(parte);
    if (!m) {
      throw new ErroRolador(
        `Conjunto não entendido: "${conjunto}". Use ex.: 2d8 ou d8+d10.`);
    }
    const quantidade = m[1] === "" ? 1 : Number(m[1]);
    const faces = Number(m[2]);
    if (!(DEGRAUS as readonly number[]).includes(faces)) {
      throw new ErroRolador(
        `d${faces} não é degrau do sistema — use d4, d6, d8, d10 ou d12.`);
    }
    if (quantidade < 1) {
      throw new ErroRolador("Quantidade de dados precisa ser pelo menos 1.");
    }
    total += quantidade;
    if (total > MAX_DADOS) {
      throw new ErroRolador(`No máximo ${MAX_DADOS} dados por rolagem.`);
    }
    termos.push({ quantidade, faces });
  }
  return termos;
}

/** Notação completa: conjunto normalizado + bônus (0 some). */
export function montarNotacao(conjunto: string, bonus: number): string {
  const base = analisarConjunto(conjunto)
    .map((t) => `${t.quantidade === 1 ? "" : t.quantidade}d${t.faces}`)
    .join("+");
  if (bonus > 0) return `${base}+${bonus}`;
  if (bonus < 0) return `${base}-${Math.abs(bonus)}`;
  return base;
}

/**
 * Seletor de dados por botões, sem digitar notação e sem botão
 * de tirar (Mestre, 2026-12-29): Comum/Teste são sempre um par
 * (padrão 2d8); clicar num dado troca um dos dois — 2d8, clique
 * no d10 vira d8+d10 — e clicar de novo no mesmo forma o par
 * dele (2d10), removendo o outro. A ordem dos cliques é a fila:
 * o clique novo entra e o mais antigo sai. Dano é a exceção ao
 * padrão de dois: nasce com um dado, mas o clique adiciona
 * mais dados (clique direito tira um); Riqueza tem seletor
 * próprio de um dado.
 */
export type SelecaoDados = Readonly<Record<number, number>>;

/** Padrão ao abrir o menu de rolagem: 2d8. */
export function selecaoPadrao(): Record<number, number> {
  return { 4: 0, 6: 0, 8: 2, 10: 0, 12: 0 };
}

/** Par padrão do Teste já deslocado pela vantagem/desvantagem
 *  aplicada: 2d10 com vantagem, 2d6 com desvantagem. */
export function dadosPadraoTeste(
  efeito: "vantagem" | "desvantagem" | null,
): number[] {
  return deslocarDadosDegrau([8, 8],
    efeito === "vantagem" ? 1 : efeito === "desvantagem" ? -1 : 0);
}

export function totalSelecao(selecao: SelecaoDados): number {
  return DEGRAUS.reduce((soma, faces) => soma + (selecao[faces] ?? 0), 0);
}

/** Seleção (quantidades) -> dados individuais, em ordem de
 *  degrau. Só degraus do sistema, quantidades inteiras. */
export function expandirSelecao(selecao: SelecaoDados): number[] {
  const dados: number[] = [];
  for (const faces of DEGRAUS) {
    const qtd = Math.max(0, Math.floor(selecao[faces] ?? 0));
    for (let i = 0; i < qtd; i += 1) dados.push(faces);
  }
  return dados;
}

/** Dados individuais -> seleção (quantidades por degrau). */
export function selecaoDeDados(dados: readonly number[]): Record<number, number> {
  const selecao: Record<number, number> = {};
  for (const faces of dados) {
    if ((DEGRAUS as readonly number[]).includes(faces)) {
      selecao[faces] = (selecao[faces] ?? 0) + 1;
    }
  }
  return selecao;
}

/**
 * Clique no seletor em par: o dado clicado entra como o mais
 * recente e a seleção fica com `quantidade` dados (2 no
 * Comum/Teste, 1 no Comum nascido de um dado só). 2d8 + clique
 * d10 = [8, 10]; + clique d10 = [10, 10]. Seleção curta
 * completa com o clicado; longa fica com os mais recentes.
 * Degrau fora do sistema não muda nada.
 */
export function clicarDadoSelecao(
  dados: readonly number[], faces: number, quantidade: number,
): number[] {
  const validos = dados.filter((d) =>
    (DEGRAUS as readonly number[]).includes(d));
  if (!(DEGRAUS as readonly number[]).includes(faces)) return validos;
  const alvo = Math.max(1, Math.min(MAX_DADOS, Math.floor(quantidade)));
  const fila = [...(alvo > 1 ? validos.slice(-(alvo - 1)) : []), faces];
  while (fila.length < alvo) fila.unshift(faces);
  return fila;
}

/**
 * Dano (Mestre, 2026-12-29): nasce com um dado, mas permite
 * selecionar mais de um — cada clique adiciona um dado do
 * degrau clicado, até o teto da rolagem. Degrau fora do
 * sistema não muda nada.
 */
export function adicionarDadoSelecao(
  dados: readonly number[], faces: number,
): number[] {
  const validos = dados.filter((d) =>
    (DEGRAUS as readonly number[]).includes(d));
  if (!(DEGRAUS as readonly number[]).includes(faces)) return validos;
  if (validos.length >= MAX_DADOS) return validos;
  return [...validos, faces];
}

/**
 * Clique direito no Dano tira um dado do degrau clicado (o
 * mais recente dele), sem botão de menos. Nunca zera: o dano
 * fica com pelo menos um dado.
 */
export function removerDadoSelecao(
  dados: readonly number[], faces: number,
): number[] {
  const validos = dados.filter((d) =>
    (DEGRAUS as readonly number[]).includes(d));
  if (validos.length <= 1) return validos;
  const i = validos.lastIndexOf(faces);
  if (i < 0) return validos;
  return [...validos.slice(0, i), ...validos.slice(i + 1)];
}

/** Um dado sobe/desce um degrau da escada, travado em d4/d12. */
export function deslocarDadoDegrau(faces: number, delta: number): number {
  const i = DEGRAUS.indexOf(faces as typeof DEGRAUS[number]);
  if (i < 0) return faces;
  return DEGRAUS[Math.max(0, Math.min(DEGRAUS.length - 1, i + delta))];
}

/** Vantagem/desvantagem (Mestre): cada dado do teste sobe ou
 *  desce um degrau de categoria (2d8 -> 2d10 / 2d6), travado
 *  nas pontas d4/d12. */
export function deslocarDadosDegrau(
  dados: readonly number[], delta: number,
): number[] {
  return dados.map((faces) => deslocarDadoDegrau(faces, delta));
}

export function deslocarSelecaoDegrau(
  selecao: SelecaoDados, delta: number,
): SelecaoDados {
  return selecaoDeDados(
    deslocarDadosDegrau(expandirSelecao(selecao), delta));
}

/** Conjunto da seleção ("2d8", "d8+d10"); vazio = nenhum dado. */
export function conjuntoDaSelecao(selecao: SelecaoDados): string {
  return DEGRAUS
    .filter((faces) => (selecao[faces] ?? 0) > 0)
    .map((faces) => `${selecao[faces] === 1 ? "" : selecao[faces]}d${faces}`)
    .join("+");
}

/** Prévia do menu: "2d8 + 1" (bônus do atributo); sem dados,
 *  pede a escolha em vez de mostrar notação vazia. */
export function previaSelecao(selecao: SelecaoDados, bonus: number): string {
  const conjunto = conjuntoDaSelecao(selecao);
  if (!conjunto) return "Escolha os dados";
  if (bonus > 0) return `${conjunto} + ${bonus}`;
  if (bonus < 0) return `${conjunto} − ${Math.abs(bonus)}`;
  return conjunto;
}

/** Modificador da rolagem avulsa (guia Dados): +/− ajustável,
 *  preso a ±99 como nos seletores de referência. */
export const MODIFICADOR_MAXIMO = 99;
export function ajustarModificador(modificador: number, delta: number): number {
  return Math.max(-MODIFICADOR_MAXIMO,
    Math.min(MODIFICADOR_MAXIMO, modificador + delta));
}

/** Um dado justo via crypto (rejeição, sem viés de módulo). */
export function rolarDado(
  faces: number,
  aleatorio: () => number = aleatorioCrypto,
): number {
  // aleatorio() devolve inteiro em [0, 2^32); rejeita a faixa que
  // enviesaria o módulo.
  const limite = Math.floor(2 ** 32 / faces) * faces;
  let x = aleatorio();
  while (x >= limite) x = aleatorio();
  return (x % faces) + 1;
}

function aleatorioCrypto(): number {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0];
}

/**
 * Rola o conjunto + bônus. Resultado nasce pronto (a animação é
 * só apresentação): dados individuais, soma, total e resumo no
 * formato que o log já usava com o Dice+.
 */
export function rolarConjunto(
  conjunto: string,
  bonus: number,
  aleatorio: () => number = aleatorioCrypto,
): ResultadoNativo {
  const termos = analisarConjunto(conjunto);
  const dados: DadoRolado[] = [];
  for (const termo of termos) {
    for (let i = 0; i < termo.quantidade; i += 1) {
      dados.push({ faces: termo.faces, valor: rolarDado(termo.faces, aleatorio) });
    }
  }
  const somaDados = dados.reduce((s, d) => s + d.valor, 0);
  const total = somaDados + bonus;
  const lista = `[${dados.map((d) => d.valor).join(", ")}]`;
  const resumo = bonus === 0
    ? `${lista} = ${total}`
    : `${lista} ${somaDados} ${bonus > 0 ? "+" : "−"} ${Math.abs(bonus)} = ${total}`;
  return {
    dados, somaDados, bonus, total,
    notacao: montarNotacao(conjunto, bonus), resumo,
  };
}


/** Cores chapadas por degrau (desenho aprovado pelo Mestre):
 *  degradê do vermelho denso do d4 ao azul leve do d12. */
export const CORES_DEGRAU: Record<number, string> = {
  4: "#c62828", 6: "#ef6c00", 8: "#f9a825", 10: "#66bb6a", 12: "#90caf9",
};
/**
 * Grau do teste (PDF Beta v1.9 §1.3): sucesso crítico a partir de
 * CD+4, falha crítica até CD−4. Cores na lógica do degradê dos
 * dados: vermelho denso (d4) → azul leve (d12).
 */
export interface GrauResultado { rotulo: string; cor: string }
export function grauResultado(total: number, cd: number): GrauResultado {
  if (total >= cd + 4) return { rotulo: "SUCESSO CRÍTICO", cor: "#90caf9" };
  if (total >= cd) return { rotulo: "SUCESSO", cor: "#66bb6a" };
  if (total <= cd - 4) return { rotulo: "FALHA CRÍTICA", cor: "#c62828" };
  return { rotulo: "FALHA", cor: "#ef6c00" };
}

/** Número do dado: PRETO PURO, em todas as faces (pedido repetido). */
export const COR_NUMERO = "#000";

/** Escurece a cor chapada para as faces laterais (volume sem sombra). */
export function escurecerCor(hex: string, fator: number): string {
  const n = parseInt(hex.slice(1), 16);
  const canal = (v: number) => Math.max(0, Math.min(255, Math.round(v * fator)));
  const r = canal((n >> 16) & 255), g = canal((n >> 8) & 255), b = canal(n & 255);
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}


/**
 * Geometria verdadeira dos dados (pesquisa-geometria-dados.md):
 * malha poliédrica por degrau, pré-computada UMA vez e reutilizada
 * (performance: nada de geometria recalculada por quadro).
 * d4 tetraedro, d6 cubo, d8 octaedro, d10 trapezoedro pentagonal
 * (pipa, anéis girados 36°), d12 dodecaedro. Faces extraídas dos
 * vértices pelas normais — planas de verdade, sem tabela manual.
 */
export type Vec3 = readonly [number, number, number];

export interface FaceMalha {
  valor: number;
  /** Índices dos vértices, em ordem ao redor da face. */
  vertices: number[];
  /** Normal unitária local (para fora). */
  normal: Vec3;
  centroide: Vec3;
  /** Onde o número é desenhado: incentro da face (extremidade larga
   *  da pipa no d10), pré-computado. */
  numeroPosicao: Vec3;
  /** Distância do número à aresta mais próxima (limita a fonte). */
  numeroRaio: number;
}

export interface MalhaDado {
  faces: number;
  vertices: Vec3[];
  listaFaces: FaceMalha[];
  /** d4: valor escrito em cada vértice (face oposta), leitura pelo topo. */
  valorNoVertice: number[];
}

/**
 * Posição do número de um vértice do d4 numa face: recuado do
 * vértice em direção ao centroide da face, como no dado real
 * (número perto de cada canto, DENTRO da silhueta). Combinação
 * convexa vértice→centroide: sempre no interior do triângulo.
 */
export const RECUO_NUMERO_D4 = 0.42;
export function posicaoNumeroD4(vertice: Vec3, centroide: Vec3): Vec3 {
  return [
    vertice[0] + (centroide[0] - vertice[0]) * RECUO_NUMERO_D4,
    vertice[1] + (centroide[1] - vertice[1]) * RECUO_NUMERO_D4,
    vertice[2] + (centroide[2] - vertice[2]) * RECUO_NUMERO_D4,
  ];
}

const PHI = (1 + Math.sqrt(5)) / 2;
const norm3 = (v: number[]): Vec3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const dot3 = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

function verticesBrutos(faces: number): number[][] {
  if (faces === 4) return [[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];
  if (faces === 6) {
    const v: number[][] = [];
    for (const x of [-1,1]) for (const y of [-1,1]) for (const z of [-1,1]) v.push([x,y,z]);
    return v;
  }
  if (faces === 8) return [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
  if (faces === 12) {
    const v: number[][] = [];
    for (const x of [-1,1]) for (const y of [-1,1]) for (const z of [-1,1]) v.push([x,y,z]);
    for (const s1 of [-1,1]) for (const s2 of [-1,1]) {
      v.push([0, s1 * PHI, s2 / PHI]);
      v.push([s1 / PHI, 0, s2 * PHI]);
      v.push([s1 * PHI, s2 / PHI, 0]);
    }
    return v;
  }
  // d10 trapezoedro pentagonal de jogo: ápices + anéis girados 36°.
  // Planaridade da pipa fixa H ≈ 9,472·a; a proporção do dado físico
  // (22 mm ponta a ponta × 16 mm de cintura, pesquisa) fixa
  // H/raio ≈ 1,375 — mais redondo que o canônico alongado.
  const H = 1.375, a = H / 9.472135955, v: number[][] = [[0, H, 0], [0, -H, 0]];
  for (let k = 0; k < 5; k += 1) {
    const t = (k * 72 * Math.PI) / 180;
    v.push([Math.cos(t), a, Math.sin(t)]);
  }
  for (let k = 0; k < 5; k += 1) {
    const t = ((k * 72 + 36) * Math.PI) / 180;
    v.push([Math.cos(t), -a, Math.sin(t)]);
  }
  return v;
}

function normaisBrutas(faces: number): number[][] {
  if (faces === 4) return verticesBrutos(4).map((v) => [-v[0], -v[1], -v[2]]);
  if (faces === 6) return [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
  if (faces === 8) {
    const v: number[][] = [];
    for (const x of [-1,1]) for (const y of [-1,1]) for (const z of [-1,1]) v.push([x,y,z]);
    return v;
  }
  // d12: normais = vértices do icosaedro (dual).
  const v: number[][] = [];
  for (const s1 of [-1,1]) for (const s2 of [-1,1]) {
    v.push([0, s1, s2 * PHI]);
    v.push([s1, s2 * PHI, 0]);
    v.push([s1 * PHI, 0, s2]);
  }
  return v;
}

function construirMalha(faces: number): MalhaDado {
  const brutos = verticesBrutos(faces);
  const raio = Math.max(...brutos.map((v) => Math.hypot(v[0], v[1], v[2])));
  const vertices: Vec3[] = brutos.map((v) =>
    [v[0] / raio, v[1] / raio, v[2] / raio] as Vec3);
  let indices: number[][];
  if (faces === 10) {
    // Pipa: ápice + dois vértices do anel + correspondente do outro.
    indices = [];
    for (let k = 0; k < 5; k += 1) {
      const u = 2 + k, u2 = 2 + ((k + 1) % 5), l = 7 + k, l2 = 7 + ((k + 1) % 5);
      indices.push([0, u, l, u2]);
      indices.push([1, l2, u2, l]);
    }
  } else {
    indices = normaisBrutas(faces).map((nBruta) => {
      const n = norm3(nBruta);
      const dMax = Math.max(...vertices.map((v) => dot3(v, n)));
      const daFace = vertices
        .map((v, i) => ({ v, i }))
        .filter(({ v }) => dot3(v, n) > dMax - 1e-6);
      // Ordena ao redor do eixo da normal.
      const ref = Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
      const u = norm3([
        n[1] * ref[2] - n[2] * ref[1],
        n[2] * ref[0] - n[0] * ref[2],
        n[0] * ref[1] - n[1] * ref[0],
      ]);
      const w: Vec3 = [
        n[1] * u[2] - n[2] * u[1],
        n[2] * u[0] - n[0] * u[2],
        n[0] * u[1] - n[1] * u[0],
      ];
      return daFace
        .sort((p, q) =>
          Math.atan2(dot3(p.v, w), dot3(p.v, u))
          - Math.atan2(dot3(q.v, w), dot3(q.v, u)))
        .map(({ i }) => i);
    });
  }
  const listaFaces: FaceMalha[] = indices.map((verts) => {
    const centro: Vec3 = [
      verts.reduce((s, i) => s + vertices[i][0], 0) / verts.length,
      verts.reduce((s, i) => s + vertices[i][1], 0) / verts.length,
      verts.reduce((s, i) => s + vertices[i][2], 0) / verts.length,
    ];
    // Normal verdadeira pelo método de Newell sobre os vértices.
    let nx = 0, ny = 0, nz = 0;
    verts.forEach((vi, i) => {
      const a = vertices[vi], b = vertices[verts[(i + 1) % verts.length]];
      nx += (a[1] - b[1]) * (a[2] + b[2]);
      ny += (a[2] - b[2]) * (a[0] + b[0]);
      nz += (a[0] - b[0]) * (a[1] + b[1]);
    });
    let normal = norm3([nx, ny, nz]);
    if (dot3(normal, centro) < 0) {
      normal = [-normal[0], -normal[1], -normal[2]];
      verts = [...verts].reverse();
    }
    // Número no incentro: ponto interior mais longe das arestas.
    // Busca sobre o eixo de simetria quando é pipa (d10: ápice →
    // vértice oposto, extremidade larga); senão, centroide.
    const distAresta = (p: Vec3, a: Vec3, b: Vec3): number => {
      const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const ap = [p[0] - a[0], p[1] - a[1], p[2] - a[2]];
      const t = Math.max(0, Math.min(1,
        (ap[0] * ab[0] + ap[1] * ab[1] + ap[2] * ab[2])
        / (ab[0] * ab[0] + ab[1] * ab[1] + ab[2] * ab[2] || 1)));
      return Math.hypot(ap[0] - ab[0] * t, ap[1] - ab[1] * t,
        ap[2] - ab[2] * t);
    };
    const raioEm = (p: Vec3): number => Math.min(...verts.map((vi, i) =>
      distAresta(p, vertices[vi], vertices[verts[(i + 1) % verts.length]])));
    let numeroPosicao = centro;
    if (faces === 10) {
      const apice = vertices[verts[0]], oposto = vertices[verts[2]];
      let melhorRaio = -1;
      for (let k = 0; k <= 40; k += 1) {
        const t = k / 40;
        const p: Vec3 = [
          apice[0] + (oposto[0] - apice[0]) * t,
          apice[1] + (oposto[1] - apice[1]) * t,
          apice[2] + (oposto[2] - apice[2]) * t,
        ];
        const r = raioEm(p);
        if (r > melhorRaio) { melhorRaio = r; numeroPosicao = p; }
      }
    }
    return {
      valor: 0, vertices: verts, normal, centroide: centro,
      numeroPosicao, numeroRaio: raioEm(numeroPosicao),
    };
  });
  // Valores: faces opostas somam faces+1 (convenção clássica).
  let baixo = 1;
  for (const face of listaFaces) {
    if (face.valor) continue;
    face.valor = baixo;
    const oposta = listaFaces.find((f) =>
      !f.valor && dot3(f.normal, face.normal) < -0.999);
    if (oposta) oposta.valor = faces + 1 - baixo;
    baixo += 1;
  }
  const valorNoVertice = vertices.map((v) => {
    let melhor = listaFaces[0], menor = Infinity;
    for (const f of listaFaces) {
      const d = dot3(f.normal, norm3([...v]));
      if (d < menor) { menor = d; melhor = f; }
    }
    return melhor.valor;
  });
  return { faces, vertices, listaFaces, valorNoVertice };
}

const MALHAS = new Map<number, MalhaDado>();
/** Malha pré-computada uma vez por degrau e reutilizada sempre. */
export function malhaDoDado(faces: number): MalhaDado {
  let malha = MALHAS.get(faces);
  if (!malha) {
    malha = construirMalha(faces);
    MALHAS.set(faces, malha);
  }
  return malha;
}

/** Quatérnio [x, y, z, w]. */
export type Quat = readonly [number, number, number, number];

export function girarVec(q: Quat, v: Vec3): Vec3 {
  const [x, y, z, w] = q;
  const ux = y * v[2] - z * v[1], uy = z * v[0] - x * v[2], uz = x * v[1] - y * v[0];
  const uux = y * uz - z * uy, uuy = z * ux - x * uz, uuz = x * uy - y * ux;
  return [
    v[0] + 2 * (w * ux + uux),
    v[1] + 2 * (w * uy + uuy),
    v[2] + 2 * (w * uz + uuz),
  ];
}

/** Valor lido no dado assentado: face de cima (d4: face de baixo,
 *  cujo valor está escrito no vértice do topo). */
export function valorAssentado(malha: MalhaDado, q: Quat): number {
  let melhor = malha.listaFaces[0], melhorY = -Infinity;
  for (const f of malha.listaFaces) {
    const y = girarVec(q, f.normal)[1] * (malha.faces === 4 ? -1 : 1);
    if (y > melhorY) { melhorY = y; melhor = f; }
  }
  return melhor.valor;
}

export interface Trajetoria {
  /** Quadros a 60 Hz, planos: [x, y, z, qx, qy, qz, qw] por quadro. */
  quadros: Float32Array;
  duracaoMs: number;
  valorFinal: number;
  tentativas: number;
}

const PASSO = 1 / 240;
const GRAVIDADE = 22;
const RESTITUICAO = 0.32;

function rngSemente(semente: number): () => number {
  let estado = semente >>> 0 || 1;
  return () => {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Uma simulação física completa (passo fixo, sem alocação no laço:
 * só escalares locais). Lançamento com velocidade e rotação próprias,
 * gravidade, impulso de contato com restituição e atrito no ponto de
 * contato (torque real), atrito de rolamento e assentamento para a
 * face plana mais próxima quando a energia acaba. Devolve os quadros
 * e o valor que a física assentou.
 */
function simular(
  malha: MalhaDado, aleatorio: () => number, alvoReserva: number,
): { quadros: Float32Array; valor: number } {
  const verts = malha.vertices;
  // Lançamento: entra da esquerda, voando e girando.
  let px = -3.4, py = 2.1 + aleatorio() * 0.7, pz = (aleatorio() - 0.5) * 0.8;
  let vx = 2.5 + aleatorio() * 0.9, vy = 0.6 + aleatorio() * 0.8;
  let vz = (aleatorio() - 0.5) * 0.7;
  let qx = aleatorio() - 0.5, qy = aleatorio() - 0.5;
  let qz = aleatorio() - 0.5, qw = aleatorio() - 0.5;
  const ql = Math.hypot(qx, qy, qz, qw) || 1;
  qx /= ql; qy /= ql; qz /= ql; qw /= ql;
  const eixo = norm3([aleatorio() - 0.5, aleatorio() - 0.5, aleatorio() - 0.5]);
  const giro = 9 + aleatorio() * 7;
  let wx = eixo[0] * giro, wy = eixo[1] * giro, wz = eixo[2] * giro;

  const quadros: number[] = [];
  const maxPassos = Math.round(2.0 / PASSO);
  let assentado = 0;
  for (let passo = 0; passo < maxPassos; passo += 1) {
    vy -= GRAVIDADE * PASSO;
    px += vx * PASSO; py += vy * PASSO; pz += vz * PASSO;
    // Integra orientação: q += 0,5 * ω_quat ⊗ q.
    const dqx = 0.5 * (wx * qw + wy * qz - wz * qy);
    const dqy = 0.5 * (-wx * qz + wy * qw + wz * qx);
    const dqz = 0.5 * (wx * qy - wy * qx + wz * qw);
    const dqw = 0.5 * (-wx * qx - wy * qy - wz * qz);
    qx += dqx * PASSO; qy += dqy * PASSO; qz += dqz * PASSO; qw += dqw * PASSO;
    const nl = Math.hypot(qx, qy, qz, qw) || 1;
    qx /= nl; qy /= nl; qz /= nl; qw /= nl;

    // Contato com o plano da mesa pelo vértice mais baixo.
    let baixoY = Infinity, rx = 0, ry = 0, rz = 0;
    for (const v of verts) {
      const r = girarVec([qx, qy, qz, qw], v);
      if (r[1] < baixoY) { baixoY = r[1]; rx = r[0]; ry = r[1]; rz = r[2]; }
    }
    const penetracao = -(py + baixoY);
    if (penetracao > 0) {
      py += penetracao;
      if (vy < -0.9) {
        // Quique: impulso com restituição e atrito no ponto de
        // contato — torque real Δω = r × J / I.
        const jy = -(1 + RESTITUICAO) * vy;
        const jx = -vx * 0.3, jz = -vz * 0.3;
        vx += jx; vy += jy; vz += jz;
        const invI = 1.6;
        wx += (ry * jz - rz * jy) * invI;
        wy += (rz * jx - rx * jz) * invI;
        wz += (rx * jy - ry * jx) * invI;
      } else if (vy < 0) {
        vy = 0; // apoiado: sem impulso repetido injetando giro
      }
      // Atrito de rolamento.
      const freio = Math.max(0, 1 - 4.5 * PASSO);
      vx *= freio; vz *= freio;
      const freioGiro = Math.max(0, 1 - 7 * PASSO);
      wx *= freioGiro; wy *= freioGiro; wz *= freioGiro;
    }
    if (py < 1.2 && passo > 120) {
      const perto = Math.max(0, 1 - 3.5 * PASSO);
      wx *= perto; wy *= perto; wz *= perto; vx *= perto; vz *= perto;
    }
    const velocidade = Math.hypot(vx, vy, vz);
    const giroAtual = Math.hypot(wx, wy, wz);
    if (penetracao > -0.05 && passo > 210 && velocidade < 2.2 && giroAtual < 7) {
      // Assentamento: desliza para a face plana mais próxima
      // (ou para o alvo, só na reserva quando nenhum candidato serve).
      const alvo = alvoReserva > 0
        ? malha.listaFaces.find((f) => f.valor === alvoReserva)!
        : null;
      const faceAlvo = alvo ?? malha.listaFaces.reduce((melhor, f) =>
        girarVec([qx, qy, qz, qw], f.normal)[1]
          * (malha.faces === 4 ? -1 : 1)
        > girarVec([qx, qy, qz, qw], melhor.normal)[1]
          * (malha.faces === 4 ? -1 : 1) ? f : melhor);
      const n = girarVec([qx, qy, qz, qw], faceAlvo.normal);
      const cima = malha.faces === 4 ? -1 : 1;
      // Eixo/ângulo que leva a normal ao "cima" (ou "baixo", d4).
      let ax = -n[2] * cima, ay = 0, az = n[0] * cima; // eixo = n × cima
      const al = Math.hypot(ax, ay, az);
      const cosAng = Math.max(-1, Math.min(1, n[1] * cima));
      if (al > 1e-6) {
        ax /= al; az /= al;
        const ang = Math.acos(cosAng) * Math.min(1, (passo > 360 ? 22 : 11) * PASSO);
        const s = Math.sin(ang / 2), c = Math.cos(ang / 2);
        // q' = qAlinhamento ⊗ q (rotação no mundo).
        const gx = s * ax, gz = s * az;
        const nqx = c * qx + gx * qw - gz * qy;
        const nqy = c * qy + gz * qx - gx * qz;
        const nqz = c * qz + gz * qw + gx * qy;
        const nqw = c * qw - gx * qx - gz * qz;
        const l2 = Math.hypot(nqx, nqy, nqz, nqw) || 1;
        qx = nqx / l2; qy = nqy / l2; qz = nqz / l2; qw = nqw / l2;
      }
      vx *= 0.86; vz *= 0.86; wx *= 0.8; wy *= 0.8; wz *= 0.8; if (vy < 0) vy = 0;
      if (cosAng > 0.999 && velocidade < 0.4) assentado += 1;
      else assentado = 0;
    } else {
      assentado = 0;
    }
    if (passo % 4 === 0) quadros.push(px, py, pz, qx, qy, qz, qw);
    if (assentado > 24) break;
  }
  // Correção final de assentamento (padrão dos roladores físicos):
  // alinha exatamente na face plana mais próxima/alvo da reserva.
  {
    const faceFinal = alvoReserva > 0
      ? malha.listaFaces.find((f) => f.valor === alvoReserva)!
      : malha.listaFaces.reduce((melhor, f) =>
        girarVec([qx, qy, qz, qw], f.normal)[1]
          * (malha.faces === 4 ? -1 : 1)
        > girarVec([qx, qy, qz, qw], melhor.normal)[1]
          * (malha.faces === 4 ? -1 : 1) ? f : melhor);
    const n = girarVec([qx, qy, qz, qw], faceFinal.normal);
    const cima = malha.faces === 4 ? -1 : 1;
    let ax = -n[2] * cima, az = n[0] * cima;
    const al = Math.hypot(ax, az);
    if (al > 1e-9) {
      ax /= al; az /= al;
      const ang = Math.acos(Math.max(-1, Math.min(1, n[1] * cima)));
      const sn = Math.sin(ang / 2), cs = Math.cos(ang / 2);
      const gx = sn * ax, gz = sn * az;
      const nqx = cs * qx + gx * qw - gz * qy;
      const nqy = cs * qy + gz * qx - gx * qz;
      const nqz = cs * qz + gz * qw + gx * qy;
      const nqw = cs * qw - gx * qx - gz * qz;
      const l2 = Math.hypot(nqx, nqy, nqz, nqw) || 1;
      qx = nqx / l2; qy = nqy / l2; qz = nqz / l2; qw = nqw / l2;
    }
    // Altura de repouso exata sobre a face assentada.
    let baixo = Infinity;
    for (const v of verts) baixo = Math.min(baixo, girarVec([qx, qy, qz, qw], v)[1]);
    py = -baixo;
  }
  quadros.push(px, py, pz, qx, qy, qz, qw);
  return {
    quadros: new Float32Array(quadros),
    valor: valorAssentado(malha, [qx, qy, qz, qw]),
  };
}

/**
 * Trajetória da rolagem: o valor já foi sorteado (crypto) e
 * transmitido para sincronia; aqui escolhe-se o LANÇAMENTO cuja
 * física assenta naturalmente nessa face — a trajetória exibida é
 * simulação de verdade do início ao fim, sem giro artificial para
 * "chegar" no número. Semente determinística: todos os clientes
 * veem a mesma trajetória. Busca limitada e barata (cada simulação
 * são ~500 passos escalares).
 */
export function trajetoriaDado(
  faces: number, valor: number, semente: number,
): Trajetoria {
  const malha = malhaDoDado(faces);
  let ultimo: { quadros: Float32Array; valor: number } | null = null;
  for (let tentativa = 0; tentativa < 240; tentativa += 1) {
    const resultado = simular(
      malha, rngSemente(semente + tentativa * 7919), 0);
    if (resultado.valor === valor) {
      return {
        quadros: resultado.quadros,
        duracaoMs: (resultado.quadros.length / 7) * (1000 / 60),
        valorFinal: resultado.valor,
        tentativas: tentativa + 1,
      };
    }
    ultimo = resultado;
  }
  // Reserva raríssima: assentamento guiado para a face sorteada.
  const reserva = simular(malha, rngSemente(semente), valor);
  void ultimo;
  return {
    quadros: reserva.quadros,
    duracaoMs: (reserva.quadros.length / 7) * (1000 / 60),
    valorFinal: reserva.valor,
    tentativas: 241,
  };
}

/**
 * Área de rolagem na mesa (0.0.13, captura do Mestre): os dados
 * rolam por padrão na região direita da tela — x de 66% a 96% da
 * largura, y de 24% a 70% da altura — lançamento e assentamento
 * contidos nela (o retângulo azul da captura era só referência,
 * nunca desenhado). Função pura: devolve o lugar de cada dado
 * (centro, base e escala) numa grade dentro da região; a escala
 * encolhe com a quantidade para a trajetória inteira (lançamento
 * px de -3,4 a ~2, altura py até ~2,9, raio ~1) caber na célula.
 */
export const AREA_DADOS = { x0: 0.66, x1: 0.96, y0: 0.24, y1: 0.70 } as const;
export interface LugarDado { centroX: number; baseY: number; escala: number }
export function lugaresDados(
  largura: number, altura: number, quantidade: number,
): LugarDado[] {
  const n = Math.max(1, Math.floor(quantidade));
  const x0 = largura * AREA_DADOS.x0, x1 = largura * AREA_DADOS.x1;
  const y0 = altura * AREA_DADOS.y0, y1 = altura * AREA_DADOS.y1;
  const colunas = Math.ceil(Math.sqrt(n));
  const linhas = Math.ceil(n / colunas);
  const celulaW = (x1 - x0) / colunas, celulaH = (y1 - y0) / linhas;
  // Trajetória ocupa ~7,4 unidades na horizontal (px -3,4..2 mais
  // o raio) e ~4,9 na vertical (py até 2,9, raio e projeção).
  const escala = Math.min(celulaW / 7.4, celulaH / 4.9,
    Math.min(largura, altura) * 0.085);
  return Array.from({ length: n }, (_, i) => {
    const coluna = i % colunas, linha = Math.floor(i / colunas);
    return {
      // Centro deslocado para a trajetória (que entra da esquerda)
      // ficar dentro da célula, não só o ponto de assentamento.
      centroX: x0 + coluna * celulaW + celulaW / 2 + 0.7 * escala,
      baseY: y0 + (linha + 1) * celulaH - 1.1 * escala,
      escala,
    };
  });
}
