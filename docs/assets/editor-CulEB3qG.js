import{O as i,a as B,b as w,n as M,z as H,B as T,f as U,w as I,F as D,v as G,G as q,u as N,H as O,J as j,K as F,M as z}from"./recursos-BNuZrWgA.js";/* empty css               */const x=new URLSearchParams(location.search).get("parte"),$=x==="pm"||x==="acoes"?x:"pv",u=document.getElementById("app");document.body.classList.add("editor-flutuante");let h=null,R=!1,f=!1,E=!1,L=0;const g=()=>{var n;return H(E,(n=document.activeElement)==null?void 0:n.tagName)};async function y(n){if(h){R=!0;try{const e={id:await i.player.getId(),papel:await i.player.getRole()};await i.scene.items.updateItems([h],s=>{for(const c of s){const r=M(c.metadata[w]);if(!T(r,e))return;c.metadata[w]={...M(n(r))}}})}finally{R=!1}}}function V(n){return n.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function J(n,e,s,c){const r=e==="pv"?s.pvMax:s.pmMax,m=c?"":"disabled";return`
  <div class="barrinha ${e}${c?"":" somente-leitura"}">
    <button class="passo-mini" data-passo="${e}:-1" ${m}
      aria-label="tirar 1 de ${n}">−</button>
    <div class="trilha">
      <div class="preenchimento ${e}" style="width:${U(s[e],r)*100}%"></div>
      <input type="text" tabindex="0" class="valor-mini" data-valor="${e}" value="${s[e]}/${r}" ${m}
        inputmode="text" autocomplete="off" spellcheck="false"
        aria-label="${n} ${s[e]} de ${r}. Digite -3, +2 ou um valor e aperte Enter" />
    </div>
    <button class="passo-mini" data-passo="${e}:1" ${m}
      aria-label="somar 1 de ${n}">+</button>
  </div>`}function P(n,e,s,c){const r=e==="pa"?s.paMax:s.parMax,m=Array.from({length:r},(t,p)=>`<button class="pip-mini ${e} ${p<s[e]?"aceso":""}" data-pip="${e}:${p}"
      ${c?"":"disabled"}
      aria-label="${n} ${p+1} de ${r}${p<s[e]?", aceso":", apagado"}"></button>`).join("");return`<div class="pips-mini ${e}${c?"":" somente-leitura"}">${m}</div>`}async function K(){$==="acoes"&&await Promise.all([i.popover.setWidth(I,f?D:G),i.popover.setHeight(I,f?q:N)]).catch(()=>{})}async function v(){var S,_;if(g())return;const n=++L,e=await i.player.getSelection();if(n!==L||g())return;const s=(e==null?void 0:e[0])??null;if(s!==h&&(f=!1),h=s,!h){u.innerHTML='<div class="barrinhas"><div class="barrinha aviso">Selecione um token.</div></div>';return}const[c]=await i.scene.items.getItems([h]);if(!c){u.innerHTML='<div class="barrinhas"><div class="barrinha aviso">Token não encontrado.</div></div>';return}const r={id:await i.player.getId(),papel:await i.player.getRole()};if(n!==L||g())return;const m=c.metadata[w],t=M(m),p=T(t,r);if(!m&&p&&$==="pv"&&await y(()=>({...j})),$==="pv"||$==="pm")u.innerHTML=`<div class="barrinhas">${J($.toUpperCase(),$,t,p)}</div>`;else{if(f&&r.papel==="GM"){const a=await i.party.getPlayers(),l=[`<option value="" ${t.donoId===null?"selected":""}>Mestre</option>`].concat(a.filter(o=>o.role==="PLAYER").map(o=>`<option value="${o.id}" ${t.donoId===o.id?"selected":""}>${V(o.name)}</option>`)).join("");u.innerHTML=`
      <div class="barrinhas acoes expandida">
        <section class="secundarios">
          <select id="dono" aria-label="Dono do token">${l}</select>
          <button class="expandir" id="expandir" aria-expanded="true"
            aria-label="Fechar seletor de dono">☰</button>
        </section>
      </div>`}else f=!1,u.innerHTML=`
      <div class="barrinhas acoes">
        ${P("PA","pa",t,p)}
        ${P("PAr","par",t,p)}
        ${r.papel==="GM"?`<button class="expandir" id="expandir" aria-expanded="false"
          aria-label="Abrir mais opções">☰</button>`:""}
      </div>`;await K()}(S=document.getElementById("expandir"))==null||S.addEventListener("click",async()=>{f=!f,await v(),await i.broadcast.sendMessage(B,{tipo:"editor-redimensionou"},{destination:"LOCAL"}).catch(()=>{})}),u.querySelectorAll("input.valor-mini").forEach(a=>{let l=!1;const o=()=>{E=!0,document.activeElement!==a&&a.focus({preventScroll:!0}),a.select()};a.addEventListener("pointerdown",d=>{a.disabled||(d.preventDefault(),o())}),a.addEventListener("click",()=>{a.disabled||o()}),a.addEventListener("focus",()=>{E=!0,a.select()});const b=async()=>{if(l)return;const d=a.dataset.valor,A=d==="pv"?t.pvMax:t.pmMax;if(!O(t,d,a.value)){a.classList.add("invalido"),a.title="Use -3, +2, um valor ou 10/20.",a.value=`${t[d]}/${A}`,o();return}l=!0,E=!1,a.blur(),await y(C=>O(C,d,a.value)??C),v()};a.addEventListener("keydown",d=>{if(d.key==="Enter"&&(d.preventDefault(),b()),d.key==="Escape"){const A=a.dataset.valor,k=A==="pv"?t.pvMax:t.pmMax;l=!0,E=!1,a.value=`${t[A]}/${k}`,a.blur(),v()}}),a.addEventListener("blur",()=>{if(l)return;const d=a.dataset.valor,A=d==="pv"?t.pvMax:t.pmMax;a.value!==`${t[d]}/${A}`?b():E=!1})}),u.querySelectorAll("button.passo-mini").forEach(a=>a.addEventListener("click",async()=>{const[l,o]=a.dataset.passo.split(":");await y(b=>F(b,l,Number(o))),v()})),u.querySelectorAll("button.pip-mini").forEach(a=>a.addEventListener("click",async()=>{const[l,o]=a.dataset.pip.split(":");await y(b=>z(b,l,Number(o))),v()})),(_=document.getElementById("dono"))==null||_.addEventListener("change",async a=>{const l=a.target.value;await y(o=>({...o,donoId:l===""?null:l})),v()})}i.onReady(async()=>{await v(),await i.broadcast.sendMessage(B,{tipo:"editor-pronto"},{destination:"LOCAL"}).catch(()=>{}),i.player.onChange(()=>{!R&&!g()&&v()}),i.scene.items.onChange(()=>{!R&&!g()&&v()})});
