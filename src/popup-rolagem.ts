import OBR from "@owlbear-rodeo/sdk";
import "./estilo-mesa.css";
import { CANAL_UI } from "./constantes";
import { escaparHtml } from "./texto";
import {
  CD_PADRAO_POPUP, CORES_DEGRAU, DEGRAUS, TIPOS_ROLAGEM, ajustarCd,
  ajustarSelecao, aplicarPisoDano, conjuntoDaSelecao, grauResultado,
  precisaPerguntarAtributo, previaSelecao, rolarConjunto, rolarDado,
  selecaoPadrao, simularCustoRiqueza, tipoContaIniciativa,
  tipoPedeAtributoCd, tipoRolagemValido, totalSelecao,
  type ResultadoCustoRiqueza, type SelecaoDados, type TipoRolagem,
} from "./rolador";

/**
 * Popup condensado de rolagem (0.0.8): modal centralizado sobre
 * todos os menus — abrir fechou painel e editores de quem rola
 * (fundo.ts). Condensa o processo inteiro: seleção de dados
 * (esquerdo adiciona, direito tira, selo, padrão 2d8), atributo
 * só quando o macro não definiu, CD logo abaixo (padrão 9),
 * prévia e Cancelar/Rolar. Ao rolar, os dados vão para a mesa
 * (camada acima de tudo) e o resultado volta ao fundo, que
 * registra o teste na iniciativa e no log. Ameaça/oculto nunca
 * transmite: só quem rolou vê.
 */
const parametros = new URLSearchParams(location.search);
const tokenId = parametros.get("token") ?? "";
const nome = parametros.get("nome") || "Token";
const atributoDefinido = parametros.get("atributo") || null;
const soMestre = parametros.get("mestre") === "1";
const ATRIBUTOS = ["FOR", "DES", "INT", "VON"] as const;
type Atributo = typeof ATRIBUTOS[number];
const valores = Object.fromEntries(ATRIBUTOS.map((a) =>
  [a, Number(parametros.get(a.toLowerCase())) || 0])) as Record<Atributo, number>;

const livre = parametros.get("livre") === "1";
let tipo: TipoRolagem = livre ? "comum"
  : tipoRolagemValido(parametros.get("tipo"));
let area = parametros.get("area") ?? "";
/** Dano pergunta explicitamente (0.0.9): alvo único (com Piso)
 *  ou área (bruto, sem piso) — null = ainda não escolheu, e o
 *  Rolar fica desabilitado até responder. */
let danoEmArea: boolean | null =
  parametros.get("dano-modo") === "area" ? true
    : parametros.get("dano-modo") === "alvo" ? false : null;
/** Contexto de macro (0.0.18): volta no resultado para o fundo
 *  resolver o próximo alvo / dano ligado / crítico. */
const macroContexto = parametros.get("macro-contexto") ?? "";
/** Teste de macro (revisão P1 18): quem ataca NÃO controla CD,
 *  dados nem tipo do teste do alvo — travados no padrão
 *  (2d8 contra CD 9, atributo do macro). */
const travado = parametros.get("trava") === "1";
// `livre` (guia Dados, sem token): só Comum, sem Teste/Riqueza
// fabricado com CD/dados editáveis (revisão P0 6).
/** Riquezas da ficha por categoria (ex.: "1:4,2:6"), se vieram. */
const riquezasFicha = new Map<number, number>(
  (parametros.get("riquezas") ?? "").split(",").filter(Boolean)
    .map((par) => par.split(":").map(Number) as [number, number]));
let categoriaCusto = Math.min(5, Math.max(1,
  Number(parametros.get("categoria-riqueza")) || 2));
let quantidadeCusto = 1;
/** Dado de Riqueza selecionável no popup (0.0.13): nasce o da
 *  ficha/categoria, mas o dono/mestre pode trocar d4–d10. */
let dadoRiquezaEscolhido: number | null = null;
const dadoRiqueza = () => dadoRiquezaEscolhido
  ?? riquezasFicha.get(categoriaCusto)
  ?? (categoriaCusto === Number(parametros.get("categoria-riqueza"))
    ? Number(parametros.get("dado-riqueza")) || 0 : 0);
let resultadoRiqueza: ResultadoCustoRiqueza | null = null;
/** Seleção/modificador vindos da guia Dados (0.0.13): a rolagem
 *  livre abre este popup já com o conjunto montado na guia. */
let selecao: SelecaoDados = (() => {
  const base = selecaoPadrao();
  const param = parametros.get("selecao");
  if (!param) return base;
  const escolhida: Record<number, number> = {};
  let total = 0;
  for (const par of param.split(",")) {
    const [faces, qtd] = par.split(":").map(Number);
    if (DEGRAUS.includes(faces as typeof DEGRAUS[number]) && qtd > 0) {
      // Teto TOTAL de dados (revisão P2 31): 12 por degrau
      // somava 60 e rolarConjunto lançava acima de 12.
      const aceitos = Math.min(12 - total, Math.floor(qtd));
      if (aceitos > 0) { escolhida[faces] = aceitos; total += aceitos; }
    }
  }
  return totalSelecao(escolhida) ? escolhida : base;
})();
const modificadorComum = Math.max(-99, Math.min(99,
  Number(parametros.get("modificador")) || 0));
/** Confirmação de riqueza reaberta após os dados assentarem
 *  (0.0.13): o popup fecha ao rolar — dado nunca atrás do menu —
 *  e só a confirmação de aplicar na ficha volta depois. */
const confirmacaoRiqueza = parametros.get("confirmacao-riqueza") === "1"
  ? {
    texto: parametros.get("resultado-riqueza") ?? "",
    categoria: Math.min(5, Math.max(1,
      Number(parametros.get("categoria-riqueza")) || 2)),
    dadoFinal: Number(parametros.get("dado-final")) || 0,
    categoriaFinal: Number(parametros.get("categoria-final")) || 0,
    mudou: parametros.get("riqueza-mudou") === "1",
  } : null;
let atributo: Atributo | null =
  ATRIBUTOS.includes(atributoDefinido as Atributo)
    ? atributoDefinido as Atributo : null;
let cd = CD_PADRAO_POPUP;
let rolando = false;
/** Custo do Teste (0.0.12): 1 PA no próprio turno; fora dele
 *  PAr primeiro, depois PA — recurso e saldo vêm do fundo, que
 *  lê o combate ao abrir; sem PAr e sem PA, avisa e não rola. */
const custoParam = parametros.get("custo");
const recursoCusto = custoParam === "par" ? "PAr"
  : custoParam === "pa" ? "PA" : null;
const saldoCusto = Math.max(0, Number(parametros.get("saldo")) || 0);

const app = document.getElementById("app")!;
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

function desenhar() {
  if (confirmacaoRiqueza) {
    app.innerHTML = `<div class="popup-rolagem-fundo">
    <div class="popup-rolagem" role="dialog" aria-label="Riqueza de ${escapar(nome)}">
      <div class="popup-titulo">🪙 Riqueza · ${escapar(nome)}</div>
      <div class="popup-nota">${escapar(confirmacaoRiqueza.texto)}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar>Fechar sem aplicar</button>
        ${confirmacaoRiqueza.mudou && tokenId
          ? `<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>` : ""}
      </div>
    </div>
  </div>`;
    ligar();
    return;
  }
  const vazio = totalSelecao(selecao) === 0;
  const pedeTeste = tipoPedeAtributoCd(tipo);
  const bonus = pedeTeste && atributo ? valores[atributo]
    : tipo === "comum" ? modificadorComum : 0;
  const dados = DEGRAUS.map((faces) => {
    const qtd = selecao[faces] ?? 0;
    return `<span class="seletor-dado">
      <button class="seletor-forma forma-d${faces}" data-dado="${faces}"
        style="background:${CORES_DEGRAU[faces]}" ${rolando || travado ? "disabled" : ""}
        title="d${faces}: clique adiciona, clique direito tira"
        aria-label="Adicionar um d${faces} ao conjunto">${faces}</button>
      ${qtd > 0 ? `<span class="seletor-selo">${qtd}</span>
      <button class="seletor-tirar" data-tirar="${faces}"
        ${rolando || travado ? "disabled" : ""}
        aria-label="Tirar um d${faces} do conjunto">−</button>` : ""}
    </span>`;
  }).join("");
  app.innerHTML = `<div class="popup-rolagem-fundo">
    <div class="popup-rolagem" role="dialog" aria-label="Rolagem de ${escapar(nome)}">
      <div class="popup-titulo">Rolagem · ${escapar(nome)}${
        pedeTeste && atributoDefinido && atributo
          ? ` · ${atributo} ${sinal(valores[atributo])}` : ""}</div>
      ${travado || livre ? "" : `<div class="popup-tipos">${TIPOS_ROLAGEM.map((t) => `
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
      <div class="seletor-dica">${travado
        ? "Teste do macro: conjunto e CD fixos"
        : "clique adiciona · clique direito tira"}</div>`}
      ${pedeTeste && precisaPerguntarAtributo(atributoDefinido) ? `
      <div class="popup-linha"><span class="popup-rotulo">Atributo</span>
        <span class="popup-atributos">${ATRIBUTOS.map((a) => `
          <button data-atributo="${a}" class="${atributo === a ? "sel" : ""}"
            ${rolando ? "disabled" : ""}>${a} ${sinal(valores[a])}</button>`).join("")}
        </span></div>` : ""}
      ${pedeTeste ? `<div class="popup-nota">${recursoCusto && saldoCusto > 0
        ? `Teste consome 1 ${recursoCusto} (restam ${saldoCusto})`
        : "Sem PAr e sem PA: o teste não pode rolar (decisão manual do mestre fora do popup)"}</div>` : ""}
      ${pedeTeste ? `<div class="popup-linha"><span class="popup-rotulo">CD</span>
        <span class="popup-cd">
          <button data-cd="-1" ${rolando || travado ? "disabled" : ""} aria-label="Diminuir CD">−</button>
          <b>${cd}</b>
          <button data-cd="1" ${rolando || travado ? "disabled" : ""} aria-label="Aumentar CD">+</button>
        </span></div>` : ""}
      <div class="popup-previa">${tipo === "riqueza"
        ? `Custo Riqueza ${categoriaCusto}x${quantidadeCusto}${dadoRiqueza() ? ` · d${dadoRiqueza()}` : ""}`
        : `${escapar(previaSelecao(selecao, bonus))}${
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
            || (pedeTeste && (!atributo || !recursoCusto || saldoCusto <= 0)) ? "disabled" : ""}>${rolando ? "Rolando…" : "🎲 Rolar"}</button>`}
      </div>
    </div>
  </div>`;
  ligar();
}

function ligar() {
  const ajustar = (faces: number, delta: number) => {
    if (rolando) return;
    selecao = ajustarSelecao(selecao, faces, delta);
    desenhar();
  };
  app.querySelectorAll<HTMLButtonElement>("[data-dado]").forEach((b) => {
    const faces = Number(b.dataset.dado);
    b.addEventListener("click", () => ajustar(faces, 1));
    b.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      ajustar(faces, -1);
    });
  });
  app.querySelectorAll<HTMLButtonElement>("[data-tirar]").forEach((b) =>
    b.addEventListener("click", () => ajustar(Number(b.dataset.tirar), -1)));
  app.querySelectorAll<HTMLButtonElement>("[data-tipo]").forEach((b) =>
    b.addEventListener("click", () => {
      tipo = tipoRolagemValido(b.dataset.tipo);
      resultadoRiqueza = null;
      desenhar();
    }));
  app.querySelectorAll<HTMLButtonElement>("[data-dano-modo]").forEach((b) =>
    b.addEventListener("click", () => {
      danoEmArea = b.dataset.danoModo === "area";
      desenhar();
    }));
  app.querySelectorAll<HTMLButtonElement>("[data-categoria-custo]")
    .forEach((b) => b.addEventListener("click", () => {
      categoriaCusto = Number(b.dataset.categoriaCusto);
      dadoRiquezaEscolhido = null;
      resultadoRiqueza = null;
      desenhar();
    }));
  app.querySelectorAll<HTMLButtonElement>("[data-quantidade-custo]")
    .forEach((b) => b.addEventListener("click", () => {
      quantidadeCusto = Number(b.dataset.quantidadeCusto);
      resultadoRiqueza = null;
      desenhar();
    }));
  app.querySelectorAll<HTMLButtonElement>("[data-dado-riqueza]")
    .forEach((b) => b.addEventListener("click", () => {
      dadoRiquezaEscolhido = Number(b.dataset.dadoRiqueza);
      resultadoRiqueza = null;
      desenhar();
    }));
  app.querySelector("[data-aplicar-riqueza]")?.addEventListener("click", () => {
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
      tipo: "riqueza-aplicar", tokenId, ...aplicar,
    }, { destination: "LOCAL" }).catch(() => undefined);
    void OBR.broadcast.sendMessage(CANAL_UI,
      { tipo: "popup-rolagem-fechar" }, { destination: "LOCAL" })
      .catch(() => undefined);
  });
  app.querySelector<HTMLInputElement>("[data-area]")
    ?.addEventListener("input", (e) => {
      area = (e.target as HTMLInputElement).value;
    });
  app.querySelectorAll<HTMLButtonElement>("[data-atributo]").forEach((b) =>
    b.addEventListener("click", () => {
      atributo = b.dataset.atributo as Atributo;
      desenhar();
    }));
  app.querySelectorAll<HTMLButtonElement>("[data-cd]").forEach((b) =>
    b.addEventListener("click", () => {
      cd = ajustarCd(cd, Number(b.dataset.cd));
      desenhar();
    }));
  app.querySelector("[data-cancelar]")?.addEventListener("click", () => {
    if (rolando) return;
    void OBR.broadcast.sendMessage(CANAL_UI,
      { tipo: "popup-rolagem-cancelar", macroContexto },
      { destination: "LOCAL" }).catch(() => undefined);
  });
  app.querySelector("[data-rolar]")?.addEventListener("click", () => {
    void rolar();
  });
}

async function rolar() {
  if (rolando) return;
  if (tipo === "riqueza") { await rolarRiqueza(); return; }
  if (totalSelecao(selecao) === 0) return;
  if (tipo === "dano" && danoEmArea === null) return;
  if (tipoPedeAtributoCd(tipo) && (!atributo || saldoCusto <= 0)) return;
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
  const pedeTeste = tipoPedeAtributoCd(tipo);
  const bonus = pedeTeste && atributo ? valores[atributo]
    : tipo === "comum" ? modificadorComum : 0;
  const resultado = rolarConjunto(conjuntoDaSelecao(selecao), bonus);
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
    // descida/esgotamento e compra realizada ou não — antes a
    // mesa só mostrava o dado final e parecia só "rolou".
    detalhe: textoResultadoRiqueza(r),
    notacao: `Riqueza ${categoriaCusto}x${quantidadeCusto}`,
  };
  const entrada = `${nome} rolou riqueza ${categoriaCusto}x${quantidadeCusto}: `
    + textoResultadoRiqueza(r);
  // Popup fecha ao rolar, como todos os tipos (0.0.13): dado
  // nunca atrás do menu. Se a compra mudou a riqueza, o fundo
  // reabre só a confirmação depois que os dados assentam; a
  // ficha continua mudando só com confirmação do dono/mestre.
  const mudou = r.compraRealiza
    && (r.dadoFinal !== dadoInicial || r.categoriaFinal !== categoriaCusto);
  await enviarResultado(transmitida, entrada, undefined, true,
    mudou && tokenId ? {
      categoria: categoriaCusto, dadoFinal: r.dadoFinal ?? 0,
      categoriaFinal: r.categoriaFinal,
      texto: textoResultadoRiqueza(r),
    } : undefined);
}

async function enviarResultado(
  transmitida: Record<string, unknown>, entrada: string,
  sucesso: boolean | undefined, fechar = true,
  riquezaConfirmar?: { categoria: number; dadoFinal: number;
    categoriaFinal: number; texto: string },
  teste?: { total: number; cd: number },
) {
  // Resultado ao fundo ANTES de fechar: registra teste/log e, se
  // PA/PAr já esgotaram, passa o turno automaticamente.
  await OBR.broadcast.sendMessage(CANAL_UI, {
    tipo: "popup-rolagem-resultado", tokenId, nome, atributo,
    tipoRolagem: tipo, contaIniciativa: tipoContaIniciativa(tipo),
    sucesso, soMestre, entrada, nomeToken: nome, riquezaConfirmar,
    macroContexto, testeTotal: teste?.total, testeCd: teste?.cd,
    // Id de idempotência (revisão P0 7): broadcast duplicado
    // não registra teste/log/custo duas vezes no fundo.
    resultadoId: transmitida.id,
  }, { destination: "LOCAL" }).catch(() => undefined);
  // Dados sobre a mesa: SÓ aviso local ao fundo, que revalida
  // dono/visibilidade no estado fresco e transmite aos outros
  // clientes se for público (revisão P0 6) — o popup não decide
  // privacidade com a foto da abertura.
  void OBR.broadcast.sendMessage(CANAL_UI,
    { tipo: "rolagem-mesa", tokenId, ...transmitida },
    { destination: "LOCAL" }).catch(() => undefined);
  if (fechar) {
    void OBR.broadcast.sendMessage(CANAL_UI,
      { tipo: "popup-rolagem-fechar" }, { destination: "LOCAL" })
      .catch(() => undefined);
  }
}

document.addEventListener("keydown", (e) => {
  // Escape SEMPRE fecha (revisão P2 31), mesmo rolando.
  if (e.key === "Escape") {
    void OBR.broadcast.sendMessage(CANAL_UI,
      { tipo: "popup-rolagem-cancelar", macroContexto },
      { destination: "LOCAL" }).catch(() => undefined);
  }
  if (e.key === "Enter" && !rolando) void rolar();
});

OBR.onReady(desenhar);
desenhar();
