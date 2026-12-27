import OBR, { type Item } from "@owlbear-rodeo/sdk";
import "./estilo-editor.css";
import {
  CANAL_UI, CHAVE_FICHA, CHAVE_INICIATIVA, CHAVE_RECURSOS,
} from "./constantes";
import { impressaoEditor } from "./reconciliacao";
import { normalizarCombate, participanteDe } from "./iniciativa";
import { tipoFichaCru } from "./ficha";
import { podeVerIndicadores } from "./local";
import { contar, exporContadoresConsole } from "./contadores";
import {
  PADRAO, ajustar, aplicarEntrada, clicarPip, deveIgnorarRedesenho, fracao,
  normalizar, podeEditar, type Recursos, type Recurso,
} from "./recursos";

/**
 * Editor dividido em três barrinhas, uma por popover (?parte=...):
 *  pv    -> barrinha no topo da roda indicativa interna
 *  pm    -> barrinha na base, acima do menu nativo
 *  acoes -> PA/PR como pips clicáveis na borda direita.
 * Sem submenu ☰: atribuir dono ficou obsoleto com o Preparar.
 * Cada popover é um iframe próprio; todos leem o mesmo token selecionado
 * e salvam nos mesmos metadados, então qualquer edição reflete nas três.
 */
type Parte = "pv" | "pm" | "acoes";
const parametrosEditor = new URLSearchParams(location.search);
const parteParam = parametrosEditor.get("parte");
const parte: Parte = parteParam === "pm" || parteParam === "acoes" ? parteParam : "pv";
/** Token FIXO desta barrinha (vem na URL do fundo, revisão
 *  P1 14): trocar a seleção no meio de um await não salva mais
 *  no token errado nem desenha o item errado da multi-seleção. */
const tokenFixoId = parametrosEditor.get("token") || null;

const app = document.getElementById("app")!;
document.body.classList.add("editor-flutuante");

let tokenId: string | null = tokenFixoId;
let salvando = false;
let filaSalvar: Promise<void> = Promise.resolve();
let ultimoHtml = "";
// Verdadeiro do pointerdown/focus no número até confirmar/cancelar.
// Enquanto isso, nenhum redesenho substitui o DOM: trocar o innerHTML
// destruía o <input> no meio do clique e o campo nunca focava para
// digitar -3 (os botões funcionavam porque não dependem de foco).
let editando = false;
let geracaoDesenho = 0;

const ignorarRedesenho = () =>
  deveIgnorarRedesenho(editando, document.activeElement?.tagName);

/**
 * Salva aplicando a mutação sobre o estado MAIS NOVO do token, relido na
 * hora da escrita — nunca sobre a cópia capturada no desenho. Sem isso,
 * duas edições quase juntas (barrinha + ficha futura, ou dois cliques
 * rápidos) se sobrescreviam com valor velho. Permissão é revalidada
 * sobre o estado novo: se o dono mudou, a escrita é recusada.
 */
function salvar(mutacao: (atual: Recursos) => Recursos): Promise<void> {
  // Id capturado na entrada + fila de salvamento (revisão P1 14):
  // cliques rápidos não se sobrescrevem nem vazam para outro token.
  const idCapturado = tokenId;
  if (!idCapturado) return Promise.resolve();
  const execucao = filaSalvar.then(async () => {
    salvando = true;
    try {
      const eu = { id: await OBR.player.getId(), papel: await OBR.player.getRole() };
      await OBR.scene.items.updateItems([idCapturado], (itens) => {
        for (const item of itens) {
          const atual = normalizar(item.metadata[CHAVE_RECURSOS] as Partial<Recursos> | undefined);
          if (!podeEditar(atual, eu)) return;
          // Ameaça/oculto: jogador não edita nem lê (P0 1/5).
          if (eu.papel !== "GM" && (!item.visible
              || (tipoFichaCru(item.metadata[CHAVE_FICHA]) === "ameaca"
                && atual.donoId !== eu.id))) return;
          item.metadata[CHAVE_RECURSOS] = { ...normalizar(mutacao(atual)) };
        }
      });
    } finally {
      salvando = false;
    }
  });
  filaSalvar = execucao.catch(() => undefined);
  return execucao;
}

/** Pílula mínima de PV/PM sobre o arco: −, número editável, +. Sem rótulo. */
function barrinha(rotulo: string, recurso: "pv" | "pm", r: Recursos, editavel: boolean) {
  const max = recurso === "pv" ? r.pvMax : r.pmMax;
  const desabilitado = editavel ? "" : "disabled";
  return `
  <div class="barrinha ${recurso}${editavel ? "" : " somente-leitura"}">
    <button class="passo-mini" data-passo="${recurso}:-1" ${desabilitado}
      aria-label="tirar 1 de ${rotulo}">−</button>
    <div class="trilha">
      <div class="preenchimento ${recurso}" style="width:${fracao(r[recurso], max) * 100}%"></div>
      <input type="text" tabindex="0" class="valor-mini" data-valor="${recurso}" value="${r[recurso]}/${max}" ${desabilitado}
        inputmode="text" autocomplete="off" spellcheck="false"
        aria-label="${rotulo} ${r[recurso]} de ${max}. Digite -3, +2 ou um valor e aperte Enter" />
    </div>
    <button class="passo-mini" data-passo="${recurso}:1" ${desabilitado}
      aria-label="somar 1 de ${rotulo}">+</button>
  </div>`;
}

/** PA/PR: só pips clicáveis, sem selo nem contagem. */
function barrinhaPips(rotulo: string, recurso: "pa" | "par", r: Recursos, editavel: boolean) {
  const max = recurso === "pa" ? r.paMax : r.parMax;
  // Teto de pips desenhados (revisão P2 33): máximo corrompido
  // não gera centenas de botões; PA/PR reais são ≤3.
  const pips = Array.from({ length: Math.min(max, 12) }, (_, i) =>
    `<button class="pip-mini ${recurso} ${i < r[recurso] ? "aceso" : ""}" data-pip="${recurso}:${i}"
      ${editavel ? "" : "disabled"}
      aria-label="${rotulo} ${i + 1} de ${max}${i < r[recurso] ? ", aceso" : ", apagado"}"></button>`).join("");
  return `<div class="pips-mini ${recurso}${editavel ? "" : " somente-leitura"}">${pips}</div>`;
}

async function desenhar() {
  contar("desenhos-editor");
  if (ignorarRedesenho()) return;
  const minhaGeracao = ++geracaoDesenho;
  // Token fixo da URL; sem ele (abertura antiga), seleção única.
  let novoTokenId = tokenFixoId;
  if (!novoTokenId) {
    const selecao = await OBR.player.getSelection();
    novoTokenId = selecao?.length === 1 ? selecao[0] : null;
  }
  if (minhaGeracao !== geracaoDesenho || ignorarRedesenho()) return;
  if (novoTokenId !== tokenId) ultimoHtml = "";
  tokenId = novoTokenId;
  if (!tokenId) {
    ultimoHtml = ""; app.innerHTML = `<div class="barrinhas"><div class="barrinha aviso">Selecione um token.</div></div>`;
    return;
  }
  const idDesenhado = tokenId;
  const [[token], metadados, eu] = await Promise.all([
    OBR.scene.items.getItems<Item>([idDesenhado]),
    OBR.scene.getMetadata().catch(() => ({} as Record<string, unknown>)),
    (async () => ({ id: await OBR.player.getId(),
      papel: await OBR.player.getRole() }))(),
  ]);
  if (minhaGeracao !== geracaoDesenho || ignorarRedesenho()) return;
  if (!token) {
    ultimoHtml = ""; app.innerHTML = `<div class="barrinhas"><div class="barrinha aviso">Token não encontrado.</div></div>`;
    return;
  }
  // Barrinhas de Ameaça/oculto/grupo Ameaças não mostram número
  // nenhum para jogador (revisão P0 1, mesma regra dos arcos).
  const combate = normalizarCombate(metadados[CHAVE_INICIATIVA]);
  const bruto = token.metadata[CHAVE_RECURSOS] as Partial<Recursos> | undefined;
  const podeVer = podeVerIndicadores({
    papel: eu.papel, tokenVisivel: token.visible,
    tipoFicha: tipoFichaCru(token.metadata[CHAVE_FICHA]),
    grupo: participanteDe(combate, token.id)?.grupo ?? null,
    donoId: bruto ? normalizar(bruto).donoId : null, euId: eu.id,
  });
  if (!podeVer) {
    ultimoHtml = ""; app.innerHTML = "";
    return;
  }
  const r = normalizar(bruto);
  const editavel = podeEditar(r, eu);

  // Primeira vez no token: grava o padrão (15 PV / 8 PM) se quem abriu pode
  // editar. Só a barrinha de PV faz isso, para as três não gravarem juntas.
  if (!bruto && editavel && parte === "pv") await salvar(() => ({ ...PADRAO }));

  const html = parte === "pv" || parte === "pm"
    ? `<div class="barrinhas">${barrinha(parte.toUpperCase(), parte, r, editavel)}</div>`
    : `<div class="barrinhas acoes">
        ${barrinhaPips("PA", "pa", r, editavel)}
        ${barrinhaPips("PR", "par", r, editavel)}
      </div>`;
  // Redesenho idêntico não substitui o DOM: eventos repetidos (ex.:
  // eventos repetidos) faziam os pips/ícones piscarem sem mudança real.
  if (html === ultimoHtml) return;
  ultimoHtml = html;
  app.innerHTML = html;

  app.querySelectorAll<HTMLInputElement>("input.valor-mini").forEach((input) => {
    let confirmado = false;
    const focarESelecionar = () => {
      editando = true;
      if (document.activeElement !== input) input.focus({ preventScroll: true });
      input.select();
    };
    // Foco explícito já no pointerdown: dentro do popover do Owlbear o
    // clique nem sempre virava foco por conta própria, e qualquer evento
    // de redesenho no meio do clique trocava o input antes de focar.
    // preventDefault evita o navegador desfazer a seleção em seguida;
    // o foco é aplicado manualmente logo abaixo.
    input.addEventListener("pointerdown", (e) => {
      if (input.disabled) return;
      e.preventDefault();
      focarESelecionar();
    });
    input.addEventListener("click", () => { if (!input.disabled) focarESelecionar(); });
    input.addEventListener("focus", () => { editando = true; input.select(); });
    const confirmar = async () => {
      if (confirmado) return;
      const recurso = input.dataset.valor as Recurso;
      const max = recurso === "pv" ? r.pvMax : r.pmMax;
      const novo = aplicarEntrada(r, recurso, input.value);
      if (!novo) {
        input.classList.add("invalido");
        input.title = "Use -3, +2, um valor ou 10/20.";
        input.value = `${r[recurso]}/${max}`;
        focarESelecionar();
        return;
      }
      confirmado = true;
      editando = false;
      input.blur();
      await salvar((atual) => aplicarEntrada(atual, recurso, input.value) ?? atual);
      desenhar();
    };
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); confirmar(); }
      if (e.key === "Escape") {
        const recurso = input.dataset.valor as Recurso;
        const max = recurso === "pv" ? r.pvMax : r.pmMax;
        confirmado = true;
        editando = false;
        input.value = `${r[recurso]}/${max}`;
        input.blur();
        desenhar();
      }
    });
    input.addEventListener("blur", () => {
      if (confirmado) return;
      const recurso = input.dataset.valor as Recurso;
      const max = recurso === "pv" ? r.pvMax : r.pmMax;
      if (input.value !== `${r[recurso]}/${max}`) confirmar();
      else editando = false;
    });
  });
  app.querySelectorAll<HTMLButtonElement>("button.passo-mini").forEach((b) =>
    b.addEventListener("click", async () => {
      const [recurso, delta] = b.dataset.passo!.split(":");
      await salvar((atual) => ajustar(atual, recurso as Recurso, Number(delta)));
      desenhar();
    }));
  app.querySelectorAll<HTMLButtonElement>("button.pip-mini").forEach((b) =>
    b.addEventListener("click", async () => {
      const [recurso, indice] = b.dataset.pip!.split(":");
      await salvar((atual) => clicarPip(atual, recurso as "pa" | "par", Number(indice)));
      desenhar();
    }));
}

let editorIniciado = false;
OBR.onReady(() => {
  if (editorIniciado) return;
  editorIniciado = true;
  exporContadoresConsole();
  // Listeners PRIMEIRO (revisão P0 10): desenho que falha/demora
  // não pode matar os eventos que redesenhariam a barrinha.
  OBR.player.onChange(() => { if (!salvando && !ignorarRedesenho()) desenhar(); });
  let ultimaImpressaoItens = "";
  OBR.scene.items.onChange((itens) => {
    // Só o token selecionado interessa à barrinha (varredura P1):
    // indicação, outro token e prop do mapa não redesenham.
    contar("eventos-itens");
    const impressao = impressaoEditor(
      itens as unknown as Record<string, unknown>[], tokenId,
      CHAVE_RECURSOS);
    if (impressao === ultimaImpressaoItens) return;
    ultimaImpressaoItens = impressao;
    if (!salvando && !ignorarRedesenho()) desenhar();
  });
  void desenhar().catch(() => undefined).then(() =>
    // Carregou e desenhou: o fundo levanta o painel para a
    // frente das barrinhas.
    OBR.broadcast.sendMessage(CANAL_UI, { tipo: "editor-pronto" },
      { destination: "LOCAL" }).catch(() => undefined));
});
