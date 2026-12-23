import OBR, { type Item } from "@owlbear-rodeo/sdk";
import "./estilo.css";
import {
  ALTURA_BARRA_ACOES_ABERTA, ALTURA_BARRA_ACOES_FECHADA, CHAVE_RECURSOS, POPOVER_ACOES,
} from "./constantes";
import {
  PADRAO, ajustar, aplicarEntrada, clicarPip, fracao, normalizar, podeEditar,
  type Recursos, type Recurso,
} from "./recursos";

/**
 * Editor dividido em três barrinhas, uma por popover (?parte=...):
 *  pv    -> barrinha acima do token, junto ao arco vermelho
 *  pm    -> barrinha abaixo do token, junto ao arco azul
 *  acoes -> PA/PAr à direita, junto aos pips, com o botão + que expande
 *           dono e, nas próximas etapas, ficha e outras ferramentas.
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

async function salvar(r: Recursos) {
  if (!tokenId) return;
  salvando = true;
  try {
    await OBR.scene.items.updateItems([tokenId], (itens) => {
      for (const item of itens) item.metadata[CHAVE_RECURSOS] = { ...r };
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

/** Barrinha horizontal de PV/PM: selo, −, trilha com o número editável e +. */
function barrinha(rotulo: string, recurso: "pv" | "pm", r: Recursos, editavel: boolean) {
  const max = recurso === "pv" ? r.pvMax : r.pmMax;
  const desabilitado = editavel ? "" : "disabled";
  return `
  <div class="barrinha ${recurso}${editavel ? "" : " somente-leitura"}">
    <span class="selo ${recurso}">${rotulo}</span>
    <button class="passo-mini" data-passo="${recurso}:-1" ${desabilitado}
      aria-label="tirar 1 de ${rotulo}">−</button>
    <div class="trilha">
      <div class="preenchimento ${recurso}" style="width:${fracao(r[recurso], max) * 100}%"></div>
      <input class="valor-mini" data-valor="${recurso}" value="${r[recurso]}/${max}" ${desabilitado}
        inputmode="text" autocomplete="off" spellcheck="false"
        title="Digite -3, +2, um valor ou 10/20 e aperte Enter"
        aria-label="${rotulo} ${r[recurso]} de ${max}. Digite -3, +2 ou um valor e aperte Enter" />
    </div>
    <button class="passo-mini" data-passo="${recurso}:1" ${desabilitado}
      aria-label="somar 1 de ${rotulo}">+</button>
  </div>`;
}

/** Barrinha de PA/PAr: selo, pips clicáveis e contagem. */
function barrinhaPips(rotulo: string, recurso: "pa" | "par", r: Recursos, editavel: boolean) {
  const max = recurso === "pa" ? r.paMax : r.parMax;
  const pips = Array.from({ length: max }, (_, i) =>
    `<button class="pip-mini ${recurso} ${i < r[recurso] ? "aceso" : ""}" data-pip="${recurso}:${i}"
      ${editavel ? "" : "disabled"}
      aria-label="${rotulo} ${i + 1} de ${max}${i < r[recurso] ? ", aceso" : ", apagado"}"></button>`).join("");
  return `
  <div class="barrinha ${recurso}${editavel ? "" : " somente-leitura"}">
    <span class="selo ${recurso}">${rotulo}</span>
    <div class="pips-mini">${pips}</div>
    <span class="contagem">${r[recurso]}/${max}</span>
  </div>`;
}

async function ajustarAlturaAcoes() {
  if (parte !== "acoes") return;
  await OBR.popover
    .setHeight(POPOVER_ACOES, expandido ? ALTURA_BARRA_ACOES_ABERTA : ALTURA_BARRA_ACOES_FECHADA)
    .catch(() => undefined);
}

async function desenhar() {
  const selecao = await OBR.player.getSelection();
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
  const bruto = token.metadata[CHAVE_RECURSOS] as Partial<Recursos> | undefined;
  const r = normalizar(bruto);
  const editavel = podeEditar(r, eu);

  // Primeira vez no token: grava o padrão (15 PV / 8 PM) se quem abriu pode
  // editar. Só a barrinha de PV faz isso, para as três não gravarem juntas.
  if (!bruto && editavel && parte === "pv") await salvar({ ...PADRAO });

  if (parte === "pv" || parte === "pm") {
    app.innerHTML = `<div class="barrinhas">${barrinha(parte.toUpperCase(), parte, r, editavel)}</div>`;
  } else {
    // Área secundária do botão +: dono agora; ficha e outras ferramentas
    // entram aqui nas próximas etapas, sem poluir as barrinhas.
    let secundarios = "";
    if (expandido) {
      let donoHtml: string;
      if (eu.papel === "GM") {
        const jogadores = await OBR.party.getPlayers();
        const opcoes = [`<option value="" ${r.donoId === null ? "selected" : ""}>Mestre (padrão)</option>`]
          .concat(jogadores.filter((j) => j.role === "PLAYER").map((j) =>
            `<option value="${j.id}" ${r.donoId === j.id ? "selected" : ""}>${escapar(j.name)}</option>`)).join("");
        donoHtml = `<label class="secundario-linha"><span>Dono</span><select id="dono">${opcoes}</select></label>`;
      } else {
        donoHtml = `<p class="secundario-texto">${editavel
          ? "Você é o dono deste token e pode editar os recursos."
          : "Só o dono ou o mestre edita estes recursos."}</p>`;
      }
      secundarios = `
      <section class="secundarios" aria-label="Opções do token">
        ${donoHtml}
        <p class="secundario-texto">${editavel
          ? "Clique no número de PV/PM e digite -3, +2, um valor ou 10/20, depois Enter."
          : "Você vê os valores, mas não pode alterá-los."}</p>
      </section>`;
    }

    app.innerHTML = `
    <div class="barrinhas">
      ${barrinhaPips("PA", "pa", r, editavel)}
      ${barrinhaPips("PAr", "par", r, editavel)}
      <div class="rodape-mini">
        <span class="nome-token" id="mensagem" title="${escapar(token.name || "Token")}">${escapar(token.name || "Token")}</span>
        <button class="expandir" id="expandir" aria-expanded="${expandido}"
          aria-label="${expandido ? "Fechar opções do token" : "Abrir opções do token"}">${expandido ? "−" : "+"}</button>
      </div>
      ${secundarios}
    </div>`;
    await ajustarAlturaAcoes();
  }

  document.getElementById("expandir")?.addEventListener("click", async () => {
    expandido = !expandido;
    await desenhar();
  });

  app.querySelectorAll<HTMLInputElement>("input.valor-mini").forEach((input) => {
    input.addEventListener("focus", () => input.select());
    const confirmar = async () => {
      const recurso = input.dataset.valor as Recurso;
      const max = recurso === "pv" ? r.pvMax : r.pmMax;
      const novo = aplicarEntrada(r, recurso, input.value);
      if (!novo) {
        input.classList.add("invalido");
        input.title = "Use -3, +2, um valor ou 10/20.";
        input.value = `${r[recurso]}/${max}`;
        input.select();
        return;
      }
      await salvar(novo);
      desenhar();
    };
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") confirmar(); });
    input.addEventListener("blur", () => {
      const recurso = input.dataset.valor as Recurso;
      const max = recurso === "pv" ? r.pvMax : r.pmMax;
      if (input.value !== `${r[recurso]}/${max}`) confirmar();
    });
  });
  app.querySelectorAll<HTMLButtonElement>("button.passo-mini").forEach((b) =>
    b.addEventListener("click", async () => {
      const [recurso, delta] = b.dataset.passo!.split(":");
      await salvar(ajustar(r, recurso as Recurso, Number(delta)));
      desenhar();
    }));
  app.querySelectorAll<HTMLButtonElement>("button.pip-mini").forEach((b) =>
    b.addEventListener("click", async () => {
      const [recurso, indice] = b.dataset.pip!.split(":");
      await salvar(clicarPip(r, recurso as "pa" | "par", Number(indice)));
      desenhar();
    }));
  document.getElementById("dono")?.addEventListener("change", async (e) => {
    const valor = (e.target as HTMLSelectElement).value;
    await salvar({ ...r, donoId: valor === "" ? null : valor });
    desenhar();
  });
}

OBR.onReady(async () => {
  await desenhar();
  OBR.player.onChange(() => { if (!salvando) desenhar(); });
  OBR.scene.items.onChange(() => {
    if (salvando) return;
    if (document.activeElement?.tagName === "INPUT") return; // não roubar o foco de quem digita
    desenhar();
  });
});
