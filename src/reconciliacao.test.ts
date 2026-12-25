import { describe, expect, it, vi } from "vitest";
import {
  chaveLimitesToken, criarCacheImpressao, criarCombinadorImpressao,
  criarDesenhoCoalescido, impressaoEditor, impressaoGrupo, impressaoItens,
  impressaoJogador, impressaoIndicacaoCombate, impressaoMetadadosCena,
  marcaObsoleta, segmentoEntradasLog, sincronizarColapsoLista,
  sincronizarEntradasLog, sincronizarOpenDetalhes,
  sincronizarPerguntaRolagem,
} from "./reconciliacao";

describe("limpeza de indicadores antigos", () => {
  it("papel antigo da caveira é obsoleto", () => {
    expect(marcaObsoleta({ tokenId: "t1", papel: "morte-caveira", assinatura: "v4" })).toBe(true);
  });
  it("círculo amarelo grande da v0.4.0 é obsoleto e some na reconciliação", () => {
    expect(marcaObsoleta({ tokenId: "t1", papel: "iniciativa-circulo", assinatura: "v6" })).toBe(true);
  });
  it("papel desconhecido é obsoleto", () => {
    expect(marcaObsoleta({ tokenId: "t1", papel: "qualquer-coisa", assinatura: "v1" })).toBe(true);
  });
  it("marca malformada é obsoleta", () => {
    expect(marcaObsoleta(undefined)).toBe(true);
    expect(marcaObsoleta(null)).toBe(true);
    expect(marcaObsoleta({ papel: "pv-arco" })).toBe(true);
    expect(marcaObsoleta({ tokenId: "t1" })).toBe(true);
  });
  it("papéis atuais não são obsoletos", () => {
    for (const papel of ["pv-trilha", "pv-arco", "pm-trilha", "pm-arco", "pa-arco", "par-arco", "morte-filtro", "iniciativa-chevron"]) {
      expect(marcaObsoleta({ tokenId: "t1", papel, assinatura: "v5" })).toBe(false);
    }
  });
});

describe("auditoria v0.3.6", () => {
  it("marca sem assinatura é obsoleta", () => {
    expect(marcaObsoleta({ tokenId: "t1", papel: "pv-arco" })).toBe(true);
    expect(marcaObsoleta({ tokenId: "t1", papel: "pv-arco", assinatura: "" })).toBe(true);
  });
});

describe("v0.8.0: números PV/PM do mapa somem", () => {
  it("pv-numero/pm-numero são obsoletos e a reconciliação apaga", () => {
    expect(marcaObsoleta({ tokenId: "t1", papel: "pv-numero", assinatura: "v9" })).toBe(true);
    expect(marcaObsoleta({ tokenId: "t1", papel: "pm-numero", assinatura: "v9" })).toBe(true);
  });
});

describe("v0.6.0: pips antigos somem, arcos novos ficam", () => {
  it("pa-pip/par-pip são obsoletos", () => {
    expect(marcaObsoleta({ tokenId: "t1", papel: "pa-pip", assinatura: "v7" })).toBe(true);
    expect(marcaObsoleta({ tokenId: "t1", papel: "par-pip", assinatura: "v7" })).toBe(true);
    expect(marcaObsoleta({ tokenId: "t1", papel: "pa-arco", assinatura: "v8" })).toBe(false);
    expect(marcaObsoleta({ tokenId: "t1", papel: "par-arco", assinatura: "v8" })).toBe(false);
  });
});

describe("pulso do anel não dispara redesenho em loop", () => {
  const CHAVE = "degraus/indicador";
  const anel = (opacidade: number, modificado: string) => ({
    id: "anel1", type: "CURVE", style: { strokeOpacity: opacidade, strokeColor: "#ffd21f" },
    lastModified: modificado, lastModifiedUserId: "gm",
    metadata: { [CHAVE]: { tokenId: "t1", papel: "iniciativa-chevron", assinatura: "v9" } },
  });
  const token = (x: number) => ({
    id: "t1", type: "IMAGE", position: { x, y: 0 }, metadata: {},
  });

  it("só opacidade do anel + carimbo mudando = mesma impressão", () => {
    const forte = impressaoItens([token(0), anel(0.85, "a")], CHAVE);
    const fraca = impressaoItens([token(0), anel(0.34, "b")], CHAVE);
    expect(fraca).toBe(forte);
  });

  it("mover o token não muda a impressão (arrasto não reconcilia)", () => {
    const antes = impressaoItens([token(0), anel(0.85, "a")], CHAVE);
    // v0.11.0: posição fora — anexo acompanha os arcos e as pílulas
    // são reancoradas por checagem própria no fundo.
    expect(impressaoItens([token(10), anel(0.34, "b")], CHAVE)).toBe(antes);
  });

  it("apagar um indicador muda a impressão (reconciliação recria)", () => {
    const antes = impressaoItens([token(0), anel(0.85, "a")], CHAVE);
    expect(impressaoItens([token(0)], CHAVE)).not.toBe(antes);
  });
});

describe("v0.11.0: impressão barata e relevância de evento", () => {
  const CHAVE = "com.degraus-de-dados.recursos/indicador";
  const ficha = (texto: string) => ({
    id: "f1", tokenId: "t1", tipo: "jogador", categoria: null,
    nivel: 2, xp: 3, ancestralidade: "Elfo", origem: "Costeiro",
    profissao: "Caçador", atributos: { FOR: 1, DES: 2, INT: 0, VON: 0 },
    exaustao: 0,
    talentos: [{ id: "tal1", nome: "Tiro", texto }],
    equipamentos: [], riquezas: {}, notas: [{ id: "n1", titulo: "", texto }],
    rp: { ancestralidade: texto, origem: "", profissao: "" },
  });
  const token = (extra: Record<string, unknown> = {}) => ({
    id: "t1", layer: "CHARACTER", name: "Lobo", visible: true,
    position: { x: 0, y: 0 }, scale: { x: 1, y: 1 }, rotation: 0,
    createdUserId: "gm", image: { url: "lobo.png" },
    metadata: {
      "com.degraus-de-dados.recursos/recursos": {
        pv: 10, pvMax: 16, pm: 8, pmMax: 8, pa: 2, paMax: 2,
        par: 1, parMax: 1, donoId: null,
      },
      "com.degraus-de-dados.recursos/ficha": ficha("texto um"),
    },
    ...extra,
  });
  const prop = (x: number, nome = "Mesa") => ({
    id: "p1", layer: "PROP", name: nome, visible: true,
    position: { x, y: 0 }, scale: { x: 1, y: 1 }, metadata: {},
  });

  it("prop movido/renomeado não muda a impressão; apagar ou trocar camada muda", () => {
    const antes = impressaoItens([token(), prop(0)], CHAVE);
    expect(impressaoItens([token(), prop(500, "Cadeira")], CHAVE))
      .toBe(antes);
    expect(impressaoItens([token()], CHAVE)).not.toBe(antes);
    expect(impressaoItens(
      [token(), { ...prop(0), layer: "CHARACTER" }], CHAVE)).not.toBe(antes);
  });

  it("texto de talento/nota/RP não muda; recurso, atributo e dono mudam", () => {
    const antes = impressaoItens([token()], CHAVE);
    const soTexto = token();
    (soTexto.metadata as Record<string, unknown>)[
      "com.degraus-de-dados.recursos/ficha"] = ficha("texto editado");
    expect(impressaoItens([soTexto], CHAVE)).toBe(antes);

    const pvMudou = token();
    ((pvMudou.metadata as Record<string, { pv: number }>)[
      "com.degraus-de-dados.recursos/recursos"]).pv = 9;
    expect(impressaoItens([pvMudou], CHAVE)).not.toBe(antes);

    const atributoMudou = token();
    const f = ficha("texto um");
    f.atributos.FOR = 2;
    (atributoMudou.metadata as Record<string, unknown>)[
      "com.degraus-de-dados.recursos/ficha"] = f;
    expect(impressaoItens([atributoMudou], CHAVE)).not.toBe(antes);
  });

  it("ficha aberta entra inteira: texto editado aparece para o painel", () => {
    const opcoes = { tokenFichaId: "t1" };
    const antes = impressaoItens([token()], CHAVE, opcoes);
    const editado = token();
    (editado.metadata as Record<string, unknown>)[
      "com.degraus-de-dados.recursos/ficha"] = ficha("texto editado");
    expect(impressaoItens([editado], CHAVE, opcoes)).not.toBe(antes);
    // Outra ficha (não aberta) continua barata.
    expect(impressaoItens([editado], CHAVE,
      { tokenFichaId: "outro" })).toBe(
      impressaoItens([token()], CHAVE, { tokenFichaId: "outro" }));
  });

  it("escala, rotação, visibilidade e nome mudam a impressão", () => {
    const antes = impressaoItens([token()], CHAVE);
    expect(impressaoItens(
      [token({ scale: { x: 2, y: 2 } })], CHAVE)).not.toBe(antes);
    expect(impressaoItens(
      [token({ rotation: 90 })], CHAVE)).not.toBe(antes);
    expect(impressaoItens(
      [token({ visible: false })], CHAVE)).not.toBe(antes);
    expect(impressaoItens(
      [token({ name: "Lobo 2" })], CHAVE)).not.toBe(antes);
  });
});

describe("v0.11.0: guardas de player/party/metadados", () => {
  it("jogador: só id/papel/seleção importam", () => {
    const a = impressaoJogador({ id: "j1", role: "GM", selection: ["t1"] });
    expect(impressaoJogador({ id: "j1", role: "GM", selection: ["t1"] }))
      .toBe(a);
    expect(impressaoJogador({ id: "j1", role: "GM", selection: ["t2"] }))
      .not.toBe(a);
    expect(impressaoJogador({ id: "j1", role: "PLAYER", selection: ["t1"] }))
      .not.toBe(a);
  });

  it("grupo: ordem não importa, nome/papel importam", () => {
    const a = impressaoGrupo([
      { id: "j1", name: "Ana", role: "GM" },
      { id: "j2", name: "Beto", role: "PLAYER" },
    ]);
    expect(impressaoGrupo([
      { id: "j2", name: "Beto", role: "PLAYER" },
      { id: "j1", name: "Ana", role: "GM" },
    ])).toBe(a);
    expect(impressaoGrupo([
      { id: "j1", name: "Ana", role: "GM" },
      { id: "j2", name: "Beto Silva", role: "PLAYER" },
    ])).not.toBe(a);
  });

  it("metadados: só a iniciativa importa", () => {
    const chave = "com.degraus-de-dados.recursos/iniciativa";
    const a = impressaoMetadadosCena(
      { [chave]: "{\"rodada\":1}", "outro/plugin": "x" }, chave);
    expect(impressaoMetadadosCena(
      { [chave]: "{\"rodada\":1}", "outro/plugin": "y" }, chave)).toBe(a);
    expect(impressaoMetadadosCena(
      { [chave]: "{\"rodada\":2}" }, chave)).not.toBe(a);
    expect(impressaoMetadadosCena({}, chave)).toBe("");
  });
});

describe("v0.11.0: coalescência de redesenho", () => {
  it("rajada de eventos vira um desenho só", async () => {
    vi.useFakeTimers();
    try {
      const executar = vi.fn(async () => undefined);
      const pedir = criarDesenhoCoalescido(executar, 50);
      pedir(); pedir(); pedir();
      expect(executar).not.toHaveBeenCalled();
      await vi.advanceTimersByTimeAsync(50);
      expect(executar).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it("imediato não espera a janela; evento durante redesenha ao terminar", async () => {
    vi.useFakeTimers();
    try {
      let liberar: () => void = () => undefined;
      const executar = vi.fn(() =>
        new Promise<void>((resolve) => { liberar = resolve; }));
      const pedir = criarDesenhoCoalescido(executar, 50);
      pedir(true);
      expect(executar).toHaveBeenCalledTimes(1);
      pedir(); pedir(); // durante: coalesce num pendente só
      liberar();
      await vi.advanceTimersByTimeAsync(0);
      await vi.advanceTimersByTimeAsync(50);
      expect(executar).toHaveBeenCalledTimes(2);
      liberar();
      await vi.advanceTimersByTimeAsync(100);
      expect(executar).toHaveBeenCalledTimes(2);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("v0.11.1: sincronizar HTML guardado sem redesenhar", () => {
  // Fragmento no formato EXATO do template do painel (fechado tem
  // espaço antes do ">"): sincronizar precisa gerar a mesma string
  // que o próximo desenho geraria, senão a guarda de idêntico falha
  // e a lista é reconstruída (retratos piscam).
  const fechado = `<details class="opcoes" ><summary>☰</summary>`
    + `<details class="log-interno" ><ul class="log-lista">`
    + `${segmentoEntradasLog([])}</ul></details></details>`;

  it("abre e fecha opções/log de forma idempotente", () => {
    const aberto = sincronizarOpenDetalhes(fechado, true, true);
    expect(aberto).toContain(`<details class="opcoes" open>`);
    expect(aberto).toContain(`<details class="log-interno" open>`);
    expect(sincronizarOpenDetalhes(aberto, true, true)).toBe(aberto);
    expect(sincronizarOpenDetalhes(aberto, false, false)).toBe(fechado);
    expect(sincronizarOpenDetalhes(fechado, false, false)).toBe(fechado);
    const soOpcoes = sincronizarOpenDetalhes(fechado, true, false);
    expect(soOpcoes).toContain(`<details class="log-interno" >`);
    expect(sincronizarOpenDetalhes(soOpcoes, false, true)).toContain(
      `<details class="opcoes" >`);
  });

  it("segmento do log: placeholder, entradas e troca idempotente", () => {
    expect(segmentoEntradasLog([])).toContain("Nada nesta rodada ainda.");
    const comEntradas = sincronizarEntradasLog(
      fechado, segmentoEntradasLog(["Rodada 1", "Lobo agiu"]));
    expect(comEntradas).toContain("<li>Rodada 1</li><li>Lobo agiu</li>");
    expect(sincronizarEntradasLog(
      comEntradas, segmentoEntradasLog(["Rodada 1", "Lobo agiu"])))
      .toBe(comEntradas);
    expect(sincronizarEntradasLog(comEntradas, segmentoEntradasLog([])))
      .toBe(fechado);
  });

  it("colapso da lista sincroniza e volta ao original", () => {
    const expandido = `<div class="painel"><button aria-expanded="true"`
      + ` title="Minimizar a lista, mantendo só o topo">`
      + `<span class="divisor-seta">▾</span></button>`
      + `<main class="lista-combate" ></main></div>`;
    const colapsado = sincronizarColapsoLista(expandido, true);
    expect(colapsado).toContain(`<div class="painel lista-colapsada">`);
    expect(colapsado).toContain(`aria-expanded="false"`);
    expect(colapsado).toContain(`title="Mostrar a lista da iniciativa"`);
    expect(colapsado).toContain(`<span class="divisor-seta">▸</span>`);
    expect(colapsado).toContain(`<main class="lista-combate" hidden>`);
    expect(sincronizarColapsoLista(colapsado, true)).toBe(colapsado);
    expect(sincronizarColapsoLista(colapsado, false)).toBe(expandido);
  });
});

describe("v0.11.2: log fora do gatilho pesado", () => {
  const chave = "com.degraus-de-dados.recursos/iniciativa";
  const estado = (extra: Record<string, unknown>) => ({
    [chave]: JSON.stringify({
      versao: 1, fase: "combate", rodada: 1, detentor: "aliados",
      agindoId: null,
      participantes: [{ tokenId: "t1", grupo: "aliados", agiu: false }],
      pilha: [], logMesaId: "m1", logSessaoId: "s1",
      revisao: 3, historico: ["m1|s1|R1 · início"], ...extra,
    }),
  });

  it("sem histórico: escrita só-de-log não muda a impressão", () => {
    const a = impressaoMetadadosCena(estado({}), chave,
      { incluirHistorico: false });
    // Entrada nova + revisão nova (o que registrarLog grava).
    expect(impressaoMetadadosCena(estado({
      revisao: 4,
      historico: ["m1|s1|R1 · início", "m1|s1|R1 · Lobo rolou FOR: 2d8+1 = 12"],
    }), chave, { incluirHistorico: false })).toBe(a);
    // Com histórico (log visível), a mesma escrita muda.
    expect(impressaoMetadadosCena(estado({ revisao: 4 }), chave))
      .not.toBe(impressaoMetadadosCena(estado({}), chave));
  });

  it("sem histórico: mudança de verdade continua mudando", () => {
    const a = impressaoMetadadosCena(estado({}), chave,
      { incluirHistorico: false });
    for (const extra of [
      { rodada: 2 }, { detentor: "ameacas" }, { agindoId: "t1" },
      { fase: "encerrado" },
      { participantes: [{ tokenId: "t1", grupo: "aliados", agiu: true }] },
      { logSessaoId: "s2" },
    ]) {
      expect(impressaoMetadadosCena(estado(extra), chave,
        { incluirHistorico: false })).not.toBe(a);
    }
    expect(impressaoMetadadosCena({}, chave,
      { incluirHistorico: false })).toBe("");
  });

  it("impressão de indicação: só fase/detentor/agindo/participantes", () => {
    const base = {
      fase: "combate", detentor: "aliados", agindoId: null,
      participantes: [{ tokenId: "t1", grupo: "aliados", agiu: false }],
    };
    const a = impressaoIndicacaoCombate(base);
    // Log/revisão/rodada não entram (campos extras são ignorados).
    expect(impressaoIndicacaoCombate({
      ...base, rodada: 2, revisao: 9, historico: ["x"],
    } as typeof base)).toBe(a);
    expect(impressaoIndicacaoCombate({ ...base, agindoId: "t1" })).not.toBe(a);
    expect(impressaoIndicacaoCombate({ ...base, detentor: "ameacas" })).not.toBe(a);
    expect(impressaoIndicacaoCombate({ ...base, fase: "encerrado" })).not.toBe(a);
    expect(impressaoIndicacaoCombate({
      ...base,
      participantes: [{ tokenId: "t1", grupo: "ameacas", agiu: false }],
    })).not.toBe(a);
    expect(impressaoIndicacaoCombate({
      ...base,
      participantes: [{ tokenId: "t1", grupo: "aliados", agiu: true }],
    })).not.toBe(a);
    expect(impressaoIndicacaoCombate(null)).toBe("");
  });

  it("pergunta do conjunto sincroniza e volta ao original", () => {
    // Fragmento no formato EXATO do template da ficha.
    const fechado = `<div class="ficha-atributos">`
      + `<button class="ficha-atributo "\n          data-atributo-rolar="FOR"></button>`
      + `<button class="ficha-atributo "\n          data-atributo-rolar="DES"></button>`
      + `\n        \n      </div>\n      <div class="exaustao-linha">`;
    const segmento = `\n        <div class="rolagem-atributo">`
      + `\n          <span>FOR</span>\n        </div>`;
    const aberto = sincronizarPerguntaRolagem(fechado, "FOR", segmento);
    expect(aberto).toContain(
      `class="ficha-atributo sel"\n          data-atributo-rolar="FOR"`);
    expect(aberto).toContain(segmento);
    // Idempotente e fechar volta byte a byte ao original.
    expect(sincronizarPerguntaRolagem(aberto, "FOR", segmento)).toBe(aberto);
    expect(sincronizarPerguntaRolagem(aberto, null)).toBe(fechado);
    expect(sincronizarPerguntaRolagem(fechado, null)).toBe(fechado);
    // Trocar de atributo move o sel e mantém um segmento só.
    const trocado = sincronizarPerguntaRolagem(aberto, "DES", segmento);
    expect(trocado).toContain(
      `class="ficha-atributo sel"\n          data-atributo-rolar="DES"`);
    expect(trocado).not.toContain(
      `class="ficha-atributo sel"\n          data-atributo-rolar="FOR"`);
    expect(trocado.match(/rolagem-atributo/g)).toHaveLength(1);
    expect(sincronizarPerguntaRolagem(trocado, null)).toBe(fechado);
  });
});

describe("v0.11.3: impressão em hash, sem ordenar strings", () => {
  it("ordem não importa; duplicata e conteúdo importam", () => {
    const a = criarCombinadorImpressao();
    a.adicionar("t|1"); a.adicionar("i|2"); a.adicionar("x|3");
    const b = criarCombinadorImpressao();
    b.adicionar("x|3"); b.adicionar("t|1"); b.adicionar("i|2");
    expect(b.resultado()).toBe(a.resultado());
    const c = criarCombinadorImpressao();
    c.adicionar("t|1"); c.adicionar("i|2");
    expect(c.resultado()).not.toBe(a.resultado());
    const d = criarCombinadorImpressao();
    d.adicionar("t|1"); d.adicionar("t|1"); d.adicionar("i|2");
    d.adicionar("x|3");
    expect(d.resultado()).not.toBe(a.resultado());
    expect(criarCombinadorImpressao().resultado())
      .toBe(criarCombinadorImpressao().resultado());
  });

  it("impressão de itens é curta (hash, não a lista inteira)", () => {
    const muitos = Array.from({ length: 60 }, (_, i) => ({
      id: `prop-${i}`, layer: "PROP", metadata: {},
    }));
    const impressao = impressaoItens(
      muitos as never, "com.degraus-de-dados.recursos/indicador");
    expect(impressao.length).toBeLessThan(40);
    // Mesmos itens em outra ordem: mesma impressão.
    expect(impressaoItens(
      [...muitos].reverse() as never, "com.degraus-de-dados.recursos/indicador")).toBe(impressao);
  });

  it("chave de limites: mover/escalar/rotacionar/trocar imagem muda", () => {
    const base = {
      position: { x: 10, y: 20 }, rotation: 0, scale: { x: 1, y: 1 },
      image: { url: "a.png", width: 200, height: 200 },
      grid: { dpi: 150, offset: { x: 0, y: 0 } },
    };
    const chave = chaveLimitesToken(base);
    expect(chaveLimitesToken({ ...base })).toBe(chave);
    expect(chaveLimitesToken(
      { ...base, position: { x: 11, y: 20 } })).not.toBe(chave);
    expect(chaveLimitesToken({ ...base, rotation: 15 })).not.toBe(chave);
    expect(chaveLimitesToken(
      { ...base, scale: { x: 2, y: 1 } })).not.toBe(chave);
    expect(chaveLimitesToken({ ...base,
      image: { url: "b.png", width: 200, height: 200 } })).not.toBe(chave);
    // Nome/visível/recursos não mudam limites: fora da chave.
    expect(chaveLimitesToken(
      { ...base, name: "Lobo", visible: false })).toBe(chave);
  });
});

describe("impressão enxuta (varredura P1, v0.12.4)", () => {
  const CHAVE = "com.degraus-de-dados.recursos/indicador";
  const token = (extra: Record<string, unknown> = {}) => ({
    id: "t1", layer: "CHARACTER", name: "Lobo", visible: true,
    rotation: 0, scale: { x: 1, y: 1 }, createdUserId: "gm",
    lastModified: "2026-12-24T00:00:00Z",
    metadata: {
      "com.degraus-de-dados.recursos/recursos":
        { pv: 10, pvMax: 15, pm: 8, pmMax: 8, pa: 2, paMax: 2, par: 1, parMax: 1, donoId: null },
    },
    ...extra,
  });

  it("cache devolve a mesma impressão que a função sem cache", () => {
    const itens = [token(), { id: "prop", layer: "PROP", metadata: {}, lastModified: "x" }];
    const cache = criarCacheImpressao();
    expect(cache.impressao(itens as never, CHAVE))
      .toBe(impressaoItens(itens as never, CHAVE));
    expect(cache.impressao(itens as never, CHAVE))
      .toBe(impressaoItens(itens as never, CHAVE));
  });

  it("lastModified novo invalida; mesmo lastModified reusa a parte", () => {
    const cache = criarCacheImpressao();
    const antes = cache.impressao([token()] as never, CHAVE);
    // Mesmo carimbo = host não escreveu: parte cacheada vale.
    expect(cache.impressao([token({ name: "Outro" })] as never, CHAVE))
      .toBe(antes);
    // Carimbo novo = escrita do host: remonta e a impressão muda.
    expect(cache.impressao(
      [token({ name: "Outro", lastModified: "2026-12-24T00:01:00Z" })] as never,
      CHAVE)).not.toBe(antes);
  });

  it("ficha aberta entra na chave: abrir/fechar não serve parte velha", () => {
    const comFicha = token({
      metadata: {
        "com.degraus-de-dados.recursos/ficha":
          { tipo: "jogador", talentos: [{ nome: "A", texto: "x" }] },
      },
    });
    const cache = criarCacheImpressao();
    const fechada = cache.impressao([comFicha] as never, CHAVE);
    const aberta = cache.impressao(
      [comFicha] as never, CHAVE, { tokenFichaId: "t1" });
    expect(aberta).not.toBe(fechada);
    expect(cache.impressao([comFicha] as never, CHAVE)).toBe(fechada);
  });

  it("cache poda itens que saíram da cena", () => {
    const cache = criarCacheImpressao();
    const muitos = Array.from({ length: 40 }, (_, i) => ({
      id: `prop-${i}`, layer: "PROP", metadata: {}, lastModified: "x",
    }));
    cache.impressao(muitos as never, CHAVE);
    expect(cache.tamanho()).toBe(40);
    cache.impressao([token()] as never, CHAVE);
    expect(cache.tamanho()).toBe(1);
  });

  it("editor só olha o token selecionado", () => {
    const CHAVE_R = "com.degraus-de-dados.recursos/recursos";
    const base = impressaoEditor([token()] as never, "t1", CHAVE_R);
    // Outro token/prop mudando não muda a impressão do editor.
    expect(impressaoEditor(
      [token(), { id: "t2", layer: "CHARACTER", metadata: {} }] as never,
      "t1", CHAVE_R)).toBe(base);
    // Recurso/dono do selecionado muda.
    const editado = token({
      metadata: { [CHAVE_R]: { pv: 9, pvMax: 15, pm: 8, pmMax: 8, pa: 2, paMax: 2, par: 1, parMax: 1, donoId: "p1" } },
    });
    expect(impressaoEditor([editado] as never, "t1", CHAVE_R)).not.toBe(base);
    // Token apagado e sem seleção são estados próprios.
    expect(impressaoEditor([] as never, "t1", CHAVE_R)).toBe("ausente|t1");
    expect(impressaoEditor([token()] as never, null, CHAVE_R)).toBe("");
  });
});
