import OBR, { type Item } from "@owlbear-rodeo/sdk";
import "./estilo.css";
import { CHAVE_RECURSOS } from "./constantes";
import { PADRAO } from "./recursos";

const app = document.getElementById("app")!;

async function desenhar(mensagem = "") {
  const papel = await OBR.player.getRole();
  app.innerHTML = `
  <div class="cartao">
    <h1>Degraus de Dados — Recursos</h1>
    <p>Etapa 1: PV, PM, PA e PAr direto no token.</p>
    <p>Selecione um token: três barrinhas abrem junto a ele — PV acima, PM abaixo e PA/PAr à direita. Clique no número
       (ex.: <strong>15/15</strong>), digite <strong>-3</strong> ou <strong>+2</strong>
       e aperte Enter — o cálculo é automático e o arco muda na hora.</p>
    <p>Arco vermelho em cima é PV, azul embaixo é PM, pips ao lado são PA e PAr. O botão ☰ na barrinha da direita abre só o seletor de dono compacto.
       PV em 0 escurece o token.</p>
    ${papel === "GM" ? `
    <div class="linha">
      <button class="passo" id="ativar" style="width:auto;padding:0 14px">Ativar no token selecionado</button>
    </div>
    <div class="linha">
      <button class="passo" id="remover" style="width:auto;padding:0 14px">Remover do token selecionado</button>
    </div>` : `<p>Você edita o token do qual é dono; o mestre edita todos.</p>`}
    <div class="erro" style="color:#9fe8c0">${mensagem}</div>
  </div>`;

  document.getElementById("ativar")?.addEventListener("click", async () => {
    const selecao = await OBR.player.getSelection();
    if (!selecao?.length) return desenhar("Selecione um token primeiro.");
    await OBR.scene.items.updateItems<Item>(selecao, (itens) => {
      for (const item of itens) {
        if (item.layer === "CHARACTER" && !item.metadata[CHAVE_RECURSOS]) {
          item.metadata[CHAVE_RECURSOS] = { ...PADRAO };
        }
      }
    });
    desenhar("Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.");
  });
  document.getElementById("remover")?.addEventListener("click", async () => {
    const selecao = await OBR.player.getSelection();
    if (!selecao?.length) return desenhar("Selecione um token primeiro.");
    await OBR.scene.items.updateItems<Item>(selecao, (itens) => {
      for (const item of itens) delete item.metadata[CHAVE_RECURSOS];
    });
    desenhar("Recursos removidos do token.");
  });
}

OBR.onReady(() => desenhar());
