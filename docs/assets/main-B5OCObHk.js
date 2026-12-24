var Ot=Object.defineProperty;var jt=(e,s,a)=>s in e?Ot(e,s,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[s]=a;var wa=(e,s,a)=>jt(e,typeof s!="symbol"?s+"":s,a);import{M as ht,O as q,W as Vt,i as zt,C as _t,X as Ft,Y as Bt,Z as Gt,a as Ht,b as Qa,f as Da,R as gt,N as Et,Q as yt,l as Pt,T as At,U as kt}from"./reconciliacao-DiaQstCN.js";/* empty css               */import{l as Oa,x as na,q as ca,j as st,p as la,d as X,a as da,y as Ut,z as Jt,B as Yt,C as Xt,g as xt,f as Ma,u as Qt,r as Wt,t as Zt,D as Kt,E as ae,F as te,G as ee,H as Wa,R as it,c as oe,I as It,J as Ea,K as Ta,L as $a,M as ya,N as St,O as se,P as ie,Q as Nt,S as Za,T as Ka,U as nt,V as ja,W as ne,X as re,Y as ce,Z as rt,_ as ct,$ as Ct,a0 as le,a1 as de,a2 as ue,a3 as Va,a4 as lt,a5 as pe,m as za,a6 as me,a7 as ve,a8 as fe,a9 as be,aa as $e,s as he,ab as ge,ac as Ee}from"./combate-5sCG6i7E.js";const at="com.degraus-de-dados.recursos",ye="degraus-de-dados/roll-result",Pe="degraus-de-dados/roll-error",dt="dice-plus/isReady",ut="dice-plus/validate-notation",Ae="dice-plus/roll-request",ke=`${at}/roll-result`,xe=`${at}/roll-error`,Ie="https://dice-plus.missinglinkdev.com/manifest.json",ha="2d8";function pt(e,s){const a=e.replace(/\s+/g,"");return a?s>0?`${a}+${s}`:s<0?`${a}-${Math.abs(s)}`:a:null}class ta extends Error{constructor(s,a){super(a),this.codigo=s,this.name="ErroDicePlus"}}let Se=0;const tt=e=>`${e}-${Date.now().toString(36)}-${(Se+=1).toString(36)}-${Math.random().toString(36).slice(2,8)}`;function Ne(e=tt("pronto")){return{requestId:e,timestamp:Date.now()}}function Ce(e,s=tt("validar")){return{requestId:s,notation:e,timestamp:Date.now()}}function Le(e){return{rollId:e.rollId??tt("rolagem"),playerId:e.playerId,playerName:e.playerName,rollTarget:e.rollTarget??"everyone",diceNotation:e.diceNotation.trim(),showResults:e.showResults??!0,timestamp:Date.now(),source:at}}function Me(e){if(!e||typeof e!="object")return null;const s=e,a=s.result&&typeof s.result=="object"?s.result:s,o=typeof s.rollId=="string"?s.rollId:typeof a.rollId=="string"?a.rollId:null;if(!o)return null;const r=a.totalValue??a.total??s.totalValue??s.total,l=Number(r);if(r==null||!Number.isFinite(l))return null;const p=typeof a.rollSummary=="string"?a.rollSummary:typeof a.summary=="string"?a.summary:"";return{rollId:o,total:l,resumo:p,grupos:a.groups??null}}const _a=`Dice+ não respondeu — ele precisa estar instalado e ativo na sala (${Ie}).`;class Te{constructor(s,a={}){wa(this,"timeoutProntoMs");wa(this,"timeoutRolagemMs");this.transporte=s,this.timeoutProntoMs=a.timeoutProntoMs??1500,this.timeoutRolagemMs=a.timeoutRolagemMs??6e4}async pronto(){const s=Ne();return new Promise(a=>{let o=!1;const r=u=>{o||(o=!0,clearTimeout(l),p(),a(u))},l=setTimeout(()=>r(!1),this.timeoutProntoMs),p=this.transporte.ouvir(dt,u=>{if(u==="ready"){r(!0);return}if(!u||typeof u!="object")return;const v=u;(v.ready===!0||v.status==="ready"||v.requestId===s.requestId&&"ready"in v)&&r(!0)});this.transporte.enviar(dt,s,"ALL").catch(()=>r(!1))})}async validar(s){if(!await this.pronto())throw new ta("ausente",_a);const a=Ce(s);await new Promise((o,r)=>{let l=!1;const p=g=>{l||(l=!0,clearTimeout(u),v(),g?r(g):o())},u=setTimeout(()=>p(),this.timeoutProntoMs),v=this.transporte.ouvir(ut,g=>{if(!g||typeof g!="object")return;const f=g;if(f.requestId===a.requestId)if(f.valid===!1||f.isValid===!1||f.error){const b=f.error&&typeof f.error=="object"&&typeof f.error.message=="string"?`: ${f.error.message}`:"";p(new ta("invalida",`Notação recusada pelo Dice+: ${s}${b}`))}else(f.valid===!0||f.isValid===!0)&&p()});this.transporte.enviar(ut,a,"ALL").catch(()=>p())})}async rolar(s){const a=s.diceNotation.trim();if(!a)throw new ta("invalida","Escreva uma notação, ex.: 1d20+3.");const o=Le({...s,diceNotation:a});return new Promise((r,l)=>{let p=!1;const u=[],v=L=>{if(!p){p=!0,clearTimeout(g);for(const n of u)n();L()}},g=setTimeout(()=>v(()=>l(new ta("timeout","O Dice+ não devolveu o resultado a tempo. Tente de novo."))),this.timeoutRolagemMs),f=L=>{const n=Me(L);n&&n.rollId===o.rollId&&v(()=>r(n))},b=L=>{if(!L||typeof L!="object")return;const n=L;if(n.rollId!==o.rollId||n.warning===!0)return;const S=typeof n.message=="string"?n.message:typeof n.error=="string"?n.error:n.error&&typeof n.error=="object"&&typeof n.error.message=="string"?n.error.message:"erro desconhecido";v(()=>l(new ta("erro",`Dice+ recusou a rolagem: ${S}`)))};u.push(this.transporte.ouvir(ke,f),this.transporte.ouvir(ye,f),this.transporte.ouvir(xe,b),this.transporte.ouvir(Pe,b)),(async()=>{if(!await this.pronto()){v(()=>l(new ta("ausente",_a)));return}p||await this.transporte.enviar(Ae,o,"ALL").catch(()=>v(()=>l(new ta("ausente",_a))))})()})}}const U=document.getElementById("app");document.body.classList.add("painel-iniciativa");const ma=new URLSearchParams(location.search);let _=["ficha","iniciativa","bastidores"].includes(ma.get("guia"))?ma.get("guia"):"iniciativa",G=ma.get("token")||null,Sa=ma.get("opcoes")==="1",z=ma.get("colapsado")==="1",Na=ma.get("log")==="1";U.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="iniciativa">Iniciativa</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-iniciativa" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
</div>`;const va=e=>document.getElementById(`guia-${e}`);function et(){U.querySelectorAll("[data-guia]").forEach(e=>{const s=e.dataset.guia===_;e.classList.toggle("ativa",s),e.setAttribute("aria-selected",String(s))}),["ficha","iniciativa","bastidores"].forEach(e=>{va(e).hidden=e!==_})}U.querySelectorAll("[data-guia]").forEach(e=>e.addEventListener("click",()=>{_!==e.dataset.guia&&(_=e.dataset.guia,et(),Pa=0,C())}));et();let Fa="aliados",Pa=0,mt=null;function vt(){requestAnimationFrame(()=>{const e=document.querySelector(".painel-shell");if(!e)return;const s=va(_),a=s.querySelector(".painel"),o=s.querySelector(".lista-combate"),r=[e,s,a,o].map(v=>v?{height:v.style.height,flex:v.style.flex,overflowY:v.style.overflowY}:null),l=s.scrollTop,p=(o==null?void 0:o.scrollTop)??0;e.style.height="auto",s.style.height="auto",s.style.flex="0 0 auto",s.style.overflowY="visible",a&&(a.style.height="auto"),o&&(o.style.flex="0 0 auto",o.style.overflowY="visible");const u=Math.ceil(e.offsetHeight)+12;[e,s,a,o].forEach((v,g)=>{const f=r[g];v&&f&&(v.style.height=f.height,v.style.flex=f.flex,v.style.overflowY=f.overflowY)}),s.scrollTop=l,o&&(o.scrollTop=p),!(Math.abs(u-Pa)<=2)&&(Pa=u,q.broadcast.sendMessage(Qa,{tipo:"painel-altura",altura:u,guia:_,token:G,colapsado:z,opcoes:Sa,log:Na},{destination:"LOCAL"}).catch(()=>{}))})}let O="",ft=0,ia="",ua=!1,Ba=-1,Ga=null;async function bt(e){if(!Wt(e.revisao,Ba))return;Ba=Math.max(Ba,e.revisao);const s=Zt(e);s!==Ga&&(Ga=s,await q.action.setBadgeText(s).catch(()=>{Ga=null}))}function E(e){return e.replace(/[&<>\"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s])}function Lt(e,s){var o;const a=e&&e.type==="IMAGE"?(o=e.image)==null?void 0:o.url:void 0;return a?`<img class="retrato" src="${E(a)}" alt="" loading="eager" decoding="sync" />`:`<span class="retrato retrato-letra">${E((s||"?").slice(0,1).toUpperCase())}</span>`}function qe(e,s,a){const o=a?"":"disabled",r=(p,u,v,g)=>`
    <span class="mini-recurso" title="${g} ${u}/${v}">
      <span class="mini-rotulo">${g}</span>
      <button class="mini-passo" data-recurso-passo="${e}:${p}:-1" ${o}
        aria-label="tirar 1 de ${g}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${p}"
        style="width:${Math.round(Pt(u,v)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${e}:${p}"
          value="${u}/${v}" ${o} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${g} ${u} de ${v}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${e}:${p}:1" ${o}
        aria-label="somar 1 de ${g}">+</button>
    </span>`,l=(p,u,v,g)=>`<span class="mini-pips" title="${g} ${u}/${v}">
      <span class="mini-rotulo">${g}</span>${Array.from({length:Math.min(v,6)},(f,b)=>`<button class="mini-pip ${p} ${b<u?"aceso":""}"
          data-recurso-pip="${e}:${p}:${b}" ${o}
          aria-label="${g} ${b+1} de ${v}${b<u?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${r("pv",s.pv,s.pvMax,"PV")}${r("pm",s.pm,s.pmMax,"PM")}
    <span class="linha-pips">${l("pa",s.pa,s.paMax,"PA")}${l("par",s.par,s.parMax,"PAr")}</span>
  </span>`}let ba="jogo",B="",Ha="",y=null,Ua=!1,Ca=null,Aa="",ga="",Xa=!1,Ia=null,h=null;const Re=e=>({tokenId:e,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",origem:Za[0],origemCustom:"",profissao:Ka[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let M=null;const pa=(e,s)=>e==="Personalizada…"?s.trim():e,Mt=e=>["ancestralidade","origem","profissao"].every(s=>pa(e[s],e[`${s}Custom`])!=="");function Tt(e,s){return[...e.values()].filter(a=>a.layer==="CHARACTER").filter(a=>Ta(a,X(a),s)).sort((a,o)=>(a.name||"").localeCompare(o.name||"","pt-BR"))}function we(e,s){var o;const a=e.type==="IMAGE"?(o=e.image)==null?void 0:o.url:void 0;return a?`<img class="ficha-token" src="${E(a)}" alt="" />`:`<span class="ficha-token ficha-token-letra">${E(s.slice(0,1).toUpperCase())}</span>`}function La(e,s,a,o,r){return`<label class="ficha-rotulo">${s}</label>
  <select class="ficha-campo" data-identidade="${e}">
    ${[...a,"Personalizada…"].map(l=>`<option ${l===o?"selected":""}>${E(l)}</option>`).join("")}
  </select>
  ${o==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${e}"
        placeholder="Escreva a sua opção" value="${E(r)}" />`:""}`}function De(e,s){(!h||h.tokenId!==e.id)&&(h=Re(e.id));const a=h,o=a.tipo==="ameaca"&&a.nivel>1?5:4,r=`<div class="criacao-passos">${Array.from({length:o},(f,b)=>`<i class="${b<a.passo?"on":""}"></i>`).join("")}</div>`;let l="";if(a.passo===1)l=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${E(e.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      <button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>
    </div>
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(f=>`<button data-criacao-categoria="${f}"
        class="${a.categoria===f?"sel":""}">${$a[f]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)l=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${La("ancestralidade","Ancestralidade",Nt,a.ancestralidade,a.ancestralidadeCustom)}
    ${La("origem","Origem",Za,a.origem,a.origemCustom)}
    ${La("profissao","Profissão",Ka,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${nt.map((f,b)=>`<option value="${b}" ${a.kit===b?"selected":""}>${E(f.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const f=pa(a.ancestralidade,a.ancestralidadeCustom),b=ne[f],L=2-ja(a.atributos);l=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${b?`; ${b} é o restrito de ${E(f)} e não recebe o ponto de ancestralidade`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${L}</strong></p>
    <div class="ficha-atributos">${ya.map(n=>`
      <div class="ficha-atributo"><span>${n}${n===b?" · restrito":""}</span>
      <b>${a.atributos[n]>0?"+":""}${a.atributos[n]}</b>
      <small>CD ${St(a.atributos[n])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${n}" ${re(a.atributos,n)?"":"disabled"}>−</button>
        <button data-atributo-mais="${n}" ${ce(a.atributos,n,f)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&o===5){const b=rt(a)-a.pontosPv-a.pontosPm,L=ct(a.nivel),n=ja(a.atributosPares);l=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${$a[a.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${b} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${b<=0?"disabled":""}>PV + (${a.pontosPv})</button>
        <button data-evolucao-pm ${b<=0?"disabled":""}>PM + (${a.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
        <button data-evolucao-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${L-n} restantes</span></div>
      <div class="escolha-4">${ya.map(S=>{const x=a.atributos[S]+a.atributosPares[S];return`<button data-evolucao-atributo="${S}"
          ${n>=L||x>=4?"disabled":""}>${S} + (${x>0?"+":""}${x})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const f=Rt(a),b=Ct(f,qt(a),null);l=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${$a[a.categoria]}`}
    · ${E(f.ancestralidade)} · ${E(f.origem)} · ${E(f.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${b.pvMax}</b></div>
      <div>PM<b>${b.pmMax}</b></div><div>PA<b>${b.paMax}</b></div>
      <div>PAr<b>${b.parMax}</b></div>
    </div>
    <p class="ficha-dica">${le(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${E(nt[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const p=Mt(a),u=de(a.atributos,pa(a.ancestralidade,a.ancestralidadeCustom)),v=o<5||a.pontosPv+a.pontosPm===rt(a)&&ja(a.atributosPares)===ct(a.nivel),g=a.passo===1?!0:a.passo===2?p:a.passo===3?u:v;return`${r}${l}
  ${B?`<div class="mensagem">${E(B)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<o?`<button class="controle principal" data-criacao-avancar ${g?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${g?"":"disabled"}>Criar ficha</button>`}
  </div>`}function qt(e){return{pv:e.atributosPares.FOR+e.atributosPares.DES,pm:e.atributosPares.INT+e.atributosPares.VON}}function Rt(e){const s={...e.atributos};for(const a of ya)s[a]+=e.atributosPares[a];return{tipo:e.tipo,categoria:e.tipo==="ameaca"?e.categoria:null,nivel:e.tipo==="jogador"?1:e.nivel,ancestralidade:pa(e.ancestralidade,e.ancestralidadeCustom),origem:pa(e.origem,e.origemCustom),profissao:pa(e.profissao,e.profissaoCustom),atributos:s,pontosPv:e.pontosPv,pontosPm:e.pontosPm,kit:e.tipo==="jogador"?e.kit:null}}function Oe(e,s,a){const o=a?"":"disabled",r=(p,u,v,g)=>`
    <span class="mini-recurso" title="${g} ${u}/${v}">
      <span class="mini-rotulo">${g}</span>
      <button class="mini-passo" data-ficha-passo="${e}:${p}:-1" ${o}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${p}"
        style="width:${Math.round(Pt(u,v)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${e}:${p}"
          value="${u}/${v}" ${o} autocomplete="off" spellcheck="false"
          aria-label="${g} ${u} de ${v}" /></span>
      <button class="mini-passo" data-ficha-passo="${e}:${p}:1" ${o}>+</button>
    </span>`,l=(p,u,v,g)=>`<span class="mini-pips" title="${g} ${u}/${v}">
      <span class="mini-rotulo">${g}</span>${v===0?`<span class="ficha-dica">sem ${g}</span>`:Array.from({length:Math.min(v,6)},(f,b)=>`<button class="mini-pip ${p} ${b<u?"aceso":""}"
            data-ficha-pip="${e}:${p}:${b}" ${o}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${r("pv",s.pv,s.pvMax,"PV")}${r("pm",s.pm,s.pmMax,"PM")}
    <span class="linha-pips">${l("pa",s.pa,s.paMax,"PA")}${l("par",s.par,s.parMax,"PAr")}</span>
  </div>`}function je(e,s){const a=s?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${a} aria-label="Acrescentar talento">+</button></div>`+e.talentos.map((o,r)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${r}" value="${E(o.nome)}"
        placeholder="Nome do talento" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${r}"
          ${o.nome.trim()||o.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${r}" ${r===0||!s?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${r}" ${r===e.talentos.length-1||!s?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${r}" ${a} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${r}"
      placeholder="Texto editável do talento" ${a}>${E(o.texto)}</textarea>
  </div>`).join("")}function Ve(e,s){const a=s?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${a} aria-label="Acrescentar equipamento">+</button></div>`+e.equipamentos.map((o,r)=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${r}" value="${E(o.nome)}" ${a} />
    <button class="iconbtn" data-equip-excluir="${r}" ${a} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${r}"
    placeholder="Descrição do equipamento" ${a}>${E(o.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+ge.map(({categoria:o,condicao:r})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${o}</b><small>${r}</small></div>
    <select data-riqueza="${o}" ${a}>${Ee.map(l=>`<option ${e.riquezas[o]===l?"selected":""}>${l}</option>`).join("")}
    </select></div>`).join("")}function ze(e,s){const a=s?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${a} aria-label="Acrescentar nota">+</button></div>`+(e.notas.length?e.notas.map((o,r)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${r}" value="${E(o.titulo)}"
        placeholder="Título da nota" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${r}" ${r===0||!s?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${r}" ${r===e.notas.length-1||!s?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${r}" ${a} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${r}"
      placeholder="Texto da nota" ${a}>${E(o.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function _e(e,s){(!M||M.tokenId!==e.id)&&(M={tokenId:e.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=M,o=s.nivel+1,r=ue(s),l=2-a.pontosPv-a.pontosPm,p=l===0&&(!r||a.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${o}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${s.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${l} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${l<=0?"disabled":""}>PV + (${a.pontosPv})</button>
      <button data-subida-pm ${l<=0?"disabled":""}>PM + (${a.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${r?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${ya.map(u=>`<button data-subida-atributo="${u}" class="${a.atributo===u?"sel":""}"
        ${s.atributos[u]>=4?"disabled":""}>${u} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      value="${E(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      placeholder="Texto editável">${E(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${p?"":"disabled"}>Aplicar N ${o}</button></div>
  </div>`}function Fe(e,s,a,o=[]){var L;const r=va("ficha"),l=document.activeElement;if(!Xa&&l&&r.contains(l)&&["INPUT","TEXTAREA","SELECT"].includes(l.tagName))return;Xa=!1;const p=Tt(e,s);(!G||!p.some(n=>n.id===G))&&(G=(a??[]).find(S=>p.some(x=>x.id===S))??((L=p[0])==null?void 0:L.id)??null);const u=G?e.get(G):void 0,v=p.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${p.map(n=>`<option value="${n.id}"
        ${n.id===G?"selected":""}>${E(n.name||"Token")}</option>`).join("")}
    </select>`:"";let g;if(!u)g=`<p class="vazio grande">Nenhum token acessível na cena.
      ${s.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const n=Ea(u);if(!n)g=De(u);else{const S=Wa(u)??{...gt},x=Et(S,s)||Ta(u,S.donoId,s),J=ba==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${n.exaustao}</span></div></div>
          ${je(n,x)}`:ba==="personagem"?(s.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${S.donoId?"":"selected"}>Mestre</option>
            ${o.filter(P=>P.role!=="GM").map(P=>`<option value="${P.id}" ${S.donoId===P.id?"selected":""}>${E(P.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(P=>{const Y=P==="ancestralidade"?Nt:P==="origem"?Za:Ka,Q=n[P],t=Ca===P||!Y.includes(Q),i=P==="ancestralidade"?"Ancestralidade":P==="origem"?"Origem":"Profissão";return La(`ficha-${P}`,i,Y,t?"Personalizada…":Q,t?Q:"")+`<textarea class="ficha-campo rp" data-rp="${P}"
              placeholder="RP — como ${i.toLowerCase()} aparece no personagem"
              ${x?"":"disabled"}>${E(n.rp[P])}</textarea>`}).join(""):ba==="itens"?Ve(n,x):ze(n,x);g=`
      <div class="ficha-cabecalho">
        ${we(u,u.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${E(u.name||"")}"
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
      ${Oe(u.id,S,x)}
      <div class="ficha-atributos">${ya.map(P=>`
        <button class="ficha-atributo ${(y==null?void 0:y.tokenId)===u.id&&y.atributo===P?"sel":""}"
          data-atributo-rolar="${P}" ${x?"":"disabled"}
          title="Rolar ${P} pelo Dice+ (pergunta o conjunto, padrão ${ha})"
          aria-label="Rolar ${P} ${n.atributos[P]>0?"+":""}${n.atributos[P]} pelo Dice+">
        <span>${P} 🎲</span>
        <b>${n.atributos[P]>0?"+":""}${n.atributos[P]}</b>
        <small>CD ${St(n.atributos[P])}</small></button>`).join("")}
        ${(y==null?void 0:y.tokenId)===u.id?`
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
      ${se(n)&&x?_e(u,n):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([P,Y])=>`<button data-subguia="${P}" class="${ba===P?"on":""}">${Y}</button>`).join("")}
      </div>
      ${J}`}}const f=`<div class="ficha">${v}${g}
    ${B&&u&&Ea(u)?`<div class="mensagem">${E(B)}</div>`:""}</div>`;if(f===Aa)return;Aa=f;const b=r.scrollTop;r.innerHTML=f,r.scrollTop=b,Be(e,s)}function k(e=!1){Aa="",e&&(Xa=!0),C()}function Be(e,s){var n,S,x,J,P,Y,Q;const a=va("ficha"),o=(t,i)=>a.querySelectorAll(t).forEach(c=>c.addEventListener("click",()=>i(c))),r=G?e.get(G):void 0;if((n=a.querySelector("#ficha-token"))==null||n.addEventListener("change",t=>{G=t.target.value,h=null,M=null,B="",y=null,k(!0)}),!r)return;const l=r.id,p=async(t,i="Só o dono do token ou o mestre edita esta ficha.")=>{B=await Va(l,(m,R)=>m?t(m,R):null,s).catch(()=>!1)?"":i,k()},u=async t=>{B=await It(l,t,s).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",k()};o("[data-criacao-tipo]",t=>{h&&(h.tipo=t.dataset.criacaoTipo,h.tipo==="jogador"&&(h.nivel=1),k())}),o("[data-criacao-categoria]",t=>{h&&(h.categoria=t.dataset.criacaoCategoria),k()}),(S=a.querySelector("#criacao-nivel"))==null||S.addEventListener("change",t=>{h&&(h.nivel=Math.max(1,Math.min(12,Math.round(Number(t.target.value))||1))),k()}),a.querySelectorAll("[data-identidade]").forEach(t=>t.addEventListener("change",()=>{const i=t.dataset.identidade;if(i.startsWith("ficha-")){const c=i.slice(6);t.value!=="Personalizada…"?(Ca=null,p(m=>({ficha:{...m,[c]:t.value}}))):(Ca=c,Ia=i,k(!0));return}h&&(h[i]=t.value,t.value==="Personalizada…"&&(Ia=i),k(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(t=>{Ia===t.dataset.identidadeCustom&&(Ia=null,t.focus(),t.select()),t.addEventListener("input",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")||!h)return;h[`${i}Custom`]=t.value;const c=a.querySelector("[data-criacao-avancar]");c&&(c.disabled=!Mt(h))}),t.addEventListener("change",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")){const c=i.slice(6);t.value.trim()&&(Ca=null,p(m=>({ficha:{...m,[c]:t.value.trim()}})));return}h&&(h[`${i}Custom`]=t.value)})}),(x=a.querySelector("#criacao-kit"))==null||x.addEventListener("change",t=>{h&&(h.kit=Number(t.target.value))}),o("[data-atributo-mais]",t=>{h&&(h.atributos[t.dataset.atributoMais]+=1),k()}),o("[data-atributo-menos]",t=>{h&&(h.atributos[t.dataset.atributoMenos]-=1),k()}),o("[data-evolucao-pv]",()=>{h&&(h.pontosPv+=1),k()}),o("[data-evolucao-pm]",()=>{h&&(h.pontosPm+=1),k()}),o("[data-evolucao-pv-menos]",()=>{h&&(h.pontosPv-=1),k()}),o("[data-evolucao-pm-menos]",()=>{h&&(h.pontosPm-=1),k()}),o("[data-evolucao-atributo]",t=>{h&&(h.atributosPares[t.dataset.evolucaoAtributo]+=1),k()}),o("[data-evolucao-refazer]",()=>{h&&(h.pontosPv=0,h.pontosPm=0,h.atributosPares={FOR:0,DES:0,INT:0,VON:0}),k()}),o("[data-criacao-voltar]",()=>{h&&(h.passo-=1),k()}),o("[data-criacao-avancar]",()=>{h&&(h.passo+=1),B="",k()}),o("[data-criacao-criar]",async()=>{if(!h)return;const t=h,i=Rt(t),c=await Va(l,(m,R)=>{if(m)return null;const w=R.donoId??(s.papel==="PLAYER"?s.id:null);return{ficha:pe(i),recursos:Ct(i,qt(t),w)}},s).catch(()=>!1);B=c?"":"Não deu para criar: a ficha já existe ou sem permissão.",c&&(h=null),k()}),o("[data-subguia]",t=>{ba=t.dataset.subguia,k()}),(J=a.querySelector("#ficha-dono"))==null||J.addEventListener("change",t=>{const i=t.target.value||null;p((c,m)=>({ficha:c,recursos:{...m,donoId:i}}))}),(P=a.querySelector("#ficha-nome"))==null||P.addEventListener("change",t=>{const i=t.target.value;p(c=>({ficha:c,nome:i}))}),o("[data-xp-mais]",()=>p(t=>({ficha:{...t,xp:t.xp+1}}))),o("[data-xp-menos]",()=>p(t=>({ficha:{...t,xp:Math.max(0,t.xp-1)}}))),o("[data-exaustao-mais]",()=>p(t=>({ficha:{...t,exaustao:t.exaustao+1}}))),o("[data-exaustao-menos]",()=>p(t=>({ficha:{...t,exaustao:Math.max(0,t.exaustao-1)}}))),o("[data-ficha-passo]",t=>{const[,i,c]=t.dataset.fichaPasso.split(":");u(m=>At(m,i,Number(c)))}),o("[data-ficha-pip]",t=>{const[,i,c]=t.dataset.fichaPip.split(":");u(m=>kt(m,i,Number(c)))}),a.querySelectorAll("[data-ficha-valor]").forEach(t=>{let i=!1;const c=()=>{if(i)return;i=!0;const[,m]=t.dataset.fichaValor.split(":"),R=t.value;t.blur(),u(w=>yt(w,m,R)??w)};t.addEventListener("keydown",m=>{m.key==="Enter"&&(m.preventDefault(),c()),m.key==="Escape"&&(i=!0,t.blur(),k())}),t.addEventListener("blur",c)}),o("[data-talento-mostrar]",async t=>{var ka,fa;const i=Number(t.dataset.talentoMostrar),m=(await na()).get(l),R=Ea(m),w=R==null?void 0:R.talentos[i];if(!m||!R||!w)return;if(!Ta(m,X(m),s)){B="Você não acessa esta ficha.",k();return}const K=(ka=a.querySelector(`[data-talento-nome="${i}"]`))==null?void 0:ka.value,W=(fa=a.querySelector(`[data-talento-texto="${i}"]`))==null?void 0:fa.value,j=(K??w.nome).trim(),ea=W??w.texto,H=j||"Talento";await q.broadcast.sendMessage(Qa,{tipo:"talento-balao",tokenId:l,titulo:H,texto:ea},{destination:"LOCAL"}).catch(()=>{});const oa=!m.visible||R.tipo==="ameaca",V=`${m.name||"Token"} mostrou o talento “${H}”${ea.trim()?`: ${ea.trim()}`:""}`;await Ma(qa=>lt(qa,V,oa)).catch(()=>null)});const v=t=>p(i=>({ficha:{...i,talentos:t([...i.talentos])}}));o("[data-talento-mais]",()=>v(t=>[...t,{id:za("talento"),nome:"",texto:""}])),o("[data-talento-excluir]",t=>v(i=>i.filter((c,m)=>m!==Number(t.dataset.talentoExcluir)))),o("[data-talento-cima]",t=>v(i=>{const c=Number(t.dataset.talentoCima);return[i[c-1],i[c]]=[i[c],i[c-1]],i})),o("[data-talento-baixo]",t=>v(i=>{const c=Number(t.dataset.talentoBaixo);return[i[c+1],i[c]]=[i[c],i[c+1]],i}));const g=t=>{var R,w;const i=a.querySelector(`[data-talento-mostrar="${t}"]`);if(!i)return;const c=((R=a.querySelector(`[data-talento-nome="${t}"]`))==null?void 0:R.value)??"",m=((w=a.querySelector(`[data-talento-texto="${t}"]`))==null?void 0:w.value)??"";i.disabled=!(c.trim()||m.trim())};a.querySelectorAll("[data-talento-nome]").forEach(t=>{t.addEventListener("input",()=>g(Number(t.dataset.talentoNome))),t.addEventListener("change",()=>v(i=>{const c=Number(t.dataset.talentoNome);return i[c]={...i[c],nome:t.value},i}))}),a.querySelectorAll("[data-talento-texto]").forEach(t=>{t.addEventListener("input",()=>g(Number(t.dataset.talentoTexto))),t.addEventListener("change",()=>v(i=>{const c=Number(t.dataset.talentoTexto);return i[c]={...i[c],texto:t.value},i}))}),a.querySelectorAll("[data-rp]").forEach(t=>t.addEventListener("change",()=>p(i=>({ficha:{...i,rp:{...i.rp,[t.dataset.rp]:t.value}}})))),o("[data-equip-mais]",()=>p(t=>({ficha:{...t,equipamentos:[...t.equipamentos,{id:za("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),o("[data-equip-excluir]",t=>p(i=>({ficha:{...i,equipamentos:i.equipamentos.filter((c,m)=>m!==Number(t.dataset.equipExcluir))}}))),a.querySelectorAll("[data-equip-nome]").forEach(t=>t.addEventListener("change",()=>p(i=>{const c=[...i.equipamentos],m=Number(t.dataset.equipNome);return c[m]={...c[m],nome:t.value},{ficha:{...i,equipamentos:c}}}))),a.querySelectorAll("[data-equip-descricao]").forEach(t=>t.addEventListener("change",()=>p(i=>{const c=[...i.equipamentos],m=Number(t.dataset.equipDescricao);return c[m]={...c[m],descricao:t.value},{ficha:{...i,equipamentos:c}}}))),a.querySelectorAll("[data-riqueza]").forEach(t=>t.addEventListener("change",()=>p(i=>({ficha:{...i,riquezas:{...i.riquezas,[Number(t.dataset.riqueza)]:t.value}}}))));const f=t=>p(i=>({ficha:{...i,notas:t([...i.notas])}}));o("[data-nota-mais]",()=>f(t=>[...t,{id:za("nota"),titulo:"",texto:""}])),o("[data-nota-excluir]",t=>f(i=>i.filter((c,m)=>m!==Number(t.dataset.notaExcluir)))),o("[data-nota-cima]",t=>f(i=>{const c=Number(t.dataset.notaCima);return[i[c-1],i[c]]=[i[c],i[c-1]],i})),o("[data-nota-baixo]",t=>f(i=>{const c=Number(t.dataset.notaBaixo);return[i[c+1],i[c]]=[i[c],i[c+1]],i})),a.querySelectorAll("[data-nota-titulo]").forEach(t=>t.addEventListener("change",()=>f(i=>{const c=Number(t.dataset.notaTitulo);return i[c]={...i[c],titulo:t.value},i}))),a.querySelectorAll("[data-nota-texto]").forEach(t=>t.addEventListener("change",()=>f(i=>{const c=Number(t.dataset.notaTexto);return i[c]={...i[c],texto:t.value},i}))),o("[data-atributo-rolar]",t=>{const i=t.dataset.atributoRolar;y!=null&&y.rolando||((y==null?void 0:y.tokenId)===l&&y.atributo===i?y=null:(y={tokenId:l,atributo:i,conjunto:ha,resultado:"",rolando:!1},Ua=!0),k(!0))}),o("[data-atributo-cancelar]",()=>{y!=null&&y.rolando||(y=null,k(!0))});const b=a.querySelector("#conjunto-atributo");b&&Ua&&(Ua=!1,b.focus(),b.select()),b==null||b.addEventListener("input",()=>{y&&(y.conjunto=b.value)});const L=async()=>{const t=y;if(!(!t||t.tokenId!==l||t.rolando)){if(t.conjunto=(b==null?void 0:b.value)??t.conjunto,!pt(t.conjunto,0)){t.resultado=`Escreva o conjunto, ex.: ${ha}.`,k(!0);return}t.rolando=!0,t.resultado="",k(!0);try{const c=(await na()).get(l),m=Ea(c);if(!c||!m)throw new Error("ficha sumiu");if(!Ta(c,X(c),s)){t.resultado="Você não acessa esta ficha.";return}const R=m.atributos[t.atributo],w=pt(t.conjunto,R),K=!c.visible||m.tipo==="ameaca",j=await new Te({enviar:(H,oa,V)=>q.broadcast.sendMessage(H,oa,{destination:V}),ouvir:(H,oa)=>q.broadcast.onMessage(H,V=>oa(V.data))}).rolar({playerId:s.id,playerName:await q.player.getName().catch(()=>"Jogador"),diceNotation:w,rollTarget:K?"gm_only":"everyone"});t.resultado=`🎲 ${t.atributo} ${w} = ${j.total}`+(j.resumo?` (${j.resumo})`:"");const ea=`${c.name||"Token"} rolou ${t.atributo}: ${w} = ${j.total}`+(j.resumo?` (${j.resumo})`:"");await Ma(H=>lt(H,ea,K)).catch(()=>null)}catch(i){t.resultado=i instanceof ta?i.message:"Não deu para rolar pelo Dice+ agora."}finally{t.rolando=!1,y===t&&k(!0)}}};o("[data-atributo-confirmar]",()=>{L()}),b==null||b.addEventListener("keydown",t=>{t.key==="Enter"&&(t.preventDefault(),L()),t.key==="Escape"&&(t.preventDefault(),y!=null&&y.rolando||(y=null,k(!0)))}),o("[data-subida-pv]",()=>{M&&(M.pontosPv+=1),k()}),o("[data-subida-pm]",()=>{M&&(M.pontosPm+=1),k()}),o("[data-subida-pv-menos]",()=>{M&&(M.pontosPv-=1),k()}),o("[data-subida-pm-menos]",()=>{M&&(M.pontosPm-=1),k()}),o("[data-subida-atributo]",t=>{M&&(M.atributo=t.dataset.subidaAtributo),k()}),(Y=a.querySelector("#subida-talento-nome"))==null||Y.addEventListener("input",t=>{M&&(M.talentoNome=t.target.value)}),(Q=a.querySelector("#subida-talento-texto"))==null||Q.addEventListener("input",t=>{M&&(M.talentoTexto=t.target.value)}),o("[data-subida-depois]",()=>{M=null,k()}),o("[data-subida-aplicar]",async()=>{var c,m;if(!M)return;const t=M;t.talentoNome=((c=a.querySelector("#subida-talento-nome"))==null?void 0:c.value)??"",t.talentoTexto=((m=a.querySelector("#subida-talento-texto"))==null?void 0:m.value)??"";const i=await Va(l,(R,w)=>R?me(R,w,t):null,s).catch(()=>!1);B=i?"":"Subida recusada: confira pontos e atributo.",i&&(M=null),k()})}function wt(e,s,a,o){var L;const r=va("bastidores"),l=Tt(e,s),p=new Map(o.map(n=>[n.id,n.name])),u=l.filter(n=>(n.name||"").toLowerCase().includes(Ha.trim().toLowerCase())).map(n=>{const S=Ea(n),x=Wa(n),J=xt(a,n.id),P=X(n);return`<button class="bastidor-linha" data-bastidor-token="${n.id}">
        ${Lt(n,n.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${E(n.name||"Token")}</span>
          <span class="sub">${S?`${S.tipo==="jogador"?"Jogador":`Ameaça · ${$a[S.categoria??"comum"]}`} · N ${S.nivel}`:"Sem ficha — clique para criar"}
          ${J?` · ${da(J.grupo)}`:""}
          ${P?` · dono: ${E(p.get(P)??"jogador")}`:" · dono: mestre"}
          ${n.visible?"":" · oculto"}</span>
          ${x?`<span class="sub">PV ${x.pv}/${x.pvMax} · PM ${x.pm}/${x.pmMax} · PA ${x.pa}/${x.paMax} · PAr ${x.par}/${x.parMax}</span>`:""}
        </span>
      </button>`}).join(""),v=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      value="${E(Ha)}" autocomplete="off" />
    <p class="ficha-dica">${s.papel==="GM"?`${l.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${u||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(v===ga)return;ga=v;const g=document.activeElement,f=r.querySelector("#lista-bastidores");if(g&&r.contains(g)&&g.id==="busca-bastidores"&&f){f.innerHTML=u||'<p class="vazio grande">Nenhum token acessível.</p>',$t(r);return}const b=r.scrollTop;r.innerHTML=v,r.scrollTop=b,(L=r.querySelector("#busca-bastidores"))==null||L.addEventListener("input",n=>{Ha=n.target.value,ga="",r.querySelector("#lista-bastidores")&&wt(e,s,a,o)}),$t(r)}function $t(e){e.querySelectorAll("[data-bastidor-token]").forEach(s=>s.addEventListener("click",()=>{G=s.dataset.bastidorToken,h=null,M=null,B="",_="ficha",et(),Pa=0,k()}))}async function Ge(){var g,f,b,L,n,S,x,J,P,Y,Q,t,i,c;const e=++ft,s=[ia,Aa,ga],a=((g=document.querySelector(".lista-combate"))==null?void 0:g.scrollTop)??0,[o,r,l,p,u]=await Promise.all([Oa(),na(),ca(),q.player.getSelection(),q.party.getPlayers().catch(()=>[])]);if(e!==ft)return;if(bt(o),_==="iniciativa"){const m=l.papel==="GM",R=new Set(p??[]),w=I=>{var D;return Kt(((D=r.get(I))==null?void 0:D.visible)??!0,l.papel)},K={...o,participantes:o.participantes.filter(I=>w(I.tokenId))},W=st(o,p),j=W?r.get(W):void 0,ea=W?w(W):!1,H=!!W&&la(X(j),l),oa=o.fase==="combate"?`Rodada ${o.rodada} · <strong>${o.detentor?da(o.detentor):"—"}</strong>`:o.fase==="encerrado"?`Encerrado (rodada ${o.rodada})`:"Preparando",V=(I,D,Z,aa,sa="")=>`<button class="controle ${sa}" id="${I}" ${Z?"":"disabled"}
       title="${E(aa)}" aria-label="${E(aa)}">${D}</button>`,ka=`
    <div class="controles">
      ${o.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(I=>`
            <button class="segmento ${Fa===I?"ativo":""}"
              data-detentor="${I}" ${m?"":"disabled"}
              title="${da(I)} abrem com a iniciativa">${da(I)}</button>`).join("")}
        </span>
        ${V("iniciar","▶ Iniciar",m&&o.participantes.length>0,m?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal iniciar")}
      `:""}
      ${V("preparar","⚙ Preparar",m,o.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos","preparar")}
      ${V("reiniciar","↺",m&&o.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${V("encerrar","■",m&&o.fase!=="encerrado","Encerrar: sair de combate e remover as luzes, sem apagar recursos","icone")}
      ${V("voltar-turno","↩",m&&o.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
    </div>
    ${o.fase==="combate"?`
    <div class="acoes-turno">
      ${V("passar-iniciativa","Passar iniciativa",H,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${V("perder-iniciativa","Perder iniciativa",H,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${W?`Agindo: <strong>${ea?E((j==null?void 0:j.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com luz."}</p>`:""}`,fa=I=>{const{podemAgir:D,total:Z}=ae(K,I),aa=o.fase==="combate"&&o.detentor===I,sa=K.participantes.filter(d=>d.grupo===I).map(d=>{const $=r.get(d.tokenId),A=($==null?void 0:$.name)||"Token removido",N=te(o,d.tokenId),T=la(X($),l),F=ie(I),ra=ee(I,l.papel)?Wa($):null,xa=!!ra&&Et(ra,l),Dt=$&&!$.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${N} ${T?"":"sem-acoes"} ${R.has(d.tokenId)?"selecionado":""}"
             data-token="${d.tokenId}" title="${E(A)} — ${it[N]}">
          ${Lt($,A)}
          <span class="nome-bloco"><span class="nome">${E(A)} ${Dt}</span>
            <span class="estado">${it[N]}</span></span>
          ${T?`<button class="mini" data-mover="${d.tokenId}:${F}"
              title="Mover para ${da(F)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${d.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${ra?qe(d.tokenId,ra,xa):""}
        </div>`}).join("");return`
    <section class="grupo ${aa?"detem":""}">
      <h2>${da(I)} <span class="contador">${D}/${Z}</span>
        ${aa?'<span class="selo">iniciativa</span>':""}</h2>
      ${sa||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},qa=o.participantes.filter(I=>!w(I.tokenId)).map(I=>{var D;return(D=r.get(I.tokenId))==null?void 0:D.name}).filter(I=>!!I),ot=Sa&&Na?Ut(Jt(o,q.room.id).filter(I=>!qa.some(D=>I.includes(D))),l.papel):[],Ra=`
  <div class="painel${z?" lista-colapsada":""}">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados</span><span class="estado-combate">${oa}</span></span><button class="controle icone fechar" id="fechar" title="Fechar o painel" aria-label="Fechar o painel">✕</button></div>
      ${ka}
      ${O?`<div class="mensagem">${E(O)}</div>`:""}
    </header>
    <button class="divisor-lista" id="alternar-lista" aria-expanded="${!z}"
      title="${z?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo"}">
      <span class="divisor-linha"></span><span class="divisor-seta">${z?"▸":"▾"}</span><span class="divisor-linha"></span>
    </button>
    <main class="lista-combate" ${z?"hidden":""}>
      ${K.participantes.length===0?`
        <p class="vazio grande">${m?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${fa("aliados")}
      ${fa("ameacas")}
      <details class="opcoes" ${Sa?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <details class="log-interno" ${Na?"open":""}>
          <summary>📜 Log da rodada ${o.rodada}</summary>
          <ul class="log-lista">
            ${ot.length?ot.map(I=>`<li>${E(I)}</li>`).join(""):'<li class="log-vazio">Nada nesta rodada ainda.</li>'}
          </ul>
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
  </div>`;if(Ra!==ia){ia=Ra,va("iniciativa").innerHTML=Ra;const I=document.querySelector(".lista-combate");I&&(I.scrollTop=a);const D=async(d,$)=>{d&&await bt(d),O=d?"":$,C()},Z=async(d,$)=>D(await Ma(d),$);U.querySelectorAll("[data-detentor]").forEach(d=>d.addEventListener("click",()=>{Fa=d.dataset.detentor,C()})),(f=document.getElementById("iniciar"))==null||f.addEventListener("click",()=>Z(d=>ve(d,Fa),"Não dá para iniciar: o grupo escolhido está vazio.")),(b=document.getElementById("preparar"))==null||b.addEventListener("click",async()=>{const d=await Yt().catch(()=>null);if(d){const $=d.participantes.filter(A=>A.grupo==="aliados").length;O=`Preparado: ${$} Aliado(s), ${d.participantes.length-$} Ameaça(s), todos com recursos.`,C()}else O="Nada para preparar (sem tokens Character novos na cena).",C()}),(L=document.getElementById("reiniciar"))==null||L.addEventListener("click",()=>Z(fe,"Nada para reiniciar.")),(n=document.getElementById("encerrar"))==null||n.addEventListener("click",()=>Z(be,"Combate já encerrado.")),(S=document.getElementById("voltar-turno"))==null||S.addEventListener("click",async()=>D(await Xt(),"Nada para voltar.")),(x=document.getElementById("fechar"))==null||x.addEventListener("click",async()=>{await q.broadcast.sendMessage(Qa,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const aa=d=>async()=>{const $=await Oa(),A=st($,await q.player.getSelection().catch(()=>{}));if(!A){O="Selecione um token com luz primeiro.",C();return}const N=(await na()).get(A);if(!la(X(N),await ca())){O="Só o dono do token ou o mestre conclui este turno.",C();return}D(await oe(A,d,(N==null?void 0:N.name)||"Token"),"Este turno já foi concluído.")};(J=document.getElementById("passar-iniciativa"))==null||J.addEventListener("click",aa("passar")),(P=document.getElementById("perder-iniciativa"))==null||P.addEventListener("click",aa("perder")),U.querySelectorAll("[data-mover]").forEach(d=>d.addEventListener("click",async $=>{$.stopPropagation();const[A,N]=d.dataset.mover.split(":"),T=(await na()).get(A);if(!la(X(T),await ca())){O="Só o dono do token ou o mestre move este token.",C();return}Z(F=>$e(F,A,N),"Token já está nesse grupo.")})),U.querySelectorAll("[data-remover]").forEach(d=>d.addEventListener("click",async $=>{$.stopPropagation();const A=d.dataset.remover,N=(await na()).get(A);if(!la(X(N),await ca())){O="Só o dono do token ou o mestre remove este token.",C();return}Z(T=>he(T,[A]),"Token já saiu da iniciativa.")})),U.querySelectorAll(".linha-participante").forEach(d=>d.addEventListener("click",async()=>{const $=d.dataset.token;await q.player.select([$],!0).catch(()=>{});const A=await Oa(),N=xt(A,$),T=(await na()).get($);N&&N.grupo===A.detentor&&!N.agiu&&la(X(T),await ca())&&await Ma(F=>Qt(F,$)),C()})),(Y=document.getElementById("alternar-lista"))==null||Y.addEventListener("click",()=>{z=!z;const d=document.querySelector(".lista-combate"),$=document.getElementById("alternar-lista"),A=document.querySelector(".painel");if(d&&(d.hidden=z),A==null||A.classList.toggle("lista-colapsada",z),$){$.setAttribute("aria-expanded",String(!z)),$.title=z?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo";const N=$.querySelector(".divisor-seta");N&&(N.textContent=z?"▸":"▾")}ia="",Pa=0,vt()}),(Q=document.querySelector(".log-interno"))==null||Q.addEventListener("toggle",d=>{Na=d.target.open,ia="",C()});const sa=async(d,$)=>{O=await It(d,$,await ca()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",C()};U.querySelectorAll(".recursos-linha").forEach(d=>d.addEventListener("click",$=>$.stopPropagation())),U.querySelectorAll("[data-recurso-passo]").forEach(d=>d.addEventListener("click",$=>{$.stopPropagation();const[A,N,T]=d.dataset.recursoPasso.split(":");sa(A,F=>At(F,N,Number(T)))})),U.querySelectorAll("[data-recurso-pip]").forEach(d=>d.addEventListener("click",$=>{$.stopPropagation();const[A,N,T]=d.dataset.recursoPip.split(":");sa(A,F=>kt(F,N,Number(T)))})),U.querySelectorAll("[data-recurso-valor]").forEach(d=>{let $=!1;const A=()=>{ua=!0,document.activeElement!==d&&d.focus({preventScroll:!0}),d.select()};d.addEventListener("pointerdown",T=>{d.disabled||(T.preventDefault(),T.stopPropagation(),A())}),d.addEventListener("click",T=>{T.stopPropagation(),d.disabled||A()}),d.addEventListener("focus",()=>{ua=!0,d.select()});const N=async()=>{if($)return;const[T,F]=d.dataset.recursoValor.split(":");$=!0,ua=!1;const ra=d.value;d.blur(),await sa(T,xa=>yt(xa,F,ra)??xa)};d.addEventListener("keydown",T=>{T.key==="Enter"&&(T.preventDefault(),N()),T.key==="Escape"&&($=!0,ua=!1,d.blur(),C())}),d.addEventListener("blur",()=>{$||N()})}),(t=document.querySelector(".opcoes"))==null||t.addEventListener("toggle",d=>{Sa=d.target.open,ia="",C()}),(i=document.getElementById("ativar"))==null||i.addEventListener("click",async()=>{const d=await q.player.getSelection();if(!(d!=null&&d.length)){O="Selecione um token primeiro.",C();return}await q.scene.items.updateItems(d,$=>{for(const A of $)A.layer==="CHARACTER"&&!A.metadata[Da]&&(A.metadata[Da]={...gt})}),O="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",C()}),(c=document.getElementById("remover-recursos"))==null||c.addEventListener("click",async()=>{const d=await q.player.getSelection();if(!(d!=null&&d.length)){O="Selecione um token primeiro.",C();return}await q.scene.items.updateItems(d,$=>{for(const A of $)delete A.metadata[Da]}),O="Recursos removidos do token.",C()})}}_==="ficha"&&Fe(r,l,p,u),_==="bastidores"&&wt(r,l,o,u),(s[0]!==ia||s[1]!==Aa||s[2]!==ga||_!==mt)&&(mt=_,vt())}let Ja=0,Ya=null;async function He(){var e,s;if(!(ht(ua,(e=document.activeElement)==null?void 0:e.tagName)&&((s=document.activeElement)!=null&&s.classList.contains("mini-valor"))))try{await Promise.race([Ge(),new Promise((a,o)=>setTimeout(()=>o(new Error("leitura demorou")),3e3))]),Ja=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),Ja<10&&Ya===null&&(Ja+=1,Ya=setTimeout(()=>{Ya=null,C()},600))}}const Ue=Gt(He,50);function C(e=!0){var s,a;ht(ua,(s=document.activeElement)==null?void 0:s.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))||Ue(e)}q.onReady(()=>{let e="";q.scene.onMetadataChange(r=>{const l=Vt(r,Ht);l!==e&&(e=l,C(!1))});let s="";q.scene.items.onChange(r=>{const l=zt(r,_t,{tokenFichaId:_==="ficha"?G:null});l!==s&&(s=l,C(!1))});let a="";q.player.onChange(r=>{const l=Ft(r);l!==a&&(a=l,C(!1))});let o="";q.party.onChange(r=>{const l=Bt(r);l!==o&&(o=l,C(!1))}),q.scene.onReadyChange(r=>{r&&C()}),C()});
