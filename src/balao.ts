import OBR from "@owlbear-rodeo/sdk";
import "./estilo-mesa.css";
import { CANAL_UI } from "./constantes";
import { escaparHtml } from "./texto";

/**
 * Balão de talento estilizado (0.0.18): popover HTML ancorado
 * sobre o token (o fundo calcula a posição de tela), persiste
 * até fechar no × — não some sozinho. O texto é só texto
 * (chips legados removidos; macro é pelo Usar das casas).
 * A barra de alvos e a
 * pergunta do crítico reusam este HTML em popovers próprios
 * (ids separados no fundo, revisão P0 11), um modo por vez.
 */
const parametros = new URLSearchParams(location.search);
const modo = parametros.get("modo") ?? "balao";
const tokenId = parametros.get("token") ?? "";
const titulo = parametros.get("titulo") ?? parametros.get("nome") ?? "Talento";
const texto = parametros.get("texto") ?? "";
const frase = parametros.get("frase") ?? "";
const usarRotulo = parametros.get("usar") ?? "";
const talentoId = parametros.get("talento") ?? "";
/** Sem saldo/acima do teto (macros flutuantes v4): o cartão
 *  abre mesmo apagado, explica o motivo e trava o Usar. */
const motivo = parametros.get("motivo") ?? "";
/** Efeito secundário como gatilho no cartão (mockup aprovado):
 *  fora da frase principal, subtalento/upgrade opcional. */
const gatilho = parametros.get("gatilho") ?? "";
const equipId = parametros.get("equip") ?? "";
const app = document.getElementById("app")!;

const escapar = escaparHtml;

const enviar = (dados: Record<string, unknown>) =>
  OBR.broadcast.sendMessage(CANAL_UI, dados, { destination: "LOCAL" })
    .catch(() => undefined);

function desenharBalao() {
  const corpo = escapar(texto);
  app.innerHTML = `<div class="balao-talento cartao-talento" role="dialog"
      aria-label="Talento ${escapar(titulo)}">
    <div class="balao-nome">${escapar(titulo)}</div>
    <button class="balao-fechar" data-fechar aria-label="Fechar cartão">×</button>
    ${frase ? `<div class="cartao-frase">${escapar(frase)}</div>` : ""}
    <div class="balao-texto">${corpo}</div>
    ${gatilho ? `<div class="cartao-gatilho">
      <span class="cartao-gatilho-rotulo">⚡ Gatilho · efeito secundário</span>
      <p>${escapar(gatilho)}</p>
      <p class="cartao-gatilho-nota">Subtalento/upgrade: nem sempre ativa.
        Ao clicar em Usar, pergunta se ativa.</p>
    </div>` : ""}
    ${motivo ? `<div class="cartao-motivo">Indisponível agora — ${
      escapar(motivo)}. O macro volta quando houver saldo.</div>` : ""}
    ${usarRotulo && talentoId
      ? `<button class="cartao-usar" data-usar ${
        motivo ? "disabled" : ""}>${escapar(usarRotulo)}</button>` : ""}
  </div>`;
  app.querySelector<HTMLButtonElement>("[data-usar]")
    ?.addEventListener("click", (e) => {
      (e.currentTarget as HTMLButtonElement).disabled = true;
      void enviar({ tipo: "talento-usar", tokenId, talentoId });
    });
  app.querySelector("[data-fechar]")?.addEventListener("click", () =>
    void enviar({ tipo: "balao-fechar", tokenId }));
}

/** Cartão do item (macros flutuantes v4 / ficha): mesmo cartão
 *  inferior esquerdo do talento — descrição, ações do macro
 *  com custo e motivo quando sem saldo. Usar manda a intenção
 *  de sempre (item-macro-usar); quem executa é o fundo. */
function desenharItem() {
  const acoes = (["ataque", "dano", "bloqueio"] as const)
    .map((acao) => ({
      acao,
      rotulo: parametros.get(`acao-${acao}`) ?? "",
      motivo: parametros.get(`motivo-${acao}`) ?? "",
    }))
    .filter((a) => a.rotulo);
  app.innerHTML = `<div class="balao-talento cartao-talento" role="dialog"
      aria-label="Item ${escapar(titulo)}">
    <div class="balao-nome">${escapar(titulo)}</div>
    <button class="balao-fechar" data-fechar aria-label="Fechar cartão">×</button>
    <div class="balao-texto">${escapar(texto)}</div>
    ${motivo ? `<div class="cartao-motivo">Indisponível agora — ${
      escapar(motivo)}.</div>` : ""}
    <div class="balao-acoes cartao-acoes-item">
      ${acoes.map((a) => `<button data-item-acao="${a.acao}" ${
        a.motivo ? `disabled title="${escapar(a.motivo)}"` : ""
      }>${escapar(a.rotulo)}${a.motivo
        ? ` · ${escapar(a.motivo)}` : ""}</button>`).join("")}
    </div>
  </div>`;
  app.querySelector("[data-fechar]")?.addEventListener("click", () =>
    void enviar({ tipo: "balao-fechar", tokenId }));
  app.querySelectorAll<HTMLButtonElement>("[data-item-acao]")
    .forEach((b) => b.addEventListener("click", () => {
      // Clique duplo não usa 2x: trava todas as ações do cartão.
      app.querySelectorAll<HTMLButtonElement>("[data-item-acao]")
        .forEach((outro) => { outro.disabled = true; });
      void enviar({
        tipo: "item-macro-usar", tokenId, equipId,
        acao: b.dataset.itemAcao,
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
  const nome = parametros.get("nome") ?? "Token";
  const autor = parametros.get("autor") ?? "";
  const temDano = parametros.get("temDano") !== "0";
  // Crítico do AUTOR (Mestre): ele escolhe maximizar o dano
  // ou desvantagem no alvo. Sem cancelar — a fila espera.
  app.innerHTML = `<div class="balao-talento balao-barra" role="dialog"
      aria-label="Escolha do crítico">
    <div class="balao-nome" style="color:#ffd54f">
      CRÍTICO${autor ? ` · ${escapar(autor)}` : ""}</div>
    <div class="balao-texto">${escapar(nome)}: maximizar o dano
      ou desvantagem no alvo?</div>
    <div class="balao-acoes">
      <button class="balao-principal" data-escolha="maximizar"
        ${temDano ? "" : "disabled"}>💥 Maximizar dano</button>
      <button data-escolha="desvantagem">🔻 Desvantagem no alvo</button>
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
  const gratuitosRestantes =
    Number(parametros.get("gratuitosRestantes")) || 0;
  const podeBloquear = parametros.get("podeBloquear") === "1";
  const motivo = parametros.get("motivo") ?? "";
/** Efeito secundário como gatilho no cartão (mockup aprovado):
 *  fora da frase principal, subtalento/upgrade opcional. */
const gatilho = parametros.get("gatilho") ?? "";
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
          ? ` d${faces}` : ""}${gratuito
            ? ` · grátis (${gratuitosRestantes} restam)` : " · PR/PA"}</button>
    </div>
  </div>`;
  app.querySelectorAll<HTMLButtonElement>("[data-defesa]").forEach((b) =>
    b.addEventListener("click", () => {
      app.querySelectorAll<HTMLButtonElement>("[data-defesa]")
        .forEach((outro) => { outro.disabled = true; });
      void enviar({ tipo: "macro-defesa-escolha",
        escolha: b.dataset.defesa,
        fila: parametros.get("fila") ?? undefined,
        atual: parametros.get("atual") ?? undefined,
        alvo: parametros.get("alvo") ?? undefined });
    }));
}

/** Perguntas do efeito secundário (mockup aprovado): ao
 *  clicar em Usar, "Ativar efeito secundário?"; condicional
 *  de ficção, "a condição se cumpriu?" na resolução. */
function desenharPerguntaSecundario() {
  const ativar = modo === "ativar";
  app.innerHTML = `<div class="balao-talento balao-barra" role="dialog"
      aria-label="${ativar ? "Ativar efeito secundário"
        : "Condição do efeito secundário"}">
    <div class="balao-nome">⚡ ${escapar(titulo)}</div>
    <div class="balao-texto">${escapar(texto)}</div>
    <div class="balao-acoes">
      ${ativar ? `<button data-secundario="cancelar">Cancelar</button>
      <button data-secundario="nao">Não ativar</button>
      <button class="balao-principal" data-secundario="sim">Ativar</button>`
      : `<button data-secundario="nao">Não</button>
      <button class="balao-principal" data-secundario="sim">Aplicar</button>`}
    </div>
  </div>`;
  app.querySelectorAll<HTMLButtonElement>("[data-secundario]")
    .forEach((b) => b.addEventListener("click", () => {
      app.querySelectorAll<HTMLButtonElement>("[data-secundario]")
        .forEach((outro) => { outro.disabled = true; });
      void enviar({
        tipo: ativar ? "macro-ativar-secundario"
          : "macro-secundario-pergunta",
        resposta: b.dataset.secundario,
      });
    }));
}

function desenhar() {
  if (modo === "ativar" || modo === "perguntar") {
    desenharPerguntaSecundario();
  }
  else if (modo === "defesa") desenharDefesa();
  else if (modo === "sustentar") desenharSustentar();
  else if (modo === "alvos") desenharAlvos();
  else if (modo === "critico") desenharCritico();
  else if (modo === "item") desenharItem();
  else desenharBalao();
}

OBR.onReady(desenhar);
desenhar();
