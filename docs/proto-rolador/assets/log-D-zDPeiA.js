import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as o,d as u,c as f}from"./constantes-CkS56ALk.js";/* empty css                    */import{n as h,H as v,I as L,J as $}from"./iniciativa-Ba8a0CKu.js";import"./recursos-DCKTaCog.js";const r=document.getElementById("app");let e=!1,n=[];const I=a=>a.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function d(){var a;if(r.innerHTML=`<div class="log-flutuante">
    ${e?`<ul class="log-lista">${n.length?n.map((t,i)=>`<li class="log-linha${i<n.length-3?" log-antiga":""}"><span class="log-icone">${$(t)}</span> ${I(t)}</li>`).join(""):'<li class="log-vazio">Nada nesta sessão ainda.</li>'}</ul>`:""}
    <button class="log-alternar" aria-expanded="${e}"
      title="${e?"Minimizar o log":"Mostrar o log"}">
      <span>📜 Log</span>
      <span class="log-contagem">${n.length||""} ${e?"▾":"▸"}</span>
    </button>
  </div>`,(a=r.querySelector(".log-alternar"))==null||a.addEventListener("click",()=>{e=!e,d(),o.broadcast.sendMessage(u,{tipo:"log-flutuante",aberto:e},{destination:"LOCAL"}).catch(()=>{})}),e){const t=r.querySelector(".log-lista");t&&(t.scrollTop=t.scrollHeight)}}async function g(a){const t=a??await o.scene.getMetadata().catch(()=>({})),i=h(t[f]),l=await o.player.getRole().catch(()=>"PLAYER");let c=v(L(i,o.room.id),l);if(l!=="GM"){const p=(await o.scene.items.getItems().catch(()=>[])).filter(s=>!s.visible).map(s=>s.name).filter(Boolean);c=c.filter(s=>!p.some(m=>s.includes(m)))}n=c,d()}o.onReady(()=>{d(),g(),o.scene.onMetadataChange(a=>{g(a)}),o.scene.onReadyChange(a=>{a&&g()})});
