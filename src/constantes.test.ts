import { describe, expect, it } from "vitest";
import {
  ALTURA_BARRA_ACOES_ABERTA,
  ALTURA_BARRA_ACOES_FECHADA,
  LARGURA_BARRA_ACOES_ABERTA,
  VERSAO,
} from "./constantes";

describe("expansão do botão +", () => {
  it("é uma pílula baixa só para o seletor de dono", () => {
    expect(VERSAO).toBe("0.3.4");
    expect(LARGURA_BARRA_ACOES_ABERTA).toBeLessThanOrEqual(124);
    expect(ALTURA_BARRA_ACOES_ABERTA).toBeLessThanOrEqual(28);
    expect(ALTURA_BARRA_ACOES_ABERTA).toBeLessThan(ALTURA_BARRA_ACOES_FECHADA);
    expect(ALTURA_BARRA_ACOES_ABERTA).toBeGreaterThanOrEqual(24); // seletor legível, tamanho intermediário
  });
});
