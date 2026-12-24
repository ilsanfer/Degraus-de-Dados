import OBR, { type Item } from "@owlbear-rodeo/sdk";
import "./estilo.css";
import {
  ALTURA_BARRA_ACOES_ABERTA, ALTURA_BARRA_ACOES_FECHADA, CANAL_UI,
  CHAVE_INDICADOR, CHAVE_RECURSOS,
  LARGURA_BARRA_ACOES, LARGURA_BARRA_ACOES_ABERTA, POPOVER_ACOES,
} from "./constantes";
import { impressaoItensSemPulso } from "./reconciliacao";
import {
  PADRAO, ajustar, aplicarEntrada, clicarPip, deveIgnorarRedesenho, fracao,
  normalizar, podeEditar, type Recursos, type Recurso,
} from "./recursos";

/**
 * Editor dividido em três barrinhas, uma por popover (?parte=...):
 *  pv    -> barrinha acima do token, junto ao arco vermelho
 *  pm    -> barrinha abaixo do token, junto ao arco azul
 *  acoes -> PA/PAr à direita, junto aos pips, com o botão ☰ que troca a
 *           coluna por uma pílula baixa só com o seletor de dono.
 * Cada popover é um iframe próprio; todos leem o mesmo token selecionado
 * e salvam nos mesmos metadados, então qualquer edição reflete nas três.
 */
type Parte = "pv" | "pm" | "acoes";
const parteParam = new URLSearchParams(location.search).get("parte");
const parte: Parte = parteParam === "pm" || parteParam === "acoes" ? parteParam : "pv";

const app = document.getElementById("app")!;
document.body.classList.add("editor-flutuante");

let tokenId: string | null = null;
let salvando = false;
let expandido = false;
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
async function salvar(mutacao: (atual: Recursos) => Recursos) {
  if (!tokenId) return;
  salvando = true;
  try {
    const eu = { id: await OBR.player.getId(), papel: await OBR.player.getRole() };
    await OBR.scene.items.updateItems([tokenId], (itens) => {
      for (const item of itens) {
        const atual = normalizar(item.metadata[CHAVE_RECURSOS] as Partial<Recursos> | undefined);
        if (!podeEditar(atual, eu)) return;
        item.metadata[CHAVE_RECURSOS] = { ...normalizar(mutacao(atual)) };
      }
    });
  } finally {
    salvando = false;
  }
}

function escapar(texto: string) {
  return texto.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]!));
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

/** PA/PAr: só pips clicáveis, sem selo nem contagem. */
function barrinhaPips(rotulo: string, recurso: "pa" | "par", r: Recursos, editavel: boolean) {
  const max = recurso === "pa" ? r.paMax : r.parMax;
  const pips = Array.from({ length: max }, (_, i) =>
    `<button class="pip-mini ${recurso} ${i < r[recurso] ? "aceso" : ""}" data-pip="${recurso}:${i}"
      ${editavel ? "" : "disabled"}
      aria-label="${rotulo} ${i + 1} de ${max}${i < r[recurso] ? ", aceso" : ", apagado"}"></button>`).join("");
  return `<div class="pips-mini ${recurso}${editavel ? "" : " somente-leitura"}">${pips}</div>`;
}

async function ajustarAlturaAcoes() {
  if (parte !== "acoes") return;
  await Promise.all([
    OBR.popover.setWidth(POPOVER_ACOES, expandido ? LARGURA_BARRA_ACOES_ABERTA : LARGURA_BARRA_ACOES),
    OBR.popover.setHeight(POPOVER_ACOES, expandido ? ALTURA_BARRA_ACOES_ABERTA : ALTURA_BARRA_ACOES_FECHADA),
  ]).catch(() => undefined);
}

async function desenhar() {
  if (ignorarRedesenho()) return;
  const minhaGeracao = ++geracaoDesenho;
  const selecao = await OBR.player.getSelection();
  // Um redesenho mais novo começou, ou o usuário clicou no número
  // enquanto buscávamos dados: não substituir o DOM agora.
  if (minhaGeracao !== geracaoDesenho || ignorarRedesenho()) return;
  const novoTokenId = selecao?.[0] ?? null;
  if (novoTokenId !== tokenId) expandido = false;
  tokenId = novoTokenId;
  if (!tokenId) {
    app.innerHTML = `<div class="barrinhas"><div class="barrinha aviso">Selecione um token.</div></div>`;
    return;
  }
  const [token] = await OBR.scene.items.getItems<Item>([tokenId]);
  if (!token) {
    app.innerHTML = `<div class="barrinhas"><div class="barrinha aviso">Token não encontrado.</div></div>`;
    return;
  }

  const eu = { id: await OBR.player.getId(), papel: await OBR.player.getRole() };
  if (minhaGeracao !== geracaoDesenho || ignorarRedesenho()) return;
  const bruto = token.metadata[CHAVE_RECURSOS] as Partial<Recursos> | undefined;
  const r = normalizar(bruto);
  const editavel = podeEditar(r, eu);

  // Primeira vez no token: grava o padrão (15 PV / 8 PM) se quem abriu pode
  // editar. Só a barrinha de PV faz isso, para as três não gravarem juntas.
  if (!bruto && editavel && parte === "pv") await salvar(() => ({ ...PADRAO }));

  if (parte === "pv" || parte === "pm") {
    app.innerHTML = `<div class="barrinhas">${barrinha(parte.toUpperCase(), parte, r, editavel)}</div>`;
  } else {
    // O ☰ não abre um cartão: ele substitui temporariamente a coluna de
    // pips por uma única pílula baixa com o seletor de dono e o botão de
    // fechar. Sem nome do token, pips repetidos ou textos explicativos.
    if (expandido && eu.papel === "GM") {
      const jogadores = await OBR.party.getPlayers();
      const opcoes = [`<option value="" ${r.donoId === null ? "selected" : ""}>Mestre</option>`]
        .concat(jogadores.filter((j) => j.role === "PLAYER").map((j) =>
          `<option value="${j.id}" ${r.donoId === j.id ? "selected" : ""}>${escapar(j.name)}</option>`)).join("");
      app.innerHTML = `
      <div class="barrinhas acoes expandida">
        <section class="secundarios">
          <select id="dono" aria-label="Dono do token">${opcoes}</select>
          <button class="expandir" id="expandir" aria-expanded="true"
            aria-label="Fechar seletor de dono">☰</button>
        </section>
      </div>`;
    } else {
      expandido = false;
      app.innerHTML = `
      <div class="barrinhas acoes">
        ${barrinhaPips("PA", "pa", r, editavel)}
        ${barrinhaPips("PAr", "par", r, editavel)}
        ${eu.papel === "GM" ? `<button class="expandir" id="expandir" aria-expanded="false"
          aria-label="Abrir mais opções">☰</button>` : ""}
      </div>`;
    }
    await ajustarAlturaAcoes();
  }

  document.getElementById("expandir")?.addEventListener("click", async () => {
    expandido = !expandido;
    await desenhar();
    // Redimensionar a barrinha pode reempilhá-la acima do painel
    // (a API não tem z-index): avisa o fundo para levantar o painel.
    await OBR.broadcast.sendMessage(CANAL_UI, { tipo: "editor-redimensionou" },
      { destination: "LOCAL" }).catch(() => undefined);
  });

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
  document.getElementById("dono")?.addEventListener("change", async (e) => {
    const valor = (e.target as HTMLSelectElement).value;
    await salvar((atual) => ({ ...atual, donoId: valor === "" ? null : valor }));
    desenhar();
  });
}

OBR.onReady(async () => {
  await desenhar();
  // Carregou e desenhou (inclusive setWidth/setHeight da parte de
  // ações): o fundo levanta o painel para a frente das barrinhas.
  await OBR.broadcast.sendMessage(CANAL_UI, { tipo: "editor-pronto" },
    { destination: "LOCAL" }).catch(() => undefined);
  // Os dois eventos respeitam a edição em andamento: redesenhar aqui
  // substituía o <input> focado e roubava o clique/digitação.
  OBR.player.onChange(() => { if (!salvando && !ignorarRedesenho()) desenhar(); });
  let ultimaImpressaoItens = "";
  OBR.scene.items.onChange((itens) => {
    // Pulso do anel de iniciativa não redesenha as barrinhas.
    const impressao = impressaoItensSemPulso(
      itens as unknown as Record<string, unknown>[], CHAVE_INDICADOR);
    if (impressao === ultimaImpressaoItens) return;
    ultimaImpressaoItens = impressao;
    if (!salvando && !ignorarRedesenho()) desenhar();
  });
});
