import {
  compactarFicha, nomeCopiaFicha, normalizarFicha, novoId,
  prepararFichaParaGravar, type Ficha,
} from "./ficha";
import { normalizar, type Recursos } from "./recursos";

/**
 * Biblioteca de fichas (v0.14.0) — lógica pura.
 *
 * A biblioteca grande mora no aparelho (localStorage, só lida ao
 * abrir a subguia Biblioteca dos Bastidores) e viaja por arquivo
 * JSON importável/exportável — várias bibliotecas importadas
 * montam um bestiário. Guardar/Carregar do Owlbear usa uma cena
 * no drive da conta (OBR.assets): o protótipo confirmou que a
 * ficha nos metadados do item sobrevive à ida e volta.
 *
 * Entrada = ficha + recursos COMO SALVOS (invocar aparece como
 * salvou, decisão do Mestre) + modelo do token (imagem só pelo
 * endereço, grade, escala, rotação). Invocar cria cópia
 * independente: id de ficha e ids internos novos, nome numerado
 * se já houver igual na cena, Ameaça invisível por padrão e com
 * o DONO SALVO (inclusive Ameaça atribuída a jogador; trocar o
 * dono é nos Bastidores, pelo mestre). Jogador vê/invoca as
 * próprias (qualquer tipo) e as de Jogador sem dono.
 * Token de Jogador com dono atualiza a biblioteca local quando
 * o dono sai da mesa ou a cena muda (ver fundo.ts): a ficha
 * como está no token substitui a entrada correspondente.
 */

export interface ImagemModelo {
  url: string; mime: string; width: number; height: number;
}
export interface GradeModelo { dpi: number; offset: { x: number; y: number } }

export interface EntradaBiblioteca {
  id: string;
  nome: string;
  ficha: Ficha;
  recursos: Recursos;
  imagem: ImagemModelo | null;
  grade: GradeModelo | null;
  escala: { x: number; y: number };
  rotacao: number;
}

export const FORMATO_BIBLIOTECA = "degraus-de-dados-biblioteca";
export const CHAVE_BIBLIOTECA_LOCAL =
  "com.degraus-de-dados.recursos/biblioteca-v1";
export const MAX_ENTRADAS_BIBLIOTECA = 1000;

const numero = (v: unknown, padrao: number, min: number, max: number) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : padrao;
};

function normalizarImagem(bruto: unknown): ImagemModelo | null {
  if (!bruto || typeof bruto !== "object") return null;
  const img = bruto as Partial<ImagemModelo>;
  if (typeof img.url !== "string" || !/^https?:\/\//.test(img.url)) return null;
  return {
    url: img.url.slice(0, 4000),
    mime: typeof img.mime === "string" && img.mime.startsWith("image/")
      ? img.mime.slice(0, 100) : "image/png",
    width: Math.round(numero(img.width, 200, 1, 20000)),
    height: Math.round(numero(img.height, 200, 1, 20000)),
  };
}

function normalizarGrade(bruto: unknown): GradeModelo | null {
  if (!bruto || typeof bruto !== "object") return null;
  const g = bruto as Partial<GradeModelo>;
  return {
    dpi: numero(g.dpi, 200, 1, 10000),
    offset: {
      x: numero(g.offset?.x, 0, -100000, 100000),
      y: numero(g.offset?.y, 0, -100000, 100000),
    },
  };
}

/** Entrada lida de arquivo/aparelho/cena baixada; null se inválida. */
export function normalizarEntrada(bruto: unknown): EntradaBiblioteca | null {
  if (!bruto || typeof bruto !== "object") return null;
  const e = bruto as Partial<EntradaBiblioteca>;
  const ficha = normalizarFicha(e.ficha);
  if (!ficha) return null;
  const preparada = prepararFichaParaGravar(ficha);
  if (!preparada) return null;
  // Dono salvo vale para qualquer tipo, inclusive Ameaça
  // atribuída a jogador pelo mestre (Bastidores).
  const recursos = normalizar(e.recursos);
  return {
    id: typeof e.id === "string" && e.id ? e.id.slice(0, 200) : novoId("biblioteca"),
    nome: (typeof e.nome === "string" ? e.nome : "").trim().slice(0, 200)
      || "Token",
    ficha: preparada.ficha,
    recursos,
    imagem: normalizarImagem(e.imagem),
    grade: normalizarGrade(e.grade),
    escala: {
      x: numero(e.escala?.x, 1, 0.01, 100),
      y: numero(e.escala?.y, 1, 0.01, 100),
    },
    rotacao: numero(e.rotacao, 0, -3600, 3600),
  };
}

export function normalizarBiblioteca(bruto: unknown): EntradaBiblioteca[] {
  const lista = Array.isArray(bruto)
    ? bruto
    : bruto && typeof bruto === "object"
      && Array.isArray((bruto as { entradas?: unknown }).entradas)
      ? (bruto as { entradas: unknown[] }).entradas : [];
  const entradas: EntradaBiblioteca[] = [];
  for (const item of lista.slice(0, MAX_ENTRADAS_BIBLIOTECA)) {
    const entrada = normalizarEntrada(item);
    if (entrada) entradas.push(entrada);
  }
  return entradas;
}

/**
 * Recusada identificada (pesquisa de importação): posição no
 * arquivo, nome/id quando existem e motivo curto — a conta da
 * importação fecha e nada some em silêncio. `posicao` null =
 * o arquivo inteiro foi recusado.
 */
export interface RecusadaBiblioteca {
  posicao: number | null;
  nome: string;
  id: string;
  motivo: string;
}

export interface LeituraArquivoBiblioteca {
  entradas: EntradaBiblioteca[];
  /** Posição de cada entrada válida no arquivo (1-based),
   *  alinhada com `entradas` — recusada por permissão/limite
   *  mantém a posição real no arquivo. */
  posicoes: number[];
  recusadas: RecusadaBiblioteca[];
  /** Total de registros no arquivo (0 se nem deu para ler). */
  total: number;
  /** Motivo quando o arquivo inteiro não entrou. */
  erroArquivo: string | null;
}

const textoCurto = (v: unknown) =>
  typeof v === "string" ? v.trim().slice(0, 200) : "";

function motivoEntradaInvalida(bruto: unknown): string {
  if (!bruto || typeof bruto !== "object") {
    return "registro não é uma ficha";
  }
  const e = bruto as Partial<EntradaBiblioteca>;
  if (!e.ficha || typeof e.ficha !== "object") {
    return "ficha ausente";
  }
  if (!normalizarFicha(e.ficha)) return "ficha inválida";
  return "ficha grande demais para guardar";
}

/**
 * Leitura detalhada do arquivo importado: válidas entram,
 * inválidas voltam identificadas e o excedente do limite de
 * 1.000 por arquivo conta como recusada — nunca "0 novas"
 * sem dizer se o arquivo estava vazio, corrompido ou inválido.
 */
export function lerArquivoBibliotecaDetalhado(
  textoArquivo: string,
): LeituraArquivoBiblioteca {
  let bruto: unknown;
  try { bruto = JSON.parse(textoArquivo); } catch {
    return { entradas: [], posicoes: [], total: 0,
      erroArquivo: "arquivo não é JSON válido",
      recusadas: [{ posicao: null, nome: "", id: "",
        motivo: "arquivo não é JSON válido" }] };
  }
  if (bruto && typeof bruto === "object" && !Array.isArray(bruto)) {
    const formato = (bruto as { formato?: unknown }).formato;
    if (formato !== undefined && formato !== FORMATO_BIBLIOTECA) {
      return { entradas: [], posicoes: [], total: 0,
        erroArquivo: "formato de outro sistema",
        recusadas: [{ posicao: null, nome: "", id: "",
          motivo: "formato de outro sistema" }] };
    }
  }
  const lista = Array.isArray(bruto)
    ? bruto
    : bruto && typeof bruto === "object"
      && Array.isArray((bruto as { entradas?: unknown }).entradas)
      ? (bruto as { entradas: unknown[] }).entradas : null;
  if (!lista) {
    return { entradas: [], posicoes: [], total: 0,
      erroArquivo: "arquivo sem lista de fichas",
      recusadas: [{ posicao: null, nome: "", id: "",
        motivo: "arquivo sem lista de fichas" }] };
  }
  const entradas: EntradaBiblioteca[] = [];
  const posicoes: number[] = [];
  const recusadas: RecusadaBiblioteca[] = [];
  lista.forEach((item, indice) => {
    const identificacao = {
      posicao: indice + 1,
      nome: textoCurto((item as { nome?: unknown })?.nome),
      id: textoCurto((item as { id?: unknown })?.id),
    };
    if (indice >= MAX_ENTRADAS_BIBLIOTECA) {
      recusadas.push({ ...identificacao,
        motivo: `acima do limite de ${MAX_ENTRADAS_BIBLIOTECA} fichas por arquivo` });
      return;
    }
    const entrada = normalizarEntrada(item);
    if (entrada) { entradas.push(entrada); posicoes.push(indice + 1); }
    else recusadas.push({ ...identificacao,
      motivo: motivoEntradaInvalida(item) });
  });
  return { entradas, posicoes, recusadas, total: lista.length,
    erroArquivo: null };
}

/** Arquivo exportável: ficha compactada, recursos como salvos. */
export function serializarBiblioteca(
  entradas: EntradaBiblioteca[], exportadoEm = new Date().toISOString(),
): string {
  return JSON.stringify({
    formato: FORMATO_BIBLIOTECA,
    versao: 1,
    exportadoEm,
    entradas: entradas.map((e) => ({
      id: e.id, nome: e.nome,
      ficha: compactarFicha(e.ficha), recursos: e.recursos,
      imagem: e.imagem, grade: e.grade,
      escala: e.escala, rotacao: e.rotacao,
    })),
  }, null, 2);
}

export function lerArquivoBiblioteca(textoArquivo: string): EntradaBiblioteca[] {
  return lerArquivoBibliotecaDetalhado(textoArquivo).entradas;
}

const assinaturaEntrada = (e: EntradaBiblioteca) => {
  // id/tokenId mudam na ida-e-volta pelo drive do Owlbear; fora
  // da assinatura, senão guardar+carregar duplica tudo (v0.16.6).
  const ficha = { ...compactarFicha(e.ficha) } as Record<string, unknown>;
  delete ficha.id; delete ficha.tokenId;
  return JSON.stringify([e.nome, ficha, e.recursos, e.imagem]);
};

/**
 * Importar várias bibliotecas montando um bestiário: entradas
 * idênticas não duplicam; id repetido com conteúdo diferente
 * ganha id novo (nada se perde nem sobrescreve em silêncio).
 */
export function mesclarBiblioteca(
  atuais: EntradaBiblioteca[], novas: EntradaBiblioteca[],
): { entradas: EntradaBiblioteca[]; adicionadas: number;
     repetidas: number; descartadasPorLimite: RecusadaBiblioteca[] } {
  const entradas = [...atuais];
  const assinaturas = new Set(entradas.map(assinaturaEntrada));
  const ids = new Set(entradas.map((e) => e.id));
  let adicionadas = 0;
  let repetidas = 0;
  const descartadasPorLimite: RecusadaBiblioteca[] = [];
  novas.forEach((nova, indice) => {
    const assinatura = assinaturaEntrada(nova);
    if (assinaturas.has(assinatura)) { repetidas += 1; return; }
    // Biblioteca cheia não descarta em silêncio: cada ficha
    // que não coube volta identificada para o resumo.
    if (entradas.length >= MAX_ENTRADAS_BIBLIOTECA) {
      descartadasPorLimite.push({
        posicao: indice + 1, nome: nova.nome, id: nova.id,
        motivo: `biblioteca cheia (${MAX_ENTRADAS_BIBLIOTECA} fichas): apague alguma antes`,
      });
      return;
    }
    const entrada = ids.has(nova.id)
      ? { ...nova, id: novoId("biblioteca") } : nova;
    entradas.push(entrada);
    ids.add(entrada.id);
    assinaturas.add(assinatura);
    adicionadas += 1;
  });
  return { entradas, adicionadas, repetidas, descartadasPorLimite };
}

export type FiltroBiblioteca = "tudo" | "jogadores" | "ameacas" | "chefes";

/** Permissão: mestre tudo; jogador as próprias (dono ele,
 *  qualquer tipo — Ameaça atribuída não some mais para ele) e
 *  as de Jogador sem dono (importada dele; invocar mantém sem
 *  dono até o mestre atribuir nos Bastidores). */
export function podeVerEntrada(
  entrada: EntradaBiblioteca,
  quem: { id: string; papel: "GM" | "PLAYER" },
): boolean {
  if (quem.papel === "GM") return true;
  if (entrada.recursos.donoId === quem.id) return true;
  return entrada.ficha.tipo === "jogador"
    && entrada.recursos.donoId === null;
}

export function filtrarBiblioteca(
  entradas: EntradaBiblioteca[],
  quem: { id: string; papel: "GM" | "PLAYER" },
  busca: string,
  filtro: FiltroBiblioteca,
): EntradaBiblioteca[] {
  const termo = busca.trim().toLowerCase();
  return entradas
    .filter((e) => podeVerEntrada(e, quem))
    .filter((e) => filtro === "tudo"
      || (filtro === "jogadores" && e.ficha.tipo === "jogador")
      || (filtro === "ameacas" && e.ficha.tipo === "ameaca")
      || (filtro === "chefes" && e.ficha.tipo === "ameaca"
        && e.ficha.categoria === "chefe"))
    .filter((e) => !termo
      || e.nome.toLowerCase().includes(termo)
      || e.ficha.ancestralidade.toLowerCase().includes(termo)
      || e.ficha.origem.toLowerCase().includes(termo)
      || e.ficha.profissao.toLowerCase().includes(termo))
    .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
}

/**
 * Salvar ficha do token selecionado: mesmo nome pergunta na
 * interface (substituir ou nova cópia); aqui, `substituirId`
 * troca aquela entrada mantendo o id dela.
 */
export function salvarEntrada(
  entradas: EntradaBiblioteca[],
  nova: EntradaBiblioteca,
  substituirId?: string,
): EntradaBiblioteca[] {
  return tentarSalvarEntrada(entradas, nova, substituirId).entradas;
}

/**
 * Salvar avisando o limite (Mestre): biblioteca cheia NÃO
 * salva ficha nova nem finge sucesso — quem chama avisa que
 * precisa apagar alguma antes. Substituir guardada sempre
 * cabe (não cresce a lista).
 */
export function tentarSalvarEntrada(
  entradas: EntradaBiblioteca[],
  nova: EntradaBiblioteca,
  substituirId?: string,
): { entradas: EntradaBiblioteca[]; salvou: boolean;
     motivo: "limite" | "nao-encontrada" | null } {
  if (substituirId) {
    if (!entradas.some((e) => e.id === substituirId)) {
      return { entradas, salvou: false, motivo: "nao-encontrada" };
    }
    return {
      entradas: entradas.map((e) => e.id === substituirId
        ? { ...nova, id: substituirId } : e),
      salvou: true, motivo: null,
    };
  }
  if (entradas.length >= MAX_ENTRADAS_BIBLIOTECA) {
    return { entradas, salvou: false, motivo: "limite" };
  }
  return { entradas: [...entradas, nova], salvou: true, motivo: null };
}

export interface Invocacao {
  nome: string;
  ficha: Ficha;
  recursos: Recursos;
  visivel: boolean;
}

/**
 * Preparar a invocação: aparece COMO SALVOU (recursos atuais
 * guardados, não cheios), cópia independente (ids novos), nome
 * numerado se já houver igual na cena, Ameaça invisível e com
 * o DONO SALVO na entrada — quem invoca não vira dono nem
 * perde a atribuição; mudar o dono é nos Bastidores (mestre).
 */
export function prepararInvocacao(
  entrada: EntradaBiblioteca,
  nomesNaCena: string[],
  quem: { id: string; papel: "GM" | "PLAYER" },
): Invocacao | null {
  if (!podeVerEntrada(entrada, quem)) return null;
  const ameaca = entrada.ficha.tipo === "ameaca";
  const nome = nomesNaCena.some(
    (n) => n.trim().toLowerCase() === entrada.nome.trim().toLowerCase())
    ? nomeCopiaFicha(entrada.nome, nomesNaCena)
    : entrada.nome;
  return {
    nome,
    visivel: !ameaca,
    ficha: {
      ...entrada.ficha,
      id: novoId("ficha"),
      tokenId: "",
      talentos: entrada.ficha.talentos.map(
        (t) => ({ ...t, id: novoId("talento") })),
      equipamentos: entrada.ficha.equipamentos.map(
        (e) => ({ ...e, id: novoId("equipamento") })),
      notas: entrada.ficha.notas.map(
        (n) => ({ ...n, id: novoId("nota") })),
      condicoes: (entrada.ficha.condicoes ?? []).map(
        (c) => ({ ...c, id: novoId("condicao") })),
      atributos: { ...entrada.ficha.atributos },
      riquezas: { ...entrada.ficha.riquezas },
      rp: { ...entrada.ficha.rp },
    },
    recursos: normalizar({
      ...entrada.recursos,
      donoId: entrada.recursos.donoId,
    }),
  };
}

const nomeBaseBiblioteca = (nome: string) =>
  nome.trim().toLowerCase().replace(/\s+\d+$/, "");

/**
 * Token de Jogador atualiza a biblioteca (dono saiu da mesa ou
 * cena mudou): cada retrato do token (ficha+recursos como
 * estão) substitui a entrada correspondente — mesmo id de
 * ficha/token, ou mesmo nome-base + dono (invocada numerada) —
 * mantendo o id da entrada; sem correspondente, entra como
 * nova (a ficha do jogador não se perde). Só Jogador COM dono:
 * sem dono não há de quem guardar, Ameaça não se guarda sozinha.
 */
export function atualizarBibliotecaComTokensJogador(
  entradas: EntradaBiblioteca[],
  retratos: EntradaBiblioteca[],
): { entradas: EntradaBiblioteca[]; atualizadas: number;
     adicionadas: number; descartadasPorLimite: number } {
  let resultado = [...entradas];
  let atualizadas = 0;
  let adicionadas = 0;
  let descartadasPorLimite = 0;
  for (const retrato of retratos) {
    if (retrato.ficha.tipo !== "jogador"
        || !retrato.recursos.donoId) continue;
    const indice = resultado.findIndex((e) =>
      e.ficha.tipo === "jogador"
      && e.recursos.donoId === retrato.recursos.donoId
      && ((retrato.ficha.id && e.ficha.id === retrato.ficha.id)
        || (retrato.ficha.tokenId
          && e.ficha.tokenId === retrato.ficha.tokenId)
        || nomeBaseBiblioteca(e.nome)
          === nomeBaseBiblioteca(retrato.nome)));
    if (indice >= 0) {
      resultado = resultado.map((e, i) => i === indice
        ? { ...retrato, id: e.id } : e);
      atualizadas += 1;
    } else if (resultado.length < MAX_ENTRADAS_BIBLIOTECA) {
      resultado = [...resultado, retrato];
      adicionadas += 1;
    } else {
      // Cheia: o retrato novo não entra, mas quem chama sabe
      // e avisa — nada some em silêncio.
      descartadasPorLimite += 1;
    }
  }
  return { entradas: resultado, atualizadas, adicionadas,
    descartadasPorLimite };
}

/**
 * Grade/escala para invocar na cena ATUAL (v0.14.7).
 *
 * Pesquisa (docs Owlbear): o tipo de grade (quadrado/hex) é da
 * cena (`OBR.scene.grid`), mas o item carrega `grid.dpi` (tamanho
 * de uma célula na imagem) e `grid.offset` (ponto de encaixe/
 * centro de rotação). Token salvo numa cena em hexágonos guarda
 * dpi/offset/escala ajustados ao hexágono: a pegada em células
 * sai fracionária (ex.: 1 × 1,15) e o ponto de encaixe fora do
 * centro — invocado numa cena em quadrados, o encaixe do
 * movimento segue essa geometria da origem, não a da cena.
 *
 * Correção na invocação (vale também para entradas já salvas):
 * pegada arredondada para meias células inteiras (1, 2, 0,5,
 * 1×2…), dpi recalculado dela e ponto de encaixe no centro da
 * imagem. O token passa a encaixar/mover pela grade da cena
 * atual, seja ela quadrada ou hexagonal.
 */
export function gradeParaCenaAtual(
  entrada: Pick<EntradaBiblioteca, "imagem" | "grade" | "escala">,
  imagemPadrao: ImagemModelo,
): { grade: GradeModelo; escala: { x: number; y: number } } {
  const imagem = entrada.imagem ?? imagemPadrao;
  const dpiOrigem = entrada.grade?.dpi ?? imagem.width;
  // Inteiro (1, 2, 3…); meia célula só quando é mesmo meia
  // (0,5 miúdo, 1,5) — fração de hexágono (1,15; 2,31) vira inteiro.
  const meiaCelula = (celulas: number) => {
    const meia = Math.round(celulas * 2) / 2;
    return Math.max(0.5,
      Math.abs(celulas - meia) <= 0.1 ? meia : Math.round(celulas));
  };
  const celulasX = meiaCelula(
    (imagem.width / dpiOrigem) * entrada.escala.x);
  const celulasY = meiaCelula(
    (imagem.height / dpiOrigem) * entrada.escala.y);
  const dpi = imagem.width / celulasX;
  return {
    grade: { dpi, offset: { x: imagem.width / 2, y: imagem.height / 2 } },
    escala: { x: 1, y: (celulasY * dpi) / imagem.height },
  };
}

/* ---- Aparelho (localStorage) ---- */

export interface ArmazenamentoBiblioteca {
  getItem(chave: string): string | null;
  setItem(chave: string, valor: string): void;
}

/** Lê só quando chamado (abrir a subguia) — performance. */
export function lerBibliotecaLocal(
  armazenamento: ArmazenamentoBiblioteca | null | undefined,
): EntradaBiblioteca[] {
  if (!armazenamento) return [];
  try {
    const textoLocal = armazenamento.getItem(CHAVE_BIBLIOTECA_LOCAL);
    return textoLocal ? lerArquivoBiblioteca(textoLocal) : [];
  } catch { return []; }
}

export function gravarBibliotecaLocal(
  armazenamento: ArmazenamentoBiblioteca | null | undefined,
  entradas: EntradaBiblioteca[],
): boolean {
  if (!armazenamento) return false;
  try {
    armazenamento.setItem(
      CHAVE_BIBLIOTECA_LOCAL, serializarBiblioteca(entradas));
    return true;
  } catch { return false; }
}

/**
 * Resumo persistente da última importação/carregamento
 * (pesquisa): notificação passageira sozinha é fraca — o
 * resumo fica na subguia Biblioteca, com "ver recusadas"
 * identificadas, até o Mestre dispensar. Guardado no
 * aparelho junto da biblioteca; lista de recusadas com teto
 * para não pesar (o total continua na conta das linhas).
 */
export interface RecusadaIdentificada extends RecusadaBiblioteca {
  origem: string;
}
export interface ResumoImportacaoBiblioteca {
  linhas: string[];
  recusadas: RecusadaIdentificada[];
  totalRecusadas: number;
}
export const CHAVE_RESUMO_IMPORTACAO =
  "com.degraus-de-dados.recursos/biblioteca-resumo-importacao-v1";
export const MAX_RECUSADAS_RESUMO = 200;

export function normalizarResumoImportacao(
  bruto: unknown,
): ResumoImportacaoBiblioteca | null {
  if (!bruto || typeof bruto !== "object") return null;
  const r = bruto as Partial<ResumoImportacaoBiblioteca>;
  if (!Array.isArray(r.linhas) || !r.linhas.length) return null;
  const recusadas = (Array.isArray(r.recusadas) ? r.recusadas : [])
    .filter((x): x is RecusadaIdentificada =>
      !!x && typeof x === "object"
      && typeof (x as RecusadaIdentificada).motivo === "string")
    .slice(0, MAX_RECUSADAS_RESUMO)
    .map((x) => ({
      posicao: typeof x.posicao === "number" ? x.posicao : null,
      nome: textoCurto(x.nome), id: textoCurto(x.id),
      motivo: x.motivo.slice(0, 300),
      origem: textoCurto(x.origem) || "importação",
    }));
  return {
    linhas: r.linhas.filter((l): l is string => typeof l === "string")
      .slice(0, 50).map((l) => l.slice(0, 400)),
    recusadas,
    totalRecusadas: Math.max(recusadas.length,
      Math.round(Number(r.totalRecusadas)) || 0),
  };
}

export function lerResumoImportacao(
  armazenamento: ArmazenamentoBiblioteca | null | undefined,
): ResumoImportacaoBiblioteca | null {
  if (!armazenamento) return null;
  try {
    const textoLocal = armazenamento.getItem(CHAVE_RESUMO_IMPORTACAO);
    return textoLocal
      ? normalizarResumoImportacao(JSON.parse(textoLocal)) : null;
  } catch { return null; }
}

export function gravarResumoImportacao(
  armazenamento: ArmazenamentoBiblioteca | null | undefined,
  resumo: ResumoImportacaoBiblioteca | null,
): void {
  if (!armazenamento) return;
  try {
    armazenamento.setItem(CHAVE_RESUMO_IMPORTACAO,
      resumo ? JSON.stringify({
        ...resumo,
        recusadas: resumo.recusadas.slice(0, MAX_RECUSADAS_RESUMO),
      }) : "");
  } catch { /* resumo é aviso: falhar aqui não perde ficha */ }
}
