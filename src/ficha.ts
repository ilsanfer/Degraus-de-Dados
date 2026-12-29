import { normalizar, type Recursos } from "./recursos";
import {
  normalizarCasas, normalizarCondicoes,
  type CasasTalento, type CondicaoAtiva,
} from "./talentos";
import {
  normalizarRestantesBloqueios, type RestantesBloqueios,
} from "./defesa";
export type { RestantesBloqueios } from "./defesa";
export type { CasasTalento, CondicaoAtiva } from "./talentos";

/**
 * Etapa 3 — ficha (lógica pura).
 *
 * A ficha mora nos metadados do token (CHAVE_FICHA), mas PV/PM/PA/PR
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

export interface Talento {
  id: string; nome: string; texto: string;
  /** Casas do construtor (v0.15.0); ausente = sem macro. */
  casas?: CasasTalento;
}
/** Macro de item (Mestre): ataque, dano e bloqueio. */
export interface MacroItem {
  ataque: Atributo | "sem";
  alcance: "curto" | "medio" | "longo";
  danoFaces: number;
  bloqueioFaces: number;
  bloqueiosGratuitos: number;
}
export interface Equipamento {
  id: string; nome: string; descricao: string; macro?: MacroItem;
}
export function normalizarMacroItem(bruto: unknown): MacroItem | undefined {
  if (!bruto || typeof bruto !== "object") return undefined;
  const m = bruto as Partial<MacroItem>;
  const faces = (v: unknown) =>
    [0, 4, 6, 8, 10, 12].includes(Number(v)) ? Number(v) : 0;
  const macro: MacroItem = {
    ataque: ATRIBUTOS.includes(m.ataque as Atributo)
      ? m.ataque as Atributo : "sem",
    alcance: m.alcance === "medio" || m.alcance === "longo"
      ? m.alcance : "curto",
    danoFaces: faces(m.danoFaces),
    bloqueioFaces: faces(m.bloqueioFaces),
    bloqueiosGratuitos: inteiro(m.bloqueiosGratuitos, 0, 0, 2),
  };
  return macro.ataque !== "sem" || macro.danoFaces
    || macro.bloqueioFaces || macro.bloqueiosGratuitos
    ? macro : undefined;
}
export interface Nota { id: string; titulo: string; texto: string }
/** Caixa de RP abaixo de cada característica (exceto dono). */
export interface RpPersonagem {
  ancestralidade: string; origem: string; profissao: string;
}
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
  /** Identidade da ficha (v0.10.0): duplicar o token pelo Owlbear
   *  copia os metadados com o MESMO id — é assim que a cópia é
   *  detectada, clonada com id novo e renomeada (Lobo 2, Lobo 3).
   *  Vazio = ficha anterior à v0.10.0, ganha id na reconciliação. */
  id: string;
  /** Token onde a ficha nasceu: distingue o original da cópia. */
  tokenId: string;
  tipo: TipoFicha;
  categoria: CategoriaAmeaca | null;
  nivel: number;
  xp: number;
  ancestralidade: string;
  origem: string;
  profissao: string;
  atributos: Atributos;
  exaustao: number;
  /** 🔺 Cargas de vantagem (Mestre, 2026-12-29): acumulam
   *  até 4, coexistem com desvantagem no token e se anulam
   *  pela diferença no menu de dados; cada Teste rolado
   *  consome 1 do lado dominante (iguais reduzem juntos). */
  vantagem: number;
  /** Condições aplicadas por talentos (v0.15.0). */
  condicoes: CondicaoAtiva[];
  /** Bloqueios gratuitos restantes neste ciclo (v1.10):
   *  item (escudo) e talento separados para o selo; renova no
   *  início do turno do defensor. null = cheio (capacidade
   *  derivada de itens/talentos, ver src/defesa.ts). */
  bloqueiosRestantes: RestantesBloqueios | null;
  /** 🔻 Cargas de desvantagem: idem vantagem, teto 4. */
  desvantagem: number;
  talentos: Talento[];
  equipamentos: Equipamento[];
  riquezas: Record<number, DadoRiqueza>;
  /** Notas como lista (v0.10.0, botão + como talentos). Ficha
   *  antiga guardava texto único — a normalização migra sem perda. */
  notas: Nota[];
  rp: RpPersonagem;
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
const texto = (v: unknown, padrao = "", teto = MAX_TEXTO_LONGO) =>
  typeof v === "string" ? v.slice(0, teto) : padrao;

/**
 * Tetos da ficha gravada (revisão P1 19): a ficha viaja inteira
 * em metadata para todos os clientes; sem teto na ESCRITA, colar
 * megabytes num talento gravava megabytes para todos. Os tetos
 * valem na leitura (normalizarFicha) E na escrita
 * (prepararFichaParaGravar, em combate.ts), os campos têm
 * maxlength na interface e o "+" bloqueia no limite da lista.
 */
export const MAX_TALENTOS = 60;
export const MAX_EQUIPAMENTOS = 120;
export const MAX_NOTAS = 120;
export const MAX_TEXTO_CURTO = 200;
export const MAX_TEXTO_LONGO = 4000;
/** Teto total do JSON compactado gravado (bytes aprox.). */
export const MAX_BYTES_FICHA = 512 * 1024;

/**
 * Notas: lista atual ou texto único antigo (pré-v0.10.0). Texto
 * antigo não vazio vira a primeira nota, sem perda; vazio vira
 * lista vazia (o + cria a primeira).
 */
export function normalizarNotas(bruto: unknown): Nota[] {
  if (typeof bruto === "string") {
    return bruto.trim()
      ? [{ id: novoId("nota"), titulo: "Nota", texto: texto(bruto) }]
      : [];
  }
  if (!Array.isArray(bruto)) return [];
  return bruto.slice(0, MAX_NOTAS).map((n) => ({
    id: texto(n?.id, "", MAX_TEXTO_CURTO) || novoId("nota"),
    titulo: texto(n?.titulo, "", MAX_TEXTO_CURTO), texto: texto(n?.texto),
  }));
}

/**
 * Tipo da ficha cru, sem normalizar (varredura P2, v0.12.4): a
 * reconciliação só precisa saber jogador/ameaça para visibilidade;
 * normalizar reconstruía talentos/equipamentos/notas de todos os
 * tokens a cada passagem. Mesma validade de normalizarFicha:
 * tipo fora de jogador/ameaça = sem ficha (null).
 */
export function tipoFichaCru(bruto: unknown): TipoFicha | null {
  if (!bruto || typeof bruto !== "object") return null;
  const tipo = (bruto as Partial<Ficha>).tipo;
  return tipo === "jogador" || tipo === "ameaca" ? tipo : null;
}


/* ---- Vantagem/desvantagem como cargas (Mestre, 2026-12-29) ---- */

/** Teto de cargas de cada lado: acumulam só até +4. */
export const MAX_CARGAS_EFEITO = 4;

/** Ficha antiga guardava booleano: true migra para 1 carga.
 *  Número fora da faixa é preso em 0..4. */
export function normalizarCargasEfeito(bruto: unknown): number {
  if (bruto === true) return 1;
  const n = typeof bruto === "number" ? Math.floor(bruto) : 0;
  return Number.isFinite(n)
    ? Math.max(0, Math.min(MAX_CARGAS_EFEITO, n)) : 0;
}

/** Diferença que o menu de dados aplica: os dois lados se
 *  anulam e só o saldo desloca o par um degrau (magnitude
 *  fixa; a carga é duração, não intensidade). 2V+1D = vantagem. */
export function efeitoLiquidoTeste(
  vantagem: number, desvantagem: number,
): "vantagem" | "desvantagem" | null {
  const saldo = normalizarCargasEfeito(vantagem)
    - normalizarCargasEfeito(desvantagem);
  return saldo > 0 ? "vantagem" : saldo < 0 ? "desvantagem" : null;
}

/** Aplicar soma +1 carga no lado (teto 4) SEM apagar o outro:
 *  os dois selos coexistem no token. */
export function aplicarCargaEfeito(
  ficha: { vantagem: number; desvantagem: number },
  efeito: "vantagem" | "desvantagem",
): { vantagem: number; desvantagem: number } {
  return {
    vantagem: normalizarCargasEfeito(
      ficha.vantagem + (efeito === "vantagem" ? 1 : 0)),
    desvantagem: normalizarCargasEfeito(
      ficha.desvantagem + (efeito === "desvantagem" ? 1 : 0)),
  };
}

/**
 * Depois de um Teste rolado com as cargas, elas reduzem até
 * sumir do token: consome 1 do lado dominante (o que aplicou
 * a diferença); lados iguais se anulam e reduzem juntos.
 * Sem cargas, nada muda. Comum/Dano/Riqueza não chamam isto.
 */
export function consumirCargasAposTeste(
  ficha: { vantagem: number; desvantagem: number },
): { vantagem: number; desvantagem: number; consumiu: boolean } {
  const v = normalizarCargasEfeito(ficha.vantagem);
  const d = normalizarCargasEfeito(ficha.desvantagem);
  if (v === 0 && d === 0) return { vantagem: 0, desvantagem: 0, consumiu: false };
  if (v > d) return { vantagem: v - 1, desvantagem: d, consumiu: true };
  if (d > v) return { vantagem: v, desvantagem: d - 1, consumiu: true };
  return { vantagem: v - 1, desvantagem: d - 1, consumiu: true };
}

/**
 * Ficha compacta para gravar (varredura P9, v0.12.4): omite campos
 * vazios/padrão que a normalização repõe na leitura — strings
 * vazias, listas vazias, riquezas "—", RP vazio, atributo 0,
 * xp/exaustão 0, categoria null, talento/equipamento/nota sem
 * texto. A ficha viaja inteira em todo getItems/onChange para
 * todos os contextos e clientes; menos bytes vazios, mesmo
 * significado. Ida-e-volta: normalizarFicha(compactarFicha(f))
 * devolve f (ids internos preservados).
 */
export function compactarFicha(f: Ficha): Record<string, unknown> {
  const saida: Record<string, unknown> = {
    versao: 1, tipo: f.tipo, nivel: f.nivel,
  };
  if (f.id) saida.id = f.id;
  if (f.tokenId) saida.tokenId = f.tokenId;
  if (f.categoria) saida.categoria = f.categoria;
  if (f.xp) saida.xp = f.xp;
  if (f.ancestralidade) saida.ancestralidade = f.ancestralidade;
  if (f.origem) saida.origem = f.origem;
  if (f.profissao) saida.profissao = f.profissao;
  const atributos: Record<string, number> = {};
  for (const a of ATRIBUTOS) {
    if (f.atributos[a] !== 0) atributos[a] = f.atributos[a];
  }
  if (Object.keys(atributos).length) saida.atributos = atributos;
  if (f.exaustao) saida.exaustao = f.exaustao;
  if (f.vantagem) saida.vantagem = f.vantagem;
  if (f.condicoes?.length) saida.condicoes = f.condicoes;
  if (f.bloqueiosRestantes) {
    saida.bloqueiosRestantes = f.bloqueiosRestantes;
  }
  if (f.desvantagem) saida.desvantagem = f.desvantagem;
  if (f.talentos.length) {
    saida.talentos = f.talentos.map((t) => ({
      id: t.id,
      ...(t.nome ? { nome: t.nome } : {}),
      ...(t.texto ? { texto: t.texto } : {}),
      ...(t.casas ? { casas: t.casas } : {}),
    }));
  }
  if (f.equipamentos.length) {
    saida.equipamentos = f.equipamentos.map((e) => ({
      id: e.id,
      ...(e.nome ? { nome: e.nome } : {}),
      ...(e.descricao ? { descricao: e.descricao } : {}),
      ...(e.macro ? { macro: e.macro } : {}),
    }));
  }
  const riquezas: Record<number, DadoRiqueza> = {};
  for (const { categoria } of CATEGORIAS_RIQUEZA) {
    if (f.riquezas[categoria] !== "—") {
      riquezas[categoria] = f.riquezas[categoria];
    }
  }
  if (Object.keys(riquezas).length) saida.riquezas = riquezas;
  if (f.notas.length) {
    saida.notas = f.notas.map((n) => ({
      id: n.id,
      ...(n.titulo ? { titulo: n.titulo } : {}),
      ...(n.texto ? { texto: n.texto } : {}),
    }));
  }
  const rp: Record<string, string> = {};
  if (f.rp.ancestralidade) rp.ancestralidade = f.rp.ancestralidade;
  if (f.rp.origem) rp.origem = f.rp.origem;
  if (f.rp.profissao) rp.profissao = f.rp.profissao;
  if (Object.keys(rp).length) saida.rp = rp;
  return saida;
}

/**
 * Prepara a ficha para GRAVAR (revisão P1 19): normaliza (tetos
 * por campo/lista) e, se o JSON compactado ainda passar do teto
 * total, trunca os textos longos maiores até caber — devolvendo
 * `truncou` para a interface avisar, nunca cortar em silêncio.
 * Ficha inválida devolve null (nada é gravado).
 */
export function prepararFichaParaGravar(
  f: Ficha,
): { ficha: Ficha; truncou: boolean } | null {
  const normalizada = normalizarFicha(f);
  if (!normalizada) return null;
  // Truncou = alguma lista/texto encolheu na normalização
  // (comparar JSON inteiro acusaria campo ausente/padrão).
  let truncou = normalizada.talentos.length < f.talentos.length
    || normalizada.equipamentos.length < f.equipamentos.length
    || normalizada.notas.length < f.notas.length
    || normalizada.ancestralidade.length < f.ancestralidade.length
    || normalizada.origem.length < f.origem.length
    || normalizada.profissao.length < f.profissao.length
    || normalizada.talentos.some((t, i) =>
      t.nome.length < f.talentos[i].nome.length
      || t.texto.length < f.talentos[i].texto.length)
    || normalizada.equipamentos.some((e, i) =>
      e.nome.length < f.equipamentos[i].nome.length
      || e.descricao.length < f.equipamentos[i].descricao.length)
    || normalizada.notas.some((n, i) =>
      n.titulo.length < f.notas[i].titulo.length
      || n.texto.length < f.notas[i].texto.length)
    || (["ancestralidade", "origem", "profissao"] as const).some((k) =>
      normalizada.rp[k].length < f.rp[k].length);
  const tamanho = () =>
    new TextEncoder().encode(JSON.stringify(compactarFicha(normalizada))).length;
  // Corta sempre o texto longo maior, pela metade do excesso
  // (no mínimo 1 caractere), até caber — determinístico e rápido.
  while (tamanho() > MAX_BYTES_FICHA) {
    const campos: { ler: () => string; gravar: (v: string) => void }[] = [
      ...normalizada.talentos.map((t) => ({
        ler: () => t.texto, gravar: (v: string) => { t.texto = v; } })),
      ...normalizada.equipamentos.map((e) => ({
        ler: () => e.descricao, gravar: (v: string) => { e.descricao = v; } })),
      ...normalizada.notas.map((n) => ({
        ler: () => n.texto, gravar: (v: string) => { n.texto = v; } })),
      ...(["ancestralidade", "origem", "profissao"] as const).map((k) => ({
        ler: () => normalizada.rp[k],
        gravar: (v: string) => { normalizada.rp[k] = v; } })),
    ];
    const maior = campos.reduce((a, b) =>
      b.ler().length > a.ler().length ? b : a, campos[0]);
    if (!maior || maior.ler().length === 0) break;
    const excesso = tamanho() - MAX_BYTES_FICHA;
    const corte = Math.max(1, Math.min(maior.ler().length,
      Math.ceil(excesso / 2)));
    maior.gravar(maior.ler().slice(0, maior.ler().length - corte));
    truncou = true;
  }
  return { ficha: normalizada, truncou };
}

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
    id: texto(f.id, "", MAX_TEXTO_CURTO),
    tokenId: texto(f.tokenId, "", MAX_TEXTO_CURTO),
    tipo: f.tipo,
    categoria: f.tipo === "ameaca"
      && ["lacaio", "comum", "elite", "chefe"].includes(f.categoria ?? "")
      ? f.categoria! : f.tipo === "ameaca" ? "comum" : null,
    nivel: inteiro(f.nivel, 1, 1, 12),
    xp: inteiro(f.xp, 0, 0, 999),
    ancestralidade: texto(f.ancestralidade, "", MAX_TEXTO_CURTO),
    origem: texto(f.origem, "", MAX_TEXTO_CURTO),
    profissao: texto(f.profissao, "", MAX_TEXTO_CURTO),
    atributos,
    exaustao: inteiro(f.exaustao, 0, 0, 99),
    vantagem: normalizarCargasEfeito(f.vantagem),
    condicoes: normalizarCondicoes(
      (f as { condicoes?: unknown }).condicoes),
    bloqueiosRestantes: normalizarRestantesBloqueios(
      (f as { bloqueiosRestantes?: unknown }).bloqueiosRestantes),
    desvantagem: normalizarCargasEfeito(f.desvantagem),
    talentos: Array.isArray(f.talentos)
      ? f.talentos.slice(0, MAX_TALENTOS).map((t) => ({
        id: texto(t?.id, "", MAX_TEXTO_CURTO) || novoId("talento"),
        nome: texto(t?.nome, "", MAX_TEXTO_CURTO), texto: texto(t?.texto),
        ...((casas) => casas ? { casas } : {})(
          normalizarCasas((t as { casas?: unknown })?.casas)),
      })) : [],
    equipamentos: Array.isArray(f.equipamentos)
      ? f.equipamentos.slice(0, MAX_EQUIPAMENTOS).map((e) => ({
        id: texto(e?.id, "", MAX_TEXTO_CURTO) || novoId("equipamento"),
        nome: texto(e?.nome, "", MAX_TEXTO_CURTO),
        descricao: texto(e?.descricao),
        ...((macro) => macro ? { macro } : {})(
          normalizarMacroItem((e as { macro?: unknown })?.macro)),
      })) : [],
    riquezas,
    notas: normalizarNotas(f.notas),
    rp: {
      ancestralidade: texto(f.rp?.ancestralidade),
      origem: texto(f.rp?.origem),
      profissao: texto(f.rp?.profissao),
    },
  };
}

/* ---- Criação (N1) ---- */

export const somaAtributos = (a: Atributos) =>
  ATRIBUTOS.reduce((s, k) => s + a[k], 0);

/**
 * Atributo restrito da criação (v0.13.3): ancestralidade da lista
 * traz o seu (Humano: nenhum); personalizada precisa INDICAR o
 * dela na criação — sem indicação, `undefined` e a criação não
 * avança. A restrição vale só na criação, nunca ao evoluir de N.
 */
export function atributoRestritoCriacao(
  ancestralidade: string,
  restritoPersonalizado: Atributo | null,
  personalizada: boolean,
): Atributo | null | undefined {
  if (personalizada) return restritoPersonalizado ?? undefined;
  return ATRIBUTO_RESTRITO[ancestralidade];
}

/**
 * Regras de atributos na criação (v0.13.3, decisão do Mestre):
 * base 0 e UM ponto só, o de ancestralidade — o ponto extra livre
 * foi removido. O restrito não recebe o ponto de ancestralidade;
 * só recebe ponto de redistribuição (baixar outro atributo a −1,
 * um único atributo em −1, troca opcional). Teto +2 na criação.
 * Como só há um ponto de redistribuição, o restrito nunca passa
 * de +1, e alguma distribuição válida precisa caber o ponto de
 * ancestralidade fora dele (algum outro atributo em +1 ou mais).
 */
export function podeSomarAtributoCriacao(
  a: Atributos, atributo: Atributo, restrito: Atributo | null,
): boolean {
  if (a[atributo] >= 2) return false;
  if (somaAtributos(a) >= 1) return false;
  if (atributo === restrito) {
    // No restrito só entra redistribuição: exige um atributo já
    // baixado a −1 e o restrito ainda abaixo de +1.
    return a[atributo] < 1 && ATRIBUTOS.some((k) => a[k] < 0);
  }
  return true;
}
export function podeTirarAtributoCriacao(a: Atributos, atributo: Atributo): boolean {
  if (a[atributo] <= -1) return false;
  if (a[atributo] === 0 && ATRIBUTOS.some((k) => a[k] < 0)) return false;
  return true;
}
export const atributosCriacaoValidos = (
  a: Atributos, restrito: Atributo | null,
) =>
  somaAtributos(a) === 1
  && ATRIBUTOS.every((k) => a[k] >= -1 && a[k] <= 2)
  && ATRIBUTOS.filter((k) => a[k] < 0).length <= 1
  && (restrito === null
    || (a[restrito] <= 1
      && ATRIBUTOS.some((k) => k !== restrito && a[k] >= 1)));

export const pvBase = (a: Atributos) => 15 + Math.max(0, a.FOR, a.DES);
export const pmBase = (a: Atributos) => 8 + Math.max(0, a.INT, a.VON);
export const cdAtributo = (valor: number) => 9 + valor;

/** PA/PR por tipo/categoria (Beta v1.9, 1.4 e 5.2). */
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
    id: novoId("ficha"),
    tokenId: "",
    tipo: e.tipo,
    categoria: e.tipo === "ameaca" ? (e.categoria ?? "comum") : null,
    nivel: e.nivel,
    xp: 0,
    ancestralidade: e.ancestralidade,
    origem: e.origem,
    profissao: e.profissao,
    atributos: { ...e.atributos },
    exaustao: 0,
    vantagem: 0,
    desvantagem: 0,
    condicoes: [],
    bloqueiosRestantes: null,
    talentos: Array.from(
      { length: talentosNoNivel(e.tipo, e.categoria, e.nivel) },
      () => ({ id: novoId("talento"), nome: "", texto: "" })),
    equipamentos: e.tipo === "jogador" && e.kit !== null && KITS_INICIAIS[e.kit]
      ? KITS_INICIAIS[e.kit].itens.map((nome) => ({
        id: novoId("equipamento"), nome, descricao: "" }))
      : [],
    riquezas,
    notas: [],
    rp: { ancestralidade: "", origem: "", profissao: "" },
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
 * Ficha de AMEAÇA é só do mestre (revisão P0 5), EXCETO quando
 * o mestre atribui explicitamente um dono jogador (v0.14.1,
 * seletor Dono em tudo): esse dono acessa SÓ aquela Ameaça.
 * Criador sozinho não acessa; sem dono atribuído, trava igual.
 */
export function podeAcessarFicha(
  token: { visible: boolean; createdUserId: string },
  donoId: string | null,
  quem: QuemAcessa,
  tipoFicha?: TipoFicha | null,
): boolean {
  if (quem.papel === "GM") return true;
  if (!token.visible) return false;
  if (tipoFicha === "ameaca") return donoId !== null && donoId === quem.id;
  if (donoId !== null) return donoId === quem.id;
  return token.createdUserId === quem.id;
}

/**
 * Quem pode CRIAR cada ficha (revisão P0 4): jogador cria só
 * Jogador N1 no próprio token; tipo Ameaça, categoria e N>1 são
 * só do mestre. Revalidado no handler de criar, não só na tela.
 */
export function criacaoPermitidaParaPapel(
  escolhas: Pick<EscolhasCriacao, "tipo" | "nivel">,
  papel: "GM" | "PLAYER",
): boolean {
  if (papel === "GM") return true;
  return escolhas.tipo === "jogador" && escolhas.nivel === 1;
}

/** Ficha segue a seleção (0.0.11): selecionar UM token acessível
 *  troca a ficha exibida para a dele (mestre administra vários).
 *  Seleção em grupo/múltipla ou vazia mantém a última, para evitar
 *  conflito; se a última sumiu/perdeu acesso, cai para o primeiro
 *  acessível. `acessiveis` já vem filtrado por podeAcessarFicha:
 *  selecionar token alheio nunca dá acesso à ficha dele. */
export function tokenFichaSeguindoSelecao(
  atual: string | null,
  selecao: string[] | undefined,
  acessiveis: string[],
): string | null {
  const conjunto = new Set(acessiveis);
  if (selecao?.length === 1 && conjunto.has(selecao[0])) return selecao[0];
  if (atual && conjunto.has(atual)) return atual;
  return acessiveis[0] ?? null;
}

/** Guia Dados com token: o MESMO menu completo do atributo
 *  clicado na ficha (Mestre, 2026-12-29), para o mesmo token da
 *  ficha — selecionar um token acessível com ficha troca o
 *  contexto; grupo/vazio mantém o token fixado da ficha (abrir
 *  o painel desseleciona, e a guia caía na rolagem avulsa
 *  básica); sem fixado válido, o primeiro acessível com ficha.
 *  Só sem nenhum token com ficha acessível é rolagem avulsa —
 *  nunca automação no token errado/inacessível.
 *  `comFichaAcessiveis` já vem filtrado por podeAcessarFicha e
 *  pela presença de ficha. */
export function tokenDadosSeguindoSelecao(
  atual: string | null,
  selecao: string[] | undefined,
  comFichaAcessiveis: string[],
): string | null {
  return tokenFichaSeguindoSelecao(atual, selecao, comFichaAcessiveis);
}

/* ---- Duplicar token (v0.10.0) ---- */

/** Nome-base sem o sufixo numérico: "Lobo 3" -> "Lobo". */
export function nomeBaseFicha(nome: string): string {
  return nome.trim().replace(/\s+\d+$/, "") || nome.trim();
}

/**
 * Próximo nome livre da cópia: Lobo, Lobo 2, Lobo 3... Considera
 * os nomes das fichas da cena com o mesmo nome-base (o original
 * sem número conta como 1) e devolve o menor número livre ≥ 2.
 */
export function nomeCopiaFicha(nomeOriginal: string, nomesNaCena: string[]): string {
  const base = nomeBaseFicha(nomeOriginal) || "Token";
  const usados = new Set<number>();
  for (const nome of nomesNaCena) {
    const limpo = nome.trim();
    if (nomeBaseFicha(limpo) !== base) continue;
    const sufixo = limpo.match(/\s+(\d+)$/);
    usados.add(sufixo ? parseInt(sufixo[1], 10) : 1);
  }
  let n = 2;
  while (usados.has(n)) n += 1;
  return `${base} ${n}`;
}

export interface TokenComFicha {
  tokenId: string;
  nome: string;
  ficha: Ficha;
  /** lastModified do item (ISO): a cópia nasce depois do original. */
  modificadoEm: string;
}

export interface CopiaDetectada {
  tokenId: string;
  /** Ficha clonada: identidade nova, ids internos novos. */
  ficha: Ficha;
  /** Nome numerado da cópia (Lobo 2...). */
  nome: string;
}

/**
 * Pré-checagem barata do tratamento de cópias (v0.11.3): olha só
 * tipo/id crus dos metadados, sem normalizar ficha nenhuma (a
 * normalização reconstrói talentos/equipamentos/notas de todos os
 * tokens a cada reconciliação). Só há trabalho quando uma ficha
 * válida está sem id (ganha id próprio) ou um id se repete entre
 * fichas válidas (cópia do duplicar nativo) — exatamente os dois
 * casos em que tratarCopiasFicha escreve. Ficha malformada (tipo
 * inválido) normaliza para null e nunca escreve: fora da conta.
 */
export function fichasPrecisamTratarCopias(
  fichasBrutas: readonly unknown[],
): boolean {
  const ids = new Set<string>();
  for (const bruto of fichasBrutas) {
    if (!bruto || typeof bruto !== "object") continue;
    const f = bruto as Partial<Ficha>;
    if (f.tipo !== "jogador" && f.tipo !== "ameaca") continue;
    // Mesmo corte de texto() na normalização, para a pré-checagem
    // enxergar o id exatamente como detectarCopiasFicha enxerga.
    const id = typeof f.id === "string" ? f.id.slice(0, 4000) : "";
    if (!id) return true;
    if (ids.has(id)) return true;
    ids.add(id);
  }
  return false;
}

/**
 * Detecta fichas duplicadas pelo duplicar nativo do Owlbear: dois
 * tokens com o MESMO id de ficha. O original é o token onde a
 * ficha nasceu (`tokenId` gravado); sem esse registro, o de
 * modificação mais antiga. Cada cópia vira entidade diferente:
 * ficha clonada com id novo (editar uma não afeta a outra) e nome
 * numerado pelo próximo número livre. Ficha sem id (anterior à
 * v0.10.0) não entra: ganha id próprio na reconciliação, sem
 * renomear ninguém por engano. Determinístico e idempotente:
 * depois do clone os ids diferem e nada é detectado de novo.
 */
export function detectarCopiasFicha(tokens: TokenComFicha[]): CopiaDetectada[] {
  const porId = new Map<string, TokenComFicha[]>();
  for (const t of tokens) {
    if (!t.ficha.id) continue;
    const grupo = porId.get(t.ficha.id) ?? [];
    grupo.push(t);
    porId.set(t.ficha.id, grupo);
  }
  const nomesNaCena = tokens.map((t) => t.nome);
  const copias: CopiaDetectada[] = [];
  for (const grupo of porId.values()) {
    if (grupo.length < 2) continue;
    const ordenado = [...grupo].sort((a, b) =>
      (a.ficha.tokenId === a.tokenId ? 0 : 1)
        - (b.ficha.tokenId === b.tokenId ? 0 : 1)
      || a.modificadoEm.localeCompare(b.modificadoEm)
      || a.tokenId.localeCompare(b.tokenId));
    for (const copia of ordenado.slice(1)) {
      const nome = nomeCopiaFicha(copia.nome, nomesNaCena);
      nomesNaCena.push(nome);
      copias.push({
        tokenId: copia.tokenId,
        nome,
        ficha: {
          ...copia.ficha,
          id: novoId("ficha"),
          tokenId: copia.tokenId,
          talentos: copia.ficha.talentos.map((t) => ({ ...t, id: novoId("talento") })),
          equipamentos: copia.ficha.equipamentos.map((e) => ({ ...e, id: novoId("equipamento") })),
          notas: copia.ficha.notas.map((n) => ({ ...n, id: novoId("nota") })),
          rp: { ...copia.ficha.rp },
          atributos: { ...copia.ficha.atributos },
          riquezas: { ...copia.ficha.riquezas },
        },
      });
    }
  }
  return copias;
}
