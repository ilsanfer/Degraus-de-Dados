/**
 * Contadores de depuração (varredura de performance, P11 — v0.12.4).
 *
 * Instrumentar antes de otimizar mais: contagem e duração dos
 * caminhos quentes (reconciliações, desenhos, eventos de itens)
 * neste contexto, para a próxima otimização mirar o que domina no
 * PC do Mestre em vez de chute. Custo: um incremento e duas somas
 * por chamada, sem temporizador, sem escrita, sem rede.
 *
 * Como ler: no painel, ☰ Opções do plugin mostra a linha de
 * contadores do painel; no console do navegador (F12), chamar
 * `degrausContadores()` em qualquer contexto do plugin devolve o
 * texto do contexto. Cada contexto (fundo/painel/editor) tem os
 * seus — são iframes separados.
 */
interface Contador {
  n: number;
  totalMs: number;
  maxMs: number;
}

const contadores = new Map<string, Contador>();

export function contar(nome: string, duracaoMs = 0): void {
  const c = contadores.get(nome) ?? { n: 0, totalMs: 0, maxMs: 0 };
  c.n += 1;
  if (duracaoMs > 0) {
    c.totalMs += duracaoMs;
    if (duracaoMs > c.maxMs) c.maxMs = duracaoMs;
  }
  contadores.set(nome, c);
}

/** Mede uma função síncrona e registra no contador. */
export function medir<T>(nome: string, fn: () => T): T {
  const inicio = performance.now();
  try {
    return fn();
  } finally {
    contar(nome, performance.now() - inicio);
  }
}

/** Mede uma função assíncrona e registra no contador. */
export async function medirAsync<T>(
  nome: string, fn: () => Promise<T>,
): Promise<T> {
  const inicio = performance.now();
  try {
    return await fn();
  } finally {
    contar(nome, performance.now() - inicio);
  }
}

export interface RetratoContador {
  nome: string;
  n: number;
  mediaMs: number;
  maxMs: number;
}

export function retratoContadores(): RetratoContador[] {
  return [...contadores.entries()]
    .map(([nome, c]) => ({
      nome,
      n: c.n,
      mediaMs: c.n ? c.totalMs / c.n : 0,
      maxMs: c.maxMs,
    }))
    .sort((a, b) => a.nome.localeCompare(b.nome));
}

/** Texto curto para opções do plugin/console: "nome ×N (média/máx ms)". */
export function textoContadores(): string {
  const retrato = retratoContadores();
  if (!retrato.length) return "sem contadores ainda";
  return retrato.map((c) => c.maxMs > 0
    ? `${c.nome} ×${c.n} (${c.mediaMs.toFixed(1)}/${c.maxMs.toFixed(1)} ms)`
    : `${c.nome} ×${c.n}`).join(" · ");
}

/** Expõe `degrausContadores()` no console deste contexto. */
export function exporContadoresConsole(): void {
  (globalThis as Record<string, unknown>).degrausContadores =
    () => textoContadores();
}

/** Só para teste: zera o estado do módulo. */
export function limparContadores(): void {
  contadores.clear();
}
