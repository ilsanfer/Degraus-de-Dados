import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as L,c as Dt,b as wt,d as fa,Q as jt,h as vt,a as ht}from"./constantes-BI7h32Py.js";import{b as B,e as Wa,n as Bt,h as Gt,j as Ft,k as Vt,l as Ht,o as _t,q as Ut,c as Jt,r as Xt,p as Ta,M as V,R as ea,A as Y,s as $t,u as Yt,v as Qt,w as gt,O as Ka,P as Za,K as it,x as za,y as Wt,z as Kt,B as st,C as nt,D as xt,E as Zt,F as At,G as Fa,H as $a,I as ao,J as to,L as oo,N as eo,Q as Va,S as Ha,T as io,U as so,V as no}from"./reconciliacao-lhkYsVQh.js";import{n as at,_ as Et,P as Pt,b as ro,G as co,r as lo,v as uo,a1 as po,a2 as mo,a0 as bo}from"./iniciativa-C4WU4NNr.js";import{m as fo}from"./menu-rolagem-Durfw-yi.js";import{l as vo,t as yt,q as ho,f as G,r as ca,d as Ia,b as Mt,e as Da}from"./combate-D-FMk92q.js";import{C as $o,c as rt,d as Ct,e as go,p as xo,f as Ao,s as Eo,h as Po}from"./rolador-CwivTJaM.js";import{e as yo,c as Mo,m as Co,a as So}from"./contadores-CSMbTEHT.js";import{i as To,r as Io,t as Lo,h as qo}from"./macros-Cm6QLfAI.js";import{e as Ro}from"./texto-sentFWZL.js";function La(t){return t.type==="IMAGE"}const St="degraus-de-dados-biblioteca",Tt="com.degraus-de-dados.recursos/biblioteca-v1",tt=1e3,aa=(t,o,a,i)=>{const s=Number(t);return Number.isFinite(s)?Math.max(a,Math.min(i,s)):o};function No(t){if(!t||typeof t!="object")return null;const o=t;return typeof o.url!="string"||!/^https?:\/\//.test(o.url)?null:{url:o.url.slice(0,4e3),mime:typeof o.mime=="string"&&o.mime.startsWith("image/")?o.mime.slice(0,100):"image/png",width:Math.round(aa(o.width,200,1,2e4)),height:Math.round(aa(o.height,200,1,2e4))}}function ko(t){var a,i;if(!t||typeof t!="object")return null;const o=t;return{dpi:aa(o.dpi,200,1,1e4),offset:{x:aa((a=o.offset)==null?void 0:a.x,0,-1e5,1e5),y:aa((i=o.offset)==null?void 0:i.y,0,-1e5,1e5)}}}function ka(t){var n,m;if(!t||typeof t!="object")return null;const o=t,a=Bt(o.ficha);if(!a)return null;const i=Gt(a);if(!i)return null;const s=at(o.recursos);return i.ficha.tipo==="ameaca"&&(s.donoId=null),{id:typeof o.id=="string"&&o.id?o.id.slice(0,200):B("biblioteca"),nome:(typeof o.nome=="string"?o.nome:"").trim().slice(0,200)||"Token",ficha:i.ficha,recursos:s,imagem:No(o.imagem),grade:ko(o.grade),escala:{x:aa((n=o.escala)==null?void 0:n.x,1,.01,100),y:aa((m=o.escala)==null?void 0:m.y,1,.01,100)},rotacao:aa(o.rotacao,0,-3600,3600)}}function Oo(t){const o=Array.isArray(t)?t:t&&typeof t=="object"&&Array.isArray(t.entradas)?t.entradas:[],a=[];for(const i of o.slice(0,tt)){const s=ka(i);s&&a.push(s)}return a}function It(t,o=new Date().toISOString()){return JSON.stringify({formato:St,versao:1,exportadoEm:o,entradas:t.map(a=>({id:a.id,nome:a.nome,ficha:Wa(a.ficha),recursos:a.recursos,imagem:a.imagem,grade:a.grade,escala:a.escala,rotacao:a.rotacao}))},null,2)}function Lt(t){let o;try{o=JSON.parse(t)}catch{return[]}if(o&&typeof o=="object"&&!Array.isArray(o)){const a=o.formato;if(a!==void 0&&a!==St)return[]}return Oo(o)}const ct=t=>JSON.stringify([t.nome,Wa(t.ficha),t.recursos,t.imagem]);function lt(t,o){const a=[...t],i=new Set(a.map(ct)),s=new Set(a.map(r=>r.id));let n=0,m=0;for(const r of o){if(a.length>=tt)break;const u=ct(r);if(i.has(u)){m+=1;continue}const b=s.has(r.id)?{...r,id:B("biblioteca")}:r;a.push(b),s.add(b.id),i.add(u),n+=1}return{entradas:a,adicionadas:n,repetidas:m}}function Z(t,o){return o.papel==="GM"?!0:t.ficha.tipo==="jogador"&&(t.recursos.donoId===null||t.recursos.donoId===o.id)}function _a(t,o,a,i){const s=a.trim().toLowerCase();return t.filter(n=>Z(n,o)).filter(n=>i==="tudo"||i==="jogadores"&&n.ficha.tipo==="jogador"||i==="ameacas"&&n.ficha.tipo==="ameaca"||i==="chefes"&&n.ficha.tipo==="ameaca"&&n.ficha.categoria==="chefe").filter(n=>!s||n.nome.toLowerCase().includes(s)||n.ficha.ancestralidade.toLowerCase().includes(s)||n.ficha.origem.toLowerCase().includes(s)||n.ficha.profissao.toLowerCase().includes(s)).sort((n,m)=>n.nome.localeCompare(m.nome,"pt-BR"))}function xa(t,o,a){return a?t.map(i=>i.id===a?{...o,id:a}:i):t.length>=tt?t:[...t,o]}function zo(t,o,a){if(!Z(t,a))return null;const i=t.ficha.tipo==="ameaca";return{nome:o.some(n=>n.trim().toLowerCase()===t.nome.trim().toLowerCase())?Ft(t.nome,o):t.nome,visivel:!i,ficha:{...t.ficha,id:B("ficha"),tokenId:"",talentos:t.ficha.talentos.map(n=>({...n,id:B("talento")})),equipamentos:t.ficha.equipamentos.map(n=>({...n,id:B("equipamento")})),notas:t.ficha.notas.map(n=>({...n,id:B("nota")})),atributos:{...t.ficha.atributos},riquezas:{...t.ficha.riquezas},rp:{...t.ficha.rp}},recursos:at({...t.recursos,donoId:i?null:a.papel==="PLAYER"?a.id:t.recursos.donoId})}}function Do(t){if(!t)return[];try{const o=t.getItem(Tt);return o?Lt(o):[]}catch{return[]}}function wo(t,o){if(!t)return!1;try{return t.setItem(Tt,It(o)),!0}catch{return!1}}const ot=document.getElementById("app"),dt=Jt();document.body.classList.add("painel-plugin");const qa=new URLSearchParams(location.search);let z=["ficha","bastidores","dados"].includes(qa.get("guia"))?qa.get("guia"):"ficha",j=qa.get("token")||null;const jo=qa.get("instancia")||"";ot.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const da=t=>document.getElementById(`guia-${t}`);function et(){ot.querySelectorAll("[data-guia]").forEach(t=>{const o=t.dataset.guia===z;t.classList.toggle("ativa",o),t.setAttribute("aria-selected",String(o))}),["ficha","bastidores","dados"].forEach(t=>{da(t).hidden=t!==z})}ot.querySelectorAll("[data-guia]").forEach(t=>t.addEventListener("click",()=>{z!==t.dataset.guia&&(z=t.dataset.guia,et(),Ra=0,D())}));et();let Ra=0,ut=null,pt=null;function Ea(t=!1){requestAnimationFrame(()=>{const o=document.querySelector(".painel-shell");if(!o)return;const a=da(z),i=[o,a].map(m=>m?{height:m.style.height,flex:m.style.flex,overflowY:m.style.overflowY}:null),s=a.scrollTop;o.style.height="auto",a.style.height="auto",a.style.flex="0 0 auto",a.style.overflowY="visible";const n=Math.ceil(o.offsetHeight)+12;[o,a].forEach((m,r)=>{const u=i[r];m&&u&&(m.style.height=u.height,m.style.flex=u.flex,m.style.overflowY=u.overflowY)}),a.scrollTop=s,!(Math.abs(n-Ra)<=2&&z===ut)&&(Ra=n,ut=z,L.broadcast.sendMessage(fa,{tipo:"painel-altura",altura:n,guia:z,token:j,instancia:jo},{destination:"LOCAL"}).catch(()=>{}))})}let mt=0;const x=Ro;function Bo(t,o){var i;const a=t&&t.type==="IMAGE"?(i=t.image)==null?void 0:i.url:void 0;return a?`<img class="retrato" src="${x(a)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${x(o.slice(0,1).toUpperCase())}</span>`}let pa="jogo",N="",wa="",va="tokens",w=null,Ua="",Ja="tudo",I="",oa=null,na=null,X=null,U=Eo(),K=0,ra="",Xa=null,J=null,Pa=null,ma="",ya=null,Ma=null,ba=null;async function Go(){if(Ma)return Ma;const o=(await L.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role}));return o.length&&(Ma=o),o}async function Fo(){return ba||(ba=await ho(),ba)}function qt(){return ya||(L.player.getName().then(t=>{t&&(ya=t)}).catch(()=>{}),"Jogador")}let Ca=null,la="",F="",Ya=!1,Aa=null,g=null;const Vo=t=>({tokenId:t,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",atributoRestritoPersonalizado:null,origem:Ka[0],origemCustom:"",profissao:Za[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let T=null;const ha=(t,o)=>t==="Personalizada…"?o.trim():t,Rt=t=>["ancestralidade","origem","profissao"].every(o=>ha(t[o],t[`${o}Custom`])!=="")&&Na(t)!==void 0,Na=t=>to(t.ancestralidade,t.atributoRestritoPersonalizado,t.ancestralidade==="Personalizada…");function ga(t,o){return[...t.values()].filter(a=>a.layer==="CHARACTER").filter(a=>{var i;return Ta(a,Ia(a),o,((i=G(a))==null?void 0:i.tipo)??null)}).sort((a,i)=>(a.name||"").localeCompare(i.name||"","pt-BR"))}function Ho(t,o){var i;const a=t.type==="IMAGE"?(i=t.image)==null?void 0:i.url:void 0;return a?`<img class="ficha-token" src="${x(a)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${x(o.slice(0,1).toUpperCase())}</span>`}function Sa(t,o,a,i,s){return`<label class="ficha-rotulo">${o}</label>
  <select class="ficha-campo" data-identidade="${t}">
    ${[...a,"Personalizada…"].map(n=>`<option ${n===i?"selected":""}>${x(n)}</option>`).join("")}
  </select>
  ${i==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${t}"
        maxlength="${V}"
        placeholder="Escreva a sua opção" value="${x(s)}" />`:""}`}function _o(t,o){(!g||g.tokenId!==t.id)&&(g=Vo(t.id));const a=g;o.papel!=="GM"&&(a.tipo!=="jogador"||a.nivel!==1)&&(a.tipo="jogador",a.nivel=1,a.passo=Math.min(a.passo,4));const i=a.tipo==="ameaca"&&a.nivel>1?5:4,s=`<div class="criacao-passos">${Array.from({length:i},(f,l)=>`<i class="${l<a.passo?"on":""}"></i>`).join("")}</div>`;let n="";if(a.passo===1)n=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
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
    ${Sa("ancestralidade","Ancestralidade",gt,a.ancestralidade,a.ancestralidadeCustom)}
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
    <select class="ficha-campo" id="criacao-kit">${it.map((f,l)=>`<option value="${l}" ${a.kit===l?"selected":""}>${x(f.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const f=ha(a.ancestralidade,a.ancestralidadeCustom),l=Na(a)??null,M=1-za(a.atributos);n=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">1 ponto de ancestralidade${l?`; ${l} é o restrito de ${x(f)} e não recebe esse ponto — nele só entra redistribuição`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${M}</strong></p>
    <div class="ficha-atributos">${Y.map($=>`
      <div class="ficha-atributo"><span>${$}${$===l?" · restrito":""}</span>
      <b>${a.atributos[$]>0?"+":""}${a.atributos[$]}</b>
      <small>CD ${$t(a.atributos[$])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${$}" ${Wt(a.atributos,$)?"":"disabled"}>−</button>
        <button data-atributo-mais="${$}" ${Kt(a.atributos,$,l)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&i===5){const l=st(a)-a.pontosPv-a.pontosPm,M=nt(a.nivel),$=za(a.atributosPares);n=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${ea[a.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${l} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${l<=0?"disabled":""}>PV + (${a.pontosPv})</button>
        <button data-evolucao-pm ${l<=0?"disabled":""}>PM + (${a.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
        <button data-evolucao-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${M-$} restantes</span></div>
      <div class="escolha-4">${Y.map(E=>{const h=a.atributos[E]+a.atributosPares[E];return`<button data-evolucao-atributo="${E}"
          ${$>=M||h>=4?"disabled":""}>${E} + (${h>0?"+":""}${h})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const f=kt(a),l=xt(f,Nt(a),null);n=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${ea[a.categoria]}`}
    · ${x(f.ancestralidade)} · ${x(f.origem)} · ${x(f.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${l.pvMax}</b></div>
      <div>PM<b>${l.pmMax}</b></div><div>PA<b>${l.paMax}</b></div>
      <div>PR<b>${l.parMax}</b></div>
    </div>
    <p class="ficha-dica">${Zt(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${x(it[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const m=Rt(a),r=Na(a),u=r!==void 0&&At(a.atributos,r),b=i<5||a.pontosPv+a.pontosPm===st(a)&&za(a.atributosPares)===nt(a.nivel),p=a.passo===1?!0:a.passo===2?m:a.passo===3?u:b;return`${s}${n}
  ${N?`<div class="mensagem">${x(N)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<i?`<button class="controle principal" data-criacao-avancar ${p?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${p?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Nt(t){return{pv:t.atributosPares.FOR+t.atributosPares.DES,pm:t.atributosPares.INT+t.atributosPares.VON}}function kt(t){const o={...t.atributos};for(const a of Y)o[a]+=t.atributosPares[a];return{tipo:t.tipo,categoria:t.tipo==="ameaca"?t.categoria:null,nivel:t.tipo==="jogador"?1:t.nivel,ancestralidade:ha(t.ancestralidade,t.ancestralidadeCustom),origem:ha(t.origem,t.origemCustom),profissao:ha(t.profissao,t.profissaoCustom),atributos:o,pontosPv:t.pontosPv,pontosPm:t.pontosPm,kit:t.tipo==="jogador"?t.kit:null}}function Uo(t,o,a){const i=a?"":"disabled",s=(m,r,u,b)=>`
    <span class="mini-recurso" title="${b} ${r}/${u}">
      <span class="mini-rotulo">${b}</span>
      <button class="mini-passo" data-ficha-passo="${t}:${m}:-1" ${i}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${m}"
        style="width:${Math.round(uo(r,u)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${t}:${m}"
          value="${r}/${u}" ${i} autocomplete="off" spellcheck="false"
          aria-label="${b} ${r} de ${u}" /></span>
      <button class="mini-passo" data-ficha-passo="${t}:${m}:1" ${i}>+</button>
    </span>`,n=(m,r,u,b)=>`<span class="mini-pips" title="${b} ${r}/${u}">
      <span class="mini-rotulo">${b}</span>${u===0?`<span class="ficha-dica">sem ${b}</span>`:Array.from({length:Math.min(u,6)},(p,f)=>`<button class="mini-pip ${m} ${f<r?"aceso":""}"
            data-ficha-pip="${t}:${m}:${f}" ${i}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${s("pv",o.pv,o.pvMax,"PV")}${s("pm",o.pm,o.pmMax,"PM")}
    <span class="linha-pips">${n("pa",o.pa,o.paMax,"PA")}${n("par",o.par,o.parMax,"PR")}</span>
  </div>`}function Jo(t,o){const a=To(t);return a.some(i=>i.tipo==="macro")?`<div class="talento-texto-macros">${a.map(i=>i.tipo==="texto"?x(i.texto):`<button class="macro-chip macro-${i.macro.tipo}"
          data-macro-executar="${o}:${i.indice}"
          title="Executar macro">${x(Io(i.macro))}</button>`).join("")}</div>`:""}function Xo(t,o){const a=o?"":"disabled",i=t.talentos.length>=Fa;return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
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
    ${Jo(s.texto,s.id)}
    <div class="macro-menu">
      <button class="macro-mais" data-macro-menu="${n}" ${a}>+ Macro</button>
      <span class="macro-opcoes" data-macro-opcoes="${n}" hidden>
        <select data-macro-pm-qtd="${n}" aria-label="Quantidade de PM">
          ${[1,2,3,4,5].map(m=>`<option value="${m}">${m} PM</option>`).join("")}
        </select>
        <button data-macro-inserir="${s.id}:${n}:pm" ${a}>Gastar PM</button>
        <select data-macro-atributo="${n}" aria-label="Atributo do teste">
          ${Y.map(m=>`<option value="${m}">${m}</option>`).join("")}
        </select>
        <button data-macro-inserir="${s.id}:${n}:teste" ${a}>🎯 Teste</button>
        <select data-macro-dado="${n}" aria-label="Dado do dano/comum">
          ${Ct.map(m=>`<option value="${m}" ${m===8?"selected":""}>d${m}</option>`).join("")}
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
  </div>`).join("")}function Yo(t,o){const a=o?"":"disabled",i=t.equipamentos.length>=Va;return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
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
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+so.map(({categoria:s,condicao:n})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${s}</b><small>${n}</small></div>
    <select data-riqueza="${s}" ${a}>${no.map(m=>`<option ${t.riquezas[s]===m?"selected":""}>${m}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${s}"
      ${o&&t.riquezas[s]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${s} (${t.riquezas[s]}) no popup"
      aria-label="Rolar Riqueza ${s}">🎲</button></div>`).join("")}function Qo(t,o){const a=o?"":"disabled",i=t.notas.length>=Ha;return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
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
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function Wo(t,o){(!T||T.tokenId!==t.id)&&(T={tokenId:t.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=T,i=o.nivel+1,s=ao(o),n=2-a.pontosPv-a.pontosPm,m=n===0&&(!s||a.atributo!==null);return`<div class="ficha-cartao subida">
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
    <button class="controle principal" data-subida-aplicar ${m?"":"disabled"}>Aplicar N ${i}</button></div>
  </div>`}function Ko(t,o,a,i=[]){const s=da("ficha"),n=document.activeElement;if(!Ya&&n&&s.contains(n)&&["INPUT","TEXTAREA","SELECT"].includes(n.tagName))return;Ya=!1;const m=ga(t,o);j=Xt(j,a,m.map(l=>l.id));const r=j?t.get(j):void 0,u=m.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${m.map(l=>`<option value="${l.id}"
        ${l.id===j?"selected":""}>${x(l.name||"Token")}</option>`).join("")}
    </select>`:"";let b;if(!r)b=`<p class="vazio grande">Nenhum token acessível na cena.
      ${o.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const l=G(r);if(!l)b=_o(r,o);else{const M=ca(r)??{...Pt},$=Ta(r,M.donoId,o,l.tipo),E=pa==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${l.exaustao}</span>${l.vantagem?`<span class="chip chip-vantagem">⭐ Vantagem${$?' <button data-vantagem-remover aria-label="Remover vantagem">×</button>':""}</span>`:""}${l.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem${$?' <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>':""}</span>`:""}</div></div>
          ${Xo(l,$)}`:pa==="personagem"?(o.papel==="GM"&&l.tipo==="ameaca"?'<p class="ficha-dica">Ameaça: só o mestre acessa (sem dono).</p>':o.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${M.donoId?"":"selected"}>Mestre</option>
            ${i.filter(h=>h.role!=="GM").map(h=>`<option value="${h.id}" ${M.donoId===h.id?"selected":""}>${x(h.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(h=>{const C=h==="ancestralidade"?gt:h==="origem"?Ka:Za,k=l[h],S=Ca===h||!C.includes(k),H=h==="ancestralidade"?"Ancestralidade":h==="origem"?"Origem":"Profissão";return Sa(`ficha-${h}`,H,C,S?"Personalizada…":k,S?k:"")+`<textarea class="ficha-campo rp" data-rp="${h}"
              maxlength="${$a}"
              placeholder="RP — como ${H.toLowerCase()} aparece no personagem"
              ${$?"":"disabled"}>${x(l.rp[h])}</textarea>`}).join(""):pa==="itens"?Yo(l,$):Qo(l,$);b=`
      <div class="ficha-cabecalho">
        ${Ho(r,r.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${x(r.name||"")}"
            maxlength="${V}"
            ${$?"":"disabled"} aria-label="Nome" />
          <span class="sub">${x(l.ancestralidade)} · ${x(l.origem)} · ${x(l.profissao)}</span>
          <span class="sub">${l.tipo==="jogador"?"Jogador":`Ameaça · ${ea[l.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${l.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${$?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${l.xp}/10</span>
            <button data-xp-mais ${$?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${Uo(r.id,M,$)}
      <div class="ficha-atributos">${Y.map(h=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${h}" ${$?"":"disabled"}
          title="Rolar ${h} (abre o popup de rolagem, padrão ${$o})"
          aria-label="Rolar ${h} ${l.atributos[h]>0?"+":""}${l.atributos[h]} ">
        <span>${h} 🎲</span>
        <b>${l.atributos[h]>0?"+":""}${l.atributos[h]}</b>
        <small>CD ${$t(l.atributos[h])}</small></button>`).join("")}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${l.exaustao>0?`−${l.exaustao} degrau${l.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${$?"":"disabled"}>−</button>
          <b>${l.exaustao}</b>
          <button data-exaustao-mais ${$?"":"disabled"}>+</button>
        </span></div>
      ${Yt(l)&&$?Wo(r,l):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([h,C])=>`<button data-subguia="${h}" class="${pa===h?"on":""}">${C}</button>`).join("")}
      </div>
      ${E}`}}const p=`<div class="ficha">${u}${b}
    ${N&&r&&G(r)?`<div class="mensagem">${x(N)}</div>`:""}</div>`;if(p===la)return;la=p;const f=s.scrollTop;s.innerHTML=p,s.scrollTop=f,Zo(t,o)}function y(t=!1){la="",t&&(Ya=!0),D()}function Zo(t,o){var E,h,C,k,S,H,Q;const a=da("ficha"),i=(e,c)=>a.querySelectorAll(e).forEach(d=>d.addEventListener("click",()=>c(d))),s=j?t.get(j):void 0;if((E=a.querySelector("#ficha-token"))==null||E.addEventListener("change",e=>{j=e.target.value,g=null,T=null,N="",y(!0)}),!s)return;const n=s.id,m=s,r=async(e,c="Só o dono do token ou o mestre edita esta ficha.")=>{const d=await Da(n,(v,A)=>v?e(v,A):null,o).catch(()=>({ok:!1,truncou:!1}));N=d.ok?d.truncou?"Texto longo demais: foi truncado no limite da ficha.":"":c,y()},u=async e=>{N=await Mt(n,e,o).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",y()};i("[data-criacao-tipo]",e=>{g&&(g.tipo=e.dataset.criacaoTipo,g.tipo==="jogador"&&(g.nivel=1),y())}),i("[data-criacao-categoria]",e=>{g&&(g.categoria=e.dataset.criacaoCategoria),y()}),i("[data-criacao-restrito]",e=>{g&&(g.atributoRestritoPersonalizado=e.dataset.criacaoRestrito),y()}),(h=a.querySelector("#criacao-nivel"))==null||h.addEventListener("change",e=>{g&&(g.nivel=Math.max(1,Math.min(12,Math.round(Number(e.target.value))||1))),y()}),a.querySelectorAll("[data-identidade]").forEach(e=>e.addEventListener("change",()=>{const c=e.dataset.identidade;if(c.startsWith("ficha-")){const d=c.slice(6);e.value!=="Personalizada…"?(Ca=null,r(v=>({ficha:{...v,[d]:e.value}}))):(Ca=d,Aa=c,y(!0));return}g&&(g[c]=e.value,e.value==="Personalizada…"&&(Aa=c),y(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(e=>{Aa===e.dataset.identidadeCustom&&(Aa=null,e.focus(),e.select()),e.addEventListener("input",()=>{const c=e.dataset.identidadeCustom;if(c.startsWith("ficha-")||!g)return;g[`${c}Custom`]=e.value;const d=a.querySelector("[data-criacao-avancar]");d&&(d.disabled=!Rt(g))}),e.addEventListener("change",()=>{const c=e.dataset.identidadeCustom;if(c.startsWith("ficha-")){const d=c.slice(6);e.value.trim()&&(Ca=null,r(v=>({ficha:{...v,[d]:e.value.trim()}})));return}g&&(g[`${c}Custom`]=e.value)})}),(C=a.querySelector("#criacao-kit"))==null||C.addEventListener("change",e=>{g&&(g.kit=Number(e.target.value))}),i("[data-atributo-mais]",e=>{g&&(g.atributos[e.dataset.atributoMais]+=1),y()}),i("[data-atributo-menos]",e=>{g&&(g.atributos[e.dataset.atributoMenos]-=1),y()}),i("[data-evolucao-pv]",()=>{g&&(g.pontosPv+=1),y()}),i("[data-evolucao-pm]",()=>{g&&(g.pontosPm+=1),y()}),i("[data-evolucao-pv-menos]",()=>{g&&(g.pontosPv-=1),y()}),i("[data-evolucao-pm-menos]",()=>{g&&(g.pontosPm-=1),y()}),i("[data-evolucao-atributo]",e=>{g&&(g.atributosPares[e.dataset.evolucaoAtributo]+=1),y()}),i("[data-evolucao-refazer]",()=>{g&&(g.pontosPv=0,g.pontosPm=0,g.atributosPares={FOR:0,DES:0,INT:0,VON:0}),y()}),i("[data-criacao-voltar]",()=>{g&&(g.passo-=1),y()}),i("[data-criacao-avancar]",()=>{g&&(g.passo+=1),N="",y()}),i("[data-criacao-criar]",async()=>{if(!g)return;const e=g,c=kt(e),d=Na(e);if(d===void 0||!At(e.atributos,d)){N="Confira os atributos: 1 ponto de ancestralidade fora do restrito (redistribuição pode ir nele).",y();return}if(!oo(c,o.papel)){N="Só o mestre cria Ameaça ou ficha acima do N1.",y();return}let v=!1;const A=await Da(n,(P,R)=>{if(P)return null;v=c.tipo==="ameaca"&&!!R.donoId;const W=c.tipo==="ameaca"?null:R.donoId??(o.papel==="PLAYER"?o.id:null);return{ficha:eo(c),recursos:xt(c,Nt(e),W)}},o).catch(()=>({ok:!1,truncou:!1}));N=A.ok?v?"Ameaça criada sem dono: só o mestre acessa a ficha dela.":"":"Não deu para criar: a ficha já existe ou sem permissão.",A.ok&&(g=null),y()}),i("[data-subguia]",e=>{pa=e.dataset.subguia,y()}),(k=a.querySelector("#ficha-dono"))==null||k.addEventListener("change",e=>{const c=e.target.value||null;r((d,v)=>({ficha:d,recursos:{...v,donoId:c}}))}),(S=a.querySelector("#ficha-nome"))==null||S.addEventListener("change",e=>{const c=e.target.value;r(d=>({ficha:d,nome:c}))}),i("[data-xp-mais]",()=>r(e=>({ficha:{...e,xp:e.xp+1}}))),i("[data-xp-menos]",()=>r(e=>({ficha:{...e,xp:Math.max(0,e.xp-1)}}))),i("[data-exaustao-mais]",()=>r(e=>({ficha:{...e,exaustao:e.exaustao+1}}))),i("[data-exaustao-menos]",()=>r(e=>({ficha:{...e,exaustao:Math.max(0,e.exaustao-1)}}))),i("[data-ficha-passo]",e=>{const[,c,d]=e.dataset.fichaPasso.split(":");u(v=>po(v,c,Number(d)))}),i("[data-ficha-pip]",e=>{const[,c,d]=e.dataset.fichaPip.split(":");u(v=>mo(v,c,Number(d)))}),a.querySelectorAll("[data-ficha-valor]").forEach(e=>{let c=!1;const d=()=>{if(c)return;c=!0;const[,v]=e.dataset.fichaValor.split(":"),A=e.value;e.blur(),u(P=>bo(P,v,A)??P)};e.addEventListener("keydown",v=>{v.key==="Enter"&&(v.preventDefault(),d()),v.key==="Escape"&&(c=!0,e.blur(),y())}),e.addEventListener("blur",d)}),i("[data-talento-mostrar]",async e=>{var sa,_;const c=e.dataset.talentoMostrar,v=(await yt()).get(n),A=G(v),P=A==null?void 0:A.talentos.find(zt=>zt.id===c);if(!v||!A||!P)return;if(!Ta(v,Ia(v),o,A.tipo)){N="Você não acessa esta ficha.",y();return}const R=(sa=a.querySelector(`[data-talento-nome="${c}"]`))==null?void 0:sa.value,W=(_=a.querySelector(`[data-talento-texto="${c}"]`))==null?void 0:_.value,ua=(R??P.nome).trim(),ia=W??P.texto,Oa=ua||"Talento";await L.broadcast.sendMessage(fa,{tipo:"talento-balao",tokenId:n,titulo:Oa,texto:ia,registrarLog:!0},{destination:"LOCAL"}).catch(()=>{})});const b=e=>r(c=>({ficha:{...c,talentos:e([...c.talentos])}}));i("[data-talento-mais]",()=>b(e=>e.length>=Fa?e:[...e,{id:B("talento"),nome:"",texto:""}])),i("[data-talento-excluir]",e=>b(c=>c.filter(d=>d.id!==e.dataset.talentoExcluir)));const p=(e,c)=>b(d=>{const v=d.findIndex(P=>P.id===e),A=v+c;return v<0||A<0||A>=d.length||([d[A],d[v]]=[d[v],d[A]]),d});i("[data-talento-cima]",e=>p(e.dataset.talentoCima,-1)),i("[data-talento-baixo]",e=>p(e.dataset.talentoBaixo,1)),i("[data-vantagem-remover]",()=>r(e=>({ficha:{...e,vantagem:!1}}))),i("[data-desvantagem-remover]",()=>r(e=>({ficha:{...e,desvantagem:!1}}))),i("[data-macro-menu]",e=>{const c=a.querySelector(`[data-macro-opcoes="${e.dataset.macroMenu}"]`);c&&(c.hidden=!c.hidden)}),i("[data-macro-inserir]",e=>{const[c,d,v]=e.dataset.macroInserir.split(":"),A=Number(d),P=a.querySelector(`[data-talento-texto="${c}"]`);if(!P)return;const R=sa=>{var _;return((_=a.querySelector(sa))==null?void 0:_.value)??""},W=v==="pm"?{tipo:"pm",quantidade:Number(R(`[data-macro-pm-qtd="${A}"]`))||1}:v==="teste"?{tipo:"teste",atributo:R(`[data-macro-atributo="${A}"]`)||"FOR"}:v==="dano"?{tipo:"dano",faces:Number(R(`[data-macro-dado="${A}"]`))||8,dados:1,area:R(`[data-macro-modo="${A}"]`)==="area",ligacao:R(`[data-macro-ligacao="${A}"]`)||void 0}:{tipo:"comum",faces:Number(R(`[data-macro-dado="${A}"]`))||8,dados:1},ua=Lo(W),ia=P.selectionStart??P.value.length,Oa=P.selectionEnd??ia;P.value=P.value.slice(0,ia)+ua+P.value.slice(Oa),P.focus(),P.setSelectionRange(ia+ua.length,ia+ua.length),b(sa=>sa.map(_=>_.id===c?{..._,texto:P.value}:_))}),i("[data-macro-executar]",async e=>{var R,W;e.disabled=!0;const[c,d]=e.dataset.macroExecutar.split(":"),v=((R=a.querySelector(`[data-talento-texto="${c}"]`))==null?void 0:R.value)??"",A=qo(v),P=A[Number(d)];P&&await L.broadcast.sendMessage(fa,{tipo:"macro-executar",tokenId:n,macro:P,indice:Number(d),macros:A,talentoNome:((W=a.querySelector(`[data-talento-nome="${c}"]`))==null?void 0:W.value)??""},{destination:"LOCAL"}).catch(()=>{})});const f=e=>{var A,P;const c=a.querySelector(`[data-talento-mostrar="${e}"]`);if(!c)return;const d=((A=a.querySelector(`[data-talento-nome="${e}"]`))==null?void 0:A.value)??"",v=((P=a.querySelector(`[data-talento-texto="${e}"]`))==null?void 0:P.value)??"";c.disabled=!(d.trim()||v.trim())};a.querySelectorAll("[data-talento-nome]").forEach(e=>{e.addEventListener("input",()=>f(e.dataset.talentoNome)),e.addEventListener("change",()=>b(c=>c.map(d=>d.id===e.dataset.talentoNome?{...d,nome:e.value}:d)))}),a.querySelectorAll("[data-talento-texto]").forEach(e=>{e.addEventListener("input",()=>f(e.dataset.talentoTexto)),e.addEventListener("change",()=>b(c=>c.map(d=>d.id===e.dataset.talentoTexto?{...d,texto:e.value}:d)))}),a.querySelectorAll("[data-rp]").forEach(e=>e.addEventListener("change",()=>r(c=>({ficha:{...c,rp:{...c.rp,[e.dataset.rp]:e.value}}})))),i("[data-equip-mais]",()=>r(e=>({ficha:{...e,equipamentos:e.equipamentos.length>=Va?e.equipamentos:[...e.equipamentos,{id:B("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),i("[data-equip-excluir]",e=>r(c=>({ficha:{...c,equipamentos:c.equipamentos.filter(d=>d.id!==e.dataset.equipExcluir)}}))),a.querySelectorAll("[data-equip-nome]").forEach(e=>e.addEventListener("change",()=>r(c=>({ficha:{...c,equipamentos:c.equipamentos.map(d=>d.id===e.dataset.equipNome?{...d,nome:e.value}:d)}})))),a.querySelectorAll("[data-equip-descricao]").forEach(e=>e.addEventListener("change",()=>r(c=>({ficha:{...c,equipamentos:c.equipamentos.map(d=>d.id===e.dataset.equipDescricao?{...d,descricao:e.value}:d)}})))),a.querySelectorAll("[data-riqueza]").forEach(e=>e.addEventListener("change",()=>{r(c=>({ficha:{...c,riquezas:{...c.riquezas,[Number(e.dataset.riqueza)]:e.value}}})).then(()=>y(!0))}));const l=e=>r(c=>({ficha:{...c,notas:e([...c.notas])}}));i("[data-nota-mais]",()=>l(e=>e.length>=Ha?e:[...e,{id:B("nota"),titulo:"",texto:""}])),i("[data-nota-excluir]",e=>l(c=>c.filter(d=>d.id!==e.dataset.notaExcluir)));const M=(e,c)=>l(d=>{const v=d.findIndex(P=>P.id===e),A=v+c;return v<0||A<0||A>=d.length||([d[A],d[v]]=[d[v],d[A]]),d});i("[data-nota-cima]",e=>M(e.dataset.notaCima,-1)),i("[data-nota-baixo]",e=>M(e.dataset.notaBaixo,1)),a.querySelectorAll("[data-nota-titulo]").forEach(e=>e.addEventListener("change",()=>l(c=>c.map(d=>d.id===e.dataset.notaTitulo?{...d,titulo:e.value}:d)))),a.querySelectorAll("[data-nota-texto]").forEach(e=>e.addEventListener("change",()=>l(c=>c.map(d=>d.id===e.dataset.notaTexto?{...d,texto:e.value}:d))));const $=(e,c={})=>{var v,A;const d=G(m);if(d){if(!Ta(m,Ia(m),o,d.tipo)){N="Você não acessa esta ficha.",y(!0);return}qt(),L.broadcast.sendMessage(fa,{tipo:"abrir-popup-rolagem",tokenId:n,nome:m.name||"Token",atributo:e,atributos:d.atributos,tipoRolagem:c.tipoRolagem??"teste",dadoRiqueza:c.dadoRiqueza??0,categoriaRiqueza:c.categoriaRiqueza??"",riquezas:Object.entries(d.riquezas).filter(([,P])=>P!=="—").map(([P,R])=>`${P}:${R.slice(1)}`).join(","),pa:((v=ca(m))==null?void 0:v.pa)??0,par:((A=ca(m))==null?void 0:A.par)??0,soMestre:!m.visible||d.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};i("[data-atributo-rolar]",e=>$(e.dataset.atributoRolar)),i("[data-riqueza-rolar]",e=>{const c=Number(e.dataset.riquezaRolar),d=G(m),v=d==null?void 0:d.riquezas[c];$(null,{tipoRolagem:"riqueza",dadoRiqueza:v&&v!=="—"?Number(v.slice(1)):0,categoriaRiqueza:String(c)})}),i("[data-subida-pv]",()=>{T&&(T.pontosPv+=1),y()}),i("[data-subida-pm]",()=>{T&&(T.pontosPm+=1),y()}),i("[data-subida-pv-menos]",()=>{T&&(T.pontosPv-=1),y()}),i("[data-subida-pm-menos]",()=>{T&&(T.pontosPm-=1),y()}),i("[data-subida-atributo]",e=>{T&&(T.atributo=e.dataset.subidaAtributo),y()}),(H=a.querySelector("#subida-talento-nome"))==null||H.addEventListener("input",e=>{T&&(T.talentoNome=e.target.value)}),(Q=a.querySelector("#subida-talento-texto"))==null||Q.addEventListener("input",e=>{T&&(T.talentoTexto=e.target.value)}),i("[data-subida-depois]",()=>{T=null,y()}),i("[data-subida-aplicar]",async()=>{var d,v;if(!T)return;const e=T;e.talentoNome=((d=a.querySelector("#subida-talento-nome"))==null?void 0:d.value)??"",e.talentoTexto=((v=a.querySelector("#subida-talento-texto"))==null?void 0:v.value)??"";const c=await Da(n,(A,P)=>A?io(A,P,e):null,o).catch(()=>({ok:!1,truncou:!1}));N=c.ok?"":"Subida recusada: confira pontos e atributo.",c.ok&&(T=null),y()})}function Ot(){try{return window.localStorage}catch{return null}}function O(){return w===null&&(w=Do(Ot())),w}function ta(){const t=wo(Ot(),w??[]);return t||(I="Não deu para guardar no aparelho (armazenamento cheio ou bloqueado). Exporte o arquivo para não perder."),t}function q(){F="",D()}function ae(t,o){const a=G(t);if(!a)return null;const i=ca(t)??{...Pt};return ka({id:B("biblioteca"),nome:t.name||"Token",ficha:a,recursos:{...i,donoId:a.tipo==="ameaca"?null:o.papel==="PLAYER"?o.id:i.donoId},imagem:La(t)?t.image:null,grade:La(t)?t.grid:null,escala:t.scale,rotacao:t.rotation})}function te(t){return ka({id:B("biblioteca"),nome:t.name||"Token",ficha:t.metadata[vt],recursos:t.metadata[ht],imagem:La(t)?t.image:null,grade:La(t)?t.grid:null,escala:t.scale,rotacao:t.rotation})}const oe={url:"https://ilsanfer.github.io/Degraus-de-Dados/icon.png",mime:"image/png",width:200,height:200};function bt(t,o,a,i,s,n){const r=jt(t.imagem??oe,t.grade??{dpi:200,offset:{x:0,y:0}}).name(o).layer("CHARACTER").position(n).scale(t.escala).rotation(t.rotacao).visible(s).build();return r.metadata[vt]=Wa({...a,tokenId:r.id}),r.metadata[ht]=at(i),r}function ee(t){return t.imagem?`<img class="retrato" src="${x(t.imagem.url)}" alt="" loading="lazy" decoding="async" />`:`<span class="retrato retrato-letra">${x(t.nome.slice(0,1).toUpperCase())}</span>`}function ie(t){const o=t.ficha,a=t.recursos,i=(s,n,m,r,u)=>`
    <label class="bib-campo">${n}
      <input type="number" data-bib-editar="${s}" value="${m}"
        min="${r}" max="${u}" /></label>`;return`<div class="ficha-cartao bib-editor">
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
  </div>`}function se(t,o,a){const i=O(),s=_a(i,o,Ua,Ja),n=(a==null?void 0:a.length)===1?t.get(a[0]):void 0,m=!!n&&ga(t,o).some(b=>b.id===n.id)&&!!G(n),r=[["tudo","Tudo"],["jogadores","Jogadores"],["ameacas","Ameaças"],["chefes","Chefes"]],u=s.map(b=>{const p=b.ficha,f=b.recursos;return`<div class="bastidor-linha bib-linha">
      ${ee(b)}
      <span class="bastidor-textos">
        <span class="nome">${x(b.nome)}</span>
        <span class="sub">${p.tipo==="jogador"?"Jogador":`Ameaça · ${ea[p.categoria??"comum"]}`} · N ${p.nivel}
          · PV ${f.pv}/${f.pvMax} · PM ${f.pm}/${f.pmMax}
          · PA ${f.pa}/${f.paMax} · PR ${f.par}/${f.parMax}</span>
      </span>
      <span class="bib-acoes">
        <button class="controle principal" data-bib-invocar="${b.id}">Invocar</button>
        <button class="controle" data-bib-editar-abrir="${b.id}">Editar</button>
        ${na===b.id?`<button class="controle bib-apagar" data-bib-apagar-confirmar="${b.id}">Apagar mesmo</button>
             <button class="controle" data-bib-apagar-cancelar>Não</button>`:`<button class="controle" data-bib-apagar="${b.id}">Apagar</button>`}
      </span>
    </div>${oa===b.id?ie(b):""}`}).join("");return`
    <button class="controle principal bib-largo" data-bib-salvar-selecionado
      ${m?"":"disabled"}>
      Salvar ficha do token selecionado</button>
    ${m?"":`<p class="ficha-dica">Selecione um token com ficha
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
    <div class="subguias bib-filtros">${r.map(([b,p])=>`<button data-bib-filtro="${b}"
        class="${Ja===b?"on":""}">${p}</button>`).join("")}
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
    ${I?`<div class="mensagem">${x(I)}</div>`:""}
    <div id="lista-biblioteca">${u||`<p class="vazio grande">Nenhuma ficha aqui ainda. Salve a do
        token selecionado, importe um arquivo ou carregue do Owlbear.</p>`}</div>`}function ne(t,o,a,i,s){var $;const n=da("bastidores"),m=`<div class="subguias bib-subguias">
    <button data-bastidor-subguia="tokens"
      class="${va==="tokens"?"on":""}">Tokens</button>
    <button data-bastidor-subguia="biblioteca"
      class="${va==="biblioteca"?"on":""}">Biblioteca</button>
  </div>`;if(va==="biblioteca"){const E=`<div class="bastidores">${m}${se(t,o,s)}</div>`;if(E===F)return;F=E;const h=document.activeElement,C=(h==null?void 0:h.id)==="busca-biblioteca"?h.selectionStart:null,k=n.scrollTop;if(n.innerHTML=E,n.scrollTop=k,ja(n,t,o,i,s),C!==null){const S=n.querySelector("#busca-biblioteca");S==null||S.focus(),S==null||S.setSelectionRange(C,C)}return}const r=ga(t,o),u=new Map(i.map(E=>[E.id,E.name])),b=r.filter(E=>(E.name||"").toLowerCase().includes(wa.trim().toLowerCase())).map(E=>{const h=G(E),C=ca(E),k=ro(a,E.id),S=Ia(E),H=o.papel!=="GM"?"":(h==null?void 0:h.tipo)==="ameaca"?'<span class="bastidor-dono-fixo">dono: mestre</span>':`<label class="bastidor-dono">Dono
            <select data-bastidor-dono="${E.id}"
              data-dono-atual="${x(S??"")}"
              aria-label="Dono de ${x(E.name||"Token")}">
              <option value="" ${S?"":"selected"}>Mestre</option>
              ${S&&!u.has(S)?`<option value="${x(S)}" selected>Jogador (fora da sala)</option>`:""}
              ${i.filter(Q=>Q.role!=="GM").map(Q=>`<option value="${x(Q.id)}" ${S===Q.id?"selected":""}>${x(Q.name)}</option>`).join("")}
            </select>
          </label>`;return`<div class="bastidor-linha">
        <button class="bastidor-abrir" data-bastidor-token="${E.id}">
        ${Bo(E,E.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${x(E.name||"Token")}</span>
          <span class="sub">${h?`${h.tipo==="jogador"?"Jogador":`Ameaça · ${ea[h.categoria??"comum"]}`} · N ${h.nivel}`:"Sem ficha"}
          ${k?` · ${co(k.grupo)}`:""}
          ${o.papel==="GM"?"":S?` · dono: ${x(u.get(S)??"jogador")}`:" · dono: mestre"}
          ${E.visible?"":" · oculto"}</span>
          ${C?`<span class="sub">PV ${C.pv}/${C.pvMax} · PM ${C.pm}/${C.pmMax} · PA ${C.pa}/${C.paMax} · PR ${C.par}/${C.parMax}</span>`:""}
        </span>
        </button>
        ${h?"":`<button class="controle principal"
          data-bastidor-criar="${E.id}">Criar ficha</button>`}
        ${H}
      </div>`}).join(""),p=`<div class="bastidores">${m}
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      maxlength="${V}"
      value="${x(wa)}" autocomplete="off" />
    <p class="ficha-dica">${o.papel==="GM"?`${r.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${b||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(p===F)return;F=p;const f=document.activeElement,l=n.querySelector("#lista-bastidores");if(f&&n.contains(f)&&f.id==="busca-bastidores"&&l){l.innerHTML=b||'<p class="vazio grande">Nenhum token acessível.</p>',ja(n,t,o,i,s);return}const M=n.scrollTop;n.innerHTML=p,n.scrollTop=M,($=n.querySelector("#busca-bastidores"))==null||$.addEventListener("input",E=>{wa=E.target.value,F="",D()}),ja(n,t,o,i,s)}function ja(t,o,a,i,s){t.querySelectorAll("[data-bastidor-subguia]").forEach(m=>m.addEventListener("click",()=>{va=m.dataset.bastidorSubguia,I="",q()}));const n=m=>{j=m,g=null,T=null,N="",z="ficha",et(),Ra=0,y()};t.querySelectorAll("[data-bastidor-token]").forEach(m=>m.addEventListener("click",()=>n(m.dataset.bastidorToken))),t.querySelectorAll("[data-bastidor-criar]").forEach(m=>m.addEventListener("click",()=>n(m.dataset.bastidorCriar))),va==="biblioteca"&&re(t,o,a,s),a.papel==="GM"&&t.querySelectorAll("[data-bastidor-dono]").forEach(m=>m.addEventListener("change",async()=>{const r=m.dataset.bastidorDono,u=m.value||null;if(!(u===null||u===m.dataset.donoAtual||i.some(p=>p.id===u&&p.role!=="GM"))){D();return}await Mt(r,p=>({...p,donoId:u}),a).catch(()=>!1),F="",D()}))}function re(t,o,a,i){var m;const s=(r,u)=>t.querySelectorAll(r).forEach(b=>b.addEventListener("click",()=>u(b)));(m=t.querySelector("#busca-biblioteca"))==null||m.addEventListener("input",r=>{Ua=r.target.value,q()}),s("[data-bib-filtro]",r=>{Ja=r.dataset.bibFiltro,q()}),s("[data-bib-salvar-selecionado]",()=>{const r=(i==null?void 0:i.length)===1?o.get(i[0]):void 0;if(!r||!ga(o,a).some(p=>p.id===r.id))return;const u=ae(r,a);if(!u)return;O().find(p=>Z(p,a)&&p.nome.trim().toLowerCase()===u.nome.trim().toLowerCase())?(X=u,I=""):(w=xa(O(),u),ta()&&(I=`“${u.nome}” guardada na biblioteca.`)),q()}),s("[data-bib-salvar-substituir]",()=>{const r=X;if(!r)return;const u=O().find(b=>Z(b,a)&&b.nome.trim().toLowerCase()===r.nome.trim().toLowerCase());w=xa(O(),r,u==null?void 0:u.id),X=null,ta()&&(I=`“${r.nome}” substituída na biblioteca.`),q()}),s("[data-bib-salvar-copia]",()=>{const r=X;r&&(w=xa(O(),r),X=null,ta()&&(I=`Nova cópia de “${r.nome}” guardada.`),q())}),s("[data-bib-salvar-cancelar]",()=>{X=null,q()}),s("[data-bib-invocar]",async r=>{const u=O().find(p=>p.id===r.dataset.bibInvocar);if(!u)return;const b=zo(u,[...o.values()].map(p=>p.name||""),a);if(!b){I="Você só invoca as suas fichas de Jogador.",q();return}try{const[p,f]=await Promise.all([L.viewport.getWidth(),L.viewport.getHeight()]),l=await L.viewport.inverseTransformPoint({x:p/2,y:f/2}),M=bt(u,b.nome,b.ficha,b.recursos,b.visivel,l);await L.scene.items.addItems([M]),await L.player.select([M.id],!0).catch(()=>{}),I=b.visivel?`“${b.nome}” invocada no centro da vista, como salvou.`:`“${b.nome}” invocada invisível, como salvou.`}catch{I="Não deu para invocar nesta cena."}q()}),s("[data-bib-editar-abrir]",r=>{oa=r.dataset.bibEditarAbrir,na=null,q()}),s("[data-bib-editar-cancelar]",()=>{oa=null,q()}),s("[data-bib-editar-salvar]",r=>{const u=O().find(l=>l.id===r.dataset.bibEditarSalvar);if(!u||!Z(u,a))return;const b=l=>{var M;return((M=t.querySelector(`[data-bib-editar="${l}"]`))==null?void 0:M.value)??""},p=(l,M)=>{const $=Number(b(l));return Number.isFinite($)?$:M},f=ka({...u,nome:b("nome").trim()||u.nome,ficha:{...u.ficha,nivel:p("nivel",u.ficha.nivel),xp:p("xp",u.ficha.xp),exaustao:p("exaustao",u.ficha.exaustao),ancestralidade:b("ancestralidade"),origem:b("origem"),profissao:b("profissao"),atributos:Object.fromEntries(Y.map(l=>[l,p(`atributo-${l}`,u.ficha.atributos[l])]))},recursos:{...u.recursos,pv:p("pv",u.recursos.pv),pvMax:p("pvMax",u.recursos.pvMax),pm:p("pm",u.recursos.pm),pmMax:p("pmMax",u.recursos.pmMax),pa:p("pa",u.recursos.pa),paMax:p("paMax",u.recursos.paMax),par:p("par",u.recursos.par),parMax:p("parMax",u.recursos.parMax),donoId:u.ficha.tipo==="ameaca"?null:a.papel==="PLAYER"?a.id:u.recursos.donoId}});f&&(w=xa(O(),f,u.id),oa=null,ta()&&(I=`“${f.nome}” atualizada na biblioteca.`),q())}),s("[data-bib-apagar]",r=>{na=r.dataset.bibApagar,q()}),s("[data-bib-apagar-cancelar]",()=>{na=null,q()}),s("[data-bib-apagar-confirmar]",r=>{const u=O().find(b=>b.id===r.dataset.bibApagarConfirmar);!u||!Z(u,a)||(w=O().filter(b=>b.id!==u.id),na=null,oa===u.id&&(oa=null),ta()&&(I=`“${u.nome}” apagada da biblioteca.`),q())});const n=t.querySelector("#bib-arquivos");s("[data-bib-importar]",()=>n==null?void 0:n.click()),n==null||n.addEventListener("change",async()=>{const r=[...n.files??[]];if(!r.length)return;let u=0,b=0,p=0;for(const f of r){if(f.size>20*1024*1024){p+=1;continue}const l=Lt(await f.text()),M=l.filter(E=>Z(E,a));p+=l.length-M.length;const $=lt(O(),M);w=$.entradas,u+=$.adicionadas,b+=$.repetidas}ta()&&(I=`Importação: ${u} ficha(s) nova(s)`+(b?`, ${b} repetida(s)`:"")+(p?`, ${p} recusada(s)`:"")+"."),q()}),s("[data-bib-exportar]",()=>{const r=_a(O(),a,"","tudo"),u=new Blob([It(r)],{type:"application/json"}),b=URL.createObjectURL(u),p=document.createElement("a");p.href=b,p.download="degraus-de-dados-biblioteca.json",p.click(),setTimeout(()=>URL.revokeObjectURL(b),1e3),I=`Arquivo exportado com ${r.length} ficha(s).`,q()}),s("[data-bib-owlbear-guardar]",async()=>{const r=_a(O(),a,"","tudo");if(!r.length){I="Biblioteca vazia: nada para guardar no Owlbear.",q();return}try{const u=r.map((b,p)=>bt(b,b.nome,b.ficha,b.recursos,!0,{x:p%5*300,y:Math.floor(p/5)*300}));await L.assets.uploadScenes([{name:"Biblioteca Degraus",grid:{dpi:150,style:{lineType:"SOLID",lineOpacity:.4,lineColor:"LIGHT",lineWidth:1},type:"SQUARE",measurement:"CHEBYSHEV",scale:"5ft"},fog:{filled:!1,style:{color:"#000"}},items:u}]),I=`Biblioteca guardada no Owlbear (${r.length} ficha(s)). Guardar de novo gera cena nova: apague a antiga no drive.`}catch{I="Não deu para guardar no Owlbear."}q()}),s("[data-bib-owlbear-carregar]",async()=>{try{const r=await L.assets.downloadScenes(!1,"Biblioteca Degraus");if(!r.length)I="Nenhuma cena escolhida.";else{const b=r[0].items.map(te).filter(f=>!!f).filter(f=>Z(f,a)),p=lt(O(),b);w=p.entradas,ta()&&(I=`Do Owlbear: ${p.adicionadas} ficha(s) nova(s), ${p.repetidas} repetida(s).`)}}catch{I="Não deu para carregar do Owlbear."}q()})}function Qa(t,o,a,i){var b;const s=da("dados");if(t&&o){const p=ga(t,o).filter($=>G($)),f=Qt(a,p.map($=>$.id)),l=f?t.get(f):void 0,M=l?G(l):null;if(Xa=l&&M?{id:l.id,nome:l.name||"Token"}:null,l&&M){const $=ca(l),E={pa:($==null?void 0:$.pa)??0,par:($==null?void 0:$.par)??0},h=i?lo(i,l.id,E):E.par>0?"par":E.pa>0?"pa":null,C={nome:l.name||"Token",valores:M.atributos,riquezasFicha:new Map(Object.entries(M.riquezas).filter(([,S])=>S!=="—").map(([S,H])=>[Number(S),Number(H.slice(1))])),custo:h?{recurso:h==="par"?"PR":"PA",saldo:E[h]}:null,soMestre:!l.visible||M.tipo==="ameaca"},k=JSON.stringify([l.id,C.nome,C.valores,[...C.riquezasFicha],C.custo,C.soMestre]);if(J&&Pa===l.id){k!==ma&&(ma=k,J.atualizar(C));return}Pa=l.id,ma=k,ra=`menu-dados:${l.id}`,s.innerHTML="",J=fo(s,{tokenId:l.id,atributoDefinido:null,livre:!1,travado:!1,tipoInicial:"teste",areaInicial:"",danoModoInicial:null,macroContexto:"",categoriaRiquezaInicial:2,dadoRiquezaInicial:0,modificadorInicial:K,mostrarModificador:!0,selecaoInicial:U,confirmacaoRiqueza:null,confirmarRiquezaExterna:!0,envolverPopup:!1,...C},{onCancelar:()=>J==null?void 0:J.reiniciar(),onFechar:()=>{},onMudou:S=>{U=S.selecao,K=S.modificador,Ea()}}),J.desenhar();return}}if(Xa)return;J=null,Pa=null,ma="";const n=rt(U)===0,r=`<div class="guia-dados">
    <span class="seletor-dica">Rolagem avulsa — selecione um token com ficha para Teste/Dano/Riqueza</span>
    <span class="seletor-dados">${Ct.map(p=>{const f=U[p]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${p}"
          data-dado-guia="${p}"
          style="background:${go[p]}"
          title="d${p}: clique adiciona, clique direito tira"
          aria-label="Adicionar um d${p} ao conjunto">${p}</button>
        ${f>0?`<span class="seletor-selo">${f}</span>
        <button class="seletor-tirar" data-dado-guia-tirar="${p}"
          aria-label="Tirar um d${p} do conjunto">−</button>`:""}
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
      <strong>${xo(U,K)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${n?"disabled":""}>🎲 Rolar</button>
  </div>`;if(r===ra)return;ra=r,s.innerHTML=r;const u=(p,f)=>{U=Po(U,p,f),Qa(),Ea()};s.querySelectorAll("[data-dado-guia]").forEach(p=>{const f=Number(p.dataset.dadoGuia);p.addEventListener("click",()=>u(f,1)),p.addEventListener("contextmenu",l=>{l.preventDefault(),u(f,-1)})}),s.querySelectorAll("[data-dado-guia-tirar]").forEach(p=>p.addEventListener("click",()=>u(Number(p.dataset.dadoGuiaTirar),-1))),s.querySelectorAll("[data-modificador]").forEach(p=>p.addEventListener("click",()=>{K=Ao(K,Number(p.dataset.modificador)),Qa(),Ea()})),(b=s.querySelector("[data-dados-rolar]"))==null||b.addEventListener("click",()=>{rt(U)!==0&&L.broadcast.sendMessage(fa,{tipo:"abrir-popup-rolagem",tokenId:"",nome:qt(),atributo:null,atributos:{},tipoRolagem:"comum",selecao:Object.entries(U).filter(([,p])=>p>0).map(([p,f])=>`${p}:${f}`).join(","),modificador:K,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})})}async function ce(){const t=++mt,o=[la,F,ra],[a,i,s,n,m]=await Promise.all([vo(),yt(),Fo(),L.player.getSelection(),Go()]);if(t!==mt)return;const r=m.find(b=>b.id===s.id);r!=null&&r.name&&(ya=r.name),z==="ficha"&&Ko(i,s,n,m),z==="bastidores"&&ne(i,s,a,m,n),z==="dados"&&Qa(i,s,n,a),(o[0]!==la||o[1]!==F||o[2]!==ra||z!==pt)&&(pt=z,Ea())}let Ba=0,Ga=null;async function le(){var t,o;if(!(Et(!1,(t=document.activeElement)==null?void 0:t.tagName)&&((o=document.activeElement)!=null&&o.classList.contains("mini-valor"))))try{await Promise.race([So("desenhos-painel",ce),new Promise((a,i)=>setTimeout(()=>i(new Error("leitura demorou")),3e3))]),Ba=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),Ba<10&&Ga===null&&(Ba+=1,Ga=setTimeout(()=>{Ga=null,D()},600))}}const de=Ut(le,50);function D(t=!0){var o,a;Et(!1,(o=document.activeElement)==null?void 0:o.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))||de(t)}let ft=!1;L.onReady(()=>{if(ft)return;ft=!0,yo();let t="";L.scene.onMetadataChange(s=>{const n=Vt(s,Dt,{incluirHistorico:!1});n!==t&&(t=n,D(!1))});let o="";L.scene.items.onChange(s=>{Mo("eventos-itens");const n=Co("impressao-itens",()=>dt.impressao(s,wt,{tokenFichaId:z==="ficha"?j:null}));n!==o&&(o=n,D(!1))});let a="";L.player.onChange(s=>{ba={id:s.id,papel:s.role};const n=Ht(s);n!==a&&(a=n,D(!1))});let i="";L.party.onChange(s=>{Ma=s.map(m=>({id:m.id,name:m.name,role:m.role}));const n=_t(s);n!==i&&(i=n,D(!1))}),L.scene.onReadyChange(s=>{s&&(dt.limpar(),g=null,T=null,N="",I="",oa=null,na=null,X=null,la="",F="",ra="",Xa=null,J=null,Pa=null,ma="",D())}),D()});
