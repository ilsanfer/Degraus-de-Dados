import OBR, { type Item } from "@owlbear-rodeo/sdk";
import "./estilo.css";
import { CHAVE_RECURSOS } from "./constantes";
import {
  PADRAO, ajustar, aplicarEntrada, clicarPip, fracao, normalizar, podeEditar,
  type Recursos, type Recurso,
} from "./recursos";

const app = document.getElementById("app")!;
let tokenId: string | null = null;
let salvando = false;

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

function linhaBarra(rotulo: string, recurso: "pv" | "pm", r: Recursos, editavel: boolean) {
  const max = recurso === "pv" ? r.pvMax : r.pmMax;
  return `
  <div class="linha">
    <span class="rotulo ${recurso}">${rotulo}</span>
    <button class="passo" data-passo="${recurso}:-1" ${editavel ? "" : "disabled"} aria-label="tirar 1 de ${rotulo}">−</button>
    <input class="valor" data-valor="${recurso}" value="${r[recurso]}/${max}" ${editavel ? "" : "disabled"}
      aria-label="${rotulo}: digite -3, +2 ou um valor e aperte Enter" />
    <button class="passo" data-passo="${recurso}:1" ${editavel ? "" : "disabled"} aria-label="somar 1 de ${rotulo}">+</button>
    <div class="barra"><div class="${recurso}" style="width:${fracao(r[recurso], max) * 100}%"></div></div>
  </div>`;
}

function linhaPips(rotulo: string, recurso: "pa" | "par", r: Recursos, editavel: boolean) {
  const max = recurso === "pa" ? r.paMax : r.parMax;
  const pips = Array.from({ length: max }, (_, i) =>
    `<button class="pip ${recurso} ${i < r[recurso] ? "aceso" : ""}" data-pip="${recurso}:${i}"
      ${editavel ? "" : "disabled"} aria-label="${rotulo} ${i + 1} de ${max}"></button>`).join("");
  return `
  <div class="linha">
    <span class="rotulo ${recurso}">${rotulo}</span>
    <div class="pips">${pips}</div>
    <span class="dica">${r[recurso]}/${max}</span>
  </div>`;
}

async function desenhar() {
  const selecao = await OBR.player.getSelection();
  tokenId = selecao?.[0] ?? null;
  if (!tokenId) { app.innerHTML = `<div class="cartao"><p>Selecione um token.</p></div>`; return; }
  const [token] = await OBR.scene.items.getItems<Item>([tokenId]);
  if (!token) { app.innerHTML = `<div class="cartao"><p>Token não encontrado.</p></div>`; return; }

  const eu = { id: await OBR.player.getId(), papel: await OBR.player.getRole() };
  const bruto = token.metadata[CHAVE_RECURSOS] as Partial<Recursos> | undefined;
  const r = normalizar(bruto);
  const editavel = podeEditar(r, eu);

  // Primeira vez no token: grava o padrão (15 PV / 8 PM) se quem abriu pode editar.
  if (!bruto && editavel) await salvar({ ...PADRAO });

  let donoHtml = "";
  if (eu.papel === "GM") {
    const jogadores = await OBR.party.getPlayers();
    const opcoes = [`<option value="" ${r.donoId === null ? "selected" : ""}>Mestre (padrão)</option>`]
      .concat(jogadores.filter((j) => j.role === "PLAYER").map((j) =>
        `<option value="${j.id}" ${r.donoId === j.id ? "selected" : ""}>${j.name}</option>`)).join("");
    donoHtml = `<div class="linha"><span class="rotulo">Dono</span><select id="dono">${opcoes}</select></div>`;
  }

  app.innerHTML = `
  <div class="cartao">
    <h1>${token.name || "Token"}</h1>
    ${linhaBarra("PV", "pv", r, editavel)}
    ${linhaBarra("PM", "pm", r, editavel)}
    ${linhaPips("PA", "pa", r, editavel)}
    ${linhaPips("PAr", "par", r, editavel)}
    ${donoHtml}
    <div class="erro" id="erro"></div>
    <p class="dica">${editavel
      ? "Clique no número e digite -3, +2, um valor ou 10/20, depois Enter."
      : "Você vê os valores, mas só o dono ou o mestre edita."}</p>
  </div>`;

  app.querySelectorAll<HTMLInputElement>("input.valor").forEach((input) => {
    input.addEventListener("focus", () => input.select());
    const confirmar = async () => {
      const recurso = input.dataset.valor as Recurso;
      const novo = aplicarEntrada(r, recurso, input.value);
      if (!novo) {
        document.getElementById("erro")!.textContent = "Não entendi. Use -3, +2, um valor ou 10/20.";
        input.value = `${r[recurso]}/${recurso === "pv" ? r.pvMax : r.pmMax}`;
        return;
      }
      await salvar(novo);
      desenhar();
    };
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") confirmar(); });
    input.addEventListener("blur", () => { if (input.value !== `${r[input.dataset.valor as Recurso]}/${input.dataset.valor === "pv" ? r.pvMax : r.pmMax}`) confirmar(); });
  });
  app.querySelectorAll<HTMLButtonElement>("button.passo").forEach((b) =>
    b.addEventListener("click", async () => {
      const [recurso, delta] = b.dataset.passo!.split(":");
      await salvar(ajustar(r, recurso as Recurso, Number(delta)));
      desenhar();
    }));
  app.querySelectorAll<HTMLButtonElement>("button.pip").forEach((b) =>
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
