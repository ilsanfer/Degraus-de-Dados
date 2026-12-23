import{O as l,C as w,n as x,o as k,p as M,q as _,i as P,f as g,r as S,e as C,s as I,d as O,t as T,u as B}from"./recursos-bxA_WfJE.js";/* empty css               */const y=new URLSearchParams(location.search).get("parte"),$=y==="pm"||y==="acoes"?y:"pv",u=document.getElementById("app");document.body.classList.add("editor-flutuante");let f=null,E=!1,c=!1;async function b(n){if(f){E=!0;try{await l.scene.items.updateItems([f],a=>{for(const s of a)s.metadata[w]={...n}})}finally{E=!1}}}function U(n){return n.replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a])}function H(n,a,s,p){const r=a==="pv"?s.pvMax:s.pmMax,t=p?"":"disabled";return`
  <div class="barrinha ${a}${p?"":" somente-leitura"}">
    <button class="passo-mini" data-passo="${a}:-1" ${t}
      aria-label="tirar 1 de ${n}">−</button>
    <div class="trilha">
      <div class="preenchimento ${a}" style="width:${P(s[a],r)*100}%"></div>
      <input class="valor-mini" data-valor="${a}" value="${s[a]}/${r}" ${t}
        inputmode="text" autocomplete="off" spellcheck="false"
        aria-label="${n} ${s[a]} de ${r}. Digite -3, +2 ou um valor e aperte Enter" />
    </div>
    <button class="passo-mini" data-passo="${a}:1" ${t}
      aria-label="somar 1 de ${n}">+</button>
  </div>`}function L(n,a,s,p){const r=a==="pa"?s.paMax:s.parMax,t=Array.from({length:r},(A,m)=>`<button class="pip-mini ${a} ${m<s[a]?"aceso":""}" data-pip="${a}:${m}"
      ${p?"":"disabled"}
      aria-label="${n} ${m+1} de ${r}${m<s[a]?", aceso":", apagado"}"></button>`).join("");return`<div class="pips-mini ${a}${p?"":" somente-leitura"}">${t}</div>`}async function q(){$==="acoes"&&await Promise.all([l.popover.setWidth(g,c?S:C),l.popover.setHeight(g,c?I:O)]).catch(()=>{})}async function v(){var m,h;const n=await l.player.getSelection(),a=(n==null?void 0:n[0])??null;if(a!==f&&(c=!1),f=a,!f){u.innerHTML='<div class="barrinhas"><div class="barrinha aviso">Selecione um token.</div></div>';return}const[s]=await l.scene.items.getItems([f]);if(!s){u.innerHTML='<div class="barrinhas"><div class="barrinha aviso">Token não encontrado.</div></div>';return}const p={id:await l.player.getId(),papel:await l.player.getRole()},r=s.metadata[w],t=x(r),A=_(t,p);if(!r&&A&&$==="pv"&&await b({...B}),$==="pv"||$==="pm")u.innerHTML=`<div class="barrinhas">${H($.toUpperCase(),$,t,A)}</div>`;else{let e="";if(c&&p.papel==="GM"){const o=await l.party.getPlayers();e=`<section class="secundarios"><select id="dono" aria-label="Dono do token">${[`<option value="" ${t.donoId===null?"selected":""}>Mestre (padrão)</option>`].concat(o.filter(d=>d.role==="PLAYER").map(d=>`<option value="${d.id}" ${t.donoId===d.id?"selected":""}>${U(d.name)}</option>`)).join("")}</select></section>`}u.innerHTML=`
    <div class="barrinhas acoes">
      ${L("PA","pa",t,A)}
      ${L("PAr","par",t,A)}
      <button class="expandir" id="expandir" aria-expanded="${c}"
        aria-label="${c?"Fechar opções do token":"Abrir opções do token"}">${c?"−":"+"}</button>
      ${e}
    </div>`,await q()}(m=document.getElementById("expandir"))==null||m.addEventListener("click",async()=>{c=!c,await v()}),u.querySelectorAll("input.valor-mini").forEach(e=>{e.addEventListener("focus",()=>e.select());const o=async()=>{const i=e.dataset.valor,d=i==="pv"?t.pvMax:t.pmMax,R=T(t,i,e.value);if(!R){e.classList.add("invalido"),e.title="Use -3, +2, um valor ou 10/20.",e.value=`${t[i]}/${d}`,e.select();return}await b(R),v()};e.addEventListener("keydown",i=>{i.key==="Enter"&&o()}),e.addEventListener("blur",()=>{const i=e.dataset.valor,d=i==="pv"?t.pvMax:t.pmMax;e.value!==`${t[i]}/${d}`&&o()})}),u.querySelectorAll("button.passo-mini").forEach(e=>e.addEventListener("click",async()=>{const[o,i]=e.dataset.passo.split(":");await b(k(t,o,Number(i))),v()})),u.querySelectorAll("button.pip-mini").forEach(e=>e.addEventListener("click",async()=>{const[o,i]=e.dataset.pip.split(":");await b(M(t,o,Number(i))),v()})),(h=document.getElementById("dono"))==null||h.addEventListener("change",async e=>{const o=e.target.value;await b({...t,donoId:o===""?null:o}),v()})}l.onReady(async()=>{await v(),l.player.onChange(()=>{E||v()}),l.scene.items.onChange(()=>{var n;E||((n=document.activeElement)==null?void 0:n.tagName)!=="INPUT"&&v()})});
