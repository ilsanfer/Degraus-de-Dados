import { describe, expect, it } from "vitest";
import {
  ALTURA_BARRA_ACOES_ABERTA,
  ALTURA_BARRA_ACOES_FECHADA,
  LARGURA_BARRA_ACOES_ABERTA,
  VERSAO,
} from "./constantes";

describe("expansão do botão +", () => {
  it("é uma pílula baixa só para o seletor de dono", () => {
    expect(VERSAO).toBe("0.3.2");
    expect(LARGURA_BARRA_ACOES_ABERTA).toBeLessThanOrEqual(112);
    expect(ALTURA_BARRA_ACOES_ABERTA).toBeLessThanOrEqual(26);
    expect(ALTURA_BARRA_ACOES_ABERTA).toBeLessThan(ALTURA_BARRA_ACOES_FECHADA);
  });
});
