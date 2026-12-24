import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { LARGURA_PAINEL, VERSAO } from "./constantes";

// Cache/versionamento: manifest, package e URLs ?v= precisam andar juntos,
// senão o Owlbear serve bundle velho (bug já visto). Este teste trava isso.
describe("versão única em todos os lugares", () => {
  it("manifest e package batem com VERSAO e URLs versionadas", () => {
    const manifest = JSON.parse(readFileSync("public/manifest.json", "utf8"));
    const pkg = JSON.parse(readFileSync("package.json", "utf8"));
    expect(manifest.version).toBe(VERSAO);
    expect(pkg.version).toBe(VERSAO);
    expect(manifest.background_url).toContain(`?v=${VERSAO}`);
    expect(manifest.action.popover).toContain(`?v=${VERSAO}`);
    // Popover da ação alinhado ao painel customizado: 360×600 no
    // manifest fazia o menu nascer largo/alto e opaco no reteste.
    expect(manifest.action.width).toBe(LARGURA_PAINEL);
    expect(manifest.action.height).toBeLessThan(600);
  });
});
