import{O as j,d as O}from"./constantes-De9d4PX5.js";import{e as W}from"./texto-sentFWZL.js";import{c as P,s as G,q as T,d as X,e as Y,u as B,T as H,w as Z,p as aa,x as oa,y as ta,b as ea,o as ia,f as da,z as ra,A as V,B as na,g as sa,E as la,h as ua,r as ca}from"./rolador-CwivTJaM.js";const pa=["FOR","DES","INT","VON"],A=W,N=i=>`${i>0?"+":""}${i}`;function L(i){const S=i.passos.map(m=>`d${m.dado}=${m.valor}${m.depois===null?" → esgota":m.depois!==m.dado?` → d${m.depois}`:""}`).join(" · ");return i.compraRealiza?`${S} — compra realizada`+(i.esgotou?i.categoriaFinal===0?"; riqueza esgotada.":`; categoria cai para ${i.categoriaFinal} (dado novo manual).`:`; fica Riqueza ${i.categoriaFinal} (d${i.dadoFinal}).`):`${S} — esgotou antes de completar: compra não se realiza e nada se perde.`}function ba(i,S,m){const o={...S},M=o.atributoDefinido;let r=o.livre?"comum":o.tipoInicial,E=o.areaInicial,f=o.danoModoInicial,b=Math.min(5,Math.max(1,o.categoriaRiquezaInicial||2)),R=1,y=null;const h=()=>y??o.riquezasFicha.get(b)??(b===o.categoriaRiquezaInicial&&o.dadoRiquezaInicial||0);let c=null,z=P(o.selecaoInicial)?o.selecaoInicial:G(),I=Math.max(-99,Math.min(99,o.modificadorInicial||0)),p=M,q=B,n=!1;function $(){var F,C;const{nome:e,tokenId:l}=o,s=o.confirmacaoRiqueza;if(s){i.innerHTML=k(`<div class="popup-rolagem" role="dialog" aria-label="Riqueza de ${A(e)}">
      <div class="popup-titulo">🪙 Riqueza · ${A(e)}</div>
      <div class="popup-nota">${A(s.texto)}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar>Fechar sem aplicar</button>
        ${s.mudou&&l?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':""}
      </div>
    </div>`),w(),(F=m.onMudou)==null||F.call(m,x());return}const d=P(z)===0,v=T(r),u=v&&p?o.valores[p]:r==="comum"?I:0,a=o.custo,g=X.map(t=>{const D=z[t]??0;return`<span class="seletor-dado">
      <button class="seletor-forma forma-d${t}" data-dado="${t}"
        style="background:${Y[t]}" ${n||o.travado?"disabled":""}
        title="d${t}: clique adiciona, clique direito tira"
        aria-label="Adicionar um d${t} ao conjunto">${t}</button>
      ${D>0?`<span class="seletor-selo">${D}</span>
      <button class="seletor-tirar" data-tirar="${t}"
        ${n||o.travado?"disabled":""}
        aria-label="Tirar um d${t} do conjunto">−</button>`:""}
    </span>`}).join("");i.innerHTML=k(`<div class="popup-rolagem${o.envolverPopup?"":" guia-dados-menu"}" role="dialog" aria-label="Rolagem de ${A(e)}">
      <div class="popup-titulo">Rolagem · ${A(e)}${v&&p?` · ${p} ${N(o.valores[p])}`:""}</div>
      ${o.travado||o.livre?"":`<div class="popup-tipos">${H.map(t=>`
        <button data-tipo="${t.id}" class="${r===t.id?"sel":""}"
          ${n?"disabled":""}>${t.icone} ${t.rotulo}</button>`).join("")}
      </div>`}
      ${r==="dano"?`
      <div class="popup-pergunta">Alvo ou área?</div>
      <div class="popup-tipos">
        <button data-dano-modo="unico" class="${f===!1?"sel":""}"
          ${n?"disabled":""}>Alvo</button>
        <button data-dano-modo="area" class="${f===!0?"sel":""}"
          ${n?"disabled":""}>Área</button>
      </div>
      ${f?`<div class="popup-linha"><span class="popup-rotulo">Área</span>
        <input class="popup-area" data-area value="${A(E)}"
          placeholder="Onde o dano se aplica" ${n?"disabled":""}
          aria-label="Área do dano" /></div>`:""}`:""}
      ${r==="riqueza"?`
      <div class="popup-linha"><span class="popup-rotulo">Custo</span>
        <span class="popup-atributos">${[1,2,3,4,5].map(t=>`
          <button data-categoria-custo="${t}"
            class="${b===t?"sel":""}"
            ${n?"disabled":""}>${t}</button>`).join("")}
        </span></div>
      <div class="popup-linha"><span class="popup-rotulo">Rolagens</span>
        <span class="popup-atributos">${[1,2,3,4].map(t=>`
          <button data-quantidade-custo="${t}"
            class="${R===t?"sel":""}"
            ${n?"disabled":""}>x${t}</button>`).join("")}
        </span></div>
      <div class="popup-linha"><span class="popup-rotulo">Dado</span>
        <span class="popup-atributos">${[4,6,8,10].map(t=>`
          <button data-dado-riqueza="${t}"
            class="${h()===t?"sel":""}"
            ${n?"disabled":""}>d${t}</button>`).join("")}
        </span></div>
      <div class="popup-nota">${h()?`Dado de Riqueza selecionado: d${h()} (categoria ${b})`:"Selecione o dado de Riqueza (d4–d10)"}</div>
      ${c?`<div class="popup-nota">${A(L(c))}</div>`:""}`:`
      <div class="seletor-dados">${g}</div>
      <div class="seletor-dica">${o.travado?"Teste do macro: conjunto fixo, CD editável":"clique adiciona · clique direito tira"}</div>`}
      ${r==="comum"&&o.mostrarModificador?`
      <div class="popup-linha"><span class="popup-rotulo">Modificador</span>
        <span class="popup-cd">
          <button data-modificador="-1" ${n?"disabled":""} aria-label="Diminuir o modificador">−</button>
          <b>${N(I)}</b>
          <button data-modificador="1" ${n?"disabled":""} aria-label="Aumentar o modificador">+</button>
        </span></div>`:""}
      ${v&&Z(M)?`
      <div class="popup-linha"><span class="popup-rotulo">Atributo</span>
        <span class="popup-atributos">${pa.map(t=>`
          <button data-atributo="${t}" class="${p===t?"sel":""}"
            ${n?"disabled":""}>${t} ${N(o.valores[t])}</button>`).join("")}
        </span></div>`:""}
      ${v?`<div class="popup-nota">${a&&a.saldo>0?`Teste consome 1 ${a.recurso} (restam ${a.saldo})`:"Sem PAr e sem PA: o teste não pode rolar (decisão manual do mestre fora do popup)"}</div>`:""}
      ${v?`<div class="popup-linha"><span class="popup-rotulo">CD</span>
        <span class="popup-cd">
          <button data-cd="-1" ${n?"disabled":""} aria-label="Diminuir CD">−</button>
          <input class="popup-cd-valor" data-cd-valor type="number"
            min="0" max="99" step="1" value="${q}"
            ${n?"disabled":""} aria-label="CD do teste" />
          <button data-cd="1" ${n?"disabled":""} aria-label="Aumentar CD">+</button>
        </span></div>`:""}
      <div class="popup-previa">${r==="riqueza"?`Custo Riqueza ${b}x${R}${h()?` · d${h()}`:""}`:`${A(aa(z,u))}${v?` contra CD ${q}`:""}${r==="dano"?f===null?" · escolha Alvo ou Área":f?" · bruto, sem piso":" · com Piso de Dano":""}`}</div>
      <div class="popup-acoes">
        <button class="popup-cancelar" data-cancelar ${n?"disabled":""}>${c?"Fechar sem aplicar":"Cancelar"}</button>
        ${c&&c.compraRealiza&&(c.dadoFinal!==h()||c.categoriaFinal!==b)?'<button class="popup-rolar" data-aplicar-riqueza>Aplicar na ficha</button>':`<button class="popup-rolar" data-rolar
          ${n||r==="dano"&&f===null||r!=="riqueza"&&d||r==="riqueza"&&!h()||v&&(!p||!a||a.saldo<=0)?"disabled":""}>${n?"Rolando…":"🎲 Rolar"}</button>`}
      </div>
    </div>`),w(),(C=m.onMudou)==null||C.call(m,x())}function k(e){return o.envolverPopup?`<div class="popup-rolagem-fundo">${e}</div>`:e}function x(){return{selecao:z,modificador:I}}function w(){var s,d,v,u;const e=(a,g)=>{n||(z=ua(z,a,g),$())};i.querySelectorAll("[data-dado]").forEach(a=>{const g=Number(a.dataset.dado);a.addEventListener("click",()=>e(g,1)),a.addEventListener("contextmenu",F=>{F.preventDefault(),e(g,-1)})}),i.querySelectorAll("[data-tirar]").forEach(a=>a.addEventListener("click",()=>e(Number(a.dataset.tirar),-1))),i.querySelectorAll("[data-tipo]").forEach(a=>a.addEventListener("click",()=>{r=ia(a.dataset.tipo),c=null,$()})),i.querySelectorAll("[data-dano-modo]").forEach(a=>a.addEventListener("click",()=>{f=a.dataset.danoModo==="area",$()})),i.querySelectorAll("[data-categoria-custo]").forEach(a=>a.addEventListener("click",()=>{b=Number(a.dataset.categoriaCusto),y=null,c=null,$()})),i.querySelectorAll("[data-quantidade-custo]").forEach(a=>a.addEventListener("click",()=>{R=Number(a.dataset.quantidadeCusto),c=null,$()})),i.querySelectorAll("[data-dado-riqueza]").forEach(a=>a.addEventListener("click",()=>{y=Number(a.dataset.dadoRiqueza),c=null,$()})),(s=i.querySelector("[data-aplicar-riqueza]"))==null||s.addEventListener("click",()=>{const a=o.confirmacaoRiqueza,g=a?{categoria:a.categoria,dadoFinal:a.dadoFinal,categoriaFinal:a.categoriaFinal}:c?{categoria:b,dadoFinal:c.dadoFinal,categoriaFinal:c.categoriaFinal}:null;g&&(j.broadcast.sendMessage(O,{tipo:"riqueza-aplicar",tokenId:o.tokenId,...g},{destination:"LOCAL"}).catch(()=>{}),m.onFechar())}),(d=i.querySelector("[data-area]"))==null||d.addEventListener("input",a=>{E=a.target.value}),i.querySelectorAll("[data-atributo]").forEach(a=>a.addEventListener("click",()=>{p=a.dataset.atributo,$()})),i.querySelectorAll("[data-modificador]").forEach(a=>a.addEventListener("click",()=>{I=da(I,Number(a.dataset.modificador)),$()})),i.querySelectorAll("[data-cd]").forEach(a=>a.addEventListener("click",()=>{q=ra(q,Number(a.dataset.cd)),$()}));const l=i.querySelector("[data-cd-valor]");l==null||l.addEventListener("input",()=>{l.value.trim()!==""&&(q=V(Number(l.value)))}),l==null||l.addEventListener("change",()=>{q=V(Number(l.value)),$()}),(v=i.querySelector("[data-cancelar]"))==null||v.addEventListener("click",()=>{n||m.onCancelar()}),(u=i.querySelector("[data-rolar]"))==null||u.addEventListener("click",()=>{_()})}async function _(){if(!n){if(r==="riqueza"){await K();return}if(P(z)!==0&&!(r==="dano"&&f===null)&&!(T(r)&&(!p||!o.custo||o.custo.saldo<=0))){n=!0,$();try{await J()}finally{n=!1,$()}}}}async function J(){const{nome:e}=o,l=T(r),s=l&&p?o.valores[p]:r==="comum"?I:0,d=oa(ta(z),s),v=sa(d.total,q),u=r==="dano"?ea(d.dados,f===!0):null,a=u?u.final:d.total,g=H.find(D=>D.id===r),F=r==="teste"&&p?`${e} · ${p}`:r==="dano"?`${e} · dano ${f?`em área${E.trim()?` [${E.trim()}]`:""} (bruto)`:`alvo único (bruto ${u.bruto})`}`:`${e} · rolagem comum`,C={id:`rolagem-${Date.now().toString(36)}`,rotulo:`${g.icone} ${F}`,dados:d.dados,total:a,resumo:d.resumo,notacao:d.notacao,...l?{cd:q}:{}},t=r==="teste"&&p?`${e} rolou ${p}: ${d.notacao} = ${d.total} (${d.resumo}) · CD ${q} → ${v.rotulo}`:r==="dano"&&u?f?`${e} rolou dano em área${E.trim()?` [${E.trim()}]`:""}: ${d.notacao} = ${u.bruto} bruto (${d.resumo}), sem Piso; Esquiva do defensor reduz à metade`:`${e} rolou dano alvo único: ${d.notacao} bruto ${u.bruto} (${d.resumo}) → ${u.final} com Piso de Dano`:`${e} rolou comum: ${d.notacao} = ${d.total} (${d.resumo})`;await U(C,t,l?d.total>=q:void 0,!0,void 0,l?{total:d.total,cd:q}:void 0)}async function K(){const e=h();if(!(!e||c)){n=!0,$();try{await Q(e)}finally{n=!1,$()}}}async function Q(e){const{nome:l}=o;c=na(b,e,R,a=>ca(a));const s=c,d={id:`rolagem-${Date.now().toString(36)}`,rotulo:`🪙 ${l} · riqueza ${b}x${R}`,dados:s.passos.map(a=>({faces:a.dado,valor:a.valor})),total:s.compraRealiza?s.dadoFinal?`d${s.dadoFinal}`:"esgotou":"não comprou",resumo:L(s),detalhe:L(s),notacao:`Riqueza ${b}x${R}`},v=`${l} rolou riqueza ${b}x${R}: `+L(s),u=s.compraRealiza&&(s.dadoFinal!==e||s.categoriaFinal!==b);await U(d,v,void 0,!0,u&&o.tokenId?{categoria:b,dadoFinal:s.dadoFinal??0,categoriaFinal:s.categoriaFinal,texto:L(s)}:void 0),o.confirmarRiquezaExterna&&(c=null)}async function U(e,l,s,d=!0,v,u){await j.broadcast.sendMessage(O,{tipo:"popup-rolagem-resultado",tokenId:o.tokenId,nome:o.nome,atributo:p,tipoRolagem:r,contaIniciativa:la(r),sucesso:s,soMestre:o.soMestre,entrada:l,nomeToken:o.nome,riquezaConfirmar:v,macroContexto:o.macroContexto,testeTotal:u==null?void 0:u.total,testeCd:u==null?void 0:u.cd,resultadoId:e.id},{destination:"LOCAL"}).catch(()=>{}),j.broadcast.sendMessage(O,{tipo:"rolagem-mesa",tokenId:o.tokenId,...e},{destination:"LOCAL"}).catch(()=>{}),d&&m.onFechar()}return{desenhar:$,atualizar(e){Object.assign(o,e),$()},rolar:_,reiniciar(){r=o.livre?"comum":o.tipoInicial,p=M,q=B,z=G(),I=0,f=o.danoModoInicial,E=o.areaInicial,b=Math.min(5,Math.max(1,o.categoriaRiquezaInicial||2)),R=1,y=null,c=null,$()},estado:x}}export{pa as A,ba as m};
