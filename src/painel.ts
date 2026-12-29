import OBR, { buildImage, isImage, type Item } from "@owlbear-rodeo/sdk";
import "./estilo.css";
import {
  CANAL_UI, CHAVE_FICHA, CHAVE_INDICADOR, CHAVE_INICIATIVA,
  CHAVE_RECURSOS,
} from "./constantes";
import {
  criarCacheImpressao, criarDesenhoCoalescido, impressaoGrupo,
  impressaoJogador, impressaoMetadadosCena,
} from "./reconciliacao";
import {
  PADRAO, ajustar, aplicarEntrada, clicarPip, deveIgnorarRedesenho, fracao,
  normalizar as normalizarRecursos,
  type Recursos, type Recurso,
} from "./recursos";
import {
  MAX_ENTRADAS_BIBLIOTECA, filtrarBiblioteca, gradeParaCenaAtual,
  gravarBibliotecaLocal, gravarResumoImportacao,
  lerArquivoBibliotecaDetalhado, lerBibliotecaLocal,
  lerResumoImportacao, mesclarBiblioteca, normalizarEntrada,
  podeVerEntrada, prepararInvocacao, tentarSalvarEntrada,
  serializarBiblioteca,
  type EntradaBiblioteca, type FiltroBiblioteca,
  type RecusadaIdentificada, type ResumoImportacaoBiblioteca,
} from "./biblioteca";
import {
  participanteDe, recursoCustoTeste, rotuloGrupo, type Combate,
} from "./iniciativa";
import {
  montarMenuRolagem, type MenuRolagem,
} from "./menu-rolagem";
import {
  donoIdDoToken, editarFichaToken,
  editarRecursosToken, fichaDoToken, lerCombate,
  quemAtual, recursosDoToken, tokensDaCena,
} from "./combate";
import {
  ANCESTRALIDADES, ATRIBUTOS, CATEGORIAS_RIQUEZA,
  DADOS_RIQUEZA, KITS_INICIAIS, ORIGENS, PROFISSOES, ROTULO_CATEGORIA,
  MAX_EQUIPAMENTOS, MAX_NOTAS, MAX_TALENTOS, MAX_TEXTO_CURTO,
  MAX_TEXTO_LONGO, atributoRestritoCriacao, atributosCriacaoValidos,
  atributosParesAte,
  aplicarCargaEfeito, cdAtributo, compactarFicha,
  criacaoPermitidaParaPapel, efeitoLiquidoTeste, fichaDaCriacao,
  nivelParAoSubir, novoId, podeAcessarFicha,
  podeSomarAtributoCriacao, podeSubirNivel, podeTirarAtributoCriacao,
  tokenDadosSeguindoSelecao, tokenFichaSeguindoSelecao,
  pontosEvolucaoCriacao, recursosDaCriacao, somaAtributos, subirNivel,
  talentosNoNivel,
  type Atributo, type Atributos, type CategoriaAmeaca, type DadoRiqueza,
  type Ficha, type TipoFicha,
} from "./ficha";
import {
  CORES_DEGRAU, CONJUNTO_PADRAO, DEGRAUS,
  ajustarModificador, clicarDadoSelecao, previaSelecao,
  selecaoDeDados,
} from "./rolador";
import {
  contar, exporContadoresConsole, medir, medirAsync,
} from "./contadores";
import { escaparHtml } from "./texto";
import {
  CASAS_PADRAO, EFEITO_SECUNDARIO_PADRAO, contaCasas, faixaDoNivel,
  fraseCasas, podeSalvarCasas, precoCasasEfeitoSecundario,
  nivelCondicao, rotuloAcaoCasas, rotuloDuracao, type CasasTalento,
} from "./talentos";
import {
  CATALOGO_CONDICOES, aplicarCondicaoManual, removerCondicao,
} from "./selos-condicoes";

/**
 * Painel do plugin (popover customizado hidePaper aberto pelo fundo
 * por último, com id rotativo, para ficar na frente das barrinhas do
 * token — a API não tem z-index, ver src/camada.ts).
 *
 * Guias Ficha | Bastidores | Dados. A iniciativa saiu do menu
 * em 0.0.20: vive na roda de bandeiras do centro superior
 * (src/bandeiras.ts), desconectada do painel; aqui ficou só o
 * cabeçalho das guias. Ficha e bastidores expandem o painel
 * para 400 px, Dados fica estreita (260 px). Cada guia vive num
 * container próprio que nunca é destruído ao trocar de guia — só
 * alterna visibilidade — então estado, rolagem e foco sobrevivem.
 * Token oculto não aparece para jogador; recurso de Ameaça também não.
 */

const app = document.getElementById("app")!;
/** Cache da impressão de itens deste contexto (varredura P1). */
const cacheImpressaoPainel = criarCacheImpressao();
document.body.classList.add("painel-plugin");

// Estado visual vem na URL quando o fundo reabre o popover (levantar
// camada, ficha do token selecionado): reabrir não pode perder
// guia nem token da ficha.
const parametrosPainel = new URLSearchParams(location.search);
type Guia = "ficha" | "bastidores" | "dados";
let guiaAtual: Guia = (["ficha", "bastidores", "dados"] as Guia[])
  .includes(parametrosPainel.get("guia") as Guia)
  ? parametrosPainel.get("guia") as Guia : "ficha";
let tokenFichaId: string | null = parametrosPainel.get("token") || null;

// Painel = popover nativo da ação (v0.16.3): host alterna no
// ícone. Guia/token vêm do fundo por broadcast ("painel-estado");
// ao carregar, pede o estado atual. O ouvinte só registra dentro
// do onReady (v0.16.4): broadcast.onMessage antes do pronto lança
// "Unable to send message: not ready" e matava o módulo antes da
// casca — painel preto/vazio no teste da v0.16.3.
const pedirEstadoPainel = () => {
  try {
    void OBR.broadcast.sendMessage(CANAL_UI,
      { tipo: "painel-pronto" }, { destination: "LOCAL" })
      .catch(() => undefined);
  } catch { /* SDK ainda não pronto */ }
};
// Click-away (v0.16.5): o painel foca a si mesmo ao abrir e
// avisa o fundo quando perde o foco (clique no mapa/outra
// interface) — a ação nativa não tem click-away próprio e
// clicar no mapa com seleção já vazia não gera evento nenhum.
// Seletores (arquivo/drive do Owlbear) tiram o foco sem ser
// clique fora: suprimidos por uma janela curta.
let suprimirBlurAte = 0;
const suprimirBlurPainel = () => { suprimirBlurAte = Date.now() + 3000; };
function focarPainel() {
  try { window.focus(); } catch { /* host decide */ }
  document.querySelector<HTMLElement>(".painel-shell")
    ?.focus({ preventScroll: true });
}
window.addEventListener("blur", () => {
  if (Date.now() < suprimirBlurAte) return;
  try {
    void OBR.broadcast.sendMessage(CANAL_UI,
      { tipo: "painel-perdeu-foco" }, { destination: "LOCAL" })
      .catch(() => undefined);
  } catch { /* SDK ainda não pronto */ }
});
function ouvirEstadoPainel() {
  OBR.broadcast.onMessage(CANAL_UI, (evento) => {
    const dados = evento.data as {
      tipo?: string; guia?: string; token?: string | null;
    } | null;
    if (dados?.tipo !== "painel-estado") return;
    if (dados.guia === "ficha" || dados.guia === "bastidores"
        || dados.guia === "dados") guiaAtual = dados.guia;
    if (typeof dados.token === "string" || dados.token === null) {
      tokenFichaId = dados.token;
    }
    mostrarGuia();
    ultimaAlturaPedida = 0;
    focarPainel();
    void desenhar();
  });
}

// Casca fixa: barra de guias + um container por guia. Render inicial
// imediato para o popover não nascer vazio (bug do teste v0.5.0).
app.innerHTML = `
<div class="painel-shell" tabindex="-1">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;
const containerGuia = (guia: Guia) =>
  document.getElementById(`guia-${guia}`)!;

function mostrarGuia() {
  app.querySelectorAll<HTMLButtonElement>("[data-guia]").forEach((b) => {
    const ativa = b.dataset.guia === guiaAtual;
    b.classList.toggle("ativa", ativa);
    b.setAttribute("aria-selected", String(ativa));
  });
  (["ficha", "bastidores", "dados"] as Guia[]).forEach((g) => {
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

let ultimaAlturaPedida = 0;
/** Guia do último aviso ao fundo (v0.13.5): guia mudou, avisa
 *  mesmo com altura igual — senão o fundo nunca aprende a nova
 *  guia e a largura fica presa na anterior (Dados 260 px). */
let ultimaGuiaAvisada: Guia | null = null;
/** Guia da última medição de altura (leveza v0.11.0). */
let ultimaGuiaMedida: Guia | null = null;
/**
 * Altura exata do conteúdo (sem espaço vazio) e largura da guia:
 * dados 260 px, ficha/bastidores expandem.
 * O fundo limita ao teto/à tela e redimensiona o mesmo popover.
 */
function pedirAlturaDoConteudo(rolarListaAoFim = false) {
  requestAnimationFrame(() => {
    const shell = document.querySelector<HTMLElement>(".painel-shell");
    if (!shell) return;
    const secao = containerGuia(guiaAtual);
    const guardar = [shell, secao].map((el) => el ? {
      height: el.style.height, flex: el.style.flex, overflowY: el.style.overflowY,
    } : null);
    // Medir desliga o overflow por um instante; sem guardar/restaurar,
    // o navegador zera o scrollTop e a lista salta para o topo (v0.10.2).
    const rolagemSecao = secao.scrollTop;
    shell.style.height = "auto";
    secao.style.height = "auto";
    secao.style.flex = "0 0 auto";
    secao.style.overflowY = "visible";
    const altura = Math.ceil(shell.offsetHeight) + 12;
    [shell, secao].forEach((el, i) => {
      const g = guardar[i];
      if (el && g) { el.style.height = g.height; el.style.flex = g.flex; el.style.overflowY = g.overflowY; }
    });
    secao.scrollTop = rolagemSecao;
    void rolarListaAoFim;
    if (Math.abs(altura - ultimaAlturaPedida) <= 2
        && guiaAtual === ultimaGuiaAvisada) return;
    ultimaAlturaPedida = altura;
    ultimaGuiaAvisada = guiaAtual;
    OBR.broadcast.sendMessage(CANAL_UI,
      { tipo: "painel-altura", altura, guia: guiaAtual, token: tokenFichaId,
        },
      { destination: "LOCAL" })
      .catch(() => undefined);
  });
}
let geracaoDesenho = 0;
const escapar = escaparHtml;

function retrato(token: Item | undefined, nome: string) {
  const url = token && token.type === "IMAGE"
    ? (token as Item & { image?: { url?: string } }).image?.url
    : undefined;
  // decoding async (v0.11.2): decodificar retrato na thread
  // principal disputava com a rolagem/animação.
  if (url) return `<img class="retrato" src="${escapar(url)}" alt="" loading="eager" decoding="async" />`;
  return `<span class="retrato retrato-letra">${escapar((nome || "?").slice(0, 1).toUpperCase())}</span>`;
}

/* ================= Etapa 3: Ficha e Bastidores ================= */

type Quem = { id: string; papel: "GM" | "PLAYER" };
let subguiaFicha: "jogo" | "personagem" | "itens" | "notas" = "jogo";
let mensagemFicha = "";
/** Construtor de casas aberto / rascunho acima do teto (não salva). */
const casasAbertas = new Set<string>();
const casasRascunho = new Map<string, CasasTalento>();
let buscaBastidores = "";
/** Editor de condições manuais aberto nos Bastidores > Tokens
 *  (um token por vez) e a escolha em curso, que sobrevive a
 *  redesenhos: condição do catálogo ou personalizada escrita
 *  e o nível numérico (+ e −, sem limite; Mestre 2026-12-29). */
let condicoesBastidorAbertoId: string | null = null;
let condicaoManualEscolha = CATALOGO_CONDICOES[0].id;
let condicaoManualNome = "";
let condicaoManualNivel = 1;
/** Bastidores (v0.14.0): subguias Tokens | Biblioteca. A lista
 *  da biblioteca só é lida/montada ao abrir a subguia dela
 *  (performance): `entradasBiblioteca` null = ainda não lida. */
let subguiaBastidores: "tokens" | "biblioteca" = "tokens";
let entradasBiblioteca: EntradaBiblioteca[] | null = null;
let buscaBiblioteca = "";
let filtroBiblioteca: FiltroBiblioteca = "tudo";
let mensagemBiblioteca = "";
let editandoBibliotecaId: string | null = null;
let apagandoBibliotecaId: string | null = null;
let salvarPendenteBiblioteca: EntradaBiblioteca | null = null;
/** Resumo persistente da última importação (undefined = ainda
 *  não lido do aparelho; null = nenhum/dispensado). */
let resumoImportacao: ResumoImportacaoBiblioteca | null | undefined;
let recusadasAbertas = false;
/**
 * Rolador nativo (v0.13.0): resultado nasce local e
 * pronto; os dados 3D rolam sobre a mesa (modal do fundo, física
 * leve própria). Rolagem pública é transmitida e os outros
 * clientes assistem na mesa mesmo com o painel fechado.
 * Ameaça/oculto nunca transmite — só quem rolou vê, log
 * só-do-mestre, sem espera de rede.
 */
/** Guia Dados: o MESMO menu completo do atributo clicado na
 *  ficha (Mestre, 2026-12-29), para o token da ficha — tipos
 *  Comum/Teste/Dano/Riqueza, atributo escolhido no Teste, CD
 *  editável, custo PA/PR — rolando direto da guia, com as
 *  automações do token (passagem ao esgotar, destino da
 *  iniciativa/Chefe, privacidade) revalidadas no fundo. Só sem
 *  nenhum token com ficha acessível cai na rolagem avulsa
 *  (só Comum, modificador +/−, popup livre).
 *  Estado sobrevive à troca de guia e a redesenhos; os dados
 *  vão na ordem dos cliques (fila do par). */
let dadosGuiaDados: number[] = [8, 8];
let modificadorGuiaDados = 0;
let ultimoHtmlDados = "";
let tokenDadosAtual: { id: string; nome: string } | null = null;
/** Menu embutido da guia Dados e a assinatura dos dados
 *  externos dele: redesenho sem mudança externa não remonta
 *  nem perde tipo/CD/conjunto escolhidos. */
let menuDados: MenuRolagem | null = null;
let menuDadosTokenId: string | null = null;
let menuDadosAssinatura = "";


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
  const lista = jogadores.map(
    (j) => ({ id: j.id, name: j.name, role: j.role }));
  // Falha/vazio não vira cache (revisão P2 27): próxima leitura tenta.
  if (lista.length) jogadoresCache = lista;
  return lista;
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
  /** Restrito indicado quando a ancestralidade é personalizada
   *  (v0.13.3): sem indicação a criação não avança. */
  atributoRestritoPersonalizado: Atributo | null;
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
  atributoRestritoPersonalizado: null,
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
 *  quando personalizada); vazio = ainda falta escrever o nome.
 *  Ancestralidade personalizada também precisa indicar o atributo
 *  restrito dela (v0.13.3). */
const identidadeCriacaoOk = (c: Criacao) =>
  (["ancestralidade", "origem", "profissao"] as const).every((id) =>
    nomeEscolhido(c[id], c[`${id}Custom`]) !== "")
  && restritoDaCriacao(c) !== undefined;

/** Restrito da criação em andamento: da lista, ou o indicado para
 *  a personalizada (`undefined` = ainda não indicado). */
const restritoDaCriacao = (c: Criacao) => atributoRestritoCriacao(
  c.ancestralidade, c.atributoRestritoPersonalizado,
  c.ancestralidade === "Personalizada…");

function tokensAcessiveis(tokens: Map<string, Item>, quem: Quem): Item[] {
  return [...tokens.values()]
    .filter((t) => t.layer === "CHARACTER")
    .filter((t) => podeAcessarFicha(
      t, donoIdDoToken(t), quem, fichaDoToken(t)?.tipo ?? null))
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
        maxlength="${MAX_TEXTO_CURTO}"
        placeholder="Escreva a sua opção" value="${escapar(custom)}" />` : ""}`;
}

function desenharCriacao(token: Item, quem: Quem) {
  if (!criacao || criacao.tokenId !== token.id) criacao = novaCriacao(token.id);
  const c = criacao;
  // Jogador só cria Jogador N1 (revisão P0 4): sem botão Ameaça,
  // e o estado é forçado mesmo se veio de uma abertura do mestre.
  if (quem.papel !== "GM" && (c.tipo !== "jogador" || c.nivel !== 1)) {
    c.tipo = "jogador"; c.nivel = 1; c.passo = Math.min(c.passo, 4);
  }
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
      ${quem.papel === "GM"
        ? `<button data-criacao-tipo="ameaca" class="${c.tipo === "ameaca" ? "sel" : ""}">Ameaça</button>`
        : ""}
    </div>
    ${quem.papel !== "GM"
      ? `<p class="ficha-dica">Ameaças são criadas pelo mestre.</p>` : ""}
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
    ${c.ancestralidade === "Personalizada…" ? `
    <label class="ficha-rotulo">Atributo restrito dela</label>
    <div class="escolha-4">${ATRIBUTOS.map((a) =>
      `<button data-criacao-restrito="${a}"
        class="${c.atributoRestritoPersonalizado === a ? "sel" : ""}">${a}</button>`).join("")}
    </div>
    <p class="ficha-dica">O restrito não recebe o ponto de ancestralidade
    na criação; só ponto de redistribuição. Ao evoluir, sem restrição.</p>` : ""}
    ${seletorIdentidade("origem", "Origem", ORIGENS, c.origem, c.origemCustom)}
    ${seletorIdentidade("profissao", "Profissão", PROFISSOES, c.profissao, c.profissaoCustom)}
    ${c.tipo === "jogador" ? `<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${KITS_INICIAIS.map((k, i) =>
      `<option value="${i}" ${c.kit === i ? "selected" : ""}>${escapar(k.rotulo)}</option>`).join("")}
    </select>` : ""}`;
  } else if (c.passo === 3) {
    const anc = nomeEscolhido(c.ancestralidade, c.ancestralidadeCustom);
    const restrito = restritoDaCriacao(c) ?? null;
    const restam = 1 - somaAtributos(c.atributos);
    corpo = `<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">1 ponto de ancestralidade${restrito ? `; ${restrito} é o restrito de ${escapar(anc)} e não recebe esse ponto — nele só entra redistribuição` : ""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${restam}</strong></p>
    <div class="ficha-atributos">${ATRIBUTOS.map((a) => `
      <div class="ficha-atributo"><span>${a}${a === restrito ? " · restrito" : ""}</span>
      <b>${c.atributos[a] > 0 ? "+" : ""}${c.atributos[a]}</b>
      <small>CD ${cdAtributo(c.atributos[a])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${a}" ${podeTirarAtributoCriacao(c.atributos, a) ? "" : "disabled"}>−</button>
        <button data-atributo-mais="${a}" ${podeSomarAtributoCriacao(c.atributos, a, restrito) ? "" : "disabled"}>+</button>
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
      <div>PR<b>${recursos.parMax}</b></div>
    </div>
    <p class="ficha-dica">${talentosNoNivel(c.tipo, c.categoria, c.nivel)} espaços de talento editáveis
    ${c.tipo === "jogador" ? `· kit: ${escapar(KITS_INICIAIS[c.kit].rotulo)} · Riqueza 2 (d4)` : ""}.</p>`;
  }
  const identidadeOk = identidadeCriacaoOk(c);
  const restritoCriacao = restritoDaCriacao(c);
  const atributosOk = restritoCriacao !== undefined
    && atributosCriacaoValidos(c.atributos, restritoCriacao);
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
    <span class="linha-pips">${pips("pa", r.pa, r.paMax, "PA")}${pips("par", r.par, r.parMax, "PR")}</span>
  </div>`;
}

/** Construtor de casas (v0.15.0): seletores na ordem da frase,
 *  N/teto/custo em linha discreta, selo só na construção.
 *  Acima do teto fica em rascunho vermelho e NÃO salva. */
/** Casas em edição: rascunho, salvas ou padrão — mesma base
 *  na tela, no Pronto e ao editar, para frase/seletores/conta
 *  nunca divergirem. (Chips legados removidos: o texto do
 *  talento não pré-preenche nem executa macro nenhum.) */
function casasAtuais(t: Ficha["talentos"][number], ficha: Ficha): CasasTalento {
  return casasRascunho.get(t.id) ?? t.casas ?? {
    ...CASAS_PADRAO, nivel: ficha.nivel,
  };
}

function casasTalentoHtml(
  t: Ficha["talentos"][number], ficha: Ficha, editavel: boolean,
) {
  const dis = editavel ? "" : "disabled";
  // Depois de feito, resumido como no cartão (Mestre): frase +
  // Usar, sem casas abertas na ficha. ⚙ reabre para ajustar.
  if (t.casas && !casasAbertas.has(t.id)) {
    const conta = contaCasas(t.casas);
    return `<div class="casas-resumo">
      <p class="casas-frase">${escapar(fraseCasas(t.nome, t.casas))}</p>
      <div class="casas-acoes">
        <button class="casas-usar" data-talento-usar="${t.id}">Usar · ${
          rotuloAcaoCasas(t.casas.quando)} + ${conta.custo} PM</button>
      </div>
    </div>`;
  }
  // Sem macro ainda: nada aqui embaixo — a engrenagem pequena
  // na fileira do talento (tal-tools) abre o construtor.
  if (!casasAbertas.has(t.id)) return "";
  const atual = casasAtuais(t, ficha);
  const conta = contaCasas(atual);
  const sel = (campo: string, rotulo: string,
    opcoes: [string, string][], valor: string) =>
    `<label class="casa-campo">${rotulo}<select data-casa="${t.id}:${campo}" ${dis}>${
      opcoes.map(([v, r]) => `<option value="${v}" ${v === valor ? "selected" : ""}>${r}</option>`).join("")
    }</select></label>`;
  return `<div class="casas-talento">
    <div class="casas-linha-n">
      ${sel("nivel", "N do talento",
        Array.from({ length: 12 }, (_, i) => [String(i + 1), String(i + 1)]),
        String(atual.nivel))}
      <span>teto <b>${conta.teto} PM</b> (${faixaDoNivel(atual.nivel)})</span>
      <span>custo <b>${conta.custo} PM</b></span>
      <span class="selo-teto ${conta.dentroDoTeto ? "ok" : "acima"}">${
        conta.dentroDoTeto
          ? conta.custo > conta.teto
            ? "✓ acima do teto só pelo ajuste PM"
            : "✓ dentro do teto"
          : "⚠ acima do teto — não salva"}</span>
    </div>
    <div class="casas-grade">
      ${sel("quando", "Quando", [["propria", "própria · 1 PA"], ["propria-2pa", "própria · 2 PA"], ["reacao", "reação · 1 PR"]], atual.quando)}
      ${sel("alcance", "alcance", [["curto", "curto (até 6q)"], ["medio", "médio (até 12q)"], ["longo", "longo (até 18q)"]], atual.alcance)}
      ${sel("alvoTipo", "alvos", [["si", "em si"], ["aliados", "aliados"], ["ameacas", "ameaças"]], atual.alvoTipo)}
      ${sel("alvoNumero", "número de alvos", [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]], String(atual.alvoNumero))}
      ${sel("atributo", "testa", [["sem-teste", "sem teste"], ...ATRIBUTOS.map((a) => [a, a] as [string, string])], atual.atributo)}
      ${sel("danoFaces", "se falhar", [["0", "sem dano"], ...DEGRAUS.map((d) => [String(d), `dano d${d}`] as [string, string])], String(atual.danoFaces))}
      ${sel("condicao", "condição", [["sem", "sem condição"], ["leve", "leve"], ["media", "média"], ["grave", "grave"], ["personalizada", "personalizada"]], atual.condicao)}
      ${sel("efeito", "efeito", [["nenhum", "sem efeito"], ["vantagem", "vantagem"], ["desvantagem", "desvantagem"]], atual.efeito)}
      ${sel("bloqueiosGratuitos", "bloqueio gratuito", [["0", "não fornece"], ["1", "fornece 1/turno · +1 PM"], ["2", "fornece 2/turno · +2 PM"]], String(atual.bloqueiosGratuitos ?? 0))}
      ${sel("ajustePm", "PM", Array.from({ length: 11 }, (_, i) => { const v = i - 5; return [String(v), v === 0 ? "0 PM" : `${v > 0 ? "+" : "−"}${Math.abs(v)} PM`] as [string, string]; }), String(atual.ajustePm))}
      ${sel("duracao", "duração", [["instantanea", "instantânea"], ["proximo-turno", "início do próximo turno"], ["sustentado", "sustentado"]], atual.duracao)}
      ${atual.duracao === "sustentado"
        ? sel("sustentacaoPm", "sustentar (PM/turno)",
            Array.from({ length: 6 }, (_, i) =>
              [String(i), `${i} PM`] as [string, string]),
            String(atual.sustentacaoPm ?? 0))
        : ""}
    </div>
    ${atual.condicao === "personalizada" ? `<div class="casas-grade">
      <label class="casa-campo">Nome da condição<input
        data-casa-nome="${t.id}" maxlength="${MAX_TEXTO_CURTO}"
        placeholder="ex.: Congelado" value="${escapar(atual.condicaoNome)}" ${dis} /></label>
      ${sel("gravidade", "gravidade (preço)", [["leve", "leve"], ["media", "média"], ["grave", "grave"]], atual.gravidade)}
    </div>` : ""}
    ${efeitoSecundarioHtml(t, atual, sel, dis)}
    <p class="casas-frase">${escapar(fraseCasas(t.nome, atual))}</p>
    <p class="casas-conta">Conta aberta: dano ${conta.dano} + condição ${conta.condicao}
      + alcance ${conta.alcance} + alvos extras ${conta.alvos} + efeito ${conta.efeito} + bloqueio gratuito ${conta.bloqueios}${atual.efeitoSecundario ? ` + efeito secundário ${conta.efeitoSecundario}` : ""} ${conta.ajuste >= 0 ? "+" : "−"} PM ${Math.abs(conta.ajuste)} = <b>${conta.custo} PM</b>
      · teto ${faixaDoNivel(atual.nivel)}: ${conta.teto} PM
      <span class="selo-teto ${conta.dentroDoTeto ? "ok" : "acima"}">${
        conta.dentroDoTeto ? "✓ dentro do teto" : "⚠ acima do teto"}</span></p>
    <div class="casas-acoes">
      <button class="balao-principal casas-usar" data-talento-usar="${t.id}"
        ${t.casas && conta.dentroDoTeto ? "" : "disabled"}>Usar · ${
          rotuloAcaoCasas(atual.quando)} + ${conta.custo} PM</button>
      <button data-casas-pronto="${t.id}"
        ${editavel && conta.dentroDoTeto ? "" : "disabled"}>Pronto</button>
      ${t.casas ? `<button data-casas-remover="${t.id}" ${dis}>Remover macro</button>` : ""}
    </div>
  </div>`;
}

/** Efeito secundário (gatilho, mockup aprovado): linha
 *  "e [efeito secundário]" colapsada e neutra por padrão;
 *  escolhendo o tipo, mini-bloco indentado com as MESMAS
 *  casas do macro principal + efeito extra. Sem legenda. */
function efeitoSecundarioHtml(
  t: Ficha["talentos"][number], atual: CasasTalento,
  sel: (campo: string, rotulo: string,
    opcoes: [string, string][], valor: string) => string,
  dis: string,
) {
  const sec = atual.efeitoSecundario;
  const linha = `<div class="linha-segunda"><span class="e">e</span>
    ${sel("sec.tipo", "efeito secundário (gatilho)", [
      ["nenhuma", "nenhum"],
      ["secundaria", "secundário — ao ativar, sempre resolve"],
      ["condicional", "condicional — ao ativar, depende do gatilho"],
      ["atenuante", "condição atenuante — não desconta"],
    ], sec?.tipo ?? "nenhuma")}</div>`;
  if (!sec) return linha;
  const semTeste = atual.atributo === "sem-teste";
  const opcoesQuando: [string, string][] = sec.tipo === "condicional"
    ? semTeste ? [["perguntar", "perguntar na hora (ficção)"]]
      : [["alvo-falha", "alvo falhar"],
        ["alvo-falha-critica", "alvo falhar crítico"],
        ["alvo-sucesso", "alvo tiver sucesso"],
        ["perguntar", "perguntar na hora (ficção)"]]
    : sec.tipo === "atenuante"
      ? semTeste ? [["sempre", "sempre ao usar"]]
        : [["sempre", "sempre ao usar"],
          ["alvo-sucesso", "se o alvo tiver sucesso"]]
      : [];
  const preco = sec.tipo === "atenuante" ? 0
    : precoCasasEfeitoSecundario(sec) + (sec.tipo === "condicional" ? 1 : 0);
  return `${linha}
  <div class="mini-bloco-segunda">
    <div class="casas-grade">
      ${opcoesQuando.length
        ? sel("sec.disparaQuando", "dispara quando", opcoesQuando,
          sec.disparaQuando) : ""}
      ${sel("sec.quando", "Quando", [["propria", "própria · 1 PA"], ["propria-2pa", "própria · 2 PA"], ["reacao", "reação · 1 PR"]], sec.quando)}
      ${sel("sec.alcance", "alcance", [["curto", "curto (até 6q)"], ["medio", "médio (até 12q)"], ["longo", "longo (até 18q)"]], sec.alcance)}
      ${sel("sec.alvoTipo", "alvos", [["si", "em si"], ["aliados", "aliados"], ["ameacas", "ameaças"]], sec.alvoTipo)}
      ${sel("sec.alvoNumero", "número de alvos", [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]], String(sec.alvoNumero))}
      ${sel("sec.atributo", "testa", [["sem-teste", "sem teste"], ...ATRIBUTOS.map((a) => [a, a] as [string, string])], sec.atributo)}
      ${sel("sec.danoFaces", "se falhar", [["0", "sem dano"], ...DEGRAUS.map((d) => [String(d), `dano d${d}`] as [string, string])], String(sec.danoFaces))}
      ${sel("sec.condicao", "condição", [["sem", "sem condição"], ["leve", "leve"], ["media", "média"], ["grave", "grave"], ["personalizada", "personalizada"]], sec.condicao)}
      ${sel("sec.efeito", "efeito", [["nenhum", "sem efeito"], ["vantagem", "vantagem"], ["desvantagem", "desvantagem"]], sec.efeito)}
      ${sel("sec.extra", "efeito extra", [["nenhum", "sem efeito extra"], ["mover", "mover outro 2q"], ["informacao", "informação"]], sec.extra)}
      ${sec.extra === "informacao"
        ? sel("sec.informacao", "informação",
          [["parcial", "parcial · 1 PM"], ["revelar", "revelar · 2 PM"]],
          sec.informacao) : ""}
      ${sel("sec.bloqueiosGratuitos", "bloqueio gratuito", [["0", "não fornece"], ["1", "fornece 1/turno · +1 PM"], ["2", "fornece 2/turno · +2 PM"]], String(sec.bloqueiosGratuitos))}
      ${sel("sec.ajustePm", "PM", Array.from({ length: 11 }, (_, i) => { const v = i - 5; return [String(v), v === 0 ? "0 PM" : `${v > 0 ? "+" : "−"}${Math.abs(v)} PM`] as [string, string]; }), String(sec.ajustePm))}
      ${sel("sec.duracao", "duração", [["instantanea", "instantânea"], ["proximo-turno", "início do próximo turno"], ["sustentado", "sustentado"]], sec.duracao)}
      ${sec.duracao === "sustentado"
        ? sel("sec.sustentacaoPm", "sustentar (PM/turno)",
            Array.from({ length: 6 }, (_, i) =>
              [String(i), `${i} PM`] as [string, string]),
            String(sec.sustentacaoPm))
        : ""}
    </div>
    ${sec.condicao === "personalizada" ? `<div class="casas-grade">
      <label class="casa-campo">Nome da condição<input
        data-casa-nome-sec="${t.id}" maxlength="${MAX_TEXTO_CURTO}"
        placeholder="ex.: Atordoado" value="${escapar(sec.condicaoNome)}" ${dis} /></label>
      ${sel("sec.gravidade", "gravidade (preço)", [["leve", "leve"], ["media", "média"], ["grave", "grave"]], sec.gravidade)}
    </div>` : ""}
    <p class="casas-conta">Efeito secundário nesta conta: <b>+${preco} PM</b>${
      sec.tipo === "secundaria" ? " (soma das casas dele)"
      : sec.tipo === "condicional"
        ? ` (casas dele ${precoCasasEfeitoSecundario(sec)} + 1 do condicional)`
        : " (não desconta)"}. Gatilho: ao clicar em Usar, pergunta
      se ativa.</p>
  </div>`;
}

function talentosHtml(ficha: Ficha, editavel: boolean) {
  const dis = editavel ? "" : "disabled";
  const noLimite = ficha.talentos.length >= MAX_TALENTOS;
  return `<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${editavel && !noLimite ? "" : "disabled"}
      title="${noLimite ? `Limite de ${MAX_TALENTOS} talentos` : "Acrescentar talento"}"
      aria-label="Acrescentar talento">+</button></div>` +
  ficha.talentos.map((t, i) => `<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${t.id}" value="${escapar(t.nome)}"
        maxlength="${MAX_TEXTO_CURTO}"
        placeholder="Nome do talento" ${dis} />
      <span class="tal-tools">
        ${casasAbertas.has(t.id)
          ? `<button class="iconbtn" data-casas-fechar="${t.id}"
          title="Colapsar macro" aria-label="Colapsar macro">⚙</button>`
          : `<button class="iconbtn" data-casas-abrir="${t.id}" ${dis}
          title="${t.casas ? "Ajustar macro" : "Macro"}"
          aria-label="${t.casas ? "Ajustar macro" : "Macro"}">⚙</button>`}
        <button class="iconbtn" data-talento-mostrar="${t.id}"
          ${t.nome.trim() || t.texto.trim() ? "" : "disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${t.id}" ${i === 0 || !editavel ? "disabled" : ""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${t.id}" ${i === ficha.talentos.length - 1 || !editavel ? "disabled" : ""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${t.id}" ${dis} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${t.id}"
      maxlength="${MAX_TEXTO_LONGO}"
      placeholder="Texto editável do talento" ${dis}>${escapar(t.texto)}</textarea>
    ${casasTalentoHtml(t, ficha, editavel)}
  </div>`).join("");
}

function itensHtml(ficha: Ficha, editavel: boolean) {
  const dis = editavel ? "" : "disabled";
  const noLimite = ficha.equipamentos.length >= MAX_EQUIPAMENTOS;
  return `<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${editavel && !noLimite ? "" : "disabled"}
      title="${noLimite ? `Limite de ${MAX_EQUIPAMENTOS} equipamentos` : "Acrescentar equipamento"}"
      aria-label="Acrescentar equipamento">+</button></div>` +
  ficha.equipamentos.map((e) => {
    const m = e.macro ?? { ataque: "sem", alcance: "curto",
      danoFaces: 0, bloqueioFaces: 0, bloqueiosGratuitos: 0 };
    const selItem = (campo: string, rotulo: string,
      opcoes: [string, string][], valor: string) =>
      `<label class="casa-campo">${rotulo}<select data-equip-macro="${e.id}:${campo}" ${dis}>${
        opcoes.map(([v, r]) => `<option value="${v}" ${v === valor ? "selected" : ""}>${r}</option>`).join("")
      }</select></label>`;
    const dadosOpcoes: [string, string][] = [["0", "sem"],
      ...DEGRAUS.map((d) => [String(d), `d${d}`] as [string, string])];
    return `<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${e.id}" value="${escapar(e.nome)}"
      maxlength="${MAX_TEXTO_CURTO}" ${dis} />
    ${e.macro ? `<button class="iconbtn" data-equip-mostrar="${e.id}"
      title="Abrir cartão do item no canto inferior esquerdo (fecha a ficha)"
      aria-label="Abrir cartão do item">💬</button>` : ""}
    <button class="iconbtn" data-equip-excluir="${e.id}" ${dis} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${e.id}"
    maxlength="${MAX_TEXTO_LONGO}"
    placeholder="Descrição do equipamento" ${dis}>${escapar(e.descricao)}</textarea>
  <div class="casas-grade">
    ${selItem("ataque", "ataque", [["sem", "sem ataque"],
      ...ATRIBUTOS.map((a) => [a, a] as [string, string])], m.ataque)}
    ${selItem("alcance", "alcance", [["curto", "curto (até 6q)"],
      ["medio", "médio (até 12q)"], ["longo", "longo (até 18q)"]], m.alcance)}
    ${selItem("danoFaces", "dano", dadosOpcoes, String(m.danoFaces))}
    ${selItem("bloqueioFaces", "bloqueio", dadosOpcoes, String(m.bloqueioFaces))}
    ${selItem("bloqueiosGratuitos", "bloq. gratuitos (escudo)",
      [["0", "sem escudo"], ["1", "escudo leve · 1/turno"], ["2", "escudo pesado · 2/turno"]],
      String(m.bloqueiosGratuitos))}
  </div>
  <div class="casas-acoes">
    ${m.ataque !== "sem" ? `<button data-equip-usar="${e.id}:ataque" ${dis}>⚔ Ataque · 1 PA</button>` : ""}
    ${m.danoFaces ? `<button data-equip-usar="${e.id}:dano" ${dis}>💥 Dano d${m.danoFaces}</button>` : ""}
    ${m.bloqueioFaces ? `<button data-equip-usar="${e.id}:bloqueio" ${dis}>🛡 Bloqueio d${m.bloqueioFaces}</button>` : ""}
  </div>
  </div>`;
  }).join("") +
  `<div class="ficha-secao"><strong>Riquezas</strong></div>` +
  CATEGORIAS_RIQUEZA.map(({ categoria, condicao }) => `
    <div class="riqueza-linha"><div><b>Riqueza ${categoria}</b><small>${condicao}</small></div>
    <select data-riqueza="${categoria}" ${dis}>${DADOS_RIQUEZA.map((d) =>
      `<option ${ficha.riquezas[categoria] === d ? "selected" : ""}>${d}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${categoria}"
      ${editavel && ficha.riquezas[categoria] !== "—" ? "" : "disabled"}
      title="Rolar Riqueza ${categoria} (${ficha.riquezas[categoria]}) no popup"
      aria-label="Rolar Riqueza ${categoria}">🎲</button></div>`).join("");
}

function notasHtml(ficha: Ficha, editavel: boolean) {
  const dis = editavel ? "" : "disabled";
  const noLimite = ficha.notas.length >= MAX_NOTAS;
  return `<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${editavel && !noLimite ? "" : "disabled"}
      title="${noLimite ? `Limite de ${MAX_NOTAS} notas` : "Acrescentar nota"}"
      aria-label="Acrescentar nota">+</button></div>` +
  (ficha.notas.length ? ficha.notas.map((n, i) => `<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${n.id}" value="${escapar(n.titulo)}"
        maxlength="${MAX_TEXTO_CURTO}"
        placeholder="Título da nota" ${dis} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${n.id}" ${i === 0 || !editavel ? "disabled" : ""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${n.id}" ${i === ficha.notas.length - 1 || !editavel ? "disabled" : ""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${n.id}" ${dis} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${n.id}"
      maxlength="${MAX_TEXTO_LONGO}"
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
      maxlength="${MAX_TEXTO_CURTO}"
      value="${escapar(s.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      maxlength="${MAX_TEXTO_LONGO}"
      placeholder="Texto editável">${escapar(s.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${pronto ? "" : "disabled"}>Aplicar N ${novo}</button></div>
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
  // Ficha segue a seleção (0.0.11): um token selecionado troca a
  // ficha para a dele; grupo/vazio mantém a última (sem conflito).
  // Só entre acessíveis: jogador não ganha ficha alheia ao selecionar.
  tokenFichaId = tokenFichaSeguindoSelecao(
    tokenFichaId, selecao, acessiveis.map((t) => t.id));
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
      corpo = desenharCriacao(token, quem);
    } else {
      const recursos = recursosDoToken(token) ?? { ...PADRAO };
      // Acesso manda (revisão P0 5): dono de Ameaça não edita.
      const editavel = podeAcessarFicha(
        token, recursos.donoId, quem, ficha.tipo);
      // Só a subguia visível é montada (leveza v0.10.0): montar as
      // quatro e esconder três era DOM e HTML jogados fora a cada
      // redesenho — colapsar/esconder não economiza se já montou.
      const conteudo = subguiaFicha === "jogo"
        ? `<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${ficha.exaustao}</span>${
            ficha.vantagem ? `<span class="chip chip-vantagem">🔺 Vantagem ×${ficha.vantagem}${
              editavel ? ` <button data-vantagem-remover aria-label="Remover vantagem">×</button>` : ""
            }</span>` : ""}${
            ficha.desvantagem ? `<span class="chip chip-desvantagem">🔻 Desvantagem ×${ficha.desvantagem}${
              editavel ? ` <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>` : ""
            }</span>` : ""}${(ficha.condicoes ?? []).map((c) =>
            `<span class="chip chip-condicao" title="${escapar(c.fonte)} · ${escapar(rotuloDuracao(c.duracao))}">${escapar(c.nome)}${editavel ? ` <button data-condicao-remover="${c.id}" aria-label="Remover condição">×</button>` : ""}</span>`).join("")}</div></div>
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
              maxlength="${MAX_TEXTO_LONGO}"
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
            maxlength="${MAX_TEXTO_CURTO}"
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
        <button class="ficha-atributo"
          data-atributo-rolar="${a}" ${editavel ? "" : "disabled"}
          title="Rolar ${a} (abre o popup de rolagem, padrão ${CONJUNTO_PADRAO})"
          aria-label="Rolar ${a} ${ficha.atributos[a] > 0 ? "+" : ""}${ficha.atributos[a]} ">
        <span>${a} 🎲</span>
        <b>${ficha.atributos[a] > 0 ? "+" : ""}${ficha.atributos[a]}</b>
        <small>CD ${cdAtributo(ficha.atributos[a])}</small></button>`).join("")}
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
    const resultado = await editarFichaToken(tokenId,
      (f, r) => (f ? mutacao(f, r) : null), quem)
      .catch(() => ({ ok: false, truncou: false }));
    mensagemFicha = !resultado.ok ? falha
      : resultado.truncou
        ? "Texto longo demais: foi truncado no limite da ficha."
        : "";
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
  on("[data-criacao-restrito]", (el) => {
    if (criacao) {
      criacao.atributoRestritoPersonalizado =
        el.dataset.criacaoRestrito as Atributo;
    }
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
    // Revalida no handler, não só na tela: papel (revisão P0 4) e
    // atributos da criação (1 ponto de ancestralidade fora do
    // restrito; personalizada com restrito indicado).
    const restrito = restritoDaCriacao(c);
    if (restrito === undefined
      || !atributosCriacaoValidos(c.atributos, restrito)) {
      mensagemFicha = "Confira os atributos: 1 ponto de ancestralidade"
        + " fora do restrito (redistribuição pode ir nele).";
      redesenharFichaForcado();
      return;
    }
    if (!criacaoPermitidaParaPapel(escolhas, quem.papel)) {
      mensagemFicha = "Só o mestre cria Ameaça ou ficha acima do N1.";
      redesenharFichaForcado();
      return;
    }
    let donoRemovido = false;
    const resultado = await editarFichaToken(tokenId, (existente, recursos) => {
      if (existente) return null;
      // Ameaça nasce sem dono (revisão P0 5): dono jogador
      // herdado não ganha acesso à ficha dela.
      donoRemovido = escolhas.tipo === "ameaca" && !!recursos.donoId;
      const donoId = escolhas.tipo === "ameaca" ? null
        : recursos.donoId ?? (quem.papel === "PLAYER" ? quem.id : null);
      return {
        ficha: fichaDaCriacao(escolhas),
        recursos: recursosDaCriacao(escolhas, bonusParDaCriacao(c), donoId),
      };
    }, quem).catch(() => ({ ok: false, truncou: false }));
    mensagemFicha = !resultado.ok
      ? "Não deu para criar: a ficha já existe ou sem permissão."
      : donoRemovido
        ? "Ameaça criada sem dono: só o mestre acessa a ficha dela."
        : "";
    if (resultado.ok) criacao = null;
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
    const talentoId = el.dataset.talentoMostrar!;
    const tokensAgora = await tokensDaCena();
    const tokenAgora = tokensAgora.get(tokenId);
    const fichaAgora = fichaDoToken(tokenAgora);
    const talento = fichaAgora?.talentos.find((t) => t.id === talentoId);
    if (!tokenAgora || !fichaAgora || !talento) return;
    if (!podeAcessarFicha(tokenAgora, donoIdDoToken(tokenAgora), quem,
      fichaAgora.tipo)) {
      mensagemFicha = "Você não acessa esta ficha.";
      redesenharFichaForcado();
      return;
    }
    // Nome/texto dos campos como estão AGORA: preencher e clicar
    // 💬 sem sair do campo mostra o texto novo, sem esperar o
    // salvar do blur (v0.10.1).
    const nomeCampo = secao.querySelector<HTMLInputElement>(
      `[data-talento-nome="${talentoId}"]`)?.value;
    const textoCampo = secao.querySelector<HTMLTextAreaElement>(
      `[data-talento-texto="${talentoId}"]`)?.value;
    const nome = (nomeCampo ?? talento.nome).trim();
    const texto = textoCampo ?? talento.texto;
    const titulo = nome || "Talento";
    // Balão + log pelo FUNDO (escritor único do combate, revisão
    // P1 16): ele revalida acesso/privacidade no estado fresco e
    // monta a entrada; painel não grava log direto.
    await OBR.broadcast.sendMessage(CANAL_UI, {
      tipo: "talento-balao", tokenId, titulo, texto, registrarLog: true, talentoId,
    }, { destination: "LOCAL" }).catch(() => undefined);
  });
  // Edição por ID, não por índice (revisão P2 28): reordenar/
  // excluir em outro cliente não faz salvar no item errado.
  const mutarTalentos = (fn: (t: Ficha["talentos"]) => Ficha["talentos"]) =>
    salvarFicha((f) => ({ ficha: { ...f, talentos: fn([...f.talentos]) } }));

  on("[data-condicao-remover]", (el) =>
    salvarFicha((f) => ({ ficha: { ...f,
      condicoes: (f.condicoes ?? []).filter(
        (c) => c.id !== el.dataset.condicaoRemover) } })));
  on("[data-casas-abrir]", (el) => {
    casasAbertas.add(el.dataset.casasAbrir!);
    redesenharFichaForcado();
  });
  on("[data-casas-fechar]", (el) => {
    casasAbertas.delete(el.dataset.casasFechar!);
    redesenharFichaForcado();
  });
  on("[data-casas-pronto]", (el) => {
    const talentoId = el.dataset.casasPronto!;
    const fichaAgora = fichaDoToken(tokenDesenhado);
    const talento = fichaAgora?.talentos.find((t) => t.id === talentoId);
    if (!fichaAgora || !talento) return;
    const atuais = casasAtuais(talento, fichaAgora);
    if (!podeSalvarCasas(atuais)) {
      mensagemFicha = "Acima do teto pelo N: não salvou.";
      redesenharFichaForcado();
      return;
    }
    casasAbertas.delete(talentoId);
    casasRascunho.delete(talentoId);
    mutarTalentos((t) => t.map((x) =>
      x.id === talentoId ? { ...x, casas: atuais } : x));
  });
  on("[data-casas-remover]", (el) => {
    casasRascunho.delete(el.dataset.casasRemover!);
    mutarTalentos((t) => t.map((x) => x.id === el.dataset.casasRemover
      ? { ...x, casas: undefined } : x));
  });
  on("[data-talento-usar]", async (el) => {
    (el as HTMLButtonElement).disabled = true;
    await OBR.broadcast.sendMessage(CANAL_UI, {
      tipo: "talento-usar", tokenId,
      talentoId: el.dataset.talentoUsar,
    }, { destination: "LOCAL" }).catch(() => undefined);
  });
  // Editar casa: dentro do teto salva; acima, rascunho vermelho
  // sem salvar (decisão do Mestre) até voltar para dentro.
  const editarCasa = (talentoId: string, campo: string, valor: string) => {
    const fichaAgora = fichaDoToken(tokenDesenhado);
    const talento = fichaAgora?.talentos.find((t) => t.id === talentoId);
    if (!fichaAgora || !talento) return;
    const base = casasAtuais(talento, fichaAgora);
    const novas: CasasTalento = { ...base };
    if (campo.startsWith("sec.")) {
      // Sub-macro do efeito secundário: mesmas casas, neutro
      // ao abrir; "nenhum" colapsa (null). Atenuante trava
      // alvos em si; condicional sem teste só perguntar.
      const sub = campo.slice(4);
      if (sub === "tipo" && valor === "nenhuma") {
        novas.efeitoSecundario = null;
      } else {
        const sec = { ...(base.efeitoSecundario
          ?? EFEITO_SECUNDARIO_PADRAO) };
        if (sub === "tipo") {
          sec.tipo = valor as typeof sec.tipo;
          sec.disparaQuando = sec.tipo === "condicional"
            ? novas.atributo === "sem-teste"
              ? "perguntar" : "alvo-falha-critica"
            : "sempre";
          if (sec.tipo === "atenuante") {
            sec.alvoTipo = "si"; sec.alvoNumero = 1;
          }
        } else if (sub === "danoFaces") sec.danoFaces = Number(valor) || 0;
        else if (sub === "bloqueiosGratuitos") {
          sec.bloqueiosGratuitos =
            Math.max(0, Math.min(2, Number(valor) || 0));
        } else if (sub === "ajustePm") {
          sec.ajustePm = Math.max(-5, Math.min(5, Number(valor) || 0));
        } else if (sub === "sustentacaoPm") {
          sec.sustentacaoPm = Math.max(0, Math.min(5, Number(valor) || 0));
        } else if (sub === "alvoNumero") {
          sec.alvoNumero = Math.max(1, Math.min(4, Number(valor) || 1));
        } else if (sub === "alvoTipo") {
          sec.alvoTipo = sec.tipo === "atenuante" ? "si"
            : valor as typeof sec.alvoTipo;
          if (sec.alvoTipo === "si") sec.alvoNumero = 1;
        } else if (sub === "condicaoNome") sec.condicaoNome = valor;
        else (sec as unknown as Record<string, string>)[sub] = valor;
        novas.efeitoSecundario = sec;
      }
    }
    else if (campo === "nivel") novas.nivel = Number(valor) || 1;
    else if (campo === "danoFaces") novas.danoFaces = Number(valor) || 0;
    else if (campo === "bloqueiosGratuitos") {
      novas.bloqueiosGratuitos = Math.max(0, Math.min(2, Number(valor) || 0));
    }
    else if (campo === "ajustePm") {
      novas.ajustePm = Math.max(-5, Math.min(5, Number(valor) || 0));
    } else if (campo === "alvoNumero") {
      novas.alvoNumero = Math.max(1, Math.min(4, Number(valor) || 1));
    } else if (campo === "alvoTipo") {
      novas.alvoTipo = valor as CasasTalento["alvoTipo"];
      if (novas.alvoTipo === "si") novas.alvoNumero = 1;
    } else if (campo === "condicaoNome") novas.condicaoNome = valor;
    else (novas as unknown as Record<string, string>)[campo] = valor;
    if (!podeSalvarCasas(novas)) {
      casasRascunho.set(talentoId, novas);
      mensagemFicha = "Acima do teto pelo N: não salvou.";
      // Ignorar foco: o SELECT recém-mexido está focado e o
      // redesenho comum é bloqueado por campo em edição — sem
      // isso custo/frase/teto ficam congelados (v0.15.3).
      redesenharFichaForcado(true);
      return;
    }
    // Rascunho fica até o Pronto: frase/conta refletem o seletor
    // na hora, sem esperar a escrita voltar da cena.
    casasRascunho.set(talentoId, novas);
    mutarTalentos((t) => t.map((x) =>
      x.id === talentoId ? { ...x, casas: novas } : x));
    redesenharFichaForcado(true);
  };
  secao.querySelectorAll<HTMLSelectElement>("[data-casa]").forEach((sel) =>
    sel.addEventListener("change", () => {
      const [talentoId, campo] = sel.dataset.casa!.split(":");
      editarCasa(talentoId, campo, sel.value);
    }));
  secao.querySelectorAll<HTMLInputElement>("[data-casa-nome]").forEach((input) =>
    input.addEventListener("change", () =>
      editarCasa(input.dataset.casaNome!, "condicaoNome", input.value)));
  secao.querySelectorAll<HTMLInputElement>("[data-casa-nome-sec]")
    .forEach((input) => input.addEventListener("change", () =>
      editarCasa(input.dataset.casaNomeSec!, "sec.condicaoNome",
        input.value)));
  on("[data-talento-mais]", () => {
    const id = novoId("talento");
    casasAbertas.add(id); // construtor só na criação
    mutarTalentos((t) => t.length >= MAX_TALENTOS ? t
      : [...t, { id, nome: "", texto: "" }]);
  });
  on("[data-talento-excluir]", (el) =>
    mutarTalentos((t) => t.filter((x) => x.id !== el.dataset.talentoExcluir)));
  const moverTalento = (id: string, delta: number) => mutarTalentos((t) => {
    const i = t.findIndex((x) => x.id === id);
    const j = i + delta;
    if (i < 0 || j < 0 || j >= t.length) return t;
    [t[j], t[i]] = [t[i], t[j]];
    return t;
  });
  on("[data-talento-cima]", (el) => moverTalento(el.dataset.talentoCima!, -1));
  on("[data-talento-baixo]", (el) => moverTalento(el.dataset.talentoBaixo!, 1));
  on("[data-vantagem-remover]", () =>
    salvarFicha((f) => ({ ficha: { ...f, vantagem: 0 } })));
  on("[data-desvantagem-remover]", () =>
    salvarFicha((f) => ({ ficha: { ...f, desvantagem: 0 } })));
  // 💬 acende assim que houver nome ou texto digitado (evento
  // input), sem exigir clicar fora para salvar primeiro.
  const atualizarBotaoMostrar = (id: string) => {
    const botao = secao.querySelector<HTMLButtonElement>(
      `[data-talento-mostrar="${id}"]`);
    if (!botao) return;
    const nome = secao.querySelector<HTMLInputElement>(
      `[data-talento-nome="${id}"]`)?.value ?? "";
    const texto = secao.querySelector<HTMLTextAreaElement>(
      `[data-talento-texto="${id}"]`)?.value ?? "";
    botao.disabled = !(nome.trim() || texto.trim());
  };
  secao.querySelectorAll<HTMLInputElement>("[data-talento-nome]").forEach((input) => {
    input.addEventListener("input",
      () => atualizarBotaoMostrar(input.dataset.talentoNome!));
    input.addEventListener("change", () => mutarTalentos((t) =>
      t.map((x) => x.id === input.dataset.talentoNome
        ? { ...x, nome: input.value } : x)));
  });
  secao.querySelectorAll<HTMLTextAreaElement>("[data-talento-texto]").forEach((area) => {
    area.addEventListener("input",
      () => atualizarBotaoMostrar(area.dataset.talentoTexto!));
    area.addEventListener("change", () => mutarTalentos((t) =>
      t.map((x) => x.id === area.dataset.talentoTexto
        ? { ...x, texto: area.value } : x)));
  });

  /* RP abaixo de cada característica (Personagem) */
  secao.querySelectorAll<HTMLTextAreaElement>("[data-rp]").forEach((area) =>
    area.addEventListener("change", () => salvarFicha((f) => ({
      ficha: { ...f, rp: { ...f.rp,
        [area.dataset.rp as "ancestralidade"]: area.value } },
    }))));

  /* Itens */
  on("[data-equip-mais]", () => salvarFicha((f) => ({
    ficha: { ...f, equipamentos: f.equipamentos.length >= MAX_EQUIPAMENTOS
      ? f.equipamentos
      : [...f.equipamentos,
        { id: novoId("equipamento"), nome: "Novo equipamento", descricao: "" }] },
  })));
  on("[data-equip-excluir]", (el) => salvarFicha((f) => ({
    ficha: { ...f, equipamentos: f.equipamentos
      .filter((x) => x.id !== el.dataset.equipExcluir) },
  })));
  secao.querySelectorAll<HTMLInputElement>("[data-equip-nome]").forEach((input) =>
    input.addEventListener("change", () => salvarFicha((f) => ({
      ficha: { ...f, equipamentos: f.equipamentos.map((x) =>
        x.id === input.dataset.equipNome ? { ...x, nome: input.value } : x) },
    }))));
  secao.querySelectorAll<HTMLTextAreaElement>("[data-equip-descricao]").forEach((area) =>
    area.addEventListener("change", () => salvarFicha((f) => ({
      ficha: { ...f, equipamentos: f.equipamentos.map((x) =>
        x.id === area.dataset.equipDescricao
          ? { ...x, descricao: area.value } : x) },
    }))));
  secao.querySelectorAll<HTMLSelectElement>("[data-equip-macro]").forEach((sel) =>
    sel.addEventListener("change", () => {
      const [equipId, campo] = sel.dataset.equipMacro!.split(":");
      void salvarFicha((f) => ({
        ficha: { ...f, equipamentos: f.equipamentos.map((x) => {
          if (x.id !== equipId) return x;
          const macro = { ataque: "sem" as const, alcance: "curto" as const,
            danoFaces: 0, bloqueioFaces: 0, bloqueiosGratuitos: 0,
            ...x.macro };
          if (campo === "ataque") macro.ataque = sel.value as typeof macro.ataque;
          else if (campo === "alcance") macro.alcance = sel.value as typeof macro.alcance;
          else if (campo === "danoFaces") macro.danoFaces = Number(sel.value) || 0;
          else if (campo === "bloqueioFaces") macro.bloqueioFaces = Number(sel.value) || 0;
          else if (campo === "bloqueiosGratuitos") {
            macro.bloqueiosGratuitos = Number(sel.value) || 0;
          }
          return { ...x, macro };
        }) },
      })).then(() => redesenharFichaForcado(true));
    }));
  // Cartão do item igual ao do talento/flutuante: o fundo abre
  // no canto inferior esquerdo e fecha a ficha (mockup v4).
  on("[data-equip-mostrar]", async (el) => {
    await OBR.broadcast.sendMessage(CANAL_UI, {
      tipo: "item-balao", tokenId, equipId: el.dataset.equipMostrar!,
    }, { destination: "LOCAL" }).catch(() => undefined);
  });
  on("[data-equip-usar]", async (el) => {
    (el as HTMLButtonElement).disabled = true;
    const [equipId, acao] = el.dataset.equipUsar!.split(":");
    await OBR.broadcast.sendMessage(CANAL_UI, {
      tipo: "item-macro-usar", tokenId, equipId, acao,
    }, { destination: "LOCAL" }).catch(() => undefined);
  });
  secao.querySelectorAll<HTMLSelectElement>("[data-riqueza]").forEach((sel) =>
    sel.addEventListener("change", () => {
      // O redesenho comum é bloqueado com o seletor focado; sem forçar,
      // o botão 🎲 só aparecia ao trocar de subguia e voltar.
      void salvarFicha((f) => ({
        ficha: { ...f, riquezas: { ...f.riquezas,
          [Number(sel.dataset.riqueza)]: sel.value as DadoRiqueza } },
      })).then(() => redesenharFichaForcado(true));
    }));
  /* Notas: + cria novas, como talentos (título/texto, mover, excluir) */
  const mutarNotas = (fn: (n: Ficha["notas"]) => Ficha["notas"]) =>
    salvarFicha((f) => ({ ficha: { ...f, notas: fn([...f.notas]) } }));
  on("[data-nota-mais]", () =>
    mutarNotas((n) => n.length >= MAX_NOTAS ? n
      : [...n, { id: novoId("nota"), titulo: "", texto: "" }]));
  on("[data-nota-excluir]", (el) =>
    mutarNotas((n) => n.filter((x) => x.id !== el.dataset.notaExcluir)));
  const moverNota = (id: string, delta: number) => mutarNotas((n) => {
    const i = n.findIndex((x) => x.id === id);
    const j = i + delta;
    if (i < 0 || j < 0 || j >= n.length) return n;
    [n[j], n[i]] = [n[i], n[j]];
    return n;
  });
  on("[data-nota-cima]", (el) => moverNota(el.dataset.notaCima!, -1));
  on("[data-nota-baixo]", (el) => moverNota(el.dataset.notaBaixo!, 1));
  secao.querySelectorAll<HTMLInputElement>("[data-nota-titulo]").forEach((input) =>
    input.addEventListener("change", () => mutarNotas((n) =>
      n.map((x) => x.id === input.dataset.notaTitulo
        ? { ...x, titulo: input.value } : x))));
  secao.querySelectorAll<HTMLTextAreaElement>("[data-nota-texto]").forEach((area) =>
    area.addEventListener("change", () => mutarNotas((n) =>
      n.map((x) => x.id === area.dataset.notaTexto
        ? { ...x, texto: area.value } : x))));

  /* Popup condensado de rolagem (0.0.8): clicar num atributo
   * (macro que já definiu o atributo) abre o modal
   * centralizado sobre todos os menus, fechando os outros menus
   * de quem rola. Seleção de dados, CD padrão 9, prévia e o
   * resultado vivem no popup/fundo; a ficha não pergunta mais
   * conjunto embutida. Ameaça/oculto: só quem rolou vê. */
  const abrirPopup = (
    atributo: Atributo | null,
    opcoes: { tipoRolagem?: string; dadoRiqueza?: number;
      categoriaRiqueza?: string } = {},
  ) => {
    const fichaAgora = fichaDoToken(tokenDesenhado);
    if (!fichaAgora) return;
    if (!podeAcessarFicha(tokenDesenhado, donoIdDoToken(tokenDesenhado),
      quem, fichaAgora.tipo)) {
      mensagemFicha = "Você não acessa esta ficha.";
      redesenharFichaForcado(true);
      return;
    }
    nomeJogadorAtual();
    void OBR.broadcast.sendMessage(CANAL_UI, {
      tipo: "abrir-popup-rolagem",
      tokenId, nome: tokenDesenhado.name || "Token",
      atributo, atributos: fichaAgora.atributos,
      tipoRolagem: opcoes.tipoRolagem ?? "teste",
      dadoRiqueza: opcoes.dadoRiqueza ?? 0,
      categoriaRiqueza: opcoes.categoriaRiqueza ?? "",
      riquezas: Object.entries(fichaAgora.riquezas)
        .filter(([, d]) => d !== "—")
        .map(([c, d]) => `${c}:${d.slice(1)}`).join(","),
      pa: recursosDoToken(tokenDesenhado)?.pa ?? 0,
      par: recursosDoToken(tokenDesenhado)?.par ?? 0,
      soMestre: !tokenDesenhado.visible || fichaAgora.tipo === "ameaca",
    }, { destination: "LOCAL" }).catch(() => undefined);
  };
  on("[data-atributo-rolar]", (el) =>
    abrirPopup(el.dataset.atributoRolar as Atributo));
  // Riqueza da ficha: popup já no tipo Riqueza, com o dado da
  // categoria selecionado — não conta para a iniciativa.
  on("[data-riqueza-rolar]", (el) => {
    const categoria = Number(el.dataset.riquezaRolar);
    const fichaAgora = fichaDoToken(tokenDesenhado);
    const dado = fichaAgora?.riquezas[categoria];
    abrirPopup(null, {
      tipoRolagem: "riqueza",
      dadoRiqueza: dado && dado !== "—" ? Number(dado.slice(1)) : 0,
      categoriaRiqueza: String(categoria),
    });
  });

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
    const resultado = await editarFichaToken(tokenId, (f, r) =>
      f ? subirNivel(f, r, s) : null, quem)
      .catch(() => ({ ok: false, truncou: false }));
    mensagemFicha = resultado.ok ? ""
      : "Subida recusada: confira pontos e atributo.";
    if (resultado.ok) subida = null;
    redesenharFichaForcado();
  });
}

/* ================= Biblioteca de fichas (v0.14.0) ================= */

function armazenamentoLocal() {
  try { return window.localStorage; } catch { return null; }
}
function garantirBiblioteca(): EntradaBiblioteca[] {
  if (entradasBiblioteca === null) {
    entradasBiblioteca = lerBibliotecaLocal(armazenamentoLocal());
  }
  return entradasBiblioteca;
}
function garantirResumoImportacao(): ResumoImportacaoBiblioteca | null {
  if (resumoImportacao === undefined) {
    resumoImportacao = lerResumoImportacao(armazenamentoLocal());
  }
  return resumoImportacao;
}
function definirResumoImportacao(
  resumo: ResumoImportacaoBiblioteca | null,
) {
  resumoImportacao = resumo;
  recusadasAbertas = false;
  gravarResumoImportacao(armazenamentoLocal(), resumo);
}
const MENSAGEM_LIMITE_BIBLIOTECA =
  `Biblioteca cheia (${MAX_ENTRADAS_BIBLIOTECA} fichas): `
  + "não salvou. Apague alguma ficha antes de salvar outra.";
function persistirBiblioteca(): boolean {
  const ok = gravarBibliotecaLocal(
    armazenamentoLocal(), entradasBiblioteca ?? []);
  if (!ok) {
    mensagemBiblioteca =
      "Não deu para guardar no aparelho (armazenamento cheio ou bloqueado). "
      + "Exporte o arquivo para não perder.";
  }
  return ok;
}
function redesenharBastidores() {
  ultimoHtmlBastidores = "";
  desenhar();
}

function entradaDoToken(token: Item, quem: Quem): EntradaBiblioteca | null {
  const ficha = fichaDoToken(token);
  if (!ficha) return null;
  const recursos = recursosDoToken(token) ?? { ...PADRAO };
  return normalizarEntrada({
    id: novoId("biblioteca"),
    nome: token.name || "Token",
    ficha,
    // Dono como está no token (inclusive Ameaça de jogador):
    // salvar/invocar não troca dono; quem muda é o mestre
    // nos Bastidores.
    recursos: { ...recursos, donoId: recursos.donoId },
    imagem: isImage(token) ? token.image : null,
    grade: isImage(token) ? token.grid : null,
    escala: token.scale,
    rotacao: token.rotation,
  });
}

function entradaDoItemCena(item: Item): EntradaBiblioteca | null {
  return normalizarEntrada({
    id: novoId("biblioteca"),
    nome: item.name || "Token",
    ficha: item.metadata[CHAVE_FICHA],
    recursos: item.metadata[CHAVE_RECURSOS],
    imagem: isImage(item) ? item.image : null,
    grade: isImage(item) ? item.grid : null,
    escala: item.scale,
    rotacao: item.rotation,
  });
}

const IMAGEM_PADRAO_BIBLIOTECA = {
  url: "https://ilsanfer.github.io/Degraus-de-Dados/icon.png",
  mime: "image/png", width: 200, height: 200,
};

function itemDaEntrada(
  entrada: EntradaBiblioteca,
  nome: string,
  ficha: Ficha,
  recursos: Recursos,
  visivel: boolean,
  posicao: { x: number; y: number },
): Item {
  // Sem grade da origem: pegada em meias células e encaixe no
  // centro, para mover pela grade da cena atual (v0.14.7).
  const { grade, escala } = gradeParaCenaAtual(
    entrada, IMAGEM_PADRAO_BIBLIOTECA);
  const construtor = buildImage(
    entrada.imagem ?? IMAGEM_PADRAO_BIBLIOTECA,
    grade,
  )
    .name(nome)
    .layer("CHARACTER")
    .position(posicao)
    .scale(escala)
    .rotation(entrada.rotacao)
    .visible(visivel);
  const item = construtor.build();
  item.metadata[CHAVE_FICHA] = compactarFicha(
    { ...ficha, tokenId: item.id });
  item.metadata[CHAVE_RECURSOS] = normalizarRecursos(recursos);
  return item;
}

function retratoEntrada(entrada: EntradaBiblioteca) {
  return entrada.imagem
    ? `<img class="retrato" src="${escapar(entrada.imagem.url)}" alt="" loading="lazy" decoding="async" />`
    : `<span class="retrato retrato-letra">${escapar(entrada.nome.slice(0, 1).toUpperCase())}</span>`;
}

function editorBibliotecaHtml(entrada: EntradaBiblioteca) {
  const f = entrada.ficha;
  const r = entrada.recursos;
  const numero = (id: string, rotulo: string, valor: number,
    min: number, max: number) => `
    <label class="bib-campo">${rotulo}
      <input type="number" data-bib-editar="${id}" value="${valor}"
        min="${min}" max="${max}" /></label>`;
  return `<div class="ficha-cartao bib-editor">
    <div class="linha-espaco"><strong>Editar guardada</strong>
      <span class="chip">${f.tipo === "jogador" ? "Jogador"
        : `Ameaça · ${ROTULO_CATEGORIA[f.categoria ?? "comum"]}`}</span></div>
    <p class="ficha-dica">Editar a guardada não mexe nos tokens já em cena.
      Talentos, equipamentos e notas ficam como estão — ajuste-os
      invocando, editando na ficha e salvando de novo.</p>
    <label class="ficha-rotulo">Nome</label>
    <input class="ficha-campo" data-bib-editar="nome"
      maxlength="${MAX_TEXTO_CURTO}" value="${escapar(entrada.nome)}" />
    <div class="bib-grade">
      ${numero("nivel", "N", f.nivel, 1, 12)}
      ${numero("xp", "XP", f.xp, 0, 999)}
      ${numero("exaustao", "Exaustão", f.exaustao, 0, 99)}
      ${ATRIBUTOS.map((a) =>
        numero(`atributo-${a}`, a, f.atributos[a], -1, 4)).join("")}
    </div>
    ${(["ancestralidade", "origem", "profissao"] as const).map((id) => `
      <label class="ficha-rotulo">${id === "ancestralidade" ? "Ancestralidade"
        : id === "origem" ? "Origem" : "Profissão"}</label>
      <input class="ficha-campo" data-bib-editar="${id}"
        maxlength="${MAX_TEXTO_CURTO}" value="${escapar(f[id])}" />`).join("")}
    <div class="bib-grade">
      ${numero("pv", "PV", r.pv, 0, 999)}${numero("pvMax", "PV máx.", r.pvMax, 1, 999)}
      ${numero("pm", "PM", r.pm, 0, 999)}${numero("pmMax", "PM máx.", r.pmMax, 1, 999)}
      ${numero("pa", "PA", r.pa, 0, 999)}${numero("paMax", "PA máx.", r.paMax, 0, 999)}
      ${numero("par", "PR", r.par, 0, 999)}${numero("parMax", "PR máx.", r.parMax, 0, 999)}
    </div>
    <div class="ficha-acoes">
      <button class="controle" data-bib-editar-cancelar>Cancelar</button>
      <button class="controle principal" data-bib-editar-salvar="${entrada.id}">Salvar guardada</button>
    </div>
  </div>`;
}

/** Resumo persistente da importação: fica até dispensar, com
 *  as recusadas identificadas atrás de "Ver recusadas". */
function resumoImportacaoHtml(): string {
  const resumo = garantirResumoImportacao();
  if (!resumo) return "";
  const recusada = (r: RecusadaIdentificada) => `<li>${
    escapar(r.origem)}${r.posicao ? ` · registro ${r.posicao}` : ""}${
    r.nome ? ` · “${escapar(r.nome)}”` : ""}${
    r.id ? ` · id ${escapar(r.id)}` : ""} — ${escapar(r.motivo)}</li>`;
  return `<div class="ficha-cartao bib-resumo">
    <div class="linha-espaco"><strong>Última importação</strong>
      <button class="controle" data-bib-resumo-dispensar>Dispensar</button>
    </div>
    ${resumo.linhas.map((l) =>
      `<p class="ficha-dica">${escapar(l)}</p>`).join("")}
    ${resumo.totalRecusadas ? `<div class="ficha-acoes">
      <button class="controle" data-bib-resumo-recusadas
        aria-expanded="${recusadasAbertas}">${recusadasAbertas
          ? "Esconder recusadas"
          : `Ver recusadas (${resumo.totalRecusadas})`}</button>
    </div>` : ""}
    ${recusadasAbertas && resumo.recusadas.length
      ? `<ul class="bib-recusadas">${resumo.recusadas
          .map(recusada).join("")}</ul>${
          resumo.totalRecusadas > resumo.recusadas.length
            ? `<p class="ficha-dica">…e mais ${
              resumo.totalRecusadas - resumo.recusadas.length} `
              + "recusada(s) além das listadas.</p>" : ""}`
      : ""}
  </div>`;
}

function bibliotecaHtml(
  tokens: Map<string, Item>, quem: Quem, selecao: string[] | undefined,
): string {
  const entradas = garantirBiblioteca();
  const visiveis = filtrarBiblioteca(
    entradas, quem, buscaBiblioteca, filtroBiblioteca);
  const selecionado = selecao?.length === 1
    ? tokens.get(selecao[0]) : undefined;
  const podeSalvar = !!selecionado
    && tokensAcessiveis(tokens, quem).some((t) => t.id === selecionado.id)
    && !!fichaDoToken(selecionado);
  const filtros: [FiltroBiblioteca, string][] = [
    ["tudo", "Tudo"], ["jogadores", "Jogadores"],
    ["ameacas", "Ameaças"], ["chefes", "Chefes"],
  ];
  const lista = visiveis.map((e) => {
    const f = e.ficha;
    const r = e.recursos;
    return `<div class="bastidor-linha bib-linha">
      ${retratoEntrada(e)}
      <span class="bastidor-textos">
        <span class="nome">${escapar(e.nome)}</span>
        <span class="sub">${f.tipo === "jogador" ? "Jogador"
          : `Ameaça · ${ROTULO_CATEGORIA[f.categoria ?? "comum"]}`} · N ${f.nivel}
          · PV ${r.pv}/${r.pvMax} · PM ${r.pm}/${r.pmMax}
          · PA ${r.pa}/${r.paMax} · PR ${r.par}/${r.parMax}</span>
      </span>
      <span class="bib-acoes">
        <button class="controle principal" data-bib-invocar="${e.id}">Invocar</button>
        <button class="controle" data-bib-editar-abrir="${e.id}">Editar</button>
        ${apagandoBibliotecaId === e.id
          ? `<button class="controle bib-apagar" data-bib-apagar-confirmar="${e.id}">Apagar mesmo</button>
             <button class="controle" data-bib-apagar-cancelar>Não</button>`
          : `<button class="controle" data-bib-apagar="${e.id}">Apagar</button>`}
      </span>
    </div>${editandoBibliotecaId === e.id ? editorBibliotecaHtml(e) : ""}`;
  }).join("");
  return `
    <button class="controle principal bib-largo" data-bib-salvar-selecionado
      ${podeSalvar ? "" : "disabled"}>
      Salvar ficha do token selecionado</button>
    ${podeSalvar ? "" : `<p class="ficha-dica">Selecione um token com ficha
      na mesa para salvar aqui.</p>`}
    ${salvarPendenteBiblioteca ? `<div class="ficha-cartao">
      <p class="ficha-dica">Já existe “${escapar(salvarPendenteBiblioteca.nome)}”
        na biblioteca. Substituir a guardada ou salvar nova cópia?</p>
      <div class="ficha-acoes">
        <button class="controle" data-bib-salvar-cancelar>Cancelar</button>
        <button class="controle" data-bib-salvar-copia>Nova cópia</button>
        <button class="controle principal" data-bib-salvar-substituir>Substituir</button>
      </div></div>` : ""}
    <input class="ficha-campo" id="busca-biblioteca" placeholder="Buscar na biblioteca…"
      maxlength="${MAX_TEXTO_CURTO}"
      value="${escapar(buscaBiblioteca)}" autocomplete="off" />
    <div class="subguias bib-filtros">${filtros.map(([id, nome]) =>
      `<button data-bib-filtro="${id}"
        class="${filtroBiblioteca === id ? "on" : ""}">${nome}</button>`).join("")}
    </div>
    <div class="bib-ferramentas">
      <button class="controle" data-bib-importar>Importar arquivo(s)</button>
      <button class="controle" data-bib-exportar>Exportar arquivo</button>
      <button class="controle" data-bib-owlbear-guardar>Guardar no Owlbear</button>
      <button class="controle" data-bib-owlbear-carregar>Carregar do Owlbear</button>
      <input type="file" id="bib-arquivos" accept=".json,application/json"
        multiple hidden />
    </div>
    <p class="ficha-dica">${visiveis.length} de ${entradas.length}
      ficha(s) neste aparelho (limite ${MAX_ENTRADAS_BIBLIOTECA}).
      Importe várias bibliotecas para montar um bestiário;
      invocar aparece como salvou${quem.papel === "GM"
        ? "; Ameaça surge invisível" : ""}.</p>
    ${mensagemBiblioteca
      ? `<div class="mensagem">${escapar(mensagemBiblioteca)}</div>` : ""}
    ${resumoImportacaoHtml()}
    <div id="lista-biblioteca">${lista
      || `<p class="vazio grande">Nenhuma ficha aqui ainda. Salve a do
        token selecionado, importe um arquivo ou carregue do Owlbear.</p>`}</div>`;
}


/**
 * Editor de condições sem macro (Bastidores > Tokens): lista as
 * condições ativas do token com x para remover, seletor do
 * catálogo de selos (12) ou personalizada escrita, nível
 * numérico com + e − sem limite (aplicar de novo acumula e o
 * selo mostra o número) e vantagem/desvantagem.
 * Grava na mesma lista da ficha que o macro usa, duração
 * manual: selo no token e chip na ficha aparecem na hora.
 */
function condicoesBastidorHtml(token: Item, ficha: Ficha): string {
  if (condicoesBastidorAbertoId !== token.id) return "";
  const chips = (ficha.condicoes ?? []).map((c) =>
    `<span class="chip chip-condicao" title="${escapar(c.fonte)} · ${escapar(rotuloDuracao(c.duracao))}">${escapar(c.nome)} · ${nivelCondicao(c)} <button data-bastidor-cond-remover="${token.id}" data-cond-id="${escapar(c.id)}" aria-label="Remover ${escapar(c.nome)}">×</button></span>`).join("");
  return `<div class="bastidor-condicoes">
    <div class="bastidor-cond-chips">${chips
      || `<span class="sub">Sem condições.</span>`}
      ${ficha.vantagem ? `<span class="chip chip-vantagem">🔺 Vantagem ×${ficha.vantagem}</span>` : ""}
      ${ficha.desvantagem ? `<span class="chip chip-desvantagem">🔻 Desvantagem ×${ficha.desvantagem}</span>` : ""}
    </div>
    <div class="bastidor-cond-linha">
      <select data-bastidor-cond-escolha aria-label="Condição">
        ${CATALOGO_CONDICOES.map((c) =>
          `<option value="${c.id}" ${condicaoManualEscolha === c.id ? "selected" : ""}>${c.nome}</option>`).join("")}
        <option value="personalizada" ${condicaoManualEscolha === "personalizada" ? "selected" : ""}>Personalizada…</option>
      </select>
      ${condicaoManualEscolha === "personalizada"
        ? `<input data-bastidor-cond-nome maxlength="${MAX_TEXTO_CURTO}"
            placeholder="Nome da condição" autocomplete="off"
            value="${escapar(condicaoManualNome)}" />` : ""}
      <span class="bastidor-cond-nivel" role="group" aria-label="Nível da condição">
        <button class="controle" data-bastidor-cond-nivel="-1"
          aria-label="Diminuir nível">−</button>
        <span class="bastidor-cond-numero" aria-label="Nível">${condicaoManualNivel}</span>
        <button class="controle" data-bastidor-cond-nivel="1"
          aria-label="Aumentar nível">+</button>
      </span>
      <button class="controle principal"
        data-bastidor-cond-aplicar="${token.id}">Aplicar</button>
    </div>
    <div class="bastidor-cond-linha">
      <button class="controle ${ficha.vantagem ? "on" : ""}"
        data-bastidor-vantagem="${token.id}"
        title="Soma +1 contador (teto 4)">🔺 Vantagem${ficha.vantagem ? ` ×${ficha.vantagem}` : ""} +</button>
      <button class="controle ${ficha.desvantagem ? "on" : ""}"
        data-bastidor-desvantagem="${token.id}"
        title="Soma +1 contador (teto 4)">🔻 Desvantagem${ficha.desvantagem ? ` ×${ficha.desvantagem}` : ""} +</button>
    </div>
  </div>`;
}

function desenharBastidores(
  tokens: Map<string, Item>, quem: Quem, combate: Combate,
  jogadores: { id: string; name: string; role: string }[],
  selecao?: string[],
) {
  const secao = containerGuia("bastidores");
  const cabecalho = `<div class="subguias bib-subguias">
    <button data-bastidor-subguia="tokens"
      class="${subguiaBastidores === "tokens" ? "on" : ""}">Tokens</button>
    <button data-bastidor-subguia="biblioteca"
      class="${subguiaBastidores === "biblioteca" ? "on" : ""}">Biblioteca</button>
  </div>`;
  if (subguiaBastidores === "biblioteca") {
    // Só aqui a biblioteca é lida/montada (performance).
    const html = `<div class="bastidores">${cabecalho}${
      bibliotecaHtml(tokens, quem, selecao)}</div>`;
    if (html === ultimoHtmlBastidores) return;
    ultimoHtmlBastidores = html;
    const ativo = document.activeElement as HTMLInputElement | null;
    const focoBusca = ativo?.id === "busca-biblioteca"
      ? ativo.selectionStart : null;
    const rolagem = secao.scrollTop;
    secao.innerHTML = html;
    secao.scrollTop = rolagem;
    ligarBastidores(secao, tokens, quem, jogadores, selecao);
    if (focoBusca !== null) {
      const busca = secao.querySelector<HTMLInputElement>("#busca-biblioteca");
      busca?.focus();
      busca?.setSelectionRange(focoBusca, focoBusca);
    }
    return;
  }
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
      // Dono do token/ficha (v0.13.8; em tudo na v0.14.1): o
      // mestre atribui aqui nos Bastidores, entre os jogadores
      // da sala — inclusive Ameaça, que só o dono atribuído
      // acessa além do mestre. Dono fora da sala ganha opção
      // própria para não se perder.
      const seletorDono = quem.papel !== "GM" ? ""
        : `<label class="bastidor-dono">Dono
            <select data-bastidor-dono="${t.id}"
              data-dono-atual="${escapar(dono ?? "")}"
              aria-label="Dono de ${escapar(t.name || "Token")}">
              <option value="" ${!dono ? "selected" : ""}>Mestre</option>
              ${dono && !nomes.has(dono)
                ? `<option value="${escapar(dono)}" selected>Jogador (fora da sala)</option>` : ""}
              ${jogadores.filter((j) => j.role !== "GM").map((j) =>
                `<option value="${escapar(j.id)}" ${dono === j.id ? "selected" : ""}>${escapar(j.name)}</option>`).join("")}
            </select>
          </label>`;
      return `<div class="bastidor-item"><div class="bastidor-linha">
        <button class="bastidor-abrir" data-bastidor-token="${t.id}">
        ${retrato(t, t.name || "Token")}
        <span class="bastidor-textos">
          <span class="nome">${escapar(t.name || "Token")}</span>
          <span class="sub">${ficha
            ? `${ficha.tipo === "jogador" ? "Jogador" : `Ameaça · ${ROTULO_CATEGORIA[ficha.categoria ?? "comum"]}`} · N ${ficha.nivel}`
            : "Sem ficha"}
          ${participante ? ` · ${rotuloGrupo(participante.grupo)}` : ""}
          ${quem.papel === "GM" ? "" : dono ? ` · dono: ${escapar(nomes.get(dono) ?? "jogador")}` : " · dono: mestre"}
          ${t.visible ? "" : " · oculto"}</span>
          ${recursos ? `<span class="sub">PV ${recursos.pv}/${recursos.pvMax} · PM ${recursos.pm}/${recursos.pmMax} · PA ${recursos.pa}/${recursos.paMax} · PR ${recursos.par}/${recursos.parMax}</span>` : ""}
        </span>
        </button>
        ${ficha ? `<button class="controle"
          data-bastidor-condicoes="${t.id}"
          aria-expanded="${condicoesBastidorAbertoId === t.id}">Condições</button>`
        : `<button class="controle principal"
          data-bastidor-criar="${t.id}">Criar ficha</button>`}
        ${seletorDono}
      </div>${ficha ? condicoesBastidorHtml(t, ficha) : ""}</div>`;
    }).join("");
  const html = `<div class="bastidores">${cabecalho}
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      maxlength="${MAX_TEXTO_CURTO}"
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
    ligarBastidores(secao, tokens, quem, jogadores, selecao);
    return;
  }
  const rolagem = secao.scrollTop;
  secao.innerHTML = html;
  secao.scrollTop = rolagem;
  secao.querySelector<HTMLInputElement>("#busca-bastidores")
    ?.addEventListener("input", (e) => {
      buscaBastidores = (e.target as HTMLInputElement).value;
      ultimoHtmlBastidores = "";
      // Estado FRESCO (revisão P1 22): a closure velha
      // ressuscitava token apagado; desenhar relê a cena e o
      // ramo com foco na busca só troca a lista, sem roubá-lo.
      desenhar();
    });
  ligarBastidores(secao, tokens, quem, jogadores, selecao);
}

function ligarBastidores(
  secao: HTMLElement,
  tokens: Map<string, Item>,
  quem: Quem,
  jogadores: { id: string; name: string; role: string }[],
  selecao?: string[],
) {
  secao.querySelectorAll<HTMLButtonElement>("[data-bastidor-subguia]")
    .forEach((b) => b.addEventListener("click", () => {
      subguiaBastidores = b.dataset.bastidorSubguia as typeof subguiaBastidores;
      mensagemBiblioteca = "";
      redesenharBastidores();
    }));
  const abrirFicha = (tokenId: string) => {
    tokenFichaId = tokenId;
    criacao = null; subida = null; mensagemFicha = "";
    guiaAtual = "ficha";
    mostrarGuia();
    ultimaAlturaPedida = 0;
    redesenharFichaForcado();
  };
  secao.querySelectorAll<HTMLButtonElement>("[data-bastidor-token]")
    .forEach((b) => b.addEventListener("click", () =>
      abrirFicha(b.dataset.bastidorToken!)));
  // Criar ficha para token sem ficha anexada (v0.14.0): abre a
  // criação guiada daquele token na guia Ficha.
  secao.querySelectorAll<HTMLButtonElement>("[data-bastidor-criar]")
    .forEach((b) => b.addEventListener("click", () =>
      abrirFicha(b.dataset.bastidorCriar!)));
  if (subguiaBastidores === "biblioteca") {
    ligarBiblioteca(secao, tokens, quem, selecao);
  }
  // Condições manuais (sem macro): abrir/fechar o editor do
  // token, aplicar do catálogo/personalizada, remover pelo x e
  // somar carga de vantagem/desvantagem. Escrita pela mesma
  // editarFichaToken da ficha — permissão revalidada na hora
  // (mestre em tudo, jogador só nos tokens que acessa).
  secao.querySelectorAll<HTMLButtonElement>("[data-bastidor-condicoes]")
    .forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.bastidorCondicoes!;
      condicoesBastidorAbertoId =
        condicoesBastidorAbertoId === id ? null : id;
      redesenharBastidores();
    }));
  const gravarCondicoes = async (
    tokenId: string,
    mutacao: (f: Ficha) => Ficha,
  ) => {
    await editarFichaToken(tokenId,
      (f) => (f ? { ficha: mutacao(f) } : null), quem)
      .catch(() => ({ ok: false, truncou: false }));
    redesenharBastidores();
  };
  secao.querySelector<HTMLSelectElement>("[data-bastidor-cond-escolha]")
    ?.addEventListener("change", (e) => {
      condicaoManualEscolha = (e.target as HTMLSelectElement).value;
      redesenharBastidores();
    });
  secao.querySelector<HTMLInputElement>("[data-bastidor-cond-nome]")
    ?.addEventListener("input", (e) => {
      condicaoManualNome = (e.target as HTMLInputElement).value;
    });
  secao.querySelectorAll<HTMLButtonElement>("[data-bastidor-cond-nivel]")
    .forEach((b) => b.addEventListener("click", () => {
      // Só + e −, sem limite superior; o piso é 1 (nível 0
      // não aplica nada).
      condicaoManualNivel = Math.max(1,
        condicaoManualNivel + Number(b.dataset.bastidorCondNivel));
      redesenharBastidores();
    }));
  secao.querySelectorAll<HTMLButtonElement>("[data-bastidor-cond-aplicar]")
    .forEach((b) => b.addEventListener("click", () => {
      const nome = condicaoManualEscolha === "personalizada"
        ? condicaoManualNome.trim()
        : CATALOGO_CONDICOES.find(
            (c) => c.id === condicaoManualEscolha)?.nome ?? "";
      if (!nome) return;
      void gravarCondicoes(b.dataset.bastidorCondAplicar!, (f) => ({
        ...f,
        condicoes: aplicarCondicaoManual(f.condicoes ?? [], {
          id: novoId("condicao"), nome,
          nivel: condicaoManualNivel,
        }),
      }));
    }));
  secao.querySelectorAll<HTMLButtonElement>("[data-bastidor-cond-remover]")
    .forEach((b) => b.addEventListener("click", () => {
      void gravarCondicoes(b.dataset.bastidorCondRemover!, (f) => ({
        ...f,
        condicoes: removerCondicao(f.condicoes ?? [], b.dataset.condId!),
      }));
    }));
  secao.querySelectorAll<HTMLButtonElement>("[data-bastidor-vantagem]")
    .forEach((b) => b.addEventListener("click", () => {
      // Soma +1 carga (teto 4), sem apagar o outro lado.
      void gravarCondicoes(b.dataset.bastidorVantagem!, (f) => ({
        ...f, ...aplicarCargaEfeito(f, "vantagem"),
      }));
    }));
  secao.querySelectorAll<HTMLButtonElement>("[data-bastidor-desvantagem]")
    .forEach((b) => b.addEventListener("click", () => {
      void gravarCondicoes(b.dataset.bastidorDesvantagem!, (f) => ({
        ...f, ...aplicarCargaEfeito(f, "desvantagem"),
      }));
    }));
  // Atribuir dono (v0.13.8; Ameaça também na v0.14.1): só o
  // mestre, só jogador da sala (ou manter o dono atual fora da
  // sala); grava no donoId dos recursos — a ficha segue o dono,
  // sem ficha criada o dono já nasce atribuído.
  if (quem.papel !== "GM") return;
  secao.querySelectorAll<HTMLSelectElement>("[data-bastidor-dono]")
    .forEach((sel) => sel.addEventListener("change", async () => {
      const tokenId = sel.dataset.bastidorDono!;
      const donoId = sel.value || null;
      const valido = donoId === null
        || donoId === sel.dataset.donoAtual
        || jogadores.some((j) => j.id === donoId && j.role !== "GM");
      if (!valido) { desenhar(); return; }
      await editarRecursosToken(tokenId,
        (r) => ({ ...r, donoId }), quem).catch(() => false);
      ultimoHtmlBastidores = "";
      desenhar();
    }));
}

function ligarBiblioteca(
  secao: HTMLElement,
  tokens: Map<string, Item>,
  quem: Quem,
  selecao?: string[],
) {
  const on = (seletor: string, fn: (el: HTMLElement) => void) =>
    secao.querySelectorAll<HTMLElement>(seletor)
      .forEach((el) => el.addEventListener("click", () => fn(el)));

  secao.querySelector<HTMLInputElement>("#busca-biblioteca")
    ?.addEventListener("input", (e) => {
      buscaBiblioteca = (e.target as HTMLInputElement).value;
      redesenharBastidores();
    });
  on("[data-bib-filtro]", (el) => {
    filtroBiblioteca = el.dataset.bibFiltro as FiltroBiblioteca;
    redesenharBastidores();
  });

  on("[data-bib-salvar-selecionado]", () => {
    const token = selecao?.length === 1 ? tokens.get(selecao[0]) : undefined;
    if (!token || !tokensAcessiveis(tokens, quem)
      .some((t) => t.id === token.id)) return;
    const entrada = entradaDoToken(token, quem);
    if (!entrada) return;
    const existente = garantirBiblioteca().find((e) =>
      podeVerEntrada(e, quem)
      && e.nome.trim().toLowerCase() === entrada.nome.trim().toLowerCase());
    if (existente) {
      salvarPendenteBiblioteca = entrada;
      mensagemBiblioteca = "";
    } else {
      const resultado = tentarSalvarEntrada(garantirBiblioteca(), entrada);
      if (!resultado.salvou) {
        // Cheia: avisa o limite e não finge que guardou.
        mensagemBiblioteca = MENSAGEM_LIMITE_BIBLIOTECA;
      } else {
        entradasBiblioteca = resultado.entradas;
        if (persistirBiblioteca()) {
          mensagemBiblioteca = `“${entrada.nome}” guardada na biblioteca.`;
        }
      }
    }
    redesenharBastidores();
  });
  on("[data-bib-salvar-substituir]", () => {
    const pendente = salvarPendenteBiblioteca;
    if (!pendente) return;
    const existente = garantirBiblioteca().find((e) =>
      podeVerEntrada(e, quem)
      && e.nome.trim().toLowerCase() === pendente.nome.trim().toLowerCase());
    const resultado = tentarSalvarEntrada(
      garantirBiblioteca(), pendente, existente?.id);
    salvarPendenteBiblioteca = null;
    if (!resultado.salvou) {
      mensagemBiblioteca = resultado.motivo === "limite"
        ? MENSAGEM_LIMITE_BIBLIOTECA
        : "A ficha guardada não foi encontrada para substituir.";
    } else {
      entradasBiblioteca = resultado.entradas;
      if (persistirBiblioteca()) {
        mensagemBiblioteca = `“${pendente.nome}” substituída na biblioteca.`;
      }
    }
    redesenharBastidores();
  });
  on("[data-bib-salvar-copia]", () => {
    const pendente = salvarPendenteBiblioteca;
    if (!pendente) return;
    const resultado = tentarSalvarEntrada(garantirBiblioteca(), pendente);
    if (!resultado.salvou) {
      // Mantém o cartão aberto: substituir ainda cabe, ou
      // apagar alguma ficha e tentar a cópia de novo.
      mensagemBiblioteca = MENSAGEM_LIMITE_BIBLIOTECA;
    } else {
      entradasBiblioteca = resultado.entradas;
      salvarPendenteBiblioteca = null;
      if (persistirBiblioteca()) {
        mensagemBiblioteca = `Nova cópia de “${pendente.nome}” guardada.`;
      }
    }
    redesenharBastidores();
  });
  on("[data-bib-resumo-dispensar]", () => {
    definirResumoImportacao(null);
    redesenharBastidores();
  });
  on("[data-bib-resumo-recusadas]", () => {
    recusadasAbertas = !recusadasAbertas;
    redesenharBastidores();
  });
  on("[data-bib-salvar-cancelar]", () => {
    salvarPendenteBiblioteca = null;
    redesenharBastidores();
  });

  on("[data-bib-invocar]", async (el) => {
    const entrada = garantirBiblioteca()
      .find((e) => e.id === el.dataset.bibInvocar);
    if (!entrada) return;
    const invocacao = prepararInvocacao(
      entrada, [...tokens.values()].map((t) => t.name || ""), quem);
    if (!invocacao) {
      mensagemBiblioteca = "Você só invoca as suas fichas.";
      redesenharBastidores();
      return;
    }
    try {
      const [largura, altura] = await Promise.all([
        OBR.viewport.getWidth(), OBR.viewport.getHeight(),
      ]);
      const centroBruto = await OBR.viewport.inverseTransformPoint(
        { x: largura / 2, y: altura / 2 });
      // Nasce encaixado na grade da cena atual (quadrada ou hex).
      const centro = await OBR.scene.grid
        .snapPosition(centroBruto).catch(() => centroBruto);
      const item = itemDaEntrada(entrada, invocacao.nome,
        invocacao.ficha, invocacao.recursos, invocacao.visivel, centro);
      await OBR.scene.items.addItems([item]);
      await OBR.player.select([item.id], true).catch(() => undefined);
      mensagemBiblioteca = invocacao.visivel
        ? `“${invocacao.nome}” invocada no centro da vista, como salvou.`
        : `“${invocacao.nome}” invocada invisível, como salvou.`;
    } catch {
      mensagemBiblioteca = "Não deu para invocar nesta cena.";
    }
    redesenharBastidores();
  });

  on("[data-bib-editar-abrir]", (el) => {
    editandoBibliotecaId = el.dataset.bibEditarAbrir!;
    apagandoBibliotecaId = null;
    redesenharBastidores();
  });
  on("[data-bib-editar-cancelar]", () => {
    editandoBibliotecaId = null;
    redesenharBastidores();
  });
  on("[data-bib-editar-salvar]", (el) => {
    const entrada = garantirBiblioteca()
      .find((e) => e.id === el.dataset.bibEditarSalvar);
    if (!entrada || !podeVerEntrada(entrada, quem)) return;
    const campo = (id: string) =>
      secao.querySelector<HTMLInputElement>(
        `[data-bib-editar="${id}"]`)?.value ?? "";
    const numeroCampo = (id: string, atual: number) => {
      const n = Number(campo(id));
      return Number.isFinite(n) ? n : atual;
    };
    const editada = normalizarEntrada({
      ...entrada,
      nome: campo("nome").trim() || entrada.nome,
      ficha: {
        ...entrada.ficha,
        nivel: numeroCampo("nivel", entrada.ficha.nivel),
        xp: numeroCampo("xp", entrada.ficha.xp),
        exaustao: numeroCampo("exaustao", entrada.ficha.exaustao),
        ancestralidade: campo("ancestralidade"),
        origem: campo("origem"),
        profissao: campo("profissao"),
        atributos: Object.fromEntries(ATRIBUTOS.map((a) =>
          [a, numeroCampo(`atributo-${a}`, entrada.ficha.atributos[a])])),
      },
      recursos: {
        ...entrada.recursos,
        pv: numeroCampo("pv", entrada.recursos.pv),
        pvMax: numeroCampo("pvMax", entrada.recursos.pvMax),
        pm: numeroCampo("pm", entrada.recursos.pm),
        pmMax: numeroCampo("pmMax", entrada.recursos.pmMax),
        pa: numeroCampo("pa", entrada.recursos.pa),
        paMax: numeroCampo("paMax", entrada.recursos.paMax),
        par: numeroCampo("par", entrada.recursos.par),
        parMax: numeroCampo("parMax", entrada.recursos.parMax),
        donoId: entrada.recursos.donoId,
      },
    });
    if (!editada) return;
    const resultado = tentarSalvarEntrada(
      garantirBiblioteca(), editada, entrada.id);
    if (!resultado.salvou) {
      mensagemBiblioteca =
        "A ficha guardada não foi encontrada para atualizar.";
      redesenharBastidores();
      return;
    }
    entradasBiblioteca = resultado.entradas;
    editandoBibliotecaId = null;
    if (persistirBiblioteca()) {
      mensagemBiblioteca = `“${editada.nome}” atualizada na biblioteca.`;
    }
    redesenharBastidores();
  });

  on("[data-bib-apagar]", (el) => {
    apagandoBibliotecaId = el.dataset.bibApagar!;
    redesenharBastidores();
  });
  on("[data-bib-apagar-cancelar]", () => {
    apagandoBibliotecaId = null;
    redesenharBastidores();
  });
  on("[data-bib-apagar-confirmar]", (el) => {
    const entrada = garantirBiblioteca()
      .find((e) => e.id === el.dataset.bibApagarConfirmar);
    if (!entrada || !podeVerEntrada(entrada, quem)) return;
    entradasBiblioteca = garantirBiblioteca()
      .filter((e) => e.id !== entrada.id);
    apagandoBibliotecaId = null;
    if (editandoBibliotecaId === entrada.id) editandoBibliotecaId = null;
    if (persistirBiblioteca()) {
      mensagemBiblioteca = `“${entrada.nome}” apagada da biblioteca.`;
    }
    redesenharBastidores();
  });

  const arquivos = secao.querySelector<HTMLInputElement>("#bib-arquivos");
  on("[data-bib-importar]", () => {
    suprimirBlurPainel(); arquivos?.click();
  });
  arquivos?.addEventListener("change", async () => {
    const listaArquivos = [...(arquivos.files ?? [])];
    if (!listaArquivos.length) return;
    // Conta fechando por arquivo e recusadas identificadas no
    // resumo persistente: inválida, sem permissão e acima do
    // limite entram na conta, nada some em silêncio.
    const linhas: string[] = [];
    const recusadas: RecusadaIdentificada[] = [];
    let adicionadasTotal = 0;
    for (const arquivo of listaArquivos) {
      if (arquivo.size > 20 * 1024 * 1024) {
        linhas.push(`${arquivo.name}: não importado — arquivo acima de 20 MB.`);
        recusadas.push({ origem: arquivo.name, posicao: null,
          nome: "", id: "", motivo: "arquivo acima de 20 MB" });
        continue;
      }
      const leitura = lerArquivoBibliotecaDetalhado(await arquivo.text());
      if (leitura.erroArquivo) {
        linhas.push(`${arquivo.name}: não importado — ${leitura.erroArquivo}.`);
        recusadas.push(...leitura.recusadas.map(
          (r) => ({ ...r, origem: arquivo.name })));
        continue;
      }
      const permitidas = leitura.entradas
        .filter((e) => podeVerEntrada(e, quem));
      const posicaoNoArquivo = (e: EntradaBiblioteca) =>
        leitura.posicoes[leitura.entradas.indexOf(e)] ?? null;
      const semPermissao = leitura.entradas
        .filter((e) => !podeVerEntrada(e, quem))
        .map((e) => ({ origem: arquivo.name,
          posicao: posicaoNoArquivo(e),
          nome: e.nome, id: e.id,
          motivo: "sem permissão para esta ficha" }));
      const resultado = mesclarBiblioteca(garantirBiblioteca(), permitidas);
      entradasBiblioteca = resultado.entradas;
      adicionadasTotal += resultado.adicionadas;
      const recusadasArquivo = leitura.recusadas.length
        + semPermissao.length + resultado.descartadasPorLimite.length;
      linhas.push(`${arquivo.name}: ${resultado.adicionadas} nova(s), `
        + `${resultado.repetidas} repetida(s), `
        + `${recusadasArquivo} recusada(s) de ${leitura.total}.`);
      recusadas.push(
        ...leitura.recusadas.map((r) => ({ ...r, origem: arquivo.name })),
        ...semPermissao,
        ...resultado.descartadasPorLimite.map((r) => {
          const entrada = permitidas.find((e) => e.id === r.id);
          return { ...r, origem: arquivo.name,
            posicao: entrada ? posicaoNoArquivo(entrada) : r.posicao };
        }));
    }
    definirResumoImportacao({
      linhas, recusadas, totalRecusadas: recusadas.length,
    });
    if (persistirBiblioteca()) {
      mensagemBiblioteca =
        `Importação: ${adicionadasTotal} ficha(s) nova(s). `
        + "Detalhes no resumo abaixo.";
    }
    redesenharBastidores();
  });
  on("[data-bib-exportar]", () => {
    suprimirBlurPainel();
    const visiveis = filtrarBiblioteca(
      garantirBiblioteca(), quem, "", "tudo");
    const blob = new Blob([serializarBiblioteca(visiveis)],
      { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "degraus-de-dados-biblioteca.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    mensagemBiblioteca =
      `Arquivo exportado com ${visiveis.length} ficha(s).`;
    redesenharBastidores();
  });

  on("[data-bib-owlbear-guardar]", async () => {
    const visiveis = filtrarBiblioteca(
      garantirBiblioteca(), quem, "", "tudo");
    if (!visiveis.length) {
      mensagemBiblioteca = "Biblioteca vazia: nada para guardar no Owlbear.";
      redesenharBastidores();
      return;
    }
    try {
      const itens = visiveis.map((entrada, i) => itemDaEntrada(
        entrada, entrada.nome, entrada.ficha, entrada.recursos, true,
        { x: (i % 5) * 300, y: Math.floor(i / 5) * 300 }));
      suprimirBlurPainel();
      await OBR.assets.uploadScenes([{
        name: "Biblioteca Degraus",
        grid: { dpi: 150,
          style: { lineType: "SOLID" as const, lineOpacity: 0.4,
            lineColor: "LIGHT", lineWidth: 1 },
          type: "SQUARE" as const, measurement: "CHEBYSHEV" as const,
          scale: "5ft" },
        fog: { filled: false, style: { color: "#000" } },
        items: itens,
      }]);
      mensagemBiblioteca =
        `Biblioteca guardada no Owlbear (${visiveis.length} ficha(s)). `
        + "Guardar de novo gera cena nova: apague a antiga no drive.";
    } catch {
      mensagemBiblioteca = "Não deu para guardar no Owlbear.";
    }
    redesenharBastidores();
  });
  on("[data-bib-owlbear-carregar]", async () => {
    try {
      suprimirBlurPainel();
      const cenas = await OBR.assets.downloadScenes(
        false, "Biblioteca Degraus");
      if (!cenas.length) {
        mensagemBiblioteca = "Nenhuma cena escolhida.";
      } else {
        // Item sem ficha é mapa/cena, não recusada; item COM
        // ficha que não normaliza, sem permissão ou acima do
        // limite entra identificado no resumo persistente.
        const recusadas: RecusadaIdentificada[] = [];
        const lidas: EntradaBiblioteca[] = [];
        cenas[0].items.forEach((item, indice) => {
          const entrada = entradaDoItemCena(item);
          if (entrada) { lidas.push(entrada); return; }
          if (item.metadata[CHAVE_FICHA]) {
            recusadas.push({ origem: "Owlbear", posicao: indice + 1,
              nome: item.name || "", id: item.id,
              motivo: "ficha inválida na cena guardada" });
          }
        });
        const permitidas = lidas.filter((e) => podeVerEntrada(e, quem));
        recusadas.push(...lidas
          .filter((e) => !podeVerEntrada(e, quem))
          .map((e) => ({ origem: "Owlbear",
            posicao: lidas.indexOf(e) + 1, nome: e.nome, id: e.id,
            motivo: "sem permissão para esta ficha" })));
        const resultado = mesclarBiblioteca(garantirBiblioteca(), permitidas);
        entradasBiblioteca = resultado.entradas;
        recusadas.push(...resultado.descartadasPorLimite.map(
          (r) => ({ ...r, origem: "Owlbear" })));
        definirResumoImportacao({
          linhas: [`Owlbear: ${resultado.adicionadas} nova(s), `
            + `${resultado.repetidas} repetida(s), `
            + `${recusadas.length} recusada(s).`],
          recusadas, totalRecusadas: recusadas.length,
        });
        if (persistirBiblioteca()) {
          mensagemBiblioteca = `Do Owlbear: ${resultado.adicionadas} `
            + "ficha(s) nova(s). Detalhes no resumo abaixo.";
        }
      }
    } catch {
      mensagemBiblioteca = "Não deu para carregar do Owlbear.";
    }
    redesenharBastidores();
  });
}

/**
 * Guia Dados (260 px): o mesmo menu completo do atributo
 * clicado na ficha (src/menu-rolagem.ts), para o token da
 * ficha — selecionar troca, grupo/vazio mantém o fixado
 * (abrir o painel desseleciona; antes a guia caía na avulsa
 * básica). Tipos Comum/Teste/Dano/Riqueza, atributo escolhido
 * no Teste, CD editável, custo PA/PR, rolando direto da guia
 * com as automações do token revalidadas no fundo. Só sem
 * nenhum token com ficha acessível: rolagem avulsa, seletor
 * aparente em par, modificador +/− e Rolar abre o popup livre
 * (só Comum, sem fabricar teste de iniciativa).
 */
function desenharDados(
  tokens?: Map<string, Item>, quem?: Quem,
  selecao?: string[] | undefined, combate?: Combate,
) {
  const secao = containerGuia("dados");
  if (tokens && quem) {
    const comFicha = tokensAcessiveis(tokens, quem)
      .filter((t) => fichaDoToken(t));
    const id = tokenDadosSeguindoSelecao(
      tokenFichaId, selecao, comFicha.map((t) => t.id));
    if (id) tokenFichaId = id;
    const token = id ? tokens.get(id) : undefined;
    const ficha = token ? fichaDoToken(token) : null;
    tokenDadosAtual = token && ficha
      ? { id: token.id, nome: token.name || "Token" } : null;
    if (token && ficha) {
      const recursos = recursosDoToken(token);
      const saldos = { pa: recursos?.pa ?? 0, par: recursos?.par ?? 0 };
      const custoRecurso = combate
        ? recursoCustoTeste(combate, token.id, saldos)
        : (saldos.par > 0 ? "par" : saldos.pa > 0 ? "pa" : null);
      const externo = {
        nome: token.name || "Token",
        valores: ficha.atributos,
        riquezasFicha: new Map(Object.entries(ficha.riquezas)
          .filter(([, d]) => d !== "—")
          .map(([c, d]) => [Number(c), Number(d.slice(1))] as
            [number, number])),
        custo: custoRecurso
          ? { recurso: custoRecurso === "par" ? "PR" as const : "PA" as const,
              saldo: saldos[custoRecurso] }
          : null,
        soMestre: !token.visible || ficha.tipo === "ameaca",
        efeitoTeste: efeitoLiquidoTeste(ficha.vantagem, ficha.desvantagem),
        cargasTeste: {
          vantagem: ficha.vantagem, desvantagem: ficha.desvantagem,
        },
      };
      const assinatura = JSON.stringify([
        token.id, externo.nome, externo.valores,
        [...externo.riquezasFicha], externo.custo, externo.soMestre,
        externo.efeitoTeste, externo.cargasTeste,
      ]);
      if (menuDados && menuDadosTokenId === token.id) {
        // Mesmo token: só atualiza o externo se mudou — tipo,
        // atributo, CD e conjunto escolhidos sobrevivem.
        if (assinatura !== menuDadosAssinatura) {
          menuDadosAssinatura = assinatura;
          menuDados.atualizar(externo);
        }
        return;
      }
      menuDadosTokenId = token.id;
      menuDadosAssinatura = assinatura;
      ultimoHtmlDados = `menu-dados:${token.id}`;
      secao.innerHTML = "";
      menuDados = montarMenuRolagem(secao, {
        tokenId: token.id,
        atributoDefinido: null,
        livre: false,
        travado: false,
        tipoInicial: "teste",
        areaInicial: "",
        danoModoInicial: null,
        macroContexto: "",
        categoriaRiquezaInicial: 2,
        dadoRiquezaInicial: 0,
        modificadorInicial: modificadorGuiaDados,
        mostrarModificador: true,
        selecaoInicial: selecaoDeDados(dadosGuiaDados),
        dadosIniciais: dadosGuiaDados,
        cdInicial: 0,
        confirmacaoRiqueza: null,
        confirmarRiquezaExterna: true,
        envolverPopup: false,
        ...externo,
      }, {
        // Cancelar na guia não fecha painel: volta ao padrão
        // (Teste, CD 9, par 2d8 deslocado pelo efeito) para a
        // próxima rolagem.
        onCancelar: () => menuDados?.reiniciar(),
        // Rolou direto da guia: painel continua aberto, dados
        // na mesa; confirmação de Riqueza volta pelo fundo.
        onFechar: () => undefined,
        onMudou: (estado) => {
          dadosGuiaDados = estado.dados;
          modificadorGuiaDados = estado.modificador;
          pedirAlturaDoConteudo();
        },
      });
      menuDados.desenhar();
      return;
    }
  }
  if (tokenDadosAtual) return; // redesenho interno da avulsa
  menuDados = null;
  menuDadosTokenId = null;
  menuDadosAssinatura = "";
  // Avulsa também em par (padrão 2d8): clique troca um dos
  // dois, de novo no mesmo forma o par — sem botão de tirar.
  const parGuia = dadosGuiaDados.length >= 2
    ? dadosGuiaDados.slice(-2)
    : dadosGuiaDados.length === 1
      ? [dadosGuiaDados[0], dadosGuiaDados[0]] : [8, 8];
  const selecaoGuiaDados = selecaoDeDados(parGuia);
  const dados = DEGRAUS.map((faces) => {
    const qtd = selecaoGuiaDados[faces] ?? 0;
    return `<span class="seletor-dado">
        <button class="seletor-forma forma-d${faces}"
          data-dado-guia="${faces}"
          style="background:${CORES_DEGRAU[faces]}"
          title="d${faces}: clique troca um dado do par"
          aria-label="Selecionar d${faces} no conjunto">${faces}</button>
        ${qtd > 0 ? `<span class="seletor-selo">${qtd}</span>` : ""}
      </span>`;
  }).join("");
  const html = `<div class="guia-dados">
    <span class="seletor-dica">Rolagem avulsa — nenhum token com ficha acessível para Teste/Dano/Riqueza</span>
    <span class="seletor-dados">${dados}</span>
    <span class="seletor-dica">clique troca um dos dois · de novo no mesmo forma o par</span>
    <span class="dados-modificador">
      <button class="iconbtn" data-modificador="-1"
        aria-label="Diminuir o modificador">−</button>
      <span>modificador <strong>${modificadorGuiaDados > 0 ? "+" : ""}${modificadorGuiaDados}</strong></span>
      <button class="iconbtn" data-modificador="1"
        aria-label="Aumentar o modificador">+</button>
    </span>
    <span class="seletor-previa">Conjunto:
      <strong>${previaSelecao(selecaoGuiaDados, modificadorGuiaDados)}</strong></span>
    <button class="controle principal" data-dados-rolar>🎲 Rolar</button>
  </div>`;
  if (html === ultimoHtmlDados) return;
  ultimoHtmlDados = html;
  secao.innerHTML = html;
  secao.querySelectorAll<HTMLButtonElement>("[data-dado-guia]")
    .forEach((botao) => {
      const faces = Number(botao.dataset.dadoGuia);
      botao.addEventListener("click", () => {
        dadosGuiaDados = clicarDadoSelecao(parGuia, faces, 2);
        desenharDados();
        pedirAlturaDoConteudo();
      });
      botao.addEventListener("contextmenu", (e) => e.preventDefault());
    });
  secao.querySelectorAll<HTMLButtonElement>("[data-modificador]")
    .forEach((botao) => botao.addEventListener("click", () => {
      modificadorGuiaDados = ajustarModificador(
        modificadorGuiaDados, Number(botao.dataset.modificador));
      desenharDados();
      pedirAlturaDoConteudo();
    }));
  secao.querySelector("[data-dados-rolar]")
    ?.addEventListener("click", () => {
      // Sem token: popup livre como antes (0.0.13), já com o
      // conjunto/modificador da guia, sem tokenId — rolagem
      // livre não fabrica teste de iniciativa (revisão P0 6).
      void OBR.broadcast.sendMessage(CANAL_UI, {
        tipo: "abrir-popup-rolagem",
        tokenId: "",
        nome: nomeJogadorAtual(),
        atributo: null, atributos: {},
        tipoRolagem: "comum",
        selecao: Object.entries(selecaoGuiaDados)
          .filter(([, q]) => q > 0)
          .map(([f, q]) => `${f}:${q}`).join(","),
        modificador: modificadorGuiaDados,
        pa: 0, par: 0, soMestre: false,
      }, { destination: "LOCAL" }).catch(() => undefined);
    });
}


async function desenharUmaVez() {
  const minhaGeracao = ++geracaoDesenho;
  const htmlAntes = [ultimoHtmlFicha, ultimoHtmlBastidores, ultimoHtmlDados];
  const [combate, tokens, quem, selecao, jogadores] = await Promise.all([
    lerCombate(), tokensDaCena(), quemCacheado(), OBR.player.getSelection(),
    jogadoresAtuais(),
  ]);
  if (minhaGeracao !== geracaoDesenho) return;
  // Nome próprio da lista de jogadores já lida: alimenta o cache
  // da rolagem sem getName() no caminho crítico (v0.11.2).
  const eu = jogadores.find((j) => j.id === quem.id);
  if (eu?.name) nomeJogadorCache = eu.name;
  // Leveza (v0.10.0): só a guia visível é montada. Antes o HTML da
  // iniciativa era construído a cada redesenho mesmo com a ficha
  // aberta (e vice-versa via subguias) — esconder/colapsar não
  // economiza nada se o DOM já foi montado; não montar, sim.
  if (guiaAtual === "ficha") desenharFicha(tokens, quem, selecao, jogadores);
  if (guiaAtual === "bastidores") desenharBastidores(tokens, quem, combate, jogadores, selecao);
  if (guiaAtual === "dados") desenharDados(tokens, quem, selecao, combate);
  // Medir altura força layout (desliga overflow, mede, restaura —
  // com a rolagem guardada, v0.10.2): só quando o HTML da guia
  // mudou ou a guia trocou (leveza v0.11.0). Colapsar a lista e
  // trocar de guia pedem a medição direto, fora daqui.
  const htmlMudou = htmlAntes[0] !== ultimoHtmlFicha
    || htmlAntes[1] !== ultimoHtmlBastidores
    || htmlAntes[2] !== ultimoHtmlDados;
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
  if (deveIgnorarRedesenho(false, document.activeElement?.tagName)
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
  if (deveIgnorarRedesenho(false, document.activeElement?.tagName)
      && document.activeElement?.classList.contains("mini-valor")) return;
  pedirDesenhoCoalescido(imediato);
}

let painelIniciado = false;
OBR.onReady(() => {
  if (painelIniciado) return;
  painelIniciado = true;
  ouvirEstadoPainel();
  pedirEstadoPainel();
  exporContadoresConsole();
  // Guardas de impressão digital em todos os ouvintes (leveza
  // v0.11.0): antes player/party/metadados redesenhavam direto,
  // mesmo sem nada relevante ter mudado.
  // Escrita só-de-log não redesenha ficha/bastidores/dados:
  // impressão sem histórico (v0.11.2; log mora no popover dele).
  let ultimaImpressaoMetadados = "";
  OBR.scene.onMetadataChange((metadados) => {
    const impressao = impressaoMetadadosCena(
      metadados as Record<string, unknown>, CHAVE_INICIATIVA,
      { incluirHistorico: false });
    if (impressao === ultimaImpressaoMetadados) return;
    ultimaImpressaoMetadados = impressao;
    desenhar(false);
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
    // Dono saiu da mesa: o fundo atualiza a biblioteca local;
    // reler na próxima abertura da subguia, sem cache velho.
    entradasBiblioteca = null;
    jogadoresCache = jogadores.map(
      (j) => ({ id: j.id, name: j.name, role: j.role }));
    const impressao = impressaoGrupo(jogadores);
    if (impressao === ultimaImpressaoGrupo) return;
    ultimaImpressaoGrupo = impressao;
    desenhar(false);
  });
  OBR.scene.onReadyChange((pronta) => {
    if (pronta) {
      cacheImpressaoPainel.limpar();
      // Cena nova: estado da cena anterior não vaza (P0 8/P1 22).
      criacao = null; subida = null; mensagemFicha = "";
      // Cena mudou: fundo guardou os tokens de Jogador na
      // biblioteca local — reler ao abrir a subguia.
      entradasBiblioteca = null;
      mensagemBiblioteca = ""; editandoBibliotecaId = null;
      apagandoBibliotecaId = null; salvarPendenteBiblioteca = null;
      ultimoHtmlFicha = ""; ultimoHtmlBastidores = "";
      ultimoHtmlDados = ""; tokenDadosAtual = null;
      menuDados = null; menuDadosTokenId = null;
      menuDadosAssinatura = "";
      desenhar();
    }
  });
  desenhar();
});
