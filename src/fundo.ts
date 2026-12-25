import OBR, { buildCurve, buildPath, buildShape, type BoundingBox, type Item } from "@owlbear-rodeo/sdk";
import {
  ALTURA_BARRA_ACOES, ALTURA_BARRA_RECURSO,
  ALTURA_PAINEL_INICIAL,
  ALTURA_PAINEL_MAXIMA, alturaLog,
  ALTURA_PAINEL_MINIMA, CANAL_ROLAGEM, CANAL_UI, CHAVE_BALAO,
  CHAVE_FICHA, CHAVE_INDICADOR, CHAVE_INDICADOR_LOCAL,
  CHAVE_INDICADOR_LOCAL_PROTO,
  CHAVE_INDICADOR_LOCAL_PROTO_ROLADOR,
  CHAVE_INICIATIVA, CHAVE_RECURSOS, ID, LARGURA_BARRA_ACOES,
  LARGURA_BARRA_RECURSO, LARGURA_PAINEL, LARGURA_PAINEL_FICHA,
  FOLGA_INFERIOR_LOG, LARGURA_LOG, MODAL_MESA, MODAL_POPUP_ROLAGEM,
  POPOVERS_EDITOR, POPOVER_ACOES, POPOVER_BALAO, POPOVER_BANDEIRAS, POPOVER_LOG, POPOVER_PAINEL,
  ALTURA_BANDEIRAS_INICIAL, LARGURA_BANDEIRAS_INICIAL,
  ALTURA_BALAO, LARGURA_BALAO,
  POPOVER_PM, POPOVER_PV, VERSAO,
} from "./constantes";
import {
  ESTILO_ARCO_RECURSO, SETOR_ARCO_PAR, SETOR_ARCO_PM, SETOR_ARCO_PV,
  assinaturaIndicador, editorPrecisaReposicionar, espessuraArcoRecurso,
  layoutEditorTela,
  fracao, normalizar, raioRodaIndicativa, type PosicaoEditorToken,
  FRACAO_DIAMETRO_VISIVEL_TOKEN,
  segmentosArcosAcoes, PADRAO, type Recursos, aplicarDanoPv,
  consumirCustoTeste } from "./recursos";
import {
  adicionarParticipantes, agindoEfetivo,
  chaveSincroniaFoco,
  devePreservarFocoPainel, focoRecenteValido,
  encerrarCombate, esgotouPaPar, geometriaChevronIniciativa,
  indicacaoVisivel, iniciarCombate, moverParticipante, outroGrupo,
  normalizarCombate, participanteDe, participantesSumidos, podeComandar,
  reiniciarCombate,
  recursoCustoTeste, registrarLog, registrarTesteTurno,
  removerParticipantes,
  revisaoAceita, rotuloGrupo, selecionarAgindo, textoSeloRodada,
  TOPO_BANDEIRAS,
  type Combate, type Grupo,
} from "./iniciativa";
import {
  atualizarCombate, concluirComFolego, donoIdDoToken, editarFichaToken,
  lerCombate, prepararCena, quemAtual, tokensDaCena, voltarComFolego,
} from "./combate";
import {
  chaveLimitesToken, criarCacheImpressao, impressaoIndicacaoCombate,
  type MarcaIndicador as Marca,
} from "./reconciliacao";
import {
  contar, exporContadoresConsole, medir, medirAsync,
} from "./contadores";
import {
  DURACAO_ANIMACAO_MS, DURACAO_NOTIFICACAO_MS, aplicarPisoDano,
  grauResultado, rolarDado, trajetoriaDado,
} from "./rolador";
import {
  danoParaGrau, danoParaMaximizar, danosLigadosAoTeste, ehCritico,
  estadoDoCritico, grauMacro, maximizarDano, rotuloMacro, selecaoMacro,
  type GrauMacro, type Macro,
} from "./macros";
import {
  compactarFicha, detectarCopiasFicha, fichasPrecisamTratarCopias,
  normalizarFicha, novoId, tipoFichaCru, type Ficha,
} from "./ficha";
import {
  planejarReconciliacaoLocal, podeApagarIndicadorAntigo,
  podeVerIndicadores,
} from "./local";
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

/**
 * Descrição preguiçosa de um indicador (varredura P2, v0.12.4):
 * papel/assinatura/tipo são strings baratas; o Item de verdade
 * (builder + ~110 pontos de arco por token) só é construído se o
 * plano mandar adicionar/atualizar. Passagem "sem efeito" não
 * constrói item nenhum — antes construía todos para concluir que
 * estava tudo mantido.
 */
interface DescricaoIndicador {
  papel: string;
  assinatura: string;
  tipo: string;
  construir: () => Item;
}

function descritoresIndicadores(
  token: Item,
  r: Recursos | null,
  indicacao: { grupo: Grupo; agindo: boolean } | null,
  limites: BoundingBox,
): DescricaoIndicador[] {
  const cx = (limites.min.x + limites.max.x) / 2;
  const cy = (limites.min.y + limites.max.y) / 2;
  const largura = limites.max.x - limites.min.x;
  // Roda indicativa única (v0.10.0): círculo inteiro = 100%
  // (PV 35, PM 35, PA 20 em 2, PAr 10), face externa terminando
  // exatamente na borda do token.
  const raio = raioRodaIndicativa(largura);
  const espessura = espessuraArcoRecurso(largura);
  const visivel = token.visible;
  // v14 (leveza): assinatura SEM cx,cy — mover/arrastar o token não
  // reescreve os indicadores (o anexo POSITION acompanha). Só
  // largura/escala, rotação, visibilidade e recurso recalculam.
  // Indicador v13 em cena difere na assinatura e é atualizado no
  // lugar na primeira reconciliação (mesmo id, sem duplicar).
  const sig = (extra: string) =>
    assinaturaIndicador(token.id, largura, token.rotation, visivel, extra);
  const itens: DescricaoIndicador[] = [];
  const camadaBase = Date.now();
  const marcar = (construtor: Construtor, papel: string, assinatura: string, camada = 20): Item =>
    construtor
      .zIndex(camadaBase + camada)
      .disableAutoZIndex(true)
      .layer("ATTACHMENT")
      .attachedTo(token.id)
      .locked(true)
      .disableHit(true)
      // POSITION livre de propósito (bug v0.9.1): com POSITION
      // desativado o arco ficava para trás ao mover o token e só
      // reencaixava na reconciliação seguinte — o "desconecta ao
      // mover". Anexo acompanha o token nativamente; SCALE/
      // ROTATION/COPY seguem desativados (reconciliação redesenha
      // no tamanho certo e duplicar não copia indicadores).
      .disableAttachmentBehavior(["SCALE", "ROTATION", "COPY"])
      .visible(visivel)
      .metadata({ [CHAVE_INDICADOR_LOCAL]: { tokenId: token.id, papel, assinatura } satisfies Marca })
      .build();

  const arco = (papel: string, inicio: number, fim: number, cor: string, larguraLinha: number, assinatura: string, raioArco = raio, traco: number[] = [], opacidade = 0.95, camada = 20): DescricaoIndicador => ({
    papel, assinatura, tipo: "CURVE",
    construir: () => marcar(buildCurve().points(pontosArco(cx, cy, raioArco, inicio, fim))
      .fillOpacity(0).strokeColor(cor).strokeOpacity(opacidade).strokeWidth(larguraLinha)
      .strokeDash(traco).tension(0), papel, assinatura, camada),
  });

  if (r) {
  // Trilhas + arcos de valor na mesma roda: PV no topo (vermelho),
  // PM na base (azul), PA/PAr nos quadrantes direitos. Valor sempre
  // acima da trilha e opaco; trilha apagada só marca o gasto. Sem
  // números sobre os arcos (redundantes com tantos indicativos).
  const extensaoPv = SETOR_ARCO_PV.fim - SETOR_ARCO_PV.inicio;
  const extensaoPm = SETOR_ARCO_PM.fim - SETOR_ARCO_PM.inicio;
  itens.push(arco("pv-trilha", SETOR_ARCO_PV.inicio, SETOR_ARCO_PV.fim, ESTILO_ARCO_RECURSO.trilha, espessura, sig("pv-trilha"), raio, [], ESTILO_ARCO_RECURSO.opacidadeTrilha, ESTILO_ARCO_RECURSO.camadaTrilha));
  if (r.pv > 0) itens.push(arco("pv-arco", SETOR_ARCO_PV.inicio, SETOR_ARCO_PV.inicio + extensaoPv * fracao(r.pv, r.pvMax), ESTILO_ARCO_RECURSO.pv, espessura, sig(`pv${r.pv}/${r.pvMax}`), raio, [], ESTILO_ARCO_RECURSO.opacidadeValor, ESTILO_ARCO_RECURSO.camadaValor));
  itens.push(arco("pm-trilha", SETOR_ARCO_PM.inicio, SETOR_ARCO_PM.fim, ESTILO_ARCO_RECURSO.trilha, espessura, sig("pm-trilha"), raio, [], ESTILO_ARCO_RECURSO.opacidadeTrilha, ESTILO_ARCO_RECURSO.camadaTrilha));
  // PM esvazia a partir da esquerda (180°) em direção à base/direita,
  // espelhando o PV no topo.
  if (r.pm > 0) itens.push(arco("pm-arco", SETOR_ARCO_PM.fim, SETOR_ARCO_PM.fim - extensaoPm * fracao(r.pm, r.pmMax), ESTILO_ARCO_RECURSO.pm, espessura, sig(`pm${r.pm}/${r.pmMax}`), raio, [], ESTILO_ARCO_RECURSO.opacidadeValor, ESTILO_ARCO_RECURSO.camadaValor));
  // Chefe sem PAr: o pedaço de 10% continua na roda como trilha.
  if (r.parMax <= 0) {
    itens.push(arco("par-arco", SETOR_ARCO_PAR.inicio, SETOR_ARCO_PAR.fim, ESTILO_ARCO_RECURSO.trilha, espessura, sig("par-sem"), raio, [], ESTILO_ARCO_RECURSO.opacidadeTrilha, ESTILO_ARCO_RECURSO.camadaTrilha));
  }

  for (const seg of segmentosArcosAcoes(r)) {
    const papel = seg.recurso === "pa" ? "pa-arco" : "par-arco";
    itens.push(arco(papel, seg.inicio, seg.fim, ESTILO_ARCO_RECURSO.trilha, espessura,
      sig(`${papel}${seg.indice}-trilha`), raio, [],
      ESTILO_ARCO_RECURSO.opacidadeTrilha, ESTILO_ARCO_RECURSO.camadaTrilha));
    if (seg.aceso) {
      itens.push(arco(papel, seg.inicio, seg.fim, seg.cor, espessura,
        sig(`${papel}${seg.indice}-aceso`), raio, [],
        ESTILO_ARCO_RECURSO.opacidadeValor, ESTILO_ARCO_RECURSO.camadaValor));
    }
  }

  // PV 0: só token escurecido, imagem ainda visível (decisão do usuário:
  // recurso removido por decisão do usuário).
  if (r.pv === 0) {
    itens.push({
      papel: "morte-filtro", assinatura: sig("morte"), tipo: "SHAPE",
      construir: () => marcar(buildShape().shapeType("CIRCLE").width(largura * FRACAO_DIAMETRO_VISIVEL_TOKEN).height(largura * FRACAO_DIAMETRO_VISIVEL_TOKEN)
        .position({ x: cx, y: cy })
        .fillColor("#000000").fillOpacity(0.55).strokeOpacity(0), "morte-filtro", sig("morte"), 15),
    });
  }
  }

  // Indicação de iniciativa (v0.12.3, simples na v0.12.5):
  // chevron ▼ estático acima do token — 1 item local, sem
  // temporizador. Um só, mesmo tamanho: elegível vazado,
  // agindo cheio. O papel novo faz as Curves da
  // luz antiga (papel "iniciativa-luz") caírem como marca
  // obsoleta e serem apagadas na reconciliação.
  if (indicacao) {
    const g = geometriaChevronIniciativa(largura, indicacao.agindo);
    const pontaY = cy + g.deslocamentoPonta;
    const comandosDe = (poligono: { x: number; y: number }[]) => {
      const comandos: [number, ...number[]][] = [];
      poligono.forEach((p, i) => {
        comandos.push([i === 0 ? 0 : 1, cx + p.x, pontaY + p.y]);
      });
      comandos.push([5]);
      return comandos;
    };
    const comandos = g.poligonos.flatMap(comandosDe);
    const assinaturaChevron =
      sig(`iniciativa-chevron-halo-${indicacao.grupo}-${indicacao.agindo}`);
    // Halo escuro atrás (0.0.16): contorno para o chevron ler
    // sobre mapa claro e à distância, sem sombra projetada.
    // Item local como o chevron: no cliente do jogador, token
    // oculto nem entra na lista (podeVerIndicadores), então halo
    // e chevron de oculto só existem no cliente do mestre.
    itens.push({
      papel: "iniciativa-chevron-halo", assinatura: assinaturaChevron,
      tipo: "PATH",
      construir: () => marcar(buildPath()
        .commands(comandosDe(g.poligonoHalo) as never)
        .fillColor(g.corHalo).fillOpacity(g.opacidadeHalo)
        .strokeColor(g.corHalo).strokeOpacity(g.opacidadeHalo)
        .strokeWidth(g.margemHalo).strokeDash([]),
        "iniciativa-chevron-halo", assinaturaChevron, 29),
    });
    itens.push({
      papel: "iniciativa-chevron", assinatura: assinaturaChevron,
      tipo: "PATH",
      construir: () => marcar(buildPath()
        .commands(comandos as never)
        .fillColor(g.preenchimento).fillOpacity(g.opacidadePreenchimento)
        .strokeColor(g.contorno).strokeOpacity(1)
        .strokeWidth(g.larguraContorno).strokeDash([]),
        "iniciativa-chevron", assinaturaChevron, 30),
    });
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
      await medirAsync("reconciliacao", reconciliarUmaVez);
    } while (reconciliacaoPendente);
  } catch (erro) {
    // Sem catch, uma falha de rede/SDK virava rejeição não tratada e a
    // fila morria em silêncio; próximo evento tenta de novo.
    console.error("Degraus: reconciliação falhou, tentará no próximo evento", erro);
  } finally {
    reconciliando = false;
  }
}


/**
 * Duplicar token pelo Owlbear (v0.10.0): a cópia herda os
 * metadados, inclusive o id da ficha. Só o cliente do mestre
 * trata (escrita sincronizada): ficha antiga sem id
 * ganha id/tokenId próprios sem renomear ninguém; id repetido é
 * cópia — vira entidade diferente, com ficha clonada (id novo,
 * edição independente) e nome numerado (Lobo 2, Lobo 3...).
 * Uma escrita em lote; depois dela os ids diferem e a detecção
 * não dispara de novo (sem loop de renomeação).
 */
async function tratarCopiasFicha(todos: Item[]): Promise<boolean> {
  // Pré-checagem sem normalizar (v0.11.3): ids únicos e presentes =
  // nada a escrever; normalizar todas as fichas a cada passagem
  // era custo puro na reconciliação.
  if (!fichasPrecisamTratarCopias(todos
    .filter((i) => i.layer === "CHARACTER" && i.metadata[CHAVE_FICHA])
    .map((i) => i.metadata[CHAVE_FICHA]))) return false;
  const comFicha = todos
    .filter((i) => i.layer === "CHARACTER" && i.metadata[CHAVE_FICHA])
    .map((i) => ({ item: i, ficha: normalizarFicha(i.metadata[CHAVE_FICHA]) }))
    .filter((x) => x.ficha !== null);
  const mudancas = new Map<string, { ficha: Ficha; nome?: string }>();
  for (const { item, ficha } of comFicha) {
    if (ficha && !ficha.id) {
      mudancas.set(item.id, {
        ficha: { ...ficha, id: novoId("ficha"), tokenId: item.id },
      });
    }
  }
  const copias = detectarCopiasFicha(comFicha
    .filter(({ ficha }) => ficha && ficha.id)
    .map(({ item, ficha }) => ({
      tokenId: item.id, nome: item.name || "Token",
      ficha: ficha!, modificadoEm: item.lastModified ?? "",
    })));
  for (const copia of copias) {
    mudancas.set(copia.tokenId, { ficha: copia.ficha, nome: copia.nome });
  }
  if (!mudancas.size) return false;
  await OBR.scene.items.updateItems([...mudancas.keys()], (rascunhos) => {
    for (const rascunho of rascunhos) {
      const mudanca = mudancas.get(rascunho.id);
      if (!mudanca) continue;
      rascunho.metadata[CHAVE_FICHA] = compactarFicha(mudanca.ficha);
      if (mudanca.nome) rascunho.name = mudanca.nome;
    }
  });
  return true;
}

/**
 * Balão de talento estilizado (0.0.18): popover HTML ancorado
 * sobre o token, persiste até fechar no × (não some sozinho),
 * com chips de macro clicáveis no corpo do texto. É por
 * cliente: talento público é transmitido e cada cliente abre o
 * próprio balão; ameaça/oculto nunca transmite — só o mestre
 * vê. Fechar o público fecha nos outros clientes também.
 * Balões-label antigos (≤0.0.17) são apagados ao mostrar.
 */
let balaoAtual: { tokenId: string; publico: boolean } | null = null;
async function abrirBalaoHtml(
  token: Item, titulo: string, texto: string,
) {
  const limites = await OBR.scene.items.getItemBounds([token.id]);
  const [minTela, maxTela] = await Promise.all([
    OBR.viewport.transformPoint(limites.min),
    OBR.viewport.transformPoint(limites.max),
  ]);
  const centroX = (minTela.x + maxTela.x) / 2;
  const topoY = Math.min(minTela.y, maxTela.y);
  const params = new URLSearchParams({
    modo: "balao", token: token.id, titulo, texto: texto.slice(0, 1200),
  });
  await OBR.popover.open({
    id: POPOVER_BALAO,
    url: `/Degraus-de-Dados/balao.html?v=${VERSAO}&${params}`,
    width: LARGURA_BALAO, height: ALTURA_BALAO,
    anchorReference: "POSITION",
    anchorPosition: { left: centroX, top: Math.max(ALTURA_BALAO, topoY - 14) },
    anchorOrigin: { horizontal: "CENTER", vertical: "BOTTOM" },
    transformOrigin: { horizontal: "CENTER", vertical: "BOTTOM" },
    hidePaper: true, disableClickAway: true, marginThreshold: 0,
  }).catch(() => undefined);
}
async function mostrarBalaoTalento(
  tokenId: string, titulo: string, texto: string, remoto = false,
) {
  if (!(await OBR.scene.isReady())) return;
  const [token] = await OBR.scene.items.getItems<Item>([tokenId]);
  if (!token || token.layer !== "CHARACTER") return;
  const ficha = normalizarFicha(token.metadata[CHAVE_FICHA]);
  if (!ficha) return;
  const publico = token.visible && ficha.tipo !== "ameaca";
  if (remoto && !publico) return;
  const antigos = await OBR.scene.items.getItems<Item>(
    (i) => !!(i.metadata[CHAVE_BALAO] as { tokenId?: string } | undefined));
  if (antigos.length) {
    await OBR.scene.items.deleteItems(antigos.map((i) => i.id))
      .catch(() => undefined);
  }
  if (!titulo.trim() && !texto.trim()) return;
  balaoAtual = { tokenId, publico };
  await abrirBalaoHtml(token, titulo.trim() || "Talento", texto);
  if (!remoto && publico) {
    void OBR.broadcast.sendMessage(CANAL_ROLAGEM,
      { tipo: "balao-talento", tokenId, titulo, texto },
      { destination: "REMOTE" }).catch(() => undefined);
  }
}
async function fecharBalaoTalento(remoto = false) {
  const atual = balaoAtual;
  balaoAtual = null;
  await OBR.popover.close(POPOVER_BALAO).catch(() => undefined);
  if (!remoto && atual?.publico) {
    void OBR.broadcast.sendMessage(CANAL_ROLAGEM,
      { tipo: "balao-fechar", tokenId: atual.tokenId },
      { destination: "REMOTE" }).catch(() => undefined);
  }
}

/** Limites por token em cache (v0.11.3), chave de chaveLimitesToken. */
const cacheLimitesToken = new Map<
  string, { chave: string; limites: BoundingBox }>();

/** Papel do jogador em cache (varredura P2): player.onChange já é
 *  ouvido; getRole a cada reconciliação era ida-e-volta à toa. */
let papelJogadorCache: "GM" | "PLAYER" | null = null;

/** Cache da impressão de itens deste contexto (varredura P1). */
const cacheImpressaoFundo = criarCacheImpressao();

/** Ids de indicador sincronizado antigo já tentados nesta sessão. */
const tentadosApagarAntigos = new Set<string>();

async function reconciliarUmaVez() {
  if (!(await OBR.scene.isReady())) return;
  // v0.12.0: cada cliente reconcilia os PRÓPRIOS indicadores
  // locais — sem o portão "só o mestre desenha" da v0.11.4. As
  // escritas na cena sincronizada (cópias de ficha, balão órfão,
  // participante sumido) continuam só no cliente do mestre, como
  // hoje — exceto apagar o indicador sincronizado antigo da
  // migração, que qualquer cliente com permissão faz (abaixo).
  if (papelJogadorCache === null) {
    papelJogadorCache =
      (await OBR.player.getRole()) === "GM" ? "GM" : "PLAYER";
  }
  const papel = papelJogadorCache;
  const ehMestre = papel === "GM";
  let todos = await OBR.scene.items.getItems<Item>();
  // Migração: indicador sincronizado antigo (≤v0.11.4) apaga para
  // não arcar em dobro nem vazar arco de ameaça ao jogador que
  // abrir a v0.12.0 sozinho. Qualquer cliente tenta, se tiver
  // permissão de apagar anexo na sala (mestre sempre tem); sem
  // permissão ou com a API recusando, não quebra — o resíduo fica
  // até o mestre entrar e limpar, e nenhum novo nasce. Cada id é
  // tentado uma vez por sessão, para não virar laço de escrita.
  const sincronizadosAntigos = todos.filter(
    (i) => i.metadata[CHAVE_INDICADOR]
      && !tentadosApagarAntigos.has(i.id));
  if (sincronizadosAntigos.length) {
    const podeApagar = podeApagarIndicadorAntigo(papel,
      ehMestre || await OBR.player.hasPermission("ATTACHMENT_DELETE")
        .catch(() => false));
    if (podeApagar) {
      sincronizadosAntigos.forEach((i) => tentadosApagarAntigos.add(i.id));
      try {
        await OBR.scene.items.deleteItems(
          sincronizadosAntigos.map((i) => i.id));
        const apagados = new Set(sincronizadosAntigos.map((i) => i.id));
        todos = todos.filter((i) => !apagados.has(i.id));
      } catch (erro) {
        console.error("Degraus: migração não apagou indicador antigo", erro);
      }
    }
  }
  if (ehMestre) {
    // Cópia de token com ficha vira entidade própria antes de
    // desenhar; relê a cena para os indicadores já nascerem certos.
    if (await tratarCopiasFicha(todos)) {
      todos = await OBR.scene.items.getItems<Item>();
    }
    // Balão órfão (token apagado) não fica flutuando na cena.
    // (Balão continua sincronizado: fora do escopo da v0.12.0.)
    const idsPresentes = new Set(todos.map((i) => i.id));
    const baloesOrfaos = todos.filter((i) => {
      const marca = i.metadata[CHAVE_BALAO] as { tokenId?: string } | undefined;
      return !!marca?.tokenId && !idsPresentes.has(marca.tokenId);
    });
    if (baloesOrfaos.length) {
      await OBR.scene.items.deleteItems(baloesOrfaos.map((i) => i.id));
    }
  }
  const personagens = new Map(
    todos.filter((i) => i.layer === "CHARACTER").map((i) => [i.id, i]));
  // Token APAGADO não pode travar a rodada: participante sem item na
  // cena sai da iniciativa (só o cliente do mestre poda, como quem
  // escreve o combate). Token que só mudou de camada (Character ->
  // Prop) NÃO é podado: ao voltar para Character, retoma sozinho.
  let combate = await lerCombate();
  if (ehMestre) {
    const sumidos = participantesSumidos(
      combate, new Set(todos.map((i) => i.id)));
    if (sumidos.length) {
      combate = await atualizarCombate((atual) => removerParticipantes(atual, sumidos))
        ?? await lerCombate();
    }
  }
  // Visibilidade por papel, aplicada LOCALMENTE: no cliente do
  // jogador, token oculto/ameaça/grupo Ameaças nem entra na lista
  // — o indicador não é criado aqui (src/local.ts).
  // Mapa de participantes (P2): busca linear por token era
  // O(tokens × participantes) a cada passagem.
  const participantesPorToken = new Map(
    combate.participantes.map((p) => [p.tokenId, p]));
  const tokens = [...personagens.values()].filter((i) => {
    const participante = participantesPorToken.get(i.id);
    if (!i.metadata[CHAVE_RECURSOS] && !participante) return false;
    // Só o tipo interessa aqui: sem normalizar a ficha inteira (P2).
    return podeVerIndicadores({
      papel,
      tokenVisivel: i.visible,
      tipoFicha: tipoFichaCru(i.metadata[CHAVE_FICHA]),
      grupo: participante?.grupo ?? null,
    });
  });
  // Limites em paralelo, com cache por token (v0.11.0 + v0.11.3):
  // a API getItemBounds(ids) devolve UMA caixa combinada de todos
  // os ids, não uma por token — lote de verdade não existe. Token
  // cujos insumos de limites não mudaram (chaveLimitesToken) reusa
  // a caixa em cache; só token movido/escalado/rotacionado ou com
  // imagem nova refaz a ida-e-volta. (Limites do token continuam
  // vindo de scene.items: o token é sincronizado, só o indicador
  // é local.)
  const limitesPorToken = new Map(await Promise.all(tokens.map(
    async (token) => {
      const chave = chaveLimitesToken(
        token as unknown as Record<string, unknown>);
      const emCache = cacheLimitesToken.get(token.id);
      if (emCache && emCache.chave === chave) {
        return [token.id, emCache.limites] as const;
      }
      const limites = await OBR.scene.items.getItemBounds([token.id]);
      cacheLimitesToken.set(token.id, { chave, limites });
      return [token.id, limites] as const;
    })));
  // Cache não guarda token que saiu da cena/dos indicadores.
  for (const id of cacheLimitesToken.keys()) {
    if (!limitesPorToken.has(id)) cacheLimitesToken.delete(id);
  }
  // Só descrições (papel/assinatura/tipo): Item de verdade só
  // nasce para adicionar/atualizar (P2). A lista de existentes
  // locais continua sendo lida a cada passagem — é ela que faz
  // indicador apagado na mão recriar já na passagem seguinte,
  // comportamento preservado sem custo de construção.
  const desejados: (DescricaoIndicador & { tokenId: string })[] = [];
  for (const token of tokens) {
    const recursos = token.metadata[CHAVE_RECURSOS]
      ? normalizar(token.metadata[CHAVE_RECURSOS] as Partial<Recursos>)
      : null;
    const participante = participantesPorToken.get(token.id);
    const indicacao = participante && indicacaoVisivel(combate, token.id)
      ? { grupo: participante.grupo, agindo: combate.agindoId === token.id }
      : null;
    for (const d of descritoresIndicadores(
      token, recursos, indicacao, limitesPorToken.get(token.id)!)) {
      desejados.push({ ...d, tokenId: token.id });
    }
  }
  // Existentes LOCAIS deste cliente e plano puro de reconciliação
  // (src/local.ts): órfão de token apagado/duplicado, duplicado e
  // marca obsoleta apagam; assinatura nova atualiza no lugar.
  const locaisTodos = await OBR.scene.local.getItems<Item>();
  // Resíduo do protótipo aprovado neste cliente: apaga e redesenha
  // com a marca da v0.12.0 no plano abaixo, sem arco em dobro.
  const locaisProto = locaisTodos.filter(
    (i) => i.metadata[CHAVE_INDICADOR_LOCAL_PROTO]
      || i.metadata[CHAVE_INDICADOR_LOCAL_PROTO_ROLADOR]);
  if (locaisProto.length) {
    await OBR.scene.local.deleteItems(locaisProto.map((i) => i.id));
  }
  const existentesLocais = locaisTodos
    .filter((i) => i.metadata[CHAVE_INDICADOR_LOCAL]);
  const paraPlano = (i: Item) => ({
    id: i.id, type: i.type,
    marca: i.metadata[CHAVE_INDICADOR_LOCAL] as Marca,
  });
  // Id provisório da descrição: só serve para mapear o plano de
  // volta à descrição; o Item construído ganha id próprio do SDK.
  const descricoesParaPlano = desejados.map((d, indice) => ({
    id: `desejado-${indice}`, type: d.tipo,
    marca: { tokenId: d.tokenId, papel: d.papel, assinatura: d.assinatura },
  }));
  const plano = planejarReconciliacaoLocal(
    descricoesParaPlano, existentesLocais.map(paraPlano));
  if (!plano.adicionar.length && !plano.atualizar.size
      && !plano.apagar.length && !locaisProto.length) {
    contar("reconciliacao-sem-efeito");
    return; // sem efeito: nenhum builder, nenhum ponto, nenhuma escrita
  }
  const descricaoPorId = new Map(
    descricoesParaPlano.map((d, indice) => [d.id, desejados[indice]]));
  const atualizar = new Map([...plano.atualizar.entries()]
    .map(([idLocal, novo]) => [idLocal, descricaoPorId.get(novo.id)!.construir()]));
  const adicionar = plano.adicionar
    .map((i) => descricaoPorId.get(i.id)!.construir());
  // Uma escrita local por tipo, em lote. Nada aqui é sincronizado:
  // outro cliente não recebe item nem evento destes indicadores.
  if (atualizar.size) {
    await OBR.scene.local.updateItems([...atualizar.keys()], (rascunhos) => {
      for (const rascunho of rascunhos) {
        const novo = atualizar.get(rascunho.id)!;
        const { id, createdUserId, lastModified, lastModifiedUserId, ...resto } = novo as Item & Record<string, unknown>;
        Object.assign(rascunho, resto);
      }
    });
  }
  if (plano.apagar.length) await OBR.scene.local.deleteItems(plano.apagar);
  if (adicionar.length) await OBR.scene.local.addItems(adicionar);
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
// desselecionar devolve os chevrons ao grupo sem marcar "já agiu".
let focoLocal: string | null = null;
/** Última chave de sincronia de foco já aplicada (v0.11.3): mesma
 *  chave = nada a fazer, sem ler combate/token/quem. Invalidada
 *  quando a impressão de itens muda (dono/visibilidade do token)
 *  ou o papel do jogador muda. */
let ultimaChaveSincroniaFoco: string | null = null;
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
  // Saída cedo (v0.11.3): seleção, luz do combate, foco local e
  // preservação do painel iguais aos da última sincronia = o
  // resultado seria o mesmo; não lê combate nem token. Iniciar/
  // virar detentor com token já selecionado muda a impressão de
  // indicação e roda (o caso do "sempre sincroniza"); a janela de
  // preservação expirando muda preservarPainel e também roda.
  const chave = chaveSincroniaFoco(
    selecao, ultimaImpressaoIndicacao, focoLocal,
    devePreservarFocoPainel(
      camada.painelAberto, ultimaTransicaoPainelEm, Date.now()));
  if (chave === ultimaChaveSincroniaFoco) return;
  ultimaChaveSincroniaFoco = chave;
  if (!(await OBR.scene.isReady())) {
    ultimaChaveSincroniaFoco = null; // cena pronta depois: sincroniza
    return;
  }
  const combate = await lerCombate();
  if (combate.fase !== "combate") { focoLocal = null; focoRecemLimpo = null; return; }
  // Candidato pelo canvas: único elegível na seleção, mesmo com
  // anexos/itens extras selecionados junto ou token já selecionado
  // antes de iniciar (sem evento novo de seleção).
  const unico = agindoEfetivo({ ...combate, agindoId: null }, selecao);
  if (unico && indicacaoVisivel({ ...combate, agindoId: null }, unico)) {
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
/** Posição do token quando as pílulas foram ancoradas (v0.10.1):
 *  popover ancora em posição de tela fixa, então mover o token
 *  selecionado exige reancorar — senão as pílulas ficam para trás. */
let posicaoEditorAtual: PosicaoEditorToken | null = null;
let temporizadorReposicionar: ReturnType<typeof setTimeout> | null = null;
const posicaoDoToken = (token: Item): PosicaoEditorToken => ({
  tokenId: token.id,
  x: token.position.x, y: token.position.y,
  escalaX: token.scale.x, escalaY: token.scale.y,
});
function agendarReposicionarEditor(token: Item) {
  // Debounce: durante o arrasto chegam várias mudanças; reabrir as
  // pílulas só quando o token assenta, sem piscar a cada quadro.
  if (temporizadorReposicionar !== null) {
    clearTimeout(temporizadorReposicionar);
  }
  temporizadorReposicionar = setTimeout(() => {
    temporizadorReposicionar = null;
    enfileirarUI(async () => {
      if (!tokenEditorAtual || tokenEditorAtual.id !== token.id) return;
      const [atual] = await OBR.scene.items.getItems<Item>([token.id]);
      if (!atual || !editorPrecisaReposicionar(
        posicaoEditorAtual, posicaoDoToken(atual))) return;
      await abrirEditorInterno(atual);
    }).catch(() => undefined);
  }, 180);
}
let sequenciaPainel = 0;
let idPainelAtual: string | null = null;
/** Última altura medida do conteúdo: reabrir/levantar o painel não
 *  volta para uma altura fixa com espaço vazio. */
let alturaPainelAtual = ALTURA_PAINEL_INICIAL;
/** Última largura aplicada ao popover do painel (v0.11.1): setWidth
 *  incondicional a cada aviso de altura redimensionava/repintava o
 *  iframe mesmo sem a largura mudar — amplificava a piscada ao
 *  abrir opções/log. Só chama quando a guia muda a largura. */
let larguraPainelAtual = LARGURA_PAINEL_FICHA;
/** Estado visual do painel, para reabrir (camada/colapso) sem perder. */
/** Guia/token atuais do painel: levantar camada e reabrir preservam. */
let painelGuiaAtual: "ficha" | "bastidores" | "dados" = "ficha";
let painelTokenFicha: string | null = null;

async function abrirPainelInterno(
  destino?: { guia: "ficha" | "bastidores" | "dados"; token?: string },
) {
  if (destino) {
    painelGuiaAtual = destino.guia;
    if (destino.token !== undefined) painelTokenFicha = destino.token;
  }
  const alturaTela = await OBR.viewport.getHeight().catch(() => 800);
  sequenciaPainel += 1;
  const novoId = `${POPOVER_PAINEL}-${sequenciaPainel}`;
  const larguraAbertura = painelGuiaAtual === "dados"
    ? LARGURA_PAINEL : LARGURA_PAINEL_FICHA;
  ultimaTransicaoPainelEm = Date.now();
  try {
    await OBR.popover.open({
    id: novoId,
    url: `/Degraus-de-Dados/index.html?v=${VERSAO}`
      + `&guia=${painelGuiaAtual}`
      + (painelTokenFicha ? `&token=${encodeURIComponent(painelTokenFicha)}` : ""),
    width: larguraAbertura,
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
  larguraPainelAtual = larguraAbertura;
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
  posicaoEditorAtual = null;
  if (temporizadorReposicionar !== null) {
    clearTimeout(temporizadorReposicionar);
    temporizadorReposicionar = null;
  }
  await Promise.all(POPOVERS_EDITOR.map((id) =>
    OBR.popover.close(id).catch(() => undefined)));
}

async function abrirEditorInterno(token: Item) {
  tokenEditorAtual = token;
  posicaoEditorAtual = posicaoDoToken(token);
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
  // Foco sincroniza a cada evento de seleção, mesmo com a mesma
  // seleção: iniciar com o token já selecionado não gera seleção
  // nova, e era isso que não habilitava Passar pelo canvas. Quem
  // deduplica é a chave dentro de sincronizarFocoIniciativa
  // (v0.11.3) — iniciar muda a indicação e a sincronia roda.
  // A deduplicação daqui vale só para não reabrir as barrinhas.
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

async function concluirPeloMenu(token: Item) {
  const quem = await quemAtual();
  if (!podeComandar(donoIdDoToken(token), quem)) {
    await OBR.notification.show("Só o dono do token ou o mestre comanda este turno.", "WARNING");
    return;
  }
  const novo = await concluirComFolego(token.id, undefined, token.name || "Token");
  if (!novo) {
    await OBR.notification.show(
      "Este token não pode concluir o turno agora (sem iniciativa ou já agiu).", "WARNING");
  }
}

/* Popup condensado de rolagem (0.0.8): modal centralizado sobre
 * todos os menus. Abrir fecha os outros menus de quem rola
 * (painel e barrinhas do token); cancelar reabre o painel,
 * rolar deixa os dados na mesa. O resultado registra o teste
 * do turno e o log; o destino da iniciativa sai dos testes. */
interface PedidoPopup {
  tokenId?: unknown; nome?: unknown; atributo?: unknown;
  atributos?: unknown; soMestre?: unknown; tipoRolagem?: unknown;
  dadoRiqueza?: unknown; categoriaRiqueza?: unknown;
  riquezas?: unknown; pa?: unknown; par?: unknown;
  selecao?: unknown; modificador?: unknown;
  danoModo?: unknown; macroContexto?: unknown;
}
async function abrirPopupRolagem(pedido: PedidoPopup) {
  // Rolagem livre da guia Dados (0.0.13) pode vir sem token:
  // popup abre igual; Teste sem token não tem saldo e não rola.
  const tokenIdPopup = typeof pedido.tokenId === "string"
    ? pedido.tokenId : "";
  const atributos = (pedido.atributos && typeof pedido.atributos === "object"
    ? pedido.atributos : {}) as Record<string, unknown>;
  const params = new URLSearchParams({
    token: tokenIdPopup,
    nome: typeof pedido.nome === "string" ? pedido.nome : "Token",
    mestre: pedido.soMestre === true ? "1" : "0",
    for: String(Number(atributos.FOR) || 0),
    des: String(Number(atributos.DES) || 0),
    int: String(Number(atributos.INT) || 0),
    von: String(Number(atributos.VON) || 0),
  });
  if (typeof pedido.atributo === "string" && pedido.atributo) {
    params.set("atributo", pedido.atributo);
  }
  if (typeof pedido.tipoRolagem === "string" && pedido.tipoRolagem) {
    params.set("tipo", pedido.tipoRolagem);
  }
  if (Number(pedido.dadoRiqueza) > 0) {
    params.set("dado-riqueza", String(Number(pedido.dadoRiqueza)));
  }
  if (typeof pedido.categoriaRiqueza === "string"
      && pedido.categoriaRiqueza) {
    params.set("categoria-riqueza", pedido.categoriaRiqueza);
  }
  // Custo do Teste (0.0.12) decidido aqui, com o combate fresco:
  // próprio turno = 1 PA; fora dele = PAr primeiro, depois PA.
  const combatePopup = await lerCombate().catch(() => null);
  const saldos = {
    pa: Math.max(0, Number(pedido.pa) || 0),
    par: Math.max(0, Number(pedido.par) || 0),
  };
  const custo = combatePopup
    ? recursoCustoTeste(combatePopup, tokenIdPopup, saldos)
    : (saldos.par > 0 ? "par" : saldos.pa > 0 ? "pa" : null);
  params.set("custo", custo ?? "nenhum");
  params.set("saldo", String(custo ? saldos[custo] : 0));
  if (typeof pedido.riquezas === "string" && pedido.riquezas) {
    params.set("riquezas", pedido.riquezas);
  }
  if (typeof pedido.selecao === "string" && pedido.selecao) {
    params.set("selecao", pedido.selecao);
  }
  if (Number(pedido.modificador)) {
    params.set("modificador", String(Number(pedido.modificador)));
  }
  if (pedido.danoModo === "area" || pedido.danoModo === "alvo") {
    params.set("dano-modo", pedido.danoModo);
  }
  if (typeof pedido.macroContexto === "string" && pedido.macroContexto) {
    params.set("macro-contexto", pedido.macroContexto);
  }
  await fecharPainelInterno().catch(() => undefined);
  await fecharEditorInterno().catch(() => undefined);
  await OBR.modal.open({
    id: MODAL_POPUP_ROLAGEM,
    url: `/Degraus-de-Dados/rolagem.html?v=${VERSAO}&${params}`,
    fullScreen: true,
    hideBackdrop: true,
    hidePaper: true,
  }).catch(() => undefined);
}

/* Macros do talento (0.0.18): chip clicável na ficha/balão.
 * Gastar PM desconta da fonte única; Comum/Dano abrem o popup
 * já montado; Teste pergunta o alvo clicando nos tokens da
 * mesa (Shift para vários) e resolve UM de cada vez — o alvo
 * rola o teste (custo PA/PAr dele, conta na iniciativa dele),
 * o dano ligado rola nele na falha e é aplicado no PV dele
 * (0.0.19), e sucesso/falha crítica perguntam vantagem/
 * desvantagem ou maximizar dano. */
interface SelecaoAlvosMacro {
  origemId: string; macro: Macro; indice: number;
  macros: Macro[]; talentoNome: string; alvos: string[];
}
interface FilaMacro {
  id: string; origemNome: string; talentoNome: string;
  atributo: string; ligados: Macro[]; alvos: string[]; atual: number;
  grauAtual: GrauMacro | null;
}
let selecionandoAlvos: SelecaoAlvosMacro | null = null;
let filaMacro: FilaMacro | null = null;

const soMestreDoToken = (token: Item) =>
  !token.visible
  || normalizarFicha(token.metadata[CHAVE_FICHA])?.tipo === "ameaca";

async function abrirBarraMacro(modo: "alvos" | "critico",
  params: Record<string, string>) {
  const [larguraTela, alturaTela] = await Promise.all([
    OBR.viewport.getWidth().catch(() => 1280),
    OBR.viewport.getHeight().catch(() => 800),
  ]);
  const busca = new URLSearchParams({ modo, ...params });
  await OBR.popover.open({
    id: POPOVER_BALAO,
    url: `/Degraus-de-Dados/balao.html?v=${VERSAO}&${busca}`,
    width: 320, height: modo === "alvos" ? 150 : 120,
    anchorReference: "POSITION",
    anchorPosition: { left: larguraTela / 2, top: alturaTela - 64 },
    anchorOrigin: { horizontal: "CENTER", vertical: "BOTTOM" },
    transformOrigin: { horizontal: "CENTER", vertical: "BOTTOM" },
    hidePaper: true, disableClickAway: true, marginThreshold: 0,
  }).catch(() => undefined);
}

async function atualizarBarraAlvos() {
  if (!selecionandoAlvos) return;
  const tokens = selecionandoAlvos.alvos.length
    ? await OBR.scene.items.getItems<Item>(selecionandoAlvos.alvos)
      .catch(() => [] as Item[]) : [];
  await abrirBarraMacro("alvos", {
    quantidade: String(selecionandoAlvos.alvos.length),
    nomes: tokens.map((t) => t.name || "Token").join(", "),
  });
}

async function executarMacro(dados: {
  tokenId?: unknown; macro?: unknown; indice?: unknown;
  macros?: unknown; talentoNome?: unknown;
} | null) {
  if (!dados || typeof dados.tokenId !== "string") return;
  const macro = dados.macro as Macro | null;
  if (!macro || typeof macro !== "object") return;
  const [token] = await OBR.scene.items.getItems<Item>([dados.tokenId])
    .catch(() => [] as Item[]);
  if (!token) return;
  const ficha = normalizarFicha(token.metadata[CHAVE_FICHA]);
  const recursos = token.metadata[CHAVE_RECURSOS]
    ? normalizar(token.metadata[CHAVE_RECURSOS] as Partial<Recursos>) : null;
  if (!ficha || !recursos) return;
  if (!podeComandar(donoIdDoToken(token), await quemAtual())) {
    await OBR.notification.show(
      "Só o dono do token ou o mestre executa os macros dele.", "WARNING")
      .catch(() => undefined);
    return;
  }
  const nome = token.name || "Token";
  const talentoNome = typeof dados.talentoNome === "string"
    ? dados.talentoNome : "";
  if (macro.tipo === "pm") {
    const quantidade = Math.max(1, macro.quantidade ?? 1);
    if (recursos.pm < quantidade) {
      await OBR.notification.show(
        `${nome} não tem ${quantidade} PM (restam ${recursos.pm}).`, "WARNING")
        .catch(() => undefined);
      return;
    }
    await OBR.scene.items.updateItems([token.id], (rascunhos) => {
      for (const rascunho of rascunhos) {
        const atuais = normalizar(
          rascunho.metadata[CHAVE_RECURSOS] as Partial<Recursos>);
        rascunho.metadata[CHAVE_RECURSOS] =
          { ...atuais, pm: Math.max(0, atuais.pm - quantidade) };
      }
    }).catch(() => undefined);
    await atualizarCombate((c) => registrarLog(c,
      `${nome} gastou ${quantidade} PM${talentoNome
        ? ` (${talentoNome})` : ""} — restam ${recursos.pm - quantidade} PM`,
      soMestreDoToken(token))).catch(() => null);
    return;
  }
  if (macro.tipo === "comum" || macro.tipo === "dano") {
    await fecharBalaoTalento().catch(() => undefined);
    await abrirPopupRolagem({
      tokenId: token.id, nome, atributos: ficha.atributos,
      soMestre: soMestreDoToken(token), tipoRolagem: macro.tipo,
      selecao: selecaoMacro(macro),
      danoModo: macro.tipo === "dano"
        ? (macro.area ? "area" : "alvo") : undefined,
      pa: recursos.pa, par: recursos.par,
    });
    return;
  }
  // Teste: pergunta o alvo clicando nos tokens da mesa.
  const macros = Array.isArray(dados.macros)
    ? dados.macros as Macro[] : [macro];
  selecionandoAlvos = {
    origemId: token.id, macro, indice: Number(dados.indice) || 0,
    macros, talentoNome, alvos: [],
  };
  await fecharBalaoTalento().catch(() => undefined);
  await atualizarBarraAlvos();
  await OBR.notification.show(
    `${rotuloMacro(macro)}: clique nos tokens alvo (Shift para vários) `
    + "e depois em Resolver.", "INFO").catch(() => undefined);
}

async function proximoAlvoMacro() {
  const fila = filaMacro;
  if (!fila) return;
  if (fila.atual >= fila.alvos.length) { filaMacro = null; return; }
  const alvoId = fila.alvos[fila.atual];
  const [alvo] = await OBR.scene.items.getItems<Item>([alvoId])
    .catch(() => [] as Item[]);
  const fichaAlvo = alvo
    ? normalizarFicha(alvo.metadata[CHAVE_FICHA]) : null;
  const recursosAlvo = alvo?.metadata[CHAVE_RECURSOS]
    ? normalizar(alvo.metadata[CHAVE_RECURSOS] as Partial<Recursos>) : null;
  if (!alvo || !fichaAlvo || !recursosAlvo) {
    fila.atual += 1;
    await proximoAlvoMacro();
    return;
  }
  await abrirPopupRolagem({
    tokenId: alvo.id, nome: alvo.name || "Token",
    atributo: fila.atributo, atributos: fichaAlvo.atributos,
    soMestre: soMestreDoToken(alvo), tipoRolagem: "teste",
    pa: recursosAlvo.pa, par: recursosAlvo.par,
    macroContexto: fila.id,
  });
}

async function resolverAlvosMacro() {
  const selecao = selecionandoAlvos;
  selecionandoAlvos = null;
  await OBR.popover.close(POPOVER_BALAO).catch(() => undefined);
  if (!selecao || !selecao.alvos.length) return;
  const [origem] = await OBR.scene.items.getItems<Item>([selecao.origemId])
    .catch(() => [] as Item[]);
  filaMacro = {
    id: `macro-${Date.now().toString(36)}`,
    origemNome: origem?.name || "Token",
    talentoNome: selecao.talentoNome,
    atributo: selecao.macro.atributo ?? "FOR",
    ligados: danosLigadosAoTeste(selecao.macros, selecao.indice),
    alvos: selecao.alvos, atual: 0, grauAtual: null,
  };
  await proximoAlvoMacro();
}

/** Dano ligado rolando no alvo (piso no alvo único, bruto na
 *  área). Maximizado: rola normal e o resultado final sobe ao
 *  máximo do dado — já máximo, nada muda. Com aplicarPv (falha
 *  ou falha crítica do teste) desconta do PV do mesmo alvo na
 *  fonte única; sucesso crítico maximizando só registra a
 *  rolagem, sem ferir quem teve sucesso. */
async function rolarDanoLigadoMacro(
  dano: Macro, alvo: Item, maximizado: boolean, aplicarPv: boolean,
) {
  const fila = filaMacro;
  const faces = dano.faces ?? 8;
  const quantidade = Math.max(1, dano.dados ?? 1);
  const dados = Array.from({ length: quantidade }, () => ({
    faces, valor: rolarDado(faces),
  }));
  const emArea = dano.area === true;
  const piso = aplicarPisoDano(dados, emArea);
  const max = maximizado ? maximizarDano(dados, emArea) : null;
  const final = max ? max.final : piso.final;
  const nomeAlvo = alvo.name || "Token";
  const notaMax = max
    ? max.jaMaximo ? " (já era o máximo, nada muda)"
      : ` (maximizado de ${max.finalAntes} para ${max.final})`
    : "";
  let pvNota = "";
  if (aplicarPv) {
    let pvAntes = 0; let pvDepois = 0;
    await OBR.scene.items.updateItems([alvo.id], (rascunhos) => {
      for (const rascunho of rascunhos) {
        const atuais = normalizar(
          rascunho.metadata[CHAVE_RECURSOS] as Partial<Recursos>);
        const aplicado = aplicarDanoPv(atuais, final);
        rascunho.metadata[CHAVE_RECURSOS] = aplicado.recursos;
        pvAntes = aplicado.pvAntes; pvDepois = aplicado.pvDepois;
      }
    }).catch(() => undefined);
    pvNota = ` · PV ${pvAntes} → ${pvDepois}`;
  }
  const rotulo = `💥 ${nomeAlvo} · dano${maximizado ? " maximizado" : ""}`
    + `${dano.area ? " em área (bruto)" : " alvo único"}`
    + `${fila?.talentoNome ? ` (${fila.talentoNome})` : ""}${pvNota}`;
  const transmitida = {
    rotulo, dados, total: final,
    resumo: dados.map((d) => d.valor).join(", ") + notaMax,
  };
  void mostrarRolagemNaMesa(transmitida);
  if (!soMestreDoToken(alvo)) {
    void OBR.broadcast.sendMessage(CANAL_ROLAGEM, transmitida,
      { destination: "REMOTE" }).catch(() => undefined);
  }
  await atualizarCombate((c) => registrarLog(c,
    `${nomeAlvo} sofreu dano${maximizado ? " maximizado" : ""} `
    + `${dano.area ? "em área" : "alvo único"}: `
    + `${quantidade}d${faces} = [${dados.map((d) => d.valor).join(", ")}] `
    + `bruto ${piso.bruto} → ${final}${notaMax}`
    + `${dano.area ? " sem Piso" : " com Piso de Dano"}`
    + `${aplicarPv ? ` · aplicado no PV${pvNota}` : ""}`
    + `${fila?.talentoNome ? ` (${fila.talentoNome})` : ""}`,
    soMestreDoToken(alvo))).catch(() => null);
}

async function avancarFilaMacro() {
  if (!filaMacro) return;
  filaMacro.atual += 1;
  filaMacro.grauAtual = null;
  await proximoAlvoMacro();
}

/** Resultado do teste de um alvo: crítico pergunta vantagem/
 *  desvantagem ou maximizar; falha rola o dano ligado e aplica
 *  no PV do alvo; depois, próximo alvo. */
async function resultadoTesteMacro(total: number, cd: number) {
  const fila = filaMacro;
  if (!fila) return;
  const grau = grauMacro(total, cd);
  fila.grauAtual = grau;
  const alvoId = fila.alvos[fila.atual];
  // Espera os dados assentarem: pergunta/dano não cobrem a rolagem.
  await new Promise((r) => setTimeout(r, DURACAO_ANIMACAO_MS + 600));
  if (!filaMacro || filaMacro.id !== fila.id) return;
  const [alvo] = await OBR.scene.items.getItems<Item>([alvoId])
    .catch(() => [] as Item[]);
  if (ehCritico(grau) && alvo) {
    await abrirBarraMacro("critico", {
      grau, nome: alvo.name || "Token",
    });
    return;
  }
  const dano = danoParaGrau(fila.ligados, grau);
  if (dano && alvo) await rolarDanoLigadoMacro(dano, alvo, false, true);
  await avancarFilaMacro();
}

async function escolhaCriticoMacro(escolha: string) {
  const fila = filaMacro;
  await OBR.popover.close(POPOVER_BALAO).catch(() => undefined);
  if (!fila || !fila.grauAtual) return;
  const alvoId = fila.alvos[fila.atual];
  const [alvo] = await OBR.scene.items.getItems<Item>([alvoId])
    .catch(() => [] as Item[]);
  const estado = estadoDoCritico(fila.grauAtual);
  if (alvo && estado && escolha === estado) {
    const quem = await quemAtual();
    await editarFichaToken(alvoId, (ficha) => ficha
      ? { ficha: { ...ficha,
          vantagem: estado === "vantagem",
          desvantagem: estado === "desvantagem" } } : null, quem)
      .catch(() => false);
    await atualizarCombate((c) => registrarLog(c,
      `${alvo.name || "Token"} marcou `
      + `${estado === "vantagem" ? "⭐ Vantagem" : "🔻 Desvantagem"} na ficha`
      + `${fila.talentoNome ? ` (${fila.talentoNome})` : ""}`,
      soMestreDoToken(alvo))).catch(() => null);
  } else if (alvo && escolha === "maximizar") {
    const dano = danoParaMaximizar(fila.ligados, fila.grauAtual);
    if (dano) {
      await rolarDanoLigadoMacro(dano, alvo, true,
        fila.grauAtual === "falha-critica");
    } else {
      await atualizarCombate((c) => registrarLog(c,
        `${alvo.name || "Token"}: maximizar dano sem dano ligado ao teste`,
        soMestreDoToken(alvo))).catch(() => null);
    }
  }
  await avancarFilaMacro();
}

/** Desconta o custo do Teste (0.0.12) da fonte única, com o
 *  recurso escolhido pelos saldos frescos do token: 1 PA no
 *  próprio turno; fora dele PAr primeiro, depois PA. Sem
 *  nenhum não desconta nada — o popup já avisou e não rolou. */
async function consumirCustoDoTeste(
  tokenId: string, combateAntes: Combate | null,
) {
  const [token] = await OBR.scene.items.getItems<Item>([tokenId])
    .catch(() => [] as Item[]);
  const recursos = token?.metadata[CHAVE_RECURSOS]
    ? normalizar(token.metadata[CHAVE_RECURSOS] as Partial<Recursos>)
    : null;
  if (!token || !recursos) return;
  const recurso = combateAntes
    ? recursoCustoTeste(combateAntes, tokenId, recursos)
    : (recursos.par > 0 ? "par" : recursos.pa > 0 ? "pa" : null);
  if (!recurso) return;
  const novo = consumirCustoTeste(recursos, recurso);
  if (!novo) return;
  await OBR.scene.items.updateItems([tokenId], (rascunhos) => {
    for (const rascunho of rascunhos) {
      rascunho.metadata[CHAVE_RECURSOS] = novo;
    }
  }).catch(() => undefined);
}

/** Passagem automática: PA e PAr esgotados encerram o turno sem
 *  esperar o botão Passar. Guarda contra reentrada: o fôlego
 *  restaura PA/PAr e o evento seguinte não passa de novo. */
let passandoAutomatico = false;
let paParAnterior: { tokenId: string; pa: number; par: number } | null = null;
async function passarSeEsgotou(tokenId: string, nome: string) {
  if (passandoAutomatico) return;
  const [token] = await OBR.scene.items.getItems<Item>([tokenId])
    .catch(() => [] as Item[]);
  const recursos = token?.metadata[CHAVE_RECURSOS]
    ? normalizar(token.metadata[CHAVE_RECURSOS] as Partial<Recursos>)
    : null;
  if (!recursos || recursos.pa > 0 || recursos.par > 0) return;
  const combate = await lerCombate().catch(() => null);
  if (!combate || combate.fase !== "combate"
      || combate.agindoId !== tokenId) return;
  passandoAutomatico = true;
  try {
    await concluirComFolego(tokenId, undefined, nome);
  } finally {
    passandoAutomatico = false;
  }
}

/* Log colapsável flutuante + rolagem na mesa (v0.13.0).
 * Log: popover próprio ancorado no canto inferior direito, acima
 * dos controles nativos de zoom (folga inferior), sem sobrepor os
 * menus vizinhos. Rolagem: modal tela cheia transparente, sem
 * fundo e sem capturar cliques (disablePointerEvents) — caminho
 * da API para quem está com o painel fechado ver os dados sobre o
 * mapa; fecha sozinho. Ameaça/oculto nunca chega aqui por
 * broadcast: só o aviso LOCAL de quem rolou abre a mesa dele. */
// Aberto como padrão (0.0.16); fechar vale pela sessão — o
// estado vive aqui e vai na URL ao reabrir o popover.
let logFlutuanteAberto = true;
async function abrirLogFlutuante() {
  const [larguraTela, alturaTela] = await Promise.all([
    OBR.viewport.getWidth().catch(() => 1280),
    OBR.viewport.getHeight().catch(() => 800),
  ]);
  await OBR.popover.open({
    id: POPOVER_LOG,
    url: `/Degraus-de-Dados/log.html?v=${VERSAO}`
      + `&aberto=${logFlutuanteAberto ? "1" : "0"}`,
    width: LARGURA_LOG,
    height: alturaLog(alturaTela, logFlutuanteAberto),
    anchorReference: "POSITION",
    anchorPosition: { left: larguraTela - 12, top: alturaTela - FOLGA_INFERIOR_LOG },
    anchorOrigin: { horizontal: "RIGHT", vertical: "BOTTOM" },
    transformOrigin: { horizontal: "RIGHT", vertical: "BOTTOM" },
    hidePaper: true,
    disableClickAway: true,
    marginThreshold: 0,
  }).catch(() => undefined);
}
/* Roda de bandeiras da iniciativa (0.0.20): popover próprio no
 * centro superior (onde ficavam as notificações, que desceram
 * para acima da barra inferior central). O contexto das
 * bandeiras só desenha e manda intenções; quem executa é o
 * fundo, revalidando permissão sobre o estado fresco — o
 * contexto novo fica leve, sem importar combate/ficha. */
let tamanhoBandeiras = {
  largura: LARGURA_BANDEIRAS_INICIAL, altura: ALTURA_BANDEIRAS_INICIAL,
};
async function abrirBandeiras() {
  const larguraTela = await OBR.viewport.getWidth().catch(() => 1280);
  await OBR.popover.open({
    id: POPOVER_BANDEIRAS,
    url: `/Degraus-de-Dados/bandeiras.html?v=${VERSAO}`,
    width: tamanhoBandeiras.largura,
    height: tamanhoBandeiras.altura,
    anchorReference: "POSITION",
    anchorPosition: { left: larguraTela / 2, top: TOPO_BANDEIRAS },
    anchorOrigin: { horizontal: "CENTER", vertical: "TOP" },
    transformOrigin: { horizontal: "CENTER", vertical: "TOP" },
    hidePaper: true,
    disableClickAway: true,
    marginThreshold: 0,
  }).catch(() => undefined);
}

async function mensagemBandeiras(mensagem: string) {
  await OBR.broadcast.sendMessage(CANAL_UI,
    { tipo: "bandeiras-mensagem", mensagem },
    { destination: "LOCAL" }).catch(() => undefined);
}

async function executarAcaoBandeiras(dados: {
  acao?: unknown; tokenId?: unknown; grupo?: unknown;
} | null) {
  const acao = typeof dados?.acao === "string" ? dados.acao : "";
  const tokenId = typeof dados?.tokenId === "string" ? dados.tokenId : "";
  const quem = await quemAtual();
  const ehMestre = quem.papel === "GM";
  const soMestre = async () => {
    if (ehMestre) return true;
    await mensagemBandeiras("Só o mestre comanda isso.");
    return false;
  };
  if (acao === "selecionar" && tokenId) {
    await OBR.player.select([tokenId], true).catch(() => undefined);
    const combate = await lerCombate();
    const participante = participanteDe(combate, tokenId);
    const token = (await tokensDaCena()).get(tokenId);
    if (participante && participante.grupo === combate.detentor
        && !participante.agiu
        && podeComandar(donoIdDoToken(token), quem)) {
      await atualizarCombate((estado) => selecionarAgindo(estado, tokenId));
    }
    return;
  }
  if (acao === "passar") {
    const combate = await lerCombate();
    const alvo = agindoEfetivo(combate,
      await OBR.player.getSelection().catch(() => undefined));
    if (!alvo) {
      await mensagemBandeiras("Selecione um token com chevron primeiro.");
      return;
    }
    const token = (await tokensDaCena()).get(alvo);
    if (!podeComandar(donoIdDoToken(token), quem)) {
      await mensagemBandeiras(
        "Só o dono do token ou o mestre conclui este turno.");
      return;
    }
    const novo = await concluirComFolego(
      alvo, undefined, token?.name || "Token");
    await mensagemBandeiras(novo ? "" : "Este turno já foi concluído.");
    return;
  }
  if (acao === "mover" || acao === "remover") {
    if (!tokenId) return;
    const token = (await tokensDaCena()).get(tokenId);
    if (!podeComandar(donoIdDoToken(token), quem)) {
      await mensagemBandeiras(
        "Só o dono do token ou o mestre mexe neste token.");
      return;
    }
    const combate = await lerCombate();
    const participante = participanteDe(combate, tokenId);
    const novo = acao === "mover" && participante
      ? await atualizarCombate((atual) => moverParticipante(
          atual, tokenId, outroGrupo(participante.grupo)))
      : await atualizarCombate((atual) =>
          removerParticipantes(atual, [tokenId]));
    await mensagemBandeiras(novo ? "" : "Nada mudou.");
    return;
  }
  if (!(await soMestre())) return;
  if (acao === "preparar") {
    const novo = await prepararCena().catch(() => null);
    await mensagemBandeiras(novo
      ? `Preparado: ${novo.participantes.filter((p) => p.grupo === "aliados").length} Aliado(s), ${novo.participantes.filter((p) => p.grupo === "ameacas").length} Ameaça(s).`
      : "Nada para preparar (sem tokens Character novos na cena).");
  } else if (acao === "iniciar") {
    const grupo: Grupo = dados?.grupo === "ameacas" ? "ameacas" : "aliados";
    const novo = await atualizarCombate(
      (atual) => iniciarCombate(atual, grupo));
    await mensagemBandeiras(novo ? ""
      : "Não dá para iniciar: o grupo escolhido está vazio.");
  } else if (acao === "reiniciar") {
    const novo = await atualizarCombate(reiniciarCombate);
    await mensagemBandeiras(novo ? "" : "Nada para reiniciar.");
  } else if (acao === "encerrar") {
    const novo = await atualizarCombate(encerrarCombate);
    await mensagemBandeiras(novo ? "" : "Combate já encerrado.");
  } else if (acao === "voltar") {
    const novo = await voltarComFolego();
    await mensagemBandeiras(novo ? "" : "Nada para voltar.");
  } else if (acao === "ativar-recursos" || acao === "remover-recursos") {
    const selecaoAtual = await OBR.player.getSelection()
      .catch(() => undefined);
    if (!selecaoAtual?.length) {
      await mensagemBandeiras("Selecione um token primeiro.");
      return;
    }
    await OBR.scene.items.updateItems<Item>(selecaoAtual, (itens) => {
      for (const item of itens) {
        if (acao === "ativar-recursos") {
          if (item.layer === "CHARACTER"
              && !item.metadata[CHAVE_RECURSOS]) {
            item.metadata[CHAVE_RECURSOS] = { ...PADRAO };
          }
        } else {
          delete item.metadata[CHAVE_RECURSOS];
        }
      }
    }).catch(() => undefined);
    await mensagemBandeiras(acao === "ativar-recursos"
      ? "Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr."
      : "Recursos removidos do token.");
  }
}

let temporizadorMesa: ReturnType<typeof setTimeout> | null = null;
interface RolagemMesa {
  rotulo?: unknown; dados?: unknown; total?: unknown;
  resumo?: unknown; notacao?: unknown; cd?: unknown; detalhe?: unknown;
}
/* Notificação de resultado (0.0.7): centro superior por 5 s
 * após assentar e some; nova rolagem substitui (modal.open no
 * mesmo id) e reinicia os 5 s. O resultado persistente é o do
 * log. Ameaça/oculto nunca transmite: só quem rolou (o mestre)
 * recebe o aviso LOCAL e vê a notificação. */
async function mostrarRolagemNaMesa(r: RolagemMesa | null) {
  if (!r || !Array.isArray(r.dados) || !r.dados.length) return;
  const listaDados = r.dados
    .filter((d): d is { faces: number; valor: number } =>
      !!d && typeof d === "object"
      && Number.isFinite((d as { faces?: unknown }).faces)
      && Number.isFinite((d as { valor?: unknown }).valor));
  const dados = listaDados.map((d) => `${d.faces}:${d.valor}`).join(",");
  if (!dados) return;
  const rotulo = typeof r.rotulo === "string" ? r.rotulo : "";
  const total = typeof r.total === "number" || typeof r.total === "string"
    ? r.total : null;
  // Na mesa só resultado e grau; cálculo completo fica no log.
  // Avulsa sem CD: só o resultado, sem grau.
  const grau = typeof total === "number" && typeof r.cd === "number"
    ? grauResultado(total, r.cd) : null;
  // Detalhe completo (Riqueza, 0.0.17): sequência e desfecho
  // na notificação, como o cálculo completo já ia ao log.
  const detalhe = typeof r.detalhe === "string" ? r.detalhe : "";
  if (temporizadorMesa !== null) clearTimeout(temporizadorMesa);
  await OBR.modal.open({
    id: MODAL_MESA,
    url: `/Degraus-de-Dados/mesa.html?v=${VERSAO}`
      + `&dados=${encodeURIComponent(dados)}`
      + `&rotulo=${encodeURIComponent(rotulo)}`
      + `&total=${encodeURIComponent(total ?? "")}`
      + `&detalhe=${encodeURIComponent(detalhe)}`
      + `&grau=${encodeURIComponent(grau?.rotulo ?? "")}`
      + `&cor=${encodeURIComponent(grau?.cor ?? "")}`
      + `&topo=${tamanhoBandeiras.altura + 4}`,
    fullScreen: true,
    hideBackdrop: true,
    hidePaper: true,
    disablePointerEvents: true,
  }).catch(() => undefined);
  // Fecha 5 s depois de assentar: mesma semente determinística
  // da mesa, então a duração da trajetória é a mesma aqui.
  const sementeBase = [...`${rotulo}|${total ?? ""}|${grau?.rotulo ?? ""}`]
    .reduce((soma, c) => (Math.imul(soma, 31) + c.charCodeAt(0)) >>> 0, 7);
  const duracaoRolagem = Math.max(...listaDados.map((d, i) =>
    trajetoriaDado(d.faces, d.valor, sementeBase + i * 104729).duracaoMs));
  temporizadorMesa = setTimeout(() => {
    temporizadorMesa = null;
    void OBR.modal.close(MODAL_MESA).catch(() => undefined);
  }, duracaoRolagem + 250 + DURACAO_NOTIFICACAO_MS);
}

let ultimaRodada: number | null = null;
let ultimaRevisaoCombate = -1;
/** Último texto de selo aplicado (v0.11.2): setBadgeText só
 *  quando o texto muda — escrita só-de-log não chama o SDK. */
let ultimoSeloFundo: string | undefined | null = null;
/** Última impressão de indicação/participantes (v0.11.2). */
let ultimaImpressaoIndicacao: string | null = null;
async function aoMudarCombate(combate: Combate) {
  if (!revisaoAceita(combate.revisao, ultimaRevisaoCombate)) return;
  ultimaRevisaoCombate = Math.max(ultimaRevisaoCombate, combate.revisao);
  const selo = textoSeloRodada(combate);
  if (selo !== ultimoSeloFundo) {
    ultimoSeloFundo = selo;
    await OBR.action.setBadgeText(selo)
      .catch(() => { ultimoSeloFundo = null; });
  }
  if (ultimaRodada !== null && combate.fase === "combate"
      && combate.rodada > ultimaRodada && combate.detentor) {
    await OBR.notification.show(
      `Rodada ${combate.rodada} — iniciativa com ${rotuloGrupo(combate.detentor)}`,
      "INFO").catch(() => undefined);
  }
  ultimaRodada = combate.rodada;
  // Escrita só-de-log (rolagem, talento) não reconcilia a cena
  // inteira nem sincroniza foco (v0.11.2): só fase/detentor/
  // agindo/participantes mudam indicação e indicadores.
  const impressaoIndicacao = impressaoIndicacaoCombate(combate);
  const indicacaoMudou = impressaoIndicacao !== ultimaImpressaoIndicacao;
  ultimaImpressaoIndicacao = impressaoIndicacao;
  if (!indicacaoMudou) return;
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
  exporContadoresConsole();
  // Log colapsável flutuante no canto inferior direito (rodada 2).
  await abrirLogFlutuante();
  // Roda de bandeiras da iniciativa no centro superior (0.0.20).
  await abrirBandeiras();
  // Sem evento de redimensionar janela na API: a âncora do log é
  // recalculada ao trocar de cena; redimensionar a janela no meio
  // pode deixar a pílula fora do canto até a próxima cena.
  // Rolagem pública de outro cliente: dados sobre a mesa mesmo
  // com o painel fechado (modal transparente, sem cliques).
  OBR.broadcast.onMessage(CANAL_ROLAGEM, (evento) => {
    const dados = evento.data as {
      tipo?: string; tokenId?: unknown; titulo?: unknown; texto?: unknown;
    } | null;
    if (dados?.tipo === "balao-talento"
        && typeof dados.tokenId === "string") {
      void mostrarBalaoTalento(dados.tokenId,
        typeof dados.titulo === "string" ? dados.titulo : "",
        typeof dados.texto === "string" ? dados.texto : "", true);
      return;
    }
    if (dados?.tipo === "balao-fechar") {
      void fecharBalaoTalento(true);
      return;
    }
    void mostrarRolagemNaMesa(evento.data as RolagemMesa | null);
  });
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
          `${entraram} token(s) entraram como Ameaças. Mova os personagens para Aliados nas opções das bandeiras.`,
          "SUCCESS");
      } else {
        await OBR.notification.show("Estes tokens já estão na iniciativa.", "INFO");
      }
      await abrirPainelInterno();
    }),
  });
  // Botão único Passar (0.0.8): o destino vem dos testes do
  // turno; passar/perder analógicos ficaram obsoletos.
  await OBR.contextMenu.create({
    id: `${ID}/iniciativa-passar`,
    icons: [{
      icon: "/Degraus-de-Dados/icon.svg",
      label: "Passar",
      filter: { max: 1, every: [{ key: "layer", value: "CHARACTER" }] },
    }],
    onClick: async (contexto) => {
      const token = contexto.items.find((i) => i.layer === "CHARACTER");
      if (token) await concluirPeloMenu(token);
    },
  });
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
  let ultimoPapelJogador: string | null = null;
  OBR.player.onChange((jogador) => {
    // Papel mudou (GM <-> jogador): quem pode comandar muda sem
    // seleção/indicação mudarem — a próxima sincronia não pode pular.
    if (jogador.role !== ultimoPapelJogador) {
      ultimoPapelJogador = jogador.role;
      papelJogadorCache = jogador.role === "GM" ? "GM" : "PLAYER";
      ultimaChaveSincroniaFoco = null;
      // v0.12.0: visibilidade dos indicadores locais é por
      // papel; virar GM/jogador redesenha o conjunto local.
      reconciliar();
    }
    if (selecionandoAlvos) {
      // Escolhendo alvos do teste: clique nos tokens só monta a
      // lista — não abre barrinhas nem mexe no foco da iniciativa.
      const selecao = jogador.selection ?? [];
      void (async () => {
        const itens = selecao.length
          ? await OBR.scene.items.getItems<Item>(selecao)
            .catch(() => [] as Item[]) : [];
        if (!selecionandoAlvos) return;
        selecionandoAlvos.alvos = itens
          .filter((i) => i.layer === "CHARACTER" && i.metadata[CHAVE_FICHA])
          .map((i) => i.id);
        await atualizarBarraAlvos();
      })().catch(() => undefined);
      return;
    }
    enfileirarUI(() => aoMudarSelecaoInterno(jogador.selection)).catch(() => undefined);
  });
  await reconciliar();
  let ultimaImpressaoItens = "";
  OBR.scene.items.onChange((itens) => {
    // Token do editor moveu/escalou: reancora as pílulas nele
    // (v0.10.1). ANTES da guarda de impressão: posição não entra
    // mais na impressão (leveza v0.11.0 — arrastar não reconcilia),
    // mas as pílulas continuam acompanhando o token.
    if (tokenEditorAtual) {
      const movido = itens.find((i) => i.id === tokenEditorAtual!.id);
      if (movido && editorPrecisaReposicionar(
        posicaoEditorAtual, posicaoDoToken(movido as Item))) {
        agendarReposicionarEditor(movido as Item);
      }
    }
    // Item irrelevante (prop do mapa) não é mudança de verdade.
    // Indicador local nem aparece aqui (scene.items só tem o
    // sincronizado): o pulso suave local não dispara evento
    // nenhum neste ou em outro cliente — era o custo que o
    // v0.12.0 elimina.
    // Passagem automática (0.0.8): PA e PAr do agindo esgotaram
    // agora (transição) = turno passa sem botão. Só o cliente do
    // dono/mestre conclui; os demais só observam a transição.
    void (async () => {
      const combate = await lerCombate().catch(() => null);
      const agindoId = combate?.fase === "combate" ? combate.agindoId : null;
      if (!agindoId) { paParAnterior = null; return; }
      const token = itens.find((i) => i.id === agindoId) as Item | undefined;
      if (!token?.metadata[CHAVE_RECURSOS]) return;
      const recursos = normalizar(
        token.metadata[CHAVE_RECURSOS] as Partial<Recursos>);
      const antes = paParAnterior?.tokenId === agindoId
        ? paParAnterior : null;
      paParAnterior = { tokenId: agindoId, pa: recursos.pa, par: recursos.par };
      if (antes && esgotouPaPar(antes, recursos)
          && podeComandar(donoIdDoToken(token), await quemAtual())) {
        await passarSeEsgotou(agindoId, token.name || "Token");
      }
    })().catch(() => undefined);
    contar("eventos-itens");
    const impressao = medir("impressao-itens", () =>
      cacheImpressaoFundo.impressao(
        itens as unknown as Record<string, unknown>[], CHAVE_INDICADOR));
    if (impressao === ultimaImpressaoItens) return;
    ultimaImpressaoItens = impressao;
    // Dono/visibilidade/recursos mudaram: foco pode precisar
    // reavaliar mesmo com seleção e indicação iguais (v0.11.3).
    ultimaChaveSincroniaFoco = null;
    reconciliar();
  });
  // Iniciativa mudou: redesenha os chevrons, mostra a rodada no selo do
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
    if (tipo === "abrir-popup-rolagem") {
      void abrirPopupRolagem(evento.data as PedidoPopup);
      return;
    }
    if (tipo === "popup-rolagem-cancelar") {
      const contexto = (evento.data as { macroContexto?: unknown } | null)
        ?.macroContexto;
      if (typeof contexto === "string" && contexto
          && filaMacro?.id === contexto) filaMacro = null;
      void (async () => {
        await OBR.modal.close(MODAL_POPUP_ROLAGEM).catch(() => undefined);
        await abrirPainelInterno();
        await aoMudarPainel(true);
      })();
      return;
    }
    if (tipo === "popup-rolagem-fechar") {
      void OBR.modal.close(MODAL_POPUP_ROLAGEM).catch(() => undefined);
      return;
    }
    if (tipo === "popup-rolagem-resultado") {
      const dados = evento.data as {
        tokenId?: unknown; nome?: unknown; sucesso?: unknown;
        soMestre?: unknown; entrada?: unknown;
        tipoRolagem?: unknown; contaIniciativa?: unknown;
        nomeToken?: unknown;
        riquezaConfirmar?: { categoria?: unknown; dadoFinal?: unknown;
          categoriaFinal?: unknown; texto?: unknown } | null;
      } | null;
      if (typeof dados?.tokenId === "string") {
        const tokenId = dados.tokenId;
        void (async () => {
          // Só Teste de Dificuldade conta para a iniciativa;
          // Comum/Dano/Riqueza só registram no log.
          const conta = dados.contaIniciativa === true
            || dados.tipoRolagem === "teste";
          // Recurso do custo pelo combate de antes do registro
          // (registrar pode tornar o elegível o agindo).
          const combateAntes = conta
            ? await lerCombate().catch(() => null) : null;
          // Recurso escolhido na hora do desconto, pelos saldos
          // frescos: fora do turno PAr primeiro, depois PA.
          await atualizarCombate((c) => {
            const comTeste = conta
              ? registrarTesteTurno(c, tokenId, dados.sucesso === true) ?? c
              : c;
            return typeof dados.entrada === "string"
              ? registrarLog(comTeste, dados.entrada, dados.soMestre === true)
              : comTeste;
          }).catch(() => null);
          // Riqueza (0.0.13): popup já fechou ao rolar; depois
          // que os dados assentam, reabre só a confirmação de
          // aplicar na ficha — dado nunca atrás do menu.
          const confirmar = dados.riquezaConfirmar;
          if (confirmar && typeof confirmar.texto === "string") {
            const params = new URLSearchParams({
              token: tokenId,
              nome: typeof dados.nomeToken === "string"
                ? dados.nomeToken : "Token",
              tipo: "riqueza", "confirmacao-riqueza": "1",
              "categoria-riqueza": String(Number(confirmar.categoria) || 2),
              "dado-final": String(Number(confirmar.dadoFinal) || 0),
              "categoria-final": String(Number(confirmar.categoriaFinal) || 0),
              "resultado-riqueza": confirmar.texto,
              "riqueza-mudou": "1",
            });
            setTimeout(() => {
              void OBR.modal.open({
                id: MODAL_POPUP_ROLAGEM,
                url: `/Degraus-de-Dados/rolagem.html?v=${VERSAO}&${params}`,
                fullScreen: true, hideBackdrop: true, hidePaper: true,
              }).catch(() => undefined);
            }, DURACAO_ANIMACAO_MS + 600);
          }
          if (conta) {
            // Custo do Teste na fonte única (PA no turno; fora
            // dele PAr primeiro, depois PA); reflete em
            // token/ficha/iniciativa e pode disparar a passagem
            // automática ao zerar PA+PAr.
            await consumirCustoDoTeste(tokenId, combateAntes);
            await passarSeEsgotou(tokenId,
              typeof dados.nome === "string" ? dados.nome : "Token");
          }
          const contexto = (dados as { macroContexto?: unknown })
            .macroContexto;
          const total = (dados as { testeTotal?: unknown }).testeTotal;
          const cd = (dados as { testeCd?: unknown }).testeCd;
          if (typeof contexto === "string" && contexto
              && filaMacro?.id === contexto
              && typeof total === "number" && typeof cd === "number") {
            await resultadoTesteMacro(total, cd);
          }
        })();
      }
      return;
    }
    if (tipo === "riqueza-aplicar") {
      // Ficha só muda com confirmação do dono/mestre no popup;
      // permissão revalidada na escrita (editarFichaToken).
      const dados = evento.data as {
        tokenId?: unknown; categoria?: unknown;
        dadoFinal?: unknown; categoriaFinal?: unknown;
      } | null;
      if (typeof dados?.tokenId === "string") {
        const tokenId = dados.tokenId;
        const categoria = Number(dados.categoria);
        const dadoFinal = Number(dados.dadoFinal) || 0;
        const categoriaFinal = Number(dados.categoriaFinal);
        void (async () => {
          const quem = await quemAtual();
          await editarFichaToken(tokenId, (ficha) => {
            if (!ficha) return null;
            const riquezas = { ...ficha.riquezas };
            if (categoriaFinal === categoria && dadoFinal) {
              riquezas[categoria] =
                `d${dadoFinal}` as typeof riquezas[number];
            } else {
              // Esgotou a categoria: sai dela; dado da categoria
              // de baixo é manual por ora (conversão manual).
              riquezas[categoria] = "—";
            }
            return { ficha: { ...ficha, riquezas } };
          }, quem).catch(() => false);
        })();
      }
      return;
    }
    if (tipo === "rolagem-mesa") {
      // Rolagem de quem está neste cliente (inclusive ameaça/
      // oculto, que nunca transmite): mesa só aqui.
      void mostrarRolagemNaMesa(evento.data as RolagemMesa | null);
      return;
    }
    if (tipo === "bandeiras-acao") {
      void executarAcaoBandeiras(evento.data as {
        acao?: unknown; tokenId?: unknown; grupo?: unknown;
      } | null).catch((erro) =>
        console.error("Degraus: ação das bandeiras falhou", erro));
      return;
    }
    if (tipo === "bandeiras-tamanho") {
      const dados = evento.data as
        { largura?: unknown; altura?: unknown } | null;
      const largura = Math.round(Number(dados?.largura));
      const altura = Math.round(Number(dados?.altura));
      if (Number.isFinite(largura) && Number.isFinite(altura)
          && largura > 0 && altura > 0
          && (largura !== tamanhoBandeiras.largura
            || altura !== tamanhoBandeiras.altura)) {
        tamanhoBandeiras = { largura, altura };
        // Mesmo popover, âncora no centro superior: redimensionar
        // não recarrega o contexto nem pisca as bandeiras.
        void (async () => {
          await OBR.popover.setWidth(POPOVER_BANDEIRAS, largura);
          await OBR.popover.setHeight(POPOVER_BANDEIRAS, altura);
        })().catch(() => abrirBandeiras());
      }
      return;
    }
    if (tipo === "log-flutuante") {
      logFlutuanteAberto =
        (evento.data as { aberto?: unknown } | null)?.aberto === true;
      void OBR.viewport.getHeight().catch(() => 800).then((alturaTela) =>
        OBR.popover.setHeight(POPOVER_LOG,
          alturaLog(alturaTela, logFlutuanteAberto)))
        .catch(() => abrirLogFlutuante());
      return;
    }
    if (tipo === "macro-executar") {
      void executarMacro(evento.data as Parameters<typeof executarMacro>[0])
        .catch((erro) => console.error("Degraus: macro não executou", erro));
      return;
    }
    if (tipo === "macro-alvos-resolver") {
      void resolverAlvosMacro()
        .catch((erro) => console.error("Degraus: alvos não resolveram", erro));
      return;
    }
    if (tipo === "macro-alvos-cancelar") {
      selecionandoAlvos = null;
      void OBR.popover.close(POPOVER_BALAO).catch(() => undefined);
      return;
    }
    if (tipo === "macro-critico-escolha") {
      const escolha = (evento.data as { escolha?: unknown } | null)?.escolha;
      if (typeof escolha === "string") {
        void escolhaCriticoMacro(escolha)
          .catch((erro) => console.error("Degraus: crítico não resolveu", erro));
      }
      return;
    }
    if (tipo === "balao-fechar") {
      void fecharBalaoTalento();
      return;
    }
    if (tipo === "talento-balao") {
      const dados = evento.data as {
        tokenId?: unknown; titulo?: unknown; texto?: unknown;
      } | null;
      if (typeof dados?.tokenId === "string") {
        mostrarBalaoTalento(dados.tokenId,
          typeof dados.titulo === "string" ? dados.titulo : "",
          typeof dados.texto === "string" ? dados.texto : "")
          .catch((erro) => console.error("Degraus: balão não abriu", erro));
      }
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
        } | null;
        if (dados?.guia === "ficha"
            || dados?.guia === "bastidores" || dados?.guia === "dados") {
          painelGuiaAtual = dados.guia;
        }
        if (typeof dados?.token === "string" || dados?.token === null) {
          painelTokenFicha = dados.token;
        }
        const larguraDesejada = painelGuiaAtual === "dados"
          ? LARGURA_PAINEL : LARGURA_PAINEL_FICHA;
        if (idPainelAtual && larguraDesejada !== larguraPainelAtual) {
          // Trocar de guia redimensiona o MESMO popover (sem recarregar):
          // dados 260 px, ficha/bastidores expandem. Largura igual
          // não chama setWidth (v0.11.1): redimensionar à toa repinta
          // o iframe e amplificava a piscada dos retratos.
          larguraPainelAtual = larguraDesejada;
          await OBR.popover.setWidth(idPainelAtual, larguraDesejada)
            .catch((erro) => {
              larguraPainelAtual = 0; // tenta de novo no próximo aviso
              console.error("Degraus: painel não alargou", erro);
            });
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
    ultimoSeloFundo = null;
    ultimaImpressaoIndicacao = null;
    focoLocal = null;
    focoRecemLimpo = null;
    ultimaChaveSincroniaFoco = null;
    cacheLimitesToken.clear();
    cacheImpressaoFundo.limpar();
    lerCombate().then(aoMudarCombate).catch(() => undefined);
    void abrirLogFlutuante();
    void abrirBandeiras();
    reconciliar();
  });
});
