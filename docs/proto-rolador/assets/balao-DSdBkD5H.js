import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as b,d as p}from"./constantes-CjmmQdhB.js";/* empty css                    */import{m as h,c as f,r as g}from"./macros-Be6War1P.js";import"./rolador-DUpwKxk1.js";const c=new URLSearchParams(location.search),d=c.get("modo")??"balao",m=c.get("token")??"",n=c.get("titulo")??"Talento",v=c.get("texto")??"",e=document.getElementById("app"),s=o=>o.replace(/[&<>\"']/g,l=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[l]),r=o=>b.broadcast.sendMessage(p,o,{destination:"LOCAL"}).catch(()=>{});function L(){var t;const o=h(v),l=f(v).map(a=>a.tipo==="texto"?s(a.texto):`<button class="macro-chip macro-${a.macro.tipo}"
          data-macro="${a.indice}" title="Executar macro">${s(g(a.macro))}</button>`).join("");e.innerHTML=`<div class="balao-talento" role="dialog"
      aria-label="Talento ${s(n)}">
    <div class="balao-nome">${s(n)}</div>
    <button class="balao-fechar" data-fechar aria-label="Fechar balão">×</button>
    <div class="balao-texto">${l}</div>
  </div>`,(t=e.querySelector("[data-fechar]"))==null||t.addEventListener("click",()=>void r({tipo:"balao-fechar",tokenId:m})),e.querySelectorAll("[data-macro]").forEach(a=>a.addEventListener("click",()=>{const i=Number(a.dataset.macro);r({tipo:"macro-executar",tokenId:m,macro:o[i],indice:i,macros:o,talentoNome:n})}))}function $(){var t,a;const o=Number(c.get("quantidade"))||0,l=c.get("nomes")??"";e.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Selecionar alvos do teste">
    <div class="balao-nome">🎯 Alvos do teste</div>
    <div class="balao-texto">Clique nos tokens da mesa (Shift para
      vários). ${o?`Selecionados: <b>${s(l)}</b>`:"Nenhum alvo ainda."}</div>
    <div class="balao-acoes">
      <button data-cancelar>Cancelar</button>
      <button class="balao-principal" data-resolver
        ${o?"":"disabled"}>Resolver ${o||""}</button>
    </div>
  </div>`,(t=e.querySelector("[data-cancelar]"))==null||t.addEventListener("click",()=>void r({tipo:"macro-alvos-cancelar"})),(a=e.querySelector("[data-resolver]"))==null||a.addEventListener("click",()=>void r({tipo:"macro-alvos-resolver"}))}function S(){const o=c.get("grau")??"",l=c.get("nome")??"Token",t=o==="sucesso-critico";e.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Escolha do crítico">
    <div class="balao-nome" style="color:${t?"#90caf9":"#ff8a80"}">
      ${t?"SUCESSO CRÍTICO":"FALHA CRÍTICA"} · ${s(l)}</div>
    <div class="balao-acoes">
      <button data-escolha="vantagem">⭐ Vantagem</button>
      <button data-escolha="maximizar">💥 Maximizar dano</button>
    </div>
  </div>`,e.querySelectorAll("[data-escolha]").forEach(a=>a.addEventListener("click",()=>void r({tipo:"macro-critico-escolha",escolha:a.dataset.escolha})))}function u(){d==="alvos"?$():d==="critico"?S():L()}b.onReady(u);u();
