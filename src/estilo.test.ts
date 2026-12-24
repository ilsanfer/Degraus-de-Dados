import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/estilo.css", "utf8");
const painel = readFileSync("src/painel.ts", "utf8");

describe("título do painel estreito", () => {
  it("nome do plugin não encolhe nem quebra; estado da rodada absorve", () => {
    expect(painel.match(/class="nome-plugin">Degraus de Dados/g)).toHaveLength(2);
    expect(css).toContain(".nome-plugin { flex:0 0 auto; white-space:nowrap; }");
    expect(css).toMatch(/\.estado-combate \{[^}]*min-width:0;[^}]*overflow-wrap:anywhere;/);
  });

  it("CSS morto de interfaces anteriores não volta", () => {
    expect(css).not.toMatch(/^\.cartao \{/m);
    expect(css).not.toMatch(/^button\.passo \{/m);
    expect(css).not.toMatch(/^\.historico \{/m);
  });
});
