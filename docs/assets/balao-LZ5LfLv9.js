import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as f,d as $}from"./constantes-DEixtkrP.js";/* empty css                    */import{h as L,i as S,r as E}from"./macros-CYU75vpT.js";import{e as T}from"./texto-sentFWZL.js";import"./rolador-CwivTJaM.js";const o=new URLSearchParams(location.search),m=o.get("modo")??"balao",i=o.get("token")??"",d=o.get("titulo")??"Talento",v=o.get("texto")??"",b=o.get("frase")??"",h=o.get("usar")??"",p=o.get("talento")??"",e=document.getElementById("app"),s=T,l=t=>f.broadcast.sendMessage($,t,{destination:"LOCAL"}).catch(()=>{});function x(){var c,r;const t=L(v),n=S(v).map(a=>a.tipo==="texto"?s(a.texto):`<button class="macro-chip macro-${a.macro.tipo}"
          data-macro="${a.indice}" title="Executar macro">${s(E(a.macro))}</button>`).join("");e.innerHTML=`<div class="balao-talento cartao-talento" role="dialog"
      aria-label="Talento ${s(d)}">
    <div class="balao-nome">${s(d)}</div>
    <button class="balao-fechar" data-fechar aria-label="Fechar cartão">×</button>
    ${b?`<div class="cartao-frase">${s(b)}</div>`:""}
    <div class="balao-texto">${n}</div>
    ${h&&p?`<button class="cartao-usar" data-usar>${s(h)}</button>`:""}
  </div>`,(c=e.querySelector("[data-usar]"))==null||c.addEventListener("click",a=>{a.currentTarget.disabled=!0,l({tipo:"talento-usar",tokenId:i,talentoId:p})}),(r=e.querySelector("[data-fechar]"))==null||r.addEventListener("click",()=>void l({tipo:"balao-fechar",tokenId:i})),e.querySelectorAll("[data-macro]").forEach(a=>a.addEventListener("click",()=>{a.disabled=!0;const u=Number(a.dataset.macro);l({tipo:"macro-executar",tokenId:i,macro:t[u],indice:u,macros:t,talentoNome:d})}))}function A(){var c,r;const t=Number(o.get("quantidade"))||0,n=o.get("nomes")??"";e.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Selecionar alvos do teste">
    <div class="balao-nome">🎯 Alvos do teste</div>
    <div class="balao-texto">Clique nos tokens da mesa (Shift para
      vários). ${t?`Selecionados: <b>${s(n)}</b>`:"Nenhum alvo ainda."}</div>
    <div class="balao-acoes">
      <button data-cancelar>Cancelar</button>
      <button class="balao-principal" data-resolver
        ${t?"":"disabled"}>Resolver ${t||""}</button>
    </div>
  </div>`,(c=e.querySelector("[data-cancelar]"))==null||c.addEventListener("click",()=>void l({tipo:"macro-alvos-cancelar"})),(r=e.querySelector("[data-resolver]"))==null||r.addEventListener("click",a=>{a.currentTarget.disabled=!0,l({tipo:"macro-alvos-resolver"})})}function C(){const t=o.get("grau")??"",n=o.get("nome")??"Token",c=t==="sucesso-critico";e.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Escolha do crítico">
    <div class="balao-nome" style="color:${c?"#90caf9":"#ff8a80"}">
      ${c?"SUCESSO CRÍTICO":"FALHA CRÍTICA"} · ${s(n)}</div>
    <div class="balao-acoes">
      ${c?'<button data-escolha="vantagem">⭐ Vantagem</button>':'<button data-escolha="desvantagem">🔻 Desvantagem</button>'}
      <button data-escolha="maximizar">💥 Maximizar dano</button>
      <button data-escolha="cancelar">Cancelar</button>
    </div>
  </div>`,e.querySelectorAll("[data-escolha]").forEach(r=>r.addEventListener("click",()=>{e.querySelectorAll("[data-escolha]").forEach(a=>{a.disabled=!0}),l({tipo:"macro-critico-escolha",escolha:r.dataset.escolha})}))}function g(){m==="alvos"?A():m==="critico"?C():x()}f.onReady(g);g();
