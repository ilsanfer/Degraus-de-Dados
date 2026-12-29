import { describe, expect, it } from "vitest";
import {
  ALTURA_BARRA_ACOES,
  ALTURA_BARRA_RECURSO,
  LARGURA_BARRA_ACOES,
  ALTURA_PAINEL_INICIAL, ALTURA_PAINEL_MAXIMA, ALTURA_PAINEL_MINIMA,
  LARGURA_BARRA_RECURSO, LARGURA_PAINEL,
  VERSAO, alturaLog, ALTURA_LOG_ABERTO, ALTURA_LOG_FECHADO,
  ALTURA_BALAO, FOLGA_SUPERIOR_JANELA_MACRO,
  alturaJanelaMacroInferior,
  FOLGA_INFERIOR_LOG, FOLGA_SUPERIOR_LOG, LARGURA_LOG,
} from "./constantes";

describe("tamanho aprovado das barras", () => {
  it("barras um pouco maiores que a v0.3.4 (76×14), sem voltar ao cartão", () => {
    expect(VERSAO).toBe("0.17.1");
    expect(LARGURA_BARRA_RECURSO).toBeGreaterThan(76);
    expect(LARGURA_BARRA_RECURSO).toBeLessThanOrEqual(92);
    expect(ALTURA_BARRA_RECURSO).toBeGreaterThan(14);
    expect(ALTURA_BARRA_RECURSO).toBeLessThanOrEqual(18);
  });

  it("coluna de pips sem submenu ☰ de dono (obsoleto com o Preparar)", () => {
    expect(LARGURA_BARRA_ACOES).toBeGreaterThan(20);
    expect(ALTURA_BARRA_ACOES).toBeGreaterThanOrEqual(47);
    expect(ALTURA_BARRA_ACOES).toBeLessThanOrEqual(56);
  });

  it("painel estreito de 260 px (nomes das guias inteiros) e colapsável", () => {
    expect(LARGURA_PAINEL).toBe(260);
    expect(LARGURA_PAINEL).toBeLessThan(320);
    expect(ALTURA_PAINEL_INICIAL).toBeLessThan(600);
    expect(ALTURA_PAINEL_MAXIMA).toBeLessThan(700);
    expect(ALTURA_PAINEL_MINIMA).toBeLessThanOrEqual(180);
  });
});

describe("0.0.8: limite do log antes das outras interfaces", () => {
  it("aberto para antes do menu de cima e do zoom; fechado é a pílula", () => {
    expect(alturaLog(800, false)).toBe(ALTURA_LOG_FECHADO);
    expect(alturaLog(800, true)).toBe(ALTURA_LOG_ABERTO);
    // Tela baixa: teto contido entre as folgas, nunca invade.
    const baixa = alturaLog(420, true);
    expect(baixa).toBeLessThanOrEqual(
      420 - FOLGA_INFERIOR_LOG - FOLGA_SUPERIOR_LOG);
    expect(baixa).toBeGreaterThanOrEqual(110);
  });
});

describe("0.0.10: log encolhido e afastado das interfaces", () => {
  it("teto bem abaixo do menu de cima, sem encostar", () => {
    expect(LARGURA_LOG).toBeLessThanOrEqual(204);
    expect(ALTURA_LOG_ABERTO).toBeLessThanOrEqual(112);
    expect(FOLGA_SUPERIOR_LOG).toBeGreaterThanOrEqual(180);
    // Em janela estreita/baixa o topo do log fica abaixo da folga.
    expect(alturaLog(600, true) + FOLGA_INFERIOR_LOG)
      .toBeLessThanOrEqual(600 - FOLGA_SUPERIOR_LOG + 112);
  });
});

describe("janela inferior de macro aumenta sem truncar", () => {
  it("curto fica no padrão; talento longo cresce", () => {
    const curto = alturaJanelaMacroInferior(
      { titulo: "Golpe", texto: "Causa dano.", temAcao: true }, 900);
    expect(curto).toBe(ALTURA_BALAO);
    const longo = alturaJanelaMacroInferior({
      titulo: "Talento de nome bem comprido que quebra em linhas",
      frase: "1 PA + 3 PM · alcance médio · até 2 ameaças · testa DES",
      texto: "Texto longo do talento. ".repeat(30),
      temAcao: true,
    }, 900);
    expect(longo).toBeGreaterThan(ALTURA_BALAO + 150);
  });
  it("teto é a tela menos as folgas (rolagem interna acima dele)", () => {
    const gigante = alturaJanelaMacroInferior(
      { titulo: "X", texto: "a".repeat(4000), temAcao: true }, 700);
    expect(gigante).toBeLessThanOrEqual(
      700 - FOLGA_INFERIOR_LOG - FOLGA_SUPERIOR_JANELA_MACRO);
    expect(gigante).toBeGreaterThan(ALTURA_BALAO);
    // Tela muito baixa: nunca abaixo do padrão.
    expect(alturaJanelaMacroInferior(
      { texto: "a".repeat(4000) }, 300)).toBe(ALTURA_BALAO);
  });
});
