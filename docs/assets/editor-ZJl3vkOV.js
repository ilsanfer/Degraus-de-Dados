import{O as l,C as g,n as h,e as w,g as M,p as x,f as I,h as P,P as A}from"./recursos-CiBBv98V.js";/* empty css               */const v=document.getElementById("app");let m=null,u=!1;async function $(n){if(m){u=!0;try{await l.scene.items.updateItems([m],e=>{for(const o of e)o.metadata[g]={...n}})}finally{u=!1}}}function E(n,e,o,d){const a=e==="pv"?o.pvMax:o.pmMax;return`
  <div class="linha">
    <span class="rotulo ${e}">${n}</span>
    <button class="passo" data-passo="${e}:-1" ${d?"":"disabled"} aria-label="tirar 1 de ${n}">−</button>
    <input class="valor" data-valor="${e}" value="${o[e]}/${a}" ${d?"":"disabled"}
      aria-label="${n}: digite -3, +2 ou um valor e aperte Enter" />
    <button class="passo" data-passo="${e}:1" ${d?"":"disabled"} aria-label="somar 1 de ${n}">+</button>
    <div class="barra"><div class="${e}" style="width:${I(o[e],a)*100}%"></div></div>
  </div>`}function b(n,e,o,d){const a=e==="pa"?o.paMax:o.parMax,r=Array.from({length:a},(f,p)=>`<button class="pip ${e} ${p<o[e]?"aceso":""}" data-pip="${e}:${p}"
      ${d?"":"disabled"} aria-label="${n} ${p+1} de ${a}"></button>`).join("");return`
  <div class="linha">
    <span class="rotulo ${e}">${n}</span>
    <div class="pips">${r}</div>
    <span class="dica">${o[e]}/${a}</span>
  </div>`}async function c(){var p;const n=await l.player.getSelection();if(m=(n==null?void 0:n[0])??null,!m){v.innerHTML='<div class="cartao"><p>Selecione um token.</p></div>';return}const[e]=await l.scene.items.getItems([m]);if(!e){v.innerHTML='<div class="cartao"><p>Token não encontrado.</p></div>';return}const o={id:await l.player.getId(),papel:await l.player.getRole()},d=e.metadata[g],a=h(d),r=x(a,o);!d&&r&&await $({...A});let f="";if(o.papel==="GM"){const t=await l.party.getPlayers();f=`<div class="linha"><span class="rotulo">Dono</span><select id="dono">${[`<option value="" ${a.donoId===null?"selected":""}>Mestre (padrão)</option>`].concat(t.filter(s=>s.role==="PLAYER").map(s=>`<option value="${s.id}" ${a.donoId===s.id?"selected":""}>${s.name}</option>`)).join("")}</select></div>`}v.innerHTML=`
  <div class="cartao">
    <h1>${e.name||"Token"}</h1>
    ${E("PV","pv",a,r)}
    ${E("PM","pm",a,r)}
    ${b("PA","pa",a,r)}
    ${b("PAr","par",a,r)}
    ${f}
    <div class="erro" id="erro"></div>
    <p class="dica">${r?"Clique no número e digite -3, +2, um valor ou 10/20, depois Enter.":"Você vê os valores, mas só o dono ou o mestre edita."}</p>
  </div>`,v.querySelectorAll("input.valor").forEach(t=>{t.addEventListener("focus",()=>t.select());const i=async()=>{const s=t.dataset.valor,y=P(a,s,t.value);if(!y){document.getElementById("erro").textContent="Não entendi. Use -3, +2, um valor ou 10/20.",t.value=`${a[s]}/${s==="pv"?a.pvMax:a.pmMax}`;return}await $(y),c()};t.addEventListener("keydown",s=>{s.key==="Enter"&&i()}),t.addEventListener("blur",()=>{t.value!==`${a[t.dataset.valor]}/${t.dataset.valor==="pv"?a.pvMax:a.pmMax}`&&i()})}),v.querySelectorAll("button.passo").forEach(t=>t.addEventListener("click",async()=>{const[i,s]=t.dataset.passo.split(":");await $(w(a,i,Number(s))),c()})),v.querySelectorAll("button.pip").forEach(t=>t.addEventListener("click",async()=>{const[i,s]=t.dataset.pip.split(":");await $(M(a,i,Number(s))),c()})),(p=document.getElementById("dono"))==null||p.addEventListener("change",async t=>{const i=t.target.value;await $({...a,donoId:i===""?null:i}),c()})}l.onReady(async()=>{await c(),l.player.onChange(()=>{u||c()}),l.scene.items.onChange(()=>{var n;u||((n=document.activeElement)==null?void 0:n.tagName)!=="INPUT"&&c()})});
