import { describe, expect, it } from "vitest";
import {
  MAX_ENTRADAS_BIBLIOTECA, atualizarBibliotecaComTokensJogador,
  filtrarBiblioteca, gradeParaCenaAtual, gravarBibliotecaLocal,
  gravarResumoImportacao, lerArquivoBiblioteca,
  lerArquivoBibliotecaDetalhado, lerBibliotecaLocal,
  lerResumoImportacao, mesclarBiblioteca, normalizarEntrada,
  podeVerEntrada, prepararInvocacao, salvarEntrada,
  serializarBiblioteca, tentarSalvarEntrada,
  type EntradaBiblioteca,
} from "./biblioteca";
import { fichaDaCriacao } from "./ficha";

const mestre = { id: "gm", papel: "GM" as const };
const jogador = { id: "jogador-1", papel: "PLAYER" as const };

function entrada(
  nome: string, tipo: "jogador" | "ameaca" = "jogador",
  categoria: "comum" | "chefe" | null = null,
  donoId: string | null = null,
): EntradaBiblioteca {
  const ficha = fichaDaCriacao({
    tipo, categoria, nivel: tipo === "ameaca" ? 3 : 1,
    ancestralidade: "Humano", origem: "Nômade", profissao: "Caçador",
    atributos: { FOR: 1, DES: 0, INT: 0, VON: 0 },
    pontosPv: 0, pontosPm: 0, kit: 0,
  });
  return {
    id: `id-${nome}`, nome, ficha,
    recursos: { pv: 7, pvMax: 16, pm: 3, pmMax: 8,
      pa: 1, paMax: 2, par: 0, parMax: 1, donoId },
    imagem: { url: "https://exemplo.test/token.png",
      mime: "image/png", width: 200, height: 200 },
    grade: { dpi: 200, offset: { x: 0, y: 0 } },
    escala: { x: 1, y: 1 }, rotacao: 0,
  };
}

describe("biblioteca de fichas (v0.14.0)", () => {
  it("arquivo exporta e importa sem perder ficha/recursos como salvos", () => {
    const original = entrada("Lobo", "ameaca", "comum");
    const lidas = lerArquivoBiblioteca(serializarBiblioteca([original]));
    expect(lidas).toHaveLength(1);
    expect(lidas[0].nome).toBe("Lobo");
    expect(lidas[0].recursos.pv).toBe(7);
    expect(lidas[0].ficha.tipo).toBe("ameaca");
    expect(lidas[0].imagem?.url).toContain("token.png");
    expect(lerArquivoBiblioteca("não é json")).toEqual([]);
    expect(lerArquivoBiblioteca('{"formato":"outro","entradas":[]}')).toEqual([]);
  });

  it("importar várias bibliotecas monta bestiário sem duplicar idêntica", () => {
    const lobo = entrada("Lobo", "ameaca", "comum");
    const chefe = entrada("Chefe", "ameaca", "chefe");
    const primeira = mesclarBiblioteca([], [lobo]);
    const segunda = mesclarBiblioteca(primeira.entradas, [lobo, chefe]);
    expect(segunda.adicionadas).toBe(1);
    expect(segunda.repetidas).toBe(1);
    expect(segunda.entradas.map((e) => e.nome)).toEqual(["Lobo", "Chefe"]);
    // Mesmo id, conteúdo diferente: ganha id novo, nada sobrescreve.
    const alterado = { ...chefe, id: lobo.id, nome: "Outro" };
    const terceira = mesclarBiblioteca(segunda.entradas, [alterado]);
    expect(terceira.adicionadas).toBe(1);
    expect(new Set(terceira.entradas.map((e) => e.id)).size).toBe(3);
  });

  it("jogador vê as próprias (qualquer tipo) e Jogador sem dono", () => {
    const minha = entrada("Minha", "jogador", null, jogador.id);
    const alheia = entrada("Alheia", "jogador", null, "outro");
    const ameaca = entrada("Lobo", "ameaca", "comum");
    const minhaAmeaca = entrada("Companheiro", "ameaca", "comum",
      jogador.id);
    const semDono = entrada("Importada", "jogador", null, null);
    const chefe = entrada("Chefe", "ameaca", "chefe");
    const todas = [minha, alheia, ameaca, minhaAmeaca, semDono, chefe];
    // Ameaça atribuída ao jogador não some mais para ele.
    expect(filtrarBiblioteca(todas, jogador, "", "tudo")
      .map((e) => e.nome).sort())
      .toEqual(["Companheiro", "Importada", "Minha"]);
    expect(filtrarBiblioteca(todas, mestre, "", "chefes")
      .map((e) => e.nome)).toEqual(["Chefe"]);
    expect(filtrarBiblioteca(todas, mestre, "lob", "tudo")
      .map((e) => e.nome)).toEqual(["Lobo"]);
    expect(podeVerEntrada(ameaca, jogador)).toBe(false);
  });

  it("invocar como salvou, numerado, ameaça invisível, DONO SALVO", () => {
    const lobo = entrada("Lobo", "ameaca", "comum", "jogador-1");
    const invocacao = prepararInvocacao(lobo, ["Lobo", "Lobo 2"], mestre)!;
    expect(invocacao.nome).toBe("Lobo 3");
    expect(invocacao.visivel).toBe(false);
    expect(invocacao.recursos).toMatchObject({ pv: 7, pm: 3, pa: 1, par: 0 });
    // Dono salvo ao invocar (mestre muda nos Bastidores).
    expect(invocacao.recursos.donoId).toBe("jogador-1");
    expect(invocacao.ficha.id).not.toBe(lobo.ficha.id);
    // O próprio dono invoca a Ameaça dele; outro jogador não.
    expect(prepararInvocacao(lobo, [], jogador)?.recursos.donoId)
      .toBe(jogador.id);
    expect(prepararInvocacao(lobo, [],
      { id: "outro", papel: "PLAYER" })).toBeNull();
    // Sem dono salvo continua sem dono: quem invoca não vira dono.
    const minha = entrada("Heroína", "jogador", null, null);
    const doJogador = prepararInvocacao(minha, [], jogador)!;
    expect(doJogador.nome).toBe("Heroína");
    expect(doJogador.visivel).toBe(true);
    expect(doJogador.recursos.donoId).toBeNull();
    expect(doJogador.recursos.pv).toBe(7);
    // Dono salvo de Jogador também não troca pelo invocador.
    const dele = entrada("Aliado", "jogador", null, "outro");
    expect(prepararInvocacao(dele, [], mestre)?.recursos.donoId)
      .toBe("outro");
    // Normalizar não zera mais dono de Ameaça.
    expect(normalizarEntrada(lobo)?.recursos.donoId).toBe("jogador-1");
  });

  it("token de Jogador atualiza a biblioteca (sair da mesa/cena)", () => {
    const guardada = entrada("Heroína", "jogador", null, jogador.id);
    // Retrato do token invocado numerado, ficha já evoluída.
    const retrato = {
      ...entrada("Heroína 2", "jogador", null, jogador.id),
      id: "retrato-novo",
      ficha: { ...guardada.ficha, id: "ficha-nova", nivel: 3 },
      recursos: { ...guardada.recursos, pv: 2 },
    };
    const r = atualizarBibliotecaComTokensJogador([guardada], [retrato]);
    expect(r.atualizadas).toBe(1);
    expect(r.adicionadas).toBe(0);
    expect(r.entradas).toHaveLength(1);
    expect(r.entradas[0].id).toBe(guardada.id); // id da entrada fica
    expect(r.entradas[0].ficha.nivel).toBe(3);
    expect(r.entradas[0].recursos.pv).toBe(2);
    // Sem correspondente, entra nova; sem dono e Ameaça, não guarda.
    const novo = entrada("Novato", "jogador", null, jogador.id);
    const semDono = entrada("Órfã", "jogador", null, null);
    const ameaca = entrada("Lobo", "ameaca", "comum", jogador.id);
    const r2 = atualizarBibliotecaComTokensJogador(
      r.entradas, [novo, semDono, ameaca]);
    expect(r2.adicionadas).toBe(1);
    expect(r2.entradas.map((e) => e.nome))
      .toEqual(["Heroína 2", "Novato"]);
  });

  it("salvar substitui mantendo id ou acrescenta cópia", () => {
    const lobo = entrada("Lobo", "ameaca", "comum");
    const novo = { ...entrada("Lobo", "ameaca", "comum"), id: "novo" };
    expect(salvarEntrada([lobo], novo, lobo.id)[0].id).toBe(lobo.id);
    expect(salvarEntrada([lobo], novo)).toHaveLength(2);
  });

  it("aparelho guarda e relê; entrada inválida é recusada", () => {
    const memoria = new Map<string, string>();
    const armazenamento = {
      getItem: (c: string) => memoria.get(c) ?? null,
      setItem: (c: string, v: string) => { memoria.set(c, v); },
    };
    expect(lerBibliotecaLocal(armazenamento)).toEqual([]);
    expect(gravarBibliotecaLocal(
      armazenamento, [entrada("Lobo", "ameaca", "comum")])).toBe(true);
    expect(lerBibliotecaLocal(armazenamento)[0].nome).toBe("Lobo");
    expect(normalizarEntrada({ nome: "X" })).toBeNull();
    expect(normalizarEntrada({
      ...entrada("Y"), imagem: { url: "javascript:alert(1)" },
    })?.imagem).toBeNull();
  });

  it("v0.14.7: invocar não carrega a grade da cena de origem", () => {
    const padrao = { url: "https://exemplo.test/i.png",
      mime: "image/png", width: 200, height: 200 };
    // Salvo em hexágonos: pegada fracionária e encaixe fora do
    // centro. Na cena atual vira 1×1 célula, encaixe no centro.
    const hex = { ...entrada("Goblin"),
      grade: { dpi: 200, offset: { x: 100, y: 86 } },
      escala: { x: 1, y: 1.1547 } };
    const atual = gradeParaCenaAtual(hex, padrao);
    expect(atual.grade).toEqual(
      { dpi: 200, offset: { x: 100, y: 100 } });
    expect(atual.escala).toEqual({ x: 1, y: 1 });
    // Grande 2×2 salvo em hex continua 2×2; miúdo 0,5 e 1×2 idem.
    const grande = gradeParaCenaAtual({ ...hex,
      escala: { x: 2, y: 2.3094 } }, padrao);
    expect(grande.grade.dpi).toBe(100);
    expect(grande.escala).toEqual({ x: 1, y: 1 });
    const miudo = gradeParaCenaAtual({ ...hex,
      grade: { dpi: 200, offset: { x: 0, y: 0 } },
      escala: { x: 0.5, y: 0.5 } }, padrao);
    expect(miudo.grade.dpi).toBe(400);
    const montaria = gradeParaCenaAtual({ ...hex,
      imagem: { ...padrao, height: 400 },
      escala: { x: 1, y: 1 } }, padrao);
    expect(montaria.grade.offset).toEqual({ x: 100, y: 200 });
    expect(montaria.escala).toEqual({ x: 1, y: 1 });
  });

  it("limite 1000 avisa e não salva sem apagar (Mestre)", () => {
    const cheia = Array.from({ length: MAX_ENTRADAS_BIBLIOTECA },
      (_, i) => ({ ...entrada(`F${i}`), id: `id-${i}` }));
    const nova = entrada("Nova");
    const tentativa = tentarSalvarEntrada(cheia, nova);
    expect(tentativa.salvou).toBe(false);
    expect(tentativa.motivo).toBe("limite");
    expect(tentativa.entradas).toHaveLength(MAX_ENTRADAS_BIBLIOTECA);
    // Substituir guardada cabe mesmo cheia (não cresce).
    const substituida = tentarSalvarEntrada(cheia, nova, "id-0");
    expect(substituida.salvou).toBe(true);
    expect(substituida.entradas[0].nome).toBe("Nova");
    // Mesclar cheia: descartada identificada, repetida conta.
    const mescla = mesclarBiblioteca(cheia, [nova, cheia[0]]);
    expect(mescla.adicionadas).toBe(0);
    expect(mescla.repetidas).toBe(1);
    expect(mescla.descartadasPorLimite).toHaveLength(1);
    expect(mescla.descartadasPorLimite[0]).toMatchObject(
      { nome: "Nova", posicao: 1 });
    expect(mescla.descartadasPorLimite[0].motivo)
      .toContain("biblioteca cheia");
    // Atualização automática cheia conta a descartada.
    const retrato = entrada("Novato", "jogador", null, jogador.id);
    const atualizacao = atualizarBibliotecaComTokensJogador(
      cheia, [retrato]);
    expect(atualizacao.descartadasPorLimite).toBe(1);
    expect(atualizacao.adicionadas).toBe(0);
  });

  it("inválidas identificadas e conta fecha (resumo persistente)", () => {
    const boa = entrada("Boa");
    const arquivo = JSON.stringify({
      formato: "degraus-de-dados-biblioteca", versao: 1,
      entradas: [
        JSON.parse(serializarBiblioteca([boa])).entradas[0],
        { id: "quebrada", nome: "Quebrada" },
        { nome: "Sem Ficha", ficha: null },
        "lixo",
      ],
    });
    const leitura = lerArquivoBibliotecaDetalhado(arquivo);
    expect(leitura.entradas.map((e) => e.nome)).toEqual(["Boa"]);
    expect(leitura.total).toBe(4);
    expect(leitura.recusadas).toHaveLength(3);
    expect(leitura.entradas.length + leitura.recusadas.length)
      .toBe(leitura.total);
    expect(leitura.recusadas[0]).toMatchObject(
      { posicao: 2, nome: "Quebrada", id: "quebrada" });
    expect(leitura.recusadas[0].motivo).toContain("ficha");
    expect(leitura.recusadas[2].posicao).toBe(4);
    // Arquivo inteiro inválido não finge "0 novas".
    const corrompido = lerArquivoBibliotecaDetalhado("não é json");
    expect(corrompido.erroArquivo).toContain("JSON");
    expect(corrompido.recusadas[0].posicao).toBeNull();
    const outro = lerArquivoBibliotecaDetalhado(
      '{"formato":"outro","entradas":[]}');
    expect(outro.erroArquivo).toContain("outro sistema");
    // Resumo persiste no aparelho até dispensar.
    const memoria = new Map<string, string>();
    const armazenamento = {
      getItem: (c: string) => memoria.get(c) ?? null,
      setItem: (c: string, v: string) => { memoria.set(c, v); },
    };
    gravarResumoImportacao(armazenamento, {
      linhas: ["a.json: 1 nova(s), 0 repetida(s), 3 recusada(s) de 4."],
      recusadas: leitura.recusadas.map(
        (r) => ({ ...r, origem: "a.json" })),
      totalRecusadas: 3,
    });
    const relido = lerResumoImportacao(armazenamento)!;
    expect(relido.linhas[0]).toContain("a.json");
    expect(relido.recusadas[0]).toMatchObject(
      { origem: "a.json", nome: "Quebrada" });
    gravarResumoImportacao(armazenamento, null);
    expect(lerResumoImportacao(armazenamento)).toBeNull();
  });
});
