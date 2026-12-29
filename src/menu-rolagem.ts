import OBR from "@owlbear-rodeo/sdk";
import "./estilo-menu-rolagem.css";
import { CANAL_UI } from "./constantes";
import { escaparHtml } from "./texto";
import {
  CD_PADRAO_POPUP, CORES_DEGRAU, DEGRAUS, TIPOS_ROLAGEM, ajustarCd,
  adicionarDadoSelecao, ajustarModificador, aplicarPisoDano,
  clicarDadoSelecao,
  conjuntoDaSelecao, dadosPadraoTeste, definirCd, deslocarDadosDegrau,
  expandirSelecao, grauResultado, precisaPerguntarAtributo,
  previaSelecao, removerDadoSelecao, rolarConjunto, rolarDado,
  selecaoDeDados,
  simularCustoRiqueza, tipoContaIniciativa, tipoPedeAtributoCd,
  tipoRolagemValido, totalSelecao,
  type ResultadoCustoRiqueza, type SelecaoDados, type TipoRolagem,
} from "./rolador";

/**
 * Menu completo de rolagem, compartilhado (v0.13.7): o mesmo
 * menu vive no popup condensado (modal centralizado sobre todos
 * os menus, src/popup-rolagem.ts) e embutido na guia Dados para
 * o token da ficha (src/painel.ts) — o mesmo menu do atributo
 * clicado, rolando direto da guia, sem abrir popup.
 * Condensa o processo inteiro: tipos Comum/Teste de
 * Dificuldade/Dano/Riqueza, seleção de dados (par padrão 2d8;
 * clique troca um dos dois, clique de novo no mesmo forma o
 * par dele, sem botão de tirar; Dano nasce com um dado e o
 * clique adiciona mais, Riqueza seletor próprio de um dado),
 * atributo escolhido
 * quando o macro/atributo clicado não definiu, CD editável
 * (−/+, digitar; padrão 9), custo do Teste, prévia e
 * Cancelar/Rolar. Ao rolar, os dados vão para a mesa (camada
 * acima de tudo) e o resultado volta ao fundo, que revalida
 * acesso/privacidade/custo no estado fresco, registra o teste
 * na iniciativa e no log. Ameaça/oculto nunca transmite: só
 * quem rolou vê.
 */
export const ATRIBUTOS_ROLAGEM = ["FOR", "DES", "INT", "VON"] as const;
export type AtributoRolagem = typeof ATRIBUTOS_ROLAGEM[number];

export interface ConfirmacaoRiqueza {
  texto: string; categoria: number;
  dadoFinal: number; categoriaFinal: number; mudou: boolean;
}

export interface ConfigMenuRolagem {
  tokenId: string;
  nome: string;
  /** Atributo já definido pelo macro/atributo clicado: sem
   *  pergunta. Null = o menu pergunta FOR/DES/INT/VON no Teste. */
  atributoDefinido: AtributoRolagem | null;
  valores: Record<AtributoRolagem, number>;
  soMestre: boolean;
  /** Rolagem livre sem token: só Comum, sem Teste/Riqueza
   *  fabricado (revisão P0 6). */
  livre: boolean;
  /** Teste de macro (revisão P1 18): conjunto/tipo travados no
   *  padrão — quem ataca não controla os dados do teste do
   *  alvo. A CD continua editável (pedido do Mestre, v0.13.7:
   *  "a CD dos testes aparece travada — destravar"). */
  travado: boolean;
  tipoInicial: TipoRolagem;
  areaInicial: string;
  /** Dano pergunta Alvo/Área: null = ainda não escolheu. */
  danoModoInicial: boolean | null;
  /** Contexto de macro: volta no resultado para o fundo
   *  resolver o próximo alvo / dano ligado / crítico. */
  macroContexto: string;
  /** Riquezas da ficha por categoria (categoria -> faces). */
  riquezasFicha: Map<number, number>;
  categoriaRiquezaInicial: number;
  /** Dado de Riqueza inicial da categoria inicial (0 = nenhum). */
  dadoRiquezaInicial: number;
  modificadorInicial: number;
  /** Guia Dados edita o modificador do Comum no próprio menu;
   *  no popup ele veio montado da guia/ficha. */
  mostrarModificador: boolean;
  selecaoInicial: SelecaoDados;
  /** Dados iniciais na ordem dos cliques (guia Dados): a ordem
   *  decide qual dado do par sai no próximo clique. Sem isto,
   *  a ordem nasce da seleção expandida. */
  dadosIniciais?: readonly number[];
  /** Vantagem/desvantagem na ficha: o par padrão do Teste já
   *  nasce deslocado um degrau na escada (2d10/2d6). */
  efeitoTeste: "vantagem" | "desvantagem" | null;
  /** Cargas brutas dos dois lados (teto 4): coexistem no
   *  token; no menu se anulam e só a diferença (efeitoTeste)
   *  desloca o par. Cada Teste rolado consome 1 do dominante. */
  cargasTeste?: { vantagem: number; desvantagem: number };
  cdInicial: number;
  /** Custo do Teste: 1 PA no próprio turno; fora dele PR
   *  primeiro, depois PA. Null = sem PR e sem PA. */
  custo: { recurso: "PA" | "PR"; saldo: number } | null;
  /** Ataque/talento: autor já pagou PA/PR+PM ao declarar; o
   *  teste de esquiva/ataque não cobra de novo nem trava sem
   *  saldo (v0.15.8: segundo ataque gastava o último PA e o
   *  popup não deixava resolver). */
  custoJaPago?: boolean;
  confirmacaoRiqueza: ConfirmacaoRiqueza | null;
  /** Guia: a confirmação de Riqueza volta pelo popup do fundo
   *  depois que os dados assentam; o menu limpa o resultado. */
  confirmarRiquezaExterna: boolean;
  /** Popup: envolve no fundo modal centralizado. Guia: menu
   *  embutido, sem fundo nem caixa própria. */
  envolverPopup: boolean;
}

export interface EstadoMenuRolagem {
  selecao: SelecaoDados;
  /** Dados na ordem dos cliques, para a guia preservar a fila
   *  do par entre montagens. No Teste, sem o deslocamento da
   *  vantagem/desvantagem (base), para não deslocar de novo ao
   *  remontar. */
  dados: number[];
  modificador: number;
}

export interface MenuRolagem {
  desenhar(): void;
  /** Atualiza dados externos (nome, atributos, riquezas, custo)
   *  sem perder o estado do menu (tipo, CD, conjunto...). */
  atualizar(parcial: Partial<ConfigMenuRolagem>): void;
  rolar(): Promise<void>;
  reiniciar(): void;
  estado(): EstadoMenuRolagem;
}

const escapar = escaparHtml;
const sinal = (v: number) => `${v > 0 ? "+" : ""}${v}`;

function textoResultadoRiqueza(r: ResultadoCustoRiqueza): string {
  const sequencia = r.passos.map((p) =>
    `d${p.dado}=${p.valor}${p.depois === null ? " → esgota"
      : p.depois !== p.dado ? ` → d${p.depois}` : ""}`).join(" · ");
  if (!r.compraRealiza) {
    return `${sequencia} — esgotou antes de completar: `
      + "compra não se realiza e nada se perde.";
  }
  return `${sequencia} — compra realizada`
    + (r.esgotou
      ? r.categoriaFinal === 0 ? "; riqueza esgotada."
        : `; categoria cai para ${r.categoriaFinal} (dado novo manual).`
      : `; fica Riqueza ${r.categoriaFinal} (d${r.dadoFinal}).`);
}

export function montarMenuRolagem(
  container: HTMLElement,
  configInicial: ConfigMenuRolagem,
  callbacks: {
    onCancelar(): void;
    onFechar(): void;
    onMudou?(estado: EstadoMenuRolagem): void;
  },
): MenuRolagem {
  const config: ConfigMenuRolagem = { ...configInicial };
  const atributoDefinido = config.atributoDefinido;
  let tipo: TipoRolagem = config.livre ? "comum" : config.tipoInicial;
  let area = config.areaInicial;
  /** Dano pergunta explicitamente (0.0.9): alvo único (com Piso)
   *  ou área (bruto, sem piso) — null = ainda não escolheu, e o
   *  Rolar fica desabilitado até responder. */
  let danoEmArea: boolean | null = config.danoModoInicial;
  let categoriaCusto = Math.min(5, Math.max(1,
    config.categoriaRiquezaInicial || 2));
  let quantidadeCusto = 1;
  /** Dado de Riqueza selecionável (0.0.13): nasce o da
   *  ficha/categoria, mas o dono/mestre pode trocar d4–d10. */
  let dadoRiquezaEscolhido: number | null = null;
  const dadoRiqueza = () => dadoRiquezaEscolhido
    ?? config.riquezasFicha.get(categoriaCusto)
    ?? (categoriaCusto === config.categoriaRiquezaInicial
      ? config.dadoRiquezaInicial || 0 : 0);
  let resultadoRiqueza: ResultadoCustoRiqueza | null = null;
  // Seleção única na ordem dos cliques (Mestre, 2026-12-29):
  // Comum/Teste sempre um par; Dano nasce com um dado e aceita
  // mais (clique adiciona, clique direito tira um); Riqueza
  // tem seletor próprio. O conjunto de dano vive à parte para
  // trocar de tipo e voltar sem perder os dados a mais. O par do
  // Teste já nasce deslocado pela vantagem/desvantagem
  // (2d8 -> 2d10/2d6) e os cliques nele são literais, sem
  // deslocar de novo; sair do Teste volta à base.
  const deslocamentoEfeito = (
    efeito: ConfigMenuRolagem["efeitoTeste"],
  ) => efeito === "vantagem" ? 1 : efeito === "desvantagem" ? -1 : 0;
  const dadosIniciais = (config.dadosIniciais?.length
    ? [...config.dadosIniciais]
    : expandirSelecao(config.selecaoInicial))
    .filter((d) => (DEGRAUS as readonly number[]).includes(d));
  const parBase = dadosIniciais.length >= 2
    ? dadosIniciais.slice(-2)
    : dadosIniciais.length === 1
      ? [dadosIniciais[0], dadosIniciais[0]] : [8, 8];
  // Dano: conjunto próprio, um dado ao nascer (ou todos os
  // iniciais, quando o menu já abre em Dano / a guia guardou
  // um conjunto de dano com mais de dois dados).
  let dadosDano = tipo === "dano" || dadosIniciais.length > 2
    ? (dadosIniciais.length ? [...dadosIniciais] : [8])
    : [dadosIniciais[dadosIniciais.length - 1] ?? 8];
  // Comum nascido de um dado só (ex.: bloqueio do item) mantém
  // um dado; os demais nascem em par.
  let dados = tipo === "dano"
    ? [...dadosDano]
    : tipo === "comum" && dadosIniciais.length === 1
      ? [...dadosIniciais]
      : tipo === "teste"
        ? deslocarDadosDegrau(parBase,
            deslocamentoEfeito(config.efeitoTeste))
        : [...parBase];
  const dadosAtuais = (): number[] => dados;
  const selecaoEfetiva = (): SelecaoDados => selecaoDeDados(dados);
  function trocarTipo(novo: TipoRolagem) {
    if (novo === tipo) return;
    const base = tipo === "teste"
      ? deslocarDadosDegrau(dados,
          -deslocamentoEfeito(config.efeitoTeste))
      : dados;
    const par = base.length >= 2 ? base.slice(-2)
      : [base[0] ?? 8, base[0] ?? 8];
    dados = novo === "dano" ? [...dadosDano]
      : novo === "teste"
        ? deslocarDadosDegrau(par,
            deslocamentoEfeito(config.efeitoTeste))
        : novo === "comum" ? par
        : base;
    tipo = novo;
  }
  let modificador = Math.max(-99, Math.min(99,
    config.modificadorInicial || 0));
  let atributo: AtributoRolagem | null = atributoDefinido;
  /** CD editável (−/+, digitar), padrão 9 — destravada também
   *  no teste de macro (v0.13.7). */
  let cd = config.cdInicial > 0 ? config.cdInicial : CD_PADRAO_POPUP;
  let rolando = false;

  function desenhar() {
    const { nome, tokenId } = config;
    const confirmacaoRiqueza = config.confirmacaoRiqueza;
    if (confirmacaoRiqueza) {
      container.innerHTML = envolver(`<div class="popup-rolagem" role="dialog" aria-label="Riqueza de ${escapar(nome)}">
      <div class="popup-titulo">🪙 Riqueza · ${escapar(nome)}</div>
      <div class="popup-nota">${escapar(confirmacaoRiqueza.texto)}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar>Fechar sem aplicar</button>
        ${confirmacaoRiqueza.mudou && tokenId
          ? `<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>` : ""}
      </div>
    </div>`);
      ligar();
      callbacks.onMudou?.(estado());
      return;
    }
    const vazio = totalSelecao(selecaoEfetiva()) === 0;
    const pedeTeste = tipoPedeAtributoCd(tipo);
    const bonus = pedeTeste && atributo ? config.valores[atributo]
      : tipo === "comum" ? modificador : 0;
    const custo = config.custo;
    const dados = DEGRAUS.map((faces) => {
      const qtd = selecaoEfetiva()[faces] ?? 0;
      return `<span class="seletor-dado">
      <button class="seletor-forma forma-d${faces}" data-dado="${faces}"
        style="background:${CORES_DEGRAU[faces]}" ${rolando || config.travado ? "disabled" : ""}
        title="d${faces}: ${tipo === "dano"
          ? "clique adiciona um dado de dano, clique direito tira um"
          : "clique troca um dado do conjunto"}"
        aria-label="Selecionar d${faces} no conjunto">${faces}</button>
      ${qtd > 0 ? `<span class="seletor-selo">${qtd}</span>` : ""}
    </span>`;
    }).join("");
    container.innerHTML = envolver(`<div class="popup-rolagem${config.envolverPopup ? "" : " guia-dados-menu"}" role="dialog" aria-label="Rolagem de ${escapar(nome)}">
      <div class="popup-titulo">Rolagem · ${escapar(nome)}${
        pedeTeste && atributo
          ? ` · ${atributo} ${sinal(config.valores[atributo])}` : ""}</div>
      ${config.travado || config.livre ? "" : `<div class="popup-tipos">${TIPOS_ROLAGEM.map((t) => `
        <button data-tipo="${t.id}" class="${tipo === t.id ? "sel" : ""}"
          ${rolando ? "disabled" : ""}>${t.icone} ${t.rotulo}</button>`).join("")}
      </div>`}
      ${tipo === "dano" ? `
      <div class="popup-pergunta">Alvo ou área?</div>
      <div class="popup-tipos">
        <button data-dano-modo="unico" class="${danoEmArea === false ? "sel" : ""}"
          ${rolando ? "disabled" : ""}>Alvo</button>
        <button data-dano-modo="area" class="${danoEmArea === true ? "sel" : ""}"
          ${rolando ? "disabled" : ""}>Área</button>
      </div>
      ${danoEmArea ? `<div class="popup-linha"><span class="popup-rotulo">Área</span>
        <input class="popup-area" data-area value="${escapar(area)}"
          placeholder="Onde o dano se aplica" ${rolando ? "disabled" : ""}
          aria-label="Área do dano" /></div>` : ""}` : ""}
      ${tipo === "riqueza" ? `
      <div class="popup-linha"><span class="popup-rotulo">Custo</span>
        <span class="popup-atributos">${[1, 2, 3, 4, 5].map((c) => `
          <button data-categoria-custo="${c}"
            class="${categoriaCusto === c ? "sel" : ""}"
            ${rolando ? "disabled" : ""}>${c}</button>`).join("")}
        </span></div>
      <div class="popup-linha"><span class="popup-rotulo">Rolagens</span>
        <span class="popup-atributos">${[1, 2, 3, 4].map((q) => `
          <button data-quantidade-custo="${q}"
            class="${quantidadeCusto === q ? "sel" : ""}"
            ${rolando ? "disabled" : ""}>x${q}</button>`).join("")}
        </span></div>
      <div class="popup-linha"><span class="popup-rotulo">Dado</span>
        <span class="popup-atributos">${[4, 6, 8, 10].map((d) => `
          <button data-dado-riqueza="${d}"
            class="${dadoRiqueza() === d ? "sel" : ""}"
            ${rolando ? "disabled" : ""}>d${d}</button>`).join("")}
        </span></div>
      <div class="popup-nota">${dadoRiqueza()
        ? `Dado de Riqueza selecionado: d${dadoRiqueza()} (categoria ${categoriaCusto})`
        : "Selecione o dado de Riqueza (d4–d10)"}</div>
      ${resultadoRiqueza ? `<div class="popup-nota">${escapar(
        textoResultadoRiqueza(resultadoRiqueza))}</div>` : ""}` : `
      <div class="seletor-dados">${dados}</div>
      <div class="seletor-dica">${config.travado
        ? "Teste do macro: conjunto fixo, CD editável"
        : tipo === "dano"
          ? "clique adiciona dado de dano · clique direito tira um"
          : dadosAtuais().length === 1
            ? "clique troca o dado"
            : "clique troca um dos dois · de novo no mesmo forma o par"}${pedeTeste
        && (config.cargasTeste?.vantagem || config.cargasTeste?.desvantagem)
        ? ` · ${[
            config.cargasTeste.vantagem
              ? `🔺 Vantagem ×${config.cargasTeste.vantagem}` : "",
            config.cargasTeste.desvantagem
              ? `🔻 Desvantagem ×${config.cargasTeste.desvantagem}` : "",
          ].filter(Boolean).join(" · ")}: `
          + (config.efeitoTeste
            ? `diferença aplica ${config.efeitoTeste}, par um degrau `
              + `${config.efeitoTeste === "vantagem" ? "acima" : "abaixo"}`
            : "se anulam, sem deslocar o par")
          + " · consome 1 ao rolar o Teste"
        : pedeTeste && config.efeitoTeste
        ? ` · ${config.efeitoTeste}: par um degrau `
          + `${config.efeitoTeste === "vantagem" ? "acima" : "abaixo"}`
        : ""}</div>`}
      ${tipo === "comum" && config.mostrarModificador ? `
      <div class="popup-linha"><span class="popup-rotulo">Modificador</span>
        <span class="popup-cd">
          <button data-modificador="-1" ${rolando ? "disabled" : ""} aria-label="Diminuir o modificador">−</button>
          <b>${sinal(modificador)}</b>
          <button data-modificador="1" ${rolando ? "disabled" : ""} aria-label="Aumentar o modificador">+</button>
        </span></div>` : ""}
      ${pedeTeste && precisaPerguntarAtributo(atributoDefinido) ? `
      <div class="popup-linha"><span class="popup-rotulo">Atributo</span>
        <span class="popup-atributos">${ATRIBUTOS_ROLAGEM.map((a) => `
          <button data-atributo="${a}" class="${atributo === a ? "sel" : ""}"
            ${rolando ? "disabled" : ""}>${a} ${sinal(config.valores[a])}</button>`).join("")}
        </span></div>` : ""}
      ${pedeTeste ? `<div class="popup-nota">${config.custoJaPago
        ? "Custo já pago pelo autor: este teste não consome PA/PR"
        : custo && custo.saldo > 0
        ? `Teste consome 1 ${custo.recurso} (restam ${custo.saldo})`
        : "Sem PR e sem PA: o teste não pode rolar (decisão manual do mestre fora do popup)"}</div>` : ""}
      ${pedeTeste ? `<div class="popup-linha popup-linha-cd"><span class="popup-rotulo">CD</span>
        <span class="popup-cd">
          <button data-cd="-1" ${rolando ? "disabled" : ""} aria-label="Diminuir CD">−</button>
          <input class="popup-cd-valor" data-cd-valor type="number"
            min="0" max="99" step="1" value="${cd}"
            ${rolando ? "disabled" : ""} aria-label="CD do teste" />
          <button data-cd="1" ${rolando ? "disabled" : ""} aria-label="Aumentar CD">+</button>
        </span></div>` : ""}
      <div class="popup-previa">${tipo === "riqueza"
        ? `Custo Riqueza ${categoriaCusto}x${quantidadeCusto}${dadoRiqueza() ? ` · d${dadoRiqueza()}` : ""}`
        : `${escapar(previaSelecao(selecaoEfetiva(), bonus))}${
          pedeTeste ? ` contra CD ${cd}` : ""}${
          tipo === "dano" ? (danoEmArea === null
            ? " · escolha Alvo ou Área"
            : danoEmArea ? " · bruto, sem piso" : " · com Piso de Dano") : ""}`}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar ${rolando ? "disabled" : ""}>${resultadoRiqueza ? "Fechar sem aplicar" : "Cancelar"}</button>
        ${resultadoRiqueza && resultadoRiqueza.compraRealiza
          && (resultadoRiqueza.dadoFinal !== dadoRiqueza()
            || resultadoRiqueza.categoriaFinal !== categoriaCusto)
          ? `<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>`
          : `<button class="popup-rolar" data-rolar
          ${rolando || (tipo === "dano" && danoEmArea === null)
            || (tipo !== "riqueza" && vazio)
            || (tipo === "riqueza" && !dadoRiqueza())
            || (pedeTeste && (!atributo
              || (!config.custoJaPago && (!custo || custo.saldo <= 0)))) ? "disabled" : ""}>${rolando ? "Rolando…" : "🎲 Rolar"}</button>`}
      </div>
    </div>`);
    ligar();
    callbacks.onMudou?.(estado());
  }

  function envolver(html: string): string {
    return config.envolverPopup
      ? `<div class="popup-rolagem-fundo">${html}</div>` : html;
  }

  function estado(): EstadoMenuRolagem {
    // Teste volta à base (sem vantagem/desvantagem) para a guia
    // remontar sem deslocar de novo; os demais vão como estão.
    const dadosEstado = tipo === "teste"
      ? deslocarDadosDegrau(dados,
          -deslocamentoEfeito(config.efeitoTeste))
      : [...dados];
    return {
      selecao: selecaoDeDados(dadosEstado),
      dados: dadosEstado, modificador,
    };
  }

  function ligar() {
    container.querySelectorAll<HTMLButtonElement>("[data-dado]")
      .forEach((b) => {
        const faces = Number(b.dataset.dado);
        b.addEventListener("click", () => {
          if (rolando || config.travado) return;
          if (tipo === "dano") {
            // Dano aceita mais de um dado: clique adiciona.
            dadosDano = adicionarDadoSelecao(dadosDano, faces);
            dados = [...dadosDano];
          } else {
            // Par no Comum/Teste (e um dado no Comum nascido de
            // um dado só): clique troca, sem tirar.
            const quantidade = tipo === "comum" ? dados.length : 2;
            dados = clicarDadoSelecao(dados, faces, quantidade);
          }
          desenhar();
        });
        b.addEventListener("contextmenu", (e) => {
          // Não abre o menu do navegador; no Dano, clique
          // direito tira um dado do degrau clicado.
          e.preventDefault();
          if (rolando || config.travado || tipo !== "dano") return;
          dadosDano = removerDadoSelecao(dadosDano, faces);
          dados = [...dadosDano];
          desenhar();
        });
      });
    container.querySelectorAll<HTMLButtonElement>("[data-tipo]")
      .forEach((b) => b.addEventListener("click", () => {
        trocarTipo(tipoRolagemValido(b.dataset.tipo));
        resultadoRiqueza = null;
        desenhar();
      }));
    container.querySelectorAll<HTMLButtonElement>("[data-dano-modo]")
      .forEach((b) => b.addEventListener("click", () => {
        danoEmArea = b.dataset.danoModo === "area";
        desenhar();
      }));
    container.querySelectorAll<HTMLButtonElement>("[data-categoria-custo]")
      .forEach((b) => b.addEventListener("click", () => {
        categoriaCusto = Number(b.dataset.categoriaCusto);
        dadoRiquezaEscolhido = null;
        resultadoRiqueza = null;
        desenhar();
      }));
    container.querySelectorAll<HTMLButtonElement>("[data-quantidade-custo]")
      .forEach((b) => b.addEventListener("click", () => {
        quantidadeCusto = Number(b.dataset.quantidadeCusto);
        resultadoRiqueza = null;
        desenhar();
      }));
    container.querySelectorAll<HTMLButtonElement>("[data-dado-riqueza]")
      .forEach((b) => b.addEventListener("click", () => {
        dadoRiquezaEscolhido = Number(b.dataset.dadoRiqueza);
        resultadoRiqueza = null;
        desenhar();
      }));
    container.querySelector("[data-aplicar-riqueza]")
      ?.addEventListener("click", () => {
        const confirmacaoRiqueza = config.confirmacaoRiqueza;
        const aplicar = confirmacaoRiqueza
          ? { categoria: confirmacaoRiqueza.categoria,
              dadoFinal: confirmacaoRiqueza.dadoFinal,
              categoriaFinal: confirmacaoRiqueza.categoriaFinal }
          : resultadoRiqueza
            ? { categoria: categoriaCusto,
                dadoFinal: resultadoRiqueza.dadoFinal,
                categoriaFinal: resultadoRiqueza.categoriaFinal }
            : null;
        if (!aplicar) return;
        // Atualizar a ficha só com esta confirmação do dono/mestre.
        void OBR.broadcast.sendMessage(CANAL_UI, {
          tipo: "riqueza-aplicar", tokenId: config.tokenId, ...aplicar,
        }, { destination: "LOCAL" }).catch(() => undefined);
        callbacks.onFechar();
      });
    container.querySelector<HTMLInputElement>("[data-area]")
      ?.addEventListener("input", (e) => {
        area = (e.target as HTMLInputElement).value;
      });
    container.querySelectorAll<HTMLButtonElement>("[data-atributo]")
      .forEach((b) => b.addEventListener("click", () => {
        atributo = b.dataset.atributo as AtributoRolagem;
        desenhar();
      }));
    container.querySelectorAll<HTMLButtonElement>("[data-modificador]")
      .forEach((b) => b.addEventListener("click", () => {
        modificador = ajustarModificador(
          modificador, Number(b.dataset.modificador));
        desenhar();
      }));
    container.querySelectorAll<HTMLButtonElement>("[data-cd]")
      .forEach((b) => b.addEventListener("click", () => {
        cd = ajustarCd(cd, Number(b.dataset.cd));
        desenhar();
      }));
    // CD digitável (v0.13.7): digitar atualiza sem redesenhar
    // (não rouba o foco); sair do campo redesenha a prévia.
    const campoCd = container.querySelector<HTMLInputElement>(
      "[data-cd-valor]");
    campoCd?.addEventListener("input", () => {
      if (campoCd.value.trim() === "") return;
      cd = definirCd(Number(campoCd.value));
    });
    campoCd?.addEventListener("change", () => {
      cd = definirCd(Number(campoCd.value));
      desenhar();
    });
    container.querySelector("[data-cancelar]")
      ?.addEventListener("click", () => {
        if (rolando) return;
        callbacks.onCancelar();
      });
    container.querySelector("[data-rolar]")
      ?.addEventListener("click", () => {
        void rolar();
      });
  }

  async function rolar() {
    if (rolando) return;
    if (tipo === "riqueza") { await rolarRiqueza(); return; }
    if (totalSelecao(selecaoEfetiva()) === 0) return;
    if (tipo === "dano" && danoEmArea === null) return;
    if (tipoPedeAtributoCd(tipo)
        && (!atributo || (!config.custoJaPago
          && (!config.custo || config.custo.saldo <= 0)))) return;
    rolando = true;
    desenhar();
    try {
      await rolarInterno();
    } finally {
      // Nunca preso em "Rolando…" (revisão P2 31).
      rolando = false;
      desenhar();
    }
  }

  async function rolarInterno() {
    const { nome } = config;
    const pedeTeste = tipoPedeAtributoCd(tipo);
    const bonus = pedeTeste && atributo ? config.valores[atributo]
      : tipo === "comum" ? modificador : 0;
    const resultado = rolarConjunto(conjuntoDaSelecao(selecaoEfetiva()), bonus);
    const grau = grauResultado(resultado.total, cd);
    // Dano (§1.8): alvo único com Piso, área bruto sem piso.
    // Atributo não entra; não aplica PV sozinho.
    const dano = tipo === "dano"
      ? aplicarPisoDano(resultado.dados, danoEmArea === true) : null;
    const total = dano ? dano.final : resultado.total;
    const rotuloTipo = TIPOS_ROLAGEM.find((t) => t.id === tipo)!;
    const rotulo = tipo === "teste" && atributo
      ? `${nome} · ${atributo}`
      : tipo === "dano"
        ? `${nome} · dano ${danoEmArea
          ? `em área${area.trim() ? ` [${area.trim()}]` : ""} (bruto)`
          : `alvo único (bruto ${dano!.bruto})`}`
        : `${nome} · rolagem comum`;
    const transmitida = {
      id: `rolagem-${Date.now().toString(36)}`,
      rotulo: `${rotuloTipo.icone} ${rotulo}`,
      dados: resultado.dados, total,
      resumo: resultado.resumo, notacao: resultado.notacao,
      // Só Teste de Dificuldade tem CD/grau na notificação.
      ...(pedeTeste ? { cd } : {}),
    };
    const entrada = tipo === "teste" && atributo
      ? `${nome} rolou ${atributo}: ${resultado.notacao} = `
        + `${resultado.total} (${resultado.resumo}) · CD ${cd} → ${grau.rotulo}`
      : tipo === "dano" && dano
        ? danoEmArea
          ? `${nome} rolou dano em área${area.trim() ? ` [${area.trim()}]` : ""}: `
            + `${resultado.notacao} = ${dano.bruto} bruto (${resultado.resumo}), `
            + "sem Piso; Esquiva do defensor reduz à metade"
          : `${nome} rolou dano alvo único: ${resultado.notacao} bruto `
            + `${dano.bruto} (${resultado.resumo}) → ${dano.final} com Piso de Dano`
        : `${nome} rolou comum: ${resultado.notacao} = `
          + `${resultado.total} (${resultado.resumo})`;
    await enviarResultado(transmitida, entrada, pedeTeste
      ? resultado.total >= cd : undefined, true, undefined,
      pedeTeste ? { total: resultado.total, cd } : undefined);
  }

  async function rolarRiqueza() {
    const dadoInicial = dadoRiqueza();
    if (!dadoInicial || resultadoRiqueza) return;
    rolando = true;
    desenhar();
    try {
      await rolarRiquezaInterno(dadoInicial);
    } finally {
      rolando = false;
      desenhar();
    }
  }

  async function rolarRiquezaInterno(dadoInicial: number) {
    const { nome } = config;
    // Sequência do custo (§4.1): o dado desce a cada 1 rolado.
    resultadoRiqueza = simularCustoRiqueza(
      categoriaCusto, dadoInicial, quantidadeCusto,
      (faces) => rolarDado(faces));
    const r = resultadoRiqueza;
    const transmitida = {
      id: `rolagem-${Date.now().toString(36)}`,
      rotulo: `🪙 ${nome} · riqueza ${categoriaCusto}x${quantidadeCusto}`,
      dados: r.passos.map((p) => ({ faces: p.dado, valor: p.valor })),
      total: r.compraRealiza
        ? (r.dadoFinal ? `d${r.dadoFinal}` : "esgotou")
        : "não comprou",
      resumo: textoResultadoRiqueza(r),
      // Resultado completo na notificação (0.0.17): sequência,
      // descida/esgotamento e compra realizada ou não.
      detalhe: textoResultadoRiqueza(r),
      notacao: `Riqueza ${categoriaCusto}x${quantidadeCusto}`,
    };
    const entrada = `${nome} rolou riqueza ${categoriaCusto}x${quantidadeCusto}: `
      + textoResultadoRiqueza(r);
    // Fecha ao rolar, como todos os tipos (0.0.13): dado nunca
    // atrás do menu. Se a compra mudou a riqueza, o fundo reabre
    // só a confirmação depois que os dados assentam; a ficha
    // continua mudando só com confirmação do dono/mestre. Na
    // guia o menu continua aberto e limpa o resultado — a
    // confirmação externa é a mesma do popup.
    const mudou = r.compraRealiza
      && (r.dadoFinal !== dadoInicial
        || r.categoriaFinal !== categoriaCusto);
    await enviarResultado(transmitida, entrada, undefined, true,
      mudou && config.tokenId ? {
        categoria: categoriaCusto, dadoFinal: r.dadoFinal ?? 0,
        categoriaFinal: r.categoriaFinal,
        texto: textoResultadoRiqueza(r),
      } : undefined);
    if (config.confirmarRiquezaExterna) resultadoRiqueza = null;
  }

  async function enviarResultado(
    transmitida: Record<string, unknown>, entrada: string,
    sucesso: boolean | undefined, fechar = true,
    riquezaConfirmar?: { categoria: number; dadoFinal: number;
      categoriaFinal: number; texto: string },
    teste?: { total: number; cd: number },
  ) {
    // Resultado ao fundo ANTES de fechar: registra teste/log e, se
    // PA/PR já esgotaram, passa o turno automaticamente.
    await OBR.broadcast.sendMessage(CANAL_UI, {
      tipo: "popup-rolagem-resultado", tokenId: config.tokenId,
      nome: config.nome, atributo,
      tipoRolagem: tipo, contaIniciativa: tipoContaIniciativa(tipo),
      sucesso, soMestre: config.soMestre, entrada,
      nomeToken: config.nome, riquezaConfirmar,
      macroContexto: config.macroContexto,
      testeTotal: teste?.total, testeCd: teste?.cd,
      // Id de idempotência (revisão P0 7): broadcast duplicado
      // não registra teste/log/custo duas vezes no fundo.
      resultadoId: transmitida.id,
    }, { destination: "LOCAL" }).catch(() => undefined);
    // Dados sobre a mesa: SÓ aviso local ao fundo, que revalida
    // dono/visibilidade no estado fresco e transmite aos outros
    // clientes se for público (revisão P0 6) — o menu não decide
    // privacidade com a foto da abertura.
    void OBR.broadcast.sendMessage(CANAL_UI,
      { tipo: "rolagem-mesa", tokenId: config.tokenId, ...transmitida },
      { destination: "LOCAL" }).catch(() => undefined);
    if (fechar) callbacks.onFechar();
  }

  return {
    desenhar,
    atualizar(parcial) {
      // Vantagem/desvantagem entrou, saiu ou trocou com o menu
      // aberto: o par do Teste desloca junto na escada.
      if (parcial.efeitoTeste !== undefined
          && parcial.efeitoTeste !== config.efeitoTeste
          && tipo === "teste") {
        dados = deslocarDadosDegrau(dados,
          deslocamentoEfeito(parcial.efeitoTeste)
            - deslocamentoEfeito(config.efeitoTeste));
      }
      Object.assign(config, parcial);
      desenhar();
    },
    rolar,
    reiniciar() {
      tipo = config.livre ? "comum" : config.tipoInicial;
      atributo = atributoDefinido;
      cd = config.cdInicial > 0 ? config.cdInicial : CD_PADRAO_POPUP;
      dadosDano = [8];
      dados = tipo === "teste"
        ? dadosPadraoTeste(config.efeitoTeste)
        : tipo === "dano" ? [8] : [8, 8];
      modificador = 0;
      danoEmArea = config.danoModoInicial;
      area = config.areaInicial;
      categoriaCusto = Math.min(5, Math.max(1,
        config.categoriaRiquezaInicial || 2));
      quantidadeCusto = 1;
      dadoRiquezaEscolhido = null;
      resultadoRiqueza = null;
      desenhar();
    },
    estado,
  };
}
