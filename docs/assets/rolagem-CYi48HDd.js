import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as z,d as E}from"./constantes-BAbChU5F.js";/* empty css                    */import{e as Y}from"./texto-sentFWZL.js";import{o as B,c as x,s as Z,q as P,d as _,e as aa,u as oa,T as G,w as ta,p as ea,x as ia,y as sa,b as ra,z as na,A as da,g as la,B as ca,h as ua,r as pa}from"./rolador-DLCqH7CE.js";const s=new URLSearchParams(location.search),S=s.get("token")??"",u=s.get("nome")||"Token",k=s.get("atributo")||null,ma=s.get("mestre")==="1",j=["FOR","DES","INT","VON"],D=Object.fromEntries(j.map(t=>[t,Number(s.get(t.toLowerCase()))||0])),H=s.get("livre")==="1";let r=H?"comum":B(s.get("tipo")),y=s.get("area")??"",v=s.get("dano-modo")==="area"?!0:s.get("dano-modo")==="alvo"?!1:null;const T=s.get("macro-contexto")??"",C=s.get("trava")==="1",$a=new Map((s.get("riquezas")??"").split(",").filter(Boolean).map(t=>t.split(":").map(Number)));let m=Math.min(5,Math.max(1,Number(s.get("categoria-riqueza"))||2)),A=1,O=null;const q=()=>O??$a.get(m)??(m===Number(s.get("categoria-riqueza"))&&Number(s.get("dado-riqueza"))||0);let d=null,L=(()=>{const t=Z(),i=s.get("selecao");if(!i)return t;const e={};let $=0;for(const o of i.split(",")){const[a,g]=o.split(":").map(Number);if(_.includes(a)&&g>0){const h=Math.min(12-$,Math.floor(g));h>0&&(e[a]=h,$+=h)}}return x(e)?e:t})();const V=Math.max(-99,Math.min(99,Number(s.get("modificador"))||0)),R=s.get("confirmacao-riqueza")==="1"?{texto:s.get("resultado-riqueza")??"",categoria:Math.min(5,Math.max(1,Number(s.get("categoria-riqueza"))||2)),dadoFinal:Number(s.get("dado-final"))||0,categoriaFinal:Number(s.get("categoria-final"))||0,mudou:s.get("riqueza-mudou")==="1"}:null;let l=j.includes(k)?k:null,b=oa,n=!1;const w=s.get("custo"),N=w==="par"?"PAr":w==="pa"?"PA":null,M=Math.max(0,Number(s.get("saldo"))||0),c=document.getElementById("app"),f=Y,I=t=>`${t>0?"+":""}${t}`;function F(t){const i=t.passos.map(e=>`d${e.dado}=${e.valor}${e.depois===null?" → esgota":e.depois!==e.dado?` → d${e.depois}`:""}`).join(" · ");return t.compraRealiza?`${i} — compra realizada`+(t.esgotou?t.categoriaFinal===0?"; riqueza esgotada.":`; categoria cai para ${t.categoriaFinal} (dado novo manual).`:`; fica Riqueza ${t.categoriaFinal} (d${t.dadoFinal}).`):`${i} — esgotou antes de completar: compra não se realiza e nada se perde.`}function p(){if(R){c.innerHTML=`<div class="popup-rolagem-fundo">
    <div class="popup-rolagem" role="dialog" aria-label="Riqueza de ${f(u)}">
      <div class="popup-titulo">🪙 Riqueza · ${f(u)}</div>
      <div class="popup-nota">${f(R.texto)}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar>Fechar sem aplicar</button>
        ${R.mudou&&S?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':""}
      </div>
    </div>
  </div>`,U();return}const t=x(L)===0,i=P(r),e=i&&l?D[l]:r==="comum"?V:0,$=_.map(o=>{const a=L[o]??0;return`<span class="seletor-dado">
      <button class="seletor-forma forma-d${o}" data-dado="${o}"
        style="background:${aa[o]}" ${n||C?"disabled":""}
        title="d${o}: clique adiciona, clique direito tira"
        aria-label="Adicionar um d${o} ao conjunto">${o}</button>
      ${a>0?`<span class="seletor-selo">${a}</span>
      <button class="seletor-tirar" data-tirar="${o}"
        ${n||C?"disabled":""}
        aria-label="Tirar um d${o} do conjunto">−</button>`:""}
    </span>`}).join("");c.innerHTML=`<div class="popup-rolagem-fundo">
    <div class="popup-rolagem" role="dialog" aria-label="Rolagem de ${f(u)}">
      <div class="popup-titulo">Rolagem · ${f(u)}${i&&k&&l?` · ${l} ${I(D[l])}`:""}</div>
      ${C||H?"":`<div class="popup-tipos">${G.map(o=>`
        <button data-tipo="${o.id}" class="${r===o.id?"sel":""}"
          ${n?"disabled":""}>${o.icone} ${o.rotulo}</button>`).join("")}
      </div>`}
      ${r==="dano"?`
      <div class="popup-pergunta">Alvo ou área?</div>
      <div class="popup-tipos">
        <button data-dano-modo="unico" class="${v===!1?"sel":""}"
          ${n?"disabled":""}>Alvo</button>
        <button data-dano-modo="area" class="${v===!0?"sel":""}"
          ${n?"disabled":""}>Área</button>
      </div>
      ${v?`<div class="popup-linha"><span class="popup-rotulo">Área</span>
        <input class="popup-area" data-area value="${f(y)}"
          placeholder="Onde o dano se aplica" ${n?"disabled":""}
          aria-label="Área do dano" /></div>`:""}`:""}
      ${r==="riqueza"?`
      <div class="popup-linha"><span class="popup-rotulo">Custo</span>
        <span class="popup-atributos">${[1,2,3,4,5].map(o=>`
          <button data-categoria-custo="${o}"
            class="${m===o?"sel":""}"
            ${n?"disabled":""}>${o}</button>`).join("")}
        </span></div>
      <div class="popup-linha"><span class="popup-rotulo">Rolagens</span>
        <span class="popup-atributos">${[1,2,3,4].map(o=>`
          <button data-quantidade-custo="${o}"
            class="${A===o?"sel":""}"
            ${n?"disabled":""}>x${o}</button>`).join("")}
        </span></div>
      <div class="popup-linha"><span class="popup-rotulo">Dado</span>
        <span class="popup-atributos">${[4,6,8,10].map(o=>`
          <button data-dado-riqueza="${o}"
            class="${q()===o?"sel":""}"
            ${n?"disabled":""}>d${o}</button>`).join("")}
        </span></div>
      <div class="popup-nota">${q()?`Dado de Riqueza selecionado: d${q()} (categoria ${m})`:"Selecione o dado de Riqueza (d4–d10)"}</div>
      ${d?`<div class="popup-nota">${f(F(d))}</div>`:""}`:`
      <div class="seletor-dados">${$}</div>
      <div class="seletor-dica">${C?"Teste do macro: conjunto e CD fixos":"clique adiciona · clique direito tira"}</div>`}
      ${i&&ta(k)?`
      <div class="popup-linha"><span class="popup-rotulo">Atributo</span>
        <span class="popup-atributos">${j.map(o=>`
          <button data-atributo="${o}" class="${l===o?"sel":""}"
            ${n?"disabled":""}>${o} ${I(D[o])}</button>`).join("")}
        </span></div>`:""}
      ${i?`<div class="popup-nota">${N&&M>0?`Teste consome 1 ${N} (restam ${M})`:"Sem PAr e sem PA: o teste não pode rolar (decisão manual do mestre fora do popup)"}</div>`:""}
      ${i?`<div class="popup-linha"><span class="popup-rotulo">CD</span>
        <span class="popup-cd">
          <button data-cd="-1" ${n||C?"disabled":""} aria-label="Diminuir CD">−</button>
          <b>${b}</b>
          <button data-cd="1" ${n||C?"disabled":""} aria-label="Aumentar CD">+</button>
        </span></div>`:""}
      <div class="popup-previa">${r==="riqueza"?`Custo Riqueza ${m}x${A}${q()?` · d${q()}`:""}`:`${f(ea(L,e))}${i?` contra CD ${b}`:""}${r==="dano"?v===null?" · escolha Alvo ou Área":v?" · bruto, sem piso":" · com Piso de Dano":""}`}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar ${n?"disabled":""}>${d?"Fechar sem aplicar":"Cancelar"}</button>
        ${d&&d.compraRealiza&&(d.dadoFinal!==q()||d.categoriaFinal!==m)?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':`<button class="popup-rolar" data-rolar
          ${n||r==="dano"&&v===null||r!=="riqueza"&&t||r==="riqueza"&&!q()||i&&(!l||!N||M<=0)?"disabled":""}>${n?"Rolando…":"🎲 Rolar"}</button>`}
      </div>
    </div>
  </div>`,U()}function U(){var i,e,$,o;const t=(a,g)=>{n||(L=ua(L,a,g),p())};c.querySelectorAll("[data-dado]").forEach(a=>{const g=Number(a.dataset.dado);a.addEventListener("click",()=>t(g,1)),a.addEventListener("contextmenu",h=>{h.preventDefault(),t(g,-1)})}),c.querySelectorAll("[data-tirar]").forEach(a=>a.addEventListener("click",()=>t(Number(a.dataset.tirar),-1))),c.querySelectorAll("[data-tipo]").forEach(a=>a.addEventListener("click",()=>{r=B(a.dataset.tipo),d=null,p()})),c.querySelectorAll("[data-dano-modo]").forEach(a=>a.addEventListener("click",()=>{v=a.dataset.danoModo==="area",p()})),c.querySelectorAll("[data-categoria-custo]").forEach(a=>a.addEventListener("click",()=>{m=Number(a.dataset.categoriaCusto),O=null,d=null,p()})),c.querySelectorAll("[data-quantidade-custo]").forEach(a=>a.addEventListener("click",()=>{A=Number(a.dataset.quantidadeCusto),d=null,p()})),c.querySelectorAll("[data-dado-riqueza]").forEach(a=>a.addEventListener("click",()=>{O=Number(a.dataset.dadoRiqueza),d=null,p()})),(i=c.querySelector("[data-aplicar-riqueza]"))==null||i.addEventListener("click",()=>{const a=R?{categoria:R.categoria,dadoFinal:R.dadoFinal,categoriaFinal:R.categoriaFinal}:d?{categoria:m,dadoFinal:d.dadoFinal,categoriaFinal:d.categoriaFinal}:null;a&&(z.broadcast.sendMessage(E,{tipo:"riqueza-aplicar",tokenId:S,...a},{destination:"LOCAL"}).catch(()=>{}),z.broadcast.sendMessage(E,{tipo:"popup-rolagem-fechar"},{destination:"LOCAL"}).catch(()=>{}))}),(e=c.querySelector("[data-area]"))==null||e.addEventListener("input",a=>{y=a.target.value}),c.querySelectorAll("[data-atributo]").forEach(a=>a.addEventListener("click",()=>{l=a.dataset.atributo,p()})),c.querySelectorAll("[data-cd]").forEach(a=>a.addEventListener("click",()=>{b=na(b,Number(a.dataset.cd)),p()})),($=c.querySelector("[data-cancelar]"))==null||$.addEventListener("click",()=>{n||z.broadcast.sendMessage(E,{tipo:"popup-rolagem-cancelar",macroContexto:T},{destination:"LOCAL"}).catch(()=>{})}),(o=c.querySelector("[data-rolar]"))==null||o.addEventListener("click",()=>{J()})}async function J(){if(!n){if(r==="riqueza"){await ga();return}if(x(L)!==0&&!(r==="dano"&&v===null)&&!(P(r)&&(!l||M<=0))){n=!0,p();try{await va()}finally{n=!1,p()}}}}async function va(){const t=P(r),i=t&&l?D[l]:r==="comum"?V:0,e=ia(sa(L),i),$=la(e.total,b),o=r==="dano"?ra(e.dados,v===!0):null,a=o?o.final:e.total,g=G.find(X=>X.id===r),h=r==="teste"&&l?`${u} · ${l}`:r==="dano"?`${u} · dano ${v?`em área${y.trim()?` [${y.trim()}]`:""} (bruto)`:`alvo único (bruto ${o.bruto})`}`:`${u} · rolagem comum`,Q={id:`rolagem-${Date.now().toString(36)}`,rotulo:`${g.icone} ${h}`,dados:e.dados,total:a,resumo:e.resumo,notacao:e.notacao,...t?{cd:b}:{}},W=r==="teste"&&l?`${u} rolou ${l}: ${e.notacao} = ${e.total} (${e.resumo}) · CD ${b} → ${$.rotulo}`:r==="dano"&&o?v?`${u} rolou dano em área${y.trim()?` [${y.trim()}]`:""}: ${e.notacao} = ${o.bruto} bruto (${e.resumo}), sem Piso; Esquiva do defensor reduz à metade`:`${u} rolou dano alvo único: ${e.notacao} bruto ${o.bruto} (${e.resumo}) → ${o.final} com Piso de Dano`:`${u} rolou comum: ${e.notacao} = ${e.total} (${e.resumo})`;await K(Q,W,t?e.total>=b:void 0,!0,void 0,t?{total:e.total,cd:b}:void 0)}async function ga(){const t=q();if(!(!t||d)){n=!0,p();try{await ba(t)}finally{n=!1,p()}}}async function ba(t){d=da(m,t,A,a=>pa(a));const i=d,e={id:`rolagem-${Date.now().toString(36)}`,rotulo:`🪙 ${u} · riqueza ${m}x${A}`,dados:i.passos.map(a=>({faces:a.dado,valor:a.valor})),total:i.compraRealiza?i.dadoFinal?`d${i.dadoFinal}`:"esgotou":"não comprou",resumo:F(i),detalhe:F(i),notacao:`Riqueza ${m}x${A}`},$=`${u} rolou riqueza ${m}x${A}: `+F(i),o=i.compraRealiza&&(i.dadoFinal!==t||i.categoriaFinal!==m);await K(e,$,void 0,!0,o&&S?{categoria:m,dadoFinal:i.dadoFinal??0,categoriaFinal:i.categoriaFinal,texto:F(i)}:void 0)}async function K(t,i,e,$=!0,o,a){await z.broadcast.sendMessage(E,{tipo:"popup-rolagem-resultado",tokenId:S,nome:u,atributo:l,tipoRolagem:r,contaIniciativa:ca(r),sucesso:e,soMestre:ma,entrada:i,nomeToken:u,riquezaConfirmar:o,macroContexto:T,testeTotal:a==null?void 0:a.total,testeCd:a==null?void 0:a.cd,resultadoId:t.id},{destination:"LOCAL"}).catch(()=>{}),z.broadcast.sendMessage(E,{tipo:"rolagem-mesa",tokenId:S,...t},{destination:"LOCAL"}).catch(()=>{}),$&&z.broadcast.sendMessage(E,{tipo:"popup-rolagem-fechar"},{destination:"LOCAL"}).catch(()=>{})}document.addEventListener("keydown",t=>{t.key==="Escape"&&z.broadcast.sendMessage(E,{tipo:"popup-rolagem-cancelar",macroContexto:T},{destination:"LOCAL"}).catch(()=>{}),t.key==="Enter"&&!n&&J()});z.onReady(p);p();
