import{O as i,b as B,i as H,c as w,n as M,y as D,C as U,z as T,g as G,v as k,B as N,u as q,F as j,t as F,G as O,H as V,J as z,K as J}from"./reconciliacao-DfBtNqw7.js";/* empty css               */const x=new URLSearchParams(location.search).get("parte"),$=x==="pm"||x==="acoes"?x:"pv",u=document.getElementById("app");document.body.classList.add("editor-flutuante");let h=null,R=!1,f=!1,E=!1,L=0;const g=()=>{var t;return D(E,(t=document.activeElement)==null?void 0:t.tagName)};async function y(t){if(h){R=!0;try{const e={id:await i.player.getId(),papel:await i.player.getRole()};await i.scene.items.updateItems([h],s=>{for(const c of s){const r=M(c.metadata[w]);if(!T(r,e))return;c.metadata[w]={...M(t(r))}}})}finally{R=!1}}}function K(t){return t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function W(t,e,s,c){const r=e==="pv"?s.pvMax:s.pmMax,m=c?"":"disabled";return`
  <div class="barrinha ${e}${c?"":" somente-leitura"}">
    <button class="passo-mini" data-passo="${e}:-1" ${m}
      aria-label="tirar 1 de ${t}">−</button>
    <div class="trilha">
      <div class="preenchimento ${e}" style="width:${G(s[e],r)*100}%"></div>
      <input type="text" tabindex="0" class="valor-mini" data-valor="${e}" value="${s[e]}/${r}" ${m}
        inputmode="text" autocomplete="off" spellcheck="false"
        aria-label="${t} ${s[e]} de ${r}. Digite -3, +2 ou um valor e aperte Enter" />
    </div>
    <button class="passo-mini" data-passo="${e}:1" ${m}
      aria-label="somar 1 de ${t}">+</button>
  </div>`}function P(t,e,s,c){const r=e==="pa"?s.paMax:s.parMax,m=Array.from({length:r},(n,p)=>`<button class="pip-mini ${e} ${p<s[e]?"aceso":""}" data-pip="${e}:${p}"
      ${c?"":"disabled"}
      aria-label="${t} ${p+1} de ${r}${p<s[e]?", aceso":", apagado"}"></button>`).join("");return`<div class="pips-mini ${e}${c?"":" somente-leitura"}">${m}</div>`}async function Y(){$==="acoes"&&await Promise.all([i.popover.setWidth(k,f?N:q),i.popover.setHeight(k,f?j:F)]).catch(()=>{})}async function v(){var I,C;if(g())return;const t=++L,e=await i.player.getSelection();if(t!==L||g())return;const s=(e==null?void 0:e[0])??null;if(s!==h&&(f=!1),h=s,!h){u.innerHTML='<div class="barrinhas"><div class="barrinha aviso">Selecione um token.</div></div>';return}const[c]=await i.scene.items.getItems([h]);if(!c){u.innerHTML='<div class="barrinhas"><div class="barrinha aviso">Token não encontrado.</div></div>';return}const r={id:await i.player.getId(),papel:await i.player.getRole()};if(t!==L||g())return;const m=c.metadata[w],n=M(m),p=T(n,r);if(!m&&p&&$==="pv"&&await y(()=>({...V})),$==="pv"||$==="pm")u.innerHTML=`<div class="barrinhas">${W($.toUpperCase(),$,n,p)}</div>`;else{if(f&&r.papel==="GM"){const a=await i.party.getPlayers(),l=[`<option value="" ${n.donoId===null?"selected":""}>Mestre</option>`].concat(a.filter(o=>o.role==="PLAYER").map(o=>`<option value="${o.id}" ${n.donoId===o.id?"selected":""}>${K(o.name)}</option>`)).join("");u.innerHTML=`
      <div class="barrinhas acoes expandida">
        <section class="secundarios">
          <select id="dono" aria-label="Dono do token">${l}</select>
          <button class="expandir" id="expandir" aria-expanded="true"
            aria-label="Fechar seletor de dono">☰</button>
        </section>
      </div>`}else f=!1,u.innerHTML=`
      <div class="barrinhas acoes">
        ${P("PA","pa",n,p)}
        ${P("PAr","par",n,p)}
        ${r.papel==="GM"?`<button class="expandir" id="expandir" aria-expanded="false"
          aria-label="Abrir mais opções">☰</button>`:""}
      </div>`;await Y()}(I=document.getElementById("expandir"))==null||I.addEventListener("click",async()=>{f=!f,await v(),await i.broadcast.sendMessage(B,{tipo:"editor-redimensionou"},{destination:"LOCAL"}).catch(()=>{})}),u.querySelectorAll("input.valor-mini").forEach(a=>{let l=!1;const o=()=>{E=!0,document.activeElement!==a&&a.focus({preventScroll:!0}),a.select()};a.addEventListener("pointerdown",d=>{a.disabled||(d.preventDefault(),o())}),a.addEventListener("click",()=>{a.disabled||o()}),a.addEventListener("focus",()=>{E=!0,a.select()});const A=async()=>{if(l)return;const d=a.dataset.valor,b=d==="pv"?n.pvMax:n.pmMax;if(!O(n,d,a.value)){a.classList.add("invalido"),a.title="Use -3, +2, um valor ou 10/20.",a.value=`${n[d]}/${b}`,o();return}l=!0,E=!1,a.blur(),await y(_=>O(_,d,a.value)??_),v()};a.addEventListener("keydown",d=>{if(d.key==="Enter"&&(d.preventDefault(),A()),d.key==="Escape"){const b=a.dataset.valor,S=b==="pv"?n.pvMax:n.pmMax;l=!0,E=!1,a.value=`${n[b]}/${S}`,a.blur(),v()}}),a.addEventListener("blur",()=>{if(l)return;const d=a.dataset.valor,b=d==="pv"?n.pvMax:n.pmMax;a.value!==`${n[d]}/${b}`?A():E=!1})}),u.querySelectorAll("button.passo-mini").forEach(a=>a.addEventListener("click",async()=>{const[l,o]=a.dataset.passo.split(":");await y(A=>z(A,l,Number(o))),v()})),u.querySelectorAll("button.pip-mini").forEach(a=>a.addEventListener("click",async()=>{const[l,o]=a.dataset.pip.split(":");await y(A=>J(A,l,Number(o))),v()})),(C=document.getElementById("dono"))==null||C.addEventListener("change",async a=>{const l=a.target.value;await y(o=>({...o,donoId:l===""?null:l})),v()})}i.onReady(async()=>{await v(),await i.broadcast.sendMessage(B,{tipo:"editor-pronto"},{destination:"LOCAL"}).catch(()=>{}),i.player.onChange(()=>{!R&&!g()&&v()});let t="";i.scene.items.onChange(e=>{const s=H(e,U);s!==t&&(t=s,!R&&!g()&&v())})});
