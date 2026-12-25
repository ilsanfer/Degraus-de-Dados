import OBR, { buildCurve, buildLabel, buildPath, buildShape, type BoundingBox, type Item } from "@owlbear-rodeo/sdk";
import {
  ALTURA_BARRA_ACOES, ALTURA_BARRA_RECURSO,
  ALTURA_PAINEL_INICIAL,
  ALTURA_PAINEL_MAXIMA, ALTURA_PAINEL_MINIMA, CANAL_UI, CHAVE_BALAO,
  CHAVE_FICHA, CHAVE_INDICADOR, CHAVE_INDICADOR_LOCAL,
  CHAVE_INDICADOR_LOCAL_PROTO,
  CHAVE_INICIATIVA, CHAVE_RECURSOS, ID, LARGURA_BARRA_ACOES,
  LARGURA_BARRA_RECURSO, LARGURA_PAINEL, LARGURA_PAINEL_FICHA,
  POPOVERS_EDITOR, POPOVER_ACOES, POPOVER_LOG, POPOVER_PAINEL,
  POPOVER_PM, POPOVER_PV, VERSAO,
} from "./constantes";
import {
  ESTILO_ARCO_RECURSO, SETOR_ARCO_PAR, SETOR_ARCO_PM, SETOR_ARCO_PV,
  assinaturaIndicador, editorPrecisaReposicionar, espessuraArcoRecurso,
  layoutEditorTela,
  fracao, normalizar, raioRodaIndicativa, type PosicaoEditorToken,
  FRACAO_DIAMETRO_VISIVEL_TOKEN,
  segmentosArcosAcoes, type Recursos,
} from "./recursos";
import {
  adicionarParticipantes, agindoEfetivo,
  chaveSincroniaFoco,
  devePreservarFocoPainel, focoRecenteValido,
  geometriaChevronIniciativa, indicacaoVisivel, normalizarCombate,
  participantesSumidos, podeComandar,
  removerParticipantes,
  revisaoAceita, rotuloGrupo, selecionarAgindo, textoSeloRodada,
  type Combate, type Grupo, type ModoConcluir,
} from "./iniciativa";
import {
  atualizarCombate, concluirComFolego, donoIdDoToken, lerCombate, quemAtual,
} from "./combate";
import {
  chaveLimitesToken, criarCacheImpressao, impressaoIndicacaoCombate,
  type MarcaIndicador as Marca,
} from "./reconciliacao";
import {
  contar, exporContadoresConsole, medir, medirAsync,
} from "./contadores";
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
    const comandos: [number, ...number[]][] = [];
    for (const poligono of g.poligonos) {
      poligono.forEach((p, i) => {
        comandos.push([i === 0 ? 0 : 1, cx + p.x, pontaY + p.y]);
      });
      comandos.push([5]);
    }
    const assinaturaChevron =
      sig(`iniciativa-chevron-simples-${indicacao.grupo}-${indicacao.agindo}`);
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
 * Balão de texto do talento sobre o token vinculado (v0.10.0):
 * label com ponteiro para baixo, anexado ao token (acompanha o
 * movimento), some sozinho em poucos segundos. Ameaça ou token
 * oculto: balão oculto — o mestre vê, jogador não (nome/texto não
 * vazam). Um balão por token: mostrar outro substitui o anterior.
 * O balão continua item SINCRONIZADO, como na v0.11.4 — fora do
 * escopo da v0.12.0 (só arcos e indicação viraram locais). Se o balão
 * também for local um dia, quem clica no talento é quem vê; os
 * outros clientes precisariam de um broadcast para desenhar o
 * próprio, e a regra ameaça/oculto seria aplicada por cliente
 * como a dos arcos.
 */
const temporizadoresBalao = new Map<string, ReturnType<typeof setTimeout>>();
const DURACAO_BALAO_MS = 6000;
async function mostrarBalaoTalento(
  tokenId: string, titulo: string, texto: string,
) {
  if (!(await OBR.scene.isReady())) return;
  const [token] = await OBR.scene.items.getItems<Item>([tokenId]);
  if (!token || token.layer !== "CHARACTER") return;
  const ficha = normalizarFicha(token.metadata[CHAVE_FICHA]);
  if (!ficha) return;
  const limites = await OBR.scene.items.getItemBounds([token.id]);
  const cx = (limites.min.x + limites.max.x) / 2;
  const cy = (limites.min.y + limites.max.y) / 2;
  const largura = limites.max.x - limites.min.x;
  const raioVisivel = (largura * FRACAO_DIAMETRO_VISIVEL_TOKEN) / 2;
  const existentes = await OBR.scene.items.getItems<Item>(
    (i) => !!(i.metadata[CHAVE_BALAO] as { tokenId?: string } | undefined)
      && (i.metadata[CHAVE_BALAO] as { tokenId?: string }).tokenId === tokenId);
  if (existentes.length) {
    await OBR.scene.items.deleteItems(existentes.map((i) => i.id));
  }
  const conteudo = [titulo.trim(), texto.trim()].filter(Boolean)
    .join("\n").slice(0, 600);
  if (!conteudo) return;
  const balao = buildLabel()
    .plainText(conteudo)
    .width(Math.max(180, Math.min(320, largura * 2)))
    .fontSize(16)
    .textAlign("CENTER")
    .fillColor("#ffffff")
    .backgroundColor("#1d1a2e")
    .backgroundOpacity(0.92)
    .cornerRadius(10)
    .pointerWidth(16)
    .pointerHeight(10)
    .pointerDirection("DOWN")
    .position({ x: cx, y: cy - raioVisivel - 14 })
    .layer("ATTACHMENT")
    .attachedTo(token.id)
    .locked(true)
    .disableHit(true)
    .disableAutoZIndex(true)
    .zIndex(Date.now() + 100)
    .disableAttachmentBehavior(["SCALE", "ROTATION", "COPY"])
    .visible(token.visible && ficha.tipo !== "ameaca")
    .metadata({ [CHAVE_BALAO]: { tokenId } })
    .build();
  await OBR.scene.items.addItems([balao]);
  const anterior = temporizadoresBalao.get(tokenId);
  if (anterior) clearTimeout(anterior);
  temporizadoresBalao.set(tokenId, setTimeout(() => {
    temporizadoresBalao.delete(tokenId);
    OBR.scene.items.deleteItems([balao.id]).catch(() => undefined);
  }, DURACAO_BALAO_MS));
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
    (i) => i.metadata[CHAVE_INDICADOR_LOCAL_PROTO]);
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
let larguraPainelAtual = LARGURA_PAINEL;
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
  const larguraAbertura = painelGuiaAtual === "iniciativa"
    ? LARGURA_PAINEL : LARGURA_PAINEL_FICHA;
  ultimaTransicaoPainelEm = Date.now();
  try {
    await OBR.popover.open({
    id: novoId,
    url: `/Degraus-de-Dados/index.html?v=${VERSAO}`
      + `&guia=${painelGuiaAtual}`
      + (painelTokenFicha ? `&token=${encodeURIComponent(painelTokenFicha)}` : "")
      + `&colapsado=${painelColapsadoAtual ? 1 : 0}`
      + `&opcoes=${painelOpcoesAbertas ? 1 : 0}&log=${painelLogAberto ? 1 : 0}`,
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
        const larguraDesejada = painelGuiaAtual === "iniciativa"
          ? LARGURA_PAINEL : LARGURA_PAINEL_FICHA;
        if (idPainelAtual && larguraDesejada !== larguraPainelAtual) {
          // Trocar de guia redimensiona o MESMO popover (sem recarregar):
          // iniciativa 213 px, ficha/bastidores expandem. Largura igual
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
    reconciliar();
  });
});
