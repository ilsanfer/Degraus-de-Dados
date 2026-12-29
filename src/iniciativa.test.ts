import { describe, expect, it } from "vitest";
import {
  COMBATE_VAZIO, ESTILO_CHEVRON_INICIATIVA, JANELA_PRESERVAR_FOCO_MS,
  adicionarParticipantes, concluirTurno, contadores,
  chaveSincroniaFoco, devePreservarFocoPainel, encerrarCombate,
  filtrarLogParaPapel,
  esgotouPaPar, historicoSessao, iconeLog,
  modoConcluirAutomatico, noProprioTurno, recursoCustoTeste,
  registrarLog, registrarTesteTurno,
  estadoParticipante, focoRecenteValido, geometriaChevronIniciativa,
  grupoBandeiras, participantesBandeiras, tamanhoBarraBandeiras, TOPO_BANDEIRAS,
  MARGEM_BANDEIRAS,
  FERRAMENTA_PADRAO_OWLBAR, TOPO_BANDEIRAS_FERRAMENTA_ABERTA,
  topoBandeirasParaFerramenta,
  iniciarCombate, indicacaoVisivel, moverParticipante, normalizarCombate,
  podeComandar, reiniciarCombate, removerParticipantes, revisaoAceita,
  decidirRevisao, selecionarAgindo, serializarCombate,
  textoSeloRodada, voltarTurno,
  type Combate,
} from "./iniciativa";

function preparado(): Combate {
  let c = adicionarParticipantes(COMBATE_VAZIO, ["a1", "a2", "m1", "m2"])!;
  c = moverParticipante(c, "a1", "aliados")!;
  c = moverParticipante(c, "a2", "aliados")!;
  return c;
}
const emCombate = () => iniciarCombate(preparado(), "aliados")!;

describe("entrada e grupos", () => {
  it("tudo entra como Ameaça, sem duplicar nem rebaixar Aliado", () => {
    let c = adicionarParticipantes(COMBATE_VAZIO, ["x", "x", "y"])!;
    expect(c.participantes).toEqual([
      { tokenId: "x", grupo: "ameacas", agiu: false },
      { tokenId: "y", grupo: "ameacas", agiu: false },
    ]);
    c = moverParticipante(c, "x", "aliados")!;
    expect(adicionarParticipantes(c, ["x"])).toBeNull();
    const deNovo = adicionarParticipantes(c, ["x", "z"])!;
    expect(deNovo.participantes.find((p) => p.tokenId === "x")!.grupo).toBe("aliados");
  });

  it("readicionar em combate preserva rodada, detentor e já agiu", () => {
    let c = concluirTurno(emCombate(), "a1", "passar")!;
    c = adicionarParticipantes(c, ["voltou", "a2"])!;
    expect(c.rodada).toBe(1);
    expect(c.detentor).toBe("aliados");
    expect(c.participantes.find((p) => p.tokenId === "a1")!.agiu).toBe(true);
    expect(c.participantes.find((p) => p.tokenId === "voltou"))
      .toEqual({ tokenId: "voltou", grupo: "ameacas", agiu: false });
    expect(adicionarParticipantes(c, ["voltou"])).toBeNull();
  });

  it("mover de grupo mantém o já agiu", () => {
    let c = emCombate();
    c = concluirTurno(c, "a1", "passar")!;
    c = moverParticipante(c, "a1", "ameacas")!;
    expect(c.participantes.find((p) => p.tokenId === "a1"))
      .toEqual({ tokenId: "a1", grupo: "ameacas", agiu: true });
  });

  it("contadores podem agir/total por grupo", () => {
    let c = emCombate();
    c = concluirTurno(c, "a1", "passar")!;
    expect(contadores(c, "aliados")).toEqual({ podemAgir: 1, total: 2 });
    expect(contadores(c, "ameacas")).toEqual({ podemAgir: 2, total: 2 });
  });
});

describe("indicação e seleção", () => {
  it("preparar não marca; iniciar marca os elegíveis do detentor", () => {
    const prep = preparado();
    expect(indicacaoVisivel(prep, "a1")).toBe(false);
    const c = emCombate();
    expect([indicacaoVisivel(c, "a1"), indicacaoVisivel(c, "a2")]).toEqual([true, true]);
    expect([indicacaoVisivel(c, "m1"), indicacaoVisivel(c, "m2")]).toEqual([false, false]);
  });

  it("selecionar um mantém o chevron só nele; desselecionar devolve ao grupo", () => {
    let c = selecionarAgindo(emCombate(), "a1")!;
    expect([indicacaoVisivel(c, "a1"), indicacaoVisivel(c, "a2")]).toEqual([true, false]);
    expect(estadoParticipante(c, "a1")).toBe("agindo");
    c = selecionarAgindo(c, null)!;
    expect([indicacaoVisivel(c, "a1"), indicacaoVisivel(c, "a2")]).toEqual([true, true]);
    expect(c.participantes.find((p) => p.tokenId === "a1")!.agiu).toBe(false);
  });

  it("quem já agiu fica sem chevron até a próxima rodada", () => {
    const c = concluirTurno(emCombate(), "a1", "passar")!;
    expect(indicacaoVisivel(c, "a1")).toBe(false);
    expect(estadoParticipante(c, "a1")).toBe("ja-agiu");
  });
});

describe("passar e perder iniciativa", () => {
  it("passar devolve a escolha aos elegíveis do mesmo grupo", () => {
    const c = concluirTurno(emCombate(), "a1", "passar")!;
    expect(c.detentor).toBe("aliados");
    expect(indicacaoVisivel(c, "a2")).toBe(true);
  });

  it("perder entrega ao outro grupo e marca já agiu", () => {
    const c = concluirTurno(emCombate(), "a1", "perder")!;
    expect(c.detentor).toBe("ameacas");
    expect(indicacaoVisivel(c, "m1")).toBe(true);
    expect(estadoParticipante(c, "a1")).toBe("ja-agiu");
  });

  it("não conclui turno de quem não detém, já agiu ou não é o agindo", () => {
    const c = emCombate();
    expect(concluirTurno(c, "m1", "passar")).toBeNull();
    const focado = selecionarAgindo(c, "a1")!;
    expect(concluirTurno(focado, "a2", "passar")).toBeNull();
    const depois = concluirTurno(c, "a1", "passar")!;
    expect(concluirTurno(depois, "a1", "passar")).toBeNull();
  });

  it("perder para grupo sem elegível não cria beco: iniciativa fica", () => {
    let c = emCombate();
    c = concluirTurno(c, "a1", "perder")!; // ameaças
    c = concluirTurno(c, "m1", "passar")!;
    c = concluirTurno(c, "m2", "perder")!; // aliados (a2 falta)
    expect(c.detentor).toBe("aliados");
    c = concluirTurno(c, "a2", "perder")!; // último: rodada vira, ameaças abrem
    expect(c.rodada).toBe(2);
    expect(c.detentor).toBe("ameacas");
  });

  it("passar sem elegível no grupo entrega a quem ainda pode agir", () => {
    let c = emCombate();
    c = concluirTurno(c, "a1", "passar")!;
    c = concluirTurno(c, "a2", "passar")!; // aliados acabaram, ameaças faltam
    expect(c.detentor).toBe("ameacas");
    expect(c.rodada).toBe(1);
  });
});

describe("rodada automática e último token", () => {
  function quaseFim(): Combate {
    let c = emCombate();
    c = concluirTurno(c, "a1", "perder")!;
    c = concluirTurno(c, "m1", "passar")!;
    c = concluirTurno(c, "m2", "perder")!; // só a2 falta, aliados detêm
    return c;
  }

  it("último passa: rodada vira e o grupo dele abre a nova", () => {
    const c = concluirTurno(quaseFim(), "a2", "passar")!;
    expect(c.rodada).toBe(2);
    expect(c.detentor).toBe("aliados");
    expect(c.participantes.every((p) => !p.agiu)).toBe(true);
    expect(indicacaoVisivel(c, "a1")).toBe(true);
  });

  it("último perde: rodada vira e o outro grupo abre a nova", () => {
    const c = concluirTurno(quaseFim(), "a2", "perder")!;
    expect(c.rodada).toBe(2);
    expect(c.detentor).toBe("ameacas");
    expect(indicacaoVisivel(c, "m1")).toBe(true);
  });

  it("voltar turno desfaz também a virada automática", () => {
    const fim = concluirTurno(quaseFim(), "a2", "perder")!;
    const c = voltarTurno(fim)!;
    expect(c.rodada).toBe(1);
    expect(c.detentor).toBe("aliados");
    expect(c.participantes.find((p) => p.tokenId === "a2")!.agiu).toBe(false);
    expect(c.participantes.find((p) => p.tokenId === "a1")!.agiu).toBe(true);
  });
});

describe("iniciar, reiniciar, encerrar, remover", () => {
  it("iniciar exige participante no grupo detentor", () => {
    const soAmeacas = adicionarParticipantes(COMBATE_VAZIO, ["m1"])!;
    expect(iniciarCombate(soAmeacas, "aliados")).toBeNull();
    expect(iniciarCombate(soAmeacas, "ameacas")!.detentor).toBe("ameacas");
    expect(iniciarCombate(COMBATE_VAZIO, "aliados")).toBeNull();
  });

  it("reiniciar mantém grupos e volta à rodada 1; encerrar tira as luzes", () => {
    let c = concluirTurno(emCombate(), "a1", "perder")!;
    const reiniciado = reiniciarCombate(c)!;
    expect(reiniciado.rodada).toBe(1);
    expect(reiniciado.participantes.every((p) => !p.agiu)).toBe(true);
    expect(reiniciado.participantes.filter((p) => p.grupo === "aliados")).toHaveLength(2);
    const encerrado = encerrarCombate(c)!;
    expect(encerrado.fase).toBe("encerrado");
    expect(indicacaoVisivel(encerrado, "m1")).toBe(false);
    expect(encerrado.participantes).toHaveLength(4);
    c = encerrado;
    expect(iniciarCombate(c, "ameacas")!.rodada).toBe(1);
  });

  it("remover o agindo limpa o foco; remover detentor sem elegível corrige", () => {
    let c = selecionarAgindo(emCombate(), "a1")!;
    c = removerParticipantes(c, ["a1"])!;
    expect(c.agindoId).toBeNull();
    c = removerParticipantes(c, ["a2"])!; // aliados sem ninguém
    expect(c.detentor).toBe("ameacas");
  });
});

describe("normalização e permissão", () => {
  it("lixo vira combate vazio; JSON gravado volta igual", () => {
    expect(normalizarCombate("não é json").participantes).toEqual([]);
    expect(normalizarCombate(undefined).fase).toBe("preparando");
    const c = emCombate();
    const volta = normalizarCombate(serializarCombate(c));
    expect(volta.participantes).toEqual(c.participantes);
    expect(volta.detentor).toBe("aliados");
  });

  it("duplicado e agindo inválido são descartados na normalização", () => {
    const c = normalizarCombate({
      fase: "combate", rodada: 3, detentor: "aliados", agindoId: "m1",
      participantes: [
        { tokenId: "a1", grupo: "aliados", agiu: false },
        { tokenId: "a1", grupo: "ameacas", agiu: true },
        { tokenId: "m1", grupo: "ameacas", agiu: false },
      ],
    });
    expect(c.participantes).toHaveLength(2);
    expect(c.agindoId).toBeNull();
  });

  it("mestre comanda todos; jogador só o token do qual é dono", () => {
    expect(podeComandar(null, { id: "gm", papel: "GM" })).toBe(true);
    expect(podeComandar("jogador1", { id: "jogador1", papel: "PLAYER" })).toBe(true);
    expect(podeComandar("jogador1", { id: "jogador2", papel: "PLAYER" })).toBe(false);
    expect(podeComandar(null, { id: "jogador1", papel: "PLAYER" })).toBe(false);
  });
});

describe("correções v0.4.1: painel, selo e luz contida", () => {
  it("abrir/fechar painel preserva foco; fora da janela, não", () => {
    const agora = 100_000;
    expect(devePreservarFocoPainel(true, null, agora)).toBe(true);
    expect(devePreservarFocoPainel(false, agora - 500, agora)).toBe(true);
    expect(devePreservarFocoPainel(
      false, agora - JANELA_PRESERVAR_FOCO_MS - 1, agora)).toBe(false);
    expect(devePreservarFocoPainel(false, null, agora)).toBe(false);
  });

  it("foco recém-limpo só restaura dentro da janela do painel", () => {
    expect(focoRecenteValido(1_000, 1_500)).toBe(true);
    expect(focoRecenteValido(1_000, 1_000 + JANELA_PRESERVAR_FOCO_MS + 1)).toBe(false);
    expect(focoRecenteValido(null, 1_500)).toBe(false);
  });

  it("selo mostra a rodada atual e some fora de combate", () => {
    const c = emCombate();
    expect(textoSeloRodada(c)).toBe("1");
    expect(textoSeloRodada({ ...c, rodada: 2 })).toBe("2");
    expect(textoSeloRodada(encerrarCombate(c)!)).toBeUndefined();
    expect(textoSeloRodada(COMBATE_VAZIO)).toBeUndefined();
  });

  it("revisão velha não regride selo nem aviso de rodada", () => {
    expect(revisaoAceita(5, 4)).toBe(true);
    expect(revisaoAceita(5, 5)).toBe(true);
    expect(revisaoAceita(4, 5)).toBe(false);
  });

  it("chevron acima do token, sem cobrir arte nem arcos", () => {
    for (const largura of [70, 140, 280]) {
      for (const agindo of [false, true]) {
        const g = geometriaChevronIniciativa(largura, agindo);
        // Ponta acima do topo visível do token (deslocamento mais
        // negativo que o raio) e polígonos inteiros acima dela.
        expect(g.deslocamentoPonta).toBeLessThan(-largura / 3);
        for (const poligono of g.poligonos) {
          for (const p of poligono) {
            expect(p.y).toBeLessThanOrEqual(0);
            expect(Math.abs(p.x)).toBeLessThanOrEqual(g.largura / 2);
          }
        }
        // Proporcional ao token, sem invadir a largura dele.
        expect(g.largura).toBeLessThan(largura / 2);
        expect(g.largura).toBeGreaterThan(largura / 5);
      }
    }
  });

  it("um chevron só, mesmo tamanho: vazado x cheio (v0.12.5)", () => {
    const elegivel = geometriaChevronIniciativa(140, false);
    const agindo = geometriaChevronIniciativa(140, true);
    // Sem duplo em nenhum estado.
    expect(elegivel.quantidade).toBe(1);
    expect(agindo.quantidade).toBe(1);
    expect(elegivel.poligonos).toHaveLength(1);
    expect(agindo.poligonos).toHaveLength(1);
    // Tamanho único e menor que o da v0.12.3 (0,34–0,44 da largura).
    expect(agindo.largura).toBe(elegivel.largura);
    expect(agindo.altura).toBe(elegivel.altura);
    expect(agindo.espessura).toBe(elegivel.espessura);
    expect(agindo.deslocamentoPonta).toBe(elegivel.deslocamentoPonta);
    expect(elegivel.largura).toBeLessThan(140 * 0.34);
    expect(elegivel.poligonos).toEqual(agindo.poligonos);
    // Só o preenchimento distingue os estados.
    expect(elegivel.preenchimento).toBe("#232733");
    expect(elegivel.opacidadePreenchimento).toBeLessThan(1);
    expect(elegivel.contorno).toBe("#ffd95e");
    expect(agindo.preenchimento).toBe("#ffd95e");
    expect(agindo.opacidadePreenchimento).toBe(1);
    expect(agindo.contorno).toBe("#ffd95e");
  });

  it("log avulso (talento) consta fora de combate e filtra p/ jogador", () => {
    const fora = registrarLog(
      { ...COMBATE_VAZIO, logMesaId: "mesa1" },
      "Ranger mostrou o talento “Tiro Certeiro”: +1 degrau");
    expect(historicoRodadaAtual(fora, "mesa1")).toEqual([
      "Ranger mostrou o talento “Tiro Certeiro”: +1 degrau"]);
    const ameaca = registrarLog(fora,
      "Lobo mostrou o talento “Mordida”: segredo", true);
    const entradas = historicoRodadaAtual(ameaca, "mesa1");
    // Jogador não vê nome/texto da ameaça; mestre vê sem o prefixo.
    expect(filtrarLogParaPapel(entradas, "PLAYER")).toEqual([
      "Ranger mostrou o talento “Tiro Certeiro”: +1 degrau"]);
    expect(filtrarLogParaPapel(entradas, "GM")).toContain(
      "Lobo mostrou o talento “Mordida”: segredo");
  });

  it("amarelo do chevron é o do mockup aprovado", () => {
    expect(ESTILO_CHEVRON_INICIATIVA.cor).toBe("#ffd95e");
  });
});

import {
  podeVerBandeira, podeVerParticipante, podeVerRecursos,
  podeVerRecursosBandeira, prepararParticipantes,
} from "./iniciativa";
import { PADRAO, restaurarFolego } from "./recursos";

/** Entradas da rodada atual sem o selo "R<n> ·" (v0.13.1: a
 *  função morta historicoRodadaAtual saiu; o log é o da sessão). */
function historicoRodadaAtual(c: Combate, mesa?: string): string[] {
  return historicoSessao(c, mesa)
    .filter((h) => h.startsWith(`R${c.rodada} ·`))
    .map((h) => h.replace(/^R\d+ · /, ""));
}

describe("v0.5.0: preparar, fôlego, log e visibilidade", () => {
  it("preparar puxa todos: mestre Ameaças, jogadores Aliados, re-preparar reclassifica", () => {
    const c = prepararParticipantes(COMBATE_VAZIO, [
      { tokenId: "pj1", grupo: "aliados" },
      { tokenId: "pj1", grupo: "ameacas" },
      { tokenId: "npc1", grupo: "ameacas" },
      { tokenId: "oculto", grupo: "ameacas" },
    ])!;
    expect(c.fase).toBe("preparando");
    expect(c.participantes).toEqual([
      { tokenId: "pj1", grupo: "aliados", agiu: false },
      { tokenId: "npc1", grupo: "ameacas", agiu: false },
      { tokenId: "oculto", grupo: "ameacas", agiu: false },
    ]);
    const movido = moverParticipante(c, "npc1", "aliados")!;
    const repreparado = prepararParticipantes(movido, [
      { tokenId: "pj1", grupo: "aliados" },
      { tokenId: "npc1", grupo: "ameacas" },
    ])!;
    expect(repreparado.participantes.find((p) => p.tokenId === "npc1")!.grupo)
      .toBe("ameacas");
    // Em combate, Preparar readiciona quem falta sem reiniciar.
    let combate = concluirTurno(emCombate(), "a1", "passar")!;
    combate = prepararParticipantes(combate, [
      { tokenId: "a1", grupo: "ameacas" },
      { tokenId: "voltou", grupo: "aliados" },
    ])!;
    expect(combate.fase).toBe("combate");
    expect(combate.participantes.find((p) => p.tokenId === "a1"))
      .toEqual({ tokenId: "a1", grupo: "aliados", agiu: true });
    expect(combate.participantes.find((p) => p.tokenId === "voltou")!.grupo)
      .toBe("aliados");
    expect(prepararParticipantes(combate, [{ tokenId: "a1", grupo: "aliados" }]))
      .toBeNull();
    expect(prepararParticipantes(COMBATE_VAZIO, [])).toBeNull();
  });

  it("fôlego recupera PA/PR cheios sem tocar PV/PM", () => {
    const gasto = { ...PADRAO, pv: 7, pm: 3, pa: 0, par: 0 };
    expect(restaurarFolego(gasto)).toEqual({ ...gasto, pa: 2, par: 1 });
    const maior = { ...PADRAO, pa: 1, paMax: 3, par: 0, parMax: 2 };
    expect(restaurarFolego(maior)).toMatchObject({ pa: 3, par: 2 });
  });

  it("concluir guarda PA/PR de antes para o voltar desfazer o fôlego", () => {
    const c = concluirTurno(emCombate(), "a1", "passar", "A1",
      { tokenId: "a1", pa: 0, par: 0 })!;
    expect(c.pilha[c.pilha.length - 1].folegoAntes)
      .toEqual({ tokenId: "a1", pa: 0, par: 0 });
    const volta = normalizarCombate(serializarCombate(c));
    expect(volta.pilha[volta.pilha.length - 1].folegoAntes)
      .toEqual({ tokenId: "a1", pa: 0, par: 0 });
  });

  it("log mostra só a rodada atual", () => {
    let c = emCombate();
    c = concluirTurno(c, "a1", "perder", "A1")!;
    expect(historicoRodadaAtual(c).some((h) => h.includes("A1 perdeu"))).toBe(true);
    c = concluirTurno(c, "m1", "passar", "M1")!;
    c = concluirTurno(c, "m2", "passar", "M2")!;
    c = concluirTurno(c, "a2", "passar", "A2")!; // vira rodada 2
    expect(c.rodada).toBe(2);
    const log = historicoRodadaAtual(c);
    expect(log).toHaveLength(1);
    expect(log[0]).toContain("Rodada 2");
    expect(log.some((h) => h.includes("A1 perdeu"))).toBe(false);
  });

  it("log não repete a frase da iniciativa quando falta elegível", () => {
    let c = emCombate();
    c = concluirTurno(c, "a1", "passar", "A1")!;
    c = concluirTurno(c, "a2", "passar", "A2")!; // Aliados sem elegíveis
    expect(c.detentor).toBe("ameacas");
    const ultima = historicoRodadaAtual(c).at(-1)!;
    expect(ultima).toContain("sem elegíveis");
    expect(ultima.split("iniciativa com")).toHaveLength(2); // uma vez só
    // Eco já gravado (entrada idêntica seguida) aparece uma vez no log.
    const comEco = { ...c, historico: [...c.historico, c.historico.at(-1)!] };
    expect(historicoRodadaAtual(comEco)).toEqual(historicoRodadaAtual(c));
  });

  it("oculto só o mestre vê; recurso de Ameaça jogador não vê", () => {
    expect(podeVerParticipante(false, "PLAYER")).toBe(false);
    expect(podeVerParticipante(false, "GM")).toBe(true);
    expect(podeVerParticipante(true, "PLAYER")).toBe(true);
    expect(podeVerRecursos("ameacas", "PLAYER")).toBe(false);
    expect(podeVerRecursos("aliados", "PLAYER")).toBe(true);
    expect(podeVerRecursos("ameacas", "GM")).toBe(true);
  });

  it("jogador vê bandeira de Ameaça visível, sem recursos; oculta some", () => {
    // Ameaça visível: bandeira aparece para jogador (v0.13.2).
    expect(podeVerBandeira(true, "PLAYER")).toBe(true);
    // Ameaça oculta de fato: nem bandeira, nome ou contagem.
    expect(podeVerBandeira(false, "PLAYER")).toBe(false);
    expect(podeVerBandeira(false, "GM")).toBe(true);
    // Recursos exatos de Ameaça: só dono atribuído pelo mestre.
    expect(podeVerRecursosBandeira("ameacas", "PLAYER", true)).toBe(false);
    expect(podeVerRecursosBandeira("ameacas", "PLAYER", true, true)).toBe(true);
    expect(podeVerRecursosBandeira("aliados", "PLAYER", true, true)).toBe(true);
    expect(podeVerRecursosBandeira("aliados", "PLAYER", true)).toBe(false);
    expect(podeVerRecursosBandeira("aliados", "PLAYER", false)).toBe(true);
    expect(podeVerRecursosBandeira("ameacas", "GM", true)).toBe(true);
  });
});

describe("auditoria Etapa 2: estado corrompido sem beco", () => {
  it("combate sem detentor recupera grupo com elegível", () => {
    const c = normalizarCombate({
      fase: "combate", rodada: 2, detentor: null, agindoId: null,
      participantes: [
        { tokenId: "a1", grupo: "aliados", agiu: true },
        { tokenId: "m1", grupo: "ameacas", agiu: false },
      ],
    });
    expect(c.detentor).toBe("ameacas");
    expect(indicacaoVisivel(c, "m1")).toBe(true);
  });

  it("histórico e fôlego corrompidos têm teto defensivo", () => {
    const c = normalizarCombate({
      fase: "combate", rodada: 1, detentor: "aliados",
      participantes: [{ tokenId: "a1", grupo: "aliados", agiu: false }],
      historico: ["R1 · " + "x".repeat(1000)],
      pilha: [{
        fase: "combate", rodada: 1, detentor: "aliados", agindoId: null,
        participantes: [{ tokenId: "a1", grupo: "aliados", agiu: false }],
        folegoAntes: { tokenId: "a1", pa: 1e9, par: -5 },
      }],
    });
    expect(c.historico[0].length).toBeLessThanOrEqual(240);
    expect(c.pilha[0].folegoAntes).toEqual({ tokenId: "a1", pa: 999, par: 0 });
  });
});

import { agindoEfetivo, participantesSumidos } from "./iniciativa";
describe("v0.6.0: clique no canvas e token que volta a Character", () => {
  it("elegível selecionado no canvas habilita Passar mesmo sem foco gravado", () => {
    const c = emCombate();
    expect(c.agindoId).toBeNull();
    expect(agindoEfetivo(c, ["a1"])).toBe("a1");
    // Anexos/extras junto não atrapalham; dois elegíveis não escolhem.
    expect(agindoEfetivo(c, ["a1", "anexo-arco"])).toBe("a1");
    expect(agindoEfetivo(c, ["a1", "a2"])).toBeNull();
    expect(agindoEfetivo(c, ["m1"])).toBeNull();
    expect(agindoEfetivo(c, [])).toBeNull();
    const focado = selecionarAgindo(c, "a2")!;
    expect(agindoEfetivo(focado, ["a1"])).toBe("a2");
  });
  it("só item apagado é podado; mudar de camada não some da iniciativa", () => {
    const c = emCombate();
    // a1 virou Prop (existe, fora de Character): não é sumido.
    expect(participantesSumidos(c, new Set(["a1", "a2", "m1", "m2"]))).toEqual([]);
    expect(participantesSumidos(c, new Set(["a2", "m1", "m2"]))).toEqual(["a1"]);
  });
});

describe("v0.7.1: log só desta mesa e desta sessão", () => {
  it("iniciar/reiniciar/preparar limpa entradas da sessão anterior", () => {
    let c = emCombate();
    c = concluirTurno(c, "a1", "passar", "A1")!;
    expect(historicoRodadaAtual(c).some((h) => h.includes("A1 passou"))).toBe(true);
    const reiniciado = reiniciarCombate(c)!;
    expect(historicoRodadaAtual(reiniciado)).toEqual(["Combate reiniciado na rodada 1"]);
    const encerrado = encerrarCombate(c)!;
    const recomecado = iniciarCombate(encerrado, "aliados")!;
    expect(historicoRodadaAtual(recomecado))
      .toEqual(["Combate iniciado — iniciativa com Aliados"]);
  });

  it("outra mesa e histórico legado não aparecem no log", () => {
    let c = emCombate();
    c = { ...c, logMesaId: "mesa-a" };
    c = concluirTurno(c, "a1", "passar", "A1")!;
    expect(historicoRodadaAtual(c, "mesa-a").some((h) => h.includes("A1 passou")))
      .toBe(true);
    expect(historicoRodadaAtual(c, "mesa-b")).toEqual([]);
    const legado = normalizarCombate({
      fase: "combate", rodada: 1, detentor: "aliados",
      participantes: [{ tokenId: "a1", grupo: "aliados", agiu: false }],
      historico: ["R1 · entrada de sessão anterior"],
    });
    expect(historicoRodadaAtual(legado)).toEqual([]);
    expect(historicoRodadaAtual(legado, "mesa-a")).toEqual([]);
  });
});

describe("v0.11.3: chave da sincronia de foco (saída cedo)", () => {
  it("mesma seleção/luz/foco/preservação = mesma chave (pula)", () => {
    const a = chaveSincroniaFoco(["a1"], "combate|aliados||a1:aliados:0", "a1", false);
    const b = chaveSincroniaFoco(["a1"], "combate|aliados||a1:aliados:0", "a1", false);
    expect(a).toBe(b);
  });

  it("iniciar/virar detentor com token já selecionado muda a chave (roda)", () => {
    // O caso do "sempre sincroniza": seleção igual, luz muda.
    const antes = chaveSincroniaFoco(["a1"], "preparando|||", null, false);
    const depois = chaveSincroniaFoco(
      ["a1"], "combate|aliados||a1:aliados:0", null, false);
    expect(depois).not.toBe(antes);
  });

  it("desselecionar, foco local e janela do painel mudam a chave", () => {
    const base = chaveSincroniaFoco(["a1"], "luz", "a1", false);
    expect(chaveSincroniaFoco([], "luz", "a1", false)).not.toBe(base);
    expect(chaveSincroniaFoco(undefined, "luz", "a1", false)).not.toBe(base);
    expect(chaveSincroniaFoco(["a1"], "luz", null, false)).not.toBe(base);
    // Preservação expirando: foco preservado volta a ser limpo.
    expect(chaveSincroniaFoco([], "luz", "a1", true))
      .not.toBe(chaveSincroniaFoco([], "luz", "a1", false));
  });
});

describe("rodada 2: log flutuante e limpeza ao encerrar", () => {
  it("histórico da sessão alcança rodadas antigas (barra de rolagem)", () => {
    let c = { ...preparado(), logMesaId: "mesa1" };
    c = iniciarCombate(c, "ameacas")!;
    c = registrarLog(c, "Ranger rolou FOR: 2d8+1 = 10");
    const sessao = historicoSessao(c, "mesa1");
    expect(sessao.length).toBeGreaterThanOrEqual(2);
    expect(sessao[sessao.length - 1]).toContain("R1 · Ranger rolou FOR");
    expect(historicoSessao(c, "outra-mesa")).toEqual([]);
  });

  it("encerrar exclui o conteúdo do log (não enche o cache)", () => {
    let c = { ...preparado(), logMesaId: "mesa1" };
    c = iniciarCombate(c, "ameacas")!;
    c = registrarLog(c, "Ranger rolou FOR: 2d8+1 = 10");
    expect(c.historico.length).toBeGreaterThan(0);
    const encerrado = encerrarCombate(c)!;
    expect(encerrado.fase).toBe("encerrado");
    expect(encerrado.historico).toEqual([]);
    expect(historicoSessao(encerrado, "mesa1")).toEqual([]);
    expect(historicoRodadaAtual(encerrado, "mesa1")).toEqual([]);
  });
  it("ícone do log por tipo de entrada", () => {
    expect(iconeLog("R1 · Celestial rolou FOR: 2d8+1 = 13")).toBe("🎯");
    expect(iconeLog("Mestre rolou: 2d8 = 9")).toBe("🎲");
    expect(iconeLog("R1 · Combate iniciado — iniciativa com Ameaças")).toBe("⚔");
    expect(iconeLog("R2 · Ranger passou a iniciativa")).toBe("⚔");
    expect(iconeLog("R1 · Fey mostrou o talento “Luz”: brilha")).toBe("💬");
    expect(iconeLog("R1 · Token movido para Aliados")).toBe("⚔");
  });
});

describe("0.0.8: testes do turno decidem a iniciativa (PDF §1.5)", () => {
  it("sem testes, Passar manda para o mesmo grupo", () => {
    const c = concluirTurno(emCombate(), "a1")!;
    expect(c.detentor).toBe("aliados");
    expect(c.testesTurno).toBeNull();
  });
  it("só sucessos mantém; qualquer falha entrega ao outro", () => {
    let c = registrarTesteTurno(emCombate(), "a1", true)!;
    c = registrarTesteTurno(c, "a1", true)!;
    expect(modoConcluirAutomatico(c, "a1")).toBe("passar");
    expect(concluirTurno(c, "a1")!.detentor).toBe("aliados");
    let d = registrarTesteTurno(emCombate(), "a1", true)!;
    d = registrarTesteTurno(d, "a1", false)!;
    expect(modoConcluirAutomatico(d, "a1")).toBe("perder");
    expect(concluirTurno(d, "a1")!.detentor).toBe("ameacas");
  });
  it("teste fora do turno não conta; elegível sem foco vira agindo", () => {
    const c = emCombate();
    expect(registrarTesteTurno(c, "m1", false)).toBeNull();
    const focado = selecionarAgindo(c, "a1")!;
    expect(registrarTesteTurno(focado, "a2", false)).toBeNull();
    const semFoco = registrarTesteTurno(c, "a2", false)!;
    expect(semFoco.agindoId).toBe("a2");
    expect(semFoco.testesTurno).toEqual(
      { tokenId: "a2", testes: 1, falhas: 1 });
  });
  it("esgotar PA e PR é transição para 0/0", () => {
    expect(esgotouPaPar({ pa: 1, par: 0 }, { pa: 0, par: 0 })).toBe(true);
    expect(esgotouPaPar({ pa: 0, par: 1 }, { pa: 0, par: 0 })).toBe(true);
    expect(esgotouPaPar({ pa: 0, par: 0 }, { pa: 0, par: 0 })).toBe(false);
    expect(esgotouPaPar({ pa: 2, par: 1 }, { pa: 0, par: 1 })).toBe(false);
  });
});

describe("0.0.8: ícone do log por tipo de rolagem", () => {
  it("dano, riqueza, teste e comum têm ícone coerente", () => {
    expect(iconeLog("R1 · Ana rolou dano [área do fogo]: 2d6 = 7")).toBe("💥");
    expect(iconeLog("R1 · Ana rolou riqueza 2: 1d4 = 3")).toBe("🪙");
    expect(iconeLog("R1 · Ana rolou FOR: 2d8+1 = 13")).toBe("🎯");
    expect(iconeLog("R1 · Ana rolou comum: 2d8 = 9")).toBe("🎲");
  });
});

describe("0.0.12: custo do Teste — PA no turno; fora, PR depois PA", () => {
  const cheio = { pa: 2, par: 1 };
  it("agindo e elegível sem foco pagam PA; sem PA não rola", () => {
    const c = emCombate();
    expect(recursoCustoTeste(c, "a1", cheio)).toBe("pa");
    expect(recursoCustoTeste(c, "a2", cheio)).toBe("pa");
    const focado = selecionarAgindo(c, "a1")!;
    expect(noProprioTurno(focado, "a1")).toBe(true);
    expect(recursoCustoTeste(focado, "a1", cheio)).toBe("pa");
    expect(recursoCustoTeste(focado, "a1", { pa: 0, par: 1 })).toBeNull();
  });
  it("fora do turno paga primeiro PR", () => {
    const c = emCombate();
    // Outro grupo (reação), colega com outro agindo, já agiu,
    // fora de combate e token fora da iniciativa: tudo PR.
    expect(recursoCustoTeste(c, "m1", cheio)).toBe("par");
    const focado = selecionarAgindo(c, "a1")!;
    expect(recursoCustoTeste(focado, "a2", cheio)).toBe("par");
    const depois = concluirTurno(focado, "a1")!;
    expect(recursoCustoTeste(depois, "a1", cheio)).toBe("par");
    expect(recursoCustoTeste(COMBATE_VAZIO, "a1", cheio)).toBe("par");
    expect(recursoCustoTeste(c, "desconhecido", cheio)).toBe("par");
  });
  it("fora do turno sem PR paga PA (Chefe sem PR próprio)", () => {
    const c = emCombate();
    expect(recursoCustoTeste(c, "m1", { pa: 2, par: 0 })).toBe("pa");
    expect(recursoCustoTeste(COMBATE_VAZIO, "a1", { pa: 1, par: 0 }))
      .toBe("pa");
  });
  it("fora do turno sem PR e sem PA não rola", () => {
    const c = emCombate();
    expect(recursoCustoTeste(c, "m1", { pa: 0, par: 0 })).toBeNull();
    expect(recursoCustoTeste(COMBATE_VAZIO, "a1", { pa: 0, par: 0 }))
      .toBeNull();
  });
});

describe("0.0.16: chevron com halo e legível à distância", () => {
  it("halo escuro expandido atrás, nos dois estados, sem sombra", () => {
    for (const agindo of [false, true]) {
      const g = geometriaChevronIniciativa(140, agindo);
      expect(g.corHalo).toBe("#14161c");
      expect(g.opacidadeHalo).toBeGreaterThan(0.85);
      expect(g.margemHalo).toBeGreaterThan(0);
      const xs = g.poligonoHalo.map((p) => Math.abs(p.x));
      expect(Math.max(...xs)).toBeGreaterThan(g.largura / 2);
      // Halo envolve o chevron: ponta abaixo e topo acima.
      expect(Math.max(...g.poligonoHalo.map((p) => p.y))).toBeGreaterThan(0);
      expect(Math.min(...g.poligonoHalo.map((p) => p.y)))
        .toBeLessThan(-g.altura);
    }
  });
  it("tamanho mínimo legível no zoom de combate da captura", () => {
    // Token de 140 no mundo, visto de longe: chevron ≥ 0,3 do
    // token e espessura que não some; token pequeno tem piso.
    const g = geometriaChevronIniciativa(140, false);
    expect(g.largura).toBeGreaterThanOrEqual(140 * 0.3);
    expect(g.espessura).toBeGreaterThanOrEqual(10);
    const pequeno = geometriaChevronIniciativa(70, false);
    expect(pequeno.largura).toBeGreaterThan(70 * 0.27);
  });
});

describe("0.0.20: roda de bandeiras da iniciativa", () => {
  it("em combate só o grupo detentor; virar troca a roda", () => {
    let c = emCombate();
    expect(grupoBandeiras(c, "ameacas")).toBe("aliados");
    expect(participantesBandeiras(c, "ameacas", () => true)
      .map((p) => p.tokenId)).toEqual(["a1", "a2"]);
    // Falha no turno entrega: a roda passa a mostrar Ameaças.
    c = selecionarAgindo(c, "a1")!;
    c = registrarTesteTurno(c, "a1", false);
    c = concluirTurno(c, "a1")!;
    expect(c.detentor).toBe("ameacas");
    expect(participantesBandeiras(c, "aliados", () => true)
      .map((p) => p.tokenId)).toEqual(["m1", "m2"]);
  });
  it("já agiu continua na roda (semitransparente na tela)", () => {
    let c = emCombate();
    c = concluirTurno(c, "a1", "passar")!;
    const ids = participantesBandeiras(c, "aliados", () => true);
    expect(ids.map((p) => p.tokenId)).toEqual(["a1", "a2"]);
    expect(ids.find((p) => p.tokenId === "a1")!.agiu).toBe(true);
    expect(estadoParticipante(c, "a1")).toBe("ja-agiu");
  });
  it("fora de combate mostra o grupo escolhido para abrir", () => {
    const c = preparado();
    expect(grupoBandeiras(c, "ameacas")).toBe("ameacas");
    expect(participantesBandeiras(c, "ameacas", () => true)
      .map((p) => p.tokenId)).toEqual(["m1", "m2"]);
  });
  it("oculto/ameaça filtrado para jogador não entra na roda", () => {
    const c = emCombate();
    const visivel = (id: string) => id !== "a2";
    expect(participantesBandeiras(c, "aliados", visivel)
      .map((p) => p.tokenId)).toEqual(["a1"]);
  });
  it("0.0.21: tamanho exato sem rolagem; 1 token encolhe a barra", () => {
    // Opção A (Mestre): 1 bandeira 27×46 em todas as telas;
    // largura = controles em ícones, altura = soma exata do
    // CSS (título+fileira+controles+msg).
    expect(tamanhoBarraBandeiras(1, false, 1280)).toEqual({
      largura: 210, altura: 117, larguraBandeira: 27,
      alturaBandeira: 46, espaco: 10,
    });
    expect(tamanhoBarraBandeiras(3, false, 1280).largura).toBe(210);
    expect(tamanhoBarraBandeiras(8, false, 1280).largura)
      .toBe(8 * 27 + 7 * 10 + 20);
    // Opções na linha superior (v0.13.4): abrir não muda altura.
    expect(tamanhoBarraBandeiras(3, true, 1280).altura).toBe(117);
    expect(tamanhoBarraBandeiras(0, false, 1280).largura).toBe(240);
    // Estado vazio (v0.14.2): sem mensagem e sem fileira, a
    // altura é só controles+frase+mensagem — controles
    // encostados no limite superior.
    expect(tamanhoBarraBandeiras(0, false, 1280).altura).toBe(65);
    expect(tamanhoBarraBandeiras(0, false, 1280, 230, true).altura)
      .toBe(65);
  });
  it("0.0.23: preparo em fileira única, sem segunda linha", () => {
    // Pedido do Mestre: Aliados, Ameaças, ⚙, ▶ Iniciar, ☰ em
    // linha, opções colapsadas atrás do ☰ — mesma altura do
    // combate e largura mínima que comporta a fileira inteira.
    const t = tamanhoBarraBandeiras(4, false, 1280, 230, true);
    expect(t.largura).toBe(250);
    expect(t.altura).toBe(46 + 71);
    expect(tamanhoBarraBandeiras(4, true, 1280, 230, true).altura)
      .toBe(46 + 71);
    expect(tamanhoBarraBandeiras(1, false, 1280, 230, true).largura)
      .toBe(250);
    expect(TOPO_BANDEIRAS).toBe(0);
  });
  it("v0.14.6: desce exceto Move, Pointer e Text (tabela do Mestre)", () => {
    // Confirmado por capturas do Mestre (2026-12-28): com
    // exceção de Move, Pointer e Text, todas as outras
    // ferramentas da barra lateral direita abrem menu acima
    // — névoa, desenho, medida, forma/pincel e plugin na
    // barra. Os ids reais não são documentados, então a
    // regra desce para qualquer id que não seja uma das
    // três exceções, sem chutar sufixo de quem abre menu.
    for (const comMenu of ["rodeo.owlbear.tools/fog",
      "rodeo.owlbear.tools/drawing", "rodeo.owlbear.tools/draw",
      "rodeo.owlbear.tools/measure", "rodeo.owlbear.tools/ruler",
      "rodeo.owlbear.tools/shape", "rodeo.owlbear.tools/brush",
      // Id real desconhecido também desce: era o furo da
      // lista chutada (névoa atrás das bandeiras na v0.14.5).
      "rodeo.owlbear.tools/desconhecida",
      "com.outro-plugin/ferramenta"]) {
      expect(topoBandeirasParaFerramenta(comMenu))
        .toBe(TOPO_BANDEIRAS_FERRAMENTA_ABERTA);
    }
    // Sem menu no topo: volta/encosta no limite superior.
    for (const semMenu of [FERRAMENTA_PADRAO_OWLBAR,
      "rodeo.owlbear.tools/move", "rodeo.owlbear.tools/movement",
      "rodeo.owlbear.tools/pan", "rodeo.owlbear.tools/text",
      "rodeo.owlbear.tools/move-tool",
      "rodeo.owlbear.tools/text_tool",
      null, undefined, ""]) {
      expect(topoBandeirasParaFerramenta(semMenu))
        .toBe(TOPO_BANDEIRAS);
    }
    expect(TOPO_BANDEIRAS_FERRAMENTA_ABERTA).toBeGreaterThan(48);
  });
  it("v0.14.4: roda inteira no limite superior, sem espaço morto", () => {
    // marginThreshold 0 caía no padrão de 16 do host (MUI):
    // bandeiras/controles/frase nasciam abaixo do topo em
    // vazio, preparo e combate. 1 é o mínimo respeitado.
    expect(TOPO_BANDEIRAS).toBe(0);
    expect(MARGEM_BANDEIRAS).toBe(1);
    // Altura exata por estado, sem folga acima do conteúdo:
    // vazio só controles+frase+mensagem; com bandeiras soma
    // a fileira, nada além.
    expect(tamanhoBarraBandeiras(0, false, 1280).altura).toBe(65);
    expect(tamanhoBarraBandeiras(5, false, 1280, 230, true).altura)
      .toBe(46 + 6 + 65);
  });
  it("v0.13.4: opções na linha superior, contidas sem tocar nas bordas", () => {
    // Linha superior com ícones das opções (~340px estimados):
    // o popover alarga só até caber a linha, sem fileira larga.
    const larga = tamanhoBarraBandeiras(4, true, 1280, 340, true);
    expect(larga.largura).toBe(340 + 20);
    expect(larga.altura).toBe(117);
    // Pedido exagerado não invade as margens de 120 por lado.
    const estreita = tamanhoBarraBandeiras(20, true, 800, 760 + 22, true);
    expect(estreita.largura).toBeLessThanOrEqual(800 - 240);
    const fileira = 20 * estreita.larguraBandeira
      + 19 * estreita.espaco;
    expect(fileira + 20).toBeLessThanOrEqual(estreita.largura);
  });
  it("opção A no celular: 12 ameaças cabem sem rolagem", () => {
    // Sistema para 4, máximo 6 jogadores: ameaças no máximo
    // o dobro (12). Celular de 390px usa quase toda a largura.
    const t = tamanhoBarraBandeiras(12, false, 390);
    expect(t.largura).toBeLessThanOrEqual(390 - 16);
    const fileira = 12 * t.larguraBandeira + 11 * t.espaco;
    expect(fileira + 20).toBeLessThanOrEqual(t.largura);
    expect(t.larguraBandeira).toBeGreaterThanOrEqual(20);
    // Desktop: 12 bandeiras no tamanho cheio da opção A.
    const d = tamanhoBarraBandeiras(12, false, 1280);
    expect(d.larguraBandeira).toBe(27);
    expect(d.alturaBandeira).toBe(46);
  });
  it("0.0.21: muitas bandeiras encolhem e cabem na largura segura", () => {
    for (const [qtd, tela] of [[30, 1280], [30, 800], [20, 600]] as const) {
      const t = tamanhoBarraBandeiras(qtd, false, tela);
      // Margem lateral: 120 de cada lado no desktop; celular
      // usa quase toda a largura (8 de cada lado).
      expect(t.largura).toBeLessThanOrEqual(
        tela >= 700 ? tela - 240 : tela - 16);
      const fileira = qtd * t.larguraBandeira
        + (qtd - 1) * t.espaco;
      expect(fileira + 20).toBeLessThanOrEqual(t.largura);
      expect(t.larguraBandeira).toBeLessThan(27);
      // Altura acompanha a bandeira encolhida, sem sobra.
      expect(t.altura).toBe(t.alturaBandeira + 71);
    }
  });
});

describe("v0.13.1: log marca [mestre] na origem (P0 3)", () => {
  it("concluir Ameaça/oculto não expõe o nome ao jogador", () => {
    const c = concluirTurno(emCombate(), "a1", "passar",
      "Lobo Oculto", undefined, { soMestre: true })!;
    const entradas = historicoSessao(c);
    const jogador = filtrarLogParaPapel(entradas, "PLAYER").join("\n");
    const mestre = filtrarLogParaPapel(entradas, "GM").join("\n");
    expect(jogador).not.toContain("Lobo Oculto");
    expect(mestre).toContain("Lobo Oculto passou");
  });
  it("preparar não expõe contagem de Ameaças ao jogador", () => {
    const c = prepararParticipantes(COMBATE_VAZIO, [
      { tokenId: "pj1", grupo: "aliados" },
      { tokenId: "npc1", grupo: "ameacas" },
      { tokenId: "npc2", grupo: "ameacas" },
    ])!;
    const entradas = historicoSessao(c);
    const jogador = filtrarLogParaPapel(entradas, "PLAYER").join("\n");
    const mestre = filtrarLogParaPapel(entradas, "GM").join("\n");
    expect(jogador).toContain("Preparado: 1 Aliado(s)");
    expect(jogador).not.toContain("Ameaça");
    expect(mestre).toContain("2 Ameaça(s)");
  });
  it("adicionar como Ameaças só o mestre vê no log", () => {
    const c = adicionarParticipantes(COMBATE_VAZIO, ["m1", "m2"])!;
    const entradas = historicoSessao(c);
    expect(filtrarLogParaPapel(entradas, "PLAYER").join("\n"))
      .not.toContain("Ameaças");
    expect(filtrarLogParaPapel(entradas, "GM").join("\n"))
      .toContain("2 token(s) entraram como Ameaças");
  });
  it("mover/remover com soMestre some para o jogador", () => {
    let c = adicionarParticipantes(COMBATE_VAZIO, ["m1"])!;
    c = moverParticipante(c, "m1", "aliados", { soMestre: true })!;
    c = removerParticipantes(c, ["m1"], { soMestre: true })!;
    const entradas = historicoSessao(c);
    const jogador = filtrarLogParaPapel(entradas, "PLAYER").join("\n");
    expect(jogador).not.toContain("movido");
    expect(jogador).not.toContain("removido");
    expect(filtrarLogParaPapel(entradas, "GM").join("\n"))
      .toContain("movido para Aliados");
  });
  it("revisão: regressão só do evento de metadados (P2 30)", () => {
    expect(decidirRevisao(5, 10, false)).toBe(false);
    expect(decidirRevisao(5, 10, true)).toBe(true);
    expect(decidirRevisao(11, 10, false)).toBe(true);
    expect(decidirRevisao(10, 10, false)).toBe(true);
  });
});

describe("v0.13.4: iniciativa especial do Chefe (Beta v1.9 §5.2)", () => {
  function comChefe() {
    let c = prepararParticipantes(COMBATE_VAZIO, [
      { tokenId: "pj1", grupo: "aliados" },
      { tokenId: "pj2", grupo: "aliados" },
      { tokenId: "chefe", grupo: "ameacas", chefe: true },
      { tokenId: "lacaio", grupo: "ameacas" },
    ])!;
    c = iniciarCombate(c, "aliados")!;
    return c;
  }
  it("PJ gastou PA/PR e concluiu: iniciativa vira para o Chefe, mesmo sem falha", () => {
    // Cenário relatado pelo Mestre: testes todos bem-sucedidos
    // manteriam Aliados pela regra geral (§1.5); contra Chefe,
    // PJ agiu -> vez do Chefe, independente dos testes.
    let c = comChefe();
    c = registrarTesteTurno(c, "pj1", true)!;
    c = concluirTurno(c, "pj1", undefined, "PJ1")!;
    expect(c.detentor).toBe("ameacas");
    expect(c.agindoId).toBe("chefe");
    expect(estadoParticipante(c, "chefe")).toBe("agindo");
    expect(c.historico.join(" ")).toContain("iniciativa com o Chefe");
  });
  it("sem marca no participante, chefeId da ficha fresca também vira", () => {
    let c = prepararParticipantes(COMBATE_VAZIO, [
      { tokenId: "pj1", grupo: "aliados" },
      { tokenId: "chefe", grupo: "ameacas" },
    ])!;
    c = iniciarCombate(c, "aliados")!;
    c = concluirTurno(c, "pj1", "passar", "PJ1", null,
      { chefeId: "chefe" })!;
    expect(c.detentor).toBe("ameacas");
    expect(c.agindoId).toBe("chefe");
    expect(c.participantes.find((p) => p.tokenId === "chefe")!.chefe)
      .toBe(true);
  });
  it("Chefe conclui e volta para Aliados; próximo PJ chama o Chefe de novo", () => {
    let c = comChefe();
    c = concluirTurno(c, "pj1")!;
    c = concluirTurno(c, "chefe")!;
    expect(c.detentor).toBe("aliados");
    expect(c.agindoId).toBeNull();
    c = selecionarAgindo(c, "pj2")!;
    c = concluirTurno(c, "pj2")!;
    expect(c.detentor).toBe("ameacas");
    expect(c.agindoId).toBe("chefe");
    expect(c.rodada).toBe(1);
  });
  it("rodada só vira depois do turno do Chefe, não no último PJ", () => {
    let c = prepararParticipantes(COMBATE_VAZIO, [
      { tokenId: "pj1", grupo: "aliados" },
      { tokenId: "chefe", grupo: "ameacas", chefe: true },
    ])!;
    c = iniciarCombate(c, "aliados")!;
    c = concluirTurno(c, "pj1")!;
    expect(c.rodada).toBe(1);
    expect(c.agindoId).toBe("chefe");
    c = concluirTurno(c, "chefe")!;
    expect(c.rodada).toBe(2);
    expect(c.detentor).toBe("aliados");
    expect(c.participantes.every((p) => !p.agiu)).toBe(true);
  });
  it("sem Chefe, destino continua sendo o dos testes (§1.5)", () => {
    let c = emCombate();
    c = registrarTesteTurno(c, "a1", true)!;
    c = concluirTurno(c, "a1")!;
    expect(c.detentor).toBe("aliados");
  });
});
