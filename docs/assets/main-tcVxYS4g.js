import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as T,d as Q,c as Yt,b as Qt,N as Wt,h as Ct,a as St}from"./constantes-BXbcNE4W.js";import{o as B,j as Za,n as Kt,x as Zt,y as ao,z as to,A as oo,B as eo,C as so,c as io,b as no,p as Sa,D as ro,M as G,R as sa,E as _,F as Tt,G as co,H as lo,I as Nt,O as at,P as tt,K as lt,J as ka,L as uo,N as po,Q as dt,S as ut,T as Lt,U as mo,V as It,W as Ba,X as $a,Y as bo,Z as fo,g as pt,h as mt,f as bt,_ as ft,e as vt,$ as Oa,a0 as vo,a1 as ho,a2 as Ga,a3 as Va,a4 as $o,a5 as go,a6 as xo}from"./reconciliacao-DsC2-Zix.js";import{n as ot,_ as Rt,P as kt,g as Ao,H as Po,r as Eo,y as Mo,a1 as yo,a2 as qo,a0 as Co}from"./iniciativa-DS50Vjvc.js";import{m as So}from"./menu-rolagem-BeRmr9bi.js";import{l as To,t as Ot,q as No,f as w,r as ra,d as Ta,b as Dt,e as Da}from"./combate-DvPQ9Y5K.js";import{C as Lo,c as ht,d as et,e as Io,p as Ro,f as ko,s as Oo,h as Do}from"./rolador-BprCBe1P.js";import{e as jo,c as wo,m as zo,a as Fo}from"./contadores-CSMbTEHT.js";import{k as Bo,r as Go,j as Ha}from"./macros-D0ySGEDy.js";import{e as Vo}from"./texto-sentFWZL.js";function Na(t){return t.type==="IMAGE"}const jt="degraus-de-dados-biblioteca",wt="com.degraus-de-dados.recursos/biblioteca-v1",st=1e3,aa=(t,e,a,i)=>{const s=Number(t);return Number.isFinite(s)?Math.max(a,Math.min(i,s)):e};function Ho(t){if(!t||typeof t!="object")return null;const e=t;return typeof e.url!="string"||!/^https?:\/\//.test(e.url)?null:{url:e.url.slice(0,4e3),mime:typeof e.mime=="string"&&e.mime.startsWith("image/")?e.mime.slice(0,100):"image/png",width:Math.round(aa(e.width,200,1,2e4)),height:Math.round(aa(e.height,200,1,2e4))}}function _o(t){var a,i;if(!t||typeof t!="object")return null;const e=t;return{dpi:aa(e.dpi,200,1,1e4),offset:{x:aa((a=e.offset)==null?void 0:a.x,0,-1e5,1e5),y:aa((i=e.offset)==null?void 0:i.y,0,-1e5,1e5)}}}function Ia(t){var n,p;if(!t||typeof t!="object")return null;const e=t,a=Kt(e.ficha);if(!a)return null;const i=Zt(a);if(!i)return null;const s=ot(e.recursos);return i.ficha.tipo==="ameaca"&&(s.donoId=null),{id:typeof e.id=="string"&&e.id?e.id.slice(0,200):B("biblioteca"),nome:(typeof e.nome=="string"?e.nome:"").trim().slice(0,200)||"Token",ficha:i.ficha,recursos:s,imagem:Ho(e.imagem),grade:_o(e.grade),escala:{x:aa((n=e.escala)==null?void 0:n.x,1,.01,100),y:aa((p=e.escala)==null?void 0:p.y,1,.01,100)},rotacao:aa(e.rotacao,0,-3600,3600)}}function Uo(t){const e=Array.isArray(t)?t:t&&typeof t=="object"&&Array.isArray(t.entradas)?t.entradas:[],a=[];for(const i of e.slice(0,st)){const s=Ia(i);s&&a.push(s)}return a}function zt(t,e=new Date().toISOString()){return JSON.stringify({formato:jt,versao:1,exportadoEm:e,entradas:t.map(a=>({id:a.id,nome:a.nome,ficha:Za(a.ficha),recursos:a.recursos,imagem:a.imagem,grade:a.grade,escala:a.escala,rotacao:a.rotacao}))},null,2)}function Ft(t){let e;try{e=JSON.parse(t)}catch{return[]}if(e&&typeof e=="object"&&!Array.isArray(e)){const a=e.formato;if(a!==void 0&&a!==jt)return[]}return Uo(e)}const $t=t=>JSON.stringify([t.nome,Za(t.ficha),t.recursos,t.imagem]);function gt(t,e){const a=[...t],i=new Set(a.map($t)),s=new Set(a.map(r=>r.id));let n=0,p=0;for(const r of e){if(a.length>=st)break;const d=$t(r);if(i.has(d)){p+=1;continue}const u=s.has(r.id)?{...r,id:B("biblioteca")}:r;a.push(u),s.add(u.id),i.add(d),n+=1}return{entradas:a,adicionadas:n,repetidas:p}}function Z(t,e){return e.papel==="GM"?!0:t.ficha.tipo==="jogador"&&(t.recursos.donoId===null||t.recursos.donoId===e.id)}function _a(t,e,a,i){const s=a.trim().toLowerCase();return t.filter(n=>Z(n,e)).filter(n=>i==="tudo"||i==="jogadores"&&n.ficha.tipo==="jogador"||i==="ameacas"&&n.ficha.tipo==="ameaca"||i==="chefes"&&n.ficha.tipo==="ameaca"&&n.ficha.categoria==="chefe").filter(n=>!s||n.nome.toLowerCase().includes(s)||n.ficha.ancestralidade.toLowerCase().includes(s)||n.ficha.origem.toLowerCase().includes(s)||n.ficha.profissao.toLowerCase().includes(s)).sort((n,p)=>n.nome.localeCompare(p.nome,"pt-BR"))}function xa(t,e,a){return a?t.map(i=>i.id===a?{...e,id:a}:i):t.length>=st?t:[...t,e]}function Jo(t,e,a){if(!Z(t,a))return null;const i=t.ficha.tipo==="ameaca";return{nome:e.some(n=>n.trim().toLowerCase()===t.nome.trim().toLowerCase())?ao(t.nome,e):t.nome,visivel:!i,ficha:{...t.ficha,id:B("ficha"),tokenId:"",talentos:t.ficha.talentos.map(n=>({...n,id:B("talento")})),equipamentos:t.ficha.equipamentos.map(n=>({...n,id:B("equipamento")})),notas:t.ficha.notas.map(n=>({...n,id:B("nota")})),atributos:{...t.ficha.atributos},riquezas:{...t.ficha.riquezas},rp:{...t.ficha.rp}},recursos:ot({...t.recursos,donoId:i?null:a.papel==="PLAYER"?a.id:t.recursos.donoId})}}function Xo(t,e){var d;const a=t.imagem??e,i=((d=t.grade)==null?void 0:d.dpi)??a.width,s=u=>{const m=Math.round(u*2)/2;return Math.max(.5,Math.abs(u-m)<=.1?m:Math.round(u))},n=s(a.width/i*t.escala.x),p=s(a.height/i*t.escala.y),r=a.width/n;return{grade:{dpi:r,offset:{x:a.width/2,y:a.height/2}},escala:{x:1,y:p*r/a.height}}}function Yo(t){if(!t)return[];try{const e=t.getItem(wt);return e?Ft(e):[]}catch{return[]}}function Qo(t,e){if(!t)return!1;try{return t.setItem(wt,zt(e)),!0}catch{return!1}}const it=document.getElementById("app"),xt=io();document.body.classList.add("painel-plugin");const Ua=new URLSearchParams(location.search);let k=["ficha","bastidores","dados"].includes(Ua.get("guia"))?Ua.get("guia"):"ficha",z=Ua.get("token")||null;const Wo=()=>{try{T.broadcast.sendMessage(Q,{tipo:"painel-pronto"},{destination:"LOCAL"}).catch(()=>{})}catch{}};function Ko(){T.broadcast.onMessage(Q,t=>{const e=t.data;(e==null?void 0:e.tipo)==="painel-estado"&&((e.guia==="ficha"||e.guia==="bastidores"||e.guia==="dados")&&(k=e.guia),(typeof e.token=="string"||e.token===null)&&(z=e.token),Ra(),ha=0,j())})}it.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const la=t=>document.getElementById(`guia-${t}`);function Ra(){it.querySelectorAll("[data-guia]").forEach(t=>{const e=t.dataset.guia===k;t.classList.toggle("ativa",e),t.setAttribute("aria-selected",String(e))}),["ficha","bastidores","dados"].forEach(t=>{la(t).hidden=t!==k})}it.querySelectorAll("[data-guia]").forEach(t=>t.addEventListener("click",()=>{k!==t.dataset.guia&&(k=t.dataset.guia,Ra(),ha=0,j())}));Ra();let ha=0,At=null,Pt=null;function Pa(t=!1){requestAnimationFrame(()=>{const e=document.querySelector(".painel-shell");if(!e)return;const a=la(k),i=[e,a].map(p=>p?{height:p.style.height,flex:p.style.flex,overflowY:p.style.overflowY}:null),s=a.scrollTop;e.style.height="auto",a.style.height="auto",a.style.flex="0 0 auto",a.style.overflowY="visible";const n=Math.ceil(e.offsetHeight)+12;[e,a].forEach((p,r)=>{const d=i[r];p&&d&&(p.style.height=d.height,p.style.flex=d.flex,p.style.overflowY=d.overflowY)}),a.scrollTop=s,!(Math.abs(n-ha)<=2&&k===At)&&(ha=n,At=k,T.broadcast.sendMessage(Q,{tipo:"painel-altura",altura:n,guia:k,token:z},{destination:"LOCAL"}).catch(()=>{}))})}let Et=0;const g=Vo;function Zo(t,e){var i;const a=t&&t.type==="IMAGE"?(i=t.image)==null?void 0:i.url:void 0;return a?`<img class="retrato" src="${g(a)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${g(e.slice(0,1).toUpperCase())}</span>`}let ua="jogo",R="";const ea=new Set,pa=new Map;let ja="",fa="tokens",F=null,Ja="",Xa="tudo",L="",oa=null,ia=null,Y=null,J=Oo(),K=0,na="",Ya=null,X=null,Ea=null,ma="",Ma=null,ya=null,ba=null;async function ae(){if(ya)return ya;const e=(await T.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role}));return e.length&&(ya=e),e}async function te(){return ba||(ba=await No(),ba)}function Bt(){return Ma||(T.player.getName().then(t=>{t&&(Ma=t)}).catch(()=>{}),"Jogador")}let qa=null,ca="",H="",Qa=!1,Aa=null,x=null;const oe=t=>({tokenId:t,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",atributoRestritoPersonalizado:null,origem:at[0],origemCustom:"",profissao:tt[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let N=null;const va=(t,e)=>t==="Personalizada…"?e.trim():t,Gt=t=>["ancestralidade","origem","profissao"].every(e=>va(t[e],t[`${e}Custom`])!=="")&&La(t)!==void 0,La=t=>fo(t.ancestralidade,t.atributoRestritoPersonalizado,t.ancestralidade==="Personalizada…");function ga(t,e){return[...t.values()].filter(a=>a.layer==="CHARACTER").filter(a=>{var i;return Sa(a,Ta(a),e,((i=w(a))==null?void 0:i.tipo)??null)}).sort((a,i)=>(a.name||"").localeCompare(i.name||"","pt-BR"))}function ee(t,e){var i;const a=t.type==="IMAGE"?(i=t.image)==null?void 0:i.url:void 0;return a?`<img class="ficha-token" src="${g(a)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${g(e.slice(0,1).toUpperCase())}</span>`}function Ca(t,e,a,i,s){return`<label class="ficha-rotulo">${e}</label>
  <select class="ficha-campo" data-identidade="${t}">
    ${[...a,"Personalizada…"].map(n=>`<option ${n===i?"selected":""}>${g(n)}</option>`).join("")}
  </select>
  ${i==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${t}"
        maxlength="${G}"
        placeholder="Escreva a sua opção" value="${g(s)}" />`:""}`}function se(t,e){(!x||x.tokenId!==t.id)&&(x=oe(t.id));const a=x;e.papel!=="GM"&&(a.tipo!=="jogador"||a.nivel!==1)&&(a.tipo="jogador",a.nivel=1,a.passo=Math.min(a.passo,4));const i=a.tipo==="ameaca"&&a.nivel>1?5:4,s=`<div class="criacao-passos">${Array.from({length:i},(f,b)=>`<i class="${b<a.passo?"on":""}"></i>`).join("")}</div>`;let n="";if(a.passo===1)n=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${g(t.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      ${e.papel==="GM"?`<button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>`:""}
    </div>
    ${e.papel!=="GM"?'<p class="ficha-dica">Ameaças são criadas pelo mestre.</p>':""}
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(f=>`<button data-criacao-categoria="${f}"
        class="${a.categoria===f?"sel":""}">${sa[f]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)n=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${Ca("ancestralidade","Ancestralidade",Nt,a.ancestralidade,a.ancestralidadeCustom)}
    ${a.ancestralidade==="Personalizada…"?`
    <label class="ficha-rotulo">Atributo restrito dela</label>
    <div class="escolha-4">${_.map(f=>`<button data-criacao-restrito="${f}"
        class="${a.atributoRestritoPersonalizado===f?"sel":""}">${f}</button>`).join("")}
    </div>
    <p class="ficha-dica">O restrito não recebe o ponto de ancestralidade
    na criação; só ponto de redistribuição. Ao evoluir, sem restrição.</p>`:""}
    ${Ca("origem","Origem",at,a.origem,a.origemCustom)}
    ${Ca("profissao","Profissão",tt,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${lt.map((f,b)=>`<option value="${b}" ${a.kit===b?"selected":""}>${g(f.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const f=va(a.ancestralidade,a.ancestralidadeCustom),b=La(a)??null,M=1-ka(a.atributos);n=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">1 ponto de ancestralidade${b?`; ${b} é o restrito de ${g(f)} e não recebe esse ponto — nele só entra redistribuição`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${M}</strong></p>
    <div class="ficha-atributos">${_.map(h=>`
      <div class="ficha-atributo"><span>${h}${h===b?" · restrito":""}</span>
      <b>${a.atributos[h]>0?"+":""}${a.atributos[h]}</b>
      <small>CD ${Tt(a.atributos[h])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${h}" ${uo(a.atributos,h)?"":"disabled"}>−</button>
        <button data-atributo-mais="${h}" ${po(a.atributos,h,b)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&i===5){const b=dt(a)-a.pontosPv-a.pontosPm,M=ut(a.nivel),h=ka(a.atributosPares);n=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${sa[a.categoria]}: distribua os pontos de PV/PM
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
      <span class="chip">${M-h} restantes</span></div>
      <div class="escolha-4">${_.map(E=>{const $=a.atributos[E]+a.atributosPares[E];return`<button data-evolucao-atributo="${E}"
          ${h>=M||$>=4?"disabled":""}>${E} + (${$>0?"+":""}${$})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const f=Ht(a),b=Lt(f,Vt(a),null);n=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${sa[a.categoria]}`}
    · ${g(f.ancestralidade)} · ${g(f.origem)} · ${g(f.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${b.pvMax}</b></div>
      <div>PM<b>${b.pmMax}</b></div><div>PA<b>${b.paMax}</b></div>
      <div>PR<b>${b.parMax}</b></div>
    </div>
    <p class="ficha-dica">${mo(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${g(lt[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const p=Gt(a),r=La(a),d=r!==void 0&&It(a.atributos,r),u=i<5||a.pontosPv+a.pontosPm===dt(a)&&ka(a.atributosPares)===ut(a.nivel),m=a.passo===1?!0:a.passo===2?p:a.passo===3?d:u;return`${s}${n}
  ${R?`<div class="mensagem">${g(R)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<i?`<button class="controle principal" data-criacao-avancar ${m?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${m?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Vt(t){return{pv:t.atributosPares.FOR+t.atributosPares.DES,pm:t.atributosPares.INT+t.atributosPares.VON}}function Ht(t){const e={...t.atributos};for(const a of _)e[a]+=t.atributosPares[a];return{tipo:t.tipo,categoria:t.tipo==="ameaca"?t.categoria:null,nivel:t.tipo==="jogador"?1:t.nivel,ancestralidade:va(t.ancestralidade,t.ancestralidadeCustom),origem:va(t.origem,t.origemCustom),profissao:va(t.profissao,t.profissaoCustom),atributos:e,pontosPv:t.pontosPv,pontosPm:t.pontosPm,kit:t.tipo==="jogador"?t.kit:null}}function ie(t,e,a){const i=a?"":"disabled",s=(p,r,d,u)=>`
    <span class="mini-recurso" title="${u} ${r}/${d}">
      <span class="mini-rotulo">${u}</span>
      <button class="mini-passo" data-ficha-passo="${t}:${p}:-1" ${i}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${p}"
        style="width:${Math.round(Mo(r,d)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${t}:${p}"
          value="${r}/${d}" ${i} autocomplete="off" spellcheck="false"
          aria-label="${u} ${r} de ${d}" /></span>
      <button class="mini-passo" data-ficha-passo="${t}:${p}:1" ${i}>+</button>
    </span>`,n=(p,r,d,u)=>`<span class="mini-pips" title="${u} ${r}/${d}">
      <span class="mini-rotulo">${u}</span>${d===0?`<span class="ficha-dica">sem ${u}</span>`:Array.from({length:Math.min(d,6)},(m,f)=>`<button class="mini-pip ${p} ${f<r?"aceso":""}"
            data-ficha-pip="${t}:${p}:${f}" ${i}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${s("pv",e.pv,e.pvMax,"PV")}${s("pm",e.pm,e.pmMax,"PM")}
    <span class="linha-pips">${n("pa",e.pa,e.paMax,"PA")}${n("par",e.par,e.parMax,"PR")}</span>
  </div>`}function ne(t,e){const a=Bo(t);return a.some(i=>i.tipo==="macro")?`<div class="talento-texto-macros">${a.map(i=>i.tipo==="texto"?g(i.texto):`<button class="macro-chip macro-${i.macro.tipo}"
          data-macro-executar="${e}:${i.indice}"
          title="Executar macro">${g(Go(i.macro))}</button>`).join("")}</div>`:""}function Wa(t,e){var a,i;return pa.get(t.id)??t.casas??{...Oa,nivel:e.nivel,atributo:((a=Ha(t.texto).find(s=>s.tipo==="teste"))==null?void 0:a.atributo)??Oa.atributo,danoFaces:((i=Ha(t.texto).find(s=>s.tipo==="dano"))==null?void 0:i.faces)??Oa.danoFaces}}function re(t,e,a){const i=a?"":"disabled";if(t.casas&&!ea.has(t.id)){const r=pt(t.casas);return`<div class="casas-resumo">
      <p class="casas-frase">${g(mt(t.nome,t.casas))}</p>
      <div class="casas-acoes">
        <button class="casas-usar" data-talento-usar="${t.id}">Usar · ${bt(t.casas.quando)} + ${r.custo} PM</button>
      </div>
    </div>`}if(!ea.has(t.id))return"";const s=Wa(t,e),n=pt(s),p=(r,d,u,m)=>`<label class="casa-campo">${d}<select data-casa="${t.id}:${r}" ${i}>${u.map(([f,b])=>`<option value="${f}" ${f===m?"selected":""}>${b}</option>`).join("")}</select></label>`;return`<div class="casas-talento">
    <div class="casas-linha-n">
      ${p("nivel","N do talento",Array.from({length:12},(r,d)=>[String(d+1),String(d+1)]),String(s.nivel))}
      <span>teto <b>${n.teto} PM</b> (${ft(s.nivel)})</span>
      <span>custo <b>${n.custo} PM</b></span>
      <span class="selo-teto ${n.dentroDoTeto?"ok":"acima"}">${n.dentroDoTeto?n.custo>n.teto?"✓ acima do teto só pelo ajuste PM":"✓ dentro do teto":"⚠ acima do teto — não salva"}</span>
    </div>
    <div class="casas-grade">
      ${p("quando","Quando",[["propria","própria · 1 PA"],["propria-2pa","própria · 2 PA"],["reacao","reação · 1 PR"]],s.quando)}
      ${p("alcance","alcance",[["curto","curto (até 6q)"],["medio","médio (até 12q)"],["longo","longo (até 18q)"]],s.alcance)}
      ${p("alvoTipo","alvos",[["si","em si"],["aliados","aliados"],["ameacas","ameaças"]],s.alvoTipo)}
      ${p("alvoNumero","número de alvos",[["1","1"],["2","2"],["3","3"],["4","4"]],String(s.alvoNumero))}
      ${p("atributo","testa",[["sem-teste","sem teste"],..._.map(r=>[r,r])],s.atributo)}
      ${p("danoFaces","se falhar",[["0","sem dano"],...et.map(r=>[String(r),`dano d${r}`])],String(s.danoFaces))}
      ${p("condicao","condição",[["sem","sem condição"],["leve","leve"],["media","média"],["grave","grave"],["personalizada","personalizada"]],s.condicao)}
      ${p("efeito","efeito",[["nenhum","sem efeito"],["vantagem","vantagem"],["desvantagem","desvantagem"]],s.efeito)}
      ${p("ajustePm","PM",Array.from({length:11},(r,d)=>{const u=d-5;return[String(u),u===0?"0 PM":`${u>0?"+":"−"}${Math.abs(u)} PM`]}),String(s.ajustePm))}
      ${p("duracao","duração",[["instantanea","instantânea"],["proximo-turno","início do próximo turno"],["sustentado","sustentado"]],s.duracao)}
      ${s.duracao==="sustentado"?p("sustentacaoPm","sustentar (PM/turno)",Array.from({length:6},(r,d)=>[String(d),`${d} PM`]),String(s.sustentacaoPm??0)):""}
    </div>
    ${s.condicao==="personalizada"?`<div class="casas-grade">
      <label class="casa-campo">Nome da condição<input
        data-casa-nome="${t.id}" maxlength="${G}"
        placeholder="ex.: Congelado" value="${g(s.condicaoNome)}" ${i} /></label>
      ${p("gravidade","gravidade (preço)",[["leve","leve"],["media","média"],["grave","grave"]],s.gravidade)}
    </div>`:""}
    <p class="casas-frase">${g(mt(t.nome,s))}</p>
    <p class="casas-conta">Conta aberta: dano ${n.dano} + condição ${n.condicao}
      + alcance ${n.alcance} + alvos extras ${n.alvos} + efeito ${n.efeito} ${n.ajuste>=0?"+":"−"} PM ${Math.abs(n.ajuste)} = <b>${n.custo} PM</b>
      · teto ${ft(s.nivel)}: ${n.teto} PM
      <span class="selo-teto ${n.dentroDoTeto?"ok":"acima"}">${n.dentroDoTeto?"✓ dentro do teto":"⚠ acima do teto"}</span></p>
    <div class="casas-acoes">
      <button class="balao-principal casas-usar" data-talento-usar="${t.id}"
        ${t.casas&&n.dentroDoTeto?"":"disabled"}>Usar · ${bt(s.quando)} + ${n.custo} PM</button>
      <button data-casas-pronto="${t.id}"
        ${a&&n.dentroDoTeto?"":"disabled"}>Pronto</button>
      ${t.casas?`<button data-casas-remover="${t.id}" ${i}>Remover macro</button>`:""}
    </div>
  </div>`}function ce(t,e){const a=e?"":"disabled",i=t.talentos.length>=Ba;return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${e&&!i?"":"disabled"}
      title="${i?`Limite de ${Ba} talentos`:"Acrescentar talento"}"
      aria-label="Acrescentar talento">+</button></div>`+t.talentos.map((s,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${s.id}" value="${g(s.nome)}"
        maxlength="${G}"
        placeholder="Nome do talento" ${a} />
      <span class="tal-tools">
        ${ea.has(s.id)?`<button class="iconbtn" data-casas-fechar="${s.id}"
          title="Colapsar macro" aria-label="Colapsar macro">⚙</button>`:`<button class="iconbtn" data-casas-abrir="${s.id}" ${a}
          title="${s.casas?"Ajustar macro":"Macro"}"
          aria-label="${s.casas?"Ajustar macro":"Macro"}">⚙</button>`}
        <button class="iconbtn" data-talento-mostrar="${s.id}"
          ${s.nome.trim()||s.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${s.id}" ${n===0||!e?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${s.id}" ${n===t.talentos.length-1||!e?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${s.id}" ${a} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${s.id}"
      maxlength="${$a}"
      placeholder="Texto editável do talento" ${a}>${g(s.texto)}</textarea>
    ${ne(s.texto,s.id)}
    ${re(s,t,e)}
  </div>`).join("")}function le(t,e){const a=e?"":"disabled",i=t.equipamentos.length>=Ga;return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${e&&!i?"":"disabled"}
      title="${i?`Limite de ${Ga} equipamentos`:"Acrescentar equipamento"}"
      aria-label="Acrescentar equipamento">+</button></div>`+t.equipamentos.map(s=>{const n=s.macro??{ataque:"sem",alcance:"curto",danoFaces:0,bloqueioFaces:0,bloqueiosGratuitos:0},p=(d,u,m,f)=>`<label class="casa-campo">${u}<select data-equip-macro="${s.id}:${d}" ${a}>${m.map(([b,M])=>`<option value="${b}" ${b===f?"selected":""}>${M}</option>`).join("")}</select></label>`,r=[["0","sem"],...et.map(d=>[String(d),`d${d}`])];return`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${s.id}" value="${g(s.nome)}"
      maxlength="${G}" ${a} />
    <button class="iconbtn" data-equip-excluir="${s.id}" ${a} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${s.id}"
    maxlength="${$a}"
    placeholder="Descrição do equipamento" ${a}>${g(s.descricao)}</textarea>
  <div class="casas-grade">
    ${p("ataque","ataque",[["sem","sem ataque"],..._.map(d=>[d,d])],n.ataque)}
    ${p("alcance","alcance",[["curto","curto (até 6q)"],["medio","médio (até 12q)"],["longo","longo (até 18q)"]],n.alcance)}
    ${p("danoFaces","dano",r,String(n.danoFaces))}
    ${p("bloqueioFaces","bloqueio",r,String(n.bloqueioFaces))}
    ${p("bloqueiosGratuitos","bloq. gratuitos",[["0","0"],["1","1/turno"],["2","2/turno"]],String(n.bloqueiosGratuitos))}
  </div>
  <div class="casas-acoes">
    ${n.ataque!=="sem"?`<button data-equip-usar="${s.id}:ataque" ${a}>⚔ Ataque · 1 PA</button>`:""}
    ${n.danoFaces?`<button data-equip-usar="${s.id}:dano" ${a}>💥 Dano d${n.danoFaces}</button>`:""}
    ${n.bloqueioFaces?`<button data-equip-usar="${s.id}:bloqueio" ${a}>🛡 Bloqueio d${n.bloqueioFaces}</button>`:""}
  </div>
  </div>`}).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+go.map(({categoria:s,condicao:n})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${s}</b><small>${n}</small></div>
    <select data-riqueza="${s}" ${a}>${xo.map(p=>`<option ${t.riquezas[s]===p?"selected":""}>${p}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${s}"
      ${e&&t.riquezas[s]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${s} (${t.riquezas[s]}) no popup"
      aria-label="Rolar Riqueza ${s}">🎲</button></div>`).join("")}function de(t,e){const a=e?"":"disabled",i=t.notas.length>=Va;return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${e&&!i?"":"disabled"}
      title="${i?`Limite de ${Va} notas`:"Acrescentar nota"}"
      aria-label="Acrescentar nota">+</button></div>`+(t.notas.length?t.notas.map((s,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${s.id}" value="${g(s.titulo)}"
        maxlength="${G}"
        placeholder="Título da nota" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${s.id}" ${n===0||!e?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${s.id}" ${n===t.notas.length-1||!e?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${s.id}" ${a} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${s.id}"
      maxlength="${$a}"
      placeholder="Texto da nota" ${a}>${g(s.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function ue(t,e){(!N||N.tokenId!==t.id)&&(N={tokenId:t.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=N,i=e.nivel+1,s=bo(e),n=2-a.pontosPv-a.pontosPm,p=n===0&&(!s||a.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${i}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${e.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${n} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${n<=0?"disabled":""}>PV + (${a.pontosPv})</button>
      <button data-subida-pm ${n<=0?"disabled":""}>PM + (${a.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${s?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${_.map(r=>`<button data-subida-atributo="${r}" class="${a.atributo===r?"sel":""}"
        ${e.atributos[r]>=4?"disabled":""}>${r} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      maxlength="${G}"
      value="${g(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      maxlength="${$a}"
      placeholder="Texto editável">${g(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${p?"":"disabled"}>Aplicar N ${i}</button></div>
  </div>`}function pe(t,e,a,i=[]){const s=la("ficha"),n=document.activeElement;if(!Qa&&n&&s.contains(n)&&["INPUT","TEXTAREA","SELECT"].includes(n.tagName))return;Qa=!1;const p=ga(t,e);z=no(z,a,p.map(b=>b.id));const r=z?t.get(z):void 0,d=p.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${p.map(b=>`<option value="${b.id}"
        ${b.id===z?"selected":""}>${g(b.name||"Token")}</option>`).join("")}
    </select>`:"";let u;if(!r)u=`<p class="vazio grande">Nenhum token acessível na cena.
      ${e.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const b=w(r);if(!b)u=se(r,e);else{const M=ra(r)??{...kt},h=Sa(r,M.donoId,e,b.tipo),E=ua==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${b.exaustao}</span>${b.vantagem?`<span class="chip chip-vantagem">⭐ Vantagem${h?' <button data-vantagem-remover aria-label="Remover vantagem">×</button>':""}</span>`:""}${b.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem${h?' <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>':""}</span>`:""}${(b.condicoes??[]).map($=>`<span class="chip chip-condicao" title="${g($.fonte)} · ${g(ro($.duracao))}">${g($.nome)}${h?` <button data-condicao-remover="${$.id}" aria-label="Remover condição">×</button>`:""}</span>`).join("")}</div></div>
          ${ce(b,h)}`:ua==="personagem"?(e.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${M.donoId?"":"selected"}>Mestre</option>
            ${i.filter($=>$.role!=="GM").map($=>`<option value="${$.id}" ${M.donoId===$.id?"selected":""}>${g($.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map($=>{const q=$==="ancestralidade"?Nt:$==="origem"?at:tt,O=b[$],C=qa===$||!q.includes(O),U=$==="ancestralidade"?"Ancestralidade":$==="origem"?"Origem":"Profissão";return Ca(`ficha-${$}`,U,q,C?"Personalizada…":O,C?O:"")+`<textarea class="ficha-campo rp" data-rp="${$}"
              maxlength="${$a}"
              placeholder="RP — como ${U.toLowerCase()} aparece no personagem"
              ${h?"":"disabled"}>${g(b.rp[$])}</textarea>`}).join(""):ua==="itens"?le(b,h):de(b,h);u=`
      <div class="ficha-cabecalho">
        ${ee(r,r.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${g(r.name||"")}"
            maxlength="${G}"
            ${h?"":"disabled"} aria-label="Nome" />
          <span class="sub">${g(b.ancestralidade)} · ${g(b.origem)} · ${g(b.profissao)}</span>
          <span class="sub">${b.tipo==="jogador"?"Jogador":`Ameaça · ${sa[b.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${b.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${h?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${b.xp}/10</span>
            <button data-xp-mais ${h?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${ie(r.id,M,h)}
      <div class="ficha-atributos">${_.map($=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${$}" ${h?"":"disabled"}
          title="Rolar ${$} (abre o popup de rolagem, padrão ${Lo})"
          aria-label="Rolar ${$} ${b.atributos[$]>0?"+":""}${b.atributos[$]} ">
        <span>${$} 🎲</span>
        <b>${b.atributos[$]>0?"+":""}${b.atributos[$]}</b>
        <small>CD ${Tt(b.atributos[$])}</small></button>`).join("")}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${b.exaustao>0?`−${b.exaustao} degrau${b.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${h?"":"disabled"}>−</button>
          <b>${b.exaustao}</b>
          <button data-exaustao-mais ${h?"":"disabled"}>+</button>
        </span></div>
      ${co(b)&&h?ue(r,b):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([$,q])=>`<button data-subguia="${$}" class="${ua===$?"on":""}">${q}</button>`).join("")}
      </div>
      ${E}`}}const m=`<div class="ficha">${d}${u}
    ${R&&r&&w(r)?`<div class="mensagem">${g(R)}</div>`:""}</div>`;if(m===ca)return;ca=m;const f=s.scrollTop;s.innerHTML=m,s.scrollTop=f,me(t,e)}function P(t=!1){ca="",t&&(Qa=!0),j()}function me(t,e){var $,q,O,C,U,W,nt;const a=la("ficha"),i=(o,l)=>a.querySelectorAll(o).forEach(c=>c.addEventListener("click",()=>l(c))),s=z?t.get(z):void 0;if(($=a.querySelector("#ficha-token"))==null||$.addEventListener("change",o=>{z=o.target.value,x=null,N=null,R="",P(!0)}),!s)return;const n=s.id,p=s,r=async(o,l="Só o dono do token ou o mestre edita esta ficha.")=>{const c=await Da(n,(v,A)=>v?o(v,A):null,e).catch(()=>({ok:!1,truncou:!1}));R=c.ok?c.truncou?"Texto longo demais: foi truncado no limite da ficha.":"":l,P()},d=async o=>{R=await Dt(n,o,e).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",P()};i("[data-criacao-tipo]",o=>{x&&(x.tipo=o.dataset.criacaoTipo,x.tipo==="jogador"&&(x.nivel=1),P())}),i("[data-criacao-categoria]",o=>{x&&(x.categoria=o.dataset.criacaoCategoria),P()}),i("[data-criacao-restrito]",o=>{x&&(x.atributoRestritoPersonalizado=o.dataset.criacaoRestrito),P()}),(q=a.querySelector("#criacao-nivel"))==null||q.addEventListener("change",o=>{x&&(x.nivel=Math.max(1,Math.min(12,Math.round(Number(o.target.value))||1))),P()}),a.querySelectorAll("[data-identidade]").forEach(o=>o.addEventListener("change",()=>{const l=o.dataset.identidade;if(l.startsWith("ficha-")){const c=l.slice(6);o.value!=="Personalizada…"?(qa=null,r(v=>({ficha:{...v,[c]:o.value}}))):(qa=c,Aa=l,P(!0));return}x&&(x[l]=o.value,o.value==="Personalizada…"&&(Aa=l),P(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(o=>{Aa===o.dataset.identidadeCustom&&(Aa=null,o.focus(),o.select()),o.addEventListener("input",()=>{const l=o.dataset.identidadeCustom;if(l.startsWith("ficha-")||!x)return;x[`${l}Custom`]=o.value;const c=a.querySelector("[data-criacao-avancar]");c&&(c.disabled=!Gt(x))}),o.addEventListener("change",()=>{const l=o.dataset.identidadeCustom;if(l.startsWith("ficha-")){const c=l.slice(6);o.value.trim()&&(qa=null,r(v=>({ficha:{...v,[c]:o.value.trim()}})));return}x&&(x[`${l}Custom`]=o.value)})}),(O=a.querySelector("#criacao-kit"))==null||O.addEventListener("change",o=>{x&&(x.kit=Number(o.target.value))}),i("[data-atributo-mais]",o=>{x&&(x.atributos[o.dataset.atributoMais]+=1),P()}),i("[data-atributo-menos]",o=>{x&&(x.atributos[o.dataset.atributoMenos]-=1),P()}),i("[data-evolucao-pv]",()=>{x&&(x.pontosPv+=1),P()}),i("[data-evolucao-pm]",()=>{x&&(x.pontosPm+=1),P()}),i("[data-evolucao-pv-menos]",()=>{x&&(x.pontosPv-=1),P()}),i("[data-evolucao-pm-menos]",()=>{x&&(x.pontosPm-=1),P()}),i("[data-evolucao-atributo]",o=>{x&&(x.atributosPares[o.dataset.evolucaoAtributo]+=1),P()}),i("[data-evolucao-refazer]",()=>{x&&(x.pontosPv=0,x.pontosPm=0,x.atributosPares={FOR:0,DES:0,INT:0,VON:0}),P()}),i("[data-criacao-voltar]",()=>{x&&(x.passo-=1),P()}),i("[data-criacao-avancar]",()=>{x&&(x.passo+=1),R="",P()}),i("[data-criacao-criar]",async()=>{if(!x)return;const o=x,l=Ht(o),c=La(o);if(c===void 0||!It(o.atributos,c)){R="Confira os atributos: 1 ponto de ancestralidade fora do restrito (redistribuição pode ir nele).",P();return}if(!vo(l,e.papel)){R="Só o mestre cria Ameaça ou ficha acima do N1.",P();return}let v=!1;const A=await Da(n,(y,S)=>{if(y)return null;v=l.tipo==="ameaca"&&!!S.donoId;const V=l.tipo==="ameaca"?null:S.donoId??(e.papel==="PLAYER"?e.id:null);return{ficha:ho(l),recursos:Lt(l,Vt(o),V)}},e).catch(()=>({ok:!1,truncou:!1}));R=A.ok?v?"Ameaça criada sem dono: só o mestre acessa a ficha dela.":"":"Não deu para criar: a ficha já existe ou sem permissão.",A.ok&&(x=null),P()}),i("[data-subguia]",o=>{ua=o.dataset.subguia,P()}),(C=a.querySelector("#ficha-dono"))==null||C.addEventListener("change",o=>{const l=o.target.value||null;r((c,v)=>({ficha:c,recursos:{...v,donoId:l}}))}),(U=a.querySelector("#ficha-nome"))==null||U.addEventListener("change",o=>{const l=o.target.value;r(c=>({ficha:c,nome:l}))}),i("[data-xp-mais]",()=>r(o=>({ficha:{...o,xp:o.xp+1}}))),i("[data-xp-menos]",()=>r(o=>({ficha:{...o,xp:Math.max(0,o.xp-1)}}))),i("[data-exaustao-mais]",()=>r(o=>({ficha:{...o,exaustao:o.exaustao+1}}))),i("[data-exaustao-menos]",()=>r(o=>({ficha:{...o,exaustao:Math.max(0,o.exaustao-1)}}))),i("[data-ficha-passo]",o=>{const[,l,c]=o.dataset.fichaPasso.split(":");d(v=>yo(v,l,Number(c)))}),i("[data-ficha-pip]",o=>{const[,l,c]=o.dataset.fichaPip.split(":");d(v=>qo(v,l,Number(c)))}),a.querySelectorAll("[data-ficha-valor]").forEach(o=>{let l=!1;const c=()=>{if(l)return;l=!0;const[,v]=o.dataset.fichaValor.split(":"),A=o.value;o.blur(),d(y=>Co(y,v,A)??y)};o.addEventListener("keydown",v=>{v.key==="Enter"&&(v.preventDefault(),c()),v.key==="Escape"&&(l=!0,o.blur(),P())}),o.addEventListener("blur",c)}),i("[data-talento-mostrar]",async o=>{var rt,ct;const l=o.dataset.talentoMostrar,v=(await Ot()).get(n),A=w(v),y=A==null?void 0:A.talentos.find(Xt=>Xt.id===l);if(!v||!A||!y)return;if(!Sa(v,Ta(v),e,A.tipo)){R="Você não acessa esta ficha.",P();return}const S=(rt=a.querySelector(`[data-talento-nome="${l}"]`))==null?void 0:rt.value,V=(ct=a.querySelector(`[data-talento-texto="${l}"]`))==null?void 0:ct.value,da=(S??y.nome).trim(),Ut=V??y.texto,Jt=da||"Talento";await T.broadcast.sendMessage(Q,{tipo:"talento-balao",tokenId:n,titulo:Jt,texto:Ut,registrarLog:!0,talentoId:l},{destination:"LOCAL"}).catch(()=>{})});const u=o=>r(l=>({ficha:{...l,talentos:o([...l.talentos])}}));i("[data-condicao-remover]",o=>r(l=>({ficha:{...l,condicoes:(l.condicoes??[]).filter(c=>c.id!==o.dataset.condicaoRemover)}}))),i("[data-casas-abrir]",o=>{ea.add(o.dataset.casasAbrir),P()}),i("[data-casas-fechar]",o=>{ea.delete(o.dataset.casasFechar),P()}),i("[data-casas-pronto]",o=>{const l=o.dataset.casasPronto,c=w(p),v=c==null?void 0:c.talentos.find(y=>y.id===l);if(!c||!v)return;const A=Wa(v,c);if(!vt(A)){R="Acima do teto pelo N: não salvou.",P();return}ea.delete(l),pa.delete(l),u(y=>y.map(S=>S.id===l?{...S,casas:A}:S))}),i("[data-casas-remover]",o=>{pa.delete(o.dataset.casasRemover),u(l=>l.map(c=>c.id===o.dataset.casasRemover?{...c,casas:void 0}:c))}),i("[data-talento-usar]",async o=>{o.disabled=!0,await T.broadcast.sendMessage(Q,{tipo:"talento-usar",tokenId:n,talentoId:o.dataset.talentoUsar},{destination:"LOCAL"}).catch(()=>{})});const m=(o,l,c)=>{const v=w(p),A=v==null?void 0:v.talentos.find(V=>V.id===o);if(!v||!A)return;const S={...Wa(A,v)};if(l==="nivel"?S.nivel=Number(c)||1:l==="danoFaces"?S.danoFaces=Number(c)||0:l==="ajustePm"?S.ajustePm=Math.max(-5,Math.min(5,Number(c)||0)):l==="alvoNumero"?S.alvoNumero=Math.max(1,Math.min(4,Number(c)||1)):l==="alvoTipo"?(S.alvoTipo=c,S.alvoTipo==="si"&&(S.alvoNumero=1)):l==="condicaoNome"?S.condicaoNome=c:S[l]=c,!vt(S)){pa.set(o,S),R="Acima do teto pelo N: não salvou.",P(!0);return}pa.set(o,S),u(V=>V.map(da=>da.id===o?{...da,casas:S}:da)),P(!0)};a.querySelectorAll("[data-casa]").forEach(o=>o.addEventListener("change",()=>{const[l,c]=o.dataset.casa.split(":");m(l,c,o.value)})),a.querySelectorAll("[data-casa-nome]").forEach(o=>o.addEventListener("change",()=>m(o.dataset.casaNome,"condicaoNome",o.value))),i("[data-talento-mais]",()=>{const o=B("talento");ea.add(o),u(l=>l.length>=Ba?l:[...l,{id:o,nome:"",texto:""}])}),i("[data-talento-excluir]",o=>u(l=>l.filter(c=>c.id!==o.dataset.talentoExcluir)));const f=(o,l)=>u(c=>{const v=c.findIndex(y=>y.id===o),A=v+l;return v<0||A<0||A>=c.length||([c[A],c[v]]=[c[v],c[A]]),c});i("[data-talento-cima]",o=>f(o.dataset.talentoCima,-1)),i("[data-talento-baixo]",o=>f(o.dataset.talentoBaixo,1)),i("[data-vantagem-remover]",()=>r(o=>({ficha:{...o,vantagem:!1}}))),i("[data-desvantagem-remover]",()=>r(o=>({ficha:{...o,desvantagem:!1}}))),i("[data-macro-executar]",async o=>{var S,V;o.disabled=!0;const[l,c]=o.dataset.macroExecutar.split(":"),v=((S=a.querySelector(`[data-talento-texto="${l}"]`))==null?void 0:S.value)??"",A=Ha(v),y=A[Number(c)];y&&await T.broadcast.sendMessage(Q,{tipo:"macro-executar",tokenId:n,macro:y,indice:Number(c),macros:A,talentoNome:((V=a.querySelector(`[data-talento-nome="${l}"]`))==null?void 0:V.value)??""},{destination:"LOCAL"}).catch(()=>{})});const b=o=>{var A,y;const l=a.querySelector(`[data-talento-mostrar="${o}"]`);if(!l)return;const c=((A=a.querySelector(`[data-talento-nome="${o}"]`))==null?void 0:A.value)??"",v=((y=a.querySelector(`[data-talento-texto="${o}"]`))==null?void 0:y.value)??"";l.disabled=!(c.trim()||v.trim())};a.querySelectorAll("[data-talento-nome]").forEach(o=>{o.addEventListener("input",()=>b(o.dataset.talentoNome)),o.addEventListener("change",()=>u(l=>l.map(c=>c.id===o.dataset.talentoNome?{...c,nome:o.value}:c)))}),a.querySelectorAll("[data-talento-texto]").forEach(o=>{o.addEventListener("input",()=>b(o.dataset.talentoTexto)),o.addEventListener("change",()=>u(l=>l.map(c=>c.id===o.dataset.talentoTexto?{...c,texto:o.value}:c)))}),a.querySelectorAll("[data-rp]").forEach(o=>o.addEventListener("change",()=>r(l=>({ficha:{...l,rp:{...l.rp,[o.dataset.rp]:o.value}}})))),i("[data-equip-mais]",()=>r(o=>({ficha:{...o,equipamentos:o.equipamentos.length>=Ga?o.equipamentos:[...o.equipamentos,{id:B("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),i("[data-equip-excluir]",o=>r(l=>({ficha:{...l,equipamentos:l.equipamentos.filter(c=>c.id!==o.dataset.equipExcluir)}}))),a.querySelectorAll("[data-equip-nome]").forEach(o=>o.addEventListener("change",()=>r(l=>({ficha:{...l,equipamentos:l.equipamentos.map(c=>c.id===o.dataset.equipNome?{...c,nome:o.value}:c)}})))),a.querySelectorAll("[data-equip-descricao]").forEach(o=>o.addEventListener("change",()=>r(l=>({ficha:{...l,equipamentos:l.equipamentos.map(c=>c.id===o.dataset.equipDescricao?{...c,descricao:o.value}:c)}})))),a.querySelectorAll("[data-equip-macro]").forEach(o=>o.addEventListener("change",()=>{const[l,c]=o.dataset.equipMacro.split(":");r(v=>({ficha:{...v,equipamentos:v.equipamentos.map(A=>{if(A.id!==l)return A;const y={ataque:"sem",alcance:"curto",danoFaces:0,bloqueioFaces:0,bloqueiosGratuitos:0,...A.macro};return c==="ataque"?y.ataque=o.value:c==="alcance"?y.alcance=o.value:c==="danoFaces"?y.danoFaces=Number(o.value)||0:c==="bloqueioFaces"?y.bloqueioFaces=Number(o.value)||0:c==="bloqueiosGratuitos"&&(y.bloqueiosGratuitos=Number(o.value)||0),{...A,macro:y}})}})).then(()=>P(!0))})),i("[data-equip-usar]",async o=>{o.disabled=!0;const[l,c]=o.dataset.equipUsar.split(":");await T.broadcast.sendMessage(Q,{tipo:"item-macro-usar",tokenId:n,equipId:l,acao:c},{destination:"LOCAL"}).catch(()=>{})}),a.querySelectorAll("[data-riqueza]").forEach(o=>o.addEventListener("change",()=>{r(l=>({ficha:{...l,riquezas:{...l.riquezas,[Number(o.dataset.riqueza)]:o.value}}})).then(()=>P(!0))}));const M=o=>r(l=>({ficha:{...l,notas:o([...l.notas])}}));i("[data-nota-mais]",()=>M(o=>o.length>=Va?o:[...o,{id:B("nota"),titulo:"",texto:""}])),i("[data-nota-excluir]",o=>M(l=>l.filter(c=>c.id!==o.dataset.notaExcluir)));const h=(o,l)=>M(c=>{const v=c.findIndex(y=>y.id===o),A=v+l;return v<0||A<0||A>=c.length||([c[A],c[v]]=[c[v],c[A]]),c});i("[data-nota-cima]",o=>h(o.dataset.notaCima,-1)),i("[data-nota-baixo]",o=>h(o.dataset.notaBaixo,1)),a.querySelectorAll("[data-nota-titulo]").forEach(o=>o.addEventListener("change",()=>M(l=>l.map(c=>c.id===o.dataset.notaTitulo?{...c,titulo:o.value}:c)))),a.querySelectorAll("[data-nota-texto]").forEach(o=>o.addEventListener("change",()=>M(l=>l.map(c=>c.id===o.dataset.notaTexto?{...c,texto:o.value}:c))));const E=(o,l={})=>{var v,A;const c=w(p);if(c){if(!Sa(p,Ta(p),e,c.tipo)){R="Você não acessa esta ficha.",P(!0);return}Bt(),T.broadcast.sendMessage(Q,{tipo:"abrir-popup-rolagem",tokenId:n,nome:p.name||"Token",atributo:o,atributos:c.atributos,tipoRolagem:l.tipoRolagem??"teste",dadoRiqueza:l.dadoRiqueza??0,categoriaRiqueza:l.categoriaRiqueza??"",riquezas:Object.entries(c.riquezas).filter(([,y])=>y!=="—").map(([y,S])=>`${y}:${S.slice(1)}`).join(","),pa:((v=ra(p))==null?void 0:v.pa)??0,par:((A=ra(p))==null?void 0:A.par)??0,soMestre:!p.visible||c.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};i("[data-atributo-rolar]",o=>E(o.dataset.atributoRolar)),i("[data-riqueza-rolar]",o=>{const l=Number(o.dataset.riquezaRolar),c=w(p),v=c==null?void 0:c.riquezas[l];E(null,{tipoRolagem:"riqueza",dadoRiqueza:v&&v!=="—"?Number(v.slice(1)):0,categoriaRiqueza:String(l)})}),i("[data-subida-pv]",()=>{N&&(N.pontosPv+=1),P()}),i("[data-subida-pm]",()=>{N&&(N.pontosPm+=1),P()}),i("[data-subida-pv-menos]",()=>{N&&(N.pontosPv-=1),P()}),i("[data-subida-pm-menos]",()=>{N&&(N.pontosPm-=1),P()}),i("[data-subida-atributo]",o=>{N&&(N.atributo=o.dataset.subidaAtributo),P()}),(W=a.querySelector("#subida-talento-nome"))==null||W.addEventListener("input",o=>{N&&(N.talentoNome=o.target.value)}),(nt=a.querySelector("#subida-talento-texto"))==null||nt.addEventListener("input",o=>{N&&(N.talentoTexto=o.target.value)}),i("[data-subida-depois]",()=>{N=null,P()}),i("[data-subida-aplicar]",async()=>{var c,v;if(!N)return;const o=N;o.talentoNome=((c=a.querySelector("#subida-talento-nome"))==null?void 0:c.value)??"",o.talentoTexto=((v=a.querySelector("#subida-talento-texto"))==null?void 0:v.value)??"";const l=await Da(n,(A,y)=>A?$o(A,y,o):null,e).catch(()=>({ok:!1,truncou:!1}));R=l.ok?"":"Subida recusada: confira pontos e atributo.",l.ok&&(N=null),P()})}function _t(){try{return window.localStorage}catch{return null}}function D(){return F===null&&(F=Yo(_t())),F}function ta(){const t=Qo(_t(),F??[]);return t||(L="Não deu para guardar no aparelho (armazenamento cheio ou bloqueado). Exporte o arquivo para não perder."),t}function I(){H="",j()}function be(t,e){const a=w(t);if(!a)return null;const i=ra(t)??{...kt};return Ia({id:B("biblioteca"),nome:t.name||"Token",ficha:a,recursos:{...i,donoId:a.tipo==="ameaca"?null:e.papel==="PLAYER"?e.id:i.donoId},imagem:Na(t)?t.image:null,grade:Na(t)?t.grid:null,escala:t.scale,rotacao:t.rotation})}function fe(t){return Ia({id:B("biblioteca"),nome:t.name||"Token",ficha:t.metadata[Ct],recursos:t.metadata[St],imagem:Na(t)?t.image:null,grade:Na(t)?t.grid:null,escala:t.scale,rotacao:t.rotation})}const Mt={url:"https://ilsanfer.github.io/Degraus-de-Dados/icon.png",mime:"image/png",width:200,height:200};function yt(t,e,a,i,s,n){const{grade:p,escala:r}=Xo(t,Mt),u=Wt(t.imagem??Mt,p).name(e).layer("CHARACTER").position(n).scale(r).rotation(t.rotacao).visible(s).build();return u.metadata[Ct]=Za({...a,tokenId:u.id}),u.metadata[St]=ot(i),u}function ve(t){return t.imagem?`<img class="retrato" src="${g(t.imagem.url)}" alt="" loading="lazy" decoding="async" />`:`<span class="retrato retrato-letra">${g(t.nome.slice(0,1).toUpperCase())}</span>`}function he(t){const e=t.ficha,a=t.recursos,i=(s,n,p,r,d)=>`
    <label class="bib-campo">${n}
      <input type="number" data-bib-editar="${s}" value="${p}"
        min="${r}" max="${d}" /></label>`;return`<div class="ficha-cartao bib-editor">
    <div class="linha-espaco"><strong>Editar guardada</strong>
      <span class="chip">${e.tipo==="jogador"?"Jogador":`Ameaça · ${sa[e.categoria??"comum"]}`}</span></div>
    <p class="ficha-dica">Editar a guardada não mexe nos tokens já em cena.
      Talentos, equipamentos e notas ficam como estão — ajuste-os
      invocando, editando na ficha e salvando de novo.</p>
    <label class="ficha-rotulo">Nome</label>
    <input class="ficha-campo" data-bib-editar="nome"
      maxlength="${G}" value="${g(t.nome)}" />
    <div class="bib-grade">
      ${i("nivel","N",e.nivel,1,12)}
      ${i("xp","XP",e.xp,0,999)}
      ${i("exaustao","Exaustão",e.exaustao,0,99)}
      ${_.map(s=>i(`atributo-${s}`,s,e.atributos[s],-1,4)).join("")}
    </div>
    ${["ancestralidade","origem","profissao"].map(s=>`
      <label class="ficha-rotulo">${s==="ancestralidade"?"Ancestralidade":s==="origem"?"Origem":"Profissão"}</label>
      <input class="ficha-campo" data-bib-editar="${s}"
        maxlength="${G}" value="${g(e[s])}" />`).join("")}
    <div class="bib-grade">
      ${i("pv","PV",a.pv,0,999)}${i("pvMax","PV máx.",a.pvMax,1,999)}
      ${i("pm","PM",a.pm,0,999)}${i("pmMax","PM máx.",a.pmMax,1,999)}
      ${i("pa","PA",a.pa,0,999)}${i("paMax","PA máx.",a.paMax,0,999)}
      ${i("par","PR",a.par,0,999)}${i("parMax","PR máx.",a.parMax,0,999)}
    </div>
    <div class="ficha-acoes">
      <button class="controle" data-bib-editar-cancelar>Cancelar</button>
      <button class="controle principal" data-bib-editar-salvar="${t.id}">Salvar guardada</button>
    </div>
  </div>`}function $e(t,e,a){const i=D(),s=_a(i,e,Ja,Xa),n=(a==null?void 0:a.length)===1?t.get(a[0]):void 0,p=!!n&&ga(t,e).some(u=>u.id===n.id)&&!!w(n),r=[["tudo","Tudo"],["jogadores","Jogadores"],["ameacas","Ameaças"],["chefes","Chefes"]],d=s.map(u=>{const m=u.ficha,f=u.recursos;return`<div class="bastidor-linha bib-linha">
      ${ve(u)}
      <span class="bastidor-textos">
        <span class="nome">${g(u.nome)}</span>
        <span class="sub">${m.tipo==="jogador"?"Jogador":`Ameaça · ${sa[m.categoria??"comum"]}`} · N ${m.nivel}
          · PV ${f.pv}/${f.pvMax} · PM ${f.pm}/${f.pmMax}
          · PA ${f.pa}/${f.paMax} · PR ${f.par}/${f.parMax}</span>
      </span>
      <span class="bib-acoes">
        <button class="controle principal" data-bib-invocar="${u.id}">Invocar</button>
        <button class="controle" data-bib-editar-abrir="${u.id}">Editar</button>
        ${ia===u.id?`<button class="controle bib-apagar" data-bib-apagar-confirmar="${u.id}">Apagar mesmo</button>
             <button class="controle" data-bib-apagar-cancelar>Não</button>`:`<button class="controle" data-bib-apagar="${u.id}">Apagar</button>`}
      </span>
    </div>${oa===u.id?he(u):""}`}).join("");return`
    <button class="controle principal bib-largo" data-bib-salvar-selecionado
      ${p?"":"disabled"}>
      Salvar ficha do token selecionado</button>
    ${p?"":`<p class="ficha-dica">Selecione um token com ficha
      na mesa para salvar aqui.</p>`}
    ${Y?`<div class="ficha-cartao">
      <p class="ficha-dica">Já existe “${g(Y.nome)}”
        na biblioteca. Substituir a guardada ou salvar nova cópia?</p>
      <div class="ficha-acoes">
        <button class="controle" data-bib-salvar-cancelar>Cancelar</button>
        <button class="controle" data-bib-salvar-copia>Nova cópia</button>
        <button class="controle principal" data-bib-salvar-substituir>Substituir</button>
      </div></div>`:""}
    <input class="ficha-campo" id="busca-biblioteca" placeholder="Buscar na biblioteca…"
      maxlength="${G}"
      value="${g(Ja)}" autocomplete="off" />
    <div class="subguias bib-filtros">${r.map(([u,m])=>`<button data-bib-filtro="${u}"
        class="${Xa===u?"on":""}">${m}</button>`).join("")}
    </div>
    <div class="bib-ferramentas">
      <button class="controle" data-bib-importar>Importar arquivo(s)</button>
      <button class="controle" data-bib-exportar>Exportar arquivo</button>
      <button class="controle" data-bib-owlbear-guardar>Guardar no Owlbear</button>
      <button class="controle" data-bib-owlbear-carregar>Carregar do Owlbear</button>
      <input type="file" id="bib-arquivos" accept=".json,application/json"
        multiple hidden />
    </div>
    <p class="ficha-dica">${s.length} de ${i.length} ficha(s)
      neste aparelho. Importe várias bibliotecas para montar um bestiário;
      invocar aparece como salvou${e.papel==="GM"?"; Ameaça surge invisível":""}.</p>
    ${L?`<div class="mensagem">${g(L)}</div>`:""}
    <div id="lista-biblioteca">${d||`<p class="vazio grande">Nenhuma ficha aqui ainda. Salve a do
        token selecionado, importe um arquivo ou carregue do Owlbear.</p>`}</div>`}function ge(t,e,a,i,s){var h;const n=la("bastidores"),p=`<div class="subguias bib-subguias">
    <button data-bastidor-subguia="tokens"
      class="${fa==="tokens"?"on":""}">Tokens</button>
    <button data-bastidor-subguia="biblioteca"
      class="${fa==="biblioteca"?"on":""}">Biblioteca</button>
  </div>`;if(fa==="biblioteca"){const E=`<div class="bastidores">${p}${$e(t,e,s)}</div>`;if(E===H)return;H=E;const $=document.activeElement,q=($==null?void 0:$.id)==="busca-biblioteca"?$.selectionStart:null,O=n.scrollTop;if(n.innerHTML=E,n.scrollTop=O,wa(n,t,e,i,s),q!==null){const C=n.querySelector("#busca-biblioteca");C==null||C.focus(),C==null||C.setSelectionRange(q,q)}return}const r=ga(t,e),d=new Map(i.map(E=>[E.id,E.name])),u=r.filter(E=>(E.name||"").toLowerCase().includes(ja.trim().toLowerCase())).map(E=>{const $=w(E),q=ra(E),O=Ao(a,E.id),C=Ta(E),U=e.papel!=="GM"?"":`<label class="bastidor-dono">Dono
            <select data-bastidor-dono="${E.id}"
              data-dono-atual="${g(C??"")}"
              aria-label="Dono de ${g(E.name||"Token")}">
              <option value="" ${C?"":"selected"}>Mestre</option>
              ${C&&!d.has(C)?`<option value="${g(C)}" selected>Jogador (fora da sala)</option>`:""}
              ${i.filter(W=>W.role!=="GM").map(W=>`<option value="${g(W.id)}" ${C===W.id?"selected":""}>${g(W.name)}</option>`).join("")}
            </select>
          </label>`;return`<div class="bastidor-linha">
        <button class="bastidor-abrir" data-bastidor-token="${E.id}">
        ${Zo(E,E.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${g(E.name||"Token")}</span>
          <span class="sub">${$?`${$.tipo==="jogador"?"Jogador":`Ameaça · ${sa[$.categoria??"comum"]}`} · N ${$.nivel}`:"Sem ficha"}
          ${O?` · ${Po(O.grupo)}`:""}
          ${e.papel==="GM"?"":C?` · dono: ${g(d.get(C)??"jogador")}`:" · dono: mestre"}
          ${E.visible?"":" · oculto"}</span>
          ${q?`<span class="sub">PV ${q.pv}/${q.pvMax} · PM ${q.pm}/${q.pmMax} · PA ${q.pa}/${q.paMax} · PR ${q.par}/${q.parMax}</span>`:""}
        </span>
        </button>
        ${$?"":`<button class="controle principal"
          data-bastidor-criar="${E.id}">Criar ficha</button>`}
        ${U}
      </div>`}).join(""),m=`<div class="bastidores">${p}
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      maxlength="${G}"
      value="${g(ja)}" autocomplete="off" />
    <p class="ficha-dica">${e.papel==="GM"?`${r.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${u||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(m===H)return;H=m;const f=document.activeElement,b=n.querySelector("#lista-bastidores");if(f&&n.contains(f)&&f.id==="busca-bastidores"&&b){b.innerHTML=u||'<p class="vazio grande">Nenhum token acessível.</p>',wa(n,t,e,i,s);return}const M=n.scrollTop;n.innerHTML=m,n.scrollTop=M,(h=n.querySelector("#busca-bastidores"))==null||h.addEventListener("input",E=>{ja=E.target.value,H="",j()}),wa(n,t,e,i,s)}function wa(t,e,a,i,s){t.querySelectorAll("[data-bastidor-subguia]").forEach(p=>p.addEventListener("click",()=>{fa=p.dataset.bastidorSubguia,L="",I()}));const n=p=>{z=p,x=null,N=null,R="",k="ficha",Ra(),ha=0,P()};t.querySelectorAll("[data-bastidor-token]").forEach(p=>p.addEventListener("click",()=>n(p.dataset.bastidorToken))),t.querySelectorAll("[data-bastidor-criar]").forEach(p=>p.addEventListener("click",()=>n(p.dataset.bastidorCriar))),fa==="biblioteca"&&xe(t,e,a,s),a.papel==="GM"&&t.querySelectorAll("[data-bastidor-dono]").forEach(p=>p.addEventListener("change",async()=>{const r=p.dataset.bastidorDono,d=p.value||null;if(!(d===null||d===p.dataset.donoAtual||i.some(m=>m.id===d&&m.role!=="GM"))){j();return}await Dt(r,m=>({...m,donoId:d}),a).catch(()=>!1),H="",j()}))}function xe(t,e,a,i){var p;const s=(r,d)=>t.querySelectorAll(r).forEach(u=>u.addEventListener("click",()=>d(u)));(p=t.querySelector("#busca-biblioteca"))==null||p.addEventListener("input",r=>{Ja=r.target.value,I()}),s("[data-bib-filtro]",r=>{Xa=r.dataset.bibFiltro,I()}),s("[data-bib-salvar-selecionado]",()=>{const r=(i==null?void 0:i.length)===1?e.get(i[0]):void 0;if(!r||!ga(e,a).some(m=>m.id===r.id))return;const d=be(r,a);if(!d)return;D().find(m=>Z(m,a)&&m.nome.trim().toLowerCase()===d.nome.trim().toLowerCase())?(Y=d,L=""):(F=xa(D(),d),ta()&&(L=`“${d.nome}” guardada na biblioteca.`)),I()}),s("[data-bib-salvar-substituir]",()=>{const r=Y;if(!r)return;const d=D().find(u=>Z(u,a)&&u.nome.trim().toLowerCase()===r.nome.trim().toLowerCase());F=xa(D(),r,d==null?void 0:d.id),Y=null,ta()&&(L=`“${r.nome}” substituída na biblioteca.`),I()}),s("[data-bib-salvar-copia]",()=>{const r=Y;r&&(F=xa(D(),r),Y=null,ta()&&(L=`Nova cópia de “${r.nome}” guardada.`),I())}),s("[data-bib-salvar-cancelar]",()=>{Y=null,I()}),s("[data-bib-invocar]",async r=>{const d=D().find(m=>m.id===r.dataset.bibInvocar);if(!d)return;const u=Jo(d,[...e.values()].map(m=>m.name||""),a);if(!u){L="Você só invoca as suas fichas de Jogador.",I();return}try{const[m,f]=await Promise.all([T.viewport.getWidth(),T.viewport.getHeight()]),b=await T.viewport.inverseTransformPoint({x:m/2,y:f/2}),M=await T.scene.grid.snapPosition(b).catch(()=>b),h=yt(d,u.nome,u.ficha,u.recursos,u.visivel,M);await T.scene.items.addItems([h]),await T.player.select([h.id],!0).catch(()=>{}),L=u.visivel?`“${u.nome}” invocada no centro da vista, como salvou.`:`“${u.nome}” invocada invisível, como salvou.`}catch{L="Não deu para invocar nesta cena."}I()}),s("[data-bib-editar-abrir]",r=>{oa=r.dataset.bibEditarAbrir,ia=null,I()}),s("[data-bib-editar-cancelar]",()=>{oa=null,I()}),s("[data-bib-editar-salvar]",r=>{const d=D().find(b=>b.id===r.dataset.bibEditarSalvar);if(!d||!Z(d,a))return;const u=b=>{var M;return((M=t.querySelector(`[data-bib-editar="${b}"]`))==null?void 0:M.value)??""},m=(b,M)=>{const h=Number(u(b));return Number.isFinite(h)?h:M},f=Ia({...d,nome:u("nome").trim()||d.nome,ficha:{...d.ficha,nivel:m("nivel",d.ficha.nivel),xp:m("xp",d.ficha.xp),exaustao:m("exaustao",d.ficha.exaustao),ancestralidade:u("ancestralidade"),origem:u("origem"),profissao:u("profissao"),atributos:Object.fromEntries(_.map(b=>[b,m(`atributo-${b}`,d.ficha.atributos[b])]))},recursos:{...d.recursos,pv:m("pv",d.recursos.pv),pvMax:m("pvMax",d.recursos.pvMax),pm:m("pm",d.recursos.pm),pmMax:m("pmMax",d.recursos.pmMax),pa:m("pa",d.recursos.pa),paMax:m("paMax",d.recursos.paMax),par:m("par",d.recursos.par),parMax:m("parMax",d.recursos.parMax),donoId:d.ficha.tipo==="ameaca"?null:a.papel==="PLAYER"?a.id:d.recursos.donoId}});f&&(F=xa(D(),f,d.id),oa=null,ta()&&(L=`“${f.nome}” atualizada na biblioteca.`),I())}),s("[data-bib-apagar]",r=>{ia=r.dataset.bibApagar,I()}),s("[data-bib-apagar-cancelar]",()=>{ia=null,I()}),s("[data-bib-apagar-confirmar]",r=>{const d=D().find(u=>u.id===r.dataset.bibApagarConfirmar);!d||!Z(d,a)||(F=D().filter(u=>u.id!==d.id),ia=null,oa===d.id&&(oa=null),ta()&&(L=`“${d.nome}” apagada da biblioteca.`),I())});const n=t.querySelector("#bib-arquivos");s("[data-bib-importar]",()=>n==null?void 0:n.click()),n==null||n.addEventListener("change",async()=>{const r=[...n.files??[]];if(!r.length)return;let d=0,u=0,m=0;for(const f of r){if(f.size>20*1024*1024){m+=1;continue}const b=Ft(await f.text()),M=b.filter(E=>Z(E,a));m+=b.length-M.length;const h=gt(D(),M);F=h.entradas,d+=h.adicionadas,u+=h.repetidas}ta()&&(L=`Importação: ${d} ficha(s) nova(s)`+(u?`, ${u} repetida(s)`:"")+(m?`, ${m} recusada(s)`:"")+"."),I()}),s("[data-bib-exportar]",()=>{const r=_a(D(),a,"","tudo"),d=new Blob([zt(r)],{type:"application/json"}),u=URL.createObjectURL(d),m=document.createElement("a");m.href=u,m.download="degraus-de-dados-biblioteca.json",m.click(),setTimeout(()=>URL.revokeObjectURL(u),1e3),L=`Arquivo exportado com ${r.length} ficha(s).`,I()}),s("[data-bib-owlbear-guardar]",async()=>{const r=_a(D(),a,"","tudo");if(!r.length){L="Biblioteca vazia: nada para guardar no Owlbear.",I();return}try{const d=r.map((u,m)=>yt(u,u.nome,u.ficha,u.recursos,!0,{x:m%5*300,y:Math.floor(m/5)*300}));await T.assets.uploadScenes([{name:"Biblioteca Degraus",grid:{dpi:150,style:{lineType:"SOLID",lineOpacity:.4,lineColor:"LIGHT",lineWidth:1},type:"SQUARE",measurement:"CHEBYSHEV",scale:"5ft"},fog:{filled:!1,style:{color:"#000"}},items:d}]),L=`Biblioteca guardada no Owlbear (${r.length} ficha(s)). Guardar de novo gera cena nova: apague a antiga no drive.`}catch{L="Não deu para guardar no Owlbear."}I()}),s("[data-bib-owlbear-carregar]",async()=>{try{const r=await T.assets.downloadScenes(!1,"Biblioteca Degraus");if(!r.length)L="Nenhuma cena escolhida.";else{const u=r[0].items.map(fe).filter(f=>!!f).filter(f=>Z(f,a)),m=gt(D(),u);F=m.entradas,ta()&&(L=`Do Owlbear: ${m.adicionadas} ficha(s) nova(s), ${m.repetidas} repetida(s).`)}}catch{L="Não deu para carregar do Owlbear."}I()})}function Ka(t,e,a,i){var u;const s=la("dados");if(t&&e){const m=ga(t,e).filter(h=>w(h)),f=lo(a,m.map(h=>h.id)),b=f?t.get(f):void 0,M=b?w(b):null;if(Ya=b&&M?{id:b.id,nome:b.name||"Token"}:null,b&&M){const h=ra(b),E={pa:(h==null?void 0:h.pa)??0,par:(h==null?void 0:h.par)??0},$=i?Eo(i,b.id,E):E.par>0?"par":E.pa>0?"pa":null,q={nome:b.name||"Token",valores:M.atributos,riquezasFicha:new Map(Object.entries(M.riquezas).filter(([,C])=>C!=="—").map(([C,U])=>[Number(C),Number(U.slice(1))])),custo:$?{recurso:$==="par"?"PR":"PA",saldo:E[$]}:null,soMestre:!b.visible||M.tipo==="ameaca",efeitoTeste:M.vantagem?"vantagem":M.desvantagem?"desvantagem":null},O=JSON.stringify([b.id,q.nome,q.valores,[...q.riquezasFicha],q.custo,q.soMestre,q.efeitoTeste]);if(X&&Ea===b.id){O!==ma&&(ma=O,X.atualizar(q));return}Ea=b.id,ma=O,na=`menu-dados:${b.id}`,s.innerHTML="",X=So(s,{tokenId:b.id,atributoDefinido:null,livre:!1,travado:!1,tipoInicial:"teste",areaInicial:"",danoModoInicial:null,macroContexto:"",categoriaRiquezaInicial:2,dadoRiquezaInicial:0,modificadorInicial:K,mostrarModificador:!0,selecaoInicial:J,cdInicial:0,confirmacaoRiqueza:null,confirmarRiquezaExterna:!0,envolverPopup:!1,...q},{onCancelar:()=>X==null?void 0:X.reiniciar(),onFechar:()=>{},onMudou:C=>{J=C.selecao,K=C.modificador,Pa()}}),X.desenhar();return}}if(Ya)return;X=null,Ea=null,ma="";const n=ht(J)===0,r=`<div class="guia-dados">
    <span class="seletor-dica">Rolagem avulsa — selecione um token com ficha para Teste/Dano/Riqueza</span>
    <span class="seletor-dados">${et.map(m=>{const f=J[m]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${m}"
          data-dado-guia="${m}"
          style="background:${Io[m]}"
          title="d${m}: clique adiciona, clique direito tira"
          aria-label="Adicionar um d${m} ao conjunto">${m}</button>
        ${f>0?`<span class="seletor-selo">${f}</span>
        <button class="seletor-tirar" data-dado-guia-tirar="${m}"
          aria-label="Tirar um d${m} do conjunto">−</button>`:""}
      </span>`}).join("")}</span>
    <span class="seletor-dica">clique adiciona · clique direito tira</span>
    <span class="dados-modificador">
      <button class="iconbtn" data-modificador="-1"
        aria-label="Diminuir o modificador">−</button>
      <span>modificador <strong>${K>0?"+":""}${K}</strong></span>
      <button class="iconbtn" data-modificador="1"
        aria-label="Aumentar o modificador">+</button>
    </span>
    <span class="seletor-previa">Conjunto:
      <strong>${Ro(J,K)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${n?"disabled":""}>🎲 Rolar</button>
  </div>`;if(r===na)return;na=r,s.innerHTML=r;const d=(m,f)=>{J=Do(J,m,f),Ka(),Pa()};s.querySelectorAll("[data-dado-guia]").forEach(m=>{const f=Number(m.dataset.dadoGuia);m.addEventListener("click",()=>d(f,1)),m.addEventListener("contextmenu",b=>{b.preventDefault(),d(f,-1)})}),s.querySelectorAll("[data-dado-guia-tirar]").forEach(m=>m.addEventListener("click",()=>d(Number(m.dataset.dadoGuiaTirar),-1))),s.querySelectorAll("[data-modificador]").forEach(m=>m.addEventListener("click",()=>{K=ko(K,Number(m.dataset.modificador)),Ka(),Pa()})),(u=s.querySelector("[data-dados-rolar]"))==null||u.addEventListener("click",()=>{ht(J)!==0&&T.broadcast.sendMessage(Q,{tipo:"abrir-popup-rolagem",tokenId:"",nome:Bt(),atributo:null,atributos:{},tipoRolagem:"comum",selecao:Object.entries(J).filter(([,m])=>m>0).map(([m,f])=>`${m}:${f}`).join(","),modificador:K,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})})}async function Ae(){const t=++Et,e=[ca,H,na],[a,i,s,n,p]=await Promise.all([To(),Ot(),te(),T.player.getSelection(),ae()]);if(t!==Et)return;const r=p.find(u=>u.id===s.id);r!=null&&r.name&&(Ma=r.name),k==="ficha"&&pe(i,s,n,p),k==="bastidores"&&ge(i,s,a,p,n),k==="dados"&&Ka(i,s,n,a),(e[0]!==ca||e[1]!==H||e[2]!==na||k!==Pt)&&(Pt=k,Pa())}let za=0,Fa=null;async function Pe(){var t,e;if(!(Rt(!1,(t=document.activeElement)==null?void 0:t.tagName)&&((e=document.activeElement)!=null&&e.classList.contains("mini-valor"))))try{await Promise.race([Fo("desenhos-painel",Ae),new Promise((a,i)=>setTimeout(()=>i(new Error("leitura demorou")),3e3))]),za=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),za<10&&Fa===null&&(za+=1,Fa=setTimeout(()=>{Fa=null,j()},600))}}const Ee=so(Pe,50);function j(t=!0){var e,a;Rt(!1,(e=document.activeElement)==null?void 0:e.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))||Ee(t)}let qt=!1;T.onReady(()=>{if(qt)return;qt=!0,Ko(),Wo(),jo();let t="";T.scene.onMetadataChange(s=>{const n=to(s,Yt,{incluirHistorico:!1});n!==t&&(t=n,j(!1))});let e="";T.scene.items.onChange(s=>{wo("eventos-itens");const n=zo("impressao-itens",()=>xt.impressao(s,Qt,{tokenFichaId:k==="ficha"?z:null}));n!==e&&(e=n,j(!1))});let a="";T.player.onChange(s=>{ba={id:s.id,papel:s.role};const n=oo(s);n!==a&&(a=n,j(!1))});let i="";T.party.onChange(s=>{ya=s.map(p=>({id:p.id,name:p.name,role:p.role}));const n=eo(s);n!==i&&(i=n,j(!1))}),T.scene.onReadyChange(s=>{s&&(xt.limpar(),x=null,N=null,R="",L="",oa=null,ia=null,Y=null,ca="",H="",na="",Ya=null,X=null,Ea=null,ma="",j())}),j()});
