import OBR, { buildCurve, buildShape, buildText, type Item } from "@owlbear-rodeo/sdk";
import {
  ALTURA_BARRA_ACOES_FECHADA, ALTURA_BARRA_RECURSO, ALTURA_LOG,
  ALTURA_LOG_MINIMIZADO, ALTURA_PAINEL, CANAL_UI, CHAVE_INDICADOR,
  CHAVE_INICIATIVA, CHAVE_RECURSOS, ID, LARGURA_BARRA_ACOES,
  LARGURA_BARRA_RECURSO, LARGURA_LOG, LARGURA_PAINEL,
  POPOVERS_EDITOR, POPOVER_ACOES, POPOVER_LOG, POPOVER_PAINEL,
  POPOVER_PM, POPOVER_PV, VERSAO,
} from "./constantes";
import {
  layoutEditorTela, caixaTextoCentrado, fracao, normalizar, type Recursos,
} from "./recursos";
import {
  adicionarParticipantes, devePreservarFocoPainel,
  focoRecenteValido, geometriaLuzIniciativa, luzVisivel,
  normalizarCombate, participanteDe, podeComandar, removerParticipantes,
  revisaoAceita, rotuloGrupo, selecionarAgindo, textoSeloRodada,
  type Combate, type Grupo, type ModoConcluir,
} from "./iniciativa";
import {
  atualizarCombate, concluirComFolego, donoIdDoToken, lerCombate, quemAtual,
} from "./combate";
import { marcaObsoleta, type MarcaIndicador as Marca } from "./reconciliacao";

const pontosArco = (cx: number, cy: number, raio: number, inicio: number, fim: number) => {
  const passos = Math.max(2, Math.round(Math.abs(fim - inicio) / 6));
  return Array.from({ length: passos + 1 }, (_, i) => {
    const ang = ((inicio + ((fim - inicio) * i) / passos) * Math.PI) / 180;
    return { x: cx + raio * Math.cos(ang), y: cy + raio * Math.sin(ang) };
  });
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Construtor = any;

async function indicadoresDoToken(
  token: Item,
  r: Recursos | null,
  luz: { grupo: Grupo; agindo: boolean } | null,
): Promise<Item[]> {
  const limites = await OBR.scene.items.getItemBounds([token.id]);
  const cx = (limites.min.x + limites.max.x) / 2;
  const cy = (limites.min.y + limites.max.y) / 2;
  const largura = limites.max.x - limites.min.x;
  const raio = largura / 2 + 16;
  const fonte = Math.max(15, Math.min(30, largura / 5));
  const visivel = token.visible;
  const sig = (extra: string) => ["v6", token.id, Math.round(cx), Math.round(cy), Math.round(largura), visivel, extra].join("|");
  const itens: Item[] = [];
  const marcar = (construtor: Construtor, papel: string, assinatura: string): Item =>
    construtor
      .layer("ATTACHMENT")
      .attachedTo(token.id)
      .locked(true)
      .disableHit(true)
      .disableAttachmentBehavior(["POSITION", "SCALE", "ROTATION", "COPY"])
      .visible(visivel)
      .metadata({ [CHAVE_INDICADOR]: { tokenId: token.id, papel, assinatura } satisfies Marca })
      .build();

  const arco = (papel: string, inicio: number, fim: number, cor: string, larguraLinha: number, assinatura: string, raioArco = raio, traco: number[] = [], opacidade = 0.95) =>
    marcar(buildCurve().points(pontosArco(cx, cy, raioArco, inicio, fim))
      .fillOpacity(0).strokeColor(cor).strokeOpacity(opacidade).strokeWidth(larguraLinha)
      .strokeDash(traco).tension(0), papel, assinatura);

  if (r) {
  // Trilhas + arcos de valor: PV por cima (vermelho), PM por baixo (azul).
  itens.push(arco("pv-trilha", 180, 360, "#3a2a55", 7, sig("pv-trilha")));
  if (r.pv > 0) itens.push(arco("pv-arco", 180, 180 + 180 * fracao(r.pv, r.pvMax), "#e5484d", 7, sig(`pv${r.pv}/${r.pvMax}`)));
  itens.push(arco("pm-trilha", 180, 0, "#3a2a55", 7, sig("pm-trilha")));
  if (r.pm > 0) itens.push(arco("pm-arco", 180, 180 - 180 * fracao(r.pm, r.pmMax), "#3e8bff", 7, sig(`pm${r.pm}/${r.pmMax}`)));

  // Texto precisa de textType PLAIN para usar plainText; a posição do texto é o
  // canto superior-esquerdo da caixa, por isso caixaTextoCentrado recua metade.
  // (o padrão RICH ignora plainText e renderiza vazio).
  const numero = (papel: string, texto: string, y: number, cor: string) =>
    marcar(buildText().plainText(texto).textType("PLAIN").fontSize(fonte).fontWeight(700).fillColor(cor)
      .strokeColor("#120b22").strokeWidth(4).textAlign("CENTER").textAlignVertical("MIDDLE")
      .position(caixaTextoCentrado(cx, y, 120, fonte * 2)).width(120).height(fonte * 2), papel, sig(texto + y));
  itens.push(numero("pv-numero", `${r.pv}/${r.pvMax}`, cy - raio - fonte * 0.7, "#ff9a9a"));
  itens.push(numero("pm-numero", `${r.pm}/${r.pmMax}`, cy + raio - fonte * 0.7, "#9ac6ff"));

  // Pips de PA (amarelo) e PAr (verde-água) à direita do token.
  const pip = (papel: string, indice: number, aceso: boolean, cor: string, y: number) => {
    const d = Math.max(14, largura / 7);
    return marcar(buildShape().shapeType("CIRCLE").width(d).height(d)
      .position({ x: cx + raio + 8, y: y + indice * (d + 6) })
      .fillColor(aceso ? cor : "#241640").fillOpacity(1)
      .strokeColor(cor).strokeOpacity(0.9).strokeWidth(2), papel, sig(`${papel}${indice}${aceso}`));
  };
  for (let i = 0; i < r.paMax; i++) itens.push(pip("pa-pip", i, i < r.pa, "#ffd97a", cy - largura / 3));
  for (let i = 0; i < r.parMax; i++) itens.push(pip("par-pip", i, i < r.par, "#7affd4", cy + largura / 6));

  // PV 0: só token escurecido, imagem ainda visível (decisão do usuário:
  // recurso removido por decisão do usuário).
  if (r.pv === 0) {
    itens.push(marcar(buildShape().shapeType("CIRCLE").width(largura).height(largura)
      .position({ x: cx, y: cy })
      .fillColor("#000000").fillOpacity(0.55).strokeOpacity(0), "morte-filtro", sig("morte")));
  }
  }

  // Luz de iniciativa (Etapa 2, v0.4.1): sem círculo amarelo grande.
  // Luz tracejada/intermitente contida entre a borda do token e os
  // arcos PV/PM representativos — não passa dos arcos nem afeta
  // vizinhos. Agindo: luz contínua e mais forte, no mesmo espaço.
  if (luz) {
    const g = geometriaLuzIniciativa(largura, luz.agindo);
    itens.push(arco("iniciativa-luz", 0, 360, "#ffe9a8", g.espessuraHalo,
      sig(`iniciativa-luz-halo-${luz.grupo}-${luz.agindo}`), g.raio, g.traco, g.opacidadeHalo));
    itens.push(arco("iniciativa-luz", 0, 360, luz.agindo ? "#ffffff" : "#fff3c4",
      g.espessuraNucleo, sig(`iniciativa-luz-nucleo-${luz.grupo}-${luz.agindo}`),
      g.raio, g.traco, g.opacidadeNucleo));
  }
  return itens;
}

// Fila de reconciliação: mudança que chega durante uma passagem NÃO é
// descartada — marca pendente e roda outra passagem com o estado mais novo.
// (Antes, o retorno antecipado perdia a edição e o overlay só atualizava
// no próximo evento ou ao recarregar.) A trava é marcada de forma síncrona,
// antes de qualquer await, para duas passagens nunca rodarem juntas.
let reconciliando = false;
let reconciliacaoPendente = false;
async function reconciliar() {
  if (reconciliando) { reconciliacaoPendente = true; return; }
  reconciliando = true;
  try {
    do {
      reconciliacaoPendente = false;
      await reconciliarUmaVez();
    } while (reconciliacaoPendente);
  } catch (erro) {
    // Sem catch, uma falha de rede/SDK virava rejeição não tratada e a
    // fila morria em silêncio; próximo evento tenta de novo.
    console.error("Degraus: reconciliação falhou, tentará no próximo evento", erro);
  } finally {
    reconciliando = false;
  }
}

async function reconciliarUmaVez() {
  if (!(await OBR.scene.isReady())) return;
  if ((await OBR.player.getRole()) !== "GM") return; // só o mestre desenha, para não duplicar
  const todos = await OBR.scene.items.getItems<Item>();
  const personagens = new Map(
    todos.filter((i) => i.layer === "CHARACTER").map((i) => [i.id, i]));
  // Token apagado não pode travar a rodada: participante sem token sai
  // da iniciativa (só o cliente do mestre poda, como quem desenha).
  let combate = await lerCombate();
  const sumidos = combate.participantes
    .filter((p) => !personagens.has(p.tokenId)).map((p) => p.tokenId);
  if (sumidos.length) {
    combate = await atualizarCombate((atual) => removerParticipantes(atual, sumidos))
      ?? await lerCombate();
  }
  const tokens = [...personagens.values()].filter((i) =>
    i.metadata[CHAVE_RECURSOS] || participanteDe(combate, i.id));
  const existentes = todos.filter((i) => i.metadata[CHAVE_INDICADOR]);
  const desejados: Item[] = [];
  for (const token of tokens) {
    const recursos = token.metadata[CHAVE_RECURSOS]
      ? normalizar(token.metadata[CHAVE_RECURSOS] as Partial<Recursos>)
      : null;
    const participante = participanteDe(combate, token.id);
    const luz = participante && luzVisivel(combate, token.id)
      ? { grupo: participante.grupo, agindo: combate.agindoId === token.id }
      : null;
    desejados.push(...await indicadoresDoToken(token, recursos, luz));
  }
  const chave = (i: Item) => {
    const m = i.metadata[CHAVE_INDICADOR] as Marca;
    return `${m.tokenId}:${m.papel}`;
  };
  // Pips repetem o papel; diferencia pela posição na lista desejada.
  const contagem = new Map<string, number>();
  const chaveUnica = (i: Item) => {
    const k = chave(i); const n = contagem.get(k) ?? 0; contagem.set(k, n + 1); return `${k}#${n}`;
  };
  const mapaDesejados = new Map(desejados.map((i) => [chaveUnica(i), i]));
  contagem.clear();
  // Limpeza explícita: item nosso com papel desconhecido/antigo (ex.:
  // "morte-caveira" de versões anteriores) ou marca malformada é apagado
  // direto, sem entrar no mapa — assim nunca escapa da reconciliação.
  // Duplicados com a mesma chave também são apagados (o Map sobrescreveria
  // um deles e o extra ficaria órfão na cena).
  const apagar: string[] = [];
  const mapaExistentes = new Map<string, Item>();
  for (const item of existentes) {
    if (marcaObsoleta(item.metadata[CHAVE_INDICADOR])) { apagar.push(item.id); continue; }
    const k = chaveUnica(item);
    if (mapaExistentes.has(k)) { apagar.push(item.id); continue; }
    mapaExistentes.set(k, item);
  }
  apagar.push(...[...mapaExistentes.entries()].filter(([k]) => !mapaDesejados.has(k)).map(([, i]) => i.id));
  const adicionar: Item[] = [];
  const atualizar = new Map<string, Item>();
  for (const [k, novo] of mapaDesejados) {
    const atual = mapaExistentes.get(k);
    if (!atual) { adicionar.push(novo); continue; }
    if (atual.type !== novo.type) { apagar.push(atual.id); adicionar.push(novo); continue; }
    const assinaturaNova = (novo.metadata[CHAVE_INDICADOR] as Marca).assinatura;
    const assinaturaAtual = (atual.metadata[CHAVE_INDICADOR] as Marca).assinatura;
    if (assinaturaNova !== assinaturaAtual) atualizar.set(atual.id, novo);
  }
  // Uma escrita por tipo, em lote: menos eventos intermediários e a
  // passagem seguinte (se houver pendente) já lê o estado final.
  if (atualizar.size) {
    await OBR.scene.items.updateItems([...atualizar.keys()], (rascunhos) => {
      for (const rascunho of rascunhos) {
        const novo = atualizar.get(rascunho.id)!;
        const { id, createdUserId, lastModified, lastModifiedUserId, ...resto } = novo as Item & Record<string, unknown>;
        Object.assign(rascunho, resto);
      }
    });
  }
  if (apagar.length) await OBR.scene.items.deleteItems(apagar);
  if (adicionar.length) await OBR.scene.items.addItems(adicionar);
}

// O embed do menu de contexto só aparece no clique direito / menu "…";
// selecionar com clique simples não o abre. Para o editor abrir junto ao
// token ao selecionar, ouvimos a seleção e abrimos TRÊS popovers
// ancorados nas posições de tela do token, conversando com o desenho dos
// indicadores: PV acima (arco vermelho), PM abaixo (arco azul) e PA/PAr
// à direita (pips), com o botão ☰ pequeno na barrinha da direita.
// hidePaper: só as barrinhas aparecem sobre o mapa, sem cartão do Owlbear.
// disableClickAway: clicar numa barrinha não fecha as outras; quem fecha
// é desselecionar o token.
let ultimaSelecao = "";
// Foco de iniciativa posto por ESTE cliente ao selecionar um elegível:
// desselecionar devolve as luzes ao grupo sem marcar "já agiu".
let focoLocal: string | null = null;
// Abrir/fechar o painel da barra superior desseleciona no Owlbear e
// desfazia o agindo (bug do teste v0.4.0). Enquanto o painel está
// aberto — e numa janela curta após abrir/fechar — seleção vazia NÃO
// limpa o foco. Se a desseleção chegar antes do evento do painel, o
// foco recém-limpo é lembrado e restaurado na transição do painel.
let painelAberto = false;
let ultimaTransicaoPainelEm: number | null = null;
let focoRecemLimpo: { tokenId: string; em: number } | null = null;

async function sincronizarFocoIniciativa(selecao: string[] | undefined) {
  if (!(await OBR.scene.isReady())) return;
  const combate = await lerCombate();
  if (combate.fase !== "combate") { focoLocal = null; focoRecemLimpo = null; return; }
  const unico = selecao?.length === 1 ? selecao[0] : null;
  if (unico && luzVisivel({ ...combate, agindoId: null }, unico)) {
    const [token] = await OBR.scene.items.getItems<Item>([unico]);
    const quem = await quemAtual();
    if (token && podeComandar(donoIdDoToken(token), quem)) {
      if (combate.agindoId !== unico) {
        await atualizarCombate((atual) => selecionarAgindo(atual, unico));
      }
      focoLocal = unico;
      focoRecemLimpo = null;
      return;
    }
  }
  if (focoLocal && combate.agindoId === focoLocal && unico !== focoLocal) {
    const selecaoVazia = !selecao || selecao.length === 0;
    if (selecaoVazia && devePreservarFocoPainel(
      painelAberto, ultimaTransicaoPainelEm, Date.now())) {
      return; // painel abriu/fechou: preserva foco/agindo
    }
    const limpo = focoLocal;
    await atualizarCombate((atual) =>
      atual.agindoId === limpo ? selecionarAgindo(atual, null) : null);
    // Só seleção vazia pode ser o clique no painel chegando antes do
    // evento de abrir/fechar; selecionar outro token é decisão do usuário.
    focoRecemLimpo = selecaoVazia ? { tokenId: limpo, em: Date.now() } : null;
  }
  if (unico !== focoLocal) focoLocal = null;
}

/**
 * Painel e log como popovers customizados: a API não tem z-index, a
 * ordem de abertura é a camada. O painel é (re)aberto DEPOIS das
 * barrinhas do token, então elas ficam atrás dele sem recolher
 * (decisão do usuário). Clicar no ícone da ação alterna o painel: o
 * popover da ação abre e é fechado na hora, quem aparece é o nosso.
 */
let logAberto = false;
let logMinimizado = false;
let logSuprimidoRodada: number | null = null;

async function abrirPainel() {
  const alturaTela = await OBR.viewport.getHeight().catch(() => 800);
  painelAberto = true;
  ultimaTransicaoPainelEm = Date.now();
  await OBR.popover.open({
    id: POPOVER_PAINEL,
    url: `/Degraus-de-Dados/index.html?v=${VERSAO}`,
    width: LARGURA_PAINEL,
    height: Math.max(320, Math.min(ALTURA_PAINEL, alturaTela - 72)),
    anchorReference: "POSITION",
    anchorPosition: { left: 12, top: 56 },
    anchorOrigin: { horizontal: "LEFT", vertical: "TOP" },
    transformOrigin: { horizontal: "LEFT", vertical: "TOP" },
    disableClickAway: true,
    marginThreshold: 0,
  }).catch(() => undefined);
}

async function fecharPainel() {
  painelAberto = false;
  ultimaTransicaoPainelEm = Date.now();
  await OBR.popover.close(POPOVER_PAINEL).catch(() => undefined);
  await aoMudarPainel(false);
}

async function abrirLog() {
  const alturaTela = await OBR.viewport.getHeight().catch(() => 800);
  const altura = logMinimizado ? ALTURA_LOG_MINIMIZADO : ALTURA_LOG;
  logAberto = true;
  await OBR.popover.open({
    id: POPOVER_LOG,
    url: `/Degraus-de-Dados/log.html?v=${VERSAO}${logMinimizado ? "&min=1" : ""}`,
    width: LARGURA_LOG,
    height: altura,
    anchorReference: "POSITION",
    anchorPosition: { left: 12, top: Math.max(56, alturaTela - altura - 12) },
    anchorOrigin: { horizontal: "LEFT", vertical: "TOP" },
    transformOrigin: { horizontal: "LEFT", vertical: "TOP" },
    hidePaper: true,
    disableClickAway: true,
    marginThreshold: 0,
  }).catch(() => undefined);
}

async function fecharLog() {
  logAberto = false;
  await OBR.popover.close(POPOVER_LOG).catch(() => undefined);
}

/**
 * Log acompanha o combate: abre ao iniciar (e na virada de rodada, se
 * foi fechado), fecha ao encerrar/sair de combate. Fechar manualmente
 * suprime até a próxima rodada; o 📜 do painel reabre na hora.
 */
async function sincronizarLog(combate: Combate) {
  if (combate.fase !== "combate") {
    logSuprimidoRodada = null;
    if (logAberto) await fecharLog();
    return;
  }
  if (!logAberto && logSuprimidoRodada !== combate.rodada) await abrirLog();
}

/**
 * Transição do painel: restaura agindo recém-desfeito pela desseleção
 * do próprio abrir/fechar e, ao fechar, restaura a seleção do token
 * agindo (barrinhas voltam; desselecionar depois cancela o foco).
 */
async function aoMudarPainel(aberto: boolean) {
  ultimaTransicaoPainelEm = Date.now();
  if (!(await OBR.scene.isReady())) return;
  let combate = await lerCombate();
  await aoMudarCombate(combate);
  if (combate.fase !== "combate") return;
  if (!combate.agindoId && focoRecemLimpo
      && focoRecenteValido(focoRecemLimpo.em, Date.now())) {
    const tokenId = focoRecemLimpo.tokenId;
    const [token] = await OBR.scene.items.getItems<Item>([tokenId]);
    if (token && podeComandar(donoIdDoToken(token), await quemAtual())) {
      const restaurado = await atualizarCombate((atual) =>
        atual.agindoId === null ? selecionarAgindo(atual, tokenId) : null);
      if (restaurado) {
        combate = restaurado;
        focoLocal = tokenId;
      }
    }
    focoRecemLimpo = null;
  }
  if (!aberto && combate.agindoId && focoLocal === combate.agindoId) {
    const selecao = await OBR.player.getSelection().catch(() => undefined);
    if (!selecao || selecao.length === 0) {
      await OBR.player.select([combate.agindoId], true).catch(() => undefined);
    }
  }
}

async function fecharEditor() {
  await Promise.all(POPOVERS_EDITOR.map((id) =>
    OBR.popover.close(id).catch(() => undefined)));
}

async function abrirEditor(token: Item) {
  const limites = await OBR.scene.items.getItemBounds([token.id]);
  const [minTela, maxTela] = await Promise.all([
    OBR.viewport.transformPoint(limites.min),
    OBR.viewport.transformPoint(limites.max),
  ]);
  const centro = { x: (minTela.x + maxTela.x) / 2, y: (minTela.y + maxTela.y) / 2 };
  // Mesma geometria dos indicadores no mapa, convertida para tela, para
  // as barrinhas caírem exatamente sobre os números representativos.
  const larguraCena = limites.max.x - limites.min.x;
  const escala = larguraCena > 0 ? Math.abs(maxTela.x - minTela.x) / larguraCena : 1;
  const raioTela = (larguraCena / 2 + 16) * escala;
  const fonteTela = Math.max(15, Math.min(30, larguraCena / 5)) * escala;
  const pos = layoutEditorTela(centro, raioTela, fonteTela, escala);
  const base = {
    anchorReference: "POSITION" as const,
    hidePaper: true,
    disableClickAway: true,
    marginThreshold: 0,
    anchorOrigin: { horizontal: "CENTER", vertical: "CENTER" } as const,
    transformOrigin: { horizontal: "CENTER", vertical: "CENTER" } as const,
  };
  await Promise.all([
    OBR.popover.open({ ...base, id: POPOVER_PV,
      url: `/Degraus-de-Dados/editor.html?v=${VERSAO}&parte=pv`,
      width: LARGURA_BARRA_RECURSO, height: ALTURA_BARRA_RECURSO,
      anchorPosition: { left: pos.pv.x, top: pos.pv.y } }),
    OBR.popover.open({ ...base, id: POPOVER_PM,
      url: `/Degraus-de-Dados/editor.html?v=${VERSAO}&parte=pm`,
      width: LARGURA_BARRA_RECURSO, height: ALTURA_BARRA_RECURSO,
      anchorPosition: { left: pos.pm.x, top: pos.pm.y } }),
    OBR.popover.open({ ...base, id: POPOVER_ACOES,
      url: `/Degraus-de-Dados/editor.html?v=${VERSAO}&parte=acoes`,
      width: LARGURA_BARRA_ACOES, height: ALTURA_BARRA_ACOES_FECHADA,
      anchorPosition: { left: pos.acoes.x, top: pos.acoes.y } }),
  ]);
}

async function aoMudarSelecao(selecao: string[] | undefined) {
  const chave = (selecao ?? []).join(",");
  if (chave === ultimaSelecao) return;
  ultimaSelecao = chave;
  await sincronizarFocoIniciativa(selecao);
  if (!selecao || selecao.length !== 1 || !(await OBR.scene.isReady())) {
    await fecharEditor();
    return;
  }
  const [token] = await OBR.scene.items.getItems<Item>([selecao[0]]);
  if (!token || token.layer !== "CHARACTER" || !token.metadata[CHAVE_RECURSOS]) {
    await fecharEditor();
    return;
  }
  await abrirEditor(token);
  if (painelAberto) await abrirPainel();
}

async function concluirPeloMenu(token: Item, modo: ModoConcluir) {
  const quem = await quemAtual();
  if (!podeComandar(donoIdDoToken(token), quem)) {
    await OBR.notification.show("Só o dono do token ou o mestre comanda este turno.", "WARNING");
    return;
  }
  const novo = await concluirComFolego(token.id, modo, token.name || "Token");
  if (!novo) {
    await OBR.notification.show(
      "Este token não pode concluir o turno agora (sem iniciativa ou já agiu).", "WARNING");
  }
}

let ultimaRodada: number | null = null;
let ultimaRevisaoCombate = -1;
async function aoMudarCombate(combate: Combate) {
  if (!revisaoAceita(combate.revisao, ultimaRevisaoCombate)) return;
  ultimaRevisaoCombate = Math.max(ultimaRevisaoCombate, combate.revisao);
  await OBR.action.setBadgeText(textoSeloRodada(combate)).catch(() => undefined);
  if (ultimaRodada !== null && combate.fase === "combate"
      && combate.rodada > ultimaRodada && combate.detentor) {
    await OBR.notification.show(
      `Rodada ${combate.rodada} — iniciativa com ${rotuloGrupo(combate.detentor)}`,
      "INFO").catch(() => undefined);
  }
  ultimaRodada = combate.rodada;
  sincronizarLog(combate);
  reconciliar();
}

OBR.onReady(async () => {
  // Menu nativo do Owlbear: adicionar seleção à iniciativa (mestre),
  // passar/perder do token selecionado e ☰ opções do plugin.
  await OBR.contextMenu.create({
    id: `${ID}/iniciativa-adicionar`,
    icons: [{
      icon: "/Degraus-de-Dados/icon.svg",
      label: "Adicionar à iniciativa",
      filter: { roles: ["GM"], every: [{ key: "layer", value: "CHARACTER" }] },
    }],
    onClick: async (contexto) => {
      const ids = contexto.items.filter((i) => i.layer === "CHARACTER").map((i) => i.id);
      const antes = await lerCombate();
      const novo = await atualizarCombate((atual) => adicionarParticipantes(atual, ids));
      if (novo) {
        const entraram = novo.participantes.length - antes.participantes.length;
        await OBR.notification.show(
          `${entraram} token(s) entraram como Ameaças. Mova os personagens para Aliados no painel.`,
          "SUCCESS");
      } else if (antes.fase === "combate") {
        await OBR.notification.show(
          "Combate em andamento: reforço ainda não entra nesta etapa.", "WARNING");
      } else {
        await OBR.notification.show("Estes tokens já estão na iniciativa.", "INFO");
      }
      await abrirPainel();
    },
  });
  for (const modo of ["passar", "perder"] as ModoConcluir[]) {
    await OBR.contextMenu.create({
      id: `${ID}/iniciativa-${modo}`,
      icons: [{
        icon: "/Degraus-de-Dados/icon.svg",
        label: modo === "passar" ? "Passar iniciativa" : "Perder iniciativa",
        filter: { max: 1, every: [{ key: "layer", value: "CHARACTER" }] },
      }],
      onClick: async (contexto) => {
        const token = contexto.items.find((i) => i.layer === "CHARACTER");
        if (token) await concluirPeloMenu(token, modo);
      },
    });
  }
  await OBR.contextMenu.create({
    id: `${ID}/opcoes`,
    icons: [{
      icon: "/Degraus-de-Dados/icon.svg",
      label: "☰ Opções do plugin",
      filter: { every: [{ key: "layer", value: "CHARACTER" }] },
    }],
    onClick: async () => { await abrirPainel(); },
  });
  await OBR.contextMenu.create({
    id: `${ID}/editor`,
    icons: [{
      icon: "/Degraus-de-Dados/icon.svg",
      label: "Recursos (PV/PM/PA/PAr)",
      filter: { every: [{ key: "layer", value: "CHARACTER" }] },
    }],
    // Sem embed: clicar no item abre as mesmas três barrinhas junto ao token.
    onClick: async (contexto) => {
      const token = contexto.items.find((i) => i.layer === "CHARACTER");
      if (token) await abrirEditor(token);
    },
  });
  OBR.player.onChange((jogador) => { aoMudarSelecao(jogador.selection); });
  await reconciliar();
  OBR.scene.items.onChange(() => { reconciliar(); });
  // Iniciativa mudou: redesenha as luzes, mostra a rodada no selo do
  // ícone superior e avisa curto quando a rodada vira. O estado vem do
  // PAYLOAD do evento de metadados (relê-lo podia pegar cópia velha e
  // prender o selo na rodada 1 — bug do teste v0.4.0) e revisão velha
  // nunca regride selo/aviso.
  OBR.scene.onMetadataChange((metadados) => {
    aoMudarCombate(normalizarCombate(metadados[CHAVE_INICIATIVA]));
  });
  OBR.action.onOpenChange(async (aberto) => {
    if (!aberto) return;
    await OBR.action.close().catch(() => undefined);
    if (painelAberto) await fecharPainel();
    else { await abrirPainel(); await aoMudarPainel(true); }
  });
  OBR.broadcast.onMessage(CANAL_UI, async (evento) => {
    const tipo = (evento.data as { tipo?: string } | null)?.tipo;
    if (tipo === "painel-fechar") await fecharPainel();
    else if (tipo === "log-alternar") {
      if (logAberto) { logSuprimidoRodada = ultimaRodada; await fecharLog(); }
      else { logSuprimidoRodada = null; await abrirLog(); }
    } else if (tipo === "log-fechar") {
      logSuprimidoRodada = ultimaRodada;
      logAberto = false;
    } else if (tipo === "log-minimizar") { logMinimizado = true; await abrirLog(); }
    else if (tipo === "log-expandir") { logMinimizado = false; await abrirLog(); }
  });
  lerCombate().then(aoMudarCombate).catch(() => undefined);
  OBR.scene.onReadyChange((pronta) => {
    if (!pronta) return;
    ultimaRodada = null;
    ultimaRevisaoCombate = -1;
    focoLocal = null;
    focoRecemLimpo = null;
    lerCombate().then(aoMudarCombate).catch(() => undefined);
    reconciliar();
  });
});
