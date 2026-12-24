import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { VERSAO } from "./constantes";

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
  });
});
