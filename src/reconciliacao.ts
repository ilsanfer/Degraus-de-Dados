export const PAPEIS_INDICADOR = new Set([
  "pv-trilha",
  "pv-arco",
  "pm-trilha",
  "pm-arco",
  "pv-numero",
  "pm-numero",
  "pa-pip",
  "par-pip",
  "morte-filtro",
  "iniciativa-circulo",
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
export function marcaObsoleta(marca: unknown): boolean {
  if (!marca || typeof marca !== "object") return true;
  const m = marca as Partial<MarcaIndicador>;
  if (typeof m.tokenId !== "string" || !m.tokenId) return true;
  if (typeof m.papel !== "string" || !PAPEIS_INDICADOR.has(m.papel)) return true;
  if (typeof m.assinatura !== "string" || !m.assinatura) return true;
  return false;
}
