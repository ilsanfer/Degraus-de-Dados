# Degraus de Dados — Recursos no token + Iniciativa dinâmica

Projeto novo, construído do zero, por etapas aprovadas pelo usuário.
Etapa 1 (recursos) aprovada na v0.3.5 e limpa na v0.3.6.
Etapa 2 (iniciativa dinâmica) na v0.4.1: correções do teste da
v0.4.0 (painel não desfaz o agindo, selo acompanha a rodada) e luz
intermitente contida no lugar do círculo amarelo grande.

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
- **Luz intermitente** (tracejada) entre a borda do token e os
  arcos PV/PM dos elegíveis do grupo com a iniciativa — contida, sem
  passar dos arcos nem afetar vizinhos; selecionar um mantém a luz
  só nele, contínua e mais forte; quem já agiu fica sem luz até a
  próxima rodada. Abrir/fechar o painel não desfaz o agindo.
- **Passar iniciativa**: o mesmo grupo continua escolhendo.
  **Perder iniciativa**: o outro grupo escolhe. Também pelo menu
  nativo do token. Rodada vira sozinha quando todos agiram; quem abre
  a nova rodada depende do último token (passar = grupo dele continua,
  perder = outro grupo abre). Aviso curto e rodada no ícone superior.
- Sem reforço no meio do combate nesta etapa. Estado nos metadados da
  cena como JSON atômico; toda escrita relê e valida o estado mais
  novo. Token apagado sai da iniciativa na reconciliação do mestre.

## Etapa 1 — O que faz

- Selecionar um token abre três barrinhas minimalistas sem descrições,
  exatamente sobre os números representativos do mapa: **PV acima**
  (arco vermelho), **PM abaixo** (arco azul, acima do menu nativo) e
  **PA/PAr à direita** só como pips clicáveis, com menu **☰** abrindo
  só o seletor de dono compacto. Desselecionar fecha.
- Clicar no número, digitar `-3`, `+2`, um valor ou `10/20`, Enter:
  cálculo automático, número e arco atualizam. Sinais −/+ nas pontas.
- No mapa: arcos PV/PM, pips e números visíveis para todos.
  PV em 0 escurece o token (imagem ainda visível).
- Permissão: mestre edita todos; jogador edita só o token do qual é
  dono (padrão mestre; mestre atribui no ☰). Sem servidor, a permissão
  é aplicada na interface e revalidada na escrita — não é segredo
  técnico contra quem inspeciona os metadados.
- Ícone próprio monocromático de degraus (`public/icon.svg`, PNG
  transparente embutido; `public/icon.png` é a fonte dele).

## Fonte única dos valores

Os recursos moram nos metadados do token (`CHAVE_RECURSOS`). A ficha
futura lê e escreve nessa mesma fonte — token atualiza ficha e ficha
atualiza token/arcos/pips, sem duplicar número. Toda escrita do editor
relê o estado mais novo e aplica a mutação sobre ele, para edições
quase simultâneas não se sobrescreverem com valor velho.

## Estrutura

- `src/recursos.ts` — lógica pura (cálculo, pips, permissão, layout).
- `src/editor.ts` — três barrinhas (`?parte=pv|pm|acoes`) + ☰.
- `src/fundo.ts` — seleção abre barrinhas e foca a luz; menu
  nativo (adicionar/passar/perder/☰ opções); só o cliente do mestre
  desenha indicadores (sem mestre na sala, indicadores não redesenham).
- `src/reconciliacao.ts` — papéis válidos; item antigo/malformado é
  apagado na reconciliação.
- `src/iniciativa.ts` — máquina de estados pura da iniciativa.
- `src/combate.ts` — estado nos metadados da cena; escrita relê/valida.
- `src/painel.ts` — painel da ação: combate + ☰ opções (recursos).
- `src/constantes.ts` — versão e dimensões aprovadas. Ao subir versão,
  atualizar também `public/manifest.json` e `package.json`
  (teste `versao.test.ts` trava divergência/cache velho).

## Limites conhecidos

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
