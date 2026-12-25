import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as $,d as E,C as P}from"./constantes-CkS56ALk.js";/* empty css                    */import{n as D,a as k,o as C,r as I,f as w,T as z,q as U,u as _,b as G,c as B,v as V,p as x,g as F,s as h,w as H,e as J}from"./rolador-BMZPvWdF.js";const c=new URLSearchParams(location.search),K=c.get("token")??"",d=c.get("nome")||"Token",f=c.get("atributo")||null,S=c.get("mestre")==="1",O=["FOR","DES","INT","VON"],R=Object.fromEntries(O.map(t=>[t,Number(c.get(t.toLowerCase()))||0]));let e=D(c.get("tipo")),b=c.get("area")??"";const L=Number(c.get("dado-riqueza"))||0,q=c.get("categoria-riqueza")??"",T=()=>L?{...h(),4:0,6:0,8:0,10:0,12:0,[L]:1}:h();let p=e==="riqueza"?T():h(),i=O.includes(f)?f:null,u=U,s=!1;const l=document.getElementById("app"),g=t=>t.replace(/[&<>"']/g,r=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[r]),y=t=>`${t>0?"+":""}${t}`;function m(){const t=k(p)===0,r=C(e),o=r&&i?R[i]:0,v=G.map(a=>{const n=p[a]??0;return`<span class="seletor-dado">
      <button class="seletor-forma forma-d${a}" data-dado="${a}"
        style="background:${B[a]}" ${s?"disabled":""}
        title="d${a}: clique adiciona, clique direito tira"
        aria-label="Adicionar um d${a} ao conjunto">${a}</button>
      ${n>0?`<span class="seletor-selo">${n}</span>
      <button class="seletor-tirar" data-tirar="${a}"
        ${s?"disabled":""}
        aria-label="Tirar um d${a} do conjunto">−</button>`:""}
    </span>`}).join("");l.innerHTML=`<div class="popup-rolagem-fundo">
    <div class="popup-rolagem" role="dialog" aria-label="Rolagem de ${g(d)}">
      <div class="popup-titulo">Rolagem · ${g(d)}${r&&f&&i?` · ${i} ${y(R[i])}`:""}</div>
      <div class="popup-tipos">${z.map(a=>`
        <button data-tipo="${a.id}" class="${e===a.id?"sel":""}"
          ${s?"disabled":""}>${a.icone} ${a.rotulo}</button>`).join("")}
      </div>
      ${e==="dano"?`
      <div class="popup-linha"><span class="popup-rotulo">Área</span>
        <input class="popup-area" data-area value="${g(b)}"
          placeholder="Onde o dano se aplica" ${s?"disabled":""}
          aria-label="Área do dano" /></div>`:""}
      ${e==="riqueza"&&L?`
      <div class="popup-nota">Riqueza ${g(q)} · dado da categoria: d${L}</div>`:""}
      <div class="seletor-dados">${v}</div>
      <div class="seletor-dica">clique adiciona · clique direito tira</div>
      ${r&&V(f)?`
      <div class="popup-linha"><span class="popup-rotulo">Atributo</span>
        <span class="popup-atributos">${O.map(a=>`
          <button data-atributo="${a}" class="${i===a?"sel":""}"
            ${s?"disabled":""}>${a} ${y(R[a])}</button>`).join("")}
        </span></div>`:""}
      ${r?`<div class="popup-linha"><span class="popup-rotulo">CD</span>
        <span class="popup-cd">
          <button data-cd="-1" ${s?"disabled":""} aria-label="Diminuir CD">−</button>
          <b>${u}</b>
          <button data-cd="1" ${s?"disabled":""} aria-label="Aumentar CD">+</button>
        </span></div>`:""}
      <div class="popup-previa">${g(x(p,o))}${r?` contra CD ${u}`:""}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar ${s?"disabled":""}>Cancelar</button>
        <button class="popup-rolar" data-rolar
          ${s||t||r&&!i?"disabled":""}>${s?"Rolando…":"🎲 Rolar"}</button>
      </div>
    </div>
  </div>`,Q()}function Q(){var r,o,v;const t=(a,n)=>{s||(p=J(p,a,n),m())};l.querySelectorAll("[data-dado]").forEach(a=>{const n=Number(a.dataset.dado);a.addEventListener("click",()=>t(n,1)),a.addEventListener("contextmenu",A=>{A.preventDefault(),t(n,-1)})}),l.querySelectorAll("[data-tirar]").forEach(a=>a.addEventListener("click",()=>t(Number(a.dataset.tirar),-1))),l.querySelectorAll("[data-tipo]").forEach(a=>a.addEventListener("click",()=>{e=D(a.dataset.tipo),e==="riqueza"&&L&&(p=T()),m()})),(r=l.querySelector("[data-area]"))==null||r.addEventListener("input",a=>{b=a.target.value}),l.querySelectorAll("[data-atributo]").forEach(a=>a.addEventListener("click",()=>{i=a.dataset.atributo,m()})),l.querySelectorAll("[data-cd]").forEach(a=>a.addEventListener("click",()=>{u=H(u,Number(a.dataset.cd)),m()})),(o=l.querySelector("[data-cancelar]"))==null||o.addEventListener("click",()=>{s||$.broadcast.sendMessage(E,{tipo:"popup-rolagem-cancelar"},{destination:"LOCAL"}).catch(()=>{})}),(v=l.querySelector("[data-rolar]"))==null||v.addEventListener("click",()=>{j()})}async function j(){if(s||k(p)===0||C(e)&&!i)return;s=!0,m();const t=C(e),r=t&&i?R[i]:0,o=I(w(p),r),v=F(o.total,u),a=z.find(N=>N.id===e),n=e==="teste"&&i?`${d} · ${i}`:e==="dano"?`${d} · dano${b.trim()?` [${b.trim()}]`:""}`:e==="riqueza"?`${d} · riqueza${q?` ${q}`:""}`:`${d} · rolagem comum`,A={id:`rolagem-${Date.now().toString(36)}`,rotulo:`${a.icone} ${n}`,dados:o.dados,total:o.total,resumo:o.resumo,notacao:o.notacao,...t?{cd:u}:{}},M=e==="teste"&&i?`${d} rolou ${i}: ${o.notacao} = ${o.total} (${o.resumo}) · CD ${u} → ${v.rotulo}`:e==="dano"?`${d} rolou dano${b.trim()?` [${b.trim()}]`:""}: ${o.notacao} = ${o.total} (${o.resumo})`:e==="riqueza"?`${d} rolou riqueza${q?` ${q}`:""}: ${o.notacao} = ${o.total} (${o.resumo})`:`${d} rolou comum: ${o.notacao} = ${o.total} (${o.resumo})`;await $.broadcast.sendMessage(E,{tipo:"popup-rolagem-resultado",tokenId:K,nome:d,atributo:i,tipoRolagem:e,contaIniciativa:_(e),sucesso:t?o.total>=u:void 0,soMestre:S,entrada:M},{destination:"LOCAL"}).catch(()=>{}),$.broadcast.sendMessage(E,{tipo:"rolagem-mesa",...A},{destination:"LOCAL"}).catch(()=>{}),S||$.broadcast.sendMessage(P,A,{destination:"REMOTE"}).catch(()=>{}),$.broadcast.sendMessage(E,{tipo:"popup-rolagem-fechar"},{destination:"LOCAL"}).catch(()=>{})}document.addEventListener("keydown",t=>{t.key==="Escape"&&!s&&$.broadcast.sendMessage(E,{tipo:"popup-rolagem-cancelar"},{destination:"LOCAL"}).catch(()=>{}),t.key==="Enter"&&!s&&j()});$.onReady(m);m();
