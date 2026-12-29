import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as L,d as V,c as Wt,b as Kt,j as it,Y as Zt,a as Tt}from"./constantes-74yK4NUl.js";import{d as ao,e as to,f as oo,g as eo,c as so}from"./reconciliacao-CfdwfuU8.js";import{_ as It,P as kt,g as io,H as no,r as ro,y as co,a1 as lo,a2 as uo,a0 as po,n as mo}from"./iniciativa-D3EmhZtE.js";import{b as bo,p as Q,m as vt,l as vo,c as fo,g as $o,t as Pa,M as Dt,d as ho,n as nt,f as Ja,s as go,i as Ia,e as Ao,h as Po}from"./biblioteca-C74DCIZ1.js";import{m as xo}from"./menu-rolagem-Cmeg-QlQ.js";import{C as rt,l as Eo,t as Ot,q as qo,f as B,r as ca,d as ka,o as zt,e as qa,k as Mo,n as Co}from"./selos-condicoes-B9Tmqq3Q.js";import{c as So,p as Da,B as wt,M as F,R as oa,D as _,E as jt,F as yo,G as No,H as Bt,O as ct,P as lt,K as ft,I as Ba,J as Lo,L as Ro,N as $t,Q as ht,S as Ft,T as To,U as Gt,V as Xa,W as ga,X as Io,C as ko,Y as Do,k as gt,l as At,j as Pt,Z as xt,f as Et,_ as Oo,$ as zo,a0 as wo,i as sa,a1 as Ya,a2 as Qa,a3 as jo,h as Bo,a4 as Fo,a5 as Go}from"./ficha-hMtgx_Az.js";import{C as Vo,s as qt,c as dt,d as Ho,p as _o,e as Uo,f as Jo}from"./rolador-D8r6hVdw.js";import{e as Xo,c as Yo,m as Qo,a as Wo}from"./contadores-CSMbTEHT.js";import{e as Ko}from"./texto-sentFWZL.js";const ut=document.getElementById("app"),Mt=so();document.body.classList.add("painel-plugin");const Wa=new URLSearchParams(location.search);let D=["ficha","bastidores","dados"].includes(Wa.get("guia"))?Wa.get("guia"):"ficha",w=Wa.get("token")||null;const Zo=()=>{try{L.broadcast.sendMessage(V,{tipo:"painel-pronto"},{destination:"LOCAL"}).catch(()=>{})}catch{}};let Vt=0;const xa=()=>{Vt=Date.now()+3e3};function ae(){var t;try{window.focus()}catch{}(t=document.querySelector(".painel-shell"))==null||t.focus({preventScroll:!0})}window.addEventListener("blur",()=>{if(!(Date.now()<Vt))try{L.broadcast.sendMessage(V,{tipo:"painel-perdeu-foco"},{destination:"LOCAL"}).catch(()=>{})}catch{}});function te(){L.broadcast.onMessage(V,t=>{const n=t.data;(n==null?void 0:n.tipo)==="painel-estado"&&((n.guia==="ficha"||n.guia==="bastidores"||n.guia==="dados")&&(D=n.guia),(typeof n.token=="string"||n.token===null)&&(w=n.token),wa(),ha=0,ae(),z())})}ut.innerHTML=`
<div class="painel-shell" tabindex="-1">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const da=t=>document.getElementById(`guia-${t}`);function wa(){ut.querySelectorAll("[data-guia]").forEach(t=>{const n=t.dataset.guia===D;t.classList.toggle("ativa",n),t.setAttribute("aria-selected",String(n))}),["ficha","bastidores","dados"].forEach(t=>{da(t).hidden=t!==D})}ut.querySelectorAll("[data-guia]").forEach(t=>t.addEventListener("click",()=>{D!==t.dataset.guia&&(D=t.dataset.guia,wa(),ha=0,z())}));wa();let ha=0,Ct=null,St=null;function Ma(t=!1){requestAnimationFrame(()=>{const n=document.querySelector(".painel-shell");if(!n)return;const a=da(D),s=[n,a].map(b=>b?{height:b.style.height,flex:b.style.flex,overflowY:b.style.overflowY}:null),e=a.scrollTop;n.style.height="auto",a.style.height="auto",a.style.flex="0 0 auto",a.style.overflowY="visible";const r=Math.ceil(n.offsetHeight)+12;[n,a].forEach((b,c)=>{const p=s[c];b&&p&&(b.style.height=p.height,b.style.flex=p.flex,b.style.overflowY=p.overflowY)}),a.scrollTop=e,!(Math.abs(r-ha)<=2&&D===Ct)&&(ha=r,Ct=D,L.broadcast.sendMessage(V,{tipo:"painel-altura",altura:r,guia:D,token:w},{destination:"LOCAL"}).catch(()=>{}))})}let yt=0;const $=Ko;function oe(t,n){var s;const a=t&&t.type==="IMAGE"?(s=t.image)==null?void 0:s.url:void 0;return a?`<img class="retrato" src="${$(a)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${$(n.slice(0,1).toUpperCase())}</span>`}let pa="jogo",k="";const ta=new Set,ma=new Map;let Fa="",Oa=null,ia=rt[0].id,Ka="",Ca=1,fa="tokens",j=null,Za="",at="tudo",R="",aa=null,ea=null,X=null,Sa,na=!1,U=[8,8],W=0,ra="",tt=null,J=null,ya=null,ba="",Na=null,La=null,va=null;async function ee(){if(La)return La;const n=(await L.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role}));return n.length&&(La=n),n}async function se(){return va||(va=await qo(),va)}function Ht(){return Na||(L.player.getName().then(t=>{t&&(Na=t)}).catch(()=>{}),"Jogador")}let Ra=null,la="",H="",ot=!1,Ea=null,A=null;const ie=t=>({tokenId:t,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",atributoRestritoPersonalizado:null,origem:ct[0],origemCustom:"",profissao:lt[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let I=null;const $a=(t,n)=>t==="Personalizada…"?n.trim():t,_t=t=>["ancestralidade","origem","profissao"].every(n=>$a(t[n],t[`${n}Custom`])!=="")&&za(t)!==void 0,za=t=>Do(t.ancestralidade,t.atributoRestritoPersonalizado,t.ancestralidade==="Personalizada…");function Aa(t,n){return[...t.values()].filter(a=>a.layer==="CHARACTER").filter(a=>{var s;return Da(a,ka(a),n,((s=B(a))==null?void 0:s.tipo)??null)}).sort((a,s)=>(a.name||"").localeCompare(s.name||"","pt-BR"))}function ne(t,n){var s;const a=t.type==="IMAGE"?(s=t.image)==null?void 0:s.url:void 0;return a?`<img class="ficha-token" src="${$(a)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${$(n.slice(0,1).toUpperCase())}</span>`}function Ta(t,n,a,s,e){return`<label class="ficha-rotulo">${n}</label>
  <select class="ficha-campo" data-identidade="${t}">
    ${[...a,"Personalizada…"].map(r=>`<option ${r===s?"selected":""}>${$(r)}</option>`).join("")}
  </select>
  ${s==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${t}"
        maxlength="${F}"
        placeholder="Escreva a sua opção" value="${$(e)}" />`:""}`}function re(t,n){(!A||A.tokenId!==t.id)&&(A=ie(t.id));const a=A;n.papel!=="GM"&&(a.tipo!=="jogador"||a.nivel!==1)&&(a.tipo="jogador",a.nivel=1,a.passo=Math.min(a.passo,4));const s=a.tipo==="ameaca"&&a.nivel>1?5:4,e=`<div class="criacao-passos">${Array.from({length:s},(v,d)=>`<i class="${d<a.passo?"on":""}"></i>`).join("")}</div>`;let r="";if(a.passo===1)r=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${$(t.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      ${n.papel==="GM"?`<button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>`:""}
    </div>
    ${n.papel!=="GM"?'<p class="ficha-dica">Ameaças são criadas pelo mestre.</p>':""}
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(v=>`<button data-criacao-categoria="${v}"
        class="${a.categoria===v?"sel":""}">${oa[v]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)r=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${Ta("ancestralidade","Ancestralidade",Bt,a.ancestralidade,a.ancestralidadeCustom)}
    ${a.ancestralidade==="Personalizada…"?`
    <label class="ficha-rotulo">Atributo restrito dela</label>
    <div class="escolha-4">${_.map(v=>`<button data-criacao-restrito="${v}"
        class="${a.atributoRestritoPersonalizado===v?"sel":""}">${v}</button>`).join("")}
    </div>
    <p class="ficha-dica">O restrito não recebe o ponto de ancestralidade
    na criação; só ponto de redistribuição. Ao evoluir, sem restrição.</p>`:""}
    ${Ta("origem","Origem",ct,a.origem,a.origemCustom)}
    ${Ta("profissao","Profissão",lt,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${ft.map((v,d)=>`<option value="${d}" ${a.kit===d?"selected":""}>${$(v.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const v=$a(a.ancestralidade,a.ancestralidadeCustom),d=za(a)??null,P=1-Ba(a.atributos);r=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">1 ponto de ancestralidade${d?`; ${d} é o restrito de ${$(v)} e não recebe esse ponto — nele só entra redistribuição`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${P}</strong></p>
    <div class="ficha-atributos">${_.map(g=>`
      <div class="ficha-atributo"><span>${g}${g===d?" · restrito":""}</span>
      <b>${a.atributos[g]>0?"+":""}${a.atributos[g]}</b>
      <small>CD ${jt(a.atributos[g])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${g}" ${Lo(a.atributos,g)?"":"disabled"}>−</button>
        <button data-atributo-mais="${g}" ${Ro(a.atributos,g,d)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&s===5){const d=$t(a)-a.pontosPv-a.pontosPm,P=ht(a.nivel),g=Ba(a.atributosPares);r=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${oa[a.categoria]}: distribua os pontos de PV/PM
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
      <span class="chip">${P-g} restantes</span></div>
      <div class="escolha-4">${_.map(x=>{const f=a.atributos[x]+a.atributosPares[x];return`<button data-evolucao-atributo="${x}"
          ${g>=P||f>=4?"disabled":""}>${x} + (${f>0?"+":""}${f})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const v=Jt(a),d=Ft(v,Ut(a),null);r=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${oa[a.categoria]}`}
    · ${$(v.ancestralidade)} · ${$(v.origem)} · ${$(v.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${d.pvMax}</b></div>
      <div>PM<b>${d.pmMax}</b></div><div>PA<b>${d.paMax}</b></div>
      <div>PR<b>${d.parMax}</b></div>
    </div>
    <p class="ficha-dica">${To(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${$(ft[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const b=_t(a),c=za(a),p=c!==void 0&&Gt(a.atributos,c),i=s<5||a.pontosPv+a.pontosPm===$t(a)&&Ba(a.atributosPares)===ht(a.nivel),m=a.passo===1?!0:a.passo===2?b:a.passo===3?p:i;return`${e}${r}
  ${k?`<div class="mensagem">${$(k)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<s?`<button class="controle principal" data-criacao-avancar ${m?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${m?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Ut(t){return{pv:t.atributosPares.FOR+t.atributosPares.DES,pm:t.atributosPares.INT+t.atributosPares.VON}}function Jt(t){const n={...t.atributos};for(const a of _)n[a]+=t.atributosPares[a];return{tipo:t.tipo,categoria:t.tipo==="ameaca"?t.categoria:null,nivel:t.tipo==="jogador"?1:t.nivel,ancestralidade:$a(t.ancestralidade,t.ancestralidadeCustom),origem:$a(t.origem,t.origemCustom),profissao:$a(t.profissao,t.profissaoCustom),atributos:n,pontosPv:t.pontosPv,pontosPm:t.pontosPm,kit:t.tipo==="jogador"?t.kit:null}}function ce(t,n,a){const s=a?"":"disabled",e=(b,c,p,i)=>`
    <span class="mini-recurso" title="${i} ${c}/${p}">
      <span class="mini-rotulo">${i}</span>
      <button class="mini-passo" data-ficha-passo="${t}:${b}:-1" ${s}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${b}"
        style="width:${Math.round(co(c,p)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${t}:${b}"
          value="${c}/${p}" ${s} autocomplete="off" spellcheck="false"
          aria-label="${i} ${c} de ${p}" /></span>
      <button class="mini-passo" data-ficha-passo="${t}:${b}:1" ${s}>+</button>
    </span>`,r=(b,c,p,i)=>`<span class="mini-pips" title="${i} ${c}/${p}">
      <span class="mini-rotulo">${i}</span>${p===0?`<span class="ficha-dica">sem ${i}</span>`:Array.from({length:Math.min(p,6)},(m,v)=>`<button class="mini-pip ${b} ${v<c?"aceso":""}"
            data-ficha-pip="${t}:${b}:${v}" ${s}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${e("pv",n.pv,n.pvMax,"PV")}${e("pm",n.pm,n.pmMax,"PM")}
    <span class="linha-pips">${r("pa",n.pa,n.paMax,"PA")}${r("par",n.par,n.parMax,"PR")}</span>
  </div>`}function et(t,n){return ma.get(t.id)??t.casas??{...Oo,nivel:n.nivel}}function le(t,n,a){const s=a?"":"disabled";if(t.casas&&!ta.has(t.id)){const c=gt(t.casas);return`<div class="casas-resumo">
      <p class="casas-frase">${$(At(t.nome,t.casas))}</p>
      <div class="casas-acoes">
        <button class="casas-usar" data-talento-usar="${t.id}">Usar · ${Pt(t.casas.quando)} + ${c.custo} PM</button>
      </div>
    </div>`}if(!ta.has(t.id))return"";const e=et(t,n),r=gt(e),b=(c,p,i,m)=>`<label class="casa-campo">${p}<select data-casa="${t.id}:${c}" ${s}>${i.map(([v,d])=>`<option value="${v}" ${v===m?"selected":""}>${d}</option>`).join("")}</select></label>`;return`<div class="casas-talento">
    <div class="casas-linha-n">
      ${b("nivel","N do talento",Array.from({length:12},(c,p)=>[String(p+1),String(p+1)]),String(e.nivel))}
      <span>teto <b>${r.teto} PM</b> (${xt(e.nivel)})</span>
      <span>custo <b>${r.custo} PM</b></span>
      <span class="selo-teto ${r.dentroDoTeto?"ok":"acima"}">${r.dentroDoTeto?r.custo>r.teto?"✓ acima do teto só pelo ajuste PM":"✓ dentro do teto":"⚠ acima do teto — não salva"}</span>
    </div>
    <div class="casas-grade">
      ${b("quando","Quando",[["propria","própria · 1 PA"],["propria-2pa","própria · 2 PA"],["reacao","reação · 1 PR"]],e.quando)}
      ${b("alcance","alcance",[["curto","curto (até 6q)"],["medio","médio (até 12q)"],["longo","longo (até 18q)"]],e.alcance)}
      ${b("alvoTipo","alvos",[["si","em si"],["aliados","aliados"],["ameacas","ameaças"]],e.alvoTipo)}
      ${b("alvoNumero","número de alvos",[["1","1"],["2","2"],["3","3"],["4","4"]],String(e.alvoNumero))}
      ${b("atributo","testa",[["sem-teste","sem teste"],..._.map(c=>[c,c])],e.atributo)}
      ${b("danoFaces","se falhar",[["0","sem dano"],...dt.map(c=>[String(c),`dano d${c}`])],String(e.danoFaces))}
      ${b("condicao","condição",[["sem","sem condição"],["leve","leve"],["media","média"],["grave","grave"],["personalizada","personalizada"]],e.condicao)}
      ${b("efeito","efeito",[["nenhum","sem efeito"],["vantagem","vantagem"],["desvantagem","desvantagem"]],e.efeito)}
      ${b("bloqueiosGratuitos","bloqueio gratuito",[["0","não fornece"],["1","fornece 1/turno · +1 PM"],["2","fornece 2/turno · +2 PM"]],String(e.bloqueiosGratuitos??0))}
      ${b("ajustePm","PM",Array.from({length:11},(c,p)=>{const i=p-5;return[String(i),i===0?"0 PM":`${i>0?"+":"−"}${Math.abs(i)} PM`]}),String(e.ajustePm))}
      ${b("duracao","duração",[["instantanea","instantânea"],["proximo-turno","início do próximo turno"],["sustentado","sustentado"]],e.duracao)}
      ${e.duracao==="sustentado"?b("sustentacaoPm","sustentar (PM/turno)",Array.from({length:6},(c,p)=>[String(p),`${p} PM`]),String(e.sustentacaoPm??0)):""}
    </div>
    ${e.condicao==="personalizada"?`<div class="casas-grade">
      <label class="casa-campo">Nome da condição<input
        data-casa-nome="${t.id}" maxlength="${F}"
        placeholder="ex.: Congelado" value="${$(e.condicaoNome)}" ${s} /></label>
      ${b("gravidade","gravidade (preço)",[["leve","leve"],["media","média"],["grave","grave"]],e.gravidade)}
    </div>`:""}
    <p class="casas-frase">${$(At(t.nome,e))}</p>
    <p class="casas-conta">Conta aberta: dano ${r.dano} + condição ${r.condicao}
      + alcance ${r.alcance} + alvos extras ${r.alvos} + efeito ${r.efeito} + bloqueio gratuito ${r.bloqueios} ${r.ajuste>=0?"+":"−"} PM ${Math.abs(r.ajuste)} = <b>${r.custo} PM</b>
      · teto ${xt(e.nivel)}: ${r.teto} PM
      <span class="selo-teto ${r.dentroDoTeto?"ok":"acima"}">${r.dentroDoTeto?"✓ dentro do teto":"⚠ acima do teto"}</span></p>
    <div class="casas-acoes">
      <button class="balao-principal casas-usar" data-talento-usar="${t.id}"
        ${t.casas&&r.dentroDoTeto?"":"disabled"}>Usar · ${Pt(e.quando)} + ${r.custo} PM</button>
      <button data-casas-pronto="${t.id}"
        ${a&&r.dentroDoTeto?"":"disabled"}>Pronto</button>
      ${t.casas?`<button data-casas-remover="${t.id}" ${s}>Remover macro</button>`:""}
    </div>
  </div>`}function de(t,n){const a=n?"":"disabled",s=t.talentos.length>=Xa;return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${n&&!s?"":"disabled"}
      title="${s?`Limite de ${Xa} talentos`:"Acrescentar talento"}"
      aria-label="Acrescentar talento">+</button></div>`+t.talentos.map((e,r)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${e.id}" value="${$(e.nome)}"
        maxlength="${F}"
        placeholder="Nome do talento" ${a} />
      <span class="tal-tools">
        ${ta.has(e.id)?`<button class="iconbtn" data-casas-fechar="${e.id}"
          title="Colapsar macro" aria-label="Colapsar macro">⚙</button>`:`<button class="iconbtn" data-casas-abrir="${e.id}" ${a}
          title="${e.casas?"Ajustar macro":"Macro"}"
          aria-label="${e.casas?"Ajustar macro":"Macro"}">⚙</button>`}
        <button class="iconbtn" data-talento-mostrar="${e.id}"
          ${e.nome.trim()||e.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${e.id}" ${r===0||!n?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${e.id}" ${r===t.talentos.length-1||!n?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${e.id}" ${a} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${e.id}"
      maxlength="${ga}"
      placeholder="Texto editável do talento" ${a}>${$(e.texto)}</textarea>
    ${le(e,t,n)}
  </div>`).join("")}function ue(t,n){const a=n?"":"disabled",s=t.equipamentos.length>=Ya;return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${n&&!s?"":"disabled"}
      title="${s?`Limite de ${Ya} equipamentos`:"Acrescentar equipamento"}"
      aria-label="Acrescentar equipamento">+</button></div>`+t.equipamentos.map(e=>{const r=e.macro??{ataque:"sem",alcance:"curto",danoFaces:0,bloqueioFaces:0,bloqueiosGratuitos:0},b=(p,i,m,v)=>`<label class="casa-campo">${i}<select data-equip-macro="${e.id}:${p}" ${a}>${m.map(([d,P])=>`<option value="${d}" ${d===v?"selected":""}>${P}</option>`).join("")}</select></label>`,c=[["0","sem"],...dt.map(p=>[String(p),`d${p}`])];return`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${e.id}" value="${$(e.nome)}"
      maxlength="${F}" ${a} />
    ${e.macro?`<button class="iconbtn" data-equip-mostrar="${e.id}"
      title="Abrir cartão do item no canto inferior esquerdo (fecha a ficha)"
      aria-label="Abrir cartão do item">💬</button>`:""}
    <button class="iconbtn" data-equip-excluir="${e.id}" ${a} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${e.id}"
    maxlength="${ga}"
    placeholder="Descrição do equipamento" ${a}>${$(e.descricao)}</textarea>
  <div class="casas-grade">
    ${b("ataque","ataque",[["sem","sem ataque"],..._.map(p=>[p,p])],r.ataque)}
    ${b("alcance","alcance",[["curto","curto (até 6q)"],["medio","médio (até 12q)"],["longo","longo (até 18q)"]],r.alcance)}
    ${b("danoFaces","dano",c,String(r.danoFaces))}
    ${b("bloqueioFaces","bloqueio",c,String(r.bloqueioFaces))}
    ${b("bloqueiosGratuitos","bloq. gratuitos (escudo)",[["0","sem escudo"],["1","escudo leve · 1/turno"],["2","escudo pesado · 2/turno"]],String(r.bloqueiosGratuitos))}
  </div>
  <div class="casas-acoes">
    ${r.ataque!=="sem"?`<button data-equip-usar="${e.id}:ataque" ${a}>⚔ Ataque · 1 PA</button>`:""}
    ${r.danoFaces?`<button data-equip-usar="${e.id}:dano" ${a}>💥 Dano d${r.danoFaces}</button>`:""}
    ${r.bloqueioFaces?`<button data-equip-usar="${e.id}:bloqueio" ${a}>🛡 Bloqueio d${r.bloqueioFaces}</button>`:""}
  </div>
  </div>`}).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+Fo.map(({categoria:e,condicao:r})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${e}</b><small>${r}</small></div>
    <select data-riqueza="${e}" ${a}>${Go.map(b=>`<option ${t.riquezas[e]===b?"selected":""}>${b}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${e}"
      ${n&&t.riquezas[e]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${e} (${t.riquezas[e]}) no popup"
      aria-label="Rolar Riqueza ${e}">🎲</button></div>`).join("")}function pe(t,n){const a=n?"":"disabled",s=t.notas.length>=Qa;return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${n&&!s?"":"disabled"}
      title="${s?`Limite de ${Qa} notas`:"Acrescentar nota"}"
      aria-label="Acrescentar nota">+</button></div>`+(t.notas.length?t.notas.map((e,r)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${e.id}" value="${$(e.titulo)}"
        maxlength="${F}"
        placeholder="Título da nota" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${e.id}" ${r===0||!n?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${e.id}" ${r===t.notas.length-1||!n?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${e.id}" ${a} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${e.id}"
      maxlength="${ga}"
      placeholder="Texto da nota" ${a}>${$(e.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function me(t,n){(!I||I.tokenId!==t.id)&&(I={tokenId:t.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=I,s=n.nivel+1,e=Io(n),r=2-a.pontosPv-a.pontosPm,b=r===0&&(!e||a.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${s}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${n.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${r} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${r<=0?"disabled":""}>PV + (${a.pontosPv})</button>
      <button data-subida-pm ${r<=0?"disabled":""}>PM + (${a.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${e?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${_.map(c=>`<button data-subida-atributo="${c}" class="${a.atributo===c?"sel":""}"
        ${n.atributos[c]>=4?"disabled":""}>${c} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      maxlength="${F}"
      value="${$(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      maxlength="${ga}"
      placeholder="Texto editável">${$(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${b?"":"disabled"}>Aplicar N ${s}</button></div>
  </div>`}function be(t,n,a,s=[]){const e=da("ficha"),r=document.activeElement;if(!ot&&r&&e.contains(r)&&["INPUT","TEXTAREA","SELECT"].includes(r.tagName))return;ot=!1;const b=Aa(t,n);w=So(w,a,b.map(d=>d.id));const c=w?t.get(w):void 0,p=b.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${b.map(d=>`<option value="${d.id}"
        ${d.id===w?"selected":""}>${$(d.name||"Token")}</option>`).join("")}
    </select>`:"";let i;if(!c)i=`<p class="vazio grande">Nenhum token acessível na cena.
      ${n.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const d=B(c);if(!d)i=re(c,n);else{const P=ca(c)??{...kt},g=Da(c,P.donoId,n,d.tipo),x=pa==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${d.exaustao}</span>${d.vantagem?`<span class="chip chip-vantagem">🔺 Vantagem${g?' <button data-vantagem-remover aria-label="Remover vantagem">×</button>':""}</span>`:""}${d.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem${g?' <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>':""}</span>`:""}${(d.condicoes??[]).map(f=>`<span class="chip chip-condicao" title="${$(f.fonte)} · ${$(wt(f.duracao))}">${$(f.nome)}${g?` <button data-condicao-remover="${f.id}" aria-label="Remover condição">×</button>`:""}</span>`).join("")}</div></div>
          ${de(d,g)}`:pa==="personagem"?(n.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${P.donoId?"":"selected"}>Mestre</option>
            ${s.filter(f=>f.role!=="GM").map(f=>`<option value="${f.id}" ${P.donoId===f.id?"selected":""}>${$(f.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(f=>{const S=f==="ancestralidade"?Bt:f==="origem"?ct:lt,M=d[f],y=Ra===f||!S.includes(M),G=f==="ancestralidade"?"Ancestralidade":f==="origem"?"Origem":"Profissão";return Ta(`ficha-${f}`,G,S,y?"Personalizada…":M,y?M:"")+`<textarea class="ficha-campo rp" data-rp="${f}"
              maxlength="${ga}"
              placeholder="RP — como ${G.toLowerCase()} aparece no personagem"
              ${g?"":"disabled"}>${$(d.rp[f])}</textarea>`}).join(""):pa==="itens"?ue(d,g):pe(d,g);i=`
      <div class="ficha-cabecalho">
        ${ne(c,c.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${$(c.name||"")}"
            maxlength="${F}"
            ${g?"":"disabled"} aria-label="Nome" />
          <span class="sub">${$(d.ancestralidade)} · ${$(d.origem)} · ${$(d.profissao)}</span>
          <span class="sub">${d.tipo==="jogador"?"Jogador":`Ameaça · ${oa[d.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${d.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${g?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${d.xp}/10</span>
            <button data-xp-mais ${g?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${ce(c.id,P,g)}
      <div class="ficha-atributos">${_.map(f=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${f}" ${g?"":"disabled"}
          title="Rolar ${f} (abre o popup de rolagem, padrão ${Vo})"
          aria-label="Rolar ${f} ${d.atributos[f]>0?"+":""}${d.atributos[f]} ">
        <span>${f} 🎲</span>
        <b>${d.atributos[f]>0?"+":""}${d.atributos[f]}</b>
        <small>CD ${jt(d.atributos[f])}</small></button>`).join("")}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${d.exaustao>0?`−${d.exaustao} degrau${d.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${g?"":"disabled"}>−</button>
          <b>${d.exaustao}</b>
          <button data-exaustao-mais ${g?"":"disabled"}>+</button>
        </span></div>
      ${yo(d)&&g?me(c,d):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([f,S])=>`<button data-subguia="${f}" class="${pa===f?"on":""}">${S}</button>`).join("")}
      </div>
      ${x}`}}const m=`<div class="ficha">${p}${i}
    ${k&&c&&B(c)?`<div class="mensagem">${$(k)}</div>`:""}</div>`;if(m===la)return;la=m;const v=e.scrollTop;e.innerHTML=m,e.scrollTop=v,ve(t,n)}function q(t=!1){la="",t&&(ot=!0),z()}function ve(t,n){var f,S,M,y,G,Y,pt;const a=da("ficha"),s=(o,u)=>a.querySelectorAll(o).forEach(l=>l.addEventListener("click",()=>u(l))),e=w?t.get(w):void 0;if((f=a.querySelector("#ficha-token"))==null||f.addEventListener("change",o=>{w=o.target.value,A=null,I=null,k="",q(!0)}),!e)return;const r=e.id,b=e,c=async(o,u="Só o dono do token ou o mestre edita esta ficha.")=>{const l=await qa(r,(h,E)=>h?o(h,E):null,n).catch(()=>({ok:!1,truncou:!1}));k=l.ok?l.truncou?"Texto longo demais: foi truncado no limite da ficha.":"":u,q()},p=async o=>{k=await zt(r,o,n).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",q()};s("[data-criacao-tipo]",o=>{A&&(A.tipo=o.dataset.criacaoTipo,A.tipo==="jogador"&&(A.nivel=1),q())}),s("[data-criacao-categoria]",o=>{A&&(A.categoria=o.dataset.criacaoCategoria),q()}),s("[data-criacao-restrito]",o=>{A&&(A.atributoRestritoPersonalizado=o.dataset.criacaoRestrito),q()}),(S=a.querySelector("#criacao-nivel"))==null||S.addEventListener("change",o=>{A&&(A.nivel=Math.max(1,Math.min(12,Math.round(Number(o.target.value))||1))),q()}),a.querySelectorAll("[data-identidade]").forEach(o=>o.addEventListener("change",()=>{const u=o.dataset.identidade;if(u.startsWith("ficha-")){const l=u.slice(6);o.value!=="Personalizada…"?(Ra=null,c(h=>({ficha:{...h,[l]:o.value}}))):(Ra=l,Ea=u,q(!0));return}A&&(A[u]=o.value,o.value==="Personalizada…"&&(Ea=u),q(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(o=>{Ea===o.dataset.identidadeCustom&&(Ea=null,o.focus(),o.select()),o.addEventListener("input",()=>{const u=o.dataset.identidadeCustom;if(u.startsWith("ficha-")||!A)return;A[`${u}Custom`]=o.value;const l=a.querySelector("[data-criacao-avancar]");l&&(l.disabled=!_t(A))}),o.addEventListener("change",()=>{const u=o.dataset.identidadeCustom;if(u.startsWith("ficha-")){const l=u.slice(6);o.value.trim()&&(Ra=null,c(h=>({ficha:{...h,[l]:o.value.trim()}})));return}A&&(A[`${u}Custom`]=o.value)})}),(M=a.querySelector("#criacao-kit"))==null||M.addEventListener("change",o=>{A&&(A.kit=Number(o.target.value))}),s("[data-atributo-mais]",o=>{A&&(A.atributos[o.dataset.atributoMais]+=1),q()}),s("[data-atributo-menos]",o=>{A&&(A.atributos[o.dataset.atributoMenos]-=1),q()}),s("[data-evolucao-pv]",()=>{A&&(A.pontosPv+=1),q()}),s("[data-evolucao-pm]",()=>{A&&(A.pontosPm+=1),q()}),s("[data-evolucao-pv-menos]",()=>{A&&(A.pontosPv-=1),q()}),s("[data-evolucao-pm-menos]",()=>{A&&(A.pontosPm-=1),q()}),s("[data-evolucao-atributo]",o=>{A&&(A.atributosPares[o.dataset.evolucaoAtributo]+=1),q()}),s("[data-evolucao-refazer]",()=>{A&&(A.pontosPv=0,A.pontosPm=0,A.atributosPares={FOR:0,DES:0,INT:0,VON:0}),q()}),s("[data-criacao-voltar]",()=>{A&&(A.passo-=1),q()}),s("[data-criacao-avancar]",()=>{A&&(A.passo+=1),k="",q()}),s("[data-criacao-criar]",async()=>{if(!A)return;const o=A,u=Jt(o),l=za(o);if(l===void 0||!Gt(o.atributos,l)){k="Confira os atributos: 1 ponto de ancestralidade fora do restrito (redistribuição pode ir nele).",q();return}if(!zo(u,n.papel)){k="Só o mestre cria Ameaça ou ficha acima do N1.",q();return}let h=!1;const E=await qa(r,(C,T)=>{if(C)return null;h=u.tipo==="ameaca"&&!!T.donoId;const K=u.tipo==="ameaca"?null:T.donoId??(n.papel==="PLAYER"?n.id:null);return{ficha:wo(u),recursos:Ft(u,Ut(o),K)}},n).catch(()=>({ok:!1,truncou:!1}));k=E.ok?h?"Ameaça criada sem dono: só o mestre acessa a ficha dela.":"":"Não deu para criar: a ficha já existe ou sem permissão.",E.ok&&(A=null),q()}),s("[data-subguia]",o=>{pa=o.dataset.subguia,q()}),(y=a.querySelector("#ficha-dono"))==null||y.addEventListener("change",o=>{const u=o.target.value||null;c((l,h)=>({ficha:l,recursos:{...h,donoId:u}}))}),(G=a.querySelector("#ficha-nome"))==null||G.addEventListener("change",o=>{const u=o.target.value;c(l=>({ficha:l,nome:u}))}),s("[data-xp-mais]",()=>c(o=>({ficha:{...o,xp:o.xp+1}}))),s("[data-xp-menos]",()=>c(o=>({ficha:{...o,xp:Math.max(0,o.xp-1)}}))),s("[data-exaustao-mais]",()=>c(o=>({ficha:{...o,exaustao:o.exaustao+1}}))),s("[data-exaustao-menos]",()=>c(o=>({ficha:{...o,exaustao:Math.max(0,o.exaustao-1)}}))),s("[data-ficha-passo]",o=>{const[,u,l]=o.dataset.fichaPasso.split(":");p(h=>lo(h,u,Number(l)))}),s("[data-ficha-pip]",o=>{const[,u,l]=o.dataset.fichaPip.split(":");p(h=>uo(h,u,Number(l)))}),a.querySelectorAll("[data-ficha-valor]").forEach(o=>{let u=!1;const l=()=>{if(u)return;u=!0;const[,h]=o.dataset.fichaValor.split(":"),E=o.value;o.blur(),p(C=>po(C,h,E)??C)};o.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),l()),h.key==="Escape"&&(u=!0,o.blur(),q())}),o.addEventListener("blur",l)}),s("[data-talento-mostrar]",async o=>{var mt,bt;const u=o.dataset.talentoMostrar,h=(await Ot()).get(r),E=B(h),C=E==null?void 0:E.talentos.find(Qt=>Qt.id===u);if(!h||!E||!C)return;if(!Da(h,ka(h),n,E.tipo)){k="Você não acessa esta ficha.",q();return}const T=(mt=a.querySelector(`[data-talento-nome="${u}"]`))==null?void 0:mt.value,K=(bt=a.querySelector(`[data-talento-texto="${u}"]`))==null?void 0:bt.value,ua=(T??C.nome).trim(),Xt=K??C.texto,Yt=ua||"Talento";await L.broadcast.sendMessage(V,{tipo:"talento-balao",tokenId:r,titulo:Yt,texto:Xt,registrarLog:!0,talentoId:u},{destination:"LOCAL"}).catch(()=>{})});const i=o=>c(u=>({ficha:{...u,talentos:o([...u.talentos])}}));s("[data-condicao-remover]",o=>c(u=>({ficha:{...u,condicoes:(u.condicoes??[]).filter(l=>l.id!==o.dataset.condicaoRemover)}}))),s("[data-casas-abrir]",o=>{ta.add(o.dataset.casasAbrir),q()}),s("[data-casas-fechar]",o=>{ta.delete(o.dataset.casasFechar),q()}),s("[data-casas-pronto]",o=>{const u=o.dataset.casasPronto,l=B(b),h=l==null?void 0:l.talentos.find(C=>C.id===u);if(!l||!h)return;const E=et(h,l);if(!Et(E)){k="Acima do teto pelo N: não salvou.",q();return}ta.delete(u),ma.delete(u),i(C=>C.map(T=>T.id===u?{...T,casas:E}:T))}),s("[data-casas-remover]",o=>{ma.delete(o.dataset.casasRemover),i(u=>u.map(l=>l.id===o.dataset.casasRemover?{...l,casas:void 0}:l))}),s("[data-talento-usar]",async o=>{o.disabled=!0,await L.broadcast.sendMessage(V,{tipo:"talento-usar",tokenId:r,talentoId:o.dataset.talentoUsar},{destination:"LOCAL"}).catch(()=>{})});const m=(o,u,l)=>{const h=B(b),E=h==null?void 0:h.talentos.find(K=>K.id===o);if(!h||!E)return;const T={...et(E,h)};if(u==="nivel"?T.nivel=Number(l)||1:u==="danoFaces"?T.danoFaces=Number(l)||0:u==="bloqueiosGratuitos"?T.bloqueiosGratuitos=Math.max(0,Math.min(2,Number(l)||0)):u==="ajustePm"?T.ajustePm=Math.max(-5,Math.min(5,Number(l)||0)):u==="alvoNumero"?T.alvoNumero=Math.max(1,Math.min(4,Number(l)||1)):u==="alvoTipo"?(T.alvoTipo=l,T.alvoTipo==="si"&&(T.alvoNumero=1)):u==="condicaoNome"?T.condicaoNome=l:T[u]=l,!Et(T)){ma.set(o,T),k="Acima do teto pelo N: não salvou.",q(!0);return}ma.set(o,T),i(K=>K.map(ua=>ua.id===o?{...ua,casas:T}:ua)),q(!0)};a.querySelectorAll("[data-casa]").forEach(o=>o.addEventListener("change",()=>{const[u,l]=o.dataset.casa.split(":");m(u,l,o.value)})),a.querySelectorAll("[data-casa-nome]").forEach(o=>o.addEventListener("change",()=>m(o.dataset.casaNome,"condicaoNome",o.value))),s("[data-talento-mais]",()=>{const o=sa("talento");ta.add(o),i(u=>u.length>=Xa?u:[...u,{id:o,nome:"",texto:""}])}),s("[data-talento-excluir]",o=>i(u=>u.filter(l=>l.id!==o.dataset.talentoExcluir)));const v=(o,u)=>i(l=>{const h=l.findIndex(C=>C.id===o),E=h+u;return h<0||E<0||E>=l.length||([l[E],l[h]]=[l[h],l[E]]),l});s("[data-talento-cima]",o=>v(o.dataset.talentoCima,-1)),s("[data-talento-baixo]",o=>v(o.dataset.talentoBaixo,1)),s("[data-vantagem-remover]",()=>c(o=>({ficha:{...o,vantagem:!1}}))),s("[data-desvantagem-remover]",()=>c(o=>({ficha:{...o,desvantagem:!1}})));const d=o=>{var E,C;const u=a.querySelector(`[data-talento-mostrar="${o}"]`);if(!u)return;const l=((E=a.querySelector(`[data-talento-nome="${o}"]`))==null?void 0:E.value)??"",h=((C=a.querySelector(`[data-talento-texto="${o}"]`))==null?void 0:C.value)??"";u.disabled=!(l.trim()||h.trim())};a.querySelectorAll("[data-talento-nome]").forEach(o=>{o.addEventListener("input",()=>d(o.dataset.talentoNome)),o.addEventListener("change",()=>i(u=>u.map(l=>l.id===o.dataset.talentoNome?{...l,nome:o.value}:l)))}),a.querySelectorAll("[data-talento-texto]").forEach(o=>{o.addEventListener("input",()=>d(o.dataset.talentoTexto)),o.addEventListener("change",()=>i(u=>u.map(l=>l.id===o.dataset.talentoTexto?{...l,texto:o.value}:l)))}),a.querySelectorAll("[data-rp]").forEach(o=>o.addEventListener("change",()=>c(u=>({ficha:{...u,rp:{...u.rp,[o.dataset.rp]:o.value}}})))),s("[data-equip-mais]",()=>c(o=>({ficha:{...o,equipamentos:o.equipamentos.length>=Ya?o.equipamentos:[...o.equipamentos,{id:sa("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),s("[data-equip-excluir]",o=>c(u=>({ficha:{...u,equipamentos:u.equipamentos.filter(l=>l.id!==o.dataset.equipExcluir)}}))),a.querySelectorAll("[data-equip-nome]").forEach(o=>o.addEventListener("change",()=>c(u=>({ficha:{...u,equipamentos:u.equipamentos.map(l=>l.id===o.dataset.equipNome?{...l,nome:o.value}:l)}})))),a.querySelectorAll("[data-equip-descricao]").forEach(o=>o.addEventListener("change",()=>c(u=>({ficha:{...u,equipamentos:u.equipamentos.map(l=>l.id===o.dataset.equipDescricao?{...l,descricao:o.value}:l)}})))),a.querySelectorAll("[data-equip-macro]").forEach(o=>o.addEventListener("change",()=>{const[u,l]=o.dataset.equipMacro.split(":");c(h=>({ficha:{...h,equipamentos:h.equipamentos.map(E=>{if(E.id!==u)return E;const C={ataque:"sem",alcance:"curto",danoFaces:0,bloqueioFaces:0,bloqueiosGratuitos:0,...E.macro};return l==="ataque"?C.ataque=o.value:l==="alcance"?C.alcance=o.value:l==="danoFaces"?C.danoFaces=Number(o.value)||0:l==="bloqueioFaces"?C.bloqueioFaces=Number(o.value)||0:l==="bloqueiosGratuitos"&&(C.bloqueiosGratuitos=Number(o.value)||0),{...E,macro:C}})}})).then(()=>q(!0))})),s("[data-equip-mostrar]",async o=>{await L.broadcast.sendMessage(V,{tipo:"item-balao",tokenId:r,equipId:o.dataset.equipMostrar},{destination:"LOCAL"}).catch(()=>{})}),s("[data-equip-usar]",async o=>{o.disabled=!0;const[u,l]=o.dataset.equipUsar.split(":");await L.broadcast.sendMessage(V,{tipo:"item-macro-usar",tokenId:r,equipId:u,acao:l},{destination:"LOCAL"}).catch(()=>{})}),a.querySelectorAll("[data-riqueza]").forEach(o=>o.addEventListener("change",()=>{c(u=>({ficha:{...u,riquezas:{...u.riquezas,[Number(o.dataset.riqueza)]:o.value}}})).then(()=>q(!0))}));const P=o=>c(u=>({ficha:{...u,notas:o([...u.notas])}}));s("[data-nota-mais]",()=>P(o=>o.length>=Qa?o:[...o,{id:sa("nota"),titulo:"",texto:""}])),s("[data-nota-excluir]",o=>P(u=>u.filter(l=>l.id!==o.dataset.notaExcluir)));const g=(o,u)=>P(l=>{const h=l.findIndex(C=>C.id===o),E=h+u;return h<0||E<0||E>=l.length||([l[E],l[h]]=[l[h],l[E]]),l});s("[data-nota-cima]",o=>g(o.dataset.notaCima,-1)),s("[data-nota-baixo]",o=>g(o.dataset.notaBaixo,1)),a.querySelectorAll("[data-nota-titulo]").forEach(o=>o.addEventListener("change",()=>P(u=>u.map(l=>l.id===o.dataset.notaTitulo?{...l,titulo:o.value}:l)))),a.querySelectorAll("[data-nota-texto]").forEach(o=>o.addEventListener("change",()=>P(u=>u.map(l=>l.id===o.dataset.notaTexto?{...l,texto:o.value}:l))));const x=(o,u={})=>{var h,E;const l=B(b);if(l){if(!Da(b,ka(b),n,l.tipo)){k="Você não acessa esta ficha.",q(!0);return}Ht(),L.broadcast.sendMessage(V,{tipo:"abrir-popup-rolagem",tokenId:r,nome:b.name||"Token",atributo:o,atributos:l.atributos,tipoRolagem:u.tipoRolagem??"teste",dadoRiqueza:u.dadoRiqueza??0,categoriaRiqueza:u.categoriaRiqueza??"",riquezas:Object.entries(l.riquezas).filter(([,C])=>C!=="—").map(([C,T])=>`${C}:${T.slice(1)}`).join(","),pa:((h=ca(b))==null?void 0:h.pa)??0,par:((E=ca(b))==null?void 0:E.par)??0,soMestre:!b.visible||l.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};s("[data-atributo-rolar]",o=>x(o.dataset.atributoRolar)),s("[data-riqueza-rolar]",o=>{const u=Number(o.dataset.riquezaRolar),l=B(b),h=l==null?void 0:l.riquezas[u];x(null,{tipoRolagem:"riqueza",dadoRiqueza:h&&h!=="—"?Number(h.slice(1)):0,categoriaRiqueza:String(u)})}),s("[data-subida-pv]",()=>{I&&(I.pontosPv+=1),q()}),s("[data-subida-pm]",()=>{I&&(I.pontosPm+=1),q()}),s("[data-subida-pv-menos]",()=>{I&&(I.pontosPv-=1),q()}),s("[data-subida-pm-menos]",()=>{I&&(I.pontosPm-=1),q()}),s("[data-subida-atributo]",o=>{I&&(I.atributo=o.dataset.subidaAtributo),q()}),(Y=a.querySelector("#subida-talento-nome"))==null||Y.addEventListener("input",o=>{I&&(I.talentoNome=o.target.value)}),(pt=a.querySelector("#subida-talento-texto"))==null||pt.addEventListener("input",o=>{I&&(I.talentoTexto=o.target.value)}),s("[data-subida-depois]",()=>{I=null,q()}),s("[data-subida-aplicar]",async()=>{var l,h;if(!I)return;const o=I;o.talentoNome=((l=a.querySelector("#subida-talento-nome"))==null?void 0:l.value)??"",o.talentoTexto=((h=a.querySelector("#subida-talento-texto"))==null?void 0:h.value)??"";const u=await qa(r,(E,C)=>E?jo(E,C,o):null,n).catch(()=>({ok:!1,truncou:!1}));k=u.ok?"":"Subida recusada: confira pontos e atributo.",u.ok&&(I=null),q()})}function ja(){try{return window.localStorage}catch{return null}}function O(){return j===null&&(j=vo(ja())),j}function fe(){return Sa===void 0&&(Sa=Po(ja())),Sa}function Ga(t){Sa=t,na=!1,fo(ja(),t)}const Va=`Biblioteca cheia (${Dt} fichas): não salvou. Apague alguma ficha antes de salvar outra.`;function Z(){const t=$o(ja(),j??[]);return t||(R="Não deu para guardar no aparelho (armazenamento cheio ou bloqueado). Exporte o arquivo para não perder."),t}function N(){H="",z()}function $e(t,n){const a=B(t);if(!a)return null;const s=ca(t)??{...kt};return nt({id:sa("biblioteca"),nome:t.name||"Token",ficha:a,recursos:{...s,donoId:s.donoId},imagem:Ia(t)?t.image:null,grade:Ia(t)?t.grid:null,escala:t.scale,rotacao:t.rotation})}function he(t){return nt({id:sa("biblioteca"),nome:t.name||"Token",ficha:t.metadata[it],recursos:t.metadata[Tt],imagem:Ia(t)?t.image:null,grade:Ia(t)?t.grid:null,escala:t.scale,rotacao:t.rotation})}const Nt={url:"https://ilsanfer.github.io/Degraus-de-Dados/icon.png",mime:"image/png",width:200,height:200};function Lt(t,n,a,s,e,r){const{grade:b,escala:c}=Ao(t,Nt),i=Zt(t.imagem??Nt,b).name(n).layer("CHARACTER").position(r).scale(c).rotation(t.rotacao).visible(e).build();return i.metadata[it]=Bo({...a,tokenId:i.id}),i.metadata[Tt]=mo(s),i}function ge(t){return t.imagem?`<img class="retrato" src="${$(t.imagem.url)}" alt="" loading="lazy" decoding="async" />`:`<span class="retrato retrato-letra">${$(t.nome.slice(0,1).toUpperCase())}</span>`}function Ae(t){const n=t.ficha,a=t.recursos,s=(e,r,b,c,p)=>`
    <label class="bib-campo">${r}
      <input type="number" data-bib-editar="${e}" value="${b}"
        min="${c}" max="${p}" /></label>`;return`<div class="ficha-cartao bib-editor">
    <div class="linha-espaco"><strong>Editar guardada</strong>
      <span class="chip">${n.tipo==="jogador"?"Jogador":`Ameaça · ${oa[n.categoria??"comum"]}`}</span></div>
    <p class="ficha-dica">Editar a guardada não mexe nos tokens já em cena.
      Talentos, equipamentos e notas ficam como estão — ajuste-os
      invocando, editando na ficha e salvando de novo.</p>
    <label class="ficha-rotulo">Nome</label>
    <input class="ficha-campo" data-bib-editar="nome"
      maxlength="${F}" value="${$(t.nome)}" />
    <div class="bib-grade">
      ${s("nivel","N",n.nivel,1,12)}
      ${s("xp","XP",n.xp,0,999)}
      ${s("exaustao","Exaustão",n.exaustao,0,99)}
      ${_.map(e=>s(`atributo-${e}`,e,n.atributos[e],-1,4)).join("")}
    </div>
    ${["ancestralidade","origem","profissao"].map(e=>`
      <label class="ficha-rotulo">${e==="ancestralidade"?"Ancestralidade":e==="origem"?"Origem":"Profissão"}</label>
      <input class="ficha-campo" data-bib-editar="${e}"
        maxlength="${F}" value="${$(n[e])}" />`).join("")}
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
  </div>`}function Pe(){const t=fe();if(!t)return"";const n=a=>`<li>${$(a.origem)}${a.posicao?` · registro ${a.posicao}`:""}${a.nome?` · “${$(a.nome)}”`:""}${a.id?` · id ${$(a.id)}`:""} — ${$(a.motivo)}</li>`;return`<div class="ficha-cartao bib-resumo">
    <div class="linha-espaco"><strong>Última importação</strong>
      <button class="controle" data-bib-resumo-dispensar>Dispensar</button>
    </div>
    ${t.linhas.map(a=>`<p class="ficha-dica">${$(a)}</p>`).join("")}
    ${t.totalRecusadas?`<div class="ficha-acoes">
      <button class="controle" data-bib-resumo-recusadas
        aria-expanded="${na}">${na?"Esconder recusadas":`Ver recusadas (${t.totalRecusadas})`}</button>
    </div>`:""}
    ${na&&t.recusadas.length?`<ul class="bib-recusadas">${t.recusadas.map(n).join("")}</ul>${t.totalRecusadas>t.recusadas.length?`<p class="ficha-dica">…e mais ${t.totalRecusadas-t.recusadas.length} recusada(s) além das listadas.</p>`:""}`:""}
  </div>`}function xe(t,n,a){const s=O(),e=Ja(s,n,Za,at),r=(a==null?void 0:a.length)===1?t.get(a[0]):void 0,b=!!r&&Aa(t,n).some(i=>i.id===r.id)&&!!B(r),c=[["tudo","Tudo"],["jogadores","Jogadores"],["ameacas","Ameaças"],["chefes","Chefes"]],p=e.map(i=>{const m=i.ficha,v=i.recursos;return`<div class="bastidor-linha bib-linha">
      ${ge(i)}
      <span class="bastidor-textos">
        <span class="nome">${$(i.nome)}</span>
        <span class="sub">${m.tipo==="jogador"?"Jogador":`Ameaça · ${oa[m.categoria??"comum"]}`} · N ${m.nivel}
          · PV ${v.pv}/${v.pvMax} · PM ${v.pm}/${v.pmMax}
          · PA ${v.pa}/${v.paMax} · PR ${v.par}/${v.parMax}</span>
      </span>
      <span class="bib-acoes">
        <button class="controle principal" data-bib-invocar="${i.id}">Invocar</button>
        <button class="controle" data-bib-editar-abrir="${i.id}">Editar</button>
        ${ea===i.id?`<button class="controle bib-apagar" data-bib-apagar-confirmar="${i.id}">Apagar mesmo</button>
             <button class="controle" data-bib-apagar-cancelar>Não</button>`:`<button class="controle" data-bib-apagar="${i.id}">Apagar</button>`}
      </span>
    </div>${aa===i.id?Ae(i):""}`}).join("");return`
    <button class="controle principal bib-largo" data-bib-salvar-selecionado
      ${b?"":"disabled"}>
      Salvar ficha do token selecionado</button>
    ${b?"":`<p class="ficha-dica">Selecione um token com ficha
      na mesa para salvar aqui.</p>`}
    ${X?`<div class="ficha-cartao">
      <p class="ficha-dica">Já existe “${$(X.nome)}”
        na biblioteca. Substituir a guardada ou salvar nova cópia?</p>
      <div class="ficha-acoes">
        <button class="controle" data-bib-salvar-cancelar>Cancelar</button>
        <button class="controle" data-bib-salvar-copia>Nova cópia</button>
        <button class="controle principal" data-bib-salvar-substituir>Substituir</button>
      </div></div>`:""}
    <input class="ficha-campo" id="busca-biblioteca" placeholder="Buscar na biblioteca…"
      maxlength="${F}"
      value="${$(Za)}" autocomplete="off" />
    <div class="subguias bib-filtros">${c.map(([i,m])=>`<button data-bib-filtro="${i}"
        class="${at===i?"on":""}">${m}</button>`).join("")}
    </div>
    <div class="bib-ferramentas">
      <button class="controle" data-bib-importar>Importar arquivo(s)</button>
      <button class="controle" data-bib-exportar>Exportar arquivo</button>
      <button class="controle" data-bib-owlbear-guardar>Guardar no Owlbear</button>
      <button class="controle" data-bib-owlbear-carregar>Carregar do Owlbear</button>
      <input type="file" id="bib-arquivos" accept=".json,application/json"
        multiple hidden />
    </div>
    <p class="ficha-dica">${e.length} de ${s.length}
      ficha(s) neste aparelho (limite ${Dt}).
      Importe várias bibliotecas para montar um bestiário;
      invocar aparece como salvou${n.papel==="GM"?"; Ameaça surge invisível":""}.</p>
    ${R?`<div class="mensagem">${$(R)}</div>`:""}
    ${Pe()}
    <div id="lista-biblioteca">${p||`<p class="vazio grande">Nenhuma ficha aqui ainda. Salve a do
        token selecionado, importe um arquivo ou carregue do Owlbear.</p>`}</div>`}function Ee(t,n){return Oa!==t.id?"":`<div class="bastidor-condicoes">
    <div class="bastidor-cond-chips">${(n.condicoes??[]).map(s=>`<span class="chip chip-condicao" title="${$(s.fonte)} · ${$(wt(s.duracao))}">${$(s.nome)} · ${ko(s)} <button data-bastidor-cond-remover="${t.id}" data-cond-id="${$(s.id)}" aria-label="Remover ${$(s.nome)}">×</button></span>`).join("")||'<span class="sub">Sem condições.</span>'}
      ${n.vantagem?'<span class="chip chip-vantagem">🔺 Vantagem</span>':""}
      ${n.desvantagem?'<span class="chip chip-desvantagem">🔻 Desvantagem</span>':""}
    </div>
    <div class="bastidor-cond-linha">
      <select data-bastidor-cond-escolha aria-label="Condição">
        ${rt.map(s=>`<option value="${s.id}" ${ia===s.id?"selected":""}>${s.nome}</option>`).join("")}
        <option value="personalizada" ${ia==="personalizada"?"selected":""}>Personalizada…</option>
      </select>
      ${ia==="personalizada"?`<input data-bastidor-cond-nome maxlength="${F}"
            placeholder="Nome da condição" autocomplete="off"
            value="${$(Ka)}" />`:""}
      <span class="bastidor-cond-nivel" role="group" aria-label="Nível da condição">
        <button class="controle" data-bastidor-cond-nivel="-1"
          aria-label="Diminuir nível">−</button>
        <span class="bastidor-cond-numero" aria-label="Nível">${Ca}</span>
        <button class="controle" data-bastidor-cond-nivel="1"
          aria-label="Aumentar nível">+</button>
      </span>
      <button class="controle principal"
        data-bastidor-cond-aplicar="${t.id}">Aplicar</button>
    </div>
    <div class="bastidor-cond-linha">
      <button class="controle ${n.vantagem?"on":""}"
        data-bastidor-vantagem="${t.id}">🔺 Vantagem</button>
      <button class="controle ${n.desvantagem?"on":""}"
        data-bastidor-desvantagem="${t.id}">🔻 Desvantagem</button>
    </div>
  </div>`}function qe(t,n,a,s,e){var g;const r=da("bastidores"),b=`<div class="subguias bib-subguias">
    <button data-bastidor-subguia="tokens"
      class="${fa==="tokens"?"on":""}">Tokens</button>
    <button data-bastidor-subguia="biblioteca"
      class="${fa==="biblioteca"?"on":""}">Biblioteca</button>
  </div>`;if(fa==="biblioteca"){const x=`<div class="bastidores">${b}${xe(t,n,e)}</div>`;if(x===H)return;H=x;const f=document.activeElement,S=(f==null?void 0:f.id)==="busca-biblioteca"?f.selectionStart:null,M=r.scrollTop;if(r.innerHTML=x,r.scrollTop=M,Ha(r,t,n,s,e),S!==null){const y=r.querySelector("#busca-biblioteca");y==null||y.focus(),y==null||y.setSelectionRange(S,S)}return}const c=Aa(t,n),p=new Map(s.map(x=>[x.id,x.name])),i=c.filter(x=>(x.name||"").toLowerCase().includes(Fa.trim().toLowerCase())).map(x=>{const f=B(x),S=ca(x),M=io(a,x.id),y=ka(x),G=n.papel!=="GM"?"":`<label class="bastidor-dono">Dono
            <select data-bastidor-dono="${x.id}"
              data-dono-atual="${$(y??"")}"
              aria-label="Dono de ${$(x.name||"Token")}">
              <option value="" ${y?"":"selected"}>Mestre</option>
              ${y&&!p.has(y)?`<option value="${$(y)}" selected>Jogador (fora da sala)</option>`:""}
              ${s.filter(Y=>Y.role!=="GM").map(Y=>`<option value="${$(Y.id)}" ${y===Y.id?"selected":""}>${$(Y.name)}</option>`).join("")}
            </select>
          </label>`;return`<div class="bastidor-item"><div class="bastidor-linha">
        <button class="bastidor-abrir" data-bastidor-token="${x.id}">
        ${oe(x,x.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${$(x.name||"Token")}</span>
          <span class="sub">${f?`${f.tipo==="jogador"?"Jogador":`Ameaça · ${oa[f.categoria??"comum"]}`} · N ${f.nivel}`:"Sem ficha"}
          ${M?` · ${no(M.grupo)}`:""}
          ${n.papel==="GM"?"":y?` · dono: ${$(p.get(y)??"jogador")}`:" · dono: mestre"}
          ${x.visible?"":" · oculto"}</span>
          ${S?`<span class="sub">PV ${S.pv}/${S.pvMax} · PM ${S.pm}/${S.pmMax} · PA ${S.pa}/${S.paMax} · PR ${S.par}/${S.parMax}</span>`:""}
        </span>
        </button>
        ${f?`<button class="controle"
          data-bastidor-condicoes="${x.id}"
          aria-expanded="${Oa===x.id}">Condições</button>`:`<button class="controle principal"
          data-bastidor-criar="${x.id}">Criar ficha</button>`}
        ${G}
      </div>${f?Ee(x,f):""}</div>`}).join(""),m=`<div class="bastidores">${b}
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      maxlength="${F}"
      value="${$(Fa)}" autocomplete="off" />
    <p class="ficha-dica">${n.papel==="GM"?`${c.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${i||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(m===H)return;H=m;const v=document.activeElement,d=r.querySelector("#lista-bastidores");if(v&&r.contains(v)&&v.id==="busca-bastidores"&&d){d.innerHTML=i||'<p class="vazio grande">Nenhum token acessível.</p>',Ha(r,t,n,s,e);return}const P=r.scrollTop;r.innerHTML=m,r.scrollTop=P,(g=r.querySelector("#busca-bastidores"))==null||g.addEventListener("input",x=>{Fa=x.target.value,H="",z()}),Ha(r,t,n,s,e)}function Ha(t,n,a,s,e){var c,p;t.querySelectorAll("[data-bastidor-subguia]").forEach(i=>i.addEventListener("click",()=>{fa=i.dataset.bastidorSubguia,R="",N()}));const r=i=>{w=i,A=null,I=null,k="",D="ficha",wa(),ha=0,q()};t.querySelectorAll("[data-bastidor-token]").forEach(i=>i.addEventListener("click",()=>r(i.dataset.bastidorToken))),t.querySelectorAll("[data-bastidor-criar]").forEach(i=>i.addEventListener("click",()=>r(i.dataset.bastidorCriar))),fa==="biblioteca"&&Me(t,n,a,e),t.querySelectorAll("[data-bastidor-condicoes]").forEach(i=>i.addEventListener("click",()=>{const m=i.dataset.bastidorCondicoes;Oa=Oa===m?null:m,N()}));const b=async(i,m)=>{await qa(i,v=>v?{ficha:m(v)}:null,a).catch(()=>({ok:!1,truncou:!1})),N()};(c=t.querySelector("[data-bastidor-cond-escolha]"))==null||c.addEventListener("change",i=>{ia=i.target.value,N()}),(p=t.querySelector("[data-bastidor-cond-nome]"))==null||p.addEventListener("input",i=>{Ka=i.target.value}),t.querySelectorAll("[data-bastidor-cond-nivel]").forEach(i=>i.addEventListener("click",()=>{Ca=Math.max(1,Ca+Number(i.dataset.bastidorCondNivel)),N()})),t.querySelectorAll("[data-bastidor-cond-aplicar]").forEach(i=>i.addEventListener("click",()=>{var v;const m=ia==="personalizada"?Ka.trim():((v=rt.find(d=>d.id===ia))==null?void 0:v.nome)??"";m&&b(i.dataset.bastidorCondAplicar,d=>({...d,condicoes:Mo(d.condicoes??[],{id:sa("condicao"),nome:m,nivel:Ca})}))})),t.querySelectorAll("[data-bastidor-cond-remover]").forEach(i=>i.addEventListener("click",()=>{b(i.dataset.bastidorCondRemover,m=>({...m,condicoes:Co(m.condicoes??[],i.dataset.condId)}))})),t.querySelectorAll("[data-bastidor-vantagem]").forEach(i=>i.addEventListener("click",()=>{b(i.dataset.bastidorVantagem,m=>({...m,vantagem:!m.vantagem,desvantagem:m.vantagem?m.desvantagem:!1}))})),t.querySelectorAll("[data-bastidor-desvantagem]").forEach(i=>i.addEventListener("click",()=>{b(i.dataset.bastidorDesvantagem,m=>({...m,desvantagem:!m.desvantagem,vantagem:m.desvantagem?m.vantagem:!1}))})),a.papel==="GM"&&t.querySelectorAll("[data-bastidor-dono]").forEach(i=>i.addEventListener("change",async()=>{const m=i.dataset.bastidorDono,v=i.value||null;if(!(v===null||v===i.dataset.donoAtual||s.some(P=>P.id===v&&P.role!=="GM"))){z();return}await zt(m,P=>({...P,donoId:v}),a).catch(()=>!1),H="",z()}))}function Me(t,n,a,s){var b;const e=(c,p)=>t.querySelectorAll(c).forEach(i=>i.addEventListener("click",()=>p(i)));(b=t.querySelector("#busca-biblioteca"))==null||b.addEventListener("input",c=>{Za=c.target.value,N()}),e("[data-bib-filtro]",c=>{at=c.dataset.bibFiltro,N()}),e("[data-bib-salvar-selecionado]",()=>{const c=(s==null?void 0:s.length)===1?n.get(s[0]):void 0;if(!c||!Aa(n,a).some(m=>m.id===c.id))return;const p=$e(c);if(!p)return;if(O().find(m=>Q(m,a)&&m.nome.trim().toLowerCase()===p.nome.trim().toLowerCase()))X=p,R="";else{const m=Pa(O(),p);m.salvou?(j=m.entradas,Z()&&(R=`“${p.nome}” guardada na biblioteca.`)):R=Va}N()}),e("[data-bib-salvar-substituir]",()=>{const c=X;if(!c)return;const p=O().find(m=>Q(m,a)&&m.nome.trim().toLowerCase()===c.nome.trim().toLowerCase()),i=Pa(O(),c,p==null?void 0:p.id);X=null,i.salvou?(j=i.entradas,Z()&&(R=`“${c.nome}” substituída na biblioteca.`)):R=i.motivo==="limite"?Va:"A ficha guardada não foi encontrada para substituir.",N()}),e("[data-bib-salvar-copia]",()=>{const c=X;if(!c)return;const p=Pa(O(),c);p.salvou?(j=p.entradas,X=null,Z()&&(R=`Nova cópia de “${c.nome}” guardada.`)):R=Va,N()}),e("[data-bib-resumo-dispensar]",()=>{Ga(null),N()}),e("[data-bib-resumo-recusadas]",()=>{na=!na,N()}),e("[data-bib-salvar-cancelar]",()=>{X=null,N()}),e("[data-bib-invocar]",async c=>{const p=O().find(m=>m.id===c.dataset.bibInvocar);if(!p)return;const i=ho(p,[...n.values()].map(m=>m.name||""),a);if(!i){R="Você só invoca as suas fichas.",N();return}try{const[m,v]=await Promise.all([L.viewport.getWidth(),L.viewport.getHeight()]),d=await L.viewport.inverseTransformPoint({x:m/2,y:v/2}),P=await L.scene.grid.snapPosition(d).catch(()=>d),g=Lt(p,i.nome,i.ficha,i.recursos,i.visivel,P);await L.scene.items.addItems([g]),await L.player.select([g.id],!0).catch(()=>{}),R=i.visivel?`“${i.nome}” invocada no centro da vista, como salvou.`:`“${i.nome}” invocada invisível, como salvou.`}catch{R="Não deu para invocar nesta cena."}N()}),e("[data-bib-editar-abrir]",c=>{aa=c.dataset.bibEditarAbrir,ea=null,N()}),e("[data-bib-editar-cancelar]",()=>{aa=null,N()}),e("[data-bib-editar-salvar]",c=>{const p=O().find(P=>P.id===c.dataset.bibEditarSalvar);if(!p||!Q(p,a))return;const i=P=>{var g;return((g=t.querySelector(`[data-bib-editar="${P}"]`))==null?void 0:g.value)??""},m=(P,g)=>{const x=Number(i(P));return Number.isFinite(x)?x:g},v=nt({...p,nome:i("nome").trim()||p.nome,ficha:{...p.ficha,nivel:m("nivel",p.ficha.nivel),xp:m("xp",p.ficha.xp),exaustao:m("exaustao",p.ficha.exaustao),ancestralidade:i("ancestralidade"),origem:i("origem"),profissao:i("profissao"),atributos:Object.fromEntries(_.map(P=>[P,m(`atributo-${P}`,p.ficha.atributos[P])]))},recursos:{...p.recursos,pv:m("pv",p.recursos.pv),pvMax:m("pvMax",p.recursos.pvMax),pm:m("pm",p.recursos.pm),pmMax:m("pmMax",p.recursos.pmMax),pa:m("pa",p.recursos.pa),paMax:m("paMax",p.recursos.paMax),par:m("par",p.recursos.par),parMax:m("parMax",p.recursos.parMax),donoId:p.recursos.donoId}});if(!v)return;const d=Pa(O(),v,p.id);if(!d.salvou){R="A ficha guardada não foi encontrada para atualizar.",N();return}j=d.entradas,aa=null,Z()&&(R=`“${v.nome}” atualizada na biblioteca.`),N()}),e("[data-bib-apagar]",c=>{ea=c.dataset.bibApagar,N()}),e("[data-bib-apagar-cancelar]",()=>{ea=null,N()}),e("[data-bib-apagar-confirmar]",c=>{const p=O().find(i=>i.id===c.dataset.bibApagarConfirmar);!p||!Q(p,a)||(j=O().filter(i=>i.id!==p.id),ea=null,aa===p.id&&(aa=null),Z()&&(R=`“${p.nome}” apagada da biblioteca.`),N())});const r=t.querySelector("#bib-arquivos");e("[data-bib-importar]",()=>{xa(),r==null||r.click()}),r==null||r.addEventListener("change",async()=>{const c=[...r.files??[]];if(!c.length)return;const p=[],i=[];let m=0;for(const v of c){if(v.size>20*1024*1024){p.push(`${v.name}: não importado — arquivo acima de 20 MB.`),i.push({origem:v.name,posicao:null,nome:"",id:"",motivo:"arquivo acima de 20 MB"});continue}const d=bo(await v.text());if(d.erroArquivo){p.push(`${v.name}: não importado — ${d.erroArquivo}.`),i.push(...d.recusadas.map(M=>({...M,origem:v.name})));continue}const P=d.entradas.filter(M=>Q(M,a)),g=M=>d.posicoes[d.entradas.indexOf(M)]??null,x=d.entradas.filter(M=>!Q(M,a)).map(M=>({origem:v.name,posicao:g(M),nome:M.nome,id:M.id,motivo:"sem permissão para esta ficha"})),f=vt(O(),P);j=f.entradas,m+=f.adicionadas;const S=d.recusadas.length+x.length+f.descartadasPorLimite.length;p.push(`${v.name}: ${f.adicionadas} nova(s), ${f.repetidas} repetida(s), ${S} recusada(s) de ${d.total}.`),i.push(...d.recusadas.map(M=>({...M,origem:v.name})),...x,...f.descartadasPorLimite.map(M=>{const y=P.find(G=>G.id===M.id);return{...M,origem:v.name,posicao:y?g(y):M.posicao}}))}Ga({linhas:p,recusadas:i,totalRecusadas:i.length}),Z()&&(R=`Importação: ${m} ficha(s) nova(s). Detalhes no resumo abaixo.`),N()}),e("[data-bib-exportar]",()=>{xa();const c=Ja(O(),a,"","tudo"),p=new Blob([go(c)],{type:"application/json"}),i=URL.createObjectURL(p),m=document.createElement("a");m.href=i,m.download="degraus-de-dados-biblioteca.json",m.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3),R=`Arquivo exportado com ${c.length} ficha(s).`,N()}),e("[data-bib-owlbear-guardar]",async()=>{const c=Ja(O(),a,"","tudo");if(!c.length){R="Biblioteca vazia: nada para guardar no Owlbear.",N();return}try{const p=c.map((i,m)=>Lt(i,i.nome,i.ficha,i.recursos,!0,{x:m%5*300,y:Math.floor(m/5)*300}));xa(),await L.assets.uploadScenes([{name:"Biblioteca Degraus",grid:{dpi:150,style:{lineType:"SOLID",lineOpacity:.4,lineColor:"LIGHT",lineWidth:1},type:"SQUARE",measurement:"CHEBYSHEV",scale:"5ft"},fog:{filled:!1,style:{color:"#000"}},items:p}]),R=`Biblioteca guardada no Owlbear (${c.length} ficha(s)). Guardar de novo gera cena nova: apague a antiga no drive.`}catch{R="Não deu para guardar no Owlbear."}N()}),e("[data-bib-owlbear-carregar]",async()=>{try{xa();const c=await L.assets.downloadScenes(!1,"Biblioteca Degraus");if(!c.length)R="Nenhuma cena escolhida.";else{const p=[],i=[];c[0].items.forEach((d,P)=>{const g=he(d);if(g){i.push(g);return}d.metadata[it]&&p.push({origem:"Owlbear",posicao:P+1,nome:d.name||"",id:d.id,motivo:"ficha inválida na cena guardada"})});const m=i.filter(d=>Q(d,a));p.push(...i.filter(d=>!Q(d,a)).map(d=>({origem:"Owlbear",posicao:i.indexOf(d)+1,nome:d.nome,id:d.id,motivo:"sem permissão para esta ficha"})));const v=vt(O(),m);j=v.entradas,p.push(...v.descartadasPorLimite.map(d=>({...d,origem:"Owlbear"}))),Ga({linhas:[`Owlbear: ${v.adicionadas} nova(s), ${v.repetidas} repetida(s), ${p.length} recusada(s).`],recusadas:p,totalRecusadas:p.length}),Z()&&(R=`Do Owlbear: ${v.adicionadas} ficha(s) nova(s). Detalhes no resumo abaixo.`)}}catch{R="Não deu para carregar do Owlbear."}N()})}function st(t,n,a,s){var i;const e=da("dados");if(t&&n){const m=Aa(t,n).filter(g=>B(g)),v=No(w,a,m.map(g=>g.id));v&&(w=v);const d=v?t.get(v):void 0,P=d?B(d):null;if(tt=d&&P?{id:d.id,nome:d.name||"Token"}:null,d&&P){const g=ca(d),x={pa:(g==null?void 0:g.pa)??0,par:(g==null?void 0:g.par)??0},f=s?ro(s,d.id,x):x.par>0?"par":x.pa>0?"pa":null,S={nome:d.name||"Token",valores:P.atributos,riquezasFicha:new Map(Object.entries(P.riquezas).filter(([,y])=>y!=="—").map(([y,G])=>[Number(y),Number(G.slice(1))])),custo:f?{recurso:f==="par"?"PR":"PA",saldo:x[f]}:null,soMestre:!d.visible||P.tipo==="ameaca",efeitoTeste:P.vantagem?"vantagem":P.desvantagem?"desvantagem":null},M=JSON.stringify([d.id,S.nome,S.valores,[...S.riquezasFicha],S.custo,S.soMestre,S.efeitoTeste]);if(J&&ya===d.id){M!==ba&&(ba=M,J.atualizar(S));return}ya=d.id,ba=M,ra=`menu-dados:${d.id}`,e.innerHTML="",J=xo(e,{tokenId:d.id,atributoDefinido:null,livre:!1,travado:!1,tipoInicial:"teste",areaInicial:"",danoModoInicial:null,macroContexto:"",categoriaRiquezaInicial:2,dadoRiquezaInicial:0,modificadorInicial:W,mostrarModificador:!0,selecaoInicial:qt(U),dadosIniciais:U,cdInicial:0,confirmacaoRiqueza:null,confirmarRiquezaExterna:!0,envolverPopup:!1,...S},{onCancelar:()=>J==null?void 0:J.reiniciar(),onFechar:()=>{},onMudou:y=>{U=y.dados,W=y.modificador,Ma()}}),J.desenhar();return}}if(tt)return;J=null,ya=null,ba="";const r=U.length>=2?U.slice(-2):U.length===1?[U[0],U[0]]:[8,8],b=qt(r),p=`<div class="guia-dados">
    <span class="seletor-dica">Rolagem avulsa — nenhum token com ficha acessível para Teste/Dano/Riqueza</span>
    <span class="seletor-dados">${dt.map(m=>{const v=b[m]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${m}"
          data-dado-guia="${m}"
          style="background:${Ho[m]}"
          title="d${m}: clique troca um dado do par"
          aria-label="Selecionar d${m} no conjunto">${m}</button>
        ${v>0?`<span class="seletor-selo">${v}</span>`:""}
      </span>`}).join("")}</span>
    <span class="seletor-dica">clique troca um dos dois · de novo no mesmo forma o par</span>
    <span class="dados-modificador">
      <button class="iconbtn" data-modificador="-1"
        aria-label="Diminuir o modificador">−</button>
      <span>modificador <strong>${W>0?"+":""}${W}</strong></span>
      <button class="iconbtn" data-modificador="1"
        aria-label="Aumentar o modificador">+</button>
    </span>
    <span class="seletor-previa">Conjunto:
      <strong>${_o(b,W)}</strong></span>
    <button class="controle principal" data-dados-rolar>🎲 Rolar</button>
  </div>`;p!==ra&&(ra=p,e.innerHTML=p,e.querySelectorAll("[data-dado-guia]").forEach(m=>{const v=Number(m.dataset.dadoGuia);m.addEventListener("click",()=>{U=Uo(r,v,2),st(),Ma()}),m.addEventListener("contextmenu",d=>d.preventDefault())}),e.querySelectorAll("[data-modificador]").forEach(m=>m.addEventListener("click",()=>{W=Jo(W,Number(m.dataset.modificador)),st(),Ma()})),(i=e.querySelector("[data-dados-rolar]"))==null||i.addEventListener("click",()=>{L.broadcast.sendMessage(V,{tipo:"abrir-popup-rolagem",tokenId:"",nome:Ht(),atributo:null,atributos:{},tipoRolagem:"comum",selecao:Object.entries(b).filter(([,m])=>m>0).map(([m,v])=>`${m}:${v}`).join(","),modificador:W,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})}))}async function Ce(){const t=++yt,n=[la,H,ra],[a,s,e,r,b]=await Promise.all([Eo(),Ot(),se(),L.player.getSelection(),ee()]);if(t!==yt)return;const c=b.find(i=>i.id===e.id);c!=null&&c.name&&(Na=c.name),D==="ficha"&&be(s,e,r,b),D==="bastidores"&&qe(s,e,a,b,r),D==="dados"&&st(s,e,r,a),(n[0]!==la||n[1]!==H||n[2]!==ra||D!==St)&&(St=D,Ma())}let _a=0,Ua=null;async function Se(){var t,n;if(!(It(!1,(t=document.activeElement)==null?void 0:t.tagName)&&((n=document.activeElement)!=null&&n.classList.contains("mini-valor"))))try{await Promise.race([Wo("desenhos-painel",Ce),new Promise((a,s)=>setTimeout(()=>s(new Error("leitura demorou")),3e3))]),_a=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),_a<10&&Ua===null&&(_a+=1,Ua=setTimeout(()=>{Ua=null,z()},600))}}const ye=eo(Se,50);function z(t=!0){var n,a;It(!1,(n=document.activeElement)==null?void 0:n.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))||ye(t)}let Rt=!1;L.onReady(()=>{if(Rt)return;Rt=!0,te(),Zo(),Xo();let t="";L.scene.onMetadataChange(e=>{const r=ao(e,Wt,{incluirHistorico:!1});r!==t&&(t=r,z(!1))});let n="";L.scene.items.onChange(e=>{Yo("eventos-itens");const r=Qo("impressao-itens",()=>Mt.impressao(e,Kt,{tokenFichaId:D==="ficha"?w:null}));r!==n&&(n=r,z(!1))});let a="";L.player.onChange(e=>{va={id:e.id,papel:e.role};const r=to(e);r!==a&&(a=r,z(!1))});let s="";L.party.onChange(e=>{j=null,La=e.map(b=>({id:b.id,name:b.name,role:b.role}));const r=oo(e);r!==s&&(s=r,z(!1))}),L.scene.onReadyChange(e=>{e&&(Mt.limpar(),A=null,I=null,k="",j=null,R="",aa=null,ea=null,X=null,la="",H="",ra="",tt=null,J=null,ya=null,ba="",z())}),z()});
