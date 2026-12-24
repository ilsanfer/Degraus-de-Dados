import { describe, expect, it } from "vitest";
import {
  camadaInicial, editorAbriu, editorFechou,
  painelAbriuNaFrente, painelFechou, precisaLevantarPainel,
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

  it("selecionar token com painel aberto exige levantar o painel", () => {
    let e = painelAbriuNaFrente(camadaInicial());
    e = editorAbriu(e);
    expect(precisaLevantarPainel(e)).toBe(true);
    e = painelAbriuNaFrente(e); // levantamento
    expect(precisaLevantarPainel(e)).toBe(false);
  });

  it("redimensionar barrinha (☰) gera nova geração e exige levantar de novo", () => {
    let e = painelAbriuNaFrente(editorAbriu(camadaInicial()));
    e = editorAbriu(e); // editor-redimensionou
    expect(precisaLevantarPainel(e)).toBe(true);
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




  it("reabrir barrinhas depois de fechar exige novo levantamento", () => {
    let e = painelAbriuNaFrente(editorAbriu(camadaInicial()));
    e = editorAbriu(editorFechou(e)); // desselecionou e selecionou outro
    expect(precisaLevantarPainel(e)).toBe(true);
  });
});
