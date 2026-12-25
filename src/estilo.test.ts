import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const cssPainel = readFileSync("src/estilo.css", "utf8");
const cssEditor = readFileSync("src/estilo-editor.css", "utf8");
// Painel carrega os dois (estilo.css importa o do editor).
const css = cssEditor + cssPainel;
const painel = readFileSync("src/painel.ts", "utf8");
const fundo = readFileSync("src/fundo.ts", "utf8");
const editor = readFileSync("src/editor.ts", "utf8");

describe("título do painel estreito", () => {
  it("título e estado empilhados em 213 px, sem truncar", () => {
    expect(painel.match(/class="nome-plugin">Degraus de Dados/g)).toHaveLength(1);
    expect(css).toMatch(/\.titulo \{ display:grid; grid-template-columns:minmax\(0,1fr\) 26px;/);
    expect(css).toMatch(/\.titulo-textos \{[^}]*flex-direction:column;/);
    expect(css).not.toContain(".nome-plugin { flex:0 0 auto; white-space:nowrap; }");
    expect(css).toMatch(/\.estado-combate \{[^}]*min-width:0;[^}]*overflow-wrap:anywhere;/);
  });

  it("CSS morto de interfaces anteriores não volta", () => {
    expect(css).not.toMatch(/^\.cartao \{/m);
    expect(css).not.toMatch(/^button\.passo \{/m);
    expect(css).not.toMatch(/^\.historico \{/m);
  });
});

describe("v0.7.0: painel resumido, recursos editáveis e log interno", () => {
  it("painel semitransparente de verdade (fundo transparente atrás)", () => {
    const m = css.match(/\.painel \{[^}]*background:rgba\(18,18,24,([0-9.]+)\)/);
    expect(m).not.toBeNull();
    // Alpha .68 = blur leve (opção B, v0.11.4); antes .42.
    expect(Number(m![1])).toBe(0.68);
    expect(css).toContain("background: transparent !important");
    expect(css).not.toContain("log-flutuante");
  });

  it("linha divisória colapsa a lista mantendo o topo", () => {
    expect(painel).toContain('id="alternar-lista"');
    expect(painel).toContain('listaColapsada ? "hidden" : ""');
    expect(css).toContain(".lista-combate[hidden] { display:none; }");
  });

  it("iniciativa edita PV/PM/PA/PAr respeitando visibilidade e dono", () => {
    expect(painel).toContain("data-recurso-passo");
    expect(painel).toContain("data-recurso-valor");
    expect(painel).toContain("data-recurso-pip");
    expect(painel).toContain("podeVerRecursos(grupo, quem.papel)");
    expect(painel).toContain("podeEditar(recursos, quem)");
    expect(painel).toContain("editarRecursosToken");
  });

  it("log dentro das opções, sem popup externo", () => {
    expect(painel).toContain('class="log-interno"');
    expect(painel).toContain("historicoRodadaAtual(combate, OBR.room.id)");
    expect(painel).not.toContain("log-alternar");
    expect(fundo).not.toContain("abrirLogInterno");
    expect(fundo).not.toContain("log.html");
  });
});

describe("v0.7.1: correções do reteste", () => {
  it("nomes e caixas PV/PM cabem em 213 px sem truncar", () => {
    // Nome quebra linha; reticências não voltam.
    expect(css).toMatch(/\.nome-bloco \.nome \{[^}]*overflow-wrap:anywhere;/);
    expect(css).not.toMatch(/\.nome-bloco \.nome \{[^}]*text-overflow:ellipsis/);
    // Linha em grade proporcional: nome fica com tudo que sobra.
    expect(css).toMatch(/\.linha-participante \{ display:grid; grid-template-columns:20px minmax\(0,1fr\) 20px 20px;/);
    expect(css).toMatch(/\.linha-participante\.sem-acoes \{ grid-template-columns:20px minmax\(0,1fr\); \}/);
    expect(css).toMatch(/\.nome-bloco \{[^}]*flex-wrap:wrap;/);
    // PV/PM em linhas próprias de largura total, com rótulo e trilha larga.
    expect(css).toMatch(/\.recursos-linha \{[^}]*display:grid; grid-template-columns:minmax\(0,1fr\);/);
    expect(css).toMatch(/\.mini-recurso \{ display:grid; grid-template-columns:20px 16px minmax\(0,1fr\) 16px;/);
    expect(painel).toContain('<span class="mini-rotulo">${rotulo}</span>');
    expect(painel).toContain('class="linha-pips"');
    expect(css).not.toContain("margin-left:26px");
  });

  it("botões em grade proporcional aos 213 px, sem espaço morto", () => {
    // 6 colunas iguais fecham toda linha de controles nas duas fases.
    expect(css).toMatch(/\.controles \{ display:grid; grid-template-columns:repeat\(6,minmax\(0,1fr\)\);/);
    expect(css).toMatch(/\.segmentado \{ grid-column:span 4; display:grid;/);
    expect(css).toMatch(/button\.controle\.iniciar \{ grid-column:span 2;/);
    expect(css).toMatch(/button\.controle\.preparar \{ grid-column:span 3;/);
    expect(painel).toContain('"principal iniciar"');
    expect(painel).toContain('", "preparar")');
    // Passar/Perder lado a lado, metade cada, texto inteiro.
    expect(css).toMatch(/\.acoes-turno \{ display:grid; grid-template-columns:minmax\(0,1fr\) minmax\(0,1fr\);/);
    expect(css).not.toMatch(/button\.controle\.passar \{[^}]*flex:1 1 100%;/);
    // Fechar mora no título; opções em grade de 2 colunas.
    expect(painel).toContain('class="controle icone fechar" id="fechar"');
    expect(css).toMatch(/\.opcoes-botoes \{ display:grid; grid-template-columns:minmax\(0,1fr\) minmax\(0,1fr\);/);
    // Flex-wrap de controles (larguras herdadas) não volta.
    expect(css).not.toContain(".controles, .acoes-turno { display:flex; flex-wrap:wrap;");
  });

  it("colapsar redimensiona o mesmo popover, sem fechar/recarregar/reabrir", () => {
    expect(painel).not.toContain("forcarReabrir");
    expect(fundo).not.toContain("forcarReabrir");
    expect(painel).toContain("listaEl.hidden = listaColapsada");
    expect(painel).toContain("pedirAlturaDoConteudo()");
    expect(fundo).toContain("OBR.popover.setHeight(idPainelAtual, altura)");
    expect(css).toContain(".painel.lista-colapsada { height:auto; }");
    expect(painel).toContain('parametrosPainel.get("colapsado")');
  });
});

describe("v0.7.2: painel sem cortes", () => {
  it("cabeçalho de grupo sticky opaco não sobrepõe a primeira linha", () => {
    expect(css).toMatch(/\.grupo h2 \{ position:sticky; top:0; z-index:3;/);
    expect(css).toMatch(/\.grupo h2 \{[^}]*background:rgba\(18,18,24,\.92\)/);
  });
  it("altura colapsada tem folga para o Agindo não cortar", () => {
    expect(painel).toContain("Math.ceil(shell.offsetHeight) + 12");
  });
});

describe("v0.8.0: ícones sem piscar, sem ☰ de dono e roda interna", () => {
  it("redesenho idêntico não recria retratos/ícones nem pips", () => {
    expect(painel).toContain("if (htmlPainel !== ultimoHtmlPainel) {");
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

describe("v0.9.0: guias Ficha | Iniciativa | Bastidores", () => {
  it("guias nesta ordem, containers preservados, iniciativa 213 px", () => {
    const ordem = [...painel.matchAll(/data-guia="(ficha|iniciativa|bastidores)"/g)]
      .map((m) => m[1]);
    expect(ordem.slice(0, 3)).toEqual(["ficha", "iniciativa", "bastidores"]);
    expect(painel).toContain('containerGuia("iniciativa").innerHTML = htmlPainel;');
    expect(fundo).toContain("LARGURA_PAINEL_FICHA");
    expect(fundo).toContain("OBR.popover.setWidth(idPainelAtual,");
    expect(css).toContain(".guia-conteudo[hidden] { display:none; }");
  });
  it("abrir ficha pelo menu do token; token na ficha só imagem", () => {
    expect(fundo).toContain('label: "Abrir ficha"');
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
    expect(fundo).toContain('pointerDirection("DOWN")');
    // Ameaça/oculto: balão oculto para jogador.
    expect(fundo).toContain('token.visible && ficha.tipo !== "ameaca"');
  });
  it("RP, descrição e notas com +", () => {
    for (const trecho of ["data-rp", "data-equip-descricao", "data-nota-mais",
      "data-nota-titulo"]) {
      expect(painel).toContain(trecho);
    }
  });
  it("sem barra Dice+ na ficha; rolagem só nos atributos (2d8)", () => {
    // Correção do Mestre: Dice+ é suporte para macros futuras,
    // sem campo de notação próprio; a única rolagem é a do
    // atributo, perguntando o conjunto com padrão 2d8.
    expect(painel).not.toContain("dice-notacao");
    expect(painel).not.toContain("data-dice-rolar");
    for (const trecho of ["data-atributo-rolar", "data-atributo-confirmar",
      "data-atributo-cancelar", "conjunto-atributo", "CONJUNTO_PADRAO",
      "montarNotacaoAtributo", "ClienteDicePlus"]) {
      expect(painel).toContain(trecho);
    }
  });
  it("leveza: só a guia/subguia visível é montada", () => {
    expect(painel).toContain('if (guiaAtual === "iniciativa") {');
    expect(painel).toContain('subguiaFicha === "jogo"');
    expect(painel).toContain("const entradasLog = logAberto");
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
  it("lista-combate encolhe (min-height:0) e tem folga no fim", () => {
    // Sem min-height:0 o item flex cresce até o conteúdo, o painel
    // corta o excedente e a rolagem para antes do log (bug v0.10.1).
    expect(css).toMatch(/\.lista-combate \{[^}]*min-height:0;[^}]*overflow-y:auto;/);
    expect(css).toMatch(/\.lista-combate \{[^}]*padding:0 6px 14px;/);
    expect(css).toMatch(/\.guia-conteudo \.painel \{[^}]*min-height:0;/);
  });
  it("ficha/bastidores têm folga no fim da rolagem", () => {
    expect(css).toContain(".ficha, .bastidores { padding:9px 9px 16px; }");
    expect(css).toMatch(/\.guia-conteudo \{[^}]*min-height:0;[^}]*overflow-y:auto;/);
  });
  it("medir altura restaura a rolagem (não salta para o topo)", () => {
    expect(painel).toContain("const rolagemLista = lista?.scrollTop ?? 0;");
    expect(painel).toContain("if (lista) lista.scrollTop = rolagemLista;");
    expect(painel).toContain("secao.scrollTop = rolagemSecao;");
  });
});

describe("v0.11.1: abrir opções/log não pisca retrato nem trava rolagem", () => {
  it("toggle de opções/log não zera a guarda nem redesenha", () => {
    // Causa da piscada: toggle zerava ultimoHtmlPainel e chamava
    // desenhar(), reconstruindo a lista e recriando os <img>.
    expect(painel.match(/ultimoHtmlPainel = "";/g)).toHaveLength(1); // só a declaração
    const opcoes = painel.slice(painel.indexOf('".opcoes")?.addEventListener("toggle"'));
    expect(opcoes.slice(0, opcoes.indexOf("});"))).toContain(
      "aoAlternarDetalhes(opcoesAbertas)");
    expect(opcoes.slice(0, opcoes.indexOf("});"))).not.toContain("desenhar()");
    const log = painel.slice(
      painel.indexOf('".log-interno")?.addEventListener("toggle"'),
      painel.indexOf("// Editar recurso na linha"));
    expect(log).toContain("aoAlternarDetalhes(true)");
    expect(log).toContain("sincronizarEntradasLog(");
    expect(log).not.toContain("desenhar()");
    // Colapso da lista sincroniza a string, sem zerar a guarda.
    expect(painel).toContain(
      "ultimoHtmlPainel = sincronizarColapsoLista(ultimoHtmlPainel, listaColapsada);");
  });

  it("entradas do log montam só com logAberto (sem opcoesAbertas)", () => {
    expect(painel).toContain("const entradasLog = logAberto");
    expect(painel).not.toContain("opcoesAbertas && logAberto");
  });

  it("um rolador só na iniciativa; ficha/bastidores mantêm o da guia", () => {
    expect(css).toMatch(/#guia-iniciativa \{ overflow:hidden; \}/);
    expect(css).toMatch(/\.guia-conteudo \{[^}]*min-height:0;[^}]*overflow-y:auto;/);
    expect(css).toMatch(/\.lista-combate \{[^}]*min-height:0;[^}]*overflow-y:auto;/);
    expect(css).toMatch(/\.guia-conteudo \.painel \{[^}]*height:100%;[^}]*min-height:0;/);
  });

  it("abrir opções/log rola até o fim; restauração não briga com o gesto", () => {
    expect(painel).toContain("pedirAlturaDoConteudo(abriu)");
    expect(painel).toContain("lista.scrollTop = lista.scrollHeight;");
    expect(painel).toContain(
      "if (lista && lista.scrollTop === 0) lista.scrollTop = rolagemAnterior;");
  });

  it("fundo só chama setWidth quando a largura muda de verdade", () => {
    expect(fundo).toContain("larguraDesejada !== larguraPainelAtual");
    expect(fundo).toContain(
      "await OBR.popover.setWidth(idPainelAtual, larguraDesejada)");
  });
});

describe("v0.11.2: rolagem sem esperas em fila", () => {
  it("confirmar não relê tokens nem nome; pré-aquece no clique", () => {
    // As três esperas sequenciais da auditoria saíram do caminho.
    expect(painel).toContain("clienteDice.preAquecer();");
    expect(painel).toContain("const clienteDice = new ClienteDicePlus({");
    expect(painel).toContain("playerName: nomeJogadorAtual(),");
    expect(painel).not.toContain("await OBR.player.getName()");
    const rolar = painel.slice(
      painel.indexOf("const rolarAtributo"),
      painel.indexOf("/* Subida de N"));
    expect(rolar).not.toContain("tokensDaCena");
    expect(rolar).not.toContain("getName");
    expect(rolar).toContain("const fichaAgora = fichaDoToken(tokenDesenhado);");
    expect(rolar).toContain("await clienteDice.rolar({");
  });

  it("Rolando… só no botão; resultado antes de gravar o log", () => {
    expect(painel).toContain('botaoConfirmar.textContent = "Rolando…";');
    expect(painel).toContain(
      "void atualizarCombate((c) => registrarLog(c, entrada, soMestre))");
    expect(painel).not.toContain(
      "await atualizarCombate((c) => registrarLog");
    // Abrir/fechar a pergunta mexe só no nó, sem redesenho forçado.
    expect(painel).toContain("aplicarPerguntaRolagemNoDom();");
    expect(painel).toContain("sincronizarPerguntaRolagem(");
    expect(painel).toContain(
      'atributosEl.insertAdjacentHTML("beforeend", segmento)');
  });

  it("log fora do gatilho: painel e fundo", () => {
    expect(painel).toContain(
      'const logVisivel = guiaAtual === "iniciativa" && logAberto;');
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
    // Painel da iniciativa e casca das guias (Ficha/Bastidores).
    for (const seletor of ["\\.painel", "\\.painel-shell"]) {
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
    expect(painel).toContain("textoContadores()");
    expect(painel).toContain("Contadores (depuração)");
    for (const fonte of [fundo, painel, editor]) {
      expect(fonte).toContain("exporContadoresConsole()");
    }
  });
});

describe("v0.12.6: topo da ficha realinhado", () => {
  it("nome em uma linha com reticências, identidade sem quebrar sílaba", () => {
    expect(css).toMatch(/\.ficha-nome \{[^}]*white-space:nowrap;[^}]*text-overflow:ellipsis;/);
    expect(css).toMatch(/\.ficha-identidade \.sub \{[^}]*overflow-wrap:normal;[^}]*word-break:normal;[^}]*hyphens:none;/);
    expect(css).not.toMatch(/\.ficha-identidade \.sub \{[^}]*overflow-wrap:anywhere;/);
    expect(css).toMatch(/\.ficha-identidade \{ flex:1 1 auto; min-width:0;/);
    expect(css).toMatch(/\.ficha-nivel \{ flex:none;/);
  });
});
