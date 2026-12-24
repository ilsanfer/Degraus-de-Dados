import { normalizar, type Recursos } from "./recursos";

/**
 * Etapa 3 — ficha (lógica pura).
 *
 * A ficha mora nos metadados do token (CHAVE_FICHA), mas PV/PM/PA/PAr
 * NÃO moram nela: continuam na fonte única dos recursos do token
 * (CHAVE_RECURSOS), que token, iniciativa e ficha leem/escrevem.
 * Criação e subida de N seguem a Beta v1.9 (fornecida pelo Mestre
 * para esse escopo): criação nível 1, progressão e categorias de
 * ameaça. Talentos, nesta fase, são só nome + texto editável.
 */

export type TipoFicha = "jogador" | "ameaca";
export type CategoriaAmeaca = "lacaio" | "comum" | "elite" | "chefe";
export const ATRIBUTOS = ["FOR", "DES", "INT", "VON"] as const;
export type Atributo = (typeof ATRIBUTOS)[number];
export type Atributos = Record<Atributo, number>;

export interface Talento { id: string; nome: string; texto: string }
export interface Equipamento { id: string; nome: string }
export type DadoRiqueza = "—" | "d4" | "d6" | "d8" | "d10";
export const DADOS_RIQUEZA: DadoRiqueza[] = ["—", "d4", "d6", "d8", "d10"];
export const CATEGORIAS_RIQUEZA: { categoria: number; condicao: string }[] = [
  { categoria: 1, condicao: "Subsistência" },
  { categoria: 2, condicao: "Confortável / Aventureiro" },
  { categoria: 3, condicao: "Abastado / Elite Local" },
  { categoria: 4, condicao: "Nobre / Alta Sociedade" },
  { categoria: 5, condicao: "Soberano / Potência" },
];

export interface Ficha {
  versao: 1;
  tipo: TipoFicha;
  categoria: CategoriaAmeaca | null;
  nivel: number;
  xp: number;
  ancestralidade: string;
  origem: string;
  profissao: string;
  atributos: Atributos;
  exaustao: number;
  talentos: Talento[];
  equipamentos: Equipamento[];
  riquezas: Record<number, DadoRiqueza>;
  notas: string;
}

/* Listas da Beta v1.9 (2.1–2.2). A opção personalizada é da interface;
   o que se guarda é sempre o nome final escrito/escolhido. */
export const ANCESTRALIDADES = ["Anão", "Elfo", "Humano", "Orc", "Pequeninos"] as const;
export const ATRIBUTO_RESTRITO: Record<string, Atributo | null> = {
  "Anão": "DES", "Elfo": "FOR", "Humano": null, "Orc": "INT", "Pequeninos": "FOR",
};
export const ORIGENS = [
  "Acólito", "Cultista", "Monástico", "Acampamento Mercenário", "Costeiro",
  "Guarnição de Fronteira", "Aristocracia Decadente", "Herdeiro de Guilda",
  "Nobreza Feudal", "Comunidade Agrícola", "Isolamento Selvagem", "Nômade",
  "Criminalidade Organizada", "Órfão de Rua", "Plebe Urbana",
] as const;
export const PROFISSOES = [
  "Alquimista", "Carpinteiro", "Ferreiro", "Mecanicista", "Artista",
  "Comerciante", "Erudito", "Navegador", "Adestrador", "Coveiro", "Médico",
  "Caçador", "Herbalista", "Marinheiro", "Minerador", "Contrabandista",
  "Espião", "Ladrão", "Mercenário",
] as const;
export const KITS_INICIAIS: { rotulo: string; itens: string[] }[] = [
  { rotulo: "2 armas leves e 1 armadura leve", itens: ["Arma leve", "Arma leve", "Armadura leve"] },
  { rotulo: "1 arma leve, 1 escudo leve e 1 armadura leve", itens: ["Arma leve", "Escudo leve", "Armadura leve"] },
  { rotulo: "1 arma leve, 1 arma leve de disparo e 1 armadura leve", itens: ["Arma leve", "Arma leve de disparo", "Armadura leve"] },
  { rotulo: "1 arma pesada de disparo e 1 armadura leve", itens: ["Arma pesada de disparo", "Armadura leve"] },
  { rotulo: "1 arma pesada e 1 armadura pesada", itens: ["Arma pesada", "Armadura pesada"] },
];
export const ROTULO_CATEGORIA: Record<CategoriaAmeaca, string> = {
  lacaio: "Lacaio", comum: "Comum", elite: "Elite", chefe: "Chefe",
};

let sequenciaId = 0;
export const novoId = (prefixo: string) =>
  `${prefixo}-${Date.now().toString(36)}-${(sequenciaId += 1).toString(36)}`;

const inteiro = (v: unknown, padrao: number, min: number, max: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : padrao;
};
const texto = (v: unknown, padrao = "") =>
  typeof v === "string" ? v.slice(0, 4000) : padrao;

/** Normaliza ficha lida dos metadados; null se não há ficha válida. */
export function normalizarFicha(bruto: unknown): Ficha | null {
  if (!bruto || typeof bruto !== "object") return null;
  const f = bruto as Partial<Ficha>;
  if (f.tipo !== "jogador" && f.tipo !== "ameaca") return null;
  const atributos = {} as Atributos;
  for (const a of ATRIBUTOS) atributos[a] = inteiro(f.atributos?.[a], 0, -1, 4);
  const riquezas: Record<number, DadoRiqueza> = {};
  for (const { categoria } of CATEGORIAS_RIQUEZA) {
    const dado = f.riquezas?.[categoria];
    riquezas[categoria] = DADOS_RIQUEZA.includes(dado as DadoRiqueza)
      ? (dado as DadoRiqueza) : "—";
  }
  return {
    versao: 1,
    tipo: f.tipo,
    categoria: f.tipo === "ameaca"
      && ["lacaio", "comum", "elite", "chefe"].includes(f.categoria ?? "")
      ? f.categoria! : f.tipo === "ameaca" ? "comum" : null,
    nivel: inteiro(f.nivel, 1, 1, 12),
    xp: inteiro(f.xp, 0, 0, 999),
    ancestralidade: texto(f.ancestralidade),
    origem: texto(f.origem),
    profissao: texto(f.profissao),
    atributos,
    exaustao: inteiro(f.exaustao, 0, 0, 99),
    talentos: Array.isArray(f.talentos) ? f.talentos.slice(0, 60).map((t) => ({
      id: texto(t?.id) || novoId("talento"),
      nome: texto(t?.nome), texto: texto(t?.texto),
    })) : [],
    equipamentos: Array.isArray(f.equipamentos)
      ? f.equipamentos.slice(0, 120).map((e) => ({
        id: texto(e?.id) || novoId("equipamento"), nome: texto(e?.nome),
      })) : [],
    riquezas,
    notas: texto(f.notas),
  };
}

/* ---- Criação (N1) ---- */

export const somaAtributos = (a: Atributos) =>
  ATRIBUTOS.reduce((s, k) => s + a[k], 0);

/**
 * Regras de atributos na criação: base 0, 2 pontos (ancestralidade
 * fora do restrito + 1 livre), teto +2, troca opcional −1/+1 (um
 * único atributo em −1) e o restrito não passa de +1, porque só o
 * ponto livre pode ir para ele.
 */
export function podeSomarAtributoCriacao(
  a: Atributos, atributo: Atributo, ancestralidade: string,
): boolean {
  if (a[atributo] >= 2) return false;
  if (ATRIBUTO_RESTRITO[ancestralidade] === atributo && a[atributo] >= 1) return false;
  return somaAtributos(a) < 2;
}
export function podeTirarAtributoCriacao(a: Atributos, atributo: Atributo): boolean {
  if (a[atributo] <= -1) return false;
  if (a[atributo] === 0 && ATRIBUTOS.some((k) => a[k] < 0)) return false;
  return true;
}
export const atributosCriacaoValidos = (a: Atributos, ancestralidade: string) =>
  somaAtributos(a) === 2
  && ATRIBUTOS.every((k) => a[k] >= -1 && a[k] <= 2)
  && ATRIBUTOS.filter((k) => a[k] < 0).length <= 1
  && (ATRIBUTO_RESTRITO[ancestralidade] === null
    || ATRIBUTO_RESTRITO[ancestralidade] === undefined
    || a[ATRIBUTO_RESTRITO[ancestralidade]!] <= 1);

export const pvBase = (a: Atributos) => 15 + Math.max(0, a.FOR, a.DES);
export const pmBase = (a: Atributos) => 8 + Math.max(0, a.INT, a.VON);
export const cdAtributo = (valor: number) => 9 + valor;

/** PA/PAr por tipo/categoria (Beta v1.9, 1.4 e 5.2). */
export function acoesPorCategoria(
  tipo: TipoFicha, categoria: CategoriaAmeaca | null,
): { pa: number; par: number } {
  if (tipo === "ameaca") {
    if (categoria === "elite") return { pa: 3, par: 1 };
    if (categoria === "lacaio") return { pa: 1, par: 1 };
    if (categoria === "chefe") return { pa: 2, par: 0 };
  }
  return { pa: 2, par: 1 };
}

/** Pontos de PV/PM por nível além do 1, conforme a categoria. */
export function pontosPorNivel(tipo: TipoFicha, categoria: CategoriaAmeaca | null): number {
  if (tipo === "ameaca") {
    if (categoria === "chefe") return 4;
    if (categoria === "elite") return 3;
    if (categoria === "lacaio") return 1; // metade dos 2 do padrão
  }
  return 2;
}

/** Quantos talentos a ficha tem ao nascer já no N (espaços editáveis). */
export function talentosNoNivel(
  tipo: TipoFicha, categoria: CategoriaAmeaca | null, nivel: number,
): number {
  if (tipo === "ameaca" && categoria === "lacaio") {
    // 2 iniciais e +1 só nos níveis ímpares seguintes (3, 5, …).
    return 1 + Math.ceil(nivel / 2);
  }
  return nivel + 1; // 2 iniciais + 1 por nível além do 1
}

/** Pontos de atributo ganhos nos níveis pares até o N. */
export const atributosParesAte = (nivel: number) => Math.floor(nivel / 2);

export interface EscolhasCriacao {
  tipo: TipoFicha;
  categoria: CategoriaAmeaca | null;
  nivel: number;
  ancestralidade: string;
  origem: string;
  profissao: string;
  /** Atributos finais já incluindo os ganhos de níveis pares. */
  atributos: Atributos;
  /** Distribuição dos pontos de evolução entre PV e PM. */
  pontosPv: number;
  pontosPm: number;
  kit: number | null;
}

/** Total de pontos PV/PM de evolução que a criação no N deve distribuir. */
export const pontosEvolucaoCriacao = (e: Pick<EscolhasCriacao, "tipo" | "categoria" | "nivel">) =>
  Math.max(0, e.nivel - 1) * pontosPorNivel(e.tipo, e.categoria);

/**
 * Recursos calculados da criação. Lacaio: PV/PM base reduzidos à
 * metade (arredonda para baixo, regra universal da v1.9). Ganhos de
 * atributo par já entram pelo atributo final maior — o +1 PV/PM de
 * cada aumento par é somado à parte por quem chama via `bonusPar`.
 */
export function recursosDaCriacao(
  e: EscolhasCriacao, bonusPar: { pv: number; pm: number }, donoId: string | null,
): Recursos {
  let pvMax = pvBase(e.atributos);
  let pmMax = pmBase(e.atributos);
  if (e.tipo === "ameaca" && e.categoria === "lacaio") {
    pvMax = Math.floor(pvMax / 2);
    pmMax = Math.floor(pmMax / 2);
  }
  pvMax += e.pontosPv + bonusPar.pv;
  pmMax += e.pontosPm + bonusPar.pm;
  const { pa, par } = acoesPorCategoria(e.tipo, e.categoria);
  return normalizar({
    pv: pvMax, pvMax, pm: pmMax, pmMax,
    pa, paMax: pa, par, parMax: par,
    donoId,
  });
}

export function fichaDaCriacao(e: EscolhasCriacao): Ficha {
  const riquezas: Record<number, DadoRiqueza> = { 1: "—", 2: "—", 3: "—", 4: "—", 5: "—" };
  if (e.tipo === "jogador") riquezas[2] = "d4"; // Riqueza inicial 2 (d4)
  return {
    versao: 1,
    tipo: e.tipo,
    categoria: e.tipo === "ameaca" ? (e.categoria ?? "comum") : null,
    nivel: e.nivel,
    xp: 0,
    ancestralidade: e.ancestralidade,
    origem: e.origem,
    profissao: e.profissao,
    atributos: { ...e.atributos },
    exaustao: 0,
    talentos: Array.from(
      { length: talentosNoNivel(e.tipo, e.categoria, e.nivel) },
      () => ({ id: novoId("talento"), nome: "", texto: "" })),
    equipamentos: e.tipo === "jogador" && e.kit !== null && KITS_INICIAIS[e.kit]
      ? KITS_INICIAIS[e.kit].itens.map((nome) => ({ id: novoId("equipamento"), nome }))
      : [],
    riquezas,
    notas: "",
  };
}

/* ---- Subida de N ---- */

export interface EscolhasSubida {
  pontosPv: number;
  pontosPm: number;
  atributo: Atributo | null;
  talentoNome: string;
  talentoTexto: string;
}

export const podeSubirNivel = (f: Ficha) => f.xp >= 10 && f.nivel < 12;
export const nivelParAoSubir = (f: Ficha) => (f.nivel + 1) % 2 === 0;

/**
 * Aplica a subida: consome 10 XP (excedente fica), +2 pontos entre
 * PV/PM, +1 talento e, em nível par, +1 atributo (teto +4) rendendo
 * +1 PV máximo (FOR/DES) ou +1 PM máximo (INT/VON). Retorna null se
 * a escolha não fecha — nada é gravado pela metade.
 */
export function subirNivel(
  f: Ficha, r: Recursos, e: EscolhasSubida,
): { ficha: Ficha; recursos: Recursos } | null {
  if (!podeSubirNivel(f)) return null;
  if (e.pontosPv + e.pontosPm !== 2 || e.pontosPv < 0 || e.pontosPm < 0) return null;
  const par = nivelParAoSubir(f);
  if (par && !e.atributo) return null;
  if (par && e.atributo && f.atributos[e.atributo] >= 4) return null;
  const atributos = { ...f.atributos };
  let bonusPv = e.pontosPv;
  let bonusPm = e.pontosPm;
  if (par && e.atributo) {
    atributos[e.atributo] += 1;
    if (e.atributo === "FOR" || e.atributo === "DES") bonusPv += 1;
    else bonusPm += 1;
  }
  const ficha: Ficha = {
    ...f,
    nivel: f.nivel + 1,
    xp: f.xp - 10,
    atributos,
    talentos: [...f.talentos, {
      id: novoId("talento"), nome: e.talentoNome.trim(), texto: e.talentoTexto,
    }],
  };
  const recursos = normalizar({
    ...r,
    pvMax: r.pvMax + bonusPv, pv: r.pv + bonusPv,
    pmMax: r.pmMax + bonusPm, pm: r.pm + bonusPm,
  });
  return { ficha, recursos };
}

/* ---- Permissões ---- */

export interface QuemAcessa { id: string; papel: "GM" | "PLAYER" }

/**
 * Quem acessa a ficha de um token: mestre tudo; jogador só o que é
 * dele (dono nos recursos ou criador do token sem dono definido).
 * Token oculto nunca aparece para jogador, nem o próprio — oculto é
 * ferramenta do mestre, como já vale na iniciativa.
 */
export function podeAcessarFicha(
  token: { visible: boolean; createdUserId: string },
  donoId: string | null,
  quem: QuemAcessa,
): boolean {
  if (quem.papel === "GM") return true;
  if (!token.visible) return false;
  if (donoId !== null) return donoId === quem.id;
  return token.createdUserId === quem.id;
}
