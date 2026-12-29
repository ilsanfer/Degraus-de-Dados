import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const cssPainel = readFileSync("src/estilo.css", "utf8");
const cssEditor = readFileSync("src/estilo-editor.css", "utf8");
// Painel carrega os dois (estilo.css importa o do editor).
const css = cssEditor + cssPainel;
const painel = readFileSync("src/painel.ts", "utf8");
const fundo = readFileSync("src/fundo.ts", "utf8");
const editor = readFileSync("src/editor.ts", "utf8");
const cssMesa = readFileSync("src/estilo-mesa.css", "utf8");
const mesa = readFileSync("src/mesa.ts", "utf8");
const log = readFileSync("src/log.ts", "utf8");
const logHtml = readFileSync("log.html", "utf8");
const popup = readFileSync("src/popup-rolagem.ts", "utf8")
  + readFileSync("src/menu-rolagem.ts", "utf8");
const bandeiras = readFileSync("src/bandeiras.ts", "utf8");
const cssBandeiras = readFileSync("src/estilo-bandeiras.css", "utf8");
const balao = readFileSync("src/balao.ts", "utf8");

describe("v0.13.3: criação com 1 ponto de ancestralidade", () => {
  it("personalizada indica o restrito e o texto é 1 ponto", () => {
    expect(painel).toContain("data-criacao-restrito");
    expect(painel).toContain("Atributo restrito dela");
    expect(painel).toContain("1 ponto de ancestralidade");
    expect(painel).not.toContain("2 pontos");
  });
});

describe("título do painel estreito", () => {
  it("iniciativa saiu do painel: sem título/estado da guia antiga", () => {
    expect(painel).not.toContain('data-guia="iniciativa"');
    expect(painel).not.toContain('id="guia-iniciativa"');
    expect(bandeiras).toContain("bandeiras-titulo");
  });

  it("CSS morto de interfaces anteriores não volta", () => {
    expect(css).not.toMatch(/^\.cartao \{/m);
    expect(css).not.toMatch(/^button\.passo \{/m);
    expect(css).not.toMatch(/^\.historico \{/m);
  });
});

describe("v0.7.0: painel resumido, recursos editáveis e log interno", () => {
  it("painel semitransparente de verdade (fundo transparente atrás)", () => {
    const m = css.match(/\.painel-shell \{[^}]*background:rgba\(18,18,24,([0-9.]+)\)/);
    expect(m).not.toBeNull();
    // Alpha .68 = blur leve (opção B, v0.11.4); antes .42.
    expect(Number(m![1])).toBe(0.68);
    expect(css).toContain("background: transparent !important");
    expect(css).not.toContain("log-flutuante");
  });

  it("controles da iniciativa moram abaixo das bandeiras", () => {
    expect(bandeiras).toContain("bandeiras-controles");
    expect(bandeiras).toContain('botao("passar", "Passar ▶"');
    expect(painel).not.toContain('id="alternar-lista"');
  });

  it("bandeiras mostram PV/PM/PA/PR respeitando visibilidade", () => {
    expect(bandeiras).toContain("podeVerRecursosBandeira(grupo, papel, ehAmeaca(token),");
    expect(bandeiras).toContain("trilha pv");
    expect(bandeiras).toContain("trilha pm");
    expect(bandeiras).toContain("pips(recursos.pa, recursos.paMax)");
    // Edição continua na ficha/token, fonte única.
    expect(painel).toContain("editarRecursosToken");
  });

  it("log flutuante colapsável no canto inferior direito (rodada 2)", () => {
    // Saiu das opções do painel: popover próprio acima do zoom.
    expect(painel).not.toContain('class="log-interno"');
    expect(fundo).toContain("abrirLogFlutuante");
    expect(fundo).toContain("log.html");
    expect(fundo).toContain("FOLGA_INFERIOR_LOG");
    expect(fundo).toContain('anchorOrigin: { horizontal: "RIGHT", vertical: "BOTTOM" }');
  });
});

describe("v0.7.1: correções do reteste", () => {
  it("caixas PV/PM da ficha sem truncar; CSS da guia antiga fora", () => {
    expect(css).toMatch(/\.mini-recurso \{ display:grid; grid-template-columns:20px 16px minmax\(0,1fr\) 16px;/);
    expect(css).not.toContain(".linha-participante");
    expect(css).not.toContain(".lista-combate");
    expect(css).not.toContain("margin-left:26px");
  });

  it("controles das bandeiras em linha, Passar em destaque", () => {
    expect(cssBandeiras).toMatch(/\.bandeiras-controles \{ display:flex;/);
    expect(cssBandeiras).toMatch(/\.bandeiras-controles button\.principal \{ background:#ffd95e;/);
    expect(bandeiras).toContain('botao("preparar", "⚙", ehMestre,');
    expect(bandeiras).toContain('botao("iniciar", "▶ Iniciar"');
    expect(bandeiras).toContain('botao("voltar", "↩"');
    expect(bandeiras).toContain('botao("encerrar", "⏹",');
  });

  it("bandeiras: largura no mesmo popover; altura reabre no topo", () => {
    expect(bandeiras).toContain('"bandeiras-tamanho"');
    expect(fundo).toContain("OBR.popover.setWidth(POPOVER_BANDEIRAS, largura)");
    // v0.14.4: setHeight deixava espaço morto acima da roda.
    expect(fundo).not.toContain(
      "OBR.popover.setHeight(POPOVER_BANDEIRAS, altura)");
    expect(painel).toContain("pedirAlturaDoConteudo()");
    expect(fundo).toContain("OBR.action.setHeight(altura)");
  });
});

describe("v0.7.2: painel sem cortes", () => {
  it("sem cabeçalho de grupo da guia antiga", () => {
    expect(css).not.toContain(".grupo h2");
  });
  it("altura colapsada tem folga para o Agindo não cortar", () => {
    expect(painel).toContain("Math.ceil(shell.offsetHeight) + 12");
  });
});

describe("v0.8.0: ícones sem piscar, sem ☰ de dono e roda interna", () => {
  it("redesenho idêntico não recria retratos/ícones nem pips", () => {
    expect(bandeiras).toContain("if (html === ultimoHtml) return;");
    expect(editor).toContain("if (html === ultimoHtml) return;");
    expect(painel).toContain('loading="eager"');
  });
  it("submenu ☰ de atribuir dono removido do editor de pips", () => {
    expect(editor).not.toContain('id="expandir"');
    expect(editor).not.toContain('id="dono"');
    expect(css).not.toContain("button.expandir");
    expect(css).not.toContain(".secundarios");
  });
  it("sem números PV/PM sobre os arcos", () => {
    expect(fundo).not.toContain("pv-numero");
    expect(fundo).not.toContain("pm-numero");
    expect(fundo).toContain("raioRodaIndicativa(largura)");
  });
});

describe("guias Ficha | Bastidores | Dados (iniciativa nas bandeiras)", () => {
  it("guias nesta ordem, containers preservados, dados 260 px", () => {
    const ordem = [...painel.matchAll(/data-guia="(ficha|bastidores|dados)"/g)]
      .map((m) => m[1]);
    expect(ordem).toEqual(["ficha", "bastidores", "dados"]);
    expect(painel).not.toContain('data-guia="iniciativa"');
    expect(fundo).toContain("LARGURA_PAINEL_FICHA");
    expect(fundo).toContain("OBR.action.setWidth(");
    expect(css).toContain(".guia-conteudo[hidden] { display:none; }");
  });
  it("menu nativo do token só com Condições expansível; ficha só imagem", () => {
    // Opções obsoletas fora (iniciativa na roda, ficha no painel,
    // recursos nas barrinhas); volta só Condições, embed expansível.
    expect(fundo).toContain("OBR.contextMenu.create({");
    expect(fundo).toContain('label: "Condições"');
    expect(fundo).toContain("condicoes.html?v=${VERSAO}");
    expect(fundo).toContain("ALTURA_MENU_CONDICOES");
    const menu = readFileSync(
      new URL("./condicoes-menu.ts", import.meta.url), "utf8");
    for (const trecho of ["data-expandir", "CATALOGO_CONDICOES",
      "aplicarCondicaoManual", "removerCondicao",
      "podeAcessarFicha", "data-vantagem", "data-desvantagem",
      // Ícones espelhados na mesma linguagem: triângulo para
      // cima/desvantagem para baixo (estrela era incompatível).
      "🔺 Vantagem", "🔻 Desvantagem"]) {
      expect(menu).toContain(trecho);
    }
    expect(menu).not.toContain("⭐");
    expect(painel).toContain("🔺 Vantagem");
    expect(painel).toContain("🔻 Desvantagem");
    expect(painel).not.toContain("⭐");
    for (const rotulo of ["Adicionar à iniciativa", "Abrir ficha",
      "Opções do plugin", "Recursos (PV/PM/PA/PR)"]) {
      expect(fundo).not.toContain(rotulo);
    }
    expect(painel).toContain('class="ficha-token"');
    expect(css).not.toMatch(/\.ficha-token \{[^}]*border:3px/);
  });
  it("subguias, talentos mover/excluir, riquezas por categoria, exaustão", () => {
    for (const trecho of ["data-subguia", "data-talento-cima", "data-talento-baixo",
      "data-talento-excluir", "data-riqueza", "data-exaustao-mais", "data-xp-mais"]) {
      expect(painel).toContain(trecho);
    }
  });
});

describe("v0.9.1: nome personalizado na criação", () => {
  it("escolher Personalizada redesenha mesmo com o select focado", () => {
    // Bug v0.9.0: a guarda de foco barrando o redesenho escondia o
    // campo de nome; a troca de identidade força ignorando o foco.
    expect(painel).toContain("ignorarFocoFichaUmaVez");
    expect(painel).toContain("redesenharFichaForcado(true)");
    expect(painel).toContain("focarCustomPendente = id");
  });
  it("campo personalizado nos três seletores e nome ao digitar", () => {
    for (const id of ["ancestralidade", "origem", "profissao"]) {
      expect(painel).toContain(
        `seletorIdentidade("${id}"`);
    }
    expect(painel).toContain('data-identidade-custom="${id}"');
    expect(painel).toContain('input.addEventListener("input"');
    expect(painel).toContain("identidadeCriacaoOk(criacao)");
    // Resumo e ficha nascem com o nome escrito, não com o rótulo.
    expect(painel).toContain(
      "profissao: nomeEscolhido(c.profissao, c.profissaoCustom)");
  });
});

describe("v0.10.0: arcos na borda, indicação leve, cópia, balão, Dice+", () => {
  it("indicador acompanha o token: POSITION não desativado", () => {
    // Bug "arco desconecta ao mover": POSITION desativado no anexo.
    expect(fundo).toContain(
      '.disableAttachmentBehavior(["SCALE", "ROTATION", "COPY"])');
    expect(fundo).not.toContain('"POSITION", "SCALE"');
  });
  it("v0.12.3: chevron estático local, sem temporizador de pulso", () => {
    expect(fundo).toContain('"iniciativa-chevron"');
    expect(fundo).toContain("buildPath()");
    expect(fundo).toContain("geometriaChevronIniciativa(largura, indicacao.agindo)");
    // Sem intermitência: nenhum temporizador/registro de pulso,
    // nenhuma Curve de luz antiga sendo criada.
    expect(fundo).not.toContain("pulsar");
    expect(fundo).not.toContain("setInterval");
    expect(fundo).not.toContain("iniciativa-luz4");
    // Migração: qualquer cliente com permissão apaga o antigo.
    expect(fundo).toContain('hasPermission("ATTACHMENT_DELETE")');
    expect(fundo).toContain("podeApagarIndicadorAntigo");
  });
  it("cópia de ficha tratada só pelo mestre, com clone e número", () => {
    expect(fundo).toContain("tratarCopiasFicha");
    expect(fundo).toContain("detectarCopiasFicha");
  });
  it("talento mostra balão no token e registra no log", () => {
    expect(painel).toContain("data-talento-mostrar");
    expect(painel).toContain('tipo: "talento-balao"');
    expect(painel).toContain("registrarLog");
    expect(fundo).toContain("mostrarBalaoTalento");
    // Balão HTML estilizado (0.0.18): persiste até o ×, sem
    // temporizador de sumir; ameaça/oculto nunca transmite.
    expect(fundo).toContain("abrirBalaoHtml");
    expect(fundo).toContain("POPOVER_BALAO");
    expect(fundo).not.toContain("DURACAO_BALAO_MS");
    expect(fundo).toContain('token.visible && ficha.tipo !== "ameaca"');
  });
  it("RP, descrição e notas com +", () => {
    for (const trecho of ["data-rp", "data-equip-descricao", "data-nota-mais",
      "data-nota-titulo"]) {
      expect(painel).toContain(trecho);
    }
  });
  it("sem barra de rolagem na ficha; atributo abre o popup (2d8)", () => {
    expect(painel).not.toContain("dice-notacao");
    expect(painel).not.toContain("data-dice-rolar");
    expect(painel).not.toContain("ClienteDicePlus");
    expect(painel).not.toContain("conjunto-atributo");
    // Ficha só dispara o popup; seletor vive nele, não embutido.
    for (const trecho of ["data-atributo-rolar",
      "abrir-popup-rolagem"]) {
      expect(painel).toContain(trecho);
    }
    expect(painel).not.toContain("data-dado-seletor");
    for (const trecho of ["clicarDadoSelecao", "dadosPadraoTeste",
      "previaSelecao", "rolarConjunto", "rolagem-mesa", "resultadoId"]) {
      expect(popup).toContain(trecho);
    }
  });
  it("guia Dados: seletor aparente, modificador, estreita", () => {
    // Guia ao lado de Ficha/Iniciativa/Bastidores.
    expect(painel).toContain('data-guia="dados">Dados</button>');
    expect(painel).toContain('id="guia-dados"');
    expect(painel).toContain('desenharDados(tokens, quem, selecao, combate)');
    // Seletor aparente nela: par padrão, clique troca um dos
    // dois, sem botão de tirar (Mestre, 2026-12-29).
    for (const trecho of ["data-dado-guia",
      "data-modificador", "data-dados-rolar", "ajustarModificador",
      "clicarDadoSelecao(parGuia, faces, 2)",
      "previaSelecao(selecaoGuiaDados, modificadorGuiaDados)"]) {
      expect(painel).toContain(trecho);
    }
    expect(painel).not.toContain("data-dado-guia-tirar");
    expect(popup).not.toContain("data-tirar");
    expect(popup).not.toContain("seletor-tirar");
    // Rolagem livre abre o popup como os macros (0.0.13).
    expect(painel).toContain('tipo: "abrir-popup-rolagem"');
    expect(painel).toContain('tipoRolagem: "comum"');
    // Estreita como a Iniciativa: fundo usa 260 px nas duas.
    expect(fundo).toContain('painelGuiaAtual === "dados"');
  });
  it("dados do seletor só aparecem no popup do clique de rolagem", () => {
    // Nenhum seletor sempre aparente na ficha; o popup é modal
    // centralizado e abrir fecha painel e editores de quem rola.
    expect(painel).not.toContain("perguntaRolagemHtml");
    expect(fundo).toContain("MODAL_POPUP_ROLAGEM");
    expect(fundo).toContain("await fecharPainelInterno()");
    expect(fundo).toContain("await fecharEditorInterno()");
    expect(fundo).toContain("fullScreen: true");
    // Atributo só pergunta quando o macro não definiu; CD padrão 9.
    expect(popup).toContain("precisaPerguntarAtributo(atributoDefinido)");
    expect(popup).toContain("CD_PADRAO_POPUP");
    // Sem tirar dado: clique troca no par; clique direito só
    // não abre o menu do navegador sobre o seletor.
    expect(popup).toContain('addEventListener("contextmenu"');
    expect(popup).toContain("e.preventDefault()");
    expect(popup).toContain("clicarDadoSelecao(dados, faces, quantidade)");
    // Dano aceita mais de um dado (clique adiciona, direito
    // tira) e a linha da CD é centralizada (Mestre, 2026-12-29).
    expect(popup).toContain("adicionarDadoSelecao(dadosDano, faces)");
    expect(popup).toContain("removerDadoSelecao(dadosDano, faces)");
    expect(popup).toContain("popup-linha popup-linha-cd");
    expect(popup).not.toContain("ajustar(faces, -1)");
  });
  it("leveza: só a guia/subguia visível é montada", () => {
    expect(painel).toContain('if (guiaAtual === "ficha") desenharFicha');
    expect(painel).toContain('subguiaFicha === "jogo"');
    expect(painel).not.toContain("entradasLog");
  });
});

describe("v0.10.1: correções do teste visual", () => {
  it("pílulas reancoram quando o token do editor move", () => {
    expect(fundo).toContain("editorPrecisaReposicionar");
    expect(fundo).toContain("agendarReposicionarEditor");
    expect(fundo).toContain("posicaoEditorAtual = posicaoDoToken(token)");
  });
  it("💬 habilita ao digitar e mostra o texto do campo", () => {
    expect(painel).toContain("atualizarBotaoMostrar");
    expect(painel).toContain('input.addEventListener("input"');
    expect(painel).toContain("nomeCampo");
  });
});

describe("v0.10.2: rolagem da iniciativa chega ao log no fim", () => {
  it("guia encolhe (min-height:0) e rola por dentro", () => {
    expect(css).toMatch(/\.guia-conteudo \{[^}]*min-height:0;[^}]*overflow-y:auto;/);
    expect(css).not.toContain(".lista-combate");
  });
  it("ficha/bastidores têm folga no fim da rolagem", () => {
    expect(css).toContain(".ficha, .bastidores { padding:9px 9px 16px; }");
    expect(css).toMatch(/\.guia-conteudo \{[^}]*min-height:0;[^}]*overflow-y:auto;/);
  });
  it("medir altura restaura a rolagem (não salta para o topo)", () => {
    expect(painel).toContain("const rolagemSecao = secao.scrollTop;");
    expect(painel).toContain("secao.scrollTop = rolagemSecao;");
  });
});

describe("v0.11.1: abrir opções/log não pisca retrato nem trava rolagem", () => {
  it("sem submenu nas bandeiras: tudo visível, colapsar esconde tudo", () => {
    expect(bandeiras).not.toContain("opcoesAbertas");
    expect(bandeiras).not.toContain("data-opcoes");
    expect(bandeiras).toContain("extrasInline");
    expect(bandeiras).toContain("controlesRecolhidos");
    expect(painel).not.toContain("aoAlternarDetalhes");
    expect(painel).not.toContain('".log-interno")?.addEventListener("toggle"');
  });

  it("log fora do painel: escrita só-de-log não redesenha a guia", () => {
    expect(painel).not.toContain("entradasLog");
    expect(painel).not.toContain("logAberto");
  });

  it("um rolador por guia; bandeiras sem rolagem (0.0.21)", () => {
    expect(css).toMatch(/\.guia-conteudo \{[^}]*min-height:0;[^}]*overflow-y:auto;/);
    expect(cssBandeiras).toMatch(/\.bandeiras-fileira \{[^}]*overflow:hidden;/);
    expect(cssBandeiras).not.toContain("overflow-x:auto");
  });

  it("medir altura do painel restaura a rolagem da guia", () => {
    expect(painel).toContain("secao.scrollTop = rolagemSecao;");
    expect(painel).toContain("Math.ceil(shell.offsetHeight) + 12");
  });

  it("fundo só chama setWidth quando a largura muda de verdade", () => {
    expect(fundo).toContain("larguraDesejada !== larguraPainelAtual");
    expect(fundo).toContain(
      "await OBR.action.setWidth(larguraDesejada)");
  });
});

describe("v0.11.2: rolagem sem esperas em fila", () => {
  it("popup rola local e resultado registra teste/log no fundo", () => {
    expect(painel).not.toContain("await OBR.player.getName()");
    expect(popup).toContain("rolarConjunto(conjuntoDaSelecao(selecaoEfetiva()), bonus)");
    // Popup nunca transmite direto (v0.13.1): o fundo revalida a
    // privacidade no estado fresco antes de transmitir.
    expect(popup).not.toContain("CANAL_ROLAGEM");
    expect(fundo).toContain("registrarTesteTurno(");
    expect(fundo).toContain("registrarLog(comTeste, entrada, soMestre)");
  });

  it("Passar único; destino automático e passagem ao esgotar", () => {
    expect(bandeiras).toContain('botao("passar", "Passar ▶"');
    expect(bandeiras).not.toContain("perder");
    expect(fundo).not.toContain("Perder iniciativa");
    // v0.13.9: Passar só na roda de bandeiras, sem menu do token.
    expect(bandeiras).toContain('botao("passar", "Passar ▶"');
    expect(fundo).toContain("esgotouPaPar(antes, recursos)");
    expect(fundo).toContain("passarSeEsgotou");
  });

  it("log fora do gatilho: painel e fundo", () => {
    expect(painel).not.toContain("logVisivel");
    expect(painel).toContain("{ incluirHistorico: false }");
    expect(fundo).toContain("impressaoIndicacaoCombate(combate)");
    expect(fundo).toContain("if (!indicacaoMudou) return;");
    expect(fundo).toContain("selo !== ultimoSeloFundo");
  });

  it("retratos com decoding async (nada de sync na thread)", () => {
    expect(painel).toContain('decoding="async"');
    expect(painel).not.toContain('decoding="sync"');
  });
});

describe("v0.11.3: auditoria de leveza (ganhos restantes)", () => {
  it("foco com saída cedo e invalidações", () => {
    expect(fundo).toContain("chaveSincroniaFoco(");
    expect(fundo).toContain(
      "if (chave === ultimaChaveSincroniaFoco) return;");
    // Dono/papel/cena invalidam: sincronia não pula quando deve rodar.
    expect(fundo).toContain("ultimaChaveSincroniaFoco = null;");
    expect(fundo).toContain("jogador.role !== ultimoPapelJogador");
  });

  it("painel desenha com jogadores/quem em cache", () => {
    expect(painel).toContain("jogadoresAtuais(),");
    expect(painel).toContain("quemCacheado(),");
    // Payload dos eventos alimenta o cache (sem leitura nova).
    expect(painel).toContain("jogadoresCache = jogadores.map(");
    expect(painel).toContain(
      "quemCache = { id: jogador.id, papel: jogador.role };");
    // getPlayers só dentro do cache; ação continua relendo quem.
    expect(painel.match(/OBR\.party\.getPlayers/g)).toHaveLength(1);
  });

  it("reconciliação: cópias e limites só quando precisa", () => {
    expect(fundo).toContain("fichasPrecisamTratarCopias(");
    expect(fundo).toContain("cacheLimitesToken.get(token.id)");
    expect(fundo).toContain("chaveLimitesToken(");
    expect(fundo).toContain("cacheLimitesToken.clear();");
  });

  it("código morto removido", () => {
    expect(editor).not.toContain("function escapar");
    expect(painel).not.toContain("acoesPorCategoria,");
    expect(fundo).not.toContain(
      "fundo, painel e editor ignoram os itens indicadores");
    // v0.12.0: indicador local nem aparece em scene.items.
    expect(fundo).toContain("Indicador local nem aparece aqui");
  });
});

describe("v0.11.4: blur leve (opção B escolhida pelo Mestre)", () => {
  it("vidro uniforme: fundo .68, blur(4px) saturate(1.1), sombra .6", () => {
    // Casca das guias (Ficha/Bastidores/Dados).
    for (const seletor of ["\\.painel-shell"]) {
      const bloco = css.match(new RegExp(seletor + " \\{[^}]*\\}"))?.[0] ?? "";
      expect(bloco).toContain("background:rgba(18,18,24,.68)");
      expect(bloco).toContain("backdrop-filter:blur(4px) saturate(1.1)");
      expect(bloco).toContain("-webkit-backdrop-filter:blur(4px) saturate(1.1)");
      expect(bloco).toContain("text-shadow:0 1px 3px rgba(0,0,0,.6)");
    }
    // O vidro antigo (caro) não volta em lugar nenhum.
    expect(css).not.toContain("rgba(18,18,24,.42)");
    expect(css).not.toContain("backdrop-filter:blur(10px)");
    expect(css).not.toContain("backdrop-filter:blur(4px) saturate(1.15)");
    // Barrinhas do editor já eram quase opacas, sem blur: intocadas.
    expect(css).toContain("background:rgba(31,35,43,.92)");
  });
});

describe("pacote seguro da varredura (v0.12.4)", () => {
  it("P6: editor carrega só o CSS dele, painel importa os dois", () => {
    expect(editor).toContain('import "./estilo-editor.css";');
    expect(editor).not.toContain('import "./estilo.css";');
    expect(cssPainel).toContain('@import "./estilo-editor.css";');
    // Barrinhas moram no CSS do editor; painel/ficha, no do painel.
    expect(cssEditor).toContain(".barrinha");
    expect(cssEditor).not.toContain(".painel-shell");
    expect(cssEditor.length).toBeLessThan(cssPainel.length / 4);
  });

  it("P2: reconciliação sem efeito não constrói item", () => {
    expect(fundo).toContain("descritoresIndicadores(");
    expect(fundo).toContain("reconciliacao-sem-efeito");
    expect(fundo).not.toContain("indicadoresDoToken(");
    // Existentes locais continuam lidos: apagado na mão recria.
    expect(fundo).toContain("OBR.scene.local.getItems");
    expect(fundo).toContain("participantesPorToken");
    expect(fundo).toContain("tipoFichaCru(");
    expect(fundo).toContain("papelJogadorCache");
  });

  it("P1: fundo/painel com cache, editor só no token selecionado", () => {
    expect(fundo).toContain("criarCacheImpressao()");
    expect(painel).toContain("criarCacheImpressao()");
    expect(editor).toContain("impressaoEditor(");
    expect(editor).not.toContain("impressaoItens(");
  });

  it("P11: contadores nas opções e no console", () => {
    expect(bandeiras).toContain("textoContadores()");
    expect(bandeiras).toContain("Contadores (depuração)");
    for (const fonte of [fundo, painel, editor, bandeiras]) {
      expect(fonte).toContain("exporContadoresConsole()");
    }
  });
describe("0.0.7: notificação de 5 s e log só de texto", () => {
  it("notificação some após 5 s; nova rolagem substitui e reinicia", () => {
    expect(fundo).toContain("DURACAO_NOTIFICACAO_MS");
    expect(fundo).toContain("clearTimeout(temporizadorMesa)");
    expect(fundo).toContain("modal.close(MODAL_MESA)");
    const rolador = readFileSync("src/rolador.ts", "utf8");
    expect(rolador).toContain("DURACAO_NOTIFICACAO_MS = 5000");
    expect(fundo).toContain("grauResultado(total, r.cd)");
    // Avulsa sem CD não ganha grau.
    expect(fundo).toContain('typeof r.cd === "number"');
  });

  it("notificação abaixo dos botões da roda, só texto, sem caixa", () => {
    expect(mesa).toContain("mesa-notificacao");
    expect(cssMesa).toMatch(/\.mesa-notificacao \{[^}]*top:170px/);
    expect(cssMesa).not.toMatch(/\.mesa-notificacao \{[^}]*bottom:/);
    expect(mesa).toContain('parametros.get("topo")');
    expect(fundo).toContain("topo=${topoBandeirasAtual + tamanhoBandeiras.altura + 4}");
    expect(cssMesa).not.toMatch(/\.mesa-notificacao \{[^}]*background/);
    expect(cssMesa).not.toContain("mesa-rotulo");
  });

  it("log sem caixa: sem fundo, borda nem blur; ícones por tipo", () => {
    const bloco = cssMesa.match(/\.log-flutuante \{ box-sizing[^}]*\}/)?.[0] ?? "";
    expect(bloco).toContain("background:transparent");
    expect(bloco).toContain("border:0");
    expect(cssMesa).not.toContain("backdrop-filter");
    expect(log).toContain("iconeLog(h)");
    expect(log).toContain("log-antiga");
    // Colapsável e rolagem para antigas continuam.
    expect(log).toContain("log-alternar");
    // Aberto como padrão (0.0.16): nasce aberto; quem fechar
    // mantém fechado na sessão (estado no fundo, repassado na
    // URL ao reabrir o popover).
    expect(log).toContain(
      'let aberto = new URLSearchParams(location.search).get("aberto") !== "0";');
    expect(fundo).toContain("let logFlutuanteAberto = true;");
    expect(fundo).toContain(
      '`&aberto=${logFlutuanteAberto ? "1" : "0"}`');
    expect(cssMesa).toMatch(/\.log-lista \{[^}]*overflow-y:auto/);
    expect(cssMesa).toMatch(/\.log-lista \{[^}]*min-height:0/);
    // Padrão mostrando o mais recente, sem rolar (Mestre,
    // 2026-12-29): altura contida na página (senão a lista
    // cresce além do popover e o fim fica fora) e estado de
    // acompanhar o fim fora do DOM reconstruído a cada entrada.
    expect(logHtml).toContain("html,body,#app{height:100%}");
    expect(log).toContain("let seguindoFim = true;");
    expect(log).toContain("if (aberto) seguindoFim = true;");
    expect(log).not.toContain("dataset.noFim");
    // Limite antes das outras interfaces: altura contida e
    // lista crescendo para cima a partir da pílula.
    expect(fundo).toContain("alturaLog(alturaTela, logFlutuanteAberto)");
    expect(cssMesa).toMatch(/\.log-flutuante \{[^}]*height:100%/);
    expect(log.indexOf("log-lista")).toBeLessThan(log.indexOf("log-alternar"));
    // Sem sobreposição: respiro entre linhas e notificação.
    expect(cssMesa).toMatch(/\.log-lista \{[^}]*line-height:1\.5/);
    expect(cssMesa).toMatch(/\.mesa-notificacao \{[^}]*line-height:1\.45/);
    // Dados na camada mais acima: canvas acima da notificação.
    const zCanvas = Number(cssMesa.match(
      /\.mesa-canvas \{[^}]*z-index:(\d+)/)?.[1]);
    const zNotif = Number(cssMesa.match(
      /\.mesa-notificacao \{[^}]*z-index:(\d+)/)?.[1]);
    expect(zCanvas).toBeGreaterThan(zNotif);
  });
});
});

describe("0.0.8: tipos no popup, só Teste alimenta a iniciativa", () => {
  it("botões de tipo, área editável do dano e riqueza da ficha", () => {
    expect(popup).toContain("TIPOS_ROLAGEM.map");
    expect(popup).toContain('data-area');
    expect(popup).toContain("Onde o dano se aplica");
    expect(popup).toContain("Dado de Riqueza selecionado");
    expect(painel).toContain("data-riqueza-rolar");
    expect(painel).toContain('tipoRolagem: "riqueza"');
    // Botão 🎲 presente já na primeira exibição (desabilitado sem
    // dado), na mesma linha do seletor, e trocar o dado força o
    // redesenho mesmo com o seletor focado.
    expect(painel).not.toContain('riquezas[categoria] !== "—" ? `');
    expect(painel).toContain("redesenharFichaForcado(true));\n    }));");
    expect(css).toMatch(/\.riqueza-linha \{[^}]*grid-template-columns:1fr auto auto/);
  });
  it("fundo só registra teste/passagem para Teste de Dificuldade", () => {
    expect(fundo).toContain('dados?.tipoRolagem === "teste"');
    expect(fundo).toContain("const comTeste = conta && custoAplicado && !ehCasas");
    expect(fundo).toContain("if (conta && custoAplicado && !ehCasas && !ehItem) {");
    // Talento por casas: autor paga e iniciativa é dele.
    expect(fundo).toContain("sucessoDoAutor(");
    expect(fundo).toContain("anchorPosition: { left: 12");
    expect(popup).toContain("contaIniciativa: tipoContaIniciativa(tipo)");
  });
});

describe("0.0.8: dano com piso e custo de riqueza no popup", () => {
  it("alternância alvo único/área; riqueza com categoria e x1–x4", () => {
    expect(popup).toContain('data-dano-modo="unico"');
    expect(popup).toContain('data-dano-modo="area"');
    expect(popup).toContain("aplicarPisoDano(resultado.dados, danoEmArea === true)");
    expect(popup).toContain("data-categoria-custo");
    expect(popup).toContain("data-quantidade-custo");
    expect(popup).toContain("simularCustoRiqueza(");
    // Ficha só com confirmação; conversão manual documentada.
    expect(popup).toContain("data-aplicar-riqueza");
    expect(fundo).toContain('tipo === "riqueza-aplicar"');
    expect(fundo).toContain("editarFichaToken(tokenId");
  });
});

describe("0.0.9: dano pergunta e log contido sem rolagem horizontal", () => {
  it("dano exige escolha explícita alvo único ou área antes de rolar", () => {
    expect(popup).toContain("Alvo ou área?");
    expect(popup).toContain("let danoEmArea: boolean | null =");
    expect(popup).toContain('tipo === "dano" && danoEmArea === null');
    expect(popup).toContain("escolha Alvo ou Área");
  });
  it("log quebra o texto no limite, sem overflow horizontal", () => {
    expect(cssMesa).toMatch(/\.log-flutuante \{[^}]*width:100%;[^}]*max-width:100%;[^}]*overflow:hidden;/);
    expect(cssMesa).toMatch(/\.log-lista \{[^}]*overflow-y:auto; overflow-x:hidden;/);
    expect(cssMesa).toMatch(/\.log-lista li \{[^}]*overflow-wrap:break-word;[^}]*word-break:break-word;[^}]*white-space:normal;/);
    expect(cssMesa).not.toContain("overflow-x:auto");
    expect(cssMesa).not.toContain("width:248px");
  });
});

describe("0.0.10: log afastado, sem botão Teste, teste consome PA", () => {
  it("log menor e com folga maior das outras interfaces", () => {
    expect(cssMesa).toMatch(/\.log-lista \{[^}]*font-size:11px; font-weight:700; line-height:1\.5;/);
    expect(cssMesa).toMatch(/button\.log-alternar \{[^}]*min-height:30px;/);
  });
  it("botão Teste saiu da ficha; atributo abre o popup", () => {
    expect(painel).not.toContain("data-teste-rolar");
    expect(painel).not.toContain("🎲 Teste</button>");
    expect(painel).toContain("data-atributo-rolar");
  });
  it("teste consome recurso; sem ele avisa e não rola", () => {
    expect(popup).toContain("Teste consome 1 ${custo.recurso}");
    expect(popup).toContain("Sem PR e sem PA: o teste não pode rolar");
    expect(popup).toContain("!config.custo || config.custo.saldo <= 0");
    expect(fundo).toContain("consumirCustoDoTeste(tokenId, combateAntes)");
    expect(fundo).toContain("consumirCustoTeste(atuais, recurso)");
  });
  it("v0.15.8: esquiva/ataque com custo já pago não trava sem PA/PR", () => {
    // Segundo ataque gastava o último PA do autor e o popup
    // dizia "sem PR e sem PA", sem deixar resolver.
    expect(fundo).toContain('params.set("custo", custoJaPago ? "pago"');
    expect(fundo).toContain("filaMacro?.contextoCasas || filaMacro?.contextoItem");
    expect(popup).toContain('custoJaPago: custoParam === "pago"');
    expect(popup).toContain("Custo já pago pelo autor");
    expect(popup).toContain("!config.custoJaPago && (!custo || custo.saldo <= 0)");
  });
  it("v0.16.0: log de ataque, ficha fecha, janela padrão, alvo desseleciona", () => {
    // Log registra ataque de equipamento (declaração c/ custo).
    expect(fundo).toContain("atacou ${alvo.name");
    expect(fundo).toContain("com ${selecao.talentoNome");
    // Janela de macro fecha a ficha automaticamente.
    expect(fundo).toContain("Janela de macro no canto esquerdo fecha a ficha");
    // Janela inferior aumenta com o conteúdo (talento longo não
    // trunca); rolagem interna só acima do teto da tela.
    expect(fundo).toContain("alturaJanelaMacroInferior({");
    expect(fundo).not.toContain("height: ALTURA_BALAO");
    expect(cssMesa).toContain("overflow-y: auto");
    expect(cssMesa).toContain("height: 100vh; overflow: hidden");
    // Alvo clicado não permanece selecionado.
    expect(fundo).toContain("OBR.player.deselect(selecao)");
    expect(fundo).toContain("ignorarDesselecaoMacro");
  });
  it("v0.15.9: segundo ataque declara custo pago na chamada interna", () => {
    // Captura v0.15.8: popup sem trava (tipos visíveis) e sem
    // custo pago — casar filaMacro.id/alvo não bastou. A fila
    // declara explicitamente; broadcast não forja `interno`.
    expect(fundo).toContain("}, { testeMacro: true, custoJaPago: true });");
    expect(fundo).toContain("custoJaPago: !!fila.contextoCasas");
    expect(fundo).toContain("interno?.custoJaPago === true");
    // Detector de PA/PR esgotados não passa o turno no meio
    // do ataque de item (só protegia casas).
    expect(fundo).toContain("const emFilaMacro = (filaMacro?.contextoCasas");
    expect(fundo).toContain("|| filaMacro?.contextoItem)");
  });
});

describe("0.0.12: ficha segue seleção; fora do turno PR depois PA", () => {
  it("painel troca a ficha pelo token selecionado, grupo mantém", () => {
    expect(painel).toContain("tokenFichaSeguindoSelecao(");
    // v0.15.4: fundo grava a ficha do token clicado na seleção
    // (clique-fora fecha o painel e abrir desseleciona; sem isso
    // reabria a ficha antiga). Só acessível; grupo/vazio mantém.
    expect(fundo).toContain("registrarFichaDaSelecao(selecao)");
    expect(fundo).toContain("await registrarFichaDaSelecao(\n      await OBR.player.getSelection()");
    expect(fundo).toContain("podeAcessarFicha(\n    token, donoIdDoToken(token), quem, fichaDoToken(token)?.tipo ?? null)");
    // Botões das casas discretos (v0.15.4), tamanho de controle.
    expect(css).toMatch(/\.casas-acoes button \{[^}]*min-height:26px; padding:2px 6px; font-size:11px;/);
    // Engrenagem abre/fecha as casas (identidade visual), pequena
    // na fileira do talento (💬 ↑ ↓ ×), mesmo iconbtn de 26px —
    // sem o botão grande ⚙ Macro embaixo do texto.
    expect(painel).toContain('data-casas-fechar="${t.id}"\n          title="Colapsar macro" aria-label="Colapsar macro">⚙</button>');
    expect(painel).toContain('<button class="iconbtn" data-casas-abrir="${t.id}"');
    expect(painel).not.toContain(">⚙ Macro</button>");
    expect(painel).not.toContain("macro-mais");
    expect(css).not.toContain(".macro-mais");
    expect(painel).not.toContain(">Colapsar</button>");
    expect(painel).toContain("par: recursosDoToken(tokenDesenhado)?.par ?? 0");
  });
  it("fundo decide o recurso pelo combate ao abrir e ao registrar", () => {
    expect(fundo).toContain(
      "recursoCustoTeste(combatePopup, tokenIdPopup, saldos)");
    expect(fundo).toContain(
      "recursoCustoTeste(combateAntes, tokenId, atuais)");
    expect(popup).toContain('custoParam === "par" ? "PR"');
  });
});

describe("0.0.13: ajustes das capturas do Mestre", () => {
  it("números PV/PM menores e centralizados dentro da barra", () => {
    expect(css).toMatch(/input\.mini-valor \{[^}]*line-height:16px;[^}]*font-size:9\.5px;[^}]*text-align:center;/);
  });
  it("tipo é só Dano; [Área] fica no submenu alvo/área", () => {
    expect(popup).not.toContain("Dano [Área]");
    expect(popup).toContain("Alvo ou área?");
  });
  it("contraste sem fundo: halo em camadas + contorno atrás", () => {
    expect(cssMesa).toContain("paint-order:stroke fill");
    expect(cssMesa).toContain("-webkit-text-stroke:.6px rgba(0,0,0,.9)");
    expect(cssMesa).toMatch(/text-shadow:0 0 2px[^;]*0 0 5px/);
    expect(cssMesa).not.toMatch(/\.log-flutuante \{[^}]*background:(?!transparent)/);
  });
  it("riqueza: dado selecionável e popup fecha ao rolar", () => {
    expect(popup).toContain("data-dado-riqueza");
    expect(popup).toContain("Selecione o dado de Riqueza (d4–d10)");
    expect(popup).toContain("confirmacao-riqueza");
    expect(fundo).toContain("riquezaConfirmar");
  });
  it("dados na área direita; guia Dados abre o popup", () => {
    expect(mesa).toContain("lugaresDados(largura, altura, dados.length)");
    expect(painel).toContain('tipoRolagem: "comum"');
    expect(painel).toContain("selecao: Object.entries(selecaoGuiaDados)");
    expect(painel).not.toContain("rolarGuiaDados");
  });
});

describe("0.0.14: números das barrinhas do token sem corte", () => {
  it("editor: fonte menor e line-height igual à trilha de 14px", () => {
    expect(cssEditor).toMatch(/\.trilha\{[^}]*height:14px;/);
    expect(cssEditor).toMatch(
      /input\.valor-mini\{[^}]*height:14px;[^}]*line-height:14px;[^}]*font-size:9\.5px;[^}]*text-align:center;/);
  });
  it("PA/PR do editor seguem só pips, sem número para cortar", () => {
    expect(editor).toContain("só pips clicáveis, sem selo nem contagem");
    expect(cssEditor).toMatch(/button\.pip-mini\{width:13px;height:13px;/);
  });
});

describe("0.0.17: guias com nomes inteiros, painel mais largo", () => {
  it("nomes em todos os painéis, sem ícones de guia nem reticências", () => {
    for (const [guia, nome] of [
      ["ficha", "Ficha"], ["bastidores", "Bastidores"],
      ["dados", "Dados"],
    ]) {
      expect(painel).toContain(
        `data-guia="${guia}">${nome}</button>`);
    }
    expect(painel).not.toContain("guia-icone");
    expect(painel).not.toContain("guia-nome");
    expect(css).not.toContain(".guia-icone");
    expect(css).not.toMatch(/\.guias button \{[^}]*text-overflow:ellipsis;/);
    expect(css).not.toMatch(/\.guias button \{[^}]*overflow:hidden;/);
  });
  it("260 px: colunas proporcionais cabem os três nomes a 12px", () => {
    expect(css).toMatch(/\.guias \{[^}]*grid-template-columns:\.72fr 1\.28fr \.72fr;/);
    const util = 260 - 6 - 4;
    const colunas = [0.72, 1.28, 0.72].map(
      (f) => util * f / 2.72);
    // Largura estimada do nome em negrito 12px (~6,7px/caractere)
    // mais padding do botão (1+1): cabe com folga em cada coluna.
    const nomes = ["Ficha", "Bastidores", "Dados"];
    nomes.forEach((nome, i) => {
      expect(nome.length * 6.7 + 2).toBeLessThan(colunas[i]);
    });
  });
  it("dano: submenu só Alvo e Área; riqueza mostra o resultado", () => {
    expect(popup).toContain(">Alvo</button>");
    expect(popup).toContain(">Área</button>");
    expect(popup).not.toContain("Alvo único · Piso de Dano");
    expect(popup).not.toContain("Área · sem piso");
    // Resultado completo: popup transmite detalhe, fundo
    // repassa à mesa e a notificação mostra sequência/desfecho;
    // o log já levava o texto completo na entrada.
    expect(popup).toContain("detalhe: textoResultadoRiqueza(r)");
    expect(popup).toContain("textoResultadoRiqueza(r);");
    expect(fundo).toContain("detalhe=${encodeURIComponent(detalhe)}");
    expect(mesa).toContain('class="mesa-detalhe"');
    expect(cssMesa).toMatch(/\.mesa-detalhe \{[^}]*font-size:14px;/);
  });
});

describe("0.0.16: token oculto e chevron com halo", () => {
  it("iniciativa mostra olho cortado (SVG), não o emoji antigo", () => {
    expect(bandeiras).toContain('aria-label="Oculto para os jogadores"');
    expect(bandeiras).toContain('<line x1="2" x2="22" y1="2" y2="22"/>');
    expect(bandeiras).not.toContain("👁‍🗨");
    expect(cssBandeiras).toMatch(/\.bandeira \.oculto svg \{ width:max\(10px, calc\(var\(--bw\) \* \.26\)\);/);
  });
  it("indicadores de oculto só no cliente do mestre", () => {
    // Local por cliente: jogador nem cria arco/chevron/halo de
    // oculto; log filtra nome de oculto para jogador.
    expect(fundo).toContain("podeVerIndicadores({");
    expect(fundo).toContain('"iniciativa-chevron-halo"');
  });
});

describe("0.0.18: macros completos", () => {
  const painel = readFileSync(new URL("./painel.ts", import.meta.url), "utf8");
  const fundo = readFileSync(new URL("./fundo.ts", import.meta.url), "utf8");
  const balao = readFileSync(new URL("./balao.ts", import.meta.url), "utf8");
  it("chips legados removidos por completo; macro só por casas", () => {
    expect(painel).toContain("data-casas-abrir");
    for (const trecho of ["data-macro-executar", "segmentosTalento",
      "macrosDoTexto", "macro-chip", "data-macro-menu",
      "data-macro-inserir", "+ Macro"]) {
      expect(painel).not.toContain(trecho);
      expect(fundo).not.toContain(trecho);
      expect(balao).not.toContain(trecho);
    }
    // Pronto clicável dentro do teto mesmo sem casas salvas, e
    // Colapsar sempre disponível (bugs da captura, v0.15.2).
    expect(painel).toContain("data-casas-fechar");
    expect(painel).toContain(
      '${editavel && conta.dentroDoTeto ? "" : "disabled"}>Pronto');
  });
  it("editar casa recalcula na hora: redesenha ignorando o foco do SELECT (v0.15.3)", () => {
    // Custo fixado em 3 PM: o SELECT focado bloqueava o
    // redesenho comum e custo/frase/teto nunca atualizavam.
    const inicio = painel.indexOf("const editarCasa");
    const bloco = painel.slice(inicio,
      painel.indexOf("[data-casa]", inicio));
    expect(bloco.match(/redesenharFichaForcado\(true\)/g)).toHaveLength(2);
    expect(bloco).not.toContain("redesenharFichaForcado();");
  });
  it("balão persiste até o ×, texto puro sem chips", () => {
    expect(balao).toContain("data-fechar");
    expect(balao).not.toContain("macro-executar");
    expect(balao).toContain("balao-fechar");
    expect(balao).toContain("const corpo = escapar(texto);");
  });
  it("teste pergunta alvo clicando nos tokens, um de cada vez", () => {
    expect(fundo).toContain("selecionandoAlvos");
    expect(fundo).toContain("proximoAlvoMacro");
    expect(balao).toContain("macro-alvos-resolver");
  });
  it("dano ligado e crítico do autor pergunta maximizar/desvantagem", () => {
    expect(fundo).toContain("rolarDanoLigadoMacro");
    expect(fundo).toContain("criticoDoAutor");
    expect(balao).toContain("🔻 Desvantagem no alvo");
    expect(balao).toContain("💥 Maximizar dano");
    expect(balao).not.toContain('data-escolha="vantagem"');
    expect(balao).not.toContain('data-escolha="cancelar"');
  });
});

describe("0.0.19: crítico e dano aplicado", () => {
  const fundo = readFileSync(new URL("./fundo.ts", import.meta.url), "utf8");
  const balao = readFileSync(new URL("./balao.ts", import.meta.url), "utf8");
  const painel = readFileSync(new URL("./painel.ts", import.meta.url), "utf8");
  it("crítico do autor: maximizar ou desvantagem no alvo", () => {
    expect(balao).toContain('data-escolha="desvantagem"');
    expect(balao).toContain("🔻 Desvantagem no alvo");
    expect(fundo).toContain("criticoDoAutor({");
    expect(fundo).toContain('aplicarCargaEfeito(ficha, "desvantagem")');
    expect(painel).toContain("chip-desvantagem");
  });
  it("dano ligado aplica no PV do alvo que falhou", () => {
    expect(fundo).toContain("aplicarDanoPv(atuais, final)");
    expect(fundo).toContain("rolarDanoLigadoMacro(dano, alvo, false, true)");
    expect(fundo).toContain('grau === "falha-critica"');
    expect(fundo).toContain("maximizarDano(dados, emArea)");
  });
});

describe("0.0.20: roda de bandeiras desconectada do menu", () => {
  it("popover no centro superior, bandeira menor com fundo do token", () => {
    expect(fundo).toContain("abrirBandeiras");
    expect(fundo).toContain("bandeiras.html");
    expect(fundo).toContain(
      'anchorOrigin: { horizontal: "CENTER", vertical: "TOP" }');
    expect(cssBandeiras).toMatch(
      /\.bandeiras-barra \{ --bw:27px; --bh:46px;/);
    expect(cssBandeiras).toContain("width:var(--bw)");
    expect(cssBandeiras).toContain("height:var(--bh)");
    expect(cssBandeiras).toContain(
      "clip-path:polygon(0 0,100% 0,100% 80%,50% 100%,0 80%)");
    expect(bandeiras).toContain('<img class="fundo"');
    expect(bandeiras).toContain("bandeiras-titulo");
    expect(bandeiras).toContain("Rodada ${combate.rodada}");
  });
  it("agindo desce com faixa dourada; já agiu semitransparente", () => {
    expect(cssBandeiras).toMatch(
      /\.bandeira\.agindo \{ transform:translateY\(6px\);/);
    expect(cssBandeiras).toMatch(
      /\.bandeira\.agindo::before \{ border-top-color:#ffd95e;/);
    expect(cssBandeiras).toMatch(/\.bandeira\.ja-agiu \{ opacity:\.38; \}/);
    // Sem intermitência, luz, sombra projetada nem timer de animação.
    expect(cssBandeiras).not.toContain("animation");
    expect(cssBandeiras).not.toContain("box-shadow");
    expect(bandeiras).not.toContain("setInterval");
  });
  it("Ameaça visível aparece sem recursos; oculto só do mestre", () => {
    expect(bandeiras).not.toContain("ehMestre || !ehAmeaca(token)");
    expect(bandeiras).toContain("podeVerBandeira(tokens.get(tokenId)?.visible ?? true, papel)");
    expect(fundo).toContain("geometriaChevronIniciativa(largura, indicacao.agindo)");
    expect(fundo).toContain("abrirLogFlutuante");
    expect(cssMesa).toMatch(/\.mesa-notificacao \{[^}]*top:170px/);
  });
  it("preparar/iniciar fora de combate; ações executadas no fundo", () => {
    expect(bandeiras).toContain('botao("preparar", "⚙", ehMestre,');
    expect(bandeiras).toContain('botao("iniciar", "▶ Iniciar"');
    expect(bandeiras).toContain('"bandeiras-acao"');
    // Contexto leve: não importa combate/ficha, fundo revalida.
    expect(bandeiras).not.toContain('from "./combate"');
    expect(bandeiras).not.toContain('from "./ficha"');
    expect(fundo).toContain("executarAcaoBandeiras");
    expect(fundo).toContain("podeComandar(donoIdDoToken(token), quem)");
  });
  it("0.0.22: bandeiras penduradas no topo, botões inteiros", () => {
    expect(cssBandeiras).toMatch(
      /\.bandeiras-barra \{[^}]*padding:0 10px 8px;/);
    // Título abaixo da fileira: bandeira encosta no topo.
    expect(bandeiras.indexOf("bandeiras-fileira"))
      .toBeLessThan(bandeiras.indexOf("bandeiras-titulo"));
    // 0.0.23: controles em linha, sem quebrar; opções
    // avançadas colapsadas atrás do ☰ (fechadas por padrão).
    expect(cssBandeiras).toMatch(
      /\.bandeiras-controles\.preparo \{ flex-wrap:nowrap; height:16px; \}/);
    // 0.0.25: botões à metade e frase das rodadas abaixo deles.
    expect(cssBandeiras).toMatch(
      /\.bandeiras-controles \{[^}]*height:16px;/);
    expect(cssBandeiras).toMatch(
      /\.bandeiras-controles button \{ padding:2px 5px;/);
    expect(bandeiras.indexOf("bandeiras-controles"))
      .toBeLessThan(bandeiras.indexOf("bandeiras-titulo"));
    expect(cssBandeiras).not.toContain("flex-wrap:wrap; height:70px");
    // v0.14.2: sem submenu ☰ — extras visíveis na linha
    // superior, ícones contidos, sem fileira própria larga;
    // o colapsar (▾) esconde todos os botões juntos.
    expect(cssBandeiras).not.toContain(".bandeiras-opcoes");
    expect(bandeiras).not.toContain("bandeiras-opcoes");
    expect(bandeiras).not.toContain("data-opcoes");
    expect(bandeiras).toContain("extrasInline");
    expect(bandeiras).toContain("contadores-icone");
    expect(bandeiras.indexOf("${controles}${extrasInline}"))
      .toBeGreaterThan(-1);
    expect(bandeiras).toContain('class="segmentos"');
    // 0.0.24: fileira recolhível mantendo as bandeiras,
    // estado lembrado na sessão.
    expect(bandeiras).toContain("data-recolher");
    expect(bandeiras).toContain("degraus-controles-recolhidos");
    expect(bandeiras).toContain("sessionStorage");
  });
  it("0.0.21: sem barra de rolagem e longe das bordas", () => {
    expect(cssBandeiras).not.toContain("overflow-x:auto");
    expect(cssBandeiras).not.toContain("overflow-y:auto");
    expect(cssBandeiras).not.toContain("scrollbar");
    expect(cssBandeiras).toMatch(
      /\.bandeiras-fileira \{[^}]*overflow:hidden;/);
    expect(cssBandeiras).toMatch(
      /\.bandeiras-barra \{[^}]*overflow:hidden;/);
    // Âncora no topo atual da roda (0 ou descida da ferramenta).
    expect(fundo).toContain("top: topoBandeirasAtual");
    expect(bandeiras).toContain("--bw:${tamanho.larguraBandeira}px");
    // Controles em ícones: nada cortado nas pontas com 1 token.
    expect(bandeiras).toContain('botao("passar", "Passar ▶"');
    expect(bandeiras).not.toContain('"↩ Voltar"');
    expect(bandeiras).not.toContain('"⏹ Encerrar", ehMestre,');
  });
  it("0.0.25: PA e PR em linha na ficha, lado a lado", () => {
    expect(css).toMatch(/\.linha-pips \{ display:flex;[^}]*\}/);
    expect(css).not.toMatch(/\.linha-pips \{[^}]*flex-direction:column/);
    // Bandeiras: pips PA/PR já numa linha só.
    expect(bandeiras).toContain('class="pips"');
  });
});

describe("v0.13.1: revisão — vazamentos, reentrância, robustez", () => {
  const fundo = readFileSync(new URL("./fundo.ts", import.meta.url), "utf8");
  const painel = readFileSync(new URL("./painel.ts", import.meta.url), "utf8");
  const editor = readFileSync(new URL("./editor.ts", import.meta.url), "utf8");
  const bandeiras = readFileSync(
    new URL("./bandeiras.ts", import.meta.url), "utf8");
  const popup = readFileSync(
    new URL("./popup-rolagem.ts", import.meta.url), "utf8")
    + readFileSync(new URL("./menu-rolagem.ts", import.meta.url), "utf8");
  const balao = readFileSync(new URL("./balao.ts", import.meta.url), "utf8");
  it("barrinhas: gate de privacidade e token fixo da URL (P0 1/14)", () => {
    expect(editor).toContain("podeVerIndicadores(");
    expect(editor).toContain('get("token")');
    expect(fundo).toContain("const podeVer = podeVerIndicadores({");
    expect(fundo).toContain("&token=${encodeURIComponent(token.id)}");
  });
  it("bandeiras: Mover só com participante visível (P0 2)", () => {
    expect(bandeiras).toContain(
      "const participanteSel = selecionadoId && visivelParaMim(selecionadoId)");
    expect(bandeiras).toContain("podePassar");
  });
  it("popup revalidado no fundo; guia Dados sem token (P0 6)", () => {
    expect(fundo).toContain("podeAcessarFicha(");
    expect(fundo).toContain("soMestreDoToken(token)");
    expect(fundo).toContain("resultadosProcessados");
    expect(painel).toContain('tokenId: ""');
    expect(popup).toContain('get("trava")');
    expect(popup).toContain('get("livre")');
  });
  it("macros: travas, popovers próprios e cancelar (P0 7/11)", () => {
    expect(fundo).toContain("resolvendoTeste");
    expect(fundo).toContain("resolvendoCritico");
    expect(fundo).toContain("POPOVER_MACRO_ALVOS");
    expect(fundo).toContain("POPOVER_MACRO_CRITICO");
    expect(balao).toContain('data-escolha="maximizar"');
    expect(balao).toContain('data-escolha="desvantagem"');
    expect(balao).not.toContain('data-escolha="cancelar"');
  });
  it("reset de cena e listeners primeiro (P0 8/10)", () => {
    expect(fundo).toContain("function resetarEstadoCena()");
    expect(fundo).toContain("resetarEstadoCena();");
    expect(fundo).toContain("if (fundoIniciado) return;");
  });
  it("mesa validada com geração; ficha com teto na UI (P0 9/12, P1 19)", () => {
    expect(fundo).toContain("validarDadosMesa(r.dados)");
    expect(fundo).toContain("minhaGeracao !== geracaoMesa");
    expect(painel).toContain("maxlength=");
    expect(painel).toContain("MAX_TALENTOS");
  });
  it("v0.13.5: painel órfão — reset fecha, abrir serializa, guia avisa", () => {
    // Reset de cena fecha a ação (painel nativo, v0.16.3).
    const reset = fundo.slice(fundo.indexOf("function resetarEstadoCena()"));
    expect(reset).toContain("OBR.action.close()");
    expect(fundo).toContain("function enfileirarPainel(");
    expect(fundo).toContain("return enfileirarPainel(() => abrirPainelSerializado(destino))");
    expect(fundo).not.toContain("idsPainelAbertos");
    // Guia mudou, avisa mesmo com altura igual (largura acompanha).
    expect(painel).toContain("guiaAtual === ultimaGuiaAvisada");
    expect(painel).toContain("ultimaGuiaAvisada = guiaAtual");
  });
  it("v0.13.7: guia Dados É o menu completo; CD editável; atributo escolhível", () => {
    // Mesmo menu completo do atributo, para o token da ficha:
    // selecionar troca, grupo/vazio mantém o fixado; só sem
    // token com ficha acessível segue avulsa.
    expect(painel).toContain("tokenDadosSeguindoSelecao(");
    expect(painel).toContain("tokenFichaId, selecao, comFicha.map");
    expect(painel).toContain(".filter((t) => fichaDoToken(t))");
    expect(painel).toContain("montarMenuRolagem(secao, {");
    expect(painel).toContain("envolverPopup: false");
    expect(painel).toContain("Rolagem avulsa");
    // Sem token, comum sem tokenId (P0 6).
    expect(painel).toContain('tokenId: ""');
    expect(painel).toContain('tipoRolagem: "comum"');
    // Automações pelo token revalidadas no fundo: custo,
    // teste do turno, passagem ao esgotar, privacidade.
    expect(painel).toContain("recursoCustoTeste(combate, token.id, saldos)");
    expect(fundo).toContain("registrarTesteTurno(c, tokenId, total >= cd)");
    expect(fundo).toContain("passarSeEsgotou(tokenId, nome)");
    expect(fundo).toContain("soMestreDoToken(token)");
    // Menu compartilhado: tipos, atributo só quando não
    // definido (ficha já vem selecionado), CD -/+ e digitável
    // destravada (inclusive teste de macro), padrão 9.
    expect(popup).toContain("config.travado || config.livre ?");
    expect(popup).toContain("TIPOS_ROLAGEM.map");
    expect(popup).toContain("precisaPerguntarAtributo(atributoDefinido)");
    expect(popup).toContain('data-atributo="${a}"');
    expect(popup).toContain("data-cd-valor");
    expect(popup).toContain("definirCd(Number(campoCd.value))");
    expect(popup).not.toContain('data-cd="-1" ${rolando || travado');
    expect(painel).toContain("atributoDefinido: null");
  });
});

describe("v0.13.8: PAr vira PR; dono nos Bastidores", () => {
  it("nenhuma superfície mostra o nome antigo; campo par intacto", () => {
    for (const fonte of [painel, fundo, editor, popup, bandeiras, css, cssBandeiras]) {
      expect(fonte).not.toContain("PAr");
    }
    expect(painel).toContain('pips("par", r.par, r.parMax, "PR")');
    expect(popup).toContain('"PA" | "PR"');
    expect(bandeiras).toContain("· PR ${recursos.par}/${recursos.parMax}");
  });

  it("mestre atribui dono nos Bastidores, em tudo (v0.14.1)", () => {
    expect(painel).toContain("data-bastidor-dono=");
    // Condições sem macro nos Bastidores > Tokens: editor por
    // token com catálogo/personalizada, aplicar e remover.
    for (const trecho of [
      "data-bastidor-condicoes=", "data-bastidor-cond-escolha",
      "data-bastidor-cond-aplicar=", "data-bastidor-cond-remover=",
      "data-bastidor-vantagem=", "data-bastidor-desvantagem=",
      "aplicarCondicaoManual",
    ]) expect(painel).toContain(trecho);
    expect(css).toContain(".bastidor-condicoes");
    expect(painel).toContain('quem.papel !== "GM" ? ""');
    expect(painel).not.toContain("bastidor-dono-fixo");
    expect(painel).not.toContain("dono: mestre</span>");
    expect(painel).toContain("Jogador (fora da sala)");
    expect(painel).toContain("(r) => ({ ...r, donoId })");
    expect(css).toContain(".bastidor-dono select");
  });
});

describe("v0.14.0: biblioteca de fichas nos Bastidores", () => {
  it("subguias Tokens | Biblioteca; lista só ao abrir a subguia", () => {
    expect(painel).toContain('data-bastidor-subguia="tokens"');
    expect(painel).toContain('data-bastidor-subguia="biblioteca"');
    expect(painel).toContain('subguiaBastidores === "biblioteca"');
    expect(painel).toContain("entradasBiblioteca: EntradaBiblioteca[] | null = null");
    expect(css).toContain(".bib-subguias");
  });

  it("criar ficha, salvar selecionado, invocar/editar/apagar", () => {
    for (const trecho of [
      "data-bastidor-criar=", "Salvar ficha do token selecionado",
      "data-bib-invocar=", "data-bib-editar-abrir=", "data-bib-apagar=",
      "data-bib-salvar-substituir", "data-bib-salvar-copia",
      "prepararInvocacao(", "OBR.scene.items.addItems",
    ]) expect(painel).toContain(trecho);
  });

  it("arquivo importar/exportar e Owlbear guardar/carregar", () => {
    for (const trecho of [
      "data-bib-importar", "data-bib-exportar",
      "OBR.assets.uploadScenes", "OBR.assets.downloadScenes",
      "Biblioteca Degraus", "multiple hidden",
    ]) expect(painel).toContain(trecho);
  });
});

describe("v0.14.2: painel fecha clicando fora; roda vazia sem mensagem", () => {
  it("painel nativo da ação fecha clicando fora; resto mantém", () => {
    // v0.16.3: sem popover duplicado nem sinal de vida.
    expect(fundo).not.toContain("disableClickAway: false");
    // 7 com as macros flutuantes v4 (popover próprio, quem
    // fecha é desselecionar/painel/combate, não clique-fora).
    expect(fundo.match(/disableClickAway: true/g)).toHaveLength(7);
    expect(painel).not.toContain('"painel-fechou-nativo"');
    expect(painel).not.toContain('"painel-vivo"');
    expect(fundo).toContain("OBR.action.onOpenChange");
    expect(fundo).not.toContain("decidirCliqueIconePainel");
    // v0.16.4: broadcast só dentro do onReady (antes lança e
    // mata o módulo: painel preto) e click-away por desseleção.
    expect(painel).toContain("ouvirEstadoPainel();");
    expect(painel.indexOf("OBR.broadcast.onMessage"))
      .toBeGreaterThan(painel.indexOf("function ouvirEstadoPainel"));
    expect(fundo).toContain("fecharPainelPorCliqueFora");
    // v0.16.5: seleção já vazia também fecha (mapa) e o painel
    // avisa perda de foco; seletores suprimem o blur.
    expect(fundo).toContain('"painel-perdeu-foco"');
    expect(painel).toContain('"painel-perdeu-foco"');
    expect(painel).toContain("suprimirBlurPainel");
    expect(fundo).not.toContain("selecaoAntes");
  });
  it("bug v0.14.2: painel não levanta sobre o menu nativo do token", () => {
    expect(fundo).not.toContain("agendarLevantarPainel");
    expect(fundo).not.toContain("precisaLevantarPainel(camada)");
    expect(fundo).toContain("OBR.action.onOpenChange");
  });
  it("preparo sem espaço morto: barra encostada no limite superior", () => {
    expect(cssBandeiras).toContain(
      ".bandeiras-barra > .bandeiras-controles:first-child { margin-top:0; }");
    // Qualquer mudança de altura reabre ancorado no topo
    // (v0.14.4: crescer no preparo também deixava espaço morto).
    expect(fundo).toContain("if (altura !== alturaAnterior)");
  });
  it("estado vazio sem mensagem nem fileira: controles no topo", () => {
    expect(bandeiras).not.toContain("Ninguém aqui ainda");
    expect(bandeiras).not.toContain("bandeiras-vazio");
    expect(cssBandeiras).not.toContain(".bandeiras-vazio");
  });
  it("sem ☰: extras fora, colapsar com tudo dentro", () => {
    expect(bandeiras).not.toContain("data-opcoes");
    expect(bandeiras).toContain("${controles}${extrasInline}");
    expect(bandeiras).toContain("data-recolher");
  });
  it("ferramenta nativa aberta desce a roda; padrão volta ao topo", () => {
    expect(fundo).toContain("OBR.tool.onToolChange");
    expect(fundo).toContain("OBR.tool.getActiveTool()");
    expect(fundo).toContain("topoBandeirasParaFerramenta");
    expect(fundo).toContain("aoMudarFerramenta");
    // Grupo do preparo sobrevive a recarga ao reposicionar.
    expect(fundo).toContain("&grupo=${grupoBandeirasAtual}");
    expect(bandeiras).toContain('get("grupo")');
  });
});

describe("itens menores (2026-12-29): biblioteca, bandeiras, balão", () => {
  it("biblioteca cheia avisa o limite e não finge sucesso", () => {
    expect(painel).toContain("MENSAGEM_LIMITE_BIBLIOTECA");
    expect(painel).toContain("não salvou. Apague alguma ficha antes");
    expect(painel).toContain("tentarSalvarEntrada");
    expect(painel).toContain("limite ${MAX_ENTRADAS_BIBLIOTECA}");
  });
  it("resumo persistente com ver recusadas identificadas", () => {
    expect(painel).toContain("resumoImportacaoHtml");
    expect(painel).toContain("Ver recusadas (");
    expect(painel).toContain("data-bib-resumo-dispensar");
    expect(painel).toContain("lerArquivoBibliotecaDetalhado");
    expect(cssPainel).toContain(".bib-recusadas");
  });
  it("bandeira fina sem nome; nome só do agindo na frase", () => {
    expect(bandeiras).not.toContain('class="nome"');
    expect(bandeiras).not.toContain('class="estado"');
    expect(bandeiras).toContain('class="agindo-nome"');
    expect(bandeiras).toContain("visivelParaMim(agindoId)");
    // Área de toque ampliada invisível ao redor da bandeira.
    expect(cssBandeiras).toContain(".bandeira::after");
    expect(cssBandeiras).toContain("left:calc(var(--gap) / -2)");
  });
  it("balão não cobre barra de alvos; barra fecha o cartão", () => {
    expect(fundo).toContain(
      "Balão não cobre a barra de alvos/defesa/crítico/sustentar");
    expect(fundo).toContain(
      "Barra de alvos/defesa/crítico manda no canto inferior");
    expect(fundo).toContain("ehAtaqueComDefesa");
  });
});

describe("efeito secundário — gatilho (mockup aprovado)", () => {
  it("construtor: linha colapsada, mini-bloco, sem legenda", () => {
    expect(painel).toContain("efeito secundário (gatilho)");
    expect(painel).toContain("mini-bloco-segunda");
    expect(painel).toContain("condição atenuante — não desconta");
    expect(painel).not.toContain("legenda curta");
    expect(css).toContain(".mini-bloco-segunda");
  });
  it("cartão: caixa do gatilho fora da frase principal", () => {
    expect(balao).toContain("⚡ Gatilho · efeito secundário");
    expect(balao).toContain("Subtalento/upgrade: nem sempre ativa");
    expect(fundo).toContain("fraseCasas(titulo, casas, false)");
    expect(cssMesa).toContain(".cartao-gatilho");
  });
  it("usar pergunta ativar; passo 7 resolve na fila única", () => {
    expect(fundo).toContain("Ativar efeito secundário?");
    expect(fundo).toContain("macro-ativar-secundario");
    expect(fundo).toContain("iniciarEfeitoSecundario()");
    expect(fundo).toContain("macro-secundario-pergunta");
    expect(balao).toContain("Não ativar");
  });
});
