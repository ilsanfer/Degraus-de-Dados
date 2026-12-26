import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as u,d as h}from"./constantes-C9c2b0A0.js";/* empty css                    */import{h as p,i as f,r as g}from"./macros-MQ4-plGD.js";import{e as $}from"./texto-sentFWZL.js";import"./rolador-DLCqH7CE.js";const c=new URLSearchParams(location.search),d=c.get("modo")??"balao",m=c.get("token")??"",i=c.get("titulo")??"Talento",v=c.get("texto")??"",e=document.getElementById("app"),l=$,n=o=>u.broadcast.sendMessage(h,o,{destination:"LOCAL"}).catch(()=>{});function L(){var t;const o=p(v),s=f(v).map(a=>a.tipo==="texto"?l(a.texto):`<button class="macro-chip macro-${a.macro.tipo}"
          data-macro="${a.indice}" title="Executar macro">${l(g(a.macro))}</button>`).join("");e.innerHTML=`<div class="balao-talento" role="dialog"
      aria-label="Talento ${l(i)}">
    <div class="balao-nome">${l(i)}</div>
    <button class="balao-fechar" data-fechar aria-label="Fechar balão">×</button>
    <div class="balao-texto">${s}</div>
  </div>`,(t=e.querySelector("[data-fechar]"))==null||t.addEventListener("click",()=>void n({tipo:"balao-fechar",tokenId:m})),e.querySelectorAll("[data-macro]").forEach(a=>a.addEventListener("click",()=>{a.disabled=!0;const r=Number(a.dataset.macro);n({tipo:"macro-executar",tokenId:m,macro:o[r],indice:r,macros:o,talentoNome:i})}))}function S(){var t,a;const o=Number(c.get("quantidade"))||0,s=c.get("nomes")??"";e.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Selecionar alvos do teste">
    <div class="balao-nome">🎯 Alvos do teste</div>
    <div class="balao-texto">Clique nos tokens da mesa (Shift para
      vários). ${o?`Selecionados: <b>${l(s)}</b>`:"Nenhum alvo ainda."}</div>
    <div class="balao-acoes">
      <button data-cancelar>Cancelar</button>
      <button class="balao-principal" data-resolver
        ${o?"":"disabled"}>Resolver ${o||""}</button>
    </div>
  </div>`,(t=e.querySelector("[data-cancelar]"))==null||t.addEventListener("click",()=>void n({tipo:"macro-alvos-cancelar"})),(a=e.querySelector("[data-resolver]"))==null||a.addEventListener("click",r=>{r.currentTarget.disabled=!0,n({tipo:"macro-alvos-resolver"})})}function E(){const o=c.get("grau")??"",s=c.get("nome")??"Token",t=o==="sucesso-critico";e.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Escolha do crítico">
    <div class="balao-nome" style="color:${t?"#90caf9":"#ff8a80"}">
      ${t?"SUCESSO CRÍTICO":"FALHA CRÍTICA"} · ${l(s)}</div>
    <div class="balao-acoes">
      ${t?'<button data-escolha="vantagem">⭐ Vantagem</button>':'<button data-escolha="desvantagem">🔻 Desvantagem</button>'}
      <button data-escolha="maximizar">💥 Maximizar dano</button>
      <button data-escolha="cancelar">Cancelar</button>
    </div>
  </div>`,e.querySelectorAll("[data-escolha]").forEach(a=>a.addEventListener("click",()=>{e.querySelectorAll("[data-escolha]").forEach(r=>{r.disabled=!0}),n({tipo:"macro-critico-escolha",escolha:a.dataset.escolha})}))}function b(){d==="alvos"?S():d==="critico"?E():L()}u.onReady(b);b();
