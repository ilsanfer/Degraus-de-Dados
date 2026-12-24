export const PAPEIS_INDICADOR = new Set([
  "pv-trilha",
  "pv-arco",
  "pm-trilha",
  "pm-arco",
  "pa-arco",
  "par-arco",
  "morte-filtro",
  "iniciativa-luz",
]);

export interface MarcaIndicador {
  tokenId: string;
  papel: string;
  assinatura: string;
}

/**
 * Item nosso (tem nossa chave de metadados) mas com papel desconhecido,
 * antigo (ex.: "morte-caveira", removido na v0.1.4) ou marca malformada:
 * é lixo de versão anterior e deve ser apagado na reconciliação, nunca
 * entrar no mapa de existentes (onde poderia escapar da limpeza).
 */
/**
 * Impressão digital leve dos itens (v0.10.0): só o que pode mudar
 * desenho/decisão — id, camada, nome, visibilidade, posição,
 * escala e metadados. Indicadores nossos (arcos/luz) e o balão de
 * talento ficam FORA: eles são consequência do estado, não causa;
 * incluí-los fazia cada alternância da luz e cada arrasto (anexo
 * acompanhando o token) disparar reconciliação/redesenho em loop,
 * com JSON.stringify da cena inteira a cada evento.
 */
export function impressaoItensSemPulso(
  itens: readonly Record<string, unknown>[],
  chaveIndicador: string,
): string {
  const partes: string[] = [];
  for (const item of itens) {
    const metadados = item.metadata as Record<string, unknown> | undefined;
    if (metadados?.[chaveIndicador]) continue;
    // Balão de talento também é consequência, não causa de redesenho.
    if (metadados && Object.keys(metadados)
      .some((k) => k.endsWith("/balao-talento"))) continue;
    const pos = item.position as { x?: number; y?: number } | undefined;
    const escala = item.scale as { x?: number; y?: number } | undefined;
    partes.push([
      String(item.id), String(item.layer), String(item.name ?? ""),
      item.visible ? "1" : "0",
      pos ? `${Math.round(pos.x ?? 0)},${Math.round(pos.y ?? 0)}` : "",
      escala ? `${escala.x},${escala.y}` : "",
      JSON.stringify(metadados ?? {}),
    ].join("|"));
  }
  partes.sort();
  return partes.join("\n");
}

export function marcaObsoleta(marca: unknown): boolean {
  if (!marca || typeof marca !== "object") return true;
  const m = marca as Partial<MarcaIndicador>;
  if (typeof m.tokenId !== "string" || !m.tokenId) return true;
  if (typeof m.papel !== "string" || !PAPEIS_INDICADOR.has(m.papel)) return true;
  if (typeof m.assinatura !== "string" || !m.assinatura) return true;
  return false;
}
