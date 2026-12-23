import{O as o,C as i,P as l}from"./recursos-SPeWNg5Y.js";/* empty css               */const m=document.getElementById("app");async function a(d=""){var s,r;const c=await o.player.getRole();m.innerHTML=`
  <div class="cartao">
    <h1>Degraus de Dados — Recursos</h1>
    <p>Etapa 1: PV, PM, PA e PAr direto no token.</p>
    <p>Selecione um token: o editor abre colado nele. Clique no número
       (ex.: <strong>15/15</strong>), digite <strong>-3</strong> ou <strong>+2</strong>
       e aperte Enter — o cálculo é automático e o arco muda na hora.</p>
    <p>Arco vermelho em cima é PV, azul embaixo é PM, pips ao lado são PA e PAr.
       PV em 0 mostra a caveira sobre o token escurecido.</p>
    ${c==="GM"?`
    <div class="linha">
      <button class="passo" id="ativar" style="width:auto;padding:0 14px">Ativar no token selecionado</button>
    </div>
    <div class="linha">
      <button class="passo" id="remover" style="width:auto;padding:0 14px">Remover do token selecionado</button>
    </div>`:"<p>Você edita o token do qual é dono; o mestre edita todos.</p>"}
    <div class="erro" style="color:#9fe8c0">${d}</div>
  </div>`,(s=document.getElementById("ativar"))==null||s.addEventListener("click",async()=>{const e=await o.player.getSelection();if(!(e!=null&&e.length))return a("Selecione um token primeiro.");await o.scene.items.updateItems(e,n=>{for(const t of n)t.layer==="CHARACTER"&&!t.metadata[i]&&(t.metadata[i]={...l})}),a("Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.")}),(r=document.getElementById("remover"))==null||r.addEventListener("click",async()=>{const e=await o.player.getSelection();if(!(e!=null&&e.length))return a("Selecione um token primeiro.");await o.scene.items.updateItems(e,n=>{for(const t of n)delete t.metadata[i]}),a("Recursos removidos do token.")})}o.onReady(()=>a());
