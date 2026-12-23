import OBR, { buildCurve, buildShape, buildText, type Item } from "@owlbear-rodeo/sdk";
import {
  ALTURA_EDITOR_FECHADO, CHAVE_INDICADOR, CHAVE_RECURSOS, ID,
  LARGURA_EDITOR, POPOVER_EDITOR,
} from "./constantes";
import { caixaTextoCentrado, fracao, normalizar, type Recursos } from "./recursos";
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

async function indicadoresDoToken(token: Item, r: Recursos): Promise<Item[]> {
  const limites = await OBR.scene.items.getItemBounds([token.id]);
  const cx = (limites.min.x + limites.max.x) / 2;
  const cy = (limites.min.y + limites.max.y) / 2;
  const largura = limites.max.x - limites.min.x;
  const raio = largura / 2 + 16;
  const fonte = Math.max(15, Math.min(30, largura / 5));
  const visivel = token.visible;
  const sig = (extra: string) => ["v5", token.id, Math.round(cx), Math.round(cy), Math.round(largura), visivel, extra].join("|");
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

  // PV 0: só token escurecido, imagem ainda visível (decisão do usuário:
  // recurso removido por decisão do usuário).
  if (r.pv === 0) {
    itens.push(marcar(buildShape().shapeType("CIRCLE").width(largura).height(largura)
      .position({ x: cx, y: cy })
      .fillColor("#000000").fillOpacity(0.55).strokeOpacity(0), "morte-filtro", sig("morte")));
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
// selecionar com clique simples não o abre. Para as barrinhas abrirem
// ao lado do token ao selecionar, ouvimos a seleção e abrimos um popover
// ancorado na lateral esquerda do token, sem o papel/cartão do Owlbear
// (hidePaper): só as barrinhas compactas aparecem sobre o mapa.
let ultimaSelecao = "";

async function abrirEditor(token: Item) {
  const limites = await OBR.scene.items.getItemBounds([token.id]);
  const lateral = { x: limites.min.x, y: (limites.min.y + limites.max.y) / 2 };
  const tela = await OBR.viewport.transformPoint(lateral);
  await OBR.popover.open({
    id: POPOVER_EDITOR,
    url: "/Degraus-de-Dados/editor.html?v=0.2.0",
    width: LARGURA_EDITOR,
    height: ALTURA_EDITOR_FECHADO,
    anchorReference: "POSITION",
    // 30px de respiro para não cobrir o arco/número da esquerda do token.
    anchorPosition: { left: tela.x - 30, top: tela.y },
    anchorOrigin: { horizontal: "RIGHT", vertical: "CENTER" },
    transformOrigin: { horizontal: "RIGHT", vertical: "CENTER" },
    hidePaper: true,
    marginThreshold: 8,
  });
}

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
  await abrirEditor(token);
}

OBR.onReady(async () => {
  await OBR.contextMenu.create({
    id: `${ID}/editor`,
    icons: [{
      icon: "/Degraus-de-Dados/icon.svg",
      label: "Recursos (PV/PM/PA/PAr)",
      filter: { every: [{ key: "layer", value: "CHARACTER" }] },
    }],
    // Sem embed: clicar no item abre as mesmas barrinhas ao lado do token.
    onClick: async (contexto) => {
      const token = contexto.items.find((i) => i.layer === "CHARACTER");
      if (token) await abrirEditor(token);
    },
  });
  OBR.player.onChange((jogador) => { aoMudarSelecao(jogador.selection); });
  await reconciliar();
  OBR.scene.items.onChange(() => { reconciliar(); });
  OBR.scene.onReadyChange((pronta) => { if (pronta) reconciliar(); });
});
