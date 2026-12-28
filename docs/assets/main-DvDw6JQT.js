import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as N,d as sa,c as Xt,b as Yt,Q as Qt,h as St,a as Tt}from"./constantes-jSLl7Iws.js";import{j as G,b as tt,n as Wt,u as Kt,v as Zt,w as ao,x as to,y as oo,z as eo,c as so,A as io,p as Ra,B as no,M as V,R as ia,C as _,D as Lt,E as ro,F as co,G as Nt,O as ot,P as et,K as ut,H as ja,I as lo,J as uo,L as pt,N as mt,Q as Rt,S as po,T as It,U as _a,V as xa,W as mo,X as bo,e as bt,f as ft,Y as ya,Z as vt,d as fo,_ as vo,$ as ho,a0 as Ua,a1 as Ja,a2 as $o,a3 as go,a4 as xo}from"./reconciliacao-Ddf7qoyp.js";import{n as st,_ as qt,P as kt,g as Ao,H as Po,r as Eo,y as yo,a1 as Mo,a2 as Co,a0 as So}from"./iniciativa-DS50Vjvc.js";import{m as To}from"./menu-rolagem-DOoc8nah.js";import{I as Lo,l as No,t as Ot,q as Ro,f as j,r as ua,d as Ia,n as Dt,e as Ba}from"./camada-DRAtisKy.js";import{C as Io,c as ht,d as it,e as qo,p as ko,f as Oo,s as Do,h as wo}from"./rolador-CwivTJaM.js";import{e as zo,c as jo,m as Bo,a as Fo}from"./contadores-CSMbTEHT.js";import{i as Go,r as Vo,h as Xa,t as Ho}from"./macros-Cm6QLfAI.js";import{e as _o}from"./texto-sentFWZL.js";function qa(t){return t.type==="IMAGE"}const wt="degraus-de-dados-biblioteca",zt="com.degraus-de-dados.recursos/biblioteca-v1",nt=1e3,ta=(t,e,a,s)=>{const i=Number(t);return Number.isFinite(i)?Math.max(a,Math.min(s,i)):e};function Uo(t){if(!t||typeof t!="object")return null;const e=t;return typeof e.url!="string"||!/^https?:\/\//.test(e.url)?null:{url:e.url.slice(0,4e3),mime:typeof e.mime=="string"&&e.mime.startsWith("image/")?e.mime.slice(0,100):"image/png",width:Math.round(ta(e.width,200,1,2e4)),height:Math.round(ta(e.height,200,1,2e4))}}function Jo(t){var a,s;if(!t||typeof t!="object")return null;const e=t;return{dpi:ta(e.dpi,200,1,1e4),offset:{x:ta((a=e.offset)==null?void 0:a.x,0,-1e5,1e5),y:ta((s=e.offset)==null?void 0:s.y,0,-1e5,1e5)}}}function wa(t){var n,d;if(!t||typeof t!="object")return null;const e=t,a=Wt(e.ficha);if(!a)return null;const s=Kt(a);if(!s)return null;const i=st(e.recursos);return s.ficha.tipo==="ameaca"&&(i.donoId=null),{id:typeof e.id=="string"&&e.id?e.id.slice(0,200):G("biblioteca"),nome:(typeof e.nome=="string"?e.nome:"").trim().slice(0,200)||"Token",ficha:s.ficha,recursos:i,imagem:Uo(e.imagem),grade:Jo(e.grade),escala:{x:ta((n=e.escala)==null?void 0:n.x,1,.01,100),y:ta((d=e.escala)==null?void 0:d.y,1,.01,100)},rotacao:ta(e.rotacao,0,-3600,3600)}}function Xo(t){const e=Array.isArray(t)?t:t&&typeof t=="object"&&Array.isArray(t.entradas)?t.entradas:[],a=[];for(const s of e.slice(0,nt)){const i=wa(s);i&&a.push(i)}return a}function jt(t,e=new Date().toISOString()){return JSON.stringify({formato:wt,versao:1,exportadoEm:e,entradas:t.map(a=>({id:a.id,nome:a.nome,ficha:tt(a.ficha),recursos:a.recursos,imagem:a.imagem,grade:a.grade,escala:a.escala,rotacao:a.rotacao}))},null,2)}function Bt(t){let e;try{e=JSON.parse(t)}catch{return[]}if(e&&typeof e=="object"&&!Array.isArray(e)){const a=e.formato;if(a!==void 0&&a!==wt)return[]}return Xo(e)}const $t=t=>JSON.stringify([t.nome,tt(t.ficha),t.recursos,t.imagem]);function gt(t,e){const a=[...t],s=new Set(a.map($t)),i=new Set(a.map(r=>r.id));let n=0,d=0;for(const r of e){if(a.length>=nt)break;const m=$t(r);if(s.has(m)){d+=1;continue}const p=i.has(r.id)?{...r,id:G("biblioteca")}:r;a.push(p),i.add(p.id),s.add(m),n+=1}return{entradas:a,adicionadas:n,repetidas:d}}function aa(t,e){return e.papel==="GM"?!0:t.ficha.tipo==="jogador"&&(t.recursos.donoId===null||t.recursos.donoId===e.id)}function Ya(t,e,a,s){const i=a.trim().toLowerCase();return t.filter(n=>aa(n,e)).filter(n=>s==="tudo"||s==="jogadores"&&n.ficha.tipo==="jogador"||s==="ameacas"&&n.ficha.tipo==="ameaca"||s==="chefes"&&n.ficha.tipo==="ameaca"&&n.ficha.categoria==="chefe").filter(n=>!i||n.nome.toLowerCase().includes(i)||n.ficha.ancestralidade.toLowerCase().includes(i)||n.ficha.origem.toLowerCase().includes(i)||n.ficha.profissao.toLowerCase().includes(i)).sort((n,d)=>n.nome.localeCompare(d.nome,"pt-BR"))}function Pa(t,e,a){return a?t.map(s=>s.id===a?{...e,id:a}:s):t.length>=nt?t:[...t,e]}function Yo(t,e,a){if(!aa(t,a))return null;const s=t.ficha.tipo==="ameaca";return{nome:e.some(n=>n.trim().toLowerCase()===t.nome.trim().toLowerCase())?Zt(t.nome,e):t.nome,visivel:!s,ficha:{...t.ficha,id:G("ficha"),tokenId:"",talentos:t.ficha.talentos.map(n=>({...n,id:G("talento")})),equipamentos:t.ficha.equipamentos.map(n=>({...n,id:G("equipamento")})),notas:t.ficha.notas.map(n=>({...n,id:G("nota")})),atributos:{...t.ficha.atributos},riquezas:{...t.ficha.riquezas},rp:{...t.ficha.rp}},recursos:st({...t.recursos,donoId:s?null:a.papel==="PLAYER"?a.id:t.recursos.donoId})}}function Qo(t,e){var m;const a=t.imagem??e,s=((m=t.grade)==null?void 0:m.dpi)??a.width,i=p=>{const u=Math.round(p*2)/2;return Math.max(.5,Math.abs(p-u)<=.1?u:Math.round(p))},n=i(a.width/s*t.escala.x),d=i(a.height/s*t.escala.y),r=a.width/n;return{grade:{dpi:r,offset:{x:a.width/2,y:a.height/2}},escala:{x:1,y:d*r/a.height}}}function Wo(t){if(!t)return[];try{const e=t.getItem(zt);return e?Bt(e):[]}catch{return[]}}function Ko(t,e){if(!t)return!1;try{return t.setItem(zt,jt(e)),!0}catch{return!1}}const rt=document.getElementById("app"),xt=so();document.body.classList.add("painel-plugin");const ka=new URLSearchParams(location.search);let D=["ficha","bastidores","dados"].includes(ka.get("guia"))?ka.get("guia"):"ficha",F=ka.get("token")||null;const Ft=ka.get("instancia")||"",ct=t=>{try{N.broadcast.sendMessage(sa,{tipo:t,instancia:Ft},{destination:"LOCAL"}).catch(()=>{})}catch{}};ct("painel-vivo");setInterval(()=>ct("painel-vivo"),Lo);window.addEventListener("pagehide",()=>ct("painel-fechou-nativo"));rt.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const ma=t=>document.getElementById(`guia-${t}`);function lt(){rt.querySelectorAll("[data-guia]").forEach(t=>{const e=t.dataset.guia===D;t.classList.toggle("ativa",e),t.setAttribute("aria-selected",String(e))}),["ficha","bastidores","dados"].forEach(t=>{ma(t).hidden=t!==D})}rt.querySelectorAll("[data-guia]").forEach(t=>t.addEventListener("click",()=>{D!==t.dataset.guia&&(D=t.dataset.guia,lt(),Oa=0,w())}));lt();let Oa=0,At=null,Pt=null;function Ma(t=!1){requestAnimationFrame(()=>{const e=document.querySelector(".painel-shell");if(!e)return;const a=ma(D),s=[e,a].map(d=>d?{height:d.style.height,flex:d.style.flex,overflowY:d.style.overflowY}:null),i=a.scrollTop;e.style.height="auto",a.style.height="auto",a.style.flex="0 0 auto",a.style.overflowY="visible";const n=Math.ceil(e.offsetHeight)+12;[e,a].forEach((d,r)=>{const m=s[r];d&&m&&(d.style.height=m.height,d.style.flex=m.flex,d.style.overflowY=m.overflowY)}),a.scrollTop=i,!(Math.abs(n-Oa)<=2&&D===At)&&(Oa=n,At=D,N.broadcast.sendMessage(sa,{tipo:"painel-altura",altura:n,guia:D,token:F,instancia:Ft},{destination:"LOCAL"}).catch(()=>{}))})}let Et=0;const g=_o;function Zo(t,e){var s;const a=t&&t.type==="IMAGE"?(s=t.image)==null?void 0:s.url:void 0;return a?`<img class="retrato" src="${g(a)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${g(e.slice(0,1).toUpperCase())}</span>`}let ba="jogo",q="";const ha=new Set,ca=new Map;let Fa="",$a="tokens",B=null,Qa="",Wa="tudo",R="",ea=null,la=null,W=null,Y=Do(),Z=0,da="",Ka=null,Q=null,Ca=null,fa="",Sa=null,Ta=null,va=null;async function ae(){if(Ta)return Ta;const e=(await N.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role}));return e.length&&(Ta=e),e}async function te(){return va||(va=await Ro(),va)}function Gt(){return Sa||(N.player.getName().then(t=>{t&&(Sa=t)}).catch(()=>{}),"Jogador")}let La=null,pa="",H="",Za=!1,Ea=null,x=null;const oe=t=>({tokenId:t,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",atributoRestritoPersonalizado:null,origem:ot[0],origemCustom:"",profissao:et[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let L=null;const ga=(t,e)=>t==="Personalizada…"?e.trim():t,Vt=t=>["ancestralidade","origem","profissao"].every(e=>ga(t[e],t[`${e}Custom`])!=="")&&Da(t)!==void 0,Da=t=>bo(t.ancestralidade,t.atributoRestritoPersonalizado,t.ancestralidade==="Personalizada…");function Aa(t,e){return[...t.values()].filter(a=>a.layer==="CHARACTER").filter(a=>{var s;return Ra(a,Ia(a),e,((s=j(a))==null?void 0:s.tipo)??null)}).sort((a,s)=>(a.name||"").localeCompare(s.name||"","pt-BR"))}function ee(t,e){var s;const a=t.type==="IMAGE"?(s=t.image)==null?void 0:s.url:void 0;return a?`<img class="ficha-token" src="${g(a)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${g(e.slice(0,1).toUpperCase())}</span>`}function Na(t,e,a,s,i){return`<label class="ficha-rotulo">${e}</label>
  <select class="ficha-campo" data-identidade="${t}">
    ${[...a,"Personalizada…"].map(n=>`<option ${n===s?"selected":""}>${g(n)}</option>`).join("")}
  </select>
  ${s==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${t}"
        maxlength="${V}"
        placeholder="Escreva a sua opção" value="${g(i)}" />`:""}`}function se(t,e){(!x||x.tokenId!==t.id)&&(x=oe(t.id));const a=x;e.papel!=="GM"&&(a.tipo!=="jogador"||a.nivel!==1)&&(a.tipo="jogador",a.nivel=1,a.passo=Math.min(a.passo,4));const s=a.tipo==="ameaca"&&a.nivel>1?5:4,i=`<div class="criacao-passos">${Array.from({length:s},(f,b)=>`<i class="${b<a.passo?"on":""}"></i>`).join("")}</div>`;let n="";if(a.passo===1)n=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${g(t.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      ${e.papel==="GM"?`<button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>`:""}
    </div>
    ${e.papel!=="GM"?'<p class="ficha-dica">Ameaças são criadas pelo mestre.</p>':""}
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(f=>`<button data-criacao-categoria="${f}"
        class="${a.categoria===f?"sel":""}">${ia[f]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)n=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${Na("ancestralidade","Ancestralidade",Nt,a.ancestralidade,a.ancestralidadeCustom)}
    ${a.ancestralidade==="Personalizada…"?`
    <label class="ficha-rotulo">Atributo restrito dela</label>
    <div class="escolha-4">${_.map(f=>`<button data-criacao-restrito="${f}"
        class="${a.atributoRestritoPersonalizado===f?"sel":""}">${f}</button>`).join("")}
    </div>
    <p class="ficha-dica">O restrito não recebe o ponto de ancestralidade
    na criação; só ponto de redistribuição. Ao evoluir, sem restrição.</p>`:""}
    ${Na("origem","Origem",ot,a.origem,a.origemCustom)}
    ${Na("profissao","Profissão",et,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${ut.map((f,b)=>`<option value="${b}" ${a.kit===b?"selected":""}>${g(f.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const f=ga(a.ancestralidade,a.ancestralidadeCustom),b=Da(a)??null,M=1-ja(a.atributos);n=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">1 ponto de ancestralidade${b?`; ${b} é o restrito de ${g(f)} e não recebe esse ponto — nele só entra redistribuição`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${M}</strong></p>
    <div class="ficha-atributos">${_.map(h=>`
      <div class="ficha-atributo"><span>${h}${h===b?" · restrito":""}</span>
      <b>${a.atributos[h]>0?"+":""}${a.atributos[h]}</b>
      <small>CD ${Lt(a.atributos[h])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${h}" ${lo(a.atributos,h)?"":"disabled"}>−</button>
        <button data-atributo-mais="${h}" ${uo(a.atributos,h,b)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&s===5){const b=pt(a)-a.pontosPv-a.pontosPm,M=mt(a.nivel),h=ja(a.atributosPares);n=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${ia[a.categoria]}: distribua os pontos de PV/PM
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
      <div class="escolha-4">${_.map(P=>{const $=a.atributos[P]+a.atributosPares[P];return`<button data-evolucao-atributo="${P}"
          ${h>=M||$>=4?"disabled":""}>${P} + (${$>0?"+":""}${$})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const f=_t(a),b=Rt(f,Ht(a),null);n=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${ia[a.categoria]}`}
    · ${g(f.ancestralidade)} · ${g(f.origem)} · ${g(f.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${b.pvMax}</b></div>
      <div>PM<b>${b.pmMax}</b></div><div>PA<b>${b.paMax}</b></div>
      <div>PR<b>${b.parMax}</b></div>
    </div>
    <p class="ficha-dica">${po(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${g(ut[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const d=Vt(a),r=Da(a),m=r!==void 0&&It(a.atributos,r),p=s<5||a.pontosPv+a.pontosPm===pt(a)&&ja(a.atributosPares)===mt(a.nivel),u=a.passo===1?!0:a.passo===2?d:a.passo===3?m:p;return`${i}${n}
  ${q?`<div class="mensagem">${g(q)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<s?`<button class="controle principal" data-criacao-avancar ${u?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${u?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Ht(t){return{pv:t.atributosPares.FOR+t.atributosPares.DES,pm:t.atributosPares.INT+t.atributosPares.VON}}function _t(t){const e={...t.atributos};for(const a of _)e[a]+=t.atributosPares[a];return{tipo:t.tipo,categoria:t.tipo==="ameaca"?t.categoria:null,nivel:t.tipo==="jogador"?1:t.nivel,ancestralidade:ga(t.ancestralidade,t.ancestralidadeCustom),origem:ga(t.origem,t.origemCustom),profissao:ga(t.profissao,t.profissaoCustom),atributos:e,pontosPv:t.pontosPv,pontosPm:t.pontosPm,kit:t.tipo==="jogador"?t.kit:null}}function ie(t,e,a){const s=a?"":"disabled",i=(d,r,m,p)=>`
    <span class="mini-recurso" title="${p} ${r}/${m}">
      <span class="mini-rotulo">${p}</span>
      <button class="mini-passo" data-ficha-passo="${t}:${d}:-1" ${s}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${d}"
        style="width:${Math.round(yo(r,m)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${t}:${d}"
          value="${r}/${m}" ${s} autocomplete="off" spellcheck="false"
          aria-label="${p} ${r} de ${m}" /></span>
      <button class="mini-passo" data-ficha-passo="${t}:${d}:1" ${s}>+</button>
    </span>`,n=(d,r,m,p)=>`<span class="mini-pips" title="${p} ${r}/${m}">
      <span class="mini-rotulo">${p}</span>${m===0?`<span class="ficha-dica">sem ${p}</span>`:Array.from({length:Math.min(m,6)},(u,f)=>`<button class="mini-pip ${d} ${f<r?"aceso":""}"
            data-ficha-pip="${t}:${d}:${f}" ${s}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${i("pv",e.pv,e.pvMax,"PV")}${i("pm",e.pm,e.pmMax,"PM")}
    <span class="linha-pips">${n("pa",e.pa,e.paMax,"PA")}${n("par",e.par,e.parMax,"PR")}</span>
  </div>`}function ne(t,e){const a=Go(t);return a.some(s=>s.tipo==="macro")?`<div class="talento-texto-macros">${a.map(s=>s.tipo==="texto"?g(s.texto):`<button class="macro-chip macro-${s.macro.tipo}"
          data-macro-executar="${e}:${s.indice}"
          title="Executar macro">${g(Vo(s.macro))}</button>`).join("")}</div>`:""}function re(t,e,a){var m,p;const s=a?"":"disabled",i=ca.get(t.id)??t.casas;if(t.casas&&!ha.has(t.id)){const u=bt(t.casas);return`<div class="casas-resumo">
      <p class="casas-frase">${g(ft(t.nome,t.casas))}</p>
      <div class="casas-acoes">
        <button class="casas-usar" data-talento-usar="${t.id}">Usar · ${t.casas.quando==="reacao"?"1 PR":"1 PA"} + ${u.custo} PM</button>
        <button class="iconbtn" data-casas-abrir="${t.id}" ${s}
          title="Ajustar casas" aria-label="Ajustar casas">⚙</button>
      </div>
    </div>`}if(!i&&!ha.has(t.id))return`<div class="macro-menu"><button class="macro-mais"
      data-casas-abrir="${t.id}" ${s}>⚙ Casas</button></div>`;const n=i??{...ya,nivel:e.nivel,atributo:((m=Xa(t.texto).find(u=>u.tipo==="teste"))==null?void 0:m.atributo)??ya.atributo,danoFaces:((p=Xa(t.texto).find(u=>u.tipo==="dano"))==null?void 0:p.faces)??ya.danoFaces},d=bt(n),r=(u,f,b,M)=>`<label class="casa-campo">${f}<select data-casa="${t.id}:${u}" ${s}>${b.map(([h,P])=>`<option value="${h}" ${h===M?"selected":""}>${P}</option>`).join("")}</select></label>`;return`<div class="casas-talento">
    <div class="casas-linha-n">
      ${r("nivel","N do talento",Array.from({length:12},(u,f)=>[String(f+1),String(f+1)]),String(n.nivel))}
      <span>teto <b>${d.teto} PM</b> (${vt(n.nivel)})</span>
      <span>custo <b>${d.custo} PM</b></span>
      <span class="selo-teto ${d.dentroDoTeto?"ok":"acima"}">${d.dentroDoTeto?"✓ dentro do teto":"⚠ acima do teto — não salva"}</span>
    </div>
    <div class="casas-grade">
      ${r("quando","Quando",[["propria","própria · 1 PA"],["reacao","reação · 1 PR"]],n.quando)}
      ${r("alcance","alcance",[["curto","curto (até 6q)"],["medio","médio"],["longo","longo"]],n.alcance)}
      ${r("alvos","alvos",[["si","em si"],["aliado","aliado"],["1","1"],["2","2"],["3","3"],["4","4"]],String(n.alvos))}
      ${r("atributo","testa",_.map(u=>[u,u]),n.atributo)}
      ${r("danoFaces","se falhar",[["0","sem dano"],...it.map(u=>[String(u),`dano d${u}`])],String(n.danoFaces))}
      ${r("condicao","condição",[["sem","sem condição"],["leve","leve"],["media","média"],["grave","grave"],["personalizada","personalizada"]],n.condicao)}
      ${r("duracao","duração",[["instantanea","instantânea"],["proximo-turno","início do próximo turno"],["sustentado","sustentado"],["manual","manual"]],n.duracao)}
    </div>
    ${n.condicao==="personalizada"?`<div class="casas-grade">
      <label class="casa-campo">Nome da condição<input
        data-casa-nome="${t.id}" maxlength="${V}"
        placeholder="ex.: Congelado" value="${g(n.condicaoNome)}" ${s} /></label>
      ${r("gravidade","gravidade (preço)",[["leve","leve"],["media","média"],["grave","grave"]],n.gravidade)}
    </div>`:""}
    <p class="casas-frase">${g(ft(t.nome,n))}</p>
    <p class="casas-conta">Conta aberta: dano ${d.dano} + condição ${d.condicao}
      + alcance ${d.alcance} + alvos extras ${d.alvos} = <b>${d.custo} PM</b>
      · teto ${vt(n.nivel)}: ${d.teto} PM
      <span class="selo-teto ${d.dentroDoTeto?"ok":"acima"}">${d.dentroDoTeto?"✓ dentro do teto":"⚠ acima do teto"}</span></p>
    <div class="casas-acoes">
      <button class="balao-principal casas-usar" data-talento-usar="${t.id}"
        ${t.casas&&d.dentroDoTeto?"":"disabled"}>Usar · ${n.quando==="reacao"?"1 PR":"1 PA"} + ${d.custo} PM</button>
      <button data-casas-pronto="${t.id}"
        ${t.casas&&d.dentroDoTeto?"":"disabled"}>Pronto</button>
      ${t.casas?`<button data-casas-remover="${t.id}" ${s}>Remover casas</button>`:""}
    </div>
  </div>`}function ce(t,e){const a=e?"":"disabled",s=t.talentos.length>=_a;return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${e&&!s?"":"disabled"}
      title="${s?`Limite de ${_a} talentos`:"Acrescentar talento"}"
      aria-label="Acrescentar talento">+</button></div>`+t.talentos.map((i,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${i.id}" value="${g(i.nome)}"
        maxlength="${V}"
        placeholder="Nome do talento" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${i.id}"
          ${i.nome.trim()||i.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${i.id}" ${n===0||!e?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${i.id}" ${n===t.talentos.length-1||!e?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${i.id}" ${a} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${i.id}"
      maxlength="${xa}"
      placeholder="Texto editável do talento" ${a}>${g(i.texto)}</textarea>
    ${ne(i.texto,i.id)}
    ${re(i,t,e)}
    <div class="macro-menu">
      <button class="macro-mais" data-macro-menu="${n}" ${a}>+ Macro</button>
      <span class="macro-opcoes" data-macro-opcoes="${n}" hidden>
        <select data-macro-pm-qtd="${n}" aria-label="Quantidade de PM">
          ${[1,2,3,4,5].map(d=>`<option value="${d}">${d} PM</option>`).join("")}
        </select>
        <button data-macro-inserir="${i.id}:${n}:pm" ${a}>Gastar PM</button>
        <select data-macro-atributo="${n}" aria-label="Atributo do teste">
          ${_.map(d=>`<option value="${d}">${d}</option>`).join("")}
        </select>
        <button data-macro-inserir="${i.id}:${n}:teste" ${a}>🎯 Teste</button>
        <select data-macro-dado="${n}" aria-label="Dado do dano/comum">
          ${it.map(d=>`<option value="${d}" ${d===8?"selected":""}>d${d}</option>`).join("")}
        </select>
        <select data-macro-modo="${n}" aria-label="Dano em alvo ou área">
          <option value="alvo">Alvo</option><option value="area">Área</option>
        </select>
        <select data-macro-ligacao="${n}" aria-label="Ligação do dano ao teste">
          <option value="">sem ligação</option>
          <option value="falha">se falhar</option>
          <option value="falha-critica">se falha crítica</option>
        </select>
        <button data-macro-inserir="${i.id}:${n}:dano" ${a}>💥 Dano</button>
        <button data-macro-inserir="${i.id}:${n}:comum" ${a}>🎲 Comum</button>
      </span>
    </div>
  </div>`).join("")}function le(t,e){const a=e?"":"disabled",s=t.equipamentos.length>=Ua;return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${e&&!s?"":"disabled"}
      title="${s?`Limite de ${Ua} equipamentos`:"Acrescentar equipamento"}"
      aria-label="Acrescentar equipamento">+</button></div>`+t.equipamentos.map(i=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${i.id}" value="${g(i.nome)}"
      maxlength="${V}" ${a} />
    <button class="iconbtn" data-equip-excluir="${i.id}" ${a} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${i.id}"
    maxlength="${xa}"
    placeholder="Descrição do equipamento" ${a}>${g(i.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+go.map(({categoria:i,condicao:n})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${i}</b><small>${n}</small></div>
    <select data-riqueza="${i}" ${a}>${xo.map(d=>`<option ${t.riquezas[i]===d?"selected":""}>${d}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${i}"
      ${e&&t.riquezas[i]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${i} (${t.riquezas[i]}) no popup"
      aria-label="Rolar Riqueza ${i}">🎲</button></div>`).join("")}function de(t,e){const a=e?"":"disabled",s=t.notas.length>=Ja;return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${e&&!s?"":"disabled"}
      title="${s?`Limite de ${Ja} notas`:"Acrescentar nota"}"
      aria-label="Acrescentar nota">+</button></div>`+(t.notas.length?t.notas.map((i,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${i.id}" value="${g(i.titulo)}"
        maxlength="${V}"
        placeholder="Título da nota" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${i.id}" ${n===0||!e?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${i.id}" ${n===t.notas.length-1||!e?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${i.id}" ${a} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${i.id}"
      maxlength="${xa}"
      placeholder="Texto da nota" ${a}>${g(i.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function ue(t,e){(!L||L.tokenId!==t.id)&&(L={tokenId:t.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=L,s=e.nivel+1,i=mo(e),n=2-a.pontosPv-a.pontosPm,d=n===0&&(!i||a.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${s}</div>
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
    ${i?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${_.map(r=>`<button data-subida-atributo="${r}" class="${a.atributo===r?"sel":""}"
        ${e.atributos[r]>=4?"disabled":""}>${r} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      maxlength="${V}"
      value="${g(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      maxlength="${xa}"
      placeholder="Texto editável">${g(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${d?"":"disabled"}>Aplicar N ${s}</button></div>
  </div>`}function pe(t,e,a,s=[]){const i=ma("ficha"),n=document.activeElement;if(!Za&&n&&i.contains(n)&&["INPUT","TEXTAREA","SELECT"].includes(n.tagName))return;Za=!1;const d=Aa(t,e);F=io(F,a,d.map(b=>b.id));const r=F?t.get(F):void 0,m=d.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${d.map(b=>`<option value="${b.id}"
        ${b.id===F?"selected":""}>${g(b.name||"Token")}</option>`).join("")}
    </select>`:"";let p;if(!r)p=`<p class="vazio grande">Nenhum token acessível na cena.
      ${e.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const b=j(r);if(!b)p=se(r,e);else{const M=ua(r)??{...kt},h=Ra(r,M.donoId,e,b.tipo),P=ba==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${b.exaustao}</span>${b.vantagem?`<span class="chip chip-vantagem">⭐ Vantagem${h?' <button data-vantagem-remover aria-label="Remover vantagem">×</button>':""}</span>`:""}${b.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem${h?' <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>':""}</span>`:""}${(b.condicoes??[]).map($=>`<span class="chip chip-condicao" title="${g($.fonte)} · ${g(no($.duracao))}">${g($.nome)}${h?` <button data-condicao-remover="${$.id}" aria-label="Remover condição">×</button>`:""}</span>`).join("")}</div></div>
          ${ce(b,h)}`:ba==="personagem"?(e.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${M.donoId?"":"selected"}>Mestre</option>
            ${s.filter($=>$.role!=="GM").map($=>`<option value="${$.id}" ${M.donoId===$.id?"selected":""}>${g($.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map($=>{const C=$==="ancestralidade"?Nt:$==="origem"?ot:et,k=b[$],S=La===$||!C.includes(k),U=$==="ancestralidade"?"Ancestralidade":$==="origem"?"Origem":"Profissão";return Na(`ficha-${$}`,U,C,S?"Personalizada…":k,S?k:"")+`<textarea class="ficha-campo rp" data-rp="${$}"
              maxlength="${xa}"
              placeholder="RP — como ${U.toLowerCase()} aparece no personagem"
              ${h?"":"disabled"}>${g(b.rp[$])}</textarea>`}).join(""):ba==="itens"?le(b,h):de(b,h);p=`
      <div class="ficha-cabecalho">
        ${ee(r,r.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${g(r.name||"")}"
            maxlength="${V}"
            ${h?"":"disabled"} aria-label="Nome" />
          <span class="sub">${g(b.ancestralidade)} · ${g(b.origem)} · ${g(b.profissao)}</span>
          <span class="sub">${b.tipo==="jogador"?"Jogador":`Ameaça · ${ia[b.categoria??"comum"]}`}</span>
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
          title="Rolar ${$} (abre o popup de rolagem, padrão ${Io})"
          aria-label="Rolar ${$} ${b.atributos[$]>0?"+":""}${b.atributos[$]} ">
        <span>${$} 🎲</span>
        <b>${b.atributos[$]>0?"+":""}${b.atributos[$]}</b>
        <small>CD ${Lt(b.atributos[$])}</small></button>`).join("")}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${b.exaustao>0?`−${b.exaustao} degrau${b.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${h?"":"disabled"}>−</button>
          <b>${b.exaustao}</b>
          <button data-exaustao-mais ${h?"":"disabled"}>+</button>
        </span></div>
      ${ro(b)&&h?ue(r,b):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([$,C])=>`<button data-subguia="${$}" class="${ba===$?"on":""}">${C}</button>`).join("")}
      </div>
      ${P}`}}const u=`<div class="ficha">${m}${p}
    ${q&&r&&j(r)?`<div class="mensagem">${g(q)}</div>`:""}</div>`;if(u===pa)return;pa=u;const f=i.scrollTop;i.innerHTML=u,i.scrollTop=f,me(t,e)}function E(t=!1){pa="",t&&(Za=!0),w()}function me(t,e){var $,C,k,S,U,K,dt;const a=ma("ficha"),s=(o,c)=>a.querySelectorAll(o).forEach(l=>l.addEventListener("click",()=>c(l))),i=F?t.get(F):void 0;if(($=a.querySelector("#ficha-token"))==null||$.addEventListener("change",o=>{F=o.target.value,x=null,L=null,q="",E(!0)}),!i)return;const n=i.id,d=i,r=async(o,c="Só o dono do token ou o mestre edita esta ficha.")=>{const l=await Ba(n,(v,A)=>v?o(v,A):null,e).catch(()=>({ok:!1,truncou:!1}));q=l.ok?l.truncou?"Texto longo demais: foi truncado no limite da ficha.":"":c,E()},m=async o=>{q=await Dt(n,o,e).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",E()};s("[data-criacao-tipo]",o=>{x&&(x.tipo=o.dataset.criacaoTipo,x.tipo==="jogador"&&(x.nivel=1),E())}),s("[data-criacao-categoria]",o=>{x&&(x.categoria=o.dataset.criacaoCategoria),E()}),s("[data-criacao-restrito]",o=>{x&&(x.atributoRestritoPersonalizado=o.dataset.criacaoRestrito),E()}),(C=a.querySelector("#criacao-nivel"))==null||C.addEventListener("change",o=>{x&&(x.nivel=Math.max(1,Math.min(12,Math.round(Number(o.target.value))||1))),E()}),a.querySelectorAll("[data-identidade]").forEach(o=>o.addEventListener("change",()=>{const c=o.dataset.identidade;if(c.startsWith("ficha-")){const l=c.slice(6);o.value!=="Personalizada…"?(La=null,r(v=>({ficha:{...v,[l]:o.value}}))):(La=l,Ea=c,E(!0));return}x&&(x[c]=o.value,o.value==="Personalizada…"&&(Ea=c),E(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(o=>{Ea===o.dataset.identidadeCustom&&(Ea=null,o.focus(),o.select()),o.addEventListener("input",()=>{const c=o.dataset.identidadeCustom;if(c.startsWith("ficha-")||!x)return;x[`${c}Custom`]=o.value;const l=a.querySelector("[data-criacao-avancar]");l&&(l.disabled=!Vt(x))}),o.addEventListener("change",()=>{const c=o.dataset.identidadeCustom;if(c.startsWith("ficha-")){const l=c.slice(6);o.value.trim()&&(La=null,r(v=>({ficha:{...v,[l]:o.value.trim()}})));return}x&&(x[`${c}Custom`]=o.value)})}),(k=a.querySelector("#criacao-kit"))==null||k.addEventListener("change",o=>{x&&(x.kit=Number(o.target.value))}),s("[data-atributo-mais]",o=>{x&&(x.atributos[o.dataset.atributoMais]+=1),E()}),s("[data-atributo-menos]",o=>{x&&(x.atributos[o.dataset.atributoMenos]-=1),E()}),s("[data-evolucao-pv]",()=>{x&&(x.pontosPv+=1),E()}),s("[data-evolucao-pm]",()=>{x&&(x.pontosPm+=1),E()}),s("[data-evolucao-pv-menos]",()=>{x&&(x.pontosPv-=1),E()}),s("[data-evolucao-pm-menos]",()=>{x&&(x.pontosPm-=1),E()}),s("[data-evolucao-atributo]",o=>{x&&(x.atributosPares[o.dataset.evolucaoAtributo]+=1),E()}),s("[data-evolucao-refazer]",()=>{x&&(x.pontosPv=0,x.pontosPm=0,x.atributosPares={FOR:0,DES:0,INT:0,VON:0}),E()}),s("[data-criacao-voltar]",()=>{x&&(x.passo-=1),E()}),s("[data-criacao-avancar]",()=>{x&&(x.passo+=1),q="",E()}),s("[data-criacao-criar]",async()=>{if(!x)return;const o=x,c=_t(o),l=Da(o);if(l===void 0||!It(o.atributos,l)){q="Confira os atributos: 1 ponto de ancestralidade fora do restrito (redistribuição pode ir nele).",E();return}if(!vo(c,e.papel)){q="Só o mestre cria Ameaça ou ficha acima do N1.",E();return}let v=!1;const A=await Ba(n,(y,T)=>{if(y)return null;v=c.tipo==="ameaca"&&!!T.donoId;const z=c.tipo==="ameaca"?null:T.donoId??(e.papel==="PLAYER"?e.id:null);return{ficha:ho(c),recursos:Rt(c,Ht(o),z)}},e).catch(()=>({ok:!1,truncou:!1}));q=A.ok?v?"Ameaça criada sem dono: só o mestre acessa a ficha dela.":"":"Não deu para criar: a ficha já existe ou sem permissão.",A.ok&&(x=null),E()}),s("[data-subguia]",o=>{ba=o.dataset.subguia,E()}),(S=a.querySelector("#ficha-dono"))==null||S.addEventListener("change",o=>{const c=o.target.value||null;r((l,v)=>({ficha:l,recursos:{...v,donoId:c}}))}),(U=a.querySelector("#ficha-nome"))==null||U.addEventListener("change",o=>{const c=o.target.value;r(l=>({ficha:l,nome:c}))}),s("[data-xp-mais]",()=>r(o=>({ficha:{...o,xp:o.xp+1}}))),s("[data-xp-menos]",()=>r(o=>({ficha:{...o,xp:Math.max(0,o.xp-1)}}))),s("[data-exaustao-mais]",()=>r(o=>({ficha:{...o,exaustao:o.exaustao+1}}))),s("[data-exaustao-menos]",()=>r(o=>({ficha:{...o,exaustao:Math.max(0,o.exaustao-1)}}))),s("[data-ficha-passo]",o=>{const[,c,l]=o.dataset.fichaPasso.split(":");m(v=>Mo(v,c,Number(l)))}),s("[data-ficha-pip]",o=>{const[,c,l]=o.dataset.fichaPip.split(":");m(v=>Co(v,c,Number(l)))}),a.querySelectorAll("[data-ficha-valor]").forEach(o=>{let c=!1;const l=()=>{if(c)return;c=!0;const[,v]=o.dataset.fichaValor.split(":"),A=o.value;o.blur(),m(y=>So(y,v,A)??y)};o.addEventListener("keydown",v=>{v.key==="Enter"&&(v.preventDefault(),l()),v.key==="Escape"&&(c=!0,o.blur(),E())}),o.addEventListener("blur",l)}),s("[data-talento-mostrar]",async o=>{var ra,X;const c=o.dataset.talentoMostrar,v=(await Ot()).get(n),A=j(v),y=A==null?void 0:A.talentos.find(Jt=>Jt.id===c);if(!v||!A||!y)return;if(!Ra(v,Ia(v),e,A.tipo)){q="Você não acessa esta ficha.",E();return}const T=(ra=a.querySelector(`[data-talento-nome="${c}"]`))==null?void 0:ra.value,z=(X=a.querySelector(`[data-talento-texto="${c}"]`))==null?void 0:X.value,J=(T??y.nome).trim(),na=z??y.texto,za=J||"Talento";await N.broadcast.sendMessage(sa,{tipo:"talento-balao",tokenId:n,titulo:za,texto:na,registrarLog:!0,talentoId:c},{destination:"LOCAL"}).catch(()=>{})});const p=o=>r(c=>({ficha:{...c,talentos:o([...c.talentos])}}));s("[data-condicao-remover]",o=>r(c=>({ficha:{...c,condicoes:(c.condicoes??[]).filter(l=>l.id!==o.dataset.condicaoRemover)}}))),s("[data-casas-abrir]",o=>{ha.add(o.dataset.casasAbrir),E()}),s("[data-casas-pronto]",o=>{ha.delete(o.dataset.casasPronto),ca.delete(o.dataset.casasPronto),E()}),s("[data-casas-remover]",o=>{ca.delete(o.dataset.casasRemover),p(c=>c.map(l=>l.id===o.dataset.casasRemover?{...l,casas:void 0}:l))}),s("[data-talento-usar]",async o=>{o.disabled=!0,await N.broadcast.sendMessage(sa,{tipo:"talento-usar",tokenId:n,talentoId:o.dataset.talentoUsar},{destination:"LOCAL"}).catch(()=>{})});const u=(o,c,l)=>{const v=j(d),A=v==null?void 0:v.talentos.find(z=>z.id===o);if(!v||!A)return;const T={...ca.get(o)??A.casas??{...ya,nivel:v.nivel}};if(c==="nivel"?T.nivel=Number(l)||1:c==="danoFaces"?T.danoFaces=Number(l)||0:c==="alvos"?T.alvos=l==="si"||l==="aliado"?l:Number(l):c==="condicaoNome"?T.condicaoNome=l:T[c]=l,!fo(T)){ca.set(o,T),q="Acima do teto pelo N: não salvou.",E();return}ca.delete(o),p(z=>z.map(J=>J.id===o?{...J,casas:T}:J))};a.querySelectorAll("[data-casa]").forEach(o=>o.addEventListener("change",()=>{const[c,l]=o.dataset.casa.split(":");u(c,l,o.value)})),a.querySelectorAll("[data-casa-nome]").forEach(o=>o.addEventListener("change",()=>u(o.dataset.casaNome,"condicaoNome",o.value))),s("[data-talento-mais]",()=>{const o=G("talento");ha.add(o),p(c=>c.length>=_a?c:[...c,{id:o,nome:"",texto:""}])}),s("[data-talento-excluir]",o=>p(c=>c.filter(l=>l.id!==o.dataset.talentoExcluir)));const f=(o,c)=>p(l=>{const v=l.findIndex(y=>y.id===o),A=v+c;return v<0||A<0||A>=l.length||([l[A],l[v]]=[l[v],l[A]]),l});s("[data-talento-cima]",o=>f(o.dataset.talentoCima,-1)),s("[data-talento-baixo]",o=>f(o.dataset.talentoBaixo,1)),s("[data-vantagem-remover]",()=>r(o=>({ficha:{...o,vantagem:!1}}))),s("[data-desvantagem-remover]",()=>r(o=>({ficha:{...o,desvantagem:!1}}))),s("[data-macro-menu]",o=>{const c=a.querySelector(`[data-macro-opcoes="${o.dataset.macroMenu}"]`);c&&(c.hidden=!c.hidden)}),s("[data-macro-inserir]",o=>{const[c,l,v]=o.dataset.macroInserir.split(":"),A=Number(l),y=a.querySelector(`[data-talento-texto="${c}"]`);if(!y)return;const T=ra=>{var X;return((X=a.querySelector(ra))==null?void 0:X.value)??""},z=v==="pm"?{tipo:"pm",quantidade:Number(T(`[data-macro-pm-qtd="${A}"]`))||1}:v==="teste"?{tipo:"teste",atributo:T(`[data-macro-atributo="${A}"]`)||"FOR"}:v==="dano"?{tipo:"dano",faces:Number(T(`[data-macro-dado="${A}"]`))||8,dados:1,area:T(`[data-macro-modo="${A}"]`)==="area",ligacao:T(`[data-macro-ligacao="${A}"]`)||void 0}:{tipo:"comum",faces:Number(T(`[data-macro-dado="${A}"]`))||8,dados:1},J=Ho(z),na=y.selectionStart??y.value.length,za=y.selectionEnd??na;y.value=y.value.slice(0,na)+J+y.value.slice(za),y.focus(),y.setSelectionRange(na+J.length,na+J.length),p(ra=>ra.map(X=>X.id===c?{...X,texto:y.value}:X))}),s("[data-macro-executar]",async o=>{var T,z;o.disabled=!0;const[c,l]=o.dataset.macroExecutar.split(":"),v=((T=a.querySelector(`[data-talento-texto="${c}"]`))==null?void 0:T.value)??"",A=Xa(v),y=A[Number(l)];y&&await N.broadcast.sendMessage(sa,{tipo:"macro-executar",tokenId:n,macro:y,indice:Number(l),macros:A,talentoNome:((z=a.querySelector(`[data-talento-nome="${c}"]`))==null?void 0:z.value)??""},{destination:"LOCAL"}).catch(()=>{})});const b=o=>{var A,y;const c=a.querySelector(`[data-talento-mostrar="${o}"]`);if(!c)return;const l=((A=a.querySelector(`[data-talento-nome="${o}"]`))==null?void 0:A.value)??"",v=((y=a.querySelector(`[data-talento-texto="${o}"]`))==null?void 0:y.value)??"";c.disabled=!(l.trim()||v.trim())};a.querySelectorAll("[data-talento-nome]").forEach(o=>{o.addEventListener("input",()=>b(o.dataset.talentoNome)),o.addEventListener("change",()=>p(c=>c.map(l=>l.id===o.dataset.talentoNome?{...l,nome:o.value}:l)))}),a.querySelectorAll("[data-talento-texto]").forEach(o=>{o.addEventListener("input",()=>b(o.dataset.talentoTexto)),o.addEventListener("change",()=>p(c=>c.map(l=>l.id===o.dataset.talentoTexto?{...l,texto:o.value}:l)))}),a.querySelectorAll("[data-rp]").forEach(o=>o.addEventListener("change",()=>r(c=>({ficha:{...c,rp:{...c.rp,[o.dataset.rp]:o.value}}})))),s("[data-equip-mais]",()=>r(o=>({ficha:{...o,equipamentos:o.equipamentos.length>=Ua?o.equipamentos:[...o.equipamentos,{id:G("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),s("[data-equip-excluir]",o=>r(c=>({ficha:{...c,equipamentos:c.equipamentos.filter(l=>l.id!==o.dataset.equipExcluir)}}))),a.querySelectorAll("[data-equip-nome]").forEach(o=>o.addEventListener("change",()=>r(c=>({ficha:{...c,equipamentos:c.equipamentos.map(l=>l.id===o.dataset.equipNome?{...l,nome:o.value}:l)}})))),a.querySelectorAll("[data-equip-descricao]").forEach(o=>o.addEventListener("change",()=>r(c=>({ficha:{...c,equipamentos:c.equipamentos.map(l=>l.id===o.dataset.equipDescricao?{...l,descricao:o.value}:l)}})))),a.querySelectorAll("[data-riqueza]").forEach(o=>o.addEventListener("change",()=>{r(c=>({ficha:{...c,riquezas:{...c.riquezas,[Number(o.dataset.riqueza)]:o.value}}})).then(()=>E(!0))}));const M=o=>r(c=>({ficha:{...c,notas:o([...c.notas])}}));s("[data-nota-mais]",()=>M(o=>o.length>=Ja?o:[...o,{id:G("nota"),titulo:"",texto:""}])),s("[data-nota-excluir]",o=>M(c=>c.filter(l=>l.id!==o.dataset.notaExcluir)));const h=(o,c)=>M(l=>{const v=l.findIndex(y=>y.id===o),A=v+c;return v<0||A<0||A>=l.length||([l[A],l[v]]=[l[v],l[A]]),l});s("[data-nota-cima]",o=>h(o.dataset.notaCima,-1)),s("[data-nota-baixo]",o=>h(o.dataset.notaBaixo,1)),a.querySelectorAll("[data-nota-titulo]").forEach(o=>o.addEventListener("change",()=>M(c=>c.map(l=>l.id===o.dataset.notaTitulo?{...l,titulo:o.value}:l)))),a.querySelectorAll("[data-nota-texto]").forEach(o=>o.addEventListener("change",()=>M(c=>c.map(l=>l.id===o.dataset.notaTexto?{...l,texto:o.value}:l))));const P=(o,c={})=>{var v,A;const l=j(d);if(l){if(!Ra(d,Ia(d),e,l.tipo)){q="Você não acessa esta ficha.",E(!0);return}Gt(),N.broadcast.sendMessage(sa,{tipo:"abrir-popup-rolagem",tokenId:n,nome:d.name||"Token",atributo:o,atributos:l.atributos,tipoRolagem:c.tipoRolagem??"teste",dadoRiqueza:c.dadoRiqueza??0,categoriaRiqueza:c.categoriaRiqueza??"",riquezas:Object.entries(l.riquezas).filter(([,y])=>y!=="—").map(([y,T])=>`${y}:${T.slice(1)}`).join(","),pa:((v=ua(d))==null?void 0:v.pa)??0,par:((A=ua(d))==null?void 0:A.par)??0,soMestre:!d.visible||l.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};s("[data-atributo-rolar]",o=>P(o.dataset.atributoRolar)),s("[data-riqueza-rolar]",o=>{const c=Number(o.dataset.riquezaRolar),l=j(d),v=l==null?void 0:l.riquezas[c];P(null,{tipoRolagem:"riqueza",dadoRiqueza:v&&v!=="—"?Number(v.slice(1)):0,categoriaRiqueza:String(c)})}),s("[data-subida-pv]",()=>{L&&(L.pontosPv+=1),E()}),s("[data-subida-pm]",()=>{L&&(L.pontosPm+=1),E()}),s("[data-subida-pv-menos]",()=>{L&&(L.pontosPv-=1),E()}),s("[data-subida-pm-menos]",()=>{L&&(L.pontosPm-=1),E()}),s("[data-subida-atributo]",o=>{L&&(L.atributo=o.dataset.subidaAtributo),E()}),(K=a.querySelector("#subida-talento-nome"))==null||K.addEventListener("input",o=>{L&&(L.talentoNome=o.target.value)}),(dt=a.querySelector("#subida-talento-texto"))==null||dt.addEventListener("input",o=>{L&&(L.talentoTexto=o.target.value)}),s("[data-subida-depois]",()=>{L=null,E()}),s("[data-subida-aplicar]",async()=>{var l,v;if(!L)return;const o=L;o.talentoNome=((l=a.querySelector("#subida-talento-nome"))==null?void 0:l.value)??"",o.talentoTexto=((v=a.querySelector("#subida-talento-texto"))==null?void 0:v.value)??"";const c=await Ba(n,(A,y)=>A?$o(A,y,o):null,e).catch(()=>({ok:!1,truncou:!1}));q=c.ok?"":"Subida recusada: confira pontos e atributo.",c.ok&&(L=null),E()})}function Ut(){try{return window.localStorage}catch{return null}}function O(){return B===null&&(B=Wo(Ut())),B}function oa(){const t=Ko(Ut(),B??[]);return t||(R="Não deu para guardar no aparelho (armazenamento cheio ou bloqueado). Exporte o arquivo para não perder."),t}function I(){H="",w()}function be(t,e){const a=j(t);if(!a)return null;const s=ua(t)??{...kt};return wa({id:G("biblioteca"),nome:t.name||"Token",ficha:a,recursos:{...s,donoId:a.tipo==="ameaca"?null:e.papel==="PLAYER"?e.id:s.donoId},imagem:qa(t)?t.image:null,grade:qa(t)?t.grid:null,escala:t.scale,rotacao:t.rotation})}function fe(t){return wa({id:G("biblioteca"),nome:t.name||"Token",ficha:t.metadata[St],recursos:t.metadata[Tt],imagem:qa(t)?t.image:null,grade:qa(t)?t.grid:null,escala:t.scale,rotacao:t.rotation})}const yt={url:"https://ilsanfer.github.io/Degraus-de-Dados/icon.png",mime:"image/png",width:200,height:200};function Mt(t,e,a,s,i,n){const{grade:d,escala:r}=Qo(t,yt),p=Qt(t.imagem??yt,d).name(e).layer("CHARACTER").position(n).scale(r).rotation(t.rotacao).visible(i).build();return p.metadata[St]=tt({...a,tokenId:p.id}),p.metadata[Tt]=st(s),p}function ve(t){return t.imagem?`<img class="retrato" src="${g(t.imagem.url)}" alt="" loading="lazy" decoding="async" />`:`<span class="retrato retrato-letra">${g(t.nome.slice(0,1).toUpperCase())}</span>`}function he(t){const e=t.ficha,a=t.recursos,s=(i,n,d,r,m)=>`
    <label class="bib-campo">${n}
      <input type="number" data-bib-editar="${i}" value="${d}"
        min="${r}" max="${m}" /></label>`;return`<div class="ficha-cartao bib-editor">
    <div class="linha-espaco"><strong>Editar guardada</strong>
      <span class="chip">${e.tipo==="jogador"?"Jogador":`Ameaça · ${ia[e.categoria??"comum"]}`}</span></div>
    <p class="ficha-dica">Editar a guardada não mexe nos tokens já em cena.
      Talentos, equipamentos e notas ficam como estão — ajuste-os
      invocando, editando na ficha e salvando de novo.</p>
    <label class="ficha-rotulo">Nome</label>
    <input class="ficha-campo" data-bib-editar="nome"
      maxlength="${V}" value="${g(t.nome)}" />
    <div class="bib-grade">
      ${s("nivel","N",e.nivel,1,12)}
      ${s("xp","XP",e.xp,0,999)}
      ${s("exaustao","Exaustão",e.exaustao,0,99)}
      ${_.map(i=>s(`atributo-${i}`,i,e.atributos[i],-1,4)).join("")}
    </div>
    ${["ancestralidade","origem","profissao"].map(i=>`
      <label class="ficha-rotulo">${i==="ancestralidade"?"Ancestralidade":i==="origem"?"Origem":"Profissão"}</label>
      <input class="ficha-campo" data-bib-editar="${i}"
        maxlength="${V}" value="${g(e[i])}" />`).join("")}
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
  </div>`}function $e(t,e,a){const s=O(),i=Ya(s,e,Qa,Wa),n=(a==null?void 0:a.length)===1?t.get(a[0]):void 0,d=!!n&&Aa(t,e).some(p=>p.id===n.id)&&!!j(n),r=[["tudo","Tudo"],["jogadores","Jogadores"],["ameacas","Ameaças"],["chefes","Chefes"]],m=i.map(p=>{const u=p.ficha,f=p.recursos;return`<div class="bastidor-linha bib-linha">
      ${ve(p)}
      <span class="bastidor-textos">
        <span class="nome">${g(p.nome)}</span>
        <span class="sub">${u.tipo==="jogador"?"Jogador":`Ameaça · ${ia[u.categoria??"comum"]}`} · N ${u.nivel}
          · PV ${f.pv}/${f.pvMax} · PM ${f.pm}/${f.pmMax}
          · PA ${f.pa}/${f.paMax} · PR ${f.par}/${f.parMax}</span>
      </span>
      <span class="bib-acoes">
        <button class="controle principal" data-bib-invocar="${p.id}">Invocar</button>
        <button class="controle" data-bib-editar-abrir="${p.id}">Editar</button>
        ${la===p.id?`<button class="controle bib-apagar" data-bib-apagar-confirmar="${p.id}">Apagar mesmo</button>
             <button class="controle" data-bib-apagar-cancelar>Não</button>`:`<button class="controle" data-bib-apagar="${p.id}">Apagar</button>`}
      </span>
    </div>${ea===p.id?he(p):""}`}).join("");return`
    <button class="controle principal bib-largo" data-bib-salvar-selecionado
      ${d?"":"disabled"}>
      Salvar ficha do token selecionado</button>
    ${d?"":`<p class="ficha-dica">Selecione um token com ficha
      na mesa para salvar aqui.</p>`}
    ${W?`<div class="ficha-cartao">
      <p class="ficha-dica">Já existe “${g(W.nome)}”
        na biblioteca. Substituir a guardada ou salvar nova cópia?</p>
      <div class="ficha-acoes">
        <button class="controle" data-bib-salvar-cancelar>Cancelar</button>
        <button class="controle" data-bib-salvar-copia>Nova cópia</button>
        <button class="controle principal" data-bib-salvar-substituir>Substituir</button>
      </div></div>`:""}
    <input class="ficha-campo" id="busca-biblioteca" placeholder="Buscar na biblioteca…"
      maxlength="${V}"
      value="${g(Qa)}" autocomplete="off" />
    <div class="subguias bib-filtros">${r.map(([p,u])=>`<button data-bib-filtro="${p}"
        class="${Wa===p?"on":""}">${u}</button>`).join("")}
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
        token selecionado, importe um arquivo ou carregue do Owlbear.</p>`}</div>`}function ge(t,e,a,s,i){var h;const n=ma("bastidores"),d=`<div class="subguias bib-subguias">
    <button data-bastidor-subguia="tokens"
      class="${$a==="tokens"?"on":""}">Tokens</button>
    <button data-bastidor-subguia="biblioteca"
      class="${$a==="biblioteca"?"on":""}">Biblioteca</button>
  </div>`;if($a==="biblioteca"){const P=`<div class="bastidores">${d}${$e(t,e,i)}</div>`;if(P===H)return;H=P;const $=document.activeElement,C=($==null?void 0:$.id)==="busca-biblioteca"?$.selectionStart:null,k=n.scrollTop;if(n.innerHTML=P,n.scrollTop=k,Ga(n,t,e,s,i),C!==null){const S=n.querySelector("#busca-biblioteca");S==null||S.focus(),S==null||S.setSelectionRange(C,C)}return}const r=Aa(t,e),m=new Map(s.map(P=>[P.id,P.name])),p=r.filter(P=>(P.name||"").toLowerCase().includes(Fa.trim().toLowerCase())).map(P=>{const $=j(P),C=ua(P),k=Ao(a,P.id),S=Ia(P),U=e.papel!=="GM"?"":`<label class="bastidor-dono">Dono
            <select data-bastidor-dono="${P.id}"
              data-dono-atual="${g(S??"")}"
              aria-label="Dono de ${g(P.name||"Token")}">
              <option value="" ${S?"":"selected"}>Mestre</option>
              ${S&&!m.has(S)?`<option value="${g(S)}" selected>Jogador (fora da sala)</option>`:""}
              ${s.filter(K=>K.role!=="GM").map(K=>`<option value="${g(K.id)}" ${S===K.id?"selected":""}>${g(K.name)}</option>`).join("")}
            </select>
          </label>`;return`<div class="bastidor-linha">
        <button class="bastidor-abrir" data-bastidor-token="${P.id}">
        ${Zo(P,P.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${g(P.name||"Token")}</span>
          <span class="sub">${$?`${$.tipo==="jogador"?"Jogador":`Ameaça · ${ia[$.categoria??"comum"]}`} · N ${$.nivel}`:"Sem ficha"}
          ${k?` · ${Po(k.grupo)}`:""}
          ${e.papel==="GM"?"":S?` · dono: ${g(m.get(S)??"jogador")}`:" · dono: mestre"}
          ${P.visible?"":" · oculto"}</span>
          ${C?`<span class="sub">PV ${C.pv}/${C.pvMax} · PM ${C.pm}/${C.pmMax} · PA ${C.pa}/${C.paMax} · PR ${C.par}/${C.parMax}</span>`:""}
        </span>
        </button>
        ${$?"":`<button class="controle principal"
          data-bastidor-criar="${P.id}">Criar ficha</button>`}
        ${U}
      </div>`}).join(""),u=`<div class="bastidores">${d}
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      maxlength="${V}"
      value="${g(Fa)}" autocomplete="off" />
    <p class="ficha-dica">${e.papel==="GM"?`${r.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${p||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(u===H)return;H=u;const f=document.activeElement,b=n.querySelector("#lista-bastidores");if(f&&n.contains(f)&&f.id==="busca-bastidores"&&b){b.innerHTML=p||'<p class="vazio grande">Nenhum token acessível.</p>',Ga(n,t,e,s,i);return}const M=n.scrollTop;n.innerHTML=u,n.scrollTop=M,(h=n.querySelector("#busca-bastidores"))==null||h.addEventListener("input",P=>{Fa=P.target.value,H="",w()}),Ga(n,t,e,s,i)}function Ga(t,e,a,s,i){t.querySelectorAll("[data-bastidor-subguia]").forEach(d=>d.addEventListener("click",()=>{$a=d.dataset.bastidorSubguia,R="",I()}));const n=d=>{F=d,x=null,L=null,q="",D="ficha",lt(),Oa=0,E()};t.querySelectorAll("[data-bastidor-token]").forEach(d=>d.addEventListener("click",()=>n(d.dataset.bastidorToken))),t.querySelectorAll("[data-bastidor-criar]").forEach(d=>d.addEventListener("click",()=>n(d.dataset.bastidorCriar))),$a==="biblioteca"&&xe(t,e,a,i),a.papel==="GM"&&t.querySelectorAll("[data-bastidor-dono]").forEach(d=>d.addEventListener("change",async()=>{const r=d.dataset.bastidorDono,m=d.value||null;if(!(m===null||m===d.dataset.donoAtual||s.some(u=>u.id===m&&u.role!=="GM"))){w();return}await Dt(r,u=>({...u,donoId:m}),a).catch(()=>!1),H="",w()}))}function xe(t,e,a,s){var d;const i=(r,m)=>t.querySelectorAll(r).forEach(p=>p.addEventListener("click",()=>m(p)));(d=t.querySelector("#busca-biblioteca"))==null||d.addEventListener("input",r=>{Qa=r.target.value,I()}),i("[data-bib-filtro]",r=>{Wa=r.dataset.bibFiltro,I()}),i("[data-bib-salvar-selecionado]",()=>{const r=(s==null?void 0:s.length)===1?e.get(s[0]):void 0;if(!r||!Aa(e,a).some(u=>u.id===r.id))return;const m=be(r,a);if(!m)return;O().find(u=>aa(u,a)&&u.nome.trim().toLowerCase()===m.nome.trim().toLowerCase())?(W=m,R=""):(B=Pa(O(),m),oa()&&(R=`“${m.nome}” guardada na biblioteca.`)),I()}),i("[data-bib-salvar-substituir]",()=>{const r=W;if(!r)return;const m=O().find(p=>aa(p,a)&&p.nome.trim().toLowerCase()===r.nome.trim().toLowerCase());B=Pa(O(),r,m==null?void 0:m.id),W=null,oa()&&(R=`“${r.nome}” substituída na biblioteca.`),I()}),i("[data-bib-salvar-copia]",()=>{const r=W;r&&(B=Pa(O(),r),W=null,oa()&&(R=`Nova cópia de “${r.nome}” guardada.`),I())}),i("[data-bib-salvar-cancelar]",()=>{W=null,I()}),i("[data-bib-invocar]",async r=>{const m=O().find(u=>u.id===r.dataset.bibInvocar);if(!m)return;const p=Yo(m,[...e.values()].map(u=>u.name||""),a);if(!p){R="Você só invoca as suas fichas de Jogador.",I();return}try{const[u,f]=await Promise.all([N.viewport.getWidth(),N.viewport.getHeight()]),b=await N.viewport.inverseTransformPoint({x:u/2,y:f/2}),M=await N.scene.grid.snapPosition(b).catch(()=>b),h=Mt(m,p.nome,p.ficha,p.recursos,p.visivel,M);await N.scene.items.addItems([h]),await N.player.select([h.id],!0).catch(()=>{}),R=p.visivel?`“${p.nome}” invocada no centro da vista, como salvou.`:`“${p.nome}” invocada invisível, como salvou.`}catch{R="Não deu para invocar nesta cena."}I()}),i("[data-bib-editar-abrir]",r=>{ea=r.dataset.bibEditarAbrir,la=null,I()}),i("[data-bib-editar-cancelar]",()=>{ea=null,I()}),i("[data-bib-editar-salvar]",r=>{const m=O().find(b=>b.id===r.dataset.bibEditarSalvar);if(!m||!aa(m,a))return;const p=b=>{var M;return((M=t.querySelector(`[data-bib-editar="${b}"]`))==null?void 0:M.value)??""},u=(b,M)=>{const h=Number(p(b));return Number.isFinite(h)?h:M},f=wa({...m,nome:p("nome").trim()||m.nome,ficha:{...m.ficha,nivel:u("nivel",m.ficha.nivel),xp:u("xp",m.ficha.xp),exaustao:u("exaustao",m.ficha.exaustao),ancestralidade:p("ancestralidade"),origem:p("origem"),profissao:p("profissao"),atributos:Object.fromEntries(_.map(b=>[b,u(`atributo-${b}`,m.ficha.atributos[b])]))},recursos:{...m.recursos,pv:u("pv",m.recursos.pv),pvMax:u("pvMax",m.recursos.pvMax),pm:u("pm",m.recursos.pm),pmMax:u("pmMax",m.recursos.pmMax),pa:u("pa",m.recursos.pa),paMax:u("paMax",m.recursos.paMax),par:u("par",m.recursos.par),parMax:u("parMax",m.recursos.parMax),donoId:m.ficha.tipo==="ameaca"?null:a.papel==="PLAYER"?a.id:m.recursos.donoId}});f&&(B=Pa(O(),f,m.id),ea=null,oa()&&(R=`“${f.nome}” atualizada na biblioteca.`),I())}),i("[data-bib-apagar]",r=>{la=r.dataset.bibApagar,I()}),i("[data-bib-apagar-cancelar]",()=>{la=null,I()}),i("[data-bib-apagar-confirmar]",r=>{const m=O().find(p=>p.id===r.dataset.bibApagarConfirmar);!m||!aa(m,a)||(B=O().filter(p=>p.id!==m.id),la=null,ea===m.id&&(ea=null),oa()&&(R=`“${m.nome}” apagada da biblioteca.`),I())});const n=t.querySelector("#bib-arquivos");i("[data-bib-importar]",()=>n==null?void 0:n.click()),n==null||n.addEventListener("change",async()=>{const r=[...n.files??[]];if(!r.length)return;let m=0,p=0,u=0;for(const f of r){if(f.size>20*1024*1024){u+=1;continue}const b=Bt(await f.text()),M=b.filter(P=>aa(P,a));u+=b.length-M.length;const h=gt(O(),M);B=h.entradas,m+=h.adicionadas,p+=h.repetidas}oa()&&(R=`Importação: ${m} ficha(s) nova(s)`+(p?`, ${p} repetida(s)`:"")+(u?`, ${u} recusada(s)`:"")+"."),I()}),i("[data-bib-exportar]",()=>{const r=Ya(O(),a,"","tudo"),m=new Blob([jt(r)],{type:"application/json"}),p=URL.createObjectURL(m),u=document.createElement("a");u.href=p,u.download="degraus-de-dados-biblioteca.json",u.click(),setTimeout(()=>URL.revokeObjectURL(p),1e3),R=`Arquivo exportado com ${r.length} ficha(s).`,I()}),i("[data-bib-owlbear-guardar]",async()=>{const r=Ya(O(),a,"","tudo");if(!r.length){R="Biblioteca vazia: nada para guardar no Owlbear.",I();return}try{const m=r.map((p,u)=>Mt(p,p.nome,p.ficha,p.recursos,!0,{x:u%5*300,y:Math.floor(u/5)*300}));await N.assets.uploadScenes([{name:"Biblioteca Degraus",grid:{dpi:150,style:{lineType:"SOLID",lineOpacity:.4,lineColor:"LIGHT",lineWidth:1},type:"SQUARE",measurement:"CHEBYSHEV",scale:"5ft"},fog:{filled:!1,style:{color:"#000"}},items:m}]),R=`Biblioteca guardada no Owlbear (${r.length} ficha(s)). Guardar de novo gera cena nova: apague a antiga no drive.`}catch{R="Não deu para guardar no Owlbear."}I()}),i("[data-bib-owlbear-carregar]",async()=>{try{const r=await N.assets.downloadScenes(!1,"Biblioteca Degraus");if(!r.length)R="Nenhuma cena escolhida.";else{const p=r[0].items.map(fe).filter(f=>!!f).filter(f=>aa(f,a)),u=gt(O(),p);B=u.entradas,oa()&&(R=`Do Owlbear: ${u.adicionadas} ficha(s) nova(s), ${u.repetidas} repetida(s).`)}}catch{R="Não deu para carregar do Owlbear."}I()})}function at(t,e,a,s){var p;const i=ma("dados");if(t&&e){const u=Aa(t,e).filter(h=>j(h)),f=co(a,u.map(h=>h.id)),b=f?t.get(f):void 0,M=b?j(b):null;if(Ka=b&&M?{id:b.id,nome:b.name||"Token"}:null,b&&M){const h=ua(b),P={pa:(h==null?void 0:h.pa)??0,par:(h==null?void 0:h.par)??0},$=s?Eo(s,b.id,P):P.par>0?"par":P.pa>0?"pa":null,C={nome:b.name||"Token",valores:M.atributos,riquezasFicha:new Map(Object.entries(M.riquezas).filter(([,S])=>S!=="—").map(([S,U])=>[Number(S),Number(U.slice(1))])),custo:$?{recurso:$==="par"?"PR":"PA",saldo:P[$]}:null,soMestre:!b.visible||M.tipo==="ameaca"},k=JSON.stringify([b.id,C.nome,C.valores,[...C.riquezasFicha],C.custo,C.soMestre]);if(Q&&Ca===b.id){k!==fa&&(fa=k,Q.atualizar(C));return}Ca=b.id,fa=k,da=`menu-dados:${b.id}`,i.innerHTML="",Q=To(i,{tokenId:b.id,atributoDefinido:null,livre:!1,travado:!1,tipoInicial:"teste",areaInicial:"",danoModoInicial:null,macroContexto:"",categoriaRiquezaInicial:2,dadoRiquezaInicial:0,modificadorInicial:Z,mostrarModificador:!0,selecaoInicial:Y,confirmacaoRiqueza:null,confirmarRiquezaExterna:!0,envolverPopup:!1,...C},{onCancelar:()=>Q==null?void 0:Q.reiniciar(),onFechar:()=>{},onMudou:S=>{Y=S.selecao,Z=S.modificador,Ma()}}),Q.desenhar();return}}if(Ka)return;Q=null,Ca=null,fa="";const n=ht(Y)===0,r=`<div class="guia-dados">
    <span class="seletor-dica">Rolagem avulsa — selecione um token com ficha para Teste/Dano/Riqueza</span>
    <span class="seletor-dados">${it.map(u=>{const f=Y[u]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${u}"
          data-dado-guia="${u}"
          style="background:${qo[u]}"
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
      <span>modificador <strong>${Z>0?"+":""}${Z}</strong></span>
      <button class="iconbtn" data-modificador="1"
        aria-label="Aumentar o modificador">+</button>
    </span>
    <span class="seletor-previa">Conjunto:
      <strong>${ko(Y,Z)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${n?"disabled":""}>🎲 Rolar</button>
  </div>`;if(r===da)return;da=r,i.innerHTML=r;const m=(u,f)=>{Y=wo(Y,u,f),at(),Ma()};i.querySelectorAll("[data-dado-guia]").forEach(u=>{const f=Number(u.dataset.dadoGuia);u.addEventListener("click",()=>m(f,1)),u.addEventListener("contextmenu",b=>{b.preventDefault(),m(f,-1)})}),i.querySelectorAll("[data-dado-guia-tirar]").forEach(u=>u.addEventListener("click",()=>m(Number(u.dataset.dadoGuiaTirar),-1))),i.querySelectorAll("[data-modificador]").forEach(u=>u.addEventListener("click",()=>{Z=Oo(Z,Number(u.dataset.modificador)),at(),Ma()})),(p=i.querySelector("[data-dados-rolar]"))==null||p.addEventListener("click",()=>{ht(Y)!==0&&N.broadcast.sendMessage(sa,{tipo:"abrir-popup-rolagem",tokenId:"",nome:Gt(),atributo:null,atributos:{},tipoRolagem:"comum",selecao:Object.entries(Y).filter(([,u])=>u>0).map(([u,f])=>`${u}:${f}`).join(","),modificador:Z,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})})}async function Ae(){const t=++Et,e=[pa,H,da],[a,s,i,n,d]=await Promise.all([No(),Ot(),te(),N.player.getSelection(),ae()]);if(t!==Et)return;const r=d.find(p=>p.id===i.id);r!=null&&r.name&&(Sa=r.name),D==="ficha"&&pe(s,i,n,d),D==="bastidores"&&ge(s,i,a,d,n),D==="dados"&&at(s,i,n,a),(e[0]!==pa||e[1]!==H||e[2]!==da||D!==Pt)&&(Pt=D,Ma())}let Va=0,Ha=null;async function Pe(){var t,e;if(!(qt(!1,(t=document.activeElement)==null?void 0:t.tagName)&&((e=document.activeElement)!=null&&e.classList.contains("mini-valor"))))try{await Promise.race([Fo("desenhos-painel",Ae),new Promise((a,s)=>setTimeout(()=>s(new Error("leitura demorou")),3e3))]),Va=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),Va<10&&Ha===null&&(Va+=1,Ha=setTimeout(()=>{Ha=null,w()},600))}}const Ee=eo(Pe,50);function w(t=!0){var e,a;qt(!1,(e=document.activeElement)==null?void 0:e.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))||Ee(t)}let Ct=!1;N.onReady(()=>{if(Ct)return;Ct=!0,zo();let t="";N.scene.onMetadataChange(i=>{const n=ao(i,Xt,{incluirHistorico:!1});n!==t&&(t=n,w(!1))});let e="";N.scene.items.onChange(i=>{jo("eventos-itens");const n=Bo("impressao-itens",()=>xt.impressao(i,Yt,{tokenFichaId:D==="ficha"?F:null}));n!==e&&(e=n,w(!1))});let a="";N.player.onChange(i=>{va={id:i.id,papel:i.role};const n=to(i);n!==a&&(a=n,w(!1))});let s="";N.party.onChange(i=>{Ta=i.map(d=>({id:d.id,name:d.name,role:d.role}));const n=oo(i);n!==s&&(s=n,w(!1))}),N.scene.onReadyChange(i=>{i&&(xt.limpar(),x=null,L=null,q="",R="",ea=null,la=null,W=null,pa="",H="",da="",Ka=null,Q=null,Ca=null,fa="",w())}),w()});
