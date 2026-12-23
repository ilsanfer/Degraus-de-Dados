import{O as d,C as w,n as L,o as R,p as M,q as P,i as I,f as S,r as T,d as C,s as O,t as _}from"./recursos-C83_sbQk.js";/* empty css               */const A=new URLSearchParams(location.search).get("parte"),f=A==="pm"||A==="acoes"?A:"pv",$=document.getElementById("app");document.body.classList.add("editor-flutuante");let b=null,h=!1,p=!1;async function y(s){if(b){h=!0;try{await d.scene.items.updateItems([b],a=>{for(const n of a)n.metadata[w]={...s}})}finally{h=!1}}}function g(s){return s.replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a])}function H(s,a,n,r){const l=a==="pv"?n.pvMax:n.pmMax,t=r?"":"disabled";return`
  <div class="barrinha ${a}${r?"":" somente-leitura"}">
    <span class="selo ${a}">${s}</span>
    <button class="passo-mini" data-passo="${a}:-1" ${t}
      aria-label="tirar 1 de ${s}">−</button>
    <div class="trilha">
      <div class="preenchimento ${a}" style="width:${I(n[a],l)*100}%"></div>
      <input class="valor-mini" data-valor="${a}" value="${n[a]}/${l}" ${t}
        inputmode="text" autocomplete="off" spellcheck="false"
        title="Digite -3, +2, um valor ou 10/20 e aperte Enter"
        aria-label="${s} ${n[a]} de ${l}. Digite -3, +2 ou um valor e aperte Enter" />
    </div>
    <button class="passo-mini" data-passo="${a}:1" ${t}
      aria-label="somar 1 de ${s}">+</button>
  </div>`}function k(s,a,n,r){const l=a==="pa"?n.paMax:n.parMax,t=Array.from({length:l},(v,u)=>`<button class="pip-mini ${a} ${u<n[a]?"aceso":""}" data-pip="${a}:${u}"
      ${r?"":"disabled"}
      aria-label="${s} ${u+1} de ${l}${u<n[a]?", aceso":", apagado"}"></button>`).join("");return`
  <div class="barrinha ${a}${r?"":" somente-leitura"}">
    <span class="selo ${a}">${s}</span>
    <div class="pips-mini">${t}</div>
    <span class="contagem">${n[a]}/${l}</span>
  </div>`}async function B(){f==="acoes"&&await d.popover.setHeight(S,p?T:C).catch(()=>{})}async function m(){var u,x;const s=await d.player.getSelection(),a=(s==null?void 0:s[0])??null;if(a!==b&&(p=!1),b=a,!b){$.innerHTML='<div class="barrinhas"><div class="barrinha aviso">Selecione um token.</div></div>';return}const[n]=await d.scene.items.getItems([b]);if(!n){$.innerHTML='<div class="barrinhas"><div class="barrinha aviso">Token não encontrado.</div></div>';return}const r={id:await d.player.getId(),papel:await d.player.getRole()},l=n.metadata[w],t=L(l),v=P(t,r);if(!l&&v&&f==="pv"&&await y({..._}),f==="pv"||f==="pm")$.innerHTML=`<div class="barrinhas">${H(f.toUpperCase(),f,t,v)}</div>`;else{let e="";if(p){let i;if(r.papel==="GM"){const o=await d.party.getPlayers();i=`<label class="secundario-linha"><span>Dono</span><select id="dono">${[`<option value="" ${t.donoId===null?"selected":""}>Mestre (padrão)</option>`].concat(o.filter(c=>c.role==="PLAYER").map(c=>`<option value="${c.id}" ${t.donoId===c.id?"selected":""}>${g(c.name)}</option>`)).join("")}</select></label>`}else i=`<p class="secundario-texto">${v?"Você é o dono deste token e pode editar os recursos.":"Só o dono ou o mestre edita estes recursos."}</p>`;e=`
      <section class="secundarios" aria-label="Opções do token">
        ${i}
        <p class="secundario-texto">${v?"Clique no número de PV/PM e digite -3, +2, um valor ou 10/20, depois Enter.":"Você vê os valores, mas não pode alterá-los."}</p>
      </section>`}$.innerHTML=`
    <div class="barrinhas">
      ${k("PA","pa",t,v)}
      ${k("PAr","par",t,v)}
      <div class="rodape-mini">
        <span class="nome-token" id="mensagem" title="${g(n.name||"Token")}">${g(n.name||"Token")}</span>
        <button class="expandir" id="expandir" aria-expanded="${p}"
          aria-label="${p?"Fechar opções do token":"Abrir opções do token"}">${p?"−":"+"}</button>
      </div>
      ${e}
    </div>`,await B()}(u=document.getElementById("expandir"))==null||u.addEventListener("click",async()=>{p=!p,await m()}),$.querySelectorAll("input.valor-mini").forEach(e=>{e.addEventListener("focus",()=>e.select());const i=async()=>{const o=e.dataset.valor,E=o==="pv"?t.pvMax:t.pmMax,c=O(t,o,e.value);if(!c){e.classList.add("invalido"),e.title="Use -3, +2, um valor ou 10/20.",e.value=`${t[o]}/${E}`,e.select();return}await y(c),m()};e.addEventListener("keydown",o=>{o.key==="Enter"&&i()}),e.addEventListener("blur",()=>{const o=e.dataset.valor,E=o==="pv"?t.pvMax:t.pmMax;e.value!==`${t[o]}/${E}`&&i()})}),$.querySelectorAll("button.passo-mini").forEach(e=>e.addEventListener("click",async()=>{const[i,o]=e.dataset.passo.split(":");await y(R(t,i,Number(o))),m()})),$.querySelectorAll("button.pip-mini").forEach(e=>e.addEventListener("click",async()=>{const[i,o]=e.dataset.pip.split(":");await y(M(t,i,Number(o))),m()})),(x=document.getElementById("dono"))==null||x.addEventListener("change",async e=>{const i=e.target.value;await y({...t,donoId:i===""?null:i}),m()})}d.onReady(async()=>{await m(),d.player.onChange(()=>{h||m()}),d.scene.items.onChange(()=>{var s;h||((s=document.activeElement)==null?void 0:s.tagName)!=="INPUT"&&m()})});
