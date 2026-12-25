import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as o,c as u,b as f}from"./recursos-yScnzDS8.js";/* empty css                    */import{n as h,F as v,G as b}from"./iniciativa-CYYqWMHC.js";const l=document.getElementById("app");let e=!1,i=[];const L=a=>a.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function r(){var a;if(l.innerHTML=`<div class="log-flutuante">
    <button class="log-alternar" aria-expanded="${e}"
      title="${e?"Minimizar o log":"Mostrar o log"}">
      <span>📜 Log</span>
      <span class="log-contagem">${i.length||""} ${e?"▾":"▸"}</span>
    </button>
    ${e?`<ul class="log-lista">${i.length?i.map(t=>`<li>${L(t)}</li>`).join(""):'<li class="log-vazio">Nada nesta sessão ainda.</li>'}</ul>`:""}
  </div>`,(a=l.querySelector(".log-alternar"))==null||a.addEventListener("click",()=>{e=!e,r(),o.broadcast.sendMessage(u,{tipo:"log-flutuante",aberto:e},{destination:"LOCAL"}).catch(()=>{})}),e){const t=l.querySelector(".log-lista");t&&(t.scrollTop=t.scrollHeight)}}async function c(a){const t=a??await o.scene.getMetadata().catch(()=>({})),g=h(t[f]),d=await o.player.getRole().catch(()=>"PLAYER");let n=v(b(g,o.room.id),d);if(d!=="GM"){const m=(await o.scene.items.getItems().catch(()=>[])).filter(s=>!s.visible).map(s=>s.name).filter(Boolean);n=n.filter(s=>!m.some(p=>s.includes(p)))}i=n,r()}o.onReady(()=>{r(),c(),o.scene.onMetadataChange(a=>{c(a)}),o.scene.onReadyChange(a=>{a&&c()})});
