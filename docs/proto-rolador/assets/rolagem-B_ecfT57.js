import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as v,d as f,C as _}from"./constantes-CkS56ALk.js";/* empty css                    */import{n as F,a as j,o as y,r as B,f as G,q as V,T as N,u as H,b as J,c as K,v as Q,p as W,w as X,g as Y,x as Z,s as aa,y as oa,e as ta,z as ea}from"./rolador-CwKjEgKT.js";const $=new URLSearchParams(location.search),P=$.get("token")??"",u=$.get("nome")||"Token",C=$.get("atributo")||null,k=$.get("mestre")==="1",O=["FOR","DES","INT","VON"],h=Object.fromEntries(O.map(o=>[o,Number($.get(o.toLowerCase()))||0]));let d=F($.get("tipo")),R=$.get("area")??"",b=!1;const sa=new Map(($.get("riquezas")??"").split(",").filter(Boolean).map(o=>o.split(":").map(Number)));let c=Math.min(5,Math.max(1,Number($.get("categoria-riqueza"))||2)),q=1;const A=()=>sa.get(c)??(c===Number($.get("categoria-riqueza"))&&Number($.get("dado-riqueza"))||0);let r=null,E=aa(),n=O.includes(C)?C:null,g=H,i=!1;const l=document.getElementById("app"),z=o=>o.replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s]),M=o=>`${o>0?"+":""}${o}`;function D(o){const s=o.passos.map(t=>`d${t.dado}=${t.valor}${t.depois===null?" → esgota":t.depois!==t.dado?` → d${t.depois}`:""}`).join(" · ");return o.compraRealiza?`${s} — compra realizada`+(o.esgotou?o.categoriaFinal===0?"; riqueza esgotada.":`; categoria cai para ${o.categoriaFinal} (dado novo manual).`:`; fica Riqueza ${o.categoriaFinal} (d${o.dadoFinal}).`):`${s} — esgotou antes de completar: compra não se realiza e nada se perde.`}function p(){const o=j(E)===0,s=y(d),t=s&&n?h[n]:0,m=J.map(a=>{const e=E[a]??0;return`<span class="seletor-dado">
      <button class="seletor-forma forma-d${a}" data-dado="${a}"
        style="background:${K[a]}" ${i?"disabled":""}
        title="d${a}: clique adiciona, clique direito tira"
        aria-label="Adicionar um d${a} ao conjunto">${a}</button>
      ${e>0?`<span class="seletor-selo">${e}</span>
      <button class="seletor-tirar" data-tirar="${a}"
        ${i?"disabled":""}
        aria-label="Tirar um d${a} do conjunto">−</button>`:""}
    </span>`}).join("");l.innerHTML=`<div class="popup-rolagem-fundo">
    <div class="popup-rolagem" role="dialog" aria-label="Rolagem de ${z(u)}">
      <div class="popup-titulo">Rolagem · ${z(u)}${s&&C&&n?` · ${n} ${M(h[n])}`:""}</div>
      <div class="popup-tipos">${N.map(a=>`
        <button data-tipo="${a.id}" class="${d===a.id?"sel":""}"
          ${i?"disabled":""}>${a.icone} ${a.rotulo}</button>`).join("")}
      </div>
      ${d==="dano"?`
      <div class="popup-tipos">
        <button data-dano-modo="unico" class="${b?"":"sel"}"
          ${i?"disabled":""}>Alvo único · Piso de Dano</button>
        <button data-dano-modo="area" class="${b?"sel":""}"
          ${i?"disabled":""}>Área · sem piso</button>
      </div>
      ${b?`<div class="popup-linha"><span class="popup-rotulo">Área</span>
        <input class="popup-area" data-area value="${z(R)}"
          placeholder="Onde o dano se aplica" ${i?"disabled":""}
          aria-label="Área do dano" /></div>`:""}`:""}
      ${d==="riqueza"?`
      <div class="popup-linha"><span class="popup-rotulo">Custo</span>
        <span class="popup-atributos">${[1,2,3,4,5].map(a=>`
          <button data-categoria-custo="${a}"
            class="${c===a?"sel":""}"
            ${i?"disabled":""}>${a}</button>`).join("")}
        </span></div>
      <div class="popup-linha"><span class="popup-rotulo">Rolagens</span>
        <span class="popup-atributos">${[1,2,3,4].map(a=>`
          <button data-quantidade-custo="${a}"
            class="${q===a?"sel":""}"
            ${i?"disabled":""}>x${a}</button>`).join("")}
        </span></div>
      <div class="popup-nota">${A()?`Dado de Riqueza da categoria ${c}: d${A()}`:`Sem dado de Riqueza na categoria ${c} na ficha`}</div>
      ${r?`<div class="popup-nota">${z(D(r))}</div>`:""}`:`
      <div class="seletor-dados">${m}</div>
      <div class="seletor-dica">clique adiciona · clique direito tira</div>`}
      ${s&&Q(C)?`
      <div class="popup-linha"><span class="popup-rotulo">Atributo</span>
        <span class="popup-atributos">${O.map(a=>`
          <button data-atributo="${a}" class="${n===a?"sel":""}"
            ${i?"disabled":""}>${a} ${M(h[a])}</button>`).join("")}
        </span></div>`:""}
      ${s?`<div class="popup-linha"><span class="popup-rotulo">CD</span>
        <span class="popup-cd">
          <button data-cd="-1" ${i?"disabled":""} aria-label="Diminuir CD">−</button>
          <b>${g}</b>
          <button data-cd="1" ${i?"disabled":""} aria-label="Aumentar CD">+</button>
        </span></div>`:""}
      <div class="popup-previa">${d==="riqueza"?`Custo Riqueza ${c}x${q}`:`${z(W(E,t))}${s?` contra CD ${g}`:""}${d==="dano"?b?" · bruto, sem piso":" · com Piso de Dano":""}`}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar ${i?"disabled":""}>${r?"Fechar sem aplicar":"Cancelar"}</button>
        ${r&&r.compraRealiza&&(r.dadoFinal!==A()||r.categoriaFinal!==c)?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':`<button class="popup-rolar" data-rolar
          ${i||d!=="riqueza"&&o||d==="riqueza"&&!A()||s&&!n?"disabled":""}>${i?"Rolando…":"🎲 Rolar"}</button>`}
      </div>
    </div>
  </div>`,ia()}function ia(){var s,t,m,a;const o=(e,L)=>{i||(E=ta(E,e,L),p())};l.querySelectorAll("[data-dado]").forEach(e=>{const L=Number(e.dataset.dado);e.addEventListener("click",()=>o(L,1)),e.addEventListener("contextmenu",S=>{S.preventDefault(),o(L,-1)})}),l.querySelectorAll("[data-tirar]").forEach(e=>e.addEventListener("click",()=>o(Number(e.dataset.tirar),-1))),l.querySelectorAll("[data-tipo]").forEach(e=>e.addEventListener("click",()=>{d=F(e.dataset.tipo),r=null,p()})),l.querySelectorAll("[data-dano-modo]").forEach(e=>e.addEventListener("click",()=>{b=e.dataset.danoModo==="area",p()})),l.querySelectorAll("[data-categoria-custo]").forEach(e=>e.addEventListener("click",()=>{c=Number(e.dataset.categoriaCusto),r=null,p()})),l.querySelectorAll("[data-quantidade-custo]").forEach(e=>e.addEventListener("click",()=>{q=Number(e.dataset.quantidadeCusto),r=null,p()})),(s=l.querySelector("[data-aplicar-riqueza]"))==null||s.addEventListener("click",()=>{r&&(v.broadcast.sendMessage(f,{tipo:"riqueza-aplicar",tokenId:P,categoria:c,dadoFinal:r.dadoFinal,categoriaFinal:r.categoriaFinal},{destination:"LOCAL"}).catch(()=>{}),v.broadcast.sendMessage(f,{tipo:"popup-rolagem-fechar"},{destination:"LOCAL"}).catch(()=>{}))}),(t=l.querySelector("[data-area]"))==null||t.addEventListener("input",e=>{R=e.target.value}),l.querySelectorAll("[data-atributo]").forEach(e=>e.addEventListener("click",()=>{n=e.dataset.atributo,p()})),l.querySelectorAll("[data-cd]").forEach(e=>e.addEventListener("click",()=>{g=oa(g,Number(e.dataset.cd)),p()})),(m=l.querySelector("[data-cancelar]"))==null||m.addEventListener("click",()=>{i||v.broadcast.sendMessage(f,{tipo:"popup-rolagem-cancelar"},{destination:"LOCAL"}).catch(()=>{})}),(a=l.querySelector("[data-rolar]"))==null||a.addEventListener("click",()=>{T()})}async function T(){if(i)return;if(d==="riqueza"){await da();return}if(j(E)===0||y(d)&&!n)return;i=!0,p();const o=y(d),s=o&&n?h[n]:0,t=B(G(E),s),m=Y(t.total,g),a=d==="dano"?V(t.dados,b):null,e=a?a.final:t.total,L=N.find(U=>U.id===d),S=d==="teste"&&n?`${u} · ${n}`:d==="dano"?`${u} · dano ${b?`em área${R.trim()?` [${R.trim()}]`:""} (bruto)`:`alvo único (bruto ${a.bruto})`}`:`${u} · rolagem comum`,x={id:`rolagem-${Date.now().toString(36)}`,rotulo:`${L.icone} ${S}`,dados:t.dados,total:e,resumo:t.resumo,notacao:t.notacao,...o?{cd:g}:{}},I=d==="teste"&&n?`${u} rolou ${n}: ${t.notacao} = ${t.total} (${t.resumo}) · CD ${g} → ${m.rotulo}`:d==="dano"&&a?b?`${u} rolou dano em área${R.trim()?` [${R.trim()}]`:""}: ${t.notacao} = ${a.bruto} bruto (${t.resumo}), sem Piso; Esquiva do defensor reduz à metade`:`${u} rolou dano alvo único: ${t.notacao} bruto ${a.bruto} (${t.resumo}) → ${a.final} com Piso de Dano`:`${u} rolou comum: ${t.notacao} = ${t.total} (${t.resumo})`;await w(x,I,o?t.total>=g:void 0)}async function da(){const o=A();if(!o||r)return;i=!0,p(),r=X(c,o,q,a=>ea(a));const s=r,t={id:`rolagem-${Date.now().toString(36)}`,rotulo:`🪙 ${u} · riqueza ${c}x${q}`,dados:s.passos.map(a=>({faces:a.dado,valor:a.valor})),total:s.compraRealiza?s.dadoFinal?`d${s.dadoFinal}`:"esgotou":"não comprou",resumo:D(s),notacao:`Riqueza ${c}x${q}`},m=`${u} rolou riqueza ${c}x${q}: `+D(s);await w(t,m,void 0,!1),i=!1,p()}async function w(o,s,t,m=!0){await v.broadcast.sendMessage(f,{tipo:"popup-rolagem-resultado",tokenId:P,nome:u,atributo:n,tipoRolagem:d,contaIniciativa:Z(d),sucesso:t,soMestre:k,entrada:s},{destination:"LOCAL"}).catch(()=>{}),v.broadcast.sendMessage(f,{tipo:"rolagem-mesa",...o},{destination:"LOCAL"}).catch(()=>{}),k||v.broadcast.sendMessage(_,o,{destination:"REMOTE"}).catch(()=>{}),m&&v.broadcast.sendMessage(f,{tipo:"popup-rolagem-fechar"},{destination:"LOCAL"}).catch(()=>{})}document.addEventListener("keydown",o=>{o.key==="Escape"&&!i&&v.broadcast.sendMessage(f,{tipo:"popup-rolagem-cancelar"},{destination:"LOCAL"}).catch(()=>{}),o.key==="Enter"&&!i&&T()});v.onReady(p);p();
