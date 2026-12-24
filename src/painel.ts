import OBR, { type Item } from "@owlbear-rodeo/sdk";
import "./estilo.css";
import { CANAL_UI, CHAVE_RECURSOS } from "./constantes";
import { PADRAO, fracao, type Recursos } from "./recursos";
import {
  ROTULO_ESTADO, agindoEfetivo, contadores, encerrarCombate, estadoParticipante,
  iniciarCombate, moverParticipante, outroGrupo, participanteDe,
  podeComandar, podeVerParticipante, podeVerRecursos, reiniciarCombate,
  removerParticipantes, revisaoAceita, rotuloGrupo, selecionarAgindo,
  textoSeloRodada, type Combate, type Grupo, type ModoConcluir,
} from "./iniciativa";
import {
  atualizarCombate, concluirComFolego, donoIdDoToken, lerCombate,
  prepararCena, quemAtual, recursosDoToken, tokensDaCena, voltarComFolego,
} from "./combate";

/**
 * Painel do plugin (popover customizado hidePaper aberto pelo fundo
 * por último, com id rotativo, para ficar na frente das barrinhas do
 * token — a API não tem z-index, ver src/camada.ts): só combate, compacto — ícones
 * onde a ação é intuitiva (▶ ↺ ■ ↩ ⇄ × 📜 ✕), texto onde é
 * específica (Preparar, Passar/Perder iniciativa). O log saiu daqui
 * para o popup do canto inferior esquerdo (src/log.ts).
 * Token oculto não aparece para jogador; recurso de Ameaça também não.
 */

const app = document.getElementById("app")!;
document.body.classList.add("painel-iniciativa");

// Render inicial imediato: sem isto o popover nasce vazio (papel branco/
// preto do Owlbear) até a primeira leitura responder — e se ela travar
// ou falhar, ficava assim até fechar e reabrir (bug do teste v0.5.0).
// O desenho de verdade substitui este esqueleto, sem mudar o design.
function desenharCarregando() {
  app.innerHTML = `
  <div class="painel">
    <header class="topo">
      <div class="titulo"><span class="nome-plugin">Degraus de Dados</span>
      <span class="estado-combate">Carregando…</span></div>
    </header>
    <main class="lista-combate"><p class="vazio grande">Lendo a cena…</p></main>
  </div>`;
}
desenharCarregando();

let detentorInicial: Grupo = "aliados";
let ultimaAlturaPedida = 0;
/**
 * Altura exata do conteúdo (sem espaço vazio): mede com a lista em
 * altura natural e pede ao fundo para redimensionar o popover. O
 * fundo limita ao teto/à tela; acima disso a lista rola como antes.
 */
function pedirAlturaDoConteudo() {
  requestAnimationFrame(() => {
    const painel = document.querySelector<HTMLElement>(".painel");
    const lista = document.querySelector<HTMLElement>(".lista-combate");
    if (!painel || !lista) return;
    const alturaAnterior = painel.style.height;
    const flexAnterior = lista.style.flex;
    const overflowAnterior = lista.style.overflowY;
    painel.style.height = "auto";
    lista.style.flex = "0 0 auto";
    lista.style.overflowY = "visible";
    const altura = Math.ceil(painel.offsetHeight) + 2;
    painel.style.height = alturaAnterior;
    lista.style.flex = flexAnterior;
    lista.style.overflowY = overflowAnterior;
    if (Math.abs(altura - ultimaAlturaPedida) <= 2) return;
    ultimaAlturaPedida = altura;
    OBR.broadcast.sendMessage(CANAL_UI,
      { tipo: "painel-altura", altura }, { destination: "LOCAL" })
      .catch(() => undefined);
  });
}
let mensagem = "";
let geracaoDesenho = 0;
let opcoesAbertas = false;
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

/** Recursos compactos da linha: mini-barras PV/PM + pips PA/PAr. */
function recursosHtml(r: Recursos) {
  const barra = (classe: string, atual: number, max: number, rotulo: string) => `
    <span class="mini-recurso" title="${rotulo} ${atual}/${max}">
      <span class="mini-trilha"><span class="mini-preenchimento ${classe}"
        style="width:${Math.round(fracao(atual, max) * 100)}%"></span></span>
      <span class="mini-numero">${atual}/${max}</span>
    </span>`;
  const pips = (atual: number, max: number, classe: string, rotulo: string) =>
    `<span class="mini-pips" title="${rotulo} ${atual}/${max}">${Array.from(
      { length: Math.min(max, 6) },
      (_, i) => `<span class="mini-pip ${classe} ${i < atual ? "aceso" : ""}"></span>`,
    ).join("")}</span>`;
  return `<span class="recursos-linha">
    ${barra("pv", r.pv, r.pvMax, "PV")}${barra("pm", r.pm, r.pmMax, "PM")}
    ${pips(r.pa, r.paMax, "pa", "PA")}${pips(r.par, r.parMax, "par", "PAr")}
  </span>`;
}

async function desenharUmaVez() {
  const minhaGeracao = ++geracaoDesenho;
  const rolagemAnterior = document.querySelector(".lista-combate")?.scrollTop ?? 0;
  const [combate, tokens, quem, selecao] = await Promise.all([
    lerCombate(), tokensDaCena(), quemAtual(), OBR.player.getSelection(),
  ]);
  if (minhaGeracao !== geracaoDesenho) return;
  sincronizarSelo(combate);
  const ehMestre = quem.papel === "GM";
  const selecionados = new Set(selecao ?? []);
  // Oculto do Owlbear: para jogador o participante não existe (lista,
  // contadores e nome do agindo), só o mestre o vê na iniciativa.
  const visivelParaMim = (tokenId: string) =>
    podeVerParticipante(tokens.get(tokenId)?.visible ?? true, quem.papel);
  const combateVisivel: Combate = {
    ...combate,
    participantes: combate.participantes.filter((p) => visivelParaMim(p.tokenId)),
  };
  // Agindo efetivo inclui o elegível selecionado no canvas ainda não
  // gravado como foco: clicar no token habilita Passar/Perder igual
  // à linha do painel, mesmo sem evento novo de seleção.
  const agindoId = agindoEfetivo(combate, selecao);
  const agindo = agindoId ? tokens.get(agindoId) : undefined;
  const agindoVisivel = agindoId ? visivelParaMim(agindoId) : false;
  const podeConcluirAgindo = !!agindoId
    && podeComandar(donoIdDoToken(agindo), quem);

  const cabecalhoEstado = combate.fase === "combate"
    ? `Rodada ${combate.rodada} · <strong>${combate.detentor ? rotuloGrupo(combate.detentor) : "—"}</strong>`
    : combate.fase === "encerrado"
      ? `Encerrado (rodada ${combate.rodada})`
      : "Preparando";

  const botao = (id: string, rotulo: string, habilitado: boolean, titulo: string, classe = "") =>
    `<button class="controle ${classe}" id="${id}" ${habilitado ? "" : "disabled"}
       title="${escapar(titulo)}" aria-label="${escapar(titulo)}">${rotulo}</button>`;

  const controles = `
    <div class="controles">
      ${combate.fase !== "combate" ? `
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${(["aliados", "ameacas"] as Grupo[]).map((g) => `
            <button class="segmento ${detentorInicial === g ? "ativo" : ""}"
              data-detentor="${g}" ${ehMestre ? "" : "disabled"}
              title="${rotuloGrupo(g)} abrem com a iniciativa">${rotuloGrupo(g)}</button>`).join("")}
        </span>
        ${botao("iniciar", "▶", ehMestre && combate.participantes.length > 0,
          ehMestre ? "Iniciar combate com o grupo escolhido" : "Só o mestre inicia o combate", "principal icone")}
      ` : ""}
      ${botao("preparar", "⚙ Preparar", ehMestre,
        combate.fase === "combate"
          ? "Readicionar tokens Character que ficaram fora, sem reiniciar o combate"
          : "Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos")}
      ${botao("reiniciar", "↺", ehMestre && combate.participantes.length > 0,
        "Reiniciar: voltar à rodada 1 mantendo participantes e grupos", "icone")}
      ${botao("encerrar", "■", ehMestre && combate.fase !== "encerrado",
        "Encerrar: sair de combate e remover as luzes, sem apagar recursos", "icone")}
      ${botao("voltar-turno", "↩", ehMestre && combate.pilha.length > 0,
        "Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego", "icone")}
      ${botao("log", "📜", true, "Mostrar/ocultar o log da rodada", "icone")}
      ${botao("fechar", "✕", true, "Fechar o painel", "icone")}
    </div>
    ${combate.fase === "combate" ? `
    <div class="acoes-turno">
      ${botao("passar-iniciativa", "Passar iniciativa", podeConcluirAgindo,
        "Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo", "passar")}
      ${botao("perder-iniciativa", "Perder iniciativa", podeConcluirAgindo,
        "Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher", "perder")}
    </div>
    <p class="dica-turno">${agindoId
      ? `Agindo: <strong>${agindoVisivel ? escapar(agindo?.name || "Token") : "—"}</strong>`
      : `Grupo com a iniciativa escolhe — selecione um token com luz.`}</p>` : ""}`;

  const grupoHtml = (grupo: Grupo) => {
    const { podemAgir, total } = contadores(combateVisivel, grupo);
    const detem = combate.fase === "combate" && combate.detentor === grupo;
    const linhas = combateVisivel.participantes
      .filter((p) => p.grupo === grupo)
      .map((p) => {
        const token = tokens.get(p.tokenId);
        const nome = token?.name || "Token removido";
        const estado = estadoParticipante(combate, p.tokenId);
        const comanda = podeComandar(donoIdDoToken(token), quem);
        const destino = outroGrupo(grupo);
        const recursos = podeVerRecursos(grupo, quem.papel)
          ? recursosDoToken(token) : null;
        const oculto = token && !token.visible
          ? `<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>` : "";
        return `
        <div class="linha-participante estado-${estado} ${selecionados.has(p.tokenId) ? "selecionado" : ""}"
             data-token="${p.tokenId}" title="${escapar(nome)} — ${ROTULO_ESTADO[estado]}">
          ${retrato(token, nome)}
          <span class="nome-bloco"><span class="nome">${escapar(nome)} ${oculto}</span>
          ${recursos ? recursosHtml(recursos) : ""}</span>
          <span class="estado">${ROTULO_ESTADO[estado]}</span>
          ${comanda ? `<button class="mini" data-mover="${p.tokenId}:${destino}"
              title="Mover para ${rotuloGrupo(destino)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${p.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>` : ""}
        </div>`;
      }).join("");
    return `
    <section class="grupo ${detem ? "detem" : ""}">
      <h2>${rotuloGrupo(grupo)} <span class="contador">${podemAgir}/${total}</span>
        ${detem ? `<span class="selo">iniciativa</span>` : ""}</h2>
      ${linhas || `<p class="vazio">Ninguém aqui ainda.</p>`}
    </section>`;
  };

  app.innerHTML = `
  <div class="painel">
    <header class="topo">
      <div class="titulo"><span class="nome-plugin">Degraus de Dados</span><span class="estado-combate">${cabecalhoEstado}</span></div>
      ${controles}
      ${mensagem ? `<div class="mensagem">${escapar(mensagem)}</div>` : ""}
    </header>
    <main class="lista-combate">
      ${combateVisivel.participantes.length === 0 ? `
        <p class="vazio grande">${ehMestre
          ? `Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`
          : `Nenhum participante visível ainda.`}</p>` : ""}
      ${grupoHtml("aliados")}
      ${grupoHtml("ameacas")}
      <details class="opcoes" ${opcoesAbertas ? "open" : ""}>
        <summary>☰ Opções do plugin</summary>
        <p>Recursos no token: selecionar abre PV acima, PM abaixo e PA/PAr à
        direita — clique no número, digite <strong>-3</strong> e Enter. Dono do
        token é quem detém a ficha. Ao passar/perder o turno, o fôlego de
        combate recupera PA/PAr cheios de quem agiu.</p>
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
  pedirAlturaDoConteudo();

  const agir = async (novo: Combate | null, falha: string) => {
    if (novo) await sincronizarSelo(novo);
    mensagem = novo ? "" : falha;
    desenhar();
  };
  const agirMutacao = async (
    mutacao: (atual: Combate) => Combate | null, falha: string,
  ) => agir(await atualizarCombate(mutacao), falha);

  app.querySelectorAll<HTMLButtonElement>("[data-detentor]").forEach((b) =>
    b.addEventListener("click", () => {
      detentorInicial = b.dataset.detentor as Grupo;
      desenhar();
    }));
  document.getElementById("iniciar")?.addEventListener("click", () =>
    agirMutacao((atual) => iniciarCombate(atual, detentorInicial),
      "Não dá para iniciar: o grupo escolhido está vazio."));
  document.getElementById("preparar")?.addEventListener("click", async () => {
    const novo = await prepararCena().catch(() => null);
    if (novo) {
      const aliados = novo.participantes.filter((p) => p.grupo === "aliados").length;
      mensagem = `Preparado: ${aliados} Aliado(s), ${novo.participantes.length - aliados} Ameaça(s), todos com recursos.`;
      desenhar();
    } else {
      mensagem = "Nada para preparar (sem tokens Character novos na cena).";
      desenhar();
    }
  });
  document.getElementById("reiniciar")?.addEventListener("click", () =>
    agirMutacao(reiniciarCombate, "Nada para reiniciar."));
  document.getElementById("encerrar")?.addEventListener("click", () =>
    agirMutacao(encerrarCombate, "Combate já encerrado."));
  document.getElementById("voltar-turno")?.addEventListener("click", async () =>
    agir(await voltarComFolego(), "Nada para voltar."));
  document.getElementById("log")?.addEventListener("click", () =>
    OBR.broadcast.sendMessage(CANAL_UI, { tipo: "log-alternar" },
      { destination: "LOCAL" }).catch(() => undefined));
  document.getElementById("fechar")?.addEventListener("click", async () => {
    // Quem fecha é o fundo: o id do painel é rotativo (camada), então
    // fechar um id fixo aqui fecharia o popover errado ou nenhum.
    await OBR.broadcast.sendMessage(CANAL_UI, { tipo: "painel-fechar" },
      { destination: "LOCAL" }).catch(() => undefined);
  });

  const concluir = (modo: ModoConcluir) => async () => {
    const atual = await lerCombate();
    const tokenId = agindoEfetivo(atual,
      await OBR.player.getSelection().catch(() => undefined));
    if (!tokenId) { mensagem = "Selecione um token com luz primeiro."; desenhar(); return; }
    const token = (await tokensDaCena()).get(tokenId);
    if (!podeComandar(donoIdDoToken(token), await quemAtual())) {
      mensagem = "Só o dono do token ou o mestre conclui este turno.";
      desenhar();
      return;
    }
    agir(await concluirComFolego(tokenId, modo, token?.name || "Token"),
      "Este turno já foi concluído.");
  };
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
      agirMutacao((atual) => moverParticipante(atual, tokenId, grupo as Grupo),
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
      agirMutacao((atual) => removerParticipantes(atual, [tokenId]),
        "Token já saiu da iniciativa.");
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
    pedirAlturaDoConteudo();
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

/**
 * Desenhar nunca pode prender o painel no esqueleto: leitura que falha
 * ou demora demais (cena ainda não pronta na primeira abertura) agenda
 * nova tentativa, e os ouvintes são registrados de imediato — antes
 * eles ficavam atrás do primeiro `await desenhar()`, então uma leitura
 * travada matava também os eventos que redesenhariam o painel.
 */
let tentativasDesenho = 0;
let redesenhoAgendado: ReturnType<typeof setTimeout> | null = null;
async function desenhar() {
  try {
    await Promise.race([
      desenharUmaVez(),
      new Promise((_, rejeitar) =>
        setTimeout(() => rejeitar(new Error("leitura demorou")), 3000)),
    ]);
    tentativasDesenho = 0;
  } catch (erro) {
    console.error("Degraus: painel não desenhou, tentará de novo", erro);
    if (tentativasDesenho < 10 && redesenhoAgendado === null) {
      tentativasDesenho += 1;
      redesenhoAgendado = setTimeout(() => {
        redesenhoAgendado = null;
        desenhar();
      }, 600);
    }
  }
}

OBR.onReady(() => {
  OBR.scene.onMetadataChange(() => { desenhar(); });
  OBR.scene.items.onChange(() => { desenhar(); });
  OBR.player.onChange(() => { desenhar(); });
  OBR.party.onChange(() => { desenhar(); });
  OBR.scene.onReadyChange((pronta) => { if (pronta) desenhar(); });
  desenhar();
});
