# Degraus de Dados — Recursos no token + Iniciativa dinâmica

Projeto novo, construído do zero, por etapas aprovadas pelo usuário.
Etapa 1 (recursos) aprovada na v0.3.5 e limpa na v0.3.6.
Etapa 2 (iniciativa dinâmica) auditada e limpa na v0.5.3, com
correções e arcos PA/PAr na v0.6.0, menu resumido na v0.7.0,
correções do reteste na v0.7.1/v0.7.2, roda indicativa na v0.8.0
e correção local ainda NÃO publicada na v0.8.1:
fôlego de combate, botão Preparar, recursos editáveis na iniciativa,
ocultos/ameaças protegidos para jogadores e painel compacto
semitransparente na frente das barrinhas do token.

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
- **v0.8.1 (correção local, aguardando permissão para publicar):**
  roda recolhida a 82% dos limites, dentro da borda preta visível,
  barrinhas e filtro de PV 0 acompanhando o círculo visível; luz
  em 4 camadas concêntricas translúcidas de amarelo claro, sem
  núcleo/sombra, pulso suave nos elegíveis e fixa no ativo.
  Auditoria/limpeza da etapa: função morta removida, comentários
  desatualizados corrigidos, assinatura de indicadores v11.
  Colapso/ícones/sem ☰/sem números da v0.8.0 confirmados no
  reteste e mantidos. Falta reteste visual após publicar.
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
futura lê e escreve nessa mesma fonte — token atualiza ficha e ficha
atualiza token/arcos, sem duplicar número. Toda escrita do editor
relê o estado mais novo e aplica a mutação sobre ele, para edições
quase simultâneas não se sobrescreverem com valor velho.

## Estrutura

- `src/recursos.ts` — lógica pura (cálculo, pips, permissão, layout).
- `src/editor.ts` — três barrinhas (`?parte=pv|pm|acoes`), sem submenu de dono.
- `src/fundo.ts` — seleção abre barrinhas e foca a luz; menu
  nativo (adicionar/passar/perder/☰ opções); só o cliente do mestre
  desenha indicadores (sem mestre na sala, indicadores não redesenham).
- `src/reconciliacao.ts` — papéis válidos; item antigo/malformado é
  apagado na reconciliação.
- `src/iniciativa.ts` — máquina de estados pura da iniciativa.
- `src/painel.ts` — painel da ação: combate, recursos editáveis, ☰ opções + log colapsado.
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

## Comandos e instalação

```bash
npm install
npm test
npm run build   # gera docs/, servido pelo GitHub Pages
```

Manifest: https://ilsanfer.github.io/Degraus-de-Dados/manifest.json
Instalar no Owlbear: Extras → Extensions → Add Custom → URL do manifest.
Testar em sala separada antes da sala de jogo.
