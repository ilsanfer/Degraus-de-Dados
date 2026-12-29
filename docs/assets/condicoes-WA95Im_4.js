import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as l}from"./constantes-SVtkGXVu.js";import{q,f as L,d as T,C as S,e as D,k as x,n as I}from"./selos-condicoes-CXnsQBGG.js";import{p as O,E as R,F as z,k as N}from"./ficha-D3dy_Cq3.js";import{e as H}from"./texto-sentFWZL.js";import"./iniciativa-BONxG1bW.js";const o=document.getElementById("app"),t=H;let v=!1,p=1,u="",h=!1,f=!1;function g(e){o.innerHTML=`<div class="cond-menu"><h1>Condições</h1>
    <p class="sub">${t(e)}</p></div>`}async function d(){if(h){f=!0;return}h=!0;try{const e=await l.player.getSelection().catch(()=>{});if((e==null?void 0:e.length)!==1){g("Selecione um token para ver as condições dele.");return}const c=e[0],[s,r]=await Promise.all([l.scene.items.getItems([c]).then(m=>m[0]).catch(()=>{}),q().catch(()=>null)]);if(!s||s.layer!=="CHARACTER"||!r){g("Selecione um token para ver as condições dele.");return}const i=L(s);if(!i){g("Este token ainda não tem ficha.");return}if(!O(s,T(s),r,i.tipo)){g("Você não acessa as condições deste token.");return}M(s,i,r)}finally{h=!1,f&&(f=!1,d())}}function M(e,c,s){var b,$,k,y,E;const r=(c.condicoes??[]).map(a=>`<span class="cond-chip" title="${t(a.fonte)} · ${t(R(a.duracao))}">${t(a.nome)} · ${z(a)} <button data-remover="${t(a.id)}" aria-label="Remover ${t(a.nome)}">×</button></span>`).join("");o.innerHTML=`<div class="cond-menu">
    <h1>Condições · ${t(e.name||"Token")}</h1>
    <div class="cond-chips">${r||'<span class="sub">Sem condições.</span>'}
      ${c.vantagem?'<span class="cond-chip vantagem">🔺 Vantagem</span>':""}
      ${c.desvantagem?'<span class="cond-chip desvantagem">🔻 Desvantagem</span>':""}
    </div>
    <div class="cond-linha">
      <button data-vantagem class="${c.vantagem?"on":""}">🔺 Vantagem</button>
      <button data-desvantagem class="${c.desvantagem?"on":""}">🔻 Desvantagem</button>
    </div>
    <button class="cond-expandir" data-expandir aria-expanded="${v}">
      ${v?"▾":"▸"} Aplicar condição</button>
    ${v?`
    <div class="cond-linha">
      <span class="sub">Nível</span>
      <span class="cond-nivel" role="group" aria-label="Nível da condição">
        <button data-nivel="-1" aria-label="Diminuir nível">−</button>
        <span class="cond-numero" aria-label="Nível">${p}</span>
        <button data-nivel="1" aria-label="Aumentar nível">+</button>
      </span>
    </div>
    <div class="cond-catalogo">
      ${S.map(a=>`<button data-aplicar="${a.id}"><span class="cond-ponto"
          style="background:${a.cor}"></span>${t(a.nome)}</button>`).join("")}
    </div>
    <div class="cond-personalizada">
      <input id="cond-nome" maxlength="200" autocomplete="off"
        placeholder="Condição personalizada…"
        value="${t(u)}" />
      <button data-aplicar-personalizada>Aplicar</button>
    </div>`:""}
  </div>`;const i=async a=>{await D(e.id,n=>n?{ficha:a(n)}:null,s).catch(()=>({ok:!1,truncou:!1})),d()},m=a=>{a.trim()&&i(n=>({...n,condicoes:x(n.condicoes??[],{id:N("condicao"),nome:a,nivel:p})}))};(b=o.querySelector("[data-expandir]"))==null||b.addEventListener("click",()=>{v=!v,d()}),o.querySelectorAll("[data-nivel]").forEach(a=>a.addEventListener("click",()=>{p=Math.max(1,p+Number(a.dataset.nivel)),d()})),($=o.querySelector("#cond-nome"))==null||$.addEventListener("input",a=>{u=a.target.value}),o.querySelectorAll("[data-aplicar]").forEach(a=>a.addEventListener("click",()=>{var C;const n=((C=S.find(A=>A.id===a.dataset.aplicar))==null?void 0:C.nome)??"";m(n)})),(k=o.querySelector("[data-aplicar-personalizada]"))==null||k.addEventListener("click",()=>{m(u),u=""}),o.querySelectorAll("[data-remover]").forEach(a=>a.addEventListener("click",()=>{i(n=>({...n,condicoes:I(n.condicoes??[],a.dataset.remover)}))})),(y=o.querySelector("[data-vantagem]"))==null||y.addEventListener("click",()=>{i(a=>({...a,vantagem:!a.vantagem,desvantagem:a.vantagem?a.desvantagem:!1}))}),(E=o.querySelector("[data-desvantagem]"))==null||E.addEventListener("click",()=>{i(a=>({...a,desvantagem:!a.desvantagem,vantagem:a.desvantagem?a.vantagem:!1}))})}l.onReady(()=>{d(),l.player.onChange(()=>void d()),l.scene.items.onChange(()=>{var e;((e=document.activeElement)==null?void 0:e.id)!=="cond-nome"&&d()}),l.scene.onReadyChange(e=>{e&&d()})});
