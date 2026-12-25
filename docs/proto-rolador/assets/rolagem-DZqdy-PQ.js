import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as b,d as A,C as X}from"./constantes-B50kcVvH.js";/* empty css                    */import{o as U,c as P,s as Y,q as O,u as Z,v as aa,b as oa,T as _,w as ta,d as B,e as ea,x as ia,p as sa,y as da,g as ra,z as na,A as la,h as ca,r as ua}from"./rolador-DUpwKxk1.js";const d=new URLSearchParams(location.search),y=d.get("token")??"",u=d.get("nome")||"Token",M=d.get("atributo")||null,T=d.get("mestre")==="1",x=["FOR","DES","INT","VON"],F=Object.fromEntries(x.map(t=>[t,Number(d.get(t.toLowerCase()))||0]));let s=U(d.get("tipo")),L=d.get("area")??"",v=d.get("dano-modo")==="area"?!0:d.get("dano-modo")==="alvo"?!1:null;const G=d.get("macro-contexto")??"",pa=new Map((d.get("riquezas")??"").split(",").filter(Boolean).map(t=>t.split(":").map(Number)));let p=Math.min(5,Math.max(1,Number(d.get("categoria-riqueza"))||2)),h=1,k=null;const f=()=>k??pa.get(p)??(p===Number(d.get("categoria-riqueza"))&&Number(d.get("dado-riqueza"))||0);let n=null,R=(()=>{const t=Y(),i=d.get("selecao");if(!i)return t;const e={};for(const m of i.split(",")){const[o,a]=m.split(":").map(Number);B.includes(o)&&a>0&&(e[o]=Math.min(12,Math.floor(a)))}return P(e)?e:t})();const H=Math.max(-99,Math.min(99,Number(d.get("modificador"))||0)),z=d.get("confirmacao-riqueza")==="1"?{texto:d.get("resultado-riqueza")??"",categoria:Math.min(5,Math.max(1,Number(d.get("categoria-riqueza"))||2)),dadoFinal:Number(d.get("dado-final"))||0,categoriaFinal:Number(d.get("categoria-final"))||0,mudou:d.get("riqueza-mudou")==="1"}:null;let l=x.includes(M)?M:null,g=ta,r=!1;const j=d.get("custo"),N=j==="par"?"PAr":j==="pa"?"PA":null,S=Math.max(0,Number(d.get("saldo"))||0),c=document.getElementById("app"),q=t=>t.replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i]),w=t=>`${t>0?"+":""}${t}`;function C(t){const i=t.passos.map(e=>`d${e.dado}=${e.valor}${e.depois===null?" → esgota":e.depois!==e.dado?` → d${e.depois}`:""}`).join(" · ");return t.compraRealiza?`${i} — compra realizada`+(t.esgotou?t.categoriaFinal===0?"; riqueza esgotada.":`; categoria cai para ${t.categoriaFinal} (dado novo manual).`:`; fica Riqueza ${t.categoriaFinal} (d${t.dadoFinal}).`):`${i} — esgotou antes de completar: compra não se realiza e nada se perde.`}function $(){if(z){c.innerHTML=`<div class="popup-rolagem-fundo">
    <div class="popup-rolagem" role="dialog" aria-label="Riqueza de ${q(u)}">
      <div class="popup-titulo">🪙 Riqueza · ${q(u)}</div>
      <div class="popup-nota">${q(z.texto)}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar>Fechar sem aplicar</button>
        ${z.mudou&&y?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':""}
      </div>
    </div>
  </div>`,I();return}const t=P(R)===0,i=O(s),e=i&&l?F[l]:s==="comum"?H:0,m=B.map(o=>{const a=R[o]??0;return`<span class="seletor-dado">
      <button class="seletor-forma forma-d${o}" data-dado="${o}"
        style="background:${ea[o]}" ${r?"disabled":""}
        title="d${o}: clique adiciona, clique direito tira"
        aria-label="Adicionar um d${o} ao conjunto">${o}</button>
      ${a>0?`<span class="seletor-selo">${a}</span>
      <button class="seletor-tirar" data-tirar="${o}"
        ${r?"disabled":""}
        aria-label="Tirar um d${o} do conjunto">−</button>`:""}
    </span>`}).join("");c.innerHTML=`<div class="popup-rolagem-fundo">
    <div class="popup-rolagem" role="dialog" aria-label="Rolagem de ${q(u)}">
      <div class="popup-titulo">Rolagem · ${q(u)}${i&&M&&l?` · ${l} ${w(F[l])}`:""}</div>
      <div class="popup-tipos">${_.map(o=>`
        <button data-tipo="${o.id}" class="${s===o.id?"sel":""}"
          ${r?"disabled":""}>${o.icone} ${o.rotulo}</button>`).join("")}
      </div>
      ${s==="dano"?`
      <div class="popup-pergunta">Alvo ou área?</div>
      <div class="popup-tipos">
        <button data-dano-modo="unico" class="${v===!1?"sel":""}"
          ${r?"disabled":""}>Alvo</button>
        <button data-dano-modo="area" class="${v===!0?"sel":""}"
          ${r?"disabled":""}>Área</button>
      </div>
      ${v?`<div class="popup-linha"><span class="popup-rotulo">Área</span>
        <input class="popup-area" data-area value="${q(L)}"
          placeholder="Onde o dano se aplica" ${r?"disabled":""}
          aria-label="Área do dano" /></div>`:""}`:""}
      ${s==="riqueza"?`
      <div class="popup-linha"><span class="popup-rotulo">Custo</span>
        <span class="popup-atributos">${[1,2,3,4,5].map(o=>`
          <button data-categoria-custo="${o}"
            class="${p===o?"sel":""}"
            ${r?"disabled":""}>${o}</button>`).join("")}
        </span></div>
      <div class="popup-linha"><span class="popup-rotulo">Rolagens</span>
        <span class="popup-atributos">${[1,2,3,4].map(o=>`
          <button data-quantidade-custo="${o}"
            class="${h===o?"sel":""}"
            ${r?"disabled":""}>x${o}</button>`).join("")}
        </span></div>
      <div class="popup-linha"><span class="popup-rotulo">Dado</span>
        <span class="popup-atributos">${[4,6,8,10].map(o=>`
          <button data-dado-riqueza="${o}"
            class="${f()===o?"sel":""}"
            ${r?"disabled":""}>d${o}</button>`).join("")}
        </span></div>
      <div class="popup-nota">${f()?`Dado de Riqueza selecionado: d${f()} (categoria ${p})`:"Selecione o dado de Riqueza (d4–d10)"}</div>
      ${n?`<div class="popup-nota">${q(C(n))}</div>`:""}`:`
      <div class="seletor-dados">${m}</div>
      <div class="seletor-dica">clique adiciona · clique direito tira</div>`}
      ${i&&ia(M)?`
      <div class="popup-linha"><span class="popup-rotulo">Atributo</span>
        <span class="popup-atributos">${x.map(o=>`
          <button data-atributo="${o}" class="${l===o?"sel":""}"
            ${r?"disabled":""}>${o} ${w(F[o])}</button>`).join("")}
        </span></div>`:""}
      ${i?`<div class="popup-nota">${N&&S>0?`Teste consome 1 ${N} (restam ${S})`:"Sem PAr e sem PA: o teste não pode rolar (decisão manual do mestre fora do popup)"}</div>`:""}
      ${i?`<div class="popup-linha"><span class="popup-rotulo">CD</span>
        <span class="popup-cd">
          <button data-cd="-1" ${r?"disabled":""} aria-label="Diminuir CD">−</button>
          <b>${g}</b>
          <button data-cd="1" ${r?"disabled":""} aria-label="Aumentar CD">+</button>
        </span></div>`:""}
      <div class="popup-previa">${s==="riqueza"?`Custo Riqueza ${p}x${h}${f()?` · d${f()}`:""}`:`${q(sa(R,e))}${i?` contra CD ${g}`:""}${s==="dano"?v===null?" · escolha Alvo ou Área":v?" · bruto, sem piso":" · com Piso de Dano":""}`}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar ${r?"disabled":""}>${n?"Fechar sem aplicar":"Cancelar"}</button>
        ${n&&n.compraRealiza&&(n.dadoFinal!==f()||n.categoriaFinal!==p)?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':`<button class="popup-rolar" data-rolar
          ${r||s==="dano"&&v===null||s!=="riqueza"&&t||s==="riqueza"&&!f()||i&&(!l||!N||S<=0)?"disabled":""}>${r?"Rolando…":"🎲 Rolar"}</button>`}
      </div>
    </div>
  </div>`,I()}function I(){var i,e,m,o;const t=(a,E)=>{r||(R=ca(R,a,E),$())};c.querySelectorAll("[data-dado]").forEach(a=>{const E=Number(a.dataset.dado);a.addEventListener("click",()=>t(E,1)),a.addEventListener("contextmenu",D=>{D.preventDefault(),t(E,-1)})}),c.querySelectorAll("[data-tirar]").forEach(a=>a.addEventListener("click",()=>t(Number(a.dataset.tirar),-1))),c.querySelectorAll("[data-tipo]").forEach(a=>a.addEventListener("click",()=>{s=U(a.dataset.tipo),n=null,$()})),c.querySelectorAll("[data-dano-modo]").forEach(a=>a.addEventListener("click",()=>{v=a.dataset.danoModo==="area",$()})),c.querySelectorAll("[data-categoria-custo]").forEach(a=>a.addEventListener("click",()=>{p=Number(a.dataset.categoriaCusto),k=null,n=null,$()})),c.querySelectorAll("[data-quantidade-custo]").forEach(a=>a.addEventListener("click",()=>{h=Number(a.dataset.quantidadeCusto),n=null,$()})),c.querySelectorAll("[data-dado-riqueza]").forEach(a=>a.addEventListener("click",()=>{k=Number(a.dataset.dadoRiqueza),n=null,$()})),(i=c.querySelector("[data-aplicar-riqueza]"))==null||i.addEventListener("click",()=>{const a=z?{categoria:z.categoria,dadoFinal:z.dadoFinal,categoriaFinal:z.categoriaFinal}:n?{categoria:p,dadoFinal:n.dadoFinal,categoriaFinal:n.categoriaFinal}:null;a&&(b.broadcast.sendMessage(A,{tipo:"riqueza-aplicar",tokenId:y,...a},{destination:"LOCAL"}).catch(()=>{}),b.broadcast.sendMessage(A,{tipo:"popup-rolagem-fechar"},{destination:"LOCAL"}).catch(()=>{}))}),(e=c.querySelector("[data-area]"))==null||e.addEventListener("input",a=>{L=a.target.value}),c.querySelectorAll("[data-atributo]").forEach(a=>a.addEventListener("click",()=>{l=a.dataset.atributo,$()})),c.querySelectorAll("[data-cd]").forEach(a=>a.addEventListener("click",()=>{g=la(g,Number(a.dataset.cd)),$()})),(m=c.querySelector("[data-cancelar]"))==null||m.addEventListener("click",()=>{r||b.broadcast.sendMessage(A,{tipo:"popup-rolagem-cancelar",macroContexto:G},{destination:"LOCAL"}).catch(()=>{})}),(o=c.querySelector("[data-rolar]"))==null||o.addEventListener("click",()=>{V()})}async function V(){if(r)return;if(s==="riqueza"){await ma();return}if(P(R)===0||s==="dano"&&v===null||O(s)&&(!l||S<=0))return;r=!0,$();const t=O(s),i=t&&l?F[l]:s==="comum"?H:0,e=Z(aa(R),i),m=ra(e.total,g),o=s==="dano"?oa(e.dados,v===!0):null,a=o?o.final:e.total,E=_.find(W=>W.id===s),D=s==="teste"&&l?`${u} · ${l}`:s==="dano"?`${u} · dano ${v?`em área${L.trim()?` [${L.trim()}]`:""} (bruto)`:`alvo único (bruto ${o.bruto})`}`:`${u} · rolagem comum`,K={id:`rolagem-${Date.now().toString(36)}`,rotulo:`${E.icone} ${D}`,dados:e.dados,total:a,resumo:e.resumo,notacao:e.notacao,...t?{cd:g}:{}},Q=s==="teste"&&l?`${u} rolou ${l}: ${e.notacao} = ${e.total} (${e.resumo}) · CD ${g} → ${m.rotulo}`:s==="dano"&&o?v?`${u} rolou dano em área${L.trim()?` [${L.trim()}]`:""}: ${e.notacao} = ${o.bruto} bruto (${e.resumo}), sem Piso; Esquiva do defensor reduz à metade`:`${u} rolou dano alvo único: ${e.notacao} bruto ${o.bruto} (${e.resumo}) → ${o.final} com Piso de Dano`:`${u} rolou comum: ${e.notacao} = ${e.total} (${e.resumo})`;await J(K,Q,t?e.total>=g:void 0,!0,void 0,t?{total:e.total,cd:g}:void 0)}async function ma(){const t=f();if(!t||n)return;r=!0,$(),n=da(p,t,h,a=>ua(a));const i=n,e={id:`rolagem-${Date.now().toString(36)}`,rotulo:`🪙 ${u} · riqueza ${p}x${h}`,dados:i.passos.map(a=>({faces:a.dado,valor:a.valor})),total:i.compraRealiza?i.dadoFinal?`d${i.dadoFinal}`:"esgotou":"não comprou",resumo:C(i),detalhe:C(i),notacao:`Riqueza ${p}x${h}`},m=`${u} rolou riqueza ${p}x${h}: `+C(i),o=i.compraRealiza&&(i.dadoFinal!==t||i.categoriaFinal!==p);await J(e,m,void 0,!0,o&&y?{categoria:p,dadoFinal:i.dadoFinal??0,categoriaFinal:i.categoriaFinal,texto:C(i)}:void 0)}async function J(t,i,e,m=!0,o,a){await b.broadcast.sendMessage(A,{tipo:"popup-rolagem-resultado",tokenId:y,nome:u,atributo:l,tipoRolagem:s,contaIniciativa:na(s),sucesso:e,soMestre:T,entrada:i,nomeToken:u,riquezaConfirmar:o,macroContexto:G,testeTotal:a==null?void 0:a.total,testeCd:a==null?void 0:a.cd},{destination:"LOCAL"}).catch(()=>{}),b.broadcast.sendMessage(A,{tipo:"rolagem-mesa",...t},{destination:"LOCAL"}).catch(()=>{}),T||b.broadcast.sendMessage(X,t,{destination:"REMOTE"}).catch(()=>{}),m&&b.broadcast.sendMessage(A,{tipo:"popup-rolagem-fechar"},{destination:"LOCAL"}).catch(()=>{})}document.addEventListener("keydown",t=>{t.key==="Escape"&&!r&&b.broadcast.sendMessage(A,{tipo:"popup-rolagem-cancelar"},{destination:"LOCAL"}).catch(()=>{}),t.key==="Enter"&&!r&&V()});b.onReady($);$();
