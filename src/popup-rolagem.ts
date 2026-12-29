import OBR from "@owlbear-rodeo/sdk";
import { CANAL_UI } from "./constantes";
import {
  ATRIBUTOS_ROLAGEM, montarMenuRolagem,
  type AtributoRolagem,
} from "./menu-rolagem";
import {
  DEGRAUS, selecaoPadrao, tipoRolagemValido, totalSelecao,
  type SelecaoDados,
} from "./rolador";

/**
 * Popup condensado de rolagem (0.0.8): modal centralizado sobre
 * todos os menus — abrir fechou painel e editores de quem rola
 * (fundo.ts). O menu em si é compartilhado com a guia Dados
 * (src/menu-rolagem.ts, v0.13.7); aqui só traduzimos a URL que
 * o fundo montou revalidando o estado fresco. Atributo clicado
 * na ficha já vem selecionado e não pergunta; sem atributo
 * definido, o menu pergunta FOR/DES/INT/VON no Teste.
 */
const parametros = new URLSearchParams(location.search);
const tokenId = parametros.get("token") ?? "";
const nome = parametros.get("nome") || "Token";
const atributoDefinido = parametros.get("atributo") || null;
const soMestre = parametros.get("mestre") === "1";
const valores = Object.fromEntries(ATRIBUTOS_ROLAGEM.map((a) =>
  [a, Number(parametros.get(a.toLowerCase())) || 0])) as
  Record<AtributoRolagem, number>;

const livre = parametros.get("livre") === "1";
/** Contexto de macro (0.0.18): volta no resultado para o fundo
 *  resolver o próximo alvo / dano ligado / crítico. */
const macroContexto = parametros.get("macro-contexto") ?? "";
/** Teste de macro (revisão P1 18): conjunto/tipo travados no
 *  padrão (2d8, atributo do macro); a CD é editável (v0.13.7). */
const travado = parametros.get("trava") === "1";
// `livre` (guia Dados, sem token): só Comum, sem Teste/Riqueza
// fabricado com CD/dados editáveis (revisão P0 6).
/** Riquezas da ficha por categoria (ex.: "1:4,2:6"), se vieram. */
const riquezasFicha = new Map<number, number>(
  (parametros.get("riquezas") ?? "").split(",").filter(Boolean)
    .map((par) => par.split(":").map(Number) as [number, number]));
const categoriaRiqueza = Math.min(5, Math.max(1,
  Number(parametros.get("categoria-riqueza")) || 2));
/** Seleção/modificador vindos da guia Dados (0.0.13): a rolagem
 *  livre abre este popup já com o conjunto montado na guia. */
const selecaoInicial: SelecaoDados = (() => {
  const base = selecaoPadrao();
  const param = parametros.get("selecao");
  if (!param) return base;
  const escolhida: Record<number, number> = {};
  let total = 0;
  for (const par of param.split(",")) {
    const [faces, qtd] = par.split(":").map(Number);
    if (DEGRAUS.includes(faces as typeof DEGRAUS[number]) && qtd > 0) {
      // Teto TOTAL de dados (revisão P2 31): 12 por degrau
      // somava 60 e rolarConjunto lançava acima de 12.
      const aceitos = Math.min(12 - total, Math.floor(qtd));
      if (aceitos > 0) { escolhida[faces] = aceitos; total += aceitos; }
    }
  }
  return totalSelecao(escolhida) ? escolhida : base;
})();
/** Confirmação de riqueza reaberta após os dados assentarem
 *  (0.0.13): o popup fecha ao rolar — dado nunca atrás do menu —
 *  e só a confirmação de aplicar na ficha volta depois. */
const confirmacaoRiqueza = parametros.get("confirmacao-riqueza") === "1"
  ? {
    texto: parametros.get("resultado-riqueza") ?? "",
    categoria: categoriaRiqueza,
    dadoFinal: Number(parametros.get("dado-final")) || 0,
    categoriaFinal: Number(parametros.get("categoria-final")) || 0,
    mudou: parametros.get("riqueza-mudou") === "1",
  } : null;
/** Custo do Teste (0.0.12): 1 PA no próprio turno; fora dele
 *  PR primeiro, depois PA — recurso e saldo vêm do fundo, que
 *  lê o combate ao abrir; sem PR e sem PA, avisa e não rola. */
const custoParam = parametros.get("custo");
const recursoCusto = custoParam === "par" ? "PR"
  : custoParam === "pa" ? "PA" : null;
const saldoCusto = Math.max(0, Number(parametros.get("saldo")) || 0);

const app = document.getElementById("app")!;
const menu = montarMenuRolagem(app, {
  tokenId,
  nome,
  atributoDefinido: ATRIBUTOS_ROLAGEM.includes(
    atributoDefinido as AtributoRolagem)
    ? atributoDefinido as AtributoRolagem : null,
  valores,
  soMestre,
  livre,
  travado,
  tipoInicial: livre ? "comum"
    : tipoRolagemValido(parametros.get("tipo")),
  areaInicial: parametros.get("area") ?? "",
  danoModoInicial: parametros.get("dano-modo") === "area" ? true
    : parametros.get("dano-modo") === "alvo" ? false : null,
  macroContexto,
  riquezasFicha,
  categoriaRiquezaInicial: categoriaRiqueza,
  dadoRiquezaInicial: Number(parametros.get("dado-riqueza")) || 0,
  modificadorInicial: Math.max(-99, Math.min(99,
    Number(parametros.get("modificador")) || 0)),
  mostrarModificador: false,
  selecaoInicial,
  efeitoTeste: parametros.get("efeito") === "vantagem"
    ? "vantagem" as const
    : parametros.get("efeito") === "desvantagem"
      ? "desvantagem" as const : null,
  cargasTeste: {
    vantagem: Math.max(0, Math.min(4,
      Math.floor(Number(parametros.get("vantagem")) || 0))),
    desvantagem: Math.max(0, Math.min(4,
      Math.floor(Number(parametros.get("desvantagem")) || 0))),
  },
  cdInicial: Math.max(0, Math.min(99,
    Number(parametros.get("cd")) || 0)),
  custo: recursoCusto ? { recurso: recursoCusto, saldo: saldoCusto } : null,
  custoJaPago: custoParam === "pago",
  confirmacaoRiqueza,
  confirmarRiquezaExterna: false,
  envolverPopup: true,
}, {
  onCancelar() {
    void OBR.broadcast.sendMessage(CANAL_UI,
      { tipo: "popup-rolagem-cancelar", macroContexto },
      { destination: "LOCAL" }).catch(() => undefined);
  },
  onFechar() {
    void OBR.broadcast.sendMessage(CANAL_UI,
      { tipo: "popup-rolagem-fechar" }, { destination: "LOCAL" })
      .catch(() => undefined);
  },
});

document.addEventListener("keydown", (e) => {
  // Escape SEMPRE fecha (revisão P2 31), mesmo rolando.
  if (e.key === "Escape") {
    void OBR.broadcast.sendMessage(CANAL_UI,
      { tipo: "popup-rolagem-cancelar", macroContexto },
      { destination: "LOCAL" }).catch(() => undefined);
  }
  if (e.key === "Enter") {
    const alvo = e.target as HTMLElement | null;
    if (alvo?.closest("input,button,select,textarea")) return;
    void menu.rolar();
  }
});

OBR.onReady(menu.desenhar);
menu.desenhar();
