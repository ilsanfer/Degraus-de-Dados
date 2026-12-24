var Me=Object.defineProperty;var qe=(t,o,a)=>o in t?Me(t,o,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[o]=a;var Ia=(t,o,a)=>qe(t,typeof o!="symbol"?o+"":o,a);import{J as Te,O as T,i as we,C as Re,b as Ga,f as Ca,N as de,K as ue,M as pe,l as me,Q as ve,R as be}from"./reconciliacao-CL7lCfAi.js";/* empty css               */import{l as Na,x as Z,q as ea,k as ae,p as ta,d as Y,a as oa,y as De,z as Oe,B as je,C as Ve,h as fe,f as Fa,r as ze,t as _e,D as Fe,E as Be,F as He,G as Ge,H as Ua,R as ee,c as Ue,I as he,J as va,K as Ja,L as ua,M as ba,N as $e,O as Je,P as Ye,Q as ge,S as Ya,T as Qa,U as te,V as La,W as Qe,X as Xe,Y as Ke,Z as oe,_ as se,$ as Pe,a0 as We,a1 as Ze,a2 as at,a3 as Ma,a4 as et,a5 as tt,o as qa,a6 as ot,a7 as st,a8 as it,a9 as nt,aa as rt,g as ct,s as lt,ab as dt,ac as ut}from"./combate-COhf9fDB.js";const ka="degraus-de-dados",ie="dice-plus/isReady",ne="dice-plus/validate-notation",pt="dice-plus/roll-request",mt=`${ka}/roll-result`,vt=`${ka}/roll-error`,bt="https://dice-plus.missinglinkdev.com/manifest.json";class X extends Error{constructor(o,a){super(a),this.codigo=o,this.name="ErroDicePlus"}}let ft=0;const Xa=t=>`${t}-${Date.now().toString(36)}-${(ft+=1).toString(36)}-${Math.random().toString(36).slice(2,8)}`;function ht(t=Xa("pronto")){return{requestId:t,timestamp:Date.now()}}function $t(t,o=Xa("validar")){return{requestId:o,diceNotation:t,source:ka,timestamp:Date.now()}}function gt(t){return{rollId:t.rollId??Xa("rolagem"),playerId:t.playerId,playerName:t.playerName,rollTarget:t.rollTarget??"everyone",diceNotation:t.diceNotation.trim(),showResults:t.showResults??!0,timestamp:Date.now(),source:ka}}function Pt(t){if(!t||typeof t!="object")return null;const o=t;if(typeof o.rollId!="string"||!o.result||typeof o.result!="object")return null;const a=o.result,s=Number(a.totalValue);return Number.isFinite(s)?{rollId:o.rollId,total:s,resumo:typeof a.rollSummary=="string"?a.rollSummary:"",grupos:a.groups??null}:null}const Ta=`Dice+ não respondeu — ele precisa estar instalado e ativo na sala (${bt}).`;class Et{constructor(o,a={}){Ia(this,"timeoutProntoMs");Ia(this,"timeoutRolagemMs");this.transporte=o,this.timeoutProntoMs=a.timeoutProntoMs??1500,this.timeoutRolagemMs=a.timeoutRolagemMs??1e4}async pronto(){const o=ht();return new Promise(a=>{let s=!1;const c=u=>{s||(s=!0,clearTimeout(p),d(),a(u))},p=setTimeout(()=>c(!1),this.timeoutProntoMs),d=this.transporte.ouvir(ie,u=>{if(u==="ready"){c(!0);return}if(!u||typeof u!="object")return;const m=u;(m.ready===!0||m.status==="ready"||m.requestId===o.requestId&&"ready"in m)&&c(!0)});this.transporte.enviar(ie,o,"ALL").catch(()=>c(!1))})}async validar(o){if(!await this.pronto())throw new X("ausente",Ta);const a=$t(o);await new Promise((s,c)=>{let p=!1;const d=v=>{p||(p=!0,clearTimeout(u),m(),v?c(v):s())},u=setTimeout(()=>d(),this.timeoutProntoMs),m=this.transporte.ouvir(ne,v=>{if(!v||typeof v!="object")return;const b=v;b.requestId===a.requestId&&(b.valid===!1||b.isValid===!1||b.error?d(new X("invalida",`Notação recusada pelo Dice+: ${o}`)):(b.valid===!0||b.isValid===!0)&&d())});this.transporte.enviar(ne,a,"ALL").catch(()=>d())})}async rolar(o){const a=o.diceNotation.trim();if(!a)throw new X("invalida","Escreva uma notação, ex.: 1d20+3.");if(!await this.pronto())throw new X("ausente",Ta);const s=gt({...o,diceNotation:a});return new Promise((c,p)=>{let d=!1;const u=g=>{d||(d=!0,clearTimeout(m),v(),b(),g())},m=setTimeout(()=>u(()=>p(new X("timeout","O Dice+ não devolveu o resultado a tempo. Tente de novo."))),this.timeoutRolagemMs),v=this.transporte.ouvir(mt,g=>{const S=Pt(g);S&&S.rollId===s.rollId&&u(()=>c(S))}),b=this.transporte.ouvir(vt,g=>{if(!g||typeof g!="object")return;const S=g;if(S.rollId!==s.rollId)return;const l=typeof S.message=="string"?S.message:typeof S.error=="string"?S.error:"erro desconhecido";u(()=>p(new X("erro",`Dice+ recusou a rolagem: ${l}`)))});this.transporte.enviar(pt,s,"ALL").catch(()=>u(()=>p(new X("ausente",Ta))))})}}const _=document.getElementById("app");document.body.classList.add("painel-iniciativa");const na=new URLSearchParams(location.search);let U=["ficha","iniciativa","bastidores"].includes(na.get("guia"))?na.get("guia"):"iniciativa",F=na.get("token")||null,Pa=na.get("opcoes")==="1",j=na.get("colapsado")==="1",Ea=na.get("log")==="1";_.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="iniciativa">Iniciativa</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-iniciativa" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
</div>`;const ra=t=>document.getElementById(`guia-${t}`);function Ka(){_.querySelectorAll("[data-guia]").forEach(t=>{const o=t.dataset.guia===U;t.classList.toggle("ativa",o),t.setAttribute("aria-selected",String(o))}),["ficha","iniciativa","bastidores"].forEach(t=>{ra(t).hidden=t!==U})}_.querySelectorAll("[data-guia]").forEach(t=>t.addEventListener("click",()=>{U!==t.dataset.guia&&(U=t.dataset.guia,Ka(),fa=0,C())}));Ka();let wa="aliados",fa=0;function Ra(){requestAnimationFrame(()=>{const t=document.querySelector(".painel-shell");if(!t)return;const o=ra(U),a=o.querySelector(".painel"),s=o.querySelector(".lista-combate"),c=[t,o,a,s].map(d=>d?{height:d.style.height,flex:d.style.flex,overflowY:d.style.overflowY}:null);t.style.height="auto",o.style.height="auto",o.style.flex="0 0 auto",o.style.overflowY="visible",a&&(a.style.height="auto"),s&&(s.style.flex="0 0 auto",s.style.overflowY="visible");const p=Math.ceil(t.offsetHeight)+12;[t,o,a,s].forEach((d,u)=>{const m=c[u];d&&m&&(d.style.height=m.height,d.style.flex=m.flex,d.style.overflowY=m.overflowY)}),!(Math.abs(p-fa)<=2)&&(fa=p,T.broadcast.sendMessage(Ga,{tipo:"painel-altura",altura:p,guia:U,token:F,colapsado:j,opcoes:Pa,log:Ea},{destination:"LOCAL"}).catch(()=>{}))})}let D="",re=0,ca="",la=!1,Da=-1,Oa=null;async function ce(t){if(!ze(t.revisao,Da))return;Da=Math.max(Da,t.revisao);const o=_e(t);o!==Oa&&(Oa=o,await T.action.setBadgeText(o).catch(()=>{Oa=null}))}function P(t){return t.replace(/[&<>\"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o])}function Ee(t,o){var s;const a=t&&t.type==="IMAGE"?(s=t.image)==null?void 0:s.url:void 0;return a?`<img class="retrato" src="${P(a)}" alt="" loading="eager" decoding="sync" />`:`<span class="retrato retrato-letra">${P((o||"?").slice(0,1).toUpperCase())}</span>`}function yt(t,o,a){const s=a?"":"disabled",c=(d,u,m,v)=>`
    <span class="mini-recurso" title="${v} ${u}/${m}">
      <span class="mini-rotulo">${v}</span>
      <button class="mini-passo" data-recurso-passo="${t}:${d}:-1" ${s}
        aria-label="tirar 1 de ${v}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${d}"
        style="width:${Math.round(me(u,m)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${t}:${d}"
          value="${u}/${m}" ${s} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${v} ${u} de ${m}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${t}:${d}:1" ${s}
        aria-label="somar 1 de ${v}">+</button>
    </span>`,p=(d,u,m,v)=>`<span class="mini-pips" title="${v} ${u}/${m}">
      <span class="mini-rotulo">${v}</span>${Array.from({length:Math.min(m,6)},(b,g)=>`<button class="mini-pip ${d} ${g<u?"aceso":""}"
          data-recurso-pip="${t}:${d}:${g}" ${s}
          aria-label="${v} ${g+1} de ${m}${g<u?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${c("pv",o.pv,o.pvMax,"PV")}${c("pm",o.pm,o.pmMax,"PM")}
    <span class="linha-pips">${p("pa",o.pa,o.paMax,"PA")}${p("par",o.par,o.parMax,"PAr")}</span>
  </span>`}let da="jogo",z="",ja="",sa="1d20",pa="",ma=!1,ya=null,Ba="",Va="",Ha=!1,ga=null,h=null;const At=t=>({tokenId:t,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",origem:Ya[0],origemCustom:"",profissao:Qa[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let L=null;const ia=(t,o)=>t==="Personalizada…"?o.trim():t,ye=t=>["ancestralidade","origem","profissao"].every(o=>ia(t[o],t[`${o}Custom`])!=="");function Ae(t,o){return[...t.values()].filter(a=>a.layer==="CHARACTER").filter(a=>Ja(a,Y(a),o)).sort((a,s)=>(a.name||"").localeCompare(s.name||"","pt-BR"))}function kt(t,o){var s;const a=t.type==="IMAGE"?(s=t.image)==null?void 0:s.url:void 0;return a?`<img class="ficha-token" src="${P(a)}" alt="" />`:`<span class="ficha-token ficha-token-letra">${P(o.slice(0,1).toUpperCase())}</span>`}function Aa(t,o,a,s,c){return`<label class="ficha-rotulo">${o}</label>
  <select class="ficha-campo" data-identidade="${t}">
    ${[...a,"Personalizada…"].map(p=>`<option ${p===s?"selected":""}>${P(p)}</option>`).join("")}
  </select>
  ${s==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${t}"
        placeholder="Escreva a sua opção" value="${P(c)}" />`:""}`}function xt(t,o){(!h||h.tokenId!==t.id)&&(h=At(t.id));const a=h,s=a.tipo==="ameaca"&&a.nivel>1?5:4,c=`<div class="criacao-passos">${Array.from({length:s},(b,g)=>`<i class="${g<a.passo?"on":""}"></i>`).join("")}</div>`;let p="";if(a.passo===1)p=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${P(t.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      <button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>
    </div>
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(b=>`<button data-criacao-categoria="${b}"
        class="${a.categoria===b?"sel":""}">${ua[b]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)p=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${Aa("ancestralidade","Ancestralidade",ge,a.ancestralidade,a.ancestralidadeCustom)}
    ${Aa("origem","Origem",Ya,a.origem,a.origemCustom)}
    ${Aa("profissao","Profissão",Qa,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${te.map((b,g)=>`<option value="${g}" ${a.kit===g?"selected":""}>${P(b.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const b=ia(a.ancestralidade,a.ancestralidadeCustom),g=Qe[b],S=2-La(a.atributos);p=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${g?`; ${g} é o restrito de ${P(b)} e não recebe o ponto de ancestralidade`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${S}</strong></p>
    <div class="ficha-atributos">${ba.map(l=>`
      <div class="ficha-atributo"><span>${l}${l===g?" · restrito":""}</span>
      <b>${a.atributos[l]>0?"+":""}${a.atributos[l]}</b>
      <small>CD ${$e(a.atributos[l])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${l}" ${Xe(a.atributos,l)?"":"disabled"}>−</button>
        <button data-atributo-mais="${l}" ${Ke(a.atributos,l,b)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&s===5){const g=oe(a)-a.pontosPv-a.pontosPm,S=se(a.nivel),l=La(a.atributosPares);p=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${ua[a.categoria]}: distribua os pontos de PV/PM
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
      <span class="chip">${S-l} restantes</span></div>
      <div class="escolha-4">${ba.map(N=>{const y=a.atributos[N]+a.atributosPares[N];return`<button data-evolucao-atributo="${N}"
          ${l>=S||y>=4?"disabled":""}>${N} + (${y>0?"+":""}${y})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const b=xe(a),g=Pe(b,ke(a),null);p=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${ua[a.categoria]}`}
    · ${P(b.ancestralidade)} · ${P(b.origem)} · ${P(b.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${g.pvMax}</b></div>
      <div>PM<b>${g.pmMax}</b></div><div>PA<b>${g.paMax}</b></div>
      <div>PAr<b>${g.parMax}</b></div>
    </div>
    <p class="ficha-dica">${We(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${P(te[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const d=ye(a),u=Ze(a.atributos,ia(a.ancestralidade,a.ancestralidadeCustom)),m=s<5||a.pontosPv+a.pontosPm===oe(a)&&La(a.atributosPares)===se(a.nivel),v=a.passo===1?!0:a.passo===2?d:a.passo===3?u:m;return`${c}${p}
  ${z?`<div class="mensagem">${P(z)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<s?`<button class="controle principal" data-criacao-avancar ${v?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${v?"":"disabled"}>Criar ficha</button>`}
  </div>`}function ke(t){return{pv:t.atributosPares.FOR+t.atributosPares.DES,pm:t.atributosPares.INT+t.atributosPares.VON}}function xe(t){const o={...t.atributos};for(const a of ba)o[a]+=t.atributosPares[a];return{tipo:t.tipo,categoria:t.tipo==="ameaca"?t.categoria:null,nivel:t.tipo==="jogador"?1:t.nivel,ancestralidade:ia(t.ancestralidade,t.ancestralidadeCustom),origem:ia(t.origem,t.origemCustom),profissao:ia(t.profissao,t.profissaoCustom),atributos:o,pontosPv:t.pontosPv,pontosPm:t.pontosPm,kit:t.tipo==="jogador"?t.kit:null}}function St(t,o,a){const s=a?"":"disabled",c=(d,u,m,v)=>`
    <span class="mini-recurso" title="${v} ${u}/${m}">
      <span class="mini-rotulo">${v}</span>
      <button class="mini-passo" data-ficha-passo="${t}:${d}:-1" ${s}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${d}"
        style="width:${Math.round(me(u,m)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${t}:${d}"
          value="${u}/${m}" ${s} autocomplete="off" spellcheck="false"
          aria-label="${v} ${u} de ${m}" /></span>
      <button class="mini-passo" data-ficha-passo="${t}:${d}:1" ${s}>+</button>
    </span>`,p=(d,u,m,v)=>`<span class="mini-pips" title="${v} ${u}/${m}">
      <span class="mini-rotulo">${v}</span>${m===0?`<span class="ficha-dica">sem ${v}</span>`:Array.from({length:Math.min(m,6)},(b,g)=>`<button class="mini-pip ${d} ${g<u?"aceso":""}"
            data-ficha-pip="${t}:${d}:${g}" ${s}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${c("pv",o.pv,o.pvMax,"PV")}${c("pm",o.pm,o.pmMax,"PM")}
    <span class="linha-pips">${p("pa",o.pa,o.paMax,"PA")}${p("par",o.par,o.parMax,"PAr")}</span>
  </div>`}function It(t,o){const a=o?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${a} aria-label="Acrescentar talento">+</button></div>`+t.talentos.map((s,c)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${c}" value="${P(s.nome)}"
        placeholder="Nome do talento" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${c}"
          ${s.nome.trim()||s.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${c}" ${c===0||!o?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${c}" ${c===t.talentos.length-1||!o?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${c}" ${a} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${c}"
      placeholder="Texto editável do talento" ${a}>${P(s.texto)}</textarea>
  </div>`).join("")}function Ct(t,o){const a=o?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${a} aria-label="Acrescentar equipamento">+</button></div>`+t.equipamentos.map((s,c)=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${c}" value="${P(s.nome)}" ${a} />
    <button class="iconbtn" data-equip-excluir="${c}" ${a} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${c}"
    placeholder="Descrição do equipamento" ${a}>${P(s.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+dt.map(({categoria:s,condicao:c})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${s}</b><small>${c}</small></div>
    <select data-riqueza="${s}" ${a}>${ut.map(p=>`<option ${t.riquezas[s]===p?"selected":""}>${p}</option>`).join("")}
    </select></div>`).join("")}function Nt(t,o){const a=o?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${a} aria-label="Acrescentar nota">+</button></div>`+(t.notas.length?t.notas.map((s,c)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${c}" value="${P(s.titulo)}"
        placeholder="Título da nota" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${c}" ${c===0||!o?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${c}" ${c===t.notas.length-1||!o?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${c}" ${a} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${c}"
      placeholder="Texto da nota" ${a}>${P(s.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function Lt(){return`<div class="ficha-cartao dice">
    <div class="linha-espaco"><strong>Rolagem · Dice+</strong>
    <span class="chip">suporte</span></div>
    <div class="dice-linha">
      <input class="ficha-campo" id="dice-notacao" value="${P(sa)}"
        placeholder="1d20+3" autocomplete="off" spellcheck="false"
        aria-label="Notação de dados para rolar pelo Dice+" />
      <button class="controle principal" data-dice-rolar
        ${ma?"disabled":""}>${ma?"Rolando…":"🎲 Rolar"}</button>
    </div>
    ${pa?`<p class="dice-resultado">${P(pa)}</p>`:""}
  </div>`}function Mt(t,o){(!L||L.tokenId!==t.id)&&(L={tokenId:t.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=L,s=o.nivel+1,c=at(o),p=2-a.pontosPv-a.pontosPm,d=p===0&&(!c||a.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${s}</div>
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
    <div class="escolha-4">${ba.map(u=>`<button data-subida-atributo="${u}" class="${a.atributo===u?"sel":""}"
        ${o.atributos[u]>=4?"disabled":""}>${u} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      value="${P(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      placeholder="Texto editável">${P(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${d?"":"disabled"}>Aplicar N ${s}</button></div>
  </div>`}function qt(t,o,a,s=[]){var S;const c=ra("ficha"),p=document.activeElement;if(!Ha&&p&&c.contains(p)&&["INPUT","TEXTAREA","SELECT"].includes(p.tagName))return;Ha=!1;const d=Ae(t,o);(!F||!d.some(l=>l.id===F))&&(F=(a??[]).find(N=>d.some(y=>y.id===N))??((S=d[0])==null?void 0:S.id)??null);const u=F?t.get(F):void 0,m=d.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${d.map(l=>`<option value="${l.id}"
        ${l.id===F?"selected":""}>${P(l.name||"Token")}</option>`).join("")}
    </select>`:"";let v;if(!u)v=`<p class="vazio grande">Nenhum token acessível na cena.
      ${o.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const l=va(u);if(!l)v=xt(u);else{const N=Ua(u)??{...de},y=ue(N,o)||Ja(u,N.donoId,o),B=da==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${l.exaustao}</span></div></div>
          ${Lt()}
          ${It(l,y)}`:da==="personagem"?(o.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${N.donoId?"":"selected"}>Mestre</option>
            ${s.filter(A=>A.role!=="GM").map(A=>`<option value="${A.id}" ${N.donoId===A.id?"selected":""}>${P(A.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(A=>{const H=A==="ancestralidade"?ge:A==="origem"?Ya:Qa,e=l[A],i=ya===A||!H.includes(e),n=A==="ancestralidade"?"Ancestralidade":A==="origem"?"Origem":"Profissão";return Aa(`ficha-${A}`,n,H,i?"Personalizada…":e,i?e:"")+`<textarea class="ficha-campo rp" data-rp="${A}"
              placeholder="RP — como ${n.toLowerCase()} aparece no personagem"
              ${y?"":"disabled"}>${P(l.rp[A])}</textarea>`}).join(""):da==="itens"?Ct(l,y):Nt(l,y);v=`
      <div class="ficha-cabecalho">
        ${kt(u,u.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${P(u.name||"")}"
            ${y?"":"disabled"} aria-label="Nome" />
          <span class="sub">${P(l.ancestralidade)} · ${P(l.origem)} · ${P(l.profissao)}</span>
          <span class="sub">${l.tipo==="jogador"?"Jogador":`Ameaça · ${ua[l.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${l.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${y?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${l.xp}/10</span>
            <button data-xp-mais ${y?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${St(u.id,N,y)}
      <div class="ficha-atributos">${ba.map(A=>`
        <div class="ficha-atributo"><span>${A}</span>
        <b>${l.atributos[A]>0?"+":""}${l.atributos[A]}</b>
        <small>CD ${$e(l.atributos[A])}</small></div>`).join("")}</div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${l.exaustao>0?`−${l.exaustao} degrau${l.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${y?"":"disabled"}>−</button>
          <b>${l.exaustao}</b>
          <button data-exaustao-mais ${y?"":"disabled"}>+</button>
        </span></div>
      ${Je(l)&&y?Mt(u,l):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([A,H])=>`<button data-subguia="${A}" class="${da===A?"on":""}">${H}</button>`).join("")}
      </div>
      ${B}`}}const b=`<div class="ficha">${m}${v}
    ${z&&u&&va(u)?`<div class="mensagem">${P(z)}</div>`:""}</div>`;if(b===Ba)return;Ba=b;const g=c.scrollTop;c.innerHTML=b,c.scrollTop=g,Tt(t,o)}function k(t=!1){Ba="",t&&(Ha=!0),C()}function Tt(t,o){var S,l,N,y,B,A,H;const a=ra("ficha"),s=(e,i)=>a.querySelectorAll(e).forEach(n=>n.addEventListener("click",()=>i(n))),c=F?t.get(F):void 0;if((S=a.querySelector("#ficha-token"))==null||S.addEventListener("change",e=>{F=e.target.value,h=null,L=null,z="",k(!0)}),!c)return;const p=c.id,d=async(e,i="Só o dono do token ou o mestre edita esta ficha.")=>{z=await Ma(p,($,q)=>$?e($,q):null,o).catch(()=>!1)?"":i,k()},u=async e=>{z=await he(p,e,o).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",k()};s("[data-criacao-tipo]",e=>{h&&(h.tipo=e.dataset.criacaoTipo,h.tipo==="jogador"&&(h.nivel=1),k())}),s("[data-criacao-categoria]",e=>{h&&(h.categoria=e.dataset.criacaoCategoria),k()}),(l=a.querySelector("#criacao-nivel"))==null||l.addEventListener("change",e=>{h&&(h.nivel=Math.max(1,Math.min(12,Math.round(Number(e.target.value))||1))),k()}),a.querySelectorAll("[data-identidade]").forEach(e=>e.addEventListener("change",()=>{const i=e.dataset.identidade;if(i.startsWith("ficha-")){const n=i.slice(6);e.value!=="Personalizada…"?(ya=null,d($=>({ficha:{...$,[n]:e.value}}))):(ya=n,ga=i,k(!0));return}h&&(h[i]=e.value,e.value==="Personalizada…"&&(ga=i),k(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(e=>{ga===e.dataset.identidadeCustom&&(ga=null,e.focus(),e.select()),e.addEventListener("input",()=>{const i=e.dataset.identidadeCustom;if(i.startsWith("ficha-")||!h)return;h[`${i}Custom`]=e.value;const n=a.querySelector("[data-criacao-avancar]");n&&(n.disabled=!ye(h))}),e.addEventListener("change",()=>{const i=e.dataset.identidadeCustom;if(i.startsWith("ficha-")){const n=i.slice(6);e.value.trim()&&(ya=null,d($=>({ficha:{...$,[n]:e.value.trim()}})));return}h&&(h[`${i}Custom`]=e.value)})}),(N=a.querySelector("#criacao-kit"))==null||N.addEventListener("change",e=>{h&&(h.kit=Number(e.target.value))}),s("[data-atributo-mais]",e=>{h&&(h.atributos[e.dataset.atributoMais]+=1),k()}),s("[data-atributo-menos]",e=>{h&&(h.atributos[e.dataset.atributoMenos]-=1),k()}),s("[data-evolucao-pv]",()=>{h&&(h.pontosPv+=1),k()}),s("[data-evolucao-pm]",()=>{h&&(h.pontosPm+=1),k()}),s("[data-evolucao-pv-menos]",()=>{h&&(h.pontosPv-=1),k()}),s("[data-evolucao-pm-menos]",()=>{h&&(h.pontosPm-=1),k()}),s("[data-evolucao-atributo]",e=>{h&&(h.atributosPares[e.dataset.evolucaoAtributo]+=1),k()}),s("[data-evolucao-refazer]",()=>{h&&(h.pontosPv=0,h.pontosPm=0,h.atributosPares={FOR:0,DES:0,INT:0,VON:0}),k()}),s("[data-criacao-voltar]",()=>{h&&(h.passo-=1),k()}),s("[data-criacao-avancar]",()=>{h&&(h.passo+=1),z="",k()}),s("[data-criacao-criar]",async()=>{if(!h)return;const e=h,i=xe(e),n=await Ma(p,($,q)=>{if($)return null;const w=q.donoId??(o.papel==="PLAYER"?o.id:null);return{ficha:et(i),recursos:Pe(i,ke(e),w)}},o).catch(()=>!1);z=n?"":"Não deu para criar: a ficha já existe ou sem permissão.",n&&(h=null),k()}),s("[data-subguia]",e=>{da=e.dataset.subguia,k()}),(y=a.querySelector("#ficha-dono"))==null||y.addEventListener("change",e=>{const i=e.target.value||null;d((n,$)=>({ficha:n,recursos:{...$,donoId:i}}))}),(B=a.querySelector("#ficha-nome"))==null||B.addEventListener("change",e=>{const i=e.target.value;d(n=>({ficha:n,nome:i}))}),s("[data-xp-mais]",()=>d(e=>({ficha:{...e,xp:e.xp+1}}))),s("[data-xp-menos]",()=>d(e=>({ficha:{...e,xp:Math.max(0,e.xp-1)}}))),s("[data-exaustao-mais]",()=>d(e=>({ficha:{...e,exaustao:e.exaustao+1}}))),s("[data-exaustao-menos]",()=>d(e=>({ficha:{...e,exaustao:Math.max(0,e.exaustao-1)}}))),s("[data-ficha-passo]",e=>{const[,i,n]=e.dataset.fichaPasso.split(":");u($=>ve($,i,Number(n)))}),s("[data-ficha-pip]",e=>{const[,i,n]=e.dataset.fichaPip.split(":");u($=>be($,i,Number(n)))}),a.querySelectorAll("[data-ficha-valor]").forEach(e=>{let i=!1;const n=()=>{if(i)return;i=!0;const[,$]=e.dataset.fichaValor.split(":"),q=e.value;e.blur(),u(w=>pe(w,$,q)??w)};e.addEventListener("keydown",$=>{$.key==="Enter"&&($.preventDefault(),n()),$.key==="Escape"&&(i=!0,e.blur(),k())}),e.addEventListener("blur",n)}),s("[data-talento-mostrar]",async e=>{const i=Number(e.dataset.talentoMostrar),$=(await Z()).get(p),q=va($),w=q==null?void 0:q.talentos[i];if(!$||!q||!w)return;if(!Ja($,Y($),o)){z="Você não acessa esta ficha.",k();return}const O=w.nome.trim()||"Talento";await T.broadcast.sendMessage(Ga,{tipo:"talento-balao",tokenId:p,titulo:O,texto:w.texto},{destination:"LOCAL"}).catch(()=>{});const G=!$.visible||q.tipo==="ameaca",xa=`${$.name||"Token"} mostrou o talento “${O}”${w.texto.trim()?`: ${w.texto.trim()}`:""}`;await Fa(ha=>tt(ha,xa,G)).catch(()=>null)});const m=e=>d(i=>({ficha:{...i,talentos:e([...i.talentos])}}));s("[data-talento-mais]",()=>m(e=>[...e,{id:qa("talento"),nome:"",texto:""}])),s("[data-talento-excluir]",e=>m(i=>i.filter((n,$)=>$!==Number(e.dataset.talentoExcluir)))),s("[data-talento-cima]",e=>m(i=>{const n=Number(e.dataset.talentoCima);return[i[n-1],i[n]]=[i[n],i[n-1]],i})),s("[data-talento-baixo]",e=>m(i=>{const n=Number(e.dataset.talentoBaixo);return[i[n+1],i[n]]=[i[n],i[n+1]],i})),a.querySelectorAll("[data-talento-nome]").forEach(e=>e.addEventListener("change",()=>m(i=>{const n=Number(e.dataset.talentoNome);return i[n]={...i[n],nome:e.value},i}))),a.querySelectorAll("[data-talento-texto]").forEach(e=>e.addEventListener("change",()=>m(i=>{const n=Number(e.dataset.talentoTexto);return i[n]={...i[n],texto:e.value},i}))),a.querySelectorAll("[data-rp]").forEach(e=>e.addEventListener("change",()=>d(i=>({ficha:{...i,rp:{...i.rp,[e.dataset.rp]:e.value}}})))),s("[data-equip-mais]",()=>d(e=>({ficha:{...e,equipamentos:[...e.equipamentos,{id:qa("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),s("[data-equip-excluir]",e=>d(i=>({ficha:{...i,equipamentos:i.equipamentos.filter((n,$)=>$!==Number(e.dataset.equipExcluir))}}))),a.querySelectorAll("[data-equip-nome]").forEach(e=>e.addEventListener("change",()=>d(i=>{const n=[...i.equipamentos],$=Number(e.dataset.equipNome);return n[$]={...n[$],nome:e.value},{ficha:{...i,equipamentos:n}}}))),a.querySelectorAll("[data-equip-descricao]").forEach(e=>e.addEventListener("change",()=>d(i=>{const n=[...i.equipamentos],$=Number(e.dataset.equipDescricao);return n[$]={...n[$],descricao:e.value},{ficha:{...i,equipamentos:n}}}))),a.querySelectorAll("[data-riqueza]").forEach(e=>e.addEventListener("change",()=>d(i=>({ficha:{...i,riquezas:{...i.riquezas,[Number(e.dataset.riqueza)]:e.value}}}))));const v=e=>d(i=>({ficha:{...i,notas:e([...i.notas])}}));s("[data-nota-mais]",()=>v(e=>[...e,{id:qa("nota"),titulo:"",texto:""}])),s("[data-nota-excluir]",e=>v(i=>i.filter((n,$)=>$!==Number(e.dataset.notaExcluir)))),s("[data-nota-cima]",e=>v(i=>{const n=Number(e.dataset.notaCima);return[i[n-1],i[n]]=[i[n],i[n-1]],i})),s("[data-nota-baixo]",e=>v(i=>{const n=Number(e.dataset.notaBaixo);return[i[n+1],i[n]]=[i[n],i[n+1]],i})),a.querySelectorAll("[data-nota-titulo]").forEach(e=>e.addEventListener("change",()=>v(i=>{const n=Number(e.dataset.notaTitulo);return i[n]={...i[n],titulo:e.value},i}))),a.querySelectorAll("[data-nota-texto]").forEach(e=>e.addEventListener("change",()=>v(i=>{const n=Number(e.dataset.notaTexto);return i[n]={...i[n],texto:e.value},i})));const b=a.querySelector("#dice-notacao");b==null||b.addEventListener("input",()=>{sa=b.value});const g=async()=>{if(!ma){sa=(b==null?void 0:b.value)??sa,ma=!0,pa="",k(!0);try{const i=(await Z()).get(p),n=va(i),q=await new Et({enviar:(w,O,G)=>T.broadcast.sendMessage(w,O,{destination:G}),ouvir:(w,O)=>T.broadcast.onMessage(w,G=>O(G.data))}).rolar({playerId:o.id,playerName:await T.player.getName().catch(()=>"Jogador"),diceNotation:sa,rollTarget:i&&(!i.visible||(n==null?void 0:n.tipo)==="ameaca")?"gm_only":"everyone"});pa=`🎲 ${sa.trim()} = ${q.total}`+(q.resumo?` (${q.resumo})`:"")}catch(e){pa=e instanceof X?e.message:"Não deu para rolar pelo Dice+ agora."}finally{ma=!1,k(!0)}}};s("[data-dice-rolar]",()=>{g()}),b==null||b.addEventListener("keydown",e=>{e.key==="Enter"&&(e.preventDefault(),g())}),s("[data-subida-pv]",()=>{L&&(L.pontosPv+=1),k()}),s("[data-subida-pm]",()=>{L&&(L.pontosPm+=1),k()}),s("[data-subida-pv-menos]",()=>{L&&(L.pontosPv-=1),k()}),s("[data-subida-pm-menos]",()=>{L&&(L.pontosPm-=1),k()}),s("[data-subida-atributo]",e=>{L&&(L.atributo=e.dataset.subidaAtributo),k()}),(A=a.querySelector("#subida-talento-nome"))==null||A.addEventListener("input",e=>{L&&(L.talentoNome=e.target.value)}),(H=a.querySelector("#subida-talento-texto"))==null||H.addEventListener("input",e=>{L&&(L.talentoTexto=e.target.value)}),s("[data-subida-depois]",()=>{L=null,k()}),s("[data-subida-aplicar]",async()=>{var n,$;if(!L)return;const e=L;e.talentoNome=((n=a.querySelector("#subida-talento-nome"))==null?void 0:n.value)??"",e.talentoTexto=(($=a.querySelector("#subida-talento-texto"))==null?void 0:$.value)??"";const i=await Ma(p,(q,w)=>q?ot(q,w,e):null,o).catch(()=>!1);z=i?"":"Subida recusada: confira pontos e atributo.",i&&(L=null),k()})}function Se(t,o,a,s){var S;const c=ra("bastidores"),p=Ae(t,o),d=new Map(s.map(l=>[l.id,l.name])),u=p.filter(l=>(l.name||"").toLowerCase().includes(ja.trim().toLowerCase())).map(l=>{const N=va(l),y=Ua(l),B=fe(a,l.id),A=Y(l);return`<button class="bastidor-linha" data-bastidor-token="${l.id}">
        ${Ee(l,l.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${P(l.name||"Token")}</span>
          <span class="sub">${N?`${N.tipo==="jogador"?"Jogador":`Ameaça · ${ua[N.categoria??"comum"]}`} · N ${N.nivel}`:"Sem ficha — clique para criar"}
          ${B?` · ${oa(B.grupo)}`:""}
          ${A?` · dono: ${P(d.get(A)??"jogador")}`:" · dono: mestre"}
          ${l.visible?"":" · oculto"}</span>
          ${y?`<span class="sub">PV ${y.pv}/${y.pvMax} · PM ${y.pm}/${y.pmMax} · PA ${y.pa}/${y.paMax} · PAr ${y.par}/${y.parMax}</span>`:""}
        </span>
      </button>`}).join(""),m=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      value="${P(ja)}" autocomplete="off" />
    <p class="ficha-dica">${o.papel==="GM"?`${p.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${u||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(m===Va)return;Va=m;const v=document.activeElement,b=c.querySelector("#lista-bastidores");if(v&&c.contains(v)&&v.id==="busca-bastidores"&&b){b.innerHTML=u||'<p class="vazio grande">Nenhum token acessível.</p>',le(c);return}const g=c.scrollTop;c.innerHTML=m,c.scrollTop=g,(S=c.querySelector("#busca-bastidores"))==null||S.addEventListener("input",l=>{ja=l.target.value,Va="",c.querySelector("#lista-bastidores")&&Se(t,o,a,s)}),le(c)}function le(t){t.querySelectorAll("[data-bastidor-token]").forEach(o=>o.addEventListener("click",()=>{F=o.dataset.bastidorToken,h=null,L=null,z="",U="ficha",Ka(),fa=0,k()}))}async function wt(){var u,m,v,b,g,S,l,N,y,B,A,H,e,i;const t=++re,o=((u=document.querySelector(".lista-combate"))==null?void 0:u.scrollTop)??0,[a,s,c,p,d]=await Promise.all([Na(),Z(),ea(),T.player.getSelection(),T.party.getPlayers().catch(()=>[])]);if(t===re){if(ce(a),U==="iniciativa"){const n=c.papel==="GM",$=new Set(p??[]),q=x=>{var R;return Fe(((R=s.get(x))==null?void 0:R.visible)??!0,c.papel)},w={...a,participantes:a.participantes.filter(x=>q(x.tokenId))},O=ae(a,p),G=O?s.get(O):void 0,xa=O?q(O):!1,ha=!!O&&ta(Y(G),c),Ie=a.fase==="combate"?`Rodada ${a.rodada} · <strong>${a.detentor?oa(a.detentor):"—"}</strong>`:a.fase==="encerrado"?`Encerrado (rodada ${a.rodada})`:"Preparando",K=(x,R,J,Q,W="")=>`<button class="controle ${W}" id="${x}" ${J?"":"disabled"}
       title="${P(Q)}" aria-label="${P(Q)}">${R}</button>`,Ce=`
    <div class="controles">
      ${a.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(x=>`
            <button class="segmento ${wa===x?"ativo":""}"
              data-detentor="${x}" ${n?"":"disabled"}
              title="${oa(x)} abrem com a iniciativa">${oa(x)}</button>`).join("")}
        </span>
        ${K("iniciar","▶ Iniciar",n&&a.participantes.length>0,n?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal iniciar")}
      `:""}
      ${K("preparar","⚙ Preparar",n,a.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos","preparar")}
      ${K("reiniciar","↺",n&&a.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${K("encerrar","■",n&&a.fase!=="encerrado","Encerrar: sair de combate e remover as luzes, sem apagar recursos","icone")}
      ${K("voltar-turno","↩",n&&a.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
    </div>
    ${a.fase==="combate"?`
    <div class="acoes-turno">
      ${K("passar-iniciativa","Passar iniciativa",ha,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${K("perder-iniciativa","Perder iniciativa",ha,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${O?`Agindo: <strong>${xa?P((G==null?void 0:G.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com luz."}</p>`:""}`,Wa=x=>{const{podemAgir:R,total:J}=Be(w,x),Q=a.fase==="combate"&&a.detentor===x,W=w.participantes.filter(r=>r.grupo===x).map(r=>{const f=s.get(r.tokenId),E=(f==null?void 0:f.name)||"Token removido",I=He(a,r.tokenId),M=ta(Y(f),c),V=Ye(x),aa=Ge(x,c.papel)?Ua(f):null,$a=!!aa&&ue(aa,c),Le=f&&!f.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${I} ${M?"":"sem-acoes"} ${$.has(r.tokenId)?"selecionado":""}"
             data-token="${r.tokenId}" title="${P(E)} — ${ee[I]}">
          ${Ee(f,E)}
          <span class="nome-bloco"><span class="nome">${P(E)} ${Le}</span>
            <span class="estado">${ee[I]}</span></span>
          ${M?`<button class="mini" data-mover="${r.tokenId}:${V}"
              title="Mover para ${oa(V)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${r.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${aa?yt(r.tokenId,aa,$a):""}
        </div>`}).join("");return`
    <section class="grupo ${Q?"detem":""}">
      <h2>${oa(x)} <span class="contador">${R}/${J}</span>
        ${Q?'<span class="selo">iniciativa</span>':""}</h2>
      ${W||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},Ne=a.participantes.filter(x=>!q(x.tokenId)).map(x=>{var R;return(R=s.get(x.tokenId))==null?void 0:R.name}).filter(x=>!!x),Za=Pa&&Ea?De(Oe(a,T.room.id).filter(x=>!Ne.some(R=>x.includes(R))),c.papel):[],Sa=`
  <div class="painel${j?" lista-colapsada":""}">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados</span><span class="estado-combate">${Ie}</span></span><button class="controle icone fechar" id="fechar" title="Fechar o painel" aria-label="Fechar o painel">✕</button></div>
      ${Ce}
      ${D?`<div class="mensagem">${P(D)}</div>`:""}
    </header>
    <button class="divisor-lista" id="alternar-lista" aria-expanded="${!j}"
      title="${j?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo"}">
      <span class="divisor-linha"></span><span class="divisor-seta">${j?"▸":"▾"}</span><span class="divisor-linha"></span>
    </button>
    <main class="lista-combate" ${j?"hidden":""}>
      ${w.participantes.length===0?`
        <p class="vazio grande">${n?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${Wa("aliados")}
      ${Wa("ameacas")}
      <details class="opcoes" ${Pa?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <details class="log-interno" ${Ea?"open":""}>
          <summary>📜 Log da rodada ${a.rodada}</summary>
          <ul class="log-lista">
            ${Za.length?Za.map(x=>`<li>${P(x)}</li>`).join(""):'<li class="log-vazio">Nada nesta rodada ainda.</li>'}
          </ul>
        </details>
        <p>Recursos no token: selecionar abre PV acima, PM abaixo e PA/PAr à
        direita — clique no número, digite <strong>-3</strong> e Enter. Dono do
        token é quem detém a ficha. Ao passar/perder o turno, o fôlego de
        combate recupera PA/PAr cheios de quem agiu.</p>
        ${n?`
        <div class="opcoes-botoes">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>`:"<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>"}
      </details>
    </main>
  </div>`;if(Sa!==ca){ca=Sa,ra("iniciativa").innerHTML=Sa;const x=document.querySelector(".lista-combate");x&&(x.scrollTop=o),Ra();const R=async(r,f)=>{r&&await ce(r),D=r?"":f,C()},J=async(r,f)=>R(await Fa(r),f);_.querySelectorAll("[data-detentor]").forEach(r=>r.addEventListener("click",()=>{wa=r.dataset.detentor,C()})),(m=document.getElementById("iniciar"))==null||m.addEventListener("click",()=>J(r=>st(r,wa),"Não dá para iniciar: o grupo escolhido está vazio.")),(v=document.getElementById("preparar"))==null||v.addEventListener("click",async()=>{const r=await je().catch(()=>null);if(r){const f=r.participantes.filter(E=>E.grupo==="aliados").length;D=`Preparado: ${f} Aliado(s), ${r.participantes.length-f} Ameaça(s), todos com recursos.`,C()}else D="Nada para preparar (sem tokens Character novos na cena).",C()}),(b=document.getElementById("reiniciar"))==null||b.addEventListener("click",()=>J(it,"Nada para reiniciar.")),(g=document.getElementById("encerrar"))==null||g.addEventListener("click",()=>J(nt,"Combate já encerrado.")),(S=document.getElementById("voltar-turno"))==null||S.addEventListener("click",async()=>R(await Ve(),"Nada para voltar.")),(l=document.getElementById("fechar"))==null||l.addEventListener("click",async()=>{await T.broadcast.sendMessage(Ga,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const Q=r=>async()=>{const f=await Na(),E=ae(f,await T.player.getSelection().catch(()=>{}));if(!E){D="Selecione um token com luz primeiro.",C();return}const I=(await Z()).get(E);if(!ta(Y(I),await ea())){D="Só o dono do token ou o mestre conclui este turno.",C();return}R(await Ue(E,r,(I==null?void 0:I.name)||"Token"),"Este turno já foi concluído.")};(N=document.getElementById("passar-iniciativa"))==null||N.addEventListener("click",Q("passar")),(y=document.getElementById("perder-iniciativa"))==null||y.addEventListener("click",Q("perder")),_.querySelectorAll("[data-mover]").forEach(r=>r.addEventListener("click",async f=>{f.stopPropagation();const[E,I]=r.dataset.mover.split(":"),M=(await Z()).get(E);if(!ta(Y(M),await ea())){D="Só o dono do token ou o mestre move este token.",C();return}J(V=>rt(V,E,I),"Token já está nesse grupo.")})),_.querySelectorAll("[data-remover]").forEach(r=>r.addEventListener("click",async f=>{f.stopPropagation();const E=r.dataset.remover,I=(await Z()).get(E);if(!ta(Y(I),await ea())){D="Só o dono do token ou o mestre remove este token.",C();return}J(M=>ct(M,[E]),"Token já saiu da iniciativa.")})),_.querySelectorAll(".linha-participante").forEach(r=>r.addEventListener("click",async()=>{const f=r.dataset.token;await T.player.select([f],!0).catch(()=>{});const E=await Na(),I=fe(E,f),M=(await Z()).get(f);I&&I.grupo===E.detentor&&!I.agiu&&ta(Y(M),await ea())&&await Fa(V=>lt(V,f)),C()})),(B=document.getElementById("alternar-lista"))==null||B.addEventListener("click",()=>{j=!j;const r=document.querySelector(".lista-combate"),f=document.getElementById("alternar-lista"),E=document.querySelector(".painel");if(r&&(r.hidden=j),E==null||E.classList.toggle("lista-colapsada",j),f){f.setAttribute("aria-expanded",String(!j)),f.title=j?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo";const I=f.querySelector(".divisor-seta");I&&(I.textContent=j?"▸":"▾")}ca="",fa=0,Ra()}),(A=document.querySelector(".log-interno"))==null||A.addEventListener("toggle",r=>{Ea=r.target.open,ca="",C()});const W=async(r,f)=>{D=await he(r,f,await ea()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",C()};_.querySelectorAll(".recursos-linha").forEach(r=>r.addEventListener("click",f=>f.stopPropagation())),_.querySelectorAll("[data-recurso-passo]").forEach(r=>r.addEventListener("click",f=>{f.stopPropagation();const[E,I,M]=r.dataset.recursoPasso.split(":");W(E,V=>ve(V,I,Number(M)))})),_.querySelectorAll("[data-recurso-pip]").forEach(r=>r.addEventListener("click",f=>{f.stopPropagation();const[E,I,M]=r.dataset.recursoPip.split(":");W(E,V=>be(V,I,Number(M)))})),_.querySelectorAll("[data-recurso-valor]").forEach(r=>{let f=!1;const E=()=>{la=!0,document.activeElement!==r&&r.focus({preventScroll:!0}),r.select()};r.addEventListener("pointerdown",M=>{r.disabled||(M.preventDefault(),M.stopPropagation(),E())}),r.addEventListener("click",M=>{M.stopPropagation(),r.disabled||E()}),r.addEventListener("focus",()=>{la=!0,r.select()});const I=async()=>{if(f)return;const[M,V]=r.dataset.recursoValor.split(":");f=!0,la=!1;const aa=r.value;r.blur(),await W(M,$a=>pe($a,V,aa)??$a)};r.addEventListener("keydown",M=>{M.key==="Enter"&&(M.preventDefault(),I()),M.key==="Escape"&&(f=!0,la=!1,r.blur(),C())}),r.addEventListener("blur",()=>{f||I()})}),(H=document.querySelector(".opcoes"))==null||H.addEventListener("toggle",r=>{Pa=r.target.open,ca="",C()}),(e=document.getElementById("ativar"))==null||e.addEventListener("click",async()=>{const r=await T.player.getSelection();if(!(r!=null&&r.length)){D="Selecione um token primeiro.",C();return}await T.scene.items.updateItems(r,f=>{for(const E of f)E.layer==="CHARACTER"&&!E.metadata[Ca]&&(E.metadata[Ca]={...de})}),D="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",C()}),(i=document.getElementById("remover-recursos"))==null||i.addEventListener("click",async()=>{const r=await T.player.getSelection();if(!(r!=null&&r.length)){D="Selecione um token primeiro.",C();return}await T.scene.items.updateItems(r,f=>{for(const E of f)delete E.metadata[Ca]}),D="Recursos removidos do token.",C()})}}U==="ficha"&&qt(s,c,p,d),U==="bastidores"&&Se(s,c,a,d),Ra()}}let za=0,_a=null;async function C(){var t,o;if(!(Te(la,(t=document.activeElement)==null?void 0:t.tagName)&&((o=document.activeElement)!=null&&o.classList.contains("mini-valor"))))try{await Promise.race([wt(),new Promise((a,s)=>setTimeout(()=>s(new Error("leitura demorou")),3e3))]),za=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),za<10&&_a===null&&(za+=1,_a=setTimeout(()=>{_a=null,C()},600))}}T.onReady(()=>{T.scene.onMetadataChange(()=>{C()});let t="";T.scene.items.onChange(o=>{const a=we(o,Re);a!==t&&(t=a,C())}),T.player.onChange(()=>{C()}),T.party.onChange(()=>{C()}),T.scene.onReadyChange(o=>{o&&C()}),C()});
