var qt=Object.defineProperty;var Rt=(e,o,a)=>o in e?qt(e,o,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[o]=a;var Ma=(e,o,a)=>Rt(e,typeof o!="symbol"?o+"":o,a);import{K as wt,O as w,i as Dt,C as Ot,b as Xa,f as qa,Q as bt,M as ft,N as $t,l as ht,R as gt,T as Et}from"./reconciliacao-CdjZiIQr.js";/* empty css               */import{l as Ra,x as sa,q as na,k as ot,p as ra,d as J,a as ca,y as jt,z as Vt,B as zt,C as _t,h as yt,f as La,r as Ft,t as Bt,D as Gt,E as Ht,F as Ut,G as Jt,H as Ka,R as st,c as Yt,I as Pt,J as ga,K as Ta,L as $a,M as Ea,N as At,O as Qt,P as Xt,Q as kt,S as Wa,T as Za,U as it,V as wa,W as Kt,X as Wt,Y as Zt,Z as nt,_ as rt,$ as xt,a0 as ae,a1 as te,a2 as ee,a3 as Da,a4 as ct,a5 as oe,o as Oa,a6 as se,a7 as ie,a8 as ne,a9 as re,aa as ce,g as le,s as de,ab as ue,ac as pe}from"./combate-BFj-E9rg.js";const at="com.degraus-de-dados.recursos",me="degraus-de-dados/roll-result",ve="degraus-de-dados/roll-error",lt="dice-plus/isReady",dt="dice-plus/validate-notation",be="dice-plus/roll-request",fe=`${at}/roll-result`,$e=`${at}/roll-error`,he="https://dice-plus.missinglinkdev.com/manifest.json",ha="2d8";function ut(e,o){const a=e.replace(/\s+/g,"");return a?o>0?`${a}+${o}`:o<0?`${a}-${Math.abs(o)}`:a:null}class aa extends Error{constructor(o,a){super(a),this.codigo=o,this.name="ErroDicePlus"}}let ge=0;const tt=e=>`${e}-${Date.now().toString(36)}-${(ge+=1).toString(36)}-${Math.random().toString(36).slice(2,8)}`;function Ee(e=tt("pronto")){return{requestId:e,timestamp:Date.now()}}function ye(e,o=tt("validar")){return{requestId:o,notation:e,timestamp:Date.now()}}function Pe(e){return{rollId:e.rollId??tt("rolagem"),playerId:e.playerId,playerName:e.playerName,rollTarget:e.rollTarget??"everyone",diceNotation:e.diceNotation.trim(),showResults:e.showResults??!0,timestamp:Date.now(),source:at}}function Ae(e){if(!e||typeof e!="object")return null;const o=e,a=o.result&&typeof o.result=="object"?o.result:o,i=typeof o.rollId=="string"?o.rollId:typeof a.rollId=="string"?a.rollId:null;if(!i)return null;const c=a.totalValue??a.total??o.totalValue??o.total,p=Number(c);if(c==null||!Number.isFinite(p))return null;const u=typeof a.rollSummary=="string"?a.rollSummary:typeof a.summary=="string"?a.summary:"";return{rollId:i,total:p,resumo:u,grupos:a.groups??null}}const ja=`Dice+ não respondeu — ele precisa estar instalado e ativo na sala (${he}).`;class ke{constructor(o,a={}){Ma(this,"timeoutProntoMs");Ma(this,"timeoutRolagemMs");this.transporte=o,this.timeoutProntoMs=a.timeoutProntoMs??1500,this.timeoutRolagemMs=a.timeoutRolagemMs??6e4}async pronto(){const o=Ee();return new Promise(a=>{let i=!1;const c=d=>{i||(i=!0,clearTimeout(p),u(),a(d))},p=setTimeout(()=>c(!1),this.timeoutProntoMs),u=this.transporte.ouvir(lt,d=>{if(d==="ready"){c(!0);return}if(!d||typeof d!="object")return;const m=d;(m.ready===!0||m.status==="ready"||m.requestId===o.requestId&&"ready"in m)&&c(!0)});this.transporte.enviar(lt,o,"ALL").catch(()=>c(!1))})}async validar(o){if(!await this.pronto())throw new aa("ausente",ja);const a=ye(o);await new Promise((i,c)=>{let p=!1;const u=g=>{p||(p=!0,clearTimeout(d),m(),g?c(g):i())},d=setTimeout(()=>u(),this.timeoutProntoMs),m=this.transporte.ouvir(dt,g=>{if(!g||typeof g!="object")return;const v=g;if(v.requestId===a.requestId)if(v.valid===!1||v.isValid===!1||v.error){const f=v.error&&typeof v.error=="object"&&typeof v.error.message=="string"?`: ${v.error.message}`:"";u(new aa("invalida",`Notação recusada pelo Dice+: ${o}${f}`))}else(v.valid===!0||v.isValid===!0)&&u()});this.transporte.enviar(dt,a,"ALL").catch(()=>u())})}async rolar(o){const a=o.diceNotation.trim();if(!a)throw new aa("invalida","Escreva uma notação, ex.: 1d20+3.");const i=Pe({...o,diceNotation:a});return new Promise((c,p)=>{let u=!1;const d=[],m=L=>{if(!u){u=!0,clearTimeout(g);for(const n of d)n();L()}},g=setTimeout(()=>m(()=>p(new aa("timeout","O Dice+ não devolveu o resultado a tempo. Tente de novo."))),this.timeoutRolagemMs),v=L=>{const n=Ae(L);n&&n.rollId===i.rollId&&m(()=>c(n))},f=L=>{if(!L||typeof L!="object")return;const n=L;if(n.rollId!==i.rollId||n.warning===!0)return;const I=typeof n.message=="string"?n.message:typeof n.error=="string"?n.error:n.error&&typeof n.error=="object"&&typeof n.error.message=="string"?n.error.message:"erro desconhecido";m(()=>p(new aa("erro",`Dice+ recusou a rolagem: ${I}`)))};d.push(this.transporte.ouvir(fe,v),this.transporte.ouvir(me,v),this.transporte.ouvir($e,f),this.transporte.ouvir(ve,f)),(async()=>{if(!await this.pronto()){m(()=>p(new aa("ausente",ja)));return}u||await this.transporte.enviar(be,i,"ALL").catch(()=>m(()=>p(new aa("ausente",ja))))})()})}}const B=document.getElementById("app");document.body.classList.add("painel-iniciativa");const da=new URLSearchParams(location.search);let Y=["ficha","iniciativa","bastidores"].includes(da.get("guia"))?da.get("guia"):"iniciativa",G=da.get("token")||null,Sa=da.get("opcoes")==="1",V=da.get("colapsado")==="1",Ia=da.get("log")==="1";B.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="iniciativa">Iniciativa</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-iniciativa" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
</div>`;const ua=e=>document.getElementById(`guia-${e}`);function et(){B.querySelectorAll("[data-guia]").forEach(e=>{const o=e.dataset.guia===Y;e.classList.toggle("ativa",o),e.setAttribute("aria-selected",String(o))}),["ficha","iniciativa","bastidores"].forEach(e=>{ua(e).hidden=e!==Y})}B.querySelectorAll("[data-guia]").forEach(e=>e.addEventListener("click",()=>{Y!==e.dataset.guia&&(Y=e.dataset.guia,et(),ya=0,C())}));et();let Va="aliados",ya=0;function za(){requestAnimationFrame(()=>{const e=document.querySelector(".painel-shell");if(!e)return;const o=ua(Y),a=o.querySelector(".painel"),i=o.querySelector(".lista-combate"),c=[e,o,a,i].map(m=>m?{height:m.style.height,flex:m.style.flex,overflowY:m.style.overflowY}:null),p=o.scrollTop,u=(i==null?void 0:i.scrollTop)??0;e.style.height="auto",o.style.height="auto",o.style.flex="0 0 auto",o.style.overflowY="visible",a&&(a.style.height="auto"),i&&(i.style.flex="0 0 auto",i.style.overflowY="visible");const d=Math.ceil(e.offsetHeight)+12;[e,o,a,i].forEach((m,g)=>{const v=c[g];m&&v&&(m.style.height=v.height,m.style.flex=v.flex,m.style.overflowY=v.overflowY)}),o.scrollTop=p,i&&(i.scrollTop=u),!(Math.abs(d-ya)<=2)&&(ya=d,w.broadcast.sendMessage(Xa,{tipo:"painel-altura",altura:d,guia:Y,token:G,colapsado:V,opcoes:Sa,log:Ia},{destination:"LOCAL"}).catch(()=>{}))})}let j="",pt=0,va="",ba=!1,_a=-1,Fa=null;async function mt(e){if(!Ft(e.revisao,_a))return;_a=Math.max(_a,e.revisao);const o=Bt(e);o!==Fa&&(Fa=o,await w.action.setBadgeText(o).catch(()=>{Fa=null}))}function E(e){return e.replace(/[&<>\"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o])}function St(e,o){var i;const a=e&&e.type==="IMAGE"?(i=e.image)==null?void 0:i.url:void 0;return a?`<img class="retrato" src="${E(a)}" alt="" loading="eager" decoding="sync" />`:`<span class="retrato retrato-letra">${E((o||"?").slice(0,1).toUpperCase())}</span>`}function xe(e,o,a){const i=a?"":"disabled",c=(u,d,m,g)=>`
    <span class="mini-recurso" title="${g} ${d}/${m}">
      <span class="mini-rotulo">${g}</span>
      <button class="mini-passo" data-recurso-passo="${e}:${u}:-1" ${i}
        aria-label="tirar 1 de ${g}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${u}"
        style="width:${Math.round(ht(d,m)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${e}:${u}"
          value="${d}/${m}" ${i} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${g} ${d} de ${m}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${e}:${u}:1" ${i}
        aria-label="somar 1 de ${g}">+</button>
    </span>`,p=(u,d,m,g)=>`<span class="mini-pips" title="${g} ${d}/${m}">
      <span class="mini-rotulo">${g}</span>${Array.from({length:Math.min(m,6)},(v,f)=>`<button class="mini-pip ${u} ${f<d?"aceso":""}"
          data-recurso-pip="${e}:${u}:${f}" ${i}
          aria-label="${g} ${f+1} de ${m}${f<d?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${c("pv",o.pv,o.pvMax,"PV")}${c("pm",o.pm,o.pmMax,"PM")}
    <span class="linha-pips">${p("pa",o.pa,o.paMax,"PA")}${p("par",o.par,o.parMax,"PAr")}</span>
  </span>`}let fa="jogo",_="",Ba="",y=null,Ga=!1,Na=null,Ya="",Ha="",Qa=!1,xa=null,h=null;const Se=e=>({tokenId:e,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",origem:Wa[0],origemCustom:"",profissao:Za[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let M=null;const la=(e,o)=>e==="Personalizada…"?o.trim():e,It=e=>["ancestralidade","origem","profissao"].every(o=>la(e[o],e[`${o}Custom`])!=="");function Nt(e,o){return[...e.values()].filter(a=>a.layer==="CHARACTER").filter(a=>Ta(a,J(a),o)).sort((a,i)=>(a.name||"").localeCompare(i.name||"","pt-BR"))}function Ie(e,o){var i;const a=e.type==="IMAGE"?(i=e.image)==null?void 0:i.url:void 0;return a?`<img class="ficha-token" src="${E(a)}" alt="" />`:`<span class="ficha-token ficha-token-letra">${E(o.slice(0,1).toUpperCase())}</span>`}function Ca(e,o,a,i,c){return`<label class="ficha-rotulo">${o}</label>
  <select class="ficha-campo" data-identidade="${e}">
    ${[...a,"Personalizada…"].map(p=>`<option ${p===i?"selected":""}>${E(p)}</option>`).join("")}
  </select>
  ${i==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${e}"
        placeholder="Escreva a sua opção" value="${E(c)}" />`:""}`}function Ne(e,o){(!h||h.tokenId!==e.id)&&(h=Se(e.id));const a=h,i=a.tipo==="ameaca"&&a.nivel>1?5:4,c=`<div class="criacao-passos">${Array.from({length:i},(v,f)=>`<i class="${f<a.passo?"on":""}"></i>`).join("")}</div>`;let p="";if(a.passo===1)p=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${E(e.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      <button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>
    </div>
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(v=>`<button data-criacao-categoria="${v}"
        class="${a.categoria===v?"sel":""}">${$a[v]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)p=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${Ca("ancestralidade","Ancestralidade",kt,a.ancestralidade,a.ancestralidadeCustom)}
    ${Ca("origem","Origem",Wa,a.origem,a.origemCustom)}
    ${Ca("profissao","Profissão",Za,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${it.map((v,f)=>`<option value="${f}" ${a.kit===f?"selected":""}>${E(v.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const v=la(a.ancestralidade,a.ancestralidadeCustom),f=Kt[v],L=2-wa(a.atributos);p=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${f?`; ${f} é o restrito de ${E(v)} e não recebe o ponto de ancestralidade`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${L}</strong></p>
    <div class="ficha-atributos">${Ea.map(n=>`
      <div class="ficha-atributo"><span>${n}${n===f?" · restrito":""}</span>
      <b>${a.atributos[n]>0?"+":""}${a.atributos[n]}</b>
      <small>CD ${At(a.atributos[n])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${n}" ${Wt(a.atributos,n)?"":"disabled"}>−</button>
        <button data-atributo-mais="${n}" ${Zt(a.atributos,n,v)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&i===5){const f=nt(a)-a.pontosPv-a.pontosPm,L=rt(a.nivel),n=wa(a.atributosPares);p=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${$a[a.categoria]}: distribua os pontos de PV/PM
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
      <span class="chip">${L-n} restantes</span></div>
      <div class="escolha-4">${Ea.map(I=>{const x=a.atributos[I]+a.atributosPares[I];return`<button data-evolucao-atributo="${I}"
          ${n>=L||x>=4?"disabled":""}>${I} + (${x>0?"+":""}${x})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const v=Lt(a),f=xt(v,Ct(a),null);p=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${$a[a.categoria]}`}
    · ${E(v.ancestralidade)} · ${E(v.origem)} · ${E(v.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${f.pvMax}</b></div>
      <div>PM<b>${f.pmMax}</b></div><div>PA<b>${f.paMax}</b></div>
      <div>PAr<b>${f.parMax}</b></div>
    </div>
    <p class="ficha-dica">${ae(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${E(it[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const u=It(a),d=te(a.atributos,la(a.ancestralidade,a.ancestralidadeCustom)),m=i<5||a.pontosPv+a.pontosPm===nt(a)&&wa(a.atributosPares)===rt(a.nivel),g=a.passo===1?!0:a.passo===2?u:a.passo===3?d:m;return`${c}${p}
  ${_?`<div class="mensagem">${E(_)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<i?`<button class="controle principal" data-criacao-avancar ${g?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${g?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Ct(e){return{pv:e.atributosPares.FOR+e.atributosPares.DES,pm:e.atributosPares.INT+e.atributosPares.VON}}function Lt(e){const o={...e.atributos};for(const a of Ea)o[a]+=e.atributosPares[a];return{tipo:e.tipo,categoria:e.tipo==="ameaca"?e.categoria:null,nivel:e.tipo==="jogador"?1:e.nivel,ancestralidade:la(e.ancestralidade,e.ancestralidadeCustom),origem:la(e.origem,e.origemCustom),profissao:la(e.profissao,e.profissaoCustom),atributos:o,pontosPv:e.pontosPv,pontosPm:e.pontosPm,kit:e.tipo==="jogador"?e.kit:null}}function Ce(e,o,a){const i=a?"":"disabled",c=(u,d,m,g)=>`
    <span class="mini-recurso" title="${g} ${d}/${m}">
      <span class="mini-rotulo">${g}</span>
      <button class="mini-passo" data-ficha-passo="${e}:${u}:-1" ${i}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${u}"
        style="width:${Math.round(ht(d,m)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${e}:${u}"
          value="${d}/${m}" ${i} autocomplete="off" spellcheck="false"
          aria-label="${g} ${d} de ${m}" /></span>
      <button class="mini-passo" data-ficha-passo="${e}:${u}:1" ${i}>+</button>
    </span>`,p=(u,d,m,g)=>`<span class="mini-pips" title="${g} ${d}/${m}">
      <span class="mini-rotulo">${g}</span>${m===0?`<span class="ficha-dica">sem ${g}</span>`:Array.from({length:Math.min(m,6)},(v,f)=>`<button class="mini-pip ${u} ${f<d?"aceso":""}"
            data-ficha-pip="${e}:${u}:${f}" ${i}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${c("pv",o.pv,o.pvMax,"PV")}${c("pm",o.pm,o.pmMax,"PM")}
    <span class="linha-pips">${p("pa",o.pa,o.paMax,"PA")}${p("par",o.par,o.parMax,"PAr")}</span>
  </div>`}function Le(e,o){const a=o?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${a} aria-label="Acrescentar talento">+</button></div>`+e.talentos.map((i,c)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${c}" value="${E(i.nome)}"
        placeholder="Nome do talento" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${c}"
          ${i.nome.trim()||i.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${c}" ${c===0||!o?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${c}" ${c===e.talentos.length-1||!o?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${c}" ${a} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${c}"
      placeholder="Texto editável do talento" ${a}>${E(i.texto)}</textarea>
  </div>`).join("")}function Te(e,o){const a=o?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${a} aria-label="Acrescentar equipamento">+</button></div>`+e.equipamentos.map((i,c)=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${c}" value="${E(i.nome)}" ${a} />
    <button class="iconbtn" data-equip-excluir="${c}" ${a} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${c}"
    placeholder="Descrição do equipamento" ${a}>${E(i.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+ue.map(({categoria:i,condicao:c})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${i}</b><small>${c}</small></div>
    <select data-riqueza="${i}" ${a}>${pe.map(p=>`<option ${e.riquezas[i]===p?"selected":""}>${p}</option>`).join("")}
    </select></div>`).join("")}function Me(e,o){const a=o?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${a} aria-label="Acrescentar nota">+</button></div>`+(e.notas.length?e.notas.map((i,c)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${c}" value="${E(i.titulo)}"
        placeholder="Título da nota" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${c}" ${c===0||!o?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${c}" ${c===e.notas.length-1||!o?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${c}" ${a} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${c}"
      placeholder="Texto da nota" ${a}>${E(i.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function qe(e,o){(!M||M.tokenId!==e.id)&&(M={tokenId:e.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=M,i=o.nivel+1,c=ee(o),p=2-a.pontosPv-a.pontosPm,u=p===0&&(!c||a.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${i}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${o.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${p} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${p<=0?"disabled":""}>PV + (${a.pontosPv})</button>
      <button data-subida-pm ${p<=0?"disabled":""}>PM + (${a.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${c?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${Ea.map(d=>`<button data-subida-atributo="${d}" class="${a.atributo===d?"sel":""}"
        ${o.atributos[d]>=4?"disabled":""}>${d} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      value="${E(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      placeholder="Texto editável">${E(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${u?"":"disabled"}>Aplicar N ${i}</button></div>
  </div>`}function Re(e,o,a,i=[]){var L;const c=ua("ficha"),p=document.activeElement;if(!Qa&&p&&c.contains(p)&&["INPUT","TEXTAREA","SELECT"].includes(p.tagName))return;Qa=!1;const u=Nt(e,o);(!G||!u.some(n=>n.id===G))&&(G=(a??[]).find(I=>u.some(x=>x.id===I))??((L=u[0])==null?void 0:L.id)??null);const d=G?e.get(G):void 0,m=u.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${u.map(n=>`<option value="${n.id}"
        ${n.id===G?"selected":""}>${E(n.name||"Token")}</option>`).join("")}
    </select>`:"";let g;if(!d)g=`<p class="vazio grande">Nenhum token acessível na cena.
      ${o.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const n=ga(d);if(!n)g=Ne(d);else{const I=Ka(d)??{...bt},x=ft(I,o)||Ta(d,I.donoId,o),H=fa==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${n.exaustao}</span></div></div>
          ${Le(n,x)}`:fa==="personagem"?(o.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${I.donoId?"":"selected"}>Mestre</option>
            ${i.filter(P=>P.role!=="GM").map(P=>`<option value="${P.id}" ${I.donoId===P.id?"selected":""}>${E(P.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(P=>{const U=P==="ancestralidade"?kt:P==="origem"?Wa:Za,Q=n[P],t=Na===P||!U.includes(Q),s=P==="ancestralidade"?"Ancestralidade":P==="origem"?"Origem":"Profissão";return Ca(`ficha-${P}`,s,U,t?"Personalizada…":Q,t?Q:"")+`<textarea class="ficha-campo rp" data-rp="${P}"
              placeholder="RP — como ${s.toLowerCase()} aparece no personagem"
              ${x?"":"disabled"}>${E(n.rp[P])}</textarea>`}).join(""):fa==="itens"?Te(n,x):Me(n,x);g=`
      <div class="ficha-cabecalho">
        ${Ie(d,d.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${E(d.name||"")}"
            ${x?"":"disabled"} aria-label="Nome" />
          <span class="sub">${E(n.ancestralidade)} · ${E(n.origem)} · ${E(n.profissao)}</span>
          <span class="sub">${n.tipo==="jogador"?"Jogador":`Ameaça · ${$a[n.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${n.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${x?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${n.xp}/10</span>
            <button data-xp-mais ${x?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${Ce(d.id,I,x)}
      <div class="ficha-atributos">${Ea.map(P=>`
        <button class="ficha-atributo ${(y==null?void 0:y.tokenId)===d.id&&y.atributo===P?"sel":""}"
          data-atributo-rolar="${P}" ${x?"":"disabled"}
          title="Rolar ${P} pelo Dice+ (pergunta o conjunto, padrão ${ha})"
          aria-label="Rolar ${P} ${n.atributos[P]>0?"+":""}${n.atributos[P]} pelo Dice+">
        <span>${P} 🎲</span>
        <b>${n.atributos[P]>0?"+":""}${n.atributos[P]}</b>
        <small>CD ${At(n.atributos[P])}</small></button>`).join("")}
        ${(y==null?void 0:y.tokenId)===d.id?`
        <div class="rolagem-atributo">
          <span class="rolagem-rotulo">${y.atributo}
            ${n.atributos[y.atributo]>0?"+":""}${n.atributos[y.atributo]} · conjunto</span>
          <input class="ficha-campo" id="conjunto-atributo"
            value="${E(y.conjunto)}"
            placeholder="${ha}" autocomplete="off" spellcheck="false"
            ${y.rolando?"disabled":""}
            aria-label="Conjunto de dados para rolar ${y.atributo}, padrão ${ha}" />
          <button class="controle principal" data-atributo-confirmar
            ${y.rolando?"disabled":""}>${y.rolando?"Rolando…":"🎲 Rolar"}</button>
          <button class="iconbtn" data-atributo-cancelar
            ${y.rolando?"disabled":""}
            aria-label="Cancelar rolagem">×</button>
          ${y.resultado?`<p class="rolagem-resultado">${E(y.resultado)}</p>`:""}
        </div>`:""}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${n.exaustao>0?`−${n.exaustao} degrau${n.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${x?"":"disabled"}>−</button>
          <b>${n.exaustao}</b>
          <button data-exaustao-mais ${x?"":"disabled"}>+</button>
        </span></div>
      ${Qt(n)&&x?qe(d,n):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([P,U])=>`<button data-subguia="${P}" class="${fa===P?"on":""}">${U}</button>`).join("")}
      </div>
      ${H}`}}const v=`<div class="ficha">${m}${g}
    ${_&&d&&ga(d)?`<div class="mensagem">${E(_)}</div>`:""}</div>`;if(v===Ya)return;Ya=v;const f=c.scrollTop;c.innerHTML=v,c.scrollTop=f,we(e,o)}function k(e=!1){Ya="",e&&(Qa=!0),C()}function we(e,o){var n,I,x,H,P,U,Q;const a=ua("ficha"),i=(t,s)=>a.querySelectorAll(t).forEach(r=>r.addEventListener("click",()=>s(r))),c=G?e.get(G):void 0;if((n=a.querySelector("#ficha-token"))==null||n.addEventListener("change",t=>{G=t.target.value,h=null,M=null,_="",y=null,k(!0)}),!c)return;const p=c.id,u=async(t,s="Só o dono do token ou o mestre edita esta ficha.")=>{_=await Da(p,(b,q)=>b?t(b,q):null,o).catch(()=>!1)?"":s,k()},d=async t=>{_=await Pt(p,t,o).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",k()};i("[data-criacao-tipo]",t=>{h&&(h.tipo=t.dataset.criacaoTipo,h.tipo==="jogador"&&(h.nivel=1),k())}),i("[data-criacao-categoria]",t=>{h&&(h.categoria=t.dataset.criacaoCategoria),k()}),(I=a.querySelector("#criacao-nivel"))==null||I.addEventListener("change",t=>{h&&(h.nivel=Math.max(1,Math.min(12,Math.round(Number(t.target.value))||1))),k()}),a.querySelectorAll("[data-identidade]").forEach(t=>t.addEventListener("change",()=>{const s=t.dataset.identidade;if(s.startsWith("ficha-")){const r=s.slice(6);t.value!=="Personalizada…"?(Na=null,u(b=>({ficha:{...b,[r]:t.value}}))):(Na=r,xa=s,k(!0));return}h&&(h[s]=t.value,t.value==="Personalizada…"&&(xa=s),k(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(t=>{xa===t.dataset.identidadeCustom&&(xa=null,t.focus(),t.select()),t.addEventListener("input",()=>{const s=t.dataset.identidadeCustom;if(s.startsWith("ficha-")||!h)return;h[`${s}Custom`]=t.value;const r=a.querySelector("[data-criacao-avancar]");r&&(r.disabled=!It(h))}),t.addEventListener("change",()=>{const s=t.dataset.identidadeCustom;if(s.startsWith("ficha-")){const r=s.slice(6);t.value.trim()&&(Na=null,u(b=>({ficha:{...b,[r]:t.value.trim()}})));return}h&&(h[`${s}Custom`]=t.value)})}),(x=a.querySelector("#criacao-kit"))==null||x.addEventListener("change",t=>{h&&(h.kit=Number(t.target.value))}),i("[data-atributo-mais]",t=>{h&&(h.atributos[t.dataset.atributoMais]+=1),k()}),i("[data-atributo-menos]",t=>{h&&(h.atributos[t.dataset.atributoMenos]-=1),k()}),i("[data-evolucao-pv]",()=>{h&&(h.pontosPv+=1),k()}),i("[data-evolucao-pm]",()=>{h&&(h.pontosPm+=1),k()}),i("[data-evolucao-pv-menos]",()=>{h&&(h.pontosPv-=1),k()}),i("[data-evolucao-pm-menos]",()=>{h&&(h.pontosPm-=1),k()}),i("[data-evolucao-atributo]",t=>{h&&(h.atributosPares[t.dataset.evolucaoAtributo]+=1),k()}),i("[data-evolucao-refazer]",()=>{h&&(h.pontosPv=0,h.pontosPm=0,h.atributosPares={FOR:0,DES:0,INT:0,VON:0}),k()}),i("[data-criacao-voltar]",()=>{h&&(h.passo-=1),k()}),i("[data-criacao-avancar]",()=>{h&&(h.passo+=1),_="",k()}),i("[data-criacao-criar]",async()=>{if(!h)return;const t=h,s=Lt(t),r=await Da(p,(b,q)=>{if(b)return null;const T=q.donoId??(o.papel==="PLAYER"?o.id:null);return{ficha:oe(s),recursos:xt(s,Ct(t),T)}},o).catch(()=>!1);_=r?"":"Não deu para criar: a ficha já existe ou sem permissão.",r&&(h=null),k()}),i("[data-subguia]",t=>{fa=t.dataset.subguia,k()}),(H=a.querySelector("#ficha-dono"))==null||H.addEventListener("change",t=>{const s=t.target.value||null;u((r,b)=>({ficha:r,recursos:{...b,donoId:s}}))}),(P=a.querySelector("#ficha-nome"))==null||P.addEventListener("change",t=>{const s=t.target.value;u(r=>({ficha:r,nome:s}))}),i("[data-xp-mais]",()=>u(t=>({ficha:{...t,xp:t.xp+1}}))),i("[data-xp-menos]",()=>u(t=>({ficha:{...t,xp:Math.max(0,t.xp-1)}}))),i("[data-exaustao-mais]",()=>u(t=>({ficha:{...t,exaustao:t.exaustao+1}}))),i("[data-exaustao-menos]",()=>u(t=>({ficha:{...t,exaustao:Math.max(0,t.exaustao-1)}}))),i("[data-ficha-passo]",t=>{const[,s,r]=t.dataset.fichaPasso.split(":");d(b=>gt(b,s,Number(r)))}),i("[data-ficha-pip]",t=>{const[,s,r]=t.dataset.fichaPip.split(":");d(b=>Et(b,s,Number(r)))}),a.querySelectorAll("[data-ficha-valor]").forEach(t=>{let s=!1;const r=()=>{if(s)return;s=!0;const[,b]=t.dataset.fichaValor.split(":"),q=t.value;t.blur(),d(T=>$t(T,b,q)??T)};t.addEventListener("keydown",b=>{b.key==="Enter"&&(b.preventDefault(),r()),b.key==="Escape"&&(s=!0,t.blur(),k())}),t.addEventListener("blur",r)}),i("[data-talento-mostrar]",async t=>{var Aa,pa;const s=Number(t.dataset.talentoMostrar),b=(await sa()).get(p),q=ga(b),T=q==null?void 0:q.talentos[s];if(!b||!q||!T)return;if(!Ta(b,J(b),o)){_="Você não acessa esta ficha.",k();return}const X=(Aa=a.querySelector(`[data-talento-nome="${s}"]`))==null?void 0:Aa.value,Pa=(pa=a.querySelector(`[data-talento-texto="${s}"]`))==null?void 0:pa.value,F=(X??T.nome).trim(),ta=Pa??T.texto,D=F||"Talento";await w.broadcast.sendMessage(Xa,{tipo:"talento-balao",tokenId:p,titulo:D,texto:ta},{destination:"LOCAL"}).catch(()=>{});const ea=!b.visible||q.tipo==="ameaca",W=`${b.name||"Token"} mostrou o talento “${D}”${ta.trim()?`: ${ta.trim()}`:""}`;await La(ma=>ct(ma,W,ea)).catch(()=>null)});const m=t=>u(s=>({ficha:{...s,talentos:t([...s.talentos])}}));i("[data-talento-mais]",()=>m(t=>[...t,{id:Oa("talento"),nome:"",texto:""}])),i("[data-talento-excluir]",t=>m(s=>s.filter((r,b)=>b!==Number(t.dataset.talentoExcluir)))),i("[data-talento-cima]",t=>m(s=>{const r=Number(t.dataset.talentoCima);return[s[r-1],s[r]]=[s[r],s[r-1]],s})),i("[data-talento-baixo]",t=>m(s=>{const r=Number(t.dataset.talentoBaixo);return[s[r+1],s[r]]=[s[r],s[r+1]],s}));const g=t=>{var q,T;const s=a.querySelector(`[data-talento-mostrar="${t}"]`);if(!s)return;const r=((q=a.querySelector(`[data-talento-nome="${t}"]`))==null?void 0:q.value)??"",b=((T=a.querySelector(`[data-talento-texto="${t}"]`))==null?void 0:T.value)??"";s.disabled=!(r.trim()||b.trim())};a.querySelectorAll("[data-talento-nome]").forEach(t=>{t.addEventListener("input",()=>g(Number(t.dataset.talentoNome))),t.addEventListener("change",()=>m(s=>{const r=Number(t.dataset.talentoNome);return s[r]={...s[r],nome:t.value},s}))}),a.querySelectorAll("[data-talento-texto]").forEach(t=>{t.addEventListener("input",()=>g(Number(t.dataset.talentoTexto))),t.addEventListener("change",()=>m(s=>{const r=Number(t.dataset.talentoTexto);return s[r]={...s[r],texto:t.value},s}))}),a.querySelectorAll("[data-rp]").forEach(t=>t.addEventListener("change",()=>u(s=>({ficha:{...s,rp:{...s.rp,[t.dataset.rp]:t.value}}})))),i("[data-equip-mais]",()=>u(t=>({ficha:{...t,equipamentos:[...t.equipamentos,{id:Oa("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),i("[data-equip-excluir]",t=>u(s=>({ficha:{...s,equipamentos:s.equipamentos.filter((r,b)=>b!==Number(t.dataset.equipExcluir))}}))),a.querySelectorAll("[data-equip-nome]").forEach(t=>t.addEventListener("change",()=>u(s=>{const r=[...s.equipamentos],b=Number(t.dataset.equipNome);return r[b]={...r[b],nome:t.value},{ficha:{...s,equipamentos:r}}}))),a.querySelectorAll("[data-equip-descricao]").forEach(t=>t.addEventListener("change",()=>u(s=>{const r=[...s.equipamentos],b=Number(t.dataset.equipDescricao);return r[b]={...r[b],descricao:t.value},{ficha:{...s,equipamentos:r}}}))),a.querySelectorAll("[data-riqueza]").forEach(t=>t.addEventListener("change",()=>u(s=>({ficha:{...s,riquezas:{...s.riquezas,[Number(t.dataset.riqueza)]:t.value}}}))));const v=t=>u(s=>({ficha:{...s,notas:t([...s.notas])}}));i("[data-nota-mais]",()=>v(t=>[...t,{id:Oa("nota"),titulo:"",texto:""}])),i("[data-nota-excluir]",t=>v(s=>s.filter((r,b)=>b!==Number(t.dataset.notaExcluir)))),i("[data-nota-cima]",t=>v(s=>{const r=Number(t.dataset.notaCima);return[s[r-1],s[r]]=[s[r],s[r-1]],s})),i("[data-nota-baixo]",t=>v(s=>{const r=Number(t.dataset.notaBaixo);return[s[r+1],s[r]]=[s[r],s[r+1]],s})),a.querySelectorAll("[data-nota-titulo]").forEach(t=>t.addEventListener("change",()=>v(s=>{const r=Number(t.dataset.notaTitulo);return s[r]={...s[r],titulo:t.value},s}))),a.querySelectorAll("[data-nota-texto]").forEach(t=>t.addEventListener("change",()=>v(s=>{const r=Number(t.dataset.notaTexto);return s[r]={...s[r],texto:t.value},s}))),i("[data-atributo-rolar]",t=>{const s=t.dataset.atributoRolar;y!=null&&y.rolando||((y==null?void 0:y.tokenId)===p&&y.atributo===s?y=null:(y={tokenId:p,atributo:s,conjunto:ha,resultado:"",rolando:!1},Ga=!0),k(!0))}),i("[data-atributo-cancelar]",()=>{y!=null&&y.rolando||(y=null,k(!0))});const f=a.querySelector("#conjunto-atributo");f&&Ga&&(Ga=!1,f.focus(),f.select()),f==null||f.addEventListener("input",()=>{y&&(y.conjunto=f.value)});const L=async()=>{const t=y;if(!(!t||t.tokenId!==p||t.rolando)){if(t.conjunto=(f==null?void 0:f.value)??t.conjunto,!ut(t.conjunto,0)){t.resultado=`Escreva o conjunto, ex.: ${ha}.`,k(!0);return}t.rolando=!0,t.resultado="",k(!0);try{const r=(await sa()).get(p),b=ga(r);if(!r||!b)throw new Error("ficha sumiu");if(!Ta(r,J(r),o)){t.resultado="Você não acessa esta ficha.";return}const q=b.atributos[t.atributo],T=ut(t.conjunto,q),X=!r.visible||b.tipo==="ameaca",F=await new ke({enviar:(D,ea,W)=>w.broadcast.sendMessage(D,ea,{destination:W}),ouvir:(D,ea)=>w.broadcast.onMessage(D,W=>ea(W.data))}).rolar({playerId:o.id,playerName:await w.player.getName().catch(()=>"Jogador"),diceNotation:T,rollTarget:X?"gm_only":"everyone"});t.resultado=`🎲 ${t.atributo} ${T} = ${F.total}`+(F.resumo?` (${F.resumo})`:"");const ta=`${r.name||"Token"} rolou ${t.atributo}: ${T} = ${F.total}`+(F.resumo?` (${F.resumo})`:"");await La(D=>ct(D,ta,X)).catch(()=>null)}catch(s){t.resultado=s instanceof aa?s.message:"Não deu para rolar pelo Dice+ agora."}finally{t.rolando=!1,y===t&&k(!0)}}};i("[data-atributo-confirmar]",()=>{L()}),f==null||f.addEventListener("keydown",t=>{t.key==="Enter"&&(t.preventDefault(),L()),t.key==="Escape"&&(t.preventDefault(),y!=null&&y.rolando||(y=null,k(!0)))}),i("[data-subida-pv]",()=>{M&&(M.pontosPv+=1),k()}),i("[data-subida-pm]",()=>{M&&(M.pontosPm+=1),k()}),i("[data-subida-pv-menos]",()=>{M&&(M.pontosPv-=1),k()}),i("[data-subida-pm-menos]",()=>{M&&(M.pontosPm-=1),k()}),i("[data-subida-atributo]",t=>{M&&(M.atributo=t.dataset.subidaAtributo),k()}),(U=a.querySelector("#subida-talento-nome"))==null||U.addEventListener("input",t=>{M&&(M.talentoNome=t.target.value)}),(Q=a.querySelector("#subida-talento-texto"))==null||Q.addEventListener("input",t=>{M&&(M.talentoTexto=t.target.value)}),i("[data-subida-depois]",()=>{M=null,k()}),i("[data-subida-aplicar]",async()=>{var r,b;if(!M)return;const t=M;t.talentoNome=((r=a.querySelector("#subida-talento-nome"))==null?void 0:r.value)??"",t.talentoTexto=((b=a.querySelector("#subida-talento-texto"))==null?void 0:b.value)??"";const s=await Da(p,(q,T)=>q?se(q,T,t):null,o).catch(()=>!1);_=s?"":"Subida recusada: confira pontos e atributo.",s&&(M=null),k()})}function Tt(e,o,a,i){var L;const c=ua("bastidores"),p=Nt(e,o),u=new Map(i.map(n=>[n.id,n.name])),d=p.filter(n=>(n.name||"").toLowerCase().includes(Ba.trim().toLowerCase())).map(n=>{const I=ga(n),x=Ka(n),H=yt(a,n.id),P=J(n);return`<button class="bastidor-linha" data-bastidor-token="${n.id}">
        ${St(n,n.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${E(n.name||"Token")}</span>
          <span class="sub">${I?`${I.tipo==="jogador"?"Jogador":`Ameaça · ${$a[I.categoria??"comum"]}`} · N ${I.nivel}`:"Sem ficha — clique para criar"}
          ${H?` · ${ca(H.grupo)}`:""}
          ${P?` · dono: ${E(u.get(P)??"jogador")}`:" · dono: mestre"}
          ${n.visible?"":" · oculto"}</span>
          ${x?`<span class="sub">PV ${x.pv}/${x.pvMax} · PM ${x.pm}/${x.pmMax} · PA ${x.pa}/${x.paMax} · PAr ${x.par}/${x.parMax}</span>`:""}
        </span>
      </button>`}).join(""),m=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      value="${E(Ba)}" autocomplete="off" />
    <p class="ficha-dica">${o.papel==="GM"?`${p.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${d||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(m===Ha)return;Ha=m;const g=document.activeElement,v=c.querySelector("#lista-bastidores");if(g&&c.contains(g)&&g.id==="busca-bastidores"&&v){v.innerHTML=d||'<p class="vazio grande">Nenhum token acessível.</p>',vt(c);return}const f=c.scrollTop;c.innerHTML=m,c.scrollTop=f,(L=c.querySelector("#busca-bastidores"))==null||L.addEventListener("input",n=>{Ba=n.target.value,Ha="",c.querySelector("#lista-bastidores")&&Tt(e,o,a,i)}),vt(c)}function vt(e){e.querySelectorAll("[data-bastidor-token]").forEach(o=>o.addEventListener("click",()=>{G=o.dataset.bastidorToken,h=null,M=null,_="",Y="ficha",et(),ya=0,k()}))}async function De(){var d,m,g,v,f,L,n,I,x,H,P,U,Q,t;const e=++pt,o=((d=document.querySelector(".lista-combate"))==null?void 0:d.scrollTop)??0,[a,i,c,p,u]=await Promise.all([Ra(),sa(),na(),w.player.getSelection(),w.party.getPlayers().catch(()=>[])]);if(e===pt){if(mt(a),Y==="iniciativa"){const s=c.papel==="GM",r=new Set(p??[]),b=S=>{var O;return Gt(((O=i.get(S))==null?void 0:O.visible)??!0,c.papel)},q={...a,participantes:a.participantes.filter(S=>b(S.tokenId))},T=ot(a,p),X=T?i.get(T):void 0,Pa=T?b(T):!1,F=!!T&&ra(J(X),c),ta=a.fase==="combate"?`Rodada ${a.rodada} · <strong>${a.detentor?ca(a.detentor):"—"}</strong>`:a.fase==="encerrado"?`Encerrado (rodada ${a.rodada})`:"Preparando",D=(S,O,K,Z,oa="")=>`<button class="controle ${oa}" id="${S}" ${K?"":"disabled"}
       title="${E(Z)}" aria-label="${E(Z)}">${O}</button>`,ea=`
    <div class="controles">
      ${a.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(S=>`
            <button class="segmento ${Va===S?"ativo":""}"
              data-detentor="${S}" ${s?"":"disabled"}
              title="${ca(S)} abrem com a iniciativa">${ca(S)}</button>`).join("")}
        </span>
        ${D("iniciar","▶ Iniciar",s&&a.participantes.length>0,s?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal iniciar")}
      `:""}
      ${D("preparar","⚙ Preparar",s,a.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos","preparar")}
      ${D("reiniciar","↺",s&&a.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${D("encerrar","■",s&&a.fase!=="encerrado","Encerrar: sair de combate e remover as luzes, sem apagar recursos","icone")}
      ${D("voltar-turno","↩",s&&a.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
    </div>
    ${a.fase==="combate"?`
    <div class="acoes-turno">
      ${D("passar-iniciativa","Passar iniciativa",F,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${D("perder-iniciativa","Perder iniciativa",F,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${T?`Agindo: <strong>${Pa?E((X==null?void 0:X.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com luz."}</p>`:""}`,W=S=>{const{podemAgir:O,total:K}=Ht(q,S),Z=a.fase==="combate"&&a.detentor===S,oa=q.participantes.filter(l=>l.grupo===S).map(l=>{const $=i.get(l.tokenId),A=($==null?void 0:$.name)||"Token removido",N=Ut(a,l.tokenId),R=ra(J($),c),z=Xt(S),ia=Jt(S,c.papel)?Ka($):null,ka=!!ia&&ft(ia,c),Mt=$&&!$.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${N} ${R?"":"sem-acoes"} ${r.has(l.tokenId)?"selecionado":""}"
             data-token="${l.tokenId}" title="${E(A)} — ${st[N]}">
          ${St($,A)}
          <span class="nome-bloco"><span class="nome">${E(A)} ${Mt}</span>
            <span class="estado">${st[N]}</span></span>
          ${R?`<button class="mini" data-mover="${l.tokenId}:${z}"
              title="Mover para ${ca(z)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${l.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${ia?xe(l.tokenId,ia,ka):""}
        </div>`}).join("");return`
    <section class="grupo ${Z?"detem":""}">
      <h2>${ca(S)} <span class="contador">${O}/${K}</span>
        ${Z?'<span class="selo">iniciativa</span>':""}</h2>
      ${oa||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},Aa=a.participantes.filter(S=>!b(S.tokenId)).map(S=>{var O;return(O=i.get(S.tokenId))==null?void 0:O.name}).filter(S=>!!S),pa=Sa&&Ia?jt(Vt(a,w.room.id).filter(S=>!Aa.some(O=>S.includes(O))),c.papel):[],ma=`
  <div class="painel${V?" lista-colapsada":""}">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados</span><span class="estado-combate">${ta}</span></span><button class="controle icone fechar" id="fechar" title="Fechar o painel" aria-label="Fechar o painel">✕</button></div>
      ${ea}
      ${j?`<div class="mensagem">${E(j)}</div>`:""}
    </header>
    <button class="divisor-lista" id="alternar-lista" aria-expanded="${!V}"
      title="${V?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo"}">
      <span class="divisor-linha"></span><span class="divisor-seta">${V?"▸":"▾"}</span><span class="divisor-linha"></span>
    </button>
    <main class="lista-combate" ${V?"hidden":""}>
      ${q.participantes.length===0?`
        <p class="vazio grande">${s?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${W("aliados")}
      ${W("ameacas")}
      <details class="opcoes" ${Sa?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <details class="log-interno" ${Ia?"open":""}>
          <summary>📜 Log da rodada ${a.rodada}</summary>
          <ul class="log-lista">
            ${pa.length?pa.map(S=>`<li>${E(S)}</li>`).join(""):'<li class="log-vazio">Nada nesta rodada ainda.</li>'}
          </ul>
        </details>
        <p>Recursos no token: selecionar abre PV acima, PM abaixo e PA/PAr à
        direita — clique no número, digite <strong>-3</strong> e Enter. Dono do
        token é quem detém a ficha. Ao passar/perder o turno, o fôlego de
        combate recupera PA/PAr cheios de quem agiu.</p>
        ${s?`
        <div class="opcoes-botoes">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>`:"<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>"}
      </details>
    </main>
  </div>`;if(ma!==va){va=ma,ua("iniciativa").innerHTML=ma;const S=document.querySelector(".lista-combate");S&&(S.scrollTop=o),za();const O=async(l,$)=>{l&&await mt(l),j=l?"":$,C()},K=async(l,$)=>O(await La(l),$);B.querySelectorAll("[data-detentor]").forEach(l=>l.addEventListener("click",()=>{Va=l.dataset.detentor,C()})),(m=document.getElementById("iniciar"))==null||m.addEventListener("click",()=>K(l=>ie(l,Va),"Não dá para iniciar: o grupo escolhido está vazio.")),(g=document.getElementById("preparar"))==null||g.addEventListener("click",async()=>{const l=await zt().catch(()=>null);if(l){const $=l.participantes.filter(A=>A.grupo==="aliados").length;j=`Preparado: ${$} Aliado(s), ${l.participantes.length-$} Ameaça(s), todos com recursos.`,C()}else j="Nada para preparar (sem tokens Character novos na cena).",C()}),(v=document.getElementById("reiniciar"))==null||v.addEventListener("click",()=>K(ne,"Nada para reiniciar.")),(f=document.getElementById("encerrar"))==null||f.addEventListener("click",()=>K(re,"Combate já encerrado.")),(L=document.getElementById("voltar-turno"))==null||L.addEventListener("click",async()=>O(await _t(),"Nada para voltar.")),(n=document.getElementById("fechar"))==null||n.addEventListener("click",async()=>{await w.broadcast.sendMessage(Xa,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const Z=l=>async()=>{const $=await Ra(),A=ot($,await w.player.getSelection().catch(()=>{}));if(!A){j="Selecione um token com luz primeiro.",C();return}const N=(await sa()).get(A);if(!ra(J(N),await na())){j="Só o dono do token ou o mestre conclui este turno.",C();return}O(await Yt(A,l,(N==null?void 0:N.name)||"Token"),"Este turno já foi concluído.")};(I=document.getElementById("passar-iniciativa"))==null||I.addEventListener("click",Z("passar")),(x=document.getElementById("perder-iniciativa"))==null||x.addEventListener("click",Z("perder")),B.querySelectorAll("[data-mover]").forEach(l=>l.addEventListener("click",async $=>{$.stopPropagation();const[A,N]=l.dataset.mover.split(":"),R=(await sa()).get(A);if(!ra(J(R),await na())){j="Só o dono do token ou o mestre move este token.",C();return}K(z=>ce(z,A,N),"Token já está nesse grupo.")})),B.querySelectorAll("[data-remover]").forEach(l=>l.addEventListener("click",async $=>{$.stopPropagation();const A=l.dataset.remover,N=(await sa()).get(A);if(!ra(J(N),await na())){j="Só o dono do token ou o mestre remove este token.",C();return}K(R=>le(R,[A]),"Token já saiu da iniciativa.")})),B.querySelectorAll(".linha-participante").forEach(l=>l.addEventListener("click",async()=>{const $=l.dataset.token;await w.player.select([$],!0).catch(()=>{});const A=await Ra(),N=yt(A,$),R=(await sa()).get($);N&&N.grupo===A.detentor&&!N.agiu&&ra(J(R),await na())&&await La(z=>de(z,$)),C()})),(H=document.getElementById("alternar-lista"))==null||H.addEventListener("click",()=>{V=!V;const l=document.querySelector(".lista-combate"),$=document.getElementById("alternar-lista"),A=document.querySelector(".painel");if(l&&(l.hidden=V),A==null||A.classList.toggle("lista-colapsada",V),$){$.setAttribute("aria-expanded",String(!V)),$.title=V?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo";const N=$.querySelector(".divisor-seta");N&&(N.textContent=V?"▸":"▾")}va="",ya=0,za()}),(P=document.querySelector(".log-interno"))==null||P.addEventListener("toggle",l=>{Ia=l.target.open,va="",C()});const oa=async(l,$)=>{j=await Pt(l,$,await na()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",C()};B.querySelectorAll(".recursos-linha").forEach(l=>l.addEventListener("click",$=>$.stopPropagation())),B.querySelectorAll("[data-recurso-passo]").forEach(l=>l.addEventListener("click",$=>{$.stopPropagation();const[A,N,R]=l.dataset.recursoPasso.split(":");oa(A,z=>gt(z,N,Number(R)))})),B.querySelectorAll("[data-recurso-pip]").forEach(l=>l.addEventListener("click",$=>{$.stopPropagation();const[A,N,R]=l.dataset.recursoPip.split(":");oa(A,z=>Et(z,N,Number(R)))})),B.querySelectorAll("[data-recurso-valor]").forEach(l=>{let $=!1;const A=()=>{ba=!0,document.activeElement!==l&&l.focus({preventScroll:!0}),l.select()};l.addEventListener("pointerdown",R=>{l.disabled||(R.preventDefault(),R.stopPropagation(),A())}),l.addEventListener("click",R=>{R.stopPropagation(),l.disabled||A()}),l.addEventListener("focus",()=>{ba=!0,l.select()});const N=async()=>{if($)return;const[R,z]=l.dataset.recursoValor.split(":");$=!0,ba=!1;const ia=l.value;l.blur(),await oa(R,ka=>$t(ka,z,ia)??ka)};l.addEventListener("keydown",R=>{R.key==="Enter"&&(R.preventDefault(),N()),R.key==="Escape"&&($=!0,ba=!1,l.blur(),C())}),l.addEventListener("blur",()=>{$||N()})}),(U=document.querySelector(".opcoes"))==null||U.addEventListener("toggle",l=>{Sa=l.target.open,va="",C()}),(Q=document.getElementById("ativar"))==null||Q.addEventListener("click",async()=>{const l=await w.player.getSelection();if(!(l!=null&&l.length)){j="Selecione um token primeiro.",C();return}await w.scene.items.updateItems(l,$=>{for(const A of $)A.layer==="CHARACTER"&&!A.metadata[qa]&&(A.metadata[qa]={...bt})}),j="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",C()}),(t=document.getElementById("remover-recursos"))==null||t.addEventListener("click",async()=>{const l=await w.player.getSelection();if(!(l!=null&&l.length)){j="Selecione um token primeiro.",C();return}await w.scene.items.updateItems(l,$=>{for(const A of $)delete A.metadata[qa]}),j="Recursos removidos do token.",C()})}}Y==="ficha"&&Re(i,c,p,u),Y==="bastidores"&&Tt(i,c,a,u),za()}}let Ua=0,Ja=null;async function C(){var e,o;if(!(wt(ba,(e=document.activeElement)==null?void 0:e.tagName)&&((o=document.activeElement)!=null&&o.classList.contains("mini-valor"))))try{await Promise.race([De(),new Promise((a,i)=>setTimeout(()=>i(new Error("leitura demorou")),3e3))]),Ua=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),Ua<10&&Ja===null&&(Ua+=1,Ja=setTimeout(()=>{Ja=null,C()},600))}}w.onReady(()=>{w.scene.onMetadataChange(()=>{C()});let e="";w.scene.items.onChange(o=>{const a=Dt(o,Ot);a!==e&&(e=a,C())}),w.player.onChange(()=>{C()}),w.party.onChange(()=>{C()}),w.scene.onReadyChange(o=>{o&&C()}),C()});
