import { describe, expect, it } from "vitest";
import {
  camadaInicial, editorAbriu, editorFechou,
  fecharPainelPorCliqueFora, painelAbriuNaFrente, painelFechou,
  precisaLevantarPainel,
} from "./camada";

// Bug de camada: barrinhas acima do painel do plugin, inclusive ao
// abrir o painel com zoom sobre token selecionado. A API do Owlbear
// não tem z-index; a garantia é o painel ser aberto por último, como
// popover novo, para a geração atual das barrinhas.
describe("camada painel × barrinhas", () => {
  it("abrir painel com token selecionado (barrinhas abertas) deixa painel na frente", () => {
    let e = editorAbriu(camadaInicial()); // token selecionado, zoom
    e = painelAbriuNaFrente(e); // abre o menu do plugin depois
    expect(precisaLevantarPainel(e)).toBe(false);
  });

  it("selecionar token com painel aberto NUNCA levanta o painel (bug v0.14.2)", () => {
    // Levantar reabria o painel por último e o clique-fora dele
    // cobria o menu nativo do token, que não recebia clique.
    let e = painelAbriuNaFrente(camadaInicial());
    e = editorAbriu(e);
    expect(precisaLevantarPainel(e)).toBe(false);
  });

  it("redimensionar barrinha também não levanta o painel", () => {
    let e = painelAbriuNaFrente(editorAbriu(camadaInicial()));
    e = editorAbriu(e); // editor-redimensionou
    expect(precisaLevantarPainel(e)).toBe(false);
  });

  it("sem painel ou sem barrinhas, nada a levantar (barrinhas não recolhem)", () => {
    expect(precisaLevantarPainel(editorAbriu(camadaInicial()))).toBe(false);
    expect(precisaLevantarPainel(painelAbriuNaFrente(camadaInicial()))).toBe(false);
    let e = painelAbriuNaFrente(editorAbriu(camadaInicial()));
    e = editorFechou(e);
    expect(precisaLevantarPainel(e)).toBe(false);
    e = painelFechou(editorAbriu(e));
    expect(precisaLevantarPainel(e)).toBe(false);
  });




  it("reabrir barrinhas depois de fechar não levanta o painel", () => {
    let e = painelAbriuNaFrente(editorAbriu(camadaInicial()));
    e = editorAbriu(editorFechou(e)); // desselecionou e selecionou outro
    expect(precisaLevantarPainel(e)).toBe(false);
  });
});

describe("v0.16.3: painel é o popover nativo da ação", () => {
  it("estado só espelha o host: abrir/fechar sem decisão por tempo", () => {
    let e = camadaInicial();
    expect(e.painelAberto).toBe(false);
    e = painelAbriuNaFrente(e);
    expect(e.painelAberto).toBe(true);
    e = painelFechou(e);
    expect(e.painelAberto).toBe(false);
  });
});

describe("v0.16.5: click-away do painel nativo", () => {
  const base = { painelAberto: true, selecaoAgora: 0, abertoHaMs: 2000 };
  it("mapa com seleção já vazia fecha; abrir não fecha", () => {
    // v0.16.4 exigia seleção anterior: abrir desseleciona, então
    // clicar no mapa nunca fechava no teste real.
    expect(fecharPainelPorCliqueFora(base)).toBe(true);
    expect(fecharPainelPorCliqueFora({ ...base, abertoHaMs: 100 })).toBe(false);
    expect(fecharPainelPorCliqueFora({ ...base, selecaoAgora: 1 })).toBe(false);
    expect(fecharPainelPorCliqueFora({ ...base, painelAberto: false })).toBe(false);
    expect(fecharPainelPorCliqueFora({ ...base, selecaoAgora: 1,
      trocouFerramenta: true })).toBe(true);
    expect(fecharPainelPorCliqueFora({ ...base, selecaoAgora: 1,
      perdeuFoco: true })).toBe(true);
    expect(fecharPainelPorCliqueFora({ ...base, abertoHaMs: 100,
      perdeuFoco: true })).toBe(false);
  });
});
