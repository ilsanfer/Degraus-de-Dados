import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as p,d as E}from"./constantes-882zr3j_.js";/* empty css                    */import{j as S,k as L,r as A}from"./macros-D0ySGEDy.js";import{e as T}from"./texto-sentFWZL.js";import"./rolador-BprCBe1P.js";const a=new URLSearchParams(location.search),d=a.get("modo")??"balao",u=a.get("token")??"",v=a.get("titulo")??"Talento",m=a.get("texto")??"",f=a.get("frase")??"",h=a.get("usar")??"",g=a.get("talento")??"",t=document.getElementById("app"),s=T,i=o=>p.broadcast.sendMessage(E,o,{destination:"LOCAL"}).catch(()=>{});function k(){var c,l;const o=S(m),r=L(m).map(e=>e.tipo==="texto"?s(e.texto):`<button class="macro-chip macro-${e.macro.tipo}"
          data-macro="${e.indice}" title="Executar macro">${s(A(e.macro))}</button>`).join("");t.innerHTML=`<div class="balao-talento cartao-talento" role="dialog"
      aria-label="Talento ${s(v)}">
    <div class="balao-nome">${s(v)}</div>
    <button class="balao-fechar" data-fechar aria-label="Fechar cartão">×</button>
    ${f?`<div class="cartao-frase">${s(f)}</div>`:""}
    <div class="balao-texto">${r}</div>
    ${h&&g?`<button class="cartao-usar" data-usar>${s(h)}</button>`:""}
  </div>`,(c=t.querySelector("[data-usar]"))==null||c.addEventListener("click",e=>{e.currentTarget.disabled=!0,i({tipo:"talento-usar",tokenId:u,talentoId:g})}),(l=t.querySelector("[data-fechar]"))==null||l.addEventListener("click",()=>void i({tipo:"balao-fechar",tokenId:u})),t.querySelectorAll("[data-macro]").forEach(e=>e.addEventListener("click",()=>{e.disabled=!0;const n=Number(e.dataset.macro);i({tipo:"macro-executar",tokenId:u,macro:o[n],indice:n,macros:o,talentoNome:v})}))}function x(){var l,e;const o=Number(a.get("quantidade"))||0,r=Number(a.get("esperado"))||0,c=a.get("nomes")??"";t.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Selecionar alvos do teste">
    <div class="balao-nome">🎯 Alvos do teste</div>
    <div class="balao-texto">Clique nos tokens da mesa (Shift para
      vários). ${r?`Escolha exatamente ${r}. `:""}${o?`Selecionados: <b>${s(c)}</b>`:"Nenhum alvo ainda."}</div>
    <div class="balao-acoes">
      <button data-cancelar>Cancelar</button>
      <button class="balao-principal" data-resolver
        ${o&&(!r||o===r)?"":"disabled"}>Resolver ${o||""}</button>
    </div>
  </div>`,(l=t.querySelector("[data-cancelar]"))==null||l.addEventListener("click",()=>void i({tipo:"macro-alvos-cancelar"})),(e=t.querySelector("[data-resolver]"))==null||e.addEventListener("click",n=>{n.currentTarget.disabled=!0,i({tipo:"macro-alvos-resolver"})})}function y(){const o=a.get("grau")??"",r=a.get("nome")??"Token",c=o==="sucesso-critico";t.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Escolha do crítico">
    <div class="balao-nome" style="color:${c?"#90caf9":"#ff8a80"}">
      ${c?"SUCESSO CRÍTICO":"FALHA CRÍTICA"} · ${s(r)}</div>
    <div class="balao-acoes">
      ${c?'<button data-escolha="vantagem">⭐ Vantagem</button>':'<button data-escolha="desvantagem">🔻 Desvantagem</button>'}
      <button data-escolha="maximizar">💥 Maximizar dano</button>
      <button data-escolha="cancelar">Cancelar</button>
    </div>
  </div>`,t.querySelectorAll("[data-escolha]").forEach(l=>l.addEventListener("click",()=>{t.querySelectorAll("[data-escolha]").forEach(e=>{e.disabled=!0}),i({tipo:"macro-critico-escolha",escolha:l.dataset.escolha})}))}function C(){const o=a.get("nome")??"Talento",r=a.get("condicao")??"condição",c=a.get("alvo")??"alvo",l=Number(a.get("custo"))||0;t.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Sustentar talento">
    <div class="balao-nome">Sustentar ${s(o)}?</div>
    <div class="balao-texto">${s(r)} em ${s(c)}.
      Sustentar consome ${l} PM.</div>
    <div class="balao-acoes">
      <button data-sustentar="nao">Encerrar</button>
      <button class="balao-principal" data-sustentar="sim">Sustentar · ${l} PM</button>
    </div>
  </div>`,t.querySelectorAll("[data-sustentar]").forEach(e=>e.addEventListener("click",()=>{t.querySelectorAll("[data-sustentar]").forEach(n=>{n.disabled=!0}),i({tipo:"sustentacao-escolha",sustentar:e.dataset.sustentar==="sim"})}))}function M(){const o=a.get("nome")??"Token",r=a.get("ataque")??"Ataque",c=Number(a.get("bloqueioFaces"))||0,l=a.get("gratuito")==="1",e=a.get("podeBloquear")==="1",n=a.get("motivo")??"";t.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Defesa do ataque">
    <div class="balao-nome">🛡 Defesa · ${s(o)}</div>
    <div class="balao-texto">${s(r)}: esquiva ou bloqueia?
      Escolha antes de qualquer rolagem.${n?` ${s(n)}`:""}</div>
    <div class="balao-acoes">
      <button data-defesa="esquiva">Esquiva</button>
      <button class="balao-principal" data-defesa="bloqueio"
        ${e?"":"disabled"}>Bloqueio${c?` d${c}`:""}${l?" · grátis":" · PR/PA"}</button>
    </div>
  </div>`,t.querySelectorAll("[data-defesa]").forEach(b=>b.addEventListener("click",()=>{t.querySelectorAll("[data-defesa]").forEach(q=>{q.disabled=!0}),i({tipo:"macro-defesa-escolha",escolha:b.dataset.defesa})}))}function $(){d==="defesa"?M():d==="sustentar"?C():d==="alvos"?x():d==="critico"?y():k()}p.onReady($);$();
