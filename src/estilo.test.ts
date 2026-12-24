import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/estilo.css", "utf8");
const painel = readFileSync("src/painel.ts", "utf8");
const fundo = readFileSync("src/fundo.ts", "utf8");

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

describe("v0.7.0: painel resumido, recursos editáveis e log interno", () => {
  it("painel semitransparente de verdade (alpha baixo, fundo transparente)", () => {
    const m = css.match(/\.painel \{[^}]*background:rgba\(18,18,24,([0-9.]+)\)/);
    expect(m).not.toBeNull();
    expect(Number(m![1])).toBeLessThanOrEqual(0.45);
    expect(css).toContain("background: transparent !important");
    expect(css).not.toContain("log-flutuante");
  });

  it("linha divisória colapsa a lista mantendo o topo", () => {
    expect(painel).toContain('id="alternar-lista"');
    expect(painel).toContain('listaColapsada ? "hidden" : ""');
    expect(css).toContain(".lista-combate[hidden] { display:none; }");
  });

  it("iniciativa edita PV/PM/PA/PAr respeitando visibilidade e dono", () => {
    expect(painel).toContain("data-recurso-passo");
    expect(painel).toContain("data-recurso-valor");
    expect(painel).toContain("data-recurso-pip");
    expect(painel).toContain("podeVerRecursos(grupo, quem.papel)");
    expect(painel).toContain("podeEditar(recursos, quem)");
    expect(painel).toContain("editarRecursosToken");
  });

  it("log dentro das opções, sem popup externo", () => {
    expect(painel).toContain('class="log-interno"');
    expect(painel).toContain("historicoRodadaAtual(combate)");
    expect(painel).not.toContain("log-alternar");
    expect(fundo).not.toContain("abrirLogInterno");
    expect(fundo).not.toContain("log.html");
  });
});
