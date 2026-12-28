import OBR, { buildCurve, buildPath, buildShape, type BoundingBox, type Item } from "@owlbear-rodeo/sdk";
import {
  ALTURA_BARRA_ACOES, ALTURA_BARRA_RECURSO,
  ALTURA_PAINEL_INICIAL,
  ALTURA_PAINEL_MAXIMA, alturaLog,
  ALTURA_PAINEL_MINIMA, CANAL_ROLAGEM, CANAL_UI, CHAVE_BALAO,
  CHAVE_FICHA, CHAVE_INDICADOR, CHAVE_INDICADOR_LOCAL,
  CHAVE_INDICADOR_LOCAL_PROTO,
  CHAVE_INDICADOR_LOCAL_PROTO_ROLADOR,
  CHAVE_INICIATIVA, CHAVE_RECURSOS, LARGURA_BARRA_ACOES,
  LARGURA_BARRA_RECURSO, LARGURA_PAINEL, LARGURA_PAINEL_FICHA,
  FOLGA_INFERIOR_LOG, LARGURA_LOG, MODAL_MESA, MODAL_POPUP_ROLAGEM,
  POPOVERS_EDITOR, POPOVER_ACOES, POPOVER_BALAO, POPOVER_BANDEIRAS, POPOVER_LOG, POPOVER_PAINEL,
  POPOVER_MACRO_ALVOS, POPOVER_MACRO_CRITICO,
  ALTURA_BANDEIRAS_INICIAL, LARGURA_BANDEIRAS_INICIAL,
  ALTURA_BALAO, LARGURA_BALAO,
  POPOVER_PM, POPOVER_PV, VERSAO,
} from "./constantes";
import {
  ESTILO_ARCO_RECURSO, setoresArcosRecursos,
  assinaturaIndicador, editorPrecisaReposicionar, espessuraArcoRecurso,
  layoutEditorTela,
  fracao, normalizar, raioRodaIndicativa, type PosicaoEditorToken,
  FRACAO_DIAMETRO_VISIVEL_TOKEN,
  segmentosArcosAcoes, PADRAO, type Recursos, aplicarDanoPv,
  consumirCustoTeste } from "./recursos";
import {
  agindoEfetivo,
  chaveSincroniaFoco,
  devePreservarFocoPainel, focoRecenteValido,
  encerrarCombate, esgotouPaPar, geometriaChevronIniciativa,
  indicacaoVisivel, iniciarCombate, moverParticipante, outroGrupo,
  normalizarCombate, participanteDe, participantesSumidos, podeComandar,
  decidirRevisao, reiniciarCombate,
  recursoCustoTeste, registrarLog, registrarTesteTurno,
  removerParticipantes,
  rotuloGrupo, selecionarAgindo, textoSeloRodada,
  topoBandeirasParaFerramenta, TOPO_BANDEIRAS, MARGEM_BANDEIRAS,
  type Combate, type Grupo,
} from "./iniciativa";
import {
  atualizarCombate, concluirComFolego, donoIdDoToken, editarFichaToken,
  fichaDoToken, lerCombate, prepararCena, quemAtual, recursosDoToken,
  tokensDaCena, voltarComFolego,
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
  grauResultado, rolarDado, trajetoriaDado, validarDadosMesa,
} from "./rolador";
import {
  danoComBloqueio, danoParaGrau, danoParaMaximizar,
  danosLigadosAoTeste, ehCritico, escolherFonteBloqueio,
  estadoDoCritico, grauMacro, macroValido, maximizarDano, rotuloMacro,
  selecaoMacro, type GrauMacro, type Macro,
} from "./macros";
import {
  compactarFicha, detectarCopiasFicha, fichasPrecisamTratarCopias,
  normalizarFicha, novoId, podeAcessarFicha, tipoFichaCru,
  tokenFichaSeguindoSelecao, type Ficha,
} from "./ficha";
import {
  planejarReconciliacaoLocal, podeApagarIndicadorAntigo,
  podeVerIndicadores,
} from "./local";
import {
  condicaoExpirou, contaCasas, dentroDoAlcance, distanciaQuadrados,
  fraseCasas, nomeCondicaoCasas, podeSalvarCasas, rotuloAcaoCasas,
  rotuloAlcance, sucessoDoAutor,
  type CasasTalento,
} from "./talentos";
import {
  camadaInicial, editorAbriu, editorFechou,
  decidirCliqueIconePainel, fechamentoNativoPainelValido,
  painelAbriuNaFrente, painelFechou,
  painelSilencioso,
  INTERVALO_SINAL_PAINEL_MS,
} from "./camada";

const pontosArco = (cx: number, cy: number, raio: number, inicio: number, fim: number) => {
  const passos = Math.max(2, Math.round(Math.abs(fim - inicio) / 6));
  return Array.from({ length: passos + 1 }, (_, i) => {
    const ang = ((inicio + ((fim - inicio) * i) / passos) * Math.PI) / 180;
    return { x: cx + raio * Math.cos(ang), y: cy + raio * Math.sin(ang) };
  });
};

// Builder do SDK sem tipo útil aqui: any local, contido neste alias.
// eslint-disable-next-line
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
  // (PV 35, PM 35, PA 20 em 2, PR 10), face externa terminando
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
  // PM na base (azul), PA/PR nos quadrantes direitos, com divisão
  // entre as barras e PA do Chefe cobrindo o espaço do PR
  // (v0.14.2). Valor sempre acima da trilha e opaco; trilha
  // apagada só marca o gasto. Sem números sobre os arcos
  // (redundantes com tantos indicativos).
  const setores = setoresArcosRecursos(r);
  const extensaoPv = setores.pv.fim - setores.pv.inicio;
  const extensaoPm = setores.pm.fim - setores.pm.inicio;
  itens.push(arco("pv-trilha", setores.pv.inicio, setores.pv.fim, ESTILO_ARCO_RECURSO.trilha, espessura, sig("pv-trilha"), raio, [], ESTILO_ARCO_RECURSO.opacidadeTrilha, ESTILO_ARCO_RECURSO.camadaTrilha));
  if (r.pv > 0) itens.push(arco("pv-arco", setores.pv.inicio, setores.pv.inicio + extensaoPv * fracao(r.pv, r.pvMax), ESTILO_ARCO_RECURSO.pv, espessura, sig(`pv${r.pv}/${r.pvMax}`), raio, [], ESTILO_ARCO_RECURSO.opacidadeValor, ESTILO_ARCO_RECURSO.camadaValor));
  itens.push(arco("pm-trilha", setores.pm.inicio, setores.pm.fim, ESTILO_ARCO_RECURSO.trilha, espessura, sig("pm-trilha"), raio, [], ESTILO_ARCO_RECURSO.opacidadeTrilha, ESTILO_ARCO_RECURSO.camadaTrilha));
  // PM esvazia a partir da esquerda (180°) em direção à base/direita,
  // espelhando o PV no topo.
  if (r.pm > 0) itens.push(arco("pm-arco", setores.pm.fim, setores.pm.fim - extensaoPm * fracao(r.pm, r.pmMax), ESTILO_ARCO_RECURSO.pm, espessura, sig(`pm${r.pm}/${r.pmMax}`), raio, [], ESTILO_ARCO_RECURSO.opacidadeValor, ESTILO_ARCO_RECURSO.camadaValor));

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
    // fila morria em silêncio. Evento pendente durante a falha NÃO
    // se perde (revisão P1 24): relança uma vez, com respiro.
    console.error("Degraus: reconciliação falhou", erro);
    if (reconciliacaoPendente) {
      reconciliacaoPendente = false;
      setTimeout(() => { void reconciliar(); }, 1000);
    }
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
  const mudancas = new Map<string,
    { ficha: Ficha; nome?: string; idEsperado: string }>();
  for (const { item, ficha } of comFicha) {
    if (ficha && !ficha.id) {
      mudancas.set(item.id, {
        ficha: { ...ficha, id: novoId("ficha"), tokenId: item.id },
        idEsperado: "",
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
    const original = comFicha.find(({ item }) => item.id === copia.tokenId);
    mudancas.set(copia.tokenId, {
      ficha: copia.ficha, nome: copia.nome,
      idEsperado: original?.ficha?.id ?? "",
    });
  }
  if (!mudancas.size) return false;
  await OBR.scene.items.updateItems([...mudancas.keys()], (rascunhos) => {
    for (const rascunho of rascunhos) {
      const mudanca = mudancas.get(rascunho.id);
      if (!mudanca) continue;
      // Reconferir na escrita (revisão P1 15): outro mestre pode
      // já ter tratado a cópia; id mudou = não sobrescrever.
      const atual = normalizarFicha(rascunho.metadata[CHAVE_FICHA]);
      if (!atual || atual.id !== mudanca.idEsperado) continue;
      rascunho.metadata[CHAVE_FICHA] = compactarFicha(mudanca.ficha);
      if (mudanca.nome) rascunho.name = mudanca.nome;
    }
  });
  return true;
}

/** Ameaça/oculto: nome, recursos e rolagem são só do mestre. */
const soMestreDoToken = (token: Item) =>
  !token.visible
  || tipoFichaCru(token.metadata[CHAVE_FICHA]) === "ameaca";

/**
 * Quem comanda o token NESTE cliente (revisão P0 5): mestre
 * todos; jogador só o próprio token visível e que não seja
 * Ameaça — dono herdado de Ameaça não comanda turno/macro dela.
 */
function podeComandarToken(
  token: Item | undefined,
  quem: { id: string; papel: "GM" | "PLAYER" },
): boolean {
  if (!token) return false;
  if (quem.papel === "GM") return true;
  if (!token.visible) return false;
  // Ameaça: só o dono atribuído explicitamente pelo mestre
  // comanda (v0.14.1); sem dono, ninguém além do mestre.
  return podeComandar(donoIdDoToken(token), quem);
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
  talentoId = "",
) {
  // Cartão no canto inferior esquerdo (v0.15.0, aprovado pelo
  // Mestre: melhor que sobre o token). Sem perseguir token/zoom:
  // zero polling, âncora fixa como o log (que fica à direita).
  const alturaTela = await OBR.viewport.getHeight().catch(() => 800);
  const ficha = fichaDoToken(token);
  const talento = ficha?.talentos.find((t) => t.id === talentoId);
  const casas = talento?.casas;
  const params = new URLSearchParams({
    modo: "balao", token: token.id, titulo, texto: texto.slice(0, 1200),
    ...(talentoId ? { talento: talentoId } : {}),
    ...(casas ? {
      frase: fraseCasas(titulo, casas),
      usar: `Usar · ${rotuloAcaoCasas(casas.quando)}`
        + ` + ${contaCasas(casas).custo} PM`,
    } : {}),
  });
  // Janela de macro no canto esquerdo fecha a ficha (Mestre):
  // usar o macro sem o painel disputando a mesa.
  await fecharPainelInterno().catch(() => undefined);
  await OBR.popover.open({
    id: POPOVER_BALAO,
    url: `/Degraus-de-Dados/balao.html?v=${VERSAO}&${params}`,
    width: LARGURA_BALAO, height: ALTURA_BALAO,
    anchorReference: "POSITION",
    anchorPosition: { left: 12, top: alturaTela - FOLGA_INFERIOR_LOG },
    anchorOrigin: { horizontal: "LEFT", vertical: "BOTTOM" },
    transformOrigin: { horizontal: "LEFT", vertical: "BOTTOM" },
    hidePaper: true, disableClickAway: true, marginThreshold: 0,
  }).catch(() => undefined);
}
async function mostrarBalaoTalento(
  tokenId: string, titulo: string, texto: string, remoto = false,
  registrarNoLog = false, talentoId = "",
) {
  if (!(await OBR.scene.isReady())) return;
  const [token] = await OBR.scene.items.getItems<Item>([tokenId]);
  if (!token || token.layer !== "CHARACTER") return;
  const ficha = normalizarFicha(token.metadata[CHAVE_FICHA]);
  if (!ficha) return;
  const publico = token.visible && ficha.tipo !== "ameaca";
  if (remoto && !publico) return;
  if (!remoto) {
    // Quem mostra precisa acessar a ficha (estado fresco): o
    // painel não decide sozinho quem expõe talento alheio.
    const quem = await quemAtual();
    if (!podeAcessarFicha(token, donoIdDoToken(token), quem, ficha.tipo)) {
      await OBR.notification.show(
        "Você não acessa esta ficha.", "WARNING").catch(() => undefined);
      return;
    }
  }
  const antigos = await OBR.scene.items.getItems<Item>(
    (i) => !!(i.metadata[CHAVE_BALAO] as { tokenId?: string } | undefined));
  if (antigos.length) {
    await OBR.scene.items.deleteItems(antigos.map((i) => i.id))
      .catch(() => undefined);
  }
  if (!titulo.trim() && !texto.trim()) return;
  balaoAtual = { tokenId, publico };
  await abrirBalaoHtml(token, titulo.trim() || "Talento", texto, talentoId);
  if (!remoto && publico) {
    void OBR.broadcast.sendMessage(CANAL_ROLAGEM,
      { tipo: "balao-talento", tokenId, talentoId,
        titulo: titulo.slice(0, 200), texto: texto.slice(0, 1200) },
      { destination: "REMOTE" }).catch(() => undefined);
  }
  if (!remoto && registrarNoLog) {
    // Escritor único do log (revisão P1 16): entrada montada
    // aqui, com [mestre] derivado do estado fresco (P0 3).
    const entrada = `${token.name || "Token"} mostrou o talento `
      + `“${titulo.trim() || "Talento"}”`
      + `${texto.trim() ? `: ${texto.trim()}` : ""}`;
    await atualizarCombate((c) =>
      registrarLog(c, entrada, !publico)).catch(() => null);
  }
}
async function fecharBalaoTalento(remoto = false, tokenIdRemoto?: string) {
  // Fechar remoto só fecha o balão público DAQUELE token
  // (revisão P1 20): qualquer jogador não fecha o de todos.
  if (remoto && (!balaoAtual?.publico
      || (tokenIdRemoto && balaoAtual.tokenId !== tokenIdRemoto))) return;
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
let idJogadorCache: string | null = null;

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
  if (idJogadorCache === null) {
    idJogadorCache = await OBR.player.getId().catch(() => null);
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
      donoId: donoIdDoToken(i), euId: idJogadorCache ?? undefined,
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

// Para o editor abrir junto ao
// token ao selecionar, ouvimos a seleção e abrimos TRÊS popovers
// ancorados nas posições de tela do token, conversando com o desenho dos
// indicadores: PV no topo, PM na base e PA/PR como pips na borda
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
/** Geração da cena (revisão P0 8): sobe a cada troca; espera
 *  longa que acorda em outra cena não age sobre ela. */
let geracaoCena = 0;
let filaUI: Promise<void> = Promise.resolve();
function enfileirarUI(tarefa: () => Promise<void>): Promise<void> {
  const execucao = filaUI.then(tarefa, tarefa);
  filaUI = execucao.catch(() => undefined);
  return execucao;
}
// Sem levantamento do painel ao selecionar token (correção do
// bug v0.14.2): reabrir o painel por último punha a camada de
// clique-fora dele sobre o menu nativo recém-aberto do token
// (olho/cadeado/camada/duplicar/texto/lixeira sem clique — o
// clique caía no painel). O painel fica onde abriu; as
// barrinhas, pequenas, ficam acima dele onde sobrepõem, e
// clicar no token/mapa fecha o painel como nos outros plugins.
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
    if (token && podeComandarToken(token, quem)) {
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
/** Todos os popovers de painel já abertos e ainda não fechados
 *  (v0.13.5): abrir um novo fecha qualquer outro e o reset de
 *  cena fecha todos — nunca dois painéis, nenhum órfão preso no
 *  tamanho da guia anterior (bug ao levar token entre cenas). */
const idsPainelAbertos = new Set<string>();
/** Trava própria de abrir/fechar painel (v0.13.5): nem todo
 *  chamador passa pela fila de UI (popup de rolagem chama direto),
 *  então aberturas concorrentes serializam aqui. */
let filaPainel: Promise<void> = Promise.resolve();
function enfileirarPainel(tarefa: () => Promise<void>): Promise<void> {
  const execucao = filaPainel.then(tarefa, tarefa);
  filaPainel = execucao.catch(() => undefined);
  return execucao;
}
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
/** Quando a seleção fixou a ficha (v0.15.4): aviso de altura
 *  gerado antes do clique, chegando depois, não sobrescreve. */
let fichaSelecaoEm = 0;
/** Fechar clicando fora (v0.14.2): o host fecha o popover sem
 *  avisar o SDK; o painel avisa ao morrer e manda sinal de vida
 *  (ver camada.ts). Estes são a abertura/sinal da instância
 *  atual e o verificador de silêncio, que só roda com o painel
 *  aberto. */
let aberturaPainelEm: number | null = null;
let ultimoSinalPainelEm: number | null = null;
let fechamentoNativoPainelEm: number | null = null;
let verificadorSilencioPainel: ReturnType<typeof setTimeout> | null = null;

function pararVerificadorSilencioPainel() {
  if (verificadorSilencioPainel !== null) {
    clearTimeout(verificadorSilencioPainel);
    verificadorSilencioPainel = null;
  }
}

/**
 * O host fechou o painel clicando fora: sincroniza o estado sem
 * reabrir nem restaurar seleção (clicar no mapa também
 * desseleciona — reselecionar o agindo desfaria o clique).
 * Aviso de instância antiga (levantamento já reabriu) ou com o
 * painel já fechado pelo ícone/popup é ignorado.
 */
function sincronizarFechamentoNativoPainel(
  instancia: number, avisoEm: number = Date.now(),
) {
  return enfileirarPainel(async () => {
    if (!fechamentoNativoPainelValido(
      camada.painelAberto, instancia, sequenciaPainel)) return;
    camada = painelFechou(camada);
    ultimaTransicaoPainelEm = Date.now();
    // Carimbo do RECEBIMENTO do aviso, não desta sincronia:
    // a fila pode atrasar e esticar a janela do mesmo clique,
    // engolindo a reabertura seguinte (diagnóstico v0.16.1).
    fechamentoNativoPainelEm = avisoEm;
    idsPainelAbertos.clear();
    idPainelAtual = null;
    aberturaPainelEm = null;
    ultimoSinalPainelEm = null;
    pararVerificadorSilencioPainel();
  });
}

function iniciarVerificadorSilencioPainel() {
  if (verificadorSilencioPainel !== null) return;
  // Cadeia de timeouts (sem temporizador periódico de pulso):
  // só existe com o painel aberto e só lê o relógio local.
  const verificar = () => {
    verificadorSilencioPainel = null;
    if (!camada.painelAberto) return;
    if (painelSilencioso(
      aberturaPainelEm, ultimoSinalPainelEm, Date.now())) {
      void sincronizarFechamentoNativoPainel(sequenciaPainel);
      return;
    }
    verificadorSilencioPainel =
      setTimeout(verificar, INTERVALO_SINAL_PAINEL_MS);
  };
  verificadorSilencioPainel =
    setTimeout(verificar, INTERVALO_SINAL_PAINEL_MS);
}

function abrirPainelInterno(
  destino?: { guia: "ficha" | "bastidores" | "dados"; token?: string },
): Promise<void> {
  return enfileirarPainel(() => abrirPainelSerializado(destino));
}

/**
 * Ficha do token clicado (v0.15.4): selecionar UM token
 * acessível grava a ficha dele como a do painel NA HORA, no
 * fundo. Era o elo que faltava desde o fechar clicando fora
 * (v0.14.2): clicar no token fecha o painel, e abrir pelo
 * ícone desseleciona no Owlbear — o painel reabria com a
 * ficha antiga guardada, não a do token clicado, e quem
 * administra muitas fichas tinha de trocar na mão. Grupo,
 * vazio e token sem acesso mantêm a última (jogador nunca
 * ganha ficha alheia ao selecionar).
 */
async function registrarFichaDaSelecao(selecao: string[] | undefined) {
  if (selecao?.length !== 1 || painelTokenFicha === selecao[0]) return;
  if (!(await OBR.scene.isReady().catch(() => false))) return;
  const [token] = await OBR.scene.items.getItems<Item>(selecao)
    .catch(() => [] as Item[]);
  if (!token || token.layer !== "CHARACTER") return;
  const quem = await quemAtual();
  const acessivel = podeAcessarFicha(
    token, donoIdDoToken(token), quem, fichaDoToken(token)?.tipo ?? null);
  const antes = painelTokenFicha;
  painelTokenFicha = tokenFichaSeguindoSelecao(painelTokenFicha, selecao, [
    ...(painelTokenFicha ? [painelTokenFicha] : []),
    ...(acessivel ? [token.id] : []),
  ]);
  if (painelTokenFicha !== antes) fichaSelecaoEm = Date.now();
}

async function abrirPainelSerializado(
  destino?: { guia: "ficha" | "bastidores" | "dados"; token?: string },
) {
  if (destino) {
    painelGuiaAtual = destino.guia;
    if (destino.token !== undefined) painelTokenFicha = destino.token;
  } else {
    // Token ainda selecionado ao abrir (sem clique-fora no
    // caminho): a ficha dele entra já na abertura.
    await registrarFichaDaSelecao(
      await OBR.player.getSelection().catch(() => undefined));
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
      + `&instancia=${sequenciaPainel}`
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
    // Fechar clicando fora (v0.14.2): sem disableClickAway, o
    // host fecha ao clicar no mapa/outra interface, como nos
    // outros plugins; o estado sincroniza pelo aviso/sinal do
    // painel (camada.ts). Popup, macros, log e bandeiras seguem
    // com disableClickAway — só o painel fecha clicando fora.
    disableClickAway: false,
    marginThreshold: 0,
    });
  } catch (erro) {
    // Falha ao abrir não pode marcar o painel como aberto/na frente:
    // estado continua o anterior e o próximo clique tenta de novo.
    console.error("Degraus: painel não abriu", erro);
    return;
  }
  const outros = [...idsPainelAbertos].filter((id) => id !== novoId);
  idsPainelAbertos.clear();
  idsPainelAbertos.add(novoId);
  idPainelAtual = novoId;
  larguraPainelAtual = larguraAbertura;
  camada = painelAbriuNaFrente(camada);
  aberturaPainelEm = Date.now();
  ultimoSinalPainelEm = null;
  fechamentoNativoPainelEm = null;
  iniciarVerificadorSilencioPainel();
  for (const outro of outros) {
    await OBR.popover.close(outro).catch(() => undefined);
  }
}

function fecharPainelInterno(): Promise<void> {
  return enfileirarPainel(async () => {
    camada = painelFechou(camada);
    fechamentoNativoPainelEm = null;
    ultimaTransicaoPainelEm = Date.now();
    const ids = [...idsPainelAbertos];
    if (idPainelAtual && !ids.includes(idPainelAtual)) ids.push(idPainelAtual);
    idsPainelAbertos.clear();
    idPainelAtual = null;
    aberturaPainelEm = null;
    ultimoSinalPainelEm = null;
    pararVerificadorSilencioPainel();
    for (const id of ids) {
      await OBR.popover.close(id).catch(() => undefined);
    }
    await aoMudarPainel(false);
  });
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
    if (token && podeComandarToken(token, await quemAtual())) {
      const restaurado = await atualizarCombate((atual) =>
        atual.agindoId === null ? selecionarAgindo(atual, tokenId) : null);
      if (restaurado) {
        combate = restaurado;
        focoLocal = tokenId;
      }
    }
    focoRecemLimpo = null;
  }
  if (!aberto && combate.agindoId && focoLocal === combate.agindoId
      && !selecionandoAlvos && !filaMacro) {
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
  // Portão de privacidade (revisão P0 1): barrinha de Ameaça/
  // oculto/grupo Ameaças não abre para jogador — nem pela
  // seleção, nem ao reposicionar.
  const [quem, combate] = await Promise.all([
    quemAtual(), lerCombate().catch(() => null),
  ]);
  const podeVer = podeVerIndicadores({
    papel: quem.papel, tokenVisivel: token.visible,
    tipoFicha: tipoFichaCru(token.metadata[CHAVE_FICHA]),
    grupo: combate
      ? participanteDe(combate, token.id)?.grupo ?? null : null,
    donoId: donoIdDoToken(token), euId: quem.id,
  });
  if (!podeVer) { await fecharEditorInterno(); return; }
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
  const urlEditor = (parte: string) =>
    `/Degraus-de-Dados/editor.html?v=${VERSAO}&parte=${parte}`
    + `&token=${encodeURIComponent(token.id)}`;
  // allSettled (revisão P1 23): uma barrinha que falha não deixa
  // as outras duas órfãs nem marca o editor como aberto.
  const aberturas = await Promise.allSettled([
    OBR.popover.open({ ...base, id: POPOVER_PV,
      url: urlEditor("pv"),
      width: LARGURA_BARRA_RECURSO, height: ALTURA_BARRA_RECURSO,
      anchorPosition: { left: pos.pv.x, top: pos.pv.y } }),
    OBR.popover.open({ ...base, id: POPOVER_PM,
      url: urlEditor("pm"),
      width: LARGURA_BARRA_RECURSO, height: ALTURA_BARRA_RECURSO,
      anchorPosition: { left: pos.pm.x, top: pos.pm.y } }),
    OBR.popover.open({ ...base, id: POPOVER_ACOES,
      url: urlEditor("acoes"),
      width: LARGURA_BARRA_ACOES, height: ALTURA_BARRA_ACOES,
      anchorPosition: { left: pos.acoes.x, top: pos.acoes.y } }),
  ]);
  if (aberturas.some((a) => a.status === "rejected")) {
    await fecharEditorInterno();
    throw new Error("barrinhas não abriram");
  }
  camada = editorAbriu(camada);
  // Nada de levantar o painel aqui (bug v0.14.2): reabri-lo por
  // último cobria o menu nativo do token com o clique-fora dele.
}

async function aoMudarSelecaoInterno(selecao: string[] | undefined) {
  // Foco sincroniza a cada evento de seleção, mesmo com a mesma
  // seleção: iniciar com o token já selecionado não gera seleção
  // nova, e era isso que não habilitava Passar pelo canvas. Quem
  // deduplica é a chave dentro de sincronizarFocoIniciativa
  // (v0.11.3) — iniciar muda a indicação e a sincronia roda.
  // A deduplicação daqui vale só para não reabrir as barrinhas.
  await sincronizarFocoIniciativa(selecao);
  // Antes da deduplicação das barrinhas: clicar no token já
  // fixa a ficha dele para o painel, mesmo que o clique feche
  // o painel (clique-fora) e a abertura desselecione (v0.15.4).
  await registrarFichaDaSelecao(selecao);
  const chave = (selecao ?? []).join(",");
  if (chave === ultimaSelecao) return;
  // Dedup só APÓS o sucesso (revisão P1 23): falha no meio não
  // faz a mesma seleção nunca mais tentar abrir as barrinhas.
  if (!selecao?.length || !(await OBR.scene.isReady())) {
    await fecharEditorInterno();
    ultimaSelecao = chave;
    return;
  }
  const selecionados = await OBR.scene.items.getItems<Item>(selecao);
  const comRecursos = selecionados.filter((i) =>
    i.layer === "CHARACTER" && i.metadata[CHAVE_RECURSOS]);
  const token = comRecursos.length === 1 ? comRecursos[0] : undefined;
  if (!token) {
    await fecharEditorInterno();
    ultimaSelecao = chave;
    return;
  }
  await abrirEditorInterno(token);
  ultimaSelecao = chave;
}

/** Coalescência da fila de UI para seleção (revisão P2 26):
 *  arrastar/shift-clicar não gera backlog de aberturas — só a
 *  seleção mais recente pendente é processada. */
let selecaoPendenteUI: string[] | undefined;
let selecaoEnfileiradaUI = false;
function enfileirarSelecao(selecao: string[] | undefined) {
  selecaoPendenteUI = selecao;
  if (selecaoEnfileiradaUI) return;
  selecaoEnfileiradaUI = true;
  enfileirarUI(async () => {
    selecaoEnfileiradaUI = false;
    const atual = selecaoPendenteUI;
    selecaoPendenteUI = undefined;
    await aoMudarSelecaoInterno(atual);
  }).catch(() => undefined);
}


/* Popup condensado de rolagem (0.0.8): modal centralizado sobre
 * todos os menus. Abrir fecha os outros menus de quem rola
 * (painel e barrinhas do token); cancelar reabre o painel,
 * rolar deixa os dados na mesa. O resultado registra o teste
 * do turno e o log; o destino da iniciativa sai dos testes. */
/** Timer da confirmação de Riqueza (revisão P1 25): com handle
 *  e geração — popup novo/cancelar/cena nova cancelam a
 *  reabertura, que não sobrescreve modal novo. */
let temporizadorRiqueza: ReturnType<typeof setTimeout> | null = null;
let geracaoRiqueza = 0;
function cancelarConfirmacaoRiqueza() {
  geracaoRiqueza += 1;
  if (temporizadorRiqueza !== null) {
    clearTimeout(temporizadorRiqueza);
    temporizadorRiqueza = null;
  }
}

interface PedidoPopup {
  tokenId?: unknown; nome?: unknown; atributo?: unknown;
  atributos?: unknown; soMestre?: unknown; tipoRolagem?: unknown;
  dadoRiqueza?: unknown; categoriaRiqueza?: unknown;
  riquezas?: unknown; pa?: unknown; par?: unknown;
  selecao?: unknown; modificador?: unknown;
  danoModo?: unknown; macroContexto?: unknown; cd?: unknown;
}
/**
 * Abre o popup REVALIDANDO o estado fresco (revisão P0 6):
 * nome/atributos/saldos/soMestre vêm do token relido agora, não
 * da foto do pedido — esconder o token ou virar Ameaça com o
 * pedido em trânsito não abre rolagem pública. Sem token é a
 * rolagem livre da guia Dados: só Comum (livre=1), sem fabricar
 * Teste/Riqueza. Teste de macro abre travado (P1 18).
 */
async function abrirPopupRolagem(pedido: PedidoPopup,
  interno?: { testeMacro?: boolean; custoJaPago?: boolean }) {
  const tokenIdPopup = typeof pedido.tokenId === "string"
    ? pedido.tokenId : "";
  const tipoPedido = typeof pedido.tipoRolagem === "string"
    && ["comum", "teste", "dano", "riqueza"].includes(pedido.tipoRolagem)
    ? pedido.tipoRolagem : "teste";
  const macroContexto = typeof pedido.macroContexto === "string"
    ? pedido.macroContexto : "";
  // Chamada interna da fila (proximoAlvoMacro) declara o teste
  // de macro e o custo já pago explicitamente: depender só de
  // casar filaMacro.id/alvo aqui deixou o popup do segundo
  // ataque sem trava e sem custo pago (captura v0.15.8: tipos
  // visíveis, "sem PR e sem PA", Rolar desabilitado). Broadcast
  // do painel não passa `interno`, então não forja custo pago.
  const ehTesteMacro = interno?.testeMacro === true
    || (!!macroContexto && filaMacro?.id === macroContexto
    && (filaMacro.alvos[filaMacro.atual] === tokenIdPopup
      // Ataque de item: quem rola é o autor, não o alvo.
      || (!!filaMacro.contextoItem
        && filaMacro.origemId === tokenIdPopup)));
  // Casas/item: autor já pagou ao declarar (gasto único); o
  // popup não cobra de novo nem trava sem PA/PR (v0.15.8).
  const custoJaPago = interno?.custoJaPago === true
    || (ehTesteMacro
    && !!(filaMacro?.contextoCasas || filaMacro?.contextoItem));
  const params = new URLSearchParams();
  if (!tokenIdPopup) {
    params.set("token", "");
    params.set("nome", typeof pedido.nome === "string"
      ? pedido.nome.slice(0, 200) : "Jogador");
    params.set("mestre", "0");
    params.set("livre", "1");
    params.set("tipo", "comum");
    params.set("custo", "nenhum");
    params.set("saldo", "0");
  } else {
    const [token] = await OBR.scene.items.getItems<Item>([tokenIdPopup])
      .catch(() => [] as Item[]);
    if (!token) return;
    const quem = await quemAtual();
    const ficha = fichaDoToken(token);
    // Acesso: dono/mestre, ou o alvo do teste de macro em curso
    // (quem ataca rola pelo alvo, travado). Ameaça/oculto de
    // jogador nunca abre popup (nem com dono herdado).
    const autorizado = ehTesteMacro
      || podeAcessarFicha(token, donoIdDoToken(token), quem,
        ficha?.tipo ?? null);
    if (!autorizado) {
      await OBR.notification.show(
        "Você não acessa a ficha deste token.", "WARNING")
        .catch(() => undefined);
      return;
    }
    const recursos = recursosDoToken(token);
    params.set("token", tokenIdPopup);
    params.set("nome", token.name || "Token");
    params.set("mestre", soMestreDoToken(token) ? "1" : "0");
    for (const a of ["FOR", "DES", "INT", "VON"] as const) {
      params.set(a.toLowerCase(), String(ficha?.atributos[a] ?? 0));
    }
    if (typeof pedido.atributo === "string"
        && ["FOR", "DES", "INT", "VON"].includes(pedido.atributo)) {
      params.set("atributo", pedido.atributo);
    }
    params.set("tipo", tipoPedido);
    if (ficha?.vantagem) params.set("efeito", "vantagem");
    else if (ficha?.desvantagem) params.set("efeito", "desvantagem");
    if (Number(pedido.cd) > 0) {
      params.set("cd", String(Math.min(99, Math.round(Number(pedido.cd)))));
    }
    if (ehTesteMacro) params.set("trava", "1");
    // Riqueza: dado/categoria conferidos contra a ficha fresca.
    const categoriaRiqueza = Math.min(5, Math.max(1,
      Math.round(Number(pedido.categoriaRiqueza)) || 2));
    if (tipoPedido === "riqueza") {
      params.set("categoria-riqueza", String(categoriaRiqueza));
      const dadoFicha = ficha?.riquezas[categoriaRiqueza];
      const dadoPedido = Number(pedido.dadoRiqueza);
      const dado = dadoFicha && dadoFicha !== "—"
        ? Number(dadoFicha.slice(1))
        : [4, 6, 8, 10].includes(dadoPedido) ? dadoPedido : 0;
      if (dado) params.set("dado-riqueza", String(dado));
    }
    if (ficha) {
      const riquezas = Object.entries(ficha.riquezas)
        .filter(([, d]) => d !== "—")
        .map(([c, d]) => `${c}:${d.slice(1)}`).join(",");
      if (riquezas) params.set("riquezas", riquezas);
    }
    // Custo do Teste com saldos frescos: próprio turno = 1 PA;
    // fora dele = PR primeiro, depois PA.
    const combatePopup = await lerCombate().catch(() => null);
    const saldos = { pa: recursos?.pa ?? 0, par: recursos?.par ?? 0 };
    const custo = combatePopup
      ? recursoCustoTeste(combatePopup, tokenIdPopup, saldos)
      : (saldos.par > 0 ? "par" : saldos.pa > 0 ? "pa" : null);
    params.set("custo", custoJaPago ? "pago" : custo ?? "nenhum");
    params.set("saldo", String(custo ? saldos[custo] : 0));
  }
  if (typeof pedido.selecao === "string" && pedido.selecao) {
    params.set("selecao", pedido.selecao.slice(0, 100));
  }
  if (Number(pedido.modificador)) {
    params.set("modificador",
      String(Math.max(-99, Math.min(99, Number(pedido.modificador)))));
  }
  if (pedido.danoModo === "area" || pedido.danoModo === "alvo") {
    params.set("dano-modo", pedido.danoModo);
  }
  if (macroContexto) params.set("macro-contexto", macroContexto);
  // Confirmação de Riqueza pendente não reabre sobre este popup.
  cancelarConfirmacaoRiqueza();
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
 * rola o teste (custo PA/PR dele, conta na iniciativa dele),
 * o dano ligado rola nele na falha e é aplicado no PV dele
 * (0.0.19), e sucesso/falha crítica perguntam vantagem/
 * desvantagem ou maximizar dano. */
interface ContextoCasas {
  talentoId: string; casas: CasasTalento;
}
interface ContextoItem {
  equipId: string; atributo: string; danoFaces: number;
  alcance: "curto" | "medio" | "longo";
}
interface SelecaoAlvosMacro {
  origemId: string; macro: Macro; indice: number;
  macros: Macro[]; talentoNome: string; alvos: string[];
  /** Talento por casas (v0.15.0): autor paga, iniciativa dele. */
  contextoCasas?: ContextoCasas;
  contextoItem?: ContextoItem;
}
interface FilaMacro {
  id: string; origemId: string; origemNome: string; talentoNome: string;
  atributo: string; ligados: Macro[]; alvos: string[]; atual: number;
  contextoCasas?: ContextoCasas;
  contextoItem?: ContextoItem;
  grauAtual: GrauMacro | null;
  /** Defesa escolhida para o alvo atual (esquiva/bloqueio). */
  defesaAtual?: "esquiva" | "bloqueio";
  defesaIndice?: number;
  /** Travas síncronas de reentrância (revisão P0 7). */
  resolvendoTeste: boolean;
  resolvendoCritico: boolean;
  resolvendoDefesa?: boolean;
}
let selecionandoAlvos: SelecaoAlvosMacro | null = null;
/** Desseleção feita pelo próprio macro (alvo não fica
 *  selecionado, Mestre): o evento dela não apaga os alvos. */
let ignorarDesselecaoMacro = false;
let filaMacro: FilaMacro | null = null;
/** Macro PM em execução por token: clique duplo não desconta 2x. */
const macrosPmExecutando = new Set<string>();

async function abrirBarraMacro(modo: "alvos" | "critico" | "defesa",
  params: Record<string, string>) {
  const alturaTela = await OBR.viewport.getHeight().catch(() => 800);
  const busca = new URLSearchParams({ modo, ...params });
  await fecharPainelInterno().catch(() => undefined);
  await OBR.popover.open({
    // Ids separados do balão (revisão P0 11): um não apaga o outro.
    // Tamanho padronizado (Mestre): mesma janela em todo macro,
    // sem barra de rolagem e sem invadir a mesa.
    id: modo === "alvos" ? POPOVER_MACRO_ALVOS : POPOVER_MACRO_CRITICO,
    url: `/Degraus-de-Dados/balao.html?v=${VERSAO}&${busca}`,
    width: LARGURA_BALAO, height: ALTURA_BALAO,
    anchorReference: "POSITION",
    anchorPosition: { left: 12, top: alturaTela - FOLGA_INFERIOR_LOG },
    anchorOrigin: { horizontal: "LEFT", vertical: "BOTTOM" },
    transformOrigin: { horizontal: "LEFT", vertical: "BOTTOM" },
    hidePaper: true, disableClickAway: true, marginThreshold: 0,
  }).catch(() => undefined);
}

async function atualizarBarraAlvos() {
  if (!selecionandoAlvos) return;
  const tokens = selecionandoAlvos.alvos.length
    ? await OBR.scene.items.getItems<Item>(selecionandoAlvos.alvos)
      .catch(() => [] as Item[]) : [];
  await abrirBarraMacro("alvos", {
    esperado: String(selecionandoAlvos.contextoCasas
      ? selecionandoAlvos.contextoCasas.casas.alvoNumero
      : selecionandoAlvos.contextoItem ? 1 : 0),
    quantidade: String(selecionandoAlvos.alvos.length),
    nomes: tokens.map((t) => t.name || "Token").join(", "),
  });
}

async function executarMacro(dados: {
  tokenId?: unknown; macro?: unknown; indice?: unknown;
  macros?: unknown; talentoNome?: unknown;
} | null) {
  if (!dados || typeof dados.tokenId !== "string") return;
  const macro = macroValido(dados.macro);
  if (!macro) return;
  const [token] = await OBR.scene.items.getItems<Item>([dados.tokenId])
    .catch(() => [] as Item[]);
  if (!token) return;
  const ficha = normalizarFicha(token.metadata[CHAVE_FICHA]);
  const recursos = token.metadata[CHAVE_RECURSOS]
    ? normalizar(token.metadata[CHAVE_RECURSOS] as Partial<Recursos>) : null;
  if (!ficha || !recursos) return;
  if (!podeComandarToken(token, await quemAtual())) {
    await OBR.notification.show(
      "Só o dono do token ou o mestre executa os macros dele.", "WARNING")
      .catch(() => undefined);
    return;
  }
  const nome = token.name || "Token";
  const talentoNome = typeof dados.talentoNome === "string"
    ? dados.talentoNome : "";
  if (macro.tipo === "pm") {
    const quantidade = macro.quantidade ?? 1;
    // Trava síncrona por token (revisão P0 7): clique duplo
    // não desconta nem loga duas vezes.
    if (macrosPmExecutando.has(token.id)) return;
    macrosPmExecutando.add(token.id);
    try {
      // Saldo conferido e descontado sobre o estado relido na
      // escrita; log só se descontou, com o resto real.
      let restam: number | null = null;
      await OBR.scene.items.updateItems([token.id], (rascunhos) => {
        for (const rascunho of rascunhos) {
          const atuais = normalizar(
            rascunho.metadata[CHAVE_RECURSOS] as Partial<Recursos>);
          if (atuais.pm < quantidade) return;
          restam = atuais.pm - quantidade;
          rascunho.metadata[CHAVE_RECURSOS] =
            { ...atuais, pm: restam };
        }
      }).catch(() => undefined);
      if (restam === null) {
        await OBR.notification.show(
          `${nome} não tem ${quantidade} PM (restam ${recursos.pm}).`,
          "WARNING").catch(() => undefined);
        return;
      }
      await atualizarCombate((c) => registrarLog(c,
        `${nome} gastou ${quantidade} PM${talentoNome
          ? ` (${talentoNome})` : ""} — restam ${restam} PM`,
        soMestreDoToken(token))).catch(() => null);
    } finally {
      macrosPmExecutando.delete(token.id);
    }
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
  if (selecionandoAlvos || filaMacro) {
    await OBR.notification.show(
      "Resolva o teste de macro atual antes de começar outro.",
      "WARNING").catch(() => undefined);
    return;
  }
  const macros = (Array.isArray(dados.macros) ? dados.macros : [macro])
    .map((m) => macroValido(m))
    .filter((m): m is Macro => m !== null);
  if (!macros.length) return;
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


/**
 * Usar talento por casas (v0.15.0): declarar custo no cartão/
 * ficha, escolher alvos clicando (em si dispensa clique),
 * gasto único PA/PR+PM de quem usa ao resolver, testes alvo
 * a alvo sem cobrar do alvo, dano/condição em falha e
 * iniciativa do autor. Chips legados seguem como antes.
 */
async function usarTalento(tokenId: string, talentoId: string) {
  const [token] = await OBR.scene.items.getItems<Item>([tokenId])
    .catch(() => [] as Item[]);
  if (!token) return;
  const ficha = fichaDoToken(token);
  const talento = ficha?.talentos.find((t) => t.id === talentoId);
  if (!ficha || !talento?.casas) return;
  if (!podeComandarToken(token, await quemAtual())) {
    await OBR.notification.show(
      "Só o dono do token ou o mestre usa os talentos dele.", "WARNING")
      .catch(() => undefined);
    return;
  }
  if (!podeSalvarCasas(talento.casas)) {
    await OBR.notification.show(
      "Talento acima do teto pelo N: ajuste as casas antes de usar.",
      "WARNING").catch(() => undefined);
    return;
  }
  if (selecionandoAlvos || filaMacro) {
    await OBR.notification.show(
      "Resolva o talento atual antes de começar outro.", "WARNING")
      .catch(() => undefined);
    return;
  }
  selecionandoAlvos = {
    origemId: token.id,
    macro: { tipo: "teste", atributo: talento.casas.atributo === "sem-teste" ? undefined : talento.casas.atributo },
    indice: 0, macros: [],
    talentoNome: talento.nome || "Talento",
    alvos: talento.casas.alvoTipo === "si" ? [token.id] : [],
    contextoCasas: { talentoId, casas: talento.casas },
  };
  await fecharBalaoTalento().catch(() => undefined);
  if (talento.casas.alvoTipo === "si") {
    await resolverAlvosMacro();
    return;
  }
  await atualizarBarraAlvos();
  const quantos = `exatamente ${talento.casas.alvoNumero} `
    + `${talento.casas.alvoTipo === "aliados" ? "aliado(s)" : "ameaça(s)"}`;
  await OBR.notification.show(
    `${talento.nome || "Talento"}: clique ${quantos} `
    + "(Shift para vários) e depois em Resolver.", "INFO")
    .catch(() => undefined);
}

/** Valida alvos/alcance e cobra o gasto único do autor. */
async function prepararFilaCasas(
  selecao: SelecaoAlvosMacro, origem: Item,
): Promise<boolean> {
  const casas = selecao.contextoCasas!.casas;
  const alvosIds = [...new Set(selecao.alvos)];
  const maximo = casas.alvoNumero;
  if (alvosIds.length !== maximo) {
    await OBR.notification.show(
      `Escolha exatamente ${maximo} alvo(s) para este talento.`, "WARNING")
      .catch(() => undefined);
    return false;
  }
  const alvos = await OBR.scene.items.getItems<Item>(alvosIds)
    .catch(() => [] as Item[]);
  const fichaOrigem = fichaDoToken(origem);
  if (casas.alvoTipo === "aliados" || casas.alvoTipo === "ameacas") {
    const invalido = alvos.some((alvo) => {
      const fichaAlvo = fichaDoToken(alvo);
      if (!fichaAlvo || !fichaOrigem) return true;
      return casas.alvoTipo === "aliados"
        ? fichaAlvo.tipo !== fichaOrigem.tipo || alvo.id === origem.id
        : fichaAlvo.tipo !== "ameaca";
    });
    if (invalido || alvos.length !== alvosIds.length) {
      await OBR.notification.show(
        casas.alvoTipo === "aliados"
          ? "Alvos aliados precisam ser outros tokens do mesmo lado."
          : "Alvos precisam ser ameaças.", "WARNING")
        .catch(() => undefined);
      return false;
    }
  }
  // Fora de alcance impede nos três (curto 6q, médio 12q,
  // longo 18q) — conferido de novo ao resolver.
  if (casas.alvoTipo !== "si") {
    const dpi = await OBR.scene.grid.getDpi().catch(() => 0);
    const fora = alvos.find((alvo) => !dentroDoAlcance(
      casas.alcance,
      distanciaQuadrados(origem.position, alvo.position, dpi)));
    if (fora) {
      await OBR.notification.show(
        `${fora.name || "Alvo"} está fora do alcance ${rotuloAlcance(casas.alcance)}.`,
        "WARNING").catch(() => undefined);
      return false;
    }
  }
  // Gasto único de quem usa, numa escrita só, saldo relido.
  const custoPm = contaCasas(casas).custo;
  let gasto: string | null = null;
  await OBR.scene.items.updateItems<Item>([origem.id], (rascunhos) => {
    for (const rascunho of rascunhos) {
      const atuais = normalizar(
        rascunho.metadata[CHAVE_RECURSOS] as Partial<Recursos> | undefined);
      if (atuais.pm < custoPm) return;
      let { pa, par } = atuais;
      if (casas.quando === "propria") {
        if (pa < 1) return;
        pa -= 1; gasto = "1 PA";
      } else if (casas.quando === "propria-2pa") {
        if (pa < 2) return;
        pa -= 2; gasto = "2 PA";
      } else if (par >= 1) {
        par -= 1; gasto = "1 PR";
      } else if (pa >= 1) {
        pa -= 1; gasto = "1 PA (sem PR)";
      } else return;
      rascunho.metadata[CHAVE_RECURSOS] = normalizar(
        { ...atuais, pa, par, pm: atuais.pm - custoPm });
    }
  }).catch(() => undefined);
  if (!gasto) {
    const recursos = recursosDoToken(origem);
    await OBR.notification.show(
      `${origem.name || "Token"} não tem `
      + `${casas.quando === "reacao" ? "PR/PA" : rotuloAcaoCasas(casas.quando)} + ${custoPm} PM `
      + `(restam ${recursos?.pa ?? 0} PA, ${recursos?.par ?? 0} PR, `
      + `${recursos?.pm ?? 0} PM).`, "WARNING").catch(() => undefined);
    return false;
  }
  await atualizarCombate((c) => registrarLog(c,
    `${origem.name || "Token"} usou ${selecao.talentoNome}: `
    + `${gasto} + ${custoPm} PM`
    + (casas.segundaParte !== "nenhuma"
      ? `; segunda parte (${casas.segundaParte === "secundaria"
          ? "secundária" : casas.segundaParte}): `
        + (casas.segundaParteTexto.trim() || "efeito secundário")
      : ""),
    soMestreDoToken(origem))).catch(() => null);
  return true;
}

/** Ataque de item: 1 alvo no alcance, 1 PA do autor; o autor
 *  testa contra CD 9+DES do alvo e sucesso rola o dano no PV. */
async function prepararAtaqueItem(
  selecao: SelecaoAlvosMacro, origem: Item,
): Promise<boolean> {
  const item = selecao.contextoItem!;
  if (selecao.alvos.length !== 1) {
    await OBR.notification.show(
      "Escolha exatamente 1 alvo para o ataque.", "WARNING")
      .catch(() => undefined);
    return false;
  }
  const [alvo] = await OBR.scene.items.getItems<Item>(selecao.alvos)
    .catch(() => [] as Item[]);
  if (!alvo || alvo.id === origem.id || !fichaDoToken(alvo)) {
    await OBR.notification.show(
      "Alvo do ataque precisa ser outro token com ficha.", "WARNING")
      .catch(() => undefined);
    return false;
  }
  const dpi = await OBR.scene.grid.getDpi().catch(() => 0);
  if (!dentroDoAlcance(item.alcance,
      distanciaQuadrados(origem.position, alvo.position, dpi))) {
    await OBR.notification.show(
      `${alvo.name || "Alvo"} está fora do alcance ${rotuloAlcance(item.alcance)}.`,
      "WARNING").catch(() => undefined);
    return false;
  }
  let gastou = false;
  await OBR.scene.items.updateItems<Item>([origem.id], (rascunhos) => {
    for (const rascunho of rascunhos) {
      const atuais = normalizar(
        rascunho.metadata[CHAVE_RECURSOS] as Partial<Recursos> | undefined);
      if (atuais.pa < 1) return;
      rascunho.metadata[CHAVE_RECURSOS] = normalizar(
        { ...atuais, pa: atuais.pa - 1 });
      gastou = true;
    }
  }).catch(() => undefined);
  if (!gastou) {
    await OBR.notification.show(
      `${origem.name || "Token"} não tem 1 PA para atacar.`, "WARNING")
      .catch(() => undefined);
    return false;
  }
  // Ataque de equipamento entra no log (Mestre): declaração
  // com autor, item, alvo e custo; resultado/dano seguem nos
  // registros próprios. Privacidade se autor ou alvo é ameaça.
  await atualizarCombate((c) => registrarLog(c,
    `⚔ ${origem.name || "Token"} atacou ${alvo.name || "Token"} `
    + `com ${selecao.talentoNome || "equipamento"}: 1 PA`,
    soMestreDoToken(origem) || soMestreDoToken(alvo)))
    .catch(() => null);
  return true;
}

/** Macro de item: ataque (alvo + teste do autor), dano e
 *  bloqueio abrem a rolagem já montada com o dado do item.
 *  Bloqueio sem gratuito declarado consome PR, depois PA. */
async function usarItemMacro(
  tokenId: string, equipId: string, acao: string,
) {
  const [token] = await OBR.scene.items.getItems<Item>([tokenId])
    .catch(() => [] as Item[]);
  if (!token) return;
  const ficha = fichaDoToken(token);
  const equip = ficha?.equipamentos.find((e) => e.id === equipId);
  if (!ficha || !equip?.macro) return;
  if (!podeComandarToken(token, await quemAtual())) {
    await OBR.notification.show(
      "Só o dono do token ou o mestre usa os itens dele.", "WARNING")
      .catch(() => undefined);
    return;
  }
  const macro = equip.macro;
  if (acao === "dano" && macro.danoFaces) {
    await abrirPopupRolagem({
      tokenId: token.id, nome: token.name || "Token",
      tipoRolagem: "dano", selecao: `${macro.danoFaces}:1`,
      danoModo: "alvo",
    });
    return;
  }
  if (acao === "bloqueio" && macro.bloqueioFaces) {
    if (!macro.bloqueiosGratuitos) {
      let gastou = false;
      await OBR.scene.items.updateItems<Item>([token.id], (rascunhos) => {
        for (const rascunho of rascunhos) {
          const atuais = normalizar(
            rascunho.metadata[CHAVE_RECURSOS] as Partial<Recursos> | undefined);
          if (atuais.par >= 1) {
            rascunho.metadata[CHAVE_RECURSOS] = normalizar(
              { ...atuais, par: atuais.par - 1 });
          } else if (atuais.pa >= 1) {
            rascunho.metadata[CHAVE_RECURSOS] = normalizar(
              { ...atuais, pa: atuais.pa - 1 });
          } else return;
          gastou = true;
        }
      }).catch(() => undefined);
      if (!gastou) {
        await OBR.notification.show(
          `${token.name || "Token"} não tem PR/PA para bloquear.`,
          "WARNING").catch(() => undefined);
        return;
      }
    }
    await abrirPopupRolagem({
      tokenId: token.id, nome: token.name || "Token",
      tipoRolagem: "comum", selecao: `${macro.bloqueioFaces}:1`,
    });
    return;
  }
  if (acao !== "ataque" || macro.ataque === "sem") return;
  if (selecionandoAlvos || filaMacro) {
    await OBR.notification.show(
      "Resolva o macro atual antes de começar outro.", "WARNING")
      .catch(() => undefined);
    return;
  }
  selecionandoAlvos = {
    origemId: token.id,
    macro: { tipo: "teste", atributo: macro.ataque },
    indice: 0, macros: [],
    talentoNome: equip.nome || "Item",
    alvos: [],
    contextoItem: {
      equipId, atributo: macro.ataque,
      danoFaces: macro.danoFaces, alcance: macro.alcance,
    },
  };
  await atualizarBarraAlvos();
  await OBR.notification.show(
    `${equip.nome || "Item"}: clique exatamente 1 alvo `
    + `(${rotuloAlcance(macro.alcance)}) e depois em Resolver.`, "INFO")
    .catch(() => undefined);
}

/** Condição em falha vira estado ativo na ficha do alvo. */
async function aplicarCondicaoCasas(alvo: Item) {
  const fila = filaMacro;
  const casas = fila?.contextoCasas?.casas;
  if (!fila || !casas) return;
  if (casas.efeito !== "nenhum") {
    const quemEfeito = await quemAtual().catch(() => null);
    if (quemEfeito) {
      const resultado = await editarFichaToken(alvo.id, (ficha) => ficha
        ? { ficha: { ...ficha,
            vantagem: casas.efeito === "vantagem",
            desvantagem: casas.efeito === "desvantagem" } } : null,
        quemEfeito).catch(() => ({ ok: false, truncou: false }));
      if (resultado.ok) {
        await atualizarCombate((c) => registrarLog(c,
          `${alvo.name || "Token"} ficou com ${casas.efeito} (${fila.talentoNome})`,
          soMestreDoToken(alvo))).catch(() => null);
      }
    }
  }
  if (casas.condicao === "sem") return;
  const nome = nomeCondicaoCasas(casas);
  const combate = await lerCombate().catch(() => null);
  if (casas.duracao !== "instantanea") {
    await OBR.scene.items.updateItems<Item>([alvo.id], (rascunhos) => {
      for (const rascunho of rascunhos) {
        const ficha = normalizarFicha(rascunho.metadata[CHAVE_FICHA]);
        if (!ficha) return;
        const gravidade = casas.condicao === "personalizada"
          ? casas.gravidade
          : casas.condicao as "leve" | "media" | "grave";
        const condicoes = (ficha.condicoes ?? []).filter(
          (c) => !(c.nome === nome && c.fonte === fila.talentoNome));
        condicoes.push({
          id: novoId("condicao"), nome, gravidade,
          duracao: casas.duracao, fonte: fila.talentoNome,
          aplicadaRodada: combate?.rodada ?? 0,
          aplicadaAgindoId: combate?.agindoId ?? null,
          autorId: fila.origemId, autorNome: fila.origemNome,
          sustentacaoPm: casas.sustentacaoPm ?? 0,
          aplicadaRevisao: combate?.revisao ?? -1,
          ultimaSustentacaoRevisao: -1,
        });
        rascunho.metadata[CHAVE_FICHA] = compactarFicha(
          { ...ficha, condicoes });
      }
    }).catch(() => undefined);
  }
  await atualizarCombate((c) => registrarLog(c,
    `${alvo.name || "Token"} ficou ${nome} (${fila.talentoNome})`,
    soMestreDoToken(alvo))).catch(() => null);
}


/** Teste vinculado a dano é ataque (Mestre): item, talento por
 *  casas com teste+dano e chip legado teste+dano ligado
 *  perguntam esquiva/bloqueio ANTES de qualquer rolagem.
 *  Sem teste, dano em área e alvo em si não perguntam. */
function ehAtaqueMacro(fila: FilaMacro): boolean {
  if (fila.contextoItem) return true;
  if (fila.contextoCasas) {
    const casas = fila.contextoCasas.casas;
    return casas.atributo !== "sem-teste" && casas.danoFaces > 0
      && casas.alvoTipo !== "si";
  }
  return fila.ligados.some((d) => !d.area);
}

function fonteBloqueioDoAlvo(alvo: Item) {
  const ficha = fichaDoToken(alvo);
  return escolherFonteBloqueio((ficha?.equipamentos ?? [])
    .flatMap((e) => e.macro ? [e.macro] : []));
}

async function perguntarDefesaMacro(alvo: Item) {
  const fila = filaMacro;
  if (!fila) return;
  const fonte = fonteBloqueioDoAlvo(alvo);
  const recursos = recursosDoToken(alvo);
  const gratuito = fonte.bloqueiosGratuitos > 0;
  const podeBloquear = fonte.bloqueioFaces > 0
    && (gratuito || (recursos?.par ?? 0) > 0 || (recursos?.pa ?? 0) > 0);
  const motivo = !fonte.bloqueioFaces
    ? "Sem Dado de Bloqueio nos itens: só esquiva."
    : !podeBloquear ? "Sem PR/PA para bloquear: só esquiva." : "";
  await abrirBarraMacro("defesa", {
    nome: alvo.name || "Token",
    ataque: fila.talentoNome || "Ataque",
    bloqueioFaces: String(fonte.bloqueioFaces),
    gratuito: gratuito ? "1" : "0",
    podeBloquear: podeBloquear ? "1" : "0",
    motivo,
  });
}

/** Bloqueio: ataque acerta automático, sem teste nem crítico;
 *  dano e bloqueio rolam simultâneos, dano com Piso de alvo
 *  único menos bloqueio bruto, mínimo 1 (Mestre, §1.9). */
async function resolverBloqueioMacro(alvo: Item): Promise<boolean> {
  const fila = filaMacro;
  if (!fila) return false;
  const fonte = fonteBloqueioDoAlvo(alvo);
  if (!fonte.bloqueioFaces) return false;
  let custo = "grátis";
  if (!fonte.bloqueiosGratuitos) {
    custo = "";
    await OBR.scene.items.updateItems<Item>([alvo.id], (rascunhos) => {
      for (const rascunho of rascunhos) {
        const atuais = normalizar(
          rascunho.metadata[CHAVE_RECURSOS] as Partial<Recursos> | undefined);
        if (atuais.par >= 1) {
          rascunho.metadata[CHAVE_RECURSOS] = normalizar(
            { ...atuais, par: atuais.par - 1 });
          custo = "1 PR";
        } else if (atuais.pa >= 1) {
          rascunho.metadata[CHAVE_RECURSOS] = normalizar(
            { ...atuais, pa: atuais.pa - 1 });
          custo = "1 PA";
        }
      }
    }).catch(() => undefined);
    if (!custo) return false;
  }
  const dano = fila.contextoItem || fila.contextoCasas
    ? fila.ligados[0]
    : danoParaGrau(fila.ligados, "falha") ?? fila.ligados[0];
  const nomeAlvo = alvo.name || "Token";
  if (fila.contextoCasas) {
    await aplicarCondicaoCasas(alvo).catch(() => undefined);
  }
  if (!dano) {
    await atualizarCombate((c) => registrarLog(c,
      `${nomeAlvo} bloqueou ${fila.talentoNome} (${custo}), sem dano`,
      soMestreDoToken(alvo))).catch(() => null);
    return true;
  }
  const faces = [4, 6, 8, 10, 12].includes(dano.faces ?? 8)
    ? dano.faces ?? 8 : 8;
  const quantidade = Math.min(12, Math.max(1,
    Math.round(dano.dados ?? 1) || 1));
  const dadosDano = Array.from({ length: quantidade }, () => ({
    faces, valor: rolarDado(faces),
  }));
  const dadoBloqueio = {
    faces: fonte.bloqueioFaces, valor: rolarDado(fonte.bloqueioFaces),
  };
  const conta = danoComBloqueio(dadosDano, dadoBloqueio.valor);
  let pvAntes = 0; let pvDepois = 0;
  await OBR.scene.items.updateItems([alvo.id], (rascunhos) => {
    for (const rascunho of rascunhos) {
      const atuais = normalizar(
        rascunho.metadata[CHAVE_RECURSOS] as Partial<Recursos>);
      const aplicado = aplicarDanoPv(atuais, conta.final);
      rascunho.metadata[CHAVE_RECURSOS] = aplicado.recursos;
      pvAntes = aplicado.pvAntes; pvDepois = aplicado.pvDepois;
    }
  }).catch(() => undefined);
  void mostrarRolagemNaMesa({
    tokenId: alvo.id,
    rotulo: `🛡 ${nomeAlvo} · bloqueio (${fila.talentoNome})`
      + ` · PV ${pvAntes} → ${pvDepois}`,
    dados: [...dadosDano, dadoBloqueio],
    total: conta.final,
    resumo: `dano ${conta.danoComPiso} − bloqueio ${conta.bloqueio}`
      + ` = ${conta.final} (mínimo 1)`,
  });
  await atualizarCombate((c) => registrarLog(c,
    `${nomeAlvo} bloqueou ${fila.talentoNome} (${custo}): `
    + `dano ${quantidade}d${faces} = [${dadosDano.map((d) => d.valor).join(", ")}] `
    + `bruto ${conta.bruto} → ${conta.danoComPiso} com Piso de Dano; `
    + `bloqueio d${fonte.bloqueioFaces} = ${conta.bloqueio}; `
    + `sofreu ${conta.final} (mínimo 1) · PV ${pvAntes} → ${pvDepois}`,
    soMestreDoToken(alvo))).catch(() => null);
  return true;
}

async function escolhaDefesaMacro(escolha: string) {
  const fila = filaMacro;
  if (!fila || fila.resolvendoDefesa
      || (escolha !== "esquiva" && escolha !== "bloqueio")) return;
  if (fila.defesaIndice === fila.atual && fila.defesaAtual) return;
  fila.resolvendoDefesa = true;
  const atualEsperado = fila.atual;
  try {
    await OBR.popover.close(POPOVER_MACRO_CRITICO).catch(() => undefined);
    const [alvo] = await OBR.scene.items
      .getItems<Item>([fila.alvos[fila.atual]])
      .catch(() => [] as Item[]);
    if (filaMacro !== fila || fila.atual !== atualEsperado || !alvo) return;
    if (escolha === "esquiva") {
      fila.defesaAtual = "esquiva";
      fila.defesaIndice = fila.atual;
      await atualizarCombate((c) => registrarLog(c,
        `${alvo.name || "Token"} escolheu Esquiva contra ${fila.talentoNome}`,
        soMestreDoToken(alvo))).catch(() => null);
      await proximoAlvoMacro();
      return;
    }
    fila.defesaAtual = "bloqueio";
    fila.defesaIndice = fila.atual;
    const ok = await resolverBloqueioMacro(alvo);
    if (filaMacro !== fila || fila.atual !== atualEsperado) return;
    if (!ok) {
      fila.defesaAtual = undefined;
      fila.defesaIndice = undefined;
      await OBR.notification.show(
        "Bloqueio indisponível agora: escolha a defesa de novo.",
        "WARNING").catch(() => undefined);
      await perguntarDefesaMacro(alvo);
      return;
    }
    await avancarFilaMacro({ id: fila.id, atual: atualEsperado });
  } finally {
    fila.resolvendoDefesa = false;
  }
}

async function proximoAlvoMacro() {
  const fila = filaMacro;
  if (!fila) return;
  // Laço, não recursão: alvo apagado/sem ficha é pulado sem
  // empilhar chamadas nem travar a fila (revisão P0 11).
  while (fila.atual < fila.alvos.length) {
    if (filaMacro !== fila) return; // cena trocou/cancelou
    const alvoId = fila.alvos[fila.atual];
    const [alvo] = await OBR.scene.items.getItems<Item>([alvoId])
      .catch(() => [] as Item[]);
    const fichaAlvo = alvo ? fichaDoToken(alvo) : null;
    if (!alvo || !fichaAlvo || !recursosDoToken(alvo)) {
      fila.atual += 1;
      continue;
    }
    fila.grauAtual = null;
    fila.resolvendoTeste = false;
    fila.resolvendoCritico = false;
    if (ehAtaqueMacro(fila)
        && !(fila.defesaIndice === fila.atual && fila.defesaAtual)) {
      await perguntarDefesaMacro(alvo);
      return;
    }
    // Sem teste: efeito direto no alvo, sem rolagem de teste
    // nem registro de iniciativa (não houve teste).
    if (fila.contextoCasas?.casas.atributo === "sem-teste") {
      await aplicarCondicaoCasas(alvo).catch(() => undefined);
      const dano = fila.ligados[0];
      if (dano) await rolarDanoLigadoMacro(dano, alvo, false, true);
      fila.atual += 1;
      continue;
    }
    if (fila.contextoItem) {
      const fichaAlvoItem = fichaDoToken(alvo);
      await abrirPopupRolagem({
        tokenId: fila.origemId, tipoRolagem: "teste",
        atributo: fila.atributo, macroContexto: fila.id,
        cd: 9 + (fichaAlvoItem?.atributos.DES ?? 0),
      }, { testeMacro: true, custoJaPago: true });
      return;
    }
    await abrirPopupRolagem({
      tokenId: alvo.id, tipoRolagem: "teste",
      atributo: fila.atributo, macroContexto: fila.id,
    }, { testeMacro: true,
      custoJaPago: !!fila.contextoCasas });
    return;
  }
  if (filaMacro === fila) filaMacro = null;
}

async function resolverAlvosMacro() {
  // Claim síncrono: clique duplo em Resolver não cria duas filas.
  const selecao = selecionandoAlvos;
  selecionandoAlvos = null;
  await OBR.popover.close(POPOVER_MACRO_ALVOS).catch(() => undefined);
  if (!selecao || !selecao.alvos.length || filaMacro) return;
  const [origem] = await OBR.scene.items.getItems<Item>([selecao.origemId])
    .catch(() => [] as Item[]);
  if (!origem) {
    await OBR.notification.show(
      "O token do talento saiu da cena; teste cancelado.", "WARNING")
      .catch(() => undefined);
    return;
  }
  if (selecao.contextoCasas) {
    const ok = await prepararFilaCasas(selecao, origem);
    if (!ok) return;
  }
  if (selecao.contextoItem) {
    const ok = await prepararAtaqueItem(selecao, origem);
    if (!ok) return;
  }
  filaMacro = {
    id: `macro-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    origemId: origem.id,
    origemNome: origem.name || "Token",
    contextoCasas: selecao.contextoCasas,
    contextoItem: selecao.contextoItem,
    talentoNome: selecao.talentoNome,
    atributo: selecao.macro.atributo ?? "FOR",
    ligados: selecao.contextoItem
      ? (selecao.contextoItem.danoFaces
        ? [{ tipo: "dano" as const,
            faces: selecao.contextoItem.danoFaces,
            dados: 1, ligacao: "falha" as const }] : [])
      : selecao.contextoCasas
      ? (selecao.contextoCasas.casas.danoFaces
        ? [{ tipo: "dano" as const,
            faces: selecao.contextoCasas.casas.danoFaces,
            dados: 1, ligacao: "falha" as const }] : [])
      : danosLigadosAoTeste(selecao.macros, selecao.indice),
    alvos: [...new Set(selecao.alvos)].slice(0, 50),
    atual: 0, grauAtual: null,
    resolvendoTeste: false, resolvendoCritico: false,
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
  const faces = [4, 6, 8, 10, 12].includes(dano.faces ?? 8)
    ? dano.faces ?? 8 : 8;
  const quantidade = Math.min(12, Math.max(1,
    Math.round(dano.dados ?? 1) || 1));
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
  // Mesa + transmissão decididas em mostrarRolagemNaMesa, com
  // privacidade revalidada no estado fresco (revisão P0 6).
  void mostrarRolagemNaMesa({
    tokenId: alvo.id, rotulo, dados, total: final,
    resumo: dados.map((d) => d.valor).join(", ") + notaMax,
  });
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

/** Avança só se a fila/alvo ainda são os esperados (P0 7):
 *  conclusão duplicada não pula o próximo alvo. */
async function avancarFilaMacro(esperado?: { id: string; atual: number }) {
  const fila = filaMacro;
  if (!fila) return;
  if (esperado && (fila.id !== esperado.id
      || fila.atual !== esperado.atual)) return;
  fila.atual += 1;
  fila.grauAtual = null;
  await proximoAlvoMacro();
  // Fila de casas acabou: se o autor esgotou PA/PR no gasto,
  // o turno passa agora (destino já registrado nos testes),
  // nunca no meio da fila.
  if (filaMacro === null && (fila.contextoCasas || fila.contextoItem)) {
    await passarSeEsgotou(fila.origemId, fila.origemNome)
      .catch(() => undefined);
  }
}

/** Resultado do teste de um alvo: crítico pergunta vantagem/
 *  desvantagem ou maximizar; falha rola o dano ligado e aplica
 *  no PV do alvo; depois, próximo alvo. Trava síncrona +
 *  geração/alvo conferidos após cada espera (revisão P0 7). */
async function resultadoTesteMacro(total: number, cd: number) {
  const fila = filaMacro;
  if (!fila || fila.resolvendoTeste || fila.grauAtual) return;
  fila.resolvendoTeste = true;
  const atualEsperado = fila.atual;
  const grau = grauMacro(total, cd);
  fila.grauAtual = grau;
  const alvoId = fila.alvos[fila.atual];
  const geracao = geracaoCena;
  try {
    // Espera os dados assentarem: pergunta/dano não cobrem a rolagem.
    await new Promise((r) => setTimeout(r, DURACAO_ANIMACAO_MS + 600));
    if (filaMacro !== fila || fila.atual !== atualEsperado
        || geracao !== geracaoCena) return;
    const [alvo] = await OBR.scene.items.getItems<Item>([alvoId])
      .catch(() => [] as Item[]);
    if (filaMacro !== fila || fila.atual !== atualEsperado) return;
    if (fila.contextoCasas && alvo) {
      // Iniciativa do AUTOR: alvo falhar mantém, alvo ter
      // sucesso entrega ao acabar PA/Passar (Mestre). Em
      // aliado e alvo não-ameaça, mesma lógica.
      const sucesso = sucessoDoAutor(
        fila.contextoCasas.casas.alvoTipo, grau === "sucesso"
          || grau === "sucesso-critico");
      await atualizarCombate((c) =>
        registrarTesteTurno(c, fila.origemId, sucesso) ?? c)
        .catch(() => null);
      if (grau === "falha" || grau === "falha-critica") {
        await aplicarCondicaoCasas(alvo).catch(() => undefined);
      }
      if (filaMacro !== fila || fila.atual !== atualEsperado) return;
    }
    if (fila.contextoItem && alvo) {
      const danoItem = fila.ligados[0];
      if (danoItem && (grau === "sucesso"
          || grau === "sucesso-critico")) {
        await rolarDanoLigadoMacro(danoItem, alvo, false, true);
      }
      await avancarFilaMacro({ id: fila.id, atual: atualEsperado });
      return;
    }
    if (ehCritico(grau) && alvo) {
      await abrirBarraMacro("critico", {
        grau, nome: alvo.name || "Token",
      });
      return;
    }
    const dano = danoParaGrau(fila.ligados, grau);
    if (dano && alvo) await rolarDanoLigadoMacro(dano, alvo, false, true);
    await avancarFilaMacro({ id: fila.id, atual: atualEsperado });
  } finally {
    fila.resolvendoTeste = false;
  }
}

async function escolhaCriticoMacro(escolha: string) {
  const fila = filaMacro;
  // Claim síncrono antes de qualquer await (revisão P0 7):
  // clique duplo no crítico não aplica dano/avanço duas vezes.
  if (!fila || !fila.grauAtual || fila.resolvendoCritico) return;
  fila.resolvendoCritico = true;
  const atualEsperado = fila.atual;
  const grau = fila.grauAtual;
  try {
    await OBR.popover.close(POPOVER_MACRO_CRITICO).catch(() => undefined);
    if (escolha === "cancelar") {
      await avancarFilaMacro({ id: fila.id, atual: atualEsperado });
      return;
    }
    const alvoId = fila.alvos[fila.atual];
    const [alvo] = await OBR.scene.items.getItems<Item>([alvoId])
      .catch(() => [] as Item[]);
    if (filaMacro !== fila || fila.atual !== atualEsperado) return;
    const estado = estadoDoCritico(grau);
    if (alvo && estado && escolha === estado) {
      const quem = await quemAtual();
      // Quem marca é o dono/GM do alvo; atacante jogador não
      // escreve na ficha alheia — nesse caso só o GM/dono marca
      // e o log só registra se escreveu (revisão P1 18).
      const resultado = await editarFichaToken(alvoId, (ficha) => ficha
        ? { ficha: { ...ficha,
            vantagem: estado === "vantagem",
            desvantagem: estado === "desvantagem" } } : null, quem)
        .catch(() => ({ ok: false, truncou: false }));
      if (resultado.ok) {
        await atualizarCombate((c) => registrarLog(c,
          `${alvo.name || "Token"} marcou `
          + `${estado === "vantagem" ? "⭐ Vantagem" : "🔻 Desvantagem"} na ficha`
          + `${fila.talentoNome ? ` (${fila.talentoNome})` : ""}`,
          soMestreDoToken(alvo))).catch(() => null);
      }
    } else if (alvo && escolha === "maximizar") {
      const dano = danoParaMaximizar(fila.ligados, grau);
      if (dano) {
        await rolarDanoLigadoMacro(dano, alvo, true,
          grau === "falha-critica");
      } else {
        await atualizarCombate((c) => registrarLog(c,
          `${alvo.name || "Token"}: maximizar dano sem dano ligado ao teste`,
          soMestreDoToken(alvo))).catch(() => null);
      }
    }
    await avancarFilaMacro({ id: fila.id, atual: atualEsperado });
  } finally {
    fila.resolvendoCritico = false;
  }
}

/** Desconta o custo do Teste (0.0.12) da fonte única, com o
 *  recurso escolhido pelos saldos frescos do token: 1 PA no
 *  próprio turno; fora dele PR primeiro, depois PA. Sem
 *  nenhum não desconta nada — o popup já avisou e não rolou. */
async function consumirCustoDoTeste(
  tokenId: string, combateAntes: Combate | null,
): Promise<boolean> {
  // Recurso e saldo recalculados DENTRO da escrita, sobre o
  // estado relido (revisão P0 6/P1 15): gastar o PA em outro
  // lugar com o popup aberto não dá teste de graça, e edição
  // concorrente não é sobrescrita pela foto.
  let aplicado = false;
  await OBR.scene.items.updateItems<Item>([tokenId], (rascunhos) => {
    for (const rascunho of rascunhos) {
      const atuais = normalizar(
        rascunho.metadata[CHAVE_RECURSOS] as Partial<Recursos> | undefined);
      const recurso = combateAntes
        ? recursoCustoTeste(combateAntes, tokenId, atuais)
        : (atuais.par > 0 ? "par" : atuais.pa > 0 ? "pa" : null);
      if (!recurso) return;
      const novo = consumirCustoTeste(atuais, recurso);
      if (!novo) return;
      rascunho.metadata[CHAVE_RECURSOS] = novo;
      aplicado = true;
    }
  }).catch(() => undefined);
  return aplicado;
}

/** Passagem automática: PA e PR esgotados encerram o turno sem
 *  esperar o botão Passar. Guarda contra reentrada: o fôlego
 *  restaura PA/PR e o evento seguinte não passa de novo. */
let passandoAutomatico: string | null = null;
let filaDetectorPaPar: Promise<void> = Promise.resolve();
let paParAnterior: { tokenId: string; pa: number; par: number } | null = null;
async function passarSeEsgotou(tokenId: string, nome: string) {
  // Trava síncrona por token ANTES dos awaits (revisão P1 13):
  // chamadas concorrentes não passam o turno duas vezes.
  if (passandoAutomatico) return;
  passandoAutomatico = tokenId;
  try {
    const [token] = await OBR.scene.items.getItems<Item>([tokenId])
      .catch(() => [] as Item[]);
    const recursos = recursosDoToken(token);
    if (!recursos || recursos.pa > 0 || recursos.par > 0) return;
    const combate = await lerCombate().catch(() => null);
    if (!combate || combate.fase !== "combate"
        || combate.agindoId !== tokenId) return;
    await concluirComFolego(tokenId, undefined, nome);
    paParAnterior = null;
  } finally {
    passandoAutomatico = null;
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
/** Topo atual da roda (v0.14.6): 0 no limite superior; desce
 *  para abaixo do menu de ferramenta aberto no topo quando
 *  a ferramenta ativa abre menu ali — todas da barra lateral
 *  direita exceto Move, Pointer e Text (ver
 *  topoBandeirasParaFerramenta) — e volta sem interface lá.
 *  Grupo escolhido no preparo vai na URL para uma eventual
 *  recarga do contexto ao reposicionar não perdê-lo. */
let topoBandeirasAtual = TOPO_BANDEIRAS;
let grupoBandeirasAtual: Grupo = "aliados";
let filaReposicionarBandeiras: Promise<void> = Promise.resolve();
async function abrirBandeiras() {
  const larguraTela = await OBR.viewport.getWidth().catch(() => 1280);
  await OBR.popover.open({
    id: POPOVER_BANDEIRAS,
    url: `/Degraus-de-Dados/bandeiras.html?v=${VERSAO}`
      + `&grupo=${grupoBandeirasAtual}`,
    width: tamanhoBandeiras.largura,
    height: tamanhoBandeiras.altura,
    anchorReference: "POSITION",
    anchorPosition: { left: larguraTela / 2, top: topoBandeirasAtual },
    anchorOrigin: { horizontal: "CENTER", vertical: "TOP" },
    transformOrigin: { horizontal: "CENTER", vertical: "TOP" },
    hidePaper: true,
    disableClickAway: true,
    // v0.14.4: 0 caía no padrão de 16 do host e deixava
    // espaço morto acima da roda inteira (ver MARGEM_BANDEIRAS).
    marginThreshold: MARGEM_BANDEIRAS,
  }).catch(() => undefined);
}

/** Ferramenta ativa mudou: reposiciona a roda só se o topo
 *  muda (com menu ↔ sem menu), serializado para trocas rápidas não
 *  abrirem duas rodas nem deixarem a âncora velha. Popover não
 *  tem setPosition no SDK: reabrir o mesmo id com a nova
 *  âncora é o caminho (como as barrinhas reposicionam). */
function aoMudarFerramenta(ferramentaAtiva: string) {
  const topo = topoBandeirasParaFerramenta(ferramentaAtiva);
  if (topo === topoBandeirasAtual) return;
  topoBandeirasAtual = topo;
  filaReposicionarBandeiras = filaReposicionarBandeiras
    .then(() => abrirBandeiras())
    .catch(() => undefined);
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
        && podeComandarToken(token, quem)) {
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
    if (!podeComandarToken(token, quem)) {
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
    if (!podeComandarToken(token, quem)) {
      await mensagemBandeiras(
        "Só o dono do token ou o mestre mexe neste token.");
      return;
    }
    const soMestre = !!token && soMestreDoToken(token);
    // Destino calculado dentro da mutação, do estado relido
    // (revisão P2 29), não da foto de antes da escrita.
    const novo = await atualizarCombate((atual) => {
      if (acao === "remover") {
        return removerParticipantes(atual, [tokenId], { soMestre });
      }
      const participante = participanteDe(atual, tokenId);
      return participante
        ? moverParticipante(atual, tokenId,
            outroGrupo(participante.grupo), { soMestre })
        : null;
    });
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
    // Alvo é o tokenId do payload (revisão P2 29), não a seleção
    // atual, que pode ter mudado entre desenhar e clicar.
    const alvoId = tokenId
      || (await OBR.player.getSelection().catch(() => undefined))?.[0]
      || "";
    if (!alvoId) {
      await mensagemBandeiras("Selecione um token primeiro.");
      return;
    }
    await OBR.scene.items.updateItems<Item>([alvoId], (itens) => {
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
      ? "Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PR."
      : "Recursos removidos do token.");
  }
}

let temporizadorMesa: ReturnType<typeof setTimeout> | null = null;
let geracaoMesa = 0;
interface RolagemMesa {
  tokenId?: unknown; rotulo?: unknown; dados?: unknown; total?: unknown;
  resumo?: unknown; notacao?: unknown; cd?: unknown; detalhe?: unknown;
}
/* Notificação de resultado (0.0.7): centro superior por 5 s
 * após assentar e some; nova rolagem substitui (modal.open no
 * mesmo id) e reinicia os 5 s. O resultado persistente é o do
 * log. Privacidade revalidada aqui (revisão P0 6/9/12): dado
 * inválido/ilimitado não abre modal, Ameaça/oculto não
 * transmite, e só a rolagem vigente arma o timer de fechar. */
async function mostrarRolagemNaMesa(
  r: RolagemMesa | null, transmitir = true,
) {
  if (!r) return;
  const listaDados = validarDadosMesa(r.dados);
  if (!listaDados.length) return;
  const dados = listaDados.map((d) => `${d.faces}:${d.valor}`).join(",");
  const rotulo = typeof r.rotulo === "string" ? r.rotulo.slice(0, 200) : "";
  const total = typeof r.total === "number" && Number.isFinite(r.total)
    ? r.total
    : typeof r.total === "string" ? r.total.slice(0, 40) : null;
  const grau = typeof total === "number" && typeof r.cd === "number"
    && Number.isFinite(r.cd) ? grauResultado(total, r.cd) : null;
  const detalhe = typeof r.detalhe === "string"
    ? r.detalhe.slice(0, 500) : "";
  const minhaGeracao = ++geracaoMesa;
  if (temporizadorMesa !== null) {
    clearTimeout(temporizadorMesa);
    temporizadorMesa = null;
  }
  // Transmissão aos outros clientes só se público no estado
  // fresco; sem token (rolagem livre) é pública por definição.
  if (transmitir) {
    const tokenId = typeof r.tokenId === "string" ? r.tokenId : "";
    let publico = !tokenId;
    if (tokenId) {
      const [token] = await OBR.scene.items.getItems<Item>([tokenId])
        .catch(() => [] as Item[]);
      publico = !!token && !soMestreDoToken(token);
    }
    if (publico && minhaGeracao === geracaoMesa) {
      void OBR.broadcast.sendMessage(CANAL_ROLAGEM, {
        rotulo, dados: listaDados, total,
        resumo: typeof r.resumo === "string" ? r.resumo.slice(0, 300) : "",
        notacao: typeof r.notacao === "string" ? r.notacao.slice(0, 60) : "",
        ...(grau && typeof r.cd === "number" ? { cd: r.cd } : {}),
        ...(detalhe ? { detalhe } : {}),
      }, { destination: "REMOTE" }).catch(() => undefined);
    }
  }
  if (minhaGeracao !== geracaoMesa) return;
  try {
    await OBR.modal.open({
      id: MODAL_MESA,
      url: `/Degraus-de-Dados/mesa.html?v=${VERSAO}`
        + `&dados=${encodeURIComponent(dados)}`
        + `&rotulo=${encodeURIComponent(rotulo)}`
        + `&total=${encodeURIComponent(total ?? "")}`
        + `&detalhe=${encodeURIComponent(detalhe)}`
        + `&grau=${encodeURIComponent(grau?.rotulo ?? "")}`
        + `&cor=${encodeURIComponent(grau?.cor ?? "")}`
        + `&topo=${topoBandeirasAtual + tamanhoBandeiras.altura + 4}`,
      fullScreen: true,
      hideBackdrop: true,
      hidePaper: true,
      disablePointerEvents: true,
    });
    if (minhaGeracao !== geracaoMesa) return;
    // Fecha 5 s depois de assentar: mesma semente determinística
    // da mesa, então a duração da trajetória é a mesma aqui.
    const sementeBase = [...`${rotulo}|${total ?? ""}|${grau?.rotulo ?? ""}`]
      .reduce((soma, c) => (Math.imul(soma, 31) + c.charCodeAt(0)) >>> 0, 7);
    const duracaoRolagem = Math.max(...listaDados.map((d, i) =>
      trajetoriaDado(d.faces, d.valor, sementeBase + i * 104729).duracaoMs));
    temporizadorMesa = setTimeout(() => {
      if (minhaGeracao !== geracaoMesa) return;
      temporizadorMesa = null;
      void OBR.modal.close(MODAL_MESA).catch(() => undefined);
    }, duracaoRolagem + 250 + DURACAO_NOTIFICACAO_MS);
  } catch (erro) {
    // Modal nunca fica preso tela-cheia (revisão P0 9).
    console.error("Degraus: rolagem na mesa falhou", erro);
    if (minhaGeracao === geracaoMesa) {
      await OBR.modal.close(MODAL_MESA).catch(() => undefined);
    }
  }
}

/* Duração pelo turno do dono do talento (Mestre): início do
 * próximo turno notifica o dono e expira; sustentado pergunta
 * no início do turno dele e consome o PM acrescentado nas
 * casas. Sem polling: só na transição de agindo. Quem escreve
 * é o cliente do mestre; decisão do jogador dono viaja por
 * broadcast e o mestre valida dono pela conexão. */
interface ItemSustentacao {
  autorId: string; alvoId: string; alvoNome: string;
  condicaoId: string; condicaoNome: string; fonte: string;
  custo: number; revisao: number;
}
let filaSustentacao: ItemSustentacao[] = [];
const sustentacoesPerguntadas = new Set<string>();

async function abrirPerguntaSustentacao() {
  const item = filaSustentacao[0];
  if (!item) {
    await OBR.popover.close(POPOVER_MACRO_CRITICO).catch(() => undefined);
    return;
  }
  const alturaTela = await OBR.viewport.getHeight().catch(() => 800);
  const busca = new URLSearchParams({
    modo: "sustentar", nome: item.fonte, condicao: item.condicaoNome,
    alvo: item.alvoNome, custo: String(item.custo),
  });
  await fecharPainelInterno().catch(() => undefined);
  await OBR.popover.open({
    id: POPOVER_MACRO_CRITICO,
    url: `/Degraus-de-Dados/balao.html?v=${VERSAO}&${busca}`,
    width: LARGURA_BALAO, height: ALTURA_BALAO,
    anchorReference: "POSITION",
    anchorPosition: { left: 12, top: alturaTela - FOLGA_INFERIOR_LOG },
    anchorOrigin: { horizontal: "LEFT", vertical: "BOTTOM" },
    transformOrigin: { horizontal: "LEFT", vertical: "BOTTOM" },
    hidePaper: true, disableClickAway: true, marginThreshold: 0,
  }).catch(() => undefined);
}

/** Aplica a decisão (só cliente do mestre escreve). */
async function aplicarDecisaoSustentacao(
  item: ItemSustentacao, sustentar: boolean,
) {
  const quem = await quemAtual().catch(() => null);
  if (!quem || quem.papel !== "GM") return;
  const [autor, alvo] = await OBR.scene.items
    .getItems<Item>([item.autorId, item.alvoId])
    .catch(() => [] as Item[]);
  if (!autor || !alvo) return;
  const fichaAlvo = fichaDoToken(alvo);
  const condicao = fichaAlvo?.condicoes.find(
    (c) => c.id === item.condicaoId);
  if (!condicao || condicao.duracao !== "sustentado") return;
  let sustentou = false;
  if (sustentar) {
    await OBR.scene.items.updateItems<Item>([autor.id], (rascunhos) => {
      for (const rascunho of rascunhos) {
        const atuais = normalizar(
          rascunho.metadata[CHAVE_RECURSOS] as Partial<Recursos> | undefined);
        if (atuais.pm < item.custo) return;
        rascunho.metadata[CHAVE_RECURSOS] = normalizar(
          { ...atuais, pm: atuais.pm - item.custo });
        sustentou = true;
      }
    }).catch(() => undefined);
  }
  await OBR.scene.items.updateItems<Item>([alvo.id], (rascunhos) => {
    for (const rascunho of rascunhos) {
      const atual = normalizarFicha(rascunho.metadata[CHAVE_FICHA]);
      if (!atual) return;
      rascunho.metadata[CHAVE_FICHA] = compactarFicha({
        ...atual,
        condicoes: (atual.condicoes ?? []).flatMap((c) =>
          c.id !== item.condicaoId ? [c]
            : sustentou
              ? [{ ...c, ultimaSustentacaoRevisao: item.revisao }]
              : []),
      });
    }
  }).catch(() => undefined);
  await atualizarCombate((c) => registrarLog(c,
    sustentou
      ? `${autor.name || "Token"} sustentou ${item.fonte} `
        + `(${item.condicaoNome} em ${item.alvoNome}): ${item.custo} PM`
      : `${item.fonte} encerrou: ${item.condicaoNome} `
        + `saiu de ${item.alvoNome}`
        + `${sustentar ? " (sem PM para sustentar)" : ""}`,
    soMestreDoToken(alvo) || soMestreDoToken(autor))).catch(() => null);
}

async function aplicarDecisaoSustentacaoRemota(
  conexaoId: string, autorId: string, alvoId: string,
  condicaoId: string, revisao: number, sustentar: boolean,
) {
  const quem = await quemAtual().catch(() => null);
  if (!quem || quem.papel !== "GM") return;
  const [autor, alvo] = await OBR.scene.items
    .getItems<Item>([autorId, alvoId]).catch(() => [] as Item[]);
  if (!autor || !alvo) return;
  // Quem decidiu precisa ser o dono atribuído do autor.
  const jogadores = await OBR.party.getPlayers().catch(() => []);
  const decisor = jogadores.find((j) => j.connectionId === conexaoId);
  if (!decisor || donoIdDoToken(autor) !== decisor.id) return;
  const condicao = fichaDoToken(alvo)?.condicoes.find(
    (c) => c.id === condicaoId);
  if (!condicao) return;
  await aplicarDecisaoSustentacao({
    autorId, alvoId, alvoNome: alvo.name || "Token", condicaoId,
    condicaoNome: condicao.nome, fonte: condicao.fonte,
    custo: condicao.sustentacaoPm ?? 0, revisao,
  }, sustentar);
}

async function escolhaSustentacao(sustentar: boolean) {
  const item = filaSustentacao.shift();
  if (!item) return;
  const quem = await quemAtual().catch(() => null);
  if (quem?.papel === "GM") {
    await aplicarDecisaoSustentacao(item, sustentar);
  } else {
    await OBR.broadcast.sendMessage(CANAL_ROLAGEM, {
      tipo: "sustentacao-decisao", autorId: item.autorId,
      alvoId: item.alvoId, condicaoId: item.condicaoId,
      revisao: item.revisao, sustentar,
    }, { destination: "REMOTE" }).catch(() => undefined);
  }
  await abrirPerguntaSustentacao();
}

async function processarCondicoesInicioTurno(combate: Combate) {
  const agindoId = combate.agindoId!;
  const quem = await quemAtual().catch(() => null);
  if (!quem) return;
  const todos = await OBR.scene.items.getItems<Item>()
    .catch(() => [] as Item[]);
  const autor = todos.find((i) => i.id === agindoId);
  if (!autor) return;
  const donoAutor = donoIdDoToken(autor);
  const souDono = donoAutor
    ? donoAutor === quem.id
    : quem.papel === "GM";
  const expiradas: { alvo: Item; nome: string; fonte: string }[] = [];
  for (const alvo of todos) {
    const ficha = fichaDoToken(alvo);
    if (!ficha?.condicoes?.length) continue;
    for (const c of ficha.condicoes) {
      const donoTurno = c.autorId || alvo.id;
      if (donoTurno !== agindoId) continue;
      if (condicaoExpirou(c, combate.rodada, agindoId, alvo.id)) {
        expiradas.push({ alvo, nome: c.nome, fonte: c.fonte });
        if (souDono) {
          await OBR.notification.show(
            `${c.fonte}: ${c.nome} em ${alvo.name || "Token"} `
            + "expirou no início do seu turno.", "INFO")
            .catch(() => undefined);
        }
      } else if (c.duracao === "sustentado"
          && c.aplicadaRevisao !== combate.revisao
          && c.ultimaSustentacaoRevisao !== combate.revisao) {
        const chave = `${combate.revisao}:${c.id}`;
        if (souDono && !sustentacoesPerguntadas.has(chave)) {
          sustentacoesPerguntadas.add(chave);
          filaSustentacao.push({
            autorId: agindoId, alvoId: alvo.id,
            alvoNome: alvo.name || "Token", condicaoId: c.id,
            condicaoNome: c.nome, fonte: c.fonte,
            custo: c.sustentacaoPm ?? 0, revisao: combate.revisao,
          });
        }
      }
    }
  }
  if (filaSustentacao.length) void abrirPerguntaSustentacao();
  if (!expiradas.length || quem.papel !== "GM") return;
  const alvosIds = [...new Set(expiradas.map((e) => e.alvo.id))];
  await OBR.scene.items.updateItems<Item>(alvosIds, (rascunhos) => {
    for (const rascunho of rascunhos) {
      const atual = normalizarFicha(rascunho.metadata[CHAVE_FICHA]);
      if (!atual) return;
      rascunho.metadata[CHAVE_FICHA] = compactarFicha({
        ...atual,
        condicoes: (atual.condicoes ?? []).filter((c) =>
          !condicaoExpirou(c, combate.rodada, agindoId, rascunho.id)),
      });
    }
  }).catch(() => undefined);
  for (const e of expiradas) {
    await atualizarCombate((comb) => registrarLog(comb,
      `${e.alvo.name || "Token"}: condição ${e.nome} expirou `
      + `(início do turno de ${autor.name || "Token"})`,
      soMestreDoToken(e.alvo))).catch(() => null);
  }
}

let ultimaRodada: number | null = null;
/** Último agindo conferido para expiração de condições. */
let ultimoAgindoCondicoes: string | null = null;
let ultimaRevisaoCombate = -1;
/** Último texto de selo aplicado (v0.11.2): setBadgeText só
 *  quando o texto muda — escrita só-de-log não chama o SDK. */
let ultimoSeloFundo: string | undefined | null = null;
/** Última impressão de indicação/participantes (v0.11.2). */
let ultimaImpressaoIndicacao: string | null = null;
async function aoMudarCombate(combate: Combate, doEvento = false) {
  if (!decidirRevisao(combate.revisao, ultimaRevisaoCombate, doEvento)) return;
  ultimaRevisaoCombate = doEvento
    ? combate.revisao
    : Math.max(ultimaRevisaoCombate, combate.revisao);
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
  // Duração pelo turno do dono do talento: notifica/expira e
  // pergunta sustentação na transição de agindo, sem polling.
  if (combate.fase === "combate" && combate.agindoId
      && combate.agindoId !== ultimoAgindoCondicoes) {
    ultimoAgindoCondicoes = combate.agindoId;
    void processarCondicoesInicioTurno(combate)
      .catch((erro) => console.error(
        "Degraus: condições de início de turno falharam", erro));
  }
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

/** Última impressão de itens (módulo, para o reset de cena). */
let ultimaImpressaoItensFundo = "";
/** Conexão própria: CANAL_UI é local; mensagem de outro cliente
 *  nesse canal é ignorada (revisão P1 20). */
let minhaConexaoId: string | null = null;
/** Resultados de popup já processados (idempotência, P0 7). */
const resultadosProcessados = new Set<string>();

/**
 * Reset único de cena (revisão P0 8): trocar de cena no meio de
 * escolher alvos/macro/balão não sequestra a seleção nem deixa
 * barrinha/foco/painel mortos — fecha popovers/modal, zera o
 * estado transitório e sobe a geração conferida após esperas.
 */
function resetarEstadoCena() {
  geracaoCena += 1;
  selecionandoAlvos = null;
  filaMacro = null;
  filaSustentacao = [];
  balaoAtual = null;
  macrosPmExecutando.clear();
  resultadosProcessados.clear();
  cancelarConfirmacaoRiqueza();
  if (temporizadorMesa !== null) {
    clearTimeout(temporizadorMesa);
    temporizadorMesa = null;
  }
  geracaoMesa += 1;
  camada = camadaInicial();
  // Fecha o painel (e a ação) ANTES de esquecer o id (v0.13.5):
  // zerar sem fechar deixava o popover órfão aberto no tamanho
  // da guia anterior, com outro painel abrindo por cima.
  for (const id of idsPainelAbertos) {
    void OBR.popover.close(id).catch(() => undefined);
  }
  if (idPainelAtual && !idsPainelAbertos.has(idPainelAtual)) {
    void OBR.popover.close(idPainelAtual).catch(() => undefined);
  }
  idsPainelAbertos.clear();
  void OBR.action.close().catch(() => undefined);
  sequenciaPainel += 1; // aviso de altura do painel antigo não vale
  idPainelAtual = null;
  aberturaPainelEm = null;
  ultimoSinalPainelEm = null;
  fechamentoNativoPainelEm = null;
  pararVerificadorSilencioPainel();
  painelTokenFicha = null;
  tokenEditorAtual = null;
  posicaoEditorAtual = null;
  ultimaSelecao = "";
  selecaoPendenteUI = undefined;
  focoLocal = null;
  focoRecemLimpo = null;
  ultimaTransicaoPainelEm = null;
  ultimaChaveSincroniaFoco = null;
  paParAnterior = null;
  passandoAutomatico = null;
  ultimaRodada = null;
  ultimaRevisaoCombate = -1;
  ultimoSeloFundo = null;
  ultimaImpressaoIndicacao = null;
  ultimaImpressaoItensFundo = "";
  cacheLimitesToken.clear();
  cacheImpressaoFundo.limpar();
  tentadosApagarAntigos.clear();
  for (const id of [POPOVER_BALAO, POPOVER_MACRO_ALVOS,
    POPOVER_MACRO_CRITICO, ...POPOVERS_EDITOR]) {
    void OBR.popover.close(id).catch(() => undefined);
  }
  void OBR.modal.close(MODAL_MESA).catch(() => undefined);
  void OBR.modal.close(MODAL_POPUP_ROLAGEM).catch(() => undefined);
}

let fundoIniciado = false;
OBR.onReady(() => {
  // Host redisparar onReady não duplica listeners (revisão P2 32).
  if (fundoIniciado) return;
  fundoIniciado = true;
  exporContadoresConsole();
  void OBR.player.getConnectionId()
    .then((id) => { minhaConexaoId = id; })
    .catch(() => undefined);
  // Listeners PRIMEIRO (revisão P0 10): nada de await sequencial
  // antes de registrar — uma rejeição não mata o plugin em
  // silêncio. Log/bandeiras/reconciliação vão em paralelo.
  void abrirLogFlutuante().catch(() => undefined);
  // Ferramenta ativa manda no topo da roda (v0.14.2): listener
  // registrado já, e a primeira abertura já nasce no topo certo
  // para a ferramenta que estiver ativa ao entrar.
  OBR.tool.onToolChange((id) => aoMudarFerramenta(id));
  void OBR.tool.getActiveTool()
    .then((id) => { topoBandeirasAtual = topoBandeirasParaFerramenta(id); })
    .catch(() => undefined)
    .then(() => abrirBandeiras())
    .catch(() => undefined);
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
        typeof dados.titulo === "string" ? dados.titulo.slice(0, 200) : "",
        typeof dados.texto === "string" ? dados.texto.slice(0, 1200) : "",
        true, false,
        typeof (dados as { talentoId?: unknown }).talentoId === "string"
          ? (dados as { talentoId: string }).talentoId.slice(0, 200) : "");
      return;
    }
    if (dados?.tipo === "sustentacao-decisao") {
      const d = evento.data as {
        autorId?: unknown; alvoId?: unknown; condicaoId?: unknown;
        revisao?: unknown; sustentar?: unknown;
      };
      if (typeof d.autorId === "string" && typeof d.alvoId === "string"
          && typeof d.condicaoId === "string") {
        void aplicarDecisaoSustentacaoRemota(
          evento.connectionId, d.autorId, d.alvoId, d.condicaoId,
          Number(d.revisao) || -1, d.sustentar === true)
          .catch((erro) => console.error(
            "Degraus: decisão de sustentação falhou", erro));
      }
      return;
    }
    if (dados?.tipo === "balao-fechar") {
      void fecharBalaoTalento(true,
        typeof dados.tokenId === "string" ? dados.tokenId : undefined);
      return;
    }
    // Rolagem de outro cliente: só mostra, não retransmite.
    void mostrarRolagemNaMesa(evento.data as RolagemMesa | null, false);
  });
  // v0.13.9: menu de contexto do token removido por decisão do
  // Mestre — tudo obsoleto. Iniciativa/Passar/opções vivem na roda
  // de bandeiras, ficha no painel (segue o token selecionado) e
  // recursos nas barrinhas ao selecionar.
  let ultimoPapelJogador: string | null = null;
  OBR.player.onChange((jogador) => {
    // Papel mudou (GM <-> jogador): quem pode comandar muda sem
    // seleção/indicação mudarem — a próxima sincronia não pode pular.
    if (jogador.role !== ultimoPapelJogador) {
      ultimoPapelJogador = jogador.role;
      papelJogadorCache = jogador.role === "GM" ? "GM" : "PLAYER";
      idJogadorCache = jogador.id;
      ultimaChaveSincroniaFoco = null;
      // v0.12.0: visibilidade dos indicadores locais é por
      // papel; virar GM/jogador redesenha o conjunto local.
      reconciliar();
    }
    if (selecionandoAlvos) {
      // Escolhendo alvos do teste: clique nos tokens só monta a
      // lista — não abre barrinhas nem mexe no foco da iniciativa.
      const selecao = jogador.selection ?? [];
      if (ignorarDesselecaoMacro && selecao.length === 0) {
        ignorarDesselecaoMacro = false;
        return;
      }
      const escolhendo = selecionandoAlvos;
      void (async () => {
        const itens = selecao.length
          ? await OBR.scene.items.getItems<Item>(selecao)
            .catch(() => [] as Item[]) : [];
        if (selecionandoAlvos !== escolhendo) return;
        let candidatos = itens
          .filter((i) => i.layer === "CHARACTER" && i.metadata[CHAVE_FICHA]);
        // Alcance impede já na escolha (Mestre): token além do
        // limite não entra como alvo; resolver reconfere.
        const casas = escolhendo.contextoCasas?.casas;
        if (casas && casas.alvoTipo !== "si" && candidatos.length) {
          const [origem] = await OBR.scene.items
            .getItems<Item>([escolhendo.origemId])
            .catch(() => [] as Item[]);
          const dpi = await OBR.scene.grid.getDpi().catch(() => 0);
          if (selecionandoAlvos !== escolhendo) return;
          if (origem) {
            const fora = candidatos.filter((i) => !dentroDoAlcance(
              casas.alcance,
              distanciaQuadrados(origem.position, i.position, dpi)));
            if (fora.length) {
              candidatos = candidatos.filter((i) => !fora.includes(i));
              await OBR.notification.show(
                `${fora.map((i) => i.name || "Alvo").join(", ")} fora do `
                + `alcance ${rotuloAlcance(casas.alcance)}.`, "WARNING")
                .catch(() => undefined);
            }
          }
        }
        if (selecionandoAlvos !== escolhendo) return;
        // Aliados mesmo lado / ameaças / item: clique inválido
        // não entra; número determina quantos (teto na escolha).
        const limite = escolhendo.contextoCasas
          ? escolhendo.contextoCasas.casas.alvoNumero
          : escolhendo.contextoItem ? 1 : 50;
        if (escolhendo.contextoCasas || escolhendo.contextoItem) {
          const [origemSel] = await OBR.scene.items
            .getItems<Item>([escolhendo.origemId])
            .catch(() => [] as Item[]);
          if (selecionandoAlvos !== escolhendo) return;
          const fichaOrigemSel = origemSel
            ? fichaDoToken(origemSel) : null;
          const validos = candidatos.filter((i) => {
            if (i.id === escolhendo.origemId) return false;
            const fichaI = fichaDoToken(i);
            if (!fichaI) return false;
            const tipoAlvo = escolhendo.contextoCasas?.casas.alvoTipo;
            if (tipoAlvo === "aliados") {
              return !!fichaOrigemSel
                && fichaI.tipo === fichaOrigemSel.tipo;
            }
            if (tipoAlvo === "ameacas") return fichaI.tipo === "ameaca";
            return true;
          });
          if (validos.length !== candidatos.length) {
            await OBR.notification.show(
              escolhendo.contextoCasas?.casas.alvoTipo === "aliados"
                ? "Aliados: clique em tokens do mesmo lado."
                : "Alvo inválido para este macro.", "WARNING")
              .catch(() => undefined);
          }
          candidatos = validos;
          if (escolhendo.contextoItem && candidatos.length) {
            const dpiItem = await OBR.scene.grid.getDpi().catch(() => 0);
            if (origemSel) {
              const foraItem = candidatos.filter((i) => !dentroDoAlcance(
                escolhendo.contextoItem!.alcance,
                distanciaQuadrados(
                  origemSel.position, i.position, dpiItem)));
              if (foraItem.length) {
                candidatos = candidatos.filter(
                  (i) => !foraItem.includes(i));
                await OBR.notification.show(
                  `${foraItem.map((i) => i.name || "Alvo").join(", ")} `
                  + `fora do alcance ${rotuloAlcance(
                    escolhendo.contextoItem.alcance)}.`, "WARNING")
                  .catch(() => undefined);
              }
            }
          }
        }
        // Alvo clicado não permanece selecionado (Mestre,
        // captura): acumula por clique (clicar de novo tira) e
        // desseleciona na mesa; a lista vive na barra, não na
        // seleção nativa. Shift segue valendo num clique só.
        const alvos = [...escolhendo.alvos];
        for (const candidato of candidatos) {
          const pos = alvos.indexOf(candidato.id);
          if (pos >= 0 && candidatos.length === 1) alvos.splice(pos, 1);
          else if (pos < 0 && alvos.length < limite) alvos.push(candidato.id);
        }
        escolhendo.alvos = alvos;
        if (selecao.length) {
          ignorarDesselecaoMacro = true;
          await OBR.player.deselect(selecao).catch(() => undefined);
          // Se o evento da desseleção não vier (já estava vazio
          // no host), a trava não fica armada para o próximo clique.
          setTimeout(() => { ignorarDesselecaoMacro = false; }, 600);
        }
        await atualizarBarraAlvos();
      })().catch(() => undefined);
      return;
    }
    enfileirarSelecao(jogador.selection);
  });
  void reconciliar();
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
    // Passagem automática (0.0.8): PA e PR do agindo esgotaram
    // agora (transição) = turno passa sem botão. Só o cliente do
    // dono/mestre conclui; os demais só observam a transição.
    // Balão/barra cujo token apagou não fica flutuando (P0 11).
    if (balaoAtual && !itens.some((i) => i.id === balaoAtual!.tokenId)) {
      void fecharBalaoTalento();
    }
    if (filaMacro?.grauAtual
        && !itens.some((i) => i.id === filaMacro!.alvos[filaMacro!.atual])) {
      void OBR.popover.close(POPOVER_MACRO_CRITICO)
        .catch(() => undefined);
    }
    // Detector serializado (revisão P1 13): eventos concorrentes
    // não mutam paParAnterior fora de ordem.
    const itensDetector = itens;
    filaDetectorPaPar = filaDetectorPaPar.then(async () => {
      const combate = await lerCombate().catch(() => null);
      const agindoId = combate?.fase === "combate" ? combate.agindoId : null;
      if (!agindoId) { paParAnterior = null; return; }
      const token = itensDetector.find(
        (i) => i.id === agindoId) as Item | undefined;
      if (!token?.metadata[CHAVE_RECURSOS]) return;
      const recursos = normalizar(
        token.metadata[CHAVE_RECURSOS] as Partial<Recursos>);
      const antes = paParAnterior?.tokenId === agindoId
        ? paParAnterior : null;
      paParAnterior = { tokenId: agindoId, pa: recursos.pa, par: recursos.par };
      // Fila de casas OU de item em curso: o gasto do autor
      // (segundo ataque zera PA/PR) não passa o turno no meio
      // da resolução — só ao fim da fila (avancarFilaMacro).
      const emFilaMacro = (filaMacro?.contextoCasas
        || filaMacro?.contextoItem)
        && filaMacro.origemId === agindoId;
      if (antes && esgotouPaPar(antes, recursos) && !emFilaMacro
          && podeComandarToken(token, await quemAtual())) {
        await passarSeEsgotou(agindoId, token.name || "Token");
      }
    }).catch(() => undefined);
    contar("eventos-itens");
    const impressao = medir("impressao-itens", () =>
      cacheImpressaoFundo.impressao(
        itens as unknown as Record<string, unknown>[], CHAVE_INDICADOR));
    if (impressao === ultimaImpressaoItensFundo) return;
    ultimaImpressaoItensFundo = impressao;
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
    void aoMudarCombate(
      normalizarCombate(metadados[CHAVE_INICIATIVA]), true);
  });
  OBR.action.onOpenChange((aberto) => {
    if (!aberto) return;
    // Decisão NA HORA do evento, com os tempos de recebimento:
    // decidir depois da fila de UI e do action.close() atrasava
    // o "agora" e fazia a janela do mesmo clique engolir a
    // reabertura logo após fechar clicando fora (v0.16.1).
    // Sem sinal ainda (iframe nascendo), a abertura faz as
    // vezes do último sinal para o fantasma não comer o clique.
    const decisao = decidirCliqueIconePainel(
      camada.painelAberto,
      ultimoSinalPainelEm ?? aberturaPainelEm,
      fechamentoNativoPainelEm, Date.now());
    // Abrir o menu com zoom sobre token selecionado: fechar o popover
    // da ação e abrir o nosso por último, na fila, depois de qualquer
    // abertura de barrinhas já enfileirada — painel na frente.
    enfileirarUI(async () => {
      await OBR.action.close().catch(() => undefined);
      if (decisao === "fechar") await fecharPainelInterno();
      else { await abrirPainelInterno(); await aoMudarPainel(true); }
    }).catch(() => undefined);
  });
  OBR.broadcast.onMessage(CANAL_UI, (evento) => {
    // CANAL_UI é local por desenho (revisão P1 20): aviso de
    // outro cliente nesse canal não comanda este fundo.
    if (minhaConexaoId && evento.connectionId
        && evento.connectionId !== minhaConexaoId) return;
    const tipo = (evento.data as { tipo?: string } | null)?.tipo;
    // Editor carregou: nada a fazer — levantar o painel aqui
    // cobria o menu nativo do token (bug v0.14.2).
    if (tipo === "editor-pronto") return;
    // Fechar clicando fora (v0.14.2): sinal de vida e aviso de
    // morte do painel sincronizam o estado que o host fechou
    // sem avisar o SDK. Aviso de instância antiga é ignorado;
    // o carimbo é o do recebimento (janela do mesmo clique).
    if (tipo === "painel-vivo") {
      const instancia = Number(
        (evento.data as { instancia?: unknown } | null)?.instancia);
      if (camada.painelAberto && instancia === sequenciaPainel) {
        ultimoSinalPainelEm = Date.now();
      }
      return;
    }
    if (tipo === "painel-fechou-nativo") {
      const instancia = Number(
        (evento.data as { instancia?: unknown } | null)?.instancia);
      if (Number.isFinite(instancia)) {
        // Carimba o recebimento já aqui: é este instante que a
        // janela do mesmo clique compara com o clique no ícone.
        void sincronizarFechamentoNativoPainel(instancia, Date.now());
      }
      return;
    }
    if (tipo === "abrir-popup-rolagem") {
      void abrirPopupRolagem(evento.data as PedidoPopup);
      return;
    }
    if (tipo === "popup-rolagem-cancelar") {
      cancelarConfirmacaoRiqueza();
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
        resultadoId?: unknown; tokenId?: unknown; entrada?: unknown;
        tipoRolagem?: unknown; testeTotal?: unknown; testeCd?: unknown;
        macroContexto?: unknown;
        riquezaConfirmar?: { categoria?: unknown; dadoFinal?: unknown;
          categoriaFinal?: unknown; texto?: unknown } | null;
      } | null;
      // Idempotência (revisão P0 7): resultado repetido não
      // registra teste/custo/log duas vezes.
      const resultadoId = typeof dados?.resultadoId === "string"
        ? dados.resultadoId.slice(0, 120) : "";
      if (resultadoId) {
        if (resultadosProcessados.has(resultadoId)) return;
        resultadosProcessados.add(resultadoId);
        if (resultadosProcessados.size > 100) {
          const antigo = resultadosProcessados.values().next().value;
          if (antigo) resultadosProcessados.delete(antigo);
        }
      }
      const tokenId = typeof dados?.tokenId === "string"
        ? dados.tokenId : "";
      const entradaBruta = typeof dados?.entrada === "string"
        ? dados.entrada.slice(0, 600) : "";
      // Prefixo [mestre] injetado não vira verdade: privacidade
      // é derivada do token fresco, aqui no fundo (P0 6).
      const entrada = entradaBruta.replace(/^\[mestre\]\s*/i, "");
      void (async () => {
        const geracao = geracaoCena;
        // Rolagem livre (guia Dados): só log público genérico —
        // sem teste, custo, passagem ou Riqueza fabricáveis.
        if (!tokenId) {
          if (entrada) {
            await atualizarCombate((c) => registrarLog(c, entrada, false))
              .catch(() => null);
          }
          return;
        }
        const [token] = await OBR.scene.items.getItems<Item>([tokenId])
          .catch(() => [] as Item[]);
        if (!token || geracao !== geracaoCena) return;
        const contexto = typeof dados?.macroContexto === "string"
          ? dados.macroContexto : "";
        const ehAlvoMacro = !!contexto && filaMacro?.id === contexto
          && (filaMacro.alvos[filaMacro.atual] === tokenId
            || (!!filaMacro.contextoItem
              && filaMacro.origemId === tokenId));
        const quem = await quemAtual();
        const autorizado = ehAlvoMacro || podeAcessarFicha(
          token, donoIdDoToken(token), quem, tipoFichaCru(token));
        if (!autorizado) return;
        const soMestre = soMestreDoToken(token);
        const nome = token.name || "Token";
        // Só Teste conta para a iniciativa; sucesso derivado de
        // total/CD conferidos, não do claim do popup (P0 6).
        const total = Number(dados?.testeTotal);
        const cd = Number(dados?.testeCd);
        const conta = dados?.tipoRolagem === "teste"
          && Number.isFinite(total) && Number.isFinite(cd)
          && cd >= 0 && cd <= 99;
        const ehCasas = ehAlvoMacro && !!filaMacro?.contextoCasas;
        const ehItem = ehAlvoMacro && !!filaMacro?.contextoItem;
        let custoAplicado = true;
        if (conta && !ehCasas && !ehItem) {
          const combateAntes = await lerCombate().catch(() => null);
          custoAplicado = await consumirCustoDoTeste(tokenId, combateAntes)
            .catch(() => false);
        }
        if (geracao !== geracaoCena) return;
        await atualizarCombate((c) => {
          const comTeste = conta && custoAplicado && !ehCasas
            ? registrarTesteTurno(c, tokenId, total >= cd) ?? c : c;
          // Item: PA já gasto no ataque; teste conta p/ iniciativa.
          return entrada
            ? registrarLog(comTeste, entrada, soMestre) : comTeste;
        }).catch(() => null);
        // Riqueza: confirmação só com valores válidos e ficha
        // acessível; timer com geração (revisão P1 18/25).
        const confirmar = dados?.riquezaConfirmar;
        const categoria = Number(confirmar?.categoria);
        const dadoFinal = Number(confirmar?.dadoFinal);
        const categoriaFinal = Number(confirmar?.categoriaFinal);
        if (confirmar && typeof confirmar.texto === "string"
            && !ehAlvoMacro
            && Number.isInteger(categoria) && categoria >= 1
            && categoria <= 5
            && [0, 4, 6, 8, 10].includes(dadoFinal)
            && (categoriaFinal === categoria
              || categoriaFinal === categoria - 1)) {
          cancelarConfirmacaoRiqueza();
          const minhaGeracao = ++geracaoRiqueza;
          const params = new URLSearchParams({
            token: tokenId, nome, tipo: "riqueza",
            "confirmacao-riqueza": "1",
            "categoria-riqueza": String(categoria),
            "dado-final": String(dadoFinal),
            "categoria-final": String(categoriaFinal),
            "resultado-riqueza": confirmar.texto.slice(0, 300),
            "riqueza-mudou": "1",
          });
          temporizadorRiqueza = setTimeout(() => {
            temporizadorRiqueza = null;
            if (minhaGeracao !== geracaoRiqueza
                || geracao !== geracaoCena) return;
            void OBR.modal.open({
              id: MODAL_POPUP_ROLAGEM,
              url: `/Degraus-de-Dados/rolagem.html?v=${VERSAO}&${params}`,
              fullScreen: true, hideBackdrop: true, hidePaper: true,
            }).catch(() => undefined);
          }, DURACAO_ANIMACAO_MS + 600);
        }
        if (conta && custoAplicado && !ehCasas && !ehItem) {
          await passarSeEsgotou(tokenId, nome).catch(() => undefined);
        }
        // Fila de macro avança mesmo se log/custo falharam (P1 25).
        if (ehAlvoMacro && conta) {
          await resultadoTesteMacro(total, cd)
            .catch((erro) => console.error(
              "Degraus: teste de macro não resolveu", erro));
        }
      })().catch((erro) => console.error(
        "Degraus: resultado de rolagem falhou", erro));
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
        const dadoFinal = Number(dados.dadoFinal);
        const categoriaFinal = Number(dados.categoriaFinal);
        // Valores validados contra a ficha (revisão P1 21):
        // categoria 1–5, dado final válido, queda de no máximo 1.
        if (!Number.isInteger(categoria) || categoria < 1
            || categoria > 5
            || ![0, 4, 6, 8, 10].includes(dadoFinal)
            || (categoriaFinal !== categoria
              && categoriaFinal !== categoria - 1)) return;
        void (async () => {
          const quem = await quemAtual();
          await editarFichaToken(tokenId, (ficha) => {
            if (!ficha || ficha.riquezas[categoria] === "—") return null;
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
        { largura?: unknown; altura?: unknown; grupo?: unknown } | null;
      if (dados?.grupo === "aliados" || dados?.grupo === "ameacas") {
        grupoBandeirasAtual = dados.grupo;
      }
      const largura = Math.round(Number(dados?.largura));
      const altura = Math.round(Number(dados?.altura));
      if (Number.isFinite(largura) && Number.isFinite(altura)
          && largura > 0 && altura > 0
          && (largura !== tamanhoBandeiras.largura
            || altura !== tamanhoBandeiras.altura)) {
        const alturaAnterior = tamanhoBandeiras.altura;
        tamanhoBandeiras = { largura, altura };
        if (altura !== alturaAnterior) {
          // Altura mudou (vazio ↔ preparo ↔ combate, colapsar
          // não muda altura): reabrir ancorado no limite
          // superior, serializado com a descida por ferramenta.
          // Só setHeight deixava espaço morto acima da roda —
          // encolhendo (v0.14.3) e crescendo, quando as
          // bandeiras entram no preparo (captura do Mestre na
          // v0.14.3). Reabrir nasce encostado no topo em
          // qualquer estado; grupo vai na URL e recolhido na
          // sessão, então nada se perde na recarga.
          filaReposicionarBandeiras = filaReposicionarBandeiras
            .then(() => abrirBandeiras())
            .catch(() => undefined);
        } else {
          // Só largura: mesmo popover, sem recarregar o
          // contexto nem piscar as bandeiras.
          void OBR.popover.setWidth(POPOVER_BANDEIRAS, largura)
            .catch(() => abrirBandeiras());
        }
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
    if (tipo === "talento-usar") {
      const dados = evento.data as {
        tokenId?: unknown; talentoId?: unknown;
      } | null;
      if (typeof dados?.tokenId === "string"
          && typeof dados?.talentoId === "string") {
        void usarTalento(dados.tokenId, dados.talentoId)
          .catch((erro) => console.error(
            "Degraus: talento não usou", erro));
      }
      return;
    }
    if (tipo === "item-macro-usar") {
      const dados = evento.data as {
        tokenId?: unknown; equipId?: unknown; acao?: unknown;
      } | null;
      if (typeof dados?.tokenId === "string"
          && typeof dados?.equipId === "string"
          && typeof dados?.acao === "string") {
        void usarItemMacro(dados.tokenId, dados.equipId, dados.acao)
          .catch((erro) => console.error(
            "Degraus: macro de item não usou", erro));
      }
      return;
    }
    if (tipo === "sustentacao-escolha") {
      const sustentar = (evento.data as { sustentar?: unknown } | null)
        ?.sustentar === true;
      void escolhaSustentacao(sustentar)
        .catch((erro) => console.error(
          "Degraus: sustentação não resolveu", erro));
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
      void OBR.popover.close(POPOVER_MACRO_ALVOS).catch(() => undefined);
      return;
    }
    if (tipo === "macro-defesa-escolha") {
      const escolha = (evento.data as { escolha?: unknown } | null)?.escolha;
      if (typeof escolha === "string") {
        void escolhaDefesaMacro(escolha)
          .catch((erro) => console.error("Degraus: defesa não resolveu", erro));
      }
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
        registrarLog?: unknown;
      } | null;
      if (typeof dados?.tokenId === "string") {
        mostrarBalaoTalento(dados.tokenId,
          typeof dados.titulo === "string" ? dados.titulo.slice(0, 200) : "",
          typeof dados.texto === "string" ? dados.texto.slice(0, 4000) : "",
          false, dados.registrarLog === true,
          typeof (dados as { talentoId?: unknown }).talentoId === "string"
            ? (dados as { talentoId: string }).talentoId.slice(0, 200) : "")
          .catch((erro) => console.error("Degraus: balão não abriu", erro));
      }
      return;
    }
    if (tipo === "editor-redimensionou") {
      camada = editorAbriu(camada);
      return;
    }
    enfileirarUI(async () => {
      if (tipo === "painel-altura") {
        const dados = evento.data as {
          altura?: unknown; guia?: unknown; token?: unknown;
          instancia?: unknown;
        } | null;
        // Aviso de iframe antigo não redimensiona o painel novo
        // (revisão P2 26).
        if (dados?.instancia !== undefined
            && Number(dados.instancia) !== sequenciaPainel) return;
        if (camada.painelAberto) ultimoSinalPainelEm = Date.now();
        if (dados?.guia === "ficha"
            || dados?.guia === "bastidores" || dados?.guia === "dados") {
          painelGuiaAtual = dados.guia;
        }
        if ((typeof dados?.token === "string" || dados?.token === null)
            && Date.now() - fichaSelecaoEm >= 500) {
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
  OBR.scene.onReadyChange((pronta) => {
    if (!pronta) return;
    resetarEstadoCena();
    lerCombate().then((c) => aoMudarCombate(c)).catch(() => undefined);
    void abrirLogFlutuante();
    void abrirBandeiras();
    reconciliar();
  });
  lerCombate().then((c) => aoMudarCombate(c)).catch(() => undefined);
});
