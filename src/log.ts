import OBR from "@owlbear-rodeo/sdk";
import "./estilo-mesa.css";
import { CANAL_UI, CHAVE_INICIATIVA } from "./constantes";
import {
  filtrarLogParaPapel, historicoSessao, iconeLog, normalizarCombate,
} from "./iniciativa";
import { escaparHtml } from "./texto";

/**
 * Log colapsável flutuante: popover próprio no canto inferior
 * direito, acima dos controles nativos de zoom (ancoragem no
 * fundo.ts), sem sobrepor os menus vizinhos. Sem aparência de
 * caixa (0.0.7): notificações só de texto, linha com ícone do
 * tipo (🎲 rolagem, ⚔ combate, 💬 talento), antigas mais
 * apagadas. Fechado é só o texto "📜 Log"; aberto mostra no
 * mínimo as últimas 3 ações, com barra de rolagem para as
 * mensagens mais antigas da sessão. Ao encerrar o combate o
 * conteúdo é excluído na fonte (encerrarCombate).
 * Aberto como padrão (0.0.16): nasce aberto ao entrar na sala;
 * quem fechar mantém fechado na sessão — o fundo guarda o
 * estado e o repassa na URL ao reabrir o popover (troca de
 * cena), então fechar não é desfeito pela reabertura.
 */
const app = document.getElementById("app")!;
let aberto = new URLSearchParams(location.search).get("aberto") !== "0";
let entradas: string[] = [];
// Padrão: mostrar o mais recente (Mestre, 2026-12-29). Só
// deixa de acompanhar o fim se ele rolar para ler o histórico;
// reabrir o log volta ao mais recente. O estado mora fora do
// DOM porque desenhar() reconstrói a lista a cada entrada.
let seguindoFim = true;

const escapar = escaparHtml;

function desenhar() {
  // Limite do log (0.0.8): a pílula fica embaixo e as linhas
  // crescem para cima só até o teto do popover (alturaLog no
  // fundo, antes do menu de cima); o excedente rola na lista.
  app.innerHTML = `<div class="log-flutuante">
    ${aberto ? `<ul class="log-lista">${entradas.length
      ? entradas.map((h, i) => {
        // Antigas mais apagadas; as últimas 3 em força cheia.
        const antiga = i < entradas.length - 3 ? " log-antiga" : "";
        return `<li class="log-linha${antiga}">`
          + `<span class="log-icone">${iconeLog(h)}</span> ${escapar(h)}</li>`;
      }).join("")
      : `<li class="log-vazio">Nada nesta sessão ainda.</li>`}</ul>` : ""}
    <button class="log-alternar" aria-expanded="${aberto}"
      title="${aberto ? "Minimizar o log" : "Mostrar o log"}">
      <span>📜 Log</span>
      <span class="log-contagem">${entradas.length || ""} ${aberto ? "▾" : "▸"}</span>
    </button>
  </div>`;
  app.querySelector(".log-alternar")?.addEventListener("click", () => {
    aberto = !aberto;
    if (aberto) seguindoFim = true;
    desenhar();
    // Quem redimensiona o popover é o fundo (dono da âncora).
    OBR.broadcast.sendMessage(CANAL_UI,
      { tipo: "log-flutuante", aberto }, { destination: "LOCAL" })
      .catch(() => undefined);
  });
  if (aberto) {
    const lista = app.querySelector<HTMLElement>(".log-lista");
    // Padrão no mais recente; só não acompanha o fim quem rolou
    // para ler o histórico (v0.16.6). No próximo quadro, já com
    // o layout do popover assentado (altura contida no log.html:
    // sem isso a lista crescia além da janela e o fim ficava
    // fora, exigindo rolar a página).
    if (lista && seguindoFim) {
      lista.scrollTop = lista.scrollHeight;
      requestAnimationFrame(() => {
        if (seguindoFim && lista.isConnected) {
          lista.scrollTop = lista.scrollHeight;
        }
      });
    }
    lista?.addEventListener("scroll", () => {
      seguindoFim = lista.scrollHeight - lista.scrollTop
        - lista.clientHeight < 24;
    }, { passive: true });
  }
}

let geracaoAtualizacao = 0;
async function atualizar(metadados?: Record<string, unknown>) {
  const minhaGeracao = ++geracaoAtualizacao;
  const fonte: Record<string, unknown> = metadados
    ?? await OBR.scene.getMetadata().catch(() => ({}));
  const combate = normalizarCombate(fonte[CHAVE_INICIATIVA]);
  const quem = await OBR.player.getRole().catch(() => "PLAYER" as const);
  if (minhaGeracao !== geracaoAtualizacao) return;
  let visiveis = filtrarLogParaPapel(
    historicoSessao(combate, OBR.room.id), quem);
  if (quem !== "GM") {
    // Nome de token oculto não vaza para jogador pelo log.
    const itens = await OBR.scene.items.getItems().catch(() => []);
    const ocultos = itens.filter((i) => !i.visible).map((i) => i.name)
      .filter(Boolean);
    // Rede de segurança apenas (revisão P0 3): a marca [mestre]
    // na origem é a defesa; aqui só nome de oculto com 3+
    // caracteres, para nome curto não apagar entrada alheia.
    visiveis = visiveis.filter(
      (h) => !ocultos.some((nome) => nome.length >= 3 && h.includes(nome)));
  }
  if (minhaGeracao !== geracaoAtualizacao) return;
  entradas = visiveis;
  desenhar();
}

let logIniciado = false;
OBR.onReady(() => {
  if (logIniciado) return;
  logIniciado = true;
  desenhar();
  void atualizar();
  OBR.scene.onMetadataChange((metadados) => { void atualizar(metadados); });
  OBR.scene.onReadyChange((pronta) => { if (pronta) void atualizar(); });
});
