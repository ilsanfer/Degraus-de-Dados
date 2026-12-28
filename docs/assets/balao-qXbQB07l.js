import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as f,d as $}from"./constantes-yA17kUkl.js";/* empty css                    */import{h as S,i as E,r as L}from"./macros-DK6rghZO.js";import{e as T}from"./texto-sentFWZL.js";import"./rolador-BprCBe1P.js";const t=new URLSearchParams(location.search),d=t.get("modo")??"balao",u=t.get("token")??"",v=t.get("titulo")??"Talento",m=t.get("texto")??"",b=t.get("frase")??"",h=t.get("usar")??"",p=t.get("talento")??"",e=document.getElementById("app"),c=T,l=o=>f.broadcast.sendMessage($,o,{destination:"LOCAL"}).catch(()=>{});function x(){var n,s;const o=S(m),r=E(m).map(a=>a.tipo==="texto"?c(a.texto):`<button class="macro-chip macro-${a.macro.tipo}"
          data-macro="${a.indice}" title="Executar macro">${c(L(a.macro))}</button>`).join("");e.innerHTML=`<div class="balao-talento cartao-talento" role="dialog"
      aria-label="Talento ${c(v)}">
    <div class="balao-nome">${c(v)}</div>
    <button class="balao-fechar" data-fechar aria-label="Fechar cartão">×</button>
    ${b?`<div class="cartao-frase">${c(b)}</div>`:""}
    <div class="balao-texto">${r}</div>
    ${h&&p?`<button class="cartao-usar" data-usar>${c(h)}</button>`:""}
  </div>`,(n=e.querySelector("[data-usar]"))==null||n.addEventListener("click",a=>{a.currentTarget.disabled=!0,l({tipo:"talento-usar",tokenId:u,talentoId:p})}),(s=e.querySelector("[data-fechar]"))==null||s.addEventListener("click",()=>void l({tipo:"balao-fechar",tokenId:u})),e.querySelectorAll("[data-macro]").forEach(a=>a.addEventListener("click",()=>{a.disabled=!0;const i=Number(a.dataset.macro);l({tipo:"macro-executar",tokenId:u,macro:o[i],indice:i,macros:o,talentoNome:v})}))}function A(){var s,a;const o=Number(t.get("quantidade"))||0,r=Number(t.get("esperado"))||0,n=t.get("nomes")??"";e.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Selecionar alvos do teste">
    <div class="balao-nome">🎯 Alvos do teste</div>
    <div class="balao-texto">Clique nos tokens da mesa (Shift para
      vários). ${r?`Escolha exatamente ${r}. `:""}${o?`Selecionados: <b>${c(n)}</b>`:"Nenhum alvo ainda."}</div>
    <div class="balao-acoes">
      <button data-cancelar>Cancelar</button>
      <button class="balao-principal" data-resolver
        ${o&&(!r||o===r)?"":"disabled"}>Resolver ${o||""}</button>
    </div>
  </div>`,(s=e.querySelector("[data-cancelar]"))==null||s.addEventListener("click",()=>void l({tipo:"macro-alvos-cancelar"})),(a=e.querySelector("[data-resolver]"))==null||a.addEventListener("click",i=>{i.currentTarget.disabled=!0,l({tipo:"macro-alvos-resolver"})})}function q(){const o=t.get("grau")??"",r=t.get("nome")??"Token",n=o==="sucesso-critico";e.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Escolha do crítico">
    <div class="balao-nome" style="color:${n?"#90caf9":"#ff8a80"}">
      ${n?"SUCESSO CRÍTICO":"FALHA CRÍTICA"} · ${c(r)}</div>
    <div class="balao-acoes">
      ${n?'<button data-escolha="vantagem">⭐ Vantagem</button>':'<button data-escolha="desvantagem">🔻 Desvantagem</button>'}
      <button data-escolha="maximizar">💥 Maximizar dano</button>
      <button data-escolha="cancelar">Cancelar</button>
    </div>
  </div>`,e.querySelectorAll("[data-escolha]").forEach(s=>s.addEventListener("click",()=>{e.querySelectorAll("[data-escolha]").forEach(a=>{a.disabled=!0}),l({tipo:"macro-critico-escolha",escolha:s.dataset.escolha})}))}function y(){const o=t.get("nome")??"Talento",r=t.get("condicao")??"condição",n=t.get("alvo")??"alvo",s=Number(t.get("custo"))||0;e.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Sustentar talento">
    <div class="balao-nome">Sustentar ${c(o)}?</div>
    <div class="balao-texto">${c(r)} em ${c(n)}.
      Sustentar consome ${s} PM.</div>
    <div class="balao-acoes">
      <button data-sustentar="nao">Encerrar</button>
      <button class="balao-principal" data-sustentar="sim">Sustentar · ${s} PM</button>
    </div>
  </div>`,e.querySelectorAll("[data-sustentar]").forEach(a=>a.addEventListener("click",()=>{e.querySelectorAll("[data-sustentar]").forEach(i=>{i.disabled=!0}),l({tipo:"sustentacao-escolha",sustentar:a.dataset.sustentar==="sim"})}))}function g(){d==="sustentar"?y():d==="alvos"?A():d==="critico"?q():x()}f.onReady(g);g();
