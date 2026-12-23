# Degraus de Dados — Etapa 1: Recursos no token

Projeto novo, construído do zero, por etapas aprovadas pelo usuário.
Esta etapa é só a **Variante A** de edição de recursos. A Variante B
(stepper mínimo disfarçado) só entra se o usuário pedir depois de testar esta.

## O que faz

- Selecionar um token abre controles minimalistas sem descrições/rótulos,
  sobrepondo exatamente o limite do token onde estão as representações
  visuais: pílula de **PV sobre o arco do topo**, **PM sobre o arco da
  base** (afastada da toolbar nativa) e **PA/PAr só como pips clicáveis**
  à direita, com **+** mínimo abrindo só um seletor de dono compacto,
  sem repetir nome/pips/textos. Desselecionar fecha.
- Campos **15/15 PV** e **8/8 PM**: clicar no número, digitar `-3`, `+2`,
  um valor ou `10/20`, Enter calcula e atualiza número e arco.
- Pips de **PA (2)** e **PAr (1)** clicáveis.
- No mapa: arco vermelho de PV no topo, arco azul de PM na base, pips à
  direita, números visíveis para todos.
- PV em 0: token escurecido, imagem ainda visível.
- Permissão: mestre edita todos; jogador edita só o token do qual é dono
  (dono padrão é o mestre; o mestre atribui o dono no editor).
- Ícone próprio simples monocromático (degraus) em `public/icon.svg`.

Valores iniciais 15 PV / 8 PM serão vinculados à ficha numa etapa futura;
por enquanto ficam nos metadados do token.

## Estrutura

- `src/recursos.ts` — lógica pura (cálculo, pips, permissão) + testes.
- `src/editor.ts` — três barrinhas (PV/PM/ações via `?parte=`) + expansão no botão ☰.
- `src/fundo.ts` — registra o editor e desenha os indicadores no mapa
  (só o cliente do mestre desenha, para não duplicar).
- `src/painel.ts` — painel da ação: instruções, ativar/remover no token.

## Comandos

```bash
npm install
npm test     # testes da lógica
npm run build
```

## Para instalar/testar (ainda não publicado)

1. Criar repositório novo no GitHub e publicar o build (`dist/`) via GitHub Pages.
2. Ajustar os caminhos absolutos do `manifest.json` e do editor/ícone
   (`/icon.svg`, `/editor.html`, `/index.html`, `/background.html`) para o
   subcaminho do repositório, ex.: `/Nome-Do-Repo/icon.svg`.
3. No Owlbear: Extras → Extensions → Add Custom → URL do `manifest.json`.
4. Testar numa sala separada antes da sala de jogo.
