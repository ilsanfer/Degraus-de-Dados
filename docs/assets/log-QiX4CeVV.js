import{O as o,a as p,j as L}from"./recursos-SDiQkNil.js";/* empty css               */import{l as b,m as v,q as $,u as C,F as O}from"./combate-DfQ1ATqi.js";const z=document.getElementById("app");document.body.classList.add("log-flutuante");let e=new URLSearchParams(location.search).get("min")==="1",u=0;function h(i){return i.replace(/[&<>\"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n])}async function s(){var m,g;const i=++u,[n,d,f]=await Promise.all([b(),v(),$()]);if(i!==u)return;const y=n.participantes.filter(a=>{var t;return!C(((t=d.get(a.tokenId))==null?void 0:t.visible)??!0,f.papel)}).map(a=>{var t;return(t=d.get(a.tokenId))==null?void 0:t.name}).filter(a=>!!a),l=O(n).filter(a=>!y.some(t=>a.includes(t))),r=l[l.length-1];z.innerHTML=`
  <div class="log-cartao ${e?"minimizado":""}">
    <header class="log-topo">
      <span class="log-titulo">📜 Rodada ${n.rodada}</span>
      ${e&&r?`<span class="log-ultima">${h(r)}</span>`:""}
      <button class="mini" id="log-minimizar"
        title="${e?"Expandir o log":"Minimizar o log"}">${e?"▴":"▾"}</button>
      <button class="mini" id="log-fechar" title="Fechar o log">✕</button>
    </header>
    ${e?"":`
    <ul class="log-lista">
      ${l.length?l.map(a=>`<li>${h(a)}</li>`).join(""):'<li class="log-vazio">Nada nesta rodada ainda.</li>'}
    </ul>`}
  </div>`;const c=document.querySelector(".log-lista");c&&(c.scrollTop=c.scrollHeight),(m=document.getElementById("log-minimizar"))==null||m.addEventListener("click",async()=>{e=!e,await o.broadcast.sendMessage(p,{tipo:e?"log-minimizar":"log-expandir"},{destination:"LOCAL"}).catch(()=>{}),s()}),(g=document.getElementById("log-fechar"))==null||g.addEventListener("click",async()=>{await o.broadcast.sendMessage(p,{tipo:"log-fechar"},{destination:"LOCAL"}).catch(()=>{}),await o.popover.close(L).catch(()=>{})})}o.onReady(async()=>{await s(),o.scene.onMetadataChange(()=>{s()}),o.scene.items.onChange(()=>{s()}),o.scene.onReadyChange(i=>{i&&s()})});
