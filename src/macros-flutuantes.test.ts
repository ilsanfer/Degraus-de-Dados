import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { Ficha } from "./ficha";
import {
  categoriasVisiveis, deveMostrarFlutuantes, detalheItemFlutuante,
  listarMacrosFlutuantes, motivoSemSaldo, notaListaApagada,
  proximoSubmenu, tamanhoFlutuantes, temMacrosFlutuantes,
  topoFlutuantes, type EstadoFlutuante,
} from "./macros-flutuantes";
import { CASAS_PADRAO } from "./talentos";

const ficha = (p: Partial<Ficha> = {}): Ficha => ({
  versao: 1, id: "f1", tokenId: "t1", tipo: "jogador", categoria: null,
  nivel: 4, xp: 0, ancestralidade: "", origem: "", profissao: "",
  atributos: { FOR: 2, DES: 4, INT: 3, VON: 2 }, exaustao: 0,
  vantagem: false, desvantagem: false, condicoes: [],
  talentos: [
    { id: "tal1", nome: "Corte Preciso", texto: "",
      casas: { ...CASAS_PADRAO, alvoTipo: "ameacas", atributo: "DES",
        danoFaces: 6 } },
    { id: "tal2", nome: "Passo de Sombra", texto: "",
      casas: { ...CASAS_PADRAO, quando: "reacao", ajustePm: 2 } },
    { id: "tal3", nome: "Legado de chips", texto: "[Teste DES]" },
    { id: "tal4", nome: "", texto: "" },
  ],
  equipamentos: [
    { id: "eq1", nome: "Espada", descricao: "Lâmina curta.",
      macro: { ataque: "DES", alcance: "curto", danoFaces: 8,
        bloqueioFaces: 0, bloqueiosGratuitos: 0 } },
    { id: "eq2", nome: "Escudo", descricao: "",
      macro: { ataque: "sem", alcance: "curto", danoFaces: 0,
        bloqueioFaces: 6, bloqueiosGratuitos: 1 } },
    { id: "eq3", nome: "Corda", descricao: "15 metros." },
  ],
  riquezas: {}, notas: [],
  rp: { ancestralidade: "", origem: "", profissao: "" },
  ...p,
});

const saldos = { pa: 2, par: 1, pm: 9 };

describe("macros flutuantes v4: lista e custos", () => {
  it("talento por casas declara PA/PR + PM; legado e vazio não flutuam", () => {
    const listas = listarMacrosFlutuantes(ficha(), saldos);
    expect(listas.talentos).toEqual([
      { id: "tal1", categoria: "talentos", nome: "Corte Preciso",
        custoRotulo: "1 PA · 2 PM", motivo: null },
      { id: "tal2", categoria: "talentos", nome: "Passo de Sombra",
        custoRotulo: "1 PR · 2 PM", motivo: null },
    ]);
  });

  it("item vira uma pílula por ação, com custo de cada uma", () => {
    const listas = listarMacrosFlutuantes(ficha(), saldos);
    expect(listas.itens.map((m) => [m.nome, m.custoRotulo, m.acao]))
      .toEqual([
        ["Espada · Ataque DES", "1 PA · 0 PM", "ataque"],
        ["Espada · Dano d8", "sem custo", "dano"],
        ["Escudo · Bloqueio d6", "grátis (1 restam) · 0 PM", "bloqueio"],
      ]);
  });

  it("2 PA declara e cobra 2 PA", () => {
    const f = ficha({ talentos: [{ id: "t", nome: "Investida", texto: "",
      casas: { ...CASAS_PADRAO, quando: "propria-2pa" } }] });
    expect(listarMacrosFlutuantes(f, { pa: 1, par: 1, pm: 9 })
      .talentos[0]).toMatchObject(
      { custoRotulo: "2 PA · 0 PM", motivo: "sem 2 PA" });
    expect(listarMacrosFlutuantes(f, saldos).talentos[0].motivo)
      .toBeNull();
  });

  it("detalhe do item para o cartão junta descrição e ações", () => {
    expect(detalheItemFlutuante(ficha().equipamentos[0]))
      .toContain("Ataque DES · 1 PA");
    expect(detalheItemFlutuante(ficha().equipamentos[0]))
      .toContain("dano d8");
    expect(detalheItemFlutuante(ficha().equipamentos[1]))
      .toContain("Bloqueio d6 · 1 grátis/turno");
  });
});

describe("macros flutuantes v4: sem saldo apaga com motivo", () => {
  it("sem PA/PR: própria e reação apagam; dano e bloqueio grátis não", () => {
    const listas = listarMacrosFlutuantes(ficha(),
      { pa: 0, par: 0, pm: 9 });
    expect(listas.talentos.map((m) => m.motivo))
      .toEqual(["sem PA", "sem PR/PA"]);
    expect(listas.itens.map((m) => m.motivo))
      .toEqual(["sem PA", null, null]);
  });

  it("reação sem PR mas com PA continua disponível (fallback do fundo)", () => {
    const listas = listarMacrosFlutuantes(ficha(),
      { pa: 1, par: 0, pm: 9 });
    expect(listas.talentos[1].motivo).toBeNull();
  });

  it("sem PM apaga com motivo, junto do PA quando faltam os dois", () => {
    expect(motivoSemSaldo({ pa: 1, pm: 2 }, { pa: 0, par: 1, pm: 1 }))
      .toBe("sem PA · sem PM");
    const listas = listarMacrosFlutuantes(ficha(),
      { pa: 2, par: 1, pm: 1 });
    expect(listas.talentos.map((m) => m.motivo))
      .toEqual(["sem PM", "sem PM"]);
    expect(listas.itens.every((m) => m.motivo === null)).toBe(true);
  });

  it("acima do teto apaga com motivo próprio", () => {
    const f = ficha({ talentos: [{ id: "t", nome: "Cara", texto: "",
      casas: { ...CASAS_PADRAO, alvoTipo: "ameacas", atributo: "DES",
        danoFaces: 12, condicao: "grave" } }] });
    expect(listarMacrosFlutuantes(f, saldos).talentos[0].motivo)
      .toBe("acima do teto");
  });

  it("categoria só apaga quando todos os macros dela apagam", () => {
    const semNada = categoriasVisiveis(listarMacrosFlutuantes(
      ficha(), { pa: 0, par: 0, pm: 0 }));
    expect(semNada[0]).toMatchObject(
      { categoria: "talentos", apagada: true, motivo: "sem saldo" });
    // Itens têm dano sem custo e bloqueio grátis: não apaga.
    expect(semNada[1]).toMatchObject(
      { categoria: "itens", apagada: false, motivo: null });
    const semPm = categoriasVisiveis(listarMacrosFlutuantes(
      ficha(), { pa: 2, par: 1, pm: 0 }));
    expect(semPm[0]).toMatchObject({ apagada: true, motivo: "sem PM" });
  });

  it("nota da lista só quando a categoria inteira está apagada", () => {
    const listas = listarMacrosFlutuantes(ficha(),
      { pa: 2, par: 1, pm: 0 });
    expect(notaListaApagada(listas.talentos))
      .toBe("Indisponível agora — sem PM");
    expect(notaListaApagada(listas.itens)).toBeNull();
    expect(notaListaApagada([])).toBeNull();
  });
});

describe("macros flutuantes v4: repouso, submenu e Voltar", () => {
  it("repouso só mostra categoria com macro (sem itens, só Talentos)", () => {
    const semItens = listarMacrosFlutuantes(
      ficha({ equipamentos: [] }), saldos);
    expect(categoriasVisiveis(semItens).map((c) => c.rotulo))
      .toEqual(["Talentos"]);
    expect(categoriasVisiveis(semItens)[0].quantidade).toBe(2);
    const vazia = listarMacrosFlutuantes(
      ficha({ talentos: [], equipamentos: [] }), saldos);
    expect(categoriasVisiveis(vazia)).toEqual([]);
    expect(temMacrosFlutuantes(vazia)).toBe(false);
    expect(temMacrosFlutuantes(semItens)).toBe(true);
  });

  it("abrir troca repouso pela lista; Voltar/macro/desselecionar recolhem", () => {
    expect(proximoSubmenu(null, { tipo: "abrir", categoria: "talentos" }))
      .toBe("talentos");
    expect(proximoSubmenu("talentos", { tipo: "abrir", categoria: "itens" }))
      .toBe("itens");
    expect(proximoSubmenu("talentos", { tipo: "voltar" })).toBeNull();
    expect(proximoSubmenu("itens", { tipo: "macro" })).toBeNull();
    expect(proximoSubmenu("itens", { tipo: "desselecionar" })).toBeNull();
  });
});

describe("macros flutuantes v4: quando nada flutua", () => {
  const base: EstadoFlutuante = {
    faseCombate: "combate", selecaoQuantidade: 1, participante: true,
    podeComandar: true, temMacros: true, painelAberto: false,
    macroEmCurso: false,
  };

  it("token único em combate iniciado, comandável e com macro: flutua", () => {
    expect(deveMostrarFlutuantes(base)).toBe(true);
  });

  it("fora de combate, grupo, painel aberto e afins: nada", () => {
    expect(deveMostrarFlutuantes(
      { ...base, faseCombate: "preparando" })).toBe(false);
    expect(deveMostrarFlutuantes(
      { ...base, faseCombate: "encerrado" })).toBe(false);
    expect(deveMostrarFlutuantes(
      { ...base, selecaoQuantidade: 0 })).toBe(false);
    expect(deveMostrarFlutuantes(
      { ...base, selecaoQuantidade: 3 })).toBe(false);
    expect(deveMostrarFlutuantes(
      { ...base, participante: false })).toBe(false);
    expect(deveMostrarFlutuantes(
      { ...base, podeComandar: false })).toBe(false);
    expect(deveMostrarFlutuantes(
      { ...base, temMacros: false })).toBe(false);
    expect(deveMostrarFlutuantes(
      { ...base, painelAberto: true })).toBe(false);
    expect(deveMostrarFlutuantes(
      { ...base, macroEmCurso: true })).toBe(false);
  });
});

describe("macros flutuantes v4: tamanho contido no limite esquerdo", () => {
  it("topo abaixo do botão do plugin; celular desce mais", () => {
    expect(topoFlutuantes(1280)).toBe(56);
    expect(topoFlutuantes(390)).toBe(86);
  });

  it("largura/altura medidas são contidas na tela", () => {
    expect(tamanhoFlutuantes(
      { largura: 132, altura: 64 }, { largura: 1280, altura: 800 }))
      .toEqual({ largura: 132, altura: 64 });
    const grande = tamanhoFlutuantes(
      { largura: 900, altura: 2000 }, { largura: 390, altura: 700 });
    expect(grande.largura).toBeLessThanOrEqual(300);
    expect(grande.altura).toBeLessThanOrEqual(700 - 86 - 12);
    expect(tamanhoFlutuantes(
      { largura: 10, altura: 5 }, { largura: 1280, altura: 800 }))
      .toEqual({ largura: 96, altura: 34 });
  });
});

describe("macros flutuantes v4: fiação fundo/página/painel", () => {
  const fundo = readFileSync("src/fundo.ts", "utf8");
  const pagina = readFileSync("src/macros-flutuantes-pagina.ts", "utf8");
  const css = readFileSync("src/estilo-flutuantes.css", "utf8");
  const painel = readFileSync("src/painel.ts", "utf8");
  const vite = readFileSync("vite.config.ts", "utf8");

  it("página própria no build, popover no limite esquerdo", () => {
    expect(vite).toContain("macros.html");
    expect(fundo).toContain("POPOVER_FLUTUANTES");
    expect(fundo).toContain("macros.html");
    expect(fundo).toContain("topoFlutuantes");
  });

  it("aberto: submenus somem, só macros + Voltar por último", () => {
    expect(pagina).toContain("data-voltar");
    expect(pagina).toContain("←");
    expect(pagina).toContain("Voltar");
    // Voltar é o último item da lista aberta.
    expect(pagina.indexOf("data-macro"))
      .toBeLessThan(pagina.indexOf("data-voltar"));
  });

  it("pílulas pequenas semitransparentes, apagadas com motivo", () => {
    expect(css).toContain("opacity:.84");
    expect(css).toContain("border-radius:999px");
    expect(css).toContain(".flutuante-apagada");
    expect(pagina).toContain("flutuante-motivo");
  });

  it("macro abre cartão inferior esquerdo e fecha a ficha", () => {
    expect(fundo).toContain("flutuante-macro");
    expect(fundo).toContain("abrirCartaoMacro");
    expect(painel).toContain("item-balao");
  });
});
