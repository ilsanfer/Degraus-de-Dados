import OBR, { type Item } from "@owlbear-rodeo/sdk";
import "./estilo.css";
import {
  CANAL_UI, CHAVE_INDICADOR, CHAVE_INICIATIVA, CHAVE_RECURSOS,
} from "./constantes";
import {
  criarCacheImpressao, criarDesenhoCoalescido, impressaoGrupo,
  impressaoJogador, impressaoMetadadosCena, segmentoEntradasLog,
  sincronizarColapsoLista, sincronizarEntradasLog,
  sincronizarOpenDetalhes, sincronizarPerguntaRolagem,
} from "./reconciliacao";
import {
  PADRAO, ajustar, aplicarEntrada, clicarPip, deveIgnorarRedesenho, fracao,
  podeEditar, type Recursos, type Recurso,
} from "./recursos";
import {
  ROTULO_ESTADO, agindoEfetivo, contadores, encerrarCombate, estadoParticipante,
  filtrarLogParaPapel, historicoRodadaAtual, registrarLog,
  iniciarCombate, moverParticipante, outroGrupo, participanteDe,
  podeComandar, podeVerParticipante, podeVerRecursos, reiniciarCombate,
  removerParticipantes, revisaoAceita, rotuloGrupo, selecionarAgindo,
  textoSeloRodada, type Combate, type Grupo, type ModoConcluir,
} from "./iniciativa";
import {
  atualizarCombate, concluirComFolego, donoIdDoToken, editarFichaToken,
  editarRecursosToken, fichaDoToken, lerCombate,
  prepararCena, quemAtual, recursosDoToken, tokensDaCena, voltarComFolego,
} from "./combate";
import {
  ANCESTRALIDADES, ATRIBUTOS, ATRIBUTO_RESTRITO, CATEGORIAS_RIQUEZA,
  DADOS_RIQUEZA, KITS_INICIAIS, ORIGENS, PROFISSOES, ROTULO_CATEGORIA,
  atributosCriacaoValidos, atributosParesAte,
  cdAtributo, fichaDaCriacao, nivelParAoSubir, novoId, podeAcessarFicha,
  podeSomarAtributoCriacao, podeSubirNivel, podeTirarAtributoCriacao,
  pontosEvolucaoCriacao, recursosDaCriacao, somaAtributos, subirNivel,
  talentosNoNivel,
  type Atributo, type Atributos, type CategoriaAmeaca, type DadoRiqueza,
  type Ficha, type TipoFicha,
} from "./ficha";
import {
  CONJUNTO_PADRAO, ClienteDicePlus, ErroDicePlus, montarNotacaoAtributo,
} from "./dice";
import {
  contar, exporContadoresConsole, medir, medirAsync, textoContadores,
} from "./contadores";

/**
 * Painel do plugin (popover customizado hidePaper aberto pelo fundo
 * por último, com id rotativo, para ficar na frente das barrinhas do
 * token — a API não tem z-index, ver src/camada.ts).
 *
 * Etapa 3 (v0.9.0): guias Ficha | Iniciativa | Bastidores nesta
 * ordem. A iniciativa NÃO foi retrabalhada: mesmo layout, largura
 * (213 px) e comportamento, só encaixada na sua guia; ficha e
 * bastidores expandem o painel para 400 px. Cada guia vive num
 * container próprio que nunca é destruído ao trocar de guia — só
 * alterna visibilidade — então estado, rolagem e foco sobrevivem.
 * Token oculto não aparece para jogador; recurso de Ameaça também não.
 */

const app = document.getElementById("app")!;
/** Cache da impressão de itens deste contexto (varredura P1). */
const cacheImpressaoPainel = criarCacheImpressao();
document.body.classList.add("painel-iniciativa");

// Estado visual vem na URL quando o fundo reabre o popover (levantar
// camada, abrir ficha pelo menu do token): reabrir não pode perder
// guia, token da ficha nem colapso da lista.
const parametrosPainel = new URLSearchParams(location.search);
type Guia = "ficha" | "iniciativa" | "bastidores";
let guiaAtual: Guia = (["ficha", "iniciativa", "bastidores"] as Guia[])
  .includes(parametrosPainel.get("guia") as Guia)
  ? parametrosPainel.get("guia") as Guia : "iniciativa";
let tokenFichaId: string | null = parametrosPainel.get("token") || null;
let opcoesAbertas = parametrosPainel.get("opcoes") === "1";
let listaColapsada = parametrosPainel.get("colapsado") === "1";
let logAberto = parametrosPainel.get("log") === "1";

// Casca fixa: barra de guias + um container por guia. Render inicial
// imediato para o popover não nascer vazio (bug do teste v0.5.0).
app.innerHTML = `
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="iniciativa">Iniciativa</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-iniciativa" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
</div>`;
const containerGuia = (guia: Guia) =>
  document.getElementById(`guia-${guia}`)!;

function mostrarGuia() {
  app.querySelectorAll<HTMLButtonElement>("[data-guia]").forEach((b) => {
    const ativa = b.dataset.guia === guiaAtual;
    b.classList.toggle("ativa", ativa);
    b.setAttribute("aria-selected", String(ativa));
  });
  (["ficha", "iniciativa", "bastidores"] as Guia[]).forEach((g) => {
    containerGuia(g).hidden = g !== guiaAtual;
  });
}
app.querySelectorAll<HTMLButtonElement>("[data-guia]").forEach((b) =>
  b.addEventListener("click", () => {
    if (guiaAtual === b.dataset.guia) return;
    guiaAtual = b.dataset.guia as Guia;
    mostrarGuia();
    ultimaAlturaPedida = 0;
    desenhar();
  }));
mostrarGuia();

let detentorInicial: Grupo = "aliados";
let ultimaAlturaPedida = 0;
/** Guia da última medição de altura (leveza v0.11.0). */
let ultimaGuiaMedida: Guia | null = null;
/**
 * Altura exata do conteúdo (sem espaço vazio) e largura da guia:
 * iniciativa 213 px (consolidada), ficha/bastidores expandem.
 * O fundo limita ao teto/à tela e redimensiona o mesmo popover.
 */
function pedirAlturaDoConteudo(rolarListaAoFim = false) {
  requestAnimationFrame(() => {
    const shell = document.querySelector<HTMLElement>(".painel-shell");
    if (!shell) return;
    const secao = containerGuia(guiaAtual);
    const painel = secao.querySelector<HTMLElement>(".painel");
    const lista = secao.querySelector<HTMLElement>(".lista-combate");
    const guardar = [shell, secao, painel, lista].map((el) => el ? {
      height: el.style.height, flex: el.style.flex, overflowY: el.style.overflowY,
    } : null);
    // Medir desliga o overflow por um instante; sem guardar/restaurar,
    // o navegador zera o scrollTop e a lista salta para o topo (v0.10.2).
    const rolagemSecao = secao.scrollTop;
    const rolagemLista = lista?.scrollTop ?? 0;
    shell.style.height = "auto";
    secao.style.height = "auto";
    secao.style.flex = "0 0 auto";
    secao.style.overflowY = "visible";
    if (painel) painel.style.height = "auto";
    if (lista) { lista.style.flex = "0 0 auto"; lista.style.overflowY = "visible"; }
    const altura = Math.ceil(shell.offsetHeight) + 12;
    [shell, secao, painel, lista].forEach((el, i) => {
      const g = guardar[i];
      if (el && g) { el.style.height = g.height; el.style.flex = g.flex; el.style.overflowY = g.overflowY; }
    });
    secao.scrollTop = rolagemSecao;
    if (lista) lista.scrollTop = rolagemLista;
    // Abrir opções/log (v0.11.1): o conteúdo novo nasce no fim da
    // lista — rolar até lá depois da medição, para o log/opções
    // abrirem visíveis em vez de abaixo da dobra. O log tem
    // rolador próprio (max-height): desce também até a última
    // entrada. Redimensionar depois só amplia a área visível.
    if (rolarListaAoFim && lista) {
      lista.scrollTop = lista.scrollHeight;
      const logLista = secao.querySelector<HTMLElement>(".log-lista");
      if (logLista) logLista.scrollTop = logLista.scrollHeight;
    }
    if (Math.abs(altura - ultimaAlturaPedida) <= 2) return;
    ultimaAlturaPedida = altura;
    OBR.broadcast.sendMessage(CANAL_UI,
      { tipo: "painel-altura", altura, guia: guiaAtual, token: tokenFichaId,
        colapsado: listaColapsada, opcoes: opcoesAbertas, log: logAberto },
      { destination: "LOCAL" })
      .catch(() => undefined);
  });
}
let mensagem = "";
let geracaoDesenho = 0;
let ultimoHtmlPainel = "";
/**
 * Abrir/fechar opções ou log NÃO redesenha (v0.11.1): o <details>
 * nativo já alternou no DOM; redesenhar reconstruía a lista e
 * recriava os retratos (piscada que voltou). Só sincroniza o HTML
 * guardado (guarda de idêntico continua valendo), força o aviso de
 * altura/estado ao fundo (para reabrir preservando o estado) e,
 * ao abrir, rola a lista até o fim após a medição.
 */
function aoAlternarDetalhes(abriu: boolean) {
  ultimoHtmlPainel = sincronizarOpenDetalhes(
    ultimoHtmlPainel, opcoesAbertas, logAberto);
  ultimaAlturaPedida = 0;
  pedirAlturaDoConteudo(abriu);
}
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
  // decoding async (v0.11.2): decodificar retrato na thread
  // principal disputava com a rolagem/animação do Dice+.
  if (url) return `<img class="retrato" src="${escapar(url)}" alt="" loading="eager" decoding="async" />`;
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

/* ================= Etapa 3: Ficha e Bastidores ================= */

type Quem = { id: string; papel: "GM" | "PLAYER" };
let subguiaFicha: "jogo" | "personagem" | "itens" | "notas" = "jogo";
let mensagemFicha = "";
let buscaBastidores = "";
/** Rolagem de atributo pelo Dice+ (única rolagem da ficha por ora;
 *  o Dice+ é suporte interno para macros futuras, sem barra
 *  própria). Clicar no atributo pergunta o conjunto — padrão
 *  2d8, editável — colado à linha de atributos; estado sobrevive
 *  ao redesenho e é por token+atributo. */
interface RolagemAtributo {
  tokenId: string; atributo: Atributo; conjunto: string;
  resultado: string; rolando: boolean;
}
let rolagemAtributo: RolagemAtributo | null = null;
/** Campo do conjunto recém-aberto que deve receber foco. */
let focarConjuntoPendente = false;
/**
 * Cliente Dice+ único do painel (v0.11.2): antes um cliente novo
 * por rolagem repetia a checagem "pronto?" (ida-e-volta com teto
 * de 1,5 s) entre confirmar e o dado aparecer. Único, o sucesso
 * fica cacheado na sessão e o clique no atributo pré-aquece.
 */
const clienteDice = new ClienteDicePlus({
  enviar: (canal, dados, destino) =>
    OBR.broadcast.sendMessage(canal, dados, { destination: destino }),
  ouvir: (canal, cb) => OBR.broadcast.onMessage(canal,
    (evento) => cb(evento.data)),
});
/** Nome do jogador cacheado: não muda na sessão e a lista de
 *  jogadores já é lida a cada desenho — getName() aguardado saiu
 *  do caminho da rolagem (v0.11.2). Sem cache ainda, dispara a
 *  leitura sem esperar e usa "Jogador" nesta rolagem. */
let nomeJogadorCache: string | null = null;
/**
 * Jogadores e quem comanda em cache (auditoria v0.11.3): desenhar
 * lia getPlayers() + quemAtual() (getId+getRole em sequência) a
 * cada desenho, embora nome/papel só mudem em evento — e o evento
 * já traz o payload. party.onChange alimenta a lista, player.
 * onChange alimenta quem; leitura do SDK só na primeira vez (ou
 * se o evento ainda não chegou). Trocar de cena não invalida:
 * jogadores são da sala, não da cena.
 */
type JogadorPainel = { id: string; name: string; role: string };
let jogadoresCache: JogadorPainel[] | null = null;
let quemCache: Quem | null = null;
async function jogadoresAtuais(): Promise<JogadorPainel[]> {
  if (jogadoresCache) return jogadoresCache;
  const jogadores = await OBR.party.getPlayers().catch(() => []);
  jogadoresCache = jogadores.map(
    (j) => ({ id: j.id, name: j.name, role: j.role }));
  return jogadoresCache;
}
async function quemCacheado(): Promise<Quem> {
  if (quemCache) return quemCache;
  quemCache = await quemAtual();
  return quemCache;
}
function nomeJogadorAtual(): string {
  if (nomeJogadorCache) return nomeJogadorCache;
  OBR.player.getName()
    .then((nome) => { if (nome) nomeJogadorCache = nome; })
    .catch(() => undefined);
  return "Jogador";
}
let identidadeEditando: string | null = null;
let ultimoHtmlFicha = "";
let ultimoHtmlBastidores = "";
/** Redesenho pedido por ação explícita num <select> focado (ex.: escolher
 *  "Personalizada…"): a guarda de foco de desenharFicha não pode barrar,
 *  senão o campo de nome personalizado nunca aparece (bug v0.9.0). */
let ignorarFocoFichaUmaVez = false;
/** Campo personalizado recém-aberto que deve receber foco. */
let focarCustomPendente: string | null = null;

interface Criacao {
  tokenId: string; passo: number;
  tipo: TipoFicha; categoria: CategoriaAmeaca; nivel: number;
  ancestralidade: string; ancestralidadeCustom: string;
  origem: string; origemCustom: string;
  profissao: string; profissaoCustom: string;
  atributos: Atributos;
  /** Ganhos de níveis pares escolhidos na evolução (ameaça N>1). */
  atributosPares: Atributos;
  pontosPv: number; pontosPm: number;
  kit: number;
}
let criacao: Criacao | null = null;
const novaCriacao = (tokenId: string): Criacao => ({
  tokenId, passo: 1, tipo: "jogador", categoria: "comum", nivel: 1,
  ancestralidade: "Humano", ancestralidadeCustom: "",
  origem: ORIGENS[0], origemCustom: "",
  profissao: PROFISSOES[0], profissaoCustom: "",
  atributos: { FOR: 0, DES: 0, INT: 0, VON: 0 },
  atributosPares: { FOR: 0, DES: 0, INT: 0, VON: 0 },
  pontosPv: 0, pontosPm: 0, kit: 0,
});

interface Subida { tokenId: string; pontosPv: number; pontosPm: number;
  atributo: Atributo | null; talentoNome: string; talentoTexto: string }
let subida: Subida | null = null;

const nomeEscolhido = (valor: string, custom: string) =>
  valor === "Personalizada…" ? custom.trim() : valor;

/** Ancestralidade/Origem/Profissão da criação resolvidas (nome escrito
 *  quando personalizada); vazio = ainda falta escrever o nome. */
const identidadeCriacaoOk = (c: Criacao) =>
  (["ancestralidade", "origem", "profissao"] as const).every((id) =>
    nomeEscolhido(c[id], c[`${id}Custom`]) !== "");

function tokensAcessiveis(tokens: Map<string, Item>, quem: Quem): Item[] {
  return [...tokens.values()]
    .filter((t) => t.layer === "CHARACTER")
    .filter((t) => podeAcessarFicha(t, donoIdDoToken(t), quem))
    .sort((a, b) => (a.name || "").localeCompare(b.name || "", "pt-BR"));
}

function retratoGrande(token: Item, nome: string) {
  const url = token.type === "IMAGE"
    ? (token as Item & { image?: { url?: string } }).image?.url : undefined;
  // Só a imagem do token, sem arcos/barras circulares (decisão do Mestre).
  if (url) return `<img class="ficha-token" src="${escapar(url)}" alt="" decoding="async" />`;
  return `<span class="ficha-token ficha-token-letra">${escapar((nome || "?").slice(0, 1).toUpperCase())}</span>`;
}

function seletorIdentidade(
  id: string, rotulo: string, opcoes: readonly string[],
  valor: string, custom: string,
) {
  return `<label class="ficha-rotulo">${rotulo}</label>
  <select class="ficha-campo" data-identidade="${id}">
    ${[...opcoes, "Personalizada…"].map((o) =>
      `<option ${o === valor ? "selected" : ""}>${escapar(o)}</option>`).join("")}
  </select>
  ${valor === "Personalizada…"
    ? `<input class="ficha-campo" data-identidade-custom="${id}"
        placeholder="Escreva a sua opção" value="${escapar(custom)}" />` : ""}`;
}

function desenharCriacao(token: Item) {
  if (!criacao || criacao.tokenId !== token.id) criacao = novaCriacao(token.id);
  const c = criacao;
  const passos = c.tipo === "ameaca" && c.nivel > 1 ? 5 : 4;
  const barraPassos = `<div class="criacao-passos">${Array.from(
    { length: passos }, (_, i) =>
      `<i class="${i < c.passo ? "on" : ""}"></i>`).join("")}</div>`;
  let corpo = "";
  if (c.passo === 1) {
    corpo = `<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${escapar(token.name || "token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${c.tipo === "jogador" ? "sel" : ""}">Jogador</button>
      <button data-criacao-tipo="ameaca" class="${c.tipo === "ameaca" ? "sel" : ""}">Ameaça</button>
    </div>
    ${c.tipo === "ameaca" ? `
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${(["lacaio", "comum", "elite", "chefe"] as CategoriaAmeaca[])
      .map((cat) => `<button data-criacao-categoria="${cat}"
        class="${c.categoria === cat ? "sel" : ""}">${ROTULO_CATEGORIA[cat]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${c.nivel}" />` : ""}`;
  } else if (c.passo === 2) {
    corpo = `<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${seletorIdentidade("ancestralidade", "Ancestralidade", ANCESTRALIDADES, c.ancestralidade, c.ancestralidadeCustom)}
    ${seletorIdentidade("origem", "Origem", ORIGENS, c.origem, c.origemCustom)}
    ${seletorIdentidade("profissao", "Profissão", PROFISSOES, c.profissao, c.profissaoCustom)}
    ${c.tipo === "jogador" ? `<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${KITS_INICIAIS.map((k, i) =>
      `<option value="${i}" ${c.kit === i ? "selected" : ""}>${escapar(k.rotulo)}</option>`).join("")}
    </select>` : ""}`;
  } else if (c.passo === 3) {
    const anc = nomeEscolhido(c.ancestralidade, c.ancestralidadeCustom);
    const restrito = ATRIBUTO_RESTRITO[anc];
    const restam = 2 - somaAtributos(c.atributos);
    corpo = `<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${restrito ? `; ${restrito} é o restrito de ${escapar(anc)} e não recebe o ponto de ancestralidade` : ""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${restam}</strong></p>
    <div class="ficha-atributos">${ATRIBUTOS.map((a) => `
      <div class="ficha-atributo"><span>${a}${a === restrito ? " · restrito" : ""}</span>
      <b>${c.atributos[a] > 0 ? "+" : ""}${c.atributos[a]}</b>
      <small>CD ${cdAtributo(c.atributos[a])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${a}" ${podeTirarAtributoCriacao(c.atributos, a) ? "" : "disabled"}>−</button>
        <button data-atributo-mais="${a}" ${podeSomarAtributoCriacao(c.atributos, a, anc) ? "" : "disabled"}>+</button>
      </span></div>`).join("")}</div>`;
  } else if (c.passo === 4 && passos === 5) {
    const totalPontos = pontosEvolucaoCriacao(c);
    const restamPontos = totalPontos - c.pontosPv - c.pontosPm;
    const totalPares = atributosParesAte(c.nivel);
    const usadosPares = somaAtributos(c.atributosPares);
    corpo = `<div class="ficha-pergunta">Evolução até o N ${c.nivel}</div>
    <p class="ficha-dica">${ROTULO_CATEGORIA[c.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${restamPontos} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${restamPontos <= 0 ? "disabled" : ""}>PV + (${c.pontosPv})</button>
        <button data-evolucao-pm ${restamPontos <= 0 ? "disabled" : ""}>PM + (${c.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${c.pontosPv <= 0 ? "disabled" : ""}>PV −</button>
        <button data-evolucao-pm-menos ${c.pontosPm <= 0 ? "disabled" : ""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${totalPares - usadosPares} restantes</span></div>
      <div class="escolha-4">${ATRIBUTOS.map((a) => {
        const final = c.atributos[a] + c.atributosPares[a];
        return `<button data-evolucao-atributo="${a}"
          ${usadosPares >= totalPares || final >= 4 ? "disabled" : ""}>${a} + (${final > 0 ? "+" : ""}${final})</button>`;
      }).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`;
  } else {
    const escolhas = escolhasDaCriacao(c);
    const recursos = recursosDaCriacao(escolhas, bonusParDaCriacao(c), null);
    corpo = `<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${c.tipo === "jogador" ? "Jogador" : `Ameaça · ${ROTULO_CATEGORIA[c.categoria]}`}
    · ${escapar(escolhas.ancestralidade)} · ${escapar(escolhas.origem)} · ${escapar(escolhas.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${c.nivel}</b></div><div>PV<b>${recursos.pvMax}</b></div>
      <div>PM<b>${recursos.pmMax}</b></div><div>PA<b>${recursos.paMax}</b></div>
      <div>PAr<b>${recursos.parMax}</b></div>
    </div>
    <p class="ficha-dica">${talentosNoNivel(c.tipo, c.categoria, c.nivel)} espaços de talento editáveis
    ${c.tipo === "jogador" ? `· kit: ${escapar(KITS_INICIAIS[c.kit].rotulo)} · Riqueza 2 (d4)` : ""}.</p>`;
  }
  const identidadeOk = identidadeCriacaoOk(c);
  const atributosOk = atributosCriacaoValidos(
    c.atributos, nomeEscolhido(c.ancestralidade, c.ancestralidadeCustom));
  const evolucaoOk = passos < 5 || (
    c.pontosPv + c.pontosPm === pontosEvolucaoCriacao(c)
    && somaAtributos(c.atributosPares) === atributosParesAte(c.nivel));
  const podeAvancar = c.passo === 1 ? true
    : c.passo === 2 ? identidadeOk
    : c.passo === 3 ? atributosOk
    : evolucaoOk;
  return `${barraPassos}${corpo}
  ${mensagemFicha ? `<div class="mensagem">${escapar(mensagemFicha)}</div>` : ""}
  <div class="ficha-acoes">
    ${c.passo > 1 ? `<button class="controle" data-criacao-voltar>Voltar</button>` : "<span></span>"}
    ${c.passo < passos
      ? `<button class="controle principal" data-criacao-avancar ${podeAvancar ? "" : "disabled"}>Continuar</button>`
      : `<button class="controle principal" data-criacao-criar ${podeAvancar ? "" : "disabled"}>Criar ficha</button>`}
  </div>`;
}

function bonusParDaCriacao(c: Criacao) {
  return {
    pv: c.atributosPares.FOR + c.atributosPares.DES,
    pm: c.atributosPares.INT + c.atributosPares.VON,
  };
}
function escolhasDaCriacao(c: Criacao) {
  const atributos = { ...c.atributos };
  for (const a of ATRIBUTOS) atributos[a] += c.atributosPares[a];
  return {
    tipo: c.tipo, categoria: c.tipo === "ameaca" ? c.categoria : null,
    nivel: c.tipo === "jogador" ? 1 : c.nivel,
    ancestralidade: nomeEscolhido(c.ancestralidade, c.ancestralidadeCustom),
    origem: nomeEscolhido(c.origem, c.origemCustom),
    profissao: nomeEscolhido(c.profissao, c.profissaoCustom),
    atributos, pontosPv: c.pontosPv, pontosPm: c.pontosPm,
    kit: c.tipo === "jogador" ? c.kit : null,
  };
}

function recursosFichaHtml(tokenId: string, r: Recursos, editavel: boolean) {
  const desabilitado = editavel ? "" : "disabled";
  const barra = (recurso: "pv" | "pm", atual: number, max: number, rotulo: string) => `
    <span class="mini-recurso" title="${rotulo} ${atual}/${max}">
      <span class="mini-rotulo">${rotulo}</span>
      <button class="mini-passo" data-ficha-passo="${tokenId}:${recurso}:-1" ${desabilitado}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${recurso}"
        style="width:${Math.round(fracao(atual, max) * 100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${tokenId}:${recurso}"
          value="${atual}/${max}" ${desabilitado} autocomplete="off" spellcheck="false"
          aria-label="${rotulo} ${atual} de ${max}" /></span>
      <button class="mini-passo" data-ficha-passo="${tokenId}:${recurso}:1" ${desabilitado}>+</button>
    </span>`;
  const pips = (recurso: "pa" | "par", atual: number, max: number, rotulo: string) =>
    `<span class="mini-pips" title="${rotulo} ${atual}/${max}">
      <span class="mini-rotulo">${rotulo}</span>${max === 0
        ? `<span class="ficha-dica">sem ${rotulo}</span>`
        : Array.from({ length: Math.min(max, 6) }, (_, i) =>
          `<button class="mini-pip ${recurso} ${i < atual ? "aceso" : ""}"
            data-ficha-pip="${tokenId}:${recurso}:${i}" ${desabilitado}></button>`).join("")}
    </span>`;
  return `<div class="ficha-recursos">
    ${barra("pv", r.pv, r.pvMax, "PV")}${barra("pm", r.pm, r.pmMax, "PM")}
    <span class="linha-pips">${pips("pa", r.pa, r.paMax, "PA")}${pips("par", r.par, r.parMax, "PAr")}</span>
  </div>`;
}

function talentosHtml(ficha: Ficha, editavel: boolean) {
  const dis = editavel ? "" : "disabled";
  return `<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${dis} aria-label="Acrescentar talento">+</button></div>` +
  ficha.talentos.map((t, i) => `<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${i}" value="${escapar(t.nome)}"
        placeholder="Nome do talento" ${dis} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${i}"
          ${t.nome.trim() || t.texto.trim() ? "" : "disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${i}" ${i === 0 || !editavel ? "disabled" : ""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${i}" ${i === ficha.talentos.length - 1 || !editavel ? "disabled" : ""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${i}" ${dis} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${i}"
      placeholder="Texto editável do talento" ${dis}>${escapar(t.texto)}</textarea>
  </div>`).join("");
}

function itensHtml(ficha: Ficha, editavel: boolean) {
  const dis = editavel ? "" : "disabled";
  return `<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${dis} aria-label="Acrescentar equipamento">+</button></div>` +
  ficha.equipamentos.map((e, i) => `<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${i}" value="${escapar(e.nome)}" ${dis} />
    <button class="iconbtn" data-equip-excluir="${i}" ${dis} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${i}"
    placeholder="Descrição do equipamento" ${dis}>${escapar(e.descricao)}</textarea>
  </div>`).join("") +
  `<div class="ficha-secao"><strong>Riquezas</strong></div>` +
  CATEGORIAS_RIQUEZA.map(({ categoria, condicao }) => `
    <div class="riqueza-linha"><div><b>Riqueza ${categoria}</b><small>${condicao}</small></div>
    <select data-riqueza="${categoria}" ${dis}>${DADOS_RIQUEZA.map((d) =>
      `<option ${ficha.riquezas[categoria] === d ? "selected" : ""}>${d}</option>`).join("")}
    </select></div>`).join("");
}

function notasHtml(ficha: Ficha, editavel: boolean) {
  const dis = editavel ? "" : "disabled";
  return `<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${dis} aria-label="Acrescentar nota">+</button></div>` +
  (ficha.notas.length ? ficha.notas.map((n, i) => `<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${i}" value="${escapar(n.titulo)}"
        placeholder="Título da nota" ${dis} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${i}" ${i === 0 || !editavel ? "disabled" : ""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${i}" ${i === ficha.notas.length - 1 || !editavel ? "disabled" : ""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${i}" ${dis} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${i}"
      placeholder="Texto da nota" ${dis}>${escapar(n.texto)}</textarea>
  </div>`).join("")
  : `<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>`);
}

function subidaHtml(token: Item, ficha: Ficha) {
  if (!subida || subida.tokenId !== token.id) {
    subida = { tokenId: token.id, pontosPv: 0, pontosPm: 0,
      atributo: null, talentoNome: "", talentoTexto: "" };
  }
  const s = subida;
  const novo = ficha.nivel + 1;
  const par = nivelParAoSubir(ficha);
  const restam = 2 - s.pontosPv - s.pontosPm;
  const pronto = restam === 0 && (!par || s.atributo !== null);
  return `<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${novo}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${ficha.xp - 10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${restam} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${restam <= 0 ? "disabled" : ""}>PV + (${s.pontosPv})</button>
      <button data-subida-pm ${restam <= 0 ? "disabled" : ""}>PM + (${s.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${s.pontosPv <= 0 ? "disabled" : ""}>PV −</button>
      <button data-subida-pm-menos ${s.pontosPm <= 0 ? "disabled" : ""}>PM −</button>
    </div>
    ${par ? `<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${ATRIBUTOS.map((a) =>
      `<button data-subida-atributo="${a}" class="${s.atributo === a ? "sel" : ""}"
        ${ficha.atributos[a] >= 4 ? "disabled" : ""}>${a} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>` : ""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      value="${escapar(s.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      placeholder="Texto editável">${escapar(s.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${pronto ? "" : "disabled"}>Aplicar N ${novo}</button></div>
  </div>`;
}

/**
 * HTML da pergunta do conjunto, no formato exato que entra na
 * ficha (começa com quebra+indentação): o mesmo segmento serve
 * ao desenho e à abertura sem redesenhar (v0.11.2), e é ele que
 * sincronizarPerguntaRolagem insere/remove do HTML guardado.
 */
function perguntaRolagemHtml(ficha: Ficha, rolagem: RolagemAtributo): string {
  const valor = ficha.atributos[rolagem.atributo];
  return `
        <div class="rolagem-atributo">
          <span class="rolagem-rotulo">${rolagem.atributo}
            ${valor > 0 ? "+" : ""}${valor} · conjunto</span>
          <input class="ficha-campo" id="conjunto-atributo"
            value="${escapar(rolagem.conjunto)}"
            placeholder="${CONJUNTO_PADRAO}" autocomplete="off" spellcheck="false"
            ${rolagem.rolando ? "disabled" : ""}
            aria-label="Conjunto de dados para rolar ${rolagem.atributo}, padrão ${CONJUNTO_PADRAO}" />
          <button class="controle principal" data-atributo-confirmar
            ${rolagem.rolando ? "disabled" : ""}>${rolagem.rolando ? "Rolando…" : "🎲 Rolar"}</button>
          <button class="iconbtn" data-atributo-cancelar
            ${rolagem.rolando ? "disabled" : ""}
            aria-label="Cancelar rolagem">×</button>
          ${rolagem.resultado
            ? `<p class="rolagem-resultado">${escapar(rolagem.resultado)}</p>` : ""}
        </div>`;
}

function desenharFicha(tokens: Map<string, Item>, quem: Quem, selecao: string[] | undefined, jogadores: { id: string; name: string; role: string }[] = []) {
  const secao = containerGuia("ficha");
  // Campo em edição não pode ser destruído por redesenho de evento.
  const ativo = document.activeElement as HTMLElement | null;
  if (!ignorarFocoFichaUmaVez && ativo && secao.contains(ativo)
      && ["INPUT", "TEXTAREA", "SELECT"].includes(ativo.tagName)) return;
  ignorarFocoFichaUmaVez = false;
  const acessiveis = tokensAcessiveis(tokens, quem);
  if (!tokenFichaId || !acessiveis.some((t) => t.id === tokenFichaId)) {
    const selecionado = (selecao ?? []).find((id) =>
      acessiveis.some((t) => t.id === id));
    tokenFichaId = selecionado ?? acessiveis[0]?.id ?? null;
  }
  const token = tokenFichaId ? tokens.get(tokenFichaId) : undefined;
  const seletor = acessiveis.length > 1 ? `
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${acessiveis.map((t) => `<option value="${t.id}"
        ${t.id === tokenFichaId ? "selected" : ""}>${escapar(t.name || "Token")}</option>`).join("")}
    </select>` : "";
  let corpo: string;
  if (!token) {
    corpo = `<p class="vazio grande">Nenhum token acessível na cena.
      ${quem.papel === "GM" ? "Adicione um token Character para criar a ficha dele."
        : "Você acessa apenas os seus tokens."}</p>`;
  } else {
    const ficha = fichaDoToken(token);
    if (!ficha) {
      corpo = desenharCriacao(token);
    } else {
      const recursos = recursosDoToken(token) ?? { ...PADRAO };
      const editavel = podeEditar(recursos, quem)
        || podeAcessarFicha(token, recursos.donoId, quem);
      // Só a subguia visível é montada (leveza v0.10.0): montar as
      // quatro e esconder três era DOM e HTML jogados fora a cada
      // redesenho — colapsar/esconder não economiza se já montou.
      const conteudo = subguiaFicha === "jogo"
        ? `<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${ficha.exaustao}</span></div></div>
          ${talentosHtml(ficha, editavel)}`
        : subguiaFicha === "personagem"
        ? (quem.papel === "GM" ? `
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${!recursos.donoId ? "selected" : ""}>Mestre</option>
            ${jogadores.filter((j) => j.role !== "GM").map((j) =>
              `<option value="${j.id}" ${recursos.donoId === j.id ? "selected" : ""}>${escapar(j.name)}</option>`).join("")}
          </select>` : "") +
          (["ancestralidade", "origem", "profissao"] as const).map((id) => {
          const opcoes = id === "ancestralidade" ? ANCESTRALIDADES
            : id === "origem" ? ORIGENS : PROFISSOES;
          const valor = ficha[id];
          const ehCustom = identidadeEditando === id
            || !(opcoes as readonly string[]).includes(valor);
          const rotulo = id === "ancestralidade" ? "Ancestralidade"
            : id === "origem" ? "Origem" : "Profissão";
          // Caixa de RP abaixo de cada característica (exceto dono).
          return seletorIdentidade(`ficha-${id}`, rotulo,
            opcoes, ehCustom ? "Personalizada…" : valor, ehCustom ? valor : "")
            + `<textarea class="ficha-campo rp" data-rp="${id}"
              placeholder="RP — como ${rotulo.toLowerCase()} aparece no personagem"
              ${editavel ? "" : "disabled"}>${escapar(ficha.rp[id])}</textarea>`;
        }).join("")
        : subguiaFicha === "itens"
        ? itensHtml(ficha, editavel)
        : notasHtml(ficha, editavel);
      corpo = `
      <div class="ficha-cabecalho">
        ${retratoGrande(token, token.name || "Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${escapar(token.name || "")}"
            ${editavel ? "" : "disabled"} aria-label="Nome" />
          <span class="sub">${escapar(ficha.ancestralidade)} · ${escapar(ficha.origem)} · ${escapar(ficha.profissao)}</span>
          <span class="sub">${ficha.tipo === "jogador" ? "Jogador"
            : `Ameaça · ${ROTULO_CATEGORIA[ficha.categoria ?? "comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${ficha.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${editavel ? "" : "disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${ficha.xp}/10</span>
            <button data-xp-mais ${editavel ? "" : "disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${recursosFichaHtml(token.id, recursos, editavel)}
      <div class="ficha-atributos">${ATRIBUTOS.map((a) => `
        <button class="ficha-atributo ${rolagemAtributo?.tokenId === token.id
            && rolagemAtributo.atributo === a ? "sel" : ""}"
          data-atributo-rolar="${a}" ${editavel ? "" : "disabled"}
          title="Rolar ${a} pelo Dice+ (pergunta o conjunto, padrão ${CONJUNTO_PADRAO})"
          aria-label="Rolar ${a} ${ficha.atributos[a] > 0 ? "+" : ""}${ficha.atributos[a]} pelo Dice+">
        <span>${a} 🎲</span>
        <b>${ficha.atributos[a] > 0 ? "+" : ""}${ficha.atributos[a]}</b>
        <small>CD ${cdAtributo(ficha.atributos[a])}</small></button>`).join("")}
        ${rolagemAtributo?.tokenId === token.id
          ? perguntaRolagemHtml(ficha, rolagemAtributo) : ""}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${ficha.exaustao > 0
          ? `−${ficha.exaustao} degrau${ficha.exaustao > 1 ? "s" : ""} em todos os testes`
          : "sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${editavel ? "" : "disabled"}>−</button>
          <b>${ficha.exaustao}</b>
          <button data-exaustao-mais ${editavel ? "" : "disabled"}>+</button>
        </span></div>
      ${podeSubirNivel(ficha) && editavel ? subidaHtml(token, ficha) : ""}
      <div class="subguias">${([["jogo", "Jogo"], ["personagem", "Personagem"],
        ["itens", "Itens"], ["notas", "Notas"]] as const).map(([id, nome]) =>
        `<button data-subguia="${id}" class="${subguiaFicha === id ? "on" : ""}">${nome}</button>`).join("")}
      </div>
      ${conteudo}`;
    }
  }
  const html = `<div class="ficha">${seletor}${corpo}
    ${mensagemFicha && token && fichaDoToken(token)
      ? `<div class="mensagem">${escapar(mensagemFicha)}</div>` : ""}</div>`;
  if (html === ultimoHtmlFicha) return;
  ultimoHtmlFicha = html;
  const rolagem = secao.scrollTop;
  secao.innerHTML = html;
  secao.scrollTop = rolagem;
  ligarFicha(tokens, quem);
}

function redesenharFichaForcado(ignorarFoco = false) {
  ultimoHtmlFicha = "";
  if (ignorarFoco) ignorarFocoFichaUmaVez = true;
  desenhar();
}

function ligarFicha(tokens: Map<string, Item>, quem: Quem) {
  const secao = containerGuia("ficha");
  const on = (seletor: string, fn: (el: HTMLElement) => void) =>
    secao.querySelectorAll<HTMLElement>(seletor)
      .forEach((el) => el.addEventListener("click", () => fn(el)));
  const token = tokenFichaId ? tokens.get(tokenFichaId) : undefined;

  secao.querySelector<HTMLSelectElement>("#ficha-token")
    ?.addEventListener("change", (e) => {
      tokenFichaId = (e.target as HTMLSelectElement).value;
      criacao = null; subida = null; mensagemFicha = "";
      rolagemAtributo = null;
      redesenharFichaForcado(true);
    });
  if (!token) return;
  const tokenId = token.id;
  // Token já desenhado, com tipo estreitado para as closures da
  // rolagem (v0.11.2: confirmar não relê a cena).
  const tokenDesenhado: Item = token;

  const salvarFicha = async (
    mutacao: (f: Ficha, r: Recursos) =>
      { ficha: Ficha; recursos?: Recursos; nome?: string } | null,
    falha = "Só o dono do token ou o mestre edita esta ficha.",
  ) => {
    const ok = await editarFichaToken(tokenId,
      (f, r) => (f ? mutacao(f, r) : null), quem).catch(() => false);
    mensagemFicha = ok ? "" : falha;
    redesenharFichaForcado();
  };
  const salvarRecurso = async (mutacao: (r: Recursos) => Recursos) => {
    const ok = await editarRecursosToken(tokenId, mutacao, quem).catch(() => false);
    mensagemFicha = ok ? "" : "Só o dono do token ou o mestre edita estes recursos.";
    redesenharFichaForcado();
  };

  /* Criação */
  on("[data-criacao-tipo]", (el) => {
    if (!criacao) return;
    criacao.tipo = el.dataset.criacaoTipo as TipoFicha;
    if (criacao.tipo === "jogador") criacao.nivel = 1;
    redesenharFichaForcado();
  });
  on("[data-criacao-categoria]", (el) => {
    if (criacao) criacao.categoria = el.dataset.criacaoCategoria as CategoriaAmeaca;
    redesenharFichaForcado();
  });
  secao.querySelector<HTMLInputElement>("#criacao-nivel")
    ?.addEventListener("change", (e) => {
      if (criacao) criacao.nivel = Math.max(1, Math.min(12,
        Math.round(Number((e.target as HTMLInputElement).value)) || 1));
      redesenharFichaForcado();
    });
  secao.querySelectorAll<HTMLSelectElement>("[data-identidade]").forEach((sel) =>
    sel.addEventListener("change", () => {
      const id = sel.dataset.identidade!;
      if (id.startsWith("ficha-")) {
        const campo = id.slice(6) as "ancestralidade" | "origem" | "profissao";
        if (sel.value !== "Personalizada…") {
          identidadeEditando = null;
          salvarFicha((f) => ({ ficha: { ...f, [campo]: sel.value } }));
        } else {
          identidadeEditando = campo;
          focarCustomPendente = id;
          redesenharFichaForcado(true);
        }
        return;
      }
      if (criacao) {
        criacao[id as "ancestralidade"] = sel.value;
        if (sel.value === "Personalizada…") focarCustomPendente = id;
        redesenharFichaForcado(true);
      }
    }));
  // Nome personalizado da criação: atualiza ao digitar (sem redesenhar,
  // para não perder o foco) e libera o Continuar assim que houver nome.
  secao.querySelectorAll<HTMLInputElement>("[data-identidade-custom]").forEach((input) => {
    if (focarCustomPendente === input.dataset.identidadeCustom) {
      focarCustomPendente = null;
      input.focus();
      input.select();
    }
    input.addEventListener("input", () => {
      const id = input.dataset.identidadeCustom!;
      if (id.startsWith("ficha-") || !criacao) return;
      criacao[`${id}Custom` as "ancestralidadeCustom"] = input.value;
      const avancar = secao.querySelector<HTMLButtonElement>(
        "[data-criacao-avancar]");
      if (avancar) avancar.disabled = !identidadeCriacaoOk(criacao);
    });
    input.addEventListener("change", () => {
      const id = input.dataset.identidadeCustom!;
      if (id.startsWith("ficha-")) {
        const campo = id.slice(6) as "ancestralidade" | "origem" | "profissao";
        if (input.value.trim()) {
          identidadeEditando = null;
          salvarFicha((f) => ({ ficha: { ...f, [campo]: input.value.trim() } }));
        }
        return;
      }
      if (criacao) {
        criacao[`${id}Custom` as "ancestralidadeCustom"] = input.value;
      }
    });
  });
  secao.querySelector<HTMLSelectElement>("#criacao-kit")
    ?.addEventListener("change", (e) => {
      if (criacao) criacao.kit = Number((e.target as HTMLSelectElement).value);
    });
  on("[data-atributo-mais]", (el) => {
    if (criacao) criacao.atributos[el.dataset.atributoMais as Atributo] += 1;
    redesenharFichaForcado();
  });
  on("[data-atributo-menos]", (el) => {
    if (criacao) criacao.atributos[el.dataset.atributoMenos as Atributo] -= 1;
    redesenharFichaForcado();
  });
  on("[data-evolucao-pv]", () => { if (criacao) criacao.pontosPv += 1; redesenharFichaForcado(); });
  on("[data-evolucao-pm]", () => { if (criacao) criacao.pontosPm += 1; redesenharFichaForcado(); });
  on("[data-evolucao-pv-menos]", () => { if (criacao) criacao.pontosPv -= 1; redesenharFichaForcado(); });
  on("[data-evolucao-pm-menos]", () => { if (criacao) criacao.pontosPm -= 1; redesenharFichaForcado(); });
  on("[data-evolucao-atributo]", (el) => {
    if (criacao) criacao.atributosPares[el.dataset.evolucaoAtributo as Atributo] += 1;
    redesenharFichaForcado();
  });
  on("[data-evolucao-refazer]", () => {
    if (criacao) {
      criacao.pontosPv = 0; criacao.pontosPm = 0;
      criacao.atributosPares = { FOR: 0, DES: 0, INT: 0, VON: 0 };
    }
    redesenharFichaForcado();
  });
  on("[data-criacao-voltar]", () => {
    if (criacao) criacao.passo -= 1;
    redesenharFichaForcado();
  });
  on("[data-criacao-avancar]", () => {
    if (criacao) criacao.passo += 1;
    mensagemFicha = "";
    redesenharFichaForcado();
  });
  on("[data-criacao-criar]", async () => {
    if (!criacao) return;
    const c = criacao;
    const escolhas = escolhasDaCriacao(c);
    const ok = await editarFichaToken(tokenId, (existente, recursos) => {
      if (existente) return null;
      const donoId = recursos.donoId
        ?? (quem.papel === "PLAYER" ? quem.id : null);
      return {
        ficha: fichaDaCriacao(escolhas),
        recursos: recursosDaCriacao(escolhas, bonusParDaCriacao(c), donoId),
      };
    }, quem).catch(() => false);
    mensagemFicha = ok ? "" : "Não deu para criar: a ficha já existe ou sem permissão.";
    if (ok) criacao = null;
    redesenharFichaForcado();
  });

  /* Ficha pronta */
  on("[data-subguia]", (el) => {
    subguiaFicha = el.dataset.subguia as typeof subguiaFicha;
    redesenharFichaForcado();
  });
  secao.querySelector<HTMLSelectElement>("#ficha-dono")
    ?.addEventListener("change", (e) => {
      const donoId = (e.target as HTMLSelectElement).value || null;
      salvarFicha((f, r) => ({ ficha: f, recursos: { ...r, donoId } }));
    });
  secao.querySelector<HTMLInputElement>("#ficha-nome")
    ?.addEventListener("change", (e) => {
      const nome = (e.target as HTMLInputElement).value;
      salvarFicha((f) => ({ ficha: f, nome }));
    });
  on("[data-xp-mais]", () => salvarFicha((f) => ({ ficha: { ...f, xp: f.xp + 1 } })));
  on("[data-xp-menos]", () =>
    salvarFicha((f) => ({ ficha: { ...f, xp: Math.max(0, f.xp - 1) } })));
  on("[data-exaustao-mais]", () =>
    salvarFicha((f) => ({ ficha: { ...f, exaustao: f.exaustao + 1 } })));
  on("[data-exaustao-menos]", () =>
    salvarFicha((f) => ({ ficha: { ...f, exaustao: Math.max(0, f.exaustao - 1) } })));
  on("[data-ficha-passo]", (el) => {
    const [, recurso, delta] = el.dataset.fichaPasso!.split(":");
    salvarRecurso((r) => ajustar(r, recurso as Recurso, Number(delta)));
  });
  on("[data-ficha-pip]", (el) => {
    const [, recurso, indice] = el.dataset.fichaPip!.split(":");
    salvarRecurso((r) => clicarPip(r, recurso as "pa" | "par", Number(indice)));
  });
  secao.querySelectorAll<HTMLInputElement>("[data-ficha-valor]").forEach((input) => {
    let confirmado = false;
    const confirmar = () => {
      if (confirmado) return;
      confirmado = true;
      const [, recurso] = input.dataset.fichaValor!.split(":");
      const entrada = input.value;
      input.blur();
      salvarRecurso((r) => aplicarEntrada(r, recurso as Recurso, entrada) ?? r);
    };
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); confirmar(); }
      if (e.key === "Escape") { confirmado = true; input.blur(); redesenharFichaForcado(); }
    });
    input.addEventListener("blur", confirmar);
  });

  /* Talentos: nome + texto editáveis, +, mover, excluir — e mostrar
   * no token (💬): balão de texto sobre o token vinculado (some
   * sozinho) + registro no log, mesmo fora de combate. Ameaça ou
   * token oculto: balão oculto e entrada só-do-mestre no log, para
   * nome/texto não vazarem para jogadores. Editar continua nos
   * campos; mostrar é botão próprio e não rouba o clique da edição. */
  on("[data-talento-mostrar]", async (el) => {
    const i = Number(el.dataset.talentoMostrar);
    const tokensAgora = await tokensDaCena();
    const tokenAgora = tokensAgora.get(tokenId);
    const fichaAgora = fichaDoToken(tokenAgora);
    const talento = fichaAgora?.talentos[i];
    if (!tokenAgora || !fichaAgora || !talento) return;
    if (!podeAcessarFicha(tokenAgora, donoIdDoToken(tokenAgora), quem)) {
      mensagemFicha = "Você não acessa esta ficha.";
      redesenharFichaForcado();
      return;
    }
    // Nome/texto dos campos como estão AGORA: preencher e clicar
    // 💬 sem sair do campo mostra o texto novo, sem esperar o
    // salvar do blur (v0.10.1).
    const nomeCampo = secao.querySelector<HTMLInputElement>(
      `[data-talento-nome="${i}"]`)?.value;
    const textoCampo = secao.querySelector<HTMLTextAreaElement>(
      `[data-talento-texto="${i}"]`)?.value;
    const nome = (nomeCampo ?? talento.nome).trim();
    const texto = textoCampo ?? talento.texto;
    const titulo = nome || "Talento";
    await OBR.broadcast.sendMessage(CANAL_UI, {
      tipo: "talento-balao", tokenId, titulo, texto,
    }, { destination: "LOCAL" }).catch(() => undefined);
    const soMestre = !tokenAgora.visible || fichaAgora.tipo === "ameaca";
    const entrada = `${tokenAgora.name || "Token"} mostrou o talento `
      + `“${titulo}”${texto.trim() ? `: ${texto.trim()}` : ""}`;
    await atualizarCombate((atual) => registrarLog(atual, entrada, soMestre))
      .catch(() => null);
  });
  const mutarTalentos = (fn: (t: Ficha["talentos"]) => Ficha["talentos"]) =>
    salvarFicha((f) => ({ ficha: { ...f, talentos: fn([...f.talentos]) } }));
  on("[data-talento-mais]", () =>
    mutarTalentos((t) => [...t, { id: novoId("talento"), nome: "", texto: "" }]));
  on("[data-talento-excluir]", (el) =>
    mutarTalentos((t) => t.filter((_, i) => i !== Number(el.dataset.talentoExcluir))));
  on("[data-talento-cima]", (el) => mutarTalentos((t) => {
    const i = Number(el.dataset.talentoCima);
    [t[i - 1], t[i]] = [t[i], t[i - 1]];
    return t;
  }));
  on("[data-talento-baixo]", (el) => mutarTalentos((t) => {
    const i = Number(el.dataset.talentoBaixo);
    [t[i + 1], t[i]] = [t[i], t[i + 1]];
    return t;
  }));
  // 💬 acende assim que houver nome ou texto digitado (evento
  // input), sem exigir clicar fora para salvar primeiro.
  const atualizarBotaoMostrar = (i: number) => {
    const botao = secao.querySelector<HTMLButtonElement>(
      `[data-talento-mostrar="${i}"]`);
    if (!botao) return;
    const nome = secao.querySelector<HTMLInputElement>(
      `[data-talento-nome="${i}"]`)?.value ?? "";
    const texto = secao.querySelector<HTMLTextAreaElement>(
      `[data-talento-texto="${i}"]`)?.value ?? "";
    botao.disabled = !(nome.trim() || texto.trim());
  };
  secao.querySelectorAll<HTMLInputElement>("[data-talento-nome]").forEach((input) => {
    input.addEventListener("input",
      () => atualizarBotaoMostrar(Number(input.dataset.talentoNome)));
    input.addEventListener("change", () => mutarTalentos((t) => {
      const i = Number(input.dataset.talentoNome);
      t[i] = { ...t[i], nome: input.value };
      return t;
    }));
  });
  secao.querySelectorAll<HTMLTextAreaElement>("[data-talento-texto]").forEach((area) => {
    area.addEventListener("input",
      () => atualizarBotaoMostrar(Number(area.dataset.talentoTexto)));
    area.addEventListener("change", () => mutarTalentos((t) => {
      const i = Number(area.dataset.talentoTexto);
      t[i] = { ...t[i], texto: area.value };
      return t;
    }));
  });

  /* RP abaixo de cada característica (Personagem) */
  secao.querySelectorAll<HTMLTextAreaElement>("[data-rp]").forEach((area) =>
    area.addEventListener("change", () => salvarFicha((f) => ({
      ficha: { ...f, rp: { ...f.rp,
        [area.dataset.rp as "ancestralidade"]: area.value } },
    }))));

  /* Itens */
  on("[data-equip-mais]", () => salvarFicha((f) => ({
    ficha: { ...f, equipamentos: [...f.equipamentos,
      { id: novoId("equipamento"), nome: "Novo equipamento", descricao: "" }] },
  })));
  on("[data-equip-excluir]", (el) => salvarFicha((f) => ({
    ficha: { ...f, equipamentos: f.equipamentos
      .filter((_, i) => i !== Number(el.dataset.equipExcluir)) },
  })));
  secao.querySelectorAll<HTMLInputElement>("[data-equip-nome]").forEach((input) =>
    input.addEventListener("change", () => salvarFicha((f) => {
      const equipamentos = [...f.equipamentos];
      const i = Number(input.dataset.equipNome);
      equipamentos[i] = { ...equipamentos[i], nome: input.value };
      return { ficha: { ...f, equipamentos } };
    })));
  secao.querySelectorAll<HTMLTextAreaElement>("[data-equip-descricao]").forEach((area) =>
    area.addEventListener("change", () => salvarFicha((f) => {
      const equipamentos = [...f.equipamentos];
      const i = Number(area.dataset.equipDescricao);
      equipamentos[i] = { ...equipamentos[i], descricao: area.value };
      return { ficha: { ...f, equipamentos } };
    })));
  secao.querySelectorAll<HTMLSelectElement>("[data-riqueza]").forEach((sel) =>
    sel.addEventListener("change", () => salvarFicha((f) => ({
      ficha: { ...f, riquezas: { ...f.riquezas,
        [Number(sel.dataset.riqueza)]: sel.value as DadoRiqueza } },
    }))));
  /* Notas: + cria novas, como talentos (título/texto, mover, excluir) */
  const mutarNotas = (fn: (n: Ficha["notas"]) => Ficha["notas"]) =>
    salvarFicha((f) => ({ ficha: { ...f, notas: fn([...f.notas]) } }));
  on("[data-nota-mais]", () =>
    mutarNotas((n) => [...n, { id: novoId("nota"), titulo: "", texto: "" }]));
  on("[data-nota-excluir]", (el) =>
    mutarNotas((n) => n.filter((_, i) => i !== Number(el.dataset.notaExcluir))));
  on("[data-nota-cima]", (el) => mutarNotas((n) => {
    const i = Number(el.dataset.notaCima);
    [n[i - 1], n[i]] = [n[i], n[i - 1]];
    return n;
  }));
  on("[data-nota-baixo]", (el) => mutarNotas((n) => {
    const i = Number(el.dataset.notaBaixo);
    [n[i + 1], n[i]] = [n[i], n[i + 1]];
    return n;
  }));
  secao.querySelectorAll<HTMLInputElement>("[data-nota-titulo]").forEach((input) =>
    input.addEventListener("change", () => mutarNotas((n) => {
      const i = Number(input.dataset.notaTitulo);
      n[i] = { ...n[i], titulo: input.value };
      return n;
    })));
  secao.querySelectorAll<HTMLTextAreaElement>("[data-nota-texto]").forEach((area) =>
    area.addEventListener("change", () => mutarNotas((n) => {
      const i = Number(area.dataset.notaTexto);
      n[i] = { ...n[i], texto: area.value };
      return n;
    })));

  /* Rolagem de atributo pelo Dice+ — única rolagem da ficha por
   * ora (Dice+ é suporte interno para macros futuras, sem barra
   * própria). Clicar no atributo pergunta o conjunto (padrão
   * 2d8, editável) colado à linha de atributos; confirmar rola
   * conjunto + valor do atributo, mostra o resultado junto ao
   * atributo e registra no log. Ameaça/oculto: gm_only e log
   * só-do-mestre, sem vazar nome/resultado. Cancelar volta sem
   * rolar. Edição de atributo (+/− da criação/subida) é outro
   * caminho e não conflita com este clique. */
  on("[data-atributo-rolar]", (el) => {
    const atributo = el.dataset.atributoRolar as Atributo;
    if (rolagemAtributo?.rolando) return;
    // Pré-aquecer já no clique (v0.11.2): a checagem "pronto?" do
    // Dice+ e o nome do jogador resolvem enquanto o usuário lê/
    // edita o conjunto — confirmar não espera nenhuma das duas.
    clienteDice.preAquecer();
    nomeJogadorAtual();
    if (rolagemAtributo?.tokenId === tokenId
        && rolagemAtributo.atributo === atributo) {
      rolagemAtributo = null; // clicar de novo fecha a pergunta
    } else {
      rolagemAtributo = { tokenId, atributo,
        conjunto: CONJUNTO_PADRAO, resultado: "", rolando: false };
      focarConjuntoPendente = true;
    }
    aplicarPerguntaRolagemNoDom();
  });

  /**
   * Abrir/fechar/trocar a pergunta mexendo só nesse nó (v0.11.2):
   * redesenhar a ficha inteira (5 leituras do SDK + innerHTML +
   * religar tudo) para mostrar um campinho disputava a thread com
   * o clique. O HTML guardado é sincronizado na string, então o
   * próximo desenho idêntico continua ignorado e foco/estado da
   * ficha não são tocados. Sem o nó esperado, volta ao redesenho.
   */
  function aplicarPerguntaRolagemNoDom() {
    const atributosEl = secao.querySelector(".ficha-atributos");
    const fichaAtual = fichaDoToken(tokenDesenhado);
    if (!atributosEl || !fichaAtual) {
      redesenharFichaForcado(true);
      return;
    }
    atributosEl.querySelector(".rolagem-atributo")?.remove();
    secao.querySelectorAll<HTMLElement>("[data-atributo-rolar]")
      .forEach((b) => b.classList.toggle("sel",
        rolagemAtributo?.atributo === b.dataset.atributoRolar));
    const segmento = rolagemAtributo
      ? perguntaRolagemHtml(fichaAtual, rolagemAtributo) : "";
    if (segmento) atributosEl.insertAdjacentHTML("beforeend", segmento);
    ultimoHtmlFicha = sincronizarPerguntaRolagem(
      ultimoHtmlFicha, rolagemAtributo?.atributo ?? null, segmento);
    if (segmento) ligarPerguntaRolagem();
    pedirAlturaDoConteudo();
  }

  /** Ouvintes da pergunta (confirmar/cancelar/campo). Ligados uma
   *  vez por nó criado — pelo desenho ou pela abertura no DOM. */
  function ligarPerguntaRolagem() {
    const campoConjunto = secao.querySelector<HTMLInputElement>(
      "#conjunto-atributo");
    if (campoConjunto && focarConjuntoPendente) {
      focarConjuntoPendente = false;
      campoConjunto.focus();
      campoConjunto.select();
    }
    campoConjunto?.addEventListener("input", () => {
      if (rolagemAtributo) rolagemAtributo.conjunto = campoConjunto.value;
    });
    secao.querySelector("[data-atributo-cancelar]")
      ?.addEventListener("click", () => {
        if (rolagemAtributo?.rolando) return;
        rolagemAtributo = null;
        aplicarPerguntaRolagemNoDom();
      });
    const rolarAtributo = async () => {
      const atual = rolagemAtributo;
      if (!atual || atual.tokenId !== tokenId || atual.rolando) return;
      atual.conjunto = campoConjunto?.value ?? atual.conjunto;
      if (!montarNotacaoAtributo(atual.conjunto, 0)) {
        atual.resultado = `Escreva o conjunto, ex.: ${CONJUNTO_PADRAO}.`;
        redesenharFichaForcado(true);
        return;
      }
      atual.rolando = true;
      atual.resultado = "";
      // "Rolando…" só no botão existente (v0.11.2): nenhum
      // redesenho completo disputando a thread antes do pedido.
      const botaoConfirmar = secao.querySelector<HTMLButtonElement>(
        "[data-atributo-confirmar]");
      if (botaoConfirmar) {
        botaoConfirmar.disabled = true;
        botaoConfirmar.textContent = "Rolando…";
      }
      if (campoConjunto) campoConjunto.disabled = true;
      const botaoCancelar = secao.querySelector<HTMLButtonElement>(
        "[data-atributo-cancelar]");
      if (botaoCancelar) botaoCancelar.disabled = true;
      let mostrouResultado = false;
      try {
        // Token/ficha já desenhados (v0.11.2): reler todos os
        // tokens da cena e o nome do jogador eram duas esperas em
        // fila antes do pedido. O valor rolado é o que a ficha
        // mostra; edição de outro cliente redesenha a ficha aberta
        // (impressão digital) e troca esta closure.
        const fichaAgora = fichaDoToken(tokenDesenhado);
        if (!fichaAgora) {
          throw new Error("ficha sumiu");
        }
        if (!podeAcessarFicha(tokenDesenhado, donoIdDoToken(tokenDesenhado), quem)) {
          atual.resultado = "Você não acessa esta ficha.";
          return;
        }
        const valor = fichaAgora.atributos[atual.atributo];
        const notacao = montarNotacaoAtributo(atual.conjunto, valor)!;
        const soMestre = !tokenDesenhado.visible || fichaAgora.tipo === "ameaca";
        const resultado = await clienteDice.rolar({
          playerId: quem.id,
          playerName: nomeJogadorAtual(),
          diceNotation: notacao,
          rollTarget: soMestre ? "gm_only" : "everyone",
        });
        atual.resultado = `🎲 ${atual.atributo} ${notacao} = ${resultado.total}`
          + (resultado.resumo ? ` (${resultado.resumo})` : "");
        const entrada = `${tokenDesenhado.name || "Token"} rolou ${atual.atributo}: `
          + `${notacao} = ${resultado.total}`
          + (resultado.resumo ? ` (${resultado.resumo})` : "");
        // Resultado antes do log (v0.11.2): a escrita é disparada
        // já, mas a exibição não espera ela — uma entrada só,
        // gravada uma vez pela fila de escrita do combate.
        void atualizarCombate((c) => registrarLog(c, entrada, soMestre))
          .catch(() => null);
        atual.rolando = false;
        mostrouResultado = true;
        if (rolagemAtributo === atual) redesenharFichaForcado(true);
      } catch (erro) {
        atual.resultado = erro instanceof ErroDicePlus
          ? erro.message
          : "Não deu para rolar pelo Dice+ agora.";
      } finally {
        atual.rolando = false;
        if (!mostrouResultado && rolagemAtributo === atual) {
          redesenharFichaForcado(true);
        }
      }
    };
    secao.querySelector("[data-atributo-confirmar]")
      ?.addEventListener("click", () => { void rolarAtributo(); });
    campoConjunto?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); void rolarAtributo(); }
      if (e.key === "Escape") {
        e.preventDefault();
        if (!rolagemAtributo?.rolando) {
          rolagemAtributo = null;
          aplicarPerguntaRolagemNoDom();
        }
      }
    });
  }
  ligarPerguntaRolagem();

  /* Subida de N (só com 10 XP) */
  on("[data-subida-pv]", () => { if (subida) subida.pontosPv += 1; redesenharFichaForcado(); });
  on("[data-subida-pm]", () => { if (subida) subida.pontosPm += 1; redesenharFichaForcado(); });
  on("[data-subida-pv-menos]", () => { if (subida) subida.pontosPv -= 1; redesenharFichaForcado(); });
  on("[data-subida-pm-menos]", () => { if (subida) subida.pontosPm -= 1; redesenharFichaForcado(); });
  on("[data-subida-atributo]", (el) => {
    if (subida) subida.atributo = el.dataset.subidaAtributo as Atributo;
    redesenharFichaForcado();
  });
  secao.querySelector<HTMLInputElement>("#subida-talento-nome")
    ?.addEventListener("input", (e) => {
      if (subida) subida.talentoNome = (e.target as HTMLInputElement).value;
    });
  secao.querySelector<HTMLTextAreaElement>("#subida-talento-texto")
    ?.addEventListener("input", (e) => {
      if (subida) subida.talentoTexto = (e.target as HTMLTextAreaElement).value;
    });
  on("[data-subida-depois]", () => { subida = null; redesenharFichaForcado(); });
  on("[data-subida-aplicar]", async () => {
    if (!subida) return;
    const s = subida;
    s.talentoNome = secao.querySelector<HTMLInputElement>("#subida-talento-nome")?.value ?? "";
    s.talentoTexto = secao.querySelector<HTMLTextAreaElement>("#subida-talento-texto")?.value ?? "";
    const ok = await editarFichaToken(tokenId, (f, r) =>
      f ? subirNivel(f, r, s) : null, quem).catch(() => false);
    mensagemFicha = ok ? "" : "Subida recusada: confira pontos e atributo.";
    if (ok) subida = null;
    redesenharFichaForcado();
  });
}

function desenharBastidores(
  tokens: Map<string, Item>, quem: Quem, combate: Combate,
  jogadores: { id: string; name: string }[],
) {
  const secao = containerGuia("bastidores");
  const acessiveis = tokensAcessiveis(tokens, quem);
  const nomes = new Map(jogadores.map((j) => [j.id, j.name]));
  const lista = acessiveis
    .filter((t) => (t.name || "").toLowerCase()
      .includes(buscaBastidores.trim().toLowerCase()))
    .map((t) => {
      const ficha = fichaDoToken(t);
      const recursos = recursosDoToken(t);
      const participante = participanteDe(combate, t.id);
      const dono = donoIdDoToken(t);
      return `<button class="bastidor-linha" data-bastidor-token="${t.id}">
        ${retrato(t, t.name || "Token")}
        <span class="bastidor-textos">
          <span class="nome">${escapar(t.name || "Token")}</span>
          <span class="sub">${ficha
            ? `${ficha.tipo === "jogador" ? "Jogador" : `Ameaça · ${ROTULO_CATEGORIA[ficha.categoria ?? "comum"]}`} · N ${ficha.nivel}`
            : "Sem ficha — clique para criar"}
          ${participante ? ` · ${rotuloGrupo(participante.grupo)}` : ""}
          ${dono ? ` · dono: ${escapar(nomes.get(dono) ?? "jogador")}` : " · dono: mestre"}
          ${t.visible ? "" : " · oculto"}</span>
          ${recursos ? `<span class="sub">PV ${recursos.pv}/${recursos.pvMax} · PM ${recursos.pm}/${recursos.pmMax} · PA ${recursos.pa}/${recursos.paMax} · PAr ${recursos.par}/${recursos.parMax}</span>` : ""}
        </span>
      </button>`;
    }).join("");
  const html = `<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      value="${escapar(buscaBastidores)}" autocomplete="off" />
    <p class="ficha-dica">${quem.papel === "GM"
      ? `${acessiveis.length} token(s) na cena. Clique para abrir a ficha.`
      : "Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${lista
      || `<p class="vazio grande">Nenhum token acessível.</p>`}</div>
  </div>`;
  if (html === ultimoHtmlBastidores) return;
  ultimoHtmlBastidores = html;
  const ativo = document.activeElement as HTMLElement | null;
  const listaExistente = secao.querySelector("#lista-bastidores");
  if (ativo && secao.contains(ativo) && ativo.id === "busca-bastidores"
      && listaExistente) {
    listaExistente.innerHTML = lista
      || `<p class="vazio grande">Nenhum token acessível.</p>`;
    ligarBastidores(secao);
    return;
  }
  const rolagem = secao.scrollTop;
  secao.innerHTML = html;
  secao.scrollTop = rolagem;
  secao.querySelector<HTMLInputElement>("#busca-bastidores")
    ?.addEventListener("input", (e) => {
      buscaBastidores = (e.target as HTMLInputElement).value;
      ultimoHtmlBastidores = "";
      // Redesenha só a lista, sem roubar o foco da busca.
      const listaEl = secao.querySelector("#lista-bastidores");
      if (listaEl) {
        desenharBastidores(tokens, quem, combate, jogadores);
      }
    });
  ligarBastidores(secao);
}

function ligarBastidores(secao: HTMLElement) {
  secao.querySelectorAll<HTMLButtonElement>("[data-bastidor-token]").forEach((b) =>
    b.addEventListener("click", () => {
      tokenFichaId = b.dataset.bastidorToken!;
      criacao = null; subida = null; mensagemFicha = "";
      guiaAtual = "ficha";
      mostrarGuia();
      ultimaAlturaPedida = 0;
      redesenharFichaForcado();
    }));
}

async function desenharUmaVez() {
  const minhaGeracao = ++geracaoDesenho;
  const htmlAntes = [ultimoHtmlPainel, ultimoHtmlFicha, ultimoHtmlBastidores];
  const rolagemAnterior = document.querySelector(".lista-combate")?.scrollTop ?? 0;
  const [combate, tokens, quem, selecao, jogadores] = await Promise.all([
    lerCombate(), tokensDaCena(), quemCacheado(), OBR.player.getSelection(),
    jogadoresAtuais(),
  ]);
  if (minhaGeracao !== geracaoDesenho) return;
  // Nome próprio da lista de jogadores já lida: alimenta o cache
  // da rolagem sem getName() no caminho crítico (v0.11.2).
  const eu = jogadores.find((j) => j.id === quem.id);
  if (eu?.name) nomeJogadorCache = eu.name;
  sincronizarSelo(combate);
  // Leveza (v0.10.0): só a guia visível é montada. Antes o HTML da
  // iniciativa era construído a cada redesenho mesmo com a ficha
  // aberta (e vice-versa via subguias) — esconder/colapsar não
  // economiza nada se o DOM já foi montado; não montar, sim.
  if (guiaAtual === "iniciativa") {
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
        "Encerrar: sair de combate e remover os chevrons, sem apagar recursos", "icone")}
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
      : `Grupo com a iniciativa escolhe — selecione um token com chevron.`}</p>` : ""}`;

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
  // Log fechado não monta entradas (leveza): <details> fechado
  // esconde do olho, mas o DOM já montado continua custando — e
  // entrada nova com log fechado mudaria o HTML e reconstruiria
  // os retratos à toa. Só logAberto decide (v0.11.1): com o log
  // aberto dentro das opções fechadas, as entradas já estão
  // montadas e abrir as opções não precisa redesenhar nada.
  const entradasLog = logAberto
    ? filtrarLogParaPapel(historicoRodadaAtual(combate, OBR.room.id)
      .filter((h) => !nomesOcultos.some((nome) => h.includes(nome))), quem.papel)
    : [];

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
          <ul class="log-lista">${segmentoEntradasLog(entradasLog.map(escapar))}</ul>
        </details>
        <p>Contadores (depuração): ${escapar(textoContadores())}</p>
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
  // (eventos repetidos, player.onChange) redesenhavam o painel inteiro e
  // recriavam os <img>. HTML idêntico não toca no DOM nem nos ouvintes.
  if (htmlPainel !== ultimoHtmlPainel) {
  ultimoHtmlPainel = htmlPainel;
  containerGuia("iniciativa").innerHTML = htmlPainel;

  const lista = document.querySelector(".lista-combate");
  // Só restaura se a lista recriada nasceu em 0 (v0.11.1): se o
  // usuário já rolou durante o desenho assíncrono, reaplicar a
  // posição capturada no início brigava com o gesto e a barra
  // parecia não descer até o fim.
  if (lista && lista.scrollTop === 0) lista.scrollTop = rolagemAnterior;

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
    if (!tokenId) { mensagem = "Selecione um token com chevron primeiro."; desenhar(); return; }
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
    // redesenho idêntico ao antigo seria ignorado por engano — mas
    // sincronizando a string (v0.11.1), não zerando: zerar forçava
    // reconstruir a lista e recriar os retratos no próximo desenho.
    ultimoHtmlPainel = sincronizarColapsoLista(ultimoHtmlPainel, listaColapsada);
    ultimaAlturaPedida = 0;
    pedirAlturaDoConteudo();
  });
  document.querySelector(".log-interno")?.addEventListener("toggle", async (e) => {
    logAberto = (e.target as HTMLDetailsElement).open;
    if (!logAberto) {
      // Fechado, o próximo desenho gera o placeholder: sincronizar
      // já, para ele não reconstruir a lista (retratos) à toa.
      ultimoHtmlPainel = sincronizarEntradasLog(
        ultimoHtmlPainel, segmentoEntradasLog([]));
      aoAlternarDetalhes(false);
      return;
    }
    aoAlternarDetalhes(true);
    // Abrir o log popula SÓ o nó da lista de entradas, com leitura
    // fresca (a closure do último desenho pode estar velha se só o
    // log mudou) — sem redesenhar a guia nem tocar nos retratos.
    // Se um desenho começou no meio, ele já gera as entradas.
    const geracao = geracaoDesenho;
    const fresco = await Promise.all([
      lerCombate(), tokensDaCena(), quemCacheado(),
    ]).catch(() => null);
    if (!fresco || geracao !== geracaoDesenho || !logAberto) return;
    const [combateAgora, tokensAgora, quemAgora] = fresco;
    const ocultosAgora = combateAgora.participantes
      .filter((p) => !podeVerParticipante(
        tokensAgora.get(p.tokenId)?.visible ?? true, quemAgora.papel))
      .map((p) => tokensAgora.get(p.tokenId)?.name)
      .filter((n): n is string => !!n);
    const entradasAgora = filtrarLogParaPapel(
      historicoRodadaAtual(combateAgora, OBR.room.id)
        .filter((h) => !ocultosAgora.some((nome) => h.includes(nome))),
      quemAgora.papel);
    const segmento = segmentoEntradasLog(entradasAgora.map(escapar));
    const logLista = document.querySelector(".log-lista");
    if (logLista) logLista.innerHTML = segmento;
    ultimoHtmlPainel = sincronizarEntradasLog(
      sincronizarOpenDetalhes(ultimoHtmlPainel, opcoesAbertas, logAberto),
      segmento);
    ultimaAlturaPedida = 0;
    pedirAlturaDoConteudo(true);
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
    aoAlternarDetalhes(opcoesAbertas);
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
  }
  if (guiaAtual === "ficha") desenharFicha(tokens, quem, selecao, jogadores);
  if (guiaAtual === "bastidores") desenharBastidores(tokens, quem, combate, jogadores);
  // Medir altura força layout (desliga overflow, mede, restaura —
  // com a rolagem guardada, v0.10.2): só quando o HTML da guia
  // mudou ou a guia trocou (leveza v0.11.0). Colapsar a lista e
  // trocar de guia pedem a medição direto, fora daqui.
  const htmlMudou = htmlAntes[0] !== ultimoHtmlPainel
    || htmlAntes[1] !== ultimoHtmlFicha
    || htmlAntes[2] !== ultimoHtmlBastidores;
  if (htmlMudou || guiaAtual !== ultimaGuiaMedida) {
    ultimaGuiaMedida = guiaAtual;
    pedirAlturaDoConteudo();
  }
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
async function desenharComRetentativa() {
  // Guarda também na execução: evento coalescido pode disparar
  // depois que o usuário começou a editar um número na linha.
  if (deveIgnorarRedesenho(editandoRecurso, document.activeElement?.tagName)
      && document.activeElement?.classList.contains("mini-valor")) return;
  try {
    await Promise.race([
      medirAsync("desenhos-painel", desenharUmaVez),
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

/**
 * Coalescência (leveza v0.11.0): clique/ação pede imediato (sem
 * atraso de resposta); evento do Owlbear pede com janela de 50 ms
 * para rajadas (itens+player+party+metadados juntos) virarem um
 * desenho só. Evento durante um desenho redesenha ao terminar —
 * nenhuma atualização se perde.
 */
const pedirDesenhoCoalescido = criarDesenhoCoalescido(
  desenharComRetentativa, 50);
function desenhar(imediato = true) {
  if (deveIgnorarRedesenho(editandoRecurso, document.activeElement?.tagName)
      && document.activeElement?.classList.contains("mini-valor")) return;
  pedirDesenhoCoalescido(imediato);
}

OBR.onReady(() => {
  exporContadoresConsole();
  // Guardas de impressão digital em todos os ouvintes (leveza
  // v0.11.0): antes player/party/metadados redesenhavam direto,
  // mesmo sem nada relevante ter mudado.
  // Duas impressões guardadas (v0.11.2): com histórico só importa
  // com o log visível (guia Iniciativa + log aberto); fora disso,
  // escrita só-de-log não redesenha ficha/bastidores. Guardar as
  // duas evita redesenho espúrio ao trocar de guia/abrir o log.
  let ultimaImpressaoMetadados = { comHistorico: "", semHistorico: "" };
  OBR.scene.onMetadataChange((metadados) => {
    const m = metadados as Record<string, unknown>;
    const comHistorico = impressaoMetadadosCena(m, CHAVE_INICIATIVA);
    const semHistorico = impressaoMetadadosCena(
      m, CHAVE_INICIATIVA, { incluirHistorico: false });
    const logVisivel = guiaAtual === "iniciativa" && logAberto;
    const mudou = logVisivel
      ? comHistorico !== ultimaImpressaoMetadados.comHistorico
      : semHistorico !== ultimaImpressaoMetadados.semHistorico;
    ultimaImpressaoMetadados = { comHistorico, semHistorico };
    if (mudou) desenhar(false);
  });
  let ultimaImpressaoItens = "";
  OBR.scene.items.onChange((itens) => {
    // Indicação, prop movido e texto de ficha editado não
    // redesenham o painel; a ficha ABERTA entra inteira na
    // impressão para edição de outro cliente aparecer nela.
    contar("eventos-itens");
    const impressao = medir("impressao-itens", () =>
      cacheImpressaoPainel.impressao(
        itens as unknown as Record<string, unknown>[], CHAVE_INDICADOR,
        { tokenFichaId: guiaAtual === "ficha" ? tokenFichaId : null }));
    if (impressao === ultimaImpressaoItens) return;
    ultimaImpressaoItens = impressao;
    desenhar(false);
  });
  let ultimaImpressaoJogador = "";
  OBR.player.onChange((jogador) => {
    quemCache = { id: jogador.id, papel: jogador.role };
    const impressao = impressaoJogador(jogador);
    if (impressao === ultimaImpressaoJogador) return;
    ultimaImpressaoJogador = impressao;
    desenhar(false);
  });
  let ultimaImpressaoGrupo = "";
  OBR.party.onChange((jogadores) => {
    jogadoresCache = jogadores.map(
      (j) => ({ id: j.id, name: j.name, role: j.role }));
    const impressao = impressaoGrupo(jogadores);
    if (impressao === ultimaImpressaoGrupo) return;
    ultimaImpressaoGrupo = impressao;
    desenhar(false);
  });
  OBR.scene.onReadyChange((pronta) => {
    if (pronta) { cacheImpressaoPainel.limpar(); desenhar(); }
  });
  desenhar();
});
