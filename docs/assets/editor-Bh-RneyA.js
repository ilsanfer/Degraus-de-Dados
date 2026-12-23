import{O as l,C,n as I,m as P,o as O,p as T,q as B,g as H,d as k,r as U,c as D,s as q,b as G,t as j,u as N}from"./recursos-wAB_sD6d.js";/* empty css               */const g=new URLSearchParams(location.search).get("parte"),b=g==="pm"||g==="acoes"?g:"pv",f=document.getElementById("app");document.body.classList.add("editor-flutuante");let E=null,R=!1,u=!1,A=!1,L=0;const y=()=>{var n;return T(A,(n=document.activeElement)==null?void 0:n.tagName)};async function h(n){if(E){R=!0;try{await l.scene.items.updateItems([E],e=>{for(const s of e)s.metadata[C]={...n}})}finally{R=!1}}}function F(n){return n.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function V(n,e,s,v){const d=e==="pv"?s.pvMax:s.pmMax,m=v?"":"disabled";return`
  <div class="barrinha ${e}${v?"":" somente-leitura"}">
    <button class="passo-mini" data-passo="${e}:-1" ${m}
      aria-label="tirar 1 de ${n}">−</button>
    <div class="trilha">
      <div class="preenchimento ${e}" style="width:${H(s[e],d)*100}%"></div>
      <input type="text" tabindex="0" class="valor-mini" data-valor="${e}" value="${s[e]}/${d}" ${m}
        inputmode="text" autocomplete="off" spellcheck="false"
        aria-label="${n} ${s[e]} de ${d}. Digite -3, +2 ou um valor e aperte Enter" />
    </div>
    <button class="passo-mini" data-passo="${e}:1" ${m}
      aria-label="somar 1 de ${n}">+</button>
  </div>`}function _(n,e,s,v){const d=e==="pa"?s.paMax:s.parMax,m=Array.from({length:d},(t,c)=>`<button class="pip-mini ${e} ${c<s[e]?"aceso":""}" data-pip="${e}:${c}"
      ${v?"":"disabled"}
      aria-label="${n} ${c+1} de ${d}${c<s[e]?", aceso":", apagado"}"></button>`).join("");return`<div class="pips-mini ${e}${v?"":" somente-leitura"}">${m}</div>`}async function z(){b==="acoes"&&await Promise.all([l.popover.setWidth(k,u?U:D),l.popover.setHeight(k,u?q:G)]).catch(()=>{})}async function p(){var w,M;if(y())return;const n=++L,e=await l.player.getSelection();if(n!==L||y())return;const s=(e==null?void 0:e[0])??null;if(s!==E&&(u=!1),E=s,!E){f.innerHTML='<div class="barrinhas"><div class="barrinha aviso">Selecione um token.</div></div>';return}const[v]=await l.scene.items.getItems([E]);if(!v){f.innerHTML='<div class="barrinhas"><div class="barrinha aviso">Token não encontrado.</div></div>';return}const d={id:await l.player.getId(),papel:await l.player.getRole()};if(n!==L||y())return;const m=v.metadata[C],t=I(m),c=B(t,d);if(!m&&c&&b==="pv"&&await h({...N}),b==="pv"||b==="pm")f.innerHTML=`<div class="barrinhas">${V(b.toUpperCase(),b,t,c)}</div>`;else{if(u&&d.papel==="GM"){const a=await l.party.getPlayers(),o=[`<option value="" ${t.donoId===null?"selected":""}>Mestre</option>`].concat(a.filter(i=>i.role==="PLAYER").map(i=>`<option value="${i.id}" ${t.donoId===i.id?"selected":""}>${F(i.name)}</option>`)).join("");f.innerHTML=`
      <div class="barrinhas acoes expandida">
        <section class="secundarios">
          <select id="dono" aria-label="Dono do token">${o}</select>
          <button class="expandir" id="expandir" aria-expanded="true"
            aria-label="Fechar seletor de dono">−</button>
        </section>
      </div>`}else u=!1,f.innerHTML=`
      <div class="barrinhas acoes">
        ${_("PA","pa",t,c)}
        ${_("PAr","par",t,c)}
        ${d.papel==="GM"?`<button class="expandir" id="expandir" aria-expanded="false"
          aria-label="Abrir seletor de dono">+</button>`:""}
      </div>`;await z()}(w=document.getElementById("expandir"))==null||w.addEventListener("click",async()=>{u=!u,await p()}),f.querySelectorAll("input.valor-mini").forEach(a=>{let o=!1;const i=()=>{A=!0,document.activeElement!==a&&a.focus({preventScroll:!0}),a.select()};a.addEventListener("pointerdown",r=>{a.disabled||(r.preventDefault(),i())}),a.addEventListener("click",()=>{a.disabled||i()}),a.addEventListener("focus",()=>{A=!0,a.select()});const S=async()=>{if(o)return;const r=a.dataset.valor,$=r==="pv"?t.pvMax:t.pmMax,x=j(t,r,a.value);if(!x){a.classList.add("invalido"),a.title="Use -3, +2, um valor ou 10/20.",a.value=`${t[r]}/${$}`,i();return}o=!0,A=!1,a.blur(),await h(x),p()};a.addEventListener("keydown",r=>{if(r.key==="Enter"&&(r.preventDefault(),S()),r.key==="Escape"){const $=a.dataset.valor,x=$==="pv"?t.pvMax:t.pmMax;o=!0,A=!1,a.value=`${t[$]}/${x}`,a.blur(),p()}}),a.addEventListener("blur",()=>{if(o)return;const r=a.dataset.valor,$=r==="pv"?t.pvMax:t.pmMax;a.value!==`${t[r]}/${$}`?S():A=!1})}),f.querySelectorAll("button.passo-mini").forEach(a=>a.addEventListener("click",async()=>{const[o,i]=a.dataset.passo.split(":");await h(P(t,o,Number(i))),p()})),f.querySelectorAll("button.pip-mini").forEach(a=>a.addEventListener("click",async()=>{const[o,i]=a.dataset.pip.split(":");await h(O(t,o,Number(i))),p()})),(M=document.getElementById("dono"))==null||M.addEventListener("change",async a=>{const o=a.target.value;await h({...t,donoId:o===""?null:o}),p()})}l.onReady(async()=>{await p(),l.player.onChange(()=>{!R&&!y()&&p()}),l.scene.items.onChange(()=>{!R&&!y()&&p()})});
