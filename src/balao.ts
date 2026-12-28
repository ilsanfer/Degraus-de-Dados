import OBR from "@owlbear-rodeo/sdk";
import "./estilo-mesa.css";
import { CANAL_UI } from "./constantes";
import { macrosDoTexto, rotuloMacro, segmentosTalento } from "./macros";
import { escaparHtml } from "./texto";

/**
 * Balão de talento estilizado (0.0.18): popover HTML ancorado
 * sobre o token (o fundo calcula a posição de tela), persiste
 * até fechar no × — não some sozinho. Chips de macro no corpo
 * do texto são clicáveis aqui e na ficha. A barra de alvos e a
 * pergunta do crítico reusam este HTML em popovers próprios
 * (ids separados no fundo, revisão P0 11), um modo por vez.
 */
const parametros = new URLSearchParams(location.search);
const modo = parametros.get("modo") ?? "balao";
const tokenId = parametros.get("token") ?? "";
const titulo = parametros.get("titulo") ?? "Talento";
const texto = parametros.get("texto") ?? "";
const frase = parametros.get("frase") ?? "";
const usarRotulo = parametros.get("usar") ?? "";
const talentoId = parametros.get("talento") ?? "";
const app = document.getElementById("app")!;

const escapar = escaparHtml;

const enviar = (dados: Record<string, unknown>) =>
  OBR.broadcast.sendMessage(CANAL_UI, dados, { destination: "LOCAL" })
    .catch(() => undefined);

function desenharBalao() {
  const macros = macrosDoTexto(texto);
  const corpo = segmentosTalento(texto).map((seg) =>
    seg.tipo === "texto" ? escapar(seg.texto)
      : `<button class="macro-chip macro-${seg.macro.tipo}"
          data-macro="${seg.indice}" title="Executar macro">${
          escapar(rotuloMacro(seg.macro))}</button>`).join("");
  app.innerHTML = `<div class="balao-talento cartao-talento" role="dialog"
      aria-label="Talento ${escapar(titulo)}">
    <div class="balao-nome">${escapar(titulo)}</div>
    <button class="balao-fechar" data-fechar aria-label="Fechar cartão">×</button>
    ${frase ? `<div class="cartao-frase">${escapar(frase)}</div>` : ""}
    <div class="balao-texto">${corpo}</div>
    ${usarRotulo && talentoId
      ? `<button class="cartao-usar" data-usar>${escapar(usarRotulo)}</button>` : ""}
  </div>`;
  app.querySelector<HTMLButtonElement>("[data-usar]")
    ?.addEventListener("click", (e) => {
      (e.currentTarget as HTMLButtonElement).disabled = true;
      void enviar({ tipo: "talento-usar", tokenId, talentoId });
    });
  app.querySelector("[data-fechar]")?.addEventListener("click", () =>
    void enviar({ tipo: "balao-fechar", tokenId }));
  app.querySelectorAll<HTMLButtonElement>("[data-macro]").forEach((b) =>
    b.addEventListener("click", () => {
      b.disabled = true; // clique duplo não executa 2x (P0 7)
      const indice = Number(b.dataset.macro);
      void enviar({
        tipo: "macro-executar", tokenId, macro: macros[indice],
        indice, macros, talentoNome: titulo,
      });
    }));
}

function desenharAlvos() {
  const quantidade = Number(parametros.get("quantidade")) || 0;
  const esperado = Number(parametros.get("esperado")) || 0;
  const nomes = parametros.get("nomes") ?? "";
  app.innerHTML = `<div class="balao-talento balao-barra" role="dialog"
      aria-label="Selecionar alvos do teste">
    <div class="balao-nome">🎯 Alvos do teste</div>
    <div class="balao-texto">Clique nos tokens da mesa (Shift para
      vários). ${esperado ? `Escolha exatamente ${esperado}. ` : ""}${quantidade
        ? `Selecionados: <b>${escapar(nomes)}</b>`
        : "Nenhum alvo ainda."}</div>
    <div class="balao-acoes">
      <button data-cancelar>Cancelar</button>
      <button class="balao-principal" data-resolver
        ${quantidade && (!esperado || quantidade === esperado)
          ? "" : "disabled"}>Resolver ${quantidade || ""}</button>
    </div>
  </div>`;
  app.querySelector("[data-cancelar]")?.addEventListener("click", () =>
    void enviar({ tipo: "macro-alvos-cancelar" }));
  app.querySelector<HTMLButtonElement>("[data-resolver]")
    ?.addEventListener("click", (e) => {
      (e.currentTarget as HTMLButtonElement).disabled = true;
      void enviar({ tipo: "macro-alvos-resolver" });
    });
}

function desenharCritico() {
  const grau = parametros.get("grau") ?? "";
  const nome = parametros.get("nome") ?? "Token";
  const sucesso = grau === "sucesso-critico";
  app.innerHTML = `<div class="balao-talento balao-barra" role="dialog"
      aria-label="Escolha do crítico">
    <div class="balao-nome" style="color:${sucesso ? "#90caf9" : "#ff8a80"}">
      ${sucesso ? "SUCESSO CRÍTICO" : "FALHA CRÍTICA"} · ${escapar(nome)}</div>
    <div class="balao-acoes">
      ${sucesso
        ? `<button data-escolha="vantagem">⭐ Vantagem</button>`
        : `<button data-escolha="desvantagem">🔻 Desvantagem</button>`}
      <button data-escolha="maximizar">💥 Maximizar dano</button>
      <button data-escolha="cancelar">Cancelar</button>
    </div>
  </div>`;
  app.querySelectorAll<HTMLButtonElement>("[data-escolha]").forEach((b) =>
    b.addEventListener("click", () => {
      // Desabilita todos ao clicar: crítico não resolve 2x (P0 7).
      app.querySelectorAll<HTMLButtonElement>("[data-escolha]")
        .forEach((outro) => { outro.disabled = true; });
      void enviar({ tipo: "macro-critico-escolha",
        escolha: b.dataset.escolha });
    }));
}

function desenharSustentar() {
  const nome = parametros.get("nome") ?? "Talento";
  const condicao = parametros.get("condicao") ?? "condição";
  const alvo = parametros.get("alvo") ?? "alvo";
  const custo = Number(parametros.get("custo")) || 0;
  app.innerHTML = `<div class="balao-talento balao-barra" role="dialog"
      aria-label="Sustentar talento">
    <div class="balao-nome">Sustentar ${escapar(nome)}?</div>
    <div class="balao-texto">${escapar(condicao)} em ${escapar(alvo)}.
      Sustentar consome ${custo} PM.</div>
    <div class="balao-acoes">
      <button data-sustentar="nao">Encerrar</button>
      <button class="balao-principal" data-sustentar="sim">Sustentar · ${custo} PM</button>
    </div>
  </div>`;
  app.querySelectorAll<HTMLButtonElement>("[data-sustentar]").forEach((b) =>
    b.addEventListener("click", () => {
      app.querySelectorAll<HTMLButtonElement>("[data-sustentar]")
        .forEach((outro) => { outro.disabled = true; });
      void enviar({ tipo: "sustentacao-escolha",
        sustentar: b.dataset.sustentar === "sim" });
    }));
}

function desenharDefesa() {
  const nome = parametros.get("nome") ?? "Token";
  const ataque = parametros.get("ataque") ?? "Ataque";
  const faces = Number(parametros.get("bloqueioFaces")) || 0;
  const gratuito = parametros.get("gratuito") === "1";
  const podeBloquear = parametros.get("podeBloquear") === "1";
  const motivo = parametros.get("motivo") ?? "";
  app.innerHTML = `<div class="balao-talento balao-barra" role="dialog"
      aria-label="Defesa do ataque">
    <div class="balao-nome">🛡 Defesa · ${escapar(nome)}</div>
    <div class="balao-texto">${escapar(ataque)}: esquiva ou bloqueia?
      Escolha antes de qualquer rolagem.${motivo
        ? ` ${escapar(motivo)}` : ""}</div>
    <div class="balao-acoes">
      <button data-defesa="esquiva">Esquiva</button>
      <button class="balao-principal" data-defesa="bloqueio"
        ${podeBloquear ? "" : "disabled"}>Bloqueio${faces
          ? ` d${faces}` : ""}${gratuito ? " · grátis" : " · PR/PA"}</button>
    </div>
  </div>`;
  app.querySelectorAll<HTMLButtonElement>("[data-defesa]").forEach((b) =>
    b.addEventListener("click", () => {
      app.querySelectorAll<HTMLButtonElement>("[data-defesa]")
        .forEach((outro) => { outro.disabled = true; });
      void enviar({ tipo: "macro-defesa-escolha",
        escolha: b.dataset.defesa });
    }));
}

function desenhar() {
  if (modo === "defesa") desenharDefesa();
  else if (modo === "sustentar") desenharSustentar();
  else if (modo === "alvos") desenharAlvos();
  else if (modo === "critico") desenharCritico();
  else desenharBalao();
}

OBR.onReady(desenhar);
desenhar();
