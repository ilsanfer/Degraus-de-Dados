import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as b,d as f,C as _}from"./constantes-C-kgR-tE.js";/* empty css                    */import{n as F,a as j,o as y,r as B,f as G,q as V,T as N,u as H,b as J,c as K,v as Q,p as W,w as X,g as Y,x as Z,s as aa,y as oa,e as ta,z as ea}from"./rolador-CwKjEgKT.js";const m=new URLSearchParams(location.search),P=m.get("token")??"",u=m.get("nome")||"Token",C=m.get("atributo")||null,k=m.get("mestre")==="1",O=["FOR","DES","INT","VON"],A=Object.fromEntries(O.map(o=>[o,Number(m.get(o.toLowerCase()))||0]));let d=F(m.get("tipo")),R=m.get("area")??"",$=null;const sa=new Map((m.get("riquezas")??"").split(",").filter(Boolean).map(o=>o.split(":").map(Number)));let c=Math.min(5,Math.max(1,Number(m.get("categoria-riqueza"))||2)),q=1;const z=()=>sa.get(c)??(c===Number(m.get("categoria-riqueza"))&&Number(m.get("dado-riqueza"))||0);let n=null,E=aa(),r=O.includes(C)?C:null,g=H,i=!1;const l=document.getElementById("app"),h=o=>o.replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s]),M=o=>`${o>0?"+":""}${o}`;function D(o){const s=o.passos.map(t=>`d${t.dado}=${t.valor}${t.depois===null?" → esgota":t.depois!==t.dado?` → d${t.depois}`:""}`).join(" · ");return o.compraRealiza?`${s} — compra realizada`+(o.esgotou?o.categoriaFinal===0?"; riqueza esgotada.":`; categoria cai para ${o.categoriaFinal} (dado novo manual).`:`; fica Riqueza ${o.categoriaFinal} (d${o.dadoFinal}).`):`${s} — esgotou antes de completar: compra não se realiza e nada se perde.`}function p(){const o=j(E)===0,s=y(d),t=s&&r?A[r]:0,v=J.map(a=>{const e=E[a]??0;return`<span class="seletor-dado">
      <button class="seletor-forma forma-d${a}" data-dado="${a}"
        style="background:${K[a]}" ${i?"disabled":""}
        title="d${a}: clique adiciona, clique direito tira"
        aria-label="Adicionar um d${a} ao conjunto">${a}</button>
      ${e>0?`<span class="seletor-selo">${e}</span>
      <button class="seletor-tirar" data-tirar="${a}"
        ${i?"disabled":""}
        aria-label="Tirar um d${a} do conjunto">−</button>`:""}
    </span>`}).join("");l.innerHTML=`<div class="popup-rolagem-fundo">
    <div class="popup-rolagem" role="dialog" aria-label="Rolagem de ${h(u)}">
      <div class="popup-titulo">Rolagem · ${h(u)}${s&&C&&r?` · ${r} ${M(A[r])}`:""}</div>
      <div class="popup-tipos">${N.map(a=>`
        <button data-tipo="${a.id}" class="${d===a.id?"sel":""}"
          ${i?"disabled":""}>${a.icone} ${a.rotulo}</button>`).join("")}
      </div>
      ${d==="dano"?`
      <div class="popup-pergunta">O dano é em alvo único ou em área?</div>
      <div class="popup-tipos">
        <button data-dano-modo="unico" class="${$===!1?"sel":""}"
          ${i?"disabled":""}>🎯 Alvo único · Piso de Dano</button>
        <button data-dano-modo="area" class="${$===!0?"sel":""}"
          ${i?"disabled":""}>💥 Área · sem piso</button>
      </div>
      ${$?`<div class="popup-linha"><span class="popup-rotulo">Área</span>
        <input class="popup-area" data-area value="${h(R)}"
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
      <div class="popup-nota">${z()?`Dado de Riqueza da categoria ${c}: d${z()}`:`Sem dado de Riqueza na categoria ${c} na ficha`}</div>
      ${n?`<div class="popup-nota">${h(D(n))}</div>`:""}`:`
      <div class="seletor-dados">${v}</div>
      <div class="seletor-dica">clique adiciona · clique direito tira</div>`}
      ${s&&Q(C)?`
      <div class="popup-linha"><span class="popup-rotulo">Atributo</span>
        <span class="popup-atributos">${O.map(a=>`
          <button data-atributo="${a}" class="${r===a?"sel":""}"
            ${i?"disabled":""}>${a} ${M(A[a])}</button>`).join("")}
        </span></div>`:""}
      ${s?`<div class="popup-linha"><span class="popup-rotulo">CD</span>
        <span class="popup-cd">
          <button data-cd="-1" ${i?"disabled":""} aria-label="Diminuir CD">−</button>
          <b>${g}</b>
          <button data-cd="1" ${i?"disabled":""} aria-label="Aumentar CD">+</button>
        </span></div>`:""}
      <div class="popup-previa">${d==="riqueza"?`Custo Riqueza ${c}x${q}`:`${h(W(E,t))}${s?` contra CD ${g}`:""}${d==="dano"?$===null?" · escolha alvo único ou área":$?" · bruto, sem piso":" · com Piso de Dano":""}`}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar ${i?"disabled":""}>${n?"Fechar sem aplicar":"Cancelar"}</button>
        ${n&&n.compraRealiza&&(n.dadoFinal!==z()||n.categoriaFinal!==c)?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':`<button class="popup-rolar" data-rolar
          ${i||d==="dano"&&$===null||d!=="riqueza"&&o||d==="riqueza"&&!z()||s&&!r?"disabled":""}>${i?"Rolando…":"🎲 Rolar"}</button>`}
      </div>
    </div>
  </div>`,ia()}function ia(){var s,t,v,a;const o=(e,L)=>{i||(E=ta(E,e,L),p())};l.querySelectorAll("[data-dado]").forEach(e=>{const L=Number(e.dataset.dado);e.addEventListener("click",()=>o(L,1)),e.addEventListener("contextmenu",S=>{S.preventDefault(),o(L,-1)})}),l.querySelectorAll("[data-tirar]").forEach(e=>e.addEventListener("click",()=>o(Number(e.dataset.tirar),-1))),l.querySelectorAll("[data-tipo]").forEach(e=>e.addEventListener("click",()=>{d=F(e.dataset.tipo),n=null,p()})),l.querySelectorAll("[data-dano-modo]").forEach(e=>e.addEventListener("click",()=>{$=e.dataset.danoModo==="area",p()})),l.querySelectorAll("[data-categoria-custo]").forEach(e=>e.addEventListener("click",()=>{c=Number(e.dataset.categoriaCusto),n=null,p()})),l.querySelectorAll("[data-quantidade-custo]").forEach(e=>e.addEventListener("click",()=>{q=Number(e.dataset.quantidadeCusto),n=null,p()})),(s=l.querySelector("[data-aplicar-riqueza]"))==null||s.addEventListener("click",()=>{n&&(b.broadcast.sendMessage(f,{tipo:"riqueza-aplicar",tokenId:P,categoria:c,dadoFinal:n.dadoFinal,categoriaFinal:n.categoriaFinal},{destination:"LOCAL"}).catch(()=>{}),b.broadcast.sendMessage(f,{tipo:"popup-rolagem-fechar"},{destination:"LOCAL"}).catch(()=>{}))}),(t=l.querySelector("[data-area]"))==null||t.addEventListener("input",e=>{R=e.target.value}),l.querySelectorAll("[data-atributo]").forEach(e=>e.addEventListener("click",()=>{r=e.dataset.atributo,p()})),l.querySelectorAll("[data-cd]").forEach(e=>e.addEventListener("click",()=>{g=oa(g,Number(e.dataset.cd)),p()})),(v=l.querySelector("[data-cancelar]"))==null||v.addEventListener("click",()=>{i||b.broadcast.sendMessage(f,{tipo:"popup-rolagem-cancelar"},{destination:"LOCAL"}).catch(()=>{})}),(a=l.querySelector("[data-rolar]"))==null||a.addEventListener("click",()=>{T()})}async function T(){if(i)return;if(d==="riqueza"){await da();return}if(j(E)===0||d==="dano"&&$===null||y(d)&&!r)return;i=!0,p();const o=y(d),s=o&&r?A[r]:0,t=B(G(E),s),v=Y(t.total,g),a=d==="dano"?V(t.dados,$===!0):null,e=a?a.final:t.total,L=N.find(U=>U.id===d),S=d==="teste"&&r?`${u} · ${r}`:d==="dano"?`${u} · dano ${$?`em área${R.trim()?` [${R.trim()}]`:""} (bruto)`:`alvo único (bruto ${a.bruto})`}`:`${u} · rolagem comum`,x={id:`rolagem-${Date.now().toString(36)}`,rotulo:`${L.icone} ${S}`,dados:t.dados,total:e,resumo:t.resumo,notacao:t.notacao,...o?{cd:g}:{}},I=d==="teste"&&r?`${u} rolou ${r}: ${t.notacao} = ${t.total} (${t.resumo}) · CD ${g} → ${v.rotulo}`:d==="dano"&&a?$?`${u} rolou dano em área${R.trim()?` [${R.trim()}]`:""}: ${t.notacao} = ${a.bruto} bruto (${t.resumo}), sem Piso; Esquiva do defensor reduz à metade`:`${u} rolou dano alvo único: ${t.notacao} bruto ${a.bruto} (${t.resumo}) → ${a.final} com Piso de Dano`:`${u} rolou comum: ${t.notacao} = ${t.total} (${t.resumo})`;await w(x,I,o?t.total>=g:void 0)}async function da(){const o=z();if(!o||n)return;i=!0,p(),n=X(c,o,q,a=>ea(a));const s=n,t={id:`rolagem-${Date.now().toString(36)}`,rotulo:`🪙 ${u} · riqueza ${c}x${q}`,dados:s.passos.map(a=>({faces:a.dado,valor:a.valor})),total:s.compraRealiza?s.dadoFinal?`d${s.dadoFinal}`:"esgotou":"não comprou",resumo:D(s),notacao:`Riqueza ${c}x${q}`},v=`${u} rolou riqueza ${c}x${q}: `+D(s);await w(t,v,void 0,!1),i=!1,p()}async function w(o,s,t,v=!0){await b.broadcast.sendMessage(f,{tipo:"popup-rolagem-resultado",tokenId:P,nome:u,atributo:r,tipoRolagem:d,contaIniciativa:Z(d),sucesso:t,soMestre:k,entrada:s},{destination:"LOCAL"}).catch(()=>{}),b.broadcast.sendMessage(f,{tipo:"rolagem-mesa",...o},{destination:"LOCAL"}).catch(()=>{}),k||b.broadcast.sendMessage(_,o,{destination:"REMOTE"}).catch(()=>{}),v&&b.broadcast.sendMessage(f,{tipo:"popup-rolagem-fechar"},{destination:"LOCAL"}).catch(()=>{})}document.addEventListener("keydown",o=>{o.key==="Escape"&&!i&&b.broadcast.sendMessage(f,{tipo:"popup-rolagem-cancelar"},{destination:"LOCAL"}).catch(()=>{}),o.key==="Enter"&&!i&&T()});b.onReady(p);p();
