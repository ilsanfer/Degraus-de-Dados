var Jt=Object.defineProperty;var Yt=(e,o,a)=>o in e?Jt(e,o,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[o]=a;var _a=(e,o,a)=>Yt(e,typeof o!="symbol"?o+"":o,a);import{M as St,O as q,W as Xt,i as Qt,C as Wt,X as Zt,Y as Kt,Z as ae,a as te,_ as Fa,b as ot,$ as ee,a0 as ut,a1 as Nt,f as Ba,R as Ct,N as Lt,Q as Tt,l as Mt,T as qt,U as Rt}from"./reconciliacao-CY9FAvbN.js";/* empty css               */import{l as Ta,x as sa,q as ua,j as pt,p as va,d as Q,a as fa,y as mt,z as vt,B as oe,C as se,g as wt,f as Oa,u as ie,D as ft,r as ne,t as re,E as ce,F as le,G as de,H as st,R as bt,c as ue,I as Dt,J as Ia,K as ja,L as Aa,M as Sa,N as Ot,O as pe,P as me,Q as jt,S as it,T as nt,U as $t,V as Ga,W as ve,X as fe,Y as be,Z as ht,_ as gt,$ as Vt,a0 as $e,a1 as he,a2 as ge,a3 as Ha,a4 as Et,a5 as Ee,m as Ua,a6 as ye,a7 as Pe,a8 as Ae,a9 as ke,aa as xe,s as Ie,ab as Se,ac as Ne}from"./combate-CIiOeESF.js";const rt="com.degraus-de-dados.recursos",Ce="degraus-de-dados/roll-result",Le="degraus-de-dados/roll-error",yt="dice-plus/isReady",Pt="dice-plus/validate-notation",Te="dice-plus/roll-request",Me=`${rt}/roll-result`,qe=`${rt}/roll-error`,Re="https://dice-plus.missinglinkdev.com/manifest.json",ka="2d8";function At(e,o){const a=e.replace(/\s+/g,"");return a?o>0?`${a}+${o}`:o<0?`${a}-${Math.abs(o)}`:a:null}class oa extends Error{constructor(o,a){super(a),this.codigo=o,this.name="ErroDicePlus"}}let we=0;const ct=e=>`${e}-${Date.now().toString(36)}-${(we+=1).toString(36)}-${Math.random().toString(36).slice(2,8)}`;function De(e=ct("pronto")){return{requestId:e,timestamp:Date.now()}}function Oe(e,o=ct("validar")){return{requestId:o,notation:e,timestamp:Date.now()}}function je(e){return{rollId:e.rollId??ct("rolagem"),playerId:e.playerId,playerName:e.playerName,rollTarget:e.rollTarget??"everyone",diceNotation:e.diceNotation.trim(),showResults:e.showResults??!0,timestamp:Date.now(),source:rt}}function Ve(e){if(!e||typeof e!="object")return null;const o=e,a=o.result&&typeof o.result=="object"?o.result:o,s=typeof o.rollId=="string"?o.rollId:typeof a.rollId=="string"?a.rollId:null;if(!s)return null;const n=a.totalValue??a.total??o.totalValue??o.total,l=Number(n);if(n==null||!Number.isFinite(l))return null;const u=typeof a.rollSummary=="string"?a.rollSummary:typeof a.summary=="string"?a.summary:"";return{rollId:s,total:l,resumo:u,grupos:a.groups??null}}const Ja=`Dice+ não respondeu — ele precisa estar instalado e ativo na sala (${Re}).`;class ze{constructor(o,a={}){_a(this,"timeoutProntoMs");_a(this,"timeoutRolagemMs");this.transporte=o,this.timeoutProntoMs=a.timeoutProntoMs??1500,this.timeoutRolagemMs=a.timeoutRolagemMs??6e4}async pronto(){const o=De();return new Promise(a=>{let s=!1;const n=p=>{s||(s=!0,clearTimeout(l),u(),a(p))},l=setTimeout(()=>n(!1),this.timeoutProntoMs),u=this.transporte.ouvir(yt,p=>{if(p==="ready"){n(!0);return}if(!p||typeof p!="object")return;const $=p;($.ready===!0||$.status==="ready"||$.requestId===o.requestId&&"ready"in $)&&n(!0)});this.transporte.enviar(yt,o,"ALL").catch(()=>n(!1))})}async validar(o){if(!await this.pronto())throw new oa("ausente",Ja);const a=Oe(o);await new Promise((s,n)=>{let l=!1;const u=m=>{l||(l=!0,clearTimeout(p),$(),m?n(m):s())},p=setTimeout(()=>u(),this.timeoutProntoMs),$=this.transporte.ouvir(Pt,m=>{if(!m||typeof m!="object")return;const b=m;if(b.requestId===a.requestId)if(b.valid===!1||b.isValid===!1||b.error){const f=b.error&&typeof b.error=="object"&&typeof b.error.message=="string"?`: ${b.error.message}`:"";u(new oa("invalida",`Notação recusada pelo Dice+: ${o}${f}`))}else(b.valid===!0||b.isValid===!0)&&u()});this.transporte.enviar(Pt,a,"ALL").catch(()=>u())})}async rolar(o){const a=o.diceNotation.trim();if(!a)throw new oa("invalida","Escreva uma notação, ex.: 1d20+3.");const s=je({...o,diceNotation:a});return new Promise((n,l)=>{let u=!1;const p=[],$=L=>{if(!u){u=!0,clearTimeout(m);for(const r of p)r();L()}},m=setTimeout(()=>$(()=>l(new oa("timeout","O Dice+ não devolveu o resultado a tempo. Tente de novo."))),this.timeoutRolagemMs),b=L=>{const r=Ve(L);r&&r.rollId===s.rollId&&$(()=>n(r))},f=L=>{if(!L||typeof L!="object")return;const r=L;if(r.rollId!==s.rollId||r.warning===!0)return;const N=typeof r.message=="string"?r.message:typeof r.error=="string"?r.error:r.error&&typeof r.error=="object"&&typeof r.error.message=="string"?r.error.message:"erro desconhecido";$(()=>l(new oa("erro",`Dice+ recusou a rolagem: ${N}`)))};p.push(this.transporte.ouvir(Me,b),this.transporte.ouvir(Ce,b),this.transporte.ouvir(qe,f),this.transporte.ouvir(Le,f)),(async()=>{if(!await this.pronto()){$(()=>l(new oa("ausente",Ja)));return}u||await this.transporte.enviar(Te,s,"ALL").catch(()=>$(()=>l(new oa("ausente",Ja))))})()})}}const J=document.getElementById("app");document.body.classList.add("painel-iniciativa");const ga=new URLSearchParams(location.search);let F=["ficha","iniciativa","bastidores"].includes(ga.get("guia"))?ga.get("guia"):"iniciativa",H=ga.get("token")||null,ba=ga.get("opcoes")==="1",V=ga.get("colapsado")==="1",ia=ga.get("log")==="1";J.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="iniciativa">Iniciativa</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-iniciativa" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
</div>`;const Ea=e=>document.getElementById(`guia-${e}`);function lt(){J.querySelectorAll("[data-guia]").forEach(e=>{const o=e.dataset.guia===F;e.classList.toggle("ativa",o),e.setAttribute("aria-selected",String(o))}),["ficha","iniciativa","bastidores"].forEach(e=>{Ea(e).hidden=e!==F})}J.querySelectorAll("[data-guia]").forEach(e=>e.addEventListener("click",()=>{F!==e.dataset.guia&&(F=e.dataset.guia,lt(),pa=0,M())}));lt();let Ya="aliados",pa=0,kt=null;function Ra(e=!1){requestAnimationFrame(()=>{const o=document.querySelector(".painel-shell");if(!o)return;const a=Ea(F),s=a.querySelector(".painel"),n=a.querySelector(".lista-combate"),l=[o,a,s,n].map(m=>m?{height:m.style.height,flex:m.style.flex,overflowY:m.style.overflowY}:null),u=a.scrollTop,p=(n==null?void 0:n.scrollTop)??0;o.style.height="auto",a.style.height="auto",a.style.flex="0 0 auto",a.style.overflowY="visible",s&&(s.style.height="auto"),n&&(n.style.flex="0 0 auto",n.style.overflowY="visible");const $=Math.ceil(o.offsetHeight)+12;if([o,a,s,n].forEach((m,b)=>{const f=l[b];m&&f&&(m.style.height=f.height,m.style.flex=f.flex,m.style.overflowY=f.overflowY)}),a.scrollTop=u,n&&(n.scrollTop=p),e&&n){n.scrollTop=n.scrollHeight;const m=a.querySelector(".log-lista");m&&(m.scrollTop=m.scrollHeight)}Math.abs($-pa)<=2||(pa=$,q.broadcast.sendMessage(ot,{tipo:"painel-altura",altura:$,guia:F,token:H,colapsado:V,opcoes:ba,log:ia},{destination:"LOCAL"}).catch(()=>{}))})}let j="",Ma=0,B="";function Xa(e){B=Nt(B,ba,ia),pa=0,Ra(e)}let $a=!1,Qa=-1,Wa=null;async function xt(e){if(!ne(e.revisao,Qa))return;Qa=Math.max(Qa,e.revisao);const o=re(e);o!==Wa&&(Wa=o,await q.action.setBadgeText(o).catch(()=>{Wa=null}))}function E(e){return e.replace(/[&<>\"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o])}function zt(e,o){var s;const a=e&&e.type==="IMAGE"?(s=e.image)==null?void 0:s.url:void 0;return a?`<img class="retrato" src="${E(a)}" alt="" loading="eager" decoding="sync" />`:`<span class="retrato retrato-letra">${E((o||"?").slice(0,1).toUpperCase())}</span>`}function _e(e,o,a){const s=a?"":"disabled",n=(u,p,$,m)=>`
    <span class="mini-recurso" title="${m} ${p}/${$}">
      <span class="mini-rotulo">${m}</span>
      <button class="mini-passo" data-recurso-passo="${e}:${u}:-1" ${s}
        aria-label="tirar 1 de ${m}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${u}"
        style="width:${Math.round(Mt(p,$)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${e}:${u}"
          value="${p}/${$}" ${s} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${m} ${p} de ${$}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${e}:${u}:1" ${s}
        aria-label="somar 1 de ${m}">+</button>
    </span>`,l=(u,p,$,m)=>`<span class="mini-pips" title="${m} ${p}/${$}">
      <span class="mini-rotulo">${m}</span>${Array.from({length:Math.min($,6)},(b,f)=>`<button class="mini-pip ${u} ${f<p?"aceso":""}"
          data-recurso-pip="${e}:${u}:${f}" ${s}
          aria-label="${m} ${f+1} de ${$}${f<p?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${n("pv",o.pv,o.pvMax,"PV")}${n("pm",o.pm,o.pmMax,"PM")}
    <span class="linha-pips">${l("pa",o.pa,o.paMax,"PA")}${l("par",o.par,o.parMax,"PAr")}</span>
  </span>`}let Pa="jogo",G="",Za="",y=null,Ka=!1,wa=null,Na="",xa="",et=!1,qa=null,g=null;const Fe=e=>({tokenId:e,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",origem:it[0],origemCustom:"",profissao:nt[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let T=null;const ha=(e,o)=>e==="Personalizada…"?o.trim():e,_t=e=>["ancestralidade","origem","profissao"].every(o=>ha(e[o],e[`${o}Custom`])!=="");function Ft(e,o){return[...e.values()].filter(a=>a.layer==="CHARACTER").filter(a=>ja(a,Q(a),o)).sort((a,s)=>(a.name||"").localeCompare(s.name||"","pt-BR"))}function Be(e,o){var s;const a=e.type==="IMAGE"?(s=e.image)==null?void 0:s.url:void 0;return a?`<img class="ficha-token" src="${E(a)}" alt="" />`:`<span class="ficha-token ficha-token-letra">${E(o.slice(0,1).toUpperCase())}</span>`}function Da(e,o,a,s,n){return`<label class="ficha-rotulo">${o}</label>
  <select class="ficha-campo" data-identidade="${e}">
    ${[...a,"Personalizada…"].map(l=>`<option ${l===s?"selected":""}>${E(l)}</option>`).join("")}
  </select>
  ${s==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${e}"
        placeholder="Escreva a sua opção" value="${E(n)}" />`:""}`}function Ge(e,o){(!g||g.tokenId!==e.id)&&(g=Fe(e.id));const a=g,s=a.tipo==="ameaca"&&a.nivel>1?5:4,n=`<div class="criacao-passos">${Array.from({length:s},(b,f)=>`<i class="${f<a.passo?"on":""}"></i>`).join("")}</div>`;let l="";if(a.passo===1)l=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${E(e.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      <button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>
    </div>
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(b=>`<button data-criacao-categoria="${b}"
        class="${a.categoria===b?"sel":""}">${Aa[b]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)l=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${Da("ancestralidade","Ancestralidade",jt,a.ancestralidade,a.ancestralidadeCustom)}
    ${Da("origem","Origem",it,a.origem,a.origemCustom)}
    ${Da("profissao","Profissão",nt,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${$t.map((b,f)=>`<option value="${f}" ${a.kit===f?"selected":""}>${E(b.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const b=ha(a.ancestralidade,a.ancestralidadeCustom),f=ve[b],L=2-Ga(a.atributos);l=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${f?`; ${f} é o restrito de ${E(b)} e não recebe o ponto de ancestralidade`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${L}</strong></p>
    <div class="ficha-atributos">${Sa.map(r=>`
      <div class="ficha-atributo"><span>${r}${r===f?" · restrito":""}</span>
      <b>${a.atributos[r]>0?"+":""}${a.atributos[r]}</b>
      <small>CD ${Ot(a.atributos[r])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${r}" ${fe(a.atributos,r)?"":"disabled"}>−</button>
        <button data-atributo-mais="${r}" ${be(a.atributos,r,b)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&s===5){const f=ht(a)-a.pontosPv-a.pontosPm,L=gt(a.nivel),r=Ga(a.atributosPares);l=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${Aa[a.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${f} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${f<=0?"disabled":""}>PV + (${a.pontosPv})</button>
        <button data-evolucao-pm ${f<=0?"disabled":""}>PM + (${a.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
        <button data-evolucao-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${L-r} restantes</span></div>
      <div class="escolha-4">${Sa.map(N=>{const x=a.atributos[N]+a.atributosPares[N];return`<button data-evolucao-atributo="${N}"
          ${r>=L||x>=4?"disabled":""}>${N} + (${x>0?"+":""}${x})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const b=Gt(a),f=Vt(b,Bt(a),null);l=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${Aa[a.categoria]}`}
    · ${E(b.ancestralidade)} · ${E(b.origem)} · ${E(b.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${f.pvMax}</b></div>
      <div>PM<b>${f.pmMax}</b></div><div>PA<b>${f.paMax}</b></div>
      <div>PAr<b>${f.parMax}</b></div>
    </div>
    <p class="ficha-dica">${$e(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${E($t[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const u=_t(a),p=he(a.atributos,ha(a.ancestralidade,a.ancestralidadeCustom)),$=s<5||a.pontosPv+a.pontosPm===ht(a)&&Ga(a.atributosPares)===gt(a.nivel),m=a.passo===1?!0:a.passo===2?u:a.passo===3?p:$;return`${n}${l}
  ${G?`<div class="mensagem">${E(G)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<s?`<button class="controle principal" data-criacao-avancar ${m?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${m?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Bt(e){return{pv:e.atributosPares.FOR+e.atributosPares.DES,pm:e.atributosPares.INT+e.atributosPares.VON}}function Gt(e){const o={...e.atributos};for(const a of Sa)o[a]+=e.atributosPares[a];return{tipo:e.tipo,categoria:e.tipo==="ameaca"?e.categoria:null,nivel:e.tipo==="jogador"?1:e.nivel,ancestralidade:ha(e.ancestralidade,e.ancestralidadeCustom),origem:ha(e.origem,e.origemCustom),profissao:ha(e.profissao,e.profissaoCustom),atributos:o,pontosPv:e.pontosPv,pontosPm:e.pontosPm,kit:e.tipo==="jogador"?e.kit:null}}function He(e,o,a){const s=a?"":"disabled",n=(u,p,$,m)=>`
    <span class="mini-recurso" title="${m} ${p}/${$}">
      <span class="mini-rotulo">${m}</span>
      <button class="mini-passo" data-ficha-passo="${e}:${u}:-1" ${s}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${u}"
        style="width:${Math.round(Mt(p,$)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${e}:${u}"
          value="${p}/${$}" ${s} autocomplete="off" spellcheck="false"
          aria-label="${m} ${p} de ${$}" /></span>
      <button class="mini-passo" data-ficha-passo="${e}:${u}:1" ${s}>+</button>
    </span>`,l=(u,p,$,m)=>`<span class="mini-pips" title="${m} ${p}/${$}">
      <span class="mini-rotulo">${m}</span>${$===0?`<span class="ficha-dica">sem ${m}</span>`:Array.from({length:Math.min($,6)},(b,f)=>`<button class="mini-pip ${u} ${f<p?"aceso":""}"
            data-ficha-pip="${e}:${u}:${f}" ${s}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${n("pv",o.pv,o.pvMax,"PV")}${n("pm",o.pm,o.pmMax,"PM")}
    <span class="linha-pips">${l("pa",o.pa,o.paMax,"PA")}${l("par",o.par,o.parMax,"PAr")}</span>
  </div>`}function Ue(e,o){const a=o?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${a} aria-label="Acrescentar talento">+</button></div>`+e.talentos.map((s,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${n}" value="${E(s.nome)}"
        placeholder="Nome do talento" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${n}"
          ${s.nome.trim()||s.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${n}" ${n===0||!o?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${n}" ${n===e.talentos.length-1||!o?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${n}" ${a} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${n}"
      placeholder="Texto editável do talento" ${a}>${E(s.texto)}</textarea>
  </div>`).join("")}function Je(e,o){const a=o?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${a} aria-label="Acrescentar equipamento">+</button></div>`+e.equipamentos.map((s,n)=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${n}" value="${E(s.nome)}" ${a} />
    <button class="iconbtn" data-equip-excluir="${n}" ${a} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${n}"
    placeholder="Descrição do equipamento" ${a}>${E(s.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+Se.map(({categoria:s,condicao:n})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${s}</b><small>${n}</small></div>
    <select data-riqueza="${s}" ${a}>${Ne.map(l=>`<option ${e.riquezas[s]===l?"selected":""}>${l}</option>`).join("")}
    </select></div>`).join("")}function Ye(e,o){const a=o?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${a} aria-label="Acrescentar nota">+</button></div>`+(e.notas.length?e.notas.map((s,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${n}" value="${E(s.titulo)}"
        placeholder="Título da nota" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${n}" ${n===0||!o?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${n}" ${n===e.notas.length-1||!o?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${n}" ${a} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${n}"
      placeholder="Texto da nota" ${a}>${E(s.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function Xe(e,o){(!T||T.tokenId!==e.id)&&(T={tokenId:e.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=T,s=o.nivel+1,n=ge(o),l=2-a.pontosPv-a.pontosPm,u=l===0&&(!n||a.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${s}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${o.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${l} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${l<=0?"disabled":""}>PV + (${a.pontosPv})</button>
      <button data-subida-pm ${l<=0?"disabled":""}>PM + (${a.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${n?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${Sa.map(p=>`<button data-subida-atributo="${p}" class="${a.atributo===p?"sel":""}"
        ${o.atributos[p]>=4?"disabled":""}>${p} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      value="${E(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      placeholder="Texto editável">${E(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${u?"":"disabled"}>Aplicar N ${s}</button></div>
  </div>`}function Qe(e,o,a,s=[]){var L;const n=Ea("ficha"),l=document.activeElement;if(!et&&l&&n.contains(l)&&["INPUT","TEXTAREA","SELECT"].includes(l.tagName))return;et=!1;const u=Ft(e,o);(!H||!u.some(r=>r.id===H))&&(H=(a??[]).find(N=>u.some(x=>x.id===N))??((L=u[0])==null?void 0:L.id)??null);const p=H?e.get(H):void 0,$=u.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${u.map(r=>`<option value="${r.id}"
        ${r.id===H?"selected":""}>${E(r.name||"Token")}</option>`).join("")}
    </select>`:"";let m;if(!p)m=`<p class="vazio grande">Nenhum token acessível na cena.
      ${o.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const r=Ia(p);if(!r)m=Ge(p);else{const N=st(p)??{...Ct},x=Lt(N,o)||ja(p,N.donoId,o),Y=Pa==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${r.exaustao}</span></div></div>
          ${Ue(r,x)}`:Pa==="personagem"?(o.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${N.donoId?"":"selected"}>Mestre</option>
            ${s.filter(A=>A.role!=="GM").map(A=>`<option value="${A.id}" ${N.donoId===A.id?"selected":""}>${E(A.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(A=>{const X=A==="ancestralidade"?jt:A==="origem"?it:nt,W=r[A],t=wa===A||!X.includes(W),i=A==="ancestralidade"?"Ancestralidade":A==="origem"?"Origem":"Profissão";return Da(`ficha-${A}`,i,X,t?"Personalizada…":W,t?W:"")+`<textarea class="ficha-campo rp" data-rp="${A}"
              placeholder="RP — como ${i.toLowerCase()} aparece no personagem"
              ${x?"":"disabled"}>${E(r.rp[A])}</textarea>`}).join(""):Pa==="itens"?Je(r,x):Ye(r,x);m=`
      <div class="ficha-cabecalho">
        ${Be(p,p.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${E(p.name||"")}"
            ${x?"":"disabled"} aria-label="Nome" />
          <span class="sub">${E(r.ancestralidade)} · ${E(r.origem)} · ${E(r.profissao)}</span>
          <span class="sub">${r.tipo==="jogador"?"Jogador":`Ameaça · ${Aa[r.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${r.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${x?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${r.xp}/10</span>
            <button data-xp-mais ${x?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${He(p.id,N,x)}
      <div class="ficha-atributos">${Sa.map(A=>`
        <button class="ficha-atributo ${(y==null?void 0:y.tokenId)===p.id&&y.atributo===A?"sel":""}"
          data-atributo-rolar="${A}" ${x?"":"disabled"}
          title="Rolar ${A} pelo Dice+ (pergunta o conjunto, padrão ${ka})"
          aria-label="Rolar ${A} ${r.atributos[A]>0?"+":""}${r.atributos[A]} pelo Dice+">
        <span>${A} 🎲</span>
        <b>${r.atributos[A]>0?"+":""}${r.atributos[A]}</b>
        <small>CD ${Ot(r.atributos[A])}</small></button>`).join("")}
        ${(y==null?void 0:y.tokenId)===p.id?`
        <div class="rolagem-atributo">
          <span class="rolagem-rotulo">${y.atributo}
            ${r.atributos[y.atributo]>0?"+":""}${r.atributos[y.atributo]} · conjunto</span>
          <input class="ficha-campo" id="conjunto-atributo"
            value="${E(y.conjunto)}"
            placeholder="${ka}" autocomplete="off" spellcheck="false"
            ${y.rolando?"disabled":""}
            aria-label="Conjunto de dados para rolar ${y.atributo}, padrão ${ka}" />
          <button class="controle principal" data-atributo-confirmar
            ${y.rolando?"disabled":""}>${y.rolando?"Rolando…":"🎲 Rolar"}</button>
          <button class="iconbtn" data-atributo-cancelar
            ${y.rolando?"disabled":""}
            aria-label="Cancelar rolagem">×</button>
          ${y.resultado?`<p class="rolagem-resultado">${E(y.resultado)}</p>`:""}
        </div>`:""}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${r.exaustao>0?`−${r.exaustao} degrau${r.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${x?"":"disabled"}>−</button>
          <b>${r.exaustao}</b>
          <button data-exaustao-mais ${x?"":"disabled"}>+</button>
        </span></div>
      ${pe(r)&&x?Xe(p,r):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([A,X])=>`<button data-subguia="${A}" class="${Pa===A?"on":""}">${X}</button>`).join("")}
      </div>
      ${Y}`}}const b=`<div class="ficha">${$}${m}
    ${G&&p&&Ia(p)?`<div class="mensagem">${E(G)}</div>`:""}</div>`;if(b===Na)return;Na=b;const f=n.scrollTop;n.innerHTML=b,n.scrollTop=f,We(e,o)}function k(e=!1){Na="",e&&(et=!0),M()}function We(e,o){var r,N,x,Y,A,X,W;const a=Ea("ficha"),s=(t,i)=>a.querySelectorAll(t).forEach(c=>c.addEventListener("click",()=>i(c))),n=H?e.get(H):void 0;if((r=a.querySelector("#ficha-token"))==null||r.addEventListener("change",t=>{H=t.target.value,g=null,T=null,G="",y=null,k(!0)}),!n)return;const l=n.id,u=async(t,i="Só o dono do token ou o mestre edita esta ficha.")=>{G=await Ha(l,(v,R)=>v?t(v,R):null,o).catch(()=>!1)?"":i,k()},p=async t=>{G=await Dt(l,t,o).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",k()};s("[data-criacao-tipo]",t=>{g&&(g.tipo=t.dataset.criacaoTipo,g.tipo==="jogador"&&(g.nivel=1),k())}),s("[data-criacao-categoria]",t=>{g&&(g.categoria=t.dataset.criacaoCategoria),k()}),(N=a.querySelector("#criacao-nivel"))==null||N.addEventListener("change",t=>{g&&(g.nivel=Math.max(1,Math.min(12,Math.round(Number(t.target.value))||1))),k()}),a.querySelectorAll("[data-identidade]").forEach(t=>t.addEventListener("change",()=>{const i=t.dataset.identidade;if(i.startsWith("ficha-")){const c=i.slice(6);t.value!=="Personalizada…"?(wa=null,u(v=>({ficha:{...v,[c]:t.value}}))):(wa=c,qa=i,k(!0));return}g&&(g[i]=t.value,t.value==="Personalizada…"&&(qa=i),k(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(t=>{qa===t.dataset.identidadeCustom&&(qa=null,t.focus(),t.select()),t.addEventListener("input",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")||!g)return;g[`${i}Custom`]=t.value;const c=a.querySelector("[data-criacao-avancar]");c&&(c.disabled=!_t(g))}),t.addEventListener("change",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")){const c=i.slice(6);t.value.trim()&&(wa=null,u(v=>({ficha:{...v,[c]:t.value.trim()}})));return}g&&(g[`${i}Custom`]=t.value)})}),(x=a.querySelector("#criacao-kit"))==null||x.addEventListener("change",t=>{g&&(g.kit=Number(t.target.value))}),s("[data-atributo-mais]",t=>{g&&(g.atributos[t.dataset.atributoMais]+=1),k()}),s("[data-atributo-menos]",t=>{g&&(g.atributos[t.dataset.atributoMenos]-=1),k()}),s("[data-evolucao-pv]",()=>{g&&(g.pontosPv+=1),k()}),s("[data-evolucao-pm]",()=>{g&&(g.pontosPm+=1),k()}),s("[data-evolucao-pv-menos]",()=>{g&&(g.pontosPv-=1),k()}),s("[data-evolucao-pm-menos]",()=>{g&&(g.pontosPm-=1),k()}),s("[data-evolucao-atributo]",t=>{g&&(g.atributosPares[t.dataset.evolucaoAtributo]+=1),k()}),s("[data-evolucao-refazer]",()=>{g&&(g.pontosPv=0,g.pontosPm=0,g.atributosPares={FOR:0,DES:0,INT:0,VON:0}),k()}),s("[data-criacao-voltar]",()=>{g&&(g.passo-=1),k()}),s("[data-criacao-avancar]",()=>{g&&(g.passo+=1),G="",k()}),s("[data-criacao-criar]",async()=>{if(!g)return;const t=g,i=Gt(t),c=await Ha(l,(v,R)=>{if(v)return null;const w=R.donoId??(o.papel==="PLAYER"?o.id:null);return{ficha:Ee(i),recursos:Vt(i,Bt(t),w)}},o).catch(()=>!1);G=c?"":"Não deu para criar: a ficha já existe ou sem permissão.",c&&(g=null),k()}),s("[data-subguia]",t=>{Pa=t.dataset.subguia,k()}),(Y=a.querySelector("#ficha-dono"))==null||Y.addEventListener("change",t=>{const i=t.target.value||null;u((c,v)=>({ficha:c,recursos:{...v,donoId:i}}))}),(A=a.querySelector("#ficha-nome"))==null||A.addEventListener("change",t=>{const i=t.target.value;u(c=>({ficha:c,nome:i}))}),s("[data-xp-mais]",()=>u(t=>({ficha:{...t,xp:t.xp+1}}))),s("[data-xp-menos]",()=>u(t=>({ficha:{...t,xp:Math.max(0,t.xp-1)}}))),s("[data-exaustao-mais]",()=>u(t=>({ficha:{...t,exaustao:t.exaustao+1}}))),s("[data-exaustao-menos]",()=>u(t=>({ficha:{...t,exaustao:Math.max(0,t.exaustao-1)}}))),s("[data-ficha-passo]",t=>{const[,i,c]=t.dataset.fichaPasso.split(":");p(v=>qt(v,i,Number(c)))}),s("[data-ficha-pip]",t=>{const[,i,c]=t.dataset.fichaPip.split(":");p(v=>Rt(v,i,Number(c)))}),a.querySelectorAll("[data-ficha-valor]").forEach(t=>{let i=!1;const c=()=>{if(i)return;i=!0;const[,v]=t.dataset.fichaValor.split(":"),R=t.value;t.blur(),p(w=>Tt(w,v,R)??w)};t.addEventListener("keydown",v=>{v.key==="Enter"&&(v.preventDefault(),c()),v.key==="Escape"&&(i=!0,t.blur(),k())}),t.addEventListener("blur",c)}),s("[data-talento-mostrar]",async t=>{var Ca,ya;const i=Number(t.dataset.talentoMostrar),v=(await sa()).get(l),R=Ia(v),w=R==null?void 0:R.talentos[i];if(!v||!R||!w)return;if(!ja(v,Q(v),o)){G="Você não acessa esta ficha.",k();return}const aa=(Ca=a.querySelector(`[data-talento-nome="${i}"]`))==null?void 0:Ca.value,Z=(ya=a.querySelector(`[data-talento-texto="${i}"]`))==null?void 0:ya.value,z=(aa??w.nome).trim(),na=Z??w.texto,U=z||"Talento";await q.broadcast.sendMessage(ot,{tipo:"talento-balao",tokenId:l,titulo:U,texto:na},{destination:"LOCAL"}).catch(()=>{});const ra=!v.visible||R.tipo==="ameaca",_=`${v.name||"Token"} mostrou o talento “${U}”${na.trim()?`: ${na.trim()}`:""}`;await Oa(Va=>Et(Va,_,ra)).catch(()=>null)});const $=t=>u(i=>({ficha:{...i,talentos:t([...i.talentos])}}));s("[data-talento-mais]",()=>$(t=>[...t,{id:Ua("talento"),nome:"",texto:""}])),s("[data-talento-excluir]",t=>$(i=>i.filter((c,v)=>v!==Number(t.dataset.talentoExcluir)))),s("[data-talento-cima]",t=>$(i=>{const c=Number(t.dataset.talentoCima);return[i[c-1],i[c]]=[i[c],i[c-1]],i})),s("[data-talento-baixo]",t=>$(i=>{const c=Number(t.dataset.talentoBaixo);return[i[c+1],i[c]]=[i[c],i[c+1]],i}));const m=t=>{var R,w;const i=a.querySelector(`[data-talento-mostrar="${t}"]`);if(!i)return;const c=((R=a.querySelector(`[data-talento-nome="${t}"]`))==null?void 0:R.value)??"",v=((w=a.querySelector(`[data-talento-texto="${t}"]`))==null?void 0:w.value)??"";i.disabled=!(c.trim()||v.trim())};a.querySelectorAll("[data-talento-nome]").forEach(t=>{t.addEventListener("input",()=>m(Number(t.dataset.talentoNome))),t.addEventListener("change",()=>$(i=>{const c=Number(t.dataset.talentoNome);return i[c]={...i[c],nome:t.value},i}))}),a.querySelectorAll("[data-talento-texto]").forEach(t=>{t.addEventListener("input",()=>m(Number(t.dataset.talentoTexto))),t.addEventListener("change",()=>$(i=>{const c=Number(t.dataset.talentoTexto);return i[c]={...i[c],texto:t.value},i}))}),a.querySelectorAll("[data-rp]").forEach(t=>t.addEventListener("change",()=>u(i=>({ficha:{...i,rp:{...i.rp,[t.dataset.rp]:t.value}}})))),s("[data-equip-mais]",()=>u(t=>({ficha:{...t,equipamentos:[...t.equipamentos,{id:Ua("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),s("[data-equip-excluir]",t=>u(i=>({ficha:{...i,equipamentos:i.equipamentos.filter((c,v)=>v!==Number(t.dataset.equipExcluir))}}))),a.querySelectorAll("[data-equip-nome]").forEach(t=>t.addEventListener("change",()=>u(i=>{const c=[...i.equipamentos],v=Number(t.dataset.equipNome);return c[v]={...c[v],nome:t.value},{ficha:{...i,equipamentos:c}}}))),a.querySelectorAll("[data-equip-descricao]").forEach(t=>t.addEventListener("change",()=>u(i=>{const c=[...i.equipamentos],v=Number(t.dataset.equipDescricao);return c[v]={...c[v],descricao:t.value},{ficha:{...i,equipamentos:c}}}))),a.querySelectorAll("[data-riqueza]").forEach(t=>t.addEventListener("change",()=>u(i=>({ficha:{...i,riquezas:{...i.riquezas,[Number(t.dataset.riqueza)]:t.value}}}))));const b=t=>u(i=>({ficha:{...i,notas:t([...i.notas])}}));s("[data-nota-mais]",()=>b(t=>[...t,{id:Ua("nota"),titulo:"",texto:""}])),s("[data-nota-excluir]",t=>b(i=>i.filter((c,v)=>v!==Number(t.dataset.notaExcluir)))),s("[data-nota-cima]",t=>b(i=>{const c=Number(t.dataset.notaCima);return[i[c-1],i[c]]=[i[c],i[c-1]],i})),s("[data-nota-baixo]",t=>b(i=>{const c=Number(t.dataset.notaBaixo);return[i[c+1],i[c]]=[i[c],i[c+1]],i})),a.querySelectorAll("[data-nota-titulo]").forEach(t=>t.addEventListener("change",()=>b(i=>{const c=Number(t.dataset.notaTitulo);return i[c]={...i[c],titulo:t.value},i}))),a.querySelectorAll("[data-nota-texto]").forEach(t=>t.addEventListener("change",()=>b(i=>{const c=Number(t.dataset.notaTexto);return i[c]={...i[c],texto:t.value},i}))),s("[data-atributo-rolar]",t=>{const i=t.dataset.atributoRolar;y!=null&&y.rolando||((y==null?void 0:y.tokenId)===l&&y.atributo===i?y=null:(y={tokenId:l,atributo:i,conjunto:ka,resultado:"",rolando:!1},Ka=!0),k(!0))}),s("[data-atributo-cancelar]",()=>{y!=null&&y.rolando||(y=null,k(!0))});const f=a.querySelector("#conjunto-atributo");f&&Ka&&(Ka=!1,f.focus(),f.select()),f==null||f.addEventListener("input",()=>{y&&(y.conjunto=f.value)});const L=async()=>{const t=y;if(!(!t||t.tokenId!==l||t.rolando)){if(t.conjunto=(f==null?void 0:f.value)??t.conjunto,!At(t.conjunto,0)){t.resultado=`Escreva o conjunto, ex.: ${ka}.`,k(!0);return}t.rolando=!0,t.resultado="",k(!0);try{const c=(await sa()).get(l),v=Ia(c);if(!c||!v)throw new Error("ficha sumiu");if(!ja(c,Q(c),o)){t.resultado="Você não acessa esta ficha.";return}const R=v.atributos[t.atributo],w=At(t.conjunto,R),aa=!c.visible||v.tipo==="ameaca",z=await new ze({enviar:(U,ra,_)=>q.broadcast.sendMessage(U,ra,{destination:_}),ouvir:(U,ra)=>q.broadcast.onMessage(U,_=>ra(_.data))}).rolar({playerId:o.id,playerName:await q.player.getName().catch(()=>"Jogador"),diceNotation:w,rollTarget:aa?"gm_only":"everyone"});t.resultado=`🎲 ${t.atributo} ${w} = ${z.total}`+(z.resumo?` (${z.resumo})`:"");const na=`${c.name||"Token"} rolou ${t.atributo}: ${w} = ${z.total}`+(z.resumo?` (${z.resumo})`:"");await Oa(U=>Et(U,na,aa)).catch(()=>null)}catch(i){t.resultado=i instanceof oa?i.message:"Não deu para rolar pelo Dice+ agora."}finally{t.rolando=!1,y===t&&k(!0)}}};s("[data-atributo-confirmar]",()=>{L()}),f==null||f.addEventListener("keydown",t=>{t.key==="Enter"&&(t.preventDefault(),L()),t.key==="Escape"&&(t.preventDefault(),y!=null&&y.rolando||(y=null,k(!0)))}),s("[data-subida-pv]",()=>{T&&(T.pontosPv+=1),k()}),s("[data-subida-pm]",()=>{T&&(T.pontosPm+=1),k()}),s("[data-subida-pv-menos]",()=>{T&&(T.pontosPv-=1),k()}),s("[data-subida-pm-menos]",()=>{T&&(T.pontosPm-=1),k()}),s("[data-subida-atributo]",t=>{T&&(T.atributo=t.dataset.subidaAtributo),k()}),(X=a.querySelector("#subida-talento-nome"))==null||X.addEventListener("input",t=>{T&&(T.talentoNome=t.target.value)}),(W=a.querySelector("#subida-talento-texto"))==null||W.addEventListener("input",t=>{T&&(T.talentoTexto=t.target.value)}),s("[data-subida-depois]",()=>{T=null,k()}),s("[data-subida-aplicar]",async()=>{var c,v;if(!T)return;const t=T;t.talentoNome=((c=a.querySelector("#subida-talento-nome"))==null?void 0:c.value)??"",t.talentoTexto=((v=a.querySelector("#subida-talento-texto"))==null?void 0:v.value)??"";const i=await Ha(l,(R,w)=>R?ye(R,w,t):null,o).catch(()=>!1);G=i?"":"Subida recusada: confira pontos e atributo.",i&&(T=null),k()})}function Ht(e,o,a,s){var L;const n=Ea("bastidores"),l=Ft(e,o),u=new Map(s.map(r=>[r.id,r.name])),p=l.filter(r=>(r.name||"").toLowerCase().includes(Za.trim().toLowerCase())).map(r=>{const N=Ia(r),x=st(r),Y=wt(a,r.id),A=Q(r);return`<button class="bastidor-linha" data-bastidor-token="${r.id}">
        ${zt(r,r.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${E(r.name||"Token")}</span>
          <span class="sub">${N?`${N.tipo==="jogador"?"Jogador":`Ameaça · ${Aa[N.categoria??"comum"]}`} · N ${N.nivel}`:"Sem ficha — clique para criar"}
          ${Y?` · ${fa(Y.grupo)}`:""}
          ${A?` · dono: ${E(u.get(A)??"jogador")}`:" · dono: mestre"}
          ${r.visible?"":" · oculto"}</span>
          ${x?`<span class="sub">PV ${x.pv}/${x.pvMax} · PM ${x.pm}/${x.pmMax} · PA ${x.pa}/${x.paMax} · PAr ${x.par}/${x.parMax}</span>`:""}
        </span>
      </button>`}).join(""),$=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      value="${E(Za)}" autocomplete="off" />
    <p class="ficha-dica">${o.papel==="GM"?`${l.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${p||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if($===xa)return;xa=$;const m=document.activeElement,b=n.querySelector("#lista-bastidores");if(m&&n.contains(m)&&m.id==="busca-bastidores"&&b){b.innerHTML=p||'<p class="vazio grande">Nenhum token acessível.</p>',It(n);return}const f=n.scrollTop;n.innerHTML=$,n.scrollTop=f,(L=n.querySelector("#busca-bastidores"))==null||L.addEventListener("input",r=>{Za=r.target.value,xa="",n.querySelector("#lista-bastidores")&&Ht(e,o,a,s)}),It(n)}function It(e){e.querySelectorAll("[data-bastidor-token]").forEach(o=>o.addEventListener("click",()=>{H=o.dataset.bastidorToken,g=null,T=null,G="",F="ficha",lt(),pa=0,k()}))}async function Ze(){var m,b,f,L,r,N,x,Y,A,X,W,t,i,c;const e=++Ma,o=[B,Na,xa],a=((m=document.querySelector(".lista-combate"))==null?void 0:m.scrollTop)??0,[s,n,l,u,p]=await Promise.all([Ta(),sa(),ua(),q.player.getSelection(),q.party.getPlayers().catch(()=>[])]);if(e!==Ma)return;if(xt(s),F==="iniciativa"){const v=l.papel==="GM",R=new Set(u??[]),w=I=>{var D;return ft(((D=n.get(I))==null?void 0:D.visible)??!0,l.papel)},aa={...s,participantes:s.participantes.filter(I=>w(I.tokenId))},Z=pt(s,u),z=Z?n.get(Z):void 0,na=Z?w(Z):!1,U=!!Z&&va(Q(z),l),ra=s.fase==="combate"?`Rodada ${s.rodada} · <strong>${s.detentor?fa(s.detentor):"—"}</strong>`:s.fase==="encerrado"?`Encerrado (rodada ${s.rodada})`:"Preparando",_=(I,D,K,ta,ca="")=>`<button class="controle ${ca}" id="${I}" ${K?"":"disabled"}
       title="${E(ta)}" aria-label="${E(ta)}">${D}</button>`,Ca=`
    <div class="controles">
      ${s.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(I=>`
            <button class="segmento ${Ya===I?"ativo":""}"
              data-detentor="${I}" ${v?"":"disabled"}
              title="${fa(I)} abrem com a iniciativa">${fa(I)}</button>`).join("")}
        </span>
        ${_("iniciar","▶ Iniciar",v&&s.participantes.length>0,v?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal iniciar")}
      `:""}
      ${_("preparar","⚙ Preparar",v,s.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos","preparar")}
      ${_("reiniciar","↺",v&&s.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${_("encerrar","■",v&&s.fase!=="encerrado","Encerrar: sair de combate e remover as luzes, sem apagar recursos","icone")}
      ${_("voltar-turno","↩",v&&s.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
    </div>
    ${s.fase==="combate"?`
    <div class="acoes-turno">
      ${_("passar-iniciativa","Passar iniciativa",U,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${_("perder-iniciativa","Perder iniciativa",U,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${Z?`Agindo: <strong>${na?E((z==null?void 0:z.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com luz."}</p>`:""}`,ya=I=>{const{podemAgir:D,total:K}=ce(aa,I),ta=s.fase==="combate"&&s.detentor===I,ca=aa.participantes.filter(d=>d.grupo===I).map(d=>{const h=n.get(d.tokenId),P=(h==null?void 0:h.name)||"Token removido",S=le(s,d.tokenId),C=va(Q(h),l),O=me(I),ea=de(I,l.papel)?st(h):null,ma=!!ea&&Lt(ea,l),La=h&&!h.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${S} ${C?"":"sem-acoes"} ${R.has(d.tokenId)?"selecionado":""}"
             data-token="${d.tokenId}" title="${E(P)} — ${bt[S]}">
          ${zt(h,P)}
          <span class="nome-bloco"><span class="nome">${E(P)} ${La}</span>
            <span class="estado">${bt[S]}</span></span>
          ${C?`<button class="mini" data-mover="${d.tokenId}:${O}"
              title="Mover para ${fa(O)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${d.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${ea?_e(d.tokenId,ea,ma):""}
        </div>`}).join("");return`
    <section class="grupo ${ta?"detem":""}">
      <h2>${fa(I)} <span class="contador">${D}/${K}</span>
        ${ta?'<span class="selo">iniciativa</span>':""}</h2>
      ${ca||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},Va=s.participantes.filter(I=>!w(I.tokenId)).map(I=>{var D;return(D=n.get(I.tokenId))==null?void 0:D.name}).filter(I=>!!I),Ut=ia?mt(vt(s,q.room.id).filter(I=>!Va.some(D=>I.includes(D))),l.papel):[],za=`
  <div class="painel${V?" lista-colapsada":""}">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados</span><span class="estado-combate">${ra}</span></span><button class="controle icone fechar" id="fechar" title="Fechar o painel" aria-label="Fechar o painel">✕</button></div>
      ${Ca}
      ${j?`<div class="mensagem">${E(j)}</div>`:""}
    </header>
    <button class="divisor-lista" id="alternar-lista" aria-expanded="${!V}"
      title="${V?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo"}">
      <span class="divisor-linha"></span><span class="divisor-seta">${V?"▸":"▾"}</span><span class="divisor-linha"></span>
    </button>
    <main class="lista-combate" ${V?"hidden":""}>
      ${aa.participantes.length===0?`
        <p class="vazio grande">${v?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${ya("aliados")}
      ${ya("ameacas")}
      <details class="opcoes" ${ba?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <details class="log-interno" ${ia?"open":""}>
          <summary>📜 Log da rodada ${s.rodada}</summary>
          <ul class="log-lista">${Fa(Ut.map(E))}</ul>
        </details>
        <p>Recursos no token: selecionar abre PV acima, PM abaixo e PA/PAr à
        direita — clique no número, digite <strong>-3</strong> e Enter. Dono do
        token é quem detém a ficha. Ao passar/perder o turno, o fôlego de
        combate recupera PA/PAr cheios de quem agiu.</p>
        ${v?`
        <div class="opcoes-botoes">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>`:"<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>"}
      </details>
    </main>
  </div>`;if(za!==B){B=za,Ea("iniciativa").innerHTML=za;const I=document.querySelector(".lista-combate");I&&I.scrollTop===0&&(I.scrollTop=a);const D=async(d,h)=>{d&&await xt(d),j=d?"":h,M()},K=async(d,h)=>D(await Oa(d),h);J.querySelectorAll("[data-detentor]").forEach(d=>d.addEventListener("click",()=>{Ya=d.dataset.detentor,M()})),(b=document.getElementById("iniciar"))==null||b.addEventListener("click",()=>K(d=>Pe(d,Ya),"Não dá para iniciar: o grupo escolhido está vazio.")),(f=document.getElementById("preparar"))==null||f.addEventListener("click",async()=>{const d=await oe().catch(()=>null);if(d){const h=d.participantes.filter(P=>P.grupo==="aliados").length;j=`Preparado: ${h} Aliado(s), ${d.participantes.length-h} Ameaça(s), todos com recursos.`,M()}else j="Nada para preparar (sem tokens Character novos na cena).",M()}),(L=document.getElementById("reiniciar"))==null||L.addEventListener("click",()=>K(Ae,"Nada para reiniciar.")),(r=document.getElementById("encerrar"))==null||r.addEventListener("click",()=>K(ke,"Combate já encerrado.")),(N=document.getElementById("voltar-turno"))==null||N.addEventListener("click",async()=>D(await se(),"Nada para voltar.")),(x=document.getElementById("fechar"))==null||x.addEventListener("click",async()=>{await q.broadcast.sendMessage(ot,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const ta=d=>async()=>{const h=await Ta(),P=pt(h,await q.player.getSelection().catch(()=>{}));if(!P){j="Selecione um token com luz primeiro.",M();return}const S=(await sa()).get(P);if(!va(Q(S),await ua())){j="Só o dono do token ou o mestre conclui este turno.",M();return}D(await ue(P,d,(S==null?void 0:S.name)||"Token"),"Este turno já foi concluído.")};(Y=document.getElementById("passar-iniciativa"))==null||Y.addEventListener("click",ta("passar")),(A=document.getElementById("perder-iniciativa"))==null||A.addEventListener("click",ta("perder")),J.querySelectorAll("[data-mover]").forEach(d=>d.addEventListener("click",async h=>{h.stopPropagation();const[P,S]=d.dataset.mover.split(":"),C=(await sa()).get(P);if(!va(Q(C),await ua())){j="Só o dono do token ou o mestre move este token.",M();return}K(O=>xe(O,P,S),"Token já está nesse grupo.")})),J.querySelectorAll("[data-remover]").forEach(d=>d.addEventListener("click",async h=>{h.stopPropagation();const P=d.dataset.remover,S=(await sa()).get(P);if(!va(Q(S),await ua())){j="Só o dono do token ou o mestre remove este token.",M();return}K(C=>Ie(C,[P]),"Token já saiu da iniciativa.")})),J.querySelectorAll(".linha-participante").forEach(d=>d.addEventListener("click",async()=>{const h=d.dataset.token;await q.player.select([h],!0).catch(()=>{});const P=await Ta(),S=wt(P,h),C=(await sa()).get(h);S&&S.grupo===P.detentor&&!S.agiu&&va(Q(C),await ua())&&await Oa(O=>ie(O,h)),M()})),(X=document.getElementById("alternar-lista"))==null||X.addEventListener("click",()=>{V=!V;const d=document.querySelector(".lista-combate"),h=document.getElementById("alternar-lista"),P=document.querySelector(".painel");if(d&&(d.hidden=V),P==null||P.classList.toggle("lista-colapsada",V),h){h.setAttribute("aria-expanded",String(!V)),h.title=V?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo";const S=h.querySelector(".divisor-seta");S&&(S.textContent=V?"▸":"▾")}B=ee(B,V),pa=0,Ra()}),(W=document.querySelector(".log-interno"))==null||W.addEventListener("toggle",async d=>{if(ia=d.target.open,!ia){B=ut(B,Fa([])),Xa(!1);return}Xa(!0);const h=Ma,P=await Promise.all([Ta(),sa(),ua()]).catch(()=>null);if(!P||h!==Ma||!ia)return;const[S,C,O]=P,ea=S.participantes.filter(la=>{var da;return!ft(((da=C.get(la.tokenId))==null?void 0:da.visible)??!0,O.papel)}).map(la=>{var da;return(da=C.get(la.tokenId))==null?void 0:da.name}).filter(la=>!!la),ma=mt(vt(S,q.room.id).filter(la=>!ea.some(da=>la.includes(da))),O.papel),La=Fa(ma.map(E)),dt=document.querySelector(".log-lista");dt&&(dt.innerHTML=La),B=ut(Nt(B,ba,ia),La),pa=0,Ra(!0)});const ca=async(d,h)=>{j=await Dt(d,h,await ua()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",M()};J.querySelectorAll(".recursos-linha").forEach(d=>d.addEventListener("click",h=>h.stopPropagation())),J.querySelectorAll("[data-recurso-passo]").forEach(d=>d.addEventListener("click",h=>{h.stopPropagation();const[P,S,C]=d.dataset.recursoPasso.split(":");ca(P,O=>qt(O,S,Number(C)))})),J.querySelectorAll("[data-recurso-pip]").forEach(d=>d.addEventListener("click",h=>{h.stopPropagation();const[P,S,C]=d.dataset.recursoPip.split(":");ca(P,O=>Rt(O,S,Number(C)))})),J.querySelectorAll("[data-recurso-valor]").forEach(d=>{let h=!1;const P=()=>{$a=!0,document.activeElement!==d&&d.focus({preventScroll:!0}),d.select()};d.addEventListener("pointerdown",C=>{d.disabled||(C.preventDefault(),C.stopPropagation(),P())}),d.addEventListener("click",C=>{C.stopPropagation(),d.disabled||P()}),d.addEventListener("focus",()=>{$a=!0,d.select()});const S=async()=>{if(h)return;const[C,O]=d.dataset.recursoValor.split(":");h=!0,$a=!1;const ea=d.value;d.blur(),await ca(C,ma=>Tt(ma,O,ea)??ma)};d.addEventListener("keydown",C=>{C.key==="Enter"&&(C.preventDefault(),S()),C.key==="Escape"&&(h=!0,$a=!1,d.blur(),M())}),d.addEventListener("blur",()=>{h||S()})}),(t=document.querySelector(".opcoes"))==null||t.addEventListener("toggle",d=>{ba=d.target.open,Xa(ba)}),(i=document.getElementById("ativar"))==null||i.addEventListener("click",async()=>{const d=await q.player.getSelection();if(!(d!=null&&d.length)){j="Selecione um token primeiro.",M();return}await q.scene.items.updateItems(d,h=>{for(const P of h)P.layer==="CHARACTER"&&!P.metadata[Ba]&&(P.metadata[Ba]={...Ct})}),j="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",M()}),(c=document.getElementById("remover-recursos"))==null||c.addEventListener("click",async()=>{const d=await q.player.getSelection();if(!(d!=null&&d.length)){j="Selecione um token primeiro.",M();return}await q.scene.items.updateItems(d,h=>{for(const P of h)delete P.metadata[Ba]}),j="Recursos removidos do token.",M()})}}F==="ficha"&&Qe(n,l,u,p),F==="bastidores"&&Ht(n,l,s,p),(o[0]!==B||o[1]!==Na||o[2]!==xa||F!==kt)&&(kt=F,Ra())}let at=0,tt=null;async function Ke(){var e,o;if(!(St($a,(e=document.activeElement)==null?void 0:e.tagName)&&((o=document.activeElement)!=null&&o.classList.contains("mini-valor"))))try{await Promise.race([Ze(),new Promise((a,s)=>setTimeout(()=>s(new Error("leitura demorou")),3e3))]),at=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),at<10&&tt===null&&(at+=1,tt=setTimeout(()=>{tt=null,M()},600))}}const ao=ae(Ke,50);function M(e=!0){var o,a;St($a,(o=document.activeElement)==null?void 0:o.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))||ao(e)}q.onReady(()=>{let e="";q.scene.onMetadataChange(n=>{const l=Xt(n,te);l!==e&&(e=l,M(!1))});let o="";q.scene.items.onChange(n=>{const l=Qt(n,Wt,{tokenFichaId:F==="ficha"?H:null});l!==o&&(o=l,M(!1))});let a="";q.player.onChange(n=>{const l=Zt(n);l!==a&&(a=l,M(!1))});let s="";q.party.onChange(n=>{const l=Kt(n);l!==s&&(s=l,M(!1))}),q.scene.onReadyChange(n=>{n&&M()}),M()});
