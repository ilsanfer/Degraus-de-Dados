import OBR, { type Item } from "@owlbear-rodeo/sdk";
import "./estilo.css";
import { CHAVE_RECURSOS } from "./constantes";
import { PADRAO } from "./recursos";
import {
  ROTULO_ESTADO, concluirTurno, contadores, encerrarCombate,
  estadoParticipante, iniciarCombate, moverParticipante, outroGrupo,
  participanteDe, podeComandar, reiniciarCombate, removerParticipantes,
  revisaoAceita, rotuloGrupo, selecionarAgindo, textoSeloRodada, voltarTurno,
  type Combate, type Grupo, type ModoConcluir,
} from "./iniciativa";
import { atualizarCombate, donoIdDoToken, lerCombate, quemAtual, tokensDaCena } from "./combate";

/**
 * Painel da barra superior (ação do plugin): só combate.
 * Minimalista e semitransparente, cabeçalho fixo, grupos fixos
 * Aliados/Ameaças com contadores, máximo de linhas visível antes de
 * rolar e rolagem preservada entre redesenhos. Opções raras (recursos
 * da Etapa 1) ficam no ☰ recolhido no fim.
 */

const app = document.getElementById("app")!;
document.body.classList.add("painel-iniciativa");

let detentorInicial: Grupo = "aliados";
let mensagem = "";
let geracaoDesenho = 0;
let opcoesAbertas = false;
// Selo de rodada também sincronizado pelo painel (quem conclui o turno
// aqui atualiza o ícone na hora; revisão velha nunca regride o selo).
let ultimaRevisaoSelo = -1;
let ultimoSelo: string | undefined | null = null;
async function sincronizarSelo(combate: Combate) {
  if (!revisaoAceita(combate.revisao, ultimaRevisaoSelo)) return;
  ultimaRevisaoSelo = Math.max(ultimaRevisaoSelo, combate.revisao);
  const selo = textoSeloRodada(combate);
  if (selo === ultimoSelo) return;
  ultimoSelo = selo;
  await OBR.action.setBadgeText(selo).catch(() => { ultimoSelo = null; });
}

function escapar(texto: string) {
  return texto.replace(/[&<>\"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '\"': "&quot;", "'": "&#39;",
  }[c]!));
}

function retrato(token: Item | undefined, nome: string) {
  const url = token && token.type === "IMAGE"
    ? (token as Item & { image?: { url?: string } }).image?.url
    : undefined;
  if (url) return `<img class="retrato" src="${escapar(url)}" alt="" />`;
  return `<span class="retrato retrato-letra">${escapar((nome || "?").slice(0, 1).toUpperCase())}</span>`;
}

async function desenhar() {
  const minhaGeracao = ++geracaoDesenho;
  const rolagemAnterior = document.querySelector(".lista-combate")?.scrollTop ?? 0;
  const [combate, tokens, quem, selecao] = await Promise.all([
    lerCombate(), tokensDaCena(), quemAtual(), OBR.player.getSelection(),
  ]);
  if (minhaGeracao !== geracaoDesenho) return;
  sincronizarSelo(combate);
  const ehMestre = quem.papel === "GM";
  const selecionados = new Set(selecao ?? []);
  const agindo = combate.agindoId ? tokens.get(combate.agindoId) : undefined;
  const podeConcluirAgindo = !!combate.agindoId
    && podeComandar(donoIdDoToken(agindo), quem);

  const cabecalhoEstado = combate.fase === "combate"
    ? `Rodada ${combate.rodada} · Iniciativa: <strong>${combate.detentor ? rotuloGrupo(combate.detentor) : "—"}</strong>`
    : combate.fase === "encerrado"
      ? `Combate encerrado (rodada ${combate.rodada})`
      : "Preparando combate";

  const botao = (id: string, rotulo: string, habilitado: boolean, titulo: string, classe = "") =>
    `<button class="controle ${classe}" id="${id}" ${habilitado ? "" : "disabled"}
       title="${escapar(titulo)}">${rotulo}</button>`;

  const controles = `
    <div class="controles">
      ${combate.fase !== "combate" ? `
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${(["aliados", "ameacas"] as Grupo[]).map((g) => `
            <button class="segmento ${detentorInicial === g ? "ativo" : ""}"
              data-detentor="${g}" ${ehMestre ? "" : "disabled"}
              title="${rotuloGrupo(g)} abrem com a iniciativa">${rotuloGrupo(g)}</button>`).join("")}
        </span>
        ${botao("iniciar", "▶ Iniciar", ehMestre && combate.participantes.length > 0,
          ehMestre ? "Iniciar combate com o grupo escolhido" : "Só o mestre inicia o combate", "principal")}
      ` : botao("iniciar", "▶ Iniciar", false, "Combate já iniciado")}
      ${botao("reiniciar", "↺ Reiniciar", ehMestre && combate.participantes.length > 0,
        "Voltar à rodada 1 mantendo participantes e grupos")}
      ${botao("encerrar", "■ Encerrar", ehMestre && combate.fase !== "encerrado",
        "Sair de combate e remover as luzes, sem apagar recursos")}
      ${botao("passar-turno", "Passar turno", podeConcluirAgindo,
        combate.agindoId
          ? "Encerra o turno; o grupo continua escolhendo"
          : "Selecione um token com luz para ele agir")}
      ${botao("voltar-turno", "↩ Voltar turno", ehMestre && combate.pilha.length > 0,
        "Desfaz a última transição, inclusive a virada de rodada")}
    </div>
    ${combate.fase === "combate" ? `
    <div class="acoes-turno">
      ${botao("passar-iniciativa", "Passar iniciativa", podeConcluirAgindo,
        "Terminou: o mesmo grupo continua escolhendo quem age", "passar")}
      ${botao("perder-iniciativa", "Perder iniciativa", podeConcluirAgindo,
        "Quebrou: o outro grupo passa a escolher quem age", "perder")}
    </div>
    <p class="dica-turno">${combate.agindoId
      ? `Agindo: <strong>${escapar(agindo?.name || "Token")}</strong>`
      : `Grupo com a iniciativa escolhe quem age — selecione um token com luz.`}</p>` : ""}`;

  const grupoHtml = (grupo: Grupo) => {
    const { podemAgir, total } = contadores(combate, grupo);
    const detem = combate.fase === "combate" && combate.detentor === grupo;
    const linhas = combate.participantes
      .filter((p) => p.grupo === grupo)
      .map((p) => {
        const token = tokens.get(p.tokenId);
        const nome = token?.name || "Token removido";
        const estado = estadoParticipante(combate, p.tokenId);
        const comanda = podeComandar(donoIdDoToken(token), quem);
        const destino = outroGrupo(grupo);
        return `
        <div class="linha-participante estado-${estado} ${selecionados.has(p.tokenId) ? "selecionado" : ""}"
             data-token="${p.tokenId}" title="${escapar(nome)} — ${ROTULO_ESTADO[estado]}">
          ${retrato(token, nome)}
          <span class="nome">${escapar(nome)}</span>
          <span class="estado">${ROTULO_ESTADO[estado]}</span>
          ${comanda ? `<button class="mini" data-mover="${p.tokenId}:${destino}"
              title="Mover para ${rotuloGrupo(destino)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${p.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>` : ""}
        </div>`;
      }).join("");
    return `
    <section class="grupo ${detem ? "detem" : ""}">
      <h2>${rotuloGrupo(grupo)} <span class="contador">${podemAgir}/${total} podem agir</span>
        ${detem ? `<span class="selo">iniciativa</span>` : ""}</h2>
      ${linhas || `<p class="vazio">Ninguém aqui ainda.</p>`}
    </section>`;
  };

  const historico = combate.historico.slice(-4).reverse()
    .map((h) => `<li>${escapar(h)}</li>`).join("");

  app.innerHTML = `
  <div class="painel">
    <header class="topo">
      <div class="titulo"><span>Degraus de Dados</span><span class="estado-combate">${cabecalhoEstado}</span></div>
      ${controles}
      ${mensagem ? `<div class="mensagem">${escapar(mensagem)}</div>` : ""}
    </header>
    <main class="lista-combate">
      ${combate.participantes.length === 0 ? `
        <p class="vazio grande">Selecione os tokens no mapa, abra o menu do Owlbear
        e use <strong>Adicionar à iniciativa</strong>. Todos entram como Ameaças;
        depois mova os personagens para Aliados aqui.</p>` : ""}
      ${grupoHtml("aliados")}
      ${grupoHtml("ameacas")}
      ${historico ? `<ul class="historico">${historico}</ul>` : ""}
      <details class="opcoes" ${opcoesAbertas ? "open" : ""}>
        <summary>☰ Opções do plugin</summary>
        <p>Recursos no token (Etapa 1): selecionar um token abre PV acima,
        PM abaixo e PA/PAr à direita. Clique no número, digite <strong>-3</strong>
        e Enter. Dono do token é quem detém a ficha.</p>
        ${ehMestre ? `
        <div class="linha">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>` : `<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>`}
      </details>
    </main>
  </div>`;

  const lista = document.querySelector(".lista-combate");
  if (lista) lista.scrollTop = rolagemAnterior;

  const agir = async (mutacao: (atual: Combate) => Combate | null, falha: string) => {
    const novo = await atualizarCombate(mutacao);
    if (novo) await sincronizarSelo(novo);
    mensagem = novo ? "" : falha;
    desenhar();
  };

  app.querySelectorAll<HTMLButtonElement>("[data-detentor]").forEach((b) =>
    b.addEventListener("click", () => {
      detentorInicial = b.dataset.detentor as Grupo;
      desenhar();
    }));
  document.getElementById("iniciar")?.addEventListener("click", () =>
    agir((atual) => iniciarCombate(atual, detentorInicial),
      "Não dá para iniciar: o grupo escolhido está vazio."));
  document.getElementById("reiniciar")?.addEventListener("click", () =>
    agir(reiniciarCombate, "Nada para reiniciar."));
  document.getElementById("encerrar")?.addEventListener("click", () =>
    agir(encerrarCombate, "Combate já encerrado."));
  document.getElementById("voltar-turno")?.addEventListener("click", () =>
    agir(voltarTurno, "Nada para voltar."));

  const concluir = (modo: ModoConcluir) => async () => {
    const atual = await lerCombate();
    if (!atual.agindoId) { mensagem = "Selecione um token com luz primeiro."; desenhar(); return; }
    const token = (await tokensDaCena()).get(atual.agindoId);
    if (!podeComandar(donoIdDoToken(token), await quemAtual())) {
      mensagem = "Só o dono do token ou o mestre conclui este turno.";
      desenhar();
      return;
    }
    agir((estado) => estado.agindoId
      ? concluirTurno(estado, estado.agindoId, modo, token?.name || "Token")
      : null, "Este turno já foi concluído.");
  };
  document.getElementById("passar-turno")?.addEventListener("click", concluir("passar"));
  document.getElementById("passar-iniciativa")?.addEventListener("click", concluir("passar"));
  document.getElementById("perder-iniciativa")?.addEventListener("click", concluir("perder"));

  app.querySelectorAll<HTMLButtonElement>("[data-mover]").forEach((b) =>
    b.addEventListener("click", async (e) => {
      e.stopPropagation();
      const [tokenId, grupo] = b.dataset.mover!.split(":");
      const token = (await tokensDaCena()).get(tokenId);
      if (!podeComandar(donoIdDoToken(token), await quemAtual())) {
        mensagem = "Só o dono do token ou o mestre move este token.";
        desenhar();
        return;
      }
      agir((atual) => moverParticipante(atual, tokenId, grupo as Grupo),
        "Token já está nesse grupo.");
    }));
  app.querySelectorAll<HTMLButtonElement>("[data-remover]").forEach((b) =>
    b.addEventListener("click", async (e) => {
      e.stopPropagation();
      const tokenId = b.dataset.remover!;
      const token = (await tokensDaCena()).get(tokenId);
      if (!podeComandar(donoIdDoToken(token), await quemAtual())) {
        mensagem = "Só o dono do token ou o mestre remove este token.";
        desenhar();
        return;
      }
      agir((atual) => removerParticipantes(atual, [tokenId]), "Token já saiu da iniciativa.");
    }));
  app.querySelectorAll<HTMLElement>(".linha-participante").forEach((linha) =>
    linha.addEventListener("click", async () => {
      const tokenId = linha.dataset.token!;
      await OBR.player.select([tokenId], true).catch(() => undefined);
      const atual = await lerCombate();
      const participante = participanteDe(atual, tokenId);
      const token = (await tokensDaCena()).get(tokenId);
      if (participante && participante.grupo === atual.detentor && !participante.agiu
          && podeComandar(donoIdDoToken(token), await quemAtual())) {
        await atualizarCombate((estado) => selecionarAgindo(estado, tokenId));
      }
      desenhar();
    }));

  document.querySelector(".opcoes")?.addEventListener("toggle", (e) => {
    opcoesAbertas = (e.target as HTMLDetailsElement).open;
  });
  document.getElementById("ativar")?.addEventListener("click", async () => {
    const selecaoAtual = await OBR.player.getSelection();
    if (!selecaoAtual?.length) { mensagem = "Selecione um token primeiro."; desenhar(); return; }
    await OBR.scene.items.updateItems<Item>(selecaoAtual, (itens) => {
      for (const item of itens) {
        if (item.layer === "CHARACTER" && !item.metadata[CHAVE_RECURSOS]) {
          item.metadata[CHAVE_RECURSOS] = { ...PADRAO };
        }
      }
    });
    mensagem = "Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.";
    desenhar();
  });
  document.getElementById("remover-recursos")?.addEventListener("click", async () => {
    const selecaoAtual = await OBR.player.getSelection();
    if (!selecaoAtual?.length) { mensagem = "Selecione um token primeiro."; desenhar(); return; }
    await OBR.scene.items.updateItems<Item>(selecaoAtual, (itens) => {
      for (const item of itens) delete item.metadata[CHAVE_RECURSOS];
    });
    mensagem = "Recursos removidos do token.";
    desenhar();
  });
}

OBR.onReady(async () => {
  await desenhar();
  OBR.scene.onMetadataChange(() => { desenhar(); });
  OBR.scene.items.onChange(() => { desenhar(); });
  OBR.player.onChange(() => { desenhar(); });
  OBR.party.onChange(() => { desenhar(); });
  OBR.scene.onReadyChange((pronta) => { if (pronta) desenhar(); });
});
