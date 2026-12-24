import { describe, expect, it } from "vitest";
import {
  ALTURA_BARRA_ACOES,
  ALTURA_BARRA_RECURSO,
  LARGURA_BARRA_ACOES,
  ALTURA_PAINEL_INICIAL, ALTURA_PAINEL_MAXIMA, ALTURA_PAINEL_MINIMA,
  LARGURA_BARRA_RECURSO, LARGURA_PAINEL,
  VERSAO,
} from "./constantes";

describe("tamanho aprovado das barras", () => {
  it("barras um pouco maiores que a v0.3.4 (76×14), sem voltar ao cartão", () => {
    expect(VERSAO).toBe("0.10.0");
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

  it("painel um terço mais estreito que 320 e colapsável até só o topo", () => {
    expect(LARGURA_PAINEL).toBe(213);
    expect(LARGURA_PAINEL).toBeLessThanOrEqual(Math.round(320 * 2 / 3));
    expect(ALTURA_PAINEL_INICIAL).toBeLessThan(600);
    expect(ALTURA_PAINEL_MAXIMA).toBeLessThan(700);
    expect(ALTURA_PAINEL_MINIMA).toBeLessThanOrEqual(180);
  });
});
