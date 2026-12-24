import OBR, { type Item } from "@owlbear-rodeo/sdk";
import "./estilo.css";
import { CANAL_UI, CHAVE_INDICADOR, CHAVE_RECURSOS } from "./constantes";
import { impressaoItensSemPulso } from "./reconciliacao";
import {
  PADRAO, ajustar, aplicarEntrada, clicarPip, deveIgnorarRedesenho, fracao,
  podeEditar, type Recursos, type Recurso,
} from "./recursos";
import {
  ROTULO_ESTADO, agindoEfetivo, contadores, encerrarCombate, estadoParticipante,
  historicoRodadaAtual,
  iniciarCombate, moverParticipante, outroGrupo, participanteDe,
  podeComandar, podeVerParticipante, podeVerRecursos, reiniciarCombate,
  removerParticipantes, revisaoAceita, rotuloGrupo, selecionarAgindo,
  textoSeloRodada, type Combate, type Grupo, type ModoConcluir,
} from "./iniciativa";
import {
  atualizarCombate, concluirComFolego, donoIdDoToken, editarRecursosToken, lerCombate,
  prepararCena, quemAtual, recursosDoToken, tokensDaCena, voltarComFolego,
} from "./combate";

/**
 * Painel do plugin (popover customizado hidePaper aberto pelo fundo
 * por último, com id rotativo, para ficar na frente das barrinhas do
 * token — a API não tem z-index, ver src/camada.ts): só combate, compacto — ícones
 * onde a ação é intuitiva (▶ ↺ ■ ↩ ⇄ × ✕), texto onde é
 * específica (Preparar, Passar/Perder iniciativa). v0.7.0: um terço
 * mais estreito, lista colapsável pela linha divisória abaixo do
 * topo, recursos editáveis na própria linha e log de volta aqui
 * dentro, colapsado nas opções do plugin. v0.7.1: layout refeito
 * em grades proporcionais aos 213 px (controles em 6 colunas que
 * fecham toda linha, PV/PM em linhas de largura total, nome com o
 * espaço que sobra) — nada de largura herdada dos 320 px gerando
 * espaço morto ou texto oculto;
 * colapsar redimensiona o mesmo popover (sem fechar/recarregar) e
 * log só desta mesa/sessão. v0.8.0: redesenho idêntico é ignorado
 * para os retratos/ícones dos tokens não piscarem a cada evento.
 * Token oculto não aparece para jogador; recurso de Ameaça também não.
 */

const app = document.getElementById("app")!;
document.body.classList.add("painel-iniciativa");

// Render inicial imediato: sem isto o popover nasce vazio (papel branco/
// preto do Owlbear) até a primeira leitura responder — e se ela travar
// ou falhar, ficava assim até fechar e reabrir (bug do teste v0.5.0).
// O desenho de verdade substitui este esqueleto, sem mudar o design.
function desenharCarregando() {
  const htmlPainel = `
  <div class="painel${listaColapsada ? " lista-colapsada" : ""}">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados</span>
      <span class="estado-combate">Carregando…</span></span></div>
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
    const altura = Math.ceil(painel.offsetHeight) + 12;
    painel.style.height = alturaAnterior;
    lista.style.flex = flexAnterior;
    lista.style.overflowY = overflowAnterior;
    if (Math.abs(altura - ultimaAlturaPedida) <= 2) return;
    ultimaAlturaPedida = altura;
    OBR.broadcast.sendMessage(CANAL_UI,
      { tipo: "painel-altura", altura,
        colapsado: listaColapsada, opcoes: opcoesAbertas, log: logAberto },
      { destination: "LOCAL" })
      .catch(() => undefined);
  });
}
let mensagem = "";
let geracaoDesenho = 0;
// Estado visual vem na URL quando o fundo reabre o popover (colapsar/
// expandir e levantar camada): reabrir não pode descolapsar a lista.
const parametrosPainel = new URLSearchParams(location.search);
let opcoesAbertas = parametrosPainel.get("opcoes") === "1";
let listaColapsada = parametrosPainel.get("colapsado") === "1";
let logAberto = parametrosPainel.get("log") === "1";
let ultimoHtmlPainel = "";
// Editando um número de recurso na linha: redesenho não pode trocar
// o DOM e destruir o input focado (mesmo cuidado do editor do token).
let editandoRecurso = false;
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
  if (url) return `<img class="retrato" src="${escapar(url)}" alt="" loading="eager" decoding="sync" />`;
  return `<span class="retrato retrato-letra">${escapar((nome || "?").slice(0, 1).toUpperCase())}</span>`;
}

/**
 * Recursos da linha, editáveis na iniciativa (v0.7.0): PV/PM com
 * −, número (digitar -3/+2/valor/10/20) e + sobre a mini-barra;
 * PA/PAr como pips clicáveis. Só aparece para quem pode VER o
 * recurso (Ameaça nunca para jogador) e só edita quem pode editar
 * o token (mestre todos; jogador o próprio) — revalidado na escrita.
 */
function recursosHtml(tokenId: string, r: Recursos, editavel: boolean) {
  const desabilitado = editavel ? "" : "disabled";
  const barra = (recurso: "pv" | "pm", atual: number, max: number, rotulo: string) => `
    <span class="mini-recurso" title="${rotulo} ${atual}/${max}">
      <span class="mini-rotulo">${rotulo}</span>
      <button class="mini-passo" data-recurso-passo="${tokenId}:${recurso}:-1" ${desabilitado}
        aria-label="tirar 1 de ${rotulo}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${recurso}"
        style="width:${Math.round(fracao(atual, max) * 100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${tokenId}:${recurso}"
          value="${atual}/${max}" ${desabilitado} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${rotulo} ${atual} de ${max}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${tokenId}:${recurso}:1" ${desabilitado}
        aria-label="somar 1 de ${rotulo}">+</button>
    </span>`;
  const pips = (recurso: "pa" | "par", atual: number, max: number, rotulo: string) =>
    `<span class="mini-pips" title="${rotulo} ${atual}/${max}">
      <span class="mini-rotulo">${rotulo}</span>${Array.from(
        { length: Math.min(max, 6) },
        (_, i) => `<button class="mini-pip ${recurso} ${i < atual ? "aceso" : ""}"
          data-recurso-pip="${tokenId}:${recurso}:${i}" ${desabilitado}
          aria-label="${rotulo} ${i + 1} de ${max}${i < atual ? ", aceso" : ", apagado"}"></button>`,
      ).join("")}</span>`;
  return `<span class="recursos-linha">
    ${barra("pv", r.pv, r.pvMax, "PV")}${barra("pm", r.pm, r.pmMax, "PM")}
    <span class="linha-pips">${pips("pa", r.pa, r.paMax, "PA")}${pips("par", r.par, r.parMax, "PAr")}</span>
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
        ${botao("iniciar", "▶ Iniciar", ehMestre && combate.participantes.length > 0,
          ehMestre ? "Iniciar combate com o grupo escolhido" : "Só o mestre inicia o combate", "principal iniciar")}
      ` : ""}
      ${botao("preparar", "⚙ Preparar", ehMestre,
        combate.fase === "combate"
          ? "Readicionar tokens Character que ficaram fora, sem reiniciar o combate"
          : "Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos", "preparar")}
      ${botao("reiniciar", "↺", ehMestre && combate.participantes.length > 0,
        "Reiniciar: voltar à rodada 1 mantendo participantes e grupos", "icone")}
      ${botao("encerrar", "■", ehMestre && combate.fase !== "encerrado",
        "Encerrar: sair de combate e remover as luzes, sem apagar recursos", "icone")}
      ${botao("voltar-turno", "↩", ehMestre && combate.pilha.length > 0,
        "Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego", "icone")}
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
        const editavel = !!recursos && podeEditar(recursos, quem);
        const oculto = token && !token.visible
          ? `<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>` : "";
        return `
        <div class="linha-participante estado-${estado} ${comanda ? "" : "sem-acoes"} ${selecionados.has(p.tokenId) ? "selecionado" : ""}"
             data-token="${p.tokenId}" title="${escapar(nome)} — ${ROTULO_ESTADO[estado]}">
          ${retrato(token, nome)}
          <span class="nome-bloco"><span class="nome">${escapar(nome)} ${oculto}</span>
            <span class="estado">${ROTULO_ESTADO[estado]}</span></span>
          ${comanda ? `<button class="mini" data-mover="${p.tokenId}:${destino}"
              title="Mover para ${rotuloGrupo(destino)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${p.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>` : ""}
          ${recursos ? recursosHtml(p.tokenId, recursos, editavel) : ""}
        </div>`;
      }).join("");
    return `
    <section class="grupo ${detem ? "detem" : ""}">
      <h2>${rotuloGrupo(grupo)} <span class="contador">${podemAgir}/${total}</span>
        ${detem ? `<span class="selo">iniciativa</span>` : ""}</h2>
      ${linhas || `<p class="vazio">Ninguém aqui ainda.</p>`}
    </section>`;
  };

  // Log dentro do menu, colapsado como as opções do plugin (v0.7.0):
  // só rodada atual e, para jogador, sem entrada que mencione oculto.
  const nomesOcultos = combate.participantes
    .filter((p) => !visivelParaMim(p.tokenId))
    .map((p) => tokens.get(p.tokenId)?.name)
    .filter((n): n is string => !!n);
  const entradasLog = historicoRodadaAtual(combate, OBR.room.id)
    .filter((h) => !nomesOcultos.some((nome) => h.includes(nome)));

  const htmlPainel = `
  <div class="painel${listaColapsada ? " lista-colapsada" : ""}">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados</span><span class="estado-combate">${cabecalhoEstado}</span></span><button class="controle icone fechar" id="fechar" title="Fechar o painel" aria-label="Fechar o painel">✕</button></div>
      ${controles}
      ${mensagem ? `<div class="mensagem">${escapar(mensagem)}</div>` : ""}
    </header>
    <button class="divisor-lista" id="alternar-lista" aria-expanded="${!listaColapsada}"
      title="${listaColapsada ? "Mostrar a lista da iniciativa" : "Minimizar a lista, mantendo só o topo"}">
      <span class="divisor-linha"></span><span class="divisor-seta">${listaColapsada ? "▸" : "▾"}</span><span class="divisor-linha"></span>
    </button>
    <main class="lista-combate" ${listaColapsada ? "hidden" : ""}>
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
        <details class="log-interno" ${logAberto ? "open" : ""}>
          <summary>📜 Log da rodada ${combate.rodada}</summary>
          <ul class="log-lista">
            ${entradasLog.length
              ? entradasLog.map((h) => `<li>${escapar(h)}</li>`).join("")
              : `<li class="log-vazio">Nada nesta rodada ainda.</li>`}
          </ul>
        </details>
        <p>Recursos no token: selecionar abre PV acima, PM abaixo e PA/PAr à
        direita — clique no número, digite <strong>-3</strong> e Enter. Dono do
        token é quem detém a ficha. Ao passar/perder o turno, o fôlego de
        combate recupera PA/PAr cheios de quem agiu.</p>
        ${ehMestre ? `
        <div class="opcoes-botoes">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>` : `<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>`}
      </details>
    </main>
  </div>`;
  // Ícones/retratos piscando: eventos repetidos sem mudança real
  // (pulso da luz, player.onChange) redesenhavam o painel inteiro e
  // recriavam os <img>. HTML idêntico não toca no DOM nem nos ouvintes.
  if (htmlPainel === ultimoHtmlPainel) return;
  ultimoHtmlPainel = htmlPainel;
  app.innerHTML = htmlPainel;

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

  document.getElementById("alternar-lista")?.addEventListener("click", () => {
    // Colapsar/expandir no MESMO popover: só alterna a lista no DOM e
    // pede a nova altura ao fundo (setHeight). Nada de fechar,
    // recarregar e reabrir colapsado (bug relatado na v0.7.2).
    listaColapsada = !listaColapsada;
    const listaEl = document.querySelector<HTMLElement>(".lista-combate");
    const divisor = document.getElementById("alternar-lista");
    const painelEl = document.querySelector<HTMLElement>(".painel");
    if (listaEl) listaEl.hidden = listaColapsada;
    painelEl?.classList.toggle("lista-colapsada", listaColapsada);
    if (divisor) {
      divisor.setAttribute("aria-expanded", String(!listaColapsada));
      divisor.title = listaColapsada
        ? "Mostrar a lista da iniciativa"
        : "Minimizar a lista, mantendo só o topo";
      const seta = divisor.querySelector(".divisor-seta");
      if (seta) seta.textContent = listaColapsada ? "▸" : "▾";
    }
    // O HTML guardado precisa refletir o novo estado, senão o próximo
    // redesenho idêntico ao antigo seria ignorado por engano.
    ultimoHtmlPainel = "";
    ultimaAlturaPedida = 0;
    pedirAlturaDoConteudo();
  });
  document.querySelector(".log-interno")?.addEventListener("toggle", (e) => {
    logAberto = (e.target as HTMLDetailsElement).open;
    pedirAlturaDoConteudo();
  });

  // Editar recurso na linha sem selecionar o token por acidente.
  const salvarRecurso = async (
    tokenId: string, mutacao: (r: Recursos) => Recursos,
  ) => {
    const aplicado = await editarRecursosToken(tokenId, mutacao, await quemAtual())
      .catch(() => false);
    mensagem = aplicado ? "" : "Só o dono do token ou o mestre edita estes recursos.";
    desenhar();
  };
  app.querySelectorAll<HTMLElement>(".recursos-linha").forEach((el) =>
    el.addEventListener("click", (e) => e.stopPropagation()));
  app.querySelectorAll<HTMLButtonElement>("[data-recurso-passo]").forEach((b) =>
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      const [tokenId, recurso, delta] = b.dataset.recursoPasso!.split(":");
      salvarRecurso(tokenId, (atual) => ajustar(atual, recurso as Recurso, Number(delta)));
    }));
  app.querySelectorAll<HTMLButtonElement>("[data-recurso-pip]").forEach((b) =>
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      const [tokenId, recurso, indice] = b.dataset.recursoPip!.split(":");
      salvarRecurso(tokenId, (atual) =>
        clicarPip(atual, recurso as "pa" | "par", Number(indice)));
    }));
  app.querySelectorAll<HTMLInputElement>("[data-recurso-valor]").forEach((input) => {
    let confirmado = false;
    const focar = () => {
      editandoRecurso = true;
      if (document.activeElement !== input) input.focus({ preventScroll: true });
      input.select();
    };
    input.addEventListener("pointerdown", (e) => {
      if (input.disabled) return;
      e.preventDefault();
      e.stopPropagation();
      focar();
    });
    input.addEventListener("click", (e) => { e.stopPropagation(); if (!input.disabled) focar(); });
    input.addEventListener("focus", () => { editandoRecurso = true; input.select(); });
    const confirmar = async () => {
      if (confirmado) return;
      const [tokenId, recurso] = input.dataset.recursoValor!.split(":");
      confirmado = true;
      editandoRecurso = false;
      const entrada = input.value;
      input.blur();
      await salvarRecurso(tokenId, (atual) =>
        aplicarEntrada(atual, recurso as Recurso, entrada) ?? atual);
    };
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); confirmar(); }
      if (e.key === "Escape") {
        confirmado = true;
        editandoRecurso = false;
        input.blur();
        desenhar();
      }
    });
    input.addEventListener("blur", () => { if (!confirmado) confirmar(); });
  });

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
  if (deveIgnorarRedesenho(editandoRecurso, document.activeElement?.tagName)
      && document.activeElement?.classList.contains("mini-valor")) return;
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
  let ultimaImpressaoItens = "";
  OBR.scene.items.onChange((itens) => {
    // Pulso do anel de iniciativa escreve na cena a cada fase:
    // redesenhar o painel nisso roubaria foco/rolagem em loop.
    const impressao = impressaoItensSemPulso(
      itens as unknown as Record<string, unknown>[], CHAVE_INDICADOR);
    if (impressao === ultimaImpressaoItens) return;
    ultimaImpressaoItens = impressao;
    desenhar();
  });
  OBR.player.onChange(() => { desenhar(); });
  OBR.party.onChange(() => { desenhar(); });
  OBR.scene.onReadyChange((pronta) => { if (pronta) desenhar(); });
  desenhar();
});
