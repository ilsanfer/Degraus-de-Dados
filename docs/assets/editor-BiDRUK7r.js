import{O as l,C as L,n as w,o as M,p as _,q as P,i as S,f as x,r as k,e as C,s as I,d as T,t as O,u as B}from"./recursos-BocW4ECm.js";/* empty css               */const y=new URLSearchParams(location.search).get("parte"),u=y==="pm"||y==="acoes"?y:"pv",c=document.getElementById("app");document.body.classList.add("editor-flutuante");let f=null,b=!1,m=!1;async function A(s){if(f){b=!0;try{await l.scene.items.updateItems([f],a=>{for(const i of a)i.metadata[L]={...s}})}finally{b=!1}}}function U(s){return s.replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a])}function H(s,a,i,r){const d=a==="pv"?i.pvMax:i.pmMax,e=r?"":"disabled";return`
  <div class="barrinha ${a}${r?"":" somente-leitura"}">
    <button class="passo-mini" data-passo="${a}:-1" ${e}
      aria-label="tirar 1 de ${s}">−</button>
    <div class="trilha">
      <div class="preenchimento ${a}" style="width:${S(i[a],d)*100}%"></div>
      <input class="valor-mini" data-valor="${a}" value="${i[a]}/${d}" ${e}
        inputmode="text" autocomplete="off" spellcheck="false"
        aria-label="${s} ${i[a]} de ${d}. Digite -3, +2 ou um valor e aperte Enter" />
    </div>
    <button class="passo-mini" data-passo="${a}:1" ${e}
      aria-label="somar 1 de ${s}">+</button>
  </div>`}function g(s,a,i,r){const d=a==="pa"?i.paMax:i.parMax,e=Array.from({length:d},($,v)=>`<button class="pip-mini ${a} ${v<i[a]?"aceso":""}" data-pip="${a}:${v}"
      ${r?"":"disabled"}
      aria-label="${s} ${v+1} de ${d}${v<i[a]?", aceso":", apagado"}"></button>`).join("");return`<div class="pips-mini ${a}${r?"":" somente-leitura"}">${e}</div>`}async function q(){u==="acoes"&&await Promise.all([l.popover.setWidth(x,m?k:C),l.popover.setHeight(x,m?I:T)]).catch(()=>{})}async function p(){var v,h;const s=await l.player.getSelection(),a=(s==null?void 0:s[0])??null;if(a!==f&&(m=!1),f=a,!f){c.innerHTML='<div class="barrinhas"><div class="barrinha aviso">Selecione um token.</div></div>';return}const[i]=await l.scene.items.getItems([f]);if(!i){c.innerHTML='<div class="barrinhas"><div class="barrinha aviso">Token não encontrado.</div></div>';return}const r={id:await l.player.getId(),papel:await l.player.getRole()},d=i.metadata[L],e=w(d),$=P(e,r);if(!d&&$&&u==="pv"&&await A({...B}),u==="pv"||u==="pm")c.innerHTML=`<div class="barrinhas">${H(u.toUpperCase(),u,e,$)}</div>`;else{if(m&&r.papel==="GM"){const t=await l.party.getPlayers(),o=[`<option value="" ${e.donoId===null?"selected":""}>Mestre</option>`].concat(t.filter(n=>n.role==="PLAYER").map(n=>`<option value="${n.id}" ${e.donoId===n.id?"selected":""}>${U(n.name)}</option>`)).join("");c.innerHTML=`
      <div class="barrinhas acoes expandida">
        <section class="secundarios">
          <select id="dono" aria-label="Dono do token">${o}</select>
          <button class="expandir" id="expandir" aria-expanded="true"
            aria-label="Fechar seletor de dono">−</button>
        </section>
      </div>`}else m=!1,c.innerHTML=`
      <div class="barrinhas acoes">
        ${g("PA","pa",e,$)}
        ${g("PAr","par",e,$)}
        ${r.papel==="GM"?`<button class="expandir" id="expandir" aria-expanded="false"
          aria-label="Abrir seletor de dono">+</button>`:""}
      </div>`;await q()}(v=document.getElementById("expandir"))==null||v.addEventListener("click",async()=>{m=!m,await p()}),c.querySelectorAll("input.valor-mini").forEach(t=>{t.addEventListener("focus",()=>t.select());const o=async()=>{const n=t.dataset.valor,E=n==="pv"?e.pvMax:e.pmMax,R=O(e,n,t.value);if(!R){t.classList.add("invalido"),t.title="Use -3, +2, um valor ou 10/20.",t.value=`${e[n]}/${E}`,t.select();return}await A(R),p()};t.addEventListener("keydown",n=>{n.key==="Enter"&&o()}),t.addEventListener("blur",()=>{const n=t.dataset.valor,E=n==="pv"?e.pvMax:e.pmMax;t.value!==`${e[n]}/${E}`&&o()})}),c.querySelectorAll("button.passo-mini").forEach(t=>t.addEventListener("click",async()=>{const[o,n]=t.dataset.passo.split(":");await A(M(e,o,Number(n))),p()})),c.querySelectorAll("button.pip-mini").forEach(t=>t.addEventListener("click",async()=>{const[o,n]=t.dataset.pip.split(":");await A(_(e,o,Number(n))),p()})),(h=document.getElementById("dono"))==null||h.addEventListener("change",async t=>{const o=t.target.value;await A({...e,donoId:o===""?null:o}),p()})}l.onReady(async()=>{await p(),l.player.onChange(()=>{b||p()}),l.scene.items.onChange(()=>{var s;b||((s=document.activeElement)==null?void 0:s.tagName)!=="INPUT"&&p()})});
