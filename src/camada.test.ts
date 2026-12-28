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

import {
  fechamentoNativoPainelValido, painelSilencioso,
  CARENCIA_SINAL_PAINEL_MS, LIMITE_SILENCIO_PAINEL_MS,
} from "./camada";
describe("v0.14.2: fechar o painel clicando fora", () => {
  it("aviso de morte só vale para a instância atual e aberta", () => {
    // Clicou no mapa: instância atual morre, sincroniza.
    expect(fechamentoNativoPainelValido(true, 7, 7)).toBe(true);
    // Clicou em token/bandeira: levantamento já reabriu (8) e o
    // aviso da instância antiga (7) não fecha o painel novo.
    expect(fechamentoNativoPainelValido(true, 7, 8)).toBe(false);
    // Ícone/popup já fecharam pelo estado: aviso não reabre nada.
    expect(fechamentoNativoPainelValido(false, 7, 7)).toBe(false);
  });
  it("silêncio do sinal de vida detecta fechamento sem aviso", () => {
    const abertura = 10_000;
    // Carência de nascimento: sem sinal ainda, não é morte.
    expect(painelSilencioso(abertura, null,
      abertura + CARENCIA_SINAL_PAINEL_MS)).toBe(false);
    expect(painelSilencioso(abertura, null,
      abertura + CARENCIA_SINAL_PAINEL_MS + 1)).toBe(true);
    // Sinal recente: vivo. Silêncio além do limite: morreu.
    expect(painelSilencioso(abertura, 20_000,
      20_000 + LIMITE_SILENCIO_PAINEL_MS)).toBe(false);
    expect(painelSilencioso(abertura, 20_000,
      20_000 + LIMITE_SILENCIO_PAINEL_MS + 1)).toBe(true);
    expect(painelSilencioso(null, null, 99_000)).toBe(false);
  });
});
