export const PAPEIS_INDICADOR = new Set([
  "pv-trilha",
  "pv-arco",
  "pm-trilha",
  "pm-arco",
  "pv-numero",
  "pm-numero",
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
 * Impressão digital dos itens ignorando o pulso do anel de iniciativa
 * (opacidade das camadas iniciativa-luz + carimbos de modificação).
 * O pulso escreve na cena a cada fase; sem isto, cada escrita
 * dispararia reconciliação e redesenho de painel/editor em loop.
 * Qualquer outra mudança (posição, recursos, outro item) muda a
 * impressão e o evento é tratado normalmente.
 */
export function impressaoItensSemPulso(
  itens: readonly Record<string, unknown>[],
  chaveIndicador: string,
): string {
  const partes = itens.map((item) => {
    const copia: Record<string, unknown> = { ...item };
    delete copia.lastModified;
    delete copia.lastModifiedUserId;
    const marca = (item.metadata as Record<string, unknown> | undefined)?.[chaveIndicador] as
      Partial<MarcaIndicador> | undefined;
    if (marca?.papel === "iniciativa-luz") {
      const estilo = copia.style as Record<string, unknown> | undefined;
      if (estilo) { copia.style = { ...estilo }; delete (copia.style as Record<string, unknown>).strokeOpacity; }
    }
    return `${String(item.id)}=${JSON.stringify(copia)}`;
  });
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
