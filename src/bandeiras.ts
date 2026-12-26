import OBR, { type Item } from "@owlbear-rodeo/sdk";
import "./estilo-bandeiras.css";
import {
  CANAL_UI, CHAVE_FICHA, CHAVE_INICIATIVA, CHAVE_RECURSOS,
} from "./constantes";
import {
  ROTULO_ESTADO, agindoEfetivo, contadores, estadoParticipante,
  grupoBandeiras, normalizarCombate, participantesBandeiras,
  LARGURA_MINIMA_CONTEUDO_BANDEIRAS,
  LARGURA_MINIMA_PREPARO_BANDEIRAS, podeComandar,
  podeVerBandeira, podeVerRecursosBandeira, rotuloGrupo,
  tamanhoBarraBandeiras, type Combate, type Grupo,
} from "./iniciativa";
import { fracao, recursosDosMetadados, type Recursos } from "./recursos";
import { exporContadoresConsole, textoContadores } from "./contadores";
import { escaparHtml } from "./texto";

/**
 * Roda de bandeiras da iniciativa (0.0.20): popover próprio no
 * centro superior, desconectado do menu. Só o grupo detentor
 * aparece — pode agir em força cheia, agindo descido com faixa
 * dourada, já agiu semitransparente; ao virar a iniciativa a
 * roda troca de grupo. Todas as informações da antiga guia
 * Iniciativa vivem aqui (grupo, rodada, contagem, recursos nas
 * bandeiras e controles abaixo), exceto o cabeçalho das guias,
 * que ficou no painel. Ameaça visível aparece para jogador sem
 * recursos exatos; só token oculto some (v0.13.2).
 *
 * Leveza: este contexto só desenha e manda intenções ao fundo
 * (CANAL_UI), que executa revalidando permissão sobre o estado
 * fresco — sem importar combate/ficha aqui. Sem timer de
 * animação: redesenha só em evento, com HTML idêntico ignorado
 * (retratos não piscam) e tamanho avisado só quando muda.
 */
const app = document.getElementById("app")!;
let grupoEscolhido: Grupo = "aliados";
let opcoesAbertas = false;
// Fileira de controles recolhível (0.0.24): recolher mantém
// as bandeiras e lembra o estado na sessão.
let controlesRecolhidos = (() => {
  try {
    return sessionStorage.getItem("degraus-controles-recolhidos") === "1";
  } catch { return false; }
})();
let mensagem = "";
let ultimoHtml = "";
let ultimoTamanho = "";

const escapar = escaparHtml;

function acao(nome: string, extra: Record<string, unknown> = {}) {
  void OBR.broadcast.sendMessage(CANAL_UI,
    { tipo: "bandeiras-acao", acao: nome, ...extra },
    { destination: "LOCAL" }).catch(() => undefined);
}

const ICONE_OCULTO = `<span class="oculto" role="img" aria-label="Oculto para os jogadores" title="Oculto para os jogadores"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.4 10.4 0 0 1 12 5c7 0 10 7 10 7a13.2 13.2 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.5 13.5 0 0 0 2 12s3 7 10 7a9.7 9.7 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg></span>`;

function recursosDoToken(token: Item | undefined): Recursos | null {
  return recursosDosMetadados(token?.metadata, CHAVE_RECURSOS);
}

function ehAmeaca(token: Item | undefined): boolean {
  const ficha = token?.metadata[CHAVE_FICHA] as
    { tipo?: unknown } | undefined;
  return ficha?.tipo === "ameaca";
}

async function desenharUmaVez() {
  // Timeout de 3 s (revisão P1 17): leitura que nunca resolve
  // não congela a roda na sessão; o próximo evento redesenha.
  const [metadados, itens, quemId, papel, selecao, larguraTela] =
    await Promise.race([Promise.all([
      OBR.scene.getMetadata().catch(() => ({} as Record<string, unknown>)),
      OBR.scene.items.getItems<Item>(
        (item) => item.layer === "CHARACTER"
          || !!item.metadata[CHAVE_RECURSOS]).catch(() => [] as Item[]),
      OBR.player.getId().catch(() => ""),
      OBR.player.getRole().catch(() => "PLAYER" as const),
      OBR.player.getSelection().catch(() => undefined),
      OBR.viewport.getWidth().catch(() => 1280),
    ]), new Promise<never>((_, rejeitar) =>
      setTimeout(() => rejeitar(new Error("leitura demorou")), 3000))]);
  const combate: Combate = normalizarCombate(metadados[CHAVE_INICIATIVA]);
  const tokens = new Map(itens.map((i) => [i.id, i]));
  const quem = { id: quemId, papel };
  const ehMestre = papel === "GM";
  const selecionados = new Set(selecao ?? []);
  // Só token de fato oculto some para jogador (bandeira, nome e
  // contagem); Ameaça visível aparece, sem recursos exatos.
  const visivelParaMim = (tokenId: string) =>
    podeVerBandeira(tokens.get(tokenId)?.visible ?? true, papel);
  const grupo = grupoBandeiras(combate, grupoEscolhido);
  const participantes = participantesBandeiras(
    combate, grupoEscolhido, visivelParaMim);
  const combateVisivel: Combate = {
    ...combate,
    participantes: combate.participantes.filter(
      (p) => visivelParaMim(p.tokenId)),
  };
  const { podemAgir, total } = contadores(combateVisivel, grupo);
  const agindoId = agindoEfetivo(combate, selecao);
  const agindo = agindoId ? tokens.get(agindoId) : undefined;
  const donoAgindo = agindo
    ? recursosDoToken(agindo)?.donoId ?? null : null;
  const podePassar = combate.fase === "combate" && !!agindoId
    && visivelParaMim(agindoId) && podeComandar(donoAgindo, quem);

  const titulo = combate.fase === "combate"
    ? `⚔ <span class="dourado">${rotuloGrupo(grupo)}</span>`
      + ` · Rodada ${combate.rodada} · ${podemAgir}/${total}`
    : combate.fase === "encerrado"
      ? `Encerrado (rodada ${combate.rodada}) · ${rotuloGrupo(grupo)}`
      : `Preparando · ${rotuloGrupo(grupo)} · ${total}`;

  const bandeira = (tokenId: string) => {
    const token = tokens.get(tokenId);
    const nome = token?.name || "Token removido";
    const estado = estadoParticipante(combate, tokenId);
    const recursos = podeVerRecursosBandeira(grupo, papel, ehAmeaca(token))
      ? recursosDoToken(token) : null;
    const url = token && token.type === "IMAGE"
      ? (token as Item & { image?: { url?: string } }).image?.url
      : undefined;
    const pips = (atual: number, max: number) => Array.from(
      { length: Math.min(max, 6) },
      (_, i) => `<span class="${i < atual ? "aceso" : "apagado"}">●</span>`,
    ).join("");
    const tituloRecursos = recursos
      ? `PV ${recursos.pv}/${recursos.pvMax} · PM ${recursos.pm}/${recursos.pmMax}`
        + ` · PA ${recursos.pa}/${recursos.paMax} · PAr ${recursos.par}/${recursos.parMax}`
      : nome;
    return `<button class="bandeira ${grupo} estado-${estado}`
      + `${estado === "agindo" ? " agindo" : ""}`
      + `${estado === "ja-agiu" ? " ja-agiu" : ""}`
      + `${selecionados.has(tokenId) ? " selecionada" : ""}"`
      + ` data-bandeira="${escapar(tokenId)}"`
      + ` title="${escapar(`${nome} · ${ROTULO_ESTADO[estado]} · ${tituloRecursos}`)}"`
      + ` aria-label="${escapar(`${nome}, ${ROTULO_ESTADO[estado]}`)}">`
      + (url
        ? `<img class="fundo" src="${escapar(url)}" alt="" decoding="async" />`
        : `<span class="letra">${escapar(nome.slice(0, 1).toUpperCase())}</span>`)
      + (token && !token.visible ? ICONE_OCULTO : "")
      + `<span class="nome">${escapar(nome)}</span>`
      + `<span class="estado">${ROTULO_ESTADO[estado]}</span>`
      + (recursos
        ? `<span class="barras">`
          + `<span class="trilha pv"><i style="width:${Math.round(fracao(recursos.pv, recursos.pvMax) * 100)}%"></i></span>`
          + `<span class="trilha pm"><i style="width:${Math.round(fracao(recursos.pm, recursos.pmMax) * 100)}%"></i></span>`
          + `</span><span class="pips">${pips(recursos.pa, recursos.paMax)} ${pips(recursos.par, recursos.parMax)}</span>`
        : "")
      + `</button>`;
  };

  const botao = (nome: string, rotulo: string, habilitado: boolean,
    tituloBotao: string, classe = "") =>
    `<button class="${classe}" data-acao="${nome}"`
    + ` ${habilitado ? "" : "disabled"} title="${escapar(tituloBotao)}"`
    + ` aria-label="${escapar(tituloBotao)}">${rotulo}</button>`;

  const controles = combate.fase === "combate"
    ? botao("voltar", "↩", ehMestre && combate.pilha.length > 0,
        "Voltar turno: desfaz a última transição")
      + botao("passar", "Passar ▶", podePassar,
        "Encerra o turno: os testes do turno decidem o grupo e o fôlego recupera PA/PAr",
        "principal")
      + botao("reiniciar", "⟳",
        ehMestre && combate.participantes.length > 0,
        "Reiniciar: voltar à rodada 1 mantendo participantes e grupos")
      + botao("encerrar", "⏹", ehMestre,
        "Encerrar: sair de combate e remover os chevrons")
    : `<span class="segmentos" role="group" aria-label="Grupo que abre o combate">`
      + (["aliados", "ameacas"] as Grupo[]).map((g) =>
        `<button class="segmento ${grupoEscolhido === g ? "ativo" : ""}"`
        + ` data-grupo="${g}" ${ehMestre ? "" : "disabled"}`
        + ` title="${rotuloGrupo(g)} abrem com a iniciativa">${rotuloGrupo(g)}</button>`,
      ).join("") + `</span>`
      + botao("preparar", "⚙", ehMestre,
        "Preparar: puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos")
      + botao("iniciar", "▶ Iniciar",
        ehMestre && combate.participantes.length > 0,
        ehMestre ? "Iniciar combate com o grupo escolhido"
          : "Só o mestre inicia o combate", "principal");

  const selecionadoId = selecao?.length === 1 ? selecao[0] : agindoId;
  // Nome do agindo oculto não vaza nas Opções (revisão
  // P0 2): sem visibilidade para mim, nem mover/remover existem.
  const participanteSel = selecionadoId && visivelParaMim(selecionadoId)
    ? combate.participantes.find((p) => p.tokenId === selecionadoId)
    : undefined;
  const tokenSel = participanteSel && selecionadoId
    ? tokens.get(selecionadoId) : undefined;
  const comandaSel = !!participanteSel && podeComandar(
    recursosDoToken(tokenSel)?.donoId ?? null, quem);
  // Opções (☰) todas em linha (v0.13.3, pedido do Mestre):
  // contadores e cada botão numa fileira só, sem empilhar. A
  // largura necessária é estimada pelo texto (11px negrito ≈
  // 6,4px/caractere + respiro do botão) e vira a largura mínima
  // do popover; em tela estreita a fileira escala (--escala-
  // opcoes) em vez de cortar ou tocar nas bordas.
  const itensOpcoes: { html: string; largura: number }[] = [];
  if (opcoesAbertas) {
    const texto = `Contadores (depuração): ${textoContadores()}`;
    itensOpcoes.push({
      html: `<span class="contadores">${escapar(texto)}</span>`,
      largura: Math.ceil(texto.length * 6.4),
    });
    const botaoOpcao = (nome: string, rotulo: string,
      habilitado: boolean, tituloBotao: string) => {
      itensOpcoes.push({
        html: botao(nome, rotulo, habilitado, tituloBotao),
        largura: Math.ceil(rotulo.length * 6.4) + 18,
      });
    };
    if (combate.fase === "combate") {
      botaoOpcao("preparar", "⚙ Preparar", ehMestre,
        "Readicionar tokens Character que ficaram fora");
    } else {
      botaoOpcao("reiniciar", "⟳ Reiniciar",
        ehMestre && combate.participantes.length > 0, "Reiniciar");
      botaoOpcao("encerrar", "⏹ Encerrar",
        ehMestre && combate.fase !== "encerrado", "Encerrar");
      botaoOpcao("voltar", "↩",
        ehMestre && combate.pilha.length > 0, "Voltar turno");
    }
    if (participanteSel) {
      botaoOpcao("mover", `⇄ Mover ${tokenSel?.name || "token"}`,
        comandaSel, "Mover de grupo (mantém o já agiu)");
      botaoOpcao("remover", "× Remover da iniciativa",
        comandaSel, "Remover da iniciativa (não apaga o token)");
    }
    if (ehMestre) {
      botaoOpcao("ativar-recursos", "Ativar recursos no selecionado",
        true, "Ativar recursos no token selecionado");
      botaoOpcao("remover-recursos", "Remover recursos",
        true, "Remover recursos do token selecionado");
    } else {
      const aviso = "Você comanda o token do qual é dono; "
        + "o mestre comanda todos.";
      itensOpcoes.push({
        html: `<span class="contadores">${escapar(aviso)}</span>`,
        largura: Math.ceil(aviso.length * 6.4),
      });
    }
  }
  const larguraOpcoes = itensOpcoes.reduce(
    (soma, item) => soma + item.largura, 0)
    + Math.max(0, itensOpcoes.length - 1) * 5;

  const tamanho = tamanhoBarraBandeiras(
    participantes.length, opcoesAbertas, larguraTela,
    Math.max(
      combate.fase === "combate"
        ? LARGURA_MINIMA_CONTEUDO_BANDEIRAS
        : LARGURA_MINIMA_PREPARO_BANDEIRAS,
      // +22: respiro lateral do painel de opções (10+10+bordas).
      opcoesAbertas ? larguraOpcoes + 22 : 0),
    combate.fase !== "combate");
  // Interior útil do painel: largura do popover menos padding da
  // barra (10+10) e do painel (10+10+bordas). Se a tela não
  // comporta a fileira, ela encolhe proporcionalmente.
  const escalaOpcoes = opcoesAbertas && larguraOpcoes > 0
    ? Math.min(1, (tamanho.largura - 42) / larguraOpcoes) : 1;
  const opcoes = opcoesAbertas
    ? `<div class="bandeiras-opcoes" style="--escala-opcoes:${escalaOpcoes.toFixed(3)}">`
      + `<div class="botoes">${itensOpcoes.map((i) => i.html).join("")}</div></div>`
    : "";
  const html = `<div class="bandeiras-barra" style="--bw:${tamanho.larguraBandeira}px;--bh:${tamanho.alturaBandeira}px;--gap:${tamanho.espaco}px">
    <div class="bandeiras-fileira">${participantes.length
      ? participantes.map((p) => bandeira(p.tokenId)).join("")
      : `<div class="bandeiras-vazio">${ehMestre
          ? "Ninguém aqui ainda — ⚙ Preparar puxa os tokens da cena."
          : "Nenhum participante visível ainda."}</div>`}</div>
    <div class="bandeiras-controles${combate.fase === "combate" ? "" : " preparo"}">${controlesRecolhidos
      ? `<button data-recolher aria-expanded="false"
          title="Expandir controles" aria-label="Expandir controles">▸</button>`
      : `${controles}
      <button data-opcoes aria-expanded="${opcoesAbertas}"
        title="Opções do plugin" aria-label="Opções do plugin">☰</button>
      <button data-recolher aria-expanded="true"
        title="Recolher controles" aria-label="Recolher controles">▾</button>`}
    </div>
    <div class="bandeiras-titulo">${titulo}</div>
    <div class="bandeiras-mensagem">${escapar(mensagem)}</div>
    ${opcoes}
  </div>`;

  const chaveTamanho = `${tamanho.largura}x${tamanho.altura}`;
  if (chaveTamanho !== ultimoTamanho) {
    ultimoTamanho = chaveTamanho;
    void OBR.broadcast.sendMessage(CANAL_UI,
      { tipo: "bandeiras-tamanho", ...tamanho },
      { destination: "LOCAL" }).catch(() => undefined);
  }
  if (html === ultimoHtml) return;
  ultimoHtml = html;
  app.innerHTML = html;
  app.querySelectorAll<HTMLButtonElement>("[data-bandeira]")
    .forEach((b) => b.addEventListener("click", () =>
      acao("selecionar", { tokenId: b.dataset.bandeira })));
  app.querySelectorAll<HTMLButtonElement>("[data-grupo]")
    .forEach((b) => b.addEventListener("click", () => {
      grupoEscolhido = b.dataset.grupo as Grupo;
      desenhar();
    }));
  app.querySelectorAll<HTMLButtonElement>("[data-acao]")
    .forEach((b) => b.addEventListener("click", () =>
      acao(b.dataset.acao!, {
        grupo: grupoEscolhido,
        tokenId: selecionadoId ?? "",
      })));
  app.querySelector("[data-recolher]")?.addEventListener("click", () => {
    controlesRecolhidos = !controlesRecolhidos;
    if (controlesRecolhidos) opcoesAbertas = false;
    try {
      sessionStorage.setItem("degraus-controles-recolhidos",
        controlesRecolhidos ? "1" : "0");
    } catch { /* sessão sem armazenamento: vale nesta abertura */ }
    desenhar();
  });
  app.querySelector("[data-opcoes]")?.addEventListener("click", () => {
    opcoesAbertas = !opcoesAbertas;
    desenhar();
  });
}

// Coalescência simples: rajada de eventos vira um desenho só.
let temporizador: ReturnType<typeof setTimeout> | null = null;
let desenhando = false;
let pendente = false;
function desenhar() {
  if (desenhando) { pendente = true; return; }
  if (temporizador !== null) return;
  temporizador = setTimeout(() => {
    temporizador = null;
    desenhando = true;
    desenharUmaVez().catch(() => undefined).finally(() => {
      desenhando = false;
      if (pendente) { pendente = false; desenhar(); }
    });
  }, 50);
}

let bandeirasIniciadas = false;
OBR.onReady(() => {
  if (bandeirasIniciadas) return; // host redisparar não duplica
  bandeirasIniciadas = true;
  exporContadoresConsole();
  desenhar();
  OBR.scene.onMetadataChange(() => desenhar());
  OBR.scene.items.onChange(() => desenhar());
  OBR.player.onChange(() => desenhar());
  OBR.scene.onReadyChange((pronta) => { if (pronta) desenhar(); });
  OBR.broadcast.onMessage(CANAL_UI, (evento) => {
    const dados = evento.data as
      { tipo?: string; mensagem?: unknown } | null;
    if (dados?.tipo === "bandeiras-mensagem") {
      mensagem = typeof dados.mensagem === "string"
        ? dados.mensagem : "";
      desenhar();
      // Mensagem de erro não fica para sempre (revisão P1 17).
      if (mensagem) {
        const mostrada = mensagem;
        setTimeout(() => {
          if (mensagem === mostrada) { mensagem = ""; desenhar(); }
        }, 6000);
      }
    }
  });
});
