import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { LARGURA_PAINEL_FICHA, VERSAO } from "./constantes";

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
    // Ação nasce no tamanho do painel: sem flash de menu menor.
    expect(manifest.action.width).toBe(LARGURA_PAINEL_FICHA);
    expect(manifest.action.height).toBeLessThan(600);
    // Identidade principal: nada de "(proto rolador)" na v0.13.0.
    expect(manifest.name).toBe("Degraus de Dados");
    expect(JSON.stringify(manifest)).not.toContain("proto");
  });

  it("versão de todo manifest publicado cabe em 16 caracteres", () => {
    // Limite do Owlbear: "0.0.1-proto-rolador" (19) foi recusada.
    // Varre principal, retornos e protótipos em docs/.
    const manifests = readdirSync("docs").filter(
      (nome) => nome.startsWith("manifest") && nome.endsWith(".json"),
    );
    expect(manifests.length).toBeGreaterThan(0);
    for (const nome of manifests) {
      const manifest = JSON.parse(readFileSync(`docs/${nome}`, "utf8"));
      expect(manifest.version.length, nome).toBeLessThanOrEqual(16);
    }
    expect(VERSAO.length).toBeLessThanOrEqual(16);
  });
});
