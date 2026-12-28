import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as T,d as oa,c as Xt,b as Yt,Q as Qt,h as yt,a as Mt}from"./constantes-DU-wNjSJ.js";import{j as F,b as Wa,n as Wt,u as Kt,v as Zt,w as ao,x as to,y as oo,z as eo,c as so,A as io,p as La,B as no,M as G,R as ea,C as Y,D as Ct,E as ro,F as co,G as St,O as Ka,P as Za,K as ct,H as Oa,I as lo,J as uo,L as lt,N as dt,Q as Lt,S as po,T as Tt,U as Fa,V as ha,W as mo,X as bo,e as ut,f as pt,Y as Aa,Z as mt,d as fo,_ as vo,$ as ho,a0 as Ga,a1 as Va,a2 as $o,a3 as go,a4 as xo}from"./reconciliacao-Ddf7qoyp.js";import{n as at,_ as Rt,P as Nt,g as Ao,H as Po,r as Eo,y as yo,a1 as Mo,a2 as Co,a0 as So}from"./iniciativa-DS50Vjvc.js";import{m as Lo}from"./menu-rolagem-CwcvRee9.js";import{I as To,l as Ro,t as It,q as No,f as z,r as ra,d as Ta,n as qt,e as wa}from"./camada-Bk6eU3aC.js";import{C as Io,c as bt,d as kt,e as qo,p as ko,f as Oo,s as wo,h as Do}from"./rolador-CwivTJaM.js";import{e as zo,c as jo,m as Bo,a as Fo}from"./contadores-CSMbTEHT.js";import{i as Go,r as Vo,h as Ha}from"./macros-CYU75vpT.js";import{e as Ho}from"./texto-sentFWZL.js";function Ra(a){return a.type==="IMAGE"}const Ot="degraus-de-dados-biblioteca",wt="com.degraus-de-dados.recursos/biblioteca-v1",tt=1e3,Z=(a,e,t,s)=>{const i=Number(a);return Number.isFinite(i)?Math.max(t,Math.min(s,i)):e};function _o(a){if(!a||typeof a!="object")return null;const e=a;return typeof e.url!="string"||!/^https?:\/\//.test(e.url)?null:{url:e.url.slice(0,4e3),mime:typeof e.mime=="string"&&e.mime.startsWith("image/")?e.mime.slice(0,100):"image/png",width:Math.round(Z(e.width,200,1,2e4)),height:Math.round(Z(e.height,200,1,2e4))}}function Uo(a){var t,s;if(!a||typeof a!="object")return null;const e=a;return{dpi:Z(e.dpi,200,1,1e4),offset:{x:Z((t=e.offset)==null?void 0:t.x,0,-1e5,1e5),y:Z((s=e.offset)==null?void 0:s.y,0,-1e5,1e5)}}}function ka(a){var n,p;if(!a||typeof a!="object")return null;const e=a,t=Wt(e.ficha);if(!t)return null;const s=Kt(t);if(!s)return null;const i=at(e.recursos);return s.ficha.tipo==="ameaca"&&(i.donoId=null),{id:typeof e.id=="string"&&e.id?e.id.slice(0,200):F("biblioteca"),nome:(typeof e.nome=="string"?e.nome:"").trim().slice(0,200)||"Token",ficha:s.ficha,recursos:i,imagem:_o(e.imagem),grade:Uo(e.grade),escala:{x:Z((n=e.escala)==null?void 0:n.x,1,.01,100),y:Z((p=e.escala)==null?void 0:p.y,1,.01,100)},rotacao:Z(e.rotacao,0,-3600,3600)}}function Jo(a){const e=Array.isArray(a)?a:a&&typeof a=="object"&&Array.isArray(a.entradas)?a.entradas:[],t=[];for(const s of e.slice(0,tt)){const i=ka(s);i&&t.push(i)}return t}function Dt(a,e=new Date().toISOString()){return JSON.stringify({formato:Ot,versao:1,exportadoEm:e,entradas:a.map(t=>({id:t.id,nome:t.nome,ficha:Wa(t.ficha),recursos:t.recursos,imagem:t.imagem,grade:t.grade,escala:t.escala,rotacao:t.rotacao}))},null,2)}function zt(a){let e;try{e=JSON.parse(a)}catch{return[]}if(e&&typeof e=="object"&&!Array.isArray(e)){const t=e.formato;if(t!==void 0&&t!==Ot)return[]}return Jo(e)}const ft=a=>JSON.stringify([a.nome,Wa(a.ficha),a.recursos,a.imagem]);function vt(a,e){const t=[...a],s=new Set(t.map(ft)),i=new Set(t.map(r=>r.id));let n=0,p=0;for(const r of e){if(t.length>=tt)break;const m=ft(r);if(s.has(m)){p+=1;continue}const u=i.has(r.id)?{...r,id:F("biblioteca")}:r;t.push(u),i.add(u.id),s.add(m),n+=1}return{entradas:t,adicionadas:n,repetidas:p}}function K(a,e){return e.papel==="GM"?!0:a.ficha.tipo==="jogador"&&(a.recursos.donoId===null||a.recursos.donoId===e.id)}function _a(a,e,t,s){const i=t.trim().toLowerCase();return a.filter(n=>K(n,e)).filter(n=>s==="tudo"||s==="jogadores"&&n.ficha.tipo==="jogador"||s==="ameacas"&&n.ficha.tipo==="ameaca"||s==="chefes"&&n.ficha.tipo==="ameaca"&&n.ficha.categoria==="chefe").filter(n=>!i||n.nome.toLowerCase().includes(i)||n.ficha.ancestralidade.toLowerCase().includes(i)||n.ficha.origem.toLowerCase().includes(i)||n.ficha.profissao.toLowerCase().includes(i)).sort((n,p)=>n.nome.localeCompare(p.nome,"pt-BR"))}function ga(a,e,t){return t?a.map(s=>s.id===t?{...e,id:t}:s):a.length>=tt?a:[...a,e]}function Xo(a,e,t){if(!K(a,t))return null;const s=a.ficha.tipo==="ameaca";return{nome:e.some(n=>n.trim().toLowerCase()===a.nome.trim().toLowerCase())?Zt(a.nome,e):a.nome,visivel:!s,ficha:{...a.ficha,id:F("ficha"),tokenId:"",talentos:a.ficha.talentos.map(n=>({...n,id:F("talento")})),equipamentos:a.ficha.equipamentos.map(n=>({...n,id:F("equipamento")})),notas:a.ficha.notas.map(n=>({...n,id:F("nota")})),atributos:{...a.ficha.atributos},riquezas:{...a.ficha.riquezas},rp:{...a.ficha.rp}},recursos:at({...a.recursos,donoId:s?null:t.papel==="PLAYER"?t.id:a.recursos.donoId})}}function Yo(a,e){var m;const t=a.imagem??e,s=((m=a.grade)==null?void 0:m.dpi)??t.width,i=u=>{const c=Math.round(u*2)/2;return Math.max(.5,Math.abs(u-c)<=.1?c:Math.round(u))},n=i(t.width/s*a.escala.x),p=i(t.height/s*a.escala.y),r=t.width/n;return{grade:{dpi:r,offset:{x:t.width/2,y:t.height/2}},escala:{x:1,y:p*r/t.height}}}function Qo(a){if(!a)return[];try{const e=a.getItem(wt);return e?zt(e):[]}catch{return[]}}function Wo(a,e){if(!a)return!1;try{return a.setItem(wt,Dt(e)),!0}catch{return!1}}const ot=document.getElementById("app"),ht=so();document.body.classList.add("painel-plugin");const Na=new URLSearchParams(location.search);let w=["ficha","bastidores","dados"].includes(Na.get("guia"))?Na.get("guia"):"ficha",B=Na.get("token")||null;const jt=Na.get("instancia")||"",et=a=>{try{T.broadcast.sendMessage(oa,{tipo:a,instancia:jt},{destination:"LOCAL"}).catch(()=>{})}catch{}};et("painel-vivo");setInterval(()=>et("painel-vivo"),To);window.addEventListener("pagehide",()=>et("painel-fechou-nativo"));ot.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const la=a=>document.getElementById(`guia-${a}`);function st(){ot.querySelectorAll("[data-guia]").forEach(a=>{const e=a.dataset.guia===w;a.classList.toggle("ativa",e),a.setAttribute("aria-selected",String(e))}),["ficha","bastidores","dados"].forEach(a=>{la(a).hidden=a!==w})}ot.querySelectorAll("[data-guia]").forEach(a=>a.addEventListener("click",()=>{w!==a.dataset.guia&&(w=a.dataset.guia,st(),Ia=0,D())}));st();let Ia=0,$t=null,gt=null;function Pa(a=!1){requestAnimationFrame(()=>{const e=document.querySelector(".painel-shell");if(!e)return;const t=la(w),s=[e,t].map(p=>p?{height:p.style.height,flex:p.style.flex,overflowY:p.style.overflowY}:null),i=t.scrollTop;e.style.height="auto",t.style.height="auto",t.style.flex="0 0 auto",t.style.overflowY="visible";const n=Math.ceil(e.offsetHeight)+12;[e,t].forEach((p,r)=>{const m=s[r];p&&m&&(p.style.height=m.height,p.style.flex=m.flex,p.style.overflowY=m.overflowY)}),t.scrollTop=i,!(Math.abs(n-Ia)<=2&&w===$t)&&(Ia=n,$t=w,T.broadcast.sendMessage(oa,{tipo:"painel-altura",altura:n,guia:w,token:B,instancia:jt},{destination:"LOCAL"}).catch(()=>{}))})}let xt=0;const g=Ho;function Ko(a,e){var s;const t=a&&a.type==="IMAGE"?(s=a.image)==null?void 0:s.url:void 0;return t?`<img class="retrato" src="${g(t)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${g(e.slice(0,1).toUpperCase())}</span>`}let ua="jogo",q="";const ba=new Set,sa=new Map;let Da="",fa="tokens",j=null,Ua="",Ja="tudo",R="",ta=null,ia=null,X=null,U=wo(),W=0,na="",Xa=null,J=null,Ea=null,pa="",ya=null,Ma=null,ma=null;async function Zo(){if(Ma)return Ma;const e=(await T.party.getPlayers().catch(()=>[])).map(t=>({id:t.id,name:t.name,role:t.role}));return e.length&&(Ma=e),e}async function ae(){return ma||(ma=await No(),ma)}function Bt(){return ya||(T.player.getName().then(a=>{a&&(ya=a)}).catch(()=>{}),"Jogador")}let Ca=null,ca="",H="",Ya=!1,xa=null,x=null;const te=a=>({tokenId:a,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",atributoRestritoPersonalizado:null,origem:Ka[0],origemCustom:"",profissao:Za[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let L=null;const va=(a,e)=>a==="Personalizada…"?e.trim():a,Ft=a=>["ancestralidade","origem","profissao"].every(e=>va(a[e],a[`${e}Custom`])!=="")&&qa(a)!==void 0,qa=a=>bo(a.ancestralidade,a.atributoRestritoPersonalizado,a.ancestralidade==="Personalizada…");function $a(a,e){return[...a.values()].filter(t=>t.layer==="CHARACTER").filter(t=>{var s;return La(t,Ta(t),e,((s=z(t))==null?void 0:s.tipo)??null)}).sort((t,s)=>(t.name||"").localeCompare(s.name||"","pt-BR"))}function oe(a,e){var s;const t=a.type==="IMAGE"?(s=a.image)==null?void 0:s.url:void 0;return t?`<img class="ficha-token" src="${g(t)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${g(e.slice(0,1).toUpperCase())}</span>`}function Sa(a,e,t,s,i){return`<label class="ficha-rotulo">${e}</label>
  <select class="ficha-campo" data-identidade="${a}">
    ${[...t,"Personalizada…"].map(n=>`<option ${n===s?"selected":""}>${g(n)}</option>`).join("")}
  </select>
  ${s==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${a}"
        maxlength="${G}"
        placeholder="Escreva a sua opção" value="${g(i)}" />`:""}`}function ee(a,e){(!x||x.tokenId!==a.id)&&(x=te(a.id));const t=x;e.papel!=="GM"&&(t.tipo!=="jogador"||t.nivel!==1)&&(t.tipo="jogador",t.nivel=1,t.passo=Math.min(t.passo,4));const s=t.tipo==="ameaca"&&t.nivel>1?5:4,i=`<div class="criacao-passos">${Array.from({length:s},(f,b)=>`<i class="${b<t.passo?"on":""}"></i>`).join("")}</div>`;let n="";if(t.passo===1)n=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${g(a.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${t.tipo==="jogador"?"sel":""}">Jogador</button>
      ${e.papel==="GM"?`<button data-criacao-tipo="ameaca" class="${t.tipo==="ameaca"?"sel":""}">Ameaça</button>`:""}
    </div>
    ${e.papel!=="GM"?'<p class="ficha-dica">Ameaças são criadas pelo mestre.</p>':""}
    ${t.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(f=>`<button data-criacao-categoria="${f}"
        class="${t.categoria===f?"sel":""}">${ea[f]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${t.nivel}" />`:""}`;else if(t.passo===2)n=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${Sa("ancestralidade","Ancestralidade",St,t.ancestralidade,t.ancestralidadeCustom)}
    ${t.ancestralidade==="Personalizada…"?`
    <label class="ficha-rotulo">Atributo restrito dela</label>
    <div class="escolha-4">${Y.map(f=>`<button data-criacao-restrito="${f}"
        class="${t.atributoRestritoPersonalizado===f?"sel":""}">${f}</button>`).join("")}
    </div>
    <p class="ficha-dica">O restrito não recebe o ponto de ancestralidade
    na criação; só ponto de redistribuição. Ao evoluir, sem restrição.</p>`:""}
    ${Sa("origem","Origem",Ka,t.origem,t.origemCustom)}
    ${Sa("profissao","Profissão",Za,t.profissao,t.profissaoCustom)}
    ${t.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${ct.map((f,b)=>`<option value="${b}" ${t.kit===b?"selected":""}>${g(f.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(t.passo===3){const f=va(t.ancestralidade,t.ancestralidadeCustom),b=qa(t)??null,y=1-Oa(t.atributos);n=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">1 ponto de ancestralidade${b?`; ${b} é o restrito de ${g(f)} e não recebe esse ponto — nele só entra redistribuição`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${y}</strong></p>
    <div class="ficha-atributos">${Y.map(v=>`
      <div class="ficha-atributo"><span>${v}${v===b?" · restrito":""}</span>
      <b>${t.atributos[v]>0?"+":""}${t.atributos[v]}</b>
      <small>CD ${Ct(t.atributos[v])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${v}" ${lo(t.atributos,v)?"":"disabled"}>−</button>
        <button data-atributo-mais="${v}" ${uo(t.atributos,v,b)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(t.passo===4&&s===5){const b=lt(t)-t.pontosPv-t.pontosPm,y=dt(t.nivel),v=Oa(t.atributosPares);n=`<div class="ficha-pergunta">Evolução até o N ${t.nivel}</div>
    <p class="ficha-dica">${ea[t.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${b} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${b<=0?"disabled":""}>PV + (${t.pontosPv})</button>
        <button data-evolucao-pm ${b<=0?"disabled":""}>PM + (${t.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${t.pontosPv<=0?"disabled":""}>PV −</button>
        <button data-evolucao-pm-menos ${t.pontosPm<=0?"disabled":""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${y-v} restantes</span></div>
      <div class="escolha-4">${Y.map(A=>{const $=t.atributos[A]+t.atributosPares[A];return`<button data-evolucao-atributo="${A}"
          ${v>=y||$>=4?"disabled":""}>${A} + (${$>0?"+":""}${$})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const f=Vt(t),b=Lt(f,Gt(t),null);n=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${t.tipo==="jogador"?"Jogador":`Ameaça · ${ea[t.categoria]}`}
    · ${g(f.ancestralidade)} · ${g(f.origem)} · ${g(f.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${t.nivel}</b></div><div>PV<b>${b.pvMax}</b></div>
      <div>PM<b>${b.pmMax}</b></div><div>PA<b>${b.paMax}</b></div>
      <div>PR<b>${b.parMax}</b></div>
    </div>
    <p class="ficha-dica">${po(t.tipo,t.categoria,t.nivel)} espaços de talento editáveis
    ${t.tipo==="jogador"?`· kit: ${g(ct[t.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const p=Ft(t),r=qa(t),m=r!==void 0&&Tt(t.atributos,r),u=s<5||t.pontosPv+t.pontosPm===lt(t)&&Oa(t.atributosPares)===dt(t.nivel),c=t.passo===1?!0:t.passo===2?p:t.passo===3?m:u;return`${i}${n}
  ${q?`<div class="mensagem">${g(q)}</div>`:""}
  <div class="ficha-acoes">
    ${t.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${t.passo<s?`<button class="controle principal" data-criacao-avancar ${c?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${c?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Gt(a){return{pv:a.atributosPares.FOR+a.atributosPares.DES,pm:a.atributosPares.INT+a.atributosPares.VON}}function Vt(a){const e={...a.atributos};for(const t of Y)e[t]+=a.atributosPares[t];return{tipo:a.tipo,categoria:a.tipo==="ameaca"?a.categoria:null,nivel:a.tipo==="jogador"?1:a.nivel,ancestralidade:va(a.ancestralidade,a.ancestralidadeCustom),origem:va(a.origem,a.origemCustom),profissao:va(a.profissao,a.profissaoCustom),atributos:e,pontosPv:a.pontosPv,pontosPm:a.pontosPm,kit:a.tipo==="jogador"?a.kit:null}}function se(a,e,t){const s=t?"":"disabled",i=(p,r,m,u)=>`
    <span class="mini-recurso" title="${u} ${r}/${m}">
      <span class="mini-rotulo">${u}</span>
      <button class="mini-passo" data-ficha-passo="${a}:${p}:-1" ${s}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${p}"
        style="width:${Math.round(yo(r,m)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${a}:${p}"
          value="${r}/${m}" ${s} autocomplete="off" spellcheck="false"
          aria-label="${u} ${r} de ${m}" /></span>
      <button class="mini-passo" data-ficha-passo="${a}:${p}:1" ${s}>+</button>
    </span>`,n=(p,r,m,u)=>`<span class="mini-pips" title="${u} ${r}/${m}">
      <span class="mini-rotulo">${u}</span>${m===0?`<span class="ficha-dica">sem ${u}</span>`:Array.from({length:Math.min(m,6)},(c,f)=>`<button class="mini-pip ${p} ${f<r?"aceso":""}"
            data-ficha-pip="${a}:${p}:${f}" ${s}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${i("pv",e.pv,e.pvMax,"PV")}${i("pm",e.pm,e.pmMax,"PM")}
    <span class="linha-pips">${n("pa",e.pa,e.paMax,"PA")}${n("par",e.par,e.parMax,"PR")}</span>
  </div>`}function ie(a,e){const t=Go(a);return t.some(s=>s.tipo==="macro")?`<div class="talento-texto-macros">${t.map(s=>s.tipo==="texto"?g(s.texto):`<button class="macro-chip macro-${s.macro.tipo}"
          data-macro-executar="${e}:${s.indice}"
          title="Executar macro">${g(Vo(s.macro))}</button>`).join("")}</div>`:""}function ne(a,e,t){var m,u;const s=t?"":"disabled",i=sa.get(a.id)??a.casas;if(a.casas&&!ba.has(a.id)){const c=ut(a.casas);return`<div class="casas-resumo">
      <p class="casas-frase">${g(pt(a.nome,a.casas))}</p>
      <div class="casas-acoes">
        <button class="casas-usar" data-talento-usar="${a.id}">Usar · ${a.casas.quando==="reacao"?"1 PR":"1 PA"} + ${c.custo} PM</button>
        <button class="iconbtn" data-casas-abrir="${a.id}" ${s}
          title="Ajustar casas" aria-label="Ajustar casas">⚙</button>
      </div>
    </div>`}if(!i&&!ba.has(a.id))return`<div class="macro-menu"><button class="macro-mais"
      data-casas-abrir="${a.id}" ${s}>⚙ Casas</button></div>`;const n=i??{...Aa,nivel:e.nivel,atributo:((m=Ha(a.texto).find(c=>c.tipo==="teste"))==null?void 0:m.atributo)??Aa.atributo,danoFaces:((u=Ha(a.texto).find(c=>c.tipo==="dano"))==null?void 0:u.faces)??Aa.danoFaces},p=ut(n),r=(c,f,b,y)=>`<label class="casa-campo">${f}<select data-casa="${a.id}:${c}" ${s}>${b.map(([v,A])=>`<option value="${v}" ${v===y?"selected":""}>${A}</option>`).join("")}</select></label>`;return`<div class="casas-talento">
    <div class="casas-linha-n">
      ${r("nivel","N do talento",Array.from({length:12},(c,f)=>[String(f+1),String(f+1)]),String(n.nivel))}
      <span>teto <b>${p.teto} PM</b> (${mt(n.nivel)})</span>
      <span>custo <b>${p.custo} PM</b></span>
      <span class="selo-teto ${p.dentroDoTeto?"ok":"acima"}">${p.dentroDoTeto?"✓ dentro do teto":"⚠ acima do teto — não salva"}</span>
    </div>
    <div class="casas-grade">
      ${r("quando","Quando",[["propria","própria · 1 PA"],["reacao","reação · 1 PR"]],n.quando)}
      ${r("alcance","alcance",[["curto","curto (até 6q)"],["medio","médio"],["longo","longo"]],n.alcance)}
      ${r("alvos","alvos",[["si","em si"],["aliado","aliado"],["1","1"],["2","2"],["3","3"],["4","4"]],String(n.alvos))}
      ${r("atributo","testa",Y.map(c=>[c,c]),n.atributo)}
      ${r("danoFaces","se falhar",[["0","sem dano"],...kt.map(c=>[String(c),`dano d${c}`])],String(n.danoFaces))}
      ${r("condicao","condição",[["sem","sem condição"],["leve","leve"],["media","média"],["grave","grave"],["personalizada","personalizada"]],n.condicao)}
      ${r("duracao","duração",[["instantanea","instantânea"],["proximo-turno","início do próximo turno"],["sustentado","sustentado"],["manual","manual"]],n.duracao)}
    </div>
    ${n.condicao==="personalizada"?`<div class="casas-grade">
      <label class="casa-campo">Nome da condição<input
        data-casa-nome="${a.id}" maxlength="${G}"
        placeholder="ex.: Congelado" value="${g(n.condicaoNome)}" ${s} /></label>
      ${r("gravidade","gravidade (preço)",[["leve","leve"],["media","média"],["grave","grave"]],n.gravidade)}
    </div>`:""}
    <p class="casas-frase">${g(pt(a.nome,n))}</p>
    <p class="casas-conta">Conta aberta: dano ${p.dano} + condição ${p.condicao}
      + alcance ${p.alcance} + alvos extras ${p.alvos} = <b>${p.custo} PM</b>
      · teto ${mt(n.nivel)}: ${p.teto} PM
      <span class="selo-teto ${p.dentroDoTeto?"ok":"acima"}">${p.dentroDoTeto?"✓ dentro do teto":"⚠ acima do teto"}</span></p>
    <div class="casas-acoes">
      <button class="balao-principal casas-usar" data-talento-usar="${a.id}"
        ${a.casas&&p.dentroDoTeto?"":"disabled"}>Usar · ${n.quando==="reacao"?"1 PR":"1 PA"} + ${p.custo} PM</button>
      <button data-casas-pronto="${a.id}"
        ${a.casas&&p.dentroDoTeto?"":"disabled"}>Pronto</button>
      ${a.casas?`<button data-casas-remover="${a.id}" ${s}>Remover casas</button>`:""}
    </div>
  </div>`}function re(a,e){const t=e?"":"disabled",s=a.talentos.length>=Fa;return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${e&&!s?"":"disabled"}
      title="${s?`Limite de ${Fa} talentos`:"Acrescentar talento"}"
      aria-label="Acrescentar talento">+</button></div>`+a.talentos.map((i,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${i.id}" value="${g(i.nome)}"
        maxlength="${G}"
        placeholder="Nome do talento" ${t} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${i.id}"
          ${i.nome.trim()||i.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${i.id}" ${n===0||!e?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${i.id}" ${n===a.talentos.length-1||!e?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${i.id}" ${t} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${i.id}"
      maxlength="${ha}"
      placeholder="Texto editável do talento" ${t}>${g(i.texto)}</textarea>
    ${ie(i.texto,i.id)}
    ${ne(i,a,e)}
  </div>`).join("")}function ce(a,e){const t=e?"":"disabled",s=a.equipamentos.length>=Ga;return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${e&&!s?"":"disabled"}
      title="${s?`Limite de ${Ga} equipamentos`:"Acrescentar equipamento"}"
      aria-label="Acrescentar equipamento">+</button></div>`+a.equipamentos.map(i=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${i.id}" value="${g(i.nome)}"
      maxlength="${G}" ${t} />
    <button class="iconbtn" data-equip-excluir="${i.id}" ${t} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${i.id}"
    maxlength="${ha}"
    placeholder="Descrição do equipamento" ${t}>${g(i.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+go.map(({categoria:i,condicao:n})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${i}</b><small>${n}</small></div>
    <select data-riqueza="${i}" ${t}>${xo.map(p=>`<option ${a.riquezas[i]===p?"selected":""}>${p}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${i}"
      ${e&&a.riquezas[i]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${i} (${a.riquezas[i]}) no popup"
      aria-label="Rolar Riqueza ${i}">🎲</button></div>`).join("")}function le(a,e){const t=e?"":"disabled",s=a.notas.length>=Va;return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${e&&!s?"":"disabled"}
      title="${s?`Limite de ${Va} notas`:"Acrescentar nota"}"
      aria-label="Acrescentar nota">+</button></div>`+(a.notas.length?a.notas.map((i,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${i.id}" value="${g(i.titulo)}"
        maxlength="${G}"
        placeholder="Título da nota" ${t} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${i.id}" ${n===0||!e?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${i.id}" ${n===a.notas.length-1||!e?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${i.id}" ${t} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${i.id}"
      maxlength="${ha}"
      placeholder="Texto da nota" ${t}>${g(i.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function de(a,e){(!L||L.tokenId!==a.id)&&(L={tokenId:a.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const t=L,s=e.nivel+1,i=mo(e),n=2-t.pontosPv-t.pontosPm,p=n===0&&(!i||t.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${s}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${e.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${n} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${n<=0?"disabled":""}>PV + (${t.pontosPv})</button>
      <button data-subida-pm ${n<=0?"disabled":""}>PM + (${t.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${t.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${t.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${i?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${Y.map(r=>`<button data-subida-atributo="${r}" class="${t.atributo===r?"sel":""}"
        ${e.atributos[r]>=4?"disabled":""}>${r} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      maxlength="${G}"
      value="${g(t.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      maxlength="${ha}"
      placeholder="Texto editável">${g(t.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${p?"":"disabled"}>Aplicar N ${s}</button></div>
  </div>`}function ue(a,e,t,s=[]){const i=la("ficha"),n=document.activeElement;if(!Ya&&n&&i.contains(n)&&["INPUT","TEXTAREA","SELECT"].includes(n.tagName))return;Ya=!1;const p=$a(a,e);B=io(B,t,p.map(b=>b.id));const r=B?a.get(B):void 0,m=p.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${p.map(b=>`<option value="${b.id}"
        ${b.id===B?"selected":""}>${g(b.name||"Token")}</option>`).join("")}
    </select>`:"";let u;if(!r)u=`<p class="vazio grande">Nenhum token acessível na cena.
      ${e.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const b=z(r);if(!b)u=ee(r,e);else{const y=ra(r)??{...Nt},v=La(r,y.donoId,e,b.tipo),A=ua==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${b.exaustao}</span>${b.vantagem?`<span class="chip chip-vantagem">⭐ Vantagem${v?' <button data-vantagem-remover aria-label="Remover vantagem">×</button>':""}</span>`:""}${b.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem${v?' <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>':""}</span>`:""}${(b.condicoes??[]).map($=>`<span class="chip chip-condicao" title="${g($.fonte)} · ${g(no($.duracao))}">${g($.nome)}${v?` <button data-condicao-remover="${$.id}" aria-label="Remover condição">×</button>`:""}</span>`).join("")}</div></div>
          ${re(b,v)}`:ua==="personagem"?(e.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${y.donoId?"":"selected"}>Mestre</option>
            ${s.filter($=>$.role!=="GM").map($=>`<option value="${$.id}" ${y.donoId===$.id?"selected":""}>${g($.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map($=>{const M=$==="ancestralidade"?St:$==="origem"?Ka:Za,k=b[$],C=Ca===$||!M.includes(k),_=$==="ancestralidade"?"Ancestralidade":$==="origem"?"Origem":"Profissão";return Sa(`ficha-${$}`,_,M,C?"Personalizada…":k,C?k:"")+`<textarea class="ficha-campo rp" data-rp="${$}"
              maxlength="${ha}"
              placeholder="RP — como ${_.toLowerCase()} aparece no personagem"
              ${v?"":"disabled"}>${g(b.rp[$])}</textarea>`}).join(""):ua==="itens"?ce(b,v):le(b,v);u=`
      <div class="ficha-cabecalho">
        ${oe(r,r.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${g(r.name||"")}"
            maxlength="${G}"
            ${v?"":"disabled"} aria-label="Nome" />
          <span class="sub">${g(b.ancestralidade)} · ${g(b.origem)} · ${g(b.profissao)}</span>
          <span class="sub">${b.tipo==="jogador"?"Jogador":`Ameaça · ${ea[b.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${b.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${v?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${b.xp}/10</span>
            <button data-xp-mais ${v?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${se(r.id,y,v)}
      <div class="ficha-atributos">${Y.map($=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${$}" ${v?"":"disabled"}
          title="Rolar ${$} (abre o popup de rolagem, padrão ${Io})"
          aria-label="Rolar ${$} ${b.atributos[$]>0?"+":""}${b.atributos[$]} ">
        <span>${$} 🎲</span>
        <b>${b.atributos[$]>0?"+":""}${b.atributos[$]}</b>
        <small>CD ${Ct(b.atributos[$])}</small></button>`).join("")}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${b.exaustao>0?`−${b.exaustao} degrau${b.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${v?"":"disabled"}>−</button>
          <b>${b.exaustao}</b>
          <button data-exaustao-mais ${v?"":"disabled"}>+</button>
        </span></div>
      ${ro(b)&&v?de(r,b):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([$,M])=>`<button data-subguia="${$}" class="${ua===$?"on":""}">${M}</button>`).join("")}
      </div>
      ${A}`}}const c=`<div class="ficha">${m}${u}
    ${q&&r&&z(r)?`<div class="mensagem">${g(q)}</div>`:""}</div>`;if(c===ca)return;ca=c;const f=i.scrollTop;i.innerHTML=c,i.scrollTop=f,pe(a,e)}function P(a=!1){ca="",a&&(Ya=!0),D()}function pe(a,e){var $,M,k,C,_,Q,it;const t=la("ficha"),s=(o,d)=>t.querySelectorAll(o).forEach(l=>l.addEventListener("click",()=>d(l))),i=B?a.get(B):void 0;if(($=t.querySelector("#ficha-token"))==null||$.addEventListener("change",o=>{B=o.target.value,x=null,L=null,q="",P(!0)}),!i)return;const n=i.id,p=i,r=async(o,d="Só o dono do token ou o mestre edita esta ficha.")=>{const l=await wa(n,(h,E)=>h?o(h,E):null,e).catch(()=>({ok:!1,truncou:!1}));q=l.ok?l.truncou?"Texto longo demais: foi truncado no limite da ficha.":"":d,P()},m=async o=>{q=await qt(n,o,e).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",P()};s("[data-criacao-tipo]",o=>{x&&(x.tipo=o.dataset.criacaoTipo,x.tipo==="jogador"&&(x.nivel=1),P())}),s("[data-criacao-categoria]",o=>{x&&(x.categoria=o.dataset.criacaoCategoria),P()}),s("[data-criacao-restrito]",o=>{x&&(x.atributoRestritoPersonalizado=o.dataset.criacaoRestrito),P()}),(M=t.querySelector("#criacao-nivel"))==null||M.addEventListener("change",o=>{x&&(x.nivel=Math.max(1,Math.min(12,Math.round(Number(o.target.value))||1))),P()}),t.querySelectorAll("[data-identidade]").forEach(o=>o.addEventListener("change",()=>{const d=o.dataset.identidade;if(d.startsWith("ficha-")){const l=d.slice(6);o.value!=="Personalizada…"?(Ca=null,r(h=>({ficha:{...h,[l]:o.value}}))):(Ca=l,xa=d,P(!0));return}x&&(x[d]=o.value,o.value==="Personalizada…"&&(xa=d),P(!0))})),t.querySelectorAll("[data-identidade-custom]").forEach(o=>{xa===o.dataset.identidadeCustom&&(xa=null,o.focus(),o.select()),o.addEventListener("input",()=>{const d=o.dataset.identidadeCustom;if(d.startsWith("ficha-")||!x)return;x[`${d}Custom`]=o.value;const l=t.querySelector("[data-criacao-avancar]");l&&(l.disabled=!Ft(x))}),o.addEventListener("change",()=>{const d=o.dataset.identidadeCustom;if(d.startsWith("ficha-")){const l=d.slice(6);o.value.trim()&&(Ca=null,r(h=>({ficha:{...h,[l]:o.value.trim()}})));return}x&&(x[`${d}Custom`]=o.value)})}),(k=t.querySelector("#criacao-kit"))==null||k.addEventListener("change",o=>{x&&(x.kit=Number(o.target.value))}),s("[data-atributo-mais]",o=>{x&&(x.atributos[o.dataset.atributoMais]+=1),P()}),s("[data-atributo-menos]",o=>{x&&(x.atributos[o.dataset.atributoMenos]-=1),P()}),s("[data-evolucao-pv]",()=>{x&&(x.pontosPv+=1),P()}),s("[data-evolucao-pm]",()=>{x&&(x.pontosPm+=1),P()}),s("[data-evolucao-pv-menos]",()=>{x&&(x.pontosPv-=1),P()}),s("[data-evolucao-pm-menos]",()=>{x&&(x.pontosPm-=1),P()}),s("[data-evolucao-atributo]",o=>{x&&(x.atributosPares[o.dataset.evolucaoAtributo]+=1),P()}),s("[data-evolucao-refazer]",()=>{x&&(x.pontosPv=0,x.pontosPm=0,x.atributosPares={FOR:0,DES:0,INT:0,VON:0}),P()}),s("[data-criacao-voltar]",()=>{x&&(x.passo-=1),P()}),s("[data-criacao-avancar]",()=>{x&&(x.passo+=1),q="",P()}),s("[data-criacao-criar]",async()=>{if(!x)return;const o=x,d=Vt(o),l=qa(o);if(l===void 0||!Tt(o.atributos,l)){q="Confira os atributos: 1 ponto de ancestralidade fora do restrito (redistribuição pode ir nele).",P();return}if(!vo(d,e.papel)){q="Só o mestre cria Ameaça ou ficha acima do N1.",P();return}let h=!1;const E=await wa(n,(S,I)=>{if(S)return null;h=d.tipo==="ameaca"&&!!I.donoId;const V=d.tipo==="ameaca"?null:I.donoId??(e.papel==="PLAYER"?e.id:null);return{ficha:ho(d),recursos:Lt(d,Gt(o),V)}},e).catch(()=>({ok:!1,truncou:!1}));q=E.ok?h?"Ameaça criada sem dono: só o mestre acessa a ficha dela.":"":"Não deu para criar: a ficha já existe ou sem permissão.",E.ok&&(x=null),P()}),s("[data-subguia]",o=>{ua=o.dataset.subguia,P()}),(C=t.querySelector("#ficha-dono"))==null||C.addEventListener("change",o=>{const d=o.target.value||null;r((l,h)=>({ficha:l,recursos:{...h,donoId:d}}))}),(_=t.querySelector("#ficha-nome"))==null||_.addEventListener("change",o=>{const d=o.target.value;r(l=>({ficha:l,nome:d}))}),s("[data-xp-mais]",()=>r(o=>({ficha:{...o,xp:o.xp+1}}))),s("[data-xp-menos]",()=>r(o=>({ficha:{...o,xp:Math.max(0,o.xp-1)}}))),s("[data-exaustao-mais]",()=>r(o=>({ficha:{...o,exaustao:o.exaustao+1}}))),s("[data-exaustao-menos]",()=>r(o=>({ficha:{...o,exaustao:Math.max(0,o.exaustao-1)}}))),s("[data-ficha-passo]",o=>{const[,d,l]=o.dataset.fichaPasso.split(":");m(h=>Mo(h,d,Number(l)))}),s("[data-ficha-pip]",o=>{const[,d,l]=o.dataset.fichaPip.split(":");m(h=>Co(h,d,Number(l)))}),t.querySelectorAll("[data-ficha-valor]").forEach(o=>{let d=!1;const l=()=>{if(d)return;d=!0;const[,h]=o.dataset.fichaValor.split(":"),E=o.value;o.blur(),m(S=>So(S,h,E)??S)};o.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),l()),h.key==="Escape"&&(d=!0,o.blur(),P())}),o.addEventListener("blur",l)}),s("[data-talento-mostrar]",async o=>{var nt,rt;const d=o.dataset.talentoMostrar,h=(await It()).get(n),E=z(h),S=E==null?void 0:E.talentos.find(Jt=>Jt.id===d);if(!h||!E||!S)return;if(!La(h,Ta(h),e,E.tipo)){q="Você não acessa esta ficha.",P();return}const I=(nt=t.querySelector(`[data-talento-nome="${d}"]`))==null?void 0:nt.value,V=(rt=t.querySelector(`[data-talento-texto="${d}"]`))==null?void 0:rt.value,da=(I??S.nome).trim(),_t=V??S.texto,Ut=da||"Talento";await T.broadcast.sendMessage(oa,{tipo:"talento-balao",tokenId:n,titulo:Ut,texto:_t,registrarLog:!0,talentoId:d},{destination:"LOCAL"}).catch(()=>{})});const u=o=>r(d=>({ficha:{...d,talentos:o([...d.talentos])}}));s("[data-condicao-remover]",o=>r(d=>({ficha:{...d,condicoes:(d.condicoes??[]).filter(l=>l.id!==o.dataset.condicaoRemover)}}))),s("[data-casas-abrir]",o=>{ba.add(o.dataset.casasAbrir),P()}),s("[data-casas-pronto]",o=>{ba.delete(o.dataset.casasPronto),sa.delete(o.dataset.casasPronto),P()}),s("[data-casas-remover]",o=>{sa.delete(o.dataset.casasRemover),u(d=>d.map(l=>l.id===o.dataset.casasRemover?{...l,casas:void 0}:l))}),s("[data-talento-usar]",async o=>{o.disabled=!0,await T.broadcast.sendMessage(oa,{tipo:"talento-usar",tokenId:n,talentoId:o.dataset.talentoUsar},{destination:"LOCAL"}).catch(()=>{})});const c=(o,d,l)=>{const h=z(p),E=h==null?void 0:h.talentos.find(V=>V.id===o);if(!h||!E)return;const I={...sa.get(o)??E.casas??{...Aa,nivel:h.nivel}};if(d==="nivel"?I.nivel=Number(l)||1:d==="danoFaces"?I.danoFaces=Number(l)||0:d==="alvos"?I.alvos=l==="si"||l==="aliado"?l:Number(l):d==="condicaoNome"?I.condicaoNome=l:I[d]=l,!fo(I)){sa.set(o,I),q="Acima do teto pelo N: não salvou.",P();return}sa.delete(o),u(V=>V.map(da=>da.id===o?{...da,casas:I}:da))};t.querySelectorAll("[data-casa]").forEach(o=>o.addEventListener("change",()=>{const[d,l]=o.dataset.casa.split(":");c(d,l,o.value)})),t.querySelectorAll("[data-casa-nome]").forEach(o=>o.addEventListener("change",()=>c(o.dataset.casaNome,"condicaoNome",o.value))),s("[data-talento-mais]",()=>{const o=F("talento");ba.add(o),u(d=>d.length>=Fa?d:[...d,{id:o,nome:"",texto:""}])}),s("[data-talento-excluir]",o=>u(d=>d.filter(l=>l.id!==o.dataset.talentoExcluir)));const f=(o,d)=>u(l=>{const h=l.findIndex(S=>S.id===o),E=h+d;return h<0||E<0||E>=l.length||([l[E],l[h]]=[l[h],l[E]]),l});s("[data-talento-cima]",o=>f(o.dataset.talentoCima,-1)),s("[data-talento-baixo]",o=>f(o.dataset.talentoBaixo,1)),s("[data-vantagem-remover]",()=>r(o=>({ficha:{...o,vantagem:!1}}))),s("[data-desvantagem-remover]",()=>r(o=>({ficha:{...o,desvantagem:!1}}))),s("[data-macro-executar]",async o=>{var I,V;o.disabled=!0;const[d,l]=o.dataset.macroExecutar.split(":"),h=((I=t.querySelector(`[data-talento-texto="${d}"]`))==null?void 0:I.value)??"",E=Ha(h),S=E[Number(l)];S&&await T.broadcast.sendMessage(oa,{tipo:"macro-executar",tokenId:n,macro:S,indice:Number(l),macros:E,talentoNome:((V=t.querySelector(`[data-talento-nome="${d}"]`))==null?void 0:V.value)??""},{destination:"LOCAL"}).catch(()=>{})});const b=o=>{var E,S;const d=t.querySelector(`[data-talento-mostrar="${o}"]`);if(!d)return;const l=((E=t.querySelector(`[data-talento-nome="${o}"]`))==null?void 0:E.value)??"",h=((S=t.querySelector(`[data-talento-texto="${o}"]`))==null?void 0:S.value)??"";d.disabled=!(l.trim()||h.trim())};t.querySelectorAll("[data-talento-nome]").forEach(o=>{o.addEventListener("input",()=>b(o.dataset.talentoNome)),o.addEventListener("change",()=>u(d=>d.map(l=>l.id===o.dataset.talentoNome?{...l,nome:o.value}:l)))}),t.querySelectorAll("[data-talento-texto]").forEach(o=>{o.addEventListener("input",()=>b(o.dataset.talentoTexto)),o.addEventListener("change",()=>u(d=>d.map(l=>l.id===o.dataset.talentoTexto?{...l,texto:o.value}:l)))}),t.querySelectorAll("[data-rp]").forEach(o=>o.addEventListener("change",()=>r(d=>({ficha:{...d,rp:{...d.rp,[o.dataset.rp]:o.value}}})))),s("[data-equip-mais]",()=>r(o=>({ficha:{...o,equipamentos:o.equipamentos.length>=Ga?o.equipamentos:[...o.equipamentos,{id:F("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),s("[data-equip-excluir]",o=>r(d=>({ficha:{...d,equipamentos:d.equipamentos.filter(l=>l.id!==o.dataset.equipExcluir)}}))),t.querySelectorAll("[data-equip-nome]").forEach(o=>o.addEventListener("change",()=>r(d=>({ficha:{...d,equipamentos:d.equipamentos.map(l=>l.id===o.dataset.equipNome?{...l,nome:o.value}:l)}})))),t.querySelectorAll("[data-equip-descricao]").forEach(o=>o.addEventListener("change",()=>r(d=>({ficha:{...d,equipamentos:d.equipamentos.map(l=>l.id===o.dataset.equipDescricao?{...l,descricao:o.value}:l)}})))),t.querySelectorAll("[data-riqueza]").forEach(o=>o.addEventListener("change",()=>{r(d=>({ficha:{...d,riquezas:{...d.riquezas,[Number(o.dataset.riqueza)]:o.value}}})).then(()=>P(!0))}));const y=o=>r(d=>({ficha:{...d,notas:o([...d.notas])}}));s("[data-nota-mais]",()=>y(o=>o.length>=Va?o:[...o,{id:F("nota"),titulo:"",texto:""}])),s("[data-nota-excluir]",o=>y(d=>d.filter(l=>l.id!==o.dataset.notaExcluir)));const v=(o,d)=>y(l=>{const h=l.findIndex(S=>S.id===o),E=h+d;return h<0||E<0||E>=l.length||([l[E],l[h]]=[l[h],l[E]]),l});s("[data-nota-cima]",o=>v(o.dataset.notaCima,-1)),s("[data-nota-baixo]",o=>v(o.dataset.notaBaixo,1)),t.querySelectorAll("[data-nota-titulo]").forEach(o=>o.addEventListener("change",()=>y(d=>d.map(l=>l.id===o.dataset.notaTitulo?{...l,titulo:o.value}:l)))),t.querySelectorAll("[data-nota-texto]").forEach(o=>o.addEventListener("change",()=>y(d=>d.map(l=>l.id===o.dataset.notaTexto?{...l,texto:o.value}:l))));const A=(o,d={})=>{var h,E;const l=z(p);if(l){if(!La(p,Ta(p),e,l.tipo)){q="Você não acessa esta ficha.",P(!0);return}Bt(),T.broadcast.sendMessage(oa,{tipo:"abrir-popup-rolagem",tokenId:n,nome:p.name||"Token",atributo:o,atributos:l.atributos,tipoRolagem:d.tipoRolagem??"teste",dadoRiqueza:d.dadoRiqueza??0,categoriaRiqueza:d.categoriaRiqueza??"",riquezas:Object.entries(l.riquezas).filter(([,S])=>S!=="—").map(([S,I])=>`${S}:${I.slice(1)}`).join(","),pa:((h=ra(p))==null?void 0:h.pa)??0,par:((E=ra(p))==null?void 0:E.par)??0,soMestre:!p.visible||l.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};s("[data-atributo-rolar]",o=>A(o.dataset.atributoRolar)),s("[data-riqueza-rolar]",o=>{const d=Number(o.dataset.riquezaRolar),l=z(p),h=l==null?void 0:l.riquezas[d];A(null,{tipoRolagem:"riqueza",dadoRiqueza:h&&h!=="—"?Number(h.slice(1)):0,categoriaRiqueza:String(d)})}),s("[data-subida-pv]",()=>{L&&(L.pontosPv+=1),P()}),s("[data-subida-pm]",()=>{L&&(L.pontosPm+=1),P()}),s("[data-subida-pv-menos]",()=>{L&&(L.pontosPv-=1),P()}),s("[data-subida-pm-menos]",()=>{L&&(L.pontosPm-=1),P()}),s("[data-subida-atributo]",o=>{L&&(L.atributo=o.dataset.subidaAtributo),P()}),(Q=t.querySelector("#subida-talento-nome"))==null||Q.addEventListener("input",o=>{L&&(L.talentoNome=o.target.value)}),(it=t.querySelector("#subida-talento-texto"))==null||it.addEventListener("input",o=>{L&&(L.talentoTexto=o.target.value)}),s("[data-subida-depois]",()=>{L=null,P()}),s("[data-subida-aplicar]",async()=>{var l,h;if(!L)return;const o=L;o.talentoNome=((l=t.querySelector("#subida-talento-nome"))==null?void 0:l.value)??"",o.talentoTexto=((h=t.querySelector("#subida-talento-texto"))==null?void 0:h.value)??"";const d=await wa(n,(E,S)=>E?$o(E,S,o):null,e).catch(()=>({ok:!1,truncou:!1}));q=d.ok?"":"Subida recusada: confira pontos e atributo.",d.ok&&(L=null),P()})}function Ht(){try{return window.localStorage}catch{return null}}function O(){return j===null&&(j=Qo(Ht())),j}function aa(){const a=Wo(Ht(),j??[]);return a||(R="Não deu para guardar no aparelho (armazenamento cheio ou bloqueado). Exporte o arquivo para não perder."),a}function N(){H="",D()}function me(a,e){const t=z(a);if(!t)return null;const s=ra(a)??{...Nt};return ka({id:F("biblioteca"),nome:a.name||"Token",ficha:t,recursos:{...s,donoId:t.tipo==="ameaca"?null:e.papel==="PLAYER"?e.id:s.donoId},imagem:Ra(a)?a.image:null,grade:Ra(a)?a.grid:null,escala:a.scale,rotacao:a.rotation})}function be(a){return ka({id:F("biblioteca"),nome:a.name||"Token",ficha:a.metadata[yt],recursos:a.metadata[Mt],imagem:Ra(a)?a.image:null,grade:Ra(a)?a.grid:null,escala:a.scale,rotacao:a.rotation})}const At={url:"https://ilsanfer.github.io/Degraus-de-Dados/icon.png",mime:"image/png",width:200,height:200};function Pt(a,e,t,s,i,n){const{grade:p,escala:r}=Yo(a,At),u=Qt(a.imagem??At,p).name(e).layer("CHARACTER").position(n).scale(r).rotation(a.rotacao).visible(i).build();return u.metadata[yt]=Wa({...t,tokenId:u.id}),u.metadata[Mt]=at(s),u}function fe(a){return a.imagem?`<img class="retrato" src="${g(a.imagem.url)}" alt="" loading="lazy" decoding="async" />`:`<span class="retrato retrato-letra">${g(a.nome.slice(0,1).toUpperCase())}</span>`}function ve(a){const e=a.ficha,t=a.recursos,s=(i,n,p,r,m)=>`
    <label class="bib-campo">${n}
      <input type="number" data-bib-editar="${i}" value="${p}"
        min="${r}" max="${m}" /></label>`;return`<div class="ficha-cartao bib-editor">
    <div class="linha-espaco"><strong>Editar guardada</strong>
      <span class="chip">${e.tipo==="jogador"?"Jogador":`Ameaça · ${ea[e.categoria??"comum"]}`}</span></div>
    <p class="ficha-dica">Editar a guardada não mexe nos tokens já em cena.
      Talentos, equipamentos e notas ficam como estão — ajuste-os
      invocando, editando na ficha e salvando de novo.</p>
    <label class="ficha-rotulo">Nome</label>
    <input class="ficha-campo" data-bib-editar="nome"
      maxlength="${G}" value="${g(a.nome)}" />
    <div class="bib-grade">
      ${s("nivel","N",e.nivel,1,12)}
      ${s("xp","XP",e.xp,0,999)}
      ${s("exaustao","Exaustão",e.exaustao,0,99)}
      ${Y.map(i=>s(`atributo-${i}`,i,e.atributos[i],-1,4)).join("")}
    </div>
    ${["ancestralidade","origem","profissao"].map(i=>`
      <label class="ficha-rotulo">${i==="ancestralidade"?"Ancestralidade":i==="origem"?"Origem":"Profissão"}</label>
      <input class="ficha-campo" data-bib-editar="${i}"
        maxlength="${G}" value="${g(e[i])}" />`).join("")}
    <div class="bib-grade">
      ${s("pv","PV",t.pv,0,999)}${s("pvMax","PV máx.",t.pvMax,1,999)}
      ${s("pm","PM",t.pm,0,999)}${s("pmMax","PM máx.",t.pmMax,1,999)}
      ${s("pa","PA",t.pa,0,999)}${s("paMax","PA máx.",t.paMax,0,999)}
      ${s("par","PR",t.par,0,999)}${s("parMax","PR máx.",t.parMax,0,999)}
    </div>
    <div class="ficha-acoes">
      <button class="controle" data-bib-editar-cancelar>Cancelar</button>
      <button class="controle principal" data-bib-editar-salvar="${a.id}">Salvar guardada</button>
    </div>
  </div>`}function he(a,e,t){const s=O(),i=_a(s,e,Ua,Ja),n=(t==null?void 0:t.length)===1?a.get(t[0]):void 0,p=!!n&&$a(a,e).some(u=>u.id===n.id)&&!!z(n),r=[["tudo","Tudo"],["jogadores","Jogadores"],["ameacas","Ameaças"],["chefes","Chefes"]],m=i.map(u=>{const c=u.ficha,f=u.recursos;return`<div class="bastidor-linha bib-linha">
      ${fe(u)}
      <span class="bastidor-textos">
        <span class="nome">${g(u.nome)}</span>
        <span class="sub">${c.tipo==="jogador"?"Jogador":`Ameaça · ${ea[c.categoria??"comum"]}`} · N ${c.nivel}
          · PV ${f.pv}/${f.pvMax} · PM ${f.pm}/${f.pmMax}
          · PA ${f.pa}/${f.paMax} · PR ${f.par}/${f.parMax}</span>
      </span>
      <span class="bib-acoes">
        <button class="controle principal" data-bib-invocar="${u.id}">Invocar</button>
        <button class="controle" data-bib-editar-abrir="${u.id}">Editar</button>
        ${ia===u.id?`<button class="controle bib-apagar" data-bib-apagar-confirmar="${u.id}">Apagar mesmo</button>
             <button class="controle" data-bib-apagar-cancelar>Não</button>`:`<button class="controle" data-bib-apagar="${u.id}">Apagar</button>`}
      </span>
    </div>${ta===u.id?ve(u):""}`}).join("");return`
    <button class="controle principal bib-largo" data-bib-salvar-selecionado
      ${p?"":"disabled"}>
      Salvar ficha do token selecionado</button>
    ${p?"":`<p class="ficha-dica">Selecione um token com ficha
      na mesa para salvar aqui.</p>`}
    ${X?`<div class="ficha-cartao">
      <p class="ficha-dica">Já existe “${g(X.nome)}”
        na biblioteca. Substituir a guardada ou salvar nova cópia?</p>
      <div class="ficha-acoes">
        <button class="controle" data-bib-salvar-cancelar>Cancelar</button>
        <button class="controle" data-bib-salvar-copia>Nova cópia</button>
        <button class="controle principal" data-bib-salvar-substituir>Substituir</button>
      </div></div>`:""}
    <input class="ficha-campo" id="busca-biblioteca" placeholder="Buscar na biblioteca…"
      maxlength="${G}"
      value="${g(Ua)}" autocomplete="off" />
    <div class="subguias bib-filtros">${r.map(([u,c])=>`<button data-bib-filtro="${u}"
        class="${Ja===u?"on":""}">${c}</button>`).join("")}
    </div>
    <div class="bib-ferramentas">
      <button class="controle" data-bib-importar>Importar arquivo(s)</button>
      <button class="controle" data-bib-exportar>Exportar arquivo</button>
      <button class="controle" data-bib-owlbear-guardar>Guardar no Owlbear</button>
      <button class="controle" data-bib-owlbear-carregar>Carregar do Owlbear</button>
      <input type="file" id="bib-arquivos" accept=".json,application/json"
        multiple hidden />
    </div>
    <p class="ficha-dica">${i.length} de ${s.length} ficha(s)
      neste aparelho. Importe várias bibliotecas para montar um bestiário;
      invocar aparece como salvou${e.papel==="GM"?"; Ameaça surge invisível":""}.</p>
    ${R?`<div class="mensagem">${g(R)}</div>`:""}
    <div id="lista-biblioteca">${m||`<p class="vazio grande">Nenhuma ficha aqui ainda. Salve a do
        token selecionado, importe um arquivo ou carregue do Owlbear.</p>`}</div>`}function $e(a,e,t,s,i){var v;const n=la("bastidores"),p=`<div class="subguias bib-subguias">
    <button data-bastidor-subguia="tokens"
      class="${fa==="tokens"?"on":""}">Tokens</button>
    <button data-bastidor-subguia="biblioteca"
      class="${fa==="biblioteca"?"on":""}">Biblioteca</button>
  </div>`;if(fa==="biblioteca"){const A=`<div class="bastidores">${p}${he(a,e,i)}</div>`;if(A===H)return;H=A;const $=document.activeElement,M=($==null?void 0:$.id)==="busca-biblioteca"?$.selectionStart:null,k=n.scrollTop;if(n.innerHTML=A,n.scrollTop=k,za(n,a,e,s,i),M!==null){const C=n.querySelector("#busca-biblioteca");C==null||C.focus(),C==null||C.setSelectionRange(M,M)}return}const r=$a(a,e),m=new Map(s.map(A=>[A.id,A.name])),u=r.filter(A=>(A.name||"").toLowerCase().includes(Da.trim().toLowerCase())).map(A=>{const $=z(A),M=ra(A),k=Ao(t,A.id),C=Ta(A),_=e.papel!=="GM"?"":`<label class="bastidor-dono">Dono
            <select data-bastidor-dono="${A.id}"
              data-dono-atual="${g(C??"")}"
              aria-label="Dono de ${g(A.name||"Token")}">
              <option value="" ${C?"":"selected"}>Mestre</option>
              ${C&&!m.has(C)?`<option value="${g(C)}" selected>Jogador (fora da sala)</option>`:""}
              ${s.filter(Q=>Q.role!=="GM").map(Q=>`<option value="${g(Q.id)}" ${C===Q.id?"selected":""}>${g(Q.name)}</option>`).join("")}
            </select>
          </label>`;return`<div class="bastidor-linha">
        <button class="bastidor-abrir" data-bastidor-token="${A.id}">
        ${Ko(A,A.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${g(A.name||"Token")}</span>
          <span class="sub">${$?`${$.tipo==="jogador"?"Jogador":`Ameaça · ${ea[$.categoria??"comum"]}`} · N ${$.nivel}`:"Sem ficha"}
          ${k?` · ${Po(k.grupo)}`:""}
          ${e.papel==="GM"?"":C?` · dono: ${g(m.get(C)??"jogador")}`:" · dono: mestre"}
          ${A.visible?"":" · oculto"}</span>
          ${M?`<span class="sub">PV ${M.pv}/${M.pvMax} · PM ${M.pm}/${M.pmMax} · PA ${M.pa}/${M.paMax} · PR ${M.par}/${M.parMax}</span>`:""}
        </span>
        </button>
        ${$?"":`<button class="controle principal"
          data-bastidor-criar="${A.id}">Criar ficha</button>`}
        ${_}
      </div>`}).join(""),c=`<div class="bastidores">${p}
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      maxlength="${G}"
      value="${g(Da)}" autocomplete="off" />
    <p class="ficha-dica">${e.papel==="GM"?`${r.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${u||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(c===H)return;H=c;const f=document.activeElement,b=n.querySelector("#lista-bastidores");if(f&&n.contains(f)&&f.id==="busca-bastidores"&&b){b.innerHTML=u||'<p class="vazio grande">Nenhum token acessível.</p>',za(n,a,e,s,i);return}const y=n.scrollTop;n.innerHTML=c,n.scrollTop=y,(v=n.querySelector("#busca-bastidores"))==null||v.addEventListener("input",A=>{Da=A.target.value,H="",D()}),za(n,a,e,s,i)}function za(a,e,t,s,i){a.querySelectorAll("[data-bastidor-subguia]").forEach(p=>p.addEventListener("click",()=>{fa=p.dataset.bastidorSubguia,R="",N()}));const n=p=>{B=p,x=null,L=null,q="",w="ficha",st(),Ia=0,P()};a.querySelectorAll("[data-bastidor-token]").forEach(p=>p.addEventListener("click",()=>n(p.dataset.bastidorToken))),a.querySelectorAll("[data-bastidor-criar]").forEach(p=>p.addEventListener("click",()=>n(p.dataset.bastidorCriar))),fa==="biblioteca"&&ge(a,e,t,i),t.papel==="GM"&&a.querySelectorAll("[data-bastidor-dono]").forEach(p=>p.addEventListener("change",async()=>{const r=p.dataset.bastidorDono,m=p.value||null;if(!(m===null||m===p.dataset.donoAtual||s.some(c=>c.id===m&&c.role!=="GM"))){D();return}await qt(r,c=>({...c,donoId:m}),t).catch(()=>!1),H="",D()}))}function ge(a,e,t,s){var p;const i=(r,m)=>a.querySelectorAll(r).forEach(u=>u.addEventListener("click",()=>m(u)));(p=a.querySelector("#busca-biblioteca"))==null||p.addEventListener("input",r=>{Ua=r.target.value,N()}),i("[data-bib-filtro]",r=>{Ja=r.dataset.bibFiltro,N()}),i("[data-bib-salvar-selecionado]",()=>{const r=(s==null?void 0:s.length)===1?e.get(s[0]):void 0;if(!r||!$a(e,t).some(c=>c.id===r.id))return;const m=me(r,t);if(!m)return;O().find(c=>K(c,t)&&c.nome.trim().toLowerCase()===m.nome.trim().toLowerCase())?(X=m,R=""):(j=ga(O(),m),aa()&&(R=`“${m.nome}” guardada na biblioteca.`)),N()}),i("[data-bib-salvar-substituir]",()=>{const r=X;if(!r)return;const m=O().find(u=>K(u,t)&&u.nome.trim().toLowerCase()===r.nome.trim().toLowerCase());j=ga(O(),r,m==null?void 0:m.id),X=null,aa()&&(R=`“${r.nome}” substituída na biblioteca.`),N()}),i("[data-bib-salvar-copia]",()=>{const r=X;r&&(j=ga(O(),r),X=null,aa()&&(R=`Nova cópia de “${r.nome}” guardada.`),N())}),i("[data-bib-salvar-cancelar]",()=>{X=null,N()}),i("[data-bib-invocar]",async r=>{const m=O().find(c=>c.id===r.dataset.bibInvocar);if(!m)return;const u=Xo(m,[...e.values()].map(c=>c.name||""),t);if(!u){R="Você só invoca as suas fichas de Jogador.",N();return}try{const[c,f]=await Promise.all([T.viewport.getWidth(),T.viewport.getHeight()]),b=await T.viewport.inverseTransformPoint({x:c/2,y:f/2}),y=await T.scene.grid.snapPosition(b).catch(()=>b),v=Pt(m,u.nome,u.ficha,u.recursos,u.visivel,y);await T.scene.items.addItems([v]),await T.player.select([v.id],!0).catch(()=>{}),R=u.visivel?`“${u.nome}” invocada no centro da vista, como salvou.`:`“${u.nome}” invocada invisível, como salvou.`}catch{R="Não deu para invocar nesta cena."}N()}),i("[data-bib-editar-abrir]",r=>{ta=r.dataset.bibEditarAbrir,ia=null,N()}),i("[data-bib-editar-cancelar]",()=>{ta=null,N()}),i("[data-bib-editar-salvar]",r=>{const m=O().find(b=>b.id===r.dataset.bibEditarSalvar);if(!m||!K(m,t))return;const u=b=>{var y;return((y=a.querySelector(`[data-bib-editar="${b}"]`))==null?void 0:y.value)??""},c=(b,y)=>{const v=Number(u(b));return Number.isFinite(v)?v:y},f=ka({...m,nome:u("nome").trim()||m.nome,ficha:{...m.ficha,nivel:c("nivel",m.ficha.nivel),xp:c("xp",m.ficha.xp),exaustao:c("exaustao",m.ficha.exaustao),ancestralidade:u("ancestralidade"),origem:u("origem"),profissao:u("profissao"),atributos:Object.fromEntries(Y.map(b=>[b,c(`atributo-${b}`,m.ficha.atributos[b])]))},recursos:{...m.recursos,pv:c("pv",m.recursos.pv),pvMax:c("pvMax",m.recursos.pvMax),pm:c("pm",m.recursos.pm),pmMax:c("pmMax",m.recursos.pmMax),pa:c("pa",m.recursos.pa),paMax:c("paMax",m.recursos.paMax),par:c("par",m.recursos.par),parMax:c("parMax",m.recursos.parMax),donoId:m.ficha.tipo==="ameaca"?null:t.papel==="PLAYER"?t.id:m.recursos.donoId}});f&&(j=ga(O(),f,m.id),ta=null,aa()&&(R=`“${f.nome}” atualizada na biblioteca.`),N())}),i("[data-bib-apagar]",r=>{ia=r.dataset.bibApagar,N()}),i("[data-bib-apagar-cancelar]",()=>{ia=null,N()}),i("[data-bib-apagar-confirmar]",r=>{const m=O().find(u=>u.id===r.dataset.bibApagarConfirmar);!m||!K(m,t)||(j=O().filter(u=>u.id!==m.id),ia=null,ta===m.id&&(ta=null),aa()&&(R=`“${m.nome}” apagada da biblioteca.`),N())});const n=a.querySelector("#bib-arquivos");i("[data-bib-importar]",()=>n==null?void 0:n.click()),n==null||n.addEventListener("change",async()=>{const r=[...n.files??[]];if(!r.length)return;let m=0,u=0,c=0;for(const f of r){if(f.size>20*1024*1024){c+=1;continue}const b=zt(await f.text()),y=b.filter(A=>K(A,t));c+=b.length-y.length;const v=vt(O(),y);j=v.entradas,m+=v.adicionadas,u+=v.repetidas}aa()&&(R=`Importação: ${m} ficha(s) nova(s)`+(u?`, ${u} repetida(s)`:"")+(c?`, ${c} recusada(s)`:"")+"."),N()}),i("[data-bib-exportar]",()=>{const r=_a(O(),t,"","tudo"),m=new Blob([Dt(r)],{type:"application/json"}),u=URL.createObjectURL(m),c=document.createElement("a");c.href=u,c.download="degraus-de-dados-biblioteca.json",c.click(),setTimeout(()=>URL.revokeObjectURL(u),1e3),R=`Arquivo exportado com ${r.length} ficha(s).`,N()}),i("[data-bib-owlbear-guardar]",async()=>{const r=_a(O(),t,"","tudo");if(!r.length){R="Biblioteca vazia: nada para guardar no Owlbear.",N();return}try{const m=r.map((u,c)=>Pt(u,u.nome,u.ficha,u.recursos,!0,{x:c%5*300,y:Math.floor(c/5)*300}));await T.assets.uploadScenes([{name:"Biblioteca Degraus",grid:{dpi:150,style:{lineType:"SOLID",lineOpacity:.4,lineColor:"LIGHT",lineWidth:1},type:"SQUARE",measurement:"CHEBYSHEV",scale:"5ft"},fog:{filled:!1,style:{color:"#000"}},items:m}]),R=`Biblioteca guardada no Owlbear (${r.length} ficha(s)). Guardar de novo gera cena nova: apague a antiga no drive.`}catch{R="Não deu para guardar no Owlbear."}N()}),i("[data-bib-owlbear-carregar]",async()=>{try{const r=await T.assets.downloadScenes(!1,"Biblioteca Degraus");if(!r.length)R="Nenhuma cena escolhida.";else{const u=r[0].items.map(be).filter(f=>!!f).filter(f=>K(f,t)),c=vt(O(),u);j=c.entradas,aa()&&(R=`Do Owlbear: ${c.adicionadas} ficha(s) nova(s), ${c.repetidas} repetida(s).`)}}catch{R="Não deu para carregar do Owlbear."}N()})}function Qa(a,e,t,s){var u;const i=la("dados");if(a&&e){const c=$a(a,e).filter(v=>z(v)),f=co(t,c.map(v=>v.id)),b=f?a.get(f):void 0,y=b?z(b):null;if(Xa=b&&y?{id:b.id,nome:b.name||"Token"}:null,b&&y){const v=ra(b),A={pa:(v==null?void 0:v.pa)??0,par:(v==null?void 0:v.par)??0},$=s?Eo(s,b.id,A):A.par>0?"par":A.pa>0?"pa":null,M={nome:b.name||"Token",valores:y.atributos,riquezasFicha:new Map(Object.entries(y.riquezas).filter(([,C])=>C!=="—").map(([C,_])=>[Number(C),Number(_.slice(1))])),custo:$?{recurso:$==="par"?"PR":"PA",saldo:A[$]}:null,soMestre:!b.visible||y.tipo==="ameaca"},k=JSON.stringify([b.id,M.nome,M.valores,[...M.riquezasFicha],M.custo,M.soMestre]);if(J&&Ea===b.id){k!==pa&&(pa=k,J.atualizar(M));return}Ea=b.id,pa=k,na=`menu-dados:${b.id}`,i.innerHTML="",J=Lo(i,{tokenId:b.id,atributoDefinido:null,livre:!1,travado:!1,tipoInicial:"teste",areaInicial:"",danoModoInicial:null,macroContexto:"",categoriaRiquezaInicial:2,dadoRiquezaInicial:0,modificadorInicial:W,mostrarModificador:!0,selecaoInicial:U,confirmacaoRiqueza:null,confirmarRiquezaExterna:!0,envolverPopup:!1,...M},{onCancelar:()=>J==null?void 0:J.reiniciar(),onFechar:()=>{},onMudou:C=>{U=C.selecao,W=C.modificador,Pa()}}),J.desenhar();return}}if(Xa)return;J=null,Ea=null,pa="";const n=bt(U)===0,r=`<div class="guia-dados">
    <span class="seletor-dica">Rolagem avulsa — selecione um token com ficha para Teste/Dano/Riqueza</span>
    <span class="seletor-dados">${kt.map(c=>{const f=U[c]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${c}"
          data-dado-guia="${c}"
          style="background:${qo[c]}"
          title="d${c}: clique adiciona, clique direito tira"
          aria-label="Adicionar um d${c} ao conjunto">${c}</button>
        ${f>0?`<span class="seletor-selo">${f}</span>
        <button class="seletor-tirar" data-dado-guia-tirar="${c}"
          aria-label="Tirar um d${c} do conjunto">−</button>`:""}
      </span>`}).join("")}</span>
    <span class="seletor-dica">clique adiciona · clique direito tira</span>
    <span class="dados-modificador">
      <button class="iconbtn" data-modificador="-1"
        aria-label="Diminuir o modificador">−</button>
      <span>modificador <strong>${W>0?"+":""}${W}</strong></span>
      <button class="iconbtn" data-modificador="1"
        aria-label="Aumentar o modificador">+</button>
    </span>
    <span class="seletor-previa">Conjunto:
      <strong>${ko(U,W)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${n?"disabled":""}>🎲 Rolar</button>
  </div>`;if(r===na)return;na=r,i.innerHTML=r;const m=(c,f)=>{U=Do(U,c,f),Qa(),Pa()};i.querySelectorAll("[data-dado-guia]").forEach(c=>{const f=Number(c.dataset.dadoGuia);c.addEventListener("click",()=>m(f,1)),c.addEventListener("contextmenu",b=>{b.preventDefault(),m(f,-1)})}),i.querySelectorAll("[data-dado-guia-tirar]").forEach(c=>c.addEventListener("click",()=>m(Number(c.dataset.dadoGuiaTirar),-1))),i.querySelectorAll("[data-modificador]").forEach(c=>c.addEventListener("click",()=>{W=Oo(W,Number(c.dataset.modificador)),Qa(),Pa()})),(u=i.querySelector("[data-dados-rolar]"))==null||u.addEventListener("click",()=>{bt(U)!==0&&T.broadcast.sendMessage(oa,{tipo:"abrir-popup-rolagem",tokenId:"",nome:Bt(),atributo:null,atributos:{},tipoRolagem:"comum",selecao:Object.entries(U).filter(([,c])=>c>0).map(([c,f])=>`${c}:${f}`).join(","),modificador:W,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})})}async function xe(){const a=++xt,e=[ca,H,na],[t,s,i,n,p]=await Promise.all([Ro(),It(),ae(),T.player.getSelection(),Zo()]);if(a!==xt)return;const r=p.find(u=>u.id===i.id);r!=null&&r.name&&(ya=r.name),w==="ficha"&&ue(s,i,n,p),w==="bastidores"&&$e(s,i,t,p,n),w==="dados"&&Qa(s,i,n,t),(e[0]!==ca||e[1]!==H||e[2]!==na||w!==gt)&&(gt=w,Pa())}let ja=0,Ba=null;async function Ae(){var a,e;if(!(Rt(!1,(a=document.activeElement)==null?void 0:a.tagName)&&((e=document.activeElement)!=null&&e.classList.contains("mini-valor"))))try{await Promise.race([Fo("desenhos-painel",xe),new Promise((t,s)=>setTimeout(()=>s(new Error("leitura demorou")),3e3))]),ja=0}catch(t){console.error("Degraus: painel não desenhou, tentará de novo",t),ja<10&&Ba===null&&(ja+=1,Ba=setTimeout(()=>{Ba=null,D()},600))}}const Pe=eo(Ae,50);function D(a=!0){var e,t;Rt(!1,(e=document.activeElement)==null?void 0:e.tagName)&&((t=document.activeElement)!=null&&t.classList.contains("mini-valor"))||Pe(a)}let Et=!1;T.onReady(()=>{if(Et)return;Et=!0,zo();let a="";T.scene.onMetadataChange(i=>{const n=ao(i,Xt,{incluirHistorico:!1});n!==a&&(a=n,D(!1))});let e="";T.scene.items.onChange(i=>{jo("eventos-itens");const n=Bo("impressao-itens",()=>ht.impressao(i,Yt,{tokenFichaId:w==="ficha"?B:null}));n!==e&&(e=n,D(!1))});let t="";T.player.onChange(i=>{ma={id:i.id,papel:i.role};const n=to(i);n!==t&&(t=n,D(!1))});let s="";T.party.onChange(i=>{Ma=i.map(p=>({id:p.id,name:p.name,role:p.role}));const n=oo(i);n!==s&&(s=n,D(!1))}),T.scene.onReadyChange(i=>{i&&(ht.limpar(),x=null,L=null,q="",R="",ta=null,ia=null,X=null,ca="",H="",na="",Xa=null,J=null,Ea=null,pa="",D())}),D()});
