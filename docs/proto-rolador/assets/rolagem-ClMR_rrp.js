import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as b,d as A,C as W}from"./constantes-CzY5-Fyw.js";/* empty css                    */import{n as U,b as P,s as X,o as N,r as Y,q as Z,u as aa,T as _,v as oa,c as B,d as ta,w as ea,p as ia,x as sa,g as da,y as ra,z as na,f as la,A as ca}from"./rolador-DcDC4Yew.js";const r=new URLSearchParams(location.search),y=r.get("token")??"",u=r.get("nome")||"Token",M=r.get("atributo")||null,x=r.get("mestre")==="1",j=["FOR","DES","INT","VON"],C=Object.fromEntries(j.map(t=>[t,Number(r.get(t.toLowerCase()))||0]));let s=U(r.get("tipo")),L=r.get("area")??"",v=null;const ua=new Map((r.get("riquezas")??"").split(",").filter(Boolean).map(t=>t.split(":").map(Number)));let p=Math.min(5,Math.max(1,Number(r.get("categoria-riqueza"))||2)),z=1,k=null;const q=()=>k??ua.get(p)??(p===Number(r.get("categoria-riqueza"))&&Number(r.get("dado-riqueza"))||0);let n=null,R=(()=>{const t=X(),i=r.get("selecao");if(!i)return t;const e={};for(const m of i.split(",")){const[a,o]=m.split(":").map(Number);B.includes(a)&&o>0&&(e[a]=Math.min(12,Math.floor(o)))}return P(e)?e:t})();const G=Math.max(-99,Math.min(99,Number(r.get("modificador"))||0)),h=r.get("confirmacao-riqueza")==="1"?{texto:r.get("resultado-riqueza")??"",categoria:Math.min(5,Math.max(1,Number(r.get("categoria-riqueza"))||2)),dadoFinal:Number(r.get("dado-final"))||0,categoriaFinal:Number(r.get("categoria-final"))||0,mudou:r.get("riqueza-mudou")==="1"}:null;let l=j.includes(M)?M:null,f=oa,d=!1;const T=r.get("custo"),O=T==="par"?"PAr":T==="pa"?"PA":null,F=Math.max(0,Number(r.get("saldo"))||0),c=document.getElementById("app"),g=t=>t.replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i]),w=t=>`${t>0?"+":""}${t}`;function S(t){const i=t.passos.map(e=>`d${e.dado}=${e.valor}${e.depois===null?" → esgota":e.depois!==e.dado?` → d${e.depois}`:""}`).join(" · ");return t.compraRealiza?`${i} — compra realizada`+(t.esgotou?t.categoriaFinal===0?"; riqueza esgotada.":`; categoria cai para ${t.categoriaFinal} (dado novo manual).`:`; fica Riqueza ${t.categoriaFinal} (d${t.dadoFinal}).`):`${i} — esgotou antes de completar: compra não se realiza e nada se perde.`}function $(){if(h){c.innerHTML=`<div class="popup-rolagem-fundo">
    <div class="popup-rolagem" role="dialog" aria-label="Riqueza de ${g(u)}">
      <div class="popup-titulo">🪙 Riqueza · ${g(u)}</div>
      <div class="popup-nota">${g(h.texto)}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar>Fechar sem aplicar</button>
        ${h.mudou&&y?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':""}
      </div>
    </div>
  </div>`,I();return}const t=P(R)===0,i=N(s),e=i&&l?C[l]:s==="comum"?G:0,m=B.map(a=>{const o=R[a]??0;return`<span class="seletor-dado">
      <button class="seletor-forma forma-d${a}" data-dado="${a}"
        style="background:${ta[a]}" ${d?"disabled":""}
        title="d${a}: clique adiciona, clique direito tira"
        aria-label="Adicionar um d${a} ao conjunto">${a}</button>
      ${o>0?`<span class="seletor-selo">${o}</span>
      <button class="seletor-tirar" data-tirar="${a}"
        ${d?"disabled":""}
        aria-label="Tirar um d${a} do conjunto">−</button>`:""}
    </span>`}).join("");c.innerHTML=`<div class="popup-rolagem-fundo">
    <div class="popup-rolagem" role="dialog" aria-label="Rolagem de ${g(u)}">
      <div class="popup-titulo">Rolagem · ${g(u)}${i&&M&&l?` · ${l} ${w(C[l])}`:""}</div>
      <div class="popup-tipos">${_.map(a=>`
        <button data-tipo="${a.id}" class="${s===a.id?"sel":""}"
          ${d?"disabled":""}>${a.icone} ${a.rotulo}</button>`).join("")}
      </div>
      ${s==="dano"?`
      <div class="popup-pergunta">O dano é em alvo único ou em área?</div>
      <div class="popup-tipos">
        <button data-dano-modo="unico" class="${v===!1?"sel":""}"
          ${d?"disabled":""}>🎯 Alvo único · Piso de Dano</button>
        <button data-dano-modo="area" class="${v===!0?"sel":""}"
          ${d?"disabled":""}>💥 Área · sem piso</button>
      </div>
      ${v?`<div class="popup-linha"><span class="popup-rotulo">Área</span>
        <input class="popup-area" data-area value="${g(L)}"
          placeholder="Onde o dano se aplica" ${d?"disabled":""}
          aria-label="Área do dano" /></div>`:""}`:""}
      ${s==="riqueza"?`
      <div class="popup-linha"><span class="popup-rotulo">Custo</span>
        <span class="popup-atributos">${[1,2,3,4,5].map(a=>`
          <button data-categoria-custo="${a}"
            class="${p===a?"sel":""}"
            ${d?"disabled":""}>${a}</button>`).join("")}
        </span></div>
      <div class="popup-linha"><span class="popup-rotulo">Rolagens</span>
        <span class="popup-atributos">${[1,2,3,4].map(a=>`
          <button data-quantidade-custo="${a}"
            class="${z===a?"sel":""}"
            ${d?"disabled":""}>x${a}</button>`).join("")}
        </span></div>
      <div class="popup-linha"><span class="popup-rotulo">Dado</span>
        <span class="popup-atributos">${[4,6,8,10].map(a=>`
          <button data-dado-riqueza="${a}"
            class="${q()===a?"sel":""}"
            ${d?"disabled":""}>d${a}</button>`).join("")}
        </span></div>
      <div class="popup-nota">${q()?`Dado de Riqueza selecionado: d${q()} (categoria ${p})`:"Selecione o dado de Riqueza (d4–d10)"}</div>
      ${n?`<div class="popup-nota">${g(S(n))}</div>`:""}`:`
      <div class="seletor-dados">${m}</div>
      <div class="seletor-dica">clique adiciona · clique direito tira</div>`}
      ${i&&ea(M)?`
      <div class="popup-linha"><span class="popup-rotulo">Atributo</span>
        <span class="popup-atributos">${j.map(a=>`
          <button data-atributo="${a}" class="${l===a?"sel":""}"
            ${d?"disabled":""}>${a} ${w(C[a])}</button>`).join("")}
        </span></div>`:""}
      ${i?`<div class="popup-nota">${O&&F>0?`Teste consome 1 ${O} (restam ${F})`:"Sem PAr e sem PA: o teste não pode rolar (decisão manual do mestre fora do popup)"}</div>`:""}
      ${i?`<div class="popup-linha"><span class="popup-rotulo">CD</span>
        <span class="popup-cd">
          <button data-cd="-1" ${d?"disabled":""} aria-label="Diminuir CD">−</button>
          <b>${f}</b>
          <button data-cd="1" ${d?"disabled":""} aria-label="Aumentar CD">+</button>
        </span></div>`:""}
      <div class="popup-previa">${s==="riqueza"?`Custo Riqueza ${p}x${z}${q()?` · d${q()}`:""}`:`${g(ia(R,e))}${i?` contra CD ${f}`:""}${s==="dano"?v===null?" · escolha alvo único ou área":v?" · bruto, sem piso":" · com Piso de Dano":""}`}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar ${d?"disabled":""}>${n?"Fechar sem aplicar":"Cancelar"}</button>
        ${n&&n.compraRealiza&&(n.dadoFinal!==q()||n.categoriaFinal!==p)?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':`<button class="popup-rolar" data-rolar
          ${d||s==="dano"&&v===null||s!=="riqueza"&&t||s==="riqueza"&&!q()||i&&(!l||!O||F<=0)?"disabled":""}>${d?"Rolando…":"🎲 Rolar"}</button>`}
      </div>
    </div>
  </div>`,I()}function I(){var i,e,m,a;const t=(o,E)=>{d||(R=la(R,o,E),$())};c.querySelectorAll("[data-dado]").forEach(o=>{const E=Number(o.dataset.dado);o.addEventListener("click",()=>t(E,1)),o.addEventListener("contextmenu",D=>{D.preventDefault(),t(E,-1)})}),c.querySelectorAll("[data-tirar]").forEach(o=>o.addEventListener("click",()=>t(Number(o.dataset.tirar),-1))),c.querySelectorAll("[data-tipo]").forEach(o=>o.addEventListener("click",()=>{s=U(o.dataset.tipo),n=null,$()})),c.querySelectorAll("[data-dano-modo]").forEach(o=>o.addEventListener("click",()=>{v=o.dataset.danoModo==="area",$()})),c.querySelectorAll("[data-categoria-custo]").forEach(o=>o.addEventListener("click",()=>{p=Number(o.dataset.categoriaCusto),k=null,n=null,$()})),c.querySelectorAll("[data-quantidade-custo]").forEach(o=>o.addEventListener("click",()=>{z=Number(o.dataset.quantidadeCusto),n=null,$()})),c.querySelectorAll("[data-dado-riqueza]").forEach(o=>o.addEventListener("click",()=>{k=Number(o.dataset.dadoRiqueza),n=null,$()})),(i=c.querySelector("[data-aplicar-riqueza]"))==null||i.addEventListener("click",()=>{const o=h?{categoria:h.categoria,dadoFinal:h.dadoFinal,categoriaFinal:h.categoriaFinal}:n?{categoria:p,dadoFinal:n.dadoFinal,categoriaFinal:n.categoriaFinal}:null;o&&(b.broadcast.sendMessage(A,{tipo:"riqueza-aplicar",tokenId:y,...o},{destination:"LOCAL"}).catch(()=>{}),b.broadcast.sendMessage(A,{tipo:"popup-rolagem-fechar"},{destination:"LOCAL"}).catch(()=>{}))}),(e=c.querySelector("[data-area]"))==null||e.addEventListener("input",o=>{L=o.target.value}),c.querySelectorAll("[data-atributo]").forEach(o=>o.addEventListener("click",()=>{l=o.dataset.atributo,$()})),c.querySelectorAll("[data-cd]").forEach(o=>o.addEventListener("click",()=>{f=na(f,Number(o.dataset.cd)),$()})),(m=c.querySelector("[data-cancelar]"))==null||m.addEventListener("click",()=>{d||b.broadcast.sendMessage(A,{tipo:"popup-rolagem-cancelar"},{destination:"LOCAL"}).catch(()=>{})}),(a=c.querySelector("[data-rolar]"))==null||a.addEventListener("click",()=>{H()})}async function H(){if(d)return;if(s==="riqueza"){await pa();return}if(P(R)===0||s==="dano"&&v===null||N(s)&&(!l||F<=0))return;d=!0,$();const t=N(s),i=t&&l?C[l]:s==="comum"?G:0,e=Y(Z(R),i),m=da(e.total,f),a=s==="dano"?aa(e.dados,v===!0):null,o=a?a.final:e.total,E=_.find(Q=>Q.id===s),D=s==="teste"&&l?`${u} · ${l}`:s==="dano"?`${u} · dano ${v?`em área${L.trim()?` [${L.trim()}]`:""} (bruto)`:`alvo único (bruto ${a.bruto})`}`:`${u} · rolagem comum`,J={id:`rolagem-${Date.now().toString(36)}`,rotulo:`${E.icone} ${D}`,dados:e.dados,total:o,resumo:e.resumo,notacao:e.notacao,...t?{cd:f}:{}},K=s==="teste"&&l?`${u} rolou ${l}: ${e.notacao} = ${e.total} (${e.resumo}) · CD ${f} → ${m.rotulo}`:s==="dano"&&a?v?`${u} rolou dano em área${L.trim()?` [${L.trim()}]`:""}: ${e.notacao} = ${a.bruto} bruto (${e.resumo}), sem Piso; Esquiva do defensor reduz à metade`:`${u} rolou dano alvo único: ${e.notacao} bruto ${a.bruto} (${e.resumo}) → ${a.final} com Piso de Dano`:`${u} rolou comum: ${e.notacao} = ${e.total} (${e.resumo})`;await V(J,K,t?e.total>=f:void 0)}async function pa(){const t=q();if(!t||n)return;d=!0,$(),n=sa(p,t,z,o=>ca(o));const i=n,e={id:`rolagem-${Date.now().toString(36)}`,rotulo:`🪙 ${u} · riqueza ${p}x${z}`,dados:i.passos.map(o=>({faces:o.dado,valor:o.valor})),total:i.compraRealiza?i.dadoFinal?`d${i.dadoFinal}`:"esgotou":"não comprou",resumo:S(i),notacao:`Riqueza ${p}x${z}`},m=`${u} rolou riqueza ${p}x${z}: `+S(i),a=i.compraRealiza&&(i.dadoFinal!==t||i.categoriaFinal!==p);await V(e,m,void 0,!0,a&&y?{categoria:p,dadoFinal:i.dadoFinal??0,categoriaFinal:i.categoriaFinal,texto:S(i)}:void 0)}async function V(t,i,e,m=!0,a){await b.broadcast.sendMessage(A,{tipo:"popup-rolagem-resultado",tokenId:y,nome:u,atributo:l,tipoRolagem:s,contaIniciativa:ra(s),sucesso:e,soMestre:x,entrada:i,nomeToken:u,riquezaConfirmar:a},{destination:"LOCAL"}).catch(()=>{}),b.broadcast.sendMessage(A,{tipo:"rolagem-mesa",...t},{destination:"LOCAL"}).catch(()=>{}),x||b.broadcast.sendMessage(W,t,{destination:"REMOTE"}).catch(()=>{}),m&&b.broadcast.sendMessage(A,{tipo:"popup-rolagem-fechar"},{destination:"LOCAL"}).catch(()=>{})}document.addEventListener("keydown",t=>{t.key==="Escape"&&!d&&b.broadcast.sendMessage(A,{tipo:"popup-rolagem-cancelar"},{destination:"LOCAL"}).catch(()=>{}),t.key==="Enter"&&!d&&H()});b.onReady($);$();
