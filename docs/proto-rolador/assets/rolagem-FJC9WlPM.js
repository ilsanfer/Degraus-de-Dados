import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as i,d as p,C as O}from"./constantes-CkS56ALk.js";/* empty css                    */import{a as C,r as R,f as S,n as D,b as k,c as q,o as y,p as j,g as M,s as N,q as P,e as T}from"./rolador-B4nis2XK.js";const m=new URLSearchParams(location.search),U=m.get("token")??"",b=m.get("nome")||"Token",v=m.get("atributo")||null,A=m.get("mestre")==="1",L=["FOR","DES","INT","VON"],$=Object.fromEntries(L.map(t=>[t,Number(m.get(t.toLowerCase()))||0]));let l=N(),s=L.includes(v)?v:null,r=D,e=!1;const d=document.getElementById("app"),g=t=>t.replace(/[&<>"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o]),E=t=>`${t>0?"+":""}${t}`;function u(){const t=C(l)===0,o=s?$[s]:0,c=k.map(a=>{const n=l[a]??0;return`<span class="seletor-dado">
      <button class="seletor-forma forma-d${a}" data-dado="${a}"
        style="background:${q[a]}" ${e?"disabled":""}
        title="d${a}: clique adiciona, clique direito tira"
        aria-label="Adicionar um d${a} ao conjunto">${a}</button>
      ${n>0?`<span class="seletor-selo">${n}</span>
      <button class="seletor-tirar" data-tirar="${a}"
        ${e?"disabled":""}
        aria-label="Tirar um d${a} do conjunto">−</button>`:""}
    </span>`}).join("");d.innerHTML=`<div class="popup-rolagem-fundo">
    <div class="popup-rolagem" role="dialog" aria-label="Rolagem de ${g(b)}">
      <div class="popup-titulo">Rolagem · ${g(b)}${v&&s?` · ${s} ${E($[s])}`:""}</div>
      <div class="seletor-dados">${c}</div>
      <div class="seletor-dica">clique adiciona · clique direito tira</div>
      ${y(v)?`
      <div class="popup-linha"><span class="popup-rotulo">Atributo</span>
        <span class="popup-atributos">${L.map(a=>`
          <button data-atributo="${a}" class="${s===a?"sel":""}"
            ${e?"disabled":""}>${a} ${E($[a])}</button>`).join("")}
        </span></div>`:""}
      <div class="popup-linha"><span class="popup-rotulo">CD</span>
        <span class="popup-cd">
          <button data-cd="-1" ${e?"disabled":""} aria-label="Diminuir CD">−</button>
          <b>${r}</b>
          <button data-cd="1" ${e?"disabled":""} aria-label="Aumentar CD">+</button>
        </span></div>
      <div class="popup-previa">${g(j(l,o))} contra CD ${r}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar ${e?"disabled":""}>Cancelar</button>
        <button class="popup-rolar" data-rolar
          ${e||t||!s?"disabled":""}>${e?"Rolando…":"🎲 Rolar"}</button>
      </div>
    </div>
  </div>`,w()}function w(){var o,c;const t=(a,n)=>{e||(l=T(l,a,n),u())};d.querySelectorAll("[data-dado]").forEach(a=>{const n=Number(a.dataset.dado);a.addEventListener("click",()=>t(n,1)),a.addEventListener("contextmenu",h=>{h.preventDefault(),t(n,-1)})}),d.querySelectorAll("[data-tirar]").forEach(a=>a.addEventListener("click",()=>t(Number(a.dataset.tirar),-1))),d.querySelectorAll("[data-atributo]").forEach(a=>a.addEventListener("click",()=>{s=a.dataset.atributo,u()})),d.querySelectorAll("[data-cd]").forEach(a=>a.addEventListener("click",()=>{r=P(r,Number(a.dataset.cd)),u()})),(o=d.querySelector("[data-cancelar]"))==null||o.addEventListener("click",()=>{e||i.broadcast.sendMessage(p,{tipo:"popup-rolagem-cancelar"},{destination:"LOCAL"}).catch(()=>{})}),(c=d.querySelector("[data-rolar]"))==null||c.addEventListener("click",()=>{f()})}async function f(){if(e||!s||C(l)===0)return;e=!0,u();const t=$[s],o=R(S(l),t),c=M(o.total,r),a={id:`rolagem-${Date.now().toString(36)}`,rotulo:`${b} · ${s}`,dados:o.dados,total:o.total,resumo:o.resumo,notacao:o.notacao,cd:r};await i.broadcast.sendMessage(p,{tipo:"popup-rolagem-resultado",tokenId:U,nome:b,atributo:s,sucesso:o.total>=r,soMestre:A,entrada:`${b} rolou ${s}: ${o.notacao} = ${o.total} (${o.resumo}) · CD ${r} → ${c.rotulo}`},{destination:"LOCAL"}).catch(()=>{}),i.broadcast.sendMessage(p,{tipo:"rolagem-mesa",...a},{destination:"LOCAL"}).catch(()=>{}),A||i.broadcast.sendMessage(O,a,{destination:"REMOTE"}).catch(()=>{}),i.broadcast.sendMessage(p,{tipo:"popup-rolagem-fechar"},{destination:"LOCAL"}).catch(()=>{})}document.addEventListener("keydown",t=>{t.key==="Escape"&&!e&&i.broadcast.sendMessage(p,{tipo:"popup-rolagem-cancelar"},{destination:"LOCAL"}).catch(()=>{}),t.key==="Enter"&&!e&&f()});i.onReady(u);u();
