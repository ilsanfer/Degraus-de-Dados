import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as E,d as L}from"./constantes-SVtkGXVu.js";/* empty css                    */import{e as y}from"./texto-sentFWZL.js";const a=new URLSearchParams(location.search),c=a.get("modo")??"balao",b=a.get("token")??"",v=a.get("titulo")??a.get("nome")??"Talento",m=a.get("texto")??"",p=a.get("frase")??"",h=a.get("usar")??"",$=a.get("talento")??"",u=a.get("motivo")??"",q=a.get("gatilho")??"",k=a.get("equip")??"",e=document.getElementById("app"),t=y,r=s=>E.broadcast.sendMessage(L,s,{destination:"LOCAL"}).catch(()=>{});function T(){var l,o;const s=t(m);e.innerHTML=`<div class="balao-talento cartao-talento" role="dialog"
      aria-label="Talento ${t(v)}">
    <div class="balao-nome">${t(v)}</div>
    <button class="balao-fechar" data-fechar aria-label="Fechar cartão">×</button>
    ${p?`<div class="cartao-frase">${t(p)}</div>`:""}
    <div class="balao-texto">${s}</div>
    ${q?`<div class="cartao-gatilho">
      <span class="cartao-gatilho-rotulo">⚡ Gatilho · efeito secundário</span>
      <p>${t(q)}</p>
      <p class="cartao-gatilho-nota">Subtalento/upgrade: nem sempre ativa.
        Ao clicar em Usar, pergunta se ativa.</p>
    </div>`:""}
    ${u?`<div class="cartao-motivo">Indisponível agora — ${t(u)}. O macro volta quando houver saldo.</div>`:""}
    ${h&&$?`<button class="cartao-usar" data-usar ${u?"disabled":""}>${t(h)}</button>`:""}
  </div>`,(l=e.querySelector("[data-usar]"))==null||l.addEventListener("click",i=>{i.currentTarget.disabled=!0,r({tipo:"talento-usar",tokenId:b,talentoId:$})}),(o=e.querySelector("[data-fechar]"))==null||o.addEventListener("click",()=>void r({tipo:"balao-fechar",tokenId:b}))}function x(){var l;const s=["ataque","dano","bloqueio"].map(o=>({acao:o,rotulo:a.get(`acao-${o}`)??"",motivo:a.get(`motivo-${o}`)??""})).filter(o=>o.rotulo);e.innerHTML=`<div class="balao-talento cartao-talento" role="dialog"
      aria-label="Item ${t(v)}">
    <div class="balao-nome">${t(v)}</div>
    <button class="balao-fechar" data-fechar aria-label="Fechar cartão">×</button>
    <div class="balao-texto">${t(m)}</div>
    ${u?`<div class="cartao-motivo">Indisponível agora — ${t(u)}.</div>`:""}
    <div class="balao-acoes cartao-acoes-item">
      ${s.map(o=>`<button data-item-acao="${o.acao}" ${o.motivo?`disabled title="${t(o.motivo)}"`:""}>${t(o.rotulo)}${o.motivo?` · ${t(o.motivo)}`:""}</button>`).join("")}
    </div>
  </div>`,(l=e.querySelector("[data-fechar]"))==null||l.addEventListener("click",()=>void r({tipo:"balao-fechar",tokenId:b})),e.querySelectorAll("[data-item-acao]").forEach(o=>o.addEventListener("click",()=>{e.querySelectorAll("[data-item-acao]").forEach(i=>{i.disabled=!0}),r({tipo:"item-macro-usar",tokenId:b,equipId:k,acao:o.dataset.itemAcao})}))}function M(){var i,n;const s=Number(a.get("quantidade"))||0,l=Number(a.get("esperado"))||0,o=a.get("nomes")??"";e.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Selecionar alvos do teste">
    <div class="balao-nome">🎯 Alvos do teste</div>
    <div class="balao-texto">Clique nos tokens da mesa (Shift para
      vários). ${l?`Escolha exatamente ${l}. `:""}${s?`Selecionados: <b>${t(o)}</b>`:"Nenhum alvo ainda."}</div>
    <div class="balao-acoes">
      <button data-cancelar>Cancelar</button>
      <button class="balao-principal" data-resolver
        ${s&&(!l||s===l)?"":"disabled"}>Resolver ${s||""}</button>
    </div>
  </div>`,(i=e.querySelector("[data-cancelar]"))==null||i.addEventListener("click",()=>void r({tipo:"macro-alvos-cancelar"})),(n=e.querySelector("[data-resolver]"))==null||n.addEventListener("click",d=>{d.currentTarget.disabled=!0,r({tipo:"macro-alvos-resolver"})})}function I(){const s=a.get("nome")??"Token",l=a.get("autor")??"",o=a.get("temDano")!=="0";e.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Escolha do crítico">
    <div class="balao-nome" style="color:#ffd54f">
      CRÍTICO${l?` · ${t(l)}`:""}</div>
    <div class="balao-texto">${t(s)}: maximizar o dano
      ou desvantagem no alvo?</div>
    <div class="balao-acoes">
      <button class="balao-principal" data-escolha="maximizar"
        ${o?"":"disabled"}>💥 Maximizar dano</button>
      <button data-escolha="desvantagem">🔻 Desvantagem no alvo</button>
    </div>
  </div>`,e.querySelectorAll("[data-escolha]").forEach(i=>i.addEventListener("click",()=>{e.querySelectorAll("[data-escolha]").forEach(n=>{n.disabled=!0}),r({tipo:"macro-critico-escolha",escolha:i.dataset.escolha})}))}function C(){const s=a.get("nome")??"Talento",l=a.get("condicao")??"condição",o=a.get("alvo")??"alvo",i=Number(a.get("custo"))||0;e.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Sustentar talento">
    <div class="balao-nome">Sustentar ${t(s)}?</div>
    <div class="balao-texto">${t(l)} em ${t(o)}.
      Sustentar consome ${i} PM.</div>
    <div class="balao-acoes">
      <button data-sustentar="nao">Encerrar</button>
      <button class="balao-principal" data-sustentar="sim">Sustentar · ${i} PM</button>
    </div>
  </div>`,e.querySelectorAll("[data-sustentar]").forEach(n=>n.addEventListener("click",()=>{e.querySelectorAll("[data-sustentar]").forEach(d=>{d.disabled=!0}),r({tipo:"sustentacao-escolha",sustentar:n.dataset.sustentar==="sim"})}))}function N(){const s=a.get("nome")??"Token",l=a.get("ataque")??"Ataque",o=Number(a.get("bloqueioFaces"))||0,i=a.get("gratuito")==="1",n=Number(a.get("gratuitosRestantes"))||0,d=a.get("podeBloquear")==="1",g=a.get("motivo")??"";a.get("gatilho"),e.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="Defesa do ataque">
    <div class="balao-nome">🛡 Defesa · ${t(s)}</div>
    <div class="balao-texto">${t(l)}: esquiva ou bloqueia?
      Escolha antes de qualquer rolagem.${g?` ${t(g)}`:""}</div>
    <div class="balao-acoes">
      <button data-defesa="esquiva">Esquiva</button>
      <button class="balao-principal" data-defesa="bloqueio"
        ${d?"":"disabled"}>Bloqueio${o?` d${o}`:""}${i?` · grátis (${n} restam)`:" · PR/PA"}</button>
    </div>
  </div>`,e.querySelectorAll("[data-defesa]").forEach(f=>f.addEventListener("click",()=>{e.querySelectorAll("[data-defesa]").forEach(A=>{A.disabled=!0}),r({tipo:"macro-defesa-escolha",escolha:f.dataset.defesa,fila:a.get("fila")??void 0,atual:a.get("atual")??void 0,alvo:a.get("alvo")??void 0})}))}function R(){const s=c==="ativar";e.innerHTML=`<div class="balao-talento balao-barra" role="dialog"
      aria-label="${s?"Ativar efeito secundário":"Condição do efeito secundário"}">
    <div class="balao-nome">⚡ ${t(v)}</div>
    <div class="balao-texto">${t(m)}</div>
    <div class="balao-acoes">
      ${s?`<button data-secundario="cancelar">Cancelar</button>
      <button data-secundario="nao">Não ativar</button>
      <button class="balao-principal" data-secundario="sim">Ativar</button>`:`<button data-secundario="nao">Não</button>
      <button class="balao-principal" data-secundario="sim">Aplicar</button>`}
    </div>
  </div>`,e.querySelectorAll("[data-secundario]").forEach(l=>l.addEventListener("click",()=>{e.querySelectorAll("[data-secundario]").forEach(o=>{o.disabled=!0}),r({tipo:s?"macro-ativar-secundario":"macro-secundario-pergunta",resposta:l.dataset.secundario})}))}function S(){c==="ativar"||c==="perguntar"?R():c==="defesa"?N():c==="sustentar"?C():c==="alvos"?M():c==="critico"?I():c==="item"?x():T()}E.onReady(S);S();
