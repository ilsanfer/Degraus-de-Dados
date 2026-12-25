import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as T,b as Tt,c as at,d as Pa,a as ja}from"./constantes-DMBL7PXf.js";import{e as Rt,h as tt,c as wt,a as Dt,j as jt,k as zt,l as Ot,d as Vt,b as Bt,t as Ft,s as Ht,n as Gt}from"./contadores-u0H8sT7N.js";import{h as mt,P as vt,p as bt,i as ft,f as $t,j as ht,k as gt}from"./recursos-CCoIC-Ac.js";import{j as et,p as sa,a as na,q as Et,s as Ut,r as _t,t as Jt,u as Yt,v as Xt,w as Kt,x as Qt,R as ot,y as Wt,o as Zt,z as ae,A as te,B as ee,C as oe,d as se}from"./iniciativa-DK8bzhE8.js";import{l as za,i as ra,d as U,p as ie,v as ne,q as ca,a as Ya,r as Aa,c as re,j as Pt,k as ce,m as da,o as Ta,R as ha,A as ya,s as At,u as le,w as yt,O as Qa,P as Wa,K as st,x as Oa,y as de,z as ue,B as pe,C as it,D as nt,E as kt,F as me,G as ve,H as be,e as Va,I as fe,b as Ba,J as $e,L as he,M as ge}from"./combate-vwKBHf1O.js";import{C as Ee,b as rt,c as Pe,d as Ae,p as ye,e as ke,s as xe,f as qe}from"./rolador-DcDC4Yew.js";const F=document.getElementById("app"),ct=Vt();document.body.classList.add("painel-iniciativa");const ka=new URLSearchParams(location.search);let j=["ficha","iniciativa","bastidores","dados"].includes(ka.get("guia"))?ka.get("guia"):"iniciativa",B=ka.get("token")||null,ga=ka.get("opcoes")==="1",D=ka.get("colapsado")==="1";const Ce=!1;F.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha" title="Ficha" aria-label="Ficha"><span class="guia-icone" aria-hidden="true">📋</span><span class="guia-nome">Ficha</span></button>
    <button role="tab" data-guia="iniciativa" title="Iniciativa" aria-label="Iniciativa"><span class="guia-icone" aria-hidden="true">⚔</span><span class="guia-nome">Iniciativa</span></button>
    <button role="tab" data-guia="bastidores" title="Bastidores" aria-label="Bastidores"><span class="guia-icone" aria-hidden="true">🎭</span><span class="guia-nome">Bastidores</span></button>
    <button role="tab" data-guia="dados" title="Dados" aria-label="Dados"><span class="guia-icone" aria-hidden="true">🎲</span><span class="guia-nome">Dados</span></button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-iniciativa" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const aa=e=>document.getElementById(`guia-${e}`);function Za(){F.querySelectorAll("[data-guia]").forEach(e=>{const a=e.dataset.guia===j;e.classList.toggle("ativa",a),e.setAttribute("aria-selected",String(a))}),["ficha","iniciativa","bastidores","dados"].forEach(e=>{aa(e).hidden=e!==j})}F.querySelectorAll("[data-guia]").forEach(e=>e.addEventListener("click",()=>{j!==e.dataset.guia&&(j=e.dataset.guia,Za(),pa=0,C())}));Za();let Fa="aliados",pa=0,lt=null;function xa(e=!1){requestAnimationFrame(()=>{const a=document.querySelector(".painel-shell");if(!a)return;const i=aa(j),o=i.querySelector(".painel"),n=i.querySelector(".lista-combate"),p=[a,i,o,n].map(u=>u?{height:u.style.height,flex:u.style.flex,overflowY:u.style.overflowY}:null),d=i.scrollTop,l=(n==null?void 0:n.scrollTop)??0;a.style.height="auto",i.style.height="auto",i.style.flex="0 0 auto",i.style.overflowY="visible",o&&(o.style.height="auto"),n&&(n.style.flex="0 0 auto",n.style.overflowY="visible");const $=Math.ceil(a.offsetHeight)+12;[a,i,o,n].forEach((u,P)=>{const k=p[P];u&&k&&(u.style.height=k.height,u.style.flex=k.flex,u.style.overflowY=k.overflowY)}),i.scrollTop=d,n&&(n.scrollTop=l),e&&n&&(n.scrollTop=n.scrollHeight),!(Math.abs($-pa)<=2)&&(pa=$,T.broadcast.sendMessage(Pa,{tipo:"painel-altura",altura:$,guia:j,token:B,colapsado:D,opcoes:ga,log:Ce},{destination:"LOCAL"}).catch(()=>{}))})}let w="",dt=0,K="";function Se(e){K=Gt(K,ga),pa=0,xa(e)}let la=!1,Ha=-1,Ga=null;async function ut(e){if(!_t(e.revisao,Ha))return;Ha=Math.max(Ha,e.revisao);const a=Jt(e);a!==Ga&&(Ga=a,await T.action.setBadgeText(a).catch(()=>{Ga=null}))}function h(e){return e.replace(/[&<>\"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a])}function xt(e,a){var o;const i=e&&e.type==="IMAGE"?(o=e.image)==null?void 0:o.url:void 0;return i?`<img class="retrato" src="${h(i)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${h((a||"?").slice(0,1).toUpperCase())}</span>`}function Me(e,a,i){const o=i?"":"disabled",n=(d,l,$,u)=>`
    <span class="mini-recurso" title="${u} ${l}/${$}">
      <span class="mini-rotulo">${u}</span>
      <button class="mini-passo" data-recurso-passo="${e}:${d}:-1" ${o}
        aria-label="tirar 1 de ${u}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${d}"
        style="width:${Math.round($t(l,$)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${e}:${d}"
          value="${l}/${$}" ${o} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${u} ${l} de ${$}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${e}:${d}:1" ${o}
        aria-label="somar 1 de ${u}">+</button>
    </span>`,p=(d,l,$,u)=>`<span class="mini-pips" title="${u} ${l}/${$}">
      <span class="mini-rotulo">${u}</span>${Array.from({length:Math.min($,6)},(P,k)=>`<button class="mini-pip ${d} ${k<l?"aceso":""}"
          data-recurso-pip="${e}:${d}:${k}" ${o}
          aria-label="${u} ${k+1} de ${$}${k<l?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${n("pv",a.pv,a.pvMax,"PV")}${n("pm",a.pm,a.pmMax,"PM")}
    <span class="linha-pips">${p("pa",a.pa,a.paMax,"PA")}${p("par",a.par,a.parMax,"PAr")}</span>
  </span>`}let ba="jogo",O="",Ua="",Z=xe(),ia=0,Ra="",Na=null,fa=null,$a=null;async function Ne(){return fa||(fa=(await T.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role})),fa)}async function Le(){return $a||($a=await ca(),$a)}function qt(){return Na||(T.player.getName().then(e=>{e&&(Na=e)}).catch(()=>{}),"Jogador")}let La=null,qa="",Ea="",Xa=!1,Ma=null,f=null;const Ie=e=>({tokenId:e,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",origem:Qa[0],origemCustom:"",profissao:Wa[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let q=null;const ua=(e,a)=>e==="Personalizada…"?a.trim():e,Ct=e=>["ancestralidade","origem","profissao"].every(a=>ua(e[a],e[`${a}Custom`])!=="");function St(e,a){return[...e.values()].filter(i=>i.layer==="CHARACTER").filter(i=>Ta(i,U(i),a)).sort((i,o)=>(i.name||"").localeCompare(o.name||"","pt-BR"))}function Te(e,a){var o;const i=e.type==="IMAGE"?(o=e.image)==null?void 0:o.url:void 0;return i?`<img class="ficha-token" src="${h(i)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${h(a.slice(0,1).toUpperCase())}</span>`}function Ia(e,a,i,o,n){return`<label class="ficha-rotulo">${a}</label>
  <select class="ficha-campo" data-identidade="${e}">
    ${[...i,"Personalizada…"].map(p=>`<option ${p===o?"selected":""}>${h(p)}</option>`).join("")}
  </select>
  ${o==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${e}"
        placeholder="Escreva a sua opção" value="${h(n)}" />`:""}`}function Re(e){(!f||f.tokenId!==e.id)&&(f=Ie(e.id));const a=f,i=a.tipo==="ameaca"&&a.nivel>1?5:4,o=`<div class="criacao-passos">${Array.from({length:i},(u,P)=>`<i class="${P<a.passo?"on":""}"></i>`).join("")}</div>`;let n="";if(a.passo===1)n=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${h(e.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      <button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>
    </div>
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(u=>`<button data-criacao-categoria="${u}"
        class="${a.categoria===u?"sel":""}">${ha[u]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)n=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${Ia("ancestralidade","Ancestralidade",yt,a.ancestralidade,a.ancestralidadeCustom)}
    ${Ia("origem","Origem",Qa,a.origem,a.origemCustom)}
    ${Ia("profissao","Profissão",Wa,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${st.map((u,P)=>`<option value="${P}" ${a.kit===P?"selected":""}>${h(u.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const u=ua(a.ancestralidade,a.ancestralidadeCustom),P=de[u],k=2-Oa(a.atributos);n=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${P?`; ${P} é o restrito de ${h(u)} e não recebe o ponto de ancestralidade`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${k}</strong></p>
    <div class="ficha-atributos">${ya.map(m=>`
      <div class="ficha-atributo"><span>${m}${m===P?" · restrito":""}</span>
      <b>${a.atributos[m]>0?"+":""}${a.atributos[m]}</b>
      <small>CD ${At(a.atributos[m])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${m}" ${ue(a.atributos,m)?"":"disabled"}>−</button>
        <button data-atributo-mais="${m}" ${pe(a.atributos,m,u)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&i===5){const P=it(a)-a.pontosPv-a.pontosPm,k=nt(a.nivel),m=Oa(a.atributosPares);n=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${ha[a.categoria]}: distribua os pontos de PV/PM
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
      <span class="chip">${k-m} restantes</span></div>
      <div class="escolha-4">${ya.map(A=>{const x=a.atributos[A]+a.atributosPares[A];return`<button data-evolucao-atributo="${A}"
          ${m>=k||x>=4?"disabled":""}>${A} + (${x>0?"+":""}${x})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const u=Nt(a),P=kt(u,Mt(a),null);n=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${ha[a.categoria]}`}
    · ${h(u.ancestralidade)} · ${h(u.origem)} · ${h(u.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${P.pvMax}</b></div>
      <div>PM<b>${P.pmMax}</b></div><div>PA<b>${P.paMax}</b></div>
      <div>PAr<b>${P.parMax}</b></div>
    </div>
    <p class="ficha-dica">${me(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${h(st[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const p=Ct(a),d=ve(a.atributos,ua(a.ancestralidade,a.ancestralidadeCustom)),l=i<5||a.pontosPv+a.pontosPm===it(a)&&Oa(a.atributosPares)===nt(a.nivel),$=a.passo===1?!0:a.passo===2?p:a.passo===3?d:l;return`${o}${n}
  ${O?`<div class="mensagem">${h(O)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<i?`<button class="controle principal" data-criacao-avancar ${$?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${$?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Mt(e){return{pv:e.atributosPares.FOR+e.atributosPares.DES,pm:e.atributosPares.INT+e.atributosPares.VON}}function Nt(e){const a={...e.atributos};for(const i of ya)a[i]+=e.atributosPares[i];return{tipo:e.tipo,categoria:e.tipo==="ameaca"?e.categoria:null,nivel:e.tipo==="jogador"?1:e.nivel,ancestralidade:ua(e.ancestralidade,e.ancestralidadeCustom),origem:ua(e.origem,e.origemCustom),profissao:ua(e.profissao,e.profissaoCustom),atributos:a,pontosPv:e.pontosPv,pontosPm:e.pontosPm,kit:e.tipo==="jogador"?e.kit:null}}function we(e,a,i){const o=i?"":"disabled",n=(d,l,$,u)=>`
    <span class="mini-recurso" title="${u} ${l}/${$}">
      <span class="mini-rotulo">${u}</span>
      <button class="mini-passo" data-ficha-passo="${e}:${d}:-1" ${o}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${d}"
        style="width:${Math.round($t(l,$)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${e}:${d}"
          value="${l}/${$}" ${o} autocomplete="off" spellcheck="false"
          aria-label="${u} ${l} de ${$}" /></span>
      <button class="mini-passo" data-ficha-passo="${e}:${d}:1" ${o}>+</button>
    </span>`,p=(d,l,$,u)=>`<span class="mini-pips" title="${u} ${l}/${$}">
      <span class="mini-rotulo">${u}</span>${$===0?`<span class="ficha-dica">sem ${u}</span>`:Array.from({length:Math.min($,6)},(P,k)=>`<button class="mini-pip ${d} ${k<l?"aceso":""}"
            data-ficha-pip="${e}:${d}:${k}" ${o}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${n("pv",a.pv,a.pvMax,"PV")}${n("pm",a.pm,a.pmMax,"PM")}
    <span class="linha-pips">${p("pa",a.pa,a.paMax,"PA")}${p("par",a.par,a.parMax,"PAr")}</span>
  </div>`}function De(e,a){const i=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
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
  </div>`).join("")}function je(e,a){const i=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${i} aria-label="Acrescentar equipamento">+</button></div>`+e.equipamentos.map((o,n)=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${n}" value="${h(o.nome)}" ${i} />
    <button class="iconbtn" data-equip-excluir="${n}" ${i} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${n}"
    placeholder="Descrição do equipamento" ${i}>${h(o.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+he.map(({categoria:o,condicao:n})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${o}</b><small>${n}</small></div>
    <select data-riqueza="${o}" ${i}>${ge.map(p=>`<option ${e.riquezas[o]===p?"selected":""}>${p}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${o}"
      ${a&&e.riquezas[o]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${o} (${e.riquezas[o]}) no popup"
      aria-label="Rolar Riqueza ${o}">🎲</button></div>`).join("")}function ze(e,a){const i=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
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
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function Oe(e,a){(!q||q.tokenId!==e.id)&&(q={tokenId:e.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const i=q,o=a.nivel+1,n=be(a),p=2-i.pontosPv-i.pontosPm,d=p===0&&(!n||i.atributo!==null);return`<div class="ficha-cartao subida">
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
    <div class="escolha-4">${ya.map(l=>`<button data-subida-atributo="${l}" class="${i.atributo===l?"sel":""}"
        ${a.atributos[l]>=4?"disabled":""}>${l} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      value="${h(i.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      placeholder="Texto editável">${h(i.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${d?"":"disabled"}>Aplicar N ${o}</button></div>
  </div>`}function Ve(e,a,i,o=[]){const n=aa("ficha"),p=document.activeElement;if(!Xa&&p&&n.contains(p)&&["INPUT","TEXTAREA","SELECT"].includes(p.tagName))return;Xa=!1;const d=St(e,a);B=ce(B,i,d.map(m=>m.id));const l=B?e.get(B):void 0,$=d.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${d.map(m=>`<option value="${m.id}"
        ${m.id===B?"selected":""}>${h(m.name||"Token")}</option>`).join("")}
    </select>`:"";let u;if(!l)u=`<p class="vazio grande">Nenhum token acessível na cena.
      ${a.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const m=da(l);if(!m)u=Re(l);else{const A=Aa(l)??{...vt},x=bt(A,a)||Ta(l,A.donoId,a),R=ba==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${m.exaustao}</span></div></div>
          ${De(m,x)}`:ba==="personagem"?(a.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${A.donoId?"":"selected"}>Mestre</option>
            ${o.filter(g=>g.role!=="GM").map(g=>`<option value="${g.id}" ${A.donoId===g.id?"selected":""}>${h(g.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(g=>{const z=g==="ancestralidade"?yt:g==="origem"?Qa:Wa,_=m[g],Y=La===g||!z.includes(_),t=g==="ancestralidade"?"Ancestralidade":g==="origem"?"Origem":"Profissão";return Ia(`ficha-${g}`,t,z,Y?"Personalizada…":_,Y?_:"")+`<textarea class="ficha-campo rp" data-rp="${g}"
              placeholder="RP — como ${t.toLowerCase()} aparece no personagem"
              ${x?"":"disabled"}>${h(m.rp[g])}</textarea>`}).join(""):ba==="itens"?je(m,x):ze(m,x);u=`
      <div class="ficha-cabecalho">
        ${Te(l,l.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${h(l.name||"")}"
            ${x?"":"disabled"} aria-label="Nome" />
          <span class="sub">${h(m.ancestralidade)} · ${h(m.origem)} · ${h(m.profissao)}</span>
          <span class="sub">${m.tipo==="jogador"?"Jogador":`Ameaça · ${ha[m.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${m.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${x?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${m.xp}/10</span>
            <button data-xp-mais ${x?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${we(l.id,A,x)}
      <div class="ficha-atributos">${ya.map(g=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${g}" ${x?"":"disabled"}
          title="Rolar ${g} (abre o popup de rolagem, padrão ${Ee})"
          aria-label="Rolar ${g} ${m.atributos[g]>0?"+":""}${m.atributos[g]} ">
        <span>${g} 🎲</span>
        <b>${m.atributos[g]>0?"+":""}${m.atributos[g]}</b>
        <small>CD ${At(m.atributos[g])}</small></button>`).join("")}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${m.exaustao>0?`−${m.exaustao} degrau${m.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${x?"":"disabled"}>−</button>
          <b>${m.exaustao}</b>
          <button data-exaustao-mais ${x?"":"disabled"}>+</button>
        </span></div>
      ${le(m)&&x?Oe(l,m):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([g,z])=>`<button data-subguia="${g}" class="${ba===g?"on":""}">${z}</button>`).join("")}
      </div>
      ${R}`}}const P=`<div class="ficha">${$}${u}
    ${O&&l&&da(l)?`<div class="mensagem">${h(O)}</div>`:""}</div>`;if(P===qa)return;qa=P;const k=n.scrollTop;n.innerHTML=P,n.scrollTop=k,Be(e,a)}function y(e=!1){qa="",e&&(Xa=!0),C()}function Be(e,a){var A,x,R,g,z,_,Y;const i=aa("ficha"),o=(t,s)=>i.querySelectorAll(t).forEach(r=>r.addEventListener("click",()=>s(r))),n=B?e.get(B):void 0;if((A=i.querySelector("#ficha-token"))==null||A.addEventListener("change",t=>{B=t.target.value,f=null,q=null,O="",y(!0)}),!n)return;const p=n.id,d=n,l=async(t,s="Só o dono do token ou o mestre edita esta ficha.")=>{O=await Va(p,(v,S)=>v?t(v,S):null,a).catch(()=>!1)?"":s,y()},$=async t=>{O=await Pt(p,t,a).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",y()};o("[data-criacao-tipo]",t=>{f&&(f.tipo=t.dataset.criacaoTipo,f.tipo==="jogador"&&(f.nivel=1),y())}),o("[data-criacao-categoria]",t=>{f&&(f.categoria=t.dataset.criacaoCategoria),y()}),(x=i.querySelector("#criacao-nivel"))==null||x.addEventListener("change",t=>{f&&(f.nivel=Math.max(1,Math.min(12,Math.round(Number(t.target.value))||1))),y()}),i.querySelectorAll("[data-identidade]").forEach(t=>t.addEventListener("change",()=>{const s=t.dataset.identidade;if(s.startsWith("ficha-")){const r=s.slice(6);t.value!=="Personalizada…"?(La=null,l(v=>({ficha:{...v,[r]:t.value}}))):(La=r,Ma=s,y(!0));return}f&&(f[s]=t.value,t.value==="Personalizada…"&&(Ma=s),y(!0))})),i.querySelectorAll("[data-identidade-custom]").forEach(t=>{Ma===t.dataset.identidadeCustom&&(Ma=null,t.focus(),t.select()),t.addEventListener("input",()=>{const s=t.dataset.identidadeCustom;if(s.startsWith("ficha-")||!f)return;f[`${s}Custom`]=t.value;const r=i.querySelector("[data-criacao-avancar]");r&&(r.disabled=!Ct(f))}),t.addEventListener("change",()=>{const s=t.dataset.identidadeCustom;if(s.startsWith("ficha-")){const r=s.slice(6);t.value.trim()&&(La=null,l(v=>({ficha:{...v,[r]:t.value.trim()}})));return}f&&(f[`${s}Custom`]=t.value)})}),(R=i.querySelector("#criacao-kit"))==null||R.addEventListener("change",t=>{f&&(f.kit=Number(t.target.value))}),o("[data-atributo-mais]",t=>{f&&(f.atributos[t.dataset.atributoMais]+=1),y()}),o("[data-atributo-menos]",t=>{f&&(f.atributos[t.dataset.atributoMenos]-=1),y()}),o("[data-evolucao-pv]",()=>{f&&(f.pontosPv+=1),y()}),o("[data-evolucao-pm]",()=>{f&&(f.pontosPm+=1),y()}),o("[data-evolucao-pv-menos]",()=>{f&&(f.pontosPv-=1),y()}),o("[data-evolucao-pm-menos]",()=>{f&&(f.pontosPm-=1),y()}),o("[data-evolucao-atributo]",t=>{f&&(f.atributosPares[t.dataset.evolucaoAtributo]+=1),y()}),o("[data-evolucao-refazer]",()=>{f&&(f.pontosPv=0,f.pontosPm=0,f.atributosPares={FOR:0,DES:0,INT:0,VON:0}),y()}),o("[data-criacao-voltar]",()=>{f&&(f.passo-=1),y()}),o("[data-criacao-avancar]",()=>{f&&(f.passo+=1),O="",y()}),o("[data-criacao-criar]",async()=>{if(!f)return;const t=f,s=Nt(t),r=await Va(p,(v,S)=>{if(v)return null;const L=S.donoId??(a.papel==="PLAYER"?a.id:null);return{ficha:fe(s),recursos:kt(s,Mt(t),L)}},a).catch(()=>!1);O=r?"":"Não deu para criar: a ficha já existe ou sem permissão.",r&&(f=null),y()}),o("[data-subguia]",t=>{ba=t.dataset.subguia,y()}),(g=i.querySelector("#ficha-dono"))==null||g.addEventListener("change",t=>{const s=t.target.value||null;l((r,v)=>({ficha:r,recursos:{...v,donoId:s}}))}),(z=i.querySelector("#ficha-nome"))==null||z.addEventListener("change",t=>{const s=t.target.value;l(r=>({ficha:r,nome:s}))}),o("[data-xp-mais]",()=>l(t=>({ficha:{...t,xp:t.xp+1}}))),o("[data-xp-menos]",()=>l(t=>({ficha:{...t,xp:Math.max(0,t.xp-1)}}))),o("[data-exaustao-mais]",()=>l(t=>({ficha:{...t,exaustao:t.exaustao+1}}))),o("[data-exaustao-menos]",()=>l(t=>({ficha:{...t,exaustao:Math.max(0,t.exaustao-1)}}))),o("[data-ficha-passo]",t=>{const[,s,r]=t.dataset.fichaPasso.split(":");$(v=>ht(v,s,Number(r)))}),o("[data-ficha-pip]",t=>{const[,s,r]=t.dataset.fichaPip.split(":");$(v=>gt(v,s,Number(r)))}),i.querySelectorAll("[data-ficha-valor]").forEach(t=>{let s=!1;const r=()=>{if(s)return;s=!0;const[,v]=t.dataset.fichaValor.split(":"),S=t.value;t.blur(),$(L=>ft(L,v,S)??L)};t.addEventListener("keydown",v=>{v.key==="Enter"&&(v.preventDefault(),r()),v.key==="Escape"&&(s=!0,t.blur(),y())}),t.addEventListener("blur",r)}),o("[data-talento-mostrar]",async t=>{var va,ea;const s=Number(t.dataset.talentoMostrar),v=(await ra()).get(p),S=da(v),L=S==null?void 0:S.talentos[s];if(!v||!S||!L)return;if(!Ta(v,U(v),a)){O="Você não acessa esta ficha.",y();return}const H=(va=i.querySelector(`[data-talento-nome="${s}"]`))==null?void 0:va.value,ta=(ea=i.querySelector(`[data-talento-texto="${s}"]`))==null?void 0:ea.value,wa=(H??L.nome).trim(),ma=ta??L.texto,Ca=wa||"Talento";await T.broadcast.sendMessage(Pa,{tipo:"talento-balao",tokenId:p,titulo:Ca,texto:ma},{destination:"LOCAL"}).catch(()=>{});const X=!v.visible||S.tipo==="ameaca",Da=`${v.name||"Token"} mostrou o talento “${Ca}”${ma.trim()?`: ${ma.trim()}`:""}`;await Ya(M=>Zt(M,Da,X)).catch(()=>null)});const u=t=>l(s=>({ficha:{...s,talentos:t([...s.talentos])}}));o("[data-talento-mais]",()=>u(t=>[...t,{id:Ba("talento"),nome:"",texto:""}])),o("[data-talento-excluir]",t=>u(s=>s.filter((r,v)=>v!==Number(t.dataset.talentoExcluir)))),o("[data-talento-cima]",t=>u(s=>{const r=Number(t.dataset.talentoCima);return[s[r-1],s[r]]=[s[r],s[r-1]],s})),o("[data-talento-baixo]",t=>u(s=>{const r=Number(t.dataset.talentoBaixo);return[s[r+1],s[r]]=[s[r],s[r+1]],s}));const P=t=>{var S,L;const s=i.querySelector(`[data-talento-mostrar="${t}"]`);if(!s)return;const r=((S=i.querySelector(`[data-talento-nome="${t}"]`))==null?void 0:S.value)??"",v=((L=i.querySelector(`[data-talento-texto="${t}"]`))==null?void 0:L.value)??"";s.disabled=!(r.trim()||v.trim())};i.querySelectorAll("[data-talento-nome]").forEach(t=>{t.addEventListener("input",()=>P(Number(t.dataset.talentoNome))),t.addEventListener("change",()=>u(s=>{const r=Number(t.dataset.talentoNome);return s[r]={...s[r],nome:t.value},s}))}),i.querySelectorAll("[data-talento-texto]").forEach(t=>{t.addEventListener("input",()=>P(Number(t.dataset.talentoTexto))),t.addEventListener("change",()=>u(s=>{const r=Number(t.dataset.talentoTexto);return s[r]={...s[r],texto:t.value},s}))}),i.querySelectorAll("[data-rp]").forEach(t=>t.addEventListener("change",()=>l(s=>({ficha:{...s,rp:{...s.rp,[t.dataset.rp]:t.value}}})))),o("[data-equip-mais]",()=>l(t=>({ficha:{...t,equipamentos:[...t.equipamentos,{id:Ba("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),o("[data-equip-excluir]",t=>l(s=>({ficha:{...s,equipamentos:s.equipamentos.filter((r,v)=>v!==Number(t.dataset.equipExcluir))}}))),i.querySelectorAll("[data-equip-nome]").forEach(t=>t.addEventListener("change",()=>l(s=>{const r=[...s.equipamentos],v=Number(t.dataset.equipNome);return r[v]={...r[v],nome:t.value},{ficha:{...s,equipamentos:r}}}))),i.querySelectorAll("[data-equip-descricao]").forEach(t=>t.addEventListener("change",()=>l(s=>{const r=[...s.equipamentos],v=Number(t.dataset.equipDescricao);return r[v]={...r[v],descricao:t.value},{ficha:{...s,equipamentos:r}}}))),i.querySelectorAll("[data-riqueza]").forEach(t=>t.addEventListener("change",()=>{l(s=>({ficha:{...s,riquezas:{...s.riquezas,[Number(t.dataset.riqueza)]:t.value}}})).then(()=>y(!0))}));const k=t=>l(s=>({ficha:{...s,notas:t([...s.notas])}}));o("[data-nota-mais]",()=>k(t=>[...t,{id:Ba("nota"),titulo:"",texto:""}])),o("[data-nota-excluir]",t=>k(s=>s.filter((r,v)=>v!==Number(t.dataset.notaExcluir)))),o("[data-nota-cima]",t=>k(s=>{const r=Number(t.dataset.notaCima);return[s[r-1],s[r]]=[s[r],s[r-1]],s})),o("[data-nota-baixo]",t=>k(s=>{const r=Number(t.dataset.notaBaixo);return[s[r+1],s[r]]=[s[r],s[r+1]],s})),i.querySelectorAll("[data-nota-titulo]").forEach(t=>t.addEventListener("change",()=>k(s=>{const r=Number(t.dataset.notaTitulo);return s[r]={...s[r],titulo:t.value},s}))),i.querySelectorAll("[data-nota-texto]").forEach(t=>t.addEventListener("change",()=>k(s=>{const r=Number(t.dataset.notaTexto);return s[r]={...s[r],texto:t.value},s})));const m=(t,s={})=>{var v,S;const r=da(d);if(r){if(!Ta(d,U(d),a)){O="Você não acessa esta ficha.",y(!0);return}qt(),T.broadcast.sendMessage(Pa,{tipo:"abrir-popup-rolagem",tokenId:p,nome:d.name||"Token",atributo:t,atributos:r.atributos,tipoRolagem:s.tipoRolagem??"teste",dadoRiqueza:s.dadoRiqueza??0,categoriaRiqueza:s.categoriaRiqueza??"",riquezas:Object.entries(r.riquezas).filter(([,L])=>L!=="—").map(([L,H])=>`${L}:${H.slice(1)}`).join(","),pa:((v=Aa(d))==null?void 0:v.pa)??0,par:((S=Aa(d))==null?void 0:S.par)??0,soMestre:!d.visible||r.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};o("[data-atributo-rolar]",t=>m(t.dataset.atributoRolar)),o("[data-riqueza-rolar]",t=>{const s=Number(t.dataset.riquezaRolar),r=da(d),v=r==null?void 0:r.riquezas[s];m(null,{tipoRolagem:"riqueza",dadoRiqueza:v&&v!=="—"?Number(v.slice(1)):0,categoriaRiqueza:String(s)})}),o("[data-subida-pv]",()=>{q&&(q.pontosPv+=1),y()}),o("[data-subida-pm]",()=>{q&&(q.pontosPm+=1),y()}),o("[data-subida-pv-menos]",()=>{q&&(q.pontosPv-=1),y()}),o("[data-subida-pm-menos]",()=>{q&&(q.pontosPm-=1),y()}),o("[data-subida-atributo]",t=>{q&&(q.atributo=t.dataset.subidaAtributo),y()}),(_=i.querySelector("#subida-talento-nome"))==null||_.addEventListener("input",t=>{q&&(q.talentoNome=t.target.value)}),(Y=i.querySelector("#subida-talento-texto"))==null||Y.addEventListener("input",t=>{q&&(q.talentoTexto=t.target.value)}),o("[data-subida-depois]",()=>{q=null,y()}),o("[data-subida-aplicar]",async()=>{var r,v;if(!q)return;const t=q;t.talentoNome=((r=i.querySelector("#subida-talento-nome"))==null?void 0:r.value)??"",t.talentoTexto=((v=i.querySelector("#subida-talento-texto"))==null?void 0:v.value)??"";const s=await Va(p,(S,L)=>S?$e(S,L,t):null,a).catch(()=>!1);O=s?"":"Subida recusada: confira pontos e atributo.",s&&(q=null),y()})}function Lt(e,a,i,o){var m;const n=aa("bastidores"),p=St(e,a),d=new Map(o.map(A=>[A.id,A.name])),l=p.filter(A=>(A.name||"").toLowerCase().includes(Ua.trim().toLowerCase())).map(A=>{const x=da(A),R=Aa(A),g=Et(i,A.id),z=U(A);return`<button class="bastidor-linha" data-bastidor-token="${A.id}">
        ${xt(A,A.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${h(A.name||"Token")}</span>
          <span class="sub">${x?`${x.tipo==="jogador"?"Jogador":`Ameaça · ${ha[x.categoria??"comum"]}`} · N ${x.nivel}`:"Sem ficha — clique para criar"}
          ${g?` · ${na(g.grupo)}`:""}
          ${z?` · dono: ${h(d.get(z)??"jogador")}`:" · dono: mestre"}
          ${A.visible?"":" · oculto"}</span>
          ${R?`<span class="sub">PV ${R.pv}/${R.pvMax} · PM ${R.pm}/${R.pmMax} · PA ${R.pa}/${R.paMax} · PAr ${R.par}/${R.parMax}</span>`:""}
        </span>
      </button>`}).join(""),$=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      value="${h(Ua)}" autocomplete="off" />
    <p class="ficha-dica">${a.papel==="GM"?`${p.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${l||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if($===Ea)return;Ea=$;const u=document.activeElement,P=n.querySelector("#lista-bastidores");if(u&&n.contains(u)&&u.id==="busca-bastidores"&&P){P.innerHTML=l||'<p class="vazio grande">Nenhum token acessível.</p>',pt(n);return}const k=n.scrollTop;n.innerHTML=$,n.scrollTop=k,(m=n.querySelector("#busca-bastidores"))==null||m.addEventListener("input",A=>{Ua=A.target.value,Ea="",n.querySelector("#lista-bastidores")&&Lt(e,a,i,o)}),pt(n)}function pt(e){e.querySelectorAll("[data-bastidor-token]").forEach(a=>a.addEventListener("click",()=>{B=a.dataset.bastidorToken,f=null,q=null,O="",j="ficha",Za(),pa=0,y()}))}function Ka(){var p;const e=aa("dados"),a=rt(Z)===0,o=`<div class="guia-dados">
    <span class="seletor-dados">${Pe.map(d=>{const l=Z[d]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${d}"
          data-dado-guia="${d}"
          style="background:${Ae[d]}"
          
          title="d${d}: clique adiciona, clique direito tira"
          aria-label="Adicionar um d${d} ao conjunto">${d}</button>
        ${l>0?`<span class="seletor-selo">${l}</span>
        <button class="seletor-tirar" data-dado-guia-tirar="${d}"
          
          aria-label="Tirar um d${d} do conjunto">−</button>`:""}
      </span>`}).join("")}</span>
    <span class="seletor-dica">clique adiciona · clique direito tira</span>
    <span class="dados-modificador">
      <button class="iconbtn" data-modificador="-1"
        
        aria-label="Diminuir o modificador">−</button>
      <span>modificador <strong>${ia>0?"+":""}${ia}</strong></span>
      <button class="iconbtn" data-modificador="1"
        
        aria-label="Aumentar o modificador">+</button>
    </span>
    <span class="seletor-previa">Conjunto:
      <strong>${ye(Z,ia)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${a?"disabled":""}>🎲 Rolar</button>
  </div>`;if(o===Ra)return;Ra=o,e.innerHTML=o;const n=(d,l)=>{Z=qe(Z,d,l),Ka(),xa()};e.querySelectorAll("[data-dado-guia]").forEach(d=>{const l=Number(d.dataset.dadoGuia);d.addEventListener("click",()=>n(l,1)),d.addEventListener("contextmenu",$=>{$.preventDefault(),n(l,-1)})}),e.querySelectorAll("[data-dado-guia-tirar]").forEach(d=>d.addEventListener("click",()=>n(Number(d.dataset.dadoGuiaTirar),-1))),e.querySelectorAll("[data-modificador]").forEach(d=>d.addEventListener("click",()=>{ia=ke(ia,Number(d.dataset.modificador)),Ka(),xa()})),(p=e.querySelector("[data-dados-rolar]"))==null||p.addEventListener("click",()=>{rt(Z)!==0&&T.broadcast.sendMessage(Pa,{tipo:"abrir-popup-rolagem",tokenId:B??"",nome:qt(),atributo:null,atributos:{},tipoRolagem:"comum",selecao:Object.entries(Z).filter(([,d])=>d>0).map(([d,l])=>`${d}:${l}`).join(","),modificador:ia,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})})}async function Fe(){var P,k,m,A,x,R,g,z,_,Y,t,s;const e=++dt,a=[K,qa,Ea,Ra],i=((P=document.querySelector(".lista-combate"))==null?void 0:P.scrollTop)??0,[o,n,p,d,l]=await Promise.all([za(),ra(),Le(),T.player.getSelection(),Ne()]);if(e!==dt)return;const $=l.find(r=>r.id===p.id);if($!=null&&$.name&&(Na=$.name),ut(o),j==="iniciativa"){const r=p.papel==="GM",v=new Set(d??[]),S=M=>{var G;return Yt(((G=n.get(M))==null?void 0:G.visible)??!0,p.papel)},L={...o,participantes:o.participantes.filter(M=>S(M.tokenId))},H=et(o,d),ta=H?n.get(H):void 0,wa=H?S(H):!1,ma=!!H&&sa(U(ta),p),Ca=o.fase==="combate"?`Rodada ${o.rodada} · <strong>${o.detentor?na(o.detentor):"—"}</strong>`:o.fase==="encerrado"?`Encerrado (rodada ${o.rodada})`:"Preparando",X=(M,G,J,Q,W="")=>`<button class="controle ${W}" id="${M}" ${J?"":"disabled"}
       title="${h(Q)}" aria-label="${h(Q)}">${G}</button>`,Da=`
    <div class="controles">
      ${o.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(M=>`
            <button class="segmento ${Fa===M?"ativo":""}"
              data-detentor="${M}" ${r?"":"disabled"}
              title="${na(M)} abrem com a iniciativa">${na(M)}</button>`).join("")}
        </span>
        ${X("iniciar","▶ Iniciar",r&&o.participantes.length>0,r?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal iniciar")}
      `:""}
      ${X("preparar","⚙ Preparar",r,o.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos","preparar")}
      ${X("reiniciar","↺",r&&o.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${X("encerrar","■",r&&o.fase!=="encerrado","Encerrar: sair de combate e remover os chevrons, sem apagar recursos","icone")}
      ${X("voltar-turno","↩",r&&o.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
    </div>
    ${o.fase==="combate"?`
    <div class="acoes-turno">
      ${X("passar-iniciativa","Passar",ma,"Encerra o turno: os testes do turno decidem o grupo (sucesso mantém, falha entrega; sem testes mantém) e o fôlego recupera PA/PAr","passar")}
    </div>
    <p class="dica-turno">${H?`Agindo: <strong>${wa?h((ta==null?void 0:ta.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com chevron."}</p>`:""}`,va=M=>{const{podemAgir:G,total:J}=Xt(L,M),Q=o.fase==="combate"&&o.detentor===M,W=L.participantes.filter(c=>c.grupo===M).map(c=>{const b=n.get(c.tokenId),E=(b==null?void 0:b.name)||"Token removido",I=Kt(o,c.tokenId),N=sa(U(b),p),V=Wt(M),oa=Qt(M,p.papel)?Aa(b):null,Sa=!!oa&&bt(oa,p),It=b&&!b.visible?'<span class="oculto" role="img" aria-label="Oculto para os jogadores" title="Oculto para os jogadores"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.4 10.4 0 0 1 12 5c7 0 10 7 10 7a13.2 13.2 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.5 13.5 0 0 0 2 12s3 7 10 7a9.7 9.7 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg></span>':"";return`
        <div class="linha-participante estado-${I} ${N?"":"sem-acoes"} ${v.has(c.tokenId)?"selecionado":""}"
             data-token="${c.tokenId}" title="${h(E)} — ${ot[I]}">
          ${xt(b,E)}
          <span class="nome-bloco"><span class="nome">${h(E)} ${It}</span>
            <span class="estado">${ot[I]}</span></span>
          ${N?`<button class="mini" data-mover="${c.tokenId}:${V}"
              title="Mover para ${na(V)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${c.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${oa?Me(c.tokenId,oa,Sa):""}
        </div>`}).join("");return`
    <section class="grupo ${Q?"detem":""}">
      <h2>${na(M)} <span class="contador">${G}/${J}</span>
        ${Q?'<span class="selo">iniciativa</span>':""}</h2>
      ${W||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},ea=`
  <div class="painel${D?" lista-colapsada":""}">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados (proto rolador)</span><span class="estado-combate">${Ca}</span></span><button class="controle icone fechar" id="fechar" title="Fechar o painel" aria-label="Fechar o painel">✕</button></div>
      ${Da}
      ${w?`<div class="mensagem">${h(w)}</div>`:""}
    </header>
    <button class="divisor-lista" id="alternar-lista" aria-expanded="${!D}"
      title="${D?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo"}">
      <span class="divisor-linha"></span><span class="divisor-seta">${D?"▸":"▾"}</span><span class="divisor-linha"></span>
    </button>
    <main class="lista-combate" ${D?"hidden":""}>
      ${L.participantes.length===0?`
        <p class="vazio grande">${r?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${va("aliados")}
      ${va("ameacas")}
      <details class="opcoes" ${ga?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <p>Contadores (depuração): ${h(Ft())}</p>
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
  </div>`;if(ea!==K){K=ea,aa("iniciativa").innerHTML=ea;const M=document.querySelector(".lista-combate");M&&M.scrollTop===0&&(M.scrollTop=i);const G=async(c,b)=>{c&&await ut(c),w=c?"":b,C()},J=async(c,b)=>G(await Ya(c),b);F.querySelectorAll("[data-detentor]").forEach(c=>c.addEventListener("click",()=>{Fa=c.dataset.detentor,C()})),(k=document.getElementById("iniciar"))==null||k.addEventListener("click",()=>J(c=>ae(c,Fa),"Não dá para iniciar: o grupo escolhido está vazio.")),(m=document.getElementById("preparar"))==null||m.addEventListener("click",async()=>{const c=await ie().catch(()=>null);if(c){const b=c.participantes.filter(E=>E.grupo==="aliados").length;w=`Preparado: ${b} Aliado(s), ${c.participantes.length-b} Ameaça(s), todos com recursos.`,C()}else w="Nada para preparar (sem tokens Character novos na cena).",C()}),(A=document.getElementById("reiniciar"))==null||A.addEventListener("click",()=>J(te,"Nada para reiniciar.")),(x=document.getElementById("encerrar"))==null||x.addEventListener("click",()=>J(ee,"Combate já encerrado.")),(R=document.getElementById("voltar-turno"))==null||R.addEventListener("click",async()=>G(await ne(),"Nada para voltar.")),(g=document.getElementById("fechar"))==null||g.addEventListener("click",async()=>{await T.broadcast.sendMessage(Pa,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const Q=async()=>{const c=await za(),b=et(c,await T.player.getSelection().catch(()=>{}));if(!b){w="Selecione um token com chevron primeiro.",C();return}const E=(await ra()).get(b);if(!sa(U(E),await ca())){w="Só o dono do token ou o mestre conclui este turno.",C();return}G(await re(b,void 0,(E==null?void 0:E.name)||"Token"),"Este turno já foi concluído.")};(z=document.getElementById("passar-iniciativa"))==null||z.addEventListener("click",Q),F.querySelectorAll("[data-mover]").forEach(c=>c.addEventListener("click",async b=>{b.stopPropagation();const[E,I]=c.dataset.mover.split(":"),N=(await ra()).get(E);if(!sa(U(N),await ca())){w="Só o dono do token ou o mestre move este token.",C();return}J(V=>oe(V,E,I),"Token já está nesse grupo.")})),F.querySelectorAll("[data-remover]").forEach(c=>c.addEventListener("click",async b=>{b.stopPropagation();const E=c.dataset.remover,I=(await ra()).get(E);if(!sa(U(I),await ca())){w="Só o dono do token ou o mestre remove este token.",C();return}J(N=>se(N,[E]),"Token já saiu da iniciativa.")})),F.querySelectorAll(".linha-participante").forEach(c=>c.addEventListener("click",async()=>{const b=c.dataset.token;await T.player.select([b],!0).catch(()=>{});const E=await za(),I=Et(E,b),N=(await ra()).get(b);I&&I.grupo===E.detentor&&!I.agiu&&sa(U(N),await ca())&&await Ya(V=>Ut(V,b)),C()})),(_=document.getElementById("alternar-lista"))==null||_.addEventListener("click",()=>{D=!D;const c=document.querySelector(".lista-combate"),b=document.getElementById("alternar-lista"),E=document.querySelector(".painel");if(c&&(c.hidden=D),E==null||E.classList.toggle("lista-colapsada",D),b){b.setAttribute("aria-expanded",String(!D)),b.title=D?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo";const I=b.querySelector(".divisor-seta");I&&(I.textContent=D?"▸":"▾")}K=Ht(K,D),pa=0,xa()});const W=async(c,b)=>{w=await Pt(c,b,await ca()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",C()};F.querySelectorAll(".recursos-linha").forEach(c=>c.addEventListener("click",b=>b.stopPropagation())),F.querySelectorAll("[data-recurso-passo]").forEach(c=>c.addEventListener("click",b=>{b.stopPropagation();const[E,I,N]=c.dataset.recursoPasso.split(":");W(E,V=>ht(V,I,Number(N)))})),F.querySelectorAll("[data-recurso-pip]").forEach(c=>c.addEventListener("click",b=>{b.stopPropagation();const[E,I,N]=c.dataset.recursoPip.split(":");W(E,V=>gt(V,I,Number(N)))})),F.querySelectorAll("[data-recurso-valor]").forEach(c=>{let b=!1;const E=()=>{la=!0,document.activeElement!==c&&c.focus({preventScroll:!0}),c.select()};c.addEventListener("pointerdown",N=>{c.disabled||(N.preventDefault(),N.stopPropagation(),E())}),c.addEventListener("click",N=>{N.stopPropagation(),c.disabled||E()}),c.addEventListener("focus",()=>{la=!0,c.select()});const I=async()=>{if(b)return;const[N,V]=c.dataset.recursoValor.split(":");b=!0,la=!1;const oa=c.value;c.blur(),await W(N,Sa=>ft(Sa,V,oa)??Sa)};c.addEventListener("keydown",N=>{N.key==="Enter"&&(N.preventDefault(),I()),N.key==="Escape"&&(b=!0,la=!1,c.blur(),C())}),c.addEventListener("blur",()=>{b||I()})}),(Y=document.querySelector(".opcoes"))==null||Y.addEventListener("toggle",c=>{ga=c.target.open,Se(ga)}),(t=document.getElementById("ativar"))==null||t.addEventListener("click",async()=>{const c=await T.player.getSelection();if(!(c!=null&&c.length)){w="Selecione um token primeiro.",C();return}await T.scene.items.updateItems(c,b=>{for(const E of b)E.layer==="CHARACTER"&&!E.metadata[ja]&&(E.metadata[ja]={...vt})}),w="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",C()}),(s=document.getElementById("remover-recursos"))==null||s.addEventListener("click",async()=>{const c=await T.player.getSelection();if(!(c!=null&&c.length)){w="Selecione um token primeiro.",C();return}await T.scene.items.updateItems(c,b=>{for(const E of b)delete E.metadata[ja]}),w="Recursos removidos do token.",C()})}}j==="ficha"&&Ve(n,p,d,l),j==="bastidores"&&Lt(n,p,o,l),j==="dados"&&Ka(),(a[0]!==K||a[1]!==qa||a[2]!==Ea||a[3]!==Ra||j!==lt)&&(lt=j,xa())}let _a=0,Ja=null;async function He(){var e,a;if(!(mt(la,(e=document.activeElement)==null?void 0:e.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))))try{await Promise.race([Bt("desenhos-painel",Fe),new Promise((i,o)=>setTimeout(()=>o(new Error("leitura demorou")),3e3))]),_a=0}catch(i){console.error("Degraus: painel não desenhou, tentará de novo",i),_a<10&&Ja===null&&(_a+=1,Ja=setTimeout(()=>{Ja=null,C()},600))}}const Ge=Ot(He,50);function C(e=!0){var a,i;mt(la,(a=document.activeElement)==null?void 0:a.tagName)&&((i=document.activeElement)!=null&&i.classList.contains("mini-valor"))||Ge(e)}T.onReady(()=>{Rt();let e={semHistorico:""};T.scene.onMetadataChange(n=>{const p=n,d=tt(p,at),l=tt(p,at,{incluirHistorico:!1}),$=l!==e.semHistorico;e={comHistorico:d,semHistorico:l},$&&C(!1)});let a="";T.scene.items.onChange(n=>{wt("eventos-itens");const p=Dt("impressao-itens",()=>ct.impressao(n,Tt,{tokenFichaId:j==="ficha"?B:null}));p!==a&&(a=p,C(!1))});let i="";T.player.onChange(n=>{$a={id:n.id,papel:n.role};const p=jt(n);p!==i&&(i=p,C(!1))});let o="";T.party.onChange(n=>{fa=n.map(d=>({id:d.id,name:d.name,role:d.role}));const p=zt(n);p!==o&&(o=p,C(!1))}),T.scene.onReadyChange(n=>{n&&(ct.limpar(),C())}),C()});
