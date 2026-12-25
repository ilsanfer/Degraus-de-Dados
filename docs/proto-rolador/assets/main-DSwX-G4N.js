import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as L,b as wt,c as ot,d as ka,a as Ga,C as zt}from"./constantes-LetfE10x.js";import{e as Ot,h as st,c as jt,a as Vt,j as Gt,k as Ht,l as Ft,d as Bt,b as _t,t as Ut,s as Jt,n as Yt}from"./contadores-Fx8oZPiS.js";import{h as bt,P as $t,p as ft,i as ht,f as gt,j as Et,k as Pt}from"./recursos-CCoIC-Ac.js";import{j as it,p as ia,a as na,q as At,s as Xt,r as Kt,t as Qt,u as Wt,v as Zt,w as ae,x as te,R as nt,y as ee,o as yt,z as oe,A as se,B as ie,C as ne,d as re}from"./iniciativa-DwlluSUR.js";import{l as Ha,i as ra,d as U,p as ce,v as le,q as ca,a as wa,r as xa,c as de,j as kt,k as ue,m as ua,o as za,R as Ea,A as qa,s as xt,u as pe,w as qt,O as at,P as tt,K as rt,x as Fa,y as me,z as ve,B as be,C as ct,D as lt,E as Ct,F as $e,G as fe,H as he,e as Ba,I as ge,b as _a,J as Ee,L as Pe,M as Ae}from"./combate-BMGykD35.js";import{C as ye,a as St,b as ke,c as xe,p as qe,d as Ce,s as Se,e as Me,r as Ne,f as Le,h as Te,E as Re}from"./rolador-CwKjEgKT.js";const G=document.getElementById("app"),dt=Bt();document.body.classList.add("painel-iniciativa");const Ca=new URLSearchParams(location.search);let z=["ficha","iniciativa","bastidores","dados"].includes(Ca.get("guia"))?Ca.get("guia"):"iniciativa",F=Ca.get("token")||null,Pa=Ca.get("opcoes")==="1",w=Ca.get("colapsado")==="1";const Ie=!1;G.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="iniciativa">Iniciativa</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-iniciativa" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const ta=e=>document.getElementById(`guia-${e}`);function et(){G.querySelectorAll("[data-guia]").forEach(e=>{const a=e.dataset.guia===z;e.classList.toggle("ativa",a),e.setAttribute("aria-selected",String(a))}),["ficha","iniciativa","bastidores","dados"].forEach(e=>{ta(e).hidden=e!==z})}G.querySelectorAll("[data-guia]").forEach(e=>e.addEventListener("click",()=>{z!==e.dataset.guia&&(z=e.dataset.guia,et(),ma=0,C())}));et();let Ua="aliados",ma=0,ut=null;function va(e=!1){requestAnimationFrame(()=>{const a=document.querySelector(".painel-shell");if(!a)return;const i=ta(z),o=i.querySelector(".painel"),n=i.querySelector(".lista-combate"),p=[a,i,o,n].map(u=>u?{height:u.style.height,flex:u.style.flex,overflowY:u.style.overflowY}:null),d=i.scrollTop,l=(n==null?void 0:n.scrollTop)??0;a.style.height="auto",i.style.height="auto",i.style.flex="0 0 auto",i.style.overflowY="visible",o&&(o.style.height="auto"),n&&(n.style.flex="0 0 auto",n.style.overflowY="visible");const f=Math.ceil(a.offsetHeight)+12;[a,i,o,n].forEach((u,P)=>{const y=p[P];u&&y&&(u.style.height=y.height,u.style.flex=y.flex,u.style.overflowY=y.overflowY)}),i.scrollTop=d,n&&(n.scrollTop=l),e&&n&&(n.scrollTop=n.scrollHeight),!(Math.abs(f-ma)<=2)&&(ma=f,L.broadcast.sendMessage(ka,{tipo:"painel-altura",altura:f,guia:z,token:F,colapsado:w,opcoes:Pa,log:Ie},{destination:"LOCAL"}).catch(()=>{}))})}let D="",pt=0,Q="";function De(e){Q=Yt(Q,Pa),ma=0,va(e)}let da=!1,Ja=-1,Ya=null;async function mt(e){if(!Kt(e.revisao,Ja))return;Ja=Math.max(Ja,e.revisao);const a=Qt(e);a!==Ya&&(Ya=a,await L.action.setBadgeText(a).catch(()=>{Ya=null}))}function h(e){return e.replace(/[&<>\"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a])}function Mt(e,a){var o;const i=e&&e.type==="IMAGE"?(o=e.image)==null?void 0:o.url:void 0;return i?`<img class="retrato" src="${h(i)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${h((a||"?").slice(0,1).toUpperCase())}</span>`}function we(e,a,i){const o=i?"":"disabled",n=(d,l,f,u)=>`
    <span class="mini-recurso" title="${u} ${l}/${f}">
      <span class="mini-rotulo">${u}</span>
      <button class="mini-passo" data-recurso-passo="${e}:${d}:-1" ${o}
        aria-label="tirar 1 de ${u}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${d}"
        style="width:${Math.round(gt(l,f)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${e}:${d}"
          value="${l}/${f}" ${o} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${u} ${l} de ${f}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${e}:${d}:1" ${o}
        aria-label="somar 1 de ${u}">+</button>
    </span>`,p=(d,l,f,u)=>`<span class="mini-pips" title="${u} ${l}/${f}">
      <span class="mini-rotulo">${u}</span>${Array.from({length:Math.min(f,6)},(P,y)=>`<button class="mini-pip ${d} ${y<l?"aceso":""}"
          data-recurso-pip="${e}:${d}:${y}" ${o}
          aria-label="${u} ${y+1} de ${f}${y<l?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${n("pv",a.pv,a.pvMax,"PV")}${n("pm",a.pm,a.pmMax,"PM")}
    <span class="linha-pips">${p("pa",a.pa,a.paMax,"PA")}${p("par",a.par,a.parMax,"PAr")}</span>
  </span>`}let fa="jogo",j="",Xa="",ze=0,aa=Se(),la=0,Aa="",H=!1,Oa="",Ra=null,ha=null,ga=null;async function Oe(){return ha||(ha=(await L.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role})),ha)}async function je(){return ga||(ga=await ca(),ga)}function Wa(){return Ra||(L.player.getName().then(e=>{e&&(Ra=e)}).catch(()=>{}),"Jogador")}let Ia=null,Sa="",ya="",Za=!1,Ta=null,$=null;const Ve=e=>({tokenId:e,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",origem:at[0],origemCustom:"",profissao:tt[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let q=null;const pa=(e,a)=>e==="Personalizada…"?a.trim():e,Nt=e=>["ancestralidade","origem","profissao"].every(a=>pa(e[a],e[`${a}Custom`])!=="");function Lt(e,a){return[...e.values()].filter(i=>i.layer==="CHARACTER").filter(i=>za(i,U(i),a)).sort((i,o)=>(i.name||"").localeCompare(o.name||"","pt-BR"))}function Ge(e,a){var o;const i=e.type==="IMAGE"?(o=e.image)==null?void 0:o.url:void 0;return i?`<img class="ficha-token" src="${h(i)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${h(a.slice(0,1).toUpperCase())}</span>`}function Da(e,a,i,o,n){return`<label class="ficha-rotulo">${a}</label>
  <select class="ficha-campo" data-identidade="${e}">
    ${[...i,"Personalizada…"].map(p=>`<option ${p===o?"selected":""}>${h(p)}</option>`).join("")}
  </select>
  ${o==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${e}"
        placeholder="Escreva a sua opção" value="${h(n)}" />`:""}`}function He(e){(!$||$.tokenId!==e.id)&&($=Ve(e.id));const a=$,i=a.tipo==="ameaca"&&a.nivel>1?5:4,o=`<div class="criacao-passos">${Array.from({length:i},(u,P)=>`<i class="${P<a.passo?"on":""}"></i>`).join("")}</div>`;let n="";if(a.passo===1)n=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${h(e.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      <button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>
    </div>
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(u=>`<button data-criacao-categoria="${u}"
        class="${a.categoria===u?"sel":""}">${Ea[u]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)n=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${Da("ancestralidade","Ancestralidade",qt,a.ancestralidade,a.ancestralidadeCustom)}
    ${Da("origem","Origem",at,a.origem,a.origemCustom)}
    ${Da("profissao","Profissão",tt,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${rt.map((u,P)=>`<option value="${P}" ${a.kit===P?"selected":""}>${h(u.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const u=pa(a.ancestralidade,a.ancestralidadeCustom),P=me[u],y=2-Fa(a.atributos);n=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${P?`; ${P} é o restrito de ${h(u)} e não recebe o ponto de ancestralidade`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${y}</strong></p>
    <div class="ficha-atributos">${qa.map(m=>`
      <div class="ficha-atributo"><span>${m}${m===P?" · restrito":""}</span>
      <b>${a.atributos[m]>0?"+":""}${a.atributos[m]}</b>
      <small>CD ${xt(a.atributos[m])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${m}" ${ve(a.atributos,m)?"":"disabled"}>−</button>
        <button data-atributo-mais="${m}" ${be(a.atributos,m,u)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&i===5){const P=ct(a)-a.pontosPv-a.pontosPm,y=lt(a.nivel),m=Fa(a.atributosPares);n=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${Ea[a.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${P} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${P<=0?"disabled":""}>PV + (${a.pontosPv})</button>
        <button data-evolucao-pm ${P<=0?"disabled":""}>PM + (${a.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
        <button data-evolucao-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${y-m} restantes</span></div>
      <div class="escolha-4">${qa.map(A=>{const x=a.atributos[A]+a.atributosPares[A];return`<button data-evolucao-atributo="${A}"
          ${m>=y||x>=4?"disabled":""}>${A} + (${x>0?"+":""}${x})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const u=Rt(a),P=Ct(u,Tt(a),null);n=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${Ea[a.categoria]}`}
    · ${h(u.ancestralidade)} · ${h(u.origem)} · ${h(u.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${P.pvMax}</b></div>
      <div>PM<b>${P.pmMax}</b></div><div>PA<b>${P.paMax}</b></div>
      <div>PAr<b>${P.parMax}</b></div>
    </div>
    <p class="ficha-dica">${$e(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${h(rt[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const p=Nt(a),d=fe(a.atributos,pa(a.ancestralidade,a.ancestralidadeCustom)),l=i<5||a.pontosPv+a.pontosPm===ct(a)&&Fa(a.atributosPares)===lt(a.nivel),f=a.passo===1?!0:a.passo===2?p:a.passo===3?d:l;return`${o}${n}
  ${j?`<div class="mensagem">${h(j)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<i?`<button class="controle principal" data-criacao-avancar ${f?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${f?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Tt(e){return{pv:e.atributosPares.FOR+e.atributosPares.DES,pm:e.atributosPares.INT+e.atributosPares.VON}}function Rt(e){const a={...e.atributos};for(const i of qa)a[i]+=e.atributosPares[i];return{tipo:e.tipo,categoria:e.tipo==="ameaca"?e.categoria:null,nivel:e.tipo==="jogador"?1:e.nivel,ancestralidade:pa(e.ancestralidade,e.ancestralidadeCustom),origem:pa(e.origem,e.origemCustom),profissao:pa(e.profissao,e.profissaoCustom),atributos:a,pontosPv:e.pontosPv,pontosPm:e.pontosPm,kit:e.tipo==="jogador"?e.kit:null}}function Fe(e,a,i){const o=i?"":"disabled",n=(d,l,f,u)=>`
    <span class="mini-recurso" title="${u} ${l}/${f}">
      <span class="mini-rotulo">${u}</span>
      <button class="mini-passo" data-ficha-passo="${e}:${d}:-1" ${o}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${d}"
        style="width:${Math.round(gt(l,f)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${e}:${d}"
          value="${l}/${f}" ${o} autocomplete="off" spellcheck="false"
          aria-label="${u} ${l} de ${f}" /></span>
      <button class="mini-passo" data-ficha-passo="${e}:${d}:1" ${o}>+</button>
    </span>`,p=(d,l,f,u)=>`<span class="mini-pips" title="${u} ${l}/${f}">
      <span class="mini-rotulo">${u}</span>${f===0?`<span class="ficha-dica">sem ${u}</span>`:Array.from({length:Math.min(f,6)},(P,y)=>`<button class="mini-pip ${d} ${y<l?"aceso":""}"
            data-ficha-pip="${e}:${d}:${y}" ${o}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${n("pv",a.pv,a.pvMax,"PV")}${n("pm",a.pm,a.pmMax,"PM")}
    <span class="linha-pips">${p("pa",a.pa,a.paMax,"PA")}${p("par",a.par,a.parMax,"PAr")}</span>
  </div>`}function Be(e,a){const i=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${i} aria-label="Acrescentar talento">+</button></div>`+e.talentos.map((o,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${n}" value="${h(o.nome)}"
        placeholder="Nome do talento" ${i} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${n}"
          ${o.nome.trim()||o.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${n}" ${n===0||!a?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${n}" ${n===e.talentos.length-1||!a?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${n}" ${i} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${n}"
      placeholder="Texto editável do talento" ${i}>${h(o.texto)}</textarea>
  </div>`).join("")}function _e(e,a){const i=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${i} aria-label="Acrescentar equipamento">+</button></div>`+e.equipamentos.map((o,n)=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${n}" value="${h(o.nome)}" ${i} />
    <button class="iconbtn" data-equip-excluir="${n}" ${i} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${n}"
    placeholder="Descrição do equipamento" ${i}>${h(o.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+Pe.map(({categoria:o,condicao:n})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${o}</b><small>${n}</small></div>
    <select data-riqueza="${o}" ${i}>${Ae.map(p=>`<option ${e.riquezas[o]===p?"selected":""}>${p}</option>`).join("")}
    </select>${e.riquezas[o]!=="—"?`
    <button class="iconbtn" data-riqueza-rolar="${o}" ${i}
      title="Rolar Riqueza ${o} (${e.riquezas[o]}) no popup"
      aria-label="Rolar Riqueza ${o}">🎲</button>`:""}</div>`).join("")}function Ue(e,a){const i=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${i} aria-label="Acrescentar nota">+</button></div>`+(e.notas.length?e.notas.map((o,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${n}" value="${h(o.titulo)}"
        placeholder="Título da nota" ${i} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${n}" ${n===0||!a?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${n}" ${n===e.notas.length-1||!a?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${n}" ${i} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${n}"
      placeholder="Texto da nota" ${i}>${h(o.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function Je(e,a){(!q||q.tokenId!==e.id)&&(q={tokenId:e.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const i=q,o=a.nivel+1,n=he(a),p=2-i.pontosPv-i.pontosPm,d=p===0&&(!n||i.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${o}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${a.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${p} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${p<=0?"disabled":""}>PV + (${i.pontosPv})</button>
      <button data-subida-pm ${p<=0?"disabled":""}>PM + (${i.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${i.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${i.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${n?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${qa.map(l=>`<button data-subida-atributo="${l}" class="${i.atributo===l?"sel":""}"
        ${a.atributos[l]>=4?"disabled":""}>${l} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      value="${h(i.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      placeholder="Texto editável">${h(i.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${d?"":"disabled"}>Aplicar N ${o}</button></div>
  </div>`}function Ye(e,a,i,o=[]){const n=ta("ficha"),p=document.activeElement;if(!Za&&p&&n.contains(p)&&["INPUT","TEXTAREA","SELECT"].includes(p.tagName))return;Za=!1;const d=Lt(e,a);F=ue(F,i,d.map(m=>m.id));const l=F?e.get(F):void 0,f=d.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${d.map(m=>`<option value="${m.id}"
        ${m.id===F?"selected":""}>${h(m.name||"Token")}</option>`).join("")}
    </select>`:"";let u;if(!l)u=`<p class="vazio grande">Nenhum token acessível na cena.
      ${a.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const m=ua(l);if(!m)u=He(l);else{const A=xa(l)??{...$t},x=ft(A,a)||za(l,A.donoId,a),I=fa==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${m.exaustao}</span></div></div>
          ${Be(m,x)}`:fa==="personagem"?(a.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${A.donoId?"":"selected"}>Mestre</option>
            ${o.filter(g=>g.role!=="GM").map(g=>`<option value="${g.id}" ${A.donoId===g.id?"selected":""}>${h(g.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(g=>{const O=g==="ancestralidade"?qt:g==="origem"?at:tt,J=m[g],X=Ia===g||!O.includes(J),t=g==="ancestralidade"?"Ancestralidade":g==="origem"?"Origem":"Profissão";return Da(`ficha-${g}`,t,O,X?"Personalizada…":J,X?J:"")+`<textarea class="ficha-campo rp" data-rp="${g}"
              placeholder="RP — como ${t.toLowerCase()} aparece no personagem"
              ${x?"":"disabled"}>${h(m.rp[g])}</textarea>`}).join(""):fa==="itens"?_e(m,x):Ue(m,x);u=`
      <div class="ficha-cabecalho">
        ${Ge(l,l.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${h(l.name||"")}"
            ${x?"":"disabled"} aria-label="Nome" />
          <span class="sub">${h(m.ancestralidade)} · ${h(m.origem)} · ${h(m.profissao)}</span>
          <span class="sub">${m.tipo==="jogador"?"Jogador":`Ameaça · ${Ea[m.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${m.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${x?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${m.xp}/10</span>
            <button data-xp-mais ${x?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${Fe(l.id,A,x)}
      <div class="ficha-atributos">${qa.map(g=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${g}" ${x?"":"disabled"}
          title="Rolar ${g} (abre o popup de rolagem, padrão ${ye})"
          aria-label="Rolar ${g} ${m.atributos[g]>0?"+":""}${m.atributos[g]} ">
        <span>${g} 🎲</span>
        <b>${m.atributos[g]>0?"+":""}${m.atributos[g]}</b>
        <small>CD ${xt(m.atributos[g])}</small></button>`).join("")}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${m.exaustao>0?`−${m.exaustao} degrau${m.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${x?"":"disabled"}>−</button>
          <b>${m.exaustao}</b>
          <button data-exaustao-mais ${x?"":"disabled"}>+</button>
        </span></div>
      ${pe(m)&&x?Je(l,m):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([g,O])=>`<button data-subguia="${g}" class="${fa===g?"on":""}">${O}</button>`).join("")}
      </div>
      ${I}`}}const P=`<div class="ficha">${f}${u}
    ${j&&l&&ua(l)?`<div class="mensagem">${h(j)}</div>`:""}</div>`;if(P===Sa)return;Sa=P;const y=n.scrollTop;n.innerHTML=P,n.scrollTop=y,Xe(e,a)}function k(e=!1){Sa="",e&&(Za=!0),C()}function Xe(e,a){var A,x,I,g,O,J,X;const i=ta("ficha"),o=(t,s)=>i.querySelectorAll(t).forEach(r=>r.addEventListener("click",()=>s(r))),n=F?e.get(F):void 0;if((A=i.querySelector("#ficha-token"))==null||A.addEventListener("change",t=>{F=t.target.value,$=null,q=null,j="",k(!0)}),!n)return;const p=n.id,d=n,l=async(t,s="Só o dono do token ou o mestre edita esta ficha.")=>{j=await Ba(p,(v,S)=>v?t(v,S):null,a).catch(()=>!1)?"":s,k()},f=async t=>{j=await kt(p,t,a).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",k()};o("[data-criacao-tipo]",t=>{$&&($.tipo=t.dataset.criacaoTipo,$.tipo==="jogador"&&($.nivel=1),k())}),o("[data-criacao-categoria]",t=>{$&&($.categoria=t.dataset.criacaoCategoria),k()}),(x=i.querySelector("#criacao-nivel"))==null||x.addEventListener("change",t=>{$&&($.nivel=Math.max(1,Math.min(12,Math.round(Number(t.target.value))||1))),k()}),i.querySelectorAll("[data-identidade]").forEach(t=>t.addEventListener("change",()=>{const s=t.dataset.identidade;if(s.startsWith("ficha-")){const r=s.slice(6);t.value!=="Personalizada…"?(Ia=null,l(v=>({ficha:{...v,[r]:t.value}}))):(Ia=r,Ta=s,k(!0));return}$&&($[s]=t.value,t.value==="Personalizada…"&&(Ta=s),k(!0))})),i.querySelectorAll("[data-identidade-custom]").forEach(t=>{Ta===t.dataset.identidadeCustom&&(Ta=null,t.focus(),t.select()),t.addEventListener("input",()=>{const s=t.dataset.identidadeCustom;if(s.startsWith("ficha-")||!$)return;$[`${s}Custom`]=t.value;const r=i.querySelector("[data-criacao-avancar]");r&&(r.disabled=!Nt($))}),t.addEventListener("change",()=>{const s=t.dataset.identidadeCustom;if(s.startsWith("ficha-")){const r=s.slice(6);t.value.trim()&&(Ia=null,l(v=>({ficha:{...v,[r]:t.value.trim()}})));return}$&&($[`${s}Custom`]=t.value)})}),(I=i.querySelector("#criacao-kit"))==null||I.addEventListener("change",t=>{$&&($.kit=Number(t.target.value))}),o("[data-atributo-mais]",t=>{$&&($.atributos[t.dataset.atributoMais]+=1),k()}),o("[data-atributo-menos]",t=>{$&&($.atributos[t.dataset.atributoMenos]-=1),k()}),o("[data-evolucao-pv]",()=>{$&&($.pontosPv+=1),k()}),o("[data-evolucao-pm]",()=>{$&&($.pontosPm+=1),k()}),o("[data-evolucao-pv-menos]",()=>{$&&($.pontosPv-=1),k()}),o("[data-evolucao-pm-menos]",()=>{$&&($.pontosPm-=1),k()}),o("[data-evolucao-atributo]",t=>{$&&($.atributosPares[t.dataset.evolucaoAtributo]+=1),k()}),o("[data-evolucao-refazer]",()=>{$&&($.pontosPv=0,$.pontosPm=0,$.atributosPares={FOR:0,DES:0,INT:0,VON:0}),k()}),o("[data-criacao-voltar]",()=>{$&&($.passo-=1),k()}),o("[data-criacao-avancar]",()=>{$&&($.passo+=1),j="",k()}),o("[data-criacao-criar]",async()=>{if(!$)return;const t=$,s=Rt(t),r=await Ba(p,(v,S)=>{if(v)return null;const T=S.donoId??(a.papel==="PLAYER"?a.id:null);return{ficha:ge(s),recursos:Ct(s,Tt(t),T)}},a).catch(()=>!1);j=r?"":"Não deu para criar: a ficha já existe ou sem permissão.",r&&($=null),k()}),o("[data-subguia]",t=>{fa=t.dataset.subguia,k()}),(g=i.querySelector("#ficha-dono"))==null||g.addEventListener("change",t=>{const s=t.target.value||null;l((r,v)=>({ficha:r,recursos:{...v,donoId:s}}))}),(O=i.querySelector("#ficha-nome"))==null||O.addEventListener("change",t=>{const s=t.target.value;l(r=>({ficha:r,nome:s}))}),o("[data-xp-mais]",()=>l(t=>({ficha:{...t,xp:t.xp+1}}))),o("[data-xp-menos]",()=>l(t=>({ficha:{...t,xp:Math.max(0,t.xp-1)}}))),o("[data-exaustao-mais]",()=>l(t=>({ficha:{...t,exaustao:t.exaustao+1}}))),o("[data-exaustao-menos]",()=>l(t=>({ficha:{...t,exaustao:Math.max(0,t.exaustao-1)}}))),o("[data-ficha-passo]",t=>{const[,s,r]=t.dataset.fichaPasso.split(":");f(v=>Et(v,s,Number(r)))}),o("[data-ficha-pip]",t=>{const[,s,r]=t.dataset.fichaPip.split(":");f(v=>Pt(v,s,Number(r)))}),i.querySelectorAll("[data-ficha-valor]").forEach(t=>{let s=!1;const r=()=>{if(s)return;s=!0;const[,v]=t.dataset.fichaValor.split(":"),S=t.value;t.blur(),f(T=>ht(T,v,S)??T)};t.addEventListener("keydown",v=>{v.key==="Enter"&&(v.preventDefault(),r()),v.key==="Escape"&&(s=!0,t.blur(),k())}),t.addEventListener("blur",r)}),o("[data-talento-mostrar]",async t=>{var $a,oa;const s=Number(t.dataset.talentoMostrar),v=(await ra()).get(p),S=ua(v),T=S==null?void 0:S.talentos[s];if(!v||!S||!T)return;if(!za(v,U(v),a)){j="Você não acessa esta ficha.",k();return}const B=($a=i.querySelector(`[data-talento-nome="${s}"]`))==null?void 0:$a.value,ea=(oa=i.querySelector(`[data-talento-texto="${s}"]`))==null?void 0:oa.value,ja=(B??T.nome).trim(),ba=ea??T.texto,Na=ja||"Talento";await L.broadcast.sendMessage(ka,{tipo:"talento-balao",tokenId:p,titulo:Na,texto:ba},{destination:"LOCAL"}).catch(()=>{});const K=!v.visible||S.tipo==="ameaca",Va=`${v.name||"Token"} mostrou o talento “${Na}”${ba.trim()?`: ${ba.trim()}`:""}`;await wa(M=>yt(M,Va,K)).catch(()=>null)});const u=t=>l(s=>({ficha:{...s,talentos:t([...s.talentos])}}));o("[data-talento-mais]",()=>u(t=>[...t,{id:_a("talento"),nome:"",texto:""}])),o("[data-talento-excluir]",t=>u(s=>s.filter((r,v)=>v!==Number(t.dataset.talentoExcluir)))),o("[data-talento-cima]",t=>u(s=>{const r=Number(t.dataset.talentoCima);return[s[r-1],s[r]]=[s[r],s[r-1]],s})),o("[data-talento-baixo]",t=>u(s=>{const r=Number(t.dataset.talentoBaixo);return[s[r+1],s[r]]=[s[r],s[r+1]],s}));const P=t=>{var S,T;const s=i.querySelector(`[data-talento-mostrar="${t}"]`);if(!s)return;const r=((S=i.querySelector(`[data-talento-nome="${t}"]`))==null?void 0:S.value)??"",v=((T=i.querySelector(`[data-talento-texto="${t}"]`))==null?void 0:T.value)??"";s.disabled=!(r.trim()||v.trim())};i.querySelectorAll("[data-talento-nome]").forEach(t=>{t.addEventListener("input",()=>P(Number(t.dataset.talentoNome))),t.addEventListener("change",()=>u(s=>{const r=Number(t.dataset.talentoNome);return s[r]={...s[r],nome:t.value},s}))}),i.querySelectorAll("[data-talento-texto]").forEach(t=>{t.addEventListener("input",()=>P(Number(t.dataset.talentoTexto))),t.addEventListener("change",()=>u(s=>{const r=Number(t.dataset.talentoTexto);return s[r]={...s[r],texto:t.value},s}))}),i.querySelectorAll("[data-rp]").forEach(t=>t.addEventListener("change",()=>l(s=>({ficha:{...s,rp:{...s.rp,[t.dataset.rp]:t.value}}})))),o("[data-equip-mais]",()=>l(t=>({ficha:{...t,equipamentos:[...t.equipamentos,{id:_a("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),o("[data-equip-excluir]",t=>l(s=>({ficha:{...s,equipamentos:s.equipamentos.filter((r,v)=>v!==Number(t.dataset.equipExcluir))}}))),i.querySelectorAll("[data-equip-nome]").forEach(t=>t.addEventListener("change",()=>l(s=>{const r=[...s.equipamentos],v=Number(t.dataset.equipNome);return r[v]={...r[v],nome:t.value},{ficha:{...s,equipamentos:r}}}))),i.querySelectorAll("[data-equip-descricao]").forEach(t=>t.addEventListener("change",()=>l(s=>{const r=[...s.equipamentos],v=Number(t.dataset.equipDescricao);return r[v]={...r[v],descricao:t.value},{ficha:{...s,equipamentos:r}}}))),i.querySelectorAll("[data-riqueza]").forEach(t=>t.addEventListener("change",()=>l(s=>({ficha:{...s,riquezas:{...s.riquezas,[Number(t.dataset.riqueza)]:t.value}}}))));const y=t=>l(s=>({ficha:{...s,notas:t([...s.notas])}}));o("[data-nota-mais]",()=>y(t=>[...t,{id:_a("nota"),titulo:"",texto:""}])),o("[data-nota-excluir]",t=>y(s=>s.filter((r,v)=>v!==Number(t.dataset.notaExcluir)))),o("[data-nota-cima]",t=>y(s=>{const r=Number(t.dataset.notaCima);return[s[r-1],s[r]]=[s[r],s[r-1]],s})),o("[data-nota-baixo]",t=>y(s=>{const r=Number(t.dataset.notaBaixo);return[s[r+1],s[r]]=[s[r],s[r+1]],s})),i.querySelectorAll("[data-nota-titulo]").forEach(t=>t.addEventListener("change",()=>y(s=>{const r=Number(t.dataset.notaTitulo);return s[r]={...s[r],titulo:t.value},s}))),i.querySelectorAll("[data-nota-texto]").forEach(t=>t.addEventListener("change",()=>y(s=>{const r=Number(t.dataset.notaTexto);return s[r]={...s[r],texto:t.value},s})));const m=(t,s={})=>{var v,S;const r=ua(d);if(r){if(!za(d,U(d),a)){j="Você não acessa esta ficha.",k(!0);return}Wa(),L.broadcast.sendMessage(ka,{tipo:"abrir-popup-rolagem",tokenId:p,nome:d.name||"Token",atributo:t,atributos:r.atributos,tipoRolagem:s.tipoRolagem??"teste",dadoRiqueza:s.dadoRiqueza??0,categoriaRiqueza:s.categoriaRiqueza??"",riquezas:Object.entries(r.riquezas).filter(([,T])=>T!=="—").map(([T,B])=>`${T}:${B.slice(1)}`).join(","),pa:((v=xa(d))==null?void 0:v.pa)??0,par:((S=xa(d))==null?void 0:S.par)??0,soMestre:!d.visible||r.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};o("[data-atributo-rolar]",t=>m(t.dataset.atributoRolar)),o("[data-riqueza-rolar]",t=>{const s=Number(t.dataset.riquezaRolar),r=ua(d),v=r==null?void 0:r.riquezas[s];m(null,{tipoRolagem:"riqueza",dadoRiqueza:v&&v!=="—"?Number(v.slice(1)):0,categoriaRiqueza:String(s)})}),o("[data-subida-pv]",()=>{q&&(q.pontosPv+=1),k()}),o("[data-subida-pm]",()=>{q&&(q.pontosPm+=1),k()}),o("[data-subida-pv-menos]",()=>{q&&(q.pontosPv-=1),k()}),o("[data-subida-pm-menos]",()=>{q&&(q.pontosPm-=1),k()}),o("[data-subida-atributo]",t=>{q&&(q.atributo=t.dataset.subidaAtributo),k()}),(J=i.querySelector("#subida-talento-nome"))==null||J.addEventListener("input",t=>{q&&(q.talentoNome=t.target.value)}),(X=i.querySelector("#subida-talento-texto"))==null||X.addEventListener("input",t=>{q&&(q.talentoTexto=t.target.value)}),o("[data-subida-depois]",()=>{q=null,k()}),o("[data-subida-aplicar]",async()=>{var r,v;if(!q)return;const t=q;t.talentoNome=((r=i.querySelector("#subida-talento-nome"))==null?void 0:r.value)??"",t.talentoTexto=((v=i.querySelector("#subida-talento-texto"))==null?void 0:v.value)??"";const s=await Ba(p,(S,T)=>S?Ee(S,T,t):null,a).catch(()=>!1);j=s?"":"Subida recusada: confira pontos e atributo.",s&&(q=null),k()})}function It(e,a,i,o){var m;const n=ta("bastidores"),p=Lt(e,a),d=new Map(o.map(A=>[A.id,A.name])),l=p.filter(A=>(A.name||"").toLowerCase().includes(Xa.trim().toLowerCase())).map(A=>{const x=ua(A),I=xa(A),g=At(i,A.id),O=U(A);return`<button class="bastidor-linha" data-bastidor-token="${A.id}">
        ${Mt(A,A.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${h(A.name||"Token")}</span>
          <span class="sub">${x?`${x.tipo==="jogador"?"Jogador":`Ameaça · ${Ea[x.categoria??"comum"]}`} · N ${x.nivel}`:"Sem ficha — clique para criar"}
          ${g?` · ${na(g.grupo)}`:""}
          ${O?` · dono: ${h(d.get(O)??"jogador")}`:" · dono: mestre"}
          ${A.visible?"":" · oculto"}</span>
          ${I?`<span class="sub">PV ${I.pv}/${I.pvMax} · PM ${I.pm}/${I.pmMax} · PA ${I.pa}/${I.paMax} · PAr ${I.par}/${I.parMax}</span>`:""}
        </span>
      </button>`}).join(""),f=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      value="${h(Xa)}" autocomplete="off" />
    <p class="ficha-dica">${a.papel==="GM"?`${p.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${l||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(f===ya)return;ya=f;const u=document.activeElement,P=n.querySelector("#lista-bastidores");if(u&&n.contains(u)&&u.id==="busca-bastidores"&&P){P.innerHTML=l||'<p class="vazio grande">Nenhum token acessível.</p>',vt(n);return}const y=n.scrollTop;n.innerHTML=f,n.scrollTop=y,(m=n.querySelector("#busca-bastidores"))==null||m.addEventListener("input",A=>{Xa=A.target.value,ya="",n.querySelector("#lista-bastidores")&&It(e,a,i,o)}),vt(n)}function vt(e){e.querySelectorAll("[data-bastidor-token]").forEach(a=>a.addEventListener("click",()=>{F=a.dataset.bastidorToken,$=null,q=null,j="",z="ficha",et(),ma=0,k()}))}function Ma(){var p;const e=ta("dados"),a=St(aa)===0,o=`<div class="guia-dados">
    <span class="seletor-dados">${ke.map(d=>{const l=aa[d]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${d}"
          data-dado-guia="${d}"
          style="background:${xe[d]}"
          ${H?"disabled":""}
          title="d${d}: clique adiciona, clique direito tira"
          aria-label="Adicionar um d${d} ao conjunto">${d}</button>
        ${l>0?`<span class="seletor-selo">${l}</span>
        <button class="seletor-tirar" data-dado-guia-tirar="${d}"
          ${H?"disabled":""}
          aria-label="Tirar um d${d} do conjunto">−</button>`:""}
      </span>`}).join("")}</span>
    <span class="seletor-dica">clique adiciona · clique direito tira</span>
    <span class="dados-modificador">
      <button class="iconbtn" data-modificador="-1"
        ${H?"disabled":""}
        aria-label="Diminuir o modificador">−</button>
      <span>modificador <strong>${la>0?"+":""}${la}</strong></span>
      <button class="iconbtn" data-modificador="1"
        ${H?"disabled":""}
        aria-label="Aumentar o modificador">+</button>
    </span>
    <span class="seletor-previa">Conjunto:
      <strong>${qe(aa,la)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${H||a?"disabled":""}>${H?"Rolando…":"🎲 Rolar"}</button>
    ${Aa?`<p class="rolagem-resultado">${h(Aa)}</p>`:""}
  </div>`;if(o===Oa)return;Oa=o,e.innerHTML=o;const n=(d,l)=>{H||(aa=Me(aa,d,l),Ma(),va())};e.querySelectorAll("[data-dado-guia]").forEach(d=>{const l=Number(d.dataset.dadoGuia);d.addEventListener("click",()=>n(l,1)),d.addEventListener("contextmenu",f=>{f.preventDefault(),n(l,-1)})}),e.querySelectorAll("[data-dado-guia-tirar]").forEach(d=>d.addEventListener("click",()=>n(Number(d.dataset.dadoGuiaTirar),-1))),e.querySelectorAll("[data-modificador]").forEach(d=>d.addEventListener("click",()=>{H||(la=Ce(la,Number(d.dataset.modificador)),Ma(),va())})),(p=e.querySelector("[data-dados-rolar]"))==null||p.addEventListener("click",()=>{Ke()})}async function Ke(){if(!(H||St(aa)===0)){H=!0,Aa="",Ma();try{const e=Ne(Le(aa),la),a={id:`rolagem-${Date.now().toString(36)}-${++ze}`,rotulo:`${Wa()} rolou`,dados:e.dados,total:e.total,resumo:e.resumo,notacao:e.notacao};L.broadcast.sendMessage(ka,{tipo:"rolagem-mesa",...a},{destination:"LOCAL"}).catch(()=>{}),L.broadcast.sendMessage(zt,a,{destination:"REMOTE"}).catch(()=>{}),await new Promise(i=>setTimeout(i,Te)),Aa=`🎲 ${e.notacao} = ${e.total} (${e.resumo})`,wa(i=>yt(i,`${Wa()} rolou: ${e.notacao} = ${e.total} (${e.resumo})`,!1)).catch(()=>null)}catch(e){Aa=e instanceof Re?e.message:"Não deu para rolar agora."}finally{H=!1,Ma(),va()}}}async function Qe(){var P,y,m,A,x,I,g,O,J,X,t,s;const e=++pt,a=[Q,Sa,ya,Oa],i=((P=document.querySelector(".lista-combate"))==null?void 0:P.scrollTop)??0,[o,n,p,d,l]=await Promise.all([Ha(),ra(),je(),L.player.getSelection(),Oe()]);if(e!==pt)return;const f=l.find(r=>r.id===p.id);if(f!=null&&f.name&&(Ra=f.name),mt(o),z==="iniciativa"){const r=p.papel==="GM",v=new Set(d??[]),S=M=>{var _;return Wt(((_=n.get(M))==null?void 0:_.visible)??!0,p.papel)},T={...o,participantes:o.participantes.filter(M=>S(M.tokenId))},B=it(o,d),ea=B?n.get(B):void 0,ja=B?S(B):!1,ba=!!B&&ia(U(ea),p),Na=o.fase==="combate"?`Rodada ${o.rodada} · <strong>${o.detentor?na(o.detentor):"—"}</strong>`:o.fase==="encerrado"?`Encerrado (rodada ${o.rodada})`:"Preparando",K=(M,_,Y,W,Z="")=>`<button class="controle ${Z}" id="${M}" ${Y?"":"disabled"}
       title="${h(W)}" aria-label="${h(W)}">${_}</button>`,Va=`
    <div class="controles">
      ${o.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(M=>`
            <button class="segmento ${Ua===M?"ativo":""}"
              data-detentor="${M}" ${r?"":"disabled"}
              title="${na(M)} abrem com a iniciativa">${na(M)}</button>`).join("")}
        </span>
        ${K("iniciar","▶ Iniciar",r&&o.participantes.length>0,r?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal iniciar")}
      `:""}
      ${K("preparar","⚙ Preparar",r,o.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos","preparar")}
      ${K("reiniciar","↺",r&&o.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${K("encerrar","■",r&&o.fase!=="encerrado","Encerrar: sair de combate e remover os chevrons, sem apagar recursos","icone")}
      ${K("voltar-turno","↩",r&&o.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
    </div>
    ${o.fase==="combate"?`
    <div class="acoes-turno">
      ${K("passar-iniciativa","Passar",ba,"Encerra o turno: os testes do turno decidem o grupo (sucesso mantém, falha entrega; sem testes mantém) e o fôlego recupera PA/PAr","passar")}
    </div>
    <p class="dica-turno">${B?`Agindo: <strong>${ja?h((ea==null?void 0:ea.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com chevron."}</p>`:""}`,$a=M=>{const{podemAgir:_,total:Y}=Zt(T,M),W=o.fase==="combate"&&o.detentor===M,Z=T.participantes.filter(c=>c.grupo===M).map(c=>{const b=n.get(c.tokenId),E=(b==null?void 0:b.name)||"Token removido",R=ae(o,c.tokenId),N=ia(U(b),p),V=ee(M),sa=te(M,p.papel)?xa(b):null,La=!!sa&&ft(sa,p),Dt=b&&!b.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${R} ${N?"":"sem-acoes"} ${v.has(c.tokenId)?"selecionado":""}"
             data-token="${c.tokenId}" title="${h(E)} — ${nt[R]}">
          ${Mt(b,E)}
          <span class="nome-bloco"><span class="nome">${h(E)} ${Dt}</span>
            <span class="estado">${nt[R]}</span></span>
          ${N?`<button class="mini" data-mover="${c.tokenId}:${V}"
              title="Mover para ${na(V)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${c.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${sa?we(c.tokenId,sa,La):""}
        </div>`}).join("");return`
    <section class="grupo ${W?"detem":""}">
      <h2>${na(M)} <span class="contador">${_}/${Y}</span>
        ${W?'<span class="selo">iniciativa</span>':""}</h2>
      ${Z||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},oa=`
  <div class="painel${w?" lista-colapsada":""}">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados (proto rolador)</span><span class="estado-combate">${Na}</span></span><button class="controle icone fechar" id="fechar" title="Fechar o painel" aria-label="Fechar o painel">✕</button></div>
      ${Va}
      ${D?`<div class="mensagem">${h(D)}</div>`:""}
    </header>
    <button class="divisor-lista" id="alternar-lista" aria-expanded="${!w}"
      title="${w?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo"}">
      <span class="divisor-linha"></span><span class="divisor-seta">${w?"▸":"▾"}</span><span class="divisor-linha"></span>
    </button>
    <main class="lista-combate" ${w?"hidden":""}>
      ${T.participantes.length===0?`
        <p class="vazio grande">${r?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${$a("aliados")}
      ${$a("ameacas")}
      <details class="opcoes" ${Pa?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <p>Contadores (depuração): ${h(Ut())}</p>
        <p>Recursos no token: selecionar abre PV acima, PM abaixo e PA/PAr à
        direita — clique no número, digite <strong>-3</strong> e Enter. Dono do
        token é quem detém a ficha. Ao passar/perder o turno, o fôlego de
        combate recupera PA/PAr cheios de quem agiu.</p>
        ${r?`
        <div class="opcoes-botoes">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>`:"<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>"}
      </details>
    </main>
  </div>`;if(oa!==Q){Q=oa,ta("iniciativa").innerHTML=oa;const M=document.querySelector(".lista-combate");M&&M.scrollTop===0&&(M.scrollTop=i);const _=async(c,b)=>{c&&await mt(c),D=c?"":b,C()},Y=async(c,b)=>_(await wa(c),b);G.querySelectorAll("[data-detentor]").forEach(c=>c.addEventListener("click",()=>{Ua=c.dataset.detentor,C()})),(y=document.getElementById("iniciar"))==null||y.addEventListener("click",()=>Y(c=>oe(c,Ua),"Não dá para iniciar: o grupo escolhido está vazio.")),(m=document.getElementById("preparar"))==null||m.addEventListener("click",async()=>{const c=await ce().catch(()=>null);if(c){const b=c.participantes.filter(E=>E.grupo==="aliados").length;D=`Preparado: ${b} Aliado(s), ${c.participantes.length-b} Ameaça(s), todos com recursos.`,C()}else D="Nada para preparar (sem tokens Character novos na cena).",C()}),(A=document.getElementById("reiniciar"))==null||A.addEventListener("click",()=>Y(se,"Nada para reiniciar.")),(x=document.getElementById("encerrar"))==null||x.addEventListener("click",()=>Y(ie,"Combate já encerrado.")),(I=document.getElementById("voltar-turno"))==null||I.addEventListener("click",async()=>_(await le(),"Nada para voltar.")),(g=document.getElementById("fechar"))==null||g.addEventListener("click",async()=>{await L.broadcast.sendMessage(ka,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const W=async()=>{const c=await Ha(),b=it(c,await L.player.getSelection().catch(()=>{}));if(!b){D="Selecione um token com chevron primeiro.",C();return}const E=(await ra()).get(b);if(!ia(U(E),await ca())){D="Só o dono do token ou o mestre conclui este turno.",C();return}_(await de(b,void 0,(E==null?void 0:E.name)||"Token"),"Este turno já foi concluído.")};(O=document.getElementById("passar-iniciativa"))==null||O.addEventListener("click",W),G.querySelectorAll("[data-mover]").forEach(c=>c.addEventListener("click",async b=>{b.stopPropagation();const[E,R]=c.dataset.mover.split(":"),N=(await ra()).get(E);if(!ia(U(N),await ca())){D="Só o dono do token ou o mestre move este token.",C();return}Y(V=>ne(V,E,R),"Token já está nesse grupo.")})),G.querySelectorAll("[data-remover]").forEach(c=>c.addEventListener("click",async b=>{b.stopPropagation();const E=c.dataset.remover,R=(await ra()).get(E);if(!ia(U(R),await ca())){D="Só o dono do token ou o mestre remove este token.",C();return}Y(N=>re(N,[E]),"Token já saiu da iniciativa.")})),G.querySelectorAll(".linha-participante").forEach(c=>c.addEventListener("click",async()=>{const b=c.dataset.token;await L.player.select([b],!0).catch(()=>{});const E=await Ha(),R=At(E,b),N=(await ra()).get(b);R&&R.grupo===E.detentor&&!R.agiu&&ia(U(N),await ca())&&await wa(V=>Xt(V,b)),C()})),(J=document.getElementById("alternar-lista"))==null||J.addEventListener("click",()=>{w=!w;const c=document.querySelector(".lista-combate"),b=document.getElementById("alternar-lista"),E=document.querySelector(".painel");if(c&&(c.hidden=w),E==null||E.classList.toggle("lista-colapsada",w),b){b.setAttribute("aria-expanded",String(!w)),b.title=w?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo";const R=b.querySelector(".divisor-seta");R&&(R.textContent=w?"▸":"▾")}Q=Jt(Q,w),ma=0,va()});const Z=async(c,b)=>{D=await kt(c,b,await ca()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",C()};G.querySelectorAll(".recursos-linha").forEach(c=>c.addEventListener("click",b=>b.stopPropagation())),G.querySelectorAll("[data-recurso-passo]").forEach(c=>c.addEventListener("click",b=>{b.stopPropagation();const[E,R,N]=c.dataset.recursoPasso.split(":");Z(E,V=>Et(V,R,Number(N)))})),G.querySelectorAll("[data-recurso-pip]").forEach(c=>c.addEventListener("click",b=>{b.stopPropagation();const[E,R,N]=c.dataset.recursoPip.split(":");Z(E,V=>Pt(V,R,Number(N)))})),G.querySelectorAll("[data-recurso-valor]").forEach(c=>{let b=!1;const E=()=>{da=!0,document.activeElement!==c&&c.focus({preventScroll:!0}),c.select()};c.addEventListener("pointerdown",N=>{c.disabled||(N.preventDefault(),N.stopPropagation(),E())}),c.addEventListener("click",N=>{N.stopPropagation(),c.disabled||E()}),c.addEventListener("focus",()=>{da=!0,c.select()});const R=async()=>{if(b)return;const[N,V]=c.dataset.recursoValor.split(":");b=!0,da=!1;const sa=c.value;c.blur(),await Z(N,La=>ht(La,V,sa)??La)};c.addEventListener("keydown",N=>{N.key==="Enter"&&(N.preventDefault(),R()),N.key==="Escape"&&(b=!0,da=!1,c.blur(),C())}),c.addEventListener("blur",()=>{b||R()})}),(X=document.querySelector(".opcoes"))==null||X.addEventListener("toggle",c=>{Pa=c.target.open,De(Pa)}),(t=document.getElementById("ativar"))==null||t.addEventListener("click",async()=>{const c=await L.player.getSelection();if(!(c!=null&&c.length)){D="Selecione um token primeiro.",C();return}await L.scene.items.updateItems(c,b=>{for(const E of b)E.layer==="CHARACTER"&&!E.metadata[Ga]&&(E.metadata[Ga]={...$t})}),D="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",C()}),(s=document.getElementById("remover-recursos"))==null||s.addEventListener("click",async()=>{const c=await L.player.getSelection();if(!(c!=null&&c.length)){D="Selecione um token primeiro.",C();return}await L.scene.items.updateItems(c,b=>{for(const E of b)delete E.metadata[Ga]}),D="Recursos removidos do token.",C()})}}z==="ficha"&&Ye(n,p,d,l),z==="bastidores"&&It(n,p,o,l),z==="dados"&&Ma(),(a[0]!==Q||a[1]!==Sa||a[2]!==ya||a[3]!==Oa||z!==ut)&&(ut=z,va())}let Ka=0,Qa=null;async function We(){var e,a;if(!(bt(da,(e=document.activeElement)==null?void 0:e.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))))try{await Promise.race([_t("desenhos-painel",Qe),new Promise((i,o)=>setTimeout(()=>o(new Error("leitura demorou")),3e3))]),Ka=0}catch(i){console.error("Degraus: painel não desenhou, tentará de novo",i),Ka<10&&Qa===null&&(Ka+=1,Qa=setTimeout(()=>{Qa=null,C()},600))}}const Ze=Ft(We,50);function C(e=!0){var a,i;bt(da,(a=document.activeElement)==null?void 0:a.tagName)&&((i=document.activeElement)!=null&&i.classList.contains("mini-valor"))||Ze(e)}L.onReady(()=>{Ot();let e={semHistorico:""};L.scene.onMetadataChange(n=>{const p=n,d=st(p,ot),l=st(p,ot,{incluirHistorico:!1}),f=l!==e.semHistorico;e={comHistorico:d,semHistorico:l},f&&C(!1)});let a="";L.scene.items.onChange(n=>{jt("eventos-itens");const p=Vt("impressao-itens",()=>dt.impressao(n,wt,{tokenFichaId:z==="ficha"?F:null}));p!==a&&(a=p,C(!1))});let i="";L.player.onChange(n=>{ga={id:n.id,papel:n.role};const p=Gt(n);p!==i&&(i=p,C(!1))});let o="";L.party.onChange(n=>{ha=n.map(d=>({id:d.id,name:d.name,role:d.role}));const p=Ht(n);p!==o&&(o=p,C(!1))}),L.scene.onReadyChange(n=>{n&&(dt.limpar(),C())}),C()});
