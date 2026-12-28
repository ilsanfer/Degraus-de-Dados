import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as L,d as ra,c as Bt,b as Gt,Q as Ft,h as $t,a as gt}from"./constantes-BcOLV2kO.js";import{b as B,e as Wa,n as Vt,h as Ht,j as _t,k as Ut,l as Jt,o as Xt,q as Yt,c as Qt,r as Wt,p as Ia,M as V,R as ea,A as Y,s as xt,u as Kt,v as Zt,w as At,O as Ka,P as Za,K as st,x as wa,y as ao,z as to,B as nt,C as rt,D as Pt,E as oo,F as Et,G as Fa,H as $a,I as eo,J as io,L as so,N as no,Q as Va,S as Ha,T as ro,U as co,V as lo}from"./reconciliacao-DCw74Pr7.js";import{n as at,_ as yt,P as Mt,f as uo,G as po,r as mo,x as bo,a1 as fo,a2 as vo,a0 as ho}from"./iniciativa-CILAk_yX.js";import{m as $o}from"./menu-rolagem-Bx6KHd6v.js";import{I as go,l as xo,t as Ct,q as Ao,f as G,r as la,d as La,n as St,e as za}from"./camada-DJ3WlwYI.js";import{C as Po,c as ct,d as It,e as Eo,p as yo,f as Mo,s as Co,h as So}from"./rolador-CwivTJaM.js";import{e as Io,c as Lo,m as To,a as qo}from"./contadores-CSMbTEHT.js";import{i as Ro,r as No,t as ko,h as Oo}from"./macros-Cm6QLfAI.js";import{e as wo}from"./texto-sentFWZL.js";function Ta(t){return t.type==="IMAGE"}const Lt="degraus-de-dados-biblioteca",Tt="com.degraus-de-dados.recursos/biblioteca-v1",tt=1e3,aa=(t,o,a,i)=>{const s=Number(t);return Number.isFinite(s)?Math.max(a,Math.min(i,s)):o};function zo(t){if(!t||typeof t!="object")return null;const o=t;return typeof o.url!="string"||!/^https?:\/\//.test(o.url)?null:{url:o.url.slice(0,4e3),mime:typeof o.mime=="string"&&o.mime.startsWith("image/")?o.mime.slice(0,100):"image/png",width:Math.round(aa(o.width,200,1,2e4)),height:Math.round(aa(o.height,200,1,2e4))}}function Do(t){var a,i;if(!t||typeof t!="object")return null;const o=t;return{dpi:aa(o.dpi,200,1,1e4),offset:{x:aa((a=o.offset)==null?void 0:a.x,0,-1e5,1e5),y:aa((i=o.offset)==null?void 0:i.y,0,-1e5,1e5)}}}function ka(t){var n,b;if(!t||typeof t!="object")return null;const o=t,a=Vt(o.ficha);if(!a)return null;const i=Ht(a);if(!i)return null;const s=at(o.recursos);return i.ficha.tipo==="ameaca"&&(s.donoId=null),{id:typeof o.id=="string"&&o.id?o.id.slice(0,200):B("biblioteca"),nome:(typeof o.nome=="string"?o.nome:"").trim().slice(0,200)||"Token",ficha:i.ficha,recursos:s,imagem:zo(o.imagem),grade:Do(o.grade),escala:{x:aa((n=o.escala)==null?void 0:n.x,1,.01,100),y:aa((b=o.escala)==null?void 0:b.y,1,.01,100)},rotacao:aa(o.rotacao,0,-3600,3600)}}function jo(t){const o=Array.isArray(t)?t:t&&typeof t=="object"&&Array.isArray(t.entradas)?t.entradas:[],a=[];for(const i of o.slice(0,tt)){const s=ka(i);s&&a.push(s)}return a}function qt(t,o=new Date().toISOString()){return JSON.stringify({formato:Lt,versao:1,exportadoEm:o,entradas:t.map(a=>({id:a.id,nome:a.nome,ficha:Wa(a.ficha),recursos:a.recursos,imagem:a.imagem,grade:a.grade,escala:a.escala,rotacao:a.rotacao}))},null,2)}function Rt(t){let o;try{o=JSON.parse(t)}catch{return[]}if(o&&typeof o=="object"&&!Array.isArray(o)){const a=o.formato;if(a!==void 0&&a!==Lt)return[]}return jo(o)}const lt=t=>JSON.stringify([t.nome,Wa(t.ficha),t.recursos,t.imagem]);function dt(t,o){const a=[...t],i=new Set(a.map(lt)),s=new Set(a.map(r=>r.id));let n=0,b=0;for(const r of o){if(a.length>=tt)break;const d=lt(r);if(i.has(d)){b+=1;continue}const c=s.has(r.id)?{...r,id:B("biblioteca")}:r;a.push(c),s.add(c.id),i.add(d),n+=1}return{entradas:a,adicionadas:n,repetidas:b}}function Z(t,o){return o.papel==="GM"?!0:t.ficha.tipo==="jogador"&&(t.recursos.donoId===null||t.recursos.donoId===o.id)}function _a(t,o,a,i){const s=a.trim().toLowerCase();return t.filter(n=>Z(n,o)).filter(n=>i==="tudo"||i==="jogadores"&&n.ficha.tipo==="jogador"||i==="ameacas"&&n.ficha.tipo==="ameaca"||i==="chefes"&&n.ficha.tipo==="ameaca"&&n.ficha.categoria==="chefe").filter(n=>!s||n.nome.toLowerCase().includes(s)||n.ficha.ancestralidade.toLowerCase().includes(s)||n.ficha.origem.toLowerCase().includes(s)||n.ficha.profissao.toLowerCase().includes(s)).sort((n,b)=>n.nome.localeCompare(b.nome,"pt-BR"))}function xa(t,o,a){return a?t.map(i=>i.id===a?{...o,id:a}:i):t.length>=tt?t:[...t,o]}function Bo(t,o,a){if(!Z(t,a))return null;const i=t.ficha.tipo==="ameaca";return{nome:o.some(n=>n.trim().toLowerCase()===t.nome.trim().toLowerCase())?_t(t.nome,o):t.nome,visivel:!i,ficha:{...t.ficha,id:B("ficha"),tokenId:"",talentos:t.ficha.talentos.map(n=>({...n,id:B("talento")})),equipamentos:t.ficha.equipamentos.map(n=>({...n,id:B("equipamento")})),notas:t.ficha.notas.map(n=>({...n,id:B("nota")})),atributos:{...t.ficha.atributos},riquezas:{...t.ficha.riquezas},rp:{...t.ficha.rp}},recursos:at({...t.recursos,donoId:i?null:a.papel==="PLAYER"?a.id:t.recursos.donoId})}}function Go(t,o){var d;const a=t.imagem??o,i=((d=t.grade)==null?void 0:d.dpi)??a.width,s=c=>{const u=Math.round(c*2)/2;return Math.max(.5,Math.abs(c-u)<=.1?u:Math.round(c))},n=s(a.width/i*t.escala.x),b=s(a.height/i*t.escala.y),r=a.width/n;return{grade:{dpi:r,offset:{x:a.width/2,y:a.height/2}},escala:{x:1,y:b*r/a.height}}}function Fo(t){if(!t)return[];try{const o=t.getItem(Tt);return o?Rt(o):[]}catch{return[]}}function Vo(t,o){if(!t)return!1;try{return t.setItem(Tt,qt(o)),!0}catch{return!1}}const ot=document.getElementById("app"),ut=Qt();document.body.classList.add("painel-plugin");const qa=new URLSearchParams(location.search);let w=["ficha","bastidores","dados"].includes(qa.get("guia"))?qa.get("guia"):"ficha",j=qa.get("token")||null;const Nt=qa.get("instancia")||"",et=t=>{try{L.broadcast.sendMessage(ra,{tipo:t,instancia:Nt},{destination:"LOCAL"}).catch(()=>{})}catch{}};et("painel-vivo");setInterval(()=>et("painel-vivo"),go);window.addEventListener("pagehide",()=>et("painel-fechou-nativo"));ot.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const ua=t=>document.getElementById(`guia-${t}`);function it(){ot.querySelectorAll("[data-guia]").forEach(t=>{const o=t.dataset.guia===w;t.classList.toggle("ativa",o),t.setAttribute("aria-selected",String(o))}),["ficha","bastidores","dados"].forEach(t=>{ua(t).hidden=t!==w})}ot.querySelectorAll("[data-guia]").forEach(t=>t.addEventListener("click",()=>{w!==t.dataset.guia&&(w=t.dataset.guia,it(),Ra=0,z())}));it();let Ra=0,pt=null,mt=null;function Pa(t=!1){requestAnimationFrame(()=>{const o=document.querySelector(".painel-shell");if(!o)return;const a=ua(w),i=[o,a].map(b=>b?{height:b.style.height,flex:b.style.flex,overflowY:b.style.overflowY}:null),s=a.scrollTop;o.style.height="auto",a.style.height="auto",a.style.flex="0 0 auto",a.style.overflowY="visible";const n=Math.ceil(o.offsetHeight)+12;[o,a].forEach((b,r)=>{const d=i[r];b&&d&&(b.style.height=d.height,b.style.flex=d.flex,b.style.overflowY=d.overflowY)}),a.scrollTop=s,!(Math.abs(n-Ra)<=2&&w===pt)&&(Ra=n,pt=w,L.broadcast.sendMessage(ra,{tipo:"painel-altura",altura:n,guia:w,token:j,instancia:Nt},{destination:"LOCAL"}).catch(()=>{}))})}let bt=0;const x=wo;function Ho(t,o){var i;const a=t&&t.type==="IMAGE"?(i=t.image)==null?void 0:i.url:void 0;return a?`<img class="retrato" src="${x(a)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${x(o.slice(0,1).toUpperCase())}</span>`}let ma="jogo",N="",Da="",va="tokens",D=null,Ua="",Ja="tudo",T="",oa=null,na=null,X=null,U=Co(),K=0,ca="",Xa=null,J=null,Ea=null,ba="",ya=null,Ma=null,fa=null;async function _o(){if(Ma)return Ma;const o=(await L.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role}));return o.length&&(Ma=o),o}async function Uo(){return fa||(fa=await Ao(),fa)}function kt(){return ya||(L.player.getName().then(t=>{t&&(ya=t)}).catch(()=>{}),"Jogador")}let Ca=null,da="",F="",Ya=!1,Aa=null,$=null;const Jo=t=>({tokenId:t,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",atributoRestritoPersonalizado:null,origem:Ka[0],origemCustom:"",profissao:Za[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let I=null;const ha=(t,o)=>t==="Personalizada…"?o.trim():t,Ot=t=>["ancestralidade","origem","profissao"].every(o=>ha(t[o],t[`${o}Custom`])!=="")&&Na(t)!==void 0,Na=t=>io(t.ancestralidade,t.atributoRestritoPersonalizado,t.ancestralidade==="Personalizada…");function ga(t,o){return[...t.values()].filter(a=>a.layer==="CHARACTER").filter(a=>{var i;return Ia(a,La(a),o,((i=G(a))==null?void 0:i.tipo)??null)}).sort((a,i)=>(a.name||"").localeCompare(i.name||"","pt-BR"))}function Xo(t,o){var i;const a=t.type==="IMAGE"?(i=t.image)==null?void 0:i.url:void 0;return a?`<img class="ficha-token" src="${x(a)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${x(o.slice(0,1).toUpperCase())}</span>`}function Sa(t,o,a,i,s){return`<label class="ficha-rotulo">${o}</label>
  <select class="ficha-campo" data-identidade="${t}">
    ${[...a,"Personalizada…"].map(n=>`<option ${n===i?"selected":""}>${x(n)}</option>`).join("")}
  </select>
  ${i==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${t}"
        maxlength="${V}"
        placeholder="Escreva a sua opção" value="${x(s)}" />`:""}`}function Yo(t,o){(!$||$.tokenId!==t.id)&&($=Jo(t.id));const a=$;o.papel!=="GM"&&(a.tipo!=="jogador"||a.nivel!==1)&&(a.tipo="jogador",a.nivel=1,a.passo=Math.min(a.passo,4));const i=a.tipo==="ameaca"&&a.nivel>1?5:4,s=`<div class="criacao-passos">${Array.from({length:i},(f,p)=>`<i class="${p<a.passo?"on":""}"></i>`).join("")}</div>`;let n="";if(a.passo===1)n=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${x(t.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      ${o.papel==="GM"?`<button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>`:""}
    </div>
    ${o.papel!=="GM"?'<p class="ficha-dica">Ameaças são criadas pelo mestre.</p>':""}
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(f=>`<button data-criacao-categoria="${f}"
        class="${a.categoria===f?"sel":""}">${ea[f]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)n=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${Sa("ancestralidade","Ancestralidade",At,a.ancestralidade,a.ancestralidadeCustom)}
    ${a.ancestralidade==="Personalizada…"?`
    <label class="ficha-rotulo">Atributo restrito dela</label>
    <div class="escolha-4">${Y.map(f=>`<button data-criacao-restrito="${f}"
        class="${a.atributoRestritoPersonalizado===f?"sel":""}">${f}</button>`).join("")}
    </div>
    <p class="ficha-dica">O restrito não recebe o ponto de ancestralidade
    na criação; só ponto de redistribuição. Ao evoluir, sem restrição.</p>`:""}
    ${Sa("origem","Origem",Ka,a.origem,a.origemCustom)}
    ${Sa("profissao","Profissão",Za,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${st.map((f,p)=>`<option value="${p}" ${a.kit===p?"selected":""}>${x(f.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const f=ha(a.ancestralidade,a.ancestralidadeCustom),p=Na(a)??null,M=1-wa(a.atributos);n=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">1 ponto de ancestralidade${p?`; ${p} é o restrito de ${x(f)} e não recebe esse ponto — nele só entra redistribuição`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${M}</strong></p>
    <div class="ficha-atributos">${Y.map(v=>`
      <div class="ficha-atributo"><span>${v}${v===p?" · restrito":""}</span>
      <b>${a.atributos[v]>0?"+":""}${a.atributos[v]}</b>
      <small>CD ${xt(a.atributos[v])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${v}" ${ao(a.atributos,v)?"":"disabled"}>−</button>
        <button data-atributo-mais="${v}" ${to(a.atributos,v,p)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&i===5){const p=nt(a)-a.pontosPv-a.pontosPm,M=rt(a.nivel),v=wa(a.atributosPares);n=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${ea[a.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${p} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${p<=0?"disabled":""}>PV + (${a.pontosPv})</button>
        <button data-evolucao-pm ${p<=0?"disabled":""}>PM + (${a.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
        <button data-evolucao-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${M-v} restantes</span></div>
      <div class="escolha-4">${Y.map(P=>{const g=a.atributos[P]+a.atributosPares[P];return`<button data-evolucao-atributo="${P}"
          ${v>=M||g>=4?"disabled":""}>${P} + (${g>0?"+":""}${g})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const f=zt(a),p=Pt(f,wt(a),null);n=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${ea[a.categoria]}`}
    · ${x(f.ancestralidade)} · ${x(f.origem)} · ${x(f.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${p.pvMax}</b></div>
      <div>PM<b>${p.pmMax}</b></div><div>PA<b>${p.paMax}</b></div>
      <div>PR<b>${p.parMax}</b></div>
    </div>
    <p class="ficha-dica">${oo(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${x(st[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const b=Ot(a),r=Na(a),d=r!==void 0&&Et(a.atributos,r),c=i<5||a.pontosPv+a.pontosPm===nt(a)&&wa(a.atributosPares)===rt(a.nivel),u=a.passo===1?!0:a.passo===2?b:a.passo===3?d:c;return`${s}${n}
  ${N?`<div class="mensagem">${x(N)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<i?`<button class="controle principal" data-criacao-avancar ${u?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${u?"":"disabled"}>Criar ficha</button>`}
  </div>`}function wt(t){return{pv:t.atributosPares.FOR+t.atributosPares.DES,pm:t.atributosPares.INT+t.atributosPares.VON}}function zt(t){const o={...t.atributos};for(const a of Y)o[a]+=t.atributosPares[a];return{tipo:t.tipo,categoria:t.tipo==="ameaca"?t.categoria:null,nivel:t.tipo==="jogador"?1:t.nivel,ancestralidade:ha(t.ancestralidade,t.ancestralidadeCustom),origem:ha(t.origem,t.origemCustom),profissao:ha(t.profissao,t.profissaoCustom),atributos:o,pontosPv:t.pontosPv,pontosPm:t.pontosPm,kit:t.tipo==="jogador"?t.kit:null}}function Qo(t,o,a){const i=a?"":"disabled",s=(b,r,d,c)=>`
    <span class="mini-recurso" title="${c} ${r}/${d}">
      <span class="mini-rotulo">${c}</span>
      <button class="mini-passo" data-ficha-passo="${t}:${b}:-1" ${i}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${b}"
        style="width:${Math.round(bo(r,d)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${t}:${b}"
          value="${r}/${d}" ${i} autocomplete="off" spellcheck="false"
          aria-label="${c} ${r} de ${d}" /></span>
      <button class="mini-passo" data-ficha-passo="${t}:${b}:1" ${i}>+</button>
    </span>`,n=(b,r,d,c)=>`<span class="mini-pips" title="${c} ${r}/${d}">
      <span class="mini-rotulo">${c}</span>${d===0?`<span class="ficha-dica">sem ${c}</span>`:Array.from({length:Math.min(d,6)},(u,f)=>`<button class="mini-pip ${b} ${f<r?"aceso":""}"
            data-ficha-pip="${t}:${b}:${f}" ${i}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${s("pv",o.pv,o.pvMax,"PV")}${s("pm",o.pm,o.pmMax,"PM")}
    <span class="linha-pips">${n("pa",o.pa,o.paMax,"PA")}${n("par",o.par,o.parMax,"PR")}</span>
  </div>`}function Wo(t,o){const a=Ro(t);return a.some(i=>i.tipo==="macro")?`<div class="talento-texto-macros">${a.map(i=>i.tipo==="texto"?x(i.texto):`<button class="macro-chip macro-${i.macro.tipo}"
          data-macro-executar="${o}:${i.indice}"
          title="Executar macro">${x(No(i.macro))}</button>`).join("")}</div>`:""}function Ko(t,o){const a=o?"":"disabled",i=t.talentos.length>=Fa;return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${o&&!i?"":"disabled"}
      title="${i?`Limite de ${Fa} talentos`:"Acrescentar talento"}"
      aria-label="Acrescentar talento">+</button></div>`+t.talentos.map((s,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${s.id}" value="${x(s.nome)}"
        maxlength="${V}"
        placeholder="Nome do talento" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${s.id}"
          ${s.nome.trim()||s.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${s.id}" ${n===0||!o?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${s.id}" ${n===t.talentos.length-1||!o?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${s.id}" ${a} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${s.id}"
      maxlength="${$a}"
      placeholder="Texto editável do talento" ${a}>${x(s.texto)}</textarea>
    ${Wo(s.texto,s.id)}
    <div class="macro-menu">
      <button class="macro-mais" data-macro-menu="${n}" ${a}>+ Macro</button>
      <span class="macro-opcoes" data-macro-opcoes="${n}" hidden>
        <select data-macro-pm-qtd="${n}" aria-label="Quantidade de PM">
          ${[1,2,3,4,5].map(b=>`<option value="${b}">${b} PM</option>`).join("")}
        </select>
        <button data-macro-inserir="${s.id}:${n}:pm" ${a}>Gastar PM</button>
        <select data-macro-atributo="${n}" aria-label="Atributo do teste">
          ${Y.map(b=>`<option value="${b}">${b}</option>`).join("")}
        </select>
        <button data-macro-inserir="${s.id}:${n}:teste" ${a}>🎯 Teste</button>
        <select data-macro-dado="${n}" aria-label="Dado do dano/comum">
          ${It.map(b=>`<option value="${b}" ${b===8?"selected":""}>d${b}</option>`).join("")}
        </select>
        <select data-macro-modo="${n}" aria-label="Dano em alvo ou área">
          <option value="alvo">Alvo</option><option value="area">Área</option>
        </select>
        <select data-macro-ligacao="${n}" aria-label="Ligação do dano ao teste">
          <option value="">sem ligação</option>
          <option value="falha">se falhar</option>
          <option value="falha-critica">se falha crítica</option>
        </select>
        <button data-macro-inserir="${s.id}:${n}:dano" ${a}>💥 Dano</button>
        <button data-macro-inserir="${s.id}:${n}:comum" ${a}>🎲 Comum</button>
      </span>
    </div>
  </div>`).join("")}function Zo(t,o){const a=o?"":"disabled",i=t.equipamentos.length>=Va;return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${o&&!i?"":"disabled"}
      title="${i?`Limite de ${Va} equipamentos`:"Acrescentar equipamento"}"
      aria-label="Acrescentar equipamento">+</button></div>`+t.equipamentos.map(s=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${s.id}" value="${x(s.nome)}"
      maxlength="${V}" ${a} />
    <button class="iconbtn" data-equip-excluir="${s.id}" ${a} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${s.id}"
    maxlength="${$a}"
    placeholder="Descrição do equipamento" ${a}>${x(s.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+co.map(({categoria:s,condicao:n})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${s}</b><small>${n}</small></div>
    <select data-riqueza="${s}" ${a}>${lo.map(b=>`<option ${t.riquezas[s]===b?"selected":""}>${b}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${s}"
      ${o&&t.riquezas[s]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${s} (${t.riquezas[s]}) no popup"
      aria-label="Rolar Riqueza ${s}">🎲</button></div>`).join("")}function ae(t,o){const a=o?"":"disabled",i=t.notas.length>=Ha;return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${o&&!i?"":"disabled"}
      title="${i?`Limite de ${Ha} notas`:"Acrescentar nota"}"
      aria-label="Acrescentar nota">+</button></div>`+(t.notas.length?t.notas.map((s,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${s.id}" value="${x(s.titulo)}"
        maxlength="${V}"
        placeholder="Título da nota" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${s.id}" ${n===0||!o?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${s.id}" ${n===t.notas.length-1||!o?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${s.id}" ${a} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${s.id}"
      maxlength="${$a}"
      placeholder="Texto da nota" ${a}>${x(s.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function te(t,o){(!I||I.tokenId!==t.id)&&(I={tokenId:t.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=I,i=o.nivel+1,s=eo(o),n=2-a.pontosPv-a.pontosPm,b=n===0&&(!s||a.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${i}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${o.xp-10} passa para o próximo nível.</p>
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
    <div class="escolha-4">${Y.map(r=>`<button data-subida-atributo="${r}" class="${a.atributo===r?"sel":""}"
        ${o.atributos[r]>=4?"disabled":""}>${r} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      maxlength="${V}"
      value="${x(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      maxlength="${$a}"
      placeholder="Texto editável">${x(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${b?"":"disabled"}>Aplicar N ${i}</button></div>
  </div>`}function oe(t,o,a,i=[]){const s=ua("ficha"),n=document.activeElement;if(!Ya&&n&&s.contains(n)&&["INPUT","TEXTAREA","SELECT"].includes(n.tagName))return;Ya=!1;const b=ga(t,o);j=Wt(j,a,b.map(p=>p.id));const r=j?t.get(j):void 0,d=b.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${b.map(p=>`<option value="${p.id}"
        ${p.id===j?"selected":""}>${x(p.name||"Token")}</option>`).join("")}
    </select>`:"";let c;if(!r)c=`<p class="vazio grande">Nenhum token acessível na cena.
      ${o.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const p=G(r);if(!p)c=Yo(r,o);else{const M=la(r)??{...Mt},v=Ia(r,M.donoId,o,p.tipo),P=ma==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${p.exaustao}</span>${p.vantagem?`<span class="chip chip-vantagem">⭐ Vantagem${v?' <button data-vantagem-remover aria-label="Remover vantagem">×</button>':""}</span>`:""}${p.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem${v?' <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>':""}</span>`:""}</div></div>
          ${Ko(p,v)}`:ma==="personagem"?(o.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${M.donoId?"":"selected"}>Mestre</option>
            ${i.filter(g=>g.role!=="GM").map(g=>`<option value="${g.id}" ${M.donoId===g.id?"selected":""}>${x(g.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(g=>{const C=g==="ancestralidade"?At:g==="origem"?Ka:Za,k=p[g],S=Ca===g||!C.includes(k),H=g==="ancestralidade"?"Ancestralidade":g==="origem"?"Origem":"Profissão";return Sa(`ficha-${g}`,H,C,S?"Personalizada…":k,S?k:"")+`<textarea class="ficha-campo rp" data-rp="${g}"
              maxlength="${$a}"
              placeholder="RP — como ${H.toLowerCase()} aparece no personagem"
              ${v?"":"disabled"}>${x(p.rp[g])}</textarea>`}).join(""):ma==="itens"?Zo(p,v):ae(p,v);c=`
      <div class="ficha-cabecalho">
        ${Xo(r,r.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${x(r.name||"")}"
            maxlength="${V}"
            ${v?"":"disabled"} aria-label="Nome" />
          <span class="sub">${x(p.ancestralidade)} · ${x(p.origem)} · ${x(p.profissao)}</span>
          <span class="sub">${p.tipo==="jogador"?"Jogador":`Ameaça · ${ea[p.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${p.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${v?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${p.xp}/10</span>
            <button data-xp-mais ${v?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${Qo(r.id,M,v)}
      <div class="ficha-atributos">${Y.map(g=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${g}" ${v?"":"disabled"}
          title="Rolar ${g} (abre o popup de rolagem, padrão ${Po})"
          aria-label="Rolar ${g} ${p.atributos[g]>0?"+":""}${p.atributos[g]} ">
        <span>${g} 🎲</span>
        <b>${p.atributos[g]>0?"+":""}${p.atributos[g]}</b>
        <small>CD ${xt(p.atributos[g])}</small></button>`).join("")}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${p.exaustao>0?`−${p.exaustao} degrau${p.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${v?"":"disabled"}>−</button>
          <b>${p.exaustao}</b>
          <button data-exaustao-mais ${v?"":"disabled"}>+</button>
        </span></div>
      ${Kt(p)&&v?te(r,p):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([g,C])=>`<button data-subguia="${g}" class="${ma===g?"on":""}">${C}</button>`).join("")}
      </div>
      ${P}`}}const u=`<div class="ficha">${d}${c}
    ${N&&r&&G(r)?`<div class="mensagem">${x(N)}</div>`:""}</div>`;if(u===da)return;da=u;const f=s.scrollTop;s.innerHTML=u,s.scrollTop=f,ee(t,o)}function y(t=!1){da="",t&&(Ya=!0),z()}function ee(t,o){var P,g,C,k,S,H,Q;const a=ua("ficha"),i=(e,l)=>a.querySelectorAll(e).forEach(m=>m.addEventListener("click",()=>l(m))),s=j?t.get(j):void 0;if((P=a.querySelector("#ficha-token"))==null||P.addEventListener("change",e=>{j=e.target.value,$=null,I=null,N="",y(!0)}),!s)return;const n=s.id,b=s,r=async(e,l="Só o dono do token ou o mestre edita esta ficha.")=>{const m=await za(n,(h,A)=>h?e(h,A):null,o).catch(()=>({ok:!1,truncou:!1}));N=m.ok?m.truncou?"Texto longo demais: foi truncado no limite da ficha.":"":l,y()},d=async e=>{N=await St(n,e,o).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",y()};i("[data-criacao-tipo]",e=>{$&&($.tipo=e.dataset.criacaoTipo,$.tipo==="jogador"&&($.nivel=1),y())}),i("[data-criacao-categoria]",e=>{$&&($.categoria=e.dataset.criacaoCategoria),y()}),i("[data-criacao-restrito]",e=>{$&&($.atributoRestritoPersonalizado=e.dataset.criacaoRestrito),y()}),(g=a.querySelector("#criacao-nivel"))==null||g.addEventListener("change",e=>{$&&($.nivel=Math.max(1,Math.min(12,Math.round(Number(e.target.value))||1))),y()}),a.querySelectorAll("[data-identidade]").forEach(e=>e.addEventListener("change",()=>{const l=e.dataset.identidade;if(l.startsWith("ficha-")){const m=l.slice(6);e.value!=="Personalizada…"?(Ca=null,r(h=>({ficha:{...h,[m]:e.value}}))):(Ca=m,Aa=l,y(!0));return}$&&($[l]=e.value,e.value==="Personalizada…"&&(Aa=l),y(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(e=>{Aa===e.dataset.identidadeCustom&&(Aa=null,e.focus(),e.select()),e.addEventListener("input",()=>{const l=e.dataset.identidadeCustom;if(l.startsWith("ficha-")||!$)return;$[`${l}Custom`]=e.value;const m=a.querySelector("[data-criacao-avancar]");m&&(m.disabled=!Ot($))}),e.addEventListener("change",()=>{const l=e.dataset.identidadeCustom;if(l.startsWith("ficha-")){const m=l.slice(6);e.value.trim()&&(Ca=null,r(h=>({ficha:{...h,[m]:e.value.trim()}})));return}$&&($[`${l}Custom`]=e.value)})}),(C=a.querySelector("#criacao-kit"))==null||C.addEventListener("change",e=>{$&&($.kit=Number(e.target.value))}),i("[data-atributo-mais]",e=>{$&&($.atributos[e.dataset.atributoMais]+=1),y()}),i("[data-atributo-menos]",e=>{$&&($.atributos[e.dataset.atributoMenos]-=1),y()}),i("[data-evolucao-pv]",()=>{$&&($.pontosPv+=1),y()}),i("[data-evolucao-pm]",()=>{$&&($.pontosPm+=1),y()}),i("[data-evolucao-pv-menos]",()=>{$&&($.pontosPv-=1),y()}),i("[data-evolucao-pm-menos]",()=>{$&&($.pontosPm-=1),y()}),i("[data-evolucao-atributo]",e=>{$&&($.atributosPares[e.dataset.evolucaoAtributo]+=1),y()}),i("[data-evolucao-refazer]",()=>{$&&($.pontosPv=0,$.pontosPm=0,$.atributosPares={FOR:0,DES:0,INT:0,VON:0}),y()}),i("[data-criacao-voltar]",()=>{$&&($.passo-=1),y()}),i("[data-criacao-avancar]",()=>{$&&($.passo+=1),N="",y()}),i("[data-criacao-criar]",async()=>{if(!$)return;const e=$,l=zt(e),m=Na(e);if(m===void 0||!Et(e.atributos,m)){N="Confira os atributos: 1 ponto de ancestralidade fora do restrito (redistribuição pode ir nele).",y();return}if(!so(l,o.papel)){N="Só o mestre cria Ameaça ou ficha acima do N1.",y();return}let h=!1;const A=await za(n,(E,R)=>{if(E)return null;h=l.tipo==="ameaca"&&!!R.donoId;const W=l.tipo==="ameaca"?null:R.donoId??(o.papel==="PLAYER"?o.id:null);return{ficha:no(l),recursos:Pt(l,wt(e),W)}},o).catch(()=>({ok:!1,truncou:!1}));N=A.ok?h?"Ameaça criada sem dono: só o mestre acessa a ficha dela.":"":"Não deu para criar: a ficha já existe ou sem permissão.",A.ok&&($=null),y()}),i("[data-subguia]",e=>{ma=e.dataset.subguia,y()}),(k=a.querySelector("#ficha-dono"))==null||k.addEventListener("change",e=>{const l=e.target.value||null;r((m,h)=>({ficha:m,recursos:{...h,donoId:l}}))}),(S=a.querySelector("#ficha-nome"))==null||S.addEventListener("change",e=>{const l=e.target.value;r(m=>({ficha:m,nome:l}))}),i("[data-xp-mais]",()=>r(e=>({ficha:{...e,xp:e.xp+1}}))),i("[data-xp-menos]",()=>r(e=>({ficha:{...e,xp:Math.max(0,e.xp-1)}}))),i("[data-exaustao-mais]",()=>r(e=>({ficha:{...e,exaustao:e.exaustao+1}}))),i("[data-exaustao-menos]",()=>r(e=>({ficha:{...e,exaustao:Math.max(0,e.exaustao-1)}}))),i("[data-ficha-passo]",e=>{const[,l,m]=e.dataset.fichaPasso.split(":");d(h=>fo(h,l,Number(m)))}),i("[data-ficha-pip]",e=>{const[,l,m]=e.dataset.fichaPip.split(":");d(h=>vo(h,l,Number(m)))}),a.querySelectorAll("[data-ficha-valor]").forEach(e=>{let l=!1;const m=()=>{if(l)return;l=!0;const[,h]=e.dataset.fichaValor.split(":"),A=e.value;e.blur(),d(E=>ho(E,h,A)??E)};e.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),m()),h.key==="Escape"&&(l=!0,e.blur(),y())}),e.addEventListener("blur",m)}),i("[data-talento-mostrar]",async e=>{var sa,_;const l=e.dataset.talentoMostrar,h=(await Ct()).get(n),A=G(h),E=A==null?void 0:A.talentos.find(jt=>jt.id===l);if(!h||!A||!E)return;if(!Ia(h,La(h),o,A.tipo)){N="Você não acessa esta ficha.",y();return}const R=(sa=a.querySelector(`[data-talento-nome="${l}"]`))==null?void 0:sa.value,W=(_=a.querySelector(`[data-talento-texto="${l}"]`))==null?void 0:_.value,pa=(R??E.nome).trim(),ia=W??E.texto,Oa=pa||"Talento";await L.broadcast.sendMessage(ra,{tipo:"talento-balao",tokenId:n,titulo:Oa,texto:ia,registrarLog:!0},{destination:"LOCAL"}).catch(()=>{})});const c=e=>r(l=>({ficha:{...l,talentos:e([...l.talentos])}}));i("[data-talento-mais]",()=>c(e=>e.length>=Fa?e:[...e,{id:B("talento"),nome:"",texto:""}])),i("[data-talento-excluir]",e=>c(l=>l.filter(m=>m.id!==e.dataset.talentoExcluir)));const u=(e,l)=>c(m=>{const h=m.findIndex(E=>E.id===e),A=h+l;return h<0||A<0||A>=m.length||([m[A],m[h]]=[m[h],m[A]]),m});i("[data-talento-cima]",e=>u(e.dataset.talentoCima,-1)),i("[data-talento-baixo]",e=>u(e.dataset.talentoBaixo,1)),i("[data-vantagem-remover]",()=>r(e=>({ficha:{...e,vantagem:!1}}))),i("[data-desvantagem-remover]",()=>r(e=>({ficha:{...e,desvantagem:!1}}))),i("[data-macro-menu]",e=>{const l=a.querySelector(`[data-macro-opcoes="${e.dataset.macroMenu}"]`);l&&(l.hidden=!l.hidden)}),i("[data-macro-inserir]",e=>{const[l,m,h]=e.dataset.macroInserir.split(":"),A=Number(m),E=a.querySelector(`[data-talento-texto="${l}"]`);if(!E)return;const R=sa=>{var _;return((_=a.querySelector(sa))==null?void 0:_.value)??""},W=h==="pm"?{tipo:"pm",quantidade:Number(R(`[data-macro-pm-qtd="${A}"]`))||1}:h==="teste"?{tipo:"teste",atributo:R(`[data-macro-atributo="${A}"]`)||"FOR"}:h==="dano"?{tipo:"dano",faces:Number(R(`[data-macro-dado="${A}"]`))||8,dados:1,area:R(`[data-macro-modo="${A}"]`)==="area",ligacao:R(`[data-macro-ligacao="${A}"]`)||void 0}:{tipo:"comum",faces:Number(R(`[data-macro-dado="${A}"]`))||8,dados:1},pa=ko(W),ia=E.selectionStart??E.value.length,Oa=E.selectionEnd??ia;E.value=E.value.slice(0,ia)+pa+E.value.slice(Oa),E.focus(),E.setSelectionRange(ia+pa.length,ia+pa.length),c(sa=>sa.map(_=>_.id===l?{..._,texto:E.value}:_))}),i("[data-macro-executar]",async e=>{var R,W;e.disabled=!0;const[l,m]=e.dataset.macroExecutar.split(":"),h=((R=a.querySelector(`[data-talento-texto="${l}"]`))==null?void 0:R.value)??"",A=Oo(h),E=A[Number(m)];E&&await L.broadcast.sendMessage(ra,{tipo:"macro-executar",tokenId:n,macro:E,indice:Number(m),macros:A,talentoNome:((W=a.querySelector(`[data-talento-nome="${l}"]`))==null?void 0:W.value)??""},{destination:"LOCAL"}).catch(()=>{})});const f=e=>{var A,E;const l=a.querySelector(`[data-talento-mostrar="${e}"]`);if(!l)return;const m=((A=a.querySelector(`[data-talento-nome="${e}"]`))==null?void 0:A.value)??"",h=((E=a.querySelector(`[data-talento-texto="${e}"]`))==null?void 0:E.value)??"";l.disabled=!(m.trim()||h.trim())};a.querySelectorAll("[data-talento-nome]").forEach(e=>{e.addEventListener("input",()=>f(e.dataset.talentoNome)),e.addEventListener("change",()=>c(l=>l.map(m=>m.id===e.dataset.talentoNome?{...m,nome:e.value}:m)))}),a.querySelectorAll("[data-talento-texto]").forEach(e=>{e.addEventListener("input",()=>f(e.dataset.talentoTexto)),e.addEventListener("change",()=>c(l=>l.map(m=>m.id===e.dataset.talentoTexto?{...m,texto:e.value}:m)))}),a.querySelectorAll("[data-rp]").forEach(e=>e.addEventListener("change",()=>r(l=>({ficha:{...l,rp:{...l.rp,[e.dataset.rp]:e.value}}})))),i("[data-equip-mais]",()=>r(e=>({ficha:{...e,equipamentos:e.equipamentos.length>=Va?e.equipamentos:[...e.equipamentos,{id:B("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),i("[data-equip-excluir]",e=>r(l=>({ficha:{...l,equipamentos:l.equipamentos.filter(m=>m.id!==e.dataset.equipExcluir)}}))),a.querySelectorAll("[data-equip-nome]").forEach(e=>e.addEventListener("change",()=>r(l=>({ficha:{...l,equipamentos:l.equipamentos.map(m=>m.id===e.dataset.equipNome?{...m,nome:e.value}:m)}})))),a.querySelectorAll("[data-equip-descricao]").forEach(e=>e.addEventListener("change",()=>r(l=>({ficha:{...l,equipamentos:l.equipamentos.map(m=>m.id===e.dataset.equipDescricao?{...m,descricao:e.value}:m)}})))),a.querySelectorAll("[data-riqueza]").forEach(e=>e.addEventListener("change",()=>{r(l=>({ficha:{...l,riquezas:{...l.riquezas,[Number(e.dataset.riqueza)]:e.value}}})).then(()=>y(!0))}));const p=e=>r(l=>({ficha:{...l,notas:e([...l.notas])}}));i("[data-nota-mais]",()=>p(e=>e.length>=Ha?e:[...e,{id:B("nota"),titulo:"",texto:""}])),i("[data-nota-excluir]",e=>p(l=>l.filter(m=>m.id!==e.dataset.notaExcluir)));const M=(e,l)=>p(m=>{const h=m.findIndex(E=>E.id===e),A=h+l;return h<0||A<0||A>=m.length||([m[A],m[h]]=[m[h],m[A]]),m});i("[data-nota-cima]",e=>M(e.dataset.notaCima,-1)),i("[data-nota-baixo]",e=>M(e.dataset.notaBaixo,1)),a.querySelectorAll("[data-nota-titulo]").forEach(e=>e.addEventListener("change",()=>p(l=>l.map(m=>m.id===e.dataset.notaTitulo?{...m,titulo:e.value}:m)))),a.querySelectorAll("[data-nota-texto]").forEach(e=>e.addEventListener("change",()=>p(l=>l.map(m=>m.id===e.dataset.notaTexto?{...m,texto:e.value}:m))));const v=(e,l={})=>{var h,A;const m=G(b);if(m){if(!Ia(b,La(b),o,m.tipo)){N="Você não acessa esta ficha.",y(!0);return}kt(),L.broadcast.sendMessage(ra,{tipo:"abrir-popup-rolagem",tokenId:n,nome:b.name||"Token",atributo:e,atributos:m.atributos,tipoRolagem:l.tipoRolagem??"teste",dadoRiqueza:l.dadoRiqueza??0,categoriaRiqueza:l.categoriaRiqueza??"",riquezas:Object.entries(m.riquezas).filter(([,E])=>E!=="—").map(([E,R])=>`${E}:${R.slice(1)}`).join(","),pa:((h=la(b))==null?void 0:h.pa)??0,par:((A=la(b))==null?void 0:A.par)??0,soMestre:!b.visible||m.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};i("[data-atributo-rolar]",e=>v(e.dataset.atributoRolar)),i("[data-riqueza-rolar]",e=>{const l=Number(e.dataset.riquezaRolar),m=G(b),h=m==null?void 0:m.riquezas[l];v(null,{tipoRolagem:"riqueza",dadoRiqueza:h&&h!=="—"?Number(h.slice(1)):0,categoriaRiqueza:String(l)})}),i("[data-subida-pv]",()=>{I&&(I.pontosPv+=1),y()}),i("[data-subida-pm]",()=>{I&&(I.pontosPm+=1),y()}),i("[data-subida-pv-menos]",()=>{I&&(I.pontosPv-=1),y()}),i("[data-subida-pm-menos]",()=>{I&&(I.pontosPm-=1),y()}),i("[data-subida-atributo]",e=>{I&&(I.atributo=e.dataset.subidaAtributo),y()}),(H=a.querySelector("#subida-talento-nome"))==null||H.addEventListener("input",e=>{I&&(I.talentoNome=e.target.value)}),(Q=a.querySelector("#subida-talento-texto"))==null||Q.addEventListener("input",e=>{I&&(I.talentoTexto=e.target.value)}),i("[data-subida-depois]",()=>{I=null,y()}),i("[data-subida-aplicar]",async()=>{var m,h;if(!I)return;const e=I;e.talentoNome=((m=a.querySelector("#subida-talento-nome"))==null?void 0:m.value)??"",e.talentoTexto=((h=a.querySelector("#subida-talento-texto"))==null?void 0:h.value)??"";const l=await za(n,(A,E)=>A?ro(A,E,e):null,o).catch(()=>({ok:!1,truncou:!1}));N=l.ok?"":"Subida recusada: confira pontos e atributo.",l.ok&&(I=null),y()})}function Dt(){try{return window.localStorage}catch{return null}}function O(){return D===null&&(D=Fo(Dt())),D}function ta(){const t=Vo(Dt(),D??[]);return t||(T="Não deu para guardar no aparelho (armazenamento cheio ou bloqueado). Exporte o arquivo para não perder."),t}function q(){F="",z()}function ie(t,o){const a=G(t);if(!a)return null;const i=la(t)??{...Mt};return ka({id:B("biblioteca"),nome:t.name||"Token",ficha:a,recursos:{...i,donoId:a.tipo==="ameaca"?null:o.papel==="PLAYER"?o.id:i.donoId},imagem:Ta(t)?t.image:null,grade:Ta(t)?t.grid:null,escala:t.scale,rotacao:t.rotation})}function se(t){return ka({id:B("biblioteca"),nome:t.name||"Token",ficha:t.metadata[$t],recursos:t.metadata[gt],imagem:Ta(t)?t.image:null,grade:Ta(t)?t.grid:null,escala:t.scale,rotacao:t.rotation})}const ft={url:"https://ilsanfer.github.io/Degraus-de-Dados/icon.png",mime:"image/png",width:200,height:200};function vt(t,o,a,i,s,n){const{grade:b,escala:r}=Go(t,ft),c=Ft(t.imagem??ft,b).name(o).layer("CHARACTER").position(n).scale(r).rotation(t.rotacao).visible(s).build();return c.metadata[$t]=Wa({...a,tokenId:c.id}),c.metadata[gt]=at(i),c}function ne(t){return t.imagem?`<img class="retrato" src="${x(t.imagem.url)}" alt="" loading="lazy" decoding="async" />`:`<span class="retrato retrato-letra">${x(t.nome.slice(0,1).toUpperCase())}</span>`}function re(t){const o=t.ficha,a=t.recursos,i=(s,n,b,r,d)=>`
    <label class="bib-campo">${n}
      <input type="number" data-bib-editar="${s}" value="${b}"
        min="${r}" max="${d}" /></label>`;return`<div class="ficha-cartao bib-editor">
    <div class="linha-espaco"><strong>Editar guardada</strong>
      <span class="chip">${o.tipo==="jogador"?"Jogador":`Ameaça · ${ea[o.categoria??"comum"]}`}</span></div>
    <p class="ficha-dica">Editar a guardada não mexe nos tokens já em cena.
      Talentos, equipamentos e notas ficam como estão — ajuste-os
      invocando, editando na ficha e salvando de novo.</p>
    <label class="ficha-rotulo">Nome</label>
    <input class="ficha-campo" data-bib-editar="nome"
      maxlength="${V}" value="${x(t.nome)}" />
    <div class="bib-grade">
      ${i("nivel","N",o.nivel,1,12)}
      ${i("xp","XP",o.xp,0,999)}
      ${i("exaustao","Exaustão",o.exaustao,0,99)}
      ${Y.map(s=>i(`atributo-${s}`,s,o.atributos[s],-1,4)).join("")}
    </div>
    ${["ancestralidade","origem","profissao"].map(s=>`
      <label class="ficha-rotulo">${s==="ancestralidade"?"Ancestralidade":s==="origem"?"Origem":"Profissão"}</label>
      <input class="ficha-campo" data-bib-editar="${s}"
        maxlength="${V}" value="${x(o[s])}" />`).join("")}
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
  </div>`}function ce(t,o,a){const i=O(),s=_a(i,o,Ua,Ja),n=(a==null?void 0:a.length)===1?t.get(a[0]):void 0,b=!!n&&ga(t,o).some(c=>c.id===n.id)&&!!G(n),r=[["tudo","Tudo"],["jogadores","Jogadores"],["ameacas","Ameaças"],["chefes","Chefes"]],d=s.map(c=>{const u=c.ficha,f=c.recursos;return`<div class="bastidor-linha bib-linha">
      ${ne(c)}
      <span class="bastidor-textos">
        <span class="nome">${x(c.nome)}</span>
        <span class="sub">${u.tipo==="jogador"?"Jogador":`Ameaça · ${ea[u.categoria??"comum"]}`} · N ${u.nivel}
          · PV ${f.pv}/${f.pvMax} · PM ${f.pm}/${f.pmMax}
          · PA ${f.pa}/${f.paMax} · PR ${f.par}/${f.parMax}</span>
      </span>
      <span class="bib-acoes">
        <button class="controle principal" data-bib-invocar="${c.id}">Invocar</button>
        <button class="controle" data-bib-editar-abrir="${c.id}">Editar</button>
        ${na===c.id?`<button class="controle bib-apagar" data-bib-apagar-confirmar="${c.id}">Apagar mesmo</button>
             <button class="controle" data-bib-apagar-cancelar>Não</button>`:`<button class="controle" data-bib-apagar="${c.id}">Apagar</button>`}
      </span>
    </div>${oa===c.id?re(c):""}`}).join("");return`
    <button class="controle principal bib-largo" data-bib-salvar-selecionado
      ${b?"":"disabled"}>
      Salvar ficha do token selecionado</button>
    ${b?"":`<p class="ficha-dica">Selecione um token com ficha
      na mesa para salvar aqui.</p>`}
    ${X?`<div class="ficha-cartao">
      <p class="ficha-dica">Já existe “${x(X.nome)}”
        na biblioteca. Substituir a guardada ou salvar nova cópia?</p>
      <div class="ficha-acoes">
        <button class="controle" data-bib-salvar-cancelar>Cancelar</button>
        <button class="controle" data-bib-salvar-copia>Nova cópia</button>
        <button class="controle principal" data-bib-salvar-substituir>Substituir</button>
      </div></div>`:""}
    <input class="ficha-campo" id="busca-biblioteca" placeholder="Buscar na biblioteca…"
      maxlength="${V}"
      value="${x(Ua)}" autocomplete="off" />
    <div class="subguias bib-filtros">${r.map(([c,u])=>`<button data-bib-filtro="${c}"
        class="${Ja===c?"on":""}">${u}</button>`).join("")}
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
      invocar aparece como salvou${o.papel==="GM"?"; Ameaça surge invisível":""}.</p>
    ${T?`<div class="mensagem">${x(T)}</div>`:""}
    <div id="lista-biblioteca">${d||`<p class="vazio grande">Nenhuma ficha aqui ainda. Salve a do
        token selecionado, importe um arquivo ou carregue do Owlbear.</p>`}</div>`}function le(t,o,a,i,s){var v;const n=ua("bastidores"),b=`<div class="subguias bib-subguias">
    <button data-bastidor-subguia="tokens"
      class="${va==="tokens"?"on":""}">Tokens</button>
    <button data-bastidor-subguia="biblioteca"
      class="${va==="biblioteca"?"on":""}">Biblioteca</button>
  </div>`;if(va==="biblioteca"){const P=`<div class="bastidores">${b}${ce(t,o,s)}</div>`;if(P===F)return;F=P;const g=document.activeElement,C=(g==null?void 0:g.id)==="busca-biblioteca"?g.selectionStart:null,k=n.scrollTop;if(n.innerHTML=P,n.scrollTop=k,ja(n,t,o,i,s),C!==null){const S=n.querySelector("#busca-biblioteca");S==null||S.focus(),S==null||S.setSelectionRange(C,C)}return}const r=ga(t,o),d=new Map(i.map(P=>[P.id,P.name])),c=r.filter(P=>(P.name||"").toLowerCase().includes(Da.trim().toLowerCase())).map(P=>{const g=G(P),C=la(P),k=uo(a,P.id),S=La(P),H=o.papel!=="GM"?"":`<label class="bastidor-dono">Dono
            <select data-bastidor-dono="${P.id}"
              data-dono-atual="${x(S??"")}"
              aria-label="Dono de ${x(P.name||"Token")}">
              <option value="" ${S?"":"selected"}>Mestre</option>
              ${S&&!d.has(S)?`<option value="${x(S)}" selected>Jogador (fora da sala)</option>`:""}
              ${i.filter(Q=>Q.role!=="GM").map(Q=>`<option value="${x(Q.id)}" ${S===Q.id?"selected":""}>${x(Q.name)}</option>`).join("")}
            </select>
          </label>`;return`<div class="bastidor-linha">
        <button class="bastidor-abrir" data-bastidor-token="${P.id}">
        ${Ho(P,P.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${x(P.name||"Token")}</span>
          <span class="sub">${g?`${g.tipo==="jogador"?"Jogador":`Ameaça · ${ea[g.categoria??"comum"]}`} · N ${g.nivel}`:"Sem ficha"}
          ${k?` · ${po(k.grupo)}`:""}
          ${o.papel==="GM"?"":S?` · dono: ${x(d.get(S)??"jogador")}`:" · dono: mestre"}
          ${P.visible?"":" · oculto"}</span>
          ${C?`<span class="sub">PV ${C.pv}/${C.pvMax} · PM ${C.pm}/${C.pmMax} · PA ${C.pa}/${C.paMax} · PR ${C.par}/${C.parMax}</span>`:""}
        </span>
        </button>
        ${g?"":`<button class="controle principal"
          data-bastidor-criar="${P.id}">Criar ficha</button>`}
        ${H}
      </div>`}).join(""),u=`<div class="bastidores">${b}
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      maxlength="${V}"
      value="${x(Da)}" autocomplete="off" />
    <p class="ficha-dica">${o.papel==="GM"?`${r.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${c||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(u===F)return;F=u;const f=document.activeElement,p=n.querySelector("#lista-bastidores");if(f&&n.contains(f)&&f.id==="busca-bastidores"&&p){p.innerHTML=c||'<p class="vazio grande">Nenhum token acessível.</p>',ja(n,t,o,i,s);return}const M=n.scrollTop;n.innerHTML=u,n.scrollTop=M,(v=n.querySelector("#busca-bastidores"))==null||v.addEventListener("input",P=>{Da=P.target.value,F="",z()}),ja(n,t,o,i,s)}function ja(t,o,a,i,s){t.querySelectorAll("[data-bastidor-subguia]").forEach(b=>b.addEventListener("click",()=>{va=b.dataset.bastidorSubguia,T="",q()}));const n=b=>{j=b,$=null,I=null,N="",w="ficha",it(),Ra=0,y()};t.querySelectorAll("[data-bastidor-token]").forEach(b=>b.addEventListener("click",()=>n(b.dataset.bastidorToken))),t.querySelectorAll("[data-bastidor-criar]").forEach(b=>b.addEventListener("click",()=>n(b.dataset.bastidorCriar))),va==="biblioteca"&&de(t,o,a,s),a.papel==="GM"&&t.querySelectorAll("[data-bastidor-dono]").forEach(b=>b.addEventListener("change",async()=>{const r=b.dataset.bastidorDono,d=b.value||null;if(!(d===null||d===b.dataset.donoAtual||i.some(u=>u.id===d&&u.role!=="GM"))){z();return}await St(r,u=>({...u,donoId:d}),a).catch(()=>!1),F="",z()}))}function de(t,o,a,i){var b;const s=(r,d)=>t.querySelectorAll(r).forEach(c=>c.addEventListener("click",()=>d(c)));(b=t.querySelector("#busca-biblioteca"))==null||b.addEventListener("input",r=>{Ua=r.target.value,q()}),s("[data-bib-filtro]",r=>{Ja=r.dataset.bibFiltro,q()}),s("[data-bib-salvar-selecionado]",()=>{const r=(i==null?void 0:i.length)===1?o.get(i[0]):void 0;if(!r||!ga(o,a).some(u=>u.id===r.id))return;const d=ie(r,a);if(!d)return;O().find(u=>Z(u,a)&&u.nome.trim().toLowerCase()===d.nome.trim().toLowerCase())?(X=d,T=""):(D=xa(O(),d),ta()&&(T=`“${d.nome}” guardada na biblioteca.`)),q()}),s("[data-bib-salvar-substituir]",()=>{const r=X;if(!r)return;const d=O().find(c=>Z(c,a)&&c.nome.trim().toLowerCase()===r.nome.trim().toLowerCase());D=xa(O(),r,d==null?void 0:d.id),X=null,ta()&&(T=`“${r.nome}” substituída na biblioteca.`),q()}),s("[data-bib-salvar-copia]",()=>{const r=X;r&&(D=xa(O(),r),X=null,ta()&&(T=`Nova cópia de “${r.nome}” guardada.`),q())}),s("[data-bib-salvar-cancelar]",()=>{X=null,q()}),s("[data-bib-invocar]",async r=>{const d=O().find(u=>u.id===r.dataset.bibInvocar);if(!d)return;const c=Bo(d,[...o.values()].map(u=>u.name||""),a);if(!c){T="Você só invoca as suas fichas de Jogador.",q();return}try{const[u,f]=await Promise.all([L.viewport.getWidth(),L.viewport.getHeight()]),p=await L.viewport.inverseTransformPoint({x:u/2,y:f/2}),M=await L.scene.grid.snapPosition(p).catch(()=>p),v=vt(d,c.nome,c.ficha,c.recursos,c.visivel,M);await L.scene.items.addItems([v]),await L.player.select([v.id],!0).catch(()=>{}),T=c.visivel?`“${c.nome}” invocada no centro da vista, como salvou.`:`“${c.nome}” invocada invisível, como salvou.`}catch{T="Não deu para invocar nesta cena."}q()}),s("[data-bib-editar-abrir]",r=>{oa=r.dataset.bibEditarAbrir,na=null,q()}),s("[data-bib-editar-cancelar]",()=>{oa=null,q()}),s("[data-bib-editar-salvar]",r=>{const d=O().find(p=>p.id===r.dataset.bibEditarSalvar);if(!d||!Z(d,a))return;const c=p=>{var M;return((M=t.querySelector(`[data-bib-editar="${p}"]`))==null?void 0:M.value)??""},u=(p,M)=>{const v=Number(c(p));return Number.isFinite(v)?v:M},f=ka({...d,nome:c("nome").trim()||d.nome,ficha:{...d.ficha,nivel:u("nivel",d.ficha.nivel),xp:u("xp",d.ficha.xp),exaustao:u("exaustao",d.ficha.exaustao),ancestralidade:c("ancestralidade"),origem:c("origem"),profissao:c("profissao"),atributos:Object.fromEntries(Y.map(p=>[p,u(`atributo-${p}`,d.ficha.atributos[p])]))},recursos:{...d.recursos,pv:u("pv",d.recursos.pv),pvMax:u("pvMax",d.recursos.pvMax),pm:u("pm",d.recursos.pm),pmMax:u("pmMax",d.recursos.pmMax),pa:u("pa",d.recursos.pa),paMax:u("paMax",d.recursos.paMax),par:u("par",d.recursos.par),parMax:u("parMax",d.recursos.parMax),donoId:d.ficha.tipo==="ameaca"?null:a.papel==="PLAYER"?a.id:d.recursos.donoId}});f&&(D=xa(O(),f,d.id),oa=null,ta()&&(T=`“${f.nome}” atualizada na biblioteca.`),q())}),s("[data-bib-apagar]",r=>{na=r.dataset.bibApagar,q()}),s("[data-bib-apagar-cancelar]",()=>{na=null,q()}),s("[data-bib-apagar-confirmar]",r=>{const d=O().find(c=>c.id===r.dataset.bibApagarConfirmar);!d||!Z(d,a)||(D=O().filter(c=>c.id!==d.id),na=null,oa===d.id&&(oa=null),ta()&&(T=`“${d.nome}” apagada da biblioteca.`),q())});const n=t.querySelector("#bib-arquivos");s("[data-bib-importar]",()=>n==null?void 0:n.click()),n==null||n.addEventListener("change",async()=>{const r=[...n.files??[]];if(!r.length)return;let d=0,c=0,u=0;for(const f of r){if(f.size>20*1024*1024){u+=1;continue}const p=Rt(await f.text()),M=p.filter(P=>Z(P,a));u+=p.length-M.length;const v=dt(O(),M);D=v.entradas,d+=v.adicionadas,c+=v.repetidas}ta()&&(T=`Importação: ${d} ficha(s) nova(s)`+(c?`, ${c} repetida(s)`:"")+(u?`, ${u} recusada(s)`:"")+"."),q()}),s("[data-bib-exportar]",()=>{const r=_a(O(),a,"","tudo"),d=new Blob([qt(r)],{type:"application/json"}),c=URL.createObjectURL(d),u=document.createElement("a");u.href=c,u.download="degraus-de-dados-biblioteca.json",u.click(),setTimeout(()=>URL.revokeObjectURL(c),1e3),T=`Arquivo exportado com ${r.length} ficha(s).`,q()}),s("[data-bib-owlbear-guardar]",async()=>{const r=_a(O(),a,"","tudo");if(!r.length){T="Biblioteca vazia: nada para guardar no Owlbear.",q();return}try{const d=r.map((c,u)=>vt(c,c.nome,c.ficha,c.recursos,!0,{x:u%5*300,y:Math.floor(u/5)*300}));await L.assets.uploadScenes([{name:"Biblioteca Degraus",grid:{dpi:150,style:{lineType:"SOLID",lineOpacity:.4,lineColor:"LIGHT",lineWidth:1},type:"SQUARE",measurement:"CHEBYSHEV",scale:"5ft"},fog:{filled:!1,style:{color:"#000"}},items:d}]),T=`Biblioteca guardada no Owlbear (${r.length} ficha(s)). Guardar de novo gera cena nova: apague a antiga no drive.`}catch{T="Não deu para guardar no Owlbear."}q()}),s("[data-bib-owlbear-carregar]",async()=>{try{const r=await L.assets.downloadScenes(!1,"Biblioteca Degraus");if(!r.length)T="Nenhuma cena escolhida.";else{const c=r[0].items.map(se).filter(f=>!!f).filter(f=>Z(f,a)),u=dt(O(),c);D=u.entradas,ta()&&(T=`Do Owlbear: ${u.adicionadas} ficha(s) nova(s), ${u.repetidas} repetida(s).`)}}catch{T="Não deu para carregar do Owlbear."}q()})}function Qa(t,o,a,i){var c;const s=ua("dados");if(t&&o){const u=ga(t,o).filter(v=>G(v)),f=Zt(a,u.map(v=>v.id)),p=f?t.get(f):void 0,M=p?G(p):null;if(Xa=p&&M?{id:p.id,nome:p.name||"Token"}:null,p&&M){const v=la(p),P={pa:(v==null?void 0:v.pa)??0,par:(v==null?void 0:v.par)??0},g=i?mo(i,p.id,P):P.par>0?"par":P.pa>0?"pa":null,C={nome:p.name||"Token",valores:M.atributos,riquezasFicha:new Map(Object.entries(M.riquezas).filter(([,S])=>S!=="—").map(([S,H])=>[Number(S),Number(H.slice(1))])),custo:g?{recurso:g==="par"?"PR":"PA",saldo:P[g]}:null,soMestre:!p.visible||M.tipo==="ameaca"},k=JSON.stringify([p.id,C.nome,C.valores,[...C.riquezasFicha],C.custo,C.soMestre]);if(J&&Ea===p.id){k!==ba&&(ba=k,J.atualizar(C));return}Ea=p.id,ba=k,ca=`menu-dados:${p.id}`,s.innerHTML="",J=$o(s,{tokenId:p.id,atributoDefinido:null,livre:!1,travado:!1,tipoInicial:"teste",areaInicial:"",danoModoInicial:null,macroContexto:"",categoriaRiquezaInicial:2,dadoRiquezaInicial:0,modificadorInicial:K,mostrarModificador:!0,selecaoInicial:U,confirmacaoRiqueza:null,confirmarRiquezaExterna:!0,envolverPopup:!1,...C},{onCancelar:()=>J==null?void 0:J.reiniciar(),onFechar:()=>{},onMudou:S=>{U=S.selecao,K=S.modificador,Pa()}}),J.desenhar();return}}if(Xa)return;J=null,Ea=null,ba="";const n=ct(U)===0,r=`<div class="guia-dados">
    <span class="seletor-dica">Rolagem avulsa — selecione um token com ficha para Teste/Dano/Riqueza</span>
    <span class="seletor-dados">${It.map(u=>{const f=U[u]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${u}"
          data-dado-guia="${u}"
          style="background:${Eo[u]}"
          title="d${u}: clique adiciona, clique direito tira"
          aria-label="Adicionar um d${u} ao conjunto">${u}</button>
        ${f>0?`<span class="seletor-selo">${f}</span>
        <button class="seletor-tirar" data-dado-guia-tirar="${u}"
          aria-label="Tirar um d${u} do conjunto">−</button>`:""}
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
      <strong>${yo(U,K)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${n?"disabled":""}>🎲 Rolar</button>
  </div>`;if(r===ca)return;ca=r,s.innerHTML=r;const d=(u,f)=>{U=So(U,u,f),Qa(),Pa()};s.querySelectorAll("[data-dado-guia]").forEach(u=>{const f=Number(u.dataset.dadoGuia);u.addEventListener("click",()=>d(f,1)),u.addEventListener("contextmenu",p=>{p.preventDefault(),d(f,-1)})}),s.querySelectorAll("[data-dado-guia-tirar]").forEach(u=>u.addEventListener("click",()=>d(Number(u.dataset.dadoGuiaTirar),-1))),s.querySelectorAll("[data-modificador]").forEach(u=>u.addEventListener("click",()=>{K=Mo(K,Number(u.dataset.modificador)),Qa(),Pa()})),(c=s.querySelector("[data-dados-rolar]"))==null||c.addEventListener("click",()=>{ct(U)!==0&&L.broadcast.sendMessage(ra,{tipo:"abrir-popup-rolagem",tokenId:"",nome:kt(),atributo:null,atributos:{},tipoRolagem:"comum",selecao:Object.entries(U).filter(([,u])=>u>0).map(([u,f])=>`${u}:${f}`).join(","),modificador:K,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})})}async function ue(){const t=++bt,o=[da,F,ca],[a,i,s,n,b]=await Promise.all([xo(),Ct(),Uo(),L.player.getSelection(),_o()]);if(t!==bt)return;const r=b.find(c=>c.id===s.id);r!=null&&r.name&&(ya=r.name),w==="ficha"&&oe(i,s,n,b),w==="bastidores"&&le(i,s,a,b,n),w==="dados"&&Qa(i,s,n,a),(o[0]!==da||o[1]!==F||o[2]!==ca||w!==mt)&&(mt=w,Pa())}let Ba=0,Ga=null;async function pe(){var t,o;if(!(yt(!1,(t=document.activeElement)==null?void 0:t.tagName)&&((o=document.activeElement)!=null&&o.classList.contains("mini-valor"))))try{await Promise.race([qo("desenhos-painel",ue),new Promise((a,i)=>setTimeout(()=>i(new Error("leitura demorou")),3e3))]),Ba=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),Ba<10&&Ga===null&&(Ba+=1,Ga=setTimeout(()=>{Ga=null,z()},600))}}const me=Yt(pe,50);function z(t=!0){var o,a;yt(!1,(o=document.activeElement)==null?void 0:o.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))||me(t)}let ht=!1;L.onReady(()=>{if(ht)return;ht=!0,Io();let t="";L.scene.onMetadataChange(s=>{const n=Ut(s,Bt,{incluirHistorico:!1});n!==t&&(t=n,z(!1))});let o="";L.scene.items.onChange(s=>{Lo("eventos-itens");const n=To("impressao-itens",()=>ut.impressao(s,Gt,{tokenFichaId:w==="ficha"?j:null}));n!==o&&(o=n,z(!1))});let a="";L.player.onChange(s=>{fa={id:s.id,papel:s.role};const n=Jt(s);n!==a&&(a=n,z(!1))});let i="";L.party.onChange(s=>{Ma=s.map(b=>({id:b.id,name:b.name,role:b.role}));const n=Xt(s);n!==i&&(i=n,z(!1))}),L.scene.onReadyChange(s=>{s&&(ut.limpar(),$=null,I=null,N="",T="",oa=null,na=null,X=null,da="",F="",ca="",Xa=null,J=null,Ea=null,ba="",z())}),z()});
