import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as T,d as ra,c as jt,b as Bt,Q as Gt,h as ht,a as $t}from"./constantes-D38MsXc-.js";import{b as B,e as Wa,n as Ft,h as Vt,j as Ht,k as _t,l as Ut,o as Jt,q as Xt,c as Yt,r as Qt,p as Ia,M as V,R as ea,A as Y,s as gt,u as Wt,v as Kt,w as xt,O as Ka,P as Za,K as st,x as za,y as Zt,z as ao,B as nt,C as rt,D as At,E as to,F as Et,G as Fa,H as $a,I as oo,J as eo,L as io,N as so,Q as Va,S as Ha,T as no,U as ro,V as co}from"./reconciliacao-qI_uxZ22.js";import{n as at,_ as Pt,P as yt,f as lo,G as uo,r as po,x as mo,a1 as bo,a2 as fo,a0 as vo}from"./iniciativa-tFOfhdaq.js";import{m as ho}from"./menu-rolagem-DzlKERPR.js";import{I as $o,l as go,t as Mt,q as xo,f as G,r as la,d as La,n as Ct,e as Da}from"./camada-Cs7dEXj8.js";import{C as Ao,c as ct,d as St,e as Eo,p as Po,f as yo,s as Mo,h as Co}from"./rolador-CwivTJaM.js";import{e as So,c as Io,m as Lo,a as To}from"./contadores-CSMbTEHT.js";import{i as qo,r as Ro,t as No,h as ko}from"./macros-Cm6QLfAI.js";import{e as Oo}from"./texto-sentFWZL.js";function Ta(t){return t.type==="IMAGE"}const It="degraus-de-dados-biblioteca",Lt="com.degraus-de-dados.recursos/biblioteca-v1",tt=1e3,aa=(t,o,a,i)=>{const s=Number(t);return Number.isFinite(s)?Math.max(a,Math.min(i,s)):o};function zo(t){if(!t||typeof t!="object")return null;const o=t;return typeof o.url!="string"||!/^https?:\/\//.test(o.url)?null:{url:o.url.slice(0,4e3),mime:typeof o.mime=="string"&&o.mime.startsWith("image/")?o.mime.slice(0,100):"image/png",width:Math.round(aa(o.width,200,1,2e4)),height:Math.round(aa(o.height,200,1,2e4))}}function Do(t){var a,i;if(!t||typeof t!="object")return null;const o=t;return{dpi:aa(o.dpi,200,1,1e4),offset:{x:aa((a=o.offset)==null?void 0:a.x,0,-1e5,1e5),y:aa((i=o.offset)==null?void 0:i.y,0,-1e5,1e5)}}}function ka(t){var n,m;if(!t||typeof t!="object")return null;const o=t,a=Ft(o.ficha);if(!a)return null;const i=Vt(a);if(!i)return null;const s=at(o.recursos);return i.ficha.tipo==="ameaca"&&(s.donoId=null),{id:typeof o.id=="string"&&o.id?o.id.slice(0,200):B("biblioteca"),nome:(typeof o.nome=="string"?o.nome:"").trim().slice(0,200)||"Token",ficha:i.ficha,recursos:s,imagem:zo(o.imagem),grade:Do(o.grade),escala:{x:aa((n=o.escala)==null?void 0:n.x,1,.01,100),y:aa((m=o.escala)==null?void 0:m.y,1,.01,100)},rotacao:aa(o.rotacao,0,-3600,3600)}}function wo(t){const o=Array.isArray(t)?t:t&&typeof t=="object"&&Array.isArray(t.entradas)?t.entradas:[],a=[];for(const i of o.slice(0,tt)){const s=ka(i);s&&a.push(s)}return a}function Tt(t,o=new Date().toISOString()){return JSON.stringify({formato:It,versao:1,exportadoEm:o,entradas:t.map(a=>({id:a.id,nome:a.nome,ficha:Wa(a.ficha),recursos:a.recursos,imagem:a.imagem,grade:a.grade,escala:a.escala,rotacao:a.rotacao}))},null,2)}function qt(t){let o;try{o=JSON.parse(t)}catch{return[]}if(o&&typeof o=="object"&&!Array.isArray(o)){const a=o.formato;if(a!==void 0&&a!==It)return[]}return wo(o)}const lt=t=>JSON.stringify([t.nome,Wa(t.ficha),t.recursos,t.imagem]);function dt(t,o){const a=[...t],i=new Set(a.map(lt)),s=new Set(a.map(r=>r.id));let n=0,m=0;for(const r of o){if(a.length>=tt)break;const u=lt(r);if(i.has(u)){m+=1;continue}const b=s.has(r.id)?{...r,id:B("biblioteca")}:r;a.push(b),s.add(b.id),i.add(u),n+=1}return{entradas:a,adicionadas:n,repetidas:m}}function Z(t,o){return o.papel==="GM"?!0:t.ficha.tipo==="jogador"&&(t.recursos.donoId===null||t.recursos.donoId===o.id)}function _a(t,o,a,i){const s=a.trim().toLowerCase();return t.filter(n=>Z(n,o)).filter(n=>i==="tudo"||i==="jogadores"&&n.ficha.tipo==="jogador"||i==="ameacas"&&n.ficha.tipo==="ameaca"||i==="chefes"&&n.ficha.tipo==="ameaca"&&n.ficha.categoria==="chefe").filter(n=>!s||n.nome.toLowerCase().includes(s)||n.ficha.ancestralidade.toLowerCase().includes(s)||n.ficha.origem.toLowerCase().includes(s)||n.ficha.profissao.toLowerCase().includes(s)).sort((n,m)=>n.nome.localeCompare(m.nome,"pt-BR"))}function xa(t,o,a){return a?t.map(i=>i.id===a?{...o,id:a}:i):t.length>=tt?t:[...t,o]}function jo(t,o,a){if(!Z(t,a))return null;const i=t.ficha.tipo==="ameaca";return{nome:o.some(n=>n.trim().toLowerCase()===t.nome.trim().toLowerCase())?Ht(t.nome,o):t.nome,visivel:!i,ficha:{...t.ficha,id:B("ficha"),tokenId:"",talentos:t.ficha.talentos.map(n=>({...n,id:B("talento")})),equipamentos:t.ficha.equipamentos.map(n=>({...n,id:B("equipamento")})),notas:t.ficha.notas.map(n=>({...n,id:B("nota")})),atributos:{...t.ficha.atributos},riquezas:{...t.ficha.riquezas},rp:{...t.ficha.rp}},recursos:at({...t.recursos,donoId:i?null:a.papel==="PLAYER"?a.id:t.recursos.donoId})}}function Bo(t){if(!t)return[];try{const o=t.getItem(Lt);return o?qt(o):[]}catch{return[]}}function Go(t,o){if(!t)return!1;try{return t.setItem(Lt,Tt(o)),!0}catch{return!1}}const ot=document.getElementById("app"),ut=Yt();document.body.classList.add("painel-plugin");const qa=new URLSearchParams(location.search);let z=["ficha","bastidores","dados"].includes(qa.get("guia"))?qa.get("guia"):"ficha",j=qa.get("token")||null;const Rt=qa.get("instancia")||"",et=t=>{try{T.broadcast.sendMessage(ra,{tipo:t,instancia:Rt},{destination:"LOCAL"}).catch(()=>{})}catch{}};et("painel-vivo");setInterval(()=>et("painel-vivo"),$o);window.addEventListener("pagehide",()=>et("painel-fechou-nativo"));ot.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const ua=t=>document.getElementById(`guia-${t}`);function it(){ot.querySelectorAll("[data-guia]").forEach(t=>{const o=t.dataset.guia===z;t.classList.toggle("ativa",o),t.setAttribute("aria-selected",String(o))}),["ficha","bastidores","dados"].forEach(t=>{ua(t).hidden=t!==z})}ot.querySelectorAll("[data-guia]").forEach(t=>t.addEventListener("click",()=>{z!==t.dataset.guia&&(z=t.dataset.guia,it(),Ra=0,D())}));it();let Ra=0,pt=null,mt=null;function Ea(t=!1){requestAnimationFrame(()=>{const o=document.querySelector(".painel-shell");if(!o)return;const a=ua(z),i=[o,a].map(m=>m?{height:m.style.height,flex:m.style.flex,overflowY:m.style.overflowY}:null),s=a.scrollTop;o.style.height="auto",a.style.height="auto",a.style.flex="0 0 auto",a.style.overflowY="visible";const n=Math.ceil(o.offsetHeight)+12;[o,a].forEach((m,r)=>{const u=i[r];m&&u&&(m.style.height=u.height,m.style.flex=u.flex,m.style.overflowY=u.overflowY)}),a.scrollTop=s,!(Math.abs(n-Ra)<=2&&z===pt)&&(Ra=n,pt=z,T.broadcast.sendMessage(ra,{tipo:"painel-altura",altura:n,guia:z,token:j,instancia:Rt},{destination:"LOCAL"}).catch(()=>{}))})}let bt=0;const x=Oo;function Fo(t,o){var i;const a=t&&t.type==="IMAGE"?(i=t.image)==null?void 0:i.url:void 0;return a?`<img class="retrato" src="${x(a)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${x(o.slice(0,1).toUpperCase())}</span>`}let ma="jogo",N="",wa="",va="tokens",w=null,Ua="",Ja="tudo",L="",oa=null,na=null,X=null,U=Mo(),K=0,ca="",Xa=null,J=null,Pa=null,ba="",ya=null,Ma=null,fa=null;async function Vo(){if(Ma)return Ma;const o=(await T.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role}));return o.length&&(Ma=o),o}async function Ho(){return fa||(fa=await xo(),fa)}function Nt(){return ya||(T.player.getName().then(t=>{t&&(ya=t)}).catch(()=>{}),"Jogador")}let Ca=null,da="",F="",Ya=!1,Aa=null,$=null;const _o=t=>({tokenId:t,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",atributoRestritoPersonalizado:null,origem:Ka[0],origemCustom:"",profissao:Za[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let I=null;const ha=(t,o)=>t==="Personalizada…"?o.trim():t,kt=t=>["ancestralidade","origem","profissao"].every(o=>ha(t[o],t[`${o}Custom`])!=="")&&Na(t)!==void 0,Na=t=>eo(t.ancestralidade,t.atributoRestritoPersonalizado,t.ancestralidade==="Personalizada…");function ga(t,o){return[...t.values()].filter(a=>a.layer==="CHARACTER").filter(a=>{var i;return Ia(a,La(a),o,((i=G(a))==null?void 0:i.tipo)??null)}).sort((a,i)=>(a.name||"").localeCompare(i.name||"","pt-BR"))}function Uo(t,o){var i;const a=t.type==="IMAGE"?(i=t.image)==null?void 0:i.url:void 0;return a?`<img class="ficha-token" src="${x(a)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${x(o.slice(0,1).toUpperCase())}</span>`}function Sa(t,o,a,i,s){return`<label class="ficha-rotulo">${o}</label>
  <select class="ficha-campo" data-identidade="${t}">
    ${[...a,"Personalizada…"].map(n=>`<option ${n===i?"selected":""}>${x(n)}</option>`).join("")}
  </select>
  ${i==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${t}"
        maxlength="${V}"
        placeholder="Escreva a sua opção" value="${x(s)}" />`:""}`}function Jo(t,o){(!$||$.tokenId!==t.id)&&($=_o(t.id));const a=$;o.papel!=="GM"&&(a.tipo!=="jogador"||a.nivel!==1)&&(a.tipo="jogador",a.nivel=1,a.passo=Math.min(a.passo,4));const i=a.tipo==="ameaca"&&a.nivel>1?5:4,s=`<div class="criacao-passos">${Array.from({length:i},(f,d)=>`<i class="${d<a.passo?"on":""}"></i>`).join("")}</div>`;let n="";if(a.passo===1)n=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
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
    ${Sa("ancestralidade","Ancestralidade",xt,a.ancestralidade,a.ancestralidadeCustom)}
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
    <select class="ficha-campo" id="criacao-kit">${st.map((f,d)=>`<option value="${d}" ${a.kit===d?"selected":""}>${x(f.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const f=ha(a.ancestralidade,a.ancestralidadeCustom),d=Na(a)??null,M=1-za(a.atributos);n=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">1 ponto de ancestralidade${d?`; ${d} é o restrito de ${x(f)} e não recebe esse ponto — nele só entra redistribuição`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${M}</strong></p>
    <div class="ficha-atributos">${Y.map(h=>`
      <div class="ficha-atributo"><span>${h}${h===d?" · restrito":""}</span>
      <b>${a.atributos[h]>0?"+":""}${a.atributos[h]}</b>
      <small>CD ${gt(a.atributos[h])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${h}" ${Zt(a.atributos,h)?"":"disabled"}>−</button>
        <button data-atributo-mais="${h}" ${ao(a.atributos,h,d)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&i===5){const d=nt(a)-a.pontosPv-a.pontosPm,M=rt(a.nivel),h=za(a.atributosPares);n=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${ea[a.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${d} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${d<=0?"disabled":""}>PV + (${a.pontosPv})</button>
        <button data-evolucao-pm ${d<=0?"disabled":""}>PM + (${a.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
        <button data-evolucao-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${M-h} restantes</span></div>
      <div class="escolha-4">${Y.map(E=>{const g=a.atributos[E]+a.atributosPares[E];return`<button data-evolucao-atributo="${E}"
          ${h>=M||g>=4?"disabled":""}>${E} + (${g>0?"+":""}${g})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const f=zt(a),d=At(f,Ot(a),null);n=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${ea[a.categoria]}`}
    · ${x(f.ancestralidade)} · ${x(f.origem)} · ${x(f.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${d.pvMax}</b></div>
      <div>PM<b>${d.pmMax}</b></div><div>PA<b>${d.paMax}</b></div>
      <div>PR<b>${d.parMax}</b></div>
    </div>
    <p class="ficha-dica">${to(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${x(st[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const m=kt(a),r=Na(a),u=r!==void 0&&Et(a.atributos,r),b=i<5||a.pontosPv+a.pontosPm===nt(a)&&za(a.atributosPares)===rt(a.nivel),p=a.passo===1?!0:a.passo===2?m:a.passo===3?u:b;return`${s}${n}
  ${N?`<div class="mensagem">${x(N)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<i?`<button class="controle principal" data-criacao-avancar ${p?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${p?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Ot(t){return{pv:t.atributosPares.FOR+t.atributosPares.DES,pm:t.atributosPares.INT+t.atributosPares.VON}}function zt(t){const o={...t.atributos};for(const a of Y)o[a]+=t.atributosPares[a];return{tipo:t.tipo,categoria:t.tipo==="ameaca"?t.categoria:null,nivel:t.tipo==="jogador"?1:t.nivel,ancestralidade:ha(t.ancestralidade,t.ancestralidadeCustom),origem:ha(t.origem,t.origemCustom),profissao:ha(t.profissao,t.profissaoCustom),atributos:o,pontosPv:t.pontosPv,pontosPm:t.pontosPm,kit:t.tipo==="jogador"?t.kit:null}}function Xo(t,o,a){const i=a?"":"disabled",s=(m,r,u,b)=>`
    <span class="mini-recurso" title="${b} ${r}/${u}">
      <span class="mini-rotulo">${b}</span>
      <button class="mini-passo" data-ficha-passo="${t}:${m}:-1" ${i}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${m}"
        style="width:${Math.round(mo(r,u)*100)}%"></span>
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
  </div>`}function Yo(t,o){const a=qo(t);return a.some(i=>i.tipo==="macro")?`<div class="talento-texto-macros">${a.map(i=>i.tipo==="texto"?x(i.texto):`<button class="macro-chip macro-${i.macro.tipo}"
          data-macro-executar="${o}:${i.indice}"
          title="Executar macro">${x(Ro(i.macro))}</button>`).join("")}</div>`:""}function Qo(t,o){const a=o?"":"disabled",i=t.talentos.length>=Fa;return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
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
    ${Yo(s.texto,s.id)}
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
          ${St.map(m=>`<option value="${m}" ${m===8?"selected":""}>d${m}</option>`).join("")}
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
  </div>`).join("")}function Wo(t,o){const a=o?"":"disabled",i=t.equipamentos.length>=Va;return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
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
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+ro.map(({categoria:s,condicao:n})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${s}</b><small>${n}</small></div>
    <select data-riqueza="${s}" ${a}>${co.map(m=>`<option ${t.riquezas[s]===m?"selected":""}>${m}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${s}"
      ${o&&t.riquezas[s]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${s} (${t.riquezas[s]}) no popup"
      aria-label="Rolar Riqueza ${s}">🎲</button></div>`).join("")}function Ko(t,o){const a=o?"":"disabled",i=t.notas.length>=Ha;return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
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
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function Zo(t,o){(!I||I.tokenId!==t.id)&&(I={tokenId:t.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=I,i=o.nivel+1,s=oo(o),n=2-a.pontosPv-a.pontosPm,m=n===0&&(!s||a.atributo!==null);return`<div class="ficha-cartao subida">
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
  </div>`}function ae(t,o,a,i=[]){const s=ua("ficha"),n=document.activeElement;if(!Ya&&n&&s.contains(n)&&["INPUT","TEXTAREA","SELECT"].includes(n.tagName))return;Ya=!1;const m=ga(t,o);j=Qt(j,a,m.map(d=>d.id));const r=j?t.get(j):void 0,u=m.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${m.map(d=>`<option value="${d.id}"
        ${d.id===j?"selected":""}>${x(d.name||"Token")}</option>`).join("")}
    </select>`:"";let b;if(!r)b=`<p class="vazio grande">Nenhum token acessível na cena.
      ${o.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const d=G(r);if(!d)b=Jo(r,o);else{const M=la(r)??{...yt},h=Ia(r,M.donoId,o,d.tipo),E=ma==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${d.exaustao}</span>${d.vantagem?`<span class="chip chip-vantagem">⭐ Vantagem${h?' <button data-vantagem-remover aria-label="Remover vantagem">×</button>':""}</span>`:""}${d.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem${h?' <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>':""}</span>`:""}</div></div>
          ${Qo(d,h)}`:ma==="personagem"?(o.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${M.donoId?"":"selected"}>Mestre</option>
            ${i.filter(g=>g.role!=="GM").map(g=>`<option value="${g.id}" ${M.donoId===g.id?"selected":""}>${x(g.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(g=>{const C=g==="ancestralidade"?xt:g==="origem"?Ka:Za,k=d[g],S=Ca===g||!C.includes(k),H=g==="ancestralidade"?"Ancestralidade":g==="origem"?"Origem":"Profissão";return Sa(`ficha-${g}`,H,C,S?"Personalizada…":k,S?k:"")+`<textarea class="ficha-campo rp" data-rp="${g}"
              maxlength="${$a}"
              placeholder="RP — como ${H.toLowerCase()} aparece no personagem"
              ${h?"":"disabled"}>${x(d.rp[g])}</textarea>`}).join(""):ma==="itens"?Wo(d,h):Ko(d,h);b=`
      <div class="ficha-cabecalho">
        ${Uo(r,r.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${x(r.name||"")}"
            maxlength="${V}"
            ${h?"":"disabled"} aria-label="Nome" />
          <span class="sub">${x(d.ancestralidade)} · ${x(d.origem)} · ${x(d.profissao)}</span>
          <span class="sub">${d.tipo==="jogador"?"Jogador":`Ameaça · ${ea[d.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${d.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${h?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${d.xp}/10</span>
            <button data-xp-mais ${h?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${Xo(r.id,M,h)}
      <div class="ficha-atributos">${Y.map(g=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${g}" ${h?"":"disabled"}
          title="Rolar ${g} (abre o popup de rolagem, padrão ${Ao})"
          aria-label="Rolar ${g} ${d.atributos[g]>0?"+":""}${d.atributos[g]} ">
        <span>${g} 🎲</span>
        <b>${d.atributos[g]>0?"+":""}${d.atributos[g]}</b>
        <small>CD ${gt(d.atributos[g])}</small></button>`).join("")}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${d.exaustao>0?`−${d.exaustao} degrau${d.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${h?"":"disabled"}>−</button>
          <b>${d.exaustao}</b>
          <button data-exaustao-mais ${h?"":"disabled"}>+</button>
        </span></div>
      ${Wt(d)&&h?Zo(r,d):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([g,C])=>`<button data-subguia="${g}" class="${ma===g?"on":""}">${C}</button>`).join("")}
      </div>
      ${E}`}}const p=`<div class="ficha">${u}${b}
    ${N&&r&&G(r)?`<div class="mensagem">${x(N)}</div>`:""}</div>`;if(p===da)return;da=p;const f=s.scrollTop;s.innerHTML=p,s.scrollTop=f,te(t,o)}function y(t=!1){da="",t&&(Ya=!0),D()}function te(t,o){var E,g,C,k,S,H,Q;const a=ua("ficha"),i=(e,c)=>a.querySelectorAll(e).forEach(l=>l.addEventListener("click",()=>c(l))),s=j?t.get(j):void 0;if((E=a.querySelector("#ficha-token"))==null||E.addEventListener("change",e=>{j=e.target.value,$=null,I=null,N="",y(!0)}),!s)return;const n=s.id,m=s,r=async(e,c="Só o dono do token ou o mestre edita esta ficha.")=>{const l=await Da(n,(v,A)=>v?e(v,A):null,o).catch(()=>({ok:!1,truncou:!1}));N=l.ok?l.truncou?"Texto longo demais: foi truncado no limite da ficha.":"":c,y()},u=async e=>{N=await Ct(n,e,o).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",y()};i("[data-criacao-tipo]",e=>{$&&($.tipo=e.dataset.criacaoTipo,$.tipo==="jogador"&&($.nivel=1),y())}),i("[data-criacao-categoria]",e=>{$&&($.categoria=e.dataset.criacaoCategoria),y()}),i("[data-criacao-restrito]",e=>{$&&($.atributoRestritoPersonalizado=e.dataset.criacaoRestrito),y()}),(g=a.querySelector("#criacao-nivel"))==null||g.addEventListener("change",e=>{$&&($.nivel=Math.max(1,Math.min(12,Math.round(Number(e.target.value))||1))),y()}),a.querySelectorAll("[data-identidade]").forEach(e=>e.addEventListener("change",()=>{const c=e.dataset.identidade;if(c.startsWith("ficha-")){const l=c.slice(6);e.value!=="Personalizada…"?(Ca=null,r(v=>({ficha:{...v,[l]:e.value}}))):(Ca=l,Aa=c,y(!0));return}$&&($[c]=e.value,e.value==="Personalizada…"&&(Aa=c),y(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(e=>{Aa===e.dataset.identidadeCustom&&(Aa=null,e.focus(),e.select()),e.addEventListener("input",()=>{const c=e.dataset.identidadeCustom;if(c.startsWith("ficha-")||!$)return;$[`${c}Custom`]=e.value;const l=a.querySelector("[data-criacao-avancar]");l&&(l.disabled=!kt($))}),e.addEventListener("change",()=>{const c=e.dataset.identidadeCustom;if(c.startsWith("ficha-")){const l=c.slice(6);e.value.trim()&&(Ca=null,r(v=>({ficha:{...v,[l]:e.value.trim()}})));return}$&&($[`${c}Custom`]=e.value)})}),(C=a.querySelector("#criacao-kit"))==null||C.addEventListener("change",e=>{$&&($.kit=Number(e.target.value))}),i("[data-atributo-mais]",e=>{$&&($.atributos[e.dataset.atributoMais]+=1),y()}),i("[data-atributo-menos]",e=>{$&&($.atributos[e.dataset.atributoMenos]-=1),y()}),i("[data-evolucao-pv]",()=>{$&&($.pontosPv+=1),y()}),i("[data-evolucao-pm]",()=>{$&&($.pontosPm+=1),y()}),i("[data-evolucao-pv-menos]",()=>{$&&($.pontosPv-=1),y()}),i("[data-evolucao-pm-menos]",()=>{$&&($.pontosPm-=1),y()}),i("[data-evolucao-atributo]",e=>{$&&($.atributosPares[e.dataset.evolucaoAtributo]+=1),y()}),i("[data-evolucao-refazer]",()=>{$&&($.pontosPv=0,$.pontosPm=0,$.atributosPares={FOR:0,DES:0,INT:0,VON:0}),y()}),i("[data-criacao-voltar]",()=>{$&&($.passo-=1),y()}),i("[data-criacao-avancar]",()=>{$&&($.passo+=1),N="",y()}),i("[data-criacao-criar]",async()=>{if(!$)return;const e=$,c=zt(e),l=Na(e);if(l===void 0||!Et(e.atributos,l)){N="Confira os atributos: 1 ponto de ancestralidade fora do restrito (redistribuição pode ir nele).",y();return}if(!io(c,o.papel)){N="Só o mestre cria Ameaça ou ficha acima do N1.",y();return}let v=!1;const A=await Da(n,(P,R)=>{if(P)return null;v=c.tipo==="ameaca"&&!!R.donoId;const W=c.tipo==="ameaca"?null:R.donoId??(o.papel==="PLAYER"?o.id:null);return{ficha:so(c),recursos:At(c,Ot(e),W)}},o).catch(()=>({ok:!1,truncou:!1}));N=A.ok?v?"Ameaça criada sem dono: só o mestre acessa a ficha dela.":"":"Não deu para criar: a ficha já existe ou sem permissão.",A.ok&&($=null),y()}),i("[data-subguia]",e=>{ma=e.dataset.subguia,y()}),(k=a.querySelector("#ficha-dono"))==null||k.addEventListener("change",e=>{const c=e.target.value||null;r((l,v)=>({ficha:l,recursos:{...v,donoId:c}}))}),(S=a.querySelector("#ficha-nome"))==null||S.addEventListener("change",e=>{const c=e.target.value;r(l=>({ficha:l,nome:c}))}),i("[data-xp-mais]",()=>r(e=>({ficha:{...e,xp:e.xp+1}}))),i("[data-xp-menos]",()=>r(e=>({ficha:{...e,xp:Math.max(0,e.xp-1)}}))),i("[data-exaustao-mais]",()=>r(e=>({ficha:{...e,exaustao:e.exaustao+1}}))),i("[data-exaustao-menos]",()=>r(e=>({ficha:{...e,exaustao:Math.max(0,e.exaustao-1)}}))),i("[data-ficha-passo]",e=>{const[,c,l]=e.dataset.fichaPasso.split(":");u(v=>bo(v,c,Number(l)))}),i("[data-ficha-pip]",e=>{const[,c,l]=e.dataset.fichaPip.split(":");u(v=>fo(v,c,Number(l)))}),a.querySelectorAll("[data-ficha-valor]").forEach(e=>{let c=!1;const l=()=>{if(c)return;c=!0;const[,v]=e.dataset.fichaValor.split(":"),A=e.value;e.blur(),u(P=>vo(P,v,A)??P)};e.addEventListener("keydown",v=>{v.key==="Enter"&&(v.preventDefault(),l()),v.key==="Escape"&&(c=!0,e.blur(),y())}),e.addEventListener("blur",l)}),i("[data-talento-mostrar]",async e=>{var sa,_;const c=e.dataset.talentoMostrar,v=(await Mt()).get(n),A=G(v),P=A==null?void 0:A.talentos.find(wt=>wt.id===c);if(!v||!A||!P)return;if(!Ia(v,La(v),o,A.tipo)){N="Você não acessa esta ficha.",y();return}const R=(sa=a.querySelector(`[data-talento-nome="${c}"]`))==null?void 0:sa.value,W=(_=a.querySelector(`[data-talento-texto="${c}"]`))==null?void 0:_.value,pa=(R??P.nome).trim(),ia=W??P.texto,Oa=pa||"Talento";await T.broadcast.sendMessage(ra,{tipo:"talento-balao",tokenId:n,titulo:Oa,texto:ia,registrarLog:!0},{destination:"LOCAL"}).catch(()=>{})});const b=e=>r(c=>({ficha:{...c,talentos:e([...c.talentos])}}));i("[data-talento-mais]",()=>b(e=>e.length>=Fa?e:[...e,{id:B("talento"),nome:"",texto:""}])),i("[data-talento-excluir]",e=>b(c=>c.filter(l=>l.id!==e.dataset.talentoExcluir)));const p=(e,c)=>b(l=>{const v=l.findIndex(P=>P.id===e),A=v+c;return v<0||A<0||A>=l.length||([l[A],l[v]]=[l[v],l[A]]),l});i("[data-talento-cima]",e=>p(e.dataset.talentoCima,-1)),i("[data-talento-baixo]",e=>p(e.dataset.talentoBaixo,1)),i("[data-vantagem-remover]",()=>r(e=>({ficha:{...e,vantagem:!1}}))),i("[data-desvantagem-remover]",()=>r(e=>({ficha:{...e,desvantagem:!1}}))),i("[data-macro-menu]",e=>{const c=a.querySelector(`[data-macro-opcoes="${e.dataset.macroMenu}"]`);c&&(c.hidden=!c.hidden)}),i("[data-macro-inserir]",e=>{const[c,l,v]=e.dataset.macroInserir.split(":"),A=Number(l),P=a.querySelector(`[data-talento-texto="${c}"]`);if(!P)return;const R=sa=>{var _;return((_=a.querySelector(sa))==null?void 0:_.value)??""},W=v==="pm"?{tipo:"pm",quantidade:Number(R(`[data-macro-pm-qtd="${A}"]`))||1}:v==="teste"?{tipo:"teste",atributo:R(`[data-macro-atributo="${A}"]`)||"FOR"}:v==="dano"?{tipo:"dano",faces:Number(R(`[data-macro-dado="${A}"]`))||8,dados:1,area:R(`[data-macro-modo="${A}"]`)==="area",ligacao:R(`[data-macro-ligacao="${A}"]`)||void 0}:{tipo:"comum",faces:Number(R(`[data-macro-dado="${A}"]`))||8,dados:1},pa=No(W),ia=P.selectionStart??P.value.length,Oa=P.selectionEnd??ia;P.value=P.value.slice(0,ia)+pa+P.value.slice(Oa),P.focus(),P.setSelectionRange(ia+pa.length,ia+pa.length),b(sa=>sa.map(_=>_.id===c?{..._,texto:P.value}:_))}),i("[data-macro-executar]",async e=>{var R,W;e.disabled=!0;const[c,l]=e.dataset.macroExecutar.split(":"),v=((R=a.querySelector(`[data-talento-texto="${c}"]`))==null?void 0:R.value)??"",A=ko(v),P=A[Number(l)];P&&await T.broadcast.sendMessage(ra,{tipo:"macro-executar",tokenId:n,macro:P,indice:Number(l),macros:A,talentoNome:((W=a.querySelector(`[data-talento-nome="${c}"]`))==null?void 0:W.value)??""},{destination:"LOCAL"}).catch(()=>{})});const f=e=>{var A,P;const c=a.querySelector(`[data-talento-mostrar="${e}"]`);if(!c)return;const l=((A=a.querySelector(`[data-talento-nome="${e}"]`))==null?void 0:A.value)??"",v=((P=a.querySelector(`[data-talento-texto="${e}"]`))==null?void 0:P.value)??"";c.disabled=!(l.trim()||v.trim())};a.querySelectorAll("[data-talento-nome]").forEach(e=>{e.addEventListener("input",()=>f(e.dataset.talentoNome)),e.addEventListener("change",()=>b(c=>c.map(l=>l.id===e.dataset.talentoNome?{...l,nome:e.value}:l)))}),a.querySelectorAll("[data-talento-texto]").forEach(e=>{e.addEventListener("input",()=>f(e.dataset.talentoTexto)),e.addEventListener("change",()=>b(c=>c.map(l=>l.id===e.dataset.talentoTexto?{...l,texto:e.value}:l)))}),a.querySelectorAll("[data-rp]").forEach(e=>e.addEventListener("change",()=>r(c=>({ficha:{...c,rp:{...c.rp,[e.dataset.rp]:e.value}}})))),i("[data-equip-mais]",()=>r(e=>({ficha:{...e,equipamentos:e.equipamentos.length>=Va?e.equipamentos:[...e.equipamentos,{id:B("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),i("[data-equip-excluir]",e=>r(c=>({ficha:{...c,equipamentos:c.equipamentos.filter(l=>l.id!==e.dataset.equipExcluir)}}))),a.querySelectorAll("[data-equip-nome]").forEach(e=>e.addEventListener("change",()=>r(c=>({ficha:{...c,equipamentos:c.equipamentos.map(l=>l.id===e.dataset.equipNome?{...l,nome:e.value}:l)}})))),a.querySelectorAll("[data-equip-descricao]").forEach(e=>e.addEventListener("change",()=>r(c=>({ficha:{...c,equipamentos:c.equipamentos.map(l=>l.id===e.dataset.equipDescricao?{...l,descricao:e.value}:l)}})))),a.querySelectorAll("[data-riqueza]").forEach(e=>e.addEventListener("change",()=>{r(c=>({ficha:{...c,riquezas:{...c.riquezas,[Number(e.dataset.riqueza)]:e.value}}})).then(()=>y(!0))}));const d=e=>r(c=>({ficha:{...c,notas:e([...c.notas])}}));i("[data-nota-mais]",()=>d(e=>e.length>=Ha?e:[...e,{id:B("nota"),titulo:"",texto:""}])),i("[data-nota-excluir]",e=>d(c=>c.filter(l=>l.id!==e.dataset.notaExcluir)));const M=(e,c)=>d(l=>{const v=l.findIndex(P=>P.id===e),A=v+c;return v<0||A<0||A>=l.length||([l[A],l[v]]=[l[v],l[A]]),l});i("[data-nota-cima]",e=>M(e.dataset.notaCima,-1)),i("[data-nota-baixo]",e=>M(e.dataset.notaBaixo,1)),a.querySelectorAll("[data-nota-titulo]").forEach(e=>e.addEventListener("change",()=>d(c=>c.map(l=>l.id===e.dataset.notaTitulo?{...l,titulo:e.value}:l)))),a.querySelectorAll("[data-nota-texto]").forEach(e=>e.addEventListener("change",()=>d(c=>c.map(l=>l.id===e.dataset.notaTexto?{...l,texto:e.value}:l))));const h=(e,c={})=>{var v,A;const l=G(m);if(l){if(!Ia(m,La(m),o,l.tipo)){N="Você não acessa esta ficha.",y(!0);return}Nt(),T.broadcast.sendMessage(ra,{tipo:"abrir-popup-rolagem",tokenId:n,nome:m.name||"Token",atributo:e,atributos:l.atributos,tipoRolagem:c.tipoRolagem??"teste",dadoRiqueza:c.dadoRiqueza??0,categoriaRiqueza:c.categoriaRiqueza??"",riquezas:Object.entries(l.riquezas).filter(([,P])=>P!=="—").map(([P,R])=>`${P}:${R.slice(1)}`).join(","),pa:((v=la(m))==null?void 0:v.pa)??0,par:((A=la(m))==null?void 0:A.par)??0,soMestre:!m.visible||l.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};i("[data-atributo-rolar]",e=>h(e.dataset.atributoRolar)),i("[data-riqueza-rolar]",e=>{const c=Number(e.dataset.riquezaRolar),l=G(m),v=l==null?void 0:l.riquezas[c];h(null,{tipoRolagem:"riqueza",dadoRiqueza:v&&v!=="—"?Number(v.slice(1)):0,categoriaRiqueza:String(c)})}),i("[data-subida-pv]",()=>{I&&(I.pontosPv+=1),y()}),i("[data-subida-pm]",()=>{I&&(I.pontosPm+=1),y()}),i("[data-subida-pv-menos]",()=>{I&&(I.pontosPv-=1),y()}),i("[data-subida-pm-menos]",()=>{I&&(I.pontosPm-=1),y()}),i("[data-subida-atributo]",e=>{I&&(I.atributo=e.dataset.subidaAtributo),y()}),(H=a.querySelector("#subida-talento-nome"))==null||H.addEventListener("input",e=>{I&&(I.talentoNome=e.target.value)}),(Q=a.querySelector("#subida-talento-texto"))==null||Q.addEventListener("input",e=>{I&&(I.talentoTexto=e.target.value)}),i("[data-subida-depois]",()=>{I=null,y()}),i("[data-subida-aplicar]",async()=>{var l,v;if(!I)return;const e=I;e.talentoNome=((l=a.querySelector("#subida-talento-nome"))==null?void 0:l.value)??"",e.talentoTexto=((v=a.querySelector("#subida-talento-texto"))==null?void 0:v.value)??"";const c=await Da(n,(A,P)=>A?no(A,P,e):null,o).catch(()=>({ok:!1,truncou:!1}));N=c.ok?"":"Subida recusada: confira pontos e atributo.",c.ok&&(I=null),y()})}function Dt(){try{return window.localStorage}catch{return null}}function O(){return w===null&&(w=Bo(Dt())),w}function ta(){const t=Go(Dt(),w??[]);return t||(L="Não deu para guardar no aparelho (armazenamento cheio ou bloqueado). Exporte o arquivo para não perder."),t}function q(){F="",D()}function oe(t,o){const a=G(t);if(!a)return null;const i=la(t)??{...yt};return ka({id:B("biblioteca"),nome:t.name||"Token",ficha:a,recursos:{...i,donoId:a.tipo==="ameaca"?null:o.papel==="PLAYER"?o.id:i.donoId},imagem:Ta(t)?t.image:null,grade:Ta(t)?t.grid:null,escala:t.scale,rotacao:t.rotation})}function ee(t){return ka({id:B("biblioteca"),nome:t.name||"Token",ficha:t.metadata[ht],recursos:t.metadata[$t],imagem:Ta(t)?t.image:null,grade:Ta(t)?t.grid:null,escala:t.scale,rotacao:t.rotation})}const ie={url:"https://ilsanfer.github.io/Degraus-de-Dados/icon.png",mime:"image/png",width:200,height:200};function ft(t,o,a,i,s,n){const r=Gt(t.imagem??ie,t.grade??{dpi:200,offset:{x:0,y:0}}).name(o).layer("CHARACTER").position(n).scale(t.escala).rotation(t.rotacao).visible(s).build();return r.metadata[ht]=Wa({...a,tokenId:r.id}),r.metadata[$t]=at(i),r}function se(t){return t.imagem?`<img class="retrato" src="${x(t.imagem.url)}" alt="" loading="lazy" decoding="async" />`:`<span class="retrato retrato-letra">${x(t.nome.slice(0,1).toUpperCase())}</span>`}function ne(t){const o=t.ficha,a=t.recursos,i=(s,n,m,r,u)=>`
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
  </div>`}function re(t,o,a){const i=O(),s=_a(i,o,Ua,Ja),n=(a==null?void 0:a.length)===1?t.get(a[0]):void 0,m=!!n&&ga(t,o).some(b=>b.id===n.id)&&!!G(n),r=[["tudo","Tudo"],["jogadores","Jogadores"],["ameacas","Ameaças"],["chefes","Chefes"]],u=s.map(b=>{const p=b.ficha,f=b.recursos;return`<div class="bastidor-linha bib-linha">
      ${se(b)}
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
    </div>${oa===b.id?ne(b):""}`}).join("");return`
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
    ${L?`<div class="mensagem">${x(L)}</div>`:""}
    <div id="lista-biblioteca">${u||`<p class="vazio grande">Nenhuma ficha aqui ainda. Salve a do
        token selecionado, importe um arquivo ou carregue do Owlbear.</p>`}</div>`}function ce(t,o,a,i,s){var h;const n=ua("bastidores"),m=`<div class="subguias bib-subguias">
    <button data-bastidor-subguia="tokens"
      class="${va==="tokens"?"on":""}">Tokens</button>
    <button data-bastidor-subguia="biblioteca"
      class="${va==="biblioteca"?"on":""}">Biblioteca</button>
  </div>`;if(va==="biblioteca"){const E=`<div class="bastidores">${m}${re(t,o,s)}</div>`;if(E===F)return;F=E;const g=document.activeElement,C=(g==null?void 0:g.id)==="busca-biblioteca"?g.selectionStart:null,k=n.scrollTop;if(n.innerHTML=E,n.scrollTop=k,ja(n,t,o,i,s),C!==null){const S=n.querySelector("#busca-biblioteca");S==null||S.focus(),S==null||S.setSelectionRange(C,C)}return}const r=ga(t,o),u=new Map(i.map(E=>[E.id,E.name])),b=r.filter(E=>(E.name||"").toLowerCase().includes(wa.trim().toLowerCase())).map(E=>{const g=G(E),C=la(E),k=lo(a,E.id),S=La(E),H=o.papel!=="GM"?"":`<label class="bastidor-dono">Dono
            <select data-bastidor-dono="${E.id}"
              data-dono-atual="${x(S??"")}"
              aria-label="Dono de ${x(E.name||"Token")}">
              <option value="" ${S?"":"selected"}>Mestre</option>
              ${S&&!u.has(S)?`<option value="${x(S)}" selected>Jogador (fora da sala)</option>`:""}
              ${i.filter(Q=>Q.role!=="GM").map(Q=>`<option value="${x(Q.id)}" ${S===Q.id?"selected":""}>${x(Q.name)}</option>`).join("")}
            </select>
          </label>`;return`<div class="bastidor-linha">
        <button class="bastidor-abrir" data-bastidor-token="${E.id}">
        ${Fo(E,E.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${x(E.name||"Token")}</span>
          <span class="sub">${g?`${g.tipo==="jogador"?"Jogador":`Ameaça · ${ea[g.categoria??"comum"]}`} · N ${g.nivel}`:"Sem ficha"}
          ${k?` · ${uo(k.grupo)}`:""}
          ${o.papel==="GM"?"":S?` · dono: ${x(u.get(S)??"jogador")}`:" · dono: mestre"}
          ${E.visible?"":" · oculto"}</span>
          ${C?`<span class="sub">PV ${C.pv}/${C.pvMax} · PM ${C.pm}/${C.pmMax} · PA ${C.pa}/${C.paMax} · PR ${C.par}/${C.parMax}</span>`:""}
        </span>
        </button>
        ${g?"":`<button class="controle principal"
          data-bastidor-criar="${E.id}">Criar ficha</button>`}
        ${H}
      </div>`}).join(""),p=`<div class="bastidores">${m}
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      maxlength="${V}"
      value="${x(wa)}" autocomplete="off" />
    <p class="ficha-dica">${o.papel==="GM"?`${r.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${b||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(p===F)return;F=p;const f=document.activeElement,d=n.querySelector("#lista-bastidores");if(f&&n.contains(f)&&f.id==="busca-bastidores"&&d){d.innerHTML=b||'<p class="vazio grande">Nenhum token acessível.</p>',ja(n,t,o,i,s);return}const M=n.scrollTop;n.innerHTML=p,n.scrollTop=M,(h=n.querySelector("#busca-bastidores"))==null||h.addEventListener("input",E=>{wa=E.target.value,F="",D()}),ja(n,t,o,i,s)}function ja(t,o,a,i,s){t.querySelectorAll("[data-bastidor-subguia]").forEach(m=>m.addEventListener("click",()=>{va=m.dataset.bastidorSubguia,L="",q()}));const n=m=>{j=m,$=null,I=null,N="",z="ficha",it(),Ra=0,y()};t.querySelectorAll("[data-bastidor-token]").forEach(m=>m.addEventListener("click",()=>n(m.dataset.bastidorToken))),t.querySelectorAll("[data-bastidor-criar]").forEach(m=>m.addEventListener("click",()=>n(m.dataset.bastidorCriar))),va==="biblioteca"&&le(t,o,a,s),a.papel==="GM"&&t.querySelectorAll("[data-bastidor-dono]").forEach(m=>m.addEventListener("change",async()=>{const r=m.dataset.bastidorDono,u=m.value||null;if(!(u===null||u===m.dataset.donoAtual||i.some(p=>p.id===u&&p.role!=="GM"))){D();return}await Ct(r,p=>({...p,donoId:u}),a).catch(()=>!1),F="",D()}))}function le(t,o,a,i){var m;const s=(r,u)=>t.querySelectorAll(r).forEach(b=>b.addEventListener("click",()=>u(b)));(m=t.querySelector("#busca-biblioteca"))==null||m.addEventListener("input",r=>{Ua=r.target.value,q()}),s("[data-bib-filtro]",r=>{Ja=r.dataset.bibFiltro,q()}),s("[data-bib-salvar-selecionado]",()=>{const r=(i==null?void 0:i.length)===1?o.get(i[0]):void 0;if(!r||!ga(o,a).some(p=>p.id===r.id))return;const u=oe(r,a);if(!u)return;O().find(p=>Z(p,a)&&p.nome.trim().toLowerCase()===u.nome.trim().toLowerCase())?(X=u,L=""):(w=xa(O(),u),ta()&&(L=`“${u.nome}” guardada na biblioteca.`)),q()}),s("[data-bib-salvar-substituir]",()=>{const r=X;if(!r)return;const u=O().find(b=>Z(b,a)&&b.nome.trim().toLowerCase()===r.nome.trim().toLowerCase());w=xa(O(),r,u==null?void 0:u.id),X=null,ta()&&(L=`“${r.nome}” substituída na biblioteca.`),q()}),s("[data-bib-salvar-copia]",()=>{const r=X;r&&(w=xa(O(),r),X=null,ta()&&(L=`Nova cópia de “${r.nome}” guardada.`),q())}),s("[data-bib-salvar-cancelar]",()=>{X=null,q()}),s("[data-bib-invocar]",async r=>{const u=O().find(p=>p.id===r.dataset.bibInvocar);if(!u)return;const b=jo(u,[...o.values()].map(p=>p.name||""),a);if(!b){L="Você só invoca as suas fichas de Jogador.",q();return}try{const[p,f]=await Promise.all([T.viewport.getWidth(),T.viewport.getHeight()]),d=await T.viewport.inverseTransformPoint({x:p/2,y:f/2}),M=ft(u,b.nome,b.ficha,b.recursos,b.visivel,d);await T.scene.items.addItems([M]),await T.player.select([M.id],!0).catch(()=>{}),L=b.visivel?`“${b.nome}” invocada no centro da vista, como salvou.`:`“${b.nome}” invocada invisível, como salvou.`}catch{L="Não deu para invocar nesta cena."}q()}),s("[data-bib-editar-abrir]",r=>{oa=r.dataset.bibEditarAbrir,na=null,q()}),s("[data-bib-editar-cancelar]",()=>{oa=null,q()}),s("[data-bib-editar-salvar]",r=>{const u=O().find(d=>d.id===r.dataset.bibEditarSalvar);if(!u||!Z(u,a))return;const b=d=>{var M;return((M=t.querySelector(`[data-bib-editar="${d}"]`))==null?void 0:M.value)??""},p=(d,M)=>{const h=Number(b(d));return Number.isFinite(h)?h:M},f=ka({...u,nome:b("nome").trim()||u.nome,ficha:{...u.ficha,nivel:p("nivel",u.ficha.nivel),xp:p("xp",u.ficha.xp),exaustao:p("exaustao",u.ficha.exaustao),ancestralidade:b("ancestralidade"),origem:b("origem"),profissao:b("profissao"),atributos:Object.fromEntries(Y.map(d=>[d,p(`atributo-${d}`,u.ficha.atributos[d])]))},recursos:{...u.recursos,pv:p("pv",u.recursos.pv),pvMax:p("pvMax",u.recursos.pvMax),pm:p("pm",u.recursos.pm),pmMax:p("pmMax",u.recursos.pmMax),pa:p("pa",u.recursos.pa),paMax:p("paMax",u.recursos.paMax),par:p("par",u.recursos.par),parMax:p("parMax",u.recursos.parMax),donoId:u.ficha.tipo==="ameaca"?null:a.papel==="PLAYER"?a.id:u.recursos.donoId}});f&&(w=xa(O(),f,u.id),oa=null,ta()&&(L=`“${f.nome}” atualizada na biblioteca.`),q())}),s("[data-bib-apagar]",r=>{na=r.dataset.bibApagar,q()}),s("[data-bib-apagar-cancelar]",()=>{na=null,q()}),s("[data-bib-apagar-confirmar]",r=>{const u=O().find(b=>b.id===r.dataset.bibApagarConfirmar);!u||!Z(u,a)||(w=O().filter(b=>b.id!==u.id),na=null,oa===u.id&&(oa=null),ta()&&(L=`“${u.nome}” apagada da biblioteca.`),q())});const n=t.querySelector("#bib-arquivos");s("[data-bib-importar]",()=>n==null?void 0:n.click()),n==null||n.addEventListener("change",async()=>{const r=[...n.files??[]];if(!r.length)return;let u=0,b=0,p=0;for(const f of r){if(f.size>20*1024*1024){p+=1;continue}const d=qt(await f.text()),M=d.filter(E=>Z(E,a));p+=d.length-M.length;const h=dt(O(),M);w=h.entradas,u+=h.adicionadas,b+=h.repetidas}ta()&&(L=`Importação: ${u} ficha(s) nova(s)`+(b?`, ${b} repetida(s)`:"")+(p?`, ${p} recusada(s)`:"")+"."),q()}),s("[data-bib-exportar]",()=>{const r=_a(O(),a,"","tudo"),u=new Blob([Tt(r)],{type:"application/json"}),b=URL.createObjectURL(u),p=document.createElement("a");p.href=b,p.download="degraus-de-dados-biblioteca.json",p.click(),setTimeout(()=>URL.revokeObjectURL(b),1e3),L=`Arquivo exportado com ${r.length} ficha(s).`,q()}),s("[data-bib-owlbear-guardar]",async()=>{const r=_a(O(),a,"","tudo");if(!r.length){L="Biblioteca vazia: nada para guardar no Owlbear.",q();return}try{const u=r.map((b,p)=>ft(b,b.nome,b.ficha,b.recursos,!0,{x:p%5*300,y:Math.floor(p/5)*300}));await T.assets.uploadScenes([{name:"Biblioteca Degraus",grid:{dpi:150,style:{lineType:"SOLID",lineOpacity:.4,lineColor:"LIGHT",lineWidth:1},type:"SQUARE",measurement:"CHEBYSHEV",scale:"5ft"},fog:{filled:!1,style:{color:"#000"}},items:u}]),L=`Biblioteca guardada no Owlbear (${r.length} ficha(s)). Guardar de novo gera cena nova: apague a antiga no drive.`}catch{L="Não deu para guardar no Owlbear."}q()}),s("[data-bib-owlbear-carregar]",async()=>{try{const r=await T.assets.downloadScenes(!1,"Biblioteca Degraus");if(!r.length)L="Nenhuma cena escolhida.";else{const b=r[0].items.map(ee).filter(f=>!!f).filter(f=>Z(f,a)),p=dt(O(),b);w=p.entradas,ta()&&(L=`Do Owlbear: ${p.adicionadas} ficha(s) nova(s), ${p.repetidas} repetida(s).`)}}catch{L="Não deu para carregar do Owlbear."}q()})}function Qa(t,o,a,i){var b;const s=ua("dados");if(t&&o){const p=ga(t,o).filter(h=>G(h)),f=Kt(a,p.map(h=>h.id)),d=f?t.get(f):void 0,M=d?G(d):null;if(Xa=d&&M?{id:d.id,nome:d.name||"Token"}:null,d&&M){const h=la(d),E={pa:(h==null?void 0:h.pa)??0,par:(h==null?void 0:h.par)??0},g=i?po(i,d.id,E):E.par>0?"par":E.pa>0?"pa":null,C={nome:d.name||"Token",valores:M.atributos,riquezasFicha:new Map(Object.entries(M.riquezas).filter(([,S])=>S!=="—").map(([S,H])=>[Number(S),Number(H.slice(1))])),custo:g?{recurso:g==="par"?"PR":"PA",saldo:E[g]}:null,soMestre:!d.visible||M.tipo==="ameaca"},k=JSON.stringify([d.id,C.nome,C.valores,[...C.riquezasFicha],C.custo,C.soMestre]);if(J&&Pa===d.id){k!==ba&&(ba=k,J.atualizar(C));return}Pa=d.id,ba=k,ca=`menu-dados:${d.id}`,s.innerHTML="",J=ho(s,{tokenId:d.id,atributoDefinido:null,livre:!1,travado:!1,tipoInicial:"teste",areaInicial:"",danoModoInicial:null,macroContexto:"",categoriaRiquezaInicial:2,dadoRiquezaInicial:0,modificadorInicial:K,mostrarModificador:!0,selecaoInicial:U,confirmacaoRiqueza:null,confirmarRiquezaExterna:!0,envolverPopup:!1,...C},{onCancelar:()=>J==null?void 0:J.reiniciar(),onFechar:()=>{},onMudou:S=>{U=S.selecao,K=S.modificador,Ea()}}),J.desenhar();return}}if(Xa)return;J=null,Pa=null,ba="";const n=ct(U)===0,r=`<div class="guia-dados">
    <span class="seletor-dica">Rolagem avulsa — selecione um token com ficha para Teste/Dano/Riqueza</span>
    <span class="seletor-dados">${St.map(p=>{const f=U[p]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${p}"
          data-dado-guia="${p}"
          style="background:${Eo[p]}"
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
      <strong>${Po(U,K)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${n?"disabled":""}>🎲 Rolar</button>
  </div>`;if(r===ca)return;ca=r,s.innerHTML=r;const u=(p,f)=>{U=Co(U,p,f),Qa(),Ea()};s.querySelectorAll("[data-dado-guia]").forEach(p=>{const f=Number(p.dataset.dadoGuia);p.addEventListener("click",()=>u(f,1)),p.addEventListener("contextmenu",d=>{d.preventDefault(),u(f,-1)})}),s.querySelectorAll("[data-dado-guia-tirar]").forEach(p=>p.addEventListener("click",()=>u(Number(p.dataset.dadoGuiaTirar),-1))),s.querySelectorAll("[data-modificador]").forEach(p=>p.addEventListener("click",()=>{K=yo(K,Number(p.dataset.modificador)),Qa(),Ea()})),(b=s.querySelector("[data-dados-rolar]"))==null||b.addEventListener("click",()=>{ct(U)!==0&&T.broadcast.sendMessage(ra,{tipo:"abrir-popup-rolagem",tokenId:"",nome:Nt(),atributo:null,atributos:{},tipoRolagem:"comum",selecao:Object.entries(U).filter(([,p])=>p>0).map(([p,f])=>`${p}:${f}`).join(","),modificador:K,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})})}async function de(){const t=++bt,o=[da,F,ca],[a,i,s,n,m]=await Promise.all([go(),Mt(),Ho(),T.player.getSelection(),Vo()]);if(t!==bt)return;const r=m.find(b=>b.id===s.id);r!=null&&r.name&&(ya=r.name),z==="ficha"&&ae(i,s,n,m),z==="bastidores"&&ce(i,s,a,m,n),z==="dados"&&Qa(i,s,n,a),(o[0]!==da||o[1]!==F||o[2]!==ca||z!==mt)&&(mt=z,Ea())}let Ba=0,Ga=null;async function ue(){var t,o;if(!(Pt(!1,(t=document.activeElement)==null?void 0:t.tagName)&&((o=document.activeElement)!=null&&o.classList.contains("mini-valor"))))try{await Promise.race([To("desenhos-painel",de),new Promise((a,i)=>setTimeout(()=>i(new Error("leitura demorou")),3e3))]),Ba=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),Ba<10&&Ga===null&&(Ba+=1,Ga=setTimeout(()=>{Ga=null,D()},600))}}const pe=Xt(ue,50);function D(t=!0){var o,a;Pt(!1,(o=document.activeElement)==null?void 0:o.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))||pe(t)}let vt=!1;T.onReady(()=>{if(vt)return;vt=!0,So();let t="";T.scene.onMetadataChange(s=>{const n=_t(s,jt,{incluirHistorico:!1});n!==t&&(t=n,D(!1))});let o="";T.scene.items.onChange(s=>{Io("eventos-itens");const n=Lo("impressao-itens",()=>ut.impressao(s,Bt,{tokenFichaId:z==="ficha"?j:null}));n!==o&&(o=n,D(!1))});let a="";T.player.onChange(s=>{fa={id:s.id,papel:s.role};const n=Ut(s);n!==a&&(a=n,D(!1))});let i="";T.party.onChange(s=>{Ma=s.map(m=>({id:m.id,name:m.name,role:m.role}));const n=Jt(s);n!==i&&(i=n,D(!1))}),T.scene.onReadyChange(s=>{s&&(ut.limpar(),$=null,I=null,N="",L="",oa=null,na=null,X=null,da="",F="",ca="",Xa=null,J=null,Pa=null,ba="",D())}),D()});
