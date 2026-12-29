import{O as k,d as w}from"./constantes-74yK4NUl.js";import{e as sa}from"./texto-sentFWZL.js";import{u as na,c as Q,w as C,x as ra,s as W,n as X,y as _,d as la,z as Y,T as Z,A as ua,p as ca,B as pa,E as ma,a as $a,F as va,e as fa,G as ga,o as ba,f as qa,H as Ra,I as aa,J as za,g as ha,K as Ea,r as Aa}from"./rolador-D8r6hVdw.js";const Ia=["FOR","DES","INT","VON"],A=sa,G=d=>`${d>0?"+":""}${d}`;function L(d){const y=d.passos.map(v=>`d${v.dado}=${v.valor}${v.depois===null?" → esgota":v.depois!==v.dado?` → d${v.depois}`:""}`).join(" · ");return d.compraRealiza?`${y} — compra realizada`+(d.esgotou?d.categoriaFinal===0?"; riqueza esgotada.":`; categoria cai para ${d.categoriaFinal} (dado novo manual).`:`; fica Riqueza ${d.categoriaFinal} (d${d.dadoFinal}).`):`${y} — esgotou antes de completar: compra não se realiza e nada se perde.`}function Ta(d,y,v){var K;const a={...y},O=a.atributoDefinido;let t=a.livre?"comum":a.tipoInicial,I=a.areaInicial,b=a.danoModoInicial,f=Math.min(5,Math.max(1,a.categoriaRiquezaInicial||2)),h=1,M=null;const E=()=>M??a.riquezasFicha.get(f)??(f===a.categoriaRiquezaInicial&&a.dadoRiquezaInicial||0);let c=null;const F=o=>o==="vantagem"?1:o==="desvantagem"?-1:0,q=((K=a.dadosIniciais)!=null&&K.length?[...a.dadosIniciais]:na(a.selecaoInicial)).filter(o=>Q.includes(o)),U=q.length>=2?q.slice(-2):q.length===1?[q[0],q[0]]:[8,8];let z=t==="dano"||q.length>2?q.length?[...q]:[8]:[q[q.length-1]??8],g=t==="dano"?[...z]:t==="comum"&&q.length===1?[...q]:t==="teste"?C(U,F(a.efeitoTeste)):[...U];const oa=()=>g,T=()=>W(g);function ea(o){if(o===t)return;const l=t==="teste"?C(g,-F(a.efeitoTeste)):g,s=l.length>=2?l.slice(-2):[l[0]??8,l[0]??8];g=o==="dano"?[...z]:o==="teste"?C(s,F(a.efeitoTeste)):o==="comum"?s:l,t=o}let D=Math.max(-99,Math.min(99,a.modificadorInicial||0)),m=O,R=a.cdInicial>0?a.cdInicial:Y,r=!1;function p(){var x,P;const{nome:o,tokenId:l}=a,s=a.confirmacaoRiqueza;if(s){d.innerHTML=B(`<div class="popup-rolagem" role="dialog" aria-label="Riqueza de ${A(o)}">
      <div class="popup-titulo">🪙 Riqueza · ${A(o)}</div>
      <div class="popup-nota">${A(s.texto)}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar>Fechar sem aplicar</button>
        ${s.mudou&&l?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':""}
      </div>
    </div>`),H(),(x=v.onMudou)==null||x.call(v,N());return}const n=X(T())===0,$=_(t),e=$&&m?a.valores[m]:t==="comum"?D:0,u=a.custo,S=Q.map(i=>{const j=T()[i]??0;return`<span class="seletor-dado">
      <button class="seletor-forma forma-d${i}" data-dado="${i}"
        style="background:${la[i]}" ${r||a.travado?"disabled":""}
        title="d${i}: ${t==="dano"?"clique adiciona um dado de dano, clique direito tira um":"clique troca um dado do conjunto"}"
        aria-label="Selecionar d${i} no conjunto">${i}</button>
      ${j>0?`<span class="seletor-selo">${j}</span>`:""}
    </span>`}).join("");d.innerHTML=B(`<div class="popup-rolagem${a.envolverPopup?"":" guia-dados-menu"}" role="dialog" aria-label="Rolagem de ${A(o)}">
      <div class="popup-titulo">Rolagem · ${A(o)}${$&&m?` · ${m} ${G(a.valores[m])}`:""}</div>
      ${a.travado||a.livre?"":`<div class="popup-tipos">${Z.map(i=>`
        <button data-tipo="${i.id}" class="${t===i.id?"sel":""}"
          ${r?"disabled":""}>${i.icone} ${i.rotulo}</button>`).join("")}
      </div>`}
      ${t==="dano"?`
      <div class="popup-pergunta">Alvo ou área?</div>
      <div class="popup-tipos">
        <button data-dano-modo="unico" class="${b===!1?"sel":""}"
          ${r?"disabled":""}>Alvo</button>
        <button data-dano-modo="area" class="${b===!0?"sel":""}"
          ${r?"disabled":""}>Área</button>
      </div>
      ${b?`<div class="popup-linha"><span class="popup-rotulo">Área</span>
        <input class="popup-area" data-area value="${A(I)}"
          placeholder="Onde o dano se aplica" ${r?"disabled":""}
          aria-label="Área do dano" /></div>`:""}`:""}
      ${t==="riqueza"?`
      <div class="popup-linha"><span class="popup-rotulo">Custo</span>
        <span class="popup-atributos">${[1,2,3,4,5].map(i=>`
          <button data-categoria-custo="${i}"
            class="${f===i?"sel":""}"
            ${r?"disabled":""}>${i}</button>`).join("")}
        </span></div>
      <div class="popup-linha"><span class="popup-rotulo">Rolagens</span>
        <span class="popup-atributos">${[1,2,3,4].map(i=>`
          <button data-quantidade-custo="${i}"
            class="${h===i?"sel":""}"
            ${r?"disabled":""}>x${i}</button>`).join("")}
        </span></div>
      <div class="popup-linha"><span class="popup-rotulo">Dado</span>
        <span class="popup-atributos">${[4,6,8,10].map(i=>`
          <button data-dado-riqueza="${i}"
            class="${E()===i?"sel":""}"
            ${r?"disabled":""}>d${i}</button>`).join("")}
        </span></div>
      <div class="popup-nota">${E()?`Dado de Riqueza selecionado: d${E()} (categoria ${f})`:"Selecione o dado de Riqueza (d4–d10)"}</div>
      ${c?`<div class="popup-nota">${A(L(c))}</div>`:""}`:`
      <div class="seletor-dados">${S}</div>
      <div class="seletor-dica">${a.travado?"Teste do macro: conjunto fixo, CD editável":t==="dano"?"clique adiciona dado de dano · clique direito tira um":oa().length===1?"clique troca o dado":"clique troca um dos dois · de novo no mesmo forma o par"}${$&&a.efeitoTeste?` · ${a.efeitoTeste}: par um degrau ${a.efeitoTeste==="vantagem"?"acima":"abaixo"}`:""}</div>`}
      ${t==="comum"&&a.mostrarModificador?`
      <div class="popup-linha"><span class="popup-rotulo">Modificador</span>
        <span class="popup-cd">
          <button data-modificador="-1" ${r?"disabled":""} aria-label="Diminuir o modificador">−</button>
          <b>${G(D)}</b>
          <button data-modificador="1" ${r?"disabled":""} aria-label="Aumentar o modificador">+</button>
        </span></div>`:""}
      ${$&&ua(O)?`
      <div class="popup-linha"><span class="popup-rotulo">Atributo</span>
        <span class="popup-atributos">${Ia.map(i=>`
          <button data-atributo="${i}" class="${m===i?"sel":""}"
            ${r?"disabled":""}>${i} ${G(a.valores[i])}</button>`).join("")}
        </span></div>`:""}
      ${$?`<div class="popup-nota">${a.custoJaPago?"Custo já pago pelo autor: este teste não consome PA/PR":u&&u.saldo>0?`Teste consome 1 ${u.recurso} (restam ${u.saldo})`:"Sem PR e sem PA: o teste não pode rolar (decisão manual do mestre fora do popup)"}</div>`:""}
      ${$?`<div class="popup-linha popup-linha-cd"><span class="popup-rotulo">CD</span>
        <span class="popup-cd">
          <button data-cd="-1" ${r?"disabled":""} aria-label="Diminuir CD">−</button>
          <input class="popup-cd-valor" data-cd-valor type="number"
            min="0" max="99" step="1" value="${R}"
            ${r?"disabled":""} aria-label="CD do teste" />
          <button data-cd="1" ${r?"disabled":""} aria-label="Aumentar CD">+</button>
        </span></div>`:""}
      <div class="popup-previa">${t==="riqueza"?`Custo Riqueza ${f}x${h}${E()?` · d${E()}`:""}`:`${A(ca(T(),e))}${$?` contra CD ${R}`:""}${t==="dano"?b===null?" · escolha Alvo ou Área":b?" · bruto, sem piso":" · com Piso de Dano":""}`}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar ${r?"disabled":""}>${c?"Fechar sem aplicar":"Cancelar"}</button>
        ${c&&c.compraRealiza&&(c.dadoFinal!==E()||c.categoriaFinal!==f)?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':`<button class="popup-rolar" data-rolar
          ${r||t==="dano"&&b===null||t!=="riqueza"&&n||t==="riqueza"&&!E()||$&&(!m||!a.custoJaPago&&(!u||u.saldo<=0))?"disabled":""}>${r?"Rolando…":"🎲 Rolar"}</button>`}
      </div>
    </div>`),H(),(P=v.onMudou)==null||P.call(v,N())}function B(o){return a.envolverPopup?`<div class="popup-rolagem-fundo">${o}</div>`:o}function N(){const o=t==="teste"?C(g,-F(a.efeitoTeste)):[...g];return{selecao:W(o),dados:o,modificador:D}}function H(){var l,s,n,$;d.querySelectorAll("[data-dado]").forEach(e=>{const u=Number(e.dataset.dado);e.addEventListener("click",()=>{if(!(r||a.travado)){if(t==="dano")z=va(z,u),g=[...z];else{const S=t==="comum"?g.length:2;g=fa(g,u,S)}p()}}),e.addEventListener("contextmenu",S=>{S.preventDefault(),!(r||a.travado||t!=="dano")&&(z=ga(z,u),g=[...z],p())})}),d.querySelectorAll("[data-tipo]").forEach(e=>e.addEventListener("click",()=>{ea(ba(e.dataset.tipo)),c=null,p()})),d.querySelectorAll("[data-dano-modo]").forEach(e=>e.addEventListener("click",()=>{b=e.dataset.danoModo==="area",p()})),d.querySelectorAll("[data-categoria-custo]").forEach(e=>e.addEventListener("click",()=>{f=Number(e.dataset.categoriaCusto),M=null,c=null,p()})),d.querySelectorAll("[data-quantidade-custo]").forEach(e=>e.addEventListener("click",()=>{h=Number(e.dataset.quantidadeCusto),c=null,p()})),d.querySelectorAll("[data-dado-riqueza]").forEach(e=>e.addEventListener("click",()=>{M=Number(e.dataset.dadoRiqueza),c=null,p()})),(l=d.querySelector("[data-aplicar-riqueza]"))==null||l.addEventListener("click",()=>{const e=a.confirmacaoRiqueza,u=e?{categoria:e.categoria,dadoFinal:e.dadoFinal,categoriaFinal:e.categoriaFinal}:c?{categoria:f,dadoFinal:c.dadoFinal,categoriaFinal:c.categoriaFinal}:null;u&&(k.broadcast.sendMessage(w,{tipo:"riqueza-aplicar",tokenId:a.tokenId,...u},{destination:"LOCAL"}).catch(()=>{}),v.onFechar())}),(s=d.querySelector("[data-area]"))==null||s.addEventListener("input",e=>{I=e.target.value}),d.querySelectorAll("[data-atributo]").forEach(e=>e.addEventListener("click",()=>{m=e.dataset.atributo,p()})),d.querySelectorAll("[data-modificador]").forEach(e=>e.addEventListener("click",()=>{D=qa(D,Number(e.dataset.modificador)),p()})),d.querySelectorAll("[data-cd]").forEach(e=>e.addEventListener("click",()=>{R=Ra(R,Number(e.dataset.cd)),p()}));const o=d.querySelector("[data-cd-valor]");o==null||o.addEventListener("input",()=>{o.value.trim()!==""&&(R=aa(Number(o.value)))}),o==null||o.addEventListener("change",()=>{R=aa(Number(o.value)),p()}),(n=d.querySelector("[data-cancelar]"))==null||n.addEventListener("click",()=>{r||v.onCancelar()}),($=d.querySelector("[data-rolar]"))==null||$.addEventListener("click",()=>{J()})}async function J(){if(!r){if(t==="riqueza"){await ia();return}if(X(T())!==0&&!(t==="dano"&&b===null)&&!(_(t)&&(!m||!a.custoJaPago&&(!a.custo||a.custo.saldo<=0)))){r=!0,p();try{await ta()}finally{r=!1,p()}}}}async function ta(){const{nome:o}=a,l=_(t),s=l&&m?a.valores[m]:t==="comum"?D:0,n=pa(ma(T()),s),$=ha(n.total,R),e=t==="dano"?$a(n.dados,b===!0):null,u=e?e.final:n.total,S=Z.find(j=>j.id===t),x=t==="teste"&&m?`${o} · ${m}`:t==="dano"?`${o} · dano ${b?`em área${I.trim()?` [${I.trim()}]`:""} (bruto)`:`alvo único (bruto ${e.bruto})`}`:`${o} · rolagem comum`,P={id:`rolagem-${Date.now().toString(36)}`,rotulo:`${S.icone} ${x}`,dados:n.dados,total:u,resumo:n.resumo,notacao:n.notacao,...l?{cd:R}:{}},i=t==="teste"&&m?`${o} rolou ${m}: ${n.notacao} = ${n.total} (${n.resumo}) · CD ${R} → ${$.rotulo}`:t==="dano"&&e?b?`${o} rolou dano em área${I.trim()?` [${I.trim()}]`:""}: ${n.notacao} = ${e.bruto} bruto (${n.resumo}), sem Piso; Esquiva do defensor reduz à metade`:`${o} rolou dano alvo único: ${n.notacao} bruto ${e.bruto} (${n.resumo}) → ${e.final} com Piso de Dano`:`${o} rolou comum: ${n.notacao} = ${n.total} (${n.resumo})`;await V(P,i,l?n.total>=R:void 0,!0,void 0,l?{total:n.total,cd:R}:void 0)}async function ia(){const o=E();if(!(!o||c)){r=!0,p();try{await da(o)}finally{r=!1,p()}}}async function da(o){const{nome:l}=a;c=za(f,o,h,u=>Aa(u));const s=c,n={id:`rolagem-${Date.now().toString(36)}`,rotulo:`🪙 ${l} · riqueza ${f}x${h}`,dados:s.passos.map(u=>({faces:u.dado,valor:u.valor})),total:s.compraRealiza?s.dadoFinal?`d${s.dadoFinal}`:"esgotou":"não comprou",resumo:L(s),detalhe:L(s),notacao:`Riqueza ${f}x${h}`},$=`${l} rolou riqueza ${f}x${h}: `+L(s),e=s.compraRealiza&&(s.dadoFinal!==o||s.categoriaFinal!==f);await V(n,$,void 0,!0,e&&a.tokenId?{categoria:f,dadoFinal:s.dadoFinal??0,categoriaFinal:s.categoriaFinal,texto:L(s)}:void 0),a.confirmarRiquezaExterna&&(c=null)}async function V(o,l,s,n=!0,$,e){await k.broadcast.sendMessage(w,{tipo:"popup-rolagem-resultado",tokenId:a.tokenId,nome:a.nome,atributo:m,tipoRolagem:t,contaIniciativa:Ea(t),sucesso:s,soMestre:a.soMestre,entrada:l,nomeToken:a.nome,riquezaConfirmar:$,macroContexto:a.macroContexto,testeTotal:e==null?void 0:e.total,testeCd:e==null?void 0:e.cd,resultadoId:o.id},{destination:"LOCAL"}).catch(()=>{}),k.broadcast.sendMessage(w,{tipo:"rolagem-mesa",tokenId:a.tokenId,...o},{destination:"LOCAL"}).catch(()=>{}),n&&v.onFechar()}return{desenhar:p,atualizar(o){o.efeitoTeste!==void 0&&o.efeitoTeste!==a.efeitoTeste&&t==="teste"&&(g=C(g,F(o.efeitoTeste)-F(a.efeitoTeste))),Object.assign(a,o),p()},rolar:J,reiniciar(){t=a.livre?"comum":a.tipoInicial,m=O,R=a.cdInicial>0?a.cdInicial:Y,z=[8],g=t==="teste"?ra(a.efeitoTeste):t==="dano"?[8]:[8,8],D=0,b=a.danoModoInicial,I=a.areaInicial,f=Math.min(5,Math.max(1,a.categoriaRiquezaInicial||2)),h=1,M=null,c=null,p()},estado:N}}export{Ia as A,Ta as m};
