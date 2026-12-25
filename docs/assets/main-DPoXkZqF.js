var se=Object.defineProperty;var ie=(o,a,e)=>a in o?se(o,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[a]=e;var Ca=(o,a,e)=>ie(o,typeof a!="symbol"?a+"":a,e);import{O as R,_ as Ot,e as ne,a4 as vt,c as re,a as ce,a5 as le,a6 as de,a7 as ue,C as pe,g as me,b as bt,f as fe,a8 as Ua,a9 as ve,d as rt,aa as be,ab as ht,ac as jt,l as Ja,a1 as Vt,$ as zt,a0 as _t,v as Ht,ad as he,a2 as Ft,a3 as Bt}from"./contadores-aJPGs9SW.js";import{l as Da,A as ua,k as $t,p as ha,d as Q,a as $a,B as gt,C as Pt,D as $e,E as ge,q as ga,F as Gt,f as Ha,x as Pe,G as Et,r as Ee,t as ye,H as Ae,I as ke,J as xe,K as ct,R as yt,c as Ce,L as Ut,M as ya,N as Fa,O as Na,P as Ma,Q as Jt,S as Ie,T as Se,U as Yt,V as lt,W as dt,X as At,Y as Ya,Z as Le,_ as Ne,$ as qe,a0 as kt,a1 as xt,a2 as Xt,a3 as Te,a4 as Me,a5 as Re,a6 as Xa,a7 as Ct,a8 as we,o as Qa,a9 as De,aa as Oe,ab as je,ac as Ve,ad as ze,w as _e,ae as He,af as Fe}from"./combate-C3_a6mXi.js";const ut="com.degraus-de-dados.recursos",Be="degraus-de-dados/roll-result",Ge="degraus-de-dados/roll-error",It="dice-plus/isReady",St="dice-plus/validate-notation",Ue="dice-plus/roll-request",Je=`${ut}/roll-result`,Ye=`${ut}/roll-error`,Xe="https://dice-plus.missinglinkdev.com/manifest.json",Ra="2d8";function Lt(o,a){const e=o.replace(/\s+/g,"");return e?a>0?`${e}+${a}`:a<0?`${e}-${Math.abs(a)}`:e:null}class ia extends Error{constructor(a,e){super(e),this.codigo=a,this.name="ErroDicePlus"}}let Qe=0;const pt=o=>`${o}-${Date.now().toString(36)}-${(Qe+=1).toString(36)}-${Math.random().toString(36).slice(2,8)}`;function We(o=pt("pronto")){return{requestId:o,timestamp:Date.now()}}function Ke(o,a=pt("validar")){return{requestId:a,notation:o,timestamp:Date.now()}}function Ze(o){return{rollId:o.rollId??pt("rolagem"),playerId:o.playerId,playerName:o.playerName,rollTarget:o.rollTarget??"everyone",diceNotation:o.diceNotation.trim(),showResults:o.showResults??!0,timestamp:Date.now(),source:ut}}function ao(o){if(!o||typeof o!="object")return null;const a=o,e=a.result&&typeof a.result=="object"?a.result:a,s=typeof a.rollId=="string"?a.rollId:typeof e.rollId=="string"?e.rollId:null;if(!s)return null;const n=e.totalValue??e.total??a.totalValue??a.total,p=Number(n);if(n==null||!Number.isFinite(p))return null;const f=typeof e.rollSummary=="string"?e.rollSummary:typeof e.summary=="string"?e.summary:"";return{rollId:s,total:p,resumo:f,grupos:e.groups??null}}const Wa=`Dice+ não respondeu — ele precisa estar instalado e ativo na sala (${Xe}).`;class to{constructor(a,e={}){Ca(this,"timeoutProntoMs");Ca(this,"timeoutRolagemMs");Ca(this,"prontoConfirmado",!1);Ca(this,"prontoPendente",null);this.transporte=a,this.timeoutProntoMs=e.timeoutProntoMs??1500,this.timeoutRolagemMs=e.timeoutRolagemMs??6e4}preAquecer(){this.pronto().catch(()=>{})}esquecerPronto(){this.prontoConfirmado=!1,this.prontoPendente=null}pronto(){if(this.prontoConfirmado)return Promise.resolve(!0);if(this.prontoPendente)return this.prontoPendente;const a=this.checarPronto().then(e=>(e&&(this.prontoConfirmado=!0),this.prontoPendente===a&&(this.prontoPendente=null),e),()=>(this.prontoPendente===a&&(this.prontoPendente=null),!1));return this.prontoPendente=a,a}async checarPronto(){const a=We();return new Promise(e=>{let s=!1;const n=l=>{s||(s=!0,clearTimeout(p),f(),e(l))},p=setTimeout(()=>n(!1),this.timeoutProntoMs),f=this.transporte.ouvir(It,l=>{if(l==="ready"){n(!0);return}if(!l||typeof l!="object")return;const v=l;(v.ready===!0||v.status==="ready"||v.requestId===a.requestId&&"ready"in v)&&n(!0)});this.transporte.enviar(It,a,"ALL").catch(()=>n(!1))})}async validar(a){if(!await this.pronto())throw new ia("ausente",Wa);const e=Ke(a);await new Promise((s,n)=>{let p=!1;const f=c=>{p||(p=!0,clearTimeout(l),v(),c?n(c):s())},l=setTimeout(()=>f(),this.timeoutProntoMs),v=this.transporte.ouvir(St,c=>{if(!c||typeof c!="object")return;const g=c;if(g.requestId===e.requestId)if(g.valid===!1||g.isValid===!1||g.error){const x=g.error&&typeof g.error=="object"&&typeof g.error.message=="string"?`: ${g.error.message}`:"";f(new ia("invalida",`Notação recusada pelo Dice+: ${a}${x}`))}else(g.valid===!0||g.isValid===!0)&&f()});this.transporte.enviar(St,e,"ALL").catch(()=>f())})}async rolar(a){const e=a.diceNotation.trim();if(!e)throw new ia("invalida","Escreva uma notação, ex.: 1d20+3.");const s=Ze({...a,diceNotation:e});return new Promise((n,p)=>{let f=!1;const l=[],v=u=>{if(!f){f=!0,clearTimeout(g);for(const E of l)E();u()}},c=u=>{this.esquecerPronto(),v(()=>p(u))},g=setTimeout(()=>c(new ia("timeout","O Dice+ não devolveu o resultado a tempo. Tente de novo.")),this.timeoutRolagemMs),x=u=>{const E=ao(u);E&&E.rollId===s.rollId&&v(()=>n(E))},N=u=>{if(!u||typeof u!="object")return;const E=u;if(E.rollId!==s.rollId||E.warning===!0)return;const I=typeof E.message=="string"?E.message:typeof E.error=="string"?E.error:E.error&&typeof E.error=="object"&&typeof E.error.message=="string"?E.error.message:"erro desconhecido";c(new ia("erro",`Dice+ recusou a rolagem: ${I}`))};l.push(this.transporte.ouvir(Je,x),this.transporte.ouvir(Be,x),this.transporte.ouvir(Ye,N),this.transporte.ouvir(Ge,N)),(async()=>{if(!await this.pronto()){c(new ia("ausente",Wa));return}f||await this.transporte.enviar(Ue,s,"ALL").catch(()=>c(new ia("ausente",Wa)))})()})}}const J=document.getElementById("app"),Nt=me();document.body.classList.add("painel-iniciativa");const ka=new URLSearchParams(location.search);let _=["ficha","iniciativa","bastidores"].includes(ka.get("guia"))?ka.get("guia"):"iniciativa",G=ka.get("token")||null,Pa=ka.get("opcoes")==="1",z=ka.get("colapsado")==="1",aa=ka.get("log")==="1";J.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="iniciativa">Iniciativa</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-iniciativa" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
</div>`;const xa=o=>document.getElementById(`guia-${o}`);function mt(){J.querySelectorAll("[data-guia]").forEach(o=>{const a=o.dataset.guia===_;o.classList.toggle("ativa",a),o.setAttribute("aria-selected",String(a))}),["ficha","iniciativa","bastidores"].forEach(o=>{xa(o).hidden=o!==_})}J.querySelectorAll("[data-guia]").forEach(o=>o.addEventListener("click",()=>{_!==o.dataset.guia&&(_=o.dataset.guia,mt(),pa=0,M())}));mt();let Ka="aliados",pa=0,qt=null;function qa(o=!1){requestAnimationFrame(()=>{const a=document.querySelector(".painel-shell");if(!a)return;const e=xa(_),s=e.querySelector(".painel"),n=e.querySelector(".lista-combate"),p=[a,e,s,n].map(c=>c?{height:c.style.height,flex:c.style.flex,overflowY:c.style.overflowY}:null),f=e.scrollTop,l=(n==null?void 0:n.scrollTop)??0;a.style.height="auto",e.style.height="auto",e.style.flex="0 0 auto",e.style.overflowY="visible",s&&(s.style.height="auto"),n&&(n.style.flex="0 0 auto",n.style.overflowY="visible");const v=Math.ceil(a.offsetHeight)+12;if([a,e,s,n].forEach((c,g)=>{const x=p[g];c&&x&&(c.style.height=x.height,c.style.flex=x.flex,c.style.overflowY=x.overflowY)}),e.scrollTop=f,n&&(n.scrollTop=l),o&&n){n.scrollTop=n.scrollHeight;const c=e.querySelector(".log-lista");c&&(c.scrollTop=c.scrollHeight)}Math.abs(v-pa)<=2||(pa=v,R.broadcast.sendMessage(rt,{tipo:"painel-altura",altura:v,guia:_,token:G,colapsado:z,opcoes:Pa,log:aa},{destination:"LOCAL"}).catch(()=>{}))})}let V="",Oa=0,F="";function Za(o){F=jt(F,Pa,aa),pa=0,qa(o)}let Ea=!1,at=-1,tt=null;async function Tt(o){if(!Ee(o.revisao,at))return;at=Math.max(at,o.revisao);const a=ye(o);a!==tt&&(tt=a,await R.action.setBadgeText(a).catch(()=>{tt=null}))}function P(o){return o.replace(/[&<>\"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a])}function Qt(o,a){var s;const e=o&&o.type==="IMAGE"?(s=o.image)==null?void 0:s.url:void 0;return e?`<img class="retrato" src="${P(e)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${P((a||"?").slice(0,1).toUpperCase())}</span>`}function eo(o,a,e){const s=e?"":"disabled",n=(f,l,v,c)=>`
    <span class="mini-recurso" title="${c} ${l}/${v}">
      <span class="mini-rotulo">${c}</span>
      <button class="mini-passo" data-recurso-passo="${o}:${f}:-1" ${s}
        aria-label="tirar 1 de ${c}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${f}"
        style="width:${Math.round(Ht(l,v)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${o}:${f}"
          value="${l}/${v}" ${s} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${c} ${l} de ${v}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${o}:${f}:1" ${s}
        aria-label="somar 1 de ${c}">+</button>
    </span>`,p=(f,l,v,c)=>`<span class="mini-pips" title="${c} ${l}/${v}">
      <span class="mini-rotulo">${c}</span>${Array.from({length:Math.min(v,6)},(g,x)=>`<button class="mini-pip ${f} ${x<l?"aceso":""}"
          data-recurso-pip="${o}:${f}:${x}" ${s}
          aria-label="${c} ${x+1} de ${v}${x<l?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${n("pv",a.pv,a.pvMax,"PV")}${n("pm",a.pm,a.pmMax,"PM")}
    <span class="linha-pips">${p("pa",a.pa,a.paMax,"PA")}${p("par",a.par,a.parMax,"PAr")}</span>
  </span>`}let Ia="jogo",B="",et="",A=null,ot=!1;const Mt=new to({enviar:(o,a,e)=>R.broadcast.sendMessage(o,a,{destination:e}),ouvir:(o,a)=>R.broadcast.onMessage(o,e=>a(e.data))});let Va=null,Sa=null,La=null;async function oo(){return Sa||(Sa=(await R.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role})),Sa)}async function Rt(){return La||(La=await ga(),La)}function wt(){return Va||(R.player.getName().then(o=>{o&&(Va=o)}).catch(()=>{}),"Jogador")}let za=null,ma="",Ta="",nt=!1,ja=null,$=null;const so=o=>({tokenId:o,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",origem:lt[0],origemCustom:"",profissao:dt[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let T=null;const Aa=(o,a)=>o==="Personalizada…"?a.trim():o,Wt=o=>["ancestralidade","origem","profissao"].every(a=>Aa(o[a],o[`${a}Custom`])!=="");function Kt(o,a){return[...o.values()].filter(e=>e.layer==="CHARACTER").filter(e=>Fa(e,Q(e),a)).sort((e,s)=>(e.name||"").localeCompare(s.name||"","pt-BR"))}function io(o,a){var s;const e=o.type==="IMAGE"?(s=o.image)==null?void 0:s.url:void 0;return e?`<img class="ficha-token" src="${P(e)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${P(a.slice(0,1).toUpperCase())}</span>`}function _a(o,a,e,s,n){return`<label class="ficha-rotulo">${a}</label>
  <select class="ficha-campo" data-identidade="${o}">
    ${[...e,"Personalizada…"].map(p=>`<option ${p===s?"selected":""}>${P(p)}</option>`).join("")}
  </select>
  ${s==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${o}"
        placeholder="Escreva a sua opção" value="${P(n)}" />`:""}`}function no(o){(!$||$.tokenId!==o.id)&&($=so(o.id));const a=$,e=a.tipo==="ameaca"&&a.nivel>1?5:4,s=`<div class="criacao-passos">${Array.from({length:e},(c,g)=>`<i class="${g<a.passo?"on":""}"></i>`).join("")}</div>`;let n="";if(a.passo===1)n=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${P(o.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      <button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>
    </div>
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(c=>`<button data-criacao-categoria="${c}"
        class="${a.categoria===c?"sel":""}">${Na[c]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)n=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${_a("ancestralidade","Ancestralidade",Yt,a.ancestralidade,a.ancestralidadeCustom)}
    ${_a("origem","Origem",lt,a.origem,a.origemCustom)}
    ${_a("profissao","Profissão",dt,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${At.map((c,g)=>`<option value="${g}" ${a.kit===g?"selected":""}>${P(c.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const c=Aa(a.ancestralidade,a.ancestralidadeCustom),g=Le[c],x=2-Ya(a.atributos);n=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${g?`; ${g} é o restrito de ${P(c)} e não recebe o ponto de ancestralidade`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${x}</strong></p>
    <div class="ficha-atributos">${Ma.map(N=>`
      <div class="ficha-atributo"><span>${N}${N===g?" · restrito":""}</span>
      <b>${a.atributos[N]>0?"+":""}${a.atributos[N]}</b>
      <small>CD ${Jt(a.atributos[N])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${N}" ${Ne(a.atributos,N)?"":"disabled"}>−</button>
        <button data-atributo-mais="${N}" ${qe(a.atributos,N,c)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&e===5){const g=kt(a)-a.pontosPv-a.pontosPm,x=xt(a.nivel),N=Ya(a.atributosPares);n=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${Na[a.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${g} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${g<=0?"disabled":""}>PV + (${a.pontosPv})</button>
        <button data-evolucao-pm ${g<=0?"disabled":""}>PM + (${a.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
        <button data-evolucao-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${x-N} restantes</span></div>
      <div class="escolha-4">${Ma.map(u=>{const E=a.atributos[u]+a.atributosPares[u];return`<button data-evolucao-atributo="${u}"
          ${N>=x||E>=4?"disabled":""}>${u} + (${E>0?"+":""}${E})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const c=ae(a),g=Xt(c,Zt(a),null);n=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${Na[a.categoria]}`}
    · ${P(c.ancestralidade)} · ${P(c.origem)} · ${P(c.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${g.pvMax}</b></div>
      <div>PM<b>${g.pmMax}</b></div><div>PA<b>${g.paMax}</b></div>
      <div>PAr<b>${g.parMax}</b></div>
    </div>
    <p class="ficha-dica">${Te(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${P(At[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const p=Wt(a),f=Me(a.atributos,Aa(a.ancestralidade,a.ancestralidadeCustom)),l=e<5||a.pontosPv+a.pontosPm===kt(a)&&Ya(a.atributosPares)===xt(a.nivel),v=a.passo===1?!0:a.passo===2?p:a.passo===3?f:l;return`${s}${n}
  ${B?`<div class="mensagem">${P(B)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<e?`<button class="controle principal" data-criacao-avancar ${v?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${v?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Zt(o){return{pv:o.atributosPares.FOR+o.atributosPares.DES,pm:o.atributosPares.INT+o.atributosPares.VON}}function ae(o){const a={...o.atributos};for(const e of Ma)a[e]+=o.atributosPares[e];return{tipo:o.tipo,categoria:o.tipo==="ameaca"?o.categoria:null,nivel:o.tipo==="jogador"?1:o.nivel,ancestralidade:Aa(o.ancestralidade,o.ancestralidadeCustom),origem:Aa(o.origem,o.origemCustom),profissao:Aa(o.profissao,o.profissaoCustom),atributos:a,pontosPv:o.pontosPv,pontosPm:o.pontosPm,kit:o.tipo==="jogador"?o.kit:null}}function ro(o,a,e){const s=e?"":"disabled",n=(f,l,v,c)=>`
    <span class="mini-recurso" title="${c} ${l}/${v}">
      <span class="mini-rotulo">${c}</span>
      <button class="mini-passo" data-ficha-passo="${o}:${f}:-1" ${s}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${f}"
        style="width:${Math.round(Ht(l,v)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${o}:${f}"
          value="${l}/${v}" ${s} autocomplete="off" spellcheck="false"
          aria-label="${c} ${l} de ${v}" /></span>
      <button class="mini-passo" data-ficha-passo="${o}:${f}:1" ${s}>+</button>
    </span>`,p=(f,l,v,c)=>`<span class="mini-pips" title="${c} ${l}/${v}">
      <span class="mini-rotulo">${c}</span>${v===0?`<span class="ficha-dica">sem ${c}</span>`:Array.from({length:Math.min(v,6)},(g,x)=>`<button class="mini-pip ${f} ${x<l?"aceso":""}"
            data-ficha-pip="${o}:${f}:${x}" ${s}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${n("pv",a.pv,a.pvMax,"PV")}${n("pm",a.pm,a.pmMax,"PM")}
    <span class="linha-pips">${p("pa",a.pa,a.paMax,"PA")}${p("par",a.par,a.parMax,"PAr")}</span>
  </div>`}function co(o,a){const e=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${e} aria-label="Acrescentar talento">+</button></div>`+o.talentos.map((s,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${n}" value="${P(s.nome)}"
        placeholder="Nome do talento" ${e} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${n}"
          ${s.nome.trim()||s.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${n}" ${n===0||!a?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${n}" ${n===o.talentos.length-1||!a?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${n}" ${e} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${n}"
      placeholder="Texto editável do talento" ${e}>${P(s.texto)}</textarea>
  </div>`).join("")}function lo(o,a){const e=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${e} aria-label="Acrescentar equipamento">+</button></div>`+o.equipamentos.map((s,n)=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${n}" value="${P(s.nome)}" ${e} />
    <button class="iconbtn" data-equip-excluir="${n}" ${e} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${n}"
    placeholder="Descrição do equipamento" ${e}>${P(s.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+He.map(({categoria:s,condicao:n})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${s}</b><small>${n}</small></div>
    <select data-riqueza="${s}" ${e}>${Fe.map(p=>`<option ${o.riquezas[s]===p?"selected":""}>${p}</option>`).join("")}
    </select></div>`).join("")}function uo(o,a){const e=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${e} aria-label="Acrescentar nota">+</button></div>`+(o.notas.length?o.notas.map((s,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${n}" value="${P(s.titulo)}"
        placeholder="Título da nota" ${e} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${n}" ${n===0||!a?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${n}" ${n===o.notas.length-1||!a?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${n}" ${e} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${n}"
      placeholder="Texto da nota" ${e}>${P(s.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function po(o,a){(!T||T.tokenId!==o.id)&&(T={tokenId:o.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const e=T,s=a.nivel+1,n=Re(a),p=2-e.pontosPv-e.pontosPm,f=p===0&&(!n||e.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${s}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${a.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${p} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${p<=0?"disabled":""}>PV + (${e.pontosPv})</button>
      <button data-subida-pm ${p<=0?"disabled":""}>PM + (${e.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${e.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${e.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${n?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${Ma.map(l=>`<button data-subida-atributo="${l}" class="${e.atributo===l?"sel":""}"
        ${a.atributos[l]>=4?"disabled":""}>${l} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      value="${P(e.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      placeholder="Texto editável">${P(e.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${f?"":"disabled"}>Aplicar N ${s}</button></div>
  </div>`}function te(o,a){const e=o.atributos[a.atributo];return`
        <div class="rolagem-atributo">
          <span class="rolagem-rotulo">${a.atributo}
            ${e>0?"+":""}${e} · conjunto</span>
          <input class="ficha-campo" id="conjunto-atributo"
            value="${P(a.conjunto)}"
            placeholder="${Ra}" autocomplete="off" spellcheck="false"
            ${a.rolando?"disabled":""}
            aria-label="Conjunto de dados para rolar ${a.atributo}, padrão ${Ra}" />
          <button class="controle principal" data-atributo-confirmar
            ${a.rolando?"disabled":""}>${a.rolando?"Rolando…":"🎲 Rolar"}</button>
          <button class="iconbtn" data-atributo-cancelar
            ${a.rolando?"disabled":""}
            aria-label="Cancelar rolagem">×</button>
          ${a.resultado?`<p class="rolagem-resultado">${P(a.resultado)}</p>`:""}
        </div>`}function mo(o,a,e,s=[]){var N;const n=xa("ficha"),p=document.activeElement;if(!nt&&p&&n.contains(p)&&["INPUT","TEXTAREA","SELECT"].includes(p.tagName))return;nt=!1;const f=Kt(o,a);(!G||!f.some(u=>u.id===G))&&(G=(e??[]).find(E=>f.some(I=>I.id===E))??((N=f[0])==null?void 0:N.id)??null);const l=G?o.get(G):void 0,v=f.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${f.map(u=>`<option value="${u.id}"
        ${u.id===G?"selected":""}>${P(u.name||"Token")}</option>`).join("")}
    </select>`:"";let c;if(!l)c=`<p class="vazio grande">Nenhum token acessível na cena.
      ${a.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const u=ya(l);if(!u)c=no(l);else{const E=ct(l)??{...Vt},I=zt(E,a)||Fa(l,E.donoId,a),Y=Ia==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${u.exaustao}</span></div></div>
          ${co(u,I)}`:Ia==="personagem"?(a.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${E.donoId?"":"selected"}>Mestre</option>
            ${s.filter(k=>k.role!=="GM").map(k=>`<option value="${k.id}" ${E.donoId===k.id?"selected":""}>${P(k.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(k=>{const X=k==="ancestralidade"?Yt:k==="origem"?lt:dt,W=u[k],ta=za===k||!X.includes(W),t=k==="ancestralidade"?"Ancestralidade":k==="origem"?"Origem":"Profissão";return _a(`ficha-${k}`,t,X,ta?"Personalizada…":W,ta?W:"")+`<textarea class="ficha-campo rp" data-rp="${k}"
              placeholder="RP — como ${t.toLowerCase()} aparece no personagem"
              ${I?"":"disabled"}>${P(u.rp[k])}</textarea>`}).join(""):Ia==="itens"?lo(u,I):uo(u,I);c=`
      <div class="ficha-cabecalho">
        ${io(l,l.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${P(l.name||"")}"
            ${I?"":"disabled"} aria-label="Nome" />
          <span class="sub">${P(u.ancestralidade)} · ${P(u.origem)} · ${P(u.profissao)}</span>
          <span class="sub">${u.tipo==="jogador"?"Jogador":`Ameaça · ${Na[u.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${u.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${I?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${u.xp}/10</span>
            <button data-xp-mais ${I?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${ro(l.id,E,I)}
      <div class="ficha-atributos">${Ma.map(k=>`
        <button class="ficha-atributo ${(A==null?void 0:A.tokenId)===l.id&&A.atributo===k?"sel":""}"
          data-atributo-rolar="${k}" ${I?"":"disabled"}
          title="Rolar ${k} pelo Dice+ (pergunta o conjunto, padrão ${Ra})"
          aria-label="Rolar ${k} ${u.atributos[k]>0?"+":""}${u.atributos[k]} pelo Dice+">
        <span>${k} 🎲</span>
        <b>${u.atributos[k]>0?"+":""}${u.atributos[k]}</b>
        <small>CD ${Jt(u.atributos[k])}</small></button>`).join("")}
        ${(A==null?void 0:A.tokenId)===l.id?te(u,A):""}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${u.exaustao>0?`−${u.exaustao} degrau${u.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${I?"":"disabled"}>−</button>
          <b>${u.exaustao}</b>
          <button data-exaustao-mais ${I?"":"disabled"}>+</button>
        </span></div>
      ${Ie(u)&&I?po(l,u):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([k,X])=>`<button data-subguia="${k}" class="${Ia===k?"on":""}">${X}</button>`).join("")}
      </div>
      ${Y}`}}const g=`<div class="ficha">${v}${c}
    ${B&&l&&ya(l)?`<div class="mensagem">${P(B)}</div>`:""}</div>`;if(g===ma)return;ma=g;const x=n.scrollTop;n.innerHTML=g,n.scrollTop=x,fo(o,a)}function C(o=!1){ma="",o&&(nt=!0),M()}function fo(o,a){var E,I,Y,k,X,W,ta;const e=xa("ficha"),s=(t,i)=>e.querySelectorAll(t).forEach(r=>r.addEventListener("click",()=>i(r))),n=G?o.get(G):void 0;if((E=e.querySelector("#ficha-token"))==null||E.addEventListener("change",t=>{G=t.target.value,$=null,T=null,B="",A=null,C(!0)}),!n)return;const p=n.id,f=n,l=async(t,i="Só o dono do token ou o mestre edita esta ficha.")=>{B=await Xa(p,(m,h)=>m?t(m,h):null,a).catch(()=>!1)?"":i,C()},v=async t=>{B=await Ut(p,t,a).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",C()};s("[data-criacao-tipo]",t=>{$&&($.tipo=t.dataset.criacaoTipo,$.tipo==="jogador"&&($.nivel=1),C())}),s("[data-criacao-categoria]",t=>{$&&($.categoria=t.dataset.criacaoCategoria),C()}),(I=e.querySelector("#criacao-nivel"))==null||I.addEventListener("change",t=>{$&&($.nivel=Math.max(1,Math.min(12,Math.round(Number(t.target.value))||1))),C()}),e.querySelectorAll("[data-identidade]").forEach(t=>t.addEventListener("change",()=>{const i=t.dataset.identidade;if(i.startsWith("ficha-")){const r=i.slice(6);t.value!=="Personalizada…"?(za=null,l(m=>({ficha:{...m,[r]:t.value}}))):(za=r,ja=i,C(!0));return}$&&($[i]=t.value,t.value==="Personalizada…"&&(ja=i),C(!0))})),e.querySelectorAll("[data-identidade-custom]").forEach(t=>{ja===t.dataset.identidadeCustom&&(ja=null,t.focus(),t.select()),t.addEventListener("input",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")||!$)return;$[`${i}Custom`]=t.value;const r=e.querySelector("[data-criacao-avancar]");r&&(r.disabled=!Wt($))}),t.addEventListener("change",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")){const r=i.slice(6);t.value.trim()&&(za=null,l(m=>({ficha:{...m,[r]:t.value.trim()}})));return}$&&($[`${i}Custom`]=t.value)})}),(Y=e.querySelector("#criacao-kit"))==null||Y.addEventListener("change",t=>{$&&($.kit=Number(t.target.value))}),s("[data-atributo-mais]",t=>{$&&($.atributos[t.dataset.atributoMais]+=1),C()}),s("[data-atributo-menos]",t=>{$&&($.atributos[t.dataset.atributoMenos]-=1),C()}),s("[data-evolucao-pv]",()=>{$&&($.pontosPv+=1),C()}),s("[data-evolucao-pm]",()=>{$&&($.pontosPm+=1),C()}),s("[data-evolucao-pv-menos]",()=>{$&&($.pontosPv-=1),C()}),s("[data-evolucao-pm-menos]",()=>{$&&($.pontosPm-=1),C()}),s("[data-evolucao-atributo]",t=>{$&&($.atributosPares[t.dataset.evolucaoAtributo]+=1),C()}),s("[data-evolucao-refazer]",()=>{$&&($.pontosPv=0,$.pontosPm=0,$.atributosPares={FOR:0,DES:0,INT:0,VON:0}),C()}),s("[data-criacao-voltar]",()=>{$&&($.passo-=1),C()}),s("[data-criacao-avancar]",()=>{$&&($.passo+=1),B="",C()}),s("[data-criacao-criar]",async()=>{if(!$)return;const t=$,i=ae(t),r=await Xa(p,(m,h)=>{if(m)return null;const w=h.donoId??(a.papel==="PLAYER"?a.id:null);return{ficha:we(i),recursos:Xt(i,Zt(t),w)}},a).catch(()=>!1);B=r?"":"Não deu para criar: a ficha já existe ou sem permissão.",r&&($=null),C()}),s("[data-subguia]",t=>{Ia=t.dataset.subguia,C()}),(k=e.querySelector("#ficha-dono"))==null||k.addEventListener("change",t=>{const i=t.target.value||null;l((r,m)=>({ficha:r,recursos:{...m,donoId:i}}))}),(X=e.querySelector("#ficha-nome"))==null||X.addEventListener("change",t=>{const i=t.target.value;l(r=>({ficha:r,nome:i}))}),s("[data-xp-mais]",()=>l(t=>({ficha:{...t,xp:t.xp+1}}))),s("[data-xp-menos]",()=>l(t=>({ficha:{...t,xp:Math.max(0,t.xp-1)}}))),s("[data-exaustao-mais]",()=>l(t=>({ficha:{...t,exaustao:t.exaustao+1}}))),s("[data-exaustao-menos]",()=>l(t=>({ficha:{...t,exaustao:Math.max(0,t.exaustao-1)}}))),s("[data-ficha-passo]",t=>{const[,i,r]=t.dataset.fichaPasso.split(":");v(m=>Ft(m,i,Number(r)))}),s("[data-ficha-pip]",t=>{const[,i,r]=t.dataset.fichaPip.split(":");v(m=>Bt(m,i,Number(r)))}),e.querySelectorAll("[data-ficha-valor]").forEach(t=>{let i=!1;const r=()=>{if(i)return;i=!0;const[,m]=t.dataset.fichaValor.split(":"),h=t.value;t.blur(),v(w=>_t(w,m,h)??w)};t.addEventListener("keydown",m=>{m.key==="Enter"&&(m.preventDefault(),r()),m.key==="Escape"&&(i=!0,t.blur(),C())}),t.addEventListener("blur",r)}),s("[data-talento-mostrar]",async t=>{var va,ra;const i=Number(t.dataset.talentoMostrar),m=(await ua()).get(p),h=ya(m),w=h==null?void 0:h.talentos[i];if(!m||!h||!w)return;if(!Fa(m,Q(m),a)){B="Você não acessa esta ficha.",C();return}const ea=(va=e.querySelector(`[data-talento-nome="${i}"]`))==null?void 0:va.value,U=(ra=e.querySelector(`[data-talento-texto="${i}"]`))==null?void 0:ra.value,H=(ea??w.nome).trim(),na=U??w.texto,K=H||"Talento";await R.broadcast.sendMessage(rt,{tipo:"talento-balao",tokenId:p,titulo:K,texto:na},{destination:"LOCAL"}).catch(()=>{});const fa=!m.visible||h.tipo==="ameaca",D=`${m.name||"Token"} mostrou o talento “${K}”${na.trim()?`: ${na.trim()}`:""}`;await Ha(Ba=>Ct(Ba,D,fa)).catch(()=>null)});const c=t=>l(i=>({ficha:{...i,talentos:t([...i.talentos])}}));s("[data-talento-mais]",()=>c(t=>[...t,{id:Qa("talento"),nome:"",texto:""}])),s("[data-talento-excluir]",t=>c(i=>i.filter((r,m)=>m!==Number(t.dataset.talentoExcluir)))),s("[data-talento-cima]",t=>c(i=>{const r=Number(t.dataset.talentoCima);return[i[r-1],i[r]]=[i[r],i[r-1]],i})),s("[data-talento-baixo]",t=>c(i=>{const r=Number(t.dataset.talentoBaixo);return[i[r+1],i[r]]=[i[r],i[r+1]],i}));const g=t=>{var h,w;const i=e.querySelector(`[data-talento-mostrar="${t}"]`);if(!i)return;const r=((h=e.querySelector(`[data-talento-nome="${t}"]`))==null?void 0:h.value)??"",m=((w=e.querySelector(`[data-talento-texto="${t}"]`))==null?void 0:w.value)??"";i.disabled=!(r.trim()||m.trim())};e.querySelectorAll("[data-talento-nome]").forEach(t=>{t.addEventListener("input",()=>g(Number(t.dataset.talentoNome))),t.addEventListener("change",()=>c(i=>{const r=Number(t.dataset.talentoNome);return i[r]={...i[r],nome:t.value},i}))}),e.querySelectorAll("[data-talento-texto]").forEach(t=>{t.addEventListener("input",()=>g(Number(t.dataset.talentoTexto))),t.addEventListener("change",()=>c(i=>{const r=Number(t.dataset.talentoTexto);return i[r]={...i[r],texto:t.value},i}))}),e.querySelectorAll("[data-rp]").forEach(t=>t.addEventListener("change",()=>l(i=>({ficha:{...i,rp:{...i.rp,[t.dataset.rp]:t.value}}})))),s("[data-equip-mais]",()=>l(t=>({ficha:{...t,equipamentos:[...t.equipamentos,{id:Qa("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),s("[data-equip-excluir]",t=>l(i=>({ficha:{...i,equipamentos:i.equipamentos.filter((r,m)=>m!==Number(t.dataset.equipExcluir))}}))),e.querySelectorAll("[data-equip-nome]").forEach(t=>t.addEventListener("change",()=>l(i=>{const r=[...i.equipamentos],m=Number(t.dataset.equipNome);return r[m]={...r[m],nome:t.value},{ficha:{...i,equipamentos:r}}}))),e.querySelectorAll("[data-equip-descricao]").forEach(t=>t.addEventListener("change",()=>l(i=>{const r=[...i.equipamentos],m=Number(t.dataset.equipDescricao);return r[m]={...r[m],descricao:t.value},{ficha:{...i,equipamentos:r}}}))),e.querySelectorAll("[data-riqueza]").forEach(t=>t.addEventListener("change",()=>l(i=>({ficha:{...i,riquezas:{...i.riquezas,[Number(t.dataset.riqueza)]:t.value}}}))));const x=t=>l(i=>({ficha:{...i,notas:t([...i.notas])}}));s("[data-nota-mais]",()=>x(t=>[...t,{id:Qa("nota"),titulo:"",texto:""}])),s("[data-nota-excluir]",t=>x(i=>i.filter((r,m)=>m!==Number(t.dataset.notaExcluir)))),s("[data-nota-cima]",t=>x(i=>{const r=Number(t.dataset.notaCima);return[i[r-1],i[r]]=[i[r],i[r-1]],i})),s("[data-nota-baixo]",t=>x(i=>{const r=Number(t.dataset.notaBaixo);return[i[r+1],i[r]]=[i[r],i[r+1]],i})),e.querySelectorAll("[data-nota-titulo]").forEach(t=>t.addEventListener("change",()=>x(i=>{const r=Number(t.dataset.notaTitulo);return i[r]={...i[r],titulo:t.value},i}))),e.querySelectorAll("[data-nota-texto]").forEach(t=>t.addEventListener("change",()=>x(i=>{const r=Number(t.dataset.notaTexto);return i[r]={...i[r],texto:t.value},i}))),s("[data-atributo-rolar]",t=>{const i=t.dataset.atributoRolar;A!=null&&A.rolando||(Mt.preAquecer(),wt(),(A==null?void 0:A.tokenId)===p&&A.atributo===i?A=null:(A={tokenId:p,atributo:i,conjunto:Ra,resultado:"",rolando:!1},ot=!0),N())});function N(){var m;const t=e.querySelector(".ficha-atributos"),i=ya(f);if(!t||!i){C(!0);return}(m=t.querySelector(".rolagem-atributo"))==null||m.remove(),e.querySelectorAll("[data-atributo-rolar]").forEach(h=>h.classList.toggle("sel",(A==null?void 0:A.atributo)===h.dataset.atributoRolar));const r=A?te(i,A):"";r&&t.insertAdjacentHTML("beforeend",r),ma=he(ma,(A==null?void 0:A.atributo)??null,r),r&&u(),qa()}function u(){var r,m;const t=e.querySelector("#conjunto-atributo");t&&ot&&(ot=!1,t.focus(),t.select()),t==null||t.addEventListener("input",()=>{A&&(A.conjunto=t.value)}),(r=e.querySelector("[data-atributo-cancelar]"))==null||r.addEventListener("click",()=>{A!=null&&A.rolando||(A=null,N())});const i=async()=>{const h=A;if(!h||h.tokenId!==p||h.rolando)return;if(h.conjunto=(t==null?void 0:t.value)??h.conjunto,!Lt(h.conjunto,0)){h.resultado=`Escreva o conjunto, ex.: ${Ra}.`,C(!0);return}h.rolando=!0,h.resultado="";const w=e.querySelector("[data-atributo-confirmar]");w&&(w.disabled=!0,w.textContent="Rolando…"),t&&(t.disabled=!0);const ea=e.querySelector("[data-atributo-cancelar]");ea&&(ea.disabled=!0);let U=!1;try{const H=ya(f);if(!H)throw new Error("ficha sumiu");if(!Fa(f,Q(f),a)){h.resultado="Você não acessa esta ficha.";return}const na=H.atributos[h.atributo],K=Lt(h.conjunto,na),fa=!f.visible||H.tipo==="ameaca",D=await Mt.rolar({playerId:a.id,playerName:wt(),diceNotation:K,rollTarget:fa?"gm_only":"everyone"});h.resultado=`🎲 ${h.atributo} ${K} = ${D.total}`+(D.resumo?` (${D.resumo})`:"");const va=`${f.name||"Token"} rolou ${h.atributo}: ${K} = ${D.total}`+(D.resumo?` (${D.resumo})`:"");Ha(ra=>Ct(ra,va,fa)).catch(()=>null),h.rolando=!1,U=!0,A===h&&C(!0)}catch(H){h.resultado=H instanceof ia?H.message:"Não deu para rolar pelo Dice+ agora."}finally{h.rolando=!1,!U&&A===h&&C(!0)}};(m=e.querySelector("[data-atributo-confirmar]"))==null||m.addEventListener("click",()=>{i()}),t==null||t.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),i()),h.key==="Escape"&&(h.preventDefault(),A!=null&&A.rolando||(A=null,N()))})}u(),s("[data-subida-pv]",()=>{T&&(T.pontosPv+=1),C()}),s("[data-subida-pm]",()=>{T&&(T.pontosPm+=1),C()}),s("[data-subida-pv-menos]",()=>{T&&(T.pontosPv-=1),C()}),s("[data-subida-pm-menos]",()=>{T&&(T.pontosPm-=1),C()}),s("[data-subida-atributo]",t=>{T&&(T.atributo=t.dataset.subidaAtributo),C()}),(W=e.querySelector("#subida-talento-nome"))==null||W.addEventListener("input",t=>{T&&(T.talentoNome=t.target.value)}),(ta=e.querySelector("#subida-talento-texto"))==null||ta.addEventListener("input",t=>{T&&(T.talentoTexto=t.target.value)}),s("[data-subida-depois]",()=>{T=null,C()}),s("[data-subida-aplicar]",async()=>{var r,m;if(!T)return;const t=T;t.talentoNome=((r=e.querySelector("#subida-talento-nome"))==null?void 0:r.value)??"",t.talentoTexto=((m=e.querySelector("#subida-talento-texto"))==null?void 0:m.value)??"";const i=await Xa(p,(h,w)=>h?De(h,w,t):null,a).catch(()=>!1);B=i?"":"Subida recusada: confira pontos e atributo.",i&&(T=null),C()})}function ee(o,a,e,s){var N;const n=xa("bastidores"),p=Kt(o,a),f=new Map(s.map(u=>[u.id,u.name])),l=p.filter(u=>(u.name||"").toLowerCase().includes(et.trim().toLowerCase())).map(u=>{const E=ya(u),I=ct(u),Y=Gt(e,u.id),k=Q(u);return`<button class="bastidor-linha" data-bastidor-token="${u.id}">
        ${Qt(u,u.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${P(u.name||"Token")}</span>
          <span class="sub">${E?`${E.tipo==="jogador"?"Jogador":`Ameaça · ${Na[E.categoria??"comum"]}`} · N ${E.nivel}`:"Sem ficha — clique para criar"}
          ${Y?` · ${$a(Y.grupo)}`:""}
          ${k?` · dono: ${P(f.get(k)??"jogador")}`:" · dono: mestre"}
          ${u.visible?"":" · oculto"}</span>
          ${I?`<span class="sub">PV ${I.pv}/${I.pvMax} · PM ${I.pm}/${I.pmMax} · PA ${I.pa}/${I.paMax} · PAr ${I.par}/${I.parMax}</span>`:""}
        </span>
      </button>`}).join(""),v=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      value="${P(et)}" autocomplete="off" />
    <p class="ficha-dica">${a.papel==="GM"?`${p.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${l||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(v===Ta)return;Ta=v;const c=document.activeElement,g=n.querySelector("#lista-bastidores");if(c&&n.contains(c)&&c.id==="busca-bastidores"&&g){g.innerHTML=l||'<p class="vazio grande">Nenhum token acessível.</p>',Dt(n);return}const x=n.scrollTop;n.innerHTML=v,n.scrollTop=x,(N=n.querySelector("#busca-bastidores"))==null||N.addEventListener("input",u=>{et=u.target.value,Ta="",n.querySelector("#lista-bastidores")&&ee(o,a,e,s)}),Dt(n)}function Dt(o){o.querySelectorAll("[data-bastidor-token]").forEach(a=>a.addEventListener("click",()=>{G=a.dataset.bastidorToken,$=null,T=null,B="",_="ficha",mt(),pa=0,C()}))}async function vo(){var g,x,N,u,E,I,Y,k,X,W,ta,t,i,r;const o=++Oa,a=[F,ma,Ta],e=((g=document.querySelector(".lista-combate"))==null?void 0:g.scrollTop)??0,[s,n,p,f,l]=await Promise.all([Da(),ua(),Rt(),R.player.getSelection(),oo()]);if(o!==Oa)return;const v=l.find(m=>m.id===p.id);if(v!=null&&v.name&&(Va=v.name),Tt(s),_==="iniciativa"){const m=p.papel==="GM",h=new Set(f??[]),w=S=>{var O;return Et(((O=n.get(S))==null?void 0:O.visible)??!0,p.papel)},ea={...s,participantes:s.participantes.filter(S=>w(S.tokenId))},U=$t(s,f),H=U?n.get(U):void 0,na=U?w(U):!1,K=!!U&&ha(Q(H),p),fa=s.fase==="combate"?`Rodada ${s.rodada} · <strong>${s.detentor?$a(s.detentor):"—"}</strong>`:s.fase==="encerrado"?`Encerrado (rodada ${s.rodada})`:"Preparando",D=(S,O,Z,oa,ca="")=>`<button class="controle ${ca}" id="${S}" ${Z?"":"disabled"}
       title="${P(oa)}" aria-label="${P(oa)}">${O}</button>`,va=`
    <div class="controles">
      ${s.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(S=>`
            <button class="segmento ${Ka===S?"ativo":""}"
              data-detentor="${S}" ${m?"":"disabled"}
              title="${$a(S)} abrem com a iniciativa">${$a(S)}</button>`).join("")}
        </span>
        ${D("iniciar","▶ Iniciar",m&&s.participantes.length>0,m?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal iniciar")}
      `:""}
      ${D("preparar","⚙ Preparar",m,s.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos","preparar")}
      ${D("reiniciar","↺",m&&s.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${D("encerrar","■",m&&s.fase!=="encerrado","Encerrar: sair de combate e remover os chevrons, sem apagar recursos","icone")}
      ${D("voltar-turno","↩",m&&s.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
    </div>
    ${s.fase==="combate"?`
    <div class="acoes-turno">
      ${D("passar-iniciativa","Passar iniciativa",K,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${D("perder-iniciativa","Perder iniciativa",K,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${U?`Agindo: <strong>${na?P((H==null?void 0:H.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com chevron."}</p>`:""}`,ra=S=>{const{podemAgir:O,total:Z}=Ae(ea,S),oa=s.fase==="combate"&&s.detentor===S,ca=ea.participantes.filter(d=>d.grupo===S).map(d=>{const b=n.get(d.tokenId),y=(b==null?void 0:b.name)||"Token removido",L=ke(s,d.tokenId),q=ha(Q(b),p),j=Se(S),sa=xe(S,p.papel)?ct(b):null,ba=!!sa&&zt(sa,p),wa=b&&!b.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${L} ${q?"":"sem-acoes"} ${h.has(d.tokenId)?"selecionado":""}"
             data-token="${d.tokenId}" title="${P(y)} — ${yt[L]}">
          ${Qt(b,y)}
          <span class="nome-bloco"><span class="nome">${P(y)} ${wa}</span>
            <span class="estado">${yt[L]}</span></span>
          ${q?`<button class="mini" data-mover="${d.tokenId}:${j}"
              title="Mover para ${$a(j)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${d.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${sa?eo(d.tokenId,sa,ba):""}
        </div>`}).join("");return`
    <section class="grupo ${oa?"detem":""}">
      <h2>${$a(S)} <span class="contador">${O}/${Z}</span>
        ${oa?'<span class="selo">iniciativa</span>':""}</h2>
      ${ca||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},Ba=s.participantes.filter(S=>!w(S.tokenId)).map(S=>{var O;return(O=n.get(S.tokenId))==null?void 0:O.name}).filter(S=>!!S),oe=aa?gt(Pt(s,R.room.id).filter(S=>!Ba.some(O=>S.includes(O))),p.papel):[],Ga=`
  <div class="painel${z?" lista-colapsada":""}">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados</span><span class="estado-combate">${fa}</span></span><button class="controle icone fechar" id="fechar" title="Fechar o painel" aria-label="Fechar o painel">✕</button></div>
      ${va}
      ${V?`<div class="mensagem">${P(V)}</div>`:""}
    </header>
    <button class="divisor-lista" id="alternar-lista" aria-expanded="${!z}"
      title="${z?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo"}">
      <span class="divisor-linha"></span><span class="divisor-seta">${z?"▸":"▾"}</span><span class="divisor-linha"></span>
    </button>
    <main class="lista-combate" ${z?"hidden":""}>
      ${ea.participantes.length===0?`
        <p class="vazio grande">${m?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${ra("aliados")}
      ${ra("ameacas")}
      <details class="opcoes" ${Pa?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <details class="log-interno" ${aa?"open":""}>
          <summary>📜 Log da rodada ${s.rodada}</summary>
          <ul class="log-lista">${Ua(oe.map(P))}</ul>
        </details>
        <p>Contadores (depuração): ${P(ve())}</p>
        <p>Recursos no token: selecionar abre PV acima, PM abaixo e PA/PAr à
        direita — clique no número, digite <strong>-3</strong> e Enter. Dono do
        token é quem detém a ficha. Ao passar/perder o turno, o fôlego de
        combate recupera PA/PAr cheios de quem agiu.</p>
        ${m?`
        <div class="opcoes-botoes">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>`:"<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>"}
      </details>
    </main>
  </div>`;if(Ga!==F){F=Ga,xa("iniciativa").innerHTML=Ga;const S=document.querySelector(".lista-combate");S&&S.scrollTop===0&&(S.scrollTop=e);const O=async(d,b)=>{d&&await Tt(d),V=d?"":b,M()},Z=async(d,b)=>O(await Ha(d),b);J.querySelectorAll("[data-detentor]").forEach(d=>d.addEventListener("click",()=>{Ka=d.dataset.detentor,M()})),(x=document.getElementById("iniciar"))==null||x.addEventListener("click",()=>Z(d=>Oe(d,Ka),"Não dá para iniciar: o grupo escolhido está vazio.")),(N=document.getElementById("preparar"))==null||N.addEventListener("click",async()=>{const d=await $e().catch(()=>null);if(d){const b=d.participantes.filter(y=>y.grupo==="aliados").length;V=`Preparado: ${b} Aliado(s), ${d.participantes.length-b} Ameaça(s), todos com recursos.`,M()}else V="Nada para preparar (sem tokens Character novos na cena).",M()}),(u=document.getElementById("reiniciar"))==null||u.addEventListener("click",()=>Z(je,"Nada para reiniciar.")),(E=document.getElementById("encerrar"))==null||E.addEventListener("click",()=>Z(Ve,"Combate já encerrado.")),(I=document.getElementById("voltar-turno"))==null||I.addEventListener("click",async()=>O(await ge(),"Nada para voltar.")),(Y=document.getElementById("fechar"))==null||Y.addEventListener("click",async()=>{await R.broadcast.sendMessage(rt,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const oa=d=>async()=>{const b=await Da(),y=$t(b,await R.player.getSelection().catch(()=>{}));if(!y){V="Selecione um token com chevron primeiro.",M();return}const L=(await ua()).get(y);if(!ha(Q(L),await ga())){V="Só o dono do token ou o mestre conclui este turno.",M();return}O(await Ce(y,d,(L==null?void 0:L.name)||"Token"),"Este turno já foi concluído.")};(k=document.getElementById("passar-iniciativa"))==null||k.addEventListener("click",oa("passar")),(X=document.getElementById("perder-iniciativa"))==null||X.addEventListener("click",oa("perder")),J.querySelectorAll("[data-mover]").forEach(d=>d.addEventListener("click",async b=>{b.stopPropagation();const[y,L]=d.dataset.mover.split(":"),q=(await ua()).get(y);if(!ha(Q(q),await ga())){V="Só o dono do token ou o mestre move este token.",M();return}Z(j=>ze(j,y,L),"Token já está nesse grupo.")})),J.querySelectorAll("[data-remover]").forEach(d=>d.addEventListener("click",async b=>{b.stopPropagation();const y=d.dataset.remover,L=(await ua()).get(y);if(!ha(Q(L),await ga())){V="Só o dono do token ou o mestre remove este token.",M();return}Z(q=>_e(q,[y]),"Token já saiu da iniciativa.")})),J.querySelectorAll(".linha-participante").forEach(d=>d.addEventListener("click",async()=>{const b=d.dataset.token;await R.player.select([b],!0).catch(()=>{});const y=await Da(),L=Gt(y,b),q=(await ua()).get(b);L&&L.grupo===y.detentor&&!L.agiu&&ha(Q(q),await ga())&&await Ha(j=>Pe(j,b)),M()})),(W=document.getElementById("alternar-lista"))==null||W.addEventListener("click",()=>{z=!z;const d=document.querySelector(".lista-combate"),b=document.getElementById("alternar-lista"),y=document.querySelector(".painel");if(d&&(d.hidden=z),y==null||y.classList.toggle("lista-colapsada",z),b){b.setAttribute("aria-expanded",String(!z)),b.title=z?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo";const L=b.querySelector(".divisor-seta");L&&(L.textContent=z?"▸":"▾")}F=be(F,z),pa=0,qa()}),(ta=document.querySelector(".log-interno"))==null||ta.addEventListener("toggle",async d=>{if(aa=d.target.open,!aa){F=ht(F,Ua([])),Za(!1);return}Za(!0);const b=Oa,y=await Promise.all([Da(),ua(),Rt()]).catch(()=>null);if(!y||b!==Oa||!aa)return;const[L,q,j]=y,sa=L.participantes.filter(la=>{var da;return!Et(((da=q.get(la.tokenId))==null?void 0:da.visible)??!0,j.papel)}).map(la=>{var da;return(da=q.get(la.tokenId))==null?void 0:da.name}).filter(la=>!!la),ba=gt(Pt(L,R.room.id).filter(la=>!sa.some(da=>la.includes(da))),j.papel),wa=Ua(ba.map(P)),ft=document.querySelector(".log-lista");ft&&(ft.innerHTML=wa),F=ht(jt(F,Pa,aa),wa),pa=0,qa(!0)});const ca=async(d,b)=>{V=await Ut(d,b,await ga()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",M()};J.querySelectorAll(".recursos-linha").forEach(d=>d.addEventListener("click",b=>b.stopPropagation())),J.querySelectorAll("[data-recurso-passo]").forEach(d=>d.addEventListener("click",b=>{b.stopPropagation();const[y,L,q]=d.dataset.recursoPasso.split(":");ca(y,j=>Ft(j,L,Number(q)))})),J.querySelectorAll("[data-recurso-pip]").forEach(d=>d.addEventListener("click",b=>{b.stopPropagation();const[y,L,q]=d.dataset.recursoPip.split(":");ca(y,j=>Bt(j,L,Number(q)))})),J.querySelectorAll("[data-recurso-valor]").forEach(d=>{let b=!1;const y=()=>{Ea=!0,document.activeElement!==d&&d.focus({preventScroll:!0}),d.select()};d.addEventListener("pointerdown",q=>{d.disabled||(q.preventDefault(),q.stopPropagation(),y())}),d.addEventListener("click",q=>{q.stopPropagation(),d.disabled||y()}),d.addEventListener("focus",()=>{Ea=!0,d.select()});const L=async()=>{if(b)return;const[q,j]=d.dataset.recursoValor.split(":");b=!0,Ea=!1;const sa=d.value;d.blur(),await ca(q,ba=>_t(ba,j,sa)??ba)};d.addEventListener("keydown",q=>{q.key==="Enter"&&(q.preventDefault(),L()),q.key==="Escape"&&(b=!0,Ea=!1,d.blur(),M())}),d.addEventListener("blur",()=>{b||L()})}),(t=document.querySelector(".opcoes"))==null||t.addEventListener("toggle",d=>{Pa=d.target.open,Za(Pa)}),(i=document.getElementById("ativar"))==null||i.addEventListener("click",async()=>{const d=await R.player.getSelection();if(!(d!=null&&d.length)){V="Selecione um token primeiro.",M();return}await R.scene.items.updateItems(d,b=>{for(const y of b)y.layer==="CHARACTER"&&!y.metadata[Ja]&&(y.metadata[Ja]={...Vt})}),V="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",M()}),(r=document.getElementById("remover-recursos"))==null||r.addEventListener("click",async()=>{const d=await R.player.getSelection();if(!(d!=null&&d.length)){V="Selecione um token primeiro.",M();return}await R.scene.items.updateItems(d,b=>{for(const y of b)delete y.metadata[Ja]}),V="Recursos removidos do token.",M()})}}_==="ficha"&&mo(n,p,f,l),_==="bastidores"&&ee(n,p,s,l),(a[0]!==F||a[1]!==ma||a[2]!==Ta||_!==qt)&&(qt=_,qa())}let st=0,it=null;async function bo(){var o,a;if(!(Ot(Ea,(o=document.activeElement)==null?void 0:o.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))))try{await Promise.race([fe("desenhos-painel",vo),new Promise((e,s)=>setTimeout(()=>s(new Error("leitura demorou")),3e3))]),st=0}catch(e){console.error("Degraus: painel não desenhou, tentará de novo",e),st<10&&it===null&&(st+=1,it=setTimeout(()=>{it=null,M()},600))}}const ho=ue(bo,50);function M(o=!0){var a,e;Ot(Ea,(a=document.activeElement)==null?void 0:a.tagName)&&((e=document.activeElement)!=null&&e.classList.contains("mini-valor"))||ho(o)}R.onReady(()=>{ne();let o={comHistorico:"",semHistorico:""};R.scene.onMetadataChange(n=>{const p=n,f=vt(p,bt),l=vt(p,bt,{incluirHistorico:!1}),c=_==="iniciativa"&&aa?f!==o.comHistorico:l!==o.semHistorico;o={comHistorico:f,semHistorico:l},c&&M(!1)});let a="";R.scene.items.onChange(n=>{re("eventos-itens");const p=ce("impressao-itens",()=>Nt.impressao(n,pe,{tokenFichaId:_==="ficha"?G:null}));p!==a&&(a=p,M(!1))});let e="";R.player.onChange(n=>{La={id:n.id,papel:n.role};const p=le(n);p!==e&&(e=p,M(!1))});let s="";R.party.onChange(n=>{Sa=n.map(f=>({id:f.id,name:f.name,role:f.role}));const p=de(n);p!==s&&(s=p,M(!1))}),R.scene.onReadyChange(n=>{n&&(Nt.limpar(),M())}),M()});
