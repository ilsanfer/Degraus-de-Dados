import { marcaObsoleta, type MarcaIndicador } from "./reconciliacao";

/**
 * Lógica pura dos indicadores locais (v0.12.0) (OBR.scene.local).
 *
 * Até a v0.11.4 só o cliente do mestre desenhava os indicadores,
 * como itens de cena sincronizados para todos. Desde a v0.12.0
 * cada cliente desenha os próprios, localmente: nada de
 * ~12 itens sincronizados por token nem escrita periódica na cena.
 * Este módulo guarda as duas decisões puras dessa troca —
 * visibilidade por papel e o plano de reconciliação local — para
 * serem testáveis sem o Owlbear.
 */

export type PapelCliente = "GM" | "PLAYER";

export interface ContextoVisibilidade {
  papel: PapelCliente;
  /** token.visible do Owlbear (false = oculto pelo mestre). */
  tokenVisivel: boolean;
  /** ficha.tipo do token ("jogador" | "ameaca"), se tiver ficha. */
  tipoFicha?: string | null;
  /** Grupo na iniciativa ("aliados" | "ameacas"), se participar. */
  grupo?: string | null;
  /** Dono atribuído pelo mestre (v0.14.1) e id deste cliente:
   *  dono explícito de Ameaça vê os indicadores dela; os demais
   *  jogadores continuam sem ver recurso de Ameaça. */
  donoId?: string | null;
  euId?: string;
}

/**
 * Quem vê os RECURSOS EXATOS de um token NESTE cliente (números
 * das barrinhas do editor e acesso à ficha): mestre todos;
 * jogador nunca os de token oculto, ficha de ameaça ou grupo
 * Ameaças — salvo o dono explicitamente atribuído àquela
 * Ameaça. O anel de status e os selos de condições são
 * públicos (podeVerStatusESelos); o que esta função protege
 * são os números.
 */
export function podeVerIndicadores(ctx: ContextoVisibilidade): boolean {
  if (ctx.papel === "GM") return true;
  if (!ctx.tokenVisivel) return false;
  if (ctx.tipoFicha === "ameaca" || ctx.grupo === "ameacas") {
    return !!ctx.donoId && ctx.donoId === ctx.euId;
  }
  return true;
}

/**
 * Quem vê o ANEL DE STATUS e os SELOS DE CONDIÇÕES de um token
 * NESTE cliente (mockup v9): status visível para mestre e
 * jogador, inclusive olhando uma Ameaça visível — condição de
 * Ameaça é pública, com o nível no selo. O que continua oculto
 * do jogador são os recursos exatos (podeVerIndicadores) e o
 * nome da condição personalizada (o selo é só o losango; o nome
 * nem entra no item local, ver src/selos-condicoes.ts).
 * Token oculto pelo mestre: jogador não vê nada, nem o dono
 * atribuído — o item local simplesmente não é criado aqui.
 */
export function podeVerStatusESelos(ctx: ContextoVisibilidade): boolean {
  if (ctx.papel === "GM") return true;
  return ctx.tokenVisivel;
}

export interface ItemIndicadorLocal {
  id: string;
  type: string;
  marca: MarcaIndicador;
}

export interface PlanoReconciliacaoLocal {
  /** Ids locais a apagar (órfãos, duplicados, obsoletos, tipo trocado). */
  apagar: string[];
  /** Indicadores desejados sem correspondente local: criar. */
  adicionar: ItemIndicadorLocal[];
  /** Id local existente -> indicador desejado novo (assinatura mudou). */
  atualizar: Map<string, ItemIndicadorLocal>;
  /** Chave única -> item local que fica. */
  mantidos: Map<string, ItemIndicadorLocal>;
}

/**
 * Plano de reconciliação dos indicadores LOCAIS: mesma semântica da
 * reconciliação sincronizada da v0.11.4 (chave tokenId:papel com
 * contagem para papéis repetidos, marca obsoleta/duplicada apaga,
 * assinatura diferente atualiza no lugar, tipo diferente recria),
 * mas sobre a lista local deste cliente. Token apagado/duplicado
 * cai aqui: o desejado some ou muda de tokenId e o órfão entra em
 * `apagar` — nenhum indicador local fica flutuando.
 */
export function planejarReconciliacaoLocal(
  desejados: readonly ItemIndicadorLocal[],
  existentes: readonly ItemIndicadorLocal[],
): PlanoReconciliacaoLocal {
  const chave = (i: ItemIndicadorLocal) => `${i.marca.tokenId}:${i.marca.papel}`;
  const contagem = new Map<string, number>();
  const chaveUnica = (i: ItemIndicadorLocal) => {
    const k = chave(i);
    const n = contagem.get(k) ?? 0;
    contagem.set(k, n + 1);
    return `${k}#${n}`;
  };
  const mapaDesejados = new Map(desejados.map((i) => [chaveUnica(i), i]));
  contagem.clear();
  const apagar: string[] = [];
  const mapaExistentes = new Map<string, ItemIndicadorLocal>();
  for (const item of existentes) {
    if (marcaObsoleta(item.marca)) { apagar.push(item.id); continue; }
    const k = chaveUnica(item);
    if (mapaExistentes.has(k)) { apagar.push(item.id); continue; }
    mapaExistentes.set(k, item);
  }
  apagar.push(...[...mapaExistentes.entries()]
    .filter(([k]) => !mapaDesejados.has(k)).map(([, i]) => i.id));
  const adicionar: ItemIndicadorLocal[] = [];
  const atualizar = new Map<string, ItemIndicadorLocal>();
  const mantidos = new Map<string, ItemIndicadorLocal>();
  for (const [k, novo] of mapaDesejados) {
    const atual = mapaExistentes.get(k);
    if (!atual) { adicionar.push(novo); continue; }
    if (atual.type !== novo.type) {
      apagar.push(atual.id);
      adicionar.push(novo);
      continue;
    }
    mantidos.set(k, atual);
    if (novo.marca.assinatura !== atual.marca.assinatura) {
      atualizar.set(atual.id, novo);
    }
  }
  return { apagar, adicionar, atualizar, mantidos };
}

/**
 * Migração v0.11.4 -> v0.12.0: quem pode apagar o indicador
 * SINCRONIZADO antigo que restou na cena. Item de cena não tem
 * "esconder só para mim" — ou apaga para todos, ou o jogador
 * sozinho continua vendo o arco antigo (inclusive de ameaça).
 * Apagar item alheio depende da permissão da camada ATTACHMENT
 * da sala (ATTACHMENT_DELETE): o mestre sempre pode; o jogador,
 * só se a sala conceder. Sem permissão, a limitação é honesta:
 * o antigo fica até o cliente do mestre abrir a v0.12.0 na sala
 * (ele limpa na primeira reconciliação) — nenhum indicador
 * sincronizado NOVO nasce, então é resíduo único da troca.
 */
export function podeApagarIndicadorAntigo(
  papel: PapelCliente,
  temPermissaoApagarAnexo: boolean,
): boolean {
  return papel === "GM" || temPermissaoApagarAnexo;
}
