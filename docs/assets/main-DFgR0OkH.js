import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as L,d as ea,c as Qt,b as Wt,Q as Kt,h as Ct,a as St}from"./constantes-DEixtkrP.js";import{j as G,b as Ka,n as Zt,u as ae,v as te,w as ee,x as oe,y as se,z as ie,c as ne,A as re,p as Sa,B as ce,M as j,R as oa,C as Y,D as Tt,E as le,F as de,G as Nt,O as Za,P as at,K as lt,H as ka,I as ue,J as pe,L as dt,N as ut,Q as Lt,S as me,T as It,U as Fa,V as ha,W as be,X as fe,e as pt,f as mt,Y as bt,d as ft,Z as Oa,_ as ve,$ as he,a0 as Ga,a1 as Va,a2 as $e,a3 as ge,a4 as xe}from"./reconciliacao-DDvWPmAE.js";import{n as tt,_ as Rt,P as qt,g as Ae,H as Pe,r as Ee,y as Me,a1 as ye,a2 as Ce,a0 as Se}from"./iniciativa-DS50Vjvc.js";import{m as Te}from"./menu-rolagem-DQEKuS5A.js";import{I as Ne,l as Le,t as kt,q as Ie,f as z,r as ra,d as Ta,n as Ot,e as wa}from"./camada-BMPc1nzA.js";import{C as Re,c as vt,d as wt,e as qe,p as ke,f as Oe,s as we,h as De}from"./rolador-CwivTJaM.js";import{e as ze,c as je,m as Be,a as Fe}from"./contadores-CSMbTEHT.js";import{i as Ge,r as Ve,h as Ha}from"./macros-CYU75vpT.js";import{e as He}from"./texto-sentFWZL.js";function Na(t){return t.type==="IMAGE"}const Dt="degraus-de-dados-biblioteca",zt="com.degraus-de-dados.recursos/biblioteca-v1",et=1e3,Z=(t,o,a,s)=>{const i=Number(t);return Number.isFinite(i)?Math.max(a,Math.min(s,i)):o};function _e(t){if(!t||typeof t!="object")return null;const o=t;return typeof o.url!="string"||!/^https?:\/\//.test(o.url)?null:{url:o.url.slice(0,4e3),mime:typeof o.mime=="string"&&o.mime.startsWith("image/")?o.mime.slice(0,100):"image/png",width:Math.round(Z(o.width,200,1,2e4)),height:Math.round(Z(o.height,200,1,2e4))}}function Ue(t){var a,s;if(!t||typeof t!="object")return null;const o=t;return{dpi:Z(o.dpi,200,1,1e4),offset:{x:Z((a=o.offset)==null?void 0:a.x,0,-1e5,1e5),y:Z((s=o.offset)==null?void 0:s.y,0,-1e5,1e5)}}}function qa(t){var n,p;if(!t||typeof t!="object")return null;const o=t,a=Zt(o.ficha);if(!a)return null;const s=ae(a);if(!s)return null;const i=tt(o.recursos);return s.ficha.tipo==="ameaca"&&(i.donoId=null),{id:typeof o.id=="string"&&o.id?o.id.slice(0,200):G("biblioteca"),nome:(typeof o.nome=="string"?o.nome:"").trim().slice(0,200)||"Token",ficha:s.ficha,recursos:i,imagem:_e(o.imagem),grade:Ue(o.grade),escala:{x:Z((n=o.escala)==null?void 0:n.x,1,.01,100),y:Z((p=o.escala)==null?void 0:p.y,1,.01,100)},rotacao:Z(o.rotacao,0,-3600,3600)}}function Je(t){const o=Array.isArray(t)?t:t&&typeof t=="object"&&Array.isArray(t.entradas)?t.entradas:[],a=[];for(const s of o.slice(0,et)){const i=qa(s);i&&a.push(i)}return a}function jt(t,o=new Date().toISOString()){return JSON.stringify({formato:Dt,versao:1,exportadoEm:o,entradas:t.map(a=>({id:a.id,nome:a.nome,ficha:Ka(a.ficha),recursos:a.recursos,imagem:a.imagem,grade:a.grade,escala:a.escala,rotacao:a.rotacao}))},null,2)}function Bt(t){let o;try{o=JSON.parse(t)}catch{return[]}if(o&&typeof o=="object"&&!Array.isArray(o)){const a=o.formato;if(a!==void 0&&a!==Dt)return[]}return Je(o)}const ht=t=>JSON.stringify([t.nome,Ka(t.ficha),t.recursos,t.imagem]);function $t(t,o){const a=[...t],s=new Set(a.map(ht)),i=new Set(a.map(r=>r.id));let n=0,p=0;for(const r of o){if(a.length>=et)break;const u=ht(r);if(s.has(u)){p+=1;continue}const d=i.has(r.id)?{...r,id:G("biblioteca")}:r;a.push(d),i.add(d.id),s.add(u),n+=1}return{entradas:a,adicionadas:n,repetidas:p}}function K(t,o){return o.papel==="GM"?!0:t.ficha.tipo==="jogador"&&(t.recursos.donoId===null||t.recursos.donoId===o.id)}function _a(t,o,a,s){const i=a.trim().toLowerCase();return t.filter(n=>K(n,o)).filter(n=>s==="tudo"||s==="jogadores"&&n.ficha.tipo==="jogador"||s==="ameacas"&&n.ficha.tipo==="ameaca"||s==="chefes"&&n.ficha.tipo==="ameaca"&&n.ficha.categoria==="chefe").filter(n=>!i||n.nome.toLowerCase().includes(i)||n.ficha.ancestralidade.toLowerCase().includes(i)||n.ficha.origem.toLowerCase().includes(i)||n.ficha.profissao.toLowerCase().includes(i)).sort((n,p)=>n.nome.localeCompare(p.nome,"pt-BR"))}function ga(t,o,a){return a?t.map(s=>s.id===a?{...o,id:a}:s):t.length>=et?t:[...t,o]}function Xe(t,o,a){if(!K(t,a))return null;const s=t.ficha.tipo==="ameaca";return{nome:o.some(n=>n.trim().toLowerCase()===t.nome.trim().toLowerCase())?te(t.nome,o):t.nome,visivel:!s,ficha:{...t.ficha,id:G("ficha"),tokenId:"",talentos:t.ficha.talentos.map(n=>({...n,id:G("talento")})),equipamentos:t.ficha.equipamentos.map(n=>({...n,id:G("equipamento")})),notas:t.ficha.notas.map(n=>({...n,id:G("nota")})),atributos:{...t.ficha.atributos},riquezas:{...t.ficha.riquezas},rp:{...t.ficha.rp}},recursos:tt({...t.recursos,donoId:s?null:a.papel==="PLAYER"?a.id:t.recursos.donoId})}}function Ye(t,o){var u;const a=t.imagem??o,s=((u=t.grade)==null?void 0:u.dpi)??a.width,i=d=>{const m=Math.round(d*2)/2;return Math.max(.5,Math.abs(d-m)<=.1?m:Math.round(d))},n=i(a.width/s*t.escala.x),p=i(a.height/s*t.escala.y),r=a.width/n;return{grade:{dpi:r,offset:{x:a.width/2,y:a.height/2}},escala:{x:1,y:p*r/a.height}}}function Qe(t){if(!t)return[];try{const o=t.getItem(zt);return o?Bt(o):[]}catch{return[]}}function We(t,o){if(!t)return!1;try{return t.setItem(zt,jt(o)),!0}catch{return!1}}const ot=document.getElementById("app"),gt=ne();document.body.classList.add("painel-plugin");const La=new URLSearchParams(location.search);let w=["ficha","bastidores","dados"].includes(La.get("guia"))?La.get("guia"):"ficha",F=La.get("token")||null;const Ft=La.get("instancia")||"",st=t=>{try{L.broadcast.sendMessage(ea,{tipo:t,instancia:Ft},{destination:"LOCAL"}).catch(()=>{})}catch{}};st("painel-vivo");setInterval(()=>st("painel-vivo"),Ne);window.addEventListener("pagehide",()=>st("painel-fechou-nativo"));ot.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const la=t=>document.getElementById(`guia-${t}`);function it(){ot.querySelectorAll("[data-guia]").forEach(t=>{const o=t.dataset.guia===w;t.classList.toggle("ativa",o),t.setAttribute("aria-selected",String(o))}),["ficha","bastidores","dados"].forEach(t=>{la(t).hidden=t!==w})}ot.querySelectorAll("[data-guia]").forEach(t=>t.addEventListener("click",()=>{w!==t.dataset.guia&&(w=t.dataset.guia,it(),Ia=0,D())}));it();let Ia=0,xt=null,At=null;function Aa(t=!1){requestAnimationFrame(()=>{const o=document.querySelector(".painel-shell");if(!o)return;const a=la(w),s=[o,a].map(p=>p?{height:p.style.height,flex:p.style.flex,overflowY:p.style.overflowY}:null),i=a.scrollTop;o.style.height="auto",a.style.height="auto",a.style.flex="0 0 auto",a.style.overflowY="visible";const n=Math.ceil(o.offsetHeight)+12;[o,a].forEach((p,r)=>{const u=s[r];p&&u&&(p.style.height=u.height,p.style.flex=u.flex,p.style.overflowY=u.overflowY)}),a.scrollTop=i,!(Math.abs(n-Ia)<=2&&w===xt)&&(Ia=n,xt=w,L.broadcast.sendMessage(ea,{tipo:"painel-altura",altura:n,guia:w,token:F,instancia:Ft},{destination:"LOCAL"}).catch(()=>{}))})}let Pt=0;const g=He;function Ke(t,o){var s;const a=t&&t.type==="IMAGE"?(s=t.image)==null?void 0:s.url:void 0;return a?`<img class="retrato" src="${g(a)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${g(o.slice(0,1).toUpperCase())}</span>`}let ua="jogo",q="";const sa=new Set,pa=new Map;let Da="",fa="tokens",B=null,Ua="",Ja="tudo",I="",ta=null,ia=null,X=null,U=we(),W=0,na="",Xa=null,J=null,Pa=null,ma="",Ea=null,Ma=null,ba=null;async function Ze(){if(Ma)return Ma;const o=(await L.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role}));return o.length&&(Ma=o),o}async function ao(){return ba||(ba=await Ie(),ba)}function Gt(){return Ea||(L.player.getName().then(t=>{t&&(Ea=t)}).catch(()=>{}),"Jogador")}let ya=null,ca="",H="",Ya=!1,xa=null,x=null;const to=t=>({tokenId:t,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",atributoRestritoPersonalizado:null,origem:Za[0],origemCustom:"",profissao:at[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let N=null;const va=(t,o)=>t==="Personalizada…"?o.trim():t,Vt=t=>["ancestralidade","origem","profissao"].every(o=>va(t[o],t[`${o}Custom`])!=="")&&Ra(t)!==void 0,Ra=t=>fe(t.ancestralidade,t.atributoRestritoPersonalizado,t.ancestralidade==="Personalizada…");function $a(t,o){return[...t.values()].filter(a=>a.layer==="CHARACTER").filter(a=>{var s;return Sa(a,Ta(a),o,((s=z(a))==null?void 0:s.tipo)??null)}).sort((a,s)=>(a.name||"").localeCompare(s.name||"","pt-BR"))}function eo(t,o){var s;const a=t.type==="IMAGE"?(s=t.image)==null?void 0:s.url:void 0;return a?`<img class="ficha-token" src="${g(a)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${g(o.slice(0,1).toUpperCase())}</span>`}function Ca(t,o,a,s,i){return`<label class="ficha-rotulo">${o}</label>
  <select class="ficha-campo" data-identidade="${t}">
    ${[...a,"Personalizada…"].map(n=>`<option ${n===s?"selected":""}>${g(n)}</option>`).join("")}
  </select>
  ${s==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${t}"
        maxlength="${j}"
        placeholder="Escreva a sua opção" value="${g(i)}" />`:""}`}function oo(t,o){(!x||x.tokenId!==t.id)&&(x=to(t.id));const a=x;o.papel!=="GM"&&(a.tipo!=="jogador"||a.nivel!==1)&&(a.tipo="jogador",a.nivel=1,a.passo=Math.min(a.passo,4));const s=a.tipo==="ameaca"&&a.nivel>1?5:4,i=`<div class="criacao-passos">${Array.from({length:s},(f,b)=>`<i class="${b<a.passo?"on":""}"></i>`).join("")}</div>`;let n="";if(a.passo===1)n=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${g(t.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      ${o.papel==="GM"?`<button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>`:""}
    </div>
    ${o.papel!=="GM"?'<p class="ficha-dica">Ameaças são criadas pelo mestre.</p>':""}
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(f=>`<button data-criacao-categoria="${f}"
        class="${a.categoria===f?"sel":""}">${oa[f]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)n=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${Ca("ancestralidade","Ancestralidade",Nt,a.ancestralidade,a.ancestralidadeCustom)}
    ${a.ancestralidade==="Personalizada…"?`
    <label class="ficha-rotulo">Atributo restrito dela</label>
    <div class="escolha-4">${Y.map(f=>`<button data-criacao-restrito="${f}"
        class="${a.atributoRestritoPersonalizado===f?"sel":""}">${f}</button>`).join("")}
    </div>
    <p class="ficha-dica">O restrito não recebe o ponto de ancestralidade
    na criação; só ponto de redistribuição. Ao evoluir, sem restrição.</p>`:""}
    ${Ca("origem","Origem",Za,a.origem,a.origemCustom)}
    ${Ca("profissao","Profissão",at,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${lt.map((f,b)=>`<option value="${b}" ${a.kit===b?"selected":""}>${g(f.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const f=va(a.ancestralidade,a.ancestralidadeCustom),b=Ra(a)??null,M=1-ka(a.atributos);n=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">1 ponto de ancestralidade${b?`; ${b} é o restrito de ${g(f)} e não recebe esse ponto — nele só entra redistribuição`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${M}</strong></p>
    <div class="ficha-atributos">${Y.map(h=>`
      <div class="ficha-atributo"><span>${h}${h===b?" · restrito":""}</span>
      <b>${a.atributos[h]>0?"+":""}${a.atributos[h]}</b>
      <small>CD ${Tt(a.atributos[h])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${h}" ${ue(a.atributos,h)?"":"disabled"}>−</button>
        <button data-atributo-mais="${h}" ${pe(a.atributos,h,b)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&s===5){const b=dt(a)-a.pontosPv-a.pontosPm,M=ut(a.nivel),h=ka(a.atributosPares);n=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${oa[a.categoria]}: distribua os pontos de PV/PM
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
      <div class="escolha-4">${Y.map(A=>{const $=a.atributos[A]+a.atributosPares[A];return`<button data-evolucao-atributo="${A}"
          ${h>=M||$>=4?"disabled":""}>${A} + (${$>0?"+":""}${$})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const f=_t(a),b=Lt(f,Ht(a),null);n=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${oa[a.categoria]}`}
    · ${g(f.ancestralidade)} · ${g(f.origem)} · ${g(f.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${b.pvMax}</b></div>
      <div>PM<b>${b.pmMax}</b></div><div>PA<b>${b.paMax}</b></div>
      <div>PR<b>${b.parMax}</b></div>
    </div>
    <p class="ficha-dica">${me(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${g(lt[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const p=Vt(a),r=Ra(a),u=r!==void 0&&It(a.atributos,r),d=s<5||a.pontosPv+a.pontosPm===dt(a)&&ka(a.atributosPares)===ut(a.nivel),m=a.passo===1?!0:a.passo===2?p:a.passo===3?u:d;return`${i}${n}
  ${q?`<div class="mensagem">${g(q)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<s?`<button class="controle principal" data-criacao-avancar ${m?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${m?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Ht(t){return{pv:t.atributosPares.FOR+t.atributosPares.DES,pm:t.atributosPares.INT+t.atributosPares.VON}}function _t(t){const o={...t.atributos};for(const a of Y)o[a]+=t.atributosPares[a];return{tipo:t.tipo,categoria:t.tipo==="ameaca"?t.categoria:null,nivel:t.tipo==="jogador"?1:t.nivel,ancestralidade:va(t.ancestralidade,t.ancestralidadeCustom),origem:va(t.origem,t.origemCustom),profissao:va(t.profissao,t.profissaoCustom),atributos:o,pontosPv:t.pontosPv,pontosPm:t.pontosPm,kit:t.tipo==="jogador"?t.kit:null}}function so(t,o,a){const s=a?"":"disabled",i=(p,r,u,d)=>`
    <span class="mini-recurso" title="${d} ${r}/${u}">
      <span class="mini-rotulo">${d}</span>
      <button class="mini-passo" data-ficha-passo="${t}:${p}:-1" ${s}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${p}"
        style="width:${Math.round(Me(r,u)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${t}:${p}"
          value="${r}/${u}" ${s} autocomplete="off" spellcheck="false"
          aria-label="${d} ${r} de ${u}" /></span>
      <button class="mini-passo" data-ficha-passo="${t}:${p}:1" ${s}>+</button>
    </span>`,n=(p,r,u,d)=>`<span class="mini-pips" title="${d} ${r}/${u}">
      <span class="mini-rotulo">${d}</span>${u===0?`<span class="ficha-dica">sem ${d}</span>`:Array.from({length:Math.min(u,6)},(m,f)=>`<button class="mini-pip ${p} ${f<r?"aceso":""}"
            data-ficha-pip="${t}:${p}:${f}" ${s}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${i("pv",o.pv,o.pvMax,"PV")}${i("pm",o.pm,o.pmMax,"PM")}
    <span class="linha-pips">${n("pa",o.pa,o.paMax,"PA")}${n("par",o.par,o.parMax,"PR")}</span>
  </div>`}function io(t,o){const a=Ge(t);return a.some(s=>s.tipo==="macro")?`<div class="talento-texto-macros">${a.map(s=>s.tipo==="texto"?g(s.texto):`<button class="macro-chip macro-${s.macro.tipo}"
          data-macro-executar="${o}:${s.indice}"
          title="Executar macro">${g(Ve(s.macro))}</button>`).join("")}</div>`:""}function Qa(t,o){var a,s;return pa.get(t.id)??t.casas??{...Oa,nivel:o.nivel,atributo:((a=Ha(t.texto).find(i=>i.tipo==="teste"))==null?void 0:a.atributo)??Oa.atributo,danoFaces:((s=Ha(t.texto).find(i=>i.tipo==="dano"))==null?void 0:s.faces)??Oa.danoFaces}}function no(t,o,a){const s=a?"":"disabled";if(t.casas&&!sa.has(t.id)){const r=pt(t.casas);return`<div class="casas-resumo">
      <p class="casas-frase">${g(mt(t.nome,t.casas))}</p>
      <div class="casas-acoes">
        <button class="casas-usar" data-talento-usar="${t.id}">Usar · ${t.casas.quando==="reacao"?"1 PR":"1 PA"} + ${r.custo} PM</button>
        <button class="iconbtn" data-casas-abrir="${t.id}" ${s}
          title="Ajustar casas" aria-label="Ajustar casas">⚙</button>
      </div>
    </div>`}if(!sa.has(t.id))return`<div class="macro-menu"><button class="macro-mais"
      data-casas-abrir="${t.id}" ${s}>⚙ Casas</button></div>`;const i=Qa(t,o),n=pt(i),p=(r,u,d,m)=>`<label class="casa-campo">${u}<select data-casa="${t.id}:${r}" ${s}>${d.map(([f,b])=>`<option value="${f}" ${f===m?"selected":""}>${b}</option>`).join("")}</select></label>`;return`<div class="casas-talento">
    <div class="casas-linha-n">
      ${p("nivel","N do talento",Array.from({length:12},(r,u)=>[String(u+1),String(u+1)]),String(i.nivel))}
      <span>teto <b>${n.teto} PM</b> (${bt(i.nivel)})</span>
      <span>custo <b>${n.custo} PM</b></span>
      <span class="selo-teto ${n.dentroDoTeto?"ok":"acima"}">${n.dentroDoTeto?"✓ dentro do teto":"⚠ acima do teto — não salva"}</span>
    </div>
    <div class="casas-grade">
      ${p("quando","Quando",[["propria","própria · 1 PA"],["reacao","reação · 1 PR"]],i.quando)}
      ${p("alcance","alcance",[["curto","curto (até 6q)"],["medio","médio"],["longo","longo"]],i.alcance)}
      ${p("alvoTipo","alvos",[["si","em si"],["aliados","aliados"],["ameacas","ameaças"]],i.alvoTipo)}
      ${p("alvoNumero","número de alvos",[["1","1"],["2","2"],["3","3"],["4","4"]],String(i.alvoNumero))}
      ${p("atributo","testa",[["sem-teste","sem teste"],...Y.map(r=>[r,r])],i.atributo)}
      ${p("danoFaces","se falhar",[["0","sem dano"],...wt.map(r=>[String(r),`dano d${r}`])],String(i.danoFaces))}
      ${p("condicao","condição",[["sem","sem condição"],["leve","leve"],["media","média"],["grave","grave"],["personalizada","personalizada"]],i.condicao)}
      ${p("efeito","efeito",[["nenhum","sem efeito"],["vantagem","vantagem"],["desvantagem","desvantagem"]],i.efeito)}
      ${p("ajustePm","PM",Array.from({length:11},(r,u)=>{const d=u-5;return[String(d),d===0?"0 PM":`${d>0?"+":"−"}${Math.abs(d)} PM`]}),String(i.ajustePm))}
      ${p("duracao","duração",[["instantanea","instantânea"],["proximo-turno","início do próximo turno"],["sustentado","sustentado"]],i.duracao)}
      ${p("segundaParte","segunda parte",[["nenhuma","nenhuma"],["secundaria","secundária (sempre)"],["condicional","condicional (+1 PM)"],["atenuante","atenuante/risco"]],i.segundaParte)}
    </div>
    ${i.segundaParte!=="nenhuma"?`<div class="casas-grade">
      <label class="casa-campo">Efeito secundário<input
        data-casa-segunda="${t.id}" maxlength="${j}"
        placeholder="ex.: empurra 1 quadrado" value="${g(i.segundaParteTexto)}" ${s} /></label>
    </div>`:""}
    ${i.condicao==="personalizada"?`<div class="casas-grade">
      <label class="casa-campo">Nome da condição<input
        data-casa-nome="${t.id}" maxlength="${j}"
        placeholder="ex.: Congelado" value="${g(i.condicaoNome)}" ${s} /></label>
      ${p("gravidade","gravidade (preço)",[["leve","leve"],["media","média"],["grave","grave"]],i.gravidade)}
    </div>`:""}
    <p class="casas-frase">${g(mt(t.nome,i))}</p>
    <p class="casas-conta">Conta aberta: dano ${n.dano} + condição ${n.condicao}
      + alcance ${n.alcance} + alvos extras ${n.alvos} + efeito ${n.efeito} + segunda parte ${n.segundaParte} ${n.ajuste>=0?"+":"−"} PM ${Math.abs(n.ajuste)} = <b>${n.custo} PM</b>
      · teto ${bt(i.nivel)}: ${n.teto} PM
      <span class="selo-teto ${n.dentroDoTeto?"ok":"acima"}">${n.dentroDoTeto?"✓ dentro do teto":"⚠ acima do teto"}</span></p>
    <div class="casas-acoes">
      <button class="balao-principal casas-usar" data-talento-usar="${t.id}"
        ${t.casas&&n.dentroDoTeto?"":"disabled"}>Usar · ${i.quando==="reacao"?"1 PR":"1 PA"} + ${n.custo} PM</button>
      <button data-casas-pronto="${t.id}"
        ${a&&n.dentroDoTeto?"":"disabled"}>Pronto</button>
      <button data-casas-fechar="${t.id}">Colapsar</button>
      ${t.casas?`<button data-casas-remover="${t.id}" ${s}>Remover casas</button>`:""}
    </div>
  </div>`}function ro(t,o){const a=o?"":"disabled",s=t.talentos.length>=Fa;return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${o&&!s?"":"disabled"}
      title="${s?`Limite de ${Fa} talentos`:"Acrescentar talento"}"
      aria-label="Acrescentar talento">+</button></div>`+t.talentos.map((i,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${i.id}" value="${g(i.nome)}"
        maxlength="${j}"
        placeholder="Nome do talento" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${i.id}"
          ${i.nome.trim()||i.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${i.id}" ${n===0||!o?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${i.id}" ${n===t.talentos.length-1||!o?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${i.id}" ${a} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${i.id}"
      maxlength="${ha}"
      placeholder="Texto editável do talento" ${a}>${g(i.texto)}</textarea>
    ${io(i.texto,i.id)}
    ${no(i,t,o)}
  </div>`).join("")}function co(t,o){const a=o?"":"disabled",s=t.equipamentos.length>=Ga;return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${o&&!s?"":"disabled"}
      title="${s?`Limite de ${Ga} equipamentos`:"Acrescentar equipamento"}"
      aria-label="Acrescentar equipamento">+</button></div>`+t.equipamentos.map(i=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${i.id}" value="${g(i.nome)}"
      maxlength="${j}" ${a} />
    <button class="iconbtn" data-equip-excluir="${i.id}" ${a} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${i.id}"
    maxlength="${ha}"
    placeholder="Descrição do equipamento" ${a}>${g(i.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+ge.map(({categoria:i,condicao:n})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${i}</b><small>${n}</small></div>
    <select data-riqueza="${i}" ${a}>${xe.map(p=>`<option ${t.riquezas[i]===p?"selected":""}>${p}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${i}"
      ${o&&t.riquezas[i]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${i} (${t.riquezas[i]}) no popup"
      aria-label="Rolar Riqueza ${i}">🎲</button></div>`).join("")}function lo(t,o){const a=o?"":"disabled",s=t.notas.length>=Va;return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${o&&!s?"":"disabled"}
      title="${s?`Limite de ${Va} notas`:"Acrescentar nota"}"
      aria-label="Acrescentar nota">+</button></div>`+(t.notas.length?t.notas.map((i,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${i.id}" value="${g(i.titulo)}"
        maxlength="${j}"
        placeholder="Título da nota" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${i.id}" ${n===0||!o?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${i.id}" ${n===t.notas.length-1||!o?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${i.id}" ${a} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${i.id}"
      maxlength="${ha}"
      placeholder="Texto da nota" ${a}>${g(i.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function uo(t,o){(!N||N.tokenId!==t.id)&&(N={tokenId:t.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=N,s=o.nivel+1,i=be(o),n=2-a.pontosPv-a.pontosPm,p=n===0&&(!i||a.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${s}</div>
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
    ${i?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${Y.map(r=>`<button data-subida-atributo="${r}" class="${a.atributo===r?"sel":""}"
        ${o.atributos[r]>=4?"disabled":""}>${r} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      maxlength="${j}"
      value="${g(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      maxlength="${ha}"
      placeholder="Texto editável">${g(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${p?"":"disabled"}>Aplicar N ${s}</button></div>
  </div>`}function po(t,o,a,s=[]){const i=la("ficha"),n=document.activeElement;if(!Ya&&n&&i.contains(n)&&["INPUT","TEXTAREA","SELECT"].includes(n.tagName))return;Ya=!1;const p=$a(t,o);F=re(F,a,p.map(b=>b.id));const r=F?t.get(F):void 0,u=p.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${p.map(b=>`<option value="${b.id}"
        ${b.id===F?"selected":""}>${g(b.name||"Token")}</option>`).join("")}
    </select>`:"";let d;if(!r)d=`<p class="vazio grande">Nenhum token acessível na cena.
      ${o.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const b=z(r);if(!b)d=oo(r,o);else{const M=ra(r)??{...qt},h=Sa(r,M.donoId,o,b.tipo),A=ua==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${b.exaustao}</span>${b.vantagem?`<span class="chip chip-vantagem">⭐ Vantagem${h?' <button data-vantagem-remover aria-label="Remover vantagem">×</button>':""}</span>`:""}${b.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem${h?' <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>':""}</span>`:""}${(b.condicoes??[]).map($=>`<span class="chip chip-condicao" title="${g($.fonte)} · ${g(ce($.duracao))}">${g($.nome)}${h?` <button data-condicao-remover="${$.id}" aria-label="Remover condição">×</button>`:""}</span>`).join("")}</div></div>
          ${ro(b,h)}`:ua==="personagem"?(o.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${M.donoId?"":"selected"}>Mestre</option>
            ${s.filter($=>$.role!=="GM").map($=>`<option value="${$.id}" ${M.donoId===$.id?"selected":""}>${g($.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map($=>{const y=$==="ancestralidade"?Nt:$==="origem"?Za:at,k=b[$],S=ya===$||!y.includes(k),_=$==="ancestralidade"?"Ancestralidade":$==="origem"?"Origem":"Profissão";return Ca(`ficha-${$}`,_,y,S?"Personalizada…":k,S?k:"")+`<textarea class="ficha-campo rp" data-rp="${$}"
              maxlength="${ha}"
              placeholder="RP — como ${_.toLowerCase()} aparece no personagem"
              ${h?"":"disabled"}>${g(b.rp[$])}</textarea>`}).join(""):ua==="itens"?co(b,h):lo(b,h);d=`
      <div class="ficha-cabecalho">
        ${eo(r,r.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${g(r.name||"")}"
            maxlength="${j}"
            ${h?"":"disabled"} aria-label="Nome" />
          <span class="sub">${g(b.ancestralidade)} · ${g(b.origem)} · ${g(b.profissao)}</span>
          <span class="sub">${b.tipo==="jogador"?"Jogador":`Ameaça · ${oa[b.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${b.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${h?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${b.xp}/10</span>
            <button data-xp-mais ${h?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${so(r.id,M,h)}
      <div class="ficha-atributos">${Y.map($=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${$}" ${h?"":"disabled"}
          title="Rolar ${$} (abre o popup de rolagem, padrão ${Re})"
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
      ${le(b)&&h?uo(r,b):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([$,y])=>`<button data-subguia="${$}" class="${ua===$?"on":""}">${y}</button>`).join("")}
      </div>
      ${A}`}}const m=`<div class="ficha">${u}${d}
    ${q&&r&&z(r)?`<div class="mensagem">${g(q)}</div>`:""}</div>`;if(m===ca)return;ca=m;const f=i.scrollTop;i.innerHTML=m,i.scrollTop=f,mo(t,o)}function E(t=!1){ca="",t&&(Ya=!0),D()}function mo(t,o){var $,y,k,S,_,Q,nt;const a=la("ficha"),s=(e,c)=>a.querySelectorAll(e).forEach(l=>l.addEventListener("click",()=>c(l))),i=F?t.get(F):void 0;if(($=a.querySelector("#ficha-token"))==null||$.addEventListener("change",e=>{F=e.target.value,x=null,N=null,q="",E(!0)}),!i)return;const n=i.id,p=i,r=async(e,c="Só o dono do token ou o mestre edita esta ficha.")=>{const l=await wa(n,(v,P)=>v?e(v,P):null,o).catch(()=>({ok:!1,truncou:!1}));q=l.ok?l.truncou?"Texto longo demais: foi truncado no limite da ficha.":"":c,E()},u=async e=>{q=await Ot(n,e,o).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",E()};s("[data-criacao-tipo]",e=>{x&&(x.tipo=e.dataset.criacaoTipo,x.tipo==="jogador"&&(x.nivel=1),E())}),s("[data-criacao-categoria]",e=>{x&&(x.categoria=e.dataset.criacaoCategoria),E()}),s("[data-criacao-restrito]",e=>{x&&(x.atributoRestritoPersonalizado=e.dataset.criacaoRestrito),E()}),(y=a.querySelector("#criacao-nivel"))==null||y.addEventListener("change",e=>{x&&(x.nivel=Math.max(1,Math.min(12,Math.round(Number(e.target.value))||1))),E()}),a.querySelectorAll("[data-identidade]").forEach(e=>e.addEventListener("change",()=>{const c=e.dataset.identidade;if(c.startsWith("ficha-")){const l=c.slice(6);e.value!=="Personalizada…"?(ya=null,r(v=>({ficha:{...v,[l]:e.value}}))):(ya=l,xa=c,E(!0));return}x&&(x[c]=e.value,e.value==="Personalizada…"&&(xa=c),E(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(e=>{xa===e.dataset.identidadeCustom&&(xa=null,e.focus(),e.select()),e.addEventListener("input",()=>{const c=e.dataset.identidadeCustom;if(c.startsWith("ficha-")||!x)return;x[`${c}Custom`]=e.value;const l=a.querySelector("[data-criacao-avancar]");l&&(l.disabled=!Vt(x))}),e.addEventListener("change",()=>{const c=e.dataset.identidadeCustom;if(c.startsWith("ficha-")){const l=c.slice(6);e.value.trim()&&(ya=null,r(v=>({ficha:{...v,[l]:e.value.trim()}})));return}x&&(x[`${c}Custom`]=e.value)})}),(k=a.querySelector("#criacao-kit"))==null||k.addEventListener("change",e=>{x&&(x.kit=Number(e.target.value))}),s("[data-atributo-mais]",e=>{x&&(x.atributos[e.dataset.atributoMais]+=1),E()}),s("[data-atributo-menos]",e=>{x&&(x.atributos[e.dataset.atributoMenos]-=1),E()}),s("[data-evolucao-pv]",()=>{x&&(x.pontosPv+=1),E()}),s("[data-evolucao-pm]",()=>{x&&(x.pontosPm+=1),E()}),s("[data-evolucao-pv-menos]",()=>{x&&(x.pontosPv-=1),E()}),s("[data-evolucao-pm-menos]",()=>{x&&(x.pontosPm-=1),E()}),s("[data-evolucao-atributo]",e=>{x&&(x.atributosPares[e.dataset.evolucaoAtributo]+=1),E()}),s("[data-evolucao-refazer]",()=>{x&&(x.pontosPv=0,x.pontosPm=0,x.atributosPares={FOR:0,DES:0,INT:0,VON:0}),E()}),s("[data-criacao-voltar]",()=>{x&&(x.passo-=1),E()}),s("[data-criacao-avancar]",()=>{x&&(x.passo+=1),q="",E()}),s("[data-criacao-criar]",async()=>{if(!x)return;const e=x,c=_t(e),l=Ra(e);if(l===void 0||!It(e.atributos,l)){q="Confira os atributos: 1 ponto de ancestralidade fora do restrito (redistribuição pode ir nele).",E();return}if(!ve(c,o.papel)){q="Só o mestre cria Ameaça ou ficha acima do N1.",E();return}let v=!1;const P=await wa(n,(C,T)=>{if(C)return null;v=c.tipo==="ameaca"&&!!T.donoId;const V=c.tipo==="ameaca"?null:T.donoId??(o.papel==="PLAYER"?o.id:null);return{ficha:he(c),recursos:Lt(c,Ht(e),V)}},o).catch(()=>({ok:!1,truncou:!1}));q=P.ok?v?"Ameaça criada sem dono: só o mestre acessa a ficha dela.":"":"Não deu para criar: a ficha já existe ou sem permissão.",P.ok&&(x=null),E()}),s("[data-subguia]",e=>{ua=e.dataset.subguia,E()}),(S=a.querySelector("#ficha-dono"))==null||S.addEventListener("change",e=>{const c=e.target.value||null;r((l,v)=>({ficha:l,recursos:{...v,donoId:c}}))}),(_=a.querySelector("#ficha-nome"))==null||_.addEventListener("change",e=>{const c=e.target.value;r(l=>({ficha:l,nome:c}))}),s("[data-xp-mais]",()=>r(e=>({ficha:{...e,xp:e.xp+1}}))),s("[data-xp-menos]",()=>r(e=>({ficha:{...e,xp:Math.max(0,e.xp-1)}}))),s("[data-exaustao-mais]",()=>r(e=>({ficha:{...e,exaustao:e.exaustao+1}}))),s("[data-exaustao-menos]",()=>r(e=>({ficha:{...e,exaustao:Math.max(0,e.exaustao-1)}}))),s("[data-ficha-passo]",e=>{const[,c,l]=e.dataset.fichaPasso.split(":");u(v=>ye(v,c,Number(l)))}),s("[data-ficha-pip]",e=>{const[,c,l]=e.dataset.fichaPip.split(":");u(v=>Ce(v,c,Number(l)))}),a.querySelectorAll("[data-ficha-valor]").forEach(e=>{let c=!1;const l=()=>{if(c)return;c=!0;const[,v]=e.dataset.fichaValor.split(":"),P=e.value;e.blur(),u(C=>Se(C,v,P)??C)};e.addEventListener("keydown",v=>{v.key==="Enter"&&(v.preventDefault(),l()),v.key==="Escape"&&(c=!0,e.blur(),E())}),e.addEventListener("blur",l)}),s("[data-talento-mostrar]",async e=>{var rt,ct;const c=e.dataset.talentoMostrar,v=(await kt()).get(n),P=z(v),C=P==null?void 0:P.talentos.find(Yt=>Yt.id===c);if(!v||!P||!C)return;if(!Sa(v,Ta(v),o,P.tipo)){q="Você não acessa esta ficha.",E();return}const T=(rt=a.querySelector(`[data-talento-nome="${c}"]`))==null?void 0:rt.value,V=(ct=a.querySelector(`[data-talento-texto="${c}"]`))==null?void 0:ct.value,da=(T??C.nome).trim(),Jt=V??C.texto,Xt=da||"Talento";await L.broadcast.sendMessage(ea,{tipo:"talento-balao",tokenId:n,titulo:Xt,texto:Jt,registrarLog:!0,talentoId:c},{destination:"LOCAL"}).catch(()=>{})});const d=e=>r(c=>({ficha:{...c,talentos:e([...c.talentos])}}));s("[data-condicao-remover]",e=>r(c=>({ficha:{...c,condicoes:(c.condicoes??[]).filter(l=>l.id!==e.dataset.condicaoRemover)}}))),s("[data-casas-abrir]",e=>{sa.add(e.dataset.casasAbrir),E()}),s("[data-casas-fechar]",e=>{sa.delete(e.dataset.casasFechar),E()}),s("[data-casas-pronto]",e=>{const c=e.dataset.casasPronto,l=z(p),v=l==null?void 0:l.talentos.find(C=>C.id===c);if(!l||!v)return;const P=Qa(v,l);if(!ft(P)){q="Acima do teto pelo N: não salvou.",E();return}sa.delete(c),pa.delete(c),d(C=>C.map(T=>T.id===c?{...T,casas:P}:T))}),s("[data-casas-remover]",e=>{pa.delete(e.dataset.casasRemover),d(c=>c.map(l=>l.id===e.dataset.casasRemover?{...l,casas:void 0}:l))}),s("[data-talento-usar]",async e=>{e.disabled=!0,await L.broadcast.sendMessage(ea,{tipo:"talento-usar",tokenId:n,talentoId:e.dataset.talentoUsar},{destination:"LOCAL"}).catch(()=>{})});const m=(e,c,l)=>{const v=z(p),P=v==null?void 0:v.talentos.find(V=>V.id===e);if(!v||!P)return;const T={...Qa(P,v)};if(c==="nivel"?T.nivel=Number(l)||1:c==="danoFaces"?T.danoFaces=Number(l)||0:c==="ajustePm"?T.ajustePm=Math.max(-5,Math.min(5,Number(l)||0)):c==="alvoNumero"?T.alvoNumero=Math.max(1,Math.min(4,Number(l)||1)):c==="alvoTipo"?(T.alvoTipo=l,T.alvoTipo==="si"&&(T.alvoNumero=1)):c==="condicaoNome"?T.condicaoNome=l:T[c]=l,!ft(T)){pa.set(e,T),q="Acima do teto pelo N: não salvou.",E(!0);return}pa.set(e,T),d(V=>V.map(da=>da.id===e?{...da,casas:T}:da)),E(!0)};a.querySelectorAll("[data-casa]").forEach(e=>e.addEventListener("change",()=>{const[c,l]=e.dataset.casa.split(":");m(c,l,e.value)})),a.querySelectorAll("[data-casa-nome]").forEach(e=>e.addEventListener("change",()=>m(e.dataset.casaNome,"condicaoNome",e.value))),a.querySelectorAll("[data-casa-segunda]").forEach(e=>e.addEventListener("change",()=>m(e.dataset.casaSegunda,"segundaParteTexto",e.value))),s("[data-talento-mais]",()=>{const e=G("talento");sa.add(e),d(c=>c.length>=Fa?c:[...c,{id:e,nome:"",texto:""}])}),s("[data-talento-excluir]",e=>d(c=>c.filter(l=>l.id!==e.dataset.talentoExcluir)));const f=(e,c)=>d(l=>{const v=l.findIndex(C=>C.id===e),P=v+c;return v<0||P<0||P>=l.length||([l[P],l[v]]=[l[v],l[P]]),l});s("[data-talento-cima]",e=>f(e.dataset.talentoCima,-1)),s("[data-talento-baixo]",e=>f(e.dataset.talentoBaixo,1)),s("[data-vantagem-remover]",()=>r(e=>({ficha:{...e,vantagem:!1}}))),s("[data-desvantagem-remover]",()=>r(e=>({ficha:{...e,desvantagem:!1}}))),s("[data-macro-executar]",async e=>{var T,V;e.disabled=!0;const[c,l]=e.dataset.macroExecutar.split(":"),v=((T=a.querySelector(`[data-talento-texto="${c}"]`))==null?void 0:T.value)??"",P=Ha(v),C=P[Number(l)];C&&await L.broadcast.sendMessage(ea,{tipo:"macro-executar",tokenId:n,macro:C,indice:Number(l),macros:P,talentoNome:((V=a.querySelector(`[data-talento-nome="${c}"]`))==null?void 0:V.value)??""},{destination:"LOCAL"}).catch(()=>{})});const b=e=>{var P,C;const c=a.querySelector(`[data-talento-mostrar="${e}"]`);if(!c)return;const l=((P=a.querySelector(`[data-talento-nome="${e}"]`))==null?void 0:P.value)??"",v=((C=a.querySelector(`[data-talento-texto="${e}"]`))==null?void 0:C.value)??"";c.disabled=!(l.trim()||v.trim())};a.querySelectorAll("[data-talento-nome]").forEach(e=>{e.addEventListener("input",()=>b(e.dataset.talentoNome)),e.addEventListener("change",()=>d(c=>c.map(l=>l.id===e.dataset.talentoNome?{...l,nome:e.value}:l)))}),a.querySelectorAll("[data-talento-texto]").forEach(e=>{e.addEventListener("input",()=>b(e.dataset.talentoTexto)),e.addEventListener("change",()=>d(c=>c.map(l=>l.id===e.dataset.talentoTexto?{...l,texto:e.value}:l)))}),a.querySelectorAll("[data-rp]").forEach(e=>e.addEventListener("change",()=>r(c=>({ficha:{...c,rp:{...c.rp,[e.dataset.rp]:e.value}}})))),s("[data-equip-mais]",()=>r(e=>({ficha:{...e,equipamentos:e.equipamentos.length>=Ga?e.equipamentos:[...e.equipamentos,{id:G("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),s("[data-equip-excluir]",e=>r(c=>({ficha:{...c,equipamentos:c.equipamentos.filter(l=>l.id!==e.dataset.equipExcluir)}}))),a.querySelectorAll("[data-equip-nome]").forEach(e=>e.addEventListener("change",()=>r(c=>({ficha:{...c,equipamentos:c.equipamentos.map(l=>l.id===e.dataset.equipNome?{...l,nome:e.value}:l)}})))),a.querySelectorAll("[data-equip-descricao]").forEach(e=>e.addEventListener("change",()=>r(c=>({ficha:{...c,equipamentos:c.equipamentos.map(l=>l.id===e.dataset.equipDescricao?{...l,descricao:e.value}:l)}})))),a.querySelectorAll("[data-riqueza]").forEach(e=>e.addEventListener("change",()=>{r(c=>({ficha:{...c,riquezas:{...c.riquezas,[Number(e.dataset.riqueza)]:e.value}}})).then(()=>E(!0))}));const M=e=>r(c=>({ficha:{...c,notas:e([...c.notas])}}));s("[data-nota-mais]",()=>M(e=>e.length>=Va?e:[...e,{id:G("nota"),titulo:"",texto:""}])),s("[data-nota-excluir]",e=>M(c=>c.filter(l=>l.id!==e.dataset.notaExcluir)));const h=(e,c)=>M(l=>{const v=l.findIndex(C=>C.id===e),P=v+c;return v<0||P<0||P>=l.length||([l[P],l[v]]=[l[v],l[P]]),l});s("[data-nota-cima]",e=>h(e.dataset.notaCima,-1)),s("[data-nota-baixo]",e=>h(e.dataset.notaBaixo,1)),a.querySelectorAll("[data-nota-titulo]").forEach(e=>e.addEventListener("change",()=>M(c=>c.map(l=>l.id===e.dataset.notaTitulo?{...l,titulo:e.value}:l)))),a.querySelectorAll("[data-nota-texto]").forEach(e=>e.addEventListener("change",()=>M(c=>c.map(l=>l.id===e.dataset.notaTexto?{...l,texto:e.value}:l))));const A=(e,c={})=>{var v,P;const l=z(p);if(l){if(!Sa(p,Ta(p),o,l.tipo)){q="Você não acessa esta ficha.",E(!0);return}Gt(),L.broadcast.sendMessage(ea,{tipo:"abrir-popup-rolagem",tokenId:n,nome:p.name||"Token",atributo:e,atributos:l.atributos,tipoRolagem:c.tipoRolagem??"teste",dadoRiqueza:c.dadoRiqueza??0,categoriaRiqueza:c.categoriaRiqueza??"",riquezas:Object.entries(l.riquezas).filter(([,C])=>C!=="—").map(([C,T])=>`${C}:${T.slice(1)}`).join(","),pa:((v=ra(p))==null?void 0:v.pa)??0,par:((P=ra(p))==null?void 0:P.par)??0,soMestre:!p.visible||l.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};s("[data-atributo-rolar]",e=>A(e.dataset.atributoRolar)),s("[data-riqueza-rolar]",e=>{const c=Number(e.dataset.riquezaRolar),l=z(p),v=l==null?void 0:l.riquezas[c];A(null,{tipoRolagem:"riqueza",dadoRiqueza:v&&v!=="—"?Number(v.slice(1)):0,categoriaRiqueza:String(c)})}),s("[data-subida-pv]",()=>{N&&(N.pontosPv+=1),E()}),s("[data-subida-pm]",()=>{N&&(N.pontosPm+=1),E()}),s("[data-subida-pv-menos]",()=>{N&&(N.pontosPv-=1),E()}),s("[data-subida-pm-menos]",()=>{N&&(N.pontosPm-=1),E()}),s("[data-subida-atributo]",e=>{N&&(N.atributo=e.dataset.subidaAtributo),E()}),(Q=a.querySelector("#subida-talento-nome"))==null||Q.addEventListener("input",e=>{N&&(N.talentoNome=e.target.value)}),(nt=a.querySelector("#subida-talento-texto"))==null||nt.addEventListener("input",e=>{N&&(N.talentoTexto=e.target.value)}),s("[data-subida-depois]",()=>{N=null,E()}),s("[data-subida-aplicar]",async()=>{var l,v;if(!N)return;const e=N;e.talentoNome=((l=a.querySelector("#subida-talento-nome"))==null?void 0:l.value)??"",e.talentoTexto=((v=a.querySelector("#subida-talento-texto"))==null?void 0:v.value)??"";const c=await wa(n,(P,C)=>P?$e(P,C,e):null,o).catch(()=>({ok:!1,truncou:!1}));q=c.ok?"":"Subida recusada: confira pontos e atributo.",c.ok&&(N=null),E()})}function Ut(){try{return window.localStorage}catch{return null}}function O(){return B===null&&(B=Qe(Ut())),B}function aa(){const t=We(Ut(),B??[]);return t||(I="Não deu para guardar no aparelho (armazenamento cheio ou bloqueado). Exporte o arquivo para não perder."),t}function R(){H="",D()}function bo(t,o){const a=z(t);if(!a)return null;const s=ra(t)??{...qt};return qa({id:G("biblioteca"),nome:t.name||"Token",ficha:a,recursos:{...s,donoId:a.tipo==="ameaca"?null:o.papel==="PLAYER"?o.id:s.donoId},imagem:Na(t)?t.image:null,grade:Na(t)?t.grid:null,escala:t.scale,rotacao:t.rotation})}function fo(t){return qa({id:G("biblioteca"),nome:t.name||"Token",ficha:t.metadata[Ct],recursos:t.metadata[St],imagem:Na(t)?t.image:null,grade:Na(t)?t.grid:null,escala:t.scale,rotacao:t.rotation})}const Et={url:"https://ilsanfer.github.io/Degraus-de-Dados/icon.png",mime:"image/png",width:200,height:200};function Mt(t,o,a,s,i,n){const{grade:p,escala:r}=Ye(t,Et),d=Kt(t.imagem??Et,p).name(o).layer("CHARACTER").position(n).scale(r).rotation(t.rotacao).visible(i).build();return d.metadata[Ct]=Ka({...a,tokenId:d.id}),d.metadata[St]=tt(s),d}function vo(t){return t.imagem?`<img class="retrato" src="${g(t.imagem.url)}" alt="" loading="lazy" decoding="async" />`:`<span class="retrato retrato-letra">${g(t.nome.slice(0,1).toUpperCase())}</span>`}function ho(t){const o=t.ficha,a=t.recursos,s=(i,n,p,r,u)=>`
    <label class="bib-campo">${n}
      <input type="number" data-bib-editar="${i}" value="${p}"
        min="${r}" max="${u}" /></label>`;return`<div class="ficha-cartao bib-editor">
    <div class="linha-espaco"><strong>Editar guardada</strong>
      <span class="chip">${o.tipo==="jogador"?"Jogador":`Ameaça · ${oa[o.categoria??"comum"]}`}</span></div>
    <p class="ficha-dica">Editar a guardada não mexe nos tokens já em cena.
      Talentos, equipamentos e notas ficam como estão — ajuste-os
      invocando, editando na ficha e salvando de novo.</p>
    <label class="ficha-rotulo">Nome</label>
    <input class="ficha-campo" data-bib-editar="nome"
      maxlength="${j}" value="${g(t.nome)}" />
    <div class="bib-grade">
      ${s("nivel","N",o.nivel,1,12)}
      ${s("xp","XP",o.xp,0,999)}
      ${s("exaustao","Exaustão",o.exaustao,0,99)}
      ${Y.map(i=>s(`atributo-${i}`,i,o.atributos[i],-1,4)).join("")}
    </div>
    ${["ancestralidade","origem","profissao"].map(i=>`
      <label class="ficha-rotulo">${i==="ancestralidade"?"Ancestralidade":i==="origem"?"Origem":"Profissão"}</label>
      <input class="ficha-campo" data-bib-editar="${i}"
        maxlength="${j}" value="${g(o[i])}" />`).join("")}
    <div class="bib-grade">
      ${s("pv","PV",a.pv,0,999)}${s("pvMax","PV máx.",a.pvMax,1,999)}
      ${s("pm","PM",a.pm,0,999)}${s("pmMax","PM máx.",a.pmMax,1,999)}
      ${s("pa","PA",a.pa,0,999)}${s("paMax","PA máx.",a.paMax,0,999)}
      ${s("par","PR",a.par,0,999)}${s("parMax","PR máx.",a.parMax,0,999)}
    </div>
    <div class="ficha-acoes">
      <button class="controle" data-bib-editar-cancelar>Cancelar</button>
      <button class="controle principal" data-bib-editar-salvar="${t.id}">Salvar guardada</button>
    </div>
  </div>`}function $o(t,o,a){const s=O(),i=_a(s,o,Ua,Ja),n=(a==null?void 0:a.length)===1?t.get(a[0]):void 0,p=!!n&&$a(t,o).some(d=>d.id===n.id)&&!!z(n),r=[["tudo","Tudo"],["jogadores","Jogadores"],["ameacas","Ameaças"],["chefes","Chefes"]],u=i.map(d=>{const m=d.ficha,f=d.recursos;return`<div class="bastidor-linha bib-linha">
      ${vo(d)}
      <span class="bastidor-textos">
        <span class="nome">${g(d.nome)}</span>
        <span class="sub">${m.tipo==="jogador"?"Jogador":`Ameaça · ${oa[m.categoria??"comum"]}`} · N ${m.nivel}
          · PV ${f.pv}/${f.pvMax} · PM ${f.pm}/${f.pmMax}
          · PA ${f.pa}/${f.paMax} · PR ${f.par}/${f.parMax}</span>
      </span>
      <span class="bib-acoes">
        <button class="controle principal" data-bib-invocar="${d.id}">Invocar</button>
        <button class="controle" data-bib-editar-abrir="${d.id}">Editar</button>
        ${ia===d.id?`<button class="controle bib-apagar" data-bib-apagar-confirmar="${d.id}">Apagar mesmo</button>
             <button class="controle" data-bib-apagar-cancelar>Não</button>`:`<button class="controle" data-bib-apagar="${d.id}">Apagar</button>`}
      </span>
    </div>${ta===d.id?ho(d):""}`}).join("");return`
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
      maxlength="${j}"
      value="${g(Ua)}" autocomplete="off" />
    <div class="subguias bib-filtros">${r.map(([d,m])=>`<button data-bib-filtro="${d}"
        class="${Ja===d?"on":""}">${m}</button>`).join("")}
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
      invocar aparece como salvou${o.papel==="GM"?"; Ameaça surge invisível":""}.</p>
    ${I?`<div class="mensagem">${g(I)}</div>`:""}
    <div id="lista-biblioteca">${u||`<p class="vazio grande">Nenhuma ficha aqui ainda. Salve a do
        token selecionado, importe um arquivo ou carregue do Owlbear.</p>`}</div>`}function go(t,o,a,s,i){var h;const n=la("bastidores"),p=`<div class="subguias bib-subguias">
    <button data-bastidor-subguia="tokens"
      class="${fa==="tokens"?"on":""}">Tokens</button>
    <button data-bastidor-subguia="biblioteca"
      class="${fa==="biblioteca"?"on":""}">Biblioteca</button>
  </div>`;if(fa==="biblioteca"){const A=`<div class="bastidores">${p}${$o(t,o,i)}</div>`;if(A===H)return;H=A;const $=document.activeElement,y=($==null?void 0:$.id)==="busca-biblioteca"?$.selectionStart:null,k=n.scrollTop;if(n.innerHTML=A,n.scrollTop=k,za(n,t,o,s,i),y!==null){const S=n.querySelector("#busca-biblioteca");S==null||S.focus(),S==null||S.setSelectionRange(y,y)}return}const r=$a(t,o),u=new Map(s.map(A=>[A.id,A.name])),d=r.filter(A=>(A.name||"").toLowerCase().includes(Da.trim().toLowerCase())).map(A=>{const $=z(A),y=ra(A),k=Ae(a,A.id),S=Ta(A),_=o.papel!=="GM"?"":`<label class="bastidor-dono">Dono
            <select data-bastidor-dono="${A.id}"
              data-dono-atual="${g(S??"")}"
              aria-label="Dono de ${g(A.name||"Token")}">
              <option value="" ${S?"":"selected"}>Mestre</option>
              ${S&&!u.has(S)?`<option value="${g(S)}" selected>Jogador (fora da sala)</option>`:""}
              ${s.filter(Q=>Q.role!=="GM").map(Q=>`<option value="${g(Q.id)}" ${S===Q.id?"selected":""}>${g(Q.name)}</option>`).join("")}
            </select>
          </label>`;return`<div class="bastidor-linha">
        <button class="bastidor-abrir" data-bastidor-token="${A.id}">
        ${Ke(A,A.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${g(A.name||"Token")}</span>
          <span class="sub">${$?`${$.tipo==="jogador"?"Jogador":`Ameaça · ${oa[$.categoria??"comum"]}`} · N ${$.nivel}`:"Sem ficha"}
          ${k?` · ${Pe(k.grupo)}`:""}
          ${o.papel==="GM"?"":S?` · dono: ${g(u.get(S)??"jogador")}`:" · dono: mestre"}
          ${A.visible?"":" · oculto"}</span>
          ${y?`<span class="sub">PV ${y.pv}/${y.pvMax} · PM ${y.pm}/${y.pmMax} · PA ${y.pa}/${y.paMax} · PR ${y.par}/${y.parMax}</span>`:""}
        </span>
        </button>
        ${$?"":`<button class="controle principal"
          data-bastidor-criar="${A.id}">Criar ficha</button>`}
        ${_}
      </div>`}).join(""),m=`<div class="bastidores">${p}
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      maxlength="${j}"
      value="${g(Da)}" autocomplete="off" />
    <p class="ficha-dica">${o.papel==="GM"?`${r.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${d||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(m===H)return;H=m;const f=document.activeElement,b=n.querySelector("#lista-bastidores");if(f&&n.contains(f)&&f.id==="busca-bastidores"&&b){b.innerHTML=d||'<p class="vazio grande">Nenhum token acessível.</p>',za(n,t,o,s,i);return}const M=n.scrollTop;n.innerHTML=m,n.scrollTop=M,(h=n.querySelector("#busca-bastidores"))==null||h.addEventListener("input",A=>{Da=A.target.value,H="",D()}),za(n,t,o,s,i)}function za(t,o,a,s,i){t.querySelectorAll("[data-bastidor-subguia]").forEach(p=>p.addEventListener("click",()=>{fa=p.dataset.bastidorSubguia,I="",R()}));const n=p=>{F=p,x=null,N=null,q="",w="ficha",it(),Ia=0,E()};t.querySelectorAll("[data-bastidor-token]").forEach(p=>p.addEventListener("click",()=>n(p.dataset.bastidorToken))),t.querySelectorAll("[data-bastidor-criar]").forEach(p=>p.addEventListener("click",()=>n(p.dataset.bastidorCriar))),fa==="biblioteca"&&xo(t,o,a,i),a.papel==="GM"&&t.querySelectorAll("[data-bastidor-dono]").forEach(p=>p.addEventListener("change",async()=>{const r=p.dataset.bastidorDono,u=p.value||null;if(!(u===null||u===p.dataset.donoAtual||s.some(m=>m.id===u&&m.role!=="GM"))){D();return}await Ot(r,m=>({...m,donoId:u}),a).catch(()=>!1),H="",D()}))}function xo(t,o,a,s){var p;const i=(r,u)=>t.querySelectorAll(r).forEach(d=>d.addEventListener("click",()=>u(d)));(p=t.querySelector("#busca-biblioteca"))==null||p.addEventListener("input",r=>{Ua=r.target.value,R()}),i("[data-bib-filtro]",r=>{Ja=r.dataset.bibFiltro,R()}),i("[data-bib-salvar-selecionado]",()=>{const r=(s==null?void 0:s.length)===1?o.get(s[0]):void 0;if(!r||!$a(o,a).some(m=>m.id===r.id))return;const u=bo(r,a);if(!u)return;O().find(m=>K(m,a)&&m.nome.trim().toLowerCase()===u.nome.trim().toLowerCase())?(X=u,I=""):(B=ga(O(),u),aa()&&(I=`“${u.nome}” guardada na biblioteca.`)),R()}),i("[data-bib-salvar-substituir]",()=>{const r=X;if(!r)return;const u=O().find(d=>K(d,a)&&d.nome.trim().toLowerCase()===r.nome.trim().toLowerCase());B=ga(O(),r,u==null?void 0:u.id),X=null,aa()&&(I=`“${r.nome}” substituída na biblioteca.`),R()}),i("[data-bib-salvar-copia]",()=>{const r=X;r&&(B=ga(O(),r),X=null,aa()&&(I=`Nova cópia de “${r.nome}” guardada.`),R())}),i("[data-bib-salvar-cancelar]",()=>{X=null,R()}),i("[data-bib-invocar]",async r=>{const u=O().find(m=>m.id===r.dataset.bibInvocar);if(!u)return;const d=Xe(u,[...o.values()].map(m=>m.name||""),a);if(!d){I="Você só invoca as suas fichas de Jogador.",R();return}try{const[m,f]=await Promise.all([L.viewport.getWidth(),L.viewport.getHeight()]),b=await L.viewport.inverseTransformPoint({x:m/2,y:f/2}),M=await L.scene.grid.snapPosition(b).catch(()=>b),h=Mt(u,d.nome,d.ficha,d.recursos,d.visivel,M);await L.scene.items.addItems([h]),await L.player.select([h.id],!0).catch(()=>{}),I=d.visivel?`“${d.nome}” invocada no centro da vista, como salvou.`:`“${d.nome}” invocada invisível, como salvou.`}catch{I="Não deu para invocar nesta cena."}R()}),i("[data-bib-editar-abrir]",r=>{ta=r.dataset.bibEditarAbrir,ia=null,R()}),i("[data-bib-editar-cancelar]",()=>{ta=null,R()}),i("[data-bib-editar-salvar]",r=>{const u=O().find(b=>b.id===r.dataset.bibEditarSalvar);if(!u||!K(u,a))return;const d=b=>{var M;return((M=t.querySelector(`[data-bib-editar="${b}"]`))==null?void 0:M.value)??""},m=(b,M)=>{const h=Number(d(b));return Number.isFinite(h)?h:M},f=qa({...u,nome:d("nome").trim()||u.nome,ficha:{...u.ficha,nivel:m("nivel",u.ficha.nivel),xp:m("xp",u.ficha.xp),exaustao:m("exaustao",u.ficha.exaustao),ancestralidade:d("ancestralidade"),origem:d("origem"),profissao:d("profissao"),atributos:Object.fromEntries(Y.map(b=>[b,m(`atributo-${b}`,u.ficha.atributos[b])]))},recursos:{...u.recursos,pv:m("pv",u.recursos.pv),pvMax:m("pvMax",u.recursos.pvMax),pm:m("pm",u.recursos.pm),pmMax:m("pmMax",u.recursos.pmMax),pa:m("pa",u.recursos.pa),paMax:m("paMax",u.recursos.paMax),par:m("par",u.recursos.par),parMax:m("parMax",u.recursos.parMax),donoId:u.ficha.tipo==="ameaca"?null:a.papel==="PLAYER"?a.id:u.recursos.donoId}});f&&(B=ga(O(),f,u.id),ta=null,aa()&&(I=`“${f.nome}” atualizada na biblioteca.`),R())}),i("[data-bib-apagar]",r=>{ia=r.dataset.bibApagar,R()}),i("[data-bib-apagar-cancelar]",()=>{ia=null,R()}),i("[data-bib-apagar-confirmar]",r=>{const u=O().find(d=>d.id===r.dataset.bibApagarConfirmar);!u||!K(u,a)||(B=O().filter(d=>d.id!==u.id),ia=null,ta===u.id&&(ta=null),aa()&&(I=`“${u.nome}” apagada da biblioteca.`),R())});const n=t.querySelector("#bib-arquivos");i("[data-bib-importar]",()=>n==null?void 0:n.click()),n==null||n.addEventListener("change",async()=>{const r=[...n.files??[]];if(!r.length)return;let u=0,d=0,m=0;for(const f of r){if(f.size>20*1024*1024){m+=1;continue}const b=Bt(await f.text()),M=b.filter(A=>K(A,a));m+=b.length-M.length;const h=$t(O(),M);B=h.entradas,u+=h.adicionadas,d+=h.repetidas}aa()&&(I=`Importação: ${u} ficha(s) nova(s)`+(d?`, ${d} repetida(s)`:"")+(m?`, ${m} recusada(s)`:"")+"."),R()}),i("[data-bib-exportar]",()=>{const r=_a(O(),a,"","tudo"),u=new Blob([jt(r)],{type:"application/json"}),d=URL.createObjectURL(u),m=document.createElement("a");m.href=d,m.download="degraus-de-dados-biblioteca.json",m.click(),setTimeout(()=>URL.revokeObjectURL(d),1e3),I=`Arquivo exportado com ${r.length} ficha(s).`,R()}),i("[data-bib-owlbear-guardar]",async()=>{const r=_a(O(),a,"","tudo");if(!r.length){I="Biblioteca vazia: nada para guardar no Owlbear.",R();return}try{const u=r.map((d,m)=>Mt(d,d.nome,d.ficha,d.recursos,!0,{x:m%5*300,y:Math.floor(m/5)*300}));await L.assets.uploadScenes([{name:"Biblioteca Degraus",grid:{dpi:150,style:{lineType:"SOLID",lineOpacity:.4,lineColor:"LIGHT",lineWidth:1},type:"SQUARE",measurement:"CHEBYSHEV",scale:"5ft"},fog:{filled:!1,style:{color:"#000"}},items:u}]),I=`Biblioteca guardada no Owlbear (${r.length} ficha(s)). Guardar de novo gera cena nova: apague a antiga no drive.`}catch{I="Não deu para guardar no Owlbear."}R()}),i("[data-bib-owlbear-carregar]",async()=>{try{const r=await L.assets.downloadScenes(!1,"Biblioteca Degraus");if(!r.length)I="Nenhuma cena escolhida.";else{const d=r[0].items.map(fo).filter(f=>!!f).filter(f=>K(f,a)),m=$t(O(),d);B=m.entradas,aa()&&(I=`Do Owlbear: ${m.adicionadas} ficha(s) nova(s), ${m.repetidas} repetida(s).`)}}catch{I="Não deu para carregar do Owlbear."}R()})}function Wa(t,o,a,s){var d;const i=la("dados");if(t&&o){const m=$a(t,o).filter(h=>z(h)),f=de(a,m.map(h=>h.id)),b=f?t.get(f):void 0,M=b?z(b):null;if(Xa=b&&M?{id:b.id,nome:b.name||"Token"}:null,b&&M){const h=ra(b),A={pa:(h==null?void 0:h.pa)??0,par:(h==null?void 0:h.par)??0},$=s?Ee(s,b.id,A):A.par>0?"par":A.pa>0?"pa":null,y={nome:b.name||"Token",valores:M.atributos,riquezasFicha:new Map(Object.entries(M.riquezas).filter(([,S])=>S!=="—").map(([S,_])=>[Number(S),Number(_.slice(1))])),custo:$?{recurso:$==="par"?"PR":"PA",saldo:A[$]}:null,soMestre:!b.visible||M.tipo==="ameaca"},k=JSON.stringify([b.id,y.nome,y.valores,[...y.riquezasFicha],y.custo,y.soMestre]);if(J&&Pa===b.id){k!==ma&&(ma=k,J.atualizar(y));return}Pa=b.id,ma=k,na=`menu-dados:${b.id}`,i.innerHTML="",J=Te(i,{tokenId:b.id,atributoDefinido:null,livre:!1,travado:!1,tipoInicial:"teste",areaInicial:"",danoModoInicial:null,macroContexto:"",categoriaRiquezaInicial:2,dadoRiquezaInicial:0,modificadorInicial:W,mostrarModificador:!0,selecaoInicial:U,confirmacaoRiqueza:null,confirmarRiquezaExterna:!0,envolverPopup:!1,...y},{onCancelar:()=>J==null?void 0:J.reiniciar(),onFechar:()=>{},onMudou:S=>{U=S.selecao,W=S.modificador,Aa()}}),J.desenhar();return}}if(Xa)return;J=null,Pa=null,ma="";const n=vt(U)===0,r=`<div class="guia-dados">
    <span class="seletor-dica">Rolagem avulsa — selecione um token com ficha para Teste/Dano/Riqueza</span>
    <span class="seletor-dados">${wt.map(m=>{const f=U[m]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${m}"
          data-dado-guia="${m}"
          style="background:${qe[m]}"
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
      <span>modificador <strong>${W>0?"+":""}${W}</strong></span>
      <button class="iconbtn" data-modificador="1"
        aria-label="Aumentar o modificador">+</button>
    </span>
    <span class="seletor-previa">Conjunto:
      <strong>${ke(U,W)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${n?"disabled":""}>🎲 Rolar</button>
  </div>`;if(r===na)return;na=r,i.innerHTML=r;const u=(m,f)=>{U=De(U,m,f),Wa(),Aa()};i.querySelectorAll("[data-dado-guia]").forEach(m=>{const f=Number(m.dataset.dadoGuia);m.addEventListener("click",()=>u(f,1)),m.addEventListener("contextmenu",b=>{b.preventDefault(),u(f,-1)})}),i.querySelectorAll("[data-dado-guia-tirar]").forEach(m=>m.addEventListener("click",()=>u(Number(m.dataset.dadoGuiaTirar),-1))),i.querySelectorAll("[data-modificador]").forEach(m=>m.addEventListener("click",()=>{W=Oe(W,Number(m.dataset.modificador)),Wa(),Aa()})),(d=i.querySelector("[data-dados-rolar]"))==null||d.addEventListener("click",()=>{vt(U)!==0&&L.broadcast.sendMessage(ea,{tipo:"abrir-popup-rolagem",tokenId:"",nome:Gt(),atributo:null,atributos:{},tipoRolagem:"comum",selecao:Object.entries(U).filter(([,m])=>m>0).map(([m,f])=>`${m}:${f}`).join(","),modificador:W,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})})}async function Ao(){const t=++Pt,o=[ca,H,na],[a,s,i,n,p]=await Promise.all([Le(),kt(),ao(),L.player.getSelection(),Ze()]);if(t!==Pt)return;const r=p.find(d=>d.id===i.id);r!=null&&r.name&&(Ea=r.name),w==="ficha"&&po(s,i,n,p),w==="bastidores"&&go(s,i,a,p,n),w==="dados"&&Wa(s,i,n,a),(o[0]!==ca||o[1]!==H||o[2]!==na||w!==At)&&(At=w,Aa())}let ja=0,Ba=null;async function Po(){var t,o;if(!(Rt(!1,(t=document.activeElement)==null?void 0:t.tagName)&&((o=document.activeElement)!=null&&o.classList.contains("mini-valor"))))try{await Promise.race([Fe("desenhos-painel",Ao),new Promise((a,s)=>setTimeout(()=>s(new Error("leitura demorou")),3e3))]),ja=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),ja<10&&Ba===null&&(ja+=1,Ba=setTimeout(()=>{Ba=null,D()},600))}}const Eo=ie(Po,50);function D(t=!0){var o,a;Rt(!1,(o=document.activeElement)==null?void 0:o.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))||Eo(t)}let yt=!1;L.onReady(()=>{if(yt)return;yt=!0,ze();let t="";L.scene.onMetadataChange(i=>{const n=ee(i,Qt,{incluirHistorico:!1});n!==t&&(t=n,D(!1))});let o="";L.scene.items.onChange(i=>{je("eventos-itens");const n=Be("impressao-itens",()=>gt.impressao(i,Wt,{tokenFichaId:w==="ficha"?F:null}));n!==o&&(o=n,D(!1))});let a="";L.player.onChange(i=>{ba={id:i.id,papel:i.role};const n=oe(i);n!==a&&(a=n,D(!1))});let s="";L.party.onChange(i=>{Ma=i.map(p=>({id:p.id,name:p.name,role:p.role}));const n=se(i);n!==s&&(s=n,D(!1))}),L.scene.onReadyChange(i=>{i&&(gt.limpar(),x=null,N=null,q="",I="",ta=null,ia=null,X=null,ca="",H="",na="",Xa=null,J=null,Pa=null,ma="",D())}),D()});
