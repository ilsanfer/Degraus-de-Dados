import OBR from "@owlbear-rodeo/sdk";
import "./estilo.css";
import { CANAL_UI, POPOVER_LOG } from "./constantes";
import { historicoRodadaAtual, podeVerParticipante } from "./iniciativa";
import { lerCombate, quemAtual, tokensDaCena } from "./combate";

/**
 * Log de combate: popup minimizável no canto inferior esquerdo,
 * minimamente invasivo, só com o histórico da RODADA ATUAL.
 * Minimizar/fechar avisa o fundo (broadcast local), que reposiciona
 * o popover colado embaixo. Para jogador, entrada que menciona token
 * oculto não aparece.
 */

const app = document.getElementById("app")!;
document.body.classList.add("log-flutuante");

let minimizado = new URLSearchParams(location.search).get("min") === "1";
let geracaoDesenho = 0;

function escapar(texto: string) {
  return texto.replace(/[&<>\"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '\"': "&quot;", "'": "&#39;",
  }[c]!));
}

async function desenhar() {
  const minhaGeracao = ++geracaoDesenho;
  const [combate, tokens, quem] = await Promise.all([
    lerCombate(), tokensDaCena(), quemAtual(),
  ]);
  if (minhaGeracao !== geracaoDesenho) return;
  const nomesOcultos = combate.participantes
    .filter((p) => !podeVerParticipante(tokens.get(p.tokenId)?.visible ?? true, quem.papel))
    .map((p) => tokens.get(p.tokenId)?.name)
    .filter((n): n is string => !!n);
  const entradas = historicoRodadaAtual(combate)
    .filter((h) => !nomesOcultos.some((nome) => h.includes(nome)));
  const ultima = entradas[entradas.length - 1];

  app.innerHTML = `
  <div class="log-cartao ${minimizado ? "minimizado" : ""}">
    <header class="log-topo">
      <span class="log-titulo">📜 Rodada ${combate.rodada}</span>
      ${minimizado && ultima ? `<span class="log-ultima">${escapar(ultima)}</span>` : ""}
      <button class="mini" id="log-minimizar"
        title="${minimizado ? "Expandir o log" : "Minimizar o log"}">${minimizado ? "▴" : "▾"}</button>
      <button class="mini" id="log-fechar" title="Fechar o log">✕</button>
    </header>
    ${minimizado ? "" : `
    <ul class="log-lista">
      ${entradas.length
        ? entradas.map((h) => `<li>${escapar(h)}</li>`).join("")
        : `<li class="log-vazio">Nada nesta rodada ainda.</li>`}
    </ul>`}
  </div>`;

  const lista = document.querySelector(".log-lista");
  if (lista) lista.scrollTop = lista.scrollHeight;

  document.getElementById("log-minimizar")?.addEventListener("click", async () => {
    minimizado = !minimizado;
    await OBR.broadcast.sendMessage(CANAL_UI,
      { tipo: minimizado ? "log-minimizar" : "log-expandir" },
      { destination: "LOCAL" }).catch(() => undefined);
    desenhar();
  });
  document.getElementById("log-fechar")?.addEventListener("click", async () => {
    await OBR.broadcast.sendMessage(CANAL_UI, { tipo: "log-fechar" },
      { destination: "LOCAL" }).catch(() => undefined);
    await OBR.popover.close(POPOVER_LOG).catch(() => undefined);
  });
}

OBR.onReady(async () => {
  await desenhar();
  OBR.scene.onMetadataChange(() => { desenhar(); });
  OBR.scene.items.onChange(() => { desenhar(); });
  OBR.scene.onReadyChange((pronta) => { if (pronta) desenhar(); });
});
