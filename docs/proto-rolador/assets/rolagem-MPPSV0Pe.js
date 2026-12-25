import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as b,d as f,C as V}from"./constantes-LetfE10x.js";/* empty css                    */import{n as j,a as T,o as O,r as H,f as J,q as K,T as w,u as Q,b as W,c as X,v as Y,p as Z,w as aa,g as oa,x as ta,s as ea,y as sa,e as ia,z as ra}from"./rolador-CwKjEgKT.js";const u=new URLSearchParams(location.search),x=u.get("token")??"",p=u.get("nome")||"Token",S=u.get("atributo")||null,M=u.get("mestre")==="1",k=["FOR","DES","INT","VON"],z=Object.fromEntries(k.map(o=>[o,Number(u.get(o.toLowerCase()))||0]));let r=j(u.get("tipo")),h=u.get("area")??"",m=null;const da=new Map((u.get("riquezas")??"").split(",").filter(Boolean).map(o=>o.split(":").map(Number)));let c=Math.min(5,Math.max(1,Number(u.get("categoria-riqueza"))||2)),q=1;const R=()=>da.get(c)??(c===Number(u.get("categoria-riqueza"))&&Number(u.get("dado-riqueza"))||0);let d=null,A=ea(),n=k.includes(S)?S:null,g=Q,i=!1;const F=u.get("custo"),D=F==="par"?"PAr":F==="pa"?"PA":null,C=Math.max(0,Number(u.get("saldo"))||0),l=document.getElementById("app"),L=o=>o.replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s]),N=o=>`${o>0?"+":""}${o}`;function P(o){const s=o.passos.map(t=>`d${t.dado}=${t.valor}${t.depois===null?" → esgota":t.depois!==t.dado?` → d${t.depois}`:""}`).join(" · ");return o.compraRealiza?`${s} — compra realizada`+(o.esgotou?o.categoriaFinal===0?"; riqueza esgotada.":`; categoria cai para ${o.categoriaFinal} (dado novo manual).`:`; fica Riqueza ${o.categoriaFinal} (d${o.dadoFinal}).`):`${s} — esgotou antes de completar: compra não se realiza e nada se perde.`}function $(){const o=T(A)===0,s=O(r),t=s&&n?z[n]:0,v=W.map(a=>{const e=A[a]??0;return`<span class="seletor-dado">
      <button class="seletor-forma forma-d${a}" data-dado="${a}"
        style="background:${X[a]}" ${i?"disabled":""}
        title="d${a}: clique adiciona, clique direito tira"
        aria-label="Adicionar um d${a} ao conjunto">${a}</button>
      ${e>0?`<span class="seletor-selo">${e}</span>
      <button class="seletor-tirar" data-tirar="${a}"
        ${i?"disabled":""}
        aria-label="Tirar um d${a} do conjunto">−</button>`:""}
    </span>`}).join("");l.innerHTML=`<div class="popup-rolagem-fundo">
    <div class="popup-rolagem" role="dialog" aria-label="Rolagem de ${L(p)}">
      <div class="popup-titulo">Rolagem · ${L(p)}${s&&S&&n?` · ${n} ${N(z[n])}`:""}</div>
      <div class="popup-tipos">${w.map(a=>`
        <button data-tipo="${a.id}" class="${r===a.id?"sel":""}"
          ${i?"disabled":""}>${a.icone} ${a.rotulo}</button>`).join("")}
      </div>
      ${r==="dano"?`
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
      ${r==="riqueza"?`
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
      ${d?`<div class="popup-nota">${L(P(d))}</div>`:""}`:`
      <div class="seletor-dados">${v}</div>
      <div class="seletor-dica">clique adiciona · clique direito tira</div>`}
      ${s&&Y(S)?`
      <div class="popup-linha"><span class="popup-rotulo">Atributo</span>
        <span class="popup-atributos">${k.map(a=>`
          <button data-atributo="${a}" class="${n===a?"sel":""}"
            ${i?"disabled":""}>${a} ${N(z[a])}</button>`).join("")}
        </span></div>`:""}
      ${s?`<div class="popup-nota">${D&&C>0?`Teste consome 1 ${D} (restam ${C})`:"Sem PAr e sem PA: o teste não pode rolar (decisão manual do mestre fora do popup)"}</div>`:""}
      ${s?`<div class="popup-linha"><span class="popup-rotulo">CD</span>
        <span class="popup-cd">
          <button data-cd="-1" ${i?"disabled":""} aria-label="Diminuir CD">−</button>
          <b>${g}</b>
          <button data-cd="1" ${i?"disabled":""} aria-label="Aumentar CD">+</button>
        </span></div>`:""}
      <div class="popup-previa">${r==="riqueza"?`Custo Riqueza ${c}x${q}`:`${L(Z(A,t))}${s?` contra CD ${g}`:""}${r==="dano"?m===null?" · escolha alvo único ou área":m?" · bruto, sem piso":" · com Piso de Dano":""}`}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar ${i?"disabled":""}>${d?"Fechar sem aplicar":"Cancelar"}</button>
        ${d&&d.compraRealiza&&(d.dadoFinal!==R()||d.categoriaFinal!==c)?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':`<button class="popup-rolar" data-rolar
          ${i||r==="dano"&&m===null||r!=="riqueza"&&o||r==="riqueza"&&!R()||s&&(!n||!D||C<=0)?"disabled":""}>${i?"Rolando…":"🎲 Rolar"}</button>`}
      </div>
    </div>
  </div>`,na()}function na(){var s,t,v,a;const o=(e,E)=>{i||(A=ia(A,e,E),$())};l.querySelectorAll("[data-dado]").forEach(e=>{const E=Number(e.dataset.dado);e.addEventListener("click",()=>o(E,1)),e.addEventListener("contextmenu",y=>{y.preventDefault(),o(E,-1)})}),l.querySelectorAll("[data-tirar]").forEach(e=>e.addEventListener("click",()=>o(Number(e.dataset.tirar),-1))),l.querySelectorAll("[data-tipo]").forEach(e=>e.addEventListener("click",()=>{r=j(e.dataset.tipo),d=null,$()})),l.querySelectorAll("[data-dano-modo]").forEach(e=>e.addEventListener("click",()=>{m=e.dataset.danoModo==="area",$()})),l.querySelectorAll("[data-categoria-custo]").forEach(e=>e.addEventListener("click",()=>{c=Number(e.dataset.categoriaCusto),d=null,$()})),l.querySelectorAll("[data-quantidade-custo]").forEach(e=>e.addEventListener("click",()=>{q=Number(e.dataset.quantidadeCusto),d=null,$()})),(s=l.querySelector("[data-aplicar-riqueza]"))==null||s.addEventListener("click",()=>{d&&(b.broadcast.sendMessage(f,{tipo:"riqueza-aplicar",tokenId:x,categoria:c,dadoFinal:d.dadoFinal,categoriaFinal:d.categoriaFinal},{destination:"LOCAL"}).catch(()=>{}),b.broadcast.sendMessage(f,{tipo:"popup-rolagem-fechar"},{destination:"LOCAL"}).catch(()=>{}))}),(t=l.querySelector("[data-area]"))==null||t.addEventListener("input",e=>{h=e.target.value}),l.querySelectorAll("[data-atributo]").forEach(e=>e.addEventListener("click",()=>{n=e.dataset.atributo,$()})),l.querySelectorAll("[data-cd]").forEach(e=>e.addEventListener("click",()=>{g=sa(g,Number(e.dataset.cd)),$()})),(v=l.querySelector("[data-cancelar]"))==null||v.addEventListener("click",()=>{i||b.broadcast.sendMessage(f,{tipo:"popup-rolagem-cancelar"},{destination:"LOCAL"}).catch(()=>{})}),(a=l.querySelector("[data-rolar]"))==null||a.addEventListener("click",()=>{I()})}async function I(){if(i)return;if(r==="riqueza"){await la();return}if(T(A)===0||r==="dano"&&m===null||O(r)&&(!n||C<=0))return;i=!0,$();const o=O(r),s=o&&n?z[n]:0,t=H(J(A),s),v=oa(t.total,g),a=r==="dano"?K(t.dados,m===!0):null,e=a?a.final:t.total,E=w.find(G=>G.id===r),y=r==="teste"&&n?`${p} · ${n}`:r==="dano"?`${p} · dano ${m?`em área${h.trim()?` [${h.trim()}]`:""} (bruto)`:`alvo único (bruto ${a.bruto})`}`:`${p} · rolagem comum`,_={id:`rolagem-${Date.now().toString(36)}`,rotulo:`${E.icone} ${y}`,dados:t.dados,total:e,resumo:t.resumo,notacao:t.notacao,...o?{cd:g}:{}},B=r==="teste"&&n?`${p} rolou ${n}: ${t.notacao} = ${t.total} (${t.resumo}) · CD ${g} → ${v.rotulo}`:r==="dano"&&a?m?`${p} rolou dano em área${h.trim()?` [${h.trim()}]`:""}: ${t.notacao} = ${a.bruto} bruto (${t.resumo}), sem Piso; Esquiva do defensor reduz à metade`:`${p} rolou dano alvo único: ${t.notacao} bruto ${a.bruto} (${t.resumo}) → ${a.final} com Piso de Dano`:`${p} rolou comum: ${t.notacao} = ${t.total} (${t.resumo})`;await U(_,B,o?t.total>=g:void 0)}async function la(){const o=R();if(!o||d)return;i=!0,$(),d=aa(c,o,q,a=>ra(a));const s=d,t={id:`rolagem-${Date.now().toString(36)}`,rotulo:`🪙 ${p} · riqueza ${c}x${q}`,dados:s.passos.map(a=>({faces:a.dado,valor:a.valor})),total:s.compraRealiza?s.dadoFinal?`d${s.dadoFinal}`:"esgotou":"não comprou",resumo:P(s),notacao:`Riqueza ${c}x${q}`},v=`${p} rolou riqueza ${c}x${q}: `+P(s);await U(t,v,void 0,!1),i=!1,$()}async function U(o,s,t,v=!0){await b.broadcast.sendMessage(f,{tipo:"popup-rolagem-resultado",tokenId:x,nome:p,atributo:n,tipoRolagem:r,contaIniciativa:ta(r),sucesso:t,soMestre:M,entrada:s},{destination:"LOCAL"}).catch(()=>{}),b.broadcast.sendMessage(f,{tipo:"rolagem-mesa",...o},{destination:"LOCAL"}).catch(()=>{}),M||b.broadcast.sendMessage(V,o,{destination:"REMOTE"}).catch(()=>{}),v&&b.broadcast.sendMessage(f,{tipo:"popup-rolagem-fechar"},{destination:"LOCAL"}).catch(()=>{})}document.addEventListener("keydown",o=>{o.key==="Escape"&&!i&&b.broadcast.sendMessage(f,{tipo:"popup-rolagem-cancelar"},{destination:"LOCAL"}).catch(()=>{}),o.key==="Enter"&&!i&&I()});b.onReady($);$();
