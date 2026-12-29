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
 * se já houver igual na cena, Ameaça invisível por padrão e sem
 * dono; jogador só vê/invoca as próprias fichas de Jogador.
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
  const recursos = normalizar(e.recursos);
  // Ameaça nunca tem dono jogador (mesma trava da ficha em cena).
  if (preparada.ficha.tipo === "ameaca") recursos.donoId = null;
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
  let bruto: unknown;
  try { bruto = JSON.parse(textoArquivo); } catch { return []; }
  if (bruto && typeof bruto === "object" && !Array.isArray(bruto)) {
    const formato = (bruto as { formato?: unknown }).formato;
    if (formato !== undefined && formato !== FORMATO_BIBLIOTECA) return [];
  }
  return normalizarBiblioteca(bruto);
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
): { entradas: EntradaBiblioteca[]; adicionadas: number; repetidas: number } {
  const entradas = [...atuais];
  const assinaturas = new Set(entradas.map(assinaturaEntrada));
  const ids = new Set(entradas.map((e) => e.id));
  let adicionadas = 0;
  let repetidas = 0;
  for (const nova of novas) {
    if (entradas.length >= MAX_ENTRADAS_BIBLIOTECA) break;
    const assinatura = assinaturaEntrada(nova);
    if (assinaturas.has(assinatura)) { repetidas += 1; continue; }
    const entrada = ids.has(nova.id)
      ? { ...nova, id: novoId("biblioteca") } : nova;
    entradas.push(entrada);
    ids.add(entrada.id);
    assinaturas.add(assinatura);
    adicionadas += 1;
  }
  return { entradas, adicionadas, repetidas };
}

export type FiltroBiblioteca = "tudo" | "jogadores" | "ameacas" | "chefes";

/** Permissão: mestre tudo; jogador só as próprias de Jogador
 *  (dono ele ou sem dono definido — importada dele). */
export function podeVerEntrada(
  entrada: EntradaBiblioteca,
  quem: { id: string; papel: "GM" | "PLAYER" },
): boolean {
  if (quem.papel === "GM") return true;
  return entrada.ficha.tipo === "jogador"
    && (entrada.recursos.donoId === null
      || entrada.recursos.donoId === quem.id);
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
  if (substituirId) {
    return entradas.map((e) => e.id === substituirId
      ? { ...nova, id: substituirId } : e);
  }
  if (entradas.length >= MAX_ENTRADAS_BIBLIOTECA) return entradas;
  return [...entradas, nova];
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
 * numerado se já houver igual na cena, Ameaça invisível e sem
 * dono; jogador invocando vira o dono do próprio token.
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
      donoId: ameaca ? null
        : quem.papel === "PLAYER" ? quem.id
        : entrada.recursos.donoId,
    }),
  };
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
