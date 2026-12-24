import{O as d,e as w,n as M,o as B,p as T,h as H,d as P,q as U,c as D,r as q,b as G,s as C,t as j,u as N,v as F}from"./recursos-Bnwkr-Al.js";/* empty css               */const g=new URLSearchParams(location.search).get("parte"),A=g==="pm"||g==="acoes"?g:"pv",u=document.getElementById("app");document.body.classList.add("editor-flutuante");let h=null,x=!1,f=!1,E=!1,L=0;const R=()=>{var n;return B(E,(n=document.activeElement)==null?void 0:n.tagName)};async function y(n){if(h){x=!0;try{const e={id:await d.player.getId(),papel:await d.player.getRole()};await d.scene.items.updateItems([h],s=>{for(const c of s){const i=M(c.metadata[w]);if(!T(i,e))return;c.metadata[w]={...M(n(i))}}})}finally{x=!1}}}function V(n){return n.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function z(n,e,s,c){const i=e==="pv"?s.pvMax:s.pmMax,m=c?"":"disabled";return`
  <div class="barrinha ${e}${c?"":" somente-leitura"}">
    <button class="passo-mini" data-passo="${e}:-1" ${m}
      aria-label="tirar 1 de ${n}">−</button>
    <div class="trilha">
      <div class="preenchimento ${e}" style="width:${H(s[e],i)*100}%"></div>
      <input type="text" tabindex="0" class="valor-mini" data-valor="${e}" value="${s[e]}/${i}" ${m}
        inputmode="text" autocomplete="off" spellcheck="false"
        aria-label="${n} ${s[e]} de ${i}. Digite -3, +2 ou um valor e aperte Enter" />
    </div>
    <button class="passo-mini" data-passo="${e}:1" ${m}
      aria-label="somar 1 de ${n}">+</button>
  </div>`}function O(n,e,s,c){const i=e==="pa"?s.paMax:s.parMax,m=Array.from({length:i},(t,p)=>`<button class="pip-mini ${e} ${p<s[e]?"aceso":""}" data-pip="${e}:${p}"
      ${c?"":"disabled"}
      aria-label="${n} ${p+1} de ${i}${p<s[e]?", aceso":", apagado"}"></button>`).join("");return`<div class="pips-mini ${e}${c?"":" somente-leitura"}">${m}</div>`}async function W(){A==="acoes"&&await Promise.all([d.popover.setWidth(P,f?U:D),d.popover.setHeight(P,f?q:G)]).catch(()=>{})}async function v(){var S,k;if(R())return;const n=++L,e=await d.player.getSelection();if(n!==L||R())return;const s=(e==null?void 0:e[0])??null;if(s!==h&&(f=!1),h=s,!h){u.innerHTML='<div class="barrinhas"><div class="barrinha aviso">Selecione um token.</div></div>';return}const[c]=await d.scene.items.getItems([h]);if(!c){u.innerHTML='<div class="barrinhas"><div class="barrinha aviso">Token não encontrado.</div></div>';return}const i={id:await d.player.getId(),papel:await d.player.getRole()};if(n!==L||R())return;const m=c.metadata[w],t=M(m),p=T(t,i);if(!m&&p&&A==="pv"&&await y(()=>({...j})),A==="pv"||A==="pm")u.innerHTML=`<div class="barrinhas">${z(A.toUpperCase(),A,t,p)}</div>`;else{if(f&&i.papel==="GM"){const a=await d.party.getPlayers(),r=[`<option value="" ${t.donoId===null?"selected":""}>Mestre</option>`].concat(a.filter(o=>o.role==="PLAYER").map(o=>`<option value="${o.id}" ${t.donoId===o.id?"selected":""}>${V(o.name)}</option>`)).join("");u.innerHTML=`
      <div class="barrinhas acoes expandida">
        <section class="secundarios">
          <select id="dono" aria-label="Dono do token">${r}</select>
          <button class="expandir" id="expandir" aria-expanded="true"
            aria-label="Fechar seletor de dono">☰</button>
        </section>
      </div>`}else f=!1,u.innerHTML=`
      <div class="barrinhas acoes">
        ${O("PA","pa",t,p)}
        ${O("PAr","par",t,p)}
        ${i.papel==="GM"?`<button class="expandir" id="expandir" aria-expanded="false"
          aria-label="Abrir mais opções">☰</button>`:""}
      </div>`;await W()}(S=document.getElementById("expandir"))==null||S.addEventListener("click",async()=>{f=!f,await v()}),u.querySelectorAll("input.valor-mini").forEach(a=>{let r=!1;const o=()=>{E=!0,document.activeElement!==a&&a.focus({preventScroll:!0}),a.select()};a.addEventListener("pointerdown",l=>{a.disabled||(l.preventDefault(),o())}),a.addEventListener("click",()=>{a.disabled||o()}),a.addEventListener("focus",()=>{E=!0,a.select()});const $=async()=>{if(r)return;const l=a.dataset.valor,b=l==="pv"?t.pvMax:t.pmMax;if(!C(t,l,a.value)){a.classList.add("invalido"),a.title="Use -3, +2, um valor ou 10/20.",a.value=`${t[l]}/${b}`,o();return}r=!0,E=!1,a.blur(),await y(I=>C(I,l,a.value)??I),v()};a.addEventListener("keydown",l=>{if(l.key==="Enter"&&(l.preventDefault(),$()),l.key==="Escape"){const b=a.dataset.valor,_=b==="pv"?t.pvMax:t.pmMax;r=!0,E=!1,a.value=`${t[b]}/${_}`,a.blur(),v()}}),a.addEventListener("blur",()=>{if(r)return;const l=a.dataset.valor,b=l==="pv"?t.pvMax:t.pmMax;a.value!==`${t[l]}/${b}`?$():E=!1})}),u.querySelectorAll("button.passo-mini").forEach(a=>a.addEventListener("click",async()=>{const[r,o]=a.dataset.passo.split(":");await y($=>N($,r,Number(o))),v()})),u.querySelectorAll("button.pip-mini").forEach(a=>a.addEventListener("click",async()=>{const[r,o]=a.dataset.pip.split(":");await y($=>F($,r,Number(o))),v()})),(k=document.getElementById("dono"))==null||k.addEventListener("change",async a=>{const r=a.target.value;await y(o=>({...o,donoId:r===""?null:r})),v()})}d.onReady(async()=>{await v(),d.player.onChange(()=>{!x&&!R()&&v()}),d.scene.items.onChange(()=>{!x&&!R()&&v()})});
