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

import {
  decidirCliqueIconePainel,
  fechamentoNativoPainelValido, painelSilencioso,
  CARENCIA_SINAL_PAINEL_MS, LIMITE_SILENCIO_PAINEL_MS,
} from "./camada";
describe("v0.14.2: fechar o painel clicando fora", () => {
  it("aviso de morte só vale para a instância atual e aberta", () => {
    // Clicou no mapa: instância atual morre, sincroniza.
    expect(fechamentoNativoPainelValido(true, 7, 7)).toBe(true);
    // Instância antiga (7) com painel novo aberto (8): o aviso
    // dela não fecha o painel novo.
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

describe("v0.16.1: clique no ícone sem clique duplo", () => {
  it("painel aberto com sinal fresco: clique fecha", () => {
    expect(decidirCliqueIconePainel(true, 10_000, null, 10_500))
      .toBe("fechar");
  });
  it("aberto fantasma (sinal velho): clique abre de primeira", () => {
    expect(decidirCliqueIconePainel(true, 10_000, null, 12_000))
      .toBe("abrir");
  });
  it("fechamento nativo do mesmo clique: fecha; depois abre", () => {
    expect(decidirCliqueIconePainel(false, null, 10_000, 10_100))
      .toBe("fechar");
    expect(decidirCliqueIconePainel(false, null, 10_000, 11_000))
      .toBe("abrir");
    expect(decidirCliqueIconePainel(false, null, null, 11_000))
      .toBe("abrir");
  });
});

describe("v0.16.2: reabrir logo após fechar clicando fora", () => {
  // Diagnóstico na sala (v0.16.1): reabrir logo após fechar no
  // mapa falhou 2/2 terminando fechado — a janela de 350 ms,
  // carimbada na sincronia e decidida após a fila, engolia o
  // clique. Tempos agora são de recebimento e a janela é 150 ms.
  it("reabertura rápida após o fechamento no mapa abre", () => {
    expect(decidirCliqueIconePainel(false, null, 10_000, 10_200))
      .toBe("abrir");
    expect(decidirCliqueIconePainel(false, null, 10_000, 10_151))
      .toBe("abrir");
  });
  it("mesmo clique no ícone continua fechando", () => {
    expect(decidirCliqueIconePainel(false, null, 10_000, 10_150))
      .toBe("fechar");
  });
  it("fantasma sem aviso: três sinais perdidos já abrem", () => {
    // Sinal a cada 250 ms; 900 ms sem sinal = morreu sem avisar.
    expect(decidirCliqueIconePainel(true, 10_000, null, 10_900))
      .toBe("fechar");
    expect(decidirCliqueIconePainel(true, 10_000, null, 10_901))
      .toBe("abrir");
  });
});
