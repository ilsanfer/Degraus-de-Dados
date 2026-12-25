/**
 * Escape de HTML para interpolação em template (antes duplicado
 * idêntico em painel/bandeiras/log/balão/popup/mesa — revisão
 * v0.13.0, sujeira 4). Uma fonte só: corrigir aqui corrige todos.
 */
export const escaparHtml = (s: string): string =>
  s.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]!));
