# Degraus de Dados — Recursos no token + Iniciativa + Ficha

Projeto novo, construído do zero, por etapas aprovadas pelo usuário.
Etapa 1 (recursos) aprovada na v0.3.5 e limpa na v0.3.6.
Etapa 2 (iniciativa dinâmica) auditada e limpa na v0.5.3, com
correções e arcos PA/PAr na v0.6.0, menu resumido na v0.7.0,
correções do reteste na v0.7.1/v0.7.2, roda indicativa na v0.8.0,
correção da roda/luz na v0.8.1, a primeira versão da Etapa 3
(ficha) na v0.9.0, correções do reteste na v0.9.1 (campo de
nome personalizado na criação), ajustes do Mestre na v0.10.0
(arcos 35/35/20/10 na borda, luz leve, cópia de token, balão de
talento, RP/descrição/notas e suporte Dice+), correções do
teste visual na v0.10.1, rolagem até o log na v0.10.2 e os
ganhos seguros de leveza da pesquisa na v0.11.0, a correção da
piscada de retratos/rolagem pesquisada na v0.11.1 e os ganhos de
velocidade da rolagem auditados na v0.11.2: guias Ficha | Iniciativa |
Bastidores no mesmo plugin, criação guiada, talentos simples,
itens/riquezas, exaustão e subida de N. Fôlego de combate, botão Preparar, recursos
editáveis na iniciativa, ocultos/ameaças protegidos para jogadores
e painel compacto semitransparente na frente das barrinhas.

## v0.15.7 — ícone novo (opção A aprovada) + defesa de ataque

Teste vinculado a dano é ataque (Mestre): item, talento por
casas com teste+dano e chip legado teste+dano ligado perguntam
esquiva/bloqueio antes de qualquer rolagem, alvo a alvo.
Esquiva segue o teste como antes (item: autor contra CD
9+DES). Bloqueio acerta automático, sem teste nem crítico:
dano e Dado de Bloqueio rolam simultâneos, dano com Piso de
alvo único menos bloqueio bruto, mínimo 1, sem bloqueio
completo; custo PR/PA do defensor, ou grátis se houver
bloqueio gratuito nos itens. Sem Dado de Bloqueio ou sem
PR/PA, só esquiva. Sem teste, dano em área e alvo em si não
perguntam.

Ícone redesenhado na direção do Mestre e aprovado na opção A
(sólido/negativo): d4 mais embaixo, d12 mais em cima e escada
na diagonal atrás entre eles, monocromático e legível pequeno
(`public/icon.svg`, com `?v=0.15.7` no manifest para não servir
o ícone antigo do cache). Retorno preservado:
`manifest-0.15.6.json` (HTMLs congelados e ícone anterior em
`icon-0.15.6.svg`).

## v0.15.6 — pacote completo de macros

Engrenagem ⚙ Macro pequena na linha do talento; Quando com
própria · 2 PA; alcance curto até 6q, médio até 12q e longo
até 18q impedindo alvo fora; número exato de alvos;
vantagem/desvantagem mudam o degrau do dado do teste; ajuste
PM é a única exceção ao teto pelo N; duração pelo dono do
talento (notificação e sustentação com PM/turno); macro de
item para ataque, dano e bloqueio. Anéis de condições ficaram
para outro pacote (sem API nativa: serão próprios, no limite
interior do anel de status). Retorno preservado:
`manifest-0.15.5.json`.

## v0.15.5 — ⚙ Macro e configuração padrão

Botão ⚙ Casas virou ⚙ Macro. Configuração padrão do macro
(captura do Mestre): própria 1 PA, curto, em si, 1 alvo,
sem teste, sem dano, sem condição, sem efeito, 0 PM,
instantânea — o dono da ficha muda ao construir.
Retorno preservado: `manifest-0.15.4.json`.

## v0.15.4 — ficha do token clicado ao abrir o painel

Clicar num token e abrir o menu de fichas não selecionava a
ficha dele: desde o fechar clicando fora (v0.14.2), o clique
no token fecha o painel e abrir pelo ícone desseleciona no
Owlbear, então o painel reabria com a ficha antiga guardada.
Agora a seleção de um token acessível grava a ficha dele no
fundo na hora (e a abertura confere a seleção vigente);
grupo/vazio mantém a última e jogador não ganha ficha alheia.
Menu de segunda parte removido por enquanto (deveria ser
outro menu de macro, não caixa de texto; legado normaliza
para nenhuma, sem custo/frase/log).
Retorno preservado: `manifest-0.15.3.json`.

## v0.15.3 — custo de PM recalcula ao mexer nas casas

O custo ficava fixado em 3 PM: o SELECT recém-mexido está
focado e o redesenho comum da ficha é bloqueado por campo
em edição, então custo/frase/teto/Usar nunca atualizavam.
Editar casa agora redesenha ignorando o foco, nos dois
ramos (dentro e acima do teto). Alvos vira tipo (em si,
aliados, ameaças) + número de alvos separado, custo
recalculando com o número; atributo ganha sem teste
(efeito direto, sem rolagem); casa de efeito vantagem/
desvantagem (+1 PM pela tabela), opção PM de ajuste manual
(+/− PM sobre a conta, refletindo teto/frase/Usar; acima
do teto não salva) e duração sem manual (instantânea,
início do próximo turno, sustentado) e sub macro de efeito
secundário (segunda parte do talento: secundária conta como
efeito, do terceiro efeito +2 PM; condicional +1 PM;
atenuante/risco sem desconto; texto do efeito na frase,
resumo e log). Retorno preservado:
`manifest-0.15.2.json`.

## v0.15.2 — Pronto clicável e colapsar o construtor

Talento novo sem casas salvas deixava o Pronto desabilitado
para sempre (e sem Pronto não colapsava). Agora Pronto é
clicável dentro do teto, salva as casas atuais e colapsa
para o resumo; botão Colapsar fecha o construtor a qualquer
momento. Frase/conta refletem o seletor na hora (rascunho
até o Pronto). Retorno preservado: `manifest-0.15.1.json`.

## v0.15.1 — sem botão + Macro antigo

O botão + Macro antigo saiu da ficha: criar talento é pelo
construtor de casas. Chips legados já existentes no texto
continuam clicáveis na ficha e no cartão. Retorno
preservado: `manifest-0.15.0.json`.

## v0.15.0 — talentos por casas e cartão inferior esquerdo

Construtor de casas na ficha (desenho aprovado pelo Mestre):
N do talento manda no teto de PM pela faixa (3/5/7), custo
somado com conta aberta e selo só na construção; acima do
teto não salva. Casas: quando própria 1 PA / reação 1 PR,
alcance (curto até 6q impede fora), alvos em si/aliado/1–4,
atributo, dano com sem dano, condição com personalizada
(nome + gravidade) e duração instantânea / início do
próximo turno / sustentado / manual; descrição mantida.
Construtor só na criação; depois fica resumido na ficha
(frase + Usar), como no cartão. Usar (ficha ou cartão no
canto inferior esquerdo, melhor
que sobre o token): alvos clicando, gasto único PA/PR+PM de
quem usa, testes sem cobrar do alvo, dano/condição em
falha, condição como estado ativo com expiração no início
do próximo turno. Iniciativa conta para o autor: alvo
falhar mantém, alvo ter sucesso entrega ao acabar PA ou ao
Passar; em aliado e alvo não-ameaça, mesma lógica. Chips
legados continuam funcionando como antes; crítico mantém
vantagem/desvantagem × maximizar (Impacto/Abertura não
decidido). Retorno preservado: `manifest-0.14.7.json`.

## v0.14.7 — biblioteca sem grade da origem

Token salvo em cena de hexágonos e invocado em cena de
quadrados movia como hexágono: a entrada guardava dpi/offset/
escala da origem (pegada fracionária, encaixe fora do centro).
Pesquisa nas docs: tipo de grade é da cena; dpi/offset são do
item. Invocar agora normaliza (vale para entradas já salvas):
pegada em meias células inteiras, encaixe no centro da imagem
e posição inicial encaixada na grade da cena atual — o token
move pela cena onde está. Retorno preservado:
`manifest-0.14.6.json`.

## v0.14.6 — descida da iniciativa pela tabela do Mestre

Capturas do Mestre (2026-12-28) confirmaram: com exceção
de Move, Pointer e Text, todas as outras ferramentas da
barra lateral direita abrem menus acima. A regra inverteu:
a roda desce para qualquer ferramenta ativa que não seja
uma dessas três exceções (névoa, desenho, medida,
forma/pincel e ferramenta de plugin na barra) e volta ao
limite superior sem interface lá em cima. Os ids reais das
nativas não são documentados (só o pointer consta no SDK),
então a lista de sufixos chutados da v0.14.3/0.14.5 nunca
casou com névoa/desenho reais; e a v0.14.2 descia à toa
por incluir Move/Text. Retorno preservado:
`manifest-0.14.5.json`.

## v0.14.5 — roda volta a encostar no topo (causa da descida)

Comparando v0.14.1 × v0.14.2-4 nos builds congelados: até a
v0.14.1 o topo da roda era fixo em 0; a descida por ferramenta
da v0.14.2 tratava qualquer ferramenta de outro plugin como
"menu no topo" e segurava a roda 64 px abaixo mesmo sem menu
nenhum ali — era o espaço morto das capturas (~64-71 px, não
os 16 da margem). Agora só desce com desenho/névoa/medida
nativos, que realmente abrem menu no topo; ferramenta de
plugin e demais nativas mantêm a roda encostada no limite
superior em todo estado. Retorno preservado:
`manifest-0.14.4.json`.

## v0.14.4 — roda inteira no limite superior

Correção da captura do Mestre na v0.14.3: as bandeiras de
preparo ainda nasciam abaixo do limite superior, com espaço
morto acima. Causa: o popover da roda ia com
`marginThreshold: 0`, valor falso que cai no padrão de 16 do
host (MUI) — a interface inteira descia 16 px em qualquer
estado. Agora a margem é 1 (mínimo respeitado) e qualquer
mudança de altura (vazio ↔ preparo ↔ combate) reabre a roda
ancorada no topo, em vez de só `setHeight`, que também
deixava espaço morto ao crescer. Bandeiras, controles e
frase encostados no limite superior; descida com ferramenta
de menu no topo e colapsar intactos. Retorno preservado:
`manifest-0.14.3.json`.

## v0.14.3 — menu nativo clicável, preparo no topo, descida só com menu

Correções do teste do Mestre na v0.14.2: o menu nativo do
token (olho, cadeado, camada, duplicar, texto, lixeira) volta
a receber clique — o painel não levanta mais por cima dele ao
selecionar o token, e fechar clicando fora continua valendo.
A barra de preparo (Aliados/Ameaças/Iniciar) nasce encostada
no limite superior, sem espaço morto acima. E as bandeiras só
descem quando a ferramenta ativa realmente abre menu no topo
(desenho, névoa, medida e ferramenta de outro plugin);
pointer, texto e demais nativas sem menu mantêm a roda no
limite superior. Retorno preservado: `manifest-0.14.2.json`.

## v0.14.2 — painel fecha clicando fora, anel com divisões, roda vazia

O painel do plugin agora fecha ao clicar fora dele (no mapa),
como os outros plugins; clicar num token ou bandeira continua
trazendo a ficha daquele token, e popup de rolagem, macros,
log e bandeiras não mudam. No anel de status do token, as
barras ganham divisões entre si (o mesmo respiro que já
separava os PA) e o **Chefe sem PR** não deixa espaço vazio:
a barra de PA dele cobre também o pedaço do PR. O estado
vazio da roda perde a mensagem “Ninguém aqui ainda”: sem
bandeiras, a barra de controles fica encostada no limite
superior, logo abaixo das ferramentas nativas do topo. Ao
abrir uma ferramenta nativa (ou de outro plugin), a roda
desce para abaixo da barra de ferramentas expandida, para ela
não ficar atrás das bandeiras; ao voltar à ferramenta padrão
(selecionar/mover), a roda retorna ao limite superior. A roda
perde o submenu ☰: todos os botões ficam visíveis na linha e
o botão de colapsar esconde todos juntos.
Retorno preservado: `manifest-0.14.1.json`.

## v0.14.1 — seletor Dono em tudo

Nos Bastidores/Tokens, toda linha tem o mesmo seletor **Dono**
para o mestre — inclusive Ameaça com ficha (antes mostrava só
“dono: mestre” em texto). Atribuir um jogador como dono de uma
Ameaça dá acesso **só àquela** Ameaça (ficha, recursos,
barrinhas/arcos, bandeira e comando), como decisão explícita
do mestre; sem dono atribuído, as travas de sempre valem
(criador sozinho não acessa, outros jogadores não veem
recursos, oculta nem o dono vê). Criação/invocação de Ameaça
continua nascendo sem dono. Retorno preservado:
`manifest-0.14.0.json`.

## v0.14.0 — biblioteca de fichas nos Bastidores

Bastidores ganha subguias **Tokens** (o que já estava, agora com
botão **Criar ficha** para token sem ficha anexada) e
**Biblioteca**. A biblioteca é grande e mora no aparelho
(localStorage, lida/montada só ao abrir a subguia), com busca e
filtros Tudo/Jogadores/Ameaças/Chefes, **Salvar ficha do token
selecionado** (mesmo nome pergunta substituir ou nova cópia),
**Invocar / Editar / Apagar** e cópias numeradas ao invocar.
**Importar arquivo(s)** aceita várias bibliotecas montando um
bestiário (idênticas não duplicam); **Exportar arquivo** baixa o
JSON. **Guardar/Carregar do Owlbear** usa uma cena no drive da
conta via `OBR.assets` (protótipo confirmou que a ficha nos
metadados sobrevive à ida e volta); guardar de novo gera cena
nova, para limpar a antiga no drive. Invocado aparece **como
salvou** (recursos guardados, não cheios), no centro da vista;
**Ameaça surge invisível** e sem dono; jogador só vê, salva,
importa e invoca as próprias fichas de Jogador. Editar a
guardada não mexe nos tokens em cena. Retorno preservado:
`manifest-0.13.9.json`.

## v0.13.9 — menu de contexto do token removido

Menu obsoleto removido inteiro (Adicionar à iniciativa, Passar,
Opções, Abrir ficha, Recursos): as funções vivem melhores na
roda de bandeiras, no painel e nas barrinhas. Retorno
preservado: `manifest-0.13.8.json`.

## v0.13.8 — PR (Pontos de Reação) e dono nos Bastidores

Atualização da v1.10 do sistema, na ordem do Mestre: PAr
virou **PR (Pontos de Reação)** em toda a interface — ficha,
editores do token, popup, guia Dados, log, bandeiras e menu
de contexto. Só o nome: regras iguais e o campo salvo
continua o mesmo, então fichas/tokens antigos leem sem
migração. Nos **Bastidores**, o mestre agora seleciona o
dono de cada token/ficha entre os jogadores da sala (ou
Mestre), na própria linha; a ficha segue o dono, token sem
ficha já nasce atribuído e Ameaça continua sem dono (só o
mestre acessa). Talentos/macros ficam por último, por
decisão do Mestre. Retorno preservado:
`manifest-0.13.7.json`.

## v0.13.7 — menu completo NA guia Dados, CD editável

Esclarecimento do Mestre com capturas: a imagem do popup
"Rolagem · Dragon · FOR +1" é o que deve aparecer NA guia
Dados. Com um token selecionado acessível e com ficha, a
própria guia vira esse menu — tipos Comum/Teste de
Dificuldade/Dano/Riqueza, atributo escolhido no Teste
(FOR/DES/INT/VON; clicando no atributo da ficha já vem
selecionado, como antes), CD editável com −/+ e digitar
(padrão 9, destravada também no popup e no teste de macro),
custo PA/PAr e conjunto — rolando direto da guia, com as
automações do token (passagem ao esgotar, destino da
iniciativa/Chefe, privacidade) revalidadas no fundo. Sem
token, rolagem avulsa como antes. Menu compartilhado entre
popup e guia (`src/menu-rolagem.ts`), sem duplicar lógica.
Retorno preservado: `manifest-0.13.6.json`.

## v0.13.6 — guia Dados com token selecionado

Pedido do Mestre: na guia Dados, com um token selecionado, todo
o menu de opções de rolagem do popup de atributo fica
disponível (Comum/Teste de Dificuldade/Dano/Riqueza), abrindo
no Teste e considerando o token selecionado nas automações —
custo PA/PAr, destino da iniciativa ao falhar (Chefe
inclusive) e privacidade de Ameaça/oculto, tudo revalidado no
fundo como no popup da ficha. Vale para seleção única de token
acessível com ficha; grupo, vazio, inacessível ou sem ficha
segue a rolagem avulsa de antes (só Comum). A guia indica
"Rolando por: <nome>" ou "Rolagem avulsa". Retorno preservado:
`manifest-0.13.5.json`.

## v0.13.5 — painel órfão na troca de cena

Bug relatado pelo Mestre ao levar o token do Chefe de uma cena
para outra: o painel ficava preso no tamanho do menu de dados
ao fundo, com outro painel abrindo por cima. Causa: o reset de
cena zerava o id do painel sem fechar o popover. Agora o reset
fecha painel e ação antes de esquecer o id, abrir/fechar painel
são serializados com trava própria (abrir um fecha qualquer
outro — nunca dois painéis) e o painel avisa o fundo a cada
troca de guia, mesmo com altura igual, para a largura
acompanhar (Dados 260 px, Ficha/Bastidores 400 px). Retorno
preservado: `manifest-0.13.4.json`.

## v0.13.4 — iniciativa especial do Chefe e opções contidas

Correção urgente relatada pelo Mestre: contra o Chefe, gastar
PA/PAr não virava a iniciativa para ele. A regra especial
(Beta v1.9 §5.2) não estava implementada — a conclusão só
olhava sucesso/falha dos testes (§1.5). Agora: PJ concluiu o
turno, a iniciativa vai para o Chefe independente dos testes
(marca no participante via Preparar/Adicionar e detecção na
ficha fresca, valendo no combate já montado); o Chefe age
várias vezes na rodada e a rodada só vira depois do turno
dele. Fôlego dele não é cheio: +1 PA ao fim de cada turno,
2 PA no primeiro turno da rodada; se assume a vez sem PA,
não age, recupera 1 PA e passa. Tarefa pendente: opções do
☰ juntas com as outras da linha superior, em ícones contidos
(texto completo no title), sem fileira própria larga
invadindo as outras interfaces; abrir opções não muda a
altura da roda. Retorno preservado: `manifest-0.13.3.json`.

## v0.13.3 — opções em linha e 1 ponto de ancestralidade

Opções (☰) da roda de bandeiras todas em linha: contadores,
Reiniciar, Encerrar, voltar, Ativar/Remover recursos (e
Preparar/Mover/Remover da iniciativa quando presentes) numa
fileira só, com o popover alargando pelo conteúdo sem tocar nas
margens laterais (em tela estreita a fileira escala). Criação de
ficha sem o ponto extra livre: só 1 ponto, o de ancestralidade,
que não vai para o atributo restrito; pontos de redistribuição
(baixar outro atributo a −1) podem ir inclusive no restrito.
Ancestralidade personalizada indica o atributo restrito dela na
criação. A restrição vale só na criação, nunca ao evoluir de N.
Vale para Jogador e Ameaça no mesmo fluxo. Retorno preservado:
`manifest-0.13.2.json`.

## v0.13.2 — bandeira de Ameaça visível para jogador

Na rodada das Ameaças o jogador não via bandeira nenhuma: o
filtro escondia qualquer ficha de Ameaça, não só token oculto.
Agora Ameaça visível aparece na roda (nome/estado, sem recursos
exatos); só token de fato oculto some com nome/contagem/
indicadores. Retorno preservado: `manifest-0.13.1.json`.

## v0.13.1 — correções da revisão da v0.13.0

Privacidade: barrinhas não mostram recursos de Ameaça/oculto a
jogador; nome de agindo oculto/Ameaça não vaza no "Mover" das
bandeiras; log marca nome/contagem de Ameaças com `[mestre]` na
origem. Jogador não cria nem acessa ficha de Ameaça (só Jogador
N1). Popup e resultado revalidam dono/visibilidade/`soMestre`/
custo no estado fresco; teste de macro travado (2d8/CD 9) e guia
Dados sem token. Macros com trava de reentrância, popovers
próprios para balão/alvos/crítico (crítico com Cancelar), reset
completo ao trocar de cena, listeners registrados primeiro,
dado da mesa validado com timer por geração e ficha com teto de
tamanho (trunca com aviso). Retorno preservado:
`manifest-0.13.0.json` (cópias congeladas em `public/`).

## Versão estável de referência — v0.7.2 (retorno)

A **v0.7.2 está funcionando e é a nova versão estável de referência**
(observação do usuário em 2026-12-24): se uma versão nova quebrar, volta-se
para ela. Caminho de retorno preservado no repositório (assets
antigos nunca são apagados nos pushes):

- Manifest de retorno instalável:
  `https://ilsanfer.github.io/Degraus-de-Dados/manifest-0.7.2.json`
  (remover a extensão atual da sala e adicionar por esse manifest).
- Cópias congeladas: `public/manifest-0.7.2.json`,
  `public/index-0.7.2.html`, `public/background-0.7.2.html` e
  `public/editor-0.7.2.html`, apontando para os assets com hash da
  v0.7.2 que permanecem em `docs/assets/`.
- Ressalva: o fundo da v0.7.2 abre `index.html`/`editor.html` (sem o
  sufixo) para painel e barrinhas; painel/editor atuais são
  compatíveis, então o retorno mantém fundo/iniciativa/indicadores
  da v0.7.2 com painel e editor vigentes.
- A v0.4.1, estável anterior, continua preservada em
  `manifest-0.4.1.json` com suas cópias congeladas.

## Etapa 3 — Ficha por token (v0.9.0, correções v0.9.1)

- **Guias Ficha | Iniciativa | Bastidores**, nesta ordem, no mesmo
  plugin. A iniciativa não foi retrabalhada: mesmo layout, largura
  (213 px) e comportamento; ficha e bastidores expandem o painel
  para 400 px. Trocar de guia não recarrega: cada guia vive num
  container próprio, preservando estado, rolagem e foco.
- **Cada token tem sua ficha** (metadados do token, `CHAVE_FICHA`);
  o menu do token ganhou **Abrir ficha**. PV/PM/PA/PAr continuam na
  fonte única dos recursos — ficha, token e iniciativa leem e
  escrevem os mesmos números, sem duplicar.
- **Criação guiada** na primeira abertura sem ficha: Jogador ou
  Ameaça (categoria Lacaio/Comum/Elite/Chefe e N), Ancestralidade/
  Origem/Profissão das listas da Beta v1.9 sempre com opção
  personalizada editável (o nome escrito é o que fica), atributos
  FOR/DES/INT/VON com +/− nas regras de N1 (1 ponto de
  ancestralidade fora do restrito, teto +2, troca −1/+1 podendo
  ir no restrito; personalizada indica o restrito), kit e
  Riqueza 2 (d4) do jogador e
  resumo calculado antes de criar. Ameaça nasce já no N escolhido:
  o fluxo pede a distribuição dos pontos de PV/PM da evolução e
  dos atributos de níveis pares — nada é distribuído sozinho.
  Lacaio com PV/PM base pela metade; Chefe 2 PA e nenhum PAr.
- **Ficha:** token só com a imagem (sem arcos), nome editável,
  identidade, N com XP colado e editor −/+ no próprio XP, PV/PM em
  barras retas e PA/PAr em pips editáveis, atributos com CD,
  marcador de Exaustão com nível e efeito, subguias Jogo,
  Personagem, Itens e Notas. Talentos só nome + texto editável,
  com +, ↑, ↓ e ×, sem automação. Itens separa Equipamentos de
  Riquezas, cada categoria 1–5 com seu dado (—/d4/d6/d8/d10).
- **Subida de N:** o menu só aparece ao completar 10 XP, consome
  10 e o excedente passa ao próximo nível; menu direcionado com
  +2 pontos PV/PM, +1 talento e, em nível par, +1 atributo
  (teto +4; FOR/DES +1 PV máximo, INT/VON +1 PM máximo).
- **Bastidores** para todos: jogador só acessa o que é seu, mestre
  acessa tudo; lista com busca, retrato só imagem, nome, tipo/N,
  grupo, dono, visibilidade e recursos; clicar abre a ficha.
  Preparar classifica pela ficha (ameaça → Ameaças, jogador →
  Aliados) e o mestre define o dono na subguia Personagem.
- Ressalva: a iniciativa/fôlego especiais do Chefe (v1.9, 5.2)
  ainda não foram implementados — a iniciativa consolidada não foi
  retrabalhada nesta versão; o Chefe já nasce com 2 PA e sem PAr.
- Ressalva (v0.9.1): ao clicar **Abrir ficha** no menu de contexto
  do token, o menu nativo do Owlbear pode permanecer aberto sobre o
  painel até um clique fora dele. O SDK só expõe
  `contextMenu.create/remove` (remover desregistra o item, não fecha
  o menu) — não há forma suportada de fechá-lo por código, e
  desselecionar o token quebraria seleção/editor/iniciativa.


## v0.10.0 — ajustes do Mestre

- **Arcos de status (desenho aprovado):** círculo inteiro = 100% —
  PV 35% (126°), PM 35% (126°), PA 20% cortado em 2 arcos de 10%
  e PAr 10% (36°), um pedaço colado no outro sem sobra. PA à
  direita em cima, PAr à direita embaixo, PM base/esquerda, PV
  esquerda/topo. A face externa termina exatamente na borda do
  token (87% dos limites do item, que têm respiro transparente;
  antes 82% lia "muito dentro"). Cada arco esvazia no seu pedaço;
  Chefe sem PAr mantém a trilha do pedaço.
- **Luz leve:** fim da pulsação interpolada a cada 80 ms (delay
  relatado). Anel amarelo macio logo dentro dos arcos alternando
  só 2 estados de opacidade a cada 900 ms; ativo selecionado
  fixo; sem elegível, nenhum temporizador roda.
- **Bug do arco que desconectava ao mover:** os indicadores
  estavam com `POSITION` desativado no comportamento de anexo —
  ficavam para trás e só reencaixavam na reconciliação seguinte.
  Agora o anexo acompanha o token nativamente (SCALE/ROTATION/
  COPY seguem desativados: reconciliação redesenha no tamanho
  certo e duplicar não copia indicadores).
- **Duplicar token com ficha:** a cópia do duplicar nativo herda o
  id da ficha; o cliente do mestre detecta, clona com identidade
  nova (entidade diferente, edição independente) e numera o nome
  pelo próximo número livre entre as fichas da cena (Lobo,
  Lobo 2, Lobo 3). Ficha anterior à v0.10.0 ganha id sem renomear
  ninguém — ressalva: cópia feita antes desta versão, ainda sem
  id, não é detectável como cópia.
- **Talento clicável (💬):** mostra nome+texto como balão sobre o
  token vinculado (some sozinho em 6 s) e registra no log da
  iniciativa, mesmo fora de combate. Ameaça/oculto: balão oculto
  e entrada só-do-mestre no log — nome/texto não vazam para
  jogadores. Editar nome/texto continua nos campos.
- **Personagem:** caixa de RP editável abaixo de Ancestralidade,
  Origem e Profissão (dono não tem). **Itens:** cada equipamento
  ganha descrição além do nome. **Notas:** lista com + (título/
  texto, mover, excluir, como talentos); nota antiga de texto
  único migra sem perda. Ressalva: versão antiga do plugin não lê
  notas em lista (volta vazia nela) — não voltar de versão com
  notas novas sem exportar.
- **Leveza:** só a guia visível é montada (antes o HTML da
  iniciativa era construído mesmo com a ficha aberta), só a
  subguia visível da ficha, log colapsado não monta entradas e a
  impressão digital de itens ignora indicadores/balão (são
  consequência, não causa) em vez de serializar a cena inteira a
  cada evento. Estudo da ideia do Mestre: colapsar/esconder por si
  só NÃO economiza — o DOM já montado continua custando memória e
  redesenho; o que economiza é não montar o que está escondido,
  que é o que foi aplicado. Timers só quando necessários (luz só
  com elegível, balão com prazo, Dice+ só durante o pedido).
- **Dice+ como suporte de rolagem:** módulo reutilizável
  `src/dice.ts` pela API oficial de broadcast (pronto/validar/
  rolar com timeout e erro claro se ausente), sem UI própria —
  macros futuras usam o mesmo módulo. A única rolagem da ficha
  por ora é a dos **atributos**: clicar em FOR/DES/INT/VON
  pergunta o conjunto de dados colado à linha de atributos
  (padrão **2d8**, editável — ex.: d8+d10, 1d12), rola conjunto
  + valor do atributo, mostra o resultado junto ao atributo e
  registra no log; cancelar volta sem rolar. Ameaça/oculto rola
  só para o mestre (`gm_only`, log só-do-mestre).
  Manifest do Dice+: https://dice-plus.missinglinkdev.com/manifest.json

## v0.12.5 — chevron simples

O Mestre achou o indicador da v0.12.3 desnecessariamente
exagerado — em especial dobrar o chevron no token agindo.
Simplificação aprovada em mockup:

- **Um chevron só** acima do token, menor (0,27 da largura do
  token; antes 0,34 elegível / 0,44 agindo), **mesmo tamanho
  nos dois estados**: elegível **vazado** (contorno `#ffd95e`,
  preenchimento escuro translúcido), agindo **cheio** amarelo.
  Sem dobrar, sem crescer — só o preenchimento distingue.
- Lógica intacta: elegíveis marcados; selecionar um apaga os
  demais e fica só o agindo; passar devolve aos elegíveis;
  quem já agiu, sem marca. Assinatura nova
  (`iniciativa-chevron-simples-…`) atualiza o item local antigo
  no lugar na primeira reconciliação.
- Testes travam quantidade 1, tamanho único e polígono
  idêntico entre estados.
- **Volta:** a **v0.12.4 ficou preservada** —
  `https://ilsanfer.github.io/Degraus-de-Dados/manifest-0.12.4.json`
  com cópias congeladas `public/{index,background,editor}-0.12.4.html`
  (mesma ressalva das preservações anteriores: o fundo congelado
  abre painel/editor atuais, compatíveis).
- Junto, fora da versão: **protótipo de rolador 3D nativo**
  (`../prototipo-rolador/`, manifest
  `manifest-proto-rolador.json`) para experimentar substituir o
  Dice+; se não for melhora considerável ou pesar, descarta-se
  e fica esta versão.

## v0.12.4 — pacote seguro da varredura de performance

Varredura completa pedida pelo Mestre (`../varredura-performance.md`:
código inteiro, lentidão/RAM/cache, propostas ordenadas por
ganho/risco) e pacote seguro aprovado por ele — **sem mudança
visual nem de comportamento** (única adição visível: a linha de
contadores nas opções). Aplicados P1+P2+P6+P9+P11:

- **P1 Impressão enxuta:** fundo e painel cacheiam a parte de
  impressão de cada item por `id + lastModified` — evento de itens
  (arrasto em rajada) só remonta a string do item que o host
  escreveu. Os editores só olham o token selecionado
  (`impressaoEditor`), sem varrer a cena em 3 iframes.
- **P2 Reconciliação "sem efeito" barata:** indicadores viraram
  descrições preguiçosas (papel/assinatura/tipo); Item de verdade
  (builder + pontos de arco) só nasce para adicionar/atualizar.
  Passagem sem efeito não constrói nada. Junto: tipo da ficha cru
  sem `normalizarFicha`, mapa de participantes, papel do jogador
  em cache via `player.onChange`. **Ressalva do relatório
  resolvida sem custo:** os existentes locais continuam lidos a
  cada passagem, então indicador apagado na mão recria já na
  passagem seguinte, como antes.
- **P6 CSS do editor separado:** `src/estilo-editor.css` (base +
  barrinhas, ~2,1 KB no build) carregado por cada barrinha em vez
  do CSS inteiro (16,9 KB); o painel importa os dois.
- **P9 Metadados enxutos:** ficha gravada compacta
  (`compactarFicha` omite vazios/padrões que a leitura repõe;
  ida-e-volta testada, fichas atuais continuam lendo) e combate
  serializado uma vez na comparação de escrita.
- **P11 Contadores:** reconciliações/desenhos/eventos contados e
  cronometrados por contexto (`src/contadores.ts`), sem
  temporizador nem escrita. **Como ler:** no painel, ☰ Opções do
  plugin mostra a linha "Contadores (depuração)"; no console do
  navegador (F12), `degrausContadores()` devolve o texto do
  contexto (fundo/painel/editor têm os seus).
- **Volta:** a **v0.12.3 ficou preservada** —
  `https://ilsanfer.github.io/Degraus-de-Dados/manifest-0.12.3.json`
  com cópias congeladas `public/{index,background,editor}-0.12.3.html`
  (mesma ressalva das preservações anteriores: o fundo congelado
  abre painel/editor atuais, compatíveis).

## v0.12.3 — chevron estático: fim da intermitência

Decisão do Mestre (2026-12-24): abandonar intermitência, luz e
sombra na indicação de iniciativa — o anel amarelo pulsante
custou caro demais (sumia no vale, virava anel duro, e o
protótipo em shader esbarrou em quadrado branco/preto e hit
bloqueado). Pesquisa de alternativas estáticas
(`../pesquisa-indicacao-iniciativa.md`) e mockup com 4 opções;
o Mestre escolheu a **B, chevron ▼ acima do token**, confirmando
a lógica vigente: elegíveis marcados; ao selecionar um, todos
os indicadores somem e fica só o do agindo; passar devolve aos
elegíveis; quem já agiu, sem marca.

- **Desenho:** 1 item local por token marcado (`buildPath`
  anexado, locked+disableHit, acompanha o arrastar), ponta
  apontando para o topo do token sem cobrir arte nem arcos,
  tamanho proporcional ao token. Elegível: chevron **vazado**
  (contorno `#ffd95e`, preenchimento escuro translúcido).
  Agindo: chevron **cheio** amarelo, maior e **duplo** (dois
  empilhados). Geometria pura em `geometriaChevronIniciativa`
  (`src/iniciativa.ts`), testada.
- **Leveza:** saíram as 4 Curves da luz, o temporizador
  `pulsar()` e o registro de pulso — nenhuma escrita periódica
  resta na indicação; ela reconcilia como os arcos. Papel novo
  `iniciativa-chevron`: as Curves antigas da luz caem como marca
  obsoleta e são apagadas na primeira reconciliação.
  Visibilidade por papel igual (oculto/ameaça sem indicação
  para jogador, por construção no cliente dele).
- **Ressalva:** o balão de talento também nasce acima do token
  e pode competir visualmente com o chevron enquanto estiver
  aberto (6 s); o chevron fica atrás do balão e volta a aparecer
  quando ele some. Se incomodar no uso, reposicionar é decisão
  do Mestre.
- **Volta:** a **v0.12.2 ficou preservada** —
  `https://ilsanfer.github.io/Degraus-de-Dados/manifest-0.12.2.json`
  com cópias congeladas `public/{index,background,editor}-0.12.2.html`
  (mesma ressalva das preservações anteriores: o fundo congelado
  abre painel/editor atuais, compatíveis; quem volta a pulsar é
  o fundo da v0.12.2).

## v0.12.2 — luz difusa de verdade: sem fastUpdate, 4 camadas

Correção conforme a investigação da luz que sumia/virava
degrau. Causa dupla: (1) o `pulsar()` escrevia a opacidade
com `fastUpdate`, caminho rápido que **não garante
`style.strokeOpacity`** (onde o Curve guarda a opacidade) —
o pulso podia simplesmente não aparecer; (2) com só **2
camadas** a borda da faixa lia como degrau, enquanto a luz
difusa aprovada na v0.8.1 tinha 4 camadas. Agora:
`updateItems` comum local (quadro do pulso 80→100 ms para
compensar o custo) e **4 camadas difusas** em
`geometriaLuzIniciativa` (espessuras 16/12/8/4 × escala,
mesmo raio central/paleta/posição; elegível forte
0.16/0.22/0.30/0.38 com fraco a 78% — alfa combinado
~0.72 no pico, ~0.61 no vale — e agindo fixo
0.20/0.28/0.38/0.48, ~0.81, um degrau acima). A assinatura
da luz virou `iniciativa-luz4-camada{i}-…`, então os itens
locais antigos de 2 camadas atualizam no lugar, as camadas
novas nascem e o registro do pulso casa os índices 0..3.
Testes que travam: varredura de fase 0..1 sempre em
[fraca, forte] com mínimo em 0.5; alfa combinado vale
≥ 0.55, pico ≤ 0.75, agindo acima do pico; perfil difuso
(≥4 camadas, espessuras decrescentes, alfas crescentes para
dentro, externa ≤ 0.20); e teste de fonte exigindo
`pulsar()` sem `fastUpdate`.

## v0.12.1 — luz dos elegíveis com presença no vale do pulso

Correção óbvia da investigação da luz tênue: o código da
v0.12.0 era idêntico ao do protótipo aprovado — o problema era
só número. Com elegível 0.22/0.42 e fraco a 55%, o alfa
combinado das duas camadas (`1 − Π(1 − opacidade)`, o que o
olho lê sobre a imagem) ficava ~0.55 no pico do pulso e caía a
~0.34 no vale, abaixo do limiar de leitura. Agora, em
`geometriaLuzIniciativa` (`src/iniciativa.ts`), mesma
geometria/cores/caráter difuso: elegível base 0.34/0.58 com
fraco a 70% (combinado ~0.72 no forte, ~0.55 no vale) e agindo
fixo 0.42/0.70 (combinado ~0.83), um degrau acima. Teste em
`iniciativa.test.ts` trava o alfa combinado (forte ≥ 0.70,
vale ≥ 0.50, agindo ≥ 0.80 e acima do forte), substituindo os
limites frouxos por camada que deixavam o vale tênue passar.

## v0.12.0 — indicadores locais (adoção do protótipo)

Decisão do Mestre após o protótipo fora da versão
(`../prototipo-itens-locais/`, manifest-proto) passar no teste
visual na mesa limpa: arrastar colado, combate/luz, duplicar e
apagar sem órfãos, recarregar voltando sozinho e Dice+ imediato.
Arcos PV/PM/PA/PAr, filtro de PV 0 e luz amarela agora são
desenhados com `OBR.scene.local` **por cada cliente**, a partir
dos mesmos metadados — geometria, camadas e anexo idênticos aos
de antes. Some o portão "só o mestre desenha": sem mestre na
sala, cada jogador vê os próprios indicadores; nada de ~12 itens
sincronizados por token nem escrita de pulso na cena, e o pulso
da luz voltou a ser **suave** (interpolação local com
`fastUpdate`, ativo fixo, sem elegível sem temporizador).
Visibilidade por papel é local (`src/local.ts`): no cliente do
jogador, token oculto, ficha de ameaça e grupo Ameaças nem ganham
indicador — recurso de ameaça não vaza por construção. O balão
de talento continua sincronizado (fora do escopo; local exigiria
broadcast para os outros clientes desenharem o próprio).

- **Migração:** indicador sincronizado antigo (≤v0.11.4) que
  restar na cena é apagado na primeira reconciliação de qualquer
  cliente **com permissão** de apagar anexo na sala
  (`ATTACHMENT_DELETE`; o mestre sempre tem) — assim o jogador
  que abrir a v0.12.0 sozinho não fica com arco em dobro nem vê
  arco antigo de ameaça, quando a sala concede a permissão.
  Limitação honesta: item de cena não tem "esconder só para mim";
  se a sala não conceder `ATTACHMENT_DELETE` ao jogador e ele
  entrar sozinho antes do mestre, o resíduo antigo fica visível
  até o cliente do mestre abrir a v0.12.0 e limpar (primeira
  reconciliação). É resíduo único da troca: nenhum indicador
  sincronizado novo nasce. Resíduo local do protótipo neste
  cliente também é apagado e redesenhado com a marca nova.
- **Volta:** a **v0.11.4 ficou preservada** como referência de
  retorno — manifest instalável
  `https://ilsanfer.github.io/Degraus-de-Dados/manifest-0.11.4.json`
  (remover a extensão atual e adicionar por esse manifest), com
  cópias congeladas `public/{index,background,editor}-0.11.4.html`
  apontando para os assets da v0.11.4 em `docs/assets/`. Ressalva
  igual à da v0.7.2: o fundo congelado abre painel/editor atuais
  (mesmas chaves de dados e identidade de UI, compatíveis); quem
  volta a desenhar sincronizado é o fundo da v0.11.4. O
  manifest-proto do protótipo continua publicado como está.
- **Limpeza:** código da era sincronizada que não serve mais saiu
  (desenho/reconciliação sincronizados no fundo, alternância de
  2 estados `ALTERNANCIA_LUZ_MS`); o que o balão usa ficou.
  Testes: os 11 do protótipo entraram (`src/local.test.ts`) mais
  o da decisão de migração.

## v0.11.4 — blur leve (opção B)

Escolha do Mestre entre quatro desenhos do vidro do painel
(atual / blur leve / sem blur / translúcido seco): ficou a
**opção B, blur leve**. Fundo `rgba(18,18,24,.68)` (antes .42),
`backdrop-filter: blur(4px) saturate(1.1)` (antes
`blur(10px) saturate(1.15)`) e sombra do texto
`0 1px 3px rgba(0,0,0,.6)` (antes .75), uniforme no painel da
iniciativa e na casca das guias (Ficha/Bastidores). Mantém o ar
de vidro semitransparente e a leitura, cortando o custo de
reborrar a área inteira do painel a cada quadro em que o fundo
muda (ex.: animação da bandeja 3D do Dice+). As barrinhas do
editor do token já eram quase opacas e sem blur — intocadas.
Nada mais de desenho ou comportamento mudou; teste em
`estilo.test.ts` trava os valores novos e impede o vidro antigo
de voltar.

## v0.11.3 — auditoria e limpeza da etapa de leveza

Fecha a etapa de leveza (v0.11.0–v0.11.2) com os ganhos seguros
restantes das auditorias e limpeza, sem mudar desenho nem
comportamento visível. Blur do painel e pulso da luz seguem
intocados (decisão visual do Mestre). Relatório de aprendizado da
etapa em `../protocolo-etapas.md`.

- **Foco com saída cedo:** sincronizar o foco da iniciativa só
  roda quando seleção, luz do combate, foco local ou preservação
  do painel mudaram (`chaveSincroniaFoco`); repetição não lê
  combate/token/quem — era a rajada ao clicar no Dice+. Iniciar/
  virar detentor com token já selecionado muda a luz e roda (o
  caso do "sempre sincroniza"); dono/papel/cena invalidam a chave.
- **Jogadores/quem em cache no desenho:** `getPlayers()` e
  `quemAtual()` (getId+getRole) saíram de cada desenho; os
  payloads de `party.onChange`/`player.onChange` alimentam o
  cache. Ação que comanda continua relendo quem na hora
  (permissão revalidada).
- **Impressão digital em hash:** sem ordenar nem juntar a lista
  inteira de partes a cada evento em cada contexto (inclusive a
  cada pulso); dois hashes combinados sem ordem, mesma semântica
  de campos.
- **Reconciliação só quando precisa:** pré-checagem de cópias de
  ficha sem normalizar todas (só tipo/id crus; trabalho só com
  ficha sem id ou id repetido) e limites (`getItemBounds`) em
  cache por token — token intocado não refaz a ida-e-volta quando
  outro token/log/luz disparou a passagem; mover/escalar/
  rotacionar/trocar imagem invalida.
- **Limpeza:** código morto removido (`escapar` do editor, import
  não usado e parâmetro não usado no painel — `tsc
  --noUnusedLocals --noUnusedParameters` limpo) e comentário do
  pulso corrigido (a impressão inclui o indicador, só não a
  opacidade). O `validar` do cliente Dice+ fica: API testada para
  as macros futuras, custo zero fora do caminho.
- Testes novos travam cada ganho (chave de foco, hash sem ordem,
  chave de limites, pré-checagem de cópias e os caminhos no
  fundo/painel por leitura de código).

## v0.11.2 — rolagem sem esperas em fila

Auditoria do caminho confirmar → dado aparecer: três esperas
sequenciais nossas antes do pedido ao Dice+ (`tokensDaCena()`,
`getName()` e a checagem "pronto?" com teto de 1,5 s, repetida a
cada rolagem porque o cliente era novo), mais redesenho completo
da ficha disputando a thread. O tempo da bandeja 3D do Dice+ é
dele; o nosso saiu do caminho. Sem mudar desenho (exceto o texto
"Rolando…" no botão existente); blur e pulso da luz não foram
mexidos nesta versão.

- **"Pronto?" pré-aquecido e cacheado:** cliente Dice+ único no
  painel; clicar no atributo dispara a checagem, confirmar
  reutiliza a mesma espera e o sucesso fica cacheado na sessão.
  Erro/timeout de rolagem invalida o cache (Dice+ que sai da sala
  volta a gerar a mensagem clara de ausente); resposta negativa
  nunca é cacheada.
- **Sem leituras no caminho:** confirmar usa token/ficha já
  desenhados (o valor rolado é o que a ficha mostra; edição de
  outro cliente redesenha a ficha aberta e troca a closure) e o
  nome do jogador cacheado da lista de jogadores.
- **"Rolando…" só no botão:** nenhum redesenho completo antes do
  pedido; abrir/fechar/trocar a pergunta do conjunto mexe só
  nesse nó no DOM, com o HTML guardado sincronizado na string
  (mesmo padrão da v0.11.1) e foco direto no campo.
- **Resultado antes do log:** a escrita da entrada é disparada
  já, mas a exibição não espera ela — uma entrada só, gravada
  uma vez pela fila de escrita. Ressalva: fechar o painel no
  instante do resultado pode perder a entrada ainda em voo.
- **Log fora do gatilho pesado:** fora da guia Iniciativa (ou com
  o log fechado), `historico`/`revisao` ficam fora da impressão
  de metadados do painel — gravar log não redesenha
  ficha/bastidores em cada cliente; com o log visível, a entrada
  nova continua aparecendo. No fundo, reconciliação e sincronia
  de foco só quando fase/detentor/agindo/participantes mudam, e
  `setBadgeText` só quando o texto do selo muda.
- **Retratos `decoding="async"`** (iniciativa decodificava na
  thread principal, disputando com a animação do Dice+).
- Testes novos travam: pré-aquecimento/cache/invalidação do
  "pronto?", caminho de rolagem sem `tokensDaCena`/`getName`,
  impressão sem histórico fora da iniciativa, fundo sem
  reconciliar só-log e sincronização da pergunta.

## v0.11.1 — retratos sem piscar e rolagem até o log

Bug relatado pelo Mestre: abrir as opções do plugin na iniciativa
fazia os retratos dos tokens piscarem e a rolagem não descia até o
log no fim — sintomas que já tinham aparecido antes. Pesquisa
antes de corrigir (código + documentação oficial do Owlbear +
extensões de referência) em
`../pesquisa-piscada-rolagem.md`; o Mestre escolheu corrigir a
causa **sem mudar o tamanho do painel** (nada de altura fixa 600
como Battle Board/Clash!).

- **Causa da piscada:** o toggle de "☰ Opções" (e do log) zerava
  o HTML guardado e redesenhava a guia, derrotando a guarda
  anti-piscada da v0.8 e recriando todos os retratos; medição de
  altura e `setWidth` incondicional amplificavam. Agora toggle de
  opções/log **não redesenha**: sincroniza o HTML guardado por
  função pura idempotente, pede a altura e, ao abrir, rola a
  lista até o fim. Entradas do log montam sempre que o log está
  aberto; abrir o log popula só o nó das entradas, com leitura
  fresca. O colapso da lista ganhou o mesmo tratamento.
- **Causa da rolagem:** dois roladores aninhados (guia e lista)
  brigando pela roda e a restauração de posição lutando com o
  gesto. Agora **um rolador só na iniciativa**
  (`#guia-iniciativa { overflow: hidden }`, Ficha/Bastidores
  mantêm o da guia), cadeia `min-height:0` conferida e
  restauração só se a lista recriada nasceu em 0.
- **Fundo:** `setWidth` só quando a largura muda de verdade
  (troca de guia), sem repintar o iframe à toa.
- Testes travam a regressão: toggle sem zerar guarda nem
  desenhar, sincronização pura idempotente, CSS de um rolador só
  e guarda do `setWidth`.

## v0.11.0 — leveza: ganhos seguros da pesquisa

Pesquisa aprovada pelo Mestre; só os ganhos seguros, sem mudar
desenho nem comportamento visível. Itens locais (`OBR.scene.local`),
code splitting, editor em 1 popover e mudança de luz/trilhas ficam
para depois, com protótipo/medição.

- **Mover token não reescreve os arcos:** a assinatura dos
  indicadores perdeu o centro (cx,cy) — o anexo com POSITION livre
  já acompanha o token. Geometria só recalcula com largura/escala,
  rotação, visibilidade ou recurso. Indicador antigo (v13) é
  atualizado no lugar na primeira reconciliação (mesmo id, sem
  duplicar nem sumir).
- **Limites em paralelo:** `getItemBounds(ids)` devolve uma caixa
  combinada de todos os ids, não uma por token — lote de verdade
  não existe na API. O ganho seguro aplicado é buscar os limites
  de todos os tokens em paralelo, sem esperar um a um.
- **Redesenho do painel coalescido:** rajada de eventos vira um
  desenho (janela de 50 ms); clique/ação desenha imediato; evento
  durante um desenho redesenha ao terminar, sem perder
  atualização. Player/party/metadados da cena ganharam guarda de
  impressão digital (só seleção/papel, nome/papel e o estado da
  iniciativa redesenham).
- **Altura só quando muda:** medir o conteúdo (força layout) só
  acontece quando o HTML da guia mudou ou a guia trocou — sem
  reintroduzir o bug de rolagem da v0.10.2 (min-height:0, folga
  no fim e posição de rolagem guardada/restaurada continuam).
- **Impressão digital barata:** só campos que mudam desenho
  (camada, nome, visível, escala, rotação, retrato, recursos,
  identidade/tipo/N/atributos da ficha), sem serializar a ficha
  inteira com textos a cada evento. Posição fora: arrastar token
  não reconcilia nem redesenha (pílulas reancoram por checagem
  própria). Texto de talento/nota/RP editado não dispara
  reconciliação; a ficha **aberta** no painel entra inteira na
  impressão, então edição de outro cliente aparece nela.
- **Item irrelevante não reconcilia:** prop do mapa movido/
  renomeado não muda a impressão e a passagem inteira é pulada;
  apagar ou mudar de camada continua detectado (participante
  sumido, token que virou prop). Apagar um indicador na mão
  também é detectado e ele é recriado.

## v0.10.2 — rolagem da iniciativa chega ao log

- **Causa:** `.lista-combate` é item flex sem `min-height:0` — item
  flex não encolhe abaixo do conteúdo, então a lista crescia até a
  altura total, estourava o painel (cortado pelo `overflow:hidden`)
  e a barra de rolagem parava antes do "Log da rodada" no fim do
  menu, com o log cortado/inacessível.
- **Correção:** `min-height:0` na lista (e no painel dentro da
  guia), folga de 14 px no fim da lista e 16 px no fim de
  Ficha/Bastidores (mesmo defeito conferido: lá o conteúdo é bloco
  direto do container de rolagem, só faltava folga). Expandir o
  log mantém a rolagem alcançando a última entrada.
- **Sem salto de rolagem:** medir a altura do conteúdo desliga o
  overflow por um instante e o navegador zerava o `scrollTop`;
  agora a posição é guardada e restaurada após a medição.

## v0.10.1 — correções do teste visual da v0.10.0

- **Arcos na borda visível:** 87% dos limites ainda deixava um anel
  escuro entre o arco e a borda externa do token. A face externa
  agora fica em 99% do diâmetro dos limites — encosta na borda
  visível sem passar dela (vizinho encostado não é invadido).
- **Corte entre os 2 PA visível:** o respiro de 3° sumia (pontas
  arredondadas da curva fecham ~3° de cada lado) e parecia arco
  único. Respiro de 9° dentro dos mesmos 20% do setor; cada PA
  continua legível cheio ou gasto.
- **Pílulas acompanham o token:** o popover ancora em posição de
  tela fixa (o SDK não ancora em item da cena); mover/escalar o
  token selecionado agora reancora PV/PM/PA/PAr no destino, com
  debounce de 180 ms para não piscar durante o arrasto.
- **Dice+ devolve o resultado:** o `source` era um apelido
  ("degraus-de-dados"); a documentação exige o identificador único
  da extensão, que define os canais de resultado/erro. Agora é
  `com.degraus-de-dados.recursos` (o canal antigo continua ouvido
  por segurança), o ouvinte é registrado antes de qualquer envio,
  o timeout de rolagem é generoso (60 s, para a física assentar),
  formatos de resultado tolerados, `warning` não mata a rolagem e
  a validação usa o campo documentado `notation`.
- **💬 do talento acende ao digitar:** sem exigir clicar fora;
  mostrar usa nome/texto como estão nos campos.
- **Luz amarela mais presente:** opacidades maiores nos dois
  estados (elegível e ativo), ainda alternância leve de 2 estados
  a cada 900 ms, logo dentro dos arcos.
- **Sem barra Dice+ na ficha:** a barra de notação da subguia
  Jogo saiu (correção do Mestre — Dice+ é suporte para macros
  futuras). No lugar, rolagem só nos atributos, perguntando o
  conjunto com padrão 2d8 (ver "Dice+ como suporte" acima).

## Etapa 2 — Iniciativa dinâmica por grupos

- Mestre seleciona os tokens, abre o menu nativo do Owlbear e usa
  **Adicionar à iniciativa**: todos entram como **Ameaças**, sem
  duplicar. Donos dos personagens e o mestre movem para **Aliados**
  no painel (mover mantém o "já agiu"). Dono do token é quem detém a
  ficha (`donoId` dos recursos) — não se pergunta dono de novo.
- Painel na barra superior (ação do plugin), minimalista e
  semitransparente: grupos fixos Aliados/Ameaças com contadores
  "podem agir/total", retrato, nome e estado em texto. No topo:
  **iniciar** (com escolha do grupo que abre), **reiniciar**,
  **encerrar**, **passar turno** e **voltar turno** (desfaz inclusive
  a virada automática de rodada).
- **Luz de iniciativa amarela difusa (v0.8.1 local):** um nível
  para dentro da roda de status, sobre a imagem do token, em
  camadas largas translúcidas que se somam e desvanecem — sem
  núcleo nítido saturado nem sombra. Elegíveis do
  grupo detentor pulsam suavemente (opacidade interpolada por
  cosseno, período de 2 s); selecionar o ativo mantém a luz só
  nele, fixa, sem pulsar; quem já agiu fica sem luz até a próxima
  rodada. Abrir/fechar o painel não desfaz o agindo. O pulso é
  escrito só pelo cliente do mestre e não dispara redesenho de
  painel/editor (impressão digital que ignora a opacidade da luz e
  redesenho idêntico ignorado, para retratos/ícones não piscarem).
- **Passar iniciativa**: o mesmo grupo continua escolhendo.
  **Perder iniciativa**: o outro grupo escolhe. Também pelo menu
  nativo do token. Rodada vira sozinha quando todos agiram; quem abre
  a nova rodada depende do último token (passar = grupo dele continua,
  perder = outro grupo abre). Aviso curto e rodada no ícone superior.
- **Fôlego de combate (v0.5.0):** passar/perder o turno recupera
  PA/PAr cheios de quem acabou de agir, na hora; a virada de rodada
  não renova ninguém. Voltar turno desfaz também o fôlego.
- **Preparar (v0.5.0):** botão do mestre puxa todos os tokens da cena
  (inclusive ocultos): do mestre → Ameaças, dos jogadores → Aliados,
  todos ganhando recursos (padrão ou o que a ficha registrar na mesma
  fonte; dono = jogador criador). Mover depois continua possível.
  Token oculto entra, mas para jogador não aparece na lista, nos
  contadores, no log nem nas indicações — só o mestre vê. Recursos
  na linha da iniciativa: jogador vê os dos Aliados, nunca os das
  Ameaças.
- **Log:** histórico só da rodada atual. Na v0.5.0 era popup no
  canto inferior esquerdo; na v0.7.0 voltou para dentro do menu,
  colapsado nas opções do plugin (o popup poluía a visibilidade).
- **Camada (v0.5.0, corrigida na v0.5.1):** a documentação do
  Owlbear (Popover/Action) não expõe z-index nem ordem de
  empilhamento, e reabrir o painel no mesmo id depois das barrinhas
  não bastou — elas continuavam acima, inclusive abrindo o menu com
  zoom sobre token selecionado. Agora o painel é hidePaper igual às
  barrinhas (cartão próprio no CSS), sempre aberto por último como
  popover novo com id rotativo, com operações de UI serializadas e
  levantamento repetido quando o editor carrega/redimensiona:
  painel na frente, barrinhas atrás, sem recolher. Ícone da ação
  alterna o painel. Interface compacta: ícones onde intuitivo, texto
  onde específico (Preparar, Passar/Perder iniciativa).
- **v0.5.1:** log sem frase repetida e painel sem abrir em branco/
  preto na primeira vez (render inicial imediato + nova tentativa),
  junto da correção de camada acima. Log menor (252×132) e sempre
  atrás das barrinhas e do painel — abrir/minimizar/expandir o log
  reempilha editor e painel depois dele, sem sobrepor menus. Painel
  mais estreito (320 px) e painel/log semitransparentes como as
  barras nativas do Owlbear (vidro escuro translúcido com blur).
- **v0.5.2:** reteste mostrou painel largo/preto opaco com altura
  vazia — o popover da ação no manifest ainda era 360×600 e o
  painel abria fixo em 600 px com fundo quase opaco. Agora ação e
  painel são 320 px, o painel mede o conteúdo e pede a altura exata
  ao fundo (teto 520 px, depois rola), painel/log mais
  translúcidos e log menor (224×104).
- **v0.5.3 (auditoria/limpeza da Etapa 2):** título do painel não
  trunca mais no painel estreito (o estado da rodada quebra linha);
  CSS morto removido; escritas de combate serializadas neste cliente;
  Preparar em combate não grava recursos/dono como efeito colateral;
  voltar captura o fôlego da foto relida; histórico/fôlego corrompidos
  têm teto e combate sem detentor recupera grupo com elegível em vez
  de travar sem luz. Comportamento aprovado não mudou.
- **v0.6.0:** clicar no token no canvas habilita Passar/Perder igual
  à linha do painel (agindo efetivo pela seleção, mesmo sem evento
  novo de seleção); token que muda de camada e volta a Character
  retoma a iniciativa sem ser podado, e Preparar/adicionar em
  combate readiciona quem ficou fora sem reiniciar rodada, grupos
  ou "já agiu". PA/PAr no mapa deixam de ser pips soltos e viram
  arcos à direita integrados aos representativos: 2 laranja de PA
  e 1 verde de PAr no padrão, mesma estética de PV/PM; menus do
  editor iguais, com pips clicáveis.
- **v0.7.0 (menu resumido e colapsável):** painel um terço mais
  estreito (320 → 213 px) e semitransparente de verdade (vidro
  escuro translúcido como as barras nativas; alpha alto lia como
  opaco). A linha divisória entre o topo (agindo) e Aliados colapsa
  a lista de tokens mantendo só a parte superior. Na iniciativa dá
  para modificar PV/PM/PA/PAr de cada token na própria linha
  (−/número digitável/+, pips clicáveis), respeitando visibilidade
  (ameaça nunca para jogador, oculto só para o mestre) e dono
  (mestre todos, jogador o próprio, revalidado na escrita). Arcos
  PA/PAr à direita mantidos como na v0.6.0. Log dentro do menu,
  colapsado nas opções; popup externo removido (o fundo fecha um
  popup de log que versão anterior tenha deixado aberto).
- **v0.7.1 (correções do reteste da v0.7.0):** em 213 px, título e
  estado empilhados, nomes quebram linha sem reticências e recursos
  em grade 2×2 com caixas PV/PM de largura mínima — nada truncado.
  Colapsar a lista reabre o popover já encolhido na altura do topo
  (setHeight mantinha a altura vazia), preservando estado visual na
  URL. Log vinculado à mesa (room) e à sessão/combate: preparar,
  iniciar ou reiniciar limpa entradas anteriores, estado copiado de
  outra mesa não mostra log dela e histórico legado fica fora.
- **v0.8.0 (roda interna e correções):** retratos/ícones do painel
  não piscam mais (redesenho idêntico não recria o DOM); colapsar
  Aliados/Ameaças redimensiona o mesmo popover via `setHeight`, sem
  fechar/recarregar/reabrir; pulsação suave e luz fixa no ativo
  selecionado; submenu ☰ de atribuir dono removido dos pips PA/PAr
  (obsoleto com o Preparar). Arcos exatamente no limite da borda
  interior do token, sem atravessar vizinhos: PV, PM, PA e PAr na
  mesma roda indicativa e mesmo raio, cada um no seu setor/status;
  luz amarela um nível para dentro, antes dos arcos, sobre a
  imagem; números PV/PM sobre os arcos removidos (redundantes).
  Ressalva do reteste: os arcos ficaram por fora da borda preta
  (limites do item incluem respiro transparente) e a luz lia como
  anel nítido saturado, não luz difusa.
- **v0.8.1 (publicada e retestada):**
  roda recolhida a 82% dos limites, dentro da borda preta visível,
  barrinhas e filtro de PV 0 acompanhando o círculo visível; luz
  em 4 camadas concêntricas translúcidas de amarelo claro, sem
  núcleo/sombra, pulso suave nos elegíveis e fixa no ativo.
  Auditoria/limpeza da etapa: função morta removida, comentários
  desatualizados corrigidos, assinatura de indicadores v11.
  Colapso/ícones/sem ☰/sem números da v0.8.0 confirmados no
  reteste e mantidos.
- Estado nos metadados da
  cena como JSON atômico; toda escrita relê e valida o estado mais
  novo. Token apagado sai da iniciativa na reconciliação do mestre.

## Etapa 1 — O que faz

- Selecionar um token abre três barrinhas minimalistas sem descrições
  sobre a roda indicativa interna: **PV no topo** (arco vermelho),
  **PM na base** (arco azul, acima do menu nativo) e **PA/PAr na
  borda direita** só como pips clicáveis. Desselecionar fecha.
- Clicar no número, digitar `-3`, `+2`, um valor ou `10/20`, Enter:
  cálculo automático e arco atualiza. Sinais −/+ nas pontas.
- No mapa: uma única roda dentro da borda preta do token com PV, PM,
  PA (laranja) e PAr (verde), cada arco com seu status, sem números
  sobre os arcos. PV em 0 escurece o token (imagem ainda visível).
- Permissão: mestre edita todos; jogador edita só o token do qual é
  dono (dono = quem detém a ficha, definido pelo Preparar). Sem
  servidor, a permissão é aplicada na interface e revalidada na
  escrita — não é segredo técnico contra quem inspeciona metadados.
- Ícone próprio monocromático de degraus (`public/icon.svg`, PNG
  transparente embutido; `public/icon.png` é a fonte dele).

## Fonte única dos valores

Os recursos moram nos metadados do token (`CHAVE_RECURSOS`). A ficha
(Etapa 3) lê e escreve nessa mesma fonte — token atualiza ficha e
ficha atualiza token/arcos, sem duplicar número. A ficha em si mora
em `CHAVE_FICHA`, também no token. Toda escrita do editor
relê o estado mais novo e aplica a mutação sobre ele, para edições
quase simultâneas não se sobrescreverem com valor velho.

## Estrutura

- `src/recursos.ts` — lógica pura (cálculo, pips, permissão, layout).
- `src/editor.ts` — três barrinhas (`?parte=pv|pm|acoes`), sem submenu de dono.
- `src/fundo.ts` — seleção abre barrinhas e foca a luz; menu
  nativo (adicionar/passar/perder/☰ opções); cada cliente desenha
  os próprios indicadores locais (v0.12.0).
- `src/local.ts` — indicadores locais (v0.12.0): visibilidade por
  papel, plano de reconciliação local, pulso suave e decisão de
  migração do indicador sincronizado antigo.
- `src/reconciliacao.ts` — papéis válidos; item antigo/malformado é
  apagado na reconciliação; impressão digital com cache por item
  e impressão enxuta do editor (v0.12.4).
- `src/contadores.ts` — contadores de depuração por contexto
  (v0.12.4): opções do painel e `degrausContadores()` no console.
- `src/estilo-editor.css` — base + barrinhas; `src/estilo.css` —
  painel/ficha (importa o do editor).
- `src/iniciativa.ts` — máquina de estados pura da iniciativa.
- `src/painel.ts` — painel com guias: ficha/criação/bastidores e a
  iniciativa consolidada (combate, recursos editáveis, ☰ opções + log).
- `src/ficha.ts` — lógica pura da ficha: criação, cálculos, subida
  de N e permissões (Beta v1.9 no escopo criação/subida).
- `src/dice.ts` — cliente Dice+ (broadcast oficial, transporte
  injetável; macros futuras de rolagem usam este módulo).
- `src/combate.ts` — persistência da iniciativa, Preparar e fôlego;
  escrita relê e valida o estado mais novo.
- `src/camada.ts` — máquina de estados da ordem painel/barrinhas.
- `src/constantes.ts` — versão e dimensões aprovadas. Ao subir versão,
  atualizar também `public/manifest.json` e `package.json`
  (teste `versao.test.ts` trava divergência/cache velho).

## Limites conhecidos e riscos para a ficha futura

- **Concorrência entre clientes:** reler + revisão monotônica evita
  cópia velha do desenho e regressão de selo, mas o SDK não oferece
  compare-and-swap: duas escritas simultâneas de clientes diferentes
  ainda podem se sobrescrever. A ficha deve escrever recursos pela
  mesma fonte do token e reler antes de mutar, nunca guardar cópia
  própria de PV/PM/PA/PAr.
- **Turno + fôlego não são uma transação:** concluir grava o combate
  e depois os recursos do token; falha na segunda escrita deixa o
  turno concluído sem recuperar PA/PAr (agora registrada no console).
  O mesmo vale para o voltar. Automação futura da ficha deve tratar
  essas escritas como etapas recuperáveis, não como atomicidade.
- **Dono = ficha:** `donoId` nos recursos é a identidade de comando.
  Ao vincular/transferir uma ficha, atualizar esse campo junto; dono
  antigo/offline pode classificar o token como Aliado no Preparar e
  manter comando para quem não detém mais a ficha.
- **Privacidade é de interface:** metadados da cena/token são legíveis
  via SDK. Ocultos e recursos de Ameaças não aparecem para jogadores
  na interface, mas não são segredo técnico sem servidor. O log filtra
  nomes de ocultos por texto; histórico estruturado por tokenId seria
  mais robusto quando a ficha trouxer nomes/identidades estáveis.
- **PA/PAr extremos:** o teto defensivo geral é 999, mas os arcos à
  direita dividem a faixa em no máximo 12 segmentos por recurso;
  antes de a ficha gerar máximos altos, definir representação.

- Âncoras das barrinhas são fixadas na seleção: arrastar o token ou
  dar zoom com elas abertas não reposiciona até selecionar de novo
  (SDK não expõe evento de viewport).
- Build em `docs/` com `emptyOutDir:false`: assets antigos acumulam no
  repositório por decisão do usuário (limpeza ocasional, com aviso).

## v0.12.6 — topo da ficha realinhado

Nome em uma linha (longo trunca com reticências), "Ancestralidade ·
Origem · Profissão" e categoria embaixo sem quebrar sílaba — a causa
era `overflow-wrap:anywhere` na coluna espremida entre retrato e caixa
N/XP. Retorno preservado em `manifest-0.12.5.json`.

## v0.13.0 — adoção do protótipo do rolador (fim de etapa)

Decisão do Mestre em 2026-12-25: o conteúdo do protótipo do
rolador (0.0.25-proto) vira a versão principal, com identidade
única "Degraus de Dados" (sem "(proto rolador)") e o Dice+ fora.

- **Rolador 3D nativo**: malhas poliédricas verdadeiras e física
  simplificada assentando na face do valor sorteado, cores em
  degradê do d4 vermelho denso ao d12 azul leve, números pretos,
  sem sombra, rolagem visível na mesa e dados na camada acima.
- **Popup condensado de rolagem** com tipos Comum, Teste de
  Dificuldade, Dano (Alvo/Área) e Riqueza; Teste consome PA no
  turno e PAr→PA fora dele, destino da iniciativa automático e
  passagem ao zerar PA+PAr.
- **Macros no texto do talento** (+ Macro, chips clicáveis, sem
  fórmula), balão persistente com ×, teste com alvo por clique
  resolvendo um de cada vez, dano ligado aplicado no PV do alvo,
  crítico perguntando vantagem/desvantagem ou maximizar.
- **Roda de bandeiras de iniciativa** desconectada do menu, no
  centro superior; log flutuante contido aberto como padrão;
  notificação de grau abaixo dos botões da roda.
- Auditoria de fim de etapa: `tsc --noUnusedLocals
  --noUnusedParameters` limpo, 309 testes. Resíduo local do
  protótipo é apagado e redesenhado com a marca principal.
- Retorno preservado em `manifest-0.12.6.json` (congelado, com
  Dice+); o manifest do protótipo continua publicado, mas a
  versão de jogo é esta.

## Comandos e instalação

```bash
npm install
npm test
npm run build   # gera docs/, servido pelo GitHub Pages
```

Manifest: https://ilsanfer.github.io/Degraus-de-Dados/manifest.json
Instalar no Owlbear: Extras → Extensions → Add Custom → URL do manifest.
Testar em sala separada antes da sala de jogo.
