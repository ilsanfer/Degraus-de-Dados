import { describe, expect, it } from "vitest";
import {
  CD_PADRAO_POPUP, ajustarCd, ajustarModificador, definirCd, analisarConjunto,
  TIPOS_ROLAGEM, adicionarDadoSelecao, aplicarPisoDano,
  clicarDadoSelecao, pisoDado, removerDadoSelecao,
  precisaPerguntarAtributo, simularCustoRiqueza,
  tipoContaIniciativa, tipoPedeAtributoCd, tipoRolagemValido,
  conjuntoDaSelecao, dadosPadraoTeste, deslocarSelecaoDegrau,
  ErroRolador, grauResultado, selecaoDeDados,
  MAX_DADOS, montarNotacao, previaSelecao, rolarConjunto, rolarDado,
  AREA_DADOS, lugaresDados, selecaoPadrao, totalSelecao,
  validarDadosMesa,
} from "./rolador";

/** Aleatório determinístico: devolve os valores dados em fila. */
const fila = (valores: number[]) => {
  let i = 0;
  return () => valores[i++ % valores.length];
};

describe("rolador nativo (protótipo)", () => {
  it("conjunto padrão 2d8 e degraus do sistema", () => {
    expect(analisarConjunto("2d8")).toEqual([{ quantidade: 2, faces: 8 }]);
    expect(analisarConjunto("d8+d10")).toEqual([
      { quantidade: 1, faces: 8 }, { quantidade: 1, faces: 10 }]);
    for (const faces of [4, 6, 8, 10, 12]) {
      expect(analisarConjunto(`1d${faces}`)[0].faces).toBe(faces);
    }
    expect(analisarConjunto(" 2D8 ")).toEqual([{ quantidade: 2, faces: 8 }]);
  });

  it("recusa fora dos degraus, lixo e excesso com erro claro", () => {
    expect(() => analisarConjunto("1d20")).toThrow(ErroRolador);
    expect(() => analisarConjunto("1d20")).toThrow(/degrau/);
    expect(() => analisarConjunto("")).toThrow(ErroRolador);
    expect(() => analisarConjunto("abc")).toThrow(ErroRolador);
    expect(() => analisarConjunto("2d8-1")).toThrow(ErroRolador);
    expect(() => analisarConjunto(`${MAX_DADOS + 1}d8`)).toThrow(ErroRolador);
    expect(() => analisarConjunto("0d8")).toThrow(ErroRolador);
  });

  it("seletor por botões: padrão 2d8 ao abrir o menu", () => {
    const selecao = selecaoPadrao();
    expect(conjuntoDaSelecao(selecao)).toBe("2d8");
    expect(totalSelecao(selecao)).toBe(2);
    expect(previaSelecao(selecao, 1)).toBe("2d8 + 1");
    expect(previaSelecao(selecao, 0)).toBe("2d8");
    expect(previaSelecao(selecao, -1)).toBe("2d8 − 1");
  });

  it("seletor em par: clique troca um dos dois, de novo forma o par", () => {
    // Pedido do Mestre (2026-12-29): sem botão de tirar.
    let dados = [8, 8];
    dados = clicarDadoSelecao(dados, 10, 2);
    expect(dados).toEqual([8, 10]);
    expect(conjuntoDaSelecao(selecaoDeDados(dados))).toBe("d8+d10");
    dados = clicarDadoSelecao(dados, 10, 2);
    expect(dados).toEqual([10, 10]);
    expect(conjuntoDaSelecao(selecaoDeDados(dados))).toBe("2d10");
    // Terceiro dado entra e o mais antigo sai (fila dos cliques).
    dados = clicarDadoSelecao(dados, 6, 2);
    expect(dados).toEqual([10, 6]);
    dados = clicarDadoSelecao(dados, 6, 2);
    expect(dados).toEqual([6, 6]);
    // Clicar no par já formado não muda; degrau fora do
    // sistema também não.
    expect(clicarDadoSelecao(dados, 6, 2)).toEqual([6, 6]);
    expect(clicarDadoSelecao(dados, 20, 2)).toEqual([6, 6]);
    // Seleção curta completa com o clicado; longa fica com os
    // mais recentes, sempre no total pedido.
    expect(clicarDadoSelecao([8], 10, 2)).toEqual([8, 10]);
    expect(clicarDadoSelecao([], 12, 2)).toEqual([12, 12]);
    expect(clicarDadoSelecao([4, 6, 8], 10, 2)).toEqual([8, 10]);
  });

  it("seletor de dano: nasce um dado, clique adiciona mais", () => {
    // Pedido do Mestre (2026-12-29): dano permite selecionar
    // mais de um dado; clique direito tira um, sem zerar.
    let dados = [8];
    dados = adicionarDadoSelecao(dados, 10);
    expect(dados).toEqual([8, 10]);
    dados = adicionarDadoSelecao(dados, 10);
    expect(dados).toEqual([8, 10, 10]);
    expect(conjuntoDaSelecao(selecaoDeDados(dados))).toBe("d8+2d10");
    dados = removerDadoSelecao(dados, 10);
    expect(dados).toEqual([8, 10]);
    dados = removerDadoSelecao(dados, 8);
    expect(dados).toEqual([10]);
    // Nunca zera e degrau fora do sistema não muda nada.
    expect(removerDadoSelecao(dados, 10)).toEqual([10]);
    expect(adicionarDadoSelecao(dados, 20)).toEqual([10]);
    expect(removerDadoSelecao([8, 10], 6)).toEqual([8, 10]);
    // Teto da rolagem respeitado.
    const cheio = Array.from({ length: MAX_DADOS }, () => 8);
    expect(adicionarDadoSelecao(cheio, 12)).toEqual(cheio);
  });

  it("guia Dados: modificador +/− ajustável, preso a ±99", () => {
    expect(ajustarModificador(0, 1)).toBe(1);
    expect(ajustarModificador(0, -1)).toBe(-1);
    expect(ajustarModificador(99, 1)).toBe(99);
    expect(ajustarModificador(-99, -1)).toBe(-99);
    // Prévia da rolagem avulsa usa o modificador, sem atributo/CD.
    expect(previaSelecao(selecaoPadrao(), ajustarModificador(0, 2)))
      .toBe("2d8 + 2");
  });

  it("notação completa com bônus do atributo", () => {
    expect(montarNotacao("2d8", 1)).toBe("2d8+1");
    expect(montarNotacao("2d8", 0)).toBe("2d8");
    expect(montarNotacao("d8+d10", -1)).toBe("d8+d10-1");
  });

  it("rola dados individuais, soma e total com bônus", () => {
    // x % 8 + 1: 6 -> 7, 1 -> 2.
    const r = rolarConjunto("2d8", 1, fila([6, 1]));
    expect(r.dados).toEqual([
      { faces: 8, valor: 7 }, { faces: 8, valor: 2 }]);
    expect(r.somaDados).toBe(9);
    expect(r.total).toBe(10);
    expect(r.notacao).toBe("2d8+1");
    expect(r.resumo).toBe("[7, 2] 9 + 1 = 10");
  });

  it("bônus zero e negativo no resumo", () => {
    expect(rolarConjunto("1d12", 0, fila([11])).resumo).toBe("[12] = 12");
    const r = rolarConjunto("2d6", -1, fila([0, 5]));
    expect(r.total).toBe(6);
    expect(r.resumo).toBe("[1, 6] 7 − 1 = 6");
  });

  it("conjunto misto rola cada degrau com suas faces", () => {
    const r = rolarConjunto("d4+d12", 2, fila([3, 10]));
    expect(r.dados).toEqual([
      { faces: 4, valor: 4 }, { faces: 12, valor: 11 }]);
    expect(r.total).toBe(17);
  });

  it("dado justo: rejeita faixa enviesada e fica em 1..faces", () => {
    // Para d6, limite = floor(2^32/6)*6; valor no limite é rejeitado.
    const limite = Math.floor(2 ** 32 / 6) * 6;
    expect(rolarDado(6, fila([limite, 4]))).toBe(5);
    for (let i = 0; i < 200; i += 1) {
      const v = rolarDado(10);
      expect(v).toBeGreaterThanOrEqual(1);
      expect(v).toBeLessThanOrEqual(10);
    }
  });

});

import { readFileSync } from "node:fs";
import {
  COR_NUMERO, CORES_DEGRAU, escurecerCor, girarVec, malhaDoDado,
  posicaoNumeroD4, trajetoriaDado, valorAssentado,
} from "./rolador";

describe("geometria verdadeira e física (0.0.4)", () => {
  it("degradê aprovado, número preto puro, sem sombra", () => {
    expect(CORES_DEGRAU).toEqual({
      4: "#c62828", 6: "#ef6c00", 8: "#f9a825",
      10: "#66bb6a", 12: "#90caf9",
    });
    expect(COR_NUMERO).toBe("#000");
    const css = readFileSync(new URL("./estilo-mesa.css", import.meta.url), "utf8");
    // Sem sombra projetada de dado/caixa; text-shadow só como
    // halo de contraste do texto sobre o mapa (0.0.13).
    expect(css).not.toMatch(/box-shadow|drop-shadow/);
    const mesa = readFileSync(new URL("./mesa.ts", import.meta.url), "utf8");
    expect(mesa).toContain("COR_NUMERO");
    expect(mesa).not.toMatch(/shadow/i);
    expect(escurecerCor("#c62828", 0.5)).toBe("#631414");
  });

  it("malha poliédrica real: vértices, faces e Euler por degrau", () => {
    const esperado: Record<number, { v: number; forma: number }> = {
      4: { v: 4, forma: 3 }, 6: { v: 8, forma: 4 }, 8: { v: 6, forma: 3 },
      10: { v: 12, forma: 4 }, 12: { v: 20, forma: 5 },
    };
    for (const faces of [4, 6, 8, 10, 12]) {
      const malha = malhaDoDado(faces);
      expect(malha.vertices).toHaveLength(esperado[faces].v);
      expect(malha.listaFaces).toHaveLength(faces);
      // Euler: V - E + F = 2, com E = soma dos lados das faces / 2.
      const lados = malha.listaFaces.reduce((s, f) => s + f.vertices.length, 0);
      expect(malha.listaFaces.every(
        (f) => f.vertices.length === esperado[faces].forma)).toBe(true);
      expect(malha.vertices.length - lados / 2 + faces).toBe(2);
      // Faces planas: todos os vértices à mesma distância do plano.
      for (const face of malha.listaFaces) {
        const distancias = face.vertices.map((vi) => {
          const v = malha.vertices[vi];
          return v[0] * face.normal[0] + v[1] * face.normal[1]
            + v[2] * face.normal[2];
        });
        expect(Math.max(...distancias) - Math.min(...distancias))
          .toBeLessThan(1e-9);
      }
      // Valores 1..faces, opostas somando faces+1 (exceto d4).
      expect(new Set(malha.listaFaces.map((f) => f.valor)).size).toBe(faces);
      if (faces !== 4) {
        for (const face of malha.listaFaces) {
          const oposta = malha.listaFaces.find((f) =>
            f.normal[0] * face.normal[0] + f.normal[1] * face.normal[1]
            + f.normal[2] * face.normal[2] < -0.999);
          expect(oposta!.valor + face.valor).toBe(faces + 1);
        }
      }
      // Malha pré-computada e reutilizada (performance).
      expect(malhaDoDado(faces)).toBe(malha);
    }
  });

  it("números do d4 dentro das faces, recuados dos vértices", () => {
    const malha = malhaDoDado(4);
    for (const face of malha.listaFaces) {
      const [a, b, c] = face.vertices.map((vi) => malha.vertices[vi]);
      for (const vi of face.vertices) {
        const p = posicaoNumeroD4(malha.vertices[vi], face.centroide);
        // Coordenadas baricêntricas no triângulo: todas > 0,1
        // (interior de verdade, longe das arestas e do vértice).
        const v0 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
        const v1 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
        const v2 = [p[0] - a[0], p[1] - a[1], p[2] - a[2]];
        const d00 = v0[0] ** 2 + v0[1] ** 2 + v0[2] ** 2;
        const d01 = v0[0] * v1[0] + v0[1] * v1[1] + v0[2] * v1[2];
        const d11 = v1[0] ** 2 + v1[1] ** 2 + v1[2] ** 2;
        const d20 = v2[0] * v0[0] + v2[1] * v0[1] + v2[2] * v0[2];
        const d21 = v2[0] * v1[0] + v2[1] * v1[1] + v2[2] * v1[2];
        const den = d00 * d11 - d01 * d01;
        const u = (d11 * d20 - d01 * d21) / den;
        const v = (d00 * d21 - d01 * d20) / den;
        for (const peso of [1 - u - v, u, v]) {
          expect(peso).toBeGreaterThan(0.1);
          expect(peso).toBeLessThan(0.75);
        }
      }
    }
    const mesa = readFileSync(new URL("./mesa.ts", import.meta.url), "utf8");
    expect(mesa).toContain("posicaoNumeroD4");
  });

  it("d10 de jogo: proporção física e número dentro da pipa", () => {
    const malha = malhaDoDado(10);
    const ys = malha.vertices.map((v) => Math.abs(v[1]));
    const cintura = Math.max(...malha.vertices.map(
      (v) => Math.hypot(v[0], v[2])));
    // Ponta a ponta / cintura ≈ 22/16 do dado físico.
    expect(Math.max(...ys) / cintura).toBeCloseTo(1.375, 2);
    for (const face of malha.listaFaces) {
      // Número no incentro: raio inscrito positivo e maior que o
      // do centroide dos vértices (extremidade larga da pipa).
      expect(face.numeroRaio).toBeGreaterThan(0.12);
      expect(face.numeroPosicao).not.toEqual(face.centroide);
    }
    const mesa = readFileSync(new URL("./mesa.ts", import.meta.url), "utf8");
    expect(mesa).toContain("numeroPosicao");
    expect(mesa).toContain("numeroRaio");
  });

  it("física assenta na face do valor sorteado, em todos os degraus", () => {
    for (const faces of [4, 6, 8, 10, 12]) {
      for (let valor = 1; valor <= faces; valor += 1) {
        const t = trajetoriaDado(faces, valor, 12345 + valor * 97);
        expect(t.valorFinal).toBe(valor);
        expect(t.tentativas).toBeLessThanOrEqual(240);
        const n = t.quadros.length;
        const q: [number, number, number, number] = [
          t.quadros[n - 4], t.quadros[n - 3],
          t.quadros[n - 2], t.quadros[n - 1],
        ];
        expect(valorAssentado(malhaDoDado(faces), q)).toBe(valor);
        // Face assentada plana: normal alinhada ao cima (baixo no d4).
        const face = malhaDoDado(faces).listaFaces
          .find((f) => f.valor === valor)!;
        const y = girarVec(q, face.normal)[1] * (faces === 4 ? -1 : 1);
        expect(y).toBeGreaterThan(0.999);
        // Duração de rolagem razoável, sem arrastar.
        expect(t.duracaoMs).toBeGreaterThan(500);
        expect(t.duracaoMs).toBeLessThan(2600);
      }
    }
  });

  it("trajetória é física: cai, quica com perda e para na mesa", () => {
    const t = trajetoriaDado(8, 6, 999);
    const alturas: number[] = [];
    for (let i = 0; i < t.quadros.length; i += 7) alturas.push(t.quadros[i + 1]);
    // Começa no ar, termina assentado perto do plano.
    expect(alturas[0]).toBeGreaterThan(1.5);
    expect(alturas[alturas.length - 1]).toBeLessThan(1.05);
    // Nunca atravessa o plano da mesa (centro acima do apoio mínimo).
    expect(Math.min(...alturas)).toBeGreaterThan(0.3);
    // Determinística pela semente: mesma trajetória em todo cliente.
    const outra = trajetoriaDado(8, 6, 999);
    expect([...outra.quadros]).toEqual([...t.quadros]);
  });
  it("grau do teste nos limites ±4 da CD (Beta v1.9 §1.3)", () => {
    // CD 10: crítico a partir de 14, falha crítica até 6.
    expect(grauResultado(14, 10)).toEqual(
      { rotulo: "SUCESSO CRÍTICO", cor: "#90caf9" });
    expect(grauResultado(20, 10).rotulo).toBe("SUCESSO CRÍTICO");
    expect(grauResultado(13, 10)).toEqual(
      { rotulo: "SUCESSO", cor: "#66bb6a" });
    expect(grauResultado(10, 10).rotulo).toBe("SUCESSO");
    expect(grauResultado(9, 10)).toEqual(
      { rotulo: "FALHA", cor: "#ef6c00" });
    expect(grauResultado(7, 10).rotulo).toBe("FALHA");
    expect(grauResultado(6, 10)).toEqual(
      { rotulo: "FALHA CRÍTICA", cor: "#c62828" });
    expect(grauResultado(2, 10).rotulo).toBe("FALHA CRÍTICA");
  });
});

describe("0.0.8: popup condensado", () => {
  it("atributo só pergunta quando o macro não definiu; CD padrão 9", () => {
    expect(precisaPerguntarAtributo("FOR")).toBe(false);
    expect(precisaPerguntarAtributo(null)).toBe(true);
    expect(precisaPerguntarAtributo(undefined)).toBe(true);
    expect(CD_PADRAO_POPUP).toBe(9);
    expect(ajustarCd(9, 1)).toBe(10);
    expect(ajustarCd(0, -1)).toBe(0);
    // CD digitável (v0.13.7): trava em 0..99, inteiro.
    expect(definirCd(14)).toBe(14);
    expect(definirCd(140)).toBe(99);
    expect(definirCd(-3)).toBe(0);
    expect(definirCd(9.6)).toBe(10);
  });
});

describe("0.0.8: tipos de rolagem do popup", () => {
  it("quatro tipos; só Teste pede atributo/CD e conta iniciativa", () => {
    expect(TIPOS_ROLAGEM.map((t) => t.rotulo)).toEqual([
      "Comum", "Teste de Dificuldade", "Dano", "Riqueza"]);
    for (const t of TIPOS_ROLAGEM) {
      expect(tipoContaIniciativa(t.id)).toBe(t.id === "teste");
      expect(tipoPedeAtributoCd(t.id)).toBe(t.id === "teste");
    }
    expect(tipoRolagemValido("dano")).toBe("dano");
    expect(tipoRolagemValido("lixo")).toBe("teste");
  });
});

describe("0.0.8: dano e riqueza do PDF (§1.8/§4.1)", () => {
  it("Piso de Dano em alvo único: metade do máximo por dado", () => {
    expect([4, 6, 8, 10, 12].map((f) => pisoDado(f, 1)))
      .toEqual([2, 3, 4, 5, 6]);
    expect(pisoDado(8, 7)).toBe(7);
    const r = aplicarPisoDano(
      [{ faces: 8, valor: 2 }, { faces: 6, valor: 6 }], false);
    expect(r.bruto).toBe(8);
    expect(r.final).toBe(10);
  });
  it("dano em área não usa piso: valor bruto", () => {
    const r = aplicarPisoDano(
      [{ faces: 8, valor: 2 }, { faces: 6, valor: 1 }], true);
    expect(r.bruto).toBe(3);
    expect(r.final).toBe(3);
  });
  it("riqueza: 1 desce o dado, outro resultado mantém", () => {
    const fila = [1, 5, 1];
    const r = simularCustoRiqueza(2, 10, 3, () => fila.shift()!);
    expect(r.passos).toEqual([
      { dado: 10, valor: 1, depois: 8 },
      { dado: 8, valor: 5, depois: 8 },
      { dado: 8, valor: 1, depois: 6 }]);
    expect(r.compraRealiza).toBe(true);
    expect(r.dadoFinal).toBe(6);
    expect(r.categoriaFinal).toBe(2);
  });
  it("1 no d4 esgota: antes de completar não compra nem perde", () => {
    const r = simularCustoRiqueza(2, 4, 3, () => 1);
    expect(r.passos).toHaveLength(1);
    expect(r.compraRealiza).toBe(false);
    expect(r.dadoFinal).toBe(4);
    expect(r.categoriaFinal).toBe(2);
  });
  it("esgotar na última rolagem realiza e cai de categoria", () => {
    const r = simularCustoRiqueza(2, 4, 1, () => 1);
    expect(r.compraRealiza).toBe(true);
    expect(r.esgotou).toBe(true);
    expect(r.dadoFinal).toBeNull();
    expect(r.categoriaFinal).toBe(1);
    const cat1 = simularCustoRiqueza(1, 4, 1, () => 1);
    expect(cat1.categoriaFinal).toBe(0);
  });
});

describe("0.0.13: dados contidos na área direita da tela", () => {
  it("lançamento e assentamento dentro de x 66–96%, y 24–70%", () => {
    for (const n of [1, 2, 4, 8, 12]) {
      for (const lugar of lugaresDados(1366, 768, n)) {
        // Extremos da trajetória: px -3,4..2 (raio ~1), py até 2,9.
        expect(lugar.centroX - 4.4 * lugar.escala)
          .toBeGreaterThanOrEqual(1366 * AREA_DADOS.x0 - 1);
        expect(lugar.centroX + 3 * lugar.escala)
          .toBeLessThanOrEqual(1366 * AREA_DADOS.x1 + 1);
        expect(lugar.baseY - 3.9 * lugar.escala)
          .toBeGreaterThanOrEqual(768 * AREA_DADOS.y0 - 1);
        expect(lugar.baseY + 1.1 * lugar.escala)
          .toBeLessThanOrEqual(768 * AREA_DADOS.y1 + 1);
      }
    }
  });
});

describe("v0.13.1: dado da mesa validado (P0 9)", () => {
  it("recusa d20, valor 0, acima das faces e não inteiro", () => {
    expect(validarDadosMesa([{ faces: 20, valor: 20 }])).toEqual([]);
    expect(validarDadosMesa([{ faces: 8, valor: 0 }])).toEqual([]);
    expect(validarDadosMesa([{ faces: 8, valor: 9 }])).toEqual([]);
    expect(validarDadosMesa([{ faces: 8, valor: 2.5 }])).toEqual([]);
    expect(validarDadosMesa("lixo")).toEqual([]);
    expect(validarDadosMesa(null)).toEqual([]);
  });
  it("limita a 12 dados e mantém os válidos", () => {
    const muitos = Array.from({ length: 500 },
      () => ({ faces: 8, valor: 5 }));
    expect(validarDadosMesa(muitos)).toHaveLength(12);
    expect(validarDadosMesa([{ faces: 4, valor: 4 }]))
      .toEqual([{ faces: 4, valor: 4 }]);
  });
});

describe("vantagem/desvantagem por degrau (v0.15.6)", () => {
  it("par padrão do Teste já nasce deslocado na escada", () => {
    expect(dadosPadraoTeste(null)).toEqual([8, 8]);
    expect(dadosPadraoTeste("vantagem")).toEqual([10, 10]);
    expect(dadosPadraoTeste("desvantagem")).toEqual([6, 6]);
    // E o clique troca um dos dois já deslocados, sem
    // deslocar de novo: vantagem 2d10 + clique d12 = d10+d12.
    expect(clicarDadoSelecao(dadosPadraoTeste("vantagem"), 12, 2))
      .toEqual([10, 12]);
    expect(clicarDadoSelecao(dadosPadraoTeste("desvantagem"), 4, 2))
      .toEqual([6, 4]);
  });

  it("2d8 vira 2d10 com vantagem e 2d6 com desvantagem", () => {
    expect(conjuntoDaSelecao(deslocarSelecaoDegrau(selecaoPadrao(), 1)))
      .toBe("2d10");
    expect(conjuntoDaSelecao(deslocarSelecaoDegrau(selecaoPadrao(), -1)))
      .toBe("2d6");
    expect(conjuntoDaSelecao(deslocarSelecaoDegrau({ 12: 1 }, 1)))
      .toBe("d12");
    expect(conjuntoDaSelecao(deslocarSelecaoDegrau({ 4: 1 }, -1)))
      .toBe("d4");
  });
});
