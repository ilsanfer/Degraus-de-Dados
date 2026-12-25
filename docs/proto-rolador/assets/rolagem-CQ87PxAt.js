import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as b,d as f,C as B}from"./constantes-D1F_wzb-.js";/* empty css                    */import{n as F,a as N,o as D,r as G,f as V,q as H,T as j,u as J,b as K,c as Q,v as W,p as X,w as Y,g as Z,x as aa,s as oa,y as ta,e as ea,z as sa}from"./rolador-CwKjEgKT.js";const $=new URLSearchParams(location.search),T=$.get("token")??"",u=$.get("nome")||"Token",S=$.get("atributo")||null,M=$.get("mestre")==="1",k=["FOR","DES","INT","VON"],z=Object.fromEntries(k.map(o=>[o,Number($.get(o.toLowerCase()))||0]));let d=F($.get("tipo")),h=$.get("area")??"",m=null;const ia=new Map(($.get("riquezas")??"").split(",").filter(Boolean).map(o=>o.split(":").map(Number)));let c=Math.min(5,Math.max(1,Number($.get("categoria-riqueza"))||2)),q=1;const R=()=>ia.get(c)??(c===Number($.get("categoria-riqueza"))&&Number($.get("dado-riqueza"))||0);let r=null,A=oa(),n=k.includes(S)?S:null,g=J,i=!1;const C=Math.max(0,Number($.get("pa"))||0),l=document.getElementById("app"),L=o=>o.replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s]),P=o=>`${o>0?"+":""}${o}`;function O(o){const s=o.passos.map(t=>`d${t.dado}=${t.valor}${t.depois===null?" → esgota":t.depois!==t.dado?` → d${t.depois}`:""}`).join(" · ");return o.compraRealiza?`${s} — compra realizada`+(o.esgotou?o.categoriaFinal===0?"; riqueza esgotada.":`; categoria cai para ${o.categoriaFinal} (dado novo manual).`:`; fica Riqueza ${o.categoriaFinal} (d${o.dadoFinal}).`):`${s} — esgotou antes de completar: compra não se realiza e nada se perde.`}function p(){const o=N(A)===0,s=D(d),t=s&&n?z[n]:0,v=K.map(a=>{const e=A[a]??0;return`<span class="seletor-dado">
      <button class="seletor-forma forma-d${a}" data-dado="${a}"
        style="background:${Q[a]}" ${i?"disabled":""}
        title="d${a}: clique adiciona, clique direito tira"
        aria-label="Adicionar um d${a} ao conjunto">${a}</button>
      ${e>0?`<span class="seletor-selo">${e}</span>
      <button class="seletor-tirar" data-tirar="${a}"
        ${i?"disabled":""}
        aria-label="Tirar um d${a} do conjunto">−</button>`:""}
    </span>`}).join("");l.innerHTML=`<div class="popup-rolagem-fundo">
    <div class="popup-rolagem" role="dialog" aria-label="Rolagem de ${L(u)}">
      <div class="popup-titulo">Rolagem · ${L(u)}${s&&S&&n?` · ${n} ${P(z[n])}`:""}</div>
      <div class="popup-tipos">${j.map(a=>`
        <button data-tipo="${a.id}" class="${d===a.id?"sel":""}"
          ${i?"disabled":""}>${a.icone} ${a.rotulo}</button>`).join("")}
      </div>
      ${d==="dano"?`
      <div class="popup-pergunta">O dano é em alvo único ou em área?</div>
      <div class="popup-tipos">
        <button data-dano-modo="unico" class="${m===!1?"sel":""}"
          ${i?"disabled":""}>🎯 Alvo único · Piso de Dano</button>
        <button data-dano-modo="area" class="${m===!0?"sel":""}"
          ${i?"disabled":""}>💥 Área · sem piso</button>
      </div>
      ${m?`<div class="popup-linha"><span class="popup-rotulo">Área</span>
        <input class="popup-area" data-area value="${L(h)}"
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
      <div class="popup-nota">${R()?`Dado de Riqueza da categoria ${c}: d${R()}`:`Sem dado de Riqueza na categoria ${c} na ficha`}</div>
      ${r?`<div class="popup-nota">${L(O(r))}</div>`:""}`:`
      <div class="seletor-dados">${v}</div>
      <div class="seletor-dica">clique adiciona · clique direito tira</div>`}
      ${s&&W(S)?`
      <div class="popup-linha"><span class="popup-rotulo">Atributo</span>
        <span class="popup-atributos">${k.map(a=>`
          <button data-atributo="${a}" class="${n===a?"sel":""}"
            ${i?"disabled":""}>${a} ${P(z[a])}</button>`).join("")}
        </span></div>`:""}
      ${s?`<div class="popup-nota">${C>0?`Teste consome 1 PA (restam ${C})`:"Sem PA: o teste não pode rolar (decisão manual do mestre fora do popup)"}</div>`:""}
      ${s?`<div class="popup-linha"><span class="popup-rotulo">CD</span>
        <span class="popup-cd">
          <button data-cd="-1" ${i?"disabled":""} aria-label="Diminuir CD">−</button>
          <b>${g}</b>
          <button data-cd="1" ${i?"disabled":""} aria-label="Aumentar CD">+</button>
        </span></div>`:""}
      <div class="popup-previa">${d==="riqueza"?`Custo Riqueza ${c}x${q}`:`${L(X(A,t))}${s?` contra CD ${g}`:""}${d==="dano"?m===null?" · escolha alvo único ou área":m?" · bruto, sem piso":" · com Piso de Dano":""}`}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar ${i?"disabled":""}>${r?"Fechar sem aplicar":"Cancelar"}</button>
        ${r&&r.compraRealiza&&(r.dadoFinal!==R()||r.categoriaFinal!==c)?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':`<button class="popup-rolar" data-rolar
          ${i||d==="dano"&&m===null||d!=="riqueza"&&o||d==="riqueza"&&!R()||s&&(!n||C<=0)?"disabled":""}>${i?"Rolando…":"🎲 Rolar"}</button>`}
      </div>
    </div>
  </div>`,da()}function da(){var s,t,v,a;const o=(e,E)=>{i||(A=ea(A,e,E),p())};l.querySelectorAll("[data-dado]").forEach(e=>{const E=Number(e.dataset.dado);e.addEventListener("click",()=>o(E,1)),e.addEventListener("contextmenu",y=>{y.preventDefault(),o(E,-1)})}),l.querySelectorAll("[data-tirar]").forEach(e=>e.addEventListener("click",()=>o(Number(e.dataset.tirar),-1))),l.querySelectorAll("[data-tipo]").forEach(e=>e.addEventListener("click",()=>{d=F(e.dataset.tipo),r=null,p()})),l.querySelectorAll("[data-dano-modo]").forEach(e=>e.addEventListener("click",()=>{m=e.dataset.danoModo==="area",p()})),l.querySelectorAll("[data-categoria-custo]").forEach(e=>e.addEventListener("click",()=>{c=Number(e.dataset.categoriaCusto),r=null,p()})),l.querySelectorAll("[data-quantidade-custo]").forEach(e=>e.addEventListener("click",()=>{q=Number(e.dataset.quantidadeCusto),r=null,p()})),(s=l.querySelector("[data-aplicar-riqueza]"))==null||s.addEventListener("click",()=>{r&&(b.broadcast.sendMessage(f,{tipo:"riqueza-aplicar",tokenId:T,categoria:c,dadoFinal:r.dadoFinal,categoriaFinal:r.categoriaFinal},{destination:"LOCAL"}).catch(()=>{}),b.broadcast.sendMessage(f,{tipo:"popup-rolagem-fechar"},{destination:"LOCAL"}).catch(()=>{}))}),(t=l.querySelector("[data-area]"))==null||t.addEventListener("input",e=>{h=e.target.value}),l.querySelectorAll("[data-atributo]").forEach(e=>e.addEventListener("click",()=>{n=e.dataset.atributo,p()})),l.querySelectorAll("[data-cd]").forEach(e=>e.addEventListener("click",()=>{g=ta(g,Number(e.dataset.cd)),p()})),(v=l.querySelector("[data-cancelar]"))==null||v.addEventListener("click",()=>{i||b.broadcast.sendMessage(f,{tipo:"popup-rolagem-cancelar"},{destination:"LOCAL"}).catch(()=>{})}),(a=l.querySelector("[data-rolar]"))==null||a.addEventListener("click",()=>{w()})}async function w(){if(i)return;if(d==="riqueza"){await ra();return}if(N(A)===0||d==="dano"&&m===null||D(d)&&(!n||C<=0))return;i=!0,p();const o=D(d),s=o&&n?z[n]:0,t=G(V(A),s),v=Z(t.total,g),a=d==="dano"?H(t.dados,m===!0):null,e=a?a.final:t.total,E=j.find(_=>_.id===d),y=d==="teste"&&n?`${u} · ${n}`:d==="dano"?`${u} · dano ${m?`em área${h.trim()?` [${h.trim()}]`:""} (bruto)`:`alvo único (bruto ${a.bruto})`}`:`${u} · rolagem comum`,I={id:`rolagem-${Date.now().toString(36)}`,rotulo:`${E.icone} ${y}`,dados:t.dados,total:e,resumo:t.resumo,notacao:t.notacao,...o?{cd:g}:{}},U=d==="teste"&&n?`${u} rolou ${n}: ${t.notacao} = ${t.total} (${t.resumo}) · CD ${g} → ${v.rotulo}`:d==="dano"&&a?m?`${u} rolou dano em área${h.trim()?` [${h.trim()}]`:""}: ${t.notacao} = ${a.bruto} bruto (${t.resumo}), sem Piso; Esquiva do defensor reduz à metade`:`${u} rolou dano alvo único: ${t.notacao} bruto ${a.bruto} (${t.resumo}) → ${a.final} com Piso de Dano`:`${u} rolou comum: ${t.notacao} = ${t.total} (${t.resumo})`;await x(I,U,o?t.total>=g:void 0)}async function ra(){const o=R();if(!o||r)return;i=!0,p(),r=Y(c,o,q,a=>sa(a));const s=r,t={id:`rolagem-${Date.now().toString(36)}`,rotulo:`🪙 ${u} · riqueza ${c}x${q}`,dados:s.passos.map(a=>({faces:a.dado,valor:a.valor})),total:s.compraRealiza?s.dadoFinal?`d${s.dadoFinal}`:"esgotou":"não comprou",resumo:O(s),notacao:`Riqueza ${c}x${q}`},v=`${u} rolou riqueza ${c}x${q}: `+O(s);await x(t,v,void 0,!1),i=!1,p()}async function x(o,s,t,v=!0){await b.broadcast.sendMessage(f,{tipo:"popup-rolagem-resultado",tokenId:T,nome:u,atributo:n,tipoRolagem:d,contaIniciativa:aa(d),sucesso:t,soMestre:M,entrada:s},{destination:"LOCAL"}).catch(()=>{}),b.broadcast.sendMessage(f,{tipo:"rolagem-mesa",...o},{destination:"LOCAL"}).catch(()=>{}),M||b.broadcast.sendMessage(B,o,{destination:"REMOTE"}).catch(()=>{}),v&&b.broadcast.sendMessage(f,{tipo:"popup-rolagem-fechar"},{destination:"LOCAL"}).catch(()=>{})}document.addEventListener("keydown",o=>{o.key==="Escape"&&!i&&b.broadcast.sendMessage(f,{tipo:"popup-rolagem-cancelar"},{destination:"LOCAL"}).catch(()=>{}),o.key==="Enter"&&!i&&w()});b.onReady(p);p();
