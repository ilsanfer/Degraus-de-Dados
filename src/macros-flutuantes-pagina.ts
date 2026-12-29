import OBR, { type Item } from "@owlbear-rodeo/sdk";
import "./estilo-flutuantes.css";
import {
  CANAL_UI, CHAVE_FICHA, CHAVE_INICIATIVA, CHAVE_RECURSOS,
} from "./constantes";
import { normalizarFicha } from "./ficha";
import {
  normalizarCombate, participanteDe, podeComandar,
} from "./iniciativa";
import {
  categoriasVisiveis, deveMostrarFlutuantes, listarMacrosFlutuantes,
  notaListaApagada, proximoSubmenu, temMacrosFlutuantes,
  type CategoriaFlutuante, type ListasFlutuantes,
} from "./macros-flutuantes";
import { recursosDosMetadados } from "./recursos";
import { escaparHtml } from "./texto";

/**
 * Página das macros flutuantes (mockup v4): popover próprio no
 * limite esquerdo, aberto/fechado pelo fundo (dono do painel,
 * da seleção e do cartão). Aqui só desenha as pílulas do token
 * da URL e manda intenções pelo CANAL_UI — macro clicado vira
 * cartão no fundo, que revalida tudo no estado fresco.
 *
 * Repouso: só Talentos/Itens. Abrir uma categoria faz os
 * submenus sumirem e só a lista de macros fica no mesmo limite
 * esquerdo, com ← Voltar como último item; Voltar recolhe e os
 * submenus reaparecem. Sem saldo: pílula apagada com o motivo,
 * clicável — o cartão explica.
 */
const parametros = new URLSearchParams(location.search);
const tokenId = parametros.get("token") ?? "";
const toque = parametros.get("toque") === "1";
const app = document.getElementById("app")!;
const escapar = escaparHtml;

let submenu: CategoriaFlutuante | null = null;
let ultimoHtml = "";
let ultimoTamanho = "";
let avisouInelegivel = false;

const enviar = (dados: Record<string, unknown>) =>
  OBR.broadcast.sendMessage(CANAL_UI, dados, { destination: "LOCAL" })
    .catch(() => undefined);

function htmlRepouso(listas: ListasFlutuantes): string {
  return `<div class="flutuantes-coluna">`
    + categoriasVisiveis(listas).map((c) =>
      `<button type="button" class="flutuante-cat${
        c.apagada ? " flutuante-apagada" : ""}" data-categoria="${
        c.categoria}" aria-expanded="false" aria-label="${
        escapar(c.rotulo)}, ${c.quantidade} macros${
        c.motivo ? `, ${escapar(c.motivo)}` : ""}">`
      + `<span class="flutuante-ponto flutuante-ponto-${c.categoria}"`
      + ` aria-hidden="true"></span>`
      + `<span>${escapar(c.rotulo)}</span>`
      + `<span class="flutuante-contagem" aria-hidden="true">${
        c.quantidade}</span>`
      + (c.motivo
        ? `<span class="flutuante-motivo">${escapar(c.motivo)}</span>`
        : "")
      + `<span class="flutuante-seta" aria-hidden="true">›</span>`
      + `</button>`).join("")
    + `</div>`;
}

function htmlAberto(
  listas: ListasFlutuantes, categoria: CategoriaFlutuante,
): string {
  const macros = listas[categoria];
  const rotulo = categoria === "talentos" ? "Talentos" : "Itens";
  const nota = notaListaApagada(macros);
  // Aberto (v4): os submenus SOMEM — só a lista de macros no
  // mesmo limite esquerdo, sem expandir para a direita, e o
  // ← Voltar fecha a lista como último item.
  return `<div class="flutuantes-coluna" role="group"`
    + ` aria-label="Macros de ${rotulo}">`
    + (nota
      ? `<span class="flutuante-nota">${escapar(nota)}</span>` : "")
    + macros.map((m, i) =>
      `<button type="button" class="flutuante-macro${
        m.motivo ? " flutuante-apagada" : ""}" data-macro="${i}"`
      + ` style="animation-delay:${i * 18}ms" aria-label="${
        escapar(m.nome)}, ${escapar(m.custoRotulo)}${
        m.motivo ? `, ${escapar(m.motivo)}` : ""}">`
      + `<span class="flutuante-ponto flutuante-ponto-${categoria}"`
      + ` aria-hidden="true"></span>`
      + `<span class="flutuante-nome">${escapar(m.nome)}</span>`
      + `<span class="flutuante-custo">${escapar(m.custoRotulo)}</span>`
      + (m.motivo
        ? `<span class="flutuante-motivo">${escapar(m.motivo)}</span>`
        : "")
      + `</button>`).join("")
    + `<button type="button" class="flutuante-voltar" data-voltar`
    + ` style="animation-delay:${macros.length * 18}ms"`
    + ` aria-label="Voltar aos submenus Talentos e Itens">`
    + `<span aria-hidden="true">←</span><span>Voltar</span></button>`
    + `</div>`;
}

function avisarTamanho() {
  const caixa = app.querySelector<HTMLElement>(".flutuantes");
  if (!caixa) return;
  requestAnimationFrame(() => {
    const largura = Math.ceil(caixa.getBoundingClientRect().width);
    const altura = Math.ceil(caixa.scrollHeight);
    const chave = `${largura}x${altura}`;
    if (!largura || !altura || chave === ultimoTamanho) return;
    ultimoTamanho = chave;
    void enviar({ tipo: "flutuantes-tamanho", tokenId, largura, altura });
  });
}

async function desenharUmaVez(foco?: string) {
  const [metadados, selecao, euId, papel] = await Promise.all([
    OBR.scene.getMetadata().catch(() => ({} as Record<string, unknown>)),
    OBR.player.getSelection().catch(() => undefined),
    OBR.player.getId().catch(() => ""),
    OBR.player.getRole().catch(() => "PLAYER" as const),
  ]);
  const combate = normalizarCombate(metadados[CHAVE_INICIATIVA]);
  const [token] = selecao?.length === 1 && selecao[0] === tokenId
    ? await OBR.scene.items.getItems<Item>([tokenId])
      .catch(() => [] as Item[])
    : [];
  const ficha = token?.layer === "CHARACTER"
    ? normalizarFicha(token.metadata[CHAVE_FICHA]) : null;
  const recursos = token
    ? recursosDosMetadados(token.metadata, CHAVE_RECURSOS) : null;
  const listas = ficha && recursos
    ? listarMacrosFlutuantes(ficha, recursos)
    : { talentos: [], itens: [] };
  // Painel aberto e macro em curso são do fundo (ele fecha este
  // popover); aqui a defesa é seleção/combate/comando/macros.
  const mostrar = !!token && !!ficha && !!recursos
    && deveMostrarFlutuantes({
      faseCombate: combate.fase,
      selecaoQuantidade: selecao?.length ?? 0,
      participante: !!participanteDe(combate, tokenId),
      podeComandar: papel === "GM"
        || (token.visible
          && podeComandar(recursos.donoId, { id: euId, papel })),
      temMacros: temMacrosFlutuantes(listas),
      painelAberto: false,
      macroEmCurso: false,
    });
  if (!mostrar) {
    submenu = proximoSubmenu(submenu, { tipo: "desselecionar" });
    if (ultimoHtml !== "") { ultimoHtml = ""; app.innerHTML = ""; }
    if (!avisouInelegivel) {
      avisouInelegivel = true;
      void enviar({ tipo: "flutuantes-inelegivel", tokenId });
    }
    return;
  }
  avisouInelegivel = false;
  // Categoria aberta esvaziou (ficha editada): volta ao repouso.
  if (submenu && !listas[submenu].length) submenu = null;
  const html = `<div class="flutuantes${toque ? " flutuantes-toque" : ""}${
    submenu ? " flutuantes-aberto" : ""}">`
    + (submenu ? htmlAberto(listas, submenu) : htmlRepouso(listas))
    + `</div>`;
  if (html === ultimoHtml) { avisarTamanho(); return; }
  ultimoHtml = html;
  app.innerHTML = html;
  app.querySelectorAll<HTMLButtonElement>("[data-categoria]")
    .forEach((b) => b.addEventListener("click", () => {
      submenu = proximoSubmenu(submenu, {
        tipo: "abrir",
        categoria: b.dataset.categoria as CategoriaFlutuante,
      });
      desenhar("[data-macro]");
    }));
  app.querySelector("[data-voltar]")?.addEventListener("click", () => {
    const voltarPara = submenu;
    submenu = proximoSubmenu(submenu, { tipo: "voltar" });
    desenhar(voltarPara
      ? `[data-categoria="${voltarPara}"]` : undefined);
  });
  app.querySelectorAll<HTMLButtonElement>("[data-macro]")
    .forEach((b) => b.addEventListener("click", () => {
      const categoria = submenu;
      if (!categoria) return;
      const macro = listas[categoria][Number(b.dataset.macro)];
      if (!macro) return;
      // Clicar no macro recolhe a lista: submenus voltam ao
      // repouso ao lado do cartão que o fundo abre embaixo.
      submenu = proximoSubmenu(submenu, { tipo: "macro" });
      desenhar();
      void enviar({
        tipo: "flutuante-macro", tokenId,
        categoria: macro.categoria, macroId: macro.id,
        acao: macro.acao ?? "",
      });
    }));
  avisarTamanho();
  if (foco) {
    app.querySelector<HTMLElement>(foco)
      ?.focus({ preventScroll: true });
  }
}

// Coalescência simples: rajada de eventos vira um desenho só.
let temporizador: ReturnType<typeof setTimeout> | null = null;
let desenhando = false;
let pendente = false;
let focoPendente: string | undefined;
function desenhar(foco?: string) {
  if (foco) focoPendente = foco;
  if (desenhando) { pendente = true; return; }
  if (temporizador !== null) return;
  temporizador = setTimeout(() => {
    temporizador = null;
    desenhando = true;
    const focoAgora = focoPendente;
    focoPendente = undefined;
    desenharUmaVez(focoAgora).catch(() => undefined).finally(() => {
      desenhando = false;
      if (pendente) { pendente = false; desenhar(); }
    });
  }, 30);
}

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (submenu) {
    const voltarPara = submenu;
    submenu = proximoSubmenu(submenu, { tipo: "voltar" });
    desenhar(`[data-categoria="${voltarPara}"]`);
  } else {
    // Escape no repouso = clicar fora do token: tudo some.
    void enviar({ tipo: "flutuantes-escape", tokenId });
  }
});

let flutuantesIniciados = false;
OBR.onReady(() => {
  if (flutuantesIniciados) return;
  flutuantesIniciados = true;
  desenhar();
  OBR.scene.onMetadataChange(() => desenhar());
  OBR.scene.items.onChange(() => desenhar());
  OBR.player.onChange(() => desenhar());
  OBR.scene.onReadyChange((pronta) => { if (pronta) desenhar(); });
});
desenhar();
