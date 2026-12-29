import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as r}from"./constantes-BP5Qp0vl.js";import{q as T,f as D,d as O,C as A,e as R,k as I,n as x}from"./selos-condicoes-CyDEBcsD.js";import{p as z,B as G,i as H}from"./ficha-DL5NutLx.js";import{e as V}from"./texto-sentFWZL.js";import"./iniciativa-D3EmhZtE.js";const t=document.getElementById("app"),o=V;let v=!1,g="leve",p="",h=!1,$=!1;const L={leve:"leve",media:"média",grave:"grave"};function u(e){t.innerHTML=`<div class="cond-menu"><h1>Condições</h1>
    <p class="sub">${o(e)}</p></div>`}async function c(){if(h){$=!0;return}h=!0;try{const e=await r.player.getSelection().catch(()=>{});if((e==null?void 0:e.length)!==1){u("Selecione um token para ver as condições dele.");return}const s=e[0],[d,l]=await Promise.all([r.scene.items.getItems([s]).then(m=>m[0]).catch(()=>{}),T().catch(()=>null)]);if(!d||d.layer!=="CHARACTER"||!l){u("Selecione um token para ver as condições dele.");return}const i=D(d);if(!i){u("Este token ainda não tem ficha.");return}if(!z(d,O(d),l,i.tipo)){u("Você não acessa as condições deste token.");return}j(d,i,l)}finally{h=!1,$&&($=!1,c())}}function j(e,s,d){var f,k,y,b,E,C;const l=(s.condicoes??[]).map(a=>`<span class="cond-chip" title="${o(a.fonte)} · ${o(G(a.duracao))}">${o(a.nome)} · ${L[a.gravidade]} <button data-remover="${o(a.id)}" aria-label="Remover ${o(a.nome)}">×</button></span>`).join("");t.innerHTML=`<div class="cond-menu">
    <h1>Condições · ${o(e.name||"Token")}</h1>
    <div class="cond-chips">${l||'<span class="sub">Sem condições.</span>'}
      ${s.vantagem?'<span class="cond-chip vantagem">⭐ Vantagem</span>':""}
      ${s.desvantagem?'<span class="cond-chip desvantagem">🔻 Desvantagem</span>':""}
    </div>
    <div class="cond-linha">
      <button data-vantagem class="${s.vantagem?"on":""}">⭐ Vantagem</button>
      <button data-desvantagem class="${s.desvantagem?"on":""}">🔻 Desvantagem</button>
    </div>
    <button class="cond-expandir" data-expandir aria-expanded="${v}">
      ${v?"▾":"▸"} Aplicar condição</button>
    ${v?`
    <div class="cond-linha">
      <label class="sub">Gravidade
        <select class="cond-gravidade" data-gravidade aria-label="Gravidade">
          ${["leve","media","grave"].map(a=>`<option value="${a}" ${g===a?"selected":""}>${L[a]}</option>`).join("")}
        </select></label>
    </div>
    <div class="cond-catalogo">
      ${A.map(a=>`<button data-aplicar="${a.id}"><span class="cond-ponto"
          style="background:${a.cor}"></span>${o(a.nome)}</button>`).join("")}
    </div>
    <div class="cond-personalizada">
      <input id="cond-nome" maxlength="200" autocomplete="off"
        placeholder="Condição personalizada…"
        value="${o(p)}" />
      <button data-aplicar-personalizada>Aplicar</button>
    </div>`:""}
  </div>`;const i=async a=>{await R(e.id,n=>n?{ficha:a(n)}:null,d).catch(()=>({ok:!1,truncou:!1})),c()},m=a=>{a.trim()&&i(n=>({...n,condicoes:I(n.condicoes??[],{id:H("condicao"),nome:a,gravidade:g})}))};(f=t.querySelector("[data-expandir]"))==null||f.addEventListener("click",()=>{v=!v,c()}),(k=t.querySelector("[data-gravidade]"))==null||k.addEventListener("change",a=>{g=a.target.value}),(y=t.querySelector("#cond-nome"))==null||y.addEventListener("input",a=>{p=a.target.value}),t.querySelectorAll("[data-aplicar]").forEach(a=>a.addEventListener("click",()=>{var S;const n=((S=A.find(q=>q.id===a.dataset.aplicar))==null?void 0:S.nome)??"";m(n)})),(b=t.querySelector("[data-aplicar-personalizada]"))==null||b.addEventListener("click",()=>{m(p),p=""}),t.querySelectorAll("[data-remover]").forEach(a=>a.addEventListener("click",()=>{i(n=>({...n,condicoes:x(n.condicoes??[],a.dataset.remover)}))})),(E=t.querySelector("[data-vantagem]"))==null||E.addEventListener("click",()=>{i(a=>({...a,vantagem:!a.vantagem,desvantagem:a.vantagem?a.desvantagem:!1}))}),(C=t.querySelector("[data-desvantagem]"))==null||C.addEventListener("click",()=>{i(a=>({...a,desvantagem:!a.desvantagem,vantagem:a.desvantagem?a.vantagem:!1}))})}r.onReady(()=>{c(),r.player.onChange(()=>void c()),r.scene.items.onChange(()=>{var e;((e=document.activeElement)==null?void 0:e.id)!=="cond-nome"&&c()}),r.scene.onReadyChange(e=>{e&&c()})});
