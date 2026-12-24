import { describe, expect, it } from "vitest";
import {
  ALTURA_BARRA_ACOES_ABERTA,
  ALTURA_BARRA_ACOES_FECHADA,
  ALTURA_BARRA_RECURSO,
  LARGURA_BARRA_ACOES,
  LARGURA_BARRA_ACOES_ABERTA,
  ALTURA_LOG, ALTURA_PAINEL_INICIAL, ALTURA_PAINEL_MAXIMA,
  LARGURA_BARRA_RECURSO, LARGURA_LOG, LARGURA_PAINEL,
  VERSAO,
} from "./constantes";

describe("tamanho aprovado das barras", () => {
  it("barras um pouco maiores que a v0.3.4 (76×14), sem voltar ao cartão", () => {
    expect(VERSAO).toBe("0.5.2");
    expect(LARGURA_BARRA_RECURSO).toBeGreaterThan(76);
    expect(LARGURA_BARRA_RECURSO).toBeLessThanOrEqual(92);
    expect(ALTURA_BARRA_RECURSO).toBeGreaterThan(14);
    expect(ALTURA_BARRA_RECURSO).toBeLessThanOrEqual(18);
  });

  it("coluna de pips acompanha o aumento e a expansão ☰ é pílula baixa", () => {
    expect(LARGURA_BARRA_ACOES).toBeGreaterThan(20);
    expect(ALTURA_BARRA_ACOES_FECHADA).toBeGreaterThan(56);
    expect(LARGURA_BARRA_ACOES_ABERTA).toBeLessThanOrEqual(124);
    expect(ALTURA_BARRA_ACOES_ABERTA).toBeLessThanOrEqual(28);
    expect(ALTURA_BARRA_ACOES_ABERTA).toBeLessThan(ALTURA_BARRA_ACOES_FECHADA);
    expect(ALTURA_BARRA_ACOES_ABERTA).toBeGreaterThanOrEqual(24); // seletor legível
  });

  it("painel estreito 320, altura do conteúdo e log menor", () => {
    expect(LARGURA_PAINEL).toBe(320);
    expect(ALTURA_PAINEL_INICIAL).toBeLessThan(600);
    expect(ALTURA_PAINEL_MAXIMA).toBeLessThan(600);
    expect(LARGURA_LOG).toBeLessThan(252);
    expect(ALTURA_LOG).toBeLessThan(132);
  });
});
