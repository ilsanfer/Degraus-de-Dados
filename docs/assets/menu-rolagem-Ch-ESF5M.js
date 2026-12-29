import{O as w,d as _}from"./constantes-B0_PpcpH.js";import{e as ra}from"./texto-sentFWZL.js";import{u as la,c as X,w as C,x as ua,s as Y,n as Z,y as B,d as ca,z as aa,T as oa,A as pa,p as ma,B as $a,E as va,a as fa,F as ga,e as ba,G as qa,o as Ra,f as za,H as ha,I as ea,J as Ea,g as Ta,K as Aa,r as Ia}from"./rolador-D8r6hVdw.js";const Da=["FOR","DES","INT","VON"],T=ra,G=d=>`${d>0?"+":""}${d}`;function L(d){const y=d.passos.map(v=>`d${v.dado}=${v.valor}${v.depois===null?" → esgota":v.depois!==v.dado?` → d${v.depois}`:""}`).join(" · ");return d.compraRealiza?`${y} — compra realizada`+(d.esgotou?d.categoriaFinal===0?"; riqueza esgotada.":`; categoria cai para ${d.categoriaFinal} (dado novo manual).`:`; fica Riqueza ${d.categoriaFinal} (d${d.dadoFinal}).`):`${y} — esgotou antes de completar: compra não se realiza e nada se perde.`}function La(d,y,v){var Q;const a={...y},N=a.atributoDefinido;let t=a.livre?"comum":a.tipoInicial,A=a.areaInicial,b=a.danoModoInicial,f=Math.min(5,Math.max(1,a.categoriaRiquezaInicial||2)),h=1,M=null;const E=()=>M??a.riquezasFicha.get(f)??(f===a.categoriaRiquezaInicial&&a.dadoRiquezaInicial||0);let c=null;const S=o=>o==="vantagem"?1:o==="desvantagem"?-1:0,q=((Q=a.dadosIniciais)!=null&&Q.length?[...a.dadosIniciais]:la(a.selecaoInicial)).filter(o=>X.includes(o)),U=q.length>=2?q.slice(-2):q.length===1?[q[0],q[0]]:[8,8];let z=t==="dano"||q.length>2?q.length?[...q]:[8]:[q[q.length-1]??8],g=t==="dano"?[...z]:t==="comum"&&q.length===1?[...q]:t==="teste"?C(U,S(a.efeitoTeste)):[...U];const ta=()=>g,F=()=>Y(g);function ia(o){if(o===t)return;const l=t==="teste"?C(g,-S(a.efeitoTeste)):g,s=l.length>=2?l.slice(-2):[l[0]??8,l[0]??8];g=o==="dano"?[...z]:o==="teste"?C(s,S(a.efeitoTeste)):o==="comum"?s:l,t=o}let I=Math.max(-99,Math.min(99,a.modificadorInicial||0)),$=N,R=a.cdInicial>0?a.cdInicial:aa,r=!1;function p(){var x,P,j,O;const{nome:o,tokenId:l}=a,s=a.confirmacaoRiqueza;if(s){d.innerHTML=H(`<div class="popup-rolagem" role="dialog" aria-label="Riqueza de ${T(o)}">
      <div class="popup-titulo">🪙 Riqueza · ${T(o)}</div>
      <div class="popup-nota">${T(s.texto)}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar>Fechar sem aplicar</button>
        ${s.mudou&&l?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':""}
      </div>
    </div>`),J(),(x=v.onMudou)==null||x.call(v,k());return}const n=Z(F())===0,m=B(t),e=m&&$?a.valores[$]:t==="comum"?I:0,u=a.custo,D=X.map(i=>{const W=F()[i]??0;return`<span class="seletor-dado">
      <button class="seletor-forma forma-d${i}" data-dado="${i}"
        style="background:${ca[i]}" ${r||a.travado?"disabled":""}
        title="d${i}: ${t==="dano"?"clique adiciona um dado de dano, clique direito tira um":"clique troca um dado do conjunto"}"
        aria-label="Selecionar d${i} no conjunto">${i}</button>
      ${W>0?`<span class="seletor-selo">${W}</span>`:""}
    </span>`}).join("");d.innerHTML=H(`<div class="popup-rolagem${a.envolverPopup?"":" guia-dados-menu"}" role="dialog" aria-label="Rolagem de ${T(o)}">
      <div class="popup-titulo">Rolagem · ${T(o)}${m&&$?` · ${$} ${G(a.valores[$])}`:""}</div>
      ${a.travado||a.livre?"":`<div class="popup-tipos">${oa.map(i=>`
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
        <input class="popup-area" data-area value="${T(A)}"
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
      ${c?`<div class="popup-nota">${T(L(c))}</div>`:""}`:`
      <div class="seletor-dados">${D}</div>
      <div class="seletor-dica">${a.travado?"Teste do macro: conjunto fixo, CD editável":t==="dano"?"clique adiciona dado de dano · clique direito tira um":ta().length===1?"clique troca o dado":"clique troca um dos dois · de novo no mesmo forma o par"}${m&&((P=a.cargasTeste)!=null&&P.vantagem||(j=a.cargasTeste)!=null&&j.desvantagem)?` · ${[a.cargasTeste.vantagem?`🔺 Vantagem ×${a.cargasTeste.vantagem}`:"",a.cargasTeste.desvantagem?`🔻 Desvantagem ×${a.cargasTeste.desvantagem}`:""].filter(Boolean).join(" · ")}: `+(a.efeitoTeste?`diferença aplica ${a.efeitoTeste}, par um degrau ${a.efeitoTeste==="vantagem"?"acima":"abaixo"}`:"se anulam, sem deslocar o par")+" · consome 1 ao rolar o Teste":m&&a.efeitoTeste?` · ${a.efeitoTeste}: par um degrau ${a.efeitoTeste==="vantagem"?"acima":"abaixo"}`:""}</div>`}
      ${t==="comum"&&a.mostrarModificador?`
      <div class="popup-linha"><span class="popup-rotulo">Modificador</span>
        <span class="popup-cd">
          <button data-modificador="-1" ${r?"disabled":""} aria-label="Diminuir o modificador">−</button>
          <b>${G(I)}</b>
          <button data-modificador="1" ${r?"disabled":""} aria-label="Aumentar o modificador">+</button>
        </span></div>`:""}
      ${m&&pa(N)?`
      <div class="popup-linha"><span class="popup-rotulo">Atributo</span>
        <span class="popup-atributos">${Da.map(i=>`
          <button data-atributo="${i}" class="${$===i?"sel":""}"
            ${r?"disabled":""}>${i} ${G(a.valores[i])}</button>`).join("")}
        </span></div>`:""}
      ${m?`<div class="popup-nota">${a.custoJaPago?"Custo já pago pelo autor: este teste não consome PA/PR":u&&u.saldo>0?`Teste consome 1 ${u.recurso} (restam ${u.saldo})`:"Sem PR e sem PA: o teste não pode rolar (decisão manual do mestre fora do popup)"}</div>`:""}
      ${m?`<div class="popup-linha popup-linha-cd"><span class="popup-rotulo">CD</span>
        <span class="popup-cd">
          <button data-cd="-1" ${r?"disabled":""} aria-label="Diminuir CD">−</button>
          <input class="popup-cd-valor" data-cd-valor type="number"
            min="0" max="99" step="1" value="${R}"
            ${r?"disabled":""} aria-label="CD do teste" />
          <button data-cd="1" ${r?"disabled":""} aria-label="Aumentar CD">+</button>
        </span></div>`:""}
      <div class="popup-previa">${t==="riqueza"?`Custo Riqueza ${f}x${h}${E()?` · d${E()}`:""}`:`${T(ma(F(),e))}${m?` contra CD ${R}`:""}${t==="dano"?b===null?" · escolha Alvo ou Área":b?" · bruto, sem piso":" · com Piso de Dano":""}`}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar ${r?"disabled":""}>${c?"Fechar sem aplicar":"Cancelar"}</button>
        ${c&&c.compraRealiza&&(c.dadoFinal!==E()||c.categoriaFinal!==f)?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':`<button class="popup-rolar" data-rolar
          ${r||t==="dano"&&b===null||t!=="riqueza"&&n||t==="riqueza"&&!E()||m&&(!$||!a.custoJaPago&&(!u||u.saldo<=0))?"disabled":""}>${r?"Rolando…":"🎲 Rolar"}</button>`}
      </div>
    </div>`),J(),(O=v.onMudou)==null||O.call(v,k())}function H(o){return a.envolverPopup?`<div class="popup-rolagem-fundo">${o}</div>`:o}function k(){const o=t==="teste"?C(g,-S(a.efeitoTeste)):[...g];return{selecao:Y(o),dados:o,modificador:I}}function J(){var l,s,n,m;d.querySelectorAll("[data-dado]").forEach(e=>{const u=Number(e.dataset.dado);e.addEventListener("click",()=>{if(!(r||a.travado)){if(t==="dano")z=ga(z,u),g=[...z];else{const D=t==="comum"?g.length:2;g=ba(g,u,D)}p()}}),e.addEventListener("contextmenu",D=>{D.preventDefault(),!(r||a.travado||t!=="dano")&&(z=qa(z,u),g=[...z],p())})}),d.querySelectorAll("[data-tipo]").forEach(e=>e.addEventListener("click",()=>{ia(Ra(e.dataset.tipo)),c=null,p()})),d.querySelectorAll("[data-dano-modo]").forEach(e=>e.addEventListener("click",()=>{b=e.dataset.danoModo==="area",p()})),d.querySelectorAll("[data-categoria-custo]").forEach(e=>e.addEventListener("click",()=>{f=Number(e.dataset.categoriaCusto),M=null,c=null,p()})),d.querySelectorAll("[data-quantidade-custo]").forEach(e=>e.addEventListener("click",()=>{h=Number(e.dataset.quantidadeCusto),c=null,p()})),d.querySelectorAll("[data-dado-riqueza]").forEach(e=>e.addEventListener("click",()=>{M=Number(e.dataset.dadoRiqueza),c=null,p()})),(l=d.querySelector("[data-aplicar-riqueza]"))==null||l.addEventListener("click",()=>{const e=a.confirmacaoRiqueza,u=e?{categoria:e.categoria,dadoFinal:e.dadoFinal,categoriaFinal:e.categoriaFinal}:c?{categoria:f,dadoFinal:c.dadoFinal,categoriaFinal:c.categoriaFinal}:null;u&&(w.broadcast.sendMessage(_,{tipo:"riqueza-aplicar",tokenId:a.tokenId,...u},{destination:"LOCAL"}).catch(()=>{}),v.onFechar())}),(s=d.querySelector("[data-area]"))==null||s.addEventListener("input",e=>{A=e.target.value}),d.querySelectorAll("[data-atributo]").forEach(e=>e.addEventListener("click",()=>{$=e.dataset.atributo,p()})),d.querySelectorAll("[data-modificador]").forEach(e=>e.addEventListener("click",()=>{I=za(I,Number(e.dataset.modificador)),p()})),d.querySelectorAll("[data-cd]").forEach(e=>e.addEventListener("click",()=>{R=ha(R,Number(e.dataset.cd)),p()}));const o=d.querySelector("[data-cd-valor]");o==null||o.addEventListener("input",()=>{o.value.trim()!==""&&(R=ea(Number(o.value)))}),o==null||o.addEventListener("change",()=>{R=ea(Number(o.value)),p()}),(n=d.querySelector("[data-cancelar]"))==null||n.addEventListener("click",()=>{r||v.onCancelar()}),(m=d.querySelector("[data-rolar]"))==null||m.addEventListener("click",()=>{V()})}async function V(){if(!r){if(t==="riqueza"){await sa();return}if(Z(F())!==0&&!(t==="dano"&&b===null)&&!(B(t)&&(!$||!a.custoJaPago&&(!a.custo||a.custo.saldo<=0)))){r=!0,p();try{await da()}finally{r=!1,p()}}}}async function da(){const{nome:o}=a,l=B(t),s=l&&$?a.valores[$]:t==="comum"?I:0,n=$a(va(F()),s),m=Ta(n.total,R),e=t==="dano"?fa(n.dados,b===!0):null,u=e?e.final:n.total,D=oa.find(O=>O.id===t),x=t==="teste"&&$?`${o} · ${$}`:t==="dano"?`${o} · dano ${b?`em área${A.trim()?` [${A.trim()}]`:""} (bruto)`:`alvo único (bruto ${e.bruto})`}`:`${o} · rolagem comum`,P={id:`rolagem-${Date.now().toString(36)}`,rotulo:`${D.icone} ${x}`,dados:n.dados,total:u,resumo:n.resumo,notacao:n.notacao,...l?{cd:R}:{}},j=t==="teste"&&$?`${o} rolou ${$}: ${n.notacao} = ${n.total} (${n.resumo}) · CD ${R} → ${m.rotulo}`:t==="dano"&&e?b?`${o} rolou dano em área${A.trim()?` [${A.trim()}]`:""}: ${n.notacao} = ${e.bruto} bruto (${n.resumo}), sem Piso; Esquiva do defensor reduz à metade`:`${o} rolou dano alvo único: ${n.notacao} bruto ${e.bruto} (${n.resumo}) → ${e.final} com Piso de Dano`:`${o} rolou comum: ${n.notacao} = ${n.total} (${n.resumo})`;await K(P,j,l?n.total>=R:void 0,!0,void 0,l?{total:n.total,cd:R}:void 0)}async function sa(){const o=E();if(!(!o||c)){r=!0,p();try{await na(o)}finally{r=!1,p()}}}async function na(o){const{nome:l}=a;c=Ea(f,o,h,u=>Ia(u));const s=c,n={id:`rolagem-${Date.now().toString(36)}`,rotulo:`🪙 ${l} · riqueza ${f}x${h}`,dados:s.passos.map(u=>({faces:u.dado,valor:u.valor})),total:s.compraRealiza?s.dadoFinal?`d${s.dadoFinal}`:"esgotou":"não comprou",resumo:L(s),detalhe:L(s),notacao:`Riqueza ${f}x${h}`},m=`${l} rolou riqueza ${f}x${h}: `+L(s),e=s.compraRealiza&&(s.dadoFinal!==o||s.categoriaFinal!==f);await K(n,m,void 0,!0,e&&a.tokenId?{categoria:f,dadoFinal:s.dadoFinal??0,categoriaFinal:s.categoriaFinal,texto:L(s)}:void 0),a.confirmarRiquezaExterna&&(c=null)}async function K(o,l,s,n=!0,m,e){await w.broadcast.sendMessage(_,{tipo:"popup-rolagem-resultado",tokenId:a.tokenId,nome:a.nome,atributo:$,tipoRolagem:t,contaIniciativa:Aa(t),sucesso:s,soMestre:a.soMestre,entrada:l,nomeToken:a.nome,riquezaConfirmar:m,macroContexto:a.macroContexto,testeTotal:e==null?void 0:e.total,testeCd:e==null?void 0:e.cd,resultadoId:o.id},{destination:"LOCAL"}).catch(()=>{}),w.broadcast.sendMessage(_,{tipo:"rolagem-mesa",tokenId:a.tokenId,...o},{destination:"LOCAL"}).catch(()=>{}),n&&v.onFechar()}return{desenhar:p,atualizar(o){o.efeitoTeste!==void 0&&o.efeitoTeste!==a.efeitoTeste&&t==="teste"&&(g=C(g,S(o.efeitoTeste)-S(a.efeitoTeste))),Object.assign(a,o),p()},rolar:V,reiniciar(){t=a.livre?"comum":a.tipoInicial,$=N,R=a.cdInicial>0?a.cdInicial:aa,z=[8],g=t==="teste"?ua(a.efeitoTeste):t==="dano"?[8]:[8,8],I=0,b=a.danoModoInicial,A=a.areaInicial,f=Math.min(5,Math.max(1,a.categoriaRiquezaInicial||2)),h=1,M=null,c=null,p()},estado:k}}export{Da as A,La as m};
