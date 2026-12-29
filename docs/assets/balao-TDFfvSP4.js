import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as p,d as L}from"./constantes-74yK4NUl.js";/* empty css                    */import{e as y}from"./texto-sentFWZL.js";const a=new URLSearchParams(location.search),d=a.get("modo")??"balao",v=a.get("token")??"",b=a.get("titulo")??"Talento",q=a.get("texto")??"",f=a.get("frase")??"",$=a.get("usar")??"",h=a.get("talento")??"",u=a.get("motivo")??"",A=a.get("equip")??"",t=document.getElementById("app"),o=y,c=l=>p.broadcast.sendMessage(L,l,{destination:"LOCAL"}).catch(()=>{});function k(){var s,e;const l=o(q);t.innerHTML=`<div class="balao-talento cartao-talento" role="dialog"
      aria-label="Talento ${o(b)}">
    <div class="balao-nome">${o(b)}</div>
    <button class="balao-fechar" data-fechar aria-label="Fechar cartão">×</button>
    ${f?`<div class="cartao-frase">${o(f)}</div>`:""}
    <div class="balao-texto">${l}</div>
    ${u?`<div class="cartao-motivo">Indisponível agora — ${o(u)}. O macro volta quando houver saldo.</div>`:""}
    ${$&&h?`<button class="cartao-usar" data-usar ${u?"disabled":""}>${o($)}</button>`:""}
  </div>`,(s=t.querySelector("[data-usar]"))==null||s.addEventListener("click",i=>{i.currentTarget.disabled=!0,c({tipo:"talento-usar",tokenId:v,talentoId:h})}),(e=t.querySelector("[data-fechar]"))==null||e.addEventListener("click",()=>void c({tipo:"balao-fechar",tokenId:v}))}function T(){var s;const l=["ataque","dano","bloqueio"].map(e=>({acao:e,rotulo:a.get(`acao-${e}`)??"",motivo:a.get(`motivo-${e}`)??""})).filter(e=>e.rotulo);t.innerHTML=`<div class="balao-talento cartao-talento" role="dialog"
      aria-label="Item ${o(b)}">
    <div class="balao-nome">${o(b)}</div>
    <button class="balao-fechar" data-fechar aria-label="Fechar cartão">×</button>
    <div class="balao-texto">${o(q)}</div>
    ${u?`<div class="cartao-motivo">Indisponível agora — ${o(u)}.</div>`:""}
    <div class="balao-acoes cartao-acoes-item">
      ${l.map(e=>`<button data-item-acao="${e.acao}" ${e.motivo?`disabled title="${o(e.motivo)}"`:""}>${o(e.rotulo)}${e.motivo?` · ${o(e.motivo)}`:""}</button>`).join("")}
    </div>
  </div>`,(s=t.querySelector("[data-fechar]"))==null||s.addEventListener("click",()=>void c({tipo:"balao-fechar",tokenId:v})),t.querySelectorAll("[data-item-acao]").forEach(e=>e.addEventListener("click",()=>{t.querySelectorAll("[data-item-acao]").forEach(i=>{i.disabled=!0}),c({tipo:"item-macro-usar",tokenId:v,equipId:A,acao:e.dataset.itemAcao})}))}function x(){var i,r;const l=Number(a.get("quantidade"))||0,s=Number(a.get("esperado"))||0,e=a.get("nomes")??"";t.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Selecionar alvos do teste">
    <div class="balao-nome">🎯 Alvos do teste</div>
    <div class="balao-texto">Clique nos tokens da mesa (Shift para
      vários). ${s?`Escolha exatamente ${s}. `:""}${l?`Selecionados: <b>${o(e)}</b>`:"Nenhum alvo ainda."}</div>
    <div class="balao-acoes">
      <button data-cancelar>Cancelar</button>
      <button class="balao-principal" data-resolver
        ${l&&(!s||l===s)?"":"disabled"}>Resolver ${l||""}</button>
    </div>
  </div>`,(i=t.querySelector("[data-cancelar]"))==null||i.addEventListener("click",()=>void c({tipo:"macro-alvos-cancelar"})),(r=t.querySelector("[data-resolver]"))==null||r.addEventListener("click",n=>{n.currentTarget.disabled=!0,c({tipo:"macro-alvos-resolver"})})}function I(){const l=a.get("nome")??"Token",s=a.get("autor")??"",e=a.get("temDano")!=="0";t.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Escolha do crítico">
    <div class="balao-nome" style="color:#ffd54f">
      CRÍTICO${s?` · ${o(s)}`:""}</div>
    <div class="balao-texto">${o(l)}: maximizar o dano
      ou desvantagem no alvo?</div>
    <div class="balao-acoes">
      <button class="balao-principal" data-escolha="maximizar"
        ${e?"":"disabled"}>💥 Maximizar dano</button>
      <button data-escolha="desvantagem">🔻 Desvantagem no alvo</button>
    </div>
  </div>`,t.querySelectorAll("[data-escolha]").forEach(i=>i.addEventListener("click",()=>{t.querySelectorAll("[data-escolha]").forEach(r=>{r.disabled=!0}),c({tipo:"macro-critico-escolha",escolha:i.dataset.escolha})}))}function M(){const l=a.get("nome")??"Talento",s=a.get("condicao")??"condição",e=a.get("alvo")??"alvo",i=Number(a.get("custo"))||0;t.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Sustentar talento">
    <div class="balao-nome">Sustentar ${o(l)}?</div>
    <div class="balao-texto">${o(s)} em ${o(e)}.
      Sustentar consome ${i} PM.</div>
    <div class="balao-acoes">
      <button data-sustentar="nao">Encerrar</button>
      <button class="balao-principal" data-sustentar="sim">Sustentar · ${i} PM</button>
    </div>
  </div>`,t.querySelectorAll("[data-sustentar]").forEach(r=>r.addEventListener("click",()=>{t.querySelectorAll("[data-sustentar]").forEach(n=>{n.disabled=!0}),c({tipo:"sustentacao-escolha",sustentar:r.dataset.sustentar==="sim"})}))}function R(){const l=a.get("nome")??"Token",s=a.get("ataque")??"Ataque",e=Number(a.get("bloqueioFaces"))||0,i=a.get("gratuito")==="1",r=Number(a.get("gratuitosRestantes"))||0,n=a.get("podeBloquear")==="1",m=a.get("motivo")??"";t.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Defesa do ataque">
    <div class="balao-nome">🛡 Defesa · ${o(l)}</div>
    <div class="balao-texto">${o(s)}: esquiva ou bloqueia?
      Escolha antes de qualquer rolagem.${m?` ${o(m)}`:""}</div>
    <div class="balao-acoes">
      <button data-defesa="esquiva">Esquiva</button>
      <button class="balao-principal" data-defesa="bloqueio"
        ${n?"":"disabled"}>Bloqueio${e?` d${e}`:""}${i?` · grátis (${r} restam)`:" · PR/PA"}</button>
    </div>
  </div>`,t.querySelectorAll("[data-defesa]").forEach(g=>g.addEventListener("click",()=>{t.querySelectorAll("[data-defesa]").forEach(S=>{S.disabled=!0}),c({tipo:"macro-defesa-escolha",escolha:g.dataset.defesa,fila:a.get("fila")??void 0,atual:a.get("atual")??void 0,alvo:a.get("alvo")??void 0})}))}function E(){d==="defesa"?R():d==="sustentar"?M():d==="alvos"?x():d==="critico"?I():d==="item"?T():k()}p.onReady(E);E();
