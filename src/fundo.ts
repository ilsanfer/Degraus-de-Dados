import OBR, { buildCurve, buildImage, buildShape, buildText, type Item } from "@owlbear-rodeo/sdk";
import { CHAVE_INDICADOR, CHAVE_RECURSOS, ID } from "./constantes";
import { CAVEIRA_PNG_DATA_URL } from "./caveira-imagem";
import { CAVEIRA_LADO, caixaTextoCentrado, calculoCaveira, fracao, normalizar, type Recursos } from "./recursos";

interface Marca { tokenId: string; papel: string; assinatura: string; }

const pontosArco = (cx: number, cy: number, raio: number, inicio: number, fim: number) => {
  const passos = Math.max(2, Math.round(Math.abs(fim - inicio) / 6));
  return Array.from({ length: passos + 1 }, (_, i) => {
    const ang = ((inicio + ((fim - inicio) * i) / passos) * Math.PI) / 180;
    return { x: cx + raio * Math.cos(ang), y: cy + raio * Math.sin(ang) };
  });
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Construtor = any;

async function indicadoresDoToken(token: Item, r: Recursos): Promise<Item[]> {
  const limites = await OBR.scene.items.getItemBounds([token.id]);
  const cx = (limites.min.x + limites.max.x) / 2;
  const cy = (limites.min.y + limites.max.y) / 2;
  const largura = limites.max.x - limites.min.x;
  const raio = largura / 2 + 16;
  const fonte = Math.max(15, Math.min(30, largura / 5));
  const visivel = token.visible;
  const sig = (extra: string) => ["v4", token.id, Math.round(cx), Math.round(cy), Math.round(largura), visivel, extra].join("|");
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

  const arco = (papel: string, inicio: number, fim: number, cor: string, larguraLinha: number, assinatura: string) =>
    marcar(buildCurve().points(pontosArco(cx, cy, raio, inicio, fim))
      .fillOpacity(0).strokeColor(cor).strokeOpacity(0.95).strokeWidth(larguraLinha).tension(0), papel, assinatura);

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
  itens.push(numero("pm-numero", `${r.pm}/${r.pmMax}`, cy + raio + fonte * 0.7, "#9ac6ff"));

  // Pips de PA (amarelo) e PAr (verde-água) à direita do token.
  const pip = (papel: string, indice: number, aceso: boolean, cor: string, y: number) => {
    const d = Math.max(14, largura / 7);
    return marcar(buildShape().shapeType("CIRCLE").width(d).height(d)
      .position({ x: cx + raio + 8, y: y + indice * (d + 6) })
      .fillColor(aceso ? cor : "#241640").fillOpacity(1)
      .strokeColor(cor).strokeOpacity(0.9).strokeWidth(2), papel, sig(`${papel}${aceso}`));
  };
  for (let i = 0; i < r.paMax; i++) itens.push(pip("pa-pip", i, i < r.pa, "#ffd97a", cy - largura / 3));
  for (let i = 0; i < r.parMax; i++) itens.push(pip("par-pip", i, i < r.par, "#7affd4", cy + largura / 6));

  // PV 0: token escurecido com caveira sobreposta, imagem ainda visível.
  if (r.pv === 0) {
    itens.push(marcar(buildShape().shapeType("CIRCLE").width(largura).height(largura)
      .position({ x: cx, y: cy })
      .fillColor("#000000").fillOpacity(0.55).strokeOpacity(0), "morte-filtro", sig("morte")));
    // Caveira como imagem PNG própria: texto não centra de forma confiável
    // sobre o token (doc do SDK não define a âncora de position do texto;
    // o glifo caía na borda inferior-direita). Imagem tem âncora no centro
    // com offset = metade do lado, como no exemplo oficial do ImageBuilder.
    // PNG, não SVG: na v0.1.3 o caveira.svg (só viewBox, sem width/height
    // intrínsecos; fills explícitos, sem currentColor) renderizou como
    // quadrado preto sólido centrado — posição/tamanho certos, textura não.
    // O tipo ImageContent do SDK só exemplifica mime raster (image/jpeg) e
    // a doc de imagens do Owlbear não promete SVG como item de cena; o
    // renderizador WebGL trata o SVG sem dimensões intrínsecas como textura
    // inválida/preta. PNG 256×256 transparente é o formato de token usual.
    const dpiCena = await OBR.scene.grid.getDpi();
    const cav = calculoCaveira(cx, cy, largura, dpiCena);
    itens.push(marcar(buildImage(
      { width: CAVEIRA_LADO, height: CAVEIRA_LADO, mime: "image/png",
        url: CAVEIRA_PNG_DATA_URL },
      { dpi: cav.dpiImagem, offset: cav.offset })
      .position(cav.posicao).scale({ x: cav.escala, y: cav.escala }),
      "morte-caveira", sig(`caveira-png-${Math.round(cav.tamanho)}-${dpiCena}`)));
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
  } finally {
    reconciliando = false;
  }
}

async function reconciliarUmaVez() {
  if (!(await OBR.scene.isReady())) return;
  if ((await OBR.player.getRole()) !== "GM") return; // só o mestre desenha, para não duplicar
  const todos = await OBR.scene.items.getItems<Item>();
  const tokens = todos.filter((i) => i.layer === "CHARACTER" && i.metadata[CHAVE_RECURSOS]);
  const existentes = todos.filter((i) => i.metadata[CHAVE_INDICADOR]);
  const desejados: Item[] = [];
  for (const token of tokens) {
    desejados.push(...await indicadoresDoToken(token, normalizar(token.metadata[CHAVE_RECURSOS] as Partial<Recursos>)));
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
  const mapaExistentes = new Map(existentes.map((i) => [chaveUnica(i), i]));

  const apagar = [...mapaExistentes.entries()].filter(([k]) => !mapaDesejados.has(k)).map(([, i]) => i.id);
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
// selecionar com clique simples não o abre. Para o editor abrir colado no
// token ao selecionar, ouvimos a seleção e abrimos um popover ancorado
// na posição de tela do token.
const POPOVER_EDITOR = `${ID}/editor-popover`;
let ultimaSelecao = "";
async function aoMudarSelecao(selecao: string[] | undefined) {
  const chave = (selecao ?? []).join(",");
  if (chave === ultimaSelecao) return;
  ultimaSelecao = chave;
  if (!selecao || selecao.length !== 1 || !(await OBR.scene.isReady())) {
    await OBR.popover.close(POPOVER_EDITOR).catch(() => undefined);
    return;
  }
  const [token] = await OBR.scene.items.getItems<Item>([selecao[0]]);
  if (!token || token.layer !== "CHARACTER" || !token.metadata[CHAVE_RECURSOS]) {
    await OBR.popover.close(POPOVER_EDITOR).catch(() => undefined);
    return;
  }
  const limites = await OBR.scene.items.getItemBounds([token.id]);
  const topoCentro = { x: (limites.min.x + limites.max.x) / 2, y: limites.min.y };
  const tela = await OBR.viewport.transformPoint(topoCentro);
  await OBR.popover.open({
    id: POPOVER_EDITOR,
    url: "/Degraus-de-Dados/editor.html",
    width: 300,
    height: 320,
    anchorReference: "POSITION",
    anchorPosition: { left: tela.x, top: tela.y },
    anchorOrigin: { horizontal: "CENTER", vertical: "TOP" },
    transformOrigin: { horizontal: "CENTER", vertical: "BOTTOM" },
    marginThreshold: 8,
  });
}

OBR.onReady(async () => {
  await OBR.contextMenu.create({
    id: `${ID}/editor`,
    icons: [{
      icon: "/Degraus-de-Dados/icon.svg",
      label: "Recursos (PV/PM/PA/PAr)",
      filter: { every: [{ key: "layer", value: "CHARACTER" }] },
    }],
    embed: { url: "/Degraus-de-Dados/editor.html", height: 320 },
  });
  OBR.player.onChange((jogador) => { aoMudarSelecao(jogador.selection); });
  await reconciliar();
  OBR.scene.items.onChange(() => { reconciliar(); });
  OBR.scene.onReadyChange((pronta) => { if (pronta) reconciliar(); });
});
