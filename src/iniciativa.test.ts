import { describe, expect, it } from "vitest";
import {
  COMBATE_VAZIO, adicionarParticipantes, circuloVisivel, concluirTurno,
  contadores, encerrarCombate, estadoParticipante, iniciarCombate,
  moverParticipante, normalizarCombate, podeComandar, reiniciarCombate,
  removerParticipantes, selecionarAgindo, serializarCombate, voltarTurno,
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

  it("sem reforço: token novo não entra no meio do combate", () => {
    expect(adicionarParticipantes(emCombate(), ["novo"])).toBeNull();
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

describe("círculos e seleção", () => {
  it("preparar não mostra círculo; iniciar mostra nos elegíveis do detentor", () => {
    const prep = preparado();
    expect(circuloVisivel(prep, "a1")).toBe(false);
    const c = emCombate();
    expect([circuloVisivel(c, "a1"), circuloVisivel(c, "a2")]).toEqual([true, true]);
    expect([circuloVisivel(c, "m1"), circuloVisivel(c, "m2")]).toEqual([false, false]);
  });

  it("selecionar um mantém o círculo só nele; desselecionar devolve ao grupo", () => {
    let c = selecionarAgindo(emCombate(), "a1")!;
    expect([circuloVisivel(c, "a1"), circuloVisivel(c, "a2")]).toEqual([true, false]);
    expect(estadoParticipante(c, "a1")).toBe("agindo");
    c = selecionarAgindo(c, null)!;
    expect([circuloVisivel(c, "a1"), circuloVisivel(c, "a2")]).toEqual([true, true]);
    expect(c.participantes.find((p) => p.tokenId === "a1")!.agiu).toBe(false);
  });

  it("quem já agiu fica sem círculo até a próxima rodada", () => {
    const c = concluirTurno(emCombate(), "a1", "passar")!;
    expect(circuloVisivel(c, "a1")).toBe(false);
    expect(estadoParticipante(c, "a1")).toBe("ja-agiu");
  });
});

describe("passar e perder iniciativa", () => {
  it("passar devolve a escolha aos elegíveis do mesmo grupo", () => {
    const c = concluirTurno(emCombate(), "a1", "passar")!;
    expect(c.detentor).toBe("aliados");
    expect(circuloVisivel(c, "a2")).toBe(true);
  });

  it("perder entrega ao outro grupo e marca já agiu", () => {
    const c = concluirTurno(emCombate(), "a1", "perder")!;
    expect(c.detentor).toBe("ameacas");
    expect(circuloVisivel(c, "m1")).toBe(true);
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
    expect(circuloVisivel(c, "a1")).toBe(true);
  });

  it("último perde: rodada vira e o outro grupo abre a nova", () => {
    const c = concluirTurno(quaseFim(), "a2", "perder")!;
    expect(c.rodada).toBe(2);
    expect(c.detentor).toBe("ameacas");
    expect(circuloVisivel(c, "m1")).toBe(true);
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

  it("reiniciar mantém grupos e volta à rodada 1; encerrar tira círculos", () => {
    let c = concluirTurno(emCombate(), "a1", "perder")!;
    const reiniciado = reiniciarCombate(c)!;
    expect(reiniciado.rodada).toBe(1);
    expect(reiniciado.participantes.every((p) => !p.agiu)).toBe(true);
    expect(reiniciado.participantes.filter((p) => p.grupo === "aliados")).toHaveLength(2);
    const encerrado = encerrarCombate(c)!;
    expect(encerrado.fase).toBe("encerrado");
    expect(circuloVisivel(encerrado, "m1")).toBe(false);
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
