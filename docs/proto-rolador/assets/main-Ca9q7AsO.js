import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as N,b as wt,c as ot,d as ya,a as Va,C as Ot}from"./constantes-CkS56ALk.js";import{e as jt,h as st,c as zt,a as Vt,j as Gt,k as Ht,l as Bt,d as Ft,b as _t,t as Ut,s as Jt,n as Yt}from"./contadores-Fx8oZPiS.js";import{g as bt,P as ft,p as $t,h as ht,f as gt,i as Et,j as Pt}from"./recursos-DCKTaCog.js";import{h as it,p as ia,a as na,o as At,s as Xt,r as Kt,t as Qt,q as Wt,u as Zt,v as ae,w as te,R as nt,x as ee,m as yt,y as oe,z as se,A as ie,B as ne,c as re}from"./iniciativa-Ba8a0CKu.js";import{l as Ga,h as ra,d as U,p as ce,v as le,q as ca,a as Da,r as Za,c as de,i as kt,j as ka,k as wa,R as ga,A as xa,m as xt,o as ue,s as Ct,O as at,P as tt,K as rt,u as Ha,w as pe,x as me,y as ve,z as ct,B as lt,C as St,D as be,E as fe,F as $e,G as Ba,H as he,b as Fa,I as ge,J as Ee,L as Pe}from"./combate-uvOCo5DN.js";import{C as Ae,a as qt,b as ye,c as ke,p as xe,d as Ce,s as Se,e as qe,r as Me,f as Le,h as Ne,E as Te}from"./rolador-B4nis2XK.js";const G=document.getElementById("app"),dt=Ft();document.body.classList.add("painel-iniciativa");const Ca=new URLSearchParams(location.search);let O=["ficha","iniciativa","bastidores","dados"].includes(Ca.get("guia"))?Ca.get("guia"):"iniciativa",V=Ca.get("token")||null,Ea=Ca.get("opcoes")==="1",w=Ca.get("colapsado")==="1";const Ie=!1;G.innerHTML=`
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
</div>`;const ta=e=>document.getElementById(`guia-${e}`);function et(){G.querySelectorAll("[data-guia]").forEach(e=>{const a=e.dataset.guia===O;e.classList.toggle("ativa",a),e.setAttribute("aria-selected",String(a))}),["ficha","iniciativa","bastidores","dados"].forEach(e=>{ta(e).hidden=e!==O})}G.querySelectorAll("[data-guia]").forEach(e=>e.addEventListener("click",()=>{O!==e.dataset.guia&&(O=e.dataset.guia,et(),pa=0,S())}));et();let _a="aliados",pa=0,ut=null;function ma(e=!1){requestAnimationFrame(()=>{const a=document.querySelector(".painel-shell");if(!a)return;const i=ta(O),o=i.querySelector(".painel"),n=i.querySelector(".lista-combate"),p=[a,i,o,n].map(u=>u?{height:u.style.height,flex:u.style.flex,overflowY:u.style.overflowY}:null),d=i.scrollTop,l=(n==null?void 0:n.scrollTop)??0;a.style.height="auto",i.style.height="auto",i.style.flex="0 0 auto",i.style.overflowY="visible",o&&(o.style.height="auto"),n&&(n.style.flex="0 0 auto",n.style.overflowY="visible");const $=Math.ceil(a.offsetHeight)+12;[a,i,o,n].forEach((u,P)=>{const A=p[P];u&&A&&(u.style.height=A.height,u.style.flex=A.flex,u.style.overflowY=A.overflowY)}),i.scrollTop=d,n&&(n.scrollTop=l),e&&n&&(n.scrollTop=n.scrollHeight),!(Math.abs($-pa)<=2)&&(pa=$,N.broadcast.sendMessage(ya,{tipo:"painel-altura",altura:$,guia:O,token:V,colapsado:w,opcoes:Ea,log:Ie},{destination:"LOCAL"}).catch(()=>{}))})}let D="",pt=0,Q="";function Re(e){Q=Yt(Q,Ea),pa=0,ma(e)}let da=!1,Ua=-1,Ja=null;async function mt(e){if(!Kt(e.revisao,Ua))return;Ua=Math.max(Ua,e.revisao);const a=Qt(e);a!==Ja&&(Ja=a,await N.action.setBadgeText(a).catch(()=>{Ja=null}))}function h(e){return e.replace(/[&<>\"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a])}function Mt(e,a){var o;const i=e&&e.type==="IMAGE"?(o=e.image)==null?void 0:o.url:void 0;return i?`<img class="retrato" src="${h(i)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${h((a||"?").slice(0,1).toUpperCase())}</span>`}function De(e,a,i){const o=i?"":"disabled",n=(d,l,$,u)=>`
    <span class="mini-recurso" title="${u} ${l}/${$}">
      <span class="mini-rotulo">${u}</span>
      <button class="mini-passo" data-recurso-passo="${e}:${d}:-1" ${o}
        aria-label="tirar 1 de ${u}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${d}"
        style="width:${Math.round(gt(l,$)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${e}:${d}"
          value="${l}/${$}" ${o} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${u} ${l} de ${$}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${e}:${d}:1" ${o}
        aria-label="somar 1 de ${u}">+</button>
    </span>`,p=(d,l,$,u)=>`<span class="mini-pips" title="${u} ${l}/${$}">
      <span class="mini-rotulo">${u}</span>${Array.from({length:Math.min($,6)},(P,A)=>`<button class="mini-pip ${d} ${A<l?"aceso":""}"
          data-recurso-pip="${e}:${d}:${A}" ${o}
          aria-label="${u} ${A+1} de ${$}${A<l?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${n("pv",a.pv,a.pvMax,"PV")}${n("pm",a.pm,a.pmMax,"PM")}
    <span class="linha-pips">${p("pa",a.pa,a.paMax,"PA")}${p("par",a.par,a.parMax,"PAr")}</span>
  </span>`}let fa="jogo",j="",Ya="",we=0,aa=Se(),la=0,Pa="",H=!1,Oa="",Ta=null,$a=null,ha=null;async function Oe(){return $a||($a=(await N.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role})),$a)}async function je(){return ha||(ha=await ca(),ha)}function Qa(){return Ta||(N.player.getName().then(e=>{e&&(Ta=e)}).catch(()=>{}),"Jogador")}let Ia=null,Sa="",Aa="",Wa=!1,Na=null,b=null;const ze=e=>({tokenId:e,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",origem:at[0],origemCustom:"",profissao:tt[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let C=null;const ua=(e,a)=>e==="Personalizada…"?a.trim():e,Lt=e=>["ancestralidade","origem","profissao"].every(a=>ua(e[a],e[`${a}Custom`])!=="");function Nt(e,a){return[...e.values()].filter(i=>i.layer==="CHARACTER").filter(i=>wa(i,U(i),a)).sort((i,o)=>(i.name||"").localeCompare(o.name||"","pt-BR"))}function Ve(e,a){var o;const i=e.type==="IMAGE"?(o=e.image)==null?void 0:o.url:void 0;return i?`<img class="ficha-token" src="${h(i)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${h(a.slice(0,1).toUpperCase())}</span>`}function Ra(e,a,i,o,n){return`<label class="ficha-rotulo">${a}</label>
  <select class="ficha-campo" data-identidade="${e}">
    ${[...i,"Personalizada…"].map(p=>`<option ${p===o?"selected":""}>${h(p)}</option>`).join("")}
  </select>
  ${o==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${e}"
        placeholder="Escreva a sua opção" value="${h(n)}" />`:""}`}function Ge(e){(!b||b.tokenId!==e.id)&&(b=ze(e.id));const a=b,i=a.tipo==="ameaca"&&a.nivel>1?5:4,o=`<div class="criacao-passos">${Array.from({length:i},(u,P)=>`<i class="${P<a.passo?"on":""}"></i>`).join("")}</div>`;let n="";if(a.passo===1)n=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${h(e.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      <button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>
    </div>
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(u=>`<button data-criacao-categoria="${u}"
        class="${a.categoria===u?"sel":""}">${ga[u]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)n=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${Ra("ancestralidade","Ancestralidade",Ct,a.ancestralidade,a.ancestralidadeCustom)}
    ${Ra("origem","Origem",at,a.origem,a.origemCustom)}
    ${Ra("profissao","Profissão",tt,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${rt.map((u,P)=>`<option value="${P}" ${a.kit===P?"selected":""}>${h(u.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const u=ua(a.ancestralidade,a.ancestralidadeCustom),P=pe[u],A=2-Ha(a.atributos);n=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${P?`; ${P} é o restrito de ${h(u)} e não recebe o ponto de ancestralidade`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${A}</strong></p>
    <div class="ficha-atributos">${xa.map(x=>`
      <div class="ficha-atributo"><span>${x}${x===P?" · restrito":""}</span>
      <b>${a.atributos[x]>0?"+":""}${a.atributos[x]}</b>
      <small>CD ${xt(a.atributos[x])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${x}" ${me(a.atributos,x)?"":"disabled"}>−</button>
        <button data-atributo-mais="${x}" ${ve(a.atributos,x,u)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&i===5){const P=ct(a)-a.pontosPv-a.pontosPm,A=lt(a.nivel),x=Ha(a.atributosPares);n=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${ga[a.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${P} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${P<=0?"disabled":""}>PV + (${a.pontosPv})</button>
        <button data-evolucao-pm ${P<=0?"disabled":""}>PM + (${a.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
        <button data-evolucao-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${A-x} restantes</span></div>
      <div class="escolha-4">${xa.map(m=>{const q=a.atributos[m]+a.atributosPares[m];return`<button data-evolucao-atributo="${m}"
          ${x>=A||q>=4?"disabled":""}>${m} + (${q>0?"+":""}${q})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const u=It(a),P=St(u,Tt(a),null);n=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${ga[a.categoria]}`}
    · ${h(u.ancestralidade)} · ${h(u.origem)} · ${h(u.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${P.pvMax}</b></div>
      <div>PM<b>${P.pmMax}</b></div><div>PA<b>${P.paMax}</b></div>
      <div>PAr<b>${P.parMax}</b></div>
    </div>
    <p class="ficha-dica">${be(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${h(rt[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const p=Lt(a),d=fe(a.atributos,ua(a.ancestralidade,a.ancestralidadeCustom)),l=i<5||a.pontosPv+a.pontosPm===ct(a)&&Ha(a.atributosPares)===lt(a.nivel),$=a.passo===1?!0:a.passo===2?p:a.passo===3?d:l;return`${o}${n}
  ${j?`<div class="mensagem">${h(j)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<i?`<button class="controle principal" data-criacao-avancar ${$?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${$?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Tt(e){return{pv:e.atributosPares.FOR+e.atributosPares.DES,pm:e.atributosPares.INT+e.atributosPares.VON}}function It(e){const a={...e.atributos};for(const i of xa)a[i]+=e.atributosPares[i];return{tipo:e.tipo,categoria:e.tipo==="ameaca"?e.categoria:null,nivel:e.tipo==="jogador"?1:e.nivel,ancestralidade:ua(e.ancestralidade,e.ancestralidadeCustom),origem:ua(e.origem,e.origemCustom),profissao:ua(e.profissao,e.profissaoCustom),atributos:a,pontosPv:e.pontosPv,pontosPm:e.pontosPm,kit:e.tipo==="jogador"?e.kit:null}}function He(e,a,i){const o=i?"":"disabled",n=(d,l,$,u)=>`
    <span class="mini-recurso" title="${u} ${l}/${$}">
      <span class="mini-rotulo">${u}</span>
      <button class="mini-passo" data-ficha-passo="${e}:${d}:-1" ${o}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${d}"
        style="width:${Math.round(gt(l,$)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${e}:${d}"
          value="${l}/${$}" ${o} autocomplete="off" spellcheck="false"
          aria-label="${u} ${l} de ${$}" /></span>
      <button class="mini-passo" data-ficha-passo="${e}:${d}:1" ${o}>+</button>
    </span>`,p=(d,l,$,u)=>`<span class="mini-pips" title="${u} ${l}/${$}">
      <span class="mini-rotulo">${u}</span>${$===0?`<span class="ficha-dica">sem ${u}</span>`:Array.from({length:Math.min($,6)},(P,A)=>`<button class="mini-pip ${d} ${A<l?"aceso":""}"
            data-ficha-pip="${e}:${d}:${A}" ${o}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${n("pv",a.pv,a.pvMax,"PV")}${n("pm",a.pm,a.pmMax,"PM")}
    <span class="linha-pips">${p("pa",a.pa,a.paMax,"PA")}${p("par",a.par,a.parMax,"PAr")}</span>
  </div>`}function Be(e,a){const i=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${i} aria-label="Acrescentar talento">+</button></div>`+e.talentos.map((o,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${n}" value="${h(o.nome)}"
        placeholder="Nome do talento" ${i} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${n}"
          ${o.nome.trim()||o.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${n}" ${n===0||!a?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${n}" ${n===e.talentos.length-1||!a?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${n}" ${i} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${n}"
      placeholder="Texto editável do talento" ${i}>${h(o.texto)}</textarea>
  </div>`).join("")}function Fe(e,a){const i=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${i} aria-label="Acrescentar equipamento">+</button></div>`+e.equipamentos.map((o,n)=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${n}" value="${h(o.nome)}" ${i} />
    <button class="iconbtn" data-equip-excluir="${n}" ${i} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${n}"
    placeholder="Descrição do equipamento" ${i}>${h(o.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+Ee.map(({categoria:o,condicao:n})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${o}</b><small>${n}</small></div>
    <select data-riqueza="${o}" ${i}>${Pe.map(p=>`<option ${e.riquezas[o]===p?"selected":""}>${p}</option>`).join("")}
    </select></div>`).join("")}function _e(e,a){const i=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${i} aria-label="Acrescentar nota">+</button></div>`+(e.notas.length?e.notas.map((o,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${n}" value="${h(o.titulo)}"
        placeholder="Título da nota" ${i} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${n}" ${n===0||!a?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${n}" ${n===e.notas.length-1||!a?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${n}" ${i} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${n}"
      placeholder="Texto da nota" ${i}>${h(o.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function Ue(e,a){(!C||C.tokenId!==e.id)&&(C={tokenId:e.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const i=C,o=a.nivel+1,n=$e(a),p=2-i.pontosPv-i.pontosPm,d=p===0&&(!n||i.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${o}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${a.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${p} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${p<=0?"disabled":""}>PV + (${i.pontosPv})</button>
      <button data-subida-pm ${p<=0?"disabled":""}>PM + (${i.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${i.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${i.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${n?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${xa.map(l=>`<button data-subida-atributo="${l}" class="${i.atributo===l?"sel":""}"
        ${a.atributos[l]>=4?"disabled":""}>${l} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      value="${h(i.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      placeholder="Texto editável">${h(i.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${d?"":"disabled"}>Aplicar N ${o}</button></div>
  </div>`}function Je(e,a,i,o=[]){var x;const n=ta("ficha"),p=document.activeElement;if(!Wa&&p&&n.contains(p)&&["INPUT","TEXTAREA","SELECT"].includes(p.tagName))return;Wa=!1;const d=Nt(e,a);(!V||!d.some(m=>m.id===V))&&(V=(i??[]).find(q=>d.some(y=>y.id===q))??((x=d[0])==null?void 0:x.id)??null);const l=V?e.get(V):void 0,$=d.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${d.map(m=>`<option value="${m.id}"
        ${m.id===V?"selected":""}>${h(m.name||"Token")}</option>`).join("")}
    </select>`:"";let u;if(!l)u=`<p class="vazio grande">Nenhum token acessível na cena.
      ${a.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const m=ka(l);if(!m)u=Ge(l);else{const q=Za(l)??{...ft},y=$t(q,a)||wa(l,q.donoId,a),B=fa==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${m.exaustao}</span></div></div>
          ${Be(m,y)}`:fa==="personagem"?(a.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${q.donoId?"":"selected"}>Mestre</option>
            ${o.filter(g=>g.role!=="GM").map(g=>`<option value="${g.id}" ${q.donoId===g.id?"selected":""}>${h(g.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(g=>{const F=g==="ancestralidade"?Ct:g==="origem"?at:tt,J=m[g],t=Ia===g||!F.includes(J),s=g==="ancestralidade"?"Ancestralidade":g==="origem"?"Origem":"Profissão";return Ra(`ficha-${g}`,s,F,t?"Personalizada…":J,t?J:"")+`<textarea class="ficha-campo rp" data-rp="${g}"
              placeholder="RP — como ${s.toLowerCase()} aparece no personagem"
              ${y?"":"disabled"}>${h(m.rp[g])}</textarea>`}).join(""):fa==="itens"?Fe(m,y):_e(m,y);u=`
      <div class="ficha-cabecalho">
        ${Ve(l,l.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${h(l.name||"")}"
            ${y?"":"disabled"} aria-label="Nome" />
          <span class="sub">${h(m.ancestralidade)} · ${h(m.origem)} · ${h(m.profissao)}</span>
          <span class="sub">${m.tipo==="jogador"?"Jogador":`Ameaça · ${ga[m.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${m.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${y?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${m.xp}/10</span>
            <button data-xp-mais ${y?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${He(l.id,q,y)}
      <div class="ficha-atributos">${xa.map(g=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${g}" ${y?"":"disabled"}
          title="Rolar ${g} (abre o popup de rolagem, padrão ${Ae})"
          aria-label="Rolar ${g} ${m.atributos[g]>0?"+":""}${m.atributos[g]} ">
        <span>${g} 🎲</span>
        <b>${m.atributos[g]>0?"+":""}${m.atributos[g]}</b>
        <small>CD ${xt(m.atributos[g])}</small></button>`).join("")}
      </div>
      <button class="controle" data-teste-rolar ${y?"":"disabled"}
        title="Teste sem atributo definido: o popup pergunta o atributo e a CD">🎲 Teste</button>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${m.exaustao>0?`−${m.exaustao} degrau${m.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${y?"":"disabled"}>−</button>
          <b>${m.exaustao}</b>
          <button data-exaustao-mais ${y?"":"disabled"}>+</button>
        </span></div>
      ${ue(m)&&y?Ue(l,m):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([g,F])=>`<button data-subguia="${g}" class="${fa===g?"on":""}">${F}</button>`).join("")}
      </div>
      ${B}`}}const P=`<div class="ficha">${$}${u}
    ${j&&l&&ka(l)?`<div class="mensagem">${h(j)}</div>`:""}</div>`;if(P===Sa)return;Sa=P;const A=n.scrollTop;n.innerHTML=P,n.scrollTop=A,Ye(e,a)}function k(e=!1){Sa="",e&&(Wa=!0),S()}function Ye(e,a){var m,q,y,B,g,F,J;const i=ta("ficha"),o=(t,s)=>i.querySelectorAll(t).forEach(r=>r.addEventListener("click",()=>s(r))),n=V?e.get(V):void 0;if((m=i.querySelector("#ficha-token"))==null||m.addEventListener("change",t=>{V=t.target.value,b=null,C=null,j="",k(!0)}),!n)return;const p=n.id,d=n,l=async(t,s="Só o dono do token ou o mestre edita esta ficha.")=>{j=await Ba(p,(f,I)=>f?t(f,I):null,a).catch(()=>!1)?"":s,k()},$=async t=>{j=await kt(p,t,a).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",k()};o("[data-criacao-tipo]",t=>{b&&(b.tipo=t.dataset.criacaoTipo,b.tipo==="jogador"&&(b.nivel=1),k())}),o("[data-criacao-categoria]",t=>{b&&(b.categoria=t.dataset.criacaoCategoria),k()}),(q=i.querySelector("#criacao-nivel"))==null||q.addEventListener("change",t=>{b&&(b.nivel=Math.max(1,Math.min(12,Math.round(Number(t.target.value))||1))),k()}),i.querySelectorAll("[data-identidade]").forEach(t=>t.addEventListener("change",()=>{const s=t.dataset.identidade;if(s.startsWith("ficha-")){const r=s.slice(6);t.value!=="Personalizada…"?(Ia=null,l(f=>({ficha:{...f,[r]:t.value}}))):(Ia=r,Na=s,k(!0));return}b&&(b[s]=t.value,t.value==="Personalizada…"&&(Na=s),k(!0))})),i.querySelectorAll("[data-identidade-custom]").forEach(t=>{Na===t.dataset.identidadeCustom&&(Na=null,t.focus(),t.select()),t.addEventListener("input",()=>{const s=t.dataset.identidadeCustom;if(s.startsWith("ficha-")||!b)return;b[`${s}Custom`]=t.value;const r=i.querySelector("[data-criacao-avancar]");r&&(r.disabled=!Lt(b))}),t.addEventListener("change",()=>{const s=t.dataset.identidadeCustom;if(s.startsWith("ficha-")){const r=s.slice(6);t.value.trim()&&(Ia=null,l(f=>({ficha:{...f,[r]:t.value.trim()}})));return}b&&(b[`${s}Custom`]=t.value)})}),(y=i.querySelector("#criacao-kit"))==null||y.addEventListener("change",t=>{b&&(b.kit=Number(t.target.value))}),o("[data-atributo-mais]",t=>{b&&(b.atributos[t.dataset.atributoMais]+=1),k()}),o("[data-atributo-menos]",t=>{b&&(b.atributos[t.dataset.atributoMenos]-=1),k()}),o("[data-evolucao-pv]",()=>{b&&(b.pontosPv+=1),k()}),o("[data-evolucao-pm]",()=>{b&&(b.pontosPm+=1),k()}),o("[data-evolucao-pv-menos]",()=>{b&&(b.pontosPv-=1),k()}),o("[data-evolucao-pm-menos]",()=>{b&&(b.pontosPm-=1),k()}),o("[data-evolucao-atributo]",t=>{b&&(b.atributosPares[t.dataset.evolucaoAtributo]+=1),k()}),o("[data-evolucao-refazer]",()=>{b&&(b.pontosPv=0,b.pontosPm=0,b.atributosPares={FOR:0,DES:0,INT:0,VON:0}),k()}),o("[data-criacao-voltar]",()=>{b&&(b.passo-=1),k()}),o("[data-criacao-avancar]",()=>{b&&(b.passo+=1),j="",k()}),o("[data-criacao-criar]",async()=>{if(!b)return;const t=b,s=It(t),r=await Ba(p,(f,I)=>{if(f)return null;const R=I.donoId??(a.papel==="PLAYER"?a.id:null);return{ficha:he(s),recursos:St(s,Tt(t),R)}},a).catch(()=>!1);j=r?"":"Não deu para criar: a ficha já existe ou sem permissão.",r&&(b=null),k()}),o("[data-subguia]",t=>{fa=t.dataset.subguia,k()}),(B=i.querySelector("#ficha-dono"))==null||B.addEventListener("change",t=>{const s=t.target.value||null;l((r,f)=>({ficha:r,recursos:{...f,donoId:s}}))}),(g=i.querySelector("#ficha-nome"))==null||g.addEventListener("change",t=>{const s=t.target.value;l(r=>({ficha:r,nome:s}))}),o("[data-xp-mais]",()=>l(t=>({ficha:{...t,xp:t.xp+1}}))),o("[data-xp-menos]",()=>l(t=>({ficha:{...t,xp:Math.max(0,t.xp-1)}}))),o("[data-exaustao-mais]",()=>l(t=>({ficha:{...t,exaustao:t.exaustao+1}}))),o("[data-exaustao-menos]",()=>l(t=>({ficha:{...t,exaustao:Math.max(0,t.exaustao-1)}}))),o("[data-ficha-passo]",t=>{const[,s,r]=t.dataset.fichaPasso.split(":");$(f=>Et(f,s,Number(r)))}),o("[data-ficha-pip]",t=>{const[,s,r]=t.dataset.fichaPip.split(":");$(f=>Pt(f,s,Number(r)))}),i.querySelectorAll("[data-ficha-valor]").forEach(t=>{let s=!1;const r=()=>{if(s)return;s=!0;const[,f]=t.dataset.fichaValor.split(":"),I=t.value;t.blur(),$(R=>ht(R,f,I)??R)};t.addEventListener("keydown",f=>{f.key==="Enter"&&(f.preventDefault(),r()),f.key==="Escape"&&(s=!0,t.blur(),k())}),t.addEventListener("blur",r)}),o("[data-talento-mostrar]",async t=>{var ba,oa;const s=Number(t.dataset.talentoMostrar),f=(await ra()).get(p),I=ka(f),R=I==null?void 0:I.talentos[s];if(!f||!I||!R)return;if(!wa(f,U(f),a)){j="Você não acessa esta ficha.",k();return}const X=(ba=i.querySelector(`[data-talento-nome="${s}"]`))==null?void 0:ba.value,ea=(oa=i.querySelector(`[data-talento-texto="${s}"]`))==null?void 0:oa.value,ja=(X??R.nome).trim(),va=ea??R.texto,Ma=ja||"Talento";await N.broadcast.sendMessage(ya,{tipo:"talento-balao",tokenId:p,titulo:Ma,texto:va},{destination:"LOCAL"}).catch(()=>{});const K=!f.visible||I.tipo==="ameaca",za=`${f.name||"Token"} mostrou o talento “${Ma}”${va.trim()?`: ${va.trim()}`:""}`;await Da(M=>yt(M,za,K)).catch(()=>null)});const u=t=>l(s=>({ficha:{...s,talentos:t([...s.talentos])}}));o("[data-talento-mais]",()=>u(t=>[...t,{id:Fa("talento"),nome:"",texto:""}])),o("[data-talento-excluir]",t=>u(s=>s.filter((r,f)=>f!==Number(t.dataset.talentoExcluir)))),o("[data-talento-cima]",t=>u(s=>{const r=Number(t.dataset.talentoCima);return[s[r-1],s[r]]=[s[r],s[r-1]],s})),o("[data-talento-baixo]",t=>u(s=>{const r=Number(t.dataset.talentoBaixo);return[s[r+1],s[r]]=[s[r],s[r+1]],s}));const P=t=>{var I,R;const s=i.querySelector(`[data-talento-mostrar="${t}"]`);if(!s)return;const r=((I=i.querySelector(`[data-talento-nome="${t}"]`))==null?void 0:I.value)??"",f=((R=i.querySelector(`[data-talento-texto="${t}"]`))==null?void 0:R.value)??"";s.disabled=!(r.trim()||f.trim())};i.querySelectorAll("[data-talento-nome]").forEach(t=>{t.addEventListener("input",()=>P(Number(t.dataset.talentoNome))),t.addEventListener("change",()=>u(s=>{const r=Number(t.dataset.talentoNome);return s[r]={...s[r],nome:t.value},s}))}),i.querySelectorAll("[data-talento-texto]").forEach(t=>{t.addEventListener("input",()=>P(Number(t.dataset.talentoTexto))),t.addEventListener("change",()=>u(s=>{const r=Number(t.dataset.talentoTexto);return s[r]={...s[r],texto:t.value},s}))}),i.querySelectorAll("[data-rp]").forEach(t=>t.addEventListener("change",()=>l(s=>({ficha:{...s,rp:{...s.rp,[t.dataset.rp]:t.value}}})))),o("[data-equip-mais]",()=>l(t=>({ficha:{...t,equipamentos:[...t.equipamentos,{id:Fa("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),o("[data-equip-excluir]",t=>l(s=>({ficha:{...s,equipamentos:s.equipamentos.filter((r,f)=>f!==Number(t.dataset.equipExcluir))}}))),i.querySelectorAll("[data-equip-nome]").forEach(t=>t.addEventListener("change",()=>l(s=>{const r=[...s.equipamentos],f=Number(t.dataset.equipNome);return r[f]={...r[f],nome:t.value},{ficha:{...s,equipamentos:r}}}))),i.querySelectorAll("[data-equip-descricao]").forEach(t=>t.addEventListener("change",()=>l(s=>{const r=[...s.equipamentos],f=Number(t.dataset.equipDescricao);return r[f]={...r[f],descricao:t.value},{ficha:{...s,equipamentos:r}}}))),i.querySelectorAll("[data-riqueza]").forEach(t=>t.addEventListener("change",()=>l(s=>({ficha:{...s,riquezas:{...s.riquezas,[Number(t.dataset.riqueza)]:t.value}}}))));const A=t=>l(s=>({ficha:{...s,notas:t([...s.notas])}}));o("[data-nota-mais]",()=>A(t=>[...t,{id:Fa("nota"),titulo:"",texto:""}])),o("[data-nota-excluir]",t=>A(s=>s.filter((r,f)=>f!==Number(t.dataset.notaExcluir)))),o("[data-nota-cima]",t=>A(s=>{const r=Number(t.dataset.notaCima);return[s[r-1],s[r]]=[s[r],s[r-1]],s})),o("[data-nota-baixo]",t=>A(s=>{const r=Number(t.dataset.notaBaixo);return[s[r+1],s[r]]=[s[r],s[r+1]],s})),i.querySelectorAll("[data-nota-titulo]").forEach(t=>t.addEventListener("change",()=>A(s=>{const r=Number(t.dataset.notaTitulo);return s[r]={...s[r],titulo:t.value},s}))),i.querySelectorAll("[data-nota-texto]").forEach(t=>t.addEventListener("change",()=>A(s=>{const r=Number(t.dataset.notaTexto);return s[r]={...s[r],texto:t.value},s})));const x=t=>{const s=ka(d);if(s){if(!wa(d,U(d),a)){j="Você não acessa esta ficha.",k(!0);return}Qa(),N.broadcast.sendMessage(ya,{tipo:"abrir-popup-rolagem",tokenId:p,nome:d.name||"Token",atributo:t,atributos:s.atributos,soMestre:!d.visible||s.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};o("[data-atributo-rolar]",t=>x(t.dataset.atributoRolar)),o("[data-teste-rolar]",()=>x(null)),o("[data-subida-pv]",()=>{C&&(C.pontosPv+=1),k()}),o("[data-subida-pm]",()=>{C&&(C.pontosPm+=1),k()}),o("[data-subida-pv-menos]",()=>{C&&(C.pontosPv-=1),k()}),o("[data-subida-pm-menos]",()=>{C&&(C.pontosPm-=1),k()}),o("[data-subida-atributo]",t=>{C&&(C.atributo=t.dataset.subidaAtributo),k()}),(F=i.querySelector("#subida-talento-nome"))==null||F.addEventListener("input",t=>{C&&(C.talentoNome=t.target.value)}),(J=i.querySelector("#subida-talento-texto"))==null||J.addEventListener("input",t=>{C&&(C.talentoTexto=t.target.value)}),o("[data-subida-depois]",()=>{C=null,k()}),o("[data-subida-aplicar]",async()=>{var r,f;if(!C)return;const t=C;t.talentoNome=((r=i.querySelector("#subida-talento-nome"))==null?void 0:r.value)??"",t.talentoTexto=((f=i.querySelector("#subida-talento-texto"))==null?void 0:f.value)??"";const s=await Ba(p,(I,R)=>I?ge(I,R,t):null,a).catch(()=>!1);j=s?"":"Subida recusada: confira pontos e atributo.",s&&(C=null),k()})}function Rt(e,a,i,o){var x;const n=ta("bastidores"),p=Nt(e,a),d=new Map(o.map(m=>[m.id,m.name])),l=p.filter(m=>(m.name||"").toLowerCase().includes(Ya.trim().toLowerCase())).map(m=>{const q=ka(m),y=Za(m),B=At(i,m.id),g=U(m);return`<button class="bastidor-linha" data-bastidor-token="${m.id}">
        ${Mt(m,m.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${h(m.name||"Token")}</span>
          <span class="sub">${q?`${q.tipo==="jogador"?"Jogador":`Ameaça · ${ga[q.categoria??"comum"]}`} · N ${q.nivel}`:"Sem ficha — clique para criar"}
          ${B?` · ${na(B.grupo)}`:""}
          ${g?` · dono: ${h(d.get(g)??"jogador")}`:" · dono: mestre"}
          ${m.visible?"":" · oculto"}</span>
          ${y?`<span class="sub">PV ${y.pv}/${y.pvMax} · PM ${y.pm}/${y.pmMax} · PA ${y.pa}/${y.paMax} · PAr ${y.par}/${y.parMax}</span>`:""}
        </span>
      </button>`}).join(""),$=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      value="${h(Ya)}" autocomplete="off" />
    <p class="ficha-dica">${a.papel==="GM"?`${p.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${l||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if($===Aa)return;Aa=$;const u=document.activeElement,P=n.querySelector("#lista-bastidores");if(u&&n.contains(u)&&u.id==="busca-bastidores"&&P){P.innerHTML=l||'<p class="vazio grande">Nenhum token acessível.</p>',vt(n);return}const A=n.scrollTop;n.innerHTML=$,n.scrollTop=A,(x=n.querySelector("#busca-bastidores"))==null||x.addEventListener("input",m=>{Ya=m.target.value,Aa="",n.querySelector("#lista-bastidores")&&Rt(e,a,i,o)}),vt(n)}function vt(e){e.querySelectorAll("[data-bastidor-token]").forEach(a=>a.addEventListener("click",()=>{V=a.dataset.bastidorToken,b=null,C=null,j="",O="ficha",et(),pa=0,k()}))}function qa(){var p;const e=ta("dados"),a=qt(aa)===0,o=`<div class="guia-dados">
    <span class="seletor-dados">${ye.map(d=>{const l=aa[d]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${d}"
          data-dado-guia="${d}"
          style="background:${ke[d]}"
          ${H?"disabled":""}
          title="d${d}: clique adiciona, clique direito tira"
          aria-label="Adicionar um d${d} ao conjunto">${d}</button>
        ${l>0?`<span class="seletor-selo">${l}</span>
        <button class="seletor-tirar" data-dado-guia-tirar="${d}"
          ${H?"disabled":""}
          aria-label="Tirar um d${d} do conjunto">−</button>`:""}
      </span>`}).join("")}</span>
    <span class="seletor-dica">clique adiciona · clique direito tira</span>
    <span class="dados-modificador">
      <button class="iconbtn" data-modificador="-1"
        ${H?"disabled":""}
        aria-label="Diminuir o modificador">−</button>
      <span>modificador <strong>${la>0?"+":""}${la}</strong></span>
      <button class="iconbtn" data-modificador="1"
        ${H?"disabled":""}
        aria-label="Aumentar o modificador">+</button>
    </span>
    <span class="seletor-previa">Conjunto:
      <strong>${xe(aa,la)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${H||a?"disabled":""}>${H?"Rolando…":"🎲 Rolar"}</button>
    ${Pa?`<p class="rolagem-resultado">${h(Pa)}</p>`:""}
  </div>`;if(o===Oa)return;Oa=o,e.innerHTML=o;const n=(d,l)=>{H||(aa=qe(aa,d,l),qa(),ma())};e.querySelectorAll("[data-dado-guia]").forEach(d=>{const l=Number(d.dataset.dadoGuia);d.addEventListener("click",()=>n(l,1)),d.addEventListener("contextmenu",$=>{$.preventDefault(),n(l,-1)})}),e.querySelectorAll("[data-dado-guia-tirar]").forEach(d=>d.addEventListener("click",()=>n(Number(d.dataset.dadoGuiaTirar),-1))),e.querySelectorAll("[data-modificador]").forEach(d=>d.addEventListener("click",()=>{H||(la=Ce(la,Number(d.dataset.modificador)),qa(),ma())})),(p=e.querySelector("[data-dados-rolar]"))==null||p.addEventListener("click",()=>{Xe()})}async function Xe(){if(!(H||qt(aa)===0)){H=!0,Pa="",qa();try{const e=Me(Le(aa),la),a={id:`rolagem-${Date.now().toString(36)}-${++we}`,rotulo:`${Qa()} rolou`,dados:e.dados,total:e.total,resumo:e.resumo,notacao:e.notacao};N.broadcast.sendMessage(ya,{tipo:"rolagem-mesa",...a},{destination:"LOCAL"}).catch(()=>{}),N.broadcast.sendMessage(Ot,a,{destination:"REMOTE"}).catch(()=>{}),await new Promise(i=>setTimeout(i,Ne)),Pa=`🎲 ${e.notacao} = ${e.total} (${e.resumo})`,Da(i=>yt(i,`${Qa()} rolou: ${e.notacao} = ${e.total} (${e.resumo})`,!1)).catch(()=>null)}catch(e){Pa=e instanceof Te?e.message:"Não deu para rolar agora."}finally{H=!1,qa(),ma()}}}async function Ke(){var P,A,x,m,q,y,B,g,F,J,t,s;const e=++pt,a=[Q,Sa,Aa,Oa],i=((P=document.querySelector(".lista-combate"))==null?void 0:P.scrollTop)??0,[o,n,p,d,l]=await Promise.all([Ga(),ra(),je(),N.player.getSelection(),Oe()]);if(e!==pt)return;const $=l.find(r=>r.id===p.id);if($!=null&&$.name&&(Ta=$.name),mt(o),O==="iniciativa"){const r=p.papel==="GM",f=new Set(d??[]),I=M=>{var _;return Wt(((_=n.get(M))==null?void 0:_.visible)??!0,p.papel)},R={...o,participantes:o.participantes.filter(M=>I(M.tokenId))},X=it(o,d),ea=X?n.get(X):void 0,ja=X?I(X):!1,va=!!X&&ia(U(ea),p),Ma=o.fase==="combate"?`Rodada ${o.rodada} · <strong>${o.detentor?na(o.detentor):"—"}</strong>`:o.fase==="encerrado"?`Encerrado (rodada ${o.rodada})`:"Preparando",K=(M,_,Y,W,Z="")=>`<button class="controle ${Z}" id="${M}" ${Y?"":"disabled"}
       title="${h(W)}" aria-label="${h(W)}">${_}</button>`,za=`
    <div class="controles">
      ${o.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(M=>`
            <button class="segmento ${_a===M?"ativo":""}"
              data-detentor="${M}" ${r?"":"disabled"}
              title="${na(M)} abrem com a iniciativa">${na(M)}</button>`).join("")}
        </span>
        ${K("iniciar","▶ Iniciar",r&&o.participantes.length>0,r?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal iniciar")}
      `:""}
      ${K("preparar","⚙ Preparar",r,o.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos","preparar")}
      ${K("reiniciar","↺",r&&o.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${K("encerrar","■",r&&o.fase!=="encerrado","Encerrar: sair de combate e remover os chevrons, sem apagar recursos","icone")}
      ${K("voltar-turno","↩",r&&o.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
    </div>
    ${o.fase==="combate"?`
    <div class="acoes-turno">
      ${K("passar-iniciativa","Passar",va,"Encerra o turno: os testes do turno decidem o grupo (sucesso mantém, falha entrega; sem testes mantém) e o fôlego recupera PA/PAr","passar")}
    </div>
    <p class="dica-turno">${X?`Agindo: <strong>${ja?h((ea==null?void 0:ea.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com chevron."}</p>`:""}`,ba=M=>{const{podemAgir:_,total:Y}=Zt(R,M),W=o.fase==="combate"&&o.detentor===M,Z=R.participantes.filter(c=>c.grupo===M).map(c=>{const v=n.get(c.tokenId),E=(v==null?void 0:v.name)||"Token removido",T=ae(o,c.tokenId),L=ia(U(v),p),z=ee(M),sa=te(M,p.papel)?Za(v):null,La=!!sa&&$t(sa,p),Dt=v&&!v.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${T} ${L?"":"sem-acoes"} ${f.has(c.tokenId)?"selecionado":""}"
             data-token="${c.tokenId}" title="${h(E)} — ${nt[T]}">
          ${Mt(v,E)}
          <span class="nome-bloco"><span class="nome">${h(E)} ${Dt}</span>
            <span class="estado">${nt[T]}</span></span>
          ${L?`<button class="mini" data-mover="${c.tokenId}:${z}"
              title="Mover para ${na(z)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${c.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${sa?De(c.tokenId,sa,La):""}
        </div>`}).join("");return`
    <section class="grupo ${W?"detem":""}">
      <h2>${na(M)} <span class="contador">${_}/${Y}</span>
        ${W?'<span class="selo">iniciativa</span>':""}</h2>
      ${Z||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},oa=`
  <div class="painel${w?" lista-colapsada":""}">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados (proto rolador)</span><span class="estado-combate">${Ma}</span></span><button class="controle icone fechar" id="fechar" title="Fechar o painel" aria-label="Fechar o painel">✕</button></div>
      ${za}
      ${D?`<div class="mensagem">${h(D)}</div>`:""}
    </header>
    <button class="divisor-lista" id="alternar-lista" aria-expanded="${!w}"
      title="${w?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo"}">
      <span class="divisor-linha"></span><span class="divisor-seta">${w?"▸":"▾"}</span><span class="divisor-linha"></span>
    </button>
    <main class="lista-combate" ${w?"hidden":""}>
      ${R.participantes.length===0?`
        <p class="vazio grande">${r?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${ba("aliados")}
      ${ba("ameacas")}
      <details class="opcoes" ${Ea?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <p>Contadores (depuração): ${h(Ut())}</p>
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
  </div>`;if(oa!==Q){Q=oa,ta("iniciativa").innerHTML=oa;const M=document.querySelector(".lista-combate");M&&M.scrollTop===0&&(M.scrollTop=i);const _=async(c,v)=>{c&&await mt(c),D=c?"":v,S()},Y=async(c,v)=>_(await Da(c),v);G.querySelectorAll("[data-detentor]").forEach(c=>c.addEventListener("click",()=>{_a=c.dataset.detentor,S()})),(A=document.getElementById("iniciar"))==null||A.addEventListener("click",()=>Y(c=>oe(c,_a),"Não dá para iniciar: o grupo escolhido está vazio.")),(x=document.getElementById("preparar"))==null||x.addEventListener("click",async()=>{const c=await ce().catch(()=>null);if(c){const v=c.participantes.filter(E=>E.grupo==="aliados").length;D=`Preparado: ${v} Aliado(s), ${c.participantes.length-v} Ameaça(s), todos com recursos.`,S()}else D="Nada para preparar (sem tokens Character novos na cena).",S()}),(m=document.getElementById("reiniciar"))==null||m.addEventListener("click",()=>Y(se,"Nada para reiniciar.")),(q=document.getElementById("encerrar"))==null||q.addEventListener("click",()=>Y(ie,"Combate já encerrado.")),(y=document.getElementById("voltar-turno"))==null||y.addEventListener("click",async()=>_(await le(),"Nada para voltar.")),(B=document.getElementById("fechar"))==null||B.addEventListener("click",async()=>{await N.broadcast.sendMessage(ya,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const W=async()=>{const c=await Ga(),v=it(c,await N.player.getSelection().catch(()=>{}));if(!v){D="Selecione um token com chevron primeiro.",S();return}const E=(await ra()).get(v);if(!ia(U(E),await ca())){D="Só o dono do token ou o mestre conclui este turno.",S();return}_(await de(v,void 0,(E==null?void 0:E.name)||"Token"),"Este turno já foi concluído.")};(g=document.getElementById("passar-iniciativa"))==null||g.addEventListener("click",W),G.querySelectorAll("[data-mover]").forEach(c=>c.addEventListener("click",async v=>{v.stopPropagation();const[E,T]=c.dataset.mover.split(":"),L=(await ra()).get(E);if(!ia(U(L),await ca())){D="Só o dono do token ou o mestre move este token.",S();return}Y(z=>ne(z,E,T),"Token já está nesse grupo.")})),G.querySelectorAll("[data-remover]").forEach(c=>c.addEventListener("click",async v=>{v.stopPropagation();const E=c.dataset.remover,T=(await ra()).get(E);if(!ia(U(T),await ca())){D="Só o dono do token ou o mestre remove este token.",S();return}Y(L=>re(L,[E]),"Token já saiu da iniciativa.")})),G.querySelectorAll(".linha-participante").forEach(c=>c.addEventListener("click",async()=>{const v=c.dataset.token;await N.player.select([v],!0).catch(()=>{});const E=await Ga(),T=At(E,v),L=(await ra()).get(v);T&&T.grupo===E.detentor&&!T.agiu&&ia(U(L),await ca())&&await Da(z=>Xt(z,v)),S()})),(F=document.getElementById("alternar-lista"))==null||F.addEventListener("click",()=>{w=!w;const c=document.querySelector(".lista-combate"),v=document.getElementById("alternar-lista"),E=document.querySelector(".painel");if(c&&(c.hidden=w),E==null||E.classList.toggle("lista-colapsada",w),v){v.setAttribute("aria-expanded",String(!w)),v.title=w?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo";const T=v.querySelector(".divisor-seta");T&&(T.textContent=w?"▸":"▾")}Q=Jt(Q,w),pa=0,ma()});const Z=async(c,v)=>{D=await kt(c,v,await ca()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",S()};G.querySelectorAll(".recursos-linha").forEach(c=>c.addEventListener("click",v=>v.stopPropagation())),G.querySelectorAll("[data-recurso-passo]").forEach(c=>c.addEventListener("click",v=>{v.stopPropagation();const[E,T,L]=c.dataset.recursoPasso.split(":");Z(E,z=>Et(z,T,Number(L)))})),G.querySelectorAll("[data-recurso-pip]").forEach(c=>c.addEventListener("click",v=>{v.stopPropagation();const[E,T,L]=c.dataset.recursoPip.split(":");Z(E,z=>Pt(z,T,Number(L)))})),G.querySelectorAll("[data-recurso-valor]").forEach(c=>{let v=!1;const E=()=>{da=!0,document.activeElement!==c&&c.focus({preventScroll:!0}),c.select()};c.addEventListener("pointerdown",L=>{c.disabled||(L.preventDefault(),L.stopPropagation(),E())}),c.addEventListener("click",L=>{L.stopPropagation(),c.disabled||E()}),c.addEventListener("focus",()=>{da=!0,c.select()});const T=async()=>{if(v)return;const[L,z]=c.dataset.recursoValor.split(":");v=!0,da=!1;const sa=c.value;c.blur(),await Z(L,La=>ht(La,z,sa)??La)};c.addEventListener("keydown",L=>{L.key==="Enter"&&(L.preventDefault(),T()),L.key==="Escape"&&(v=!0,da=!1,c.blur(),S())}),c.addEventListener("blur",()=>{v||T()})}),(J=document.querySelector(".opcoes"))==null||J.addEventListener("toggle",c=>{Ea=c.target.open,Re(Ea)}),(t=document.getElementById("ativar"))==null||t.addEventListener("click",async()=>{const c=await N.player.getSelection();if(!(c!=null&&c.length)){D="Selecione um token primeiro.",S();return}await N.scene.items.updateItems(c,v=>{for(const E of v)E.layer==="CHARACTER"&&!E.metadata[Va]&&(E.metadata[Va]={...ft})}),D="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",S()}),(s=document.getElementById("remover-recursos"))==null||s.addEventListener("click",async()=>{const c=await N.player.getSelection();if(!(c!=null&&c.length)){D="Selecione um token primeiro.",S();return}await N.scene.items.updateItems(c,v=>{for(const E of v)delete E.metadata[Va]}),D="Recursos removidos do token.",S()})}}O==="ficha"&&Je(n,p,d,l),O==="bastidores"&&Rt(n,p,o,l),O==="dados"&&qa(),(a[0]!==Q||a[1]!==Sa||a[2]!==Aa||a[3]!==Oa||O!==ut)&&(ut=O,ma())}let Xa=0,Ka=null;async function Qe(){var e,a;if(!(bt(da,(e=document.activeElement)==null?void 0:e.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))))try{await Promise.race([_t("desenhos-painel",Ke),new Promise((i,o)=>setTimeout(()=>o(new Error("leitura demorou")),3e3))]),Xa=0}catch(i){console.error("Degraus: painel não desenhou, tentará de novo",i),Xa<10&&Ka===null&&(Xa+=1,Ka=setTimeout(()=>{Ka=null,S()},600))}}const We=Bt(Qe,50);function S(e=!0){var a,i;bt(da,(a=document.activeElement)==null?void 0:a.tagName)&&((i=document.activeElement)!=null&&i.classList.contains("mini-valor"))||We(e)}N.onReady(()=>{jt();let e={semHistorico:""};N.scene.onMetadataChange(n=>{const p=n,d=st(p,ot),l=st(p,ot,{incluirHistorico:!1}),$=l!==e.semHistorico;e={comHistorico:d,semHistorico:l},$&&S(!1)});let a="";N.scene.items.onChange(n=>{zt("eventos-itens");const p=Vt("impressao-itens",()=>dt.impressao(n,wt,{tokenFichaId:O==="ficha"?V:null}));p!==a&&(a=p,S(!1))});let i="";N.player.onChange(n=>{ha={id:n.id,papel:n.role};const p=Gt(n);p!==i&&(i=p,S(!1))});let o="";N.party.onChange(n=>{$a=n.map(d=>({id:d.id,name:d.name,role:d.role}));const p=Ht(n);p!==o&&(o=p,S(!1))}),N.scene.onReadyChange(n=>{n&&(dt.limpar(),S())}),S()});
