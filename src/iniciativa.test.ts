import { describe, expect, it } from "vitest";
import {
  COMBATE_VAZIO, ESTILO_LUZ_INICIATIVA, JANELA_PRESERVAR_FOCO_MS,
  adicionarParticipantes, concluirTurno, contadores,
  chaveSincroniaFoco, devePreservarFocoPainel, encerrarCombate,
  filtrarLogParaPapel,
  historicoRodadaAtual, registrarLog,
  estadoParticipante, focoRecenteValido, geometriaLuzIniciativa,
  iniciarCombate, luzVisivel, moverParticipante, normalizarCombate,
  podeComandar, reiniciarCombate, removerParticipantes, revisaoAceita,
  selecionarAgindo, serializarCombate, textoSeloRodada, voltarTurno,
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

describe("luzes e seleção", () => {
  it("preparar não mostra luz; iniciar mostra nos elegíveis do detentor", () => {
    const prep = preparado();
    expect(luzVisivel(prep, "a1")).toBe(false);
    const c = emCombate();
    expect([luzVisivel(c, "a1"), luzVisivel(c, "a2")]).toEqual([true, true]);
    expect([luzVisivel(c, "m1"), luzVisivel(c, "m2")]).toEqual([false, false]);
  });

  it("selecionar um mantém a luz só nele; desselecionar devolve ao grupo", () => {
    let c = selecionarAgindo(emCombate(), "a1")!;
    expect([luzVisivel(c, "a1"), luzVisivel(c, "a2")]).toEqual([true, false]);
    expect(estadoParticipante(c, "a1")).toBe("agindo");
    c = selecionarAgindo(c, null)!;
    expect([luzVisivel(c, "a1"), luzVisivel(c, "a2")]).toEqual([true, true]);
    expect(c.participantes.find((p) => p.tokenId === "a1")!.agiu).toBe(false);
  });

  it("quem já agiu fica sem luz até a próxima rodada", () => {
    const c = concluirTurno(emCombate(), "a1", "passar")!;
    expect(luzVisivel(c, "a1")).toBe(false);
    expect(estadoParticipante(c, "a1")).toBe("ja-agiu");
  });
});

describe("passar e perder iniciativa", () => {
  it("passar devolve a escolha aos elegíveis do mesmo grupo", () => {
    const c = concluirTurno(emCombate(), "a1", "passar")!;
    expect(c.detentor).toBe("aliados");
    expect(luzVisivel(c, "a2")).toBe(true);
  });

  it("perder entrega ao outro grupo e marca já agiu", () => {
    const c = concluirTurno(emCombate(), "a1", "perder")!;
    expect(c.detentor).toBe("ameacas");
    expect(luzVisivel(c, "m1")).toBe(true);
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
    expect(luzVisivel(c, "a1")).toBe(true);
  });

  it("último perde: rodada vira e o outro grupo abre a nova", () => {
    const c = concluirTurno(quaseFim(), "a2", "perder")!;
    expect(c.rodada).toBe(2);
    expect(c.detentor).toBe("ameacas");
    expect(luzVisivel(c, "m1")).toBe(true);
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
    expect(luzVisivel(encerrado, "m1")).toBe(false);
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

  it("anel macio logo dentro dos arcos na borda, sobre a imagem", () => {
    for (const largura of [70, 140, 280]) {
      for (const agindo of [false, true]) {
        const g = geometriaLuzIniciativa(largura, agindo);
        // Faixa inteira dentro do token e antes da face interna
        // dos arcos de status (que terminam na borda).
        expect(g.raioExterno).toBeLessThan(g.raioArcos);
        expect(g.raioInterno).toBeGreaterThan(0);
        expect(g.camadas).toHaveLength(4);
        for (const camada of g.camadas) {
          expect(camada.raio + camada.espessura / 2)
            .toBeLessThanOrEqual(g.raioExterno + 0.001);
        }
      }
    }
  });

  it("luz: forte/fraca por camada, agindo fixo (pulso local v0.12.0)", () => {
    expect(geometriaLuzIniciativa(140, false).traco).toEqual([]);
    expect(geometriaLuzIniciativa(140, true).traco).toEqual([]);
    // O ritmo do pulso suave local é testado em local.test.ts.
    const elegivel = geometriaLuzIniciativa(140, false);
    const agindo = geometriaLuzIniciativa(140, true);
    for (const camada of elegivel.camadas) {
      expect(camada.opacidadeFraca).toBeLessThan(camada.opacidade);
      expect(camada.opacidadeFraca).toBeGreaterThan(0);
    }
    // Agindo/selecionado não alterna: fraca = forte (fixa).
    agindo.camadas.forEach((c, i) => {
      expect(c.opacidadeFraca).toBe(c.opacidade);
      expect(c.opacidade).toBeGreaterThan(elegivel.camadas[i].opacidade);
    });
    // v0.12.2: presença pelo alfa COMBINADO das 4 camadas
    // sobrepostas, 1 − Π(1 − opacidade) — é o que o olho lê
    // sobre a imagem. Vale acima do limiar de leitura (a luz
    // tênue da v0.12.0 caía a ~0.34), pico sem estourar em
    // núcleo duro, agindo um degrau acima até no pico.
    const combinado = (ops: number[]) =>
      1 - ops.reduce((resto, o) => resto * (1 - o), 1);
    const pico = combinado(elegivel.camadas.map((c) => c.opacidade));
    const vale = combinado(elegivel.camadas.map((c) => c.opacidadeFraca));
    const fixo = combinado(agindo.camadas.map((c) => c.opacidade));
    expect(vale).toBeGreaterThanOrEqual(0.55);
    expect(pico).toBeLessThanOrEqual(0.75);
    expect(pico).toBeGreaterThan(vale);
    expect(fixo).toBeGreaterThan(pico);
    // Perfil difuso (como a luz aprovada na v0.8.1): ≥4 camadas,
    // espessuras decrescentes e alfas crescentes para dentro,
    // camada externa bem translúcida — sem degrau de borda.
    for (const g of [elegivel, agindo]) {
      expect(g.camadas.length).toBeGreaterThanOrEqual(4);
      expect(g.camadas[0].opacidade).toBeLessThanOrEqual(0.20);
      for (let i = 1; i < g.camadas.length; i++) {
        expect(g.camadas[i].espessura)
          .toBeLessThan(g.camadas[i - 1].espessura);
        expect(g.camadas[i].opacidade)
          .toBeGreaterThan(g.camadas[i - 1].opacidade);
      }
    }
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

  it("amarelo claro translúcido, sem saturado nítido nem sombra", () => {
    for (const cor of ESTILO_LUZ_INICIATIVA.camadas) {
      expect(["#ffd21f", "#ffe14d", "#ffcf1f", "#1a1200"]).not.toContain(cor);
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(cor.slice(i, i + 2), 16));
      expect(r).toBeGreaterThan(240);
      expect(g).toBeGreaterThan(200);
      // Azul presente = amarelo claro/pastel, não saturado duro.
      expect(b).toBeGreaterThan(80);
    }
  });
});

import {
  historicoRodadaAtual, podeVerParticipante, podeVerRecursos,
  prepararParticipantes,
} from "./iniciativa";
import { PADRAO, restaurarFolego } from "./recursos";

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

  it("fôlego recupera PA/PAr cheios sem tocar PV/PM", () => {
    const gasto = { ...PADRAO, pv: 7, pm: 3, pa: 0, par: 0 };
    expect(restaurarFolego(gasto)).toEqual({ ...gasto, pa: 2, par: 1 });
    const maior = { ...PADRAO, pa: 1, paMax: 3, par: 0, parMax: 2 };
    expect(restaurarFolego(maior)).toMatchObject({ pa: 3, par: 2 });
  });

  it("concluir guarda PA/PAr de antes para o voltar desfazer o fôlego", () => {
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
    expect(luzVisivel(c, "m1")).toBe(true);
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
