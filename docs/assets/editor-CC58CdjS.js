import{O as d,C as I,n as L,g as M,h as R,p as T,f as P,P as O,i as C,A as S,j as D,k as H}from"./recursos-D40kAYNH.js";/* empty css               */const u=document.getElementById("app");document.body.classList.add("editor-flutuante");let f=null,y=!1,m=!1;async function b(n){if(f){y=!0;try{await d.scene.items.updateItems([f],a=>{for(const s of a)s.metadata[I]={...n}})}finally{y=!1}}}function E(n){return n.replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a])}function A(n,a,s,r){const l=a==="pv"?s.pvMax:s.pmMax,e=r?"":"disabled";return`
  <div class="barrinha ${a}${r?"":" somente-leitura"}">
    <span class="selo ${a}">${n}</span>
    <button class="passo-mini" data-passo="${a}:-1" ${e}
      aria-label="tirar 1 de ${n}">−</button>
    <div class="trilha">
      <div class="preenchimento ${a}" style="width:${P(s[a],l)*100}%"></div>
      <input class="valor-mini" data-valor="${a}" value="${s[a]}/${l}" ${e}
        inputmode="text" autocomplete="off" spellcheck="false"
        aria-label="${n} ${s[a]} de ${l}. Digite -3, +2 ou um valor e aperte Enter" />
    </div>
    <button class="passo-mini" data-passo="${a}:1" ${e}
      aria-label="somar 1 de ${n}">+</button>
  </div>`}function w(n,a,s,r){const l=a==="pa"?s.paMax:s.parMax,e=Array.from({length:l},(p,$)=>`<button class="pip-mini ${a} ${$<s[a]?"aceso":""}" data-pip="${a}:${$}"
      ${r?"":"disabled"}
      aria-label="${n} ${$+1} de ${l}${$<s[a]?", aceso":", apagado"}"></button>`).join("");return`
  <div class="barrinha ${a}${r?"":" somente-leitura"}">
    <span class="selo ${a}">${n}</span>
    <div class="pips-mini">${e}</div>
    <span class="contagem">${s[a]}/${l}</span>
  </div>`}async function _(){await d.popover.setHeight(O,m?C:S).catch(()=>{})}async function v(){var g,h;const n=await d.player.getSelection(),a=(n==null?void 0:n[0])??null;if(a!==f&&(m=!1),f=a,!f){u.innerHTML='<div class="barrinhas"><div class="barrinha aviso">Selecione um token.</div></div>';return}const[s]=await d.scene.items.getItems([f]);if(!s){u.innerHTML='<div class="barrinhas"><div class="barrinha aviso">Token não encontrado.</div></div>';return}const r={id:await d.player.getId(),papel:await d.player.getRole()},l=s.metadata[I],e=L(l),p=T(e,r);!l&&p&&await b({...H});let $="";if(m){let t;if(r.papel==="GM"){const i=await d.party.getPlayers();t=`<label class="secundario-linha"><span>Dono</span><select id="dono">${[`<option value="" ${e.donoId===null?"selected":""}>Mestre (padrão)</option>`].concat(i.filter(c=>c.role==="PLAYER").map(c=>`<option value="${c.id}" ${e.donoId===c.id?"selected":""}>${E(c.name)}</option>`)).join("")}</select></label>`}else t=`<p class="secundario-texto">${p?"Você é o dono deste token e pode editar os recursos.":"Só o dono ou o mestre edita estes recursos."}</p>`;$=`
    <section class="secundarios" aria-label="Opções do token">
      ${t}
      <p class="secundario-texto">${p?"Clique no número e digite -3, +2, um valor ou 10/20, depois Enter.":"Você vê os valores, mas não pode alterá-los."}</p>
    </section>`}u.innerHTML=`
  <div class="barrinhas">
    ${A("PV","pv",e,p)}
    ${A("PM","pm",e,p)}
    ${w("PA","pa",e,p)}
    ${w("PAr","par",e,p)}
    <div class="rodape-mini">
      <span class="nome-token" id="mensagem" title="${E(s.name||"Token")}">${E(s.name||"Token")}</span>
      <button class="expandir" id="expandir" aria-expanded="${m}"
        aria-label="${m?"Fechar opções do token":"Abrir opções do token"}">${m?"−":"+"}</button>
    </div>
    ${$}
  </div>`,await _(),(g=document.getElementById("expandir"))==null||g.addEventListener("click",async()=>{m=!m,await v()}),u.querySelectorAll("input.valor-mini").forEach(t=>{t.addEventListener("focus",()=>t.select());const i=async()=>{const o=t.dataset.valor,c=o==="pv"?e.pvMax:e.pmMax,x=D(e,o,t.value);if(!x){const k=document.getElementById("mensagem");k.textContent="Use -3, +2, valor ou 10/20.",k.classList.add("erro-mini"),t.classList.add("invalido"),t.value=`${e[o]}/${c}`,t.select();return}await b(x),v()};t.addEventListener("keydown",o=>{o.key==="Enter"&&i()}),t.addEventListener("blur",()=>{const o=t.dataset.valor,c=o==="pv"?e.pvMax:e.pmMax;t.value!==`${e[o]}/${c}`&&i()})}),u.querySelectorAll("button.passo-mini").forEach(t=>t.addEventListener("click",async()=>{const[i,o]=t.dataset.passo.split(":");await b(M(e,i,Number(o))),v()})),u.querySelectorAll("button.pip-mini").forEach(t=>t.addEventListener("click",async()=>{const[i,o]=t.dataset.pip.split(":");await b(R(e,i,Number(o))),v()})),(h=document.getElementById("dono"))==null||h.addEventListener("change",async t=>{const i=t.target.value;await b({...e,donoId:i===""?null:i}),v()})}d.onReady(async()=>{await v(),d.player.onChange(()=>{y||v()}),d.scene.items.onChange(()=>{var n;y||((n=document.activeElement)==null?void 0:n.tagName)!=="INPUT"&&v()})});
