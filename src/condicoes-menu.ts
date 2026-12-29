import OBR, { type Item } from "@owlbear-rodeo/sdk";
import "./estilo-condicoes-menu.css";
import {
  donoIdDoToken, editarFichaToken, fichaDoToken, quemAtual,
} from "./combate";
import { novoId, podeAcessarFicha, type Ficha } from "./ficha";
import {
  CATALOGO_CONDICOES, aplicarCondicaoManual, removerCondicao,
} from "./selos-condicoes";
import { rotuloDuracao, type GravidadeCondicao } from "./talentos";
import { escaparHtml } from "./texto";

/**
 * Condições no menu NATIVO do token (contextMenu com embed,
 * expansível): selecionar um token e abrir o menu dele mostra
 * "Condições" — ativas com × para remover, vantagem/
 * desvantagem e, expandindo, o catálogo de selos (12) +
 * personalizada com gravidade. Mesma escrita dos Bastidores
 * (editarFichaToken, duração manual): selo no token e chip na
 * ficha aparecem na hora. Sem acesso à ficha, nada vaza.
 */
const app = document.getElementById("app")!;
const escapar = escaparHtml;
let expandido = false;
let gravidade: GravidadeCondicao = "leve";
let nomePersonalizada = "";
let desenhando = false;
let redesenharDepois = false;

const ROTULO_GRAVIDADE: Record<GravidadeCondicao, string> = {
  leve: "leve", media: "média", grave: "grave",
};

function mensagem(texto: string) {
  app.innerHTML = `<div class="cond-menu"><h1>Condições</h1>
    <p class="sub">${escapar(texto)}</p></div>`;
}

async function desenhar() {
  if (desenhando) { redesenharDepois = true; return; }
  desenhando = true;
  try {
    const selecao = await OBR.player.getSelection().catch(() => undefined);
    if (selecao?.length !== 1) {
      mensagem("Selecione um token para ver as condições dele.");
      return;
    }
    const tokenId = selecao[0];
    const [token, quem] = await Promise.all([
      OBR.scene.items.getItems<Item>([tokenId])
        .then((itens) => itens[0]).catch(() => undefined),
      quemAtual().catch(() => null),
    ]);
    if (!token || token.layer !== "CHARACTER" || !quem) {
      mensagem("Selecione um token para ver as condições dele.");
      return;
    }
    const ficha = fichaDoToken(token);
    if (!ficha) {
      mensagem("Este token ainda não tem ficha.");
      return;
    }
    if (!podeAcessarFicha(token, donoIdDoToken(token), quem, ficha.tipo)) {
      mensagem("Você não acessa as condições deste token.");
      return;
    }
    desenharToken(token, ficha, quem);
  } finally {
    desenhando = false;
    if (redesenharDepois) {
      redesenharDepois = false;
      void desenhar();
    }
  }
}

function desenharToken(
  token: Item, ficha: Ficha,
  quem: { id: string; papel: "GM" | "PLAYER" },
) {
  const chips = (ficha.condicoes ?? []).map((c) =>
    `<span class="cond-chip" title="${escapar(c.fonte)} · ${
      escapar(rotuloDuracao(c.duracao))}">${escapar(c.nome)} · ${
      ROTULO_GRAVIDADE[c.gravidade]} <button data-remover="${
      escapar(c.id)}" aria-label="Remover ${escapar(c.nome)}">×</button></span>`)
    .join("");
  app.innerHTML = `<div class="cond-menu">
    <h1>Condições · ${escapar(token.name || "Token")}</h1>
    <div class="cond-chips">${chips
      || `<span class="sub">Sem condições.</span>`}
      ${ficha.vantagem
        ? `<span class="cond-chip vantagem">⭐ Vantagem</span>` : ""}
      ${ficha.desvantagem
        ? `<span class="cond-chip desvantagem">🔻 Desvantagem</span>` : ""}
    </div>
    <div class="cond-linha">
      <button data-vantagem class="${ficha.vantagem ? "on" : ""}">⭐ Vantagem</button>
      <button data-desvantagem class="${ficha.desvantagem ? "on" : ""}">🔻 Desvantagem</button>
    </div>
    <button class="cond-expandir" data-expandir aria-expanded="${expandido}">
      ${expandido ? "▾" : "▸"} Aplicar condição</button>
    ${expandido ? `
    <div class="cond-linha">
      <label class="sub">Gravidade
        <select class="cond-gravidade" data-gravidade aria-label="Gravidade">
          ${(["leve", "media", "grave"] as GravidadeCondicao[]).map((g) =>
            `<option value="${g}" ${gravidade === g ? "selected" : ""}>${
              ROTULO_GRAVIDADE[g]}</option>`).join("")}
        </select></label>
    </div>
    <div class="cond-catalogo">
      ${CATALOGO_CONDICOES.map((c) =>
        `<button data-aplicar="${c.id}"><span class="cond-ponto"
          style="background:${c.cor}"></span>${escapar(c.nome)}</button>`)
        .join("")}
    </div>
    <div class="cond-personalizada">
      <input id="cond-nome" maxlength="200" autocomplete="off"
        placeholder="Condição personalizada…"
        value="${escapar(nomePersonalizada)}" />
      <button data-aplicar-personalizada>Aplicar</button>
    </div>` : ""}
  </div>`;

  const gravar = async (mutacao: (f: Ficha) => Ficha) => {
    await editarFichaToken(token.id,
      (f) => (f ? { ficha: mutacao(f) } : null), quem)
      .catch(() => ({ ok: false, truncou: false }));
    void desenhar();
  };
  const aplicar = (nome: string) => {
    if (!nome.trim()) return;
    void gravar((f) => ({
      ...f,
      condicoes: aplicarCondicaoManual(f.condicoes ?? [], {
        id: novoId("condicao"), nome, gravidade,
      }),
    }));
  };
  app.querySelector("[data-expandir]")?.addEventListener("click", () => {
    expandido = !expandido;
    void desenhar();
  });
  app.querySelector<HTMLSelectElement>("[data-gravidade]")
    ?.addEventListener("change", (e) => {
      gravidade = (e.target as HTMLSelectElement).value as GravidadeCondicao;
    });
  app.querySelector<HTMLInputElement>("#cond-nome")
    ?.addEventListener("input", (e) => {
      nomePersonalizada = (e.target as HTMLInputElement).value;
    });
  app.querySelectorAll<HTMLButtonElement>("[data-aplicar]")
    .forEach((b) => b.addEventListener("click", () => {
      const nome = CATALOGO_CONDICOES
        .find((c) => c.id === b.dataset.aplicar)?.nome ?? "";
      aplicar(nome);
    }));
  app.querySelector("[data-aplicar-personalizada]")
    ?.addEventListener("click", () => {
      aplicar(nomePersonalizada);
      nomePersonalizada = "";
    });
  app.querySelectorAll<HTMLButtonElement>("[data-remover]")
    .forEach((b) => b.addEventListener("click", () => {
      void gravar((f) => ({
        ...f,
        condicoes: removerCondicao(f.condicoes ?? [], b.dataset.remover!),
      }));
    }));
  app.querySelector("[data-vantagem]")?.addEventListener("click", () => {
    void gravar((f) => ({
      ...f, vantagem: !f.vantagem,
      desvantagem: f.vantagem ? f.desvantagem : false,
    }));
  });
  app.querySelector("[data-desvantagem]")?.addEventListener("click", () => {
    void gravar((f) => ({
      ...f, desvantagem: !f.desvantagem,
      vantagem: f.desvantagem ? f.vantagem : false,
    }));
  });
}

OBR.onReady(() => {
  void desenhar();
  OBR.player.onChange(() => void desenhar());
  OBR.scene.items.onChange(() => {
    // Digitando a personalizada: não redesenha por baixo do foco.
    if (document.activeElement?.id === "cond-nome") return;
    void desenhar();
  });
  OBR.scene.onReadyChange((pronta) => {
    if (pronta) void desenhar();
  });
});
