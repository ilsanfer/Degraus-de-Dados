# Degraus de Dados — Etapa 1: Recursos no token

Projeto novo, construído do zero, por etapas aprovadas pelo usuário.
Etapa 1 aprovada na v0.3.5; v0.3.6 é auditoria/limpeza sem mudar
comportamento nem design.

## O que faz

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
- `src/fundo.ts` — seleção abre barrinhas; só o cliente do mestre
  desenha indicadores (sem mestre na sala, indicadores não redesenham).
- `src/reconciliacao.ts` — papéis válidos; item antigo/malformado é
  apagado na reconciliação.
- `src/painel.ts` — painel da ação: instruções, ativar/remover.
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
