var ae=Object.defineProperty;var te=(o,e,a)=>e in o?ae(o,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):o[e]=a;var Ia=(o,e,a)=>te(o,typeof e!="symbol"?e+"":e,a);import{O as M,N as Mt,X as mt,i as ee,C as oe,Y as se,Z as ie,_ as ne,a as ft,$ as Ba,b as it,a0 as re,a1 as vt,a2 as Rt,g as Ga,T as wt,Q as Dt,R as jt,o as Ot,a3 as ce,U as Vt,W as zt}from"./reconciliacao-ISODOAFR.js";/* empty css               */import{l as Ra,x as pa,q as ua,j as bt,p as $a,d as Q,a as ga,y as ht,z as $t,B as le,C as de,g as _t,f as za,u as ue,D as gt,r as pe,t as me,E as fe,F as ve,G as be,H as nt,R as Pt,c as he,I as Ht,J as ya,K as _a,L as Ca,M as qa,N as Ft,O as $e,P as ge,Q as Bt,S as rt,T as ct,U as Et,V as Ua,W as Pe,X as Ee,Y as ye,Z as yt,_ as At,$ as Gt,a0 as Ae,a1 as ke,a2 as xe,a3 as Ja,a4 as kt,a5 as Ie,m as Ya,a6 as Se,a7 as Ce,a8 as Ne,a9 as Le,aa as qe,s as Te,ab as Me,ac as Re}from"./combate-6lRwKuxx.js";const lt="com.degraus-de-dados.recursos",we="degraus-de-dados/roll-result",De="degraus-de-dados/roll-error",xt="dice-plus/isReady",It="dice-plus/validate-notation",je="dice-plus/roll-request",Oe=`${lt}/roll-result`,Ve=`${lt}/roll-error`,ze="https://dice-plus.missinglinkdev.com/manifest.json",Ta="2d8";function St(o,e){const a=o.replace(/\s+/g,"");return a?e>0?`${a}+${e}`:e<0?`${a}-${Math.abs(e)}`:a:null}class ia extends Error{constructor(e,a){super(a),this.codigo=e,this.name="ErroDicePlus"}}let _e=0;const dt=o=>`${o}-${Date.now().toString(36)}-${(_e+=1).toString(36)}-${Math.random().toString(36).slice(2,8)}`;function He(o=dt("pronto")){return{requestId:o,timestamp:Date.now()}}function Fe(o,e=dt("validar")){return{requestId:e,notation:o,timestamp:Date.now()}}function Be(o){return{rollId:o.rollId??dt("rolagem"),playerId:o.playerId,playerName:o.playerName,rollTarget:o.rollTarget??"everyone",diceNotation:o.diceNotation.trim(),showResults:o.showResults??!0,timestamp:Date.now(),source:lt}}function Ge(o){if(!o||typeof o!="object")return null;const e=o,a=e.result&&typeof e.result=="object"?e.result:e,s=typeof e.rollId=="string"?e.rollId:typeof a.rollId=="string"?a.rollId:null;if(!s)return null;const n=a.totalValue??a.total??e.totalValue??e.total,u=Number(n);if(n==null||!Number.isFinite(u))return null;const f=typeof a.rollSummary=="string"?a.rollSummary:typeof a.summary=="string"?a.summary:"";return{rollId:s,total:u,resumo:f,grupos:a.groups??null}}const Xa=`Dice+ não respondeu — ele precisa estar instalado e ativo na sala (${ze}).`;class Ue{constructor(e,a={}){Ia(this,"timeoutProntoMs");Ia(this,"timeoutRolagemMs");Ia(this,"prontoConfirmado",!1);Ia(this,"prontoPendente",null);this.transporte=e,this.timeoutProntoMs=a.timeoutProntoMs??1500,this.timeoutRolagemMs=a.timeoutRolagemMs??6e4}preAquecer(){this.pronto().catch(()=>{})}esquecerPronto(){this.prontoConfirmado=!1,this.prontoPendente=null}pronto(){if(this.prontoConfirmado)return Promise.resolve(!0);if(this.prontoPendente)return this.prontoPendente;const e=this.checarPronto().then(a=>(a&&(this.prontoConfirmado=!0),this.prontoPendente===e&&(this.prontoPendente=null),a),()=>(this.prontoPendente===e&&(this.prontoPendente=null),!1));return this.prontoPendente=e,e}async checarPronto(){const e=He();return new Promise(a=>{let s=!1;const n=c=>{s||(s=!0,clearTimeout(u),f(),a(c))},u=setTimeout(()=>n(!1),this.timeoutProntoMs),f=this.transporte.ouvir(xt,c=>{if(c==="ready"){n(!0);return}if(!c||typeof c!="object")return;const b=c;(b.ready===!0||b.status==="ready"||b.requestId===e.requestId&&"ready"in b)&&n(!0)});this.transporte.enviar(xt,e,"ALL").catch(()=>n(!1))})}async validar(e){if(!await this.pronto())throw new ia("ausente",Xa);const a=Fe(e);await new Promise((s,n)=>{let u=!1;const f=p=>{u||(u=!0,clearTimeout(c),b(),p?n(p):s())},c=setTimeout(()=>f(),this.timeoutProntoMs),b=this.transporte.ouvir(It,p=>{if(!p||typeof p!="object")return;const P=p;if(P.requestId===a.requestId)if(P.valid===!1||P.isValid===!1||P.error){const h=P.error&&typeof P.error=="object"&&typeof P.error.message=="string"?`: ${P.error.message}`:"";f(new ia("invalida",`Notação recusada pelo Dice+: ${e}${h}`))}else(P.valid===!0||P.isValid===!0)&&f()});this.transporte.enviar(It,a,"ALL").catch(()=>f())})}async rolar(e){const a=e.diceNotation.trim();if(!a)throw new ia("invalida","Escreva uma notação, ex.: 1d20+3.");const s=Be({...e,diceNotation:a});return new Promise((n,u)=>{let f=!1;const c=[],b=l=>{if(!f){f=!0,clearTimeout(P);for(const y of c)y();l()}},p=l=>{this.esquecerPronto(),b(()=>u(l))},P=setTimeout(()=>p(new ia("timeout","O Dice+ não devolveu o resultado a tempo. Tente de novo.")),this.timeoutRolagemMs),h=l=>{const y=Ge(l);y&&y.rollId===s.rollId&&b(()=>n(y))},w=l=>{if(!l||typeof l!="object")return;const y=l;if(y.rollId!==s.rollId||y.warning===!0)return;const I=typeof y.message=="string"?y.message:typeof y.error=="string"?y.error:y.error&&typeof y.error=="object"&&typeof y.error.message=="string"?y.error.message:"erro desconhecido";p(new ia("erro",`Dice+ recusou a rolagem: ${I}`))};c.push(this.transporte.ouvir(Oe,h),this.transporte.ouvir(we,h),this.transporte.ouvir(Ve,w),this.transporte.ouvir(De,w)),(async()=>{if(!await this.pronto()){p(new ia("ausente",Xa));return}f||await this.transporte.enviar(je,s,"ALL").catch(()=>p(new ia("ausente",Xa)))})()})}}const J=document.getElementById("app");document.body.classList.add("painel-iniciativa");const ka=new URLSearchParams(location.search);let _=["ficha","iniciativa","bastidores"].includes(ka.get("guia"))?ka.get("guia"):"iniciativa",G=ka.get("token")||null,Pa=ka.get("opcoes")==="1",z=ka.get("colapsado")==="1",aa=ka.get("log")==="1";J.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="iniciativa">Iniciativa</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-iniciativa" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
</div>`;const xa=o=>document.getElementById(`guia-${o}`);function ut(){J.querySelectorAll("[data-guia]").forEach(o=>{const e=o.dataset.guia===_;o.classList.toggle("ativa",e),o.setAttribute("aria-selected",String(e))}),["ficha","iniciativa","bastidores"].forEach(o=>{xa(o).hidden=o!==_})}J.querySelectorAll("[data-guia]").forEach(o=>o.addEventListener("click",()=>{_!==o.dataset.guia&&(_=o.dataset.guia,ut(),ma=0,T())}));ut();let Qa="aliados",ma=0,Ct=null;function Na(o=!1){requestAnimationFrame(()=>{const e=document.querySelector(".painel-shell");if(!e)return;const a=xa(_),s=a.querySelector(".painel"),n=a.querySelector(".lista-combate"),u=[e,a,s,n].map(p=>p?{height:p.style.height,flex:p.style.flex,overflowY:p.style.overflowY}:null),f=a.scrollTop,c=(n==null?void 0:n.scrollTop)??0;e.style.height="auto",a.style.height="auto",a.style.flex="0 0 auto",a.style.overflowY="visible",s&&(s.style.height="auto"),n&&(n.style.flex="0 0 auto",n.style.overflowY="visible");const b=Math.ceil(e.offsetHeight)+12;if([e,a,s,n].forEach((p,P)=>{const h=u[P];p&&h&&(p.style.height=h.height,p.style.flex=h.flex,p.style.overflowY=h.overflowY)}),a.scrollTop=f,n&&(n.scrollTop=c),o&&n){n.scrollTop=n.scrollHeight;const p=a.querySelector(".log-lista");p&&(p.scrollTop=p.scrollHeight)}Math.abs(b-ma)<=2||(ma=b,M.broadcast.sendMessage(it,{tipo:"painel-altura",altura:b,guia:_,token:G,colapsado:z,opcoes:Pa,log:aa},{destination:"LOCAL"}).catch(()=>{}))})}let V="",wa=0,F="";function Wa(o){F=Rt(F,Pa,aa),ma=0,Na(o)}let Ea=!1,Za=-1,Ka=null;async function Nt(o){if(!pe(o.revisao,Za))return;Za=Math.max(Za,o.revisao);const e=me(o);e!==Ka&&(Ka=e,await M.action.setBadgeText(e).catch(()=>{Ka=null}))}function E(o){return o.replace(/[&<>\"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Ut(o,e){var s;const a=o&&o.type==="IMAGE"?(s=o.image)==null?void 0:s.url:void 0;return a?`<img class="retrato" src="${E(a)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${E((e||"?").slice(0,1).toUpperCase())}</span>`}function Je(o,e,a){const s=a?"":"disabled",n=(f,c,b,p)=>`
    <span class="mini-recurso" title="${p} ${c}/${b}">
      <span class="mini-rotulo">${p}</span>
      <button class="mini-passo" data-recurso-passo="${o}:${f}:-1" ${s}
        aria-label="tirar 1 de ${p}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${f}"
        style="width:${Math.round(Ot(c,b)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${o}:${f}"
          value="${c}/${b}" ${s} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${p} ${c} de ${b}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${o}:${f}:1" ${s}
        aria-label="somar 1 de ${p}">+</button>
    </span>`,u=(f,c,b,p)=>`<span class="mini-pips" title="${p} ${c}/${b}">
      <span class="mini-rotulo">${p}</span>${Array.from({length:Math.min(b,6)},(P,h)=>`<button class="mini-pip ${f} ${h<c?"aceso":""}"
          data-recurso-pip="${o}:${f}:${h}" ${s}
          aria-label="${p} ${h+1} de ${b}${h<c?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${n("pv",e.pv,e.pvMax,"PV")}${n("pm",e.pm,e.pmMax,"PM")}
    <span class="linha-pips">${u("pa",e.pa,e.paMax,"PA")}${u("par",e.par,e.parMax,"PAr")}</span>
  </span>`}let Sa="jogo",B="",at="",k=null,tt=!1;const Lt=new Ue({enviar:(o,e,a)=>M.broadcast.sendMessage(o,e,{destination:a}),ouvir:(o,e)=>M.broadcast.onMessage(o,a=>e(a.data))});let ja=null;function qt(){return ja||(M.player.getName().then(o=>{o&&(ja=o)}).catch(()=>{}),"Jogador")}let Oa=null,fa="",La="",st=!1,Da=null,g=null;const Ye=o=>({tokenId:o,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",origem:rt[0],origemCustom:"",profissao:ct[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let q=null;const Aa=(o,e)=>o==="Personalizada…"?e.trim():o,Jt=o=>["ancestralidade","origem","profissao"].every(e=>Aa(o[e],o[`${e}Custom`])!=="");function Yt(o,e){return[...o.values()].filter(a=>a.layer==="CHARACTER").filter(a=>_a(a,Q(a),e)).sort((a,s)=>(a.name||"").localeCompare(s.name||"","pt-BR"))}function Xe(o,e){var s;const a=o.type==="IMAGE"?(s=o.image)==null?void 0:s.url:void 0;return a?`<img class="ficha-token" src="${E(a)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${E(e.slice(0,1).toUpperCase())}</span>`}function Va(o,e,a,s,n){return`<label class="ficha-rotulo">${e}</label>
  <select class="ficha-campo" data-identidade="${o}">
    ${[...a,"Personalizada…"].map(u=>`<option ${u===s?"selected":""}>${E(u)}</option>`).join("")}
  </select>
  ${s==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${o}"
        placeholder="Escreva a sua opção" value="${E(n)}" />`:""}`}function Qe(o,e){(!g||g.tokenId!==o.id)&&(g=Ye(o.id));const a=g,s=a.tipo==="ameaca"&&a.nivel>1?5:4,n=`<div class="criacao-passos">${Array.from({length:s},(P,h)=>`<i class="${h<a.passo?"on":""}"></i>`).join("")}</div>`;let u="";if(a.passo===1)u=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${E(o.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      <button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>
    </div>
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(P=>`<button data-criacao-categoria="${P}"
        class="${a.categoria===P?"sel":""}">${Ca[P]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)u=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${Va("ancestralidade","Ancestralidade",Bt,a.ancestralidade,a.ancestralidadeCustom)}
    ${Va("origem","Origem",rt,a.origem,a.origemCustom)}
    ${Va("profissao","Profissão",ct,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${Et.map((P,h)=>`<option value="${h}" ${a.kit===h?"selected":""}>${E(P.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const P=Aa(a.ancestralidade,a.ancestralidadeCustom),h=Pe[P],w=2-Ua(a.atributos);u=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${h?`; ${h} é o restrito de ${E(P)} e não recebe o ponto de ancestralidade`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${w}</strong></p>
    <div class="ficha-atributos">${qa.map(l=>`
      <div class="ficha-atributo"><span>${l}${l===h?" · restrito":""}</span>
      <b>${a.atributos[l]>0?"+":""}${a.atributos[l]}</b>
      <small>CD ${Ft(a.atributos[l])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${l}" ${Ee(a.atributos,l)?"":"disabled"}>−</button>
        <button data-atributo-mais="${l}" ${ye(a.atributos,l,P)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&s===5){const h=yt(a)-a.pontosPv-a.pontosPm,w=At(a.nivel),l=Ua(a.atributosPares);u=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${Ca[a.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${h} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${h<=0?"disabled":""}>PV + (${a.pontosPv})</button>
        <button data-evolucao-pm ${h<=0?"disabled":""}>PM + (${a.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
        <button data-evolucao-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${w-l} restantes</span></div>
      <div class="escolha-4">${qa.map(y=>{const I=a.atributos[y]+a.atributosPares[y];return`<button data-evolucao-atributo="${y}"
          ${l>=w||I>=4?"disabled":""}>${y} + (${I>0?"+":""}${I})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const P=Qt(a),h=Gt(P,Xt(a),null);u=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${Ca[a.categoria]}`}
    · ${E(P.ancestralidade)} · ${E(P.origem)} · ${E(P.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${h.pvMax}</b></div>
      <div>PM<b>${h.pmMax}</b></div><div>PA<b>${h.paMax}</b></div>
      <div>PAr<b>${h.parMax}</b></div>
    </div>
    <p class="ficha-dica">${Ae(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${E(Et[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const f=Jt(a),c=ke(a.atributos,Aa(a.ancestralidade,a.ancestralidadeCustom)),b=s<5||a.pontosPv+a.pontosPm===yt(a)&&Ua(a.atributosPares)===At(a.nivel),p=a.passo===1?!0:a.passo===2?f:a.passo===3?c:b;return`${n}${u}
  ${B?`<div class="mensagem">${E(B)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<s?`<button class="controle principal" data-criacao-avancar ${p?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${p?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Xt(o){return{pv:o.atributosPares.FOR+o.atributosPares.DES,pm:o.atributosPares.INT+o.atributosPares.VON}}function Qt(o){const e={...o.atributos};for(const a of qa)e[a]+=o.atributosPares[a];return{tipo:o.tipo,categoria:o.tipo==="ameaca"?o.categoria:null,nivel:o.tipo==="jogador"?1:o.nivel,ancestralidade:Aa(o.ancestralidade,o.ancestralidadeCustom),origem:Aa(o.origem,o.origemCustom),profissao:Aa(o.profissao,o.profissaoCustom),atributos:e,pontosPv:o.pontosPv,pontosPm:o.pontosPm,kit:o.tipo==="jogador"?o.kit:null}}function We(o,e,a){const s=a?"":"disabled",n=(f,c,b,p)=>`
    <span class="mini-recurso" title="${p} ${c}/${b}">
      <span class="mini-rotulo">${p}</span>
      <button class="mini-passo" data-ficha-passo="${o}:${f}:-1" ${s}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${f}"
        style="width:${Math.round(Ot(c,b)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${o}:${f}"
          value="${c}/${b}" ${s} autocomplete="off" spellcheck="false"
          aria-label="${p} ${c} de ${b}" /></span>
      <button class="mini-passo" data-ficha-passo="${o}:${f}:1" ${s}>+</button>
    </span>`,u=(f,c,b,p)=>`<span class="mini-pips" title="${p} ${c}/${b}">
      <span class="mini-rotulo">${p}</span>${b===0?`<span class="ficha-dica">sem ${p}</span>`:Array.from({length:Math.min(b,6)},(P,h)=>`<button class="mini-pip ${f} ${h<c?"aceso":""}"
            data-ficha-pip="${o}:${f}:${h}" ${s}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${n("pv",e.pv,e.pvMax,"PV")}${n("pm",e.pm,e.pmMax,"PM")}
    <span class="linha-pips">${u("pa",e.pa,e.paMax,"PA")}${u("par",e.par,e.parMax,"PAr")}</span>
  </div>`}function Ze(o,e){const a=e?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${a} aria-label="Acrescentar talento">+</button></div>`+o.talentos.map((s,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${n}" value="${E(s.nome)}"
        placeholder="Nome do talento" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${n}"
          ${s.nome.trim()||s.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${n}" ${n===0||!e?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${n}" ${n===o.talentos.length-1||!e?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${n}" ${a} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${n}"
      placeholder="Texto editável do talento" ${a}>${E(s.texto)}</textarea>
  </div>`).join("")}function Ke(o,e){const a=e?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${a} aria-label="Acrescentar equipamento">+</button></div>`+o.equipamentos.map((s,n)=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${n}" value="${E(s.nome)}" ${a} />
    <button class="iconbtn" data-equip-excluir="${n}" ${a} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${n}"
    placeholder="Descrição do equipamento" ${a}>${E(s.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+Me.map(({categoria:s,condicao:n})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${s}</b><small>${n}</small></div>
    <select data-riqueza="${s}" ${a}>${Re.map(u=>`<option ${o.riquezas[s]===u?"selected":""}>${u}</option>`).join("")}
    </select></div>`).join("")}function ao(o,e){const a=e?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${a} aria-label="Acrescentar nota">+</button></div>`+(o.notas.length?o.notas.map((s,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${n}" value="${E(s.titulo)}"
        placeholder="Título da nota" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${n}" ${n===0||!e?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${n}" ${n===o.notas.length-1||!e?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${n}" ${a} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${n}"
      placeholder="Texto da nota" ${a}>${E(s.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function to(o,e){(!q||q.tokenId!==o.id)&&(q={tokenId:o.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=q,s=e.nivel+1,n=xe(e),u=2-a.pontosPv-a.pontosPm,f=u===0&&(!n||a.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${s}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${e.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${u} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${u<=0?"disabled":""}>PV + (${a.pontosPv})</button>
      <button data-subida-pm ${u<=0?"disabled":""}>PM + (${a.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${n?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${qa.map(c=>`<button data-subida-atributo="${c}" class="${a.atributo===c?"sel":""}"
        ${e.atributos[c]>=4?"disabled":""}>${c} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      value="${E(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      placeholder="Texto editável">${E(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${f?"":"disabled"}>Aplicar N ${s}</button></div>
  </div>`}function Wt(o,e){const a=o.atributos[e.atributo];return`
        <div class="rolagem-atributo">
          <span class="rolagem-rotulo">${e.atributo}
            ${a>0?"+":""}${a} · conjunto</span>
          <input class="ficha-campo" id="conjunto-atributo"
            value="${E(e.conjunto)}"
            placeholder="${Ta}" autocomplete="off" spellcheck="false"
            ${e.rolando?"disabled":""}
            aria-label="Conjunto de dados para rolar ${e.atributo}, padrão ${Ta}" />
          <button class="controle principal" data-atributo-confirmar
            ${e.rolando?"disabled":""}>${e.rolando?"Rolando…":"🎲 Rolar"}</button>
          <button class="iconbtn" data-atributo-cancelar
            ${e.rolando?"disabled":""}
            aria-label="Cancelar rolagem">×</button>
          ${e.resultado?`<p class="rolagem-resultado">${E(e.resultado)}</p>`:""}
        </div>`}function eo(o,e,a,s=[]){var w;const n=xa("ficha"),u=document.activeElement;if(!st&&u&&n.contains(u)&&["INPUT","TEXTAREA","SELECT"].includes(u.tagName))return;st=!1;const f=Yt(o,e);(!G||!f.some(l=>l.id===G))&&(G=(a??[]).find(y=>f.some(I=>I.id===y))??((w=f[0])==null?void 0:w.id)??null);const c=G?o.get(G):void 0,b=f.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${f.map(l=>`<option value="${l.id}"
        ${l.id===G?"selected":""}>${E(l.name||"Token")}</option>`).join("")}
    </select>`:"";let p;if(!c)p=`<p class="vazio grande">Nenhum token acessível na cena.
      ${e.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const l=ya(c);if(!l)p=Qe(c);else{const y=nt(c)??{...wt},I=Dt(y,e)||_a(c,y.donoId,e),Y=Sa==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${l.exaustao}</span></div></div>
          ${Ze(l,I)}`:Sa==="personagem"?(e.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${y.donoId?"":"selected"}>Mestre</option>
            ${s.filter(x=>x.role!=="GM").map(x=>`<option value="${x.id}" ${y.donoId===x.id?"selected":""}>${E(x.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(x=>{const X=x==="ancestralidade"?Bt:x==="origem"?rt:ct,W=l[x],ta=Oa===x||!X.includes(W),t=x==="ancestralidade"?"Ancestralidade":x==="origem"?"Origem":"Profissão";return Va(`ficha-${x}`,t,X,ta?"Personalizada…":W,ta?W:"")+`<textarea class="ficha-campo rp" data-rp="${x}"
              placeholder="RP — como ${t.toLowerCase()} aparece no personagem"
              ${I?"":"disabled"}>${E(l.rp[x])}</textarea>`}).join(""):Sa==="itens"?Ke(l,I):ao(l,I);p=`
      <div class="ficha-cabecalho">
        ${Xe(c,c.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${E(c.name||"")}"
            ${I?"":"disabled"} aria-label="Nome" />
          <span class="sub">${E(l.ancestralidade)} · ${E(l.origem)} · ${E(l.profissao)}</span>
          <span class="sub">${l.tipo==="jogador"?"Jogador":`Ameaça · ${Ca[l.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${l.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${I?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${l.xp}/10</span>
            <button data-xp-mais ${I?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${We(c.id,y,I)}
      <div class="ficha-atributos">${qa.map(x=>`
        <button class="ficha-atributo ${(k==null?void 0:k.tokenId)===c.id&&k.atributo===x?"sel":""}"
          data-atributo-rolar="${x}" ${I?"":"disabled"}
          title="Rolar ${x} pelo Dice+ (pergunta o conjunto, padrão ${Ta})"
          aria-label="Rolar ${x} ${l.atributos[x]>0?"+":""}${l.atributos[x]} pelo Dice+">
        <span>${x} 🎲</span>
        <b>${l.atributos[x]>0?"+":""}${l.atributos[x]}</b>
        <small>CD ${Ft(l.atributos[x])}</small></button>`).join("")}
        ${(k==null?void 0:k.tokenId)===c.id?Wt(l,k):""}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${l.exaustao>0?`−${l.exaustao} degrau${l.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${I?"":"disabled"}>−</button>
          <b>${l.exaustao}</b>
          <button data-exaustao-mais ${I?"":"disabled"}>+</button>
        </span></div>
      ${$e(l)&&I?to(c,l):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([x,X])=>`<button data-subguia="${x}" class="${Sa===x?"on":""}">${X}</button>`).join("")}
      </div>
      ${Y}`}}const P=`<div class="ficha">${b}${p}
    ${B&&c&&ya(c)?`<div class="mensagem">${E(B)}</div>`:""}</div>`;if(P===fa)return;fa=P;const h=n.scrollTop;n.innerHTML=P,n.scrollTop=h,oo(o,e)}function S(o=!1){fa="",o&&(st=!0),T()}function oo(o,e){var y,I,Y,x,X,W,ta;const a=xa("ficha"),s=(t,i)=>a.querySelectorAll(t).forEach(r=>r.addEventListener("click",()=>i(r))),n=G?o.get(G):void 0;if((y=a.querySelector("#ficha-token"))==null||y.addEventListener("change",t=>{G=t.target.value,g=null,q=null,B="",k=null,S(!0)}),!n)return;const u=n.id,f=n,c=async(t,i="Só o dono do token ou o mestre edita esta ficha.")=>{B=await Ja(u,(m,$)=>m?t(m,$):null,e).catch(()=>!1)?"":i,S()},b=async t=>{B=await Ht(u,t,e).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",S()};s("[data-criacao-tipo]",t=>{g&&(g.tipo=t.dataset.criacaoTipo,g.tipo==="jogador"&&(g.nivel=1),S())}),s("[data-criacao-categoria]",t=>{g&&(g.categoria=t.dataset.criacaoCategoria),S()}),(I=a.querySelector("#criacao-nivel"))==null||I.addEventListener("change",t=>{g&&(g.nivel=Math.max(1,Math.min(12,Math.round(Number(t.target.value))||1))),S()}),a.querySelectorAll("[data-identidade]").forEach(t=>t.addEventListener("change",()=>{const i=t.dataset.identidade;if(i.startsWith("ficha-")){const r=i.slice(6);t.value!=="Personalizada…"?(Oa=null,c(m=>({ficha:{...m,[r]:t.value}}))):(Oa=r,Da=i,S(!0));return}g&&(g[i]=t.value,t.value==="Personalizada…"&&(Da=i),S(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(t=>{Da===t.dataset.identidadeCustom&&(Da=null,t.focus(),t.select()),t.addEventListener("input",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")||!g)return;g[`${i}Custom`]=t.value;const r=a.querySelector("[data-criacao-avancar]");r&&(r.disabled=!Jt(g))}),t.addEventListener("change",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")){const r=i.slice(6);t.value.trim()&&(Oa=null,c(m=>({ficha:{...m,[r]:t.value.trim()}})));return}g&&(g[`${i}Custom`]=t.value)})}),(Y=a.querySelector("#criacao-kit"))==null||Y.addEventListener("change",t=>{g&&(g.kit=Number(t.target.value))}),s("[data-atributo-mais]",t=>{g&&(g.atributos[t.dataset.atributoMais]+=1),S()}),s("[data-atributo-menos]",t=>{g&&(g.atributos[t.dataset.atributoMenos]-=1),S()}),s("[data-evolucao-pv]",()=>{g&&(g.pontosPv+=1),S()}),s("[data-evolucao-pm]",()=>{g&&(g.pontosPm+=1),S()}),s("[data-evolucao-pv-menos]",()=>{g&&(g.pontosPv-=1),S()}),s("[data-evolucao-pm-menos]",()=>{g&&(g.pontosPm-=1),S()}),s("[data-evolucao-atributo]",t=>{g&&(g.atributosPares[t.dataset.evolucaoAtributo]+=1),S()}),s("[data-evolucao-refazer]",()=>{g&&(g.pontosPv=0,g.pontosPm=0,g.atributosPares={FOR:0,DES:0,INT:0,VON:0}),S()}),s("[data-criacao-voltar]",()=>{g&&(g.passo-=1),S()}),s("[data-criacao-avancar]",()=>{g&&(g.passo+=1),B="",S()}),s("[data-criacao-criar]",async()=>{if(!g)return;const t=g,i=Qt(t),r=await Ja(u,(m,$)=>{if(m)return null;const R=$.donoId??(e.papel==="PLAYER"?e.id:null);return{ficha:Ie(i),recursos:Gt(i,Xt(t),R)}},e).catch(()=>!1);B=r?"":"Não deu para criar: a ficha já existe ou sem permissão.",r&&(g=null),S()}),s("[data-subguia]",t=>{Sa=t.dataset.subguia,S()}),(x=a.querySelector("#ficha-dono"))==null||x.addEventListener("change",t=>{const i=t.target.value||null;c((r,m)=>({ficha:r,recursos:{...m,donoId:i}}))}),(X=a.querySelector("#ficha-nome"))==null||X.addEventListener("change",t=>{const i=t.target.value;c(r=>({ficha:r,nome:i}))}),s("[data-xp-mais]",()=>c(t=>({ficha:{...t,xp:t.xp+1}}))),s("[data-xp-menos]",()=>c(t=>({ficha:{...t,xp:Math.max(0,t.xp-1)}}))),s("[data-exaustao-mais]",()=>c(t=>({ficha:{...t,exaustao:t.exaustao+1}}))),s("[data-exaustao-menos]",()=>c(t=>({ficha:{...t,exaustao:Math.max(0,t.exaustao-1)}}))),s("[data-ficha-passo]",t=>{const[,i,r]=t.dataset.fichaPasso.split(":");b(m=>Vt(m,i,Number(r)))}),s("[data-ficha-pip]",t=>{const[,i,r]=t.dataset.fichaPip.split(":");b(m=>zt(m,i,Number(r)))}),a.querySelectorAll("[data-ficha-valor]").forEach(t=>{let i=!1;const r=()=>{if(i)return;i=!0;const[,m]=t.dataset.fichaValor.split(":"),$=t.value;t.blur(),b(R=>jt(R,m,$)??R)};t.addEventListener("keydown",m=>{m.key==="Enter"&&(m.preventDefault(),r()),m.key==="Escape"&&(i=!0,t.blur(),S())}),t.addEventListener("blur",r)}),s("[data-talento-mostrar]",async t=>{var ba,ra;const i=Number(t.dataset.talentoMostrar),m=(await pa()).get(u),$=ya(m),R=$==null?void 0:$.talentos[i];if(!m||!$||!R)return;if(!_a(m,Q(m),e)){B="Você não acessa esta ficha.",S();return}const ea=(ba=a.querySelector(`[data-talento-nome="${i}"]`))==null?void 0:ba.value,U=(ra=a.querySelector(`[data-talento-texto="${i}"]`))==null?void 0:ra.value,H=(ea??R.nome).trim(),na=U??R.texto,Z=H||"Talento";await M.broadcast.sendMessage(it,{tipo:"talento-balao",tokenId:u,titulo:Z,texto:na},{destination:"LOCAL"}).catch(()=>{});const va=!m.visible||$.tipo==="ameaca",D=`${m.name||"Token"} mostrou o talento “${Z}”${na.trim()?`: ${na.trim()}`:""}`;await za(Ha=>kt(Ha,D,va)).catch(()=>null)});const p=t=>c(i=>({ficha:{...i,talentos:t([...i.talentos])}}));s("[data-talento-mais]",()=>p(t=>[...t,{id:Ya("talento"),nome:"",texto:""}])),s("[data-talento-excluir]",t=>p(i=>i.filter((r,m)=>m!==Number(t.dataset.talentoExcluir)))),s("[data-talento-cima]",t=>p(i=>{const r=Number(t.dataset.talentoCima);return[i[r-1],i[r]]=[i[r],i[r-1]],i})),s("[data-talento-baixo]",t=>p(i=>{const r=Number(t.dataset.talentoBaixo);return[i[r+1],i[r]]=[i[r],i[r+1]],i}));const P=t=>{var $,R;const i=a.querySelector(`[data-talento-mostrar="${t}"]`);if(!i)return;const r=(($=a.querySelector(`[data-talento-nome="${t}"]`))==null?void 0:$.value)??"",m=((R=a.querySelector(`[data-talento-texto="${t}"]`))==null?void 0:R.value)??"";i.disabled=!(r.trim()||m.trim())};a.querySelectorAll("[data-talento-nome]").forEach(t=>{t.addEventListener("input",()=>P(Number(t.dataset.talentoNome))),t.addEventListener("change",()=>p(i=>{const r=Number(t.dataset.talentoNome);return i[r]={...i[r],nome:t.value},i}))}),a.querySelectorAll("[data-talento-texto]").forEach(t=>{t.addEventListener("input",()=>P(Number(t.dataset.talentoTexto))),t.addEventListener("change",()=>p(i=>{const r=Number(t.dataset.talentoTexto);return i[r]={...i[r],texto:t.value},i}))}),a.querySelectorAll("[data-rp]").forEach(t=>t.addEventListener("change",()=>c(i=>({ficha:{...i,rp:{...i.rp,[t.dataset.rp]:t.value}}})))),s("[data-equip-mais]",()=>c(t=>({ficha:{...t,equipamentos:[...t.equipamentos,{id:Ya("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),s("[data-equip-excluir]",t=>c(i=>({ficha:{...i,equipamentos:i.equipamentos.filter((r,m)=>m!==Number(t.dataset.equipExcluir))}}))),a.querySelectorAll("[data-equip-nome]").forEach(t=>t.addEventListener("change",()=>c(i=>{const r=[...i.equipamentos],m=Number(t.dataset.equipNome);return r[m]={...r[m],nome:t.value},{ficha:{...i,equipamentos:r}}}))),a.querySelectorAll("[data-equip-descricao]").forEach(t=>t.addEventListener("change",()=>c(i=>{const r=[...i.equipamentos],m=Number(t.dataset.equipDescricao);return r[m]={...r[m],descricao:t.value},{ficha:{...i,equipamentos:r}}}))),a.querySelectorAll("[data-riqueza]").forEach(t=>t.addEventListener("change",()=>c(i=>({ficha:{...i,riquezas:{...i.riquezas,[Number(t.dataset.riqueza)]:t.value}}}))));const h=t=>c(i=>({ficha:{...i,notas:t([...i.notas])}}));s("[data-nota-mais]",()=>h(t=>[...t,{id:Ya("nota"),titulo:"",texto:""}])),s("[data-nota-excluir]",t=>h(i=>i.filter((r,m)=>m!==Number(t.dataset.notaExcluir)))),s("[data-nota-cima]",t=>h(i=>{const r=Number(t.dataset.notaCima);return[i[r-1],i[r]]=[i[r],i[r-1]],i})),s("[data-nota-baixo]",t=>h(i=>{const r=Number(t.dataset.notaBaixo);return[i[r+1],i[r]]=[i[r],i[r+1]],i})),a.querySelectorAll("[data-nota-titulo]").forEach(t=>t.addEventListener("change",()=>h(i=>{const r=Number(t.dataset.notaTitulo);return i[r]={...i[r],titulo:t.value},i}))),a.querySelectorAll("[data-nota-texto]").forEach(t=>t.addEventListener("change",()=>h(i=>{const r=Number(t.dataset.notaTexto);return i[r]={...i[r],texto:t.value},i}))),s("[data-atributo-rolar]",t=>{const i=t.dataset.atributoRolar;k!=null&&k.rolando||(Lt.preAquecer(),qt(),(k==null?void 0:k.tokenId)===u&&k.atributo===i?k=null:(k={tokenId:u,atributo:i,conjunto:Ta,resultado:"",rolando:!1},tt=!0),w())});function w(){var m;const t=a.querySelector(".ficha-atributos"),i=ya(f);if(!t||!i){S(!0);return}(m=t.querySelector(".rolagem-atributo"))==null||m.remove(),a.querySelectorAll("[data-atributo-rolar]").forEach($=>$.classList.toggle("sel",(k==null?void 0:k.atributo)===$.dataset.atributoRolar));const r=k?Wt(i,k):"";r&&t.insertAdjacentHTML("beforeend",r),fa=ce(fa,(k==null?void 0:k.atributo)??null,r),r&&l(),Na()}function l(){var r,m;const t=a.querySelector("#conjunto-atributo");t&&tt&&(tt=!1,t.focus(),t.select()),t==null||t.addEventListener("input",()=>{k&&(k.conjunto=t.value)}),(r=a.querySelector("[data-atributo-cancelar]"))==null||r.addEventListener("click",()=>{k!=null&&k.rolando||(k=null,w())});const i=async()=>{const $=k;if(!$||$.tokenId!==u||$.rolando)return;if($.conjunto=(t==null?void 0:t.value)??$.conjunto,!St($.conjunto,0)){$.resultado=`Escreva o conjunto, ex.: ${Ta}.`,S(!0);return}$.rolando=!0,$.resultado="";const R=a.querySelector("[data-atributo-confirmar]");R&&(R.disabled=!0,R.textContent="Rolando…"),t&&(t.disabled=!0);const ea=a.querySelector("[data-atributo-cancelar]");ea&&(ea.disabled=!0);let U=!1;try{const H=ya(f);if(!H)throw new Error("ficha sumiu");if(!_a(f,Q(f),e)){$.resultado="Você não acessa esta ficha.";return}const na=H.atributos[$.atributo],Z=St($.conjunto,na),va=!f.visible||H.tipo==="ameaca",D=await Lt.rolar({playerId:e.id,playerName:qt(),diceNotation:Z,rollTarget:va?"gm_only":"everyone"});$.resultado=`🎲 ${$.atributo} ${Z} = ${D.total}`+(D.resumo?` (${D.resumo})`:"");const ba=`${f.name||"Token"} rolou ${$.atributo}: ${Z} = ${D.total}`+(D.resumo?` (${D.resumo})`:"");za(ra=>kt(ra,ba,va)).catch(()=>null),$.rolando=!1,U=!0,k===$&&S(!0)}catch(H){$.resultado=H instanceof ia?H.message:"Não deu para rolar pelo Dice+ agora."}finally{$.rolando=!1,!U&&k===$&&S(!0)}};(m=a.querySelector("[data-atributo-confirmar]"))==null||m.addEventListener("click",()=>{i()}),t==null||t.addEventListener("keydown",$=>{$.key==="Enter"&&($.preventDefault(),i()),$.key==="Escape"&&($.preventDefault(),k!=null&&k.rolando||(k=null,w()))})}l(),s("[data-subida-pv]",()=>{q&&(q.pontosPv+=1),S()}),s("[data-subida-pm]",()=>{q&&(q.pontosPm+=1),S()}),s("[data-subida-pv-menos]",()=>{q&&(q.pontosPv-=1),S()}),s("[data-subida-pm-menos]",()=>{q&&(q.pontosPm-=1),S()}),s("[data-subida-atributo]",t=>{q&&(q.atributo=t.dataset.subidaAtributo),S()}),(W=a.querySelector("#subida-talento-nome"))==null||W.addEventListener("input",t=>{q&&(q.talentoNome=t.target.value)}),(ta=a.querySelector("#subida-talento-texto"))==null||ta.addEventListener("input",t=>{q&&(q.talentoTexto=t.target.value)}),s("[data-subida-depois]",()=>{q=null,S()}),s("[data-subida-aplicar]",async()=>{var r,m;if(!q)return;const t=q;t.talentoNome=((r=a.querySelector("#subida-talento-nome"))==null?void 0:r.value)??"",t.talentoTexto=((m=a.querySelector("#subida-talento-texto"))==null?void 0:m.value)??"";const i=await Ja(u,($,R)=>$?Se($,R,t):null,e).catch(()=>!1);B=i?"":"Subida recusada: confira pontos e atributo.",i&&(q=null),S()})}function Zt(o,e,a,s){var w;const n=xa("bastidores"),u=Yt(o,e),f=new Map(s.map(l=>[l.id,l.name])),c=u.filter(l=>(l.name||"").toLowerCase().includes(at.trim().toLowerCase())).map(l=>{const y=ya(l),I=nt(l),Y=_t(a,l.id),x=Q(l);return`<button class="bastidor-linha" data-bastidor-token="${l.id}">
        ${Ut(l,l.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${E(l.name||"Token")}</span>
          <span class="sub">${y?`${y.tipo==="jogador"?"Jogador":`Ameaça · ${Ca[y.categoria??"comum"]}`} · N ${y.nivel}`:"Sem ficha — clique para criar"}
          ${Y?` · ${ga(Y.grupo)}`:""}
          ${x?` · dono: ${E(f.get(x)??"jogador")}`:" · dono: mestre"}
          ${l.visible?"":" · oculto"}</span>
          ${I?`<span class="sub">PV ${I.pv}/${I.pvMax} · PM ${I.pm}/${I.pmMax} · PA ${I.pa}/${I.paMax} · PAr ${I.par}/${I.parMax}</span>`:""}
        </span>
      </button>`}).join(""),b=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      value="${E(at)}" autocomplete="off" />
    <p class="ficha-dica">${e.papel==="GM"?`${u.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${c||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(b===La)return;La=b;const p=document.activeElement,P=n.querySelector("#lista-bastidores");if(p&&n.contains(p)&&p.id==="busca-bastidores"&&P){P.innerHTML=c||'<p class="vazio grande">Nenhum token acessível.</p>',Tt(n);return}const h=n.scrollTop;n.innerHTML=b,n.scrollTop=h,(w=n.querySelector("#busca-bastidores"))==null||w.addEventListener("input",l=>{at=l.target.value,La="",n.querySelector("#lista-bastidores")&&Zt(o,e,a,s)}),Tt(n)}function Tt(o){o.querySelectorAll("[data-bastidor-token]").forEach(e=>e.addEventListener("click",()=>{G=e.dataset.bastidorToken,g=null,q=null,B="",_="ficha",ut(),ma=0,S()}))}async function so(){var P,h,w,l,y,I,Y,x,X,W,ta,t,i,r;const o=++wa,e=[F,fa,La],a=((P=document.querySelector(".lista-combate"))==null?void 0:P.scrollTop)??0,[s,n,u,f,c]=await Promise.all([Ra(),pa(),ua(),M.player.getSelection(),M.party.getPlayers().catch(()=>[])]);if(o!==wa)return;const b=c.find(m=>m.id===u.id);if(b!=null&&b.name&&(ja=b.name),Nt(s),_==="iniciativa"){const m=u.papel==="GM",$=new Set(f??[]),R=C=>{var j;return gt(((j=n.get(C))==null?void 0:j.visible)??!0,u.papel)},ea={...s,participantes:s.participantes.filter(C=>R(C.tokenId))},U=bt(s,f),H=U?n.get(U):void 0,na=U?R(U):!1,Z=!!U&&$a(Q(H),u),va=s.fase==="combate"?`Rodada ${s.rodada} · <strong>${s.detentor?ga(s.detentor):"—"}</strong>`:s.fase==="encerrado"?`Encerrado (rodada ${s.rodada})`:"Preparando",D=(C,j,K,oa,ca="")=>`<button class="controle ${ca}" id="${C}" ${K?"":"disabled"}
       title="${E(oa)}" aria-label="${E(oa)}">${j}</button>`,ba=`
    <div class="controles">
      ${s.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(C=>`
            <button class="segmento ${Qa===C?"ativo":""}"
              data-detentor="${C}" ${m?"":"disabled"}
              title="${ga(C)} abrem com a iniciativa">${ga(C)}</button>`).join("")}
        </span>
        ${D("iniciar","▶ Iniciar",m&&s.participantes.length>0,m?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal iniciar")}
      `:""}
      ${D("preparar","⚙ Preparar",m,s.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos","preparar")}
      ${D("reiniciar","↺",m&&s.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${D("encerrar","■",m&&s.fase!=="encerrado","Encerrar: sair de combate e remover as luzes, sem apagar recursos","icone")}
      ${D("voltar-turno","↩",m&&s.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
    </div>
    ${s.fase==="combate"?`
    <div class="acoes-turno">
      ${D("passar-iniciativa","Passar iniciativa",Z,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${D("perder-iniciativa","Perder iniciativa",Z,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${U?`Agindo: <strong>${na?E((H==null?void 0:H.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com luz."}</p>`:""}`,ra=C=>{const{podemAgir:j,total:K}=fe(ea,C),oa=s.fase==="combate"&&s.detentor===C,ca=ea.participantes.filter(d=>d.grupo===C).map(d=>{const v=n.get(d.tokenId),A=(v==null?void 0:v.name)||"Token removido",N=ve(s,d.tokenId),L=$a(Q(v),u),O=ge(C),sa=be(C,u.papel)?nt(v):null,ha=!!sa&&Dt(sa,u),Ma=v&&!v.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${N} ${L?"":"sem-acoes"} ${$.has(d.tokenId)?"selecionado":""}"
             data-token="${d.tokenId}" title="${E(A)} — ${Pt[N]}">
          ${Ut(v,A)}
          <span class="nome-bloco"><span class="nome">${E(A)} ${Ma}</span>
            <span class="estado">${Pt[N]}</span></span>
          ${L?`<button class="mini" data-mover="${d.tokenId}:${O}"
              title="Mover para ${ga(O)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${d.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${sa?Je(d.tokenId,sa,ha):""}
        </div>`}).join("");return`
    <section class="grupo ${oa?"detem":""}">
      <h2>${ga(C)} <span class="contador">${j}/${K}</span>
        ${oa?'<span class="selo">iniciativa</span>':""}</h2>
      ${ca||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},Ha=s.participantes.filter(C=>!R(C.tokenId)).map(C=>{var j;return(j=n.get(C.tokenId))==null?void 0:j.name}).filter(C=>!!C),Kt=aa?ht($t(s,M.room.id).filter(C=>!Ha.some(j=>C.includes(j))),u.papel):[],Fa=`
  <div class="painel${z?" lista-colapsada":""}">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados</span><span class="estado-combate">${va}</span></span><button class="controle icone fechar" id="fechar" title="Fechar o painel" aria-label="Fechar o painel">✕</button></div>
      ${ba}
      ${V?`<div class="mensagem">${E(V)}</div>`:""}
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
          <ul class="log-lista">${Ba(Kt.map(E))}</ul>
        </details>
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
  </div>`;if(Fa!==F){F=Fa,xa("iniciativa").innerHTML=Fa;const C=document.querySelector(".lista-combate");C&&C.scrollTop===0&&(C.scrollTop=a);const j=async(d,v)=>{d&&await Nt(d),V=d?"":v,T()},K=async(d,v)=>j(await za(d),v);J.querySelectorAll("[data-detentor]").forEach(d=>d.addEventListener("click",()=>{Qa=d.dataset.detentor,T()})),(h=document.getElementById("iniciar"))==null||h.addEventListener("click",()=>K(d=>Ce(d,Qa),"Não dá para iniciar: o grupo escolhido está vazio.")),(w=document.getElementById("preparar"))==null||w.addEventListener("click",async()=>{const d=await le().catch(()=>null);if(d){const v=d.participantes.filter(A=>A.grupo==="aliados").length;V=`Preparado: ${v} Aliado(s), ${d.participantes.length-v} Ameaça(s), todos com recursos.`,T()}else V="Nada para preparar (sem tokens Character novos na cena).",T()}),(l=document.getElementById("reiniciar"))==null||l.addEventListener("click",()=>K(Ne,"Nada para reiniciar.")),(y=document.getElementById("encerrar"))==null||y.addEventListener("click",()=>K(Le,"Combate já encerrado.")),(I=document.getElementById("voltar-turno"))==null||I.addEventListener("click",async()=>j(await de(),"Nada para voltar.")),(Y=document.getElementById("fechar"))==null||Y.addEventListener("click",async()=>{await M.broadcast.sendMessage(it,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const oa=d=>async()=>{const v=await Ra(),A=bt(v,await M.player.getSelection().catch(()=>{}));if(!A){V="Selecione um token com luz primeiro.",T();return}const N=(await pa()).get(A);if(!$a(Q(N),await ua())){V="Só o dono do token ou o mestre conclui este turno.",T();return}j(await he(A,d,(N==null?void 0:N.name)||"Token"),"Este turno já foi concluído.")};(x=document.getElementById("passar-iniciativa"))==null||x.addEventListener("click",oa("passar")),(X=document.getElementById("perder-iniciativa"))==null||X.addEventListener("click",oa("perder")),J.querySelectorAll("[data-mover]").forEach(d=>d.addEventListener("click",async v=>{v.stopPropagation();const[A,N]=d.dataset.mover.split(":"),L=(await pa()).get(A);if(!$a(Q(L),await ua())){V="Só o dono do token ou o mestre move este token.",T();return}K(O=>qe(O,A,N),"Token já está nesse grupo.")})),J.querySelectorAll("[data-remover]").forEach(d=>d.addEventListener("click",async v=>{v.stopPropagation();const A=d.dataset.remover,N=(await pa()).get(A);if(!$a(Q(N),await ua())){V="Só o dono do token ou o mestre remove este token.",T();return}K(L=>Te(L,[A]),"Token já saiu da iniciativa.")})),J.querySelectorAll(".linha-participante").forEach(d=>d.addEventListener("click",async()=>{const v=d.dataset.token;await M.player.select([v],!0).catch(()=>{});const A=await Ra(),N=_t(A,v),L=(await pa()).get(v);N&&N.grupo===A.detentor&&!N.agiu&&$a(Q(L),await ua())&&await za(O=>ue(O,v)),T()})),(W=document.getElementById("alternar-lista"))==null||W.addEventListener("click",()=>{z=!z;const d=document.querySelector(".lista-combate"),v=document.getElementById("alternar-lista"),A=document.querySelector(".painel");if(d&&(d.hidden=z),A==null||A.classList.toggle("lista-colapsada",z),v){v.setAttribute("aria-expanded",String(!z)),v.title=z?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo";const N=v.querySelector(".divisor-seta");N&&(N.textContent=z?"▸":"▾")}F=re(F,z),ma=0,Na()}),(ta=document.querySelector(".log-interno"))==null||ta.addEventListener("toggle",async d=>{if(aa=d.target.open,!aa){F=vt(F,Ba([])),Wa(!1);return}Wa(!0);const v=wa,A=await Promise.all([Ra(),pa(),ua()]).catch(()=>null);if(!A||v!==wa||!aa)return;const[N,L,O]=A,sa=N.participantes.filter(la=>{var da;return!gt(((da=L.get(la.tokenId))==null?void 0:da.visible)??!0,O.papel)}).map(la=>{var da;return(da=L.get(la.tokenId))==null?void 0:da.name}).filter(la=>!!la),ha=ht($t(N,M.room.id).filter(la=>!sa.some(da=>la.includes(da))),O.papel),Ma=Ba(ha.map(E)),pt=document.querySelector(".log-lista");pt&&(pt.innerHTML=Ma),F=vt(Rt(F,Pa,aa),Ma),ma=0,Na(!0)});const ca=async(d,v)=>{V=await Ht(d,v,await ua()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",T()};J.querySelectorAll(".recursos-linha").forEach(d=>d.addEventListener("click",v=>v.stopPropagation())),J.querySelectorAll("[data-recurso-passo]").forEach(d=>d.addEventListener("click",v=>{v.stopPropagation();const[A,N,L]=d.dataset.recursoPasso.split(":");ca(A,O=>Vt(O,N,Number(L)))})),J.querySelectorAll("[data-recurso-pip]").forEach(d=>d.addEventListener("click",v=>{v.stopPropagation();const[A,N,L]=d.dataset.recursoPip.split(":");ca(A,O=>zt(O,N,Number(L)))})),J.querySelectorAll("[data-recurso-valor]").forEach(d=>{let v=!1;const A=()=>{Ea=!0,document.activeElement!==d&&d.focus({preventScroll:!0}),d.select()};d.addEventListener("pointerdown",L=>{d.disabled||(L.preventDefault(),L.stopPropagation(),A())}),d.addEventListener("click",L=>{L.stopPropagation(),d.disabled||A()}),d.addEventListener("focus",()=>{Ea=!0,d.select()});const N=async()=>{if(v)return;const[L,O]=d.dataset.recursoValor.split(":");v=!0,Ea=!1;const sa=d.value;d.blur(),await ca(L,ha=>jt(ha,O,sa)??ha)};d.addEventListener("keydown",L=>{L.key==="Enter"&&(L.preventDefault(),N()),L.key==="Escape"&&(v=!0,Ea=!1,d.blur(),T())}),d.addEventListener("blur",()=>{v||N()})}),(t=document.querySelector(".opcoes"))==null||t.addEventListener("toggle",d=>{Pa=d.target.open,Wa(Pa)}),(i=document.getElementById("ativar"))==null||i.addEventListener("click",async()=>{const d=await M.player.getSelection();if(!(d!=null&&d.length)){V="Selecione um token primeiro.",T();return}await M.scene.items.updateItems(d,v=>{for(const A of v)A.layer==="CHARACTER"&&!A.metadata[Ga]&&(A.metadata[Ga]={...wt})}),V="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",T()}),(r=document.getElementById("remover-recursos"))==null||r.addEventListener("click",async()=>{const d=await M.player.getSelection();if(!(d!=null&&d.length)){V="Selecione um token primeiro.",T();return}await M.scene.items.updateItems(d,v=>{for(const A of v)delete A.metadata[Ga]}),V="Recursos removidos do token.",T()})}}_==="ficha"&&eo(n,u,f,c),_==="bastidores"&&Zt(n,u,s,c),(e[0]!==F||e[1]!==fa||e[2]!==La||_!==Ct)&&(Ct=_,Na())}let et=0,ot=null;async function io(){var o,e;if(!(Mt(Ea,(o=document.activeElement)==null?void 0:o.tagName)&&((e=document.activeElement)!=null&&e.classList.contains("mini-valor"))))try{await Promise.race([so(),new Promise((a,s)=>setTimeout(()=>s(new Error("leitura demorou")),3e3))]),et=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),et<10&&ot===null&&(et+=1,ot=setTimeout(()=>{ot=null,T()},600))}}const no=ne(io,50);function T(o=!0){var e,a;Mt(Ea,(e=document.activeElement)==null?void 0:e.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))||no(o)}M.onReady(()=>{let o={comHistorico:"",semHistorico:""};M.scene.onMetadataChange(n=>{const u=n,f=mt(u,ft),c=mt(u,ft,{incluirHistorico:!1}),p=_==="iniciativa"&&aa?f!==o.comHistorico:c!==o.semHistorico;o={comHistorico:f,semHistorico:c},p&&T(!1)});let e="";M.scene.items.onChange(n=>{const u=ee(n,oe,{tokenFichaId:_==="ficha"?G:null});u!==e&&(e=u,T(!1))});let a="";M.player.onChange(n=>{const u=se(n);u!==a&&(a=u,T(!1))});let s="";M.party.onChange(n=>{const u=ie(n);u!==s&&(s=u,T(!1))}),M.scene.onReadyChange(n=>{n&&T()}),T()});
