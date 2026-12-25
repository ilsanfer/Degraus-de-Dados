import"./modulepreload-polyfill-B5Qt9EMX.js";import{X as Pt,O as w,a as Kt,b as lt,c as Ta,h as Fa,_ as yt,Y as At,Z as kt,C as xt,s as St,$ as Ct,a0 as qt}from"./recursos-DJYApZ6y.js";import{e as Wt,h as dt,c as Zt,a as ae,j as te,k as ee,l as oe,d as se,b as ie,t as ne,s as re,n as ce,o as le}from"./contadores-CqywOVYQ.js";import{e as ut,p as va,a as ba,k as Lt,s as de,r as ue,t as pe,l as me,m as ve,o as be,q as fe,R as pt,u as $e,v as et,w as he,x as ge,y as Ee,z as Pe,f as ye}from"./iniciativa-BMRHySnS.js";import{l as _a,h as fa,d as aa,p as Ae,v as ke,q as $a,a as Na,r as it,c as xe,i as Mt,j as Ea,k as Ga,R as Sa,A as Ia,m as Ca,o as Se,s as Tt,O as nt,P as rt,K as mt,u as Ua,w as Ce,x as qe,y as Le,z as vt,B as bt,C as Nt,D as Me,E as Te,F as Ne,G as Ja,H as Ie,b as Ya,I as Re,J as we,L as De}from"./combate-vbKR7ucC.js";import{C as je,a as Oe,b as Ba,c as It,d as Rt,p as wt,e as Dt,r as jt,f as Ot,h as zt,E as Vt,s as Gt,g as ze}from"./rolador-C7t_71kc.js";const X=document.getElementById("app"),ft=se();document.body.classList.add("painel-iniciativa");const Ra=new URLSearchParams(location.search);let H=["ficha","iniciativa","bastidores","dados"].includes(Ra.get("guia"))?Ra.get("guia"):"iniciativa",Y=Ra.get("token")||null,qa=Ra.get("opcoes")==="1",G=Ra.get("colapsado")==="1";const Ve=!1;X.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="iniciativa">Iniciativa</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-iniciativa" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const ua=e=>document.getElementById(`guia-${e}`);function ct(){X.querySelectorAll("[data-guia]").forEach(e=>{const a=e.dataset.guia===H;e.classList.toggle("ativa",a),e.setAttribute("aria-selected",String(a))}),["ficha","iniciativa","bastidores","dados"].forEach(e=>{ua(e).hidden=e!==H})}X.querySelectorAll("[data-guia]").forEach(e=>e.addEventListener("click",()=>{H!==e.dataset.guia&&(H=e.dataset.guia,ct(),ya=0,N())}));ct();let Xa="aliados",ya=0,$t=null;function la(e=!1){requestAnimationFrame(()=>{const a=document.querySelector(".painel-shell");if(!a)return;const o=ua(H),s=o.querySelector(".painel"),n=o.querySelector(".lista-combate"),d=[a,o,s,n].map(p=>p?{height:p.style.height,flex:p.style.flex,overflowY:p.style.overflowY}:null),u=o.scrollTop,l=(n==null?void 0:n.scrollTop)??0;a.style.height="auto",o.style.height="auto",o.style.flex="0 0 auto",o.style.overflowY="visible",s&&(s.style.height="auto"),n&&(n.style.flex="0 0 auto",n.style.overflowY="visible");const $=Math.ceil(a.offsetHeight)+12;[a,o,s,n].forEach((p,A)=>{const x=d[A];p&&x&&(p.style.height=x.height,p.style.flex=x.flex,p.style.overflowY=x.overflowY)}),o.scrollTop=u,n&&(n.scrollTop=l),e&&n&&(n.scrollTop=n.scrollHeight),!(Math.abs($-ya)<=2)&&(ya=$,w.broadcast.sendMessage(Ta,{tipo:"painel-altura",altura:$,guia:H,token:Y,colapsado:G,opcoes:qa,log:Ve},{destination:"LOCAL"}).catch(()=>{}))})}let V="",ht=0,na="";function Ge(e){na=ce(na,qa),ya=0,la(e)}let ga=!1,Qa=-1,Ka=null;async function gt(e){if(!ue(e.revisao,Qa))return;Qa=Math.max(Qa,e.revisao);const a=pe(e);a!==Ka&&(Ka=a,await w.action.setBadgeText(a).catch(()=>{Ka=null}))}function g(e){return e.replace(/[&<>\"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a])}function Ht(e,a){var s;const o=e&&e.type==="IMAGE"?(s=e.image)==null?void 0:s.url:void 0;return o?`<img class="retrato" src="${g(o)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${g((a||"?").slice(0,1).toUpperCase())}</span>`}function He(e,a,o){const s=o?"":"disabled",n=(u,l,$,p)=>`
    <span class="mini-recurso" title="${p} ${l}/${$}">
      <span class="mini-rotulo">${p}</span>
      <button class="mini-passo" data-recurso-passo="${e}:${u}:-1" ${s}
        aria-label="tirar 1 de ${p}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${u}"
        style="width:${Math.round(St(l,$)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${e}:${u}"
          value="${l}/${$}" ${s} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${p} ${l} de ${$}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${e}:${u}:1" ${s}
        aria-label="somar 1 de ${p}">+</button>
    </span>`,d=(u,l,$,p)=>`<span class="mini-pips" title="${p} ${l}/${$}">
      <span class="mini-rotulo">${p}</span>${Array.from({length:Math.min($,6)},(A,x)=>`<button class="mini-pip ${u} ${x<l?"aceso":""}"
          data-recurso-pip="${e}:${u}:${x}" ${s}
          aria-label="${p} ${x+1} de ${$}${x<l?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${n("pv",a.pv,a.pvMax,"PV")}${n("pm",a.pm,a.pmMax,"PM")}
    <span class="linha-pips">${d("pa",a.pa,a.paMax,"PA")}${d("par",a.par,a.parMax,"PAr")}</span>
  </span>`}let Aa="jogo",J="",Wa="",h=null,Za=!1,Bt=0,ca=Gt(),ha=0,La="",Q=!1,Ha="",Oa=null,ka=null,xa=null;async function Be(){return ka||(ka=(await w.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role})),ka)}async function Fe(){return xa||(xa=await $a(),xa)}function ot(){return Oa||(w.player.getName().then(e=>{e&&(Oa=e)}).catch(()=>{}),"Jogador")}let za=null,da="",Ma="",st=!1,ja=null,f=null;const _e=e=>({tokenId:e,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",origem:nt[0],origemCustom:"",profissao:rt[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let T=null;const Pa=(e,a)=>e==="Personalizada…"?a.trim():e,Ft=e=>["ancestralidade","origem","profissao"].every(a=>Pa(e[a],e[`${a}Custom`])!=="");function _t(e,a){return[...e.values()].filter(o=>o.layer==="CHARACTER").filter(o=>Ga(o,aa(o),a)).sort((o,s)=>(o.name||"").localeCompare(s.name||"","pt-BR"))}function Ue(e,a){var s;const o=e.type==="IMAGE"?(s=e.image)==null?void 0:s.url:void 0;return o?`<img class="ficha-token" src="${g(o)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${g(a.slice(0,1).toUpperCase())}</span>`}function Va(e,a,o,s,n){return`<label class="ficha-rotulo">${a}</label>
  <select class="ficha-campo" data-identidade="${e}">
    ${[...o,"Personalizada…"].map(d=>`<option ${d===s?"selected":""}>${g(d)}</option>`).join("")}
  </select>
  ${s==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${e}"
        placeholder="Escreva a sua opção" value="${g(n)}" />`:""}`}function Je(e){(!f||f.tokenId!==e.id)&&(f=_e(e.id));const a=f,o=a.tipo==="ameaca"&&a.nivel>1?5:4,s=`<div class="criacao-passos">${Array.from({length:o},(p,A)=>`<i class="${A<a.passo?"on":""}"></i>`).join("")}</div>`;let n="";if(a.passo===1)n=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${g(e.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      <button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>
    </div>
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(p=>`<button data-criacao-categoria="${p}"
        class="${a.categoria===p?"sel":""}">${Sa[p]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)n=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${Va("ancestralidade","Ancestralidade",Tt,a.ancestralidade,a.ancestralidadeCustom)}
    ${Va("origem","Origem",nt,a.origem,a.origemCustom)}
    ${Va("profissao","Profissão",rt,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${mt.map((p,A)=>`<option value="${A}" ${a.kit===A?"selected":""}>${g(p.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const p=Pa(a.ancestralidade,a.ancestralidadeCustom),A=Ce[p],x=2-Ua(a.atributos);n=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${A?`; ${A} é o restrito de ${g(p)} e não recebe o ponto de ancestralidade`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${x}</strong></p>
    <div class="ficha-atributos">${Ia.map(C=>`
      <div class="ficha-atributo"><span>${C}${C===A?" · restrito":""}</span>
      <b>${a.atributos[C]>0?"+":""}${a.atributos[C]}</b>
      <small>CD ${Ca(a.atributos[C])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${C}" ${qe(a.atributos,C)?"":"disabled"}>−</button>
        <button data-atributo-mais="${C}" ${Le(a.atributos,C,p)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&o===5){const A=vt(a)-a.pontosPv-a.pontosPm,x=bt(a.nivel),C=Ua(a.atributosPares);n=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${Sa[a.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${A} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${A<=0?"disabled":""}>PV + (${a.pontosPv})</button>
        <button data-evolucao-pm ${A<=0?"disabled":""}>PM + (${a.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
        <button data-evolucao-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${x-C} restantes</span></div>
      <div class="escolha-4">${Ia.map(m=>{const I=a.atributos[m]+a.atributosPares[m];return`<button data-evolucao-atributo="${m}"
          ${C>=x||I>=4?"disabled":""}>${m} + (${I>0?"+":""}${I})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const p=Jt(a),A=Nt(p,Ut(a),null);n=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${Sa[a.categoria]}`}
    · ${g(p.ancestralidade)} · ${g(p.origem)} · ${g(p.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${A.pvMax}</b></div>
      <div>PM<b>${A.pmMax}</b></div><div>PA<b>${A.paMax}</b></div>
      <div>PAr<b>${A.parMax}</b></div>
    </div>
    <p class="ficha-dica">${Me(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${g(mt[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const d=Ft(a),u=Te(a.atributos,Pa(a.ancestralidade,a.ancestralidadeCustom)),l=o<5||a.pontosPv+a.pontosPm===vt(a)&&Ua(a.atributosPares)===bt(a.nivel),$=a.passo===1?!0:a.passo===2?d:a.passo===3?u:l;return`${s}${n}
  ${J?`<div class="mensagem">${g(J)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<o?`<button class="controle principal" data-criacao-avancar ${$?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${$?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Ut(e){return{pv:e.atributosPares.FOR+e.atributosPares.DES,pm:e.atributosPares.INT+e.atributosPares.VON}}function Jt(e){const a={...e.atributos};for(const o of Ia)a[o]+=e.atributosPares[o];return{tipo:e.tipo,categoria:e.tipo==="ameaca"?e.categoria:null,nivel:e.tipo==="jogador"?1:e.nivel,ancestralidade:Pa(e.ancestralidade,e.ancestralidadeCustom),origem:Pa(e.origem,e.origemCustom),profissao:Pa(e.profissao,e.profissaoCustom),atributos:a,pontosPv:e.pontosPv,pontosPm:e.pontosPm,kit:e.tipo==="jogador"?e.kit:null}}function Ye(e,a,o){const s=o?"":"disabled",n=(u,l,$,p)=>`
    <span class="mini-recurso" title="${p} ${l}/${$}">
      <span class="mini-rotulo">${p}</span>
      <button class="mini-passo" data-ficha-passo="${e}:${u}:-1" ${s}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${u}"
        style="width:${Math.round(St(l,$)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${e}:${u}"
          value="${l}/${$}" ${s} autocomplete="off" spellcheck="false"
          aria-label="${p} ${l} de ${$}" /></span>
      <button class="mini-passo" data-ficha-passo="${e}:${u}:1" ${s}>+</button>
    </span>`,d=(u,l,$,p)=>`<span class="mini-pips" title="${p} ${l}/${$}">
      <span class="mini-rotulo">${p}</span>${$===0?`<span class="ficha-dica">sem ${p}</span>`:Array.from({length:Math.min($,6)},(A,x)=>`<button class="mini-pip ${u} ${x<l?"aceso":""}"
            data-ficha-pip="${e}:${u}:${x}" ${s}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${n("pv",a.pv,a.pvMax,"PV")}${n("pm",a.pm,a.pmMax,"PM")}
    <span class="linha-pips">${d("pa",a.pa,a.paMax,"PA")}${d("par",a.par,a.parMax,"PAr")}</span>
  </div>`}function Xe(e,a){const o=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${o} aria-label="Acrescentar talento">+</button></div>`+e.talentos.map((s,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${n}" value="${g(s.nome)}"
        placeholder="Nome do talento" ${o} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${n}"
          ${s.nome.trim()||s.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${n}" ${n===0||!a?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${n}" ${n===e.talentos.length-1||!a?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${n}" ${o} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${n}"
      placeholder="Texto editável do talento" ${o}>${g(s.texto)}</textarea>
  </div>`).join("")}function Qe(e,a){const o=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${o} aria-label="Acrescentar equipamento">+</button></div>`+e.equipamentos.map((s,n)=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${n}" value="${g(s.nome)}" ${o} />
    <button class="iconbtn" data-equip-excluir="${n}" ${o} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${n}"
    placeholder="Descrição do equipamento" ${o}>${g(s.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+we.map(({categoria:s,condicao:n})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${s}</b><small>${n}</small></div>
    <select data-riqueza="${s}" ${o}>${De.map(d=>`<option ${e.riquezas[s]===d?"selected":""}>${d}</option>`).join("")}
    </select></div>`).join("")}function Ke(e,a){const o=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${o} aria-label="Acrescentar nota">+</button></div>`+(e.notas.length?e.notas.map((s,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${n}" value="${g(s.titulo)}"
        placeholder="Título da nota" ${o} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${n}" ${n===0||!a?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${n}" ${n===e.notas.length-1||!a?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${n}" ${o} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${n}"
      placeholder="Texto da nota" ${o}>${g(s.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function We(e,a){(!T||T.tokenId!==e.id)&&(T={tokenId:e.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const o=T,s=a.nivel+1,n=Ne(a),d=2-o.pontosPv-o.pontosPm,u=d===0&&(!n||o.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${s}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${a.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${d} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${d<=0?"disabled":""}>PV + (${o.pontosPv})</button>
      <button data-subida-pm ${d<=0?"disabled":""}>PM + (${o.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${o.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${o.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${n?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${Ia.map(l=>`<button data-subida-atributo="${l}" class="${o.atributo===l?"sel":""}"
        ${a.atributos[l]>=4?"disabled":""}>${l} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      value="${g(o.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      placeholder="Texto editável">${g(o.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${u?"":"disabled"}>Aplicar N ${s}</button></div>
  </div>`}function Yt(e,a){const o=e.atributos[a.atributo],s=Ba(a.selecao)===0,n=It.map(d=>{const u=a.selecao[d]??0;return`<span class="seletor-dado">
            <button class="seletor-forma forma-d${d}"
              data-dado-seletor="${d}"
              style="background:${Rt[d]}"
              ${a.rolando?"disabled":""}
              title="d${d}: clique adiciona, clique direito tira"
              aria-label="Adicionar um d${d} ao conjunto">${d}</button>
            ${u>0?`<span class="seletor-selo">${u}</span>
            <button class="seletor-tirar" data-dado-tirar="${d}"
              ${a.rolando?"disabled":""}
              aria-label="Tirar um d${d} do conjunto">−</button>`:""}
          </span>`}).join("");return`
        <div class="rolagem-atributo">
          <span class="rolagem-rotulo">${a.atributo}
            ${o>0?"+":""}${o} · conjunto</span>
          <span class="seletor-dados">${n}</span>
          <span class="seletor-dica">clique adiciona · clique direito tira</span>
          <span class="seletor-previa">Conjunto:
            <strong>${wt(a.selecao,o)}</strong></span>
          <button class="controle" data-atributo-cancelar
            ${a.rolando?"disabled":""}>Cancelar</button>
          <button class="controle principal" data-atributo-confirmar
            ${a.rolando||s?"disabled":""}>${a.rolando?"Rolando…":"🎲 Rolar"}</button>
          ${a.resultado?`<p class="rolagem-resultado">${g(a.resultado)}</p>`:""}
        </div>`}function Ze(e,a,o,s=[]){var C;const n=ua("ficha"),d=document.activeElement;if(!st&&d&&n.contains(d)&&["INPUT","TEXTAREA","SELECT"].includes(d.tagName))return;st=!1;const u=_t(e,a);(!Y||!u.some(m=>m.id===Y))&&(Y=(o??[]).find(I=>u.some(S=>S.id===I))??((C=u[0])==null?void 0:C.id)??null);const l=Y?e.get(Y):void 0,$=u.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${u.map(m=>`<option value="${m.id}"
        ${m.id===Y?"selected":""}>${g(m.name||"Token")}</option>`).join("")}
    </select>`:"";let p;if(!l)p=`<p class="vazio grande">Nenhum token acessível na cena.
      ${a.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const m=Ea(l);if(!m)p=Je(l);else{const I=it(l)??{...yt},S=At(I,a)||Ga(l,I.donoId,a),K=Aa==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${m.exaustao}</span></div></div>
          ${Xe(m,S)}`:Aa==="personagem"?(a.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${I.donoId?"":"selected"}>Mestre</option>
            ${s.filter(P=>P.role!=="GM").map(P=>`<option value="${P.id}" ${I.donoId===P.id?"selected":""}>${g(P.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(P=>{const W=P==="ancestralidade"?Tt:P==="origem"?nt:rt,ta=m[P],oa=za===P||!W.includes(ta),t=P==="ancestralidade"?"Ancestralidade":P==="origem"?"Origem":"Profissão";return Va(`ficha-${P}`,t,W,oa?"Personalizada…":ta,oa?ta:"")+`<textarea class="ficha-campo rp" data-rp="${P}"
              placeholder="RP — como ${t.toLowerCase()} aparece no personagem"
              ${S?"":"disabled"}>${g(m.rp[P])}</textarea>`}).join(""):Aa==="itens"?Qe(m,S):Ke(m,S);p=`
      <div class="ficha-cabecalho">
        ${Ue(l,l.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${g(l.name||"")}"
            ${S?"":"disabled"} aria-label="Nome" />
          <span class="sub">${g(m.ancestralidade)} · ${g(m.origem)} · ${g(m.profissao)}</span>
          <span class="sub">${m.tipo==="jogador"?"Jogador":`Ameaça · ${Sa[m.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${m.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${S?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${m.xp}/10</span>
            <button data-xp-mais ${S?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${Ye(l.id,I,S)}
      <div class="ficha-atributos">${Ia.map(P=>`
        <button class="ficha-atributo ${(h==null?void 0:h.tokenId)===l.id&&h.atributo===P?"sel":""}"
          data-atributo-rolar="${P}" ${S?"":"disabled"}
          title="Rolar ${P} (abre o menu de dados, padrão ${je})"
          aria-label="Rolar ${P} ${m.atributos[P]>0?"+":""}${m.atributos[P]} ">
        <span>${P} 🎲</span>
        <b>${m.atributos[P]>0?"+":""}${m.atributos[P]}</b>
        <small>CD ${Ca(m.atributos[P])}</small></button>`).join("")}
        ${(h==null?void 0:h.tokenId)===l.id?Yt(m,h):""}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${m.exaustao>0?`−${m.exaustao} degrau${m.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${S?"":"disabled"}>−</button>
          <b>${m.exaustao}</b>
          <button data-exaustao-mais ${S?"":"disabled"}>+</button>
        </span></div>
      ${Se(m)&&S?We(l,m):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([P,W])=>`<button data-subguia="${P}" class="${Aa===P?"on":""}">${W}</button>`).join("")}
      </div>
      ${K}`}}const A=`<div class="ficha">${$}${p}
    ${J&&l&&Ea(l)?`<div class="mensagem">${g(J)}</div>`:""}</div>`;if(A===da)return;da=A;const x=n.scrollTop;n.innerHTML=A,n.scrollTop=x,ao(e,a)}function k(e=!1){da="",e&&(st=!0),N()}function ao(e,a){var I,S,K,P,W,ta,oa;const o=ua("ficha"),s=(t,i)=>o.querySelectorAll(t).forEach(r=>r.addEventListener("click",()=>i(r))),n=Y?e.get(Y):void 0;if((I=o.querySelector("#ficha-token"))==null||I.addEventListener("change",t=>{Y=t.target.value,f=null,T=null,J="",h=null,k(!0)}),!n)return;const d=n.id,u=n,l=async(t,i="Só o dono do token ou o mestre edita esta ficha.")=>{J=await Ja(d,(v,q)=>v?t(v,q):null,a).catch(()=>!1)?"":i,k()},$=async t=>{J=await Mt(d,t,a).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",k()};s("[data-criacao-tipo]",t=>{f&&(f.tipo=t.dataset.criacaoTipo,f.tipo==="jogador"&&(f.nivel=1),k())}),s("[data-criacao-categoria]",t=>{f&&(f.categoria=t.dataset.criacaoCategoria),k()}),(S=o.querySelector("#criacao-nivel"))==null||S.addEventListener("change",t=>{f&&(f.nivel=Math.max(1,Math.min(12,Math.round(Number(t.target.value))||1))),k()}),o.querySelectorAll("[data-identidade]").forEach(t=>t.addEventListener("change",()=>{const i=t.dataset.identidade;if(i.startsWith("ficha-")){const r=i.slice(6);t.value!=="Personalizada…"?(za=null,l(v=>({ficha:{...v,[r]:t.value}}))):(za=r,ja=i,k(!0));return}f&&(f[i]=t.value,t.value==="Personalizada…"&&(ja=i),k(!0))})),o.querySelectorAll("[data-identidade-custom]").forEach(t=>{ja===t.dataset.identidadeCustom&&(ja=null,t.focus(),t.select()),t.addEventListener("input",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")||!f)return;f[`${i}Custom`]=t.value;const r=o.querySelector("[data-criacao-avancar]");r&&(r.disabled=!Ft(f))}),t.addEventListener("change",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")){const r=i.slice(6);t.value.trim()&&(za=null,l(v=>({ficha:{...v,[r]:t.value.trim()}})));return}f&&(f[`${i}Custom`]=t.value)})}),(K=o.querySelector("#criacao-kit"))==null||K.addEventListener("change",t=>{f&&(f.kit=Number(t.target.value))}),s("[data-atributo-mais]",t=>{f&&(f.atributos[t.dataset.atributoMais]+=1),k()}),s("[data-atributo-menos]",t=>{f&&(f.atributos[t.dataset.atributoMenos]-=1),k()}),s("[data-evolucao-pv]",()=>{f&&(f.pontosPv+=1),k()}),s("[data-evolucao-pm]",()=>{f&&(f.pontosPm+=1),k()}),s("[data-evolucao-pv-menos]",()=>{f&&(f.pontosPv-=1),k()}),s("[data-evolucao-pm-menos]",()=>{f&&(f.pontosPm-=1),k()}),s("[data-evolucao-atributo]",t=>{f&&(f.atributosPares[t.dataset.evolucaoAtributo]+=1),k()}),s("[data-evolucao-refazer]",()=>{f&&(f.pontosPv=0,f.pontosPm=0,f.atributosPares={FOR:0,DES:0,INT:0,VON:0}),k()}),s("[data-criacao-voltar]",()=>{f&&(f.passo-=1),k()}),s("[data-criacao-avancar]",()=>{f&&(f.passo+=1),J="",k()}),s("[data-criacao-criar]",async()=>{if(!f)return;const t=f,i=Jt(t),r=await Ja(d,(v,q)=>{if(v)return null;const D=q.donoId??(a.papel==="PLAYER"?a.id:null);return{ficha:Ie(i),recursos:Nt(i,Ut(t),D)}},a).catch(()=>!1);J=r?"":"Não deu para criar: a ficha já existe ou sem permissão.",r&&(f=null),k()}),s("[data-subguia]",t=>{Aa=t.dataset.subguia,k()}),(P=o.querySelector("#ficha-dono"))==null||P.addEventListener("change",t=>{const i=t.target.value||null;l((r,v)=>({ficha:r,recursos:{...v,donoId:i}}))}),(W=o.querySelector("#ficha-nome"))==null||W.addEventListener("change",t=>{const i=t.target.value;l(r=>({ficha:r,nome:i}))}),s("[data-xp-mais]",()=>l(t=>({ficha:{...t,xp:t.xp+1}}))),s("[data-xp-menos]",()=>l(t=>({ficha:{...t,xp:Math.max(0,t.xp-1)}}))),s("[data-exaustao-mais]",()=>l(t=>({ficha:{...t,exaustao:t.exaustao+1}}))),s("[data-exaustao-menos]",()=>l(t=>({ficha:{...t,exaustao:Math.max(0,t.exaustao-1)}}))),s("[data-ficha-passo]",t=>{const[,i,r]=t.dataset.fichaPasso.split(":");$(v=>Ct(v,i,Number(r)))}),s("[data-ficha-pip]",t=>{const[,i,r]=t.dataset.fichaPip.split(":");$(v=>qt(v,i,Number(r)))}),o.querySelectorAll("[data-ficha-valor]").forEach(t=>{let i=!1;const r=()=>{if(i)return;i=!0;const[,v]=t.dataset.fichaValor.split(":"),q=t.value;t.blur(),$(D=>kt(D,v,q)??D)};t.addEventListener("keydown",v=>{v.key==="Enter"&&(v.preventDefault(),r()),v.key==="Escape"&&(i=!0,t.blur(),k())}),t.addEventListener("blur",r)}),s("[data-talento-mostrar]",async t=>{var O,Z;const i=Number(t.dataset.talentoMostrar),v=(await fa()).get(d),q=Ea(v),D=q==null?void 0:q.talentos[i];if(!v||!q||!D)return;if(!Ga(v,aa(v),a)){J="Você não acessa esta ficha.",k();return}const E=(O=o.querySelector(`[data-talento-nome="${i}"]`))==null?void 0:O.value,j=(Z=o.querySelector(`[data-talento-texto="${i}"]`))==null?void 0:Z.value,sa=(E??D.nome).trim(),ea=j??D.texto,B=sa||"Talento";await w.broadcast.sendMessage(Ta,{tipo:"talento-balao",tokenId:d,titulo:B,texto:ea},{destination:"LOCAL"}).catch(()=>{});const z=!v.visible||q.tipo==="ameaca",pa=`${v.name||"Token"} mostrou o talento “${B}”${ea.trim()?`: ${ea.trim()}`:""}`;await Na(L=>et(L,pa,z)).catch(()=>null)});const p=t=>l(i=>({ficha:{...i,talentos:t([...i.talentos])}}));s("[data-talento-mais]",()=>p(t=>[...t,{id:Ya("talento"),nome:"",texto:""}])),s("[data-talento-excluir]",t=>p(i=>i.filter((r,v)=>v!==Number(t.dataset.talentoExcluir)))),s("[data-talento-cima]",t=>p(i=>{const r=Number(t.dataset.talentoCima);return[i[r-1],i[r]]=[i[r],i[r-1]],i})),s("[data-talento-baixo]",t=>p(i=>{const r=Number(t.dataset.talentoBaixo);return[i[r+1],i[r]]=[i[r],i[r+1]],i}));const A=t=>{var q,D;const i=o.querySelector(`[data-talento-mostrar="${t}"]`);if(!i)return;const r=((q=o.querySelector(`[data-talento-nome="${t}"]`))==null?void 0:q.value)??"",v=((D=o.querySelector(`[data-talento-texto="${t}"]`))==null?void 0:D.value)??"";i.disabled=!(r.trim()||v.trim())};o.querySelectorAll("[data-talento-nome]").forEach(t=>{t.addEventListener("input",()=>A(Number(t.dataset.talentoNome))),t.addEventListener("change",()=>p(i=>{const r=Number(t.dataset.talentoNome);return i[r]={...i[r],nome:t.value},i}))}),o.querySelectorAll("[data-talento-texto]").forEach(t=>{t.addEventListener("input",()=>A(Number(t.dataset.talentoTexto))),t.addEventListener("change",()=>p(i=>{const r=Number(t.dataset.talentoTexto);return i[r]={...i[r],texto:t.value},i}))}),o.querySelectorAll("[data-rp]").forEach(t=>t.addEventListener("change",()=>l(i=>({ficha:{...i,rp:{...i.rp,[t.dataset.rp]:t.value}}})))),s("[data-equip-mais]",()=>l(t=>({ficha:{...t,equipamentos:[...t.equipamentos,{id:Ya("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),s("[data-equip-excluir]",t=>l(i=>({ficha:{...i,equipamentos:i.equipamentos.filter((r,v)=>v!==Number(t.dataset.equipExcluir))}}))),o.querySelectorAll("[data-equip-nome]").forEach(t=>t.addEventListener("change",()=>l(i=>{const r=[...i.equipamentos],v=Number(t.dataset.equipNome);return r[v]={...r[v],nome:t.value},{ficha:{...i,equipamentos:r}}}))),o.querySelectorAll("[data-equip-descricao]").forEach(t=>t.addEventListener("change",()=>l(i=>{const r=[...i.equipamentos],v=Number(t.dataset.equipDescricao);return r[v]={...r[v],descricao:t.value},{ficha:{...i,equipamentos:r}}}))),o.querySelectorAll("[data-riqueza]").forEach(t=>t.addEventListener("change",()=>l(i=>({ficha:{...i,riquezas:{...i.riquezas,[Number(t.dataset.riqueza)]:t.value}}}))));const x=t=>l(i=>({ficha:{...i,notas:t([...i.notas])}}));s("[data-nota-mais]",()=>x(t=>[...t,{id:Ya("nota"),titulo:"",texto:""}])),s("[data-nota-excluir]",t=>x(i=>i.filter((r,v)=>v!==Number(t.dataset.notaExcluir)))),s("[data-nota-cima]",t=>x(i=>{const r=Number(t.dataset.notaCima);return[i[r-1],i[r]]=[i[r],i[r-1]],i})),s("[data-nota-baixo]",t=>x(i=>{const r=Number(t.dataset.notaBaixo);return[i[r+1],i[r]]=[i[r],i[r+1]],i})),o.querySelectorAll("[data-nota-titulo]").forEach(t=>t.addEventListener("change",()=>x(i=>{const r=Number(t.dataset.notaTitulo);return i[r]={...i[r],titulo:t.value},i}))),o.querySelectorAll("[data-nota-texto]").forEach(t=>t.addEventListener("change",()=>x(i=>{const r=Number(t.dataset.notaTexto);return i[r]={...i[r],texto:t.value},i}))),s("[data-atributo-rolar]",t=>{const i=t.dataset.atributoRolar;h!=null&&h.rolando||(ot(),(h==null?void 0:h.tokenId)===d&&h.atributo===i?h=null:(h={tokenId:d,atributo:i,selecao:Gt(),resultado:"",rolando:!1},Za=!0),C())});function C(){var v;const t=o.querySelector(".ficha-atributos"),i=Ea(u);if(!t||!i){k(!0);return}(v=t.querySelector(".rolagem-atributo"))==null||v.remove(),o.querySelectorAll("[data-atributo-rolar]").forEach(q=>q.classList.toggle("sel",(h==null?void 0:h.atributo)===q.dataset.atributoRolar));const r=h?Yt(i,h):"";r&&t.insertAdjacentHTML("beforeend",r),da=le(da,(h==null?void 0:h.atributo)??null,r),r&&m(),la()}function m(){var r,v,q,D;const t=(E,j)=>{!h||h.rolando||(h.selecao=Dt(h.selecao,E,j),C())};o.querySelectorAll("[data-dado-seletor]").forEach(E=>{const j=Number(E.dataset.dadoSeletor);E.addEventListener("click",()=>t(j,1)),E.addEventListener("contextmenu",sa=>{sa.preventDefault(),t(j,-1)})}),o.querySelectorAll("[data-dado-tirar]").forEach(E=>E.addEventListener("click",()=>t(Number(E.dataset.dadoTirar),-1))),Za&&(Za=!1,(r=o.querySelector("[data-atributo-confirmar]"))==null||r.focus()),(v=o.querySelector("[data-atributo-cancelar]"))==null||v.addEventListener("click",()=>{h!=null&&h.rolando||(h=null,C())});const i=async()=>{const E=h;if(!E||E.tokenId!==d||E.rolando||Ba(E.selecao)===0)return;E.rolando=!0,E.resultado="";const j=o.querySelector("[data-atributo-confirmar]");j&&(j.disabled=!0,j.textContent="Rolando…"),o.querySelectorAll("[data-dado-seletor], [data-dado-tirar]").forEach(B=>{B.disabled=!0});const sa=o.querySelector("[data-atributo-cancelar]");sa&&(sa.disabled=!0);let ea=!1;try{const B=Ea(u);if(!B)throw new Error("ficha sumiu");if(!Ga(u,aa(u),a)){E.resultado="Você não acessa esta ficha.";return}const z=B.atributos[E.atributo],pa=!u.visible||B.tipo==="ameaca",O=jt(Ot(E.selecao),z),Z=O.notacao,L={id:`rolagem-${Date.now().toString(36)}-${++Bt}`,rotulo:`${u.name||"Token"} · ${E.atributo}`,dados:O.dados,total:O.total,resumo:O.resumo,notacao:Z,cd:Ca(z)};w.broadcast.sendMessage(Ta,{tipo:"rolagem-mesa",...L},{destination:"LOCAL"}).catch(()=>{}),pa||w.broadcast.sendMessage(xt,L,{destination:"REMOTE"}).catch(()=>{}),await new Promise(F=>setTimeout(F,zt)),E.resultado=`🎲 ${E.atributo} ${Z} = ${O.total} (${O.resumo})`;const _=`${u.name||"Token"} rolou ${E.atributo}: ${Z} = ${O.total} (${O.resumo}) · CD ${Ca(z)} → `+ze(O.total,Ca(z)).rotulo;Na(F=>et(F,_,pa)).catch(()=>null),E.rolando=!1,ea=!0,h===E&&(h=null,k(!0))}catch(B){E.resultado=B instanceof Vt?B.message:"Não deu para rolar agora."}finally{E.rolando=!1,!ea&&h===E&&k(!0)}};(q=o.querySelector("[data-atributo-confirmar]"))==null||q.addEventListener("click",()=>{i()}),(D=o.querySelector(".rolagem-atributo"))==null||D.addEventListener("keydown",E=>{E.key==="Escape"&&(E.preventDefault(),h!=null&&h.rolando||(h=null,C()))})}m(),s("[data-subida-pv]",()=>{T&&(T.pontosPv+=1),k()}),s("[data-subida-pm]",()=>{T&&(T.pontosPm+=1),k()}),s("[data-subida-pv-menos]",()=>{T&&(T.pontosPv-=1),k()}),s("[data-subida-pm-menos]",()=>{T&&(T.pontosPm-=1),k()}),s("[data-subida-atributo]",t=>{T&&(T.atributo=t.dataset.subidaAtributo),k()}),(ta=o.querySelector("#subida-talento-nome"))==null||ta.addEventListener("input",t=>{T&&(T.talentoNome=t.target.value)}),(oa=o.querySelector("#subida-talento-texto"))==null||oa.addEventListener("input",t=>{T&&(T.talentoTexto=t.target.value)}),s("[data-subida-depois]",()=>{T=null,k()}),s("[data-subida-aplicar]",async()=>{var r,v;if(!T)return;const t=T;t.talentoNome=((r=o.querySelector("#subida-talento-nome"))==null?void 0:r.value)??"",t.talentoTexto=((v=o.querySelector("#subida-talento-texto"))==null?void 0:v.value)??"";const i=await Ja(d,(q,D)=>q?Re(q,D,t):null,a).catch(()=>!1);J=i?"":"Subida recusada: confira pontos e atributo.",i&&(T=null),k()})}function Xt(e,a,o,s){var C;const n=ua("bastidores"),d=_t(e,a),u=new Map(s.map(m=>[m.id,m.name])),l=d.filter(m=>(m.name||"").toLowerCase().includes(Wa.trim().toLowerCase())).map(m=>{const I=Ea(m),S=it(m),K=Lt(o,m.id),P=aa(m);return`<button class="bastidor-linha" data-bastidor-token="${m.id}">
        ${Ht(m,m.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${g(m.name||"Token")}</span>
          <span class="sub">${I?`${I.tipo==="jogador"?"Jogador":`Ameaça · ${Sa[I.categoria??"comum"]}`} · N ${I.nivel}`:"Sem ficha — clique para criar"}
          ${K?` · ${ba(K.grupo)}`:""}
          ${P?` · dono: ${g(u.get(P)??"jogador")}`:" · dono: mestre"}
          ${m.visible?"":" · oculto"}</span>
          ${S?`<span class="sub">PV ${S.pv}/${S.pvMax} · PM ${S.pm}/${S.pmMax} · PA ${S.pa}/${S.paMax} · PAr ${S.par}/${S.parMax}</span>`:""}
        </span>
      </button>`}).join(""),$=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      value="${g(Wa)}" autocomplete="off" />
    <p class="ficha-dica">${a.papel==="GM"?`${d.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${l||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if($===Ma)return;Ma=$;const p=document.activeElement,A=n.querySelector("#lista-bastidores");if(p&&n.contains(p)&&p.id==="busca-bastidores"&&A){A.innerHTML=l||'<p class="vazio grande">Nenhum token acessível.</p>',Et(n);return}const x=n.scrollTop;n.innerHTML=$,n.scrollTop=x,(C=n.querySelector("#busca-bastidores"))==null||C.addEventListener("input",m=>{Wa=m.target.value,Ma="",n.querySelector("#lista-bastidores")&&Xt(e,a,o,s)}),Et(n)}function Et(e){e.querySelectorAll("[data-bastidor-token]").forEach(a=>a.addEventListener("click",()=>{Y=a.dataset.bastidorToken,f=null,T=null,J="",H="ficha",ct(),ya=0,k()}))}function wa(){var d;const e=ua("dados"),a=Ba(ca)===0,s=`<div class="guia-dados">
    <span class="seletor-dados">${It.map(u=>{const l=ca[u]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${u}"
          data-dado-guia="${u}"
          style="background:${Rt[u]}"
          ${Q?"disabled":""}
          title="d${u}: clique adiciona, clique direito tira"
          aria-label="Adicionar um d${u} ao conjunto">${u}</button>
        ${l>0?`<span class="seletor-selo">${l}</span>
        <button class="seletor-tirar" data-dado-guia-tirar="${u}"
          ${Q?"disabled":""}
          aria-label="Tirar um d${u} do conjunto">−</button>`:""}
      </span>`}).join("")}</span>
    <span class="seletor-dica">clique adiciona · clique direito tira</span>
    <span class="dados-modificador">
      <button class="iconbtn" data-modificador="-1"
        ${Q?"disabled":""}
        aria-label="Diminuir o modificador">−</button>
      <span>modificador <strong>${ha>0?"+":""}${ha}</strong></span>
      <button class="iconbtn" data-modificador="1"
        ${Q?"disabled":""}
        aria-label="Aumentar o modificador">+</button>
    </span>
    <span class="seletor-previa">Conjunto:
      <strong>${wt(ca,ha)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${Q||a?"disabled":""}>${Q?"Rolando…":"🎲 Rolar"}</button>
    ${La?`<p class="rolagem-resultado">${g(La)}</p>`:""}
  </div>`;if(s===Ha)return;Ha=s,e.innerHTML=s;const n=(u,l)=>{Q||(ca=Dt(ca,u,l),wa(),la())};e.querySelectorAll("[data-dado-guia]").forEach(u=>{const l=Number(u.dataset.dadoGuia);u.addEventListener("click",()=>n(l,1)),u.addEventListener("contextmenu",$=>{$.preventDefault(),n(l,-1)})}),e.querySelectorAll("[data-dado-guia-tirar]").forEach(u=>u.addEventListener("click",()=>n(Number(u.dataset.dadoGuiaTirar),-1))),e.querySelectorAll("[data-modificador]").forEach(u=>u.addEventListener("click",()=>{Q||(ha=Oe(ha,Number(u.dataset.modificador)),wa(),la())})),(d=e.querySelector("[data-dados-rolar]"))==null||d.addEventListener("click",()=>{to()})}async function to(){if(!(Q||Ba(ca)===0)){Q=!0,La="",wa();try{const e=jt(Ot(ca),ha),a={id:`rolagem-${Date.now().toString(36)}-${++Bt}`,rotulo:`${ot()} rolou`,dados:e.dados,total:e.total,resumo:e.resumo,notacao:e.notacao};w.broadcast.sendMessage(Ta,{tipo:"rolagem-mesa",...a},{destination:"LOCAL"}).catch(()=>{}),w.broadcast.sendMessage(xt,a,{destination:"REMOTE"}).catch(()=>{}),await new Promise(o=>setTimeout(o,zt)),La=`🎲 ${e.notacao} = ${e.total} (${e.resumo})`,Na(o=>et(o,`${ot()} rolou: ${e.notacao} = ${e.total} (${e.resumo})`,!1)).catch(()=>null)}catch(e){La=e instanceof Vt?e.message:"Não deu para rolar agora."}finally{Q=!1,wa(),la()}}}async function eo(){var A,x,C,m,I,S,K,P,W,ta,oa,t,i;const e=++ht,a=[na,da,Ma,Ha],o=((A=document.querySelector(".lista-combate"))==null?void 0:A.scrollTop)??0,[s,n,d,u,l]=await Promise.all([_a(),fa(),Fe(),w.player.getSelection(),Be()]);if(e!==ht)return;const $=l.find(r=>r.id===d.id);if($!=null&&$.name&&(Oa=$.name),gt(s),H==="iniciativa"){const r=d.papel==="GM",v=new Set(u??[]),q=L=>{var _;return me(((_=n.get(L))==null?void 0:_.visible)??!0,d.papel)},D={...s,participantes:s.participantes.filter(L=>q(L.tokenId))},E=ut(s,u),j=E?n.get(E):void 0,sa=E?q(E):!1,ea=!!E&&va(aa(j),d),B=s.fase==="combate"?`Rodada ${s.rodada} · <strong>${s.detentor?ba(s.detentor):"—"}</strong>`:s.fase==="encerrado"?`Encerrado (rodada ${s.rodada})`:"Preparando",z=(L,_,F,ia,ra="")=>`<button class="controle ${ra}" id="${L}" ${F?"":"disabled"}
       title="${g(ia)}" aria-label="${g(ia)}">${_}</button>`,pa=`
    <div class="controles">
      ${s.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(L=>`
            <button class="segmento ${Xa===L?"ativo":""}"
              data-detentor="${L}" ${r?"":"disabled"}
              title="${ba(L)} abrem com a iniciativa">${ba(L)}</button>`).join("")}
        </span>
        ${z("iniciar","▶ Iniciar",r&&s.participantes.length>0,r?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal iniciar")}
      `:""}
      ${z("preparar","⚙ Preparar",r,s.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos","preparar")}
      ${z("reiniciar","↺",r&&s.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${z("encerrar","■",r&&s.fase!=="encerrado","Encerrar: sair de combate e remover os chevrons, sem apagar recursos","icone")}
      ${z("voltar-turno","↩",r&&s.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
    </div>
    ${s.fase==="combate"?`
    <div class="acoes-turno">
      ${z("passar-iniciativa","Passar iniciativa",ea,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${z("perder-iniciativa","Perder iniciativa",ea,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${E?`Agindo: <strong>${sa?g((j==null?void 0:j.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com chevron."}</p>`:""}`,O=L=>{const{podemAgir:_,total:F}=ve(D,L),ia=s.fase==="combate"&&s.detentor===L,ra=D.participantes.filter(c=>c.grupo===L).map(c=>{const b=n.get(c.tokenId),y=(b==null?void 0:b.name)||"Token removido",M=be(s,c.tokenId),R=va(aa(b),d),U=$e(L),ma=fe(L,d.papel)?it(b):null,Da=!!ma&&At(ma,d),Qt=b&&!b.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${M} ${R?"":"sem-acoes"} ${v.has(c.tokenId)?"selecionado":""}"
             data-token="${c.tokenId}" title="${g(y)} — ${pt[M]}">
          ${Ht(b,y)}
          <span class="nome-bloco"><span class="nome">${g(y)} ${Qt}</span>
            <span class="estado">${pt[M]}</span></span>
          ${R?`<button class="mini" data-mover="${c.tokenId}:${U}"
              title="Mover para ${ba(U)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${c.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${ma?He(c.tokenId,ma,Da):""}
        </div>`}).join("");return`
    <section class="grupo ${ia?"detem":""}">
      <h2>${ba(L)} <span class="contador">${_}/${F}</span>
        ${ia?'<span class="selo">iniciativa</span>':""}</h2>
      ${ra||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},Z=`
  <div class="painel${G?" lista-colapsada":""}">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados (proto rolador)</span><span class="estado-combate">${B}</span></span><button class="controle icone fechar" id="fechar" title="Fechar o painel" aria-label="Fechar o painel">✕</button></div>
      ${pa}
      ${V?`<div class="mensagem">${g(V)}</div>`:""}
    </header>
    <button class="divisor-lista" id="alternar-lista" aria-expanded="${!G}"
      title="${G?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo"}">
      <span class="divisor-linha"></span><span class="divisor-seta">${G?"▸":"▾"}</span><span class="divisor-linha"></span>
    </button>
    <main class="lista-combate" ${G?"hidden":""}>
      ${D.participantes.length===0?`
        <p class="vazio grande">${r?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${O("aliados")}
      ${O("ameacas")}
      <details class="opcoes" ${qa?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <p>Contadores (depuração): ${g(ne())}</p>
        <p>Recursos no token: selecionar abre PV acima, PM abaixo e PA/PAr à
        direita — clique no número, digite <strong>-3</strong> e Enter. Dono do
        token é quem detém a ficha. Ao passar/perder o turno, o fôlego de
        combate recupera PA/PAr cheios de quem agiu.</p>
        ${r?`
        <div class="opcoes-botoes">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>`:"<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>"}
      </details>
    </main>
  </div>`;if(Z!==na){na=Z,ua("iniciativa").innerHTML=Z;const L=document.querySelector(".lista-combate");L&&L.scrollTop===0&&(L.scrollTop=o);const _=async(c,b)=>{c&&await gt(c),V=c?"":b,N()},F=async(c,b)=>_(await Na(c),b);X.querySelectorAll("[data-detentor]").forEach(c=>c.addEventListener("click",()=>{Xa=c.dataset.detentor,N()})),(x=document.getElementById("iniciar"))==null||x.addEventListener("click",()=>F(c=>he(c,Xa),"Não dá para iniciar: o grupo escolhido está vazio.")),(C=document.getElementById("preparar"))==null||C.addEventListener("click",async()=>{const c=await Ae().catch(()=>null);if(c){const b=c.participantes.filter(y=>y.grupo==="aliados").length;V=`Preparado: ${b} Aliado(s), ${c.participantes.length-b} Ameaça(s), todos com recursos.`,N()}else V="Nada para preparar (sem tokens Character novos na cena).",N()}),(m=document.getElementById("reiniciar"))==null||m.addEventListener("click",()=>F(ge,"Nada para reiniciar.")),(I=document.getElementById("encerrar"))==null||I.addEventListener("click",()=>F(Ee,"Combate já encerrado.")),(S=document.getElementById("voltar-turno"))==null||S.addEventListener("click",async()=>_(await ke(),"Nada para voltar.")),(K=document.getElementById("fechar"))==null||K.addEventListener("click",async()=>{await w.broadcast.sendMessage(Ta,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const ia=c=>async()=>{const b=await _a(),y=ut(b,await w.player.getSelection().catch(()=>{}));if(!y){V="Selecione um token com chevron primeiro.",N();return}const M=(await fa()).get(y);if(!va(aa(M),await $a())){V="Só o dono do token ou o mestre conclui este turno.",N();return}_(await xe(y,c,(M==null?void 0:M.name)||"Token"),"Este turno já foi concluído.")};(P=document.getElementById("passar-iniciativa"))==null||P.addEventListener("click",ia("passar")),(W=document.getElementById("perder-iniciativa"))==null||W.addEventListener("click",ia("perder")),X.querySelectorAll("[data-mover]").forEach(c=>c.addEventListener("click",async b=>{b.stopPropagation();const[y,M]=c.dataset.mover.split(":"),R=(await fa()).get(y);if(!va(aa(R),await $a())){V="Só o dono do token ou o mestre move este token.",N();return}F(U=>Pe(U,y,M),"Token já está nesse grupo.")})),X.querySelectorAll("[data-remover]").forEach(c=>c.addEventListener("click",async b=>{b.stopPropagation();const y=c.dataset.remover,M=(await fa()).get(y);if(!va(aa(M),await $a())){V="Só o dono do token ou o mestre remove este token.",N();return}F(R=>ye(R,[y]),"Token já saiu da iniciativa.")})),X.querySelectorAll(".linha-participante").forEach(c=>c.addEventListener("click",async()=>{const b=c.dataset.token;await w.player.select([b],!0).catch(()=>{});const y=await _a(),M=Lt(y,b),R=(await fa()).get(b);M&&M.grupo===y.detentor&&!M.agiu&&va(aa(R),await $a())&&await Na(U=>de(U,b)),N()})),(ta=document.getElementById("alternar-lista"))==null||ta.addEventListener("click",()=>{G=!G;const c=document.querySelector(".lista-combate"),b=document.getElementById("alternar-lista"),y=document.querySelector(".painel");if(c&&(c.hidden=G),y==null||y.classList.toggle("lista-colapsada",G),b){b.setAttribute("aria-expanded",String(!G)),b.title=G?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo";const M=b.querySelector(".divisor-seta");M&&(M.textContent=G?"▸":"▾")}na=re(na,G),ya=0,la()});const ra=async(c,b)=>{V=await Mt(c,b,await $a()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",N()};X.querySelectorAll(".recursos-linha").forEach(c=>c.addEventListener("click",b=>b.stopPropagation())),X.querySelectorAll("[data-recurso-passo]").forEach(c=>c.addEventListener("click",b=>{b.stopPropagation();const[y,M,R]=c.dataset.recursoPasso.split(":");ra(y,U=>Ct(U,M,Number(R)))})),X.querySelectorAll("[data-recurso-pip]").forEach(c=>c.addEventListener("click",b=>{b.stopPropagation();const[y,M,R]=c.dataset.recursoPip.split(":");ra(y,U=>qt(U,M,Number(R)))})),X.querySelectorAll("[data-recurso-valor]").forEach(c=>{let b=!1;const y=()=>{ga=!0,document.activeElement!==c&&c.focus({preventScroll:!0}),c.select()};c.addEventListener("pointerdown",R=>{c.disabled||(R.preventDefault(),R.stopPropagation(),y())}),c.addEventListener("click",R=>{R.stopPropagation(),c.disabled||y()}),c.addEventListener("focus",()=>{ga=!0,c.select()});const M=async()=>{if(b)return;const[R,U]=c.dataset.recursoValor.split(":");b=!0,ga=!1;const ma=c.value;c.blur(),await ra(R,Da=>kt(Da,U,ma)??Da)};c.addEventListener("keydown",R=>{R.key==="Enter"&&(R.preventDefault(),M()),R.key==="Escape"&&(b=!0,ga=!1,c.blur(),N())}),c.addEventListener("blur",()=>{b||M()})}),(oa=document.querySelector(".opcoes"))==null||oa.addEventListener("toggle",c=>{qa=c.target.open,Ge(qa)}),(t=document.getElementById("ativar"))==null||t.addEventListener("click",async()=>{const c=await w.player.getSelection();if(!(c!=null&&c.length)){V="Selecione um token primeiro.",N();return}await w.scene.items.updateItems(c,b=>{for(const y of b)y.layer==="CHARACTER"&&!y.metadata[Fa]&&(y.metadata[Fa]={...yt})}),V="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",N()}),(i=document.getElementById("remover-recursos"))==null||i.addEventListener("click",async()=>{const c=await w.player.getSelection();if(!(c!=null&&c.length)){V="Selecione um token primeiro.",N();return}await w.scene.items.updateItems(c,b=>{for(const y of b)delete y.metadata[Fa]}),V="Recursos removidos do token.",N()})}}H==="ficha"&&Ze(n,d,u,l),H==="bastidores"&&Xt(n,d,s,l),H==="dados"&&wa(),(a[0]!==na||a[1]!==da||a[2]!==Ma||a[3]!==Ha||H!==$t)&&($t=H,la())}let at=0,tt=null;async function oo(){var e,a;if(!(Pt(ga,(e=document.activeElement)==null?void 0:e.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))))try{await Promise.race([ie("desenhos-painel",eo),new Promise((o,s)=>setTimeout(()=>s(new Error("leitura demorou")),3e3))]),at=0}catch(o){console.error("Degraus: painel não desenhou, tentará de novo",o),at<10&&tt===null&&(at+=1,tt=setTimeout(()=>{tt=null,N()},600))}}const so=oe(oo,50);function N(e=!0){var a,o;Pt(ga,(a=document.activeElement)==null?void 0:a.tagName)&&((o=document.activeElement)!=null&&o.classList.contains("mini-valor"))||so(e)}w.onReady(()=>{Wt();let e={semHistorico:""};w.scene.onMetadataChange(n=>{const d=n,u=dt(d,lt),l=dt(d,lt,{incluirHistorico:!1}),$=l!==e.semHistorico;e={comHistorico:u,semHistorico:l},$&&N(!1)});let a="";w.scene.items.onChange(n=>{Zt("eventos-itens");const d=ae("impressao-itens",()=>ft.impressao(n,Kt,{tokenFichaId:H==="ficha"?Y:null}));d!==a&&(a=d,N(!1))});let o="";w.player.onChange(n=>{xa={id:n.id,papel:n.role};const d=te(n);d!==o&&(o=d,N(!1))});let s="";w.party.onChange(n=>{ka=n.map(u=>({id:u.id,name:u.name,role:u.role}));const d=ee(n);d!==s&&(s=d,N(!1))}),w.scene.onReadyChange(n=>{n&&(ft.limpar(),N())}),N()});
