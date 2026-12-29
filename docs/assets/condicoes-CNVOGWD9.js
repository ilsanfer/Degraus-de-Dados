import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as l}from"./constantes-B0_PpcpH.js";import{q as L,f as T,d as D,C as S,e as x,k as I,n as O}from"./selos-condicoes-BAklw5MH.js";import{p as R,H as z,I as H,o as N,m as A}from"./ficha-kti7vzgf.js";import{e as M}from"./texto-sentFWZL.js";import"./iniciativa-BONxG1bW.js";const t=document.getElementById("app"),s=M;let v=!1,p=1,u="",$=!1,h=!1;function g(e){t.innerHTML=`<div class="cond-menu"><h1>Condições</h1>
    <p class="sub">${s(e)}</p></div>`}async function c(){if($){h=!0;return}$=!0;try{const e=await l.player.getSelection().catch(()=>{});if((e==null?void 0:e.length)!==1){g("Selecione um token para ver as condições dele.");return}const n=e[0],[d,r]=await Promise.all([l.scene.items.getItems([n]).then(m=>m[0]).catch(()=>{}),L().catch(()=>null)]);if(!d||d.layer!=="CHARACTER"||!r){g("Selecione um token para ver as condições dele.");return}const i=T(d);if(!i){g("Este token ainda não tem ficha.");return}if(!R(d,D(d),r,i.tipo)){g("Você não acessa as condições deste token.");return}w(d,i,r)}finally{$=!1,h&&(h=!1,c())}}function w(e,n,d){var b,f,k,y,E;const r=(n.condicoes??[]).map(a=>`<span class="cond-chip" title="${s(a.fonte)} · ${s(z(a.duracao))}">${s(a.nome)} · ${H(a)} <button data-remover="${s(a.id)}" aria-label="Remover ${s(a.nome)}">×</button></span>`).join("");t.innerHTML=`<div class="cond-menu">
    <h1>Condições · ${s(e.name||"Token")}</h1>
    <div class="cond-chips">${r||'<span class="sub">Sem condições.</span>'}
      ${n.vantagem?`<span class="cond-chip vantagem">🔺 Vantagem ×${n.vantagem}</span>`:""}
      ${n.desvantagem?`<span class="cond-chip desvantagem">🔻 Desvantagem ×${n.desvantagem}</span>`:""}
    </div>
    <div class="cond-linha">
      <button data-vantagem class="${n.vantagem?"on":""}" title="Soma +1 contador (teto 4)">🔺 Vantagem${n.vantagem?` ×${n.vantagem}`:""} +</button>
      <button data-desvantagem class="${n.desvantagem?"on":""}" title="Soma +1 contador (teto 4)">🔻 Desvantagem${n.desvantagem?` ×${n.desvantagem}`:""} +</button>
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
          style="background:${a.cor}"></span>${s(a.nome)}</button>`).join("")}
    </div>
    <div class="cond-personalizada">
      <input id="cond-nome" maxlength="200" autocomplete="off"
        placeholder="Condição personalizada…"
        value="${s(u)}" />
      <button data-aplicar-personalizada>Aplicar</button>
    </div>`:""}
  </div>`;const i=async a=>{await x(e.id,o=>o?{ficha:a(o)}:null,d).catch(()=>({ok:!1,truncou:!1})),c()},m=a=>{a.trim()&&i(o=>({...o,condicoes:I(o.condicoes??[],{id:N("condicao"),nome:a,nivel:p})}))};(b=t.querySelector("[data-expandir]"))==null||b.addEventListener("click",()=>{v=!v,c()}),t.querySelectorAll("[data-nivel]").forEach(a=>a.addEventListener("click",()=>{p=Math.max(1,p+Number(a.dataset.nivel)),c()})),(f=t.querySelector("#cond-nome"))==null||f.addEventListener("input",a=>{u=a.target.value}),t.querySelectorAll("[data-aplicar]").forEach(a=>a.addEventListener("click",()=>{var C;const o=((C=S.find(q=>q.id===a.dataset.aplicar))==null?void 0:C.nome)??"";m(o)})),(k=t.querySelector("[data-aplicar-personalizada]"))==null||k.addEventListener("click",()=>{m(u),u=""}),t.querySelectorAll("[data-remover]").forEach(a=>a.addEventListener("click",()=>{i(o=>({...o,condicoes:O(o.condicoes??[],a.dataset.remover)}))})),(y=t.querySelector("[data-vantagem]"))==null||y.addEventListener("click",()=>{i(a=>({...a,...A(a,"vantagem")}))}),(E=t.querySelector("[data-desvantagem]"))==null||E.addEventListener("click",()=>{i(a=>({...a,...A(a,"desvantagem")}))})}l.onReady(()=>{c(),l.player.onChange(()=>void c()),l.scene.items.onChange(()=>{var e;((e=document.activeElement)==null?void 0:e.id)!=="cond-nome"&&c()}),l.scene.onReadyChange(e=>{e&&c()})});
