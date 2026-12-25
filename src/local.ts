import { marcaObsoleta, type MarcaIndicador } from "./reconciliacao";

/**
 * Lógica pura dos indicadores locais (v0.12.0) (OBR.scene.local).
 *
 * Até a v0.11.4 só o cliente do mestre desenhava os indicadores,
 * como itens de cena sincronizados para todos. Desde a v0.12.0
 * cada cliente desenha os próprios, localmente: nada de
 * ~12 itens sincronizados por token nem escrita de pulso na cena.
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
}

/**
 * Quem vê os indicadores (arcos + luz) de um token NESTE cliente.
 *
 * - Mestre: vê todos, inclusive ocultos e ameaças (como hoje).
 * - Jogador: nunca vê indicador de token oculto, de ficha de
 *   ameaça nem de participante do grupo Ameaças — recurso de
 *   ameaça não vaza. Na versão sincronizada isso dependia do
 *   `visible` do item desenhado pelo mestre; aqui o indicador
 *   simplesmente não é criado no cliente do jogador.
 */
export function podeVerIndicadores(ctx: ContextoVisibilidade): boolean {
  if (ctx.papel === "GM") return true;
  if (!ctx.tokenVisivel) return false;
  if (ctx.tipoFicha === "ameaca") return false;
  if (ctx.grupo === "ameacas") return false;
  return true;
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
  /** Chave única -> item local que fica (para registrar o pulso). */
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
 * Pulso suave local da luz (v0.12.0): interpolação senoidal entre
 * a opacidade fraca e a forte. Na versão sincronizada o pulso era
 * 2 estados a cada 900 ms porque cada alternância era uma escrita
 * na cena para todos os clientes; local, a escrita é só neste
 * cliente e o pulso voltou a ser suave — aprovado no teste
 * visual do protótipo. Sem fastUpdate desde a v0.12.2: o
 * caminho rápido não garante style.strokeOpacity, então o
 * pulso usa updateItems comum (ver pulsar() em fundo.ts).
 * `fase` em [0,1):
 * 0 = forte, 0.5 = fraca.
 */
export function opacidadePulsoSuave(
  forte: number, fraca: number, fase: number,
): number {
  const t = (1 - Math.cos(fase * 2 * Math.PI)) / 2;
  return forte + (fraca - forte) * t;
}

/** Período de um ciclo completo forte->fraca->forte do pulso suave. */
export const PERIODO_PULSO_SUAVE_MS = 1800;
/** Quadro do pulso suave local (só neste cliente, sem
 * fastUpdate desde a v0.12.2; 80→100 ms compensa o custo). */
export const QUADRO_PULSO_SUAVE_MS = 100;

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
