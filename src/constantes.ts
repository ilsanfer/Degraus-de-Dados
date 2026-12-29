/**
 * Degraus de Dados — versão principal. A v0.13.0 adotou o rolador
 * 3D nativo, macros no texto do talento, roda de bandeiras de
 * iniciativa, log flutuante e popup condensado de rolagem.
 * A v0.13.1 corrige os achados da revisão da v0.13.0 (vazamentos
 * de Ameaça/oculto, revalidação do popup, reentrância de macros,
 * reset de cena, teto da ficha e robustez) sem mudar o desenho.
 * A v0.13.2 mostra ao jogador a bandeira de Ameaça visível (sem
 * recursos exatos); só token oculto some.
 * A v0.13.3 põe as opções (☰) da roda todas em linha e remove o
 * ponto extra livre da criação: só o ponto de ancestralidade,
 * fora do restrito (redistribuição pode ir nele; personalizada
 * indica o restrito; evolução sem restrição).
 * A v0.13.4 corrige a iniciativa especial do Chefe (Beta v1.9
 * §5.2: PJ agiu, a vez vai para o Chefe; fôlego dele +1 PA, 2
 * PA no primeiro turno da rodada, sem PA não age e passa) e põe
 * as opções do ☰ juntas na linha superior, contidas.
 * A v0.13.5 fecha o painel no reset de cena (sem órfão preso no
 * tamanho da guia anterior), serializa abrir/fechar painel e
 * avisa o fundo a cada troca de guia para a largura acompanhar.
 * A v0.13.6 abre, na guia Dados com um token selecionado
 * acessível e com ficha, o menu completo de rolagem pelo token
 * (tipos, custo, iniciativa e privacidade dele); sem token, a
 * rolagem avulsa continua como antes.
 * A v0.13.7 põe esse menu NA guia Dados (capturas do Mestre):
 * com token selecionado, a guia é o menu completo — tipos,
 * atributo escolhido no Teste, CD editável (−/+, digitar,
 * padrão 9, também no popup e no teste de macro) — rolando
 * direto dela; sem token, avulsa como antes. Menu
 * compartilhado popup/guia (src/menu-rolagem.ts).
 * A v0.13.8 troca PAr por PR na interface e põe seletor de dono
 * nos Bastidores. A v0.13.9 remove o menu de contexto do token
 * (obsoleto: roda/painel/barrinhas cobrem tudo). A v0.14.0 traz
 * a biblioteca de fichas nos Bastidores (subguias Tokens |
 * Biblioteca): grande no aparelho, importar/exportar arquivo,
 * Guardar/Carregar do Owlbear via cena, invocar como salvou,
 * Ameaça invisível, jogador só as próprias de Jogador. A
 * v0.14.1 põe o seletor Dono em tudo nos Bastidores (inclusive
 * Ameaça): só o dono atribuído pelo mestre acessa aquela
 * Ameaça; sem atribuição, as travas de sempre. A v0.14.2 fecha
 * o painel clicando fora (no mapa), põe divisões entre as
 * barras do anel de status com o PA do Chefe cobrindo o espaço
 * do PR, e tira a mensagem do estado vazio da roda (controles
 * encostados no limite superior).
 * As chaves de dados são as mesmas de sempre: a mesa não perde nada.
 */
export const ID = "com.degraus-de-dados.recursos";
export const CHAVE_RECURSOS = `${ID}/recursos`;
/** Indicador SINCRONIZADO da era ≤v0.11.4: a v0.12.0 não cria
 *  nenhum; a migração apaga os que restarem na cena (ver fundo.ts).
 *  Painel/editor seguem usando a chave na impressão digital para
 *  ignorar esses itens enquanto existirem. */
export const CHAVE_INDICADOR = `${ID}/indicador`;
/** Marca dos indicadores LOCAIS deste cliente (v0.12.0). */
export const CHAVE_INDICADOR_LOCAL = `${ID}/indicador-local`;
/** Marca do protótipo aprovado: item local com ela é apagado e
 *  redesenhado com a marca da v0.12.0, sem arco em dobro. */
export const CHAVE_INDICADOR_LOCAL_PROTO = `${ID}/indicador-local-proto`;
/** Marca do protótipo do rolador adotado na v0.13.0: resíduo local
 *  com ela é apagado e redesenhado com a marca principal. */
export const CHAVE_INDICADOR_LOCAL_PROTO_ROLADOR =
  `${ID}/indicador-local-proto-rolador`;
/** Estado da iniciativa (Etapa 2) nos metadados da cena, como JSON. */
export const CHAVE_INICIATIVA = `${ID}/iniciativa`;
/** Ficha (Etapa 3) nos metadados do token. PV/PM/PA/PR NÃO moram
 *  aqui: continuam na fonte única de CHAVE_RECURSOS. */
export const CHAVE_FICHA = `${ID}/ficha`;
/** Balão de texto do talento mostrado sobre o token (v0.10.0). */
export const CHAVE_BALAO = `${ID}/balao-talento`;

export const VERSAO = "0.17.3";

/**
 * Editor sobre a roda indicativa interna do token (v0.8.1): PV no
 * topo, PM na base acima do menu nativo e PA/PR como pips clicáveis
 * na borda direita. Sem submenu ☰ de dono: atribuir dono ficou
 * obsoleto com o Preparar (dono = quem detém a ficha).
 */
export const POPOVER_PV = `${ID}/editor-pv`;
export const POPOVER_PM = `${ID}/editor-pm`;
export const POPOVER_ACOES = `${ID}/editor-acoes`;
export const POPOVERS_EDITOR = [POPOVER_PV, POPOVER_PM, POPOVER_ACOES] as const;

/** Pílula mínima de PV/PM sobre o arco: −, número editável, +. Sem rótulo. */
export const LARGURA_BARRA_RECURSO = 86;
export const ALTURA_BARRA_RECURSO = 17;

/** Direita: só pips clicáveis em coluna (2 PA + 1 PR no padrão). */
export const LARGURA_BARRA_ACOES = 24;
export const ALTURA_BARRA_ACOES = 52;

/**
 * Painel e log como popovers customizados hidePaper (não o popover da
 * ação): a documentação do Owlbear não expõe z-index nem garantia de
 * empilhamento, e reabrir o painel no mesmo id depois das barrinhas
 * não bastou. O painel é aberto por último como popover novo, com id
 * rotativo a partir desta base, deixando as barrinhas ATRÁS dele, sem
 * recolhê-las (decisão do usuário; ver src/camada.ts).
 */
export const POPOVER_PAINEL = `${ID}/painel`;
/** Log colapsável flutuante (v0.13.0): popover no
 *  canto inferior direito, acima do zoom nativo. Fechado = pílula. */
export const POPOVER_LOG = `${ID}/log-flutuante`;
/** Roda de bandeiras da iniciativa (0.0.20): popover próprio no
 *  centro superior, desconectado do menu — bandeiras do grupo
 *  detentor e controles logo abaixo. Tamanho exato do conteúdo
 *  (tamanhoBarraBandeiras), sem área transparente capturando
 *  cliques do mapa. */
export const POPOVER_BANDEIRAS = `${ID}/bandeiras-iniciativa`;
export const LARGURA_BANDEIRAS_INICIAL = 210;
// Nasce na altura do estado vazio/preparo (65): sem espaço
// morto acima da barra antes do primeiro tamanho avisado;
// com bandeiras, cresce para baixo a partir do topo.
export const ALTURA_BANDEIRAS_INICIAL = 65;
export const LARGURA_LOG = 204;
export const ALTURA_LOG_FECHADO = 32;
export const ALTURA_LOG_ABERTO = 112;
/** Folga superior: o log nunca compete com o menu de cima nem com
 *  as outras interfaces — o limite dele é antes delas. */
export const FOLGA_SUPERIOR_LOG = 180;
/**
 * Altura do popover do log contida na tela: aberto cresce a partir
 * da pílula (ancorado embaixo), mas para antes do menu superior e
 * dos controles nativos; o excedente rola dentro da lista.
 */
export function alturaLog(alturaTela: number, aberto: boolean): number {
  if (!aberto) return ALTURA_LOG_FECHADO;
  const disponivel = alturaTela - FOLGA_INFERIOR_LOG - FOLGA_SUPERIOR_LOG;
  return Math.max(96, Math.min(ALTURA_LOG_ABERTO, disponivel));
}
/** Folga inferior para não sobrepor os controles nativos de zoom. */
export const FOLGA_INFERIOR_LOG = 52;
/** Rolagem visível na mesa: modal tela cheia transparente, sem
 *  capturar cliques — dados 3D sobre o mapa, sem bandeja. */
export const MODAL_MESA = `${ID}/mesa-rolagem`;
/** Popup condensado de rolagem (0.0.8): modal centralizado sobre
 *  todos os menus; abrir fecha painel e editores de quem rola. */
export const MODAL_POPUP_ROLAGEM = `${ID}/popup-rolagem`;
/** Balão de talento HTML (0.0.18): persiste até o ×, texto
 *  puro (chips legados removidos). Alvos e crítico têm
 *  popovers PRÓPRIOS (v0.13.1): dividir o mesmo id fazia um
 *  fechar/apagar o outro no meio do fluxo (revisão P0 11). */
export const POPOVER_BALAO = `${ID}/balao-talento`;
export const POPOVER_MACRO_ALVOS = `${ID}/macro-alvos`;
export const POPOVER_MACRO_CRITICO = `${ID}/macro-critico`;
export const LARGURA_BALAO = 320;
export const ALTURA_BALAO = 176;
/** Folga superior da janela inferior: cresce para cima a
 *  partir do canto, mas para antes do menu/ferramentas do topo. */
export const FOLGA_SUPERIOR_JANELA_MACRO = 96;

/**
 * Altura da janela inferior de macro (cartão do talento/item e
 * barras de alvos/defesa/crítico/sustentar): AUMENTA conforme
 * o conteúdo — talento longo não trunca mais nos 176 fixos.
 * Estima as linhas pela largura útil (320 − padding) e pela
 * fonte de cada parte; teto é a tela menos as folgas inferior
 * (zoom nativo) e superior (menu do topo) — só acima do teto
 * o texto rola dentro da janela (CSS), nunca corta.
 */
export function alturaJanelaMacroInferior(
  conteudo: {
    titulo?: string; frase?: string; texto?: string;
    motivo?: string; temAcao?: boolean;
  },
  alturaTela: number,
): number {
  const linhas = (texto: string | undefined, porLinha: number) =>
    !texto ? 0
      : texto.split("\n").reduce((total, trecho) =>
        total + Math.max(1, Math.ceil(trecho.length / porLinha)), 0);
  const necessaria = 24 // padding vertical do cartão
    + linhas(conteudo.titulo, 34) * 20
    + (conteudo.frase ? 4 + linhas(conteudo.frase, 46) * 17 : 0)
    + (conteudo.texto ? 4 + linhas(conteudo.texto, 42) * 19 : 0)
    + (conteudo.motivo ? 8 + linhas(conteudo.motivo, 46) * 17 : 0)
    + (conteudo.temAcao ? 48 : 0);
  const teto = Math.max(ALTURA_BALAO,
    alturaTela - FOLGA_INFERIOR_LOG - FOLGA_SUPERIOR_JANELA_MACRO);
  return Math.round(Math.max(ALTURA_BALAO, Math.min(necessaria, teto)));
}
/** Macros flutuantes (mockup v4): popover próprio no limite
 *  esquerdo, abaixo do botão do plugin — repouso só
 *  Talentos/Itens; aberto, só a lista de macros no mesmo
 *  limite com ← Voltar por último. Tamanho exato medido pela
 *  página (sem área transparente capturando clique do mapa);
 *  nasce no tamanho do repouso. */
export const POPOVER_FLUTUANTES = `${ID}/macros-flutuantes`;
export const ESQUERDA_FLUTUANTES = 10;
export const LARGURA_FLUTUANTES_INICIAL = 150;
export const ALTURA_FLUTUANTES_INICIAL = 64;
/** Largura da guia Dados (260 px): Ficha/Bastidores expandem
 *  para LARGURA_PAINEL_FICHA; a iniciativa vive nas bandeiras. */
export const LARGURA_PAINEL = 260;
/** Guias Ficha/Bastidores expandem o painel (desenho v9 aprovado). */
export const LARGURA_PAINEL_FICHA = 400;
/** Altura inicial; depois o painel mede o conteúdo e pede o ajuste
 *  exato ao fundo (sem altura vazia), até este teto com rolagem. */
export const ALTURA_PAINEL_INICIAL = 380;
export const ALTURA_PAINEL_MAXIMA = 640;
/** Baixa o bastante para o painel colapsado mostrar só o topo. */
export const ALTURA_PAINEL_MINIMA = 160;
/**
 * Selos de condições (mockup v9 aprovado): selo redondo pequeno,
 * tangente ao limite interno do anel de status, sem sobrepor o
 * anel. Diâmetro PADRÃO FIXO em proporção do token — não encolhe
 * conforme os estados acumulam, em nenhum tamanho de token.
 * 0,14 da largura dos limites ≈ 27/191 do diâmetro visível do
 * mockup. Glifo ocupa 62% do diâmetro do selo (grade 24×24).
 */
export const FRACAO_DIAMETRO_SELO_CONDICAO = 0.14;
export const FRACAO_GLIFO_SELO_CONDICAO = 0.62;
export const COR_FUNDO_SELO_CONDICAO = "#14171d";
export const COR_FUNDO_NUMERO_SELO_CONDICAO = "#101216";
/** Condições no menu nativo do token (contextMenu expansível
 *  com embed): ativas, vantagem/desvantagem e catálogo. */
export const MENU_NATIVO_CONDICOES = `${ID}/condicoes`;
export const ALTURA_MENU_CONDICOES = 340;
/** Broadcast local (só neste cliente) entre painel/editor e o fundo. */
export const CANAL_UI = `${ID}/ui`;
/** Broadcast da rolagem pública para os outros painéis assistirem. */
export const CANAL_ROLAGEM = `${ID}/rolagem`;
