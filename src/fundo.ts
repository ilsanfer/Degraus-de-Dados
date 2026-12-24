import OBR, { buildCurve, buildShape, type Item } from "@owlbear-rodeo/sdk";
import {
  ALTURA_BARRA_ACOES, ALTURA_BARRA_RECURSO,
  ALTURA_PAINEL_INICIAL,
  ALTURA_PAINEL_MAXIMA, ALTURA_PAINEL_MINIMA, CANAL_UI, CHAVE_INDICADOR,
  CHAVE_INICIATIVA, CHAVE_RECURSOS, ID, LARGURA_BARRA_ACOES,
  LARGURA_BARRA_RECURSO, LARGURA_PAINEL, LARGURA_PAINEL_FICHA,
  POPOVERS_EDITOR, POPOVER_ACOES, POPOVER_LOG, POPOVER_PAINEL,
  POPOVER_PM, POPOVER_PV, VERSAO,
} from "./constantes";
import {
  ESPESSURA_ARCO_RECURSO, ESTILO_ARCO_RECURSO, SETOR_ARCO_PM, SETOR_ARCO_PV,
  layoutEditorTela, fracao, normalizar, raioRodaIndicativa,
  FRACAO_DIAMETRO_VISIVEL_TOKEN,
  segmentosArcosAcoes, type Recursos,
} from "./recursos";
import {
  adicionarParticipantes, agindoEfetivo, devePreservarFocoPainel,
  PERIODO_PULSO_LUZ_MS, PULSO_LUZ_MS, focoRecenteValido,
  geometriaLuzIniciativa, luzVisivel, normalizarCombate, opacidadePulsoSuave,
  participanteDe, participantesSumidos, podeComandar,
  removerParticipantes,
  revisaoAceita, rotuloGrupo, selecionarAgindo, textoSeloRodada,
  type Combate, type Grupo, type ModoConcluir,
} from "./iniciativa";
import {
  atualizarCombate, concluirComFolego, donoIdDoToken, lerCombate, quemAtual,
} from "./combate";
import {
  impressaoItensSemPulso, marcaObsoleta, type MarcaIndicador as Marca,
} from "./reconciliacao";
import {
  camadaInicial, editorAbriu, editorFechou,
  painelAbriuNaFrente, painelFechou, precisaLevantarPainel,
} from "./camada";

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
  // Roda indicativa única dentro da borda preta do token (v0.8.1):
  // PV/PM/PA/PAr no mesmo raio recolhido (82% dos limites, que têm
  // respiro transparente ao redor do círculo visível).
  const raio = raioRodaIndicativa(largura);
  const visivel = token.visible;
  // v11: força redesenho — roda recolhida para dentro da borda
  // preta e luz difusa em camadas, sem anel nítido saturado.
  const sig = (extra: string) => ["v11", token.id, Math.round(cx), Math.round(cy), Math.round(largura), visivel, extra].join("|");
  const itens: Item[] = [];
  const camadaBase = Date.now();
  const marcar = (construtor: Construtor, papel: string, assinatura: string, camada = 20): Item =>
    construtor
      .zIndex(camadaBase + camada)
      .disableAutoZIndex(true)
      .layer("ATTACHMENT")
      .attachedTo(token.id)
      .locked(true)
      .disableHit(true)
      .disableAttachmentBehavior(["POSITION", "SCALE", "ROTATION", "COPY"])
      .visible(visivel)
      .metadata({ [CHAVE_INDICADOR]: { tokenId: token.id, papel, assinatura } satisfies Marca })
      .build();

  const arco = (papel: string, inicio: number, fim: number, cor: string, larguraLinha: number, assinatura: string, raioArco = raio, traco: number[] = [], opacidade = 0.95, camada = 20) =>
    marcar(buildCurve().points(pontosArco(cx, cy, raioArco, inicio, fim))
      .fillOpacity(0).strokeColor(cor).strokeOpacity(opacidade).strokeWidth(larguraLinha)
      .strokeDash(traco).tension(0), papel, assinatura, camada);

  if (r) {
  // Trilhas + arcos de valor na mesma roda: PV no topo (vermelho),
  // PM na base (azul), PA/PAr nos quadrantes direitos. Valor sempre
  // acima da trilha e opaco; trilha apagada só marca o gasto. Sem
  // números sobre os arcos (redundantes com tantos indicativos).
  const extensaoPv = SETOR_ARCO_PV.fim - SETOR_ARCO_PV.inicio;
  const extensaoPm = SETOR_ARCO_PM.inicio - SETOR_ARCO_PM.fim;
  itens.push(arco("pv-trilha", SETOR_ARCO_PV.inicio, SETOR_ARCO_PV.fim, ESTILO_ARCO_RECURSO.trilha, ESPESSURA_ARCO_RECURSO, sig("pv-trilha"), raio, [], ESTILO_ARCO_RECURSO.opacidadeTrilha, ESTILO_ARCO_RECURSO.camadaTrilha));
  if (r.pv > 0) itens.push(arco("pv-arco", SETOR_ARCO_PV.inicio, SETOR_ARCO_PV.inicio + extensaoPv * fracao(r.pv, r.pvMax), ESTILO_ARCO_RECURSO.pv, ESPESSURA_ARCO_RECURSO, sig(`pv${r.pv}/${r.pvMax}`), raio, [], ESTILO_ARCO_RECURSO.opacidadeValor, ESTILO_ARCO_RECURSO.camadaValor));
  itens.push(arco("pm-trilha", SETOR_ARCO_PM.inicio, SETOR_ARCO_PM.fim, ESTILO_ARCO_RECURSO.trilha, ESPESSURA_ARCO_RECURSO, sig("pm-trilha"), raio, [], ESTILO_ARCO_RECURSO.opacidadeTrilha, ESTILO_ARCO_RECURSO.camadaTrilha));
  if (r.pm > 0) itens.push(arco("pm-arco", SETOR_ARCO_PM.inicio, SETOR_ARCO_PM.inicio - extensaoPm * fracao(r.pm, r.pmMax), ESTILO_ARCO_RECURSO.pm, ESPESSURA_ARCO_RECURSO, sig(`pm${r.pm}/${r.pmMax}`), raio, [], ESTILO_ARCO_RECURSO.opacidadeValor, ESTILO_ARCO_RECURSO.camadaValor));

  for (const seg of segmentosArcosAcoes(r)) {
    const papel = seg.recurso === "pa" ? "pa-arco" : "par-arco";
    itens.push(arco(papel, seg.inicio, seg.fim, ESTILO_ARCO_RECURSO.trilha, ESPESSURA_ARCO_RECURSO,
      sig(`${papel}${seg.indice}-trilha`), raio, [],
      ESTILO_ARCO_RECURSO.opacidadeTrilha, ESTILO_ARCO_RECURSO.camadaTrilha));
    if (seg.aceso) {
      itens.push(arco(papel, seg.inicio, seg.fim, seg.cor, ESPESSURA_ARCO_RECURSO,
        sig(`${papel}${seg.indice}-aceso`), raio, [],
        ESTILO_ARCO_RECURSO.opacidadeValor, ESTILO_ARCO_RECURSO.camadaValor));
    }
  }

  // PV 0: só token escurecido, imagem ainda visível (decisão do usuário:
  // recurso removido por decisão do usuário).
  if (r.pv === 0) {
    itens.push(marcar(buildShape().shapeType("CIRCLE").width(largura * FRACAO_DIAMETRO_VISIVEL_TOKEN).height(largura * FRACAO_DIAMETRO_VISIVEL_TOKEN)
      .position({ x: cx, y: cy })
      .fillColor("#000000").fillOpacity(0.55).strokeOpacity(0), "morte-filtro", sig("morte"), 15));
  }
  }

  // Luz de iniciativa: faixa amarela difusa um nível para dentro
  // da roda de status, sobre a imagem — camadas largas translúcidas
  // que se somam e desvanecem, sem núcleo nítido nem sombra.
  // Elegíveis pulsam suavemente; selecionar o ativo mantém a luz só
  // nele, fixa, sem pulsar.
  if (luz) {
    const g = geometriaLuzIniciativa(largura, luz.agindo);
    g.camadas.forEach((camada, indice) => {
      itens.push(arco("iniciativa-luz", 0, 360, camada.cor,
        camada.espessura,
        sig(`iniciativa-luz-camada${indice}-${luz.grupo}-${luz.agindo}`),
        camada.raio, g.traco, camada.opacidade, 4 + indice));
    });
  }
  return itens;
}

// Pulso suave do anel dos ELEGÍVEIS: opacidade interpolada por
// cosseno em quadros curtos, sem liga/desliga duro. O token ativo
// selecionado (agindo) NÃO entra no registro: a luz dele fica fixa.
// Só o cliente do mestre pulsa (é quem desenha os indicadores) e só
// enquanto há elegível com luz. A escrita de cada quadro NÃO pode
// disparar reconciliação/redesenhos em loop: fundo, painel e editor
// ignoram eventos cuja impressão digital só mudou pelo pulso
// (impressaoItensSemPulso).
interface CamadaPulso { forte: number; fraca: number }
let aneisPulso = new Map<string, CamadaPulso>();
let temporizadorPulso: ReturnType<typeof setInterval> | null = null;
let inicioPulsoEm = 0;
let pulsando = false;

function pararPulso() {
  if (temporizadorPulso !== null) clearInterval(temporizadorPulso);
  temporizadorPulso = null;
  aneisPulso = new Map();
}

async function pulsar() {
  if (pulsando || aneisPulso.size === 0) return;
  pulsando = true;
  const fase = ((Date.now() - inicioPulsoEm) % PERIODO_PULSO_LUZ_MS)
    / PERIODO_PULSO_LUZ_MS;
  try {
    await OBR.scene.items.updateItems([...aneisPulso.keys()], (rascunhos) => {
      for (const rascunho of rascunhos) {
        const camada = aneisPulso.get(rascunho.id);
        if (camada) {
          // Curve guarda opacidade em style.strokeOpacity (SDK);
          // gravar no topo do item era ignorado e o anel não piscava.
          const estilo = (rascunho as { style?: { strokeOpacity?: number } }).style;
          if (estilo) estilo.strokeOpacity =
            opacidadePulsoSuave(camada.forte, camada.fraca, fase);
        }
      }
    });
  } catch (erro) {
    // Cena trocou/fechou no meio do pulso: para e a próxima
    // reconciliação registra os anéis da cena nova.
    console.error("Degraus: pulso do anel parou", erro);
    pararPulso();
  } finally {
    pulsando = false;
  }
}

function registrarAneisPulso(novos: Map<string, CamadaPulso>) {
  aneisPulso = novos;
  if (aneisPulso.size === 0) { pararPulso(); return; }
  if (temporizadorPulso === null) {
    inicioPulsoEm = Date.now();
    temporizadorPulso = setInterval(() => { void pulsar(); }, PULSO_LUZ_MS);
  }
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
  if (!(await OBR.scene.isReady())) { pararPulso(); return; }
  if ((await OBR.player.getRole()) !== "GM") { pararPulso(); return; } // só o mestre desenha/pulsa, para não duplicar
  const todos = await OBR.scene.items.getItems<Item>();
  const personagens = new Map(
    todos.filter((i) => i.layer === "CHARACTER").map((i) => [i.id, i]));
  // Token APAGADO não pode travar a rodada: participante sem item na
  // cena sai da iniciativa (só o cliente do mestre poda, como quem
  // desenha). Token que só mudou de camada (Character -> Prop) NÃO é
  // podado: ao voltar para Character, retoma a iniciativa sozinho.
  let combate = await lerCombate();
  const sumidos = participantesSumidos(
    combate, new Set(todos.map((i) => i.id)));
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
  // Arcos repetem o papel; diferencia pela posição na lista desejada.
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
  // Registro do pulso: camadas do anel com id final na cena (item
  // atualizado mantém o id existente; item novo usa o id gerado) e
  // opacidades forte/fraca da geometria, lidas da assinatura.
  const novosAneis = new Map<string, CamadaPulso>();
  for (const [k, novo] of mapaDesejados) {
    const marca = novo.metadata[CHAVE_INDICADOR] as Marca;
    if (marca.papel !== "iniciativa-luz") continue;
    const agindo = marca.assinatura.endsWith("-true");
    // Ativo selecionado: luz amarela fixa, sem pulsar.
    if (agindo) continue;
    const g = geometriaLuzIniciativa(140, agindo);
    const indice = Number(/iniciativa-luz-camada(\d+)/.exec(marca.assinatura)?.[1] ?? 0);
    const camadaLuz = g.camadas[Math.min(indice, g.camadas.length - 1)];
    const camada = { forte: camadaLuz.opacidade, fraca: camadaLuz.opacidadeFraca };
    const existente = mapaExistentes.get(k);
    const idFinal = existente && existente.type === novo.type ? existente.id : novo.id;
    novosAneis.set(idFinal, camada);
  }
  registrarAneisPulso(novosAneis);
}

// O embed do menu de contexto só aparece no clique direito / menu "…";
// selecionar com clique simples não o abre. Para o editor abrir junto ao
// token ao selecionar, ouvimos a seleção e abrimos TRÊS popovers
// ancorados nas posições de tela do token, conversando com o desenho dos
// indicadores: PV no topo, PM na base e PA/PAr como pips na borda
// direita, todos sobre a roda indicativa interna do token.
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
// Camada painel × barrinhas (src/camada.ts): a API do Owlbear não tem
// z-index nem garantia de empilhamento, então o painel é sempre o
// último popover aberto, como popover novo (id rotativo) e hidePaper,
// igual às barrinhas. Operações de UI são serializadas numa fila para
// eventos concorrentes (seleção, ação, menu, broadcast) nunca
// intercalarem aberturas e deixarem as barrinhas por último.
let camada = camadaInicial();
let filaUI: Promise<void> = Promise.resolve();
function enfileirarUI(tarefa: () => Promise<void>): Promise<void> {
  const execucao = filaUI.then(tarefa, tarefa);
  filaUI = execucao.catch(() => undefined);
  return execucao;
}
let temporizadorLevantar: ReturnType<typeof setTimeout> | null = null;
function agendarLevantarPainel(atrasoMs: number) {
  if (temporizadorLevantar !== null) clearTimeout(temporizadorLevantar);
  temporizadorLevantar = setTimeout(() => {
    temporizadorLevantar = null;
    // Levantar = abrir o painel de novo, por último e com id novo:
    // barrinhas continuam abertas, só ficam atrás do painel.
    enfileirarUI(async () => {
      if (precisaLevantarPainel(camada)) await abrirPainelInterno();
    }).catch(() => undefined);
  }, atrasoMs);
}
let ultimaTransicaoPainelEm: number | null = null;
let focoRecemLimpo: { tokenId: string; em: number } | null = null;

async function sincronizarFocoIniciativa(selecao: string[] | undefined) {
  if (!(await OBR.scene.isReady())) return;
  const combate = await lerCombate();
  if (combate.fase !== "combate") { focoLocal = null; focoRecemLimpo = null; return; }
  // Candidato pelo canvas: único elegível na seleção, mesmo com
  // anexos/itens extras selecionados junto ou token já selecionado
  // antes de iniciar (sem evento novo de seleção).
  const unico = agindoEfetivo({ ...combate, agindoId: null }, selecao);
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
      camada.painelAberto, ultimaTransicaoPainelEm, Date.now())) {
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
 * Painel como popover customizado. Docs oficiais (Popover/
 * Action) não expõem z-index nem ordem de empilhamento — só abrir,
 * fechar e redimensionar. Reabrir o painel no mesmo id depois das
 * barrinhas NÃO bastou (bug visto pelo usuário: barrinhas acima do
 * painel, inclusive abrindo o menu com zoom sobre token selecionado).
 * Defesa estrutural: painel hidePaper igual às barrinhas (cartão
 * próprio no CSS), sempre aberto por último como popover novo com id
 * rotativo (o antigo fecha depois que o novo abre) e UI serializada.
 * Clicar no ícone da ação alterna o painel: o popover da ação abre e
 * é fechado na hora, quem aparece é o nosso, por último.
 */
let tokenEditorAtual: Item | null = null;
let sequenciaPainel = 0;
let idPainelAtual: string | null = null;
/** Última altura medida do conteúdo: reabrir/levantar o painel não
 *  volta para uma altura fixa com espaço vazio. */
let alturaPainelAtual = ALTURA_PAINEL_INICIAL;
/** Estado visual do painel, para reabrir (camada/colapso) sem perder. */
let painelColapsadoAtual = false;
let painelOpcoesAbertas = false;
let painelLogAberto = false;
/** Guia/token atuais do painel: levantar camada e reabrir preservam. */
let painelGuiaAtual: "ficha" | "iniciativa" | "bastidores" = "iniciativa";
let painelTokenFicha: string | null = null;

async function abrirPainelInterno(
  destino?: { guia: "ficha" | "iniciativa" | "bastidores"; token?: string },
) {
  if (destino) {
    painelGuiaAtual = destino.guia;
    if (destino.token !== undefined) painelTokenFicha = destino.token;
  }
  const alturaTela = await OBR.viewport.getHeight().catch(() => 800);
  sequenciaPainel += 1;
  const novoId = `${POPOVER_PAINEL}-${sequenciaPainel}`;
  ultimaTransicaoPainelEm = Date.now();
  try {
    await OBR.popover.open({
    id: novoId,
    url: `/Degraus-de-Dados/index.html?v=${VERSAO}`
      + `&guia=${painelGuiaAtual}`
      + (painelTokenFicha ? `&token=${encodeURIComponent(painelTokenFicha)}` : "")
      + `&colapsado=${painelColapsadoAtual ? 1 : 0}`
      + `&opcoes=${painelOpcoesAbertas ? 1 : 0}&log=${painelLogAberto ? 1 : 0}`,
    width: painelGuiaAtual === "iniciativa" ? LARGURA_PAINEL : LARGURA_PAINEL_FICHA,
    height: Math.max(ALTURA_PAINEL_MINIMA,
      Math.min(alturaPainelAtual, ALTURA_PAINEL_MAXIMA, alturaTela - 72)),
    anchorReference: "POSITION",
    anchorPosition: { left: 12, top: 56 },
    anchorOrigin: { horizontal: "LEFT", vertical: "TOP" },
    transformOrigin: { horizontal: "LEFT", vertical: "TOP" },
    hidePaper: true,
    disableClickAway: true,
    marginThreshold: 0,
    });
  } catch (erro) {
    // Falha ao abrir não pode marcar o painel como aberto/na frente:
    // estado continua o anterior e o próximo clique tenta de novo.
    console.error("Degraus: painel não abriu", erro);
    return;
  }
  const antigo = idPainelAtual;
  idPainelAtual = novoId;
  camada = painelAbriuNaFrente(camada);
  if (antigo && antigo !== novoId) {
    await OBR.popover.close(antigo).catch(() => undefined);
  }
}

async function fecharPainelInterno() {
  camada = painelFechou(camada);
  ultimaTransicaoPainelEm = Date.now();
  const id = idPainelAtual;
  idPainelAtual = null;
  if (id) await OBR.popover.close(id).catch(() => undefined);
  await aoMudarPainel(false);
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

async function fecharEditorInterno() {
  camada = editorFechou(camada);
  tokenEditorAtual = null;
  await Promise.all(POPOVERS_EDITOR.map((id) =>
    OBR.popover.close(id).catch(() => undefined)));
}

async function abrirEditorInterno(token: Item) {
  tokenEditorAtual = token;
  const limites = await OBR.scene.items.getItemBounds([token.id]);
  const [minTela, maxTela] = await Promise.all([
    OBR.viewport.transformPoint(limites.min),
    OBR.viewport.transformPoint(limites.max),
  ]);
  const centro = { x: (minTela.x + maxTela.x) / 2, y: (minTela.y + maxTela.y) / 2 };
  // Barrinhas sobre a roda indicativa interna, convertida para tela.
  const larguraCena = limites.max.x - limites.min.x;
  const escala = larguraCena > 0 ? Math.abs(maxTela.x - minTela.x) / larguraCena : 1;
  const raioTela = (larguraCena / 2) * escala;
  const pos = layoutEditorTela(centro, raioTela, escala);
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
      width: LARGURA_BARRA_ACOES, height: ALTURA_BARRA_ACOES,
      anchorPosition: { left: pos.acoes.x, top: pos.acoes.y } }),
  ]);
  camada = editorAbriu(camada);
  // Painel aberto fica atrás das barrinhas recém-abertas: levantar
  // assim que o editor avisar que carregou (editor-pronto, 80 ms de
  // coalescência para as três partes) ou, se o aviso se perder, em
  // 300 ms. Barrinhas não recolhem — só ficam atrás do painel.
  if (precisaLevantarPainel(camada)) agendarLevantarPainel(300);
}

async function aoMudarSelecaoInterno(selecao: string[] | undefined) {
  // Foco sincroniza SEMPRE, mesmo com a mesma seleção: clicar num
  // token já selecionado (ou iniciar com ele selecionado) não gera
  // seleção nova, e era isso que não habilitava Passar pelo canvas.
  // A deduplicação vale só para não reabrir as barrinhas à toa.
  await sincronizarFocoIniciativa(selecao);
  const chave = (selecao ?? []).join(",");
  if (chave === ultimaSelecao) return;
  ultimaSelecao = chave;
  if (!selecao?.length || !(await OBR.scene.isReady())) {
    await fecharEditorInterno();
    return;
  }
  const selecionados = await OBR.scene.items.getItems<Item>(selecao);
  const comRecursos = selecionados.filter((i) =>
    i.layer === "CHARACTER" && i.metadata[CHAVE_RECURSOS]);
  const token = comRecursos.length === 1 ? comRecursos[0] : undefined;
  if (!token) {
    await fecharEditorInterno();
    return;
  }
  await abrirEditorInterno(token);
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
  reconciliar();
  // Iniciar (ou virar detentor) com token já selecionado no canvas:
  // sincroniza o foco sem esperar um clique novo de seleção.
  if (combate.fase === "combate" && !combate.agindoId) {
    enfileirarUI(async () => {
      await sincronizarFocoIniciativa(
        await OBR.player.getSelection().catch(() => undefined));
    }).catch(() => undefined);
  }
}

OBR.onReady(async () => {
  // v0.7.0: log voltou para dentro do painel; fecha popup externo
  // que uma versão anterior possa ter deixado aberto nesta sessão.
  await OBR.popover.close(POPOVER_LOG).catch(() => undefined);
  // Menu nativo do Owlbear: adicionar seleção à iniciativa (mestre),
  // passar/perder do token selecionado e ☰ opções do plugin.
  await OBR.contextMenu.create({
    id: `${ID}/iniciativa-adicionar`,
    icons: [{
      icon: "/Degraus-de-Dados/icon.svg",
      label: "Adicionar à iniciativa",
      filter: { roles: ["GM"], every: [{ key: "layer", value: "CHARACTER" }] },
    }],
    onClick: (contexto) => enfileirarUI(async () => {
      const ids = contexto.items.filter((i) => i.layer === "CHARACTER").map((i) => i.id);
      const antes = await lerCombate();
      const novo = await atualizarCombate((atual) => adicionarParticipantes(atual, ids));
      if (novo) {
        const entraram = novo.participantes.length - antes.participantes.length;
        await OBR.notification.show(
          `${entraram} token(s) entraram como Ameaças. Mova os personagens para Aliados no painel.`,
          "SUCCESS");
      } else {
        await OBR.notification.show("Estes tokens já estão na iniciativa.", "INFO");
      }
      await abrirPainelInterno();
    }),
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
    onClick: () => enfileirarUI(abrirPainelInterno),
  });
  await OBR.contextMenu.create({
    id: `${ID}/ficha-abrir`,
    icons: [{
      icon: "/Degraus-de-Dados/icon.svg",
      label: "Abrir ficha",
      filter: { max: 1, every: [{ key: "layer", value: "CHARACTER" }] },
    }],
    // Cada token tem sua ficha: abre o painel já na guia Ficha dele
    // (criação guiada se ainda não tiver ficha).
    onClick: (contexto) => enfileirarUI(async () => {
      const token = contexto.items.find((i) => i.layer === "CHARACTER");
      if (token) await abrirPainelInterno({ guia: "ficha", token: token.id });
    }),
  });
  await OBR.contextMenu.create({
    id: `${ID}/editor`,
    icons: [{
      icon: "/Degraus-de-Dados/icon.svg",
      label: "Recursos (PV/PM/PA/PAr)",
      filter: { every: [{ key: "layer", value: "CHARACTER" }] },
    }],
    // Sem embed: clicar no item abre as mesmas três barrinhas junto ao token.
    onClick: (contexto) => enfileirarUI(async () => {
      const token = contexto.items.find((i) => i.layer === "CHARACTER");
      if (token) await abrirEditorInterno(token);
    }),
  });
  OBR.player.onChange((jogador) => {
    enfileirarUI(() => aoMudarSelecaoInterno(jogador.selection)).catch(() => undefined);
  });
  await reconciliar();
  let ultimaImpressaoItens = "";
  OBR.scene.items.onChange((itens) => {
    // Escrita do pulso do anel não é mudança de verdade: sem esta
    // guarda, cada fase reconciliaria a cena inteira em loop.
    const impressao = impressaoItensSemPulso(
      itens as unknown as Record<string, unknown>[], CHAVE_INDICADOR);
    if (impressao === ultimaImpressaoItens) return;
    ultimaImpressaoItens = impressao;
    reconciliar();
  });
  // Iniciativa mudou: redesenha as luzes, mostra a rodada no selo do
  // ícone superior e avisa curto quando a rodada vira. O estado vem do
  // PAYLOAD do evento de metadados (relê-lo podia pegar cópia velha e
  // prender o selo na rodada 1 — bug do teste v0.4.0) e revisão velha
  // nunca regride selo/aviso.
  OBR.scene.onMetadataChange((metadados) => {
    aoMudarCombate(normalizarCombate(metadados[CHAVE_INICIATIVA]));
  });
  OBR.action.onOpenChange((aberto) => {
    if (!aberto) return;
    // Abrir o menu com zoom sobre token selecionado: fechar o popover
    // da ação e abrir o nosso por último, na fila, depois de qualquer
    // abertura de barrinhas já enfileirada — painel na frente.
    enfileirarUI(async () => {
      await OBR.action.close().catch(() => undefined);
      if (camada.painelAberto) await fecharPainelInterno();
      else { await abrirPainelInterno(); await aoMudarPainel(true); }
    }).catch(() => undefined);
  });
  OBR.broadcast.onMessage(CANAL_UI, (evento) => {
    const tipo = (evento.data as { tipo?: string } | null)?.tipo;
    // Editor carregou: abrir as barrinhas pode reempilhá-las acima
    // do painel. Avisos das três partes são coalescidos num único
    // levantamento.
    if (tipo === "editor-pronto") {
      if (precisaLevantarPainel(camada)) agendarLevantarPainel(80);
      return;
    }
    if (tipo === "editor-redimensionou") {
      camada = editorAbriu(camada);
      if (precisaLevantarPainel(camada)) agendarLevantarPainel(80);
      return;
    }
    enfileirarUI(async () => {
      if (tipo === "painel-altura") {
        const dados = evento.data as {
          altura?: unknown; guia?: unknown; token?: unknown;
          colapsado?: unknown; opcoes?: unknown; log?: unknown;
        } | null;
        painelColapsadoAtual = dados?.colapsado === true;
        painelOpcoesAbertas = dados?.opcoes === true;
        painelLogAberto = dados?.log === true;
        if (dados?.guia === "ficha" || dados?.guia === "iniciativa"
            || dados?.guia === "bastidores") {
          painelGuiaAtual = dados.guia;
        }
        if (typeof dados?.token === "string" || dados?.token === null) {
          painelTokenFicha = dados.token;
        }
        if (idPainelAtual) {
          // Trocar de guia redimensiona o MESMO popover (sem recarregar):
          // iniciativa 213 px, ficha/bastidores expandem.
          await OBR.popover.setWidth(idPainelAtual,
            painelGuiaAtual === "iniciativa" ? LARGURA_PAINEL : LARGURA_PAINEL_FICHA)
            .catch((erro) => console.error("Degraus: painel não alargou", erro));
        }
        const pedida = Number(dados?.altura);
        if (Number.isFinite(pedida) && idPainelAtual) {
          const alturaTela = await OBR.viewport.getHeight().catch(() => 800);
          const altura = Math.round(Math.max(ALTURA_PAINEL_MINIMA,
            Math.min(pedida, ALTURA_PAINEL_MAXIMA, alturaTela - 72)));
          // Colapsar/expandir redimensiona o MESMO popover: nada de
          // fechar, recarregar e reabrir (bug relatado na v0.7.2).
          if (altura !== alturaPainelAtual) {
            alturaPainelAtual = altura;
            await OBR.popover.setHeight(idPainelAtual, altura)
              .catch((erro) => console.error("Degraus: painel não redimensionou", erro));
          }
        }
      }
      else if (tipo === "painel-fechar") await fecharPainelInterno();
    }).catch(() => undefined);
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
