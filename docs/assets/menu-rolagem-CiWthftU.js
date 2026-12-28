import{O,d as P}from"./constantes-DaEnF3oZ.js";import{e as X}from"./texto-sentFWZL.js";import{c as N,s as B,q as T,d as Y,e as Z,u as H,T as V,w as aa,p as oa,x as ta,y as ea,z as ia,b as da,o as ra,f as na,A as sa,B as J,E as la,g as ua,F as ca,h as pa,r as $a}from"./rolador-BprCBe1P.js";const ma=["FOR","DES","INT","VON"],h=X,k=i=>`${i>0?"+":""}${i}`;function L(i){const y=i.passos.map(v=>`d${v.dado}=${v.valor}${v.depois===null?" → esgota":v.depois!==v.dado?` → d${v.depois}`:""}`).join(" · ");return i.compraRealiza?`${y} — compra realizada`+(i.esgotou?i.categoriaFinal===0?"; riqueza esgotada.":`; categoria cai para ${i.categoriaFinal} (dado novo manual).`:`; fica Riqueza ${i.categoriaFinal} (d${i.dadoFinal}).`):`${y} — esgotou antes de completar: compra não se realiza e nada se perde.`}function ga(i,y,v){const a={...y},x=a.atributoDefinido;let d=a.livre?"comum":a.tipoInicial,E=a.areaInicial,f=a.danoModoInicial,b=Math.min(5,Math.max(1,a.categoriaRiquezaInicial||2)),z=1,C=null;const R=()=>C??a.riquezasFicha.get(b)??(b===a.categoriaRiquezaInicial&&a.dadoRiquezaInicial||0);let c=null,I=N(a.selecaoInicial)?a.selecaoInicial:B();const S=()=>T(d)&&a.efeitoTeste?ta(I,a.efeitoTeste==="vantagem"?1:-1):I;let A=Math.max(-99,Math.min(99,a.modificadorInicial||0)),p=x,g=a.cdInicial>0?a.cdInicial:H,n=!1;function $(){var F,D;const{nome:e,tokenId:l}=a,s=a.confirmacaoRiqueza;if(s){i.innerHTML=w(`<div class="popup-rolagem" role="dialog" aria-label="Riqueza de ${h(e)}">
      <div class="popup-titulo">🪙 Riqueza · ${h(e)}</div>
      <div class="popup-nota">${h(s.texto)}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar>Fechar sem aplicar</button>
        ${s.mudou&&l?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':""}
      </div>
    </div>`),_(),(F=v.onMudou)==null||F.call(v,j());return}const r=N(S())===0,m=T(d),u=m&&p?a.valores[p]:d==="comum"?A:0,o=a.custo,q=Y.map(t=>{const M=S()[t]??0;return`<span class="seletor-dado">
      <button class="seletor-forma forma-d${t}" data-dado="${t}"
        style="background:${Z[t]}" ${n||a.travado?"disabled":""}
        title="d${t}: clique adiciona, clique direito tira"
        aria-label="Adicionar um d${t} ao conjunto">${t}</button>
      ${M>0?`<span class="seletor-selo">${M}</span>
      <button class="seletor-tirar" data-tirar="${t}"
        ${n||a.travado?"disabled":""}
        aria-label="Tirar um d${t} do conjunto">−</button>`:""}
    </span>`}).join("");i.innerHTML=w(`<div class="popup-rolagem${a.envolverPopup?"":" guia-dados-menu"}" role="dialog" aria-label="Rolagem de ${h(e)}">
      <div class="popup-titulo">Rolagem · ${h(e)}${m&&p?` · ${p} ${k(a.valores[p])}`:""}</div>
      ${a.travado||a.livre?"":`<div class="popup-tipos">${V.map(t=>`
        <button data-tipo="${t.id}" class="${d===t.id?"sel":""}"
          ${n?"disabled":""}>${t.icone} ${t.rotulo}</button>`).join("")}
      </div>`}
      ${d==="dano"?`
      <div class="popup-pergunta">Alvo ou área?</div>
      <div class="popup-tipos">
        <button data-dano-modo="unico" class="${f===!1?"sel":""}"
          ${n?"disabled":""}>Alvo</button>
        <button data-dano-modo="area" class="${f===!0?"sel":""}"
          ${n?"disabled":""}>Área</button>
      </div>
      ${f?`<div class="popup-linha"><span class="popup-rotulo">Área</span>
        <input class="popup-area" data-area value="${h(E)}"
          placeholder="Onde o dano se aplica" ${n?"disabled":""}
          aria-label="Área do dano" /></div>`:""}`:""}
      ${d==="riqueza"?`
      <div class="popup-linha"><span class="popup-rotulo">Custo</span>
        <span class="popup-atributos">${[1,2,3,4,5].map(t=>`
          <button data-categoria-custo="${t}"
            class="${b===t?"sel":""}"
            ${n?"disabled":""}>${t}</button>`).join("")}
        </span></div>
      <div class="popup-linha"><span class="popup-rotulo">Rolagens</span>
        <span class="popup-atributos">${[1,2,3,4].map(t=>`
          <button data-quantidade-custo="${t}"
            class="${z===t?"sel":""}"
            ${n?"disabled":""}>x${t}</button>`).join("")}
        </span></div>
      <div class="popup-linha"><span class="popup-rotulo">Dado</span>
        <span class="popup-atributos">${[4,6,8,10].map(t=>`
          <button data-dado-riqueza="${t}"
            class="${R()===t?"sel":""}"
            ${n?"disabled":""}>d${t}</button>`).join("")}
        </span></div>
      <div class="popup-nota">${R()?`Dado de Riqueza selecionado: d${R()} (categoria ${b})`:"Selecione o dado de Riqueza (d4–d10)"}</div>
      ${c?`<div class="popup-nota">${h(L(c))}</div>`:""}`:`
      <div class="seletor-dados">${q}</div>
      <div class="seletor-dica">${a.travado?"Teste do macro: conjunto fixo, CD editável":"clique adiciona · clique direito tira"}${m&&a.efeitoTeste?` · ${a.efeitoTeste}: dado de categoria ${a.efeitoTeste==="vantagem"?"maior":"menor"}`:""}</div>`}
      ${d==="comum"&&a.mostrarModificador?`
      <div class="popup-linha"><span class="popup-rotulo">Modificador</span>
        <span class="popup-cd">
          <button data-modificador="-1" ${n?"disabled":""} aria-label="Diminuir o modificador">−</button>
          <b>${k(A)}</b>
          <button data-modificador="1" ${n?"disabled":""} aria-label="Aumentar o modificador">+</button>
        </span></div>`:""}
      ${m&&aa(x)?`
      <div class="popup-linha"><span class="popup-rotulo">Atributo</span>
        <span class="popup-atributos">${ma.map(t=>`
          <button data-atributo="${t}" class="${p===t?"sel":""}"
            ${n?"disabled":""}>${t} ${k(a.valores[t])}</button>`).join("")}
        </span></div>`:""}
      ${m?`<div class="popup-nota">${o&&o.saldo>0?`Teste consome 1 ${o.recurso} (restam ${o.saldo})`:"Sem PR e sem PA: o teste não pode rolar (decisão manual do mestre fora do popup)"}</div>`:""}
      ${m?`<div class="popup-linha"><span class="popup-rotulo">CD</span>
        <span class="popup-cd">
          <button data-cd="-1" ${n?"disabled":""} aria-label="Diminuir CD">−</button>
          <input class="popup-cd-valor" data-cd-valor type="number"
            min="0" max="99" step="1" value="${g}"
            ${n?"disabled":""} aria-label="CD do teste" />
          <button data-cd="1" ${n?"disabled":""} aria-label="Aumentar CD">+</button>
        </span></div>`:""}
      <div class="popup-previa">${d==="riqueza"?`Custo Riqueza ${b}x${z}${R()?` · d${R()}`:""}`:`${h(oa(S(),u))}${m?` contra CD ${g}`:""}${d==="dano"?f===null?" · escolha Alvo ou Área":f?" · bruto, sem piso":" · com Piso de Dano":""}`}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar ${n?"disabled":""}>${c?"Fechar sem aplicar":"Cancelar"}</button>
        ${c&&c.compraRealiza&&(c.dadoFinal!==R()||c.categoriaFinal!==b)?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':`<button class="popup-rolar" data-rolar
          ${n||d==="dano"&&f===null||d!=="riqueza"&&r||d==="riqueza"&&!R()||m&&(!p||!o||o.saldo<=0)?"disabled":""}>${n?"Rolando…":"🎲 Rolar"}</button>`}
      </div>
    </div>`),_(),(D=v.onMudou)==null||D.call(v,j())}function w(e){return a.envolverPopup?`<div class="popup-rolagem-fundo">${e}</div>`:e}function j(){return{selecao:I,modificador:A}}function _(){var s,r,m,u;const e=(o,q)=>{n||(I=pa(I,o,q),$())};i.querySelectorAll("[data-dado]").forEach(o=>{const q=Number(o.dataset.dado);o.addEventListener("click",()=>e(q,1)),o.addEventListener("contextmenu",F=>{F.preventDefault(),e(q,-1)})}),i.querySelectorAll("[data-tirar]").forEach(o=>o.addEventListener("click",()=>e(Number(o.dataset.tirar),-1))),i.querySelectorAll("[data-tipo]").forEach(o=>o.addEventListener("click",()=>{d=ra(o.dataset.tipo),c=null,$()})),i.querySelectorAll("[data-dano-modo]").forEach(o=>o.addEventListener("click",()=>{f=o.dataset.danoModo==="area",$()})),i.querySelectorAll("[data-categoria-custo]").forEach(o=>o.addEventListener("click",()=>{b=Number(o.dataset.categoriaCusto),C=null,c=null,$()})),i.querySelectorAll("[data-quantidade-custo]").forEach(o=>o.addEventListener("click",()=>{z=Number(o.dataset.quantidadeCusto),c=null,$()})),i.querySelectorAll("[data-dado-riqueza]").forEach(o=>o.addEventListener("click",()=>{C=Number(o.dataset.dadoRiqueza),c=null,$()})),(s=i.querySelector("[data-aplicar-riqueza]"))==null||s.addEventListener("click",()=>{const o=a.confirmacaoRiqueza,q=o?{categoria:o.categoria,dadoFinal:o.dadoFinal,categoriaFinal:o.categoriaFinal}:c?{categoria:b,dadoFinal:c.dadoFinal,categoriaFinal:c.categoriaFinal}:null;q&&(O.broadcast.sendMessage(P,{tipo:"riqueza-aplicar",tokenId:a.tokenId,...q},{destination:"LOCAL"}).catch(()=>{}),v.onFechar())}),(r=i.querySelector("[data-area]"))==null||r.addEventListener("input",o=>{E=o.target.value}),i.querySelectorAll("[data-atributo]").forEach(o=>o.addEventListener("click",()=>{p=o.dataset.atributo,$()})),i.querySelectorAll("[data-modificador]").forEach(o=>o.addEventListener("click",()=>{A=na(A,Number(o.dataset.modificador)),$()})),i.querySelectorAll("[data-cd]").forEach(o=>o.addEventListener("click",()=>{g=sa(g,Number(o.dataset.cd)),$()}));const l=i.querySelector("[data-cd-valor]");l==null||l.addEventListener("input",()=>{l.value.trim()!==""&&(g=J(Number(l.value)))}),l==null||l.addEventListener("change",()=>{g=J(Number(l.value)),$()}),(m=i.querySelector("[data-cancelar]"))==null||m.addEventListener("click",()=>{n||v.onCancelar()}),(u=i.querySelector("[data-rolar]"))==null||u.addEventListener("click",()=>{U()})}async function U(){if(!n){if(d==="riqueza"){await Q();return}if(N(S())!==0&&!(d==="dano"&&f===null)&&!(T(d)&&(!p||!a.custo||a.custo.saldo<=0))){n=!0,$();try{await K()}finally{n=!1,$()}}}}async function K(){const{nome:e}=a,l=T(d),s=l&&p?a.valores[p]:d==="comum"?A:0,r=ea(ia(S()),s),m=ua(r.total,g),u=d==="dano"?da(r.dados,f===!0):null,o=u?u.final:r.total,q=V.find(M=>M.id===d),F=d==="teste"&&p?`${e} · ${p}`:d==="dano"?`${e} · dano ${f?`em área${E.trim()?` [${E.trim()}]`:""} (bruto)`:`alvo único (bruto ${u.bruto})`}`:`${e} · rolagem comum`,D={id:`rolagem-${Date.now().toString(36)}`,rotulo:`${q.icone} ${F}`,dados:r.dados,total:o,resumo:r.resumo,notacao:r.notacao,...l?{cd:g}:{}},t=d==="teste"&&p?`${e} rolou ${p}: ${r.notacao} = ${r.total} (${r.resumo}) · CD ${g} → ${m.rotulo}`:d==="dano"&&u?f?`${e} rolou dano em área${E.trim()?` [${E.trim()}]`:""}: ${r.notacao} = ${u.bruto} bruto (${r.resumo}), sem Piso; Esquiva do defensor reduz à metade`:`${e} rolou dano alvo único: ${r.notacao} bruto ${u.bruto} (${r.resumo}) → ${u.final} com Piso de Dano`:`${e} rolou comum: ${r.notacao} = ${r.total} (${r.resumo})`;await G(D,t,l?r.total>=g:void 0,!0,void 0,l?{total:r.total,cd:g}:void 0)}async function Q(){const e=R();if(!(!e||c)){n=!0,$();try{await W(e)}finally{n=!1,$()}}}async function W(e){const{nome:l}=a;c=la(b,e,z,o=>$a(o));const s=c,r={id:`rolagem-${Date.now().toString(36)}`,rotulo:`🪙 ${l} · riqueza ${b}x${z}`,dados:s.passos.map(o=>({faces:o.dado,valor:o.valor})),total:s.compraRealiza?s.dadoFinal?`d${s.dadoFinal}`:"esgotou":"não comprou",resumo:L(s),detalhe:L(s),notacao:`Riqueza ${b}x${z}`},m=`${l} rolou riqueza ${b}x${z}: `+L(s),u=s.compraRealiza&&(s.dadoFinal!==e||s.categoriaFinal!==b);await G(r,m,void 0,!0,u&&a.tokenId?{categoria:b,dadoFinal:s.dadoFinal??0,categoriaFinal:s.categoriaFinal,texto:L(s)}:void 0),a.confirmarRiquezaExterna&&(c=null)}async function G(e,l,s,r=!0,m,u){await O.broadcast.sendMessage(P,{tipo:"popup-rolagem-resultado",tokenId:a.tokenId,nome:a.nome,atributo:p,tipoRolagem:d,contaIniciativa:ca(d),sucesso:s,soMestre:a.soMestre,entrada:l,nomeToken:a.nome,riquezaConfirmar:m,macroContexto:a.macroContexto,testeTotal:u==null?void 0:u.total,testeCd:u==null?void 0:u.cd,resultadoId:e.id},{destination:"LOCAL"}).catch(()=>{}),O.broadcast.sendMessage(P,{tipo:"rolagem-mesa",tokenId:a.tokenId,...e},{destination:"LOCAL"}).catch(()=>{}),r&&v.onFechar()}return{desenhar:$,atualizar(e){Object.assign(a,e),$()},rolar:U,reiniciar(){d=a.livre?"comum":a.tipoInicial,p=x,g=a.cdInicial>0?a.cdInicial:H,I=B(),A=0,f=a.danoModoInicial,E=a.areaInicial,b=Math.min(5,Math.max(1,a.categoriaRiquezaInicial||2)),z=1,C=null,c=null,$()},estado:j}}export{ma as A,ga as m};
