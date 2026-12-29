import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as T,d as V,c as Wt,b as Kt,j as it,Y as Zt,a as Rt}from"./constantes-BP5Qp0vl.js";import{d as ao,e as to,f as oo,g as eo,c as so}from"./reconciliacao-CmqHtrJG.js";import{_ as It,P as kt,g as io,H as no,r as ro,y as co,a1 as lo,a2 as uo,a0 as po,n as mo}from"./iniciativa-D3EmhZtE.js";import{b as bo,p as Q,m as vt,l as vo,c as fo,g as $o,t as Pa,M as Dt,d as ho,n as nt,f as Ua,s as go,i as Ra,e as Ao,h as Po}from"./biblioteca-DlHI3msb.js";import{m as xo}from"./menu-rolagem-BLO992by.js";import{C as rt,l as qo,t as Ot,q as Eo,f as w,r as ca,d as Ia,o as zt,e as Ea,k as Mo,n as Co}from"./selos-condicoes-CyDEBcsD.js";import{c as So,p as ka,B as jt,M as F,R as oa,C as _,D as wt,E as yo,F as To,G as Bt,O as ct,P as lt,K as ft,H as wa,I as Lo,J as No,L as $t,N as ht,Q as Ft,S as Ro,T as Gt,U as Ja,V as ga,W as Io,X as ko,k as gt,l as At,j as Pt,Y as xt,f as qt,Z as Do,_ as Oo,$ as zo,i as sa,a0 as Xa,a1 as Ya,a2 as jo,h as wo,a3 as Bo,a4 as Fo}from"./ficha-DL5NutLx.js";import{C as Go,c as Et,d as dt,e as Vo,p as Ho,f as _o,s as Uo,h as Jo}from"./rolador-FjNtt8e4.js";import{e as Xo,c as Yo,m as Qo,a as Wo}from"./contadores-CSMbTEHT.js";import{e as Ko}from"./texto-sentFWZL.js";const ut=document.getElementById("app"),Mt=so();document.body.classList.add("painel-plugin");const Qa=new URLSearchParams(location.search);let D=["ficha","bastidores","dados"].includes(Qa.get("guia"))?Qa.get("guia"):"ficha",B=Qa.get("token")||null;const Zo=()=>{try{T.broadcast.sendMessage(V,{tipo:"painel-pronto"},{destination:"LOCAL"}).catch(()=>{})}catch{}};let Vt=0;const xa=()=>{Vt=Date.now()+3e3};function ae(){var t;try{window.focus()}catch{}(t=document.querySelector(".painel-shell"))==null||t.focus({preventScroll:!0})}window.addEventListener("blur",()=>{if(!(Date.now()<Vt))try{T.broadcast.sendMessage(V,{tipo:"painel-perdeu-foco"},{destination:"LOCAL"}).catch(()=>{})}catch{}});function te(){T.broadcast.onMessage(V,t=>{const s=t.data;(s==null?void 0:s.tipo)==="painel-estado"&&((s.guia==="ficha"||s.guia==="bastidores"||s.guia==="dados")&&(D=s.guia),(typeof s.token=="string"||s.token===null)&&(B=s.token),za(),ha=0,ae(),z())})}ut.innerHTML=`
<div class="painel-shell" tabindex="-1">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const da=t=>document.getElementById(`guia-${t}`);function za(){ut.querySelectorAll("[data-guia]").forEach(t=>{const s=t.dataset.guia===D;t.classList.toggle("ativa",s),t.setAttribute("aria-selected",String(s))}),["ficha","bastidores","dados"].forEach(t=>{da(t).hidden=t!==D})}ut.querySelectorAll("[data-guia]").forEach(t=>t.addEventListener("click",()=>{D!==t.dataset.guia&&(D=t.dataset.guia,za(),ha=0,z())}));za();let ha=0,Ct=null,St=null;function Ma(t=!1){requestAnimationFrame(()=>{const s=document.querySelector(".painel-shell");if(!s)return;const a=da(D),i=[s,a].map(v=>v?{height:v.style.height,flex:v.style.flex,overflowY:v.style.overflowY}:null),e=a.scrollTop;s.style.height="auto",a.style.height="auto",a.style.flex="0 0 auto",a.style.overflowY="visible";const c=Math.ceil(s.offsetHeight)+12;[s,a].forEach((v,r)=>{const p=i[r];v&&p&&(v.style.height=p.height,v.style.flex=p.flex,v.style.overflowY=p.overflowY)}),a.scrollTop=e,!(Math.abs(c-ha)<=2&&D===Ct)&&(ha=c,Ct=D,T.broadcast.sendMessage(V,{tipo:"painel-altura",altura:c,guia:D,token:B},{destination:"LOCAL"}).catch(()=>{}))})}let yt=0;const h=Ko;function oe(t,s){var i;const a=t&&t.type==="IMAGE"?(i=t.image)==null?void 0:i.url:void 0;return a?`<img class="retrato" src="${h(a)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${h(s.slice(0,1).toUpperCase())}</span>`}let pa="jogo",k="";const ta=new Set,ma=new Map;let Ba="",Da=null,ia=rt[0].id,Wa="",Ka="leve",fa="tokens",j=null,Za="",at="tudo",N="",aa=null,ea=null,X=null,Ca,na=!1,U=Uo(),W=0,ra="",tt=null,J=null,Sa=null,ba="",ya=null,Ta=null,va=null;async function ee(){if(Ta)return Ta;const s=(await T.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role}));return s.length&&(Ta=s),s}async function se(){return va||(va=await Eo(),va)}function Ht(){return ya||(T.player.getName().then(t=>{t&&(ya=t)}).catch(()=>{}),"Jogador")}let La=null,la="",H="",ot=!1,qa=null,A=null;const ie=t=>({tokenId:t,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",atributoRestritoPersonalizado:null,origem:ct[0],origemCustom:"",profissao:lt[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let I=null;const $a=(t,s)=>t==="Personalizada…"?s.trim():t,_t=t=>["ancestralidade","origem","profissao"].every(s=>$a(t[s],t[`${s}Custom`])!=="")&&Oa(t)!==void 0,Oa=t=>ko(t.ancestralidade,t.atributoRestritoPersonalizado,t.ancestralidade==="Personalizada…");function Aa(t,s){return[...t.values()].filter(a=>a.layer==="CHARACTER").filter(a=>{var i;return ka(a,Ia(a),s,((i=w(a))==null?void 0:i.tipo)??null)}).sort((a,i)=>(a.name||"").localeCompare(i.name||"","pt-BR"))}function ne(t,s){var i;const a=t.type==="IMAGE"?(i=t.image)==null?void 0:i.url:void 0;return a?`<img class="ficha-token" src="${h(a)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${h(s.slice(0,1).toUpperCase())}</span>`}function Na(t,s,a,i,e){return`<label class="ficha-rotulo">${s}</label>
  <select class="ficha-campo" data-identidade="${t}">
    ${[...a,"Personalizada…"].map(c=>`<option ${c===i?"selected":""}>${h(c)}</option>`).join("")}
  </select>
  ${i==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${t}"
        maxlength="${F}"
        placeholder="Escreva a sua opção" value="${h(e)}" />`:""}`}function re(t,s){(!A||A.tokenId!==t.id)&&(A=ie(t.id));const a=A;s.papel!=="GM"&&(a.tipo!=="jogador"||a.nivel!==1)&&(a.tipo="jogador",a.nivel=1,a.passo=Math.min(a.passo,4));const i=a.tipo==="ameaca"&&a.nivel>1?5:4,e=`<div class="criacao-passos">${Array.from({length:i},(b,l)=>`<i class="${l<a.passo?"on":""}"></i>`).join("")}</div>`;let c="";if(a.passo===1)c=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${h(t.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      ${s.papel==="GM"?`<button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>`:""}
    </div>
    ${s.papel!=="GM"?'<p class="ficha-dica">Ameaças são criadas pelo mestre.</p>':""}
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(b=>`<button data-criacao-categoria="${b}"
        class="${a.categoria===b?"sel":""}">${oa[b]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)c=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${Na("ancestralidade","Ancestralidade",Bt,a.ancestralidade,a.ancestralidadeCustom)}
    ${a.ancestralidade==="Personalizada…"?`
    <label class="ficha-rotulo">Atributo restrito dela</label>
    <div class="escolha-4">${_.map(b=>`<button data-criacao-restrito="${b}"
        class="${a.atributoRestritoPersonalizado===b?"sel":""}">${b}</button>`).join("")}
    </div>
    <p class="ficha-dica">O restrito não recebe o ponto de ancestralidade
    na criação; só ponto de redistribuição. Ao evoluir, sem restrição.</p>`:""}
    ${Na("origem","Origem",ct,a.origem,a.origemCustom)}
    ${Na("profissao","Profissão",lt,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${ft.map((b,l)=>`<option value="${l}" ${a.kit===l?"selected":""}>${h(b.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const b=$a(a.ancestralidade,a.ancestralidadeCustom),l=Oa(a)??null,P=1-wa(a.atributos);c=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">1 ponto de ancestralidade${l?`; ${l} é o restrito de ${h(b)} e não recebe esse ponto — nele só entra redistribuição`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${P}</strong></p>
    <div class="ficha-atributos">${_.map(f=>`
      <div class="ficha-atributo"><span>${f}${f===l?" · restrito":""}</span>
      <b>${a.atributos[f]>0?"+":""}${a.atributos[f]}</b>
      <small>CD ${wt(a.atributos[f])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${f}" ${Lo(a.atributos,f)?"":"disabled"}>−</button>
        <button data-atributo-mais="${f}" ${No(a.atributos,f,l)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&i===5){const l=$t(a)-a.pontosPv-a.pontosPm,P=ht(a.nivel),f=wa(a.atributosPares);c=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${oa[a.categoria]}: distribua os pontos de PV/PM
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
      <span class="chip">${P-f} restantes</span></div>
      <div class="escolha-4">${_.map(x=>{const $=a.atributos[x]+a.atributosPares[x];return`<button data-evolucao-atributo="${x}"
          ${f>=P||$>=4?"disabled":""}>${x} + (${$>0?"+":""}${$})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const b=Jt(a),l=Ft(b,Ut(a),null);c=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${oa[a.categoria]}`}
    · ${h(b.ancestralidade)} · ${h(b.origem)} · ${h(b.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${l.pvMax}</b></div>
      <div>PM<b>${l.pmMax}</b></div><div>PA<b>${l.paMax}</b></div>
      <div>PR<b>${l.parMax}</b></div>
    </div>
    <p class="ficha-dica">${Ro(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${h(ft[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const v=_t(a),r=Oa(a),p=r!==void 0&&Gt(a.atributos,r),m=i<5||a.pontosPv+a.pontosPm===$t(a)&&wa(a.atributosPares)===ht(a.nivel),n=a.passo===1?!0:a.passo===2?v:a.passo===3?p:m;return`${e}${c}
  ${k?`<div class="mensagem">${h(k)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<i?`<button class="controle principal" data-criacao-avancar ${n?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${n?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Ut(t){return{pv:t.atributosPares.FOR+t.atributosPares.DES,pm:t.atributosPares.INT+t.atributosPares.VON}}function Jt(t){const s={...t.atributos};for(const a of _)s[a]+=t.atributosPares[a];return{tipo:t.tipo,categoria:t.tipo==="ameaca"?t.categoria:null,nivel:t.tipo==="jogador"?1:t.nivel,ancestralidade:$a(t.ancestralidade,t.ancestralidadeCustom),origem:$a(t.origem,t.origemCustom),profissao:$a(t.profissao,t.profissaoCustom),atributos:s,pontosPv:t.pontosPv,pontosPm:t.pontosPm,kit:t.tipo==="jogador"?t.kit:null}}function ce(t,s,a){const i=a?"":"disabled",e=(v,r,p,m)=>`
    <span class="mini-recurso" title="${m} ${r}/${p}">
      <span class="mini-rotulo">${m}</span>
      <button class="mini-passo" data-ficha-passo="${t}:${v}:-1" ${i}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${v}"
        style="width:${Math.round(co(r,p)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${t}:${v}"
          value="${r}/${p}" ${i} autocomplete="off" spellcheck="false"
          aria-label="${m} ${r} de ${p}" /></span>
      <button class="mini-passo" data-ficha-passo="${t}:${v}:1" ${i}>+</button>
    </span>`,c=(v,r,p,m)=>`<span class="mini-pips" title="${m} ${r}/${p}">
      <span class="mini-rotulo">${m}</span>${p===0?`<span class="ficha-dica">sem ${m}</span>`:Array.from({length:Math.min(p,6)},(n,b)=>`<button class="mini-pip ${v} ${b<r?"aceso":""}"
            data-ficha-pip="${t}:${v}:${b}" ${i}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${e("pv",s.pv,s.pvMax,"PV")}${e("pm",s.pm,s.pmMax,"PM")}
    <span class="linha-pips">${c("pa",s.pa,s.paMax,"PA")}${c("par",s.par,s.parMax,"PR")}</span>
  </div>`}function et(t,s){return ma.get(t.id)??t.casas??{...Do,nivel:s.nivel}}function le(t,s,a){const i=a?"":"disabled";if(t.casas&&!ta.has(t.id)){const r=gt(t.casas);return`<div class="casas-resumo">
      <p class="casas-frase">${h(At(t.nome,t.casas))}</p>
      <div class="casas-acoes">
        <button class="casas-usar" data-talento-usar="${t.id}">Usar · ${Pt(t.casas.quando)} + ${r.custo} PM</button>
      </div>
    </div>`}if(!ta.has(t.id))return"";const e=et(t,s),c=gt(e),v=(r,p,m,n)=>`<label class="casa-campo">${p}<select data-casa="${t.id}:${r}" ${i}>${m.map(([b,l])=>`<option value="${b}" ${b===n?"selected":""}>${l}</option>`).join("")}</select></label>`;return`<div class="casas-talento">
    <div class="casas-linha-n">
      ${v("nivel","N do talento",Array.from({length:12},(r,p)=>[String(p+1),String(p+1)]),String(e.nivel))}
      <span>teto <b>${c.teto} PM</b> (${xt(e.nivel)})</span>
      <span>custo <b>${c.custo} PM</b></span>
      <span class="selo-teto ${c.dentroDoTeto?"ok":"acima"}">${c.dentroDoTeto?c.custo>c.teto?"✓ acima do teto só pelo ajuste PM":"✓ dentro do teto":"⚠ acima do teto — não salva"}</span>
    </div>
    <div class="casas-grade">
      ${v("quando","Quando",[["propria","própria · 1 PA"],["propria-2pa","própria · 2 PA"],["reacao","reação · 1 PR"]],e.quando)}
      ${v("alcance","alcance",[["curto","curto (até 6q)"],["medio","médio (até 12q)"],["longo","longo (até 18q)"]],e.alcance)}
      ${v("alvoTipo","alvos",[["si","em si"],["aliados","aliados"],["ameacas","ameaças"]],e.alvoTipo)}
      ${v("alvoNumero","número de alvos",[["1","1"],["2","2"],["3","3"],["4","4"]],String(e.alvoNumero))}
      ${v("atributo","testa",[["sem-teste","sem teste"],..._.map(r=>[r,r])],e.atributo)}
      ${v("danoFaces","se falhar",[["0","sem dano"],...dt.map(r=>[String(r),`dano d${r}`])],String(e.danoFaces))}
      ${v("condicao","condição",[["sem","sem condição"],["leve","leve"],["media","média"],["grave","grave"],["personalizada","personalizada"]],e.condicao)}
      ${v("efeito","efeito",[["nenhum","sem efeito"],["vantagem","vantagem"],["desvantagem","desvantagem"]],e.efeito)}
      ${v("bloqueiosGratuitos","bloqueio gratuito",[["0","não fornece"],["1","fornece 1/turno · +1 PM"],["2","fornece 2/turno · +2 PM"]],String(e.bloqueiosGratuitos??0))}
      ${v("ajustePm","PM",Array.from({length:11},(r,p)=>{const m=p-5;return[String(m),m===0?"0 PM":`${m>0?"+":"−"}${Math.abs(m)} PM`]}),String(e.ajustePm))}
      ${v("duracao","duração",[["instantanea","instantânea"],["proximo-turno","início do próximo turno"],["sustentado","sustentado"]],e.duracao)}
      ${e.duracao==="sustentado"?v("sustentacaoPm","sustentar (PM/turno)",Array.from({length:6},(r,p)=>[String(p),`${p} PM`]),String(e.sustentacaoPm??0)):""}
    </div>
    ${e.condicao==="personalizada"?`<div class="casas-grade">
      <label class="casa-campo">Nome da condição<input
        data-casa-nome="${t.id}" maxlength="${F}"
        placeholder="ex.: Congelado" value="${h(e.condicaoNome)}" ${i} /></label>
      ${v("gravidade","gravidade (preço)",[["leve","leve"],["media","média"],["grave","grave"]],e.gravidade)}
    </div>`:""}
    <p class="casas-frase">${h(At(t.nome,e))}</p>
    <p class="casas-conta">Conta aberta: dano ${c.dano} + condição ${c.condicao}
      + alcance ${c.alcance} + alvos extras ${c.alvos} + efeito ${c.efeito} + bloqueio gratuito ${c.bloqueios} ${c.ajuste>=0?"+":"−"} PM ${Math.abs(c.ajuste)} = <b>${c.custo} PM</b>
      · teto ${xt(e.nivel)}: ${c.teto} PM
      <span class="selo-teto ${c.dentroDoTeto?"ok":"acima"}">${c.dentroDoTeto?"✓ dentro do teto":"⚠ acima do teto"}</span></p>
    <div class="casas-acoes">
      <button class="balao-principal casas-usar" data-talento-usar="${t.id}"
        ${t.casas&&c.dentroDoTeto?"":"disabled"}>Usar · ${Pt(e.quando)} + ${c.custo} PM</button>
      <button data-casas-pronto="${t.id}"
        ${a&&c.dentroDoTeto?"":"disabled"}>Pronto</button>
      ${t.casas?`<button data-casas-remover="${t.id}" ${i}>Remover macro</button>`:""}
    </div>
  </div>`}function de(t,s){const a=s?"":"disabled",i=t.talentos.length>=Ja;return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${s&&!i?"":"disabled"}
      title="${i?`Limite de ${Ja} talentos`:"Acrescentar talento"}"
      aria-label="Acrescentar talento">+</button></div>`+t.talentos.map((e,c)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${e.id}" value="${h(e.nome)}"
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
        <button class="iconbtn" data-talento-cima="${e.id}" ${c===0||!s?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${e.id}" ${c===t.talentos.length-1||!s?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${e.id}" ${a} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${e.id}"
      maxlength="${ga}"
      placeholder="Texto editável do talento" ${a}>${h(e.texto)}</textarea>
    ${le(e,t,s)}
  </div>`).join("")}function ue(t,s){const a=s?"":"disabled",i=t.equipamentos.length>=Xa;return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${s&&!i?"":"disabled"}
      title="${i?`Limite de ${Xa} equipamentos`:"Acrescentar equipamento"}"
      aria-label="Acrescentar equipamento">+</button></div>`+t.equipamentos.map(e=>{const c=e.macro??{ataque:"sem",alcance:"curto",danoFaces:0,bloqueioFaces:0,bloqueiosGratuitos:0},v=(p,m,n,b)=>`<label class="casa-campo">${m}<select data-equip-macro="${e.id}:${p}" ${a}>${n.map(([l,P])=>`<option value="${l}" ${l===b?"selected":""}>${P}</option>`).join("")}</select></label>`,r=[["0","sem"],...dt.map(p=>[String(p),`d${p}`])];return`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${e.id}" value="${h(e.nome)}"
      maxlength="${F}" ${a} />
    ${e.macro?`<button class="iconbtn" data-equip-mostrar="${e.id}"
      title="Abrir cartão do item no canto inferior esquerdo (fecha a ficha)"
      aria-label="Abrir cartão do item">💬</button>`:""}
    <button class="iconbtn" data-equip-excluir="${e.id}" ${a} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${e.id}"
    maxlength="${ga}"
    placeholder="Descrição do equipamento" ${a}>${h(e.descricao)}</textarea>
  <div class="casas-grade">
    ${v("ataque","ataque",[["sem","sem ataque"],..._.map(p=>[p,p])],c.ataque)}
    ${v("alcance","alcance",[["curto","curto (até 6q)"],["medio","médio (até 12q)"],["longo","longo (até 18q)"]],c.alcance)}
    ${v("danoFaces","dano",r,String(c.danoFaces))}
    ${v("bloqueioFaces","bloqueio",r,String(c.bloqueioFaces))}
    ${v("bloqueiosGratuitos","bloq. gratuitos (escudo)",[["0","sem escudo"],["1","escudo leve · 1/turno"],["2","escudo pesado · 2/turno"]],String(c.bloqueiosGratuitos))}
  </div>
  <div class="casas-acoes">
    ${c.ataque!=="sem"?`<button data-equip-usar="${e.id}:ataque" ${a}>⚔ Ataque · 1 PA</button>`:""}
    ${c.danoFaces?`<button data-equip-usar="${e.id}:dano" ${a}>💥 Dano d${c.danoFaces}</button>`:""}
    ${c.bloqueioFaces?`<button data-equip-usar="${e.id}:bloqueio" ${a}>🛡 Bloqueio d${c.bloqueioFaces}</button>`:""}
  </div>
  </div>`}).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+Bo.map(({categoria:e,condicao:c})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${e}</b><small>${c}</small></div>
    <select data-riqueza="${e}" ${a}>${Fo.map(v=>`<option ${t.riquezas[e]===v?"selected":""}>${v}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${e}"
      ${s&&t.riquezas[e]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${e} (${t.riquezas[e]}) no popup"
      aria-label="Rolar Riqueza ${e}">🎲</button></div>`).join("")}function pe(t,s){const a=s?"":"disabled",i=t.notas.length>=Ya;return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${s&&!i?"":"disabled"}
      title="${i?`Limite de ${Ya} notas`:"Acrescentar nota"}"
      aria-label="Acrescentar nota">+</button></div>`+(t.notas.length?t.notas.map((e,c)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${e.id}" value="${h(e.titulo)}"
        maxlength="${F}"
        placeholder="Título da nota" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${e.id}" ${c===0||!s?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${e.id}" ${c===t.notas.length-1||!s?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${e.id}" ${a} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${e.id}"
      maxlength="${ga}"
      placeholder="Texto da nota" ${a}>${h(e.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function me(t,s){(!I||I.tokenId!==t.id)&&(I={tokenId:t.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=I,i=s.nivel+1,e=Io(s),c=2-a.pontosPv-a.pontosPm,v=c===0&&(!e||a.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${i}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${s.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${c} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${c<=0?"disabled":""}>PV + (${a.pontosPv})</button>
      <button data-subida-pm ${c<=0?"disabled":""}>PM + (${a.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${e?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${_.map(r=>`<button data-subida-atributo="${r}" class="${a.atributo===r?"sel":""}"
        ${s.atributos[r]>=4?"disabled":""}>${r} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      maxlength="${F}"
      value="${h(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      maxlength="${ga}"
      placeholder="Texto editável">${h(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${v?"":"disabled"}>Aplicar N ${i}</button></div>
  </div>`}function be(t,s,a,i=[]){const e=da("ficha"),c=document.activeElement;if(!ot&&c&&e.contains(c)&&["INPUT","TEXTAREA","SELECT"].includes(c.tagName))return;ot=!1;const v=Aa(t,s);B=So(B,a,v.map(l=>l.id));const r=B?t.get(B):void 0,p=v.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${v.map(l=>`<option value="${l.id}"
        ${l.id===B?"selected":""}>${h(l.name||"Token")}</option>`).join("")}
    </select>`:"";let m;if(!r)m=`<p class="vazio grande">Nenhum token acessível na cena.
      ${s.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const l=w(r);if(!l)m=re(r,s);else{const P=ca(r)??{...kt},f=ka(r,P.donoId,s,l.tipo),x=pa==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${l.exaustao}</span>${l.vantagem?`<span class="chip chip-vantagem">⭐ Vantagem${f?' <button data-vantagem-remover aria-label="Remover vantagem">×</button>':""}</span>`:""}${l.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem${f?' <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>':""}</span>`:""}${(l.condicoes??[]).map($=>`<span class="chip chip-condicao" title="${h($.fonte)} · ${h(jt($.duracao))}">${h($.nome)}${f?` <button data-condicao-remover="${$.id}" aria-label="Remover condição">×</button>`:""}</span>`).join("")}</div></div>
          ${de(l,f)}`:pa==="personagem"?(s.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${P.donoId?"":"selected"}>Mestre</option>
            ${i.filter($=>$.role!=="GM").map($=>`<option value="${$.id}" ${P.donoId===$.id?"selected":""}>${h($.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map($=>{const S=$==="ancestralidade"?Bt:$==="origem"?ct:lt,M=l[$],y=La===$||!S.includes(M),G=$==="ancestralidade"?"Ancestralidade":$==="origem"?"Origem":"Profissão";return Na(`ficha-${$}`,G,S,y?"Personalizada…":M,y?M:"")+`<textarea class="ficha-campo rp" data-rp="${$}"
              maxlength="${ga}"
              placeholder="RP — como ${G.toLowerCase()} aparece no personagem"
              ${f?"":"disabled"}>${h(l.rp[$])}</textarea>`}).join(""):pa==="itens"?ue(l,f):pe(l,f);m=`
      <div class="ficha-cabecalho">
        ${ne(r,r.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${h(r.name||"")}"
            maxlength="${F}"
            ${f?"":"disabled"} aria-label="Nome" />
          <span class="sub">${h(l.ancestralidade)} · ${h(l.origem)} · ${h(l.profissao)}</span>
          <span class="sub">${l.tipo==="jogador"?"Jogador":`Ameaça · ${oa[l.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${l.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${f?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${l.xp}/10</span>
            <button data-xp-mais ${f?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${ce(r.id,P,f)}
      <div class="ficha-atributos">${_.map($=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${$}" ${f?"":"disabled"}
          title="Rolar ${$} (abre o popup de rolagem, padrão ${Go})"
          aria-label="Rolar ${$} ${l.atributos[$]>0?"+":""}${l.atributos[$]} ">
        <span>${$} 🎲</span>
        <b>${l.atributos[$]>0?"+":""}${l.atributos[$]}</b>
        <small>CD ${wt(l.atributos[$])}</small></button>`).join("")}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${l.exaustao>0?`−${l.exaustao} degrau${l.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${f?"":"disabled"}>−</button>
          <b>${l.exaustao}</b>
          <button data-exaustao-mais ${f?"":"disabled"}>+</button>
        </span></div>
      ${yo(l)&&f?me(r,l):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([$,S])=>`<button data-subguia="${$}" class="${pa===$?"on":""}">${S}</button>`).join("")}
      </div>
      ${x}`}}const n=`<div class="ficha">${p}${m}
    ${k&&r&&w(r)?`<div class="mensagem">${h(k)}</div>`:""}</div>`;if(n===la)return;la=n;const b=e.scrollTop;e.innerHTML=n,e.scrollTop=b,ve(t,s)}function E(t=!1){la="",t&&(ot=!0),z()}function ve(t,s){var $,S,M,y,G,Y,pt;const a=da("ficha"),i=(o,u)=>a.querySelectorAll(o).forEach(d=>d.addEventListener("click",()=>u(d))),e=B?t.get(B):void 0;if(($=a.querySelector("#ficha-token"))==null||$.addEventListener("change",o=>{B=o.target.value,A=null,I=null,k="",E(!0)}),!e)return;const c=e.id,v=e,r=async(o,u="Só o dono do token ou o mestre edita esta ficha.")=>{const d=await Ea(c,(g,q)=>g?o(g,q):null,s).catch(()=>({ok:!1,truncou:!1}));k=d.ok?d.truncou?"Texto longo demais: foi truncado no limite da ficha.":"":u,E()},p=async o=>{k=await zt(c,o,s).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",E()};i("[data-criacao-tipo]",o=>{A&&(A.tipo=o.dataset.criacaoTipo,A.tipo==="jogador"&&(A.nivel=1),E())}),i("[data-criacao-categoria]",o=>{A&&(A.categoria=o.dataset.criacaoCategoria),E()}),i("[data-criacao-restrito]",o=>{A&&(A.atributoRestritoPersonalizado=o.dataset.criacaoRestrito),E()}),(S=a.querySelector("#criacao-nivel"))==null||S.addEventListener("change",o=>{A&&(A.nivel=Math.max(1,Math.min(12,Math.round(Number(o.target.value))||1))),E()}),a.querySelectorAll("[data-identidade]").forEach(o=>o.addEventListener("change",()=>{const u=o.dataset.identidade;if(u.startsWith("ficha-")){const d=u.slice(6);o.value!=="Personalizada…"?(La=null,r(g=>({ficha:{...g,[d]:o.value}}))):(La=d,qa=u,E(!0));return}A&&(A[u]=o.value,o.value==="Personalizada…"&&(qa=u),E(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(o=>{qa===o.dataset.identidadeCustom&&(qa=null,o.focus(),o.select()),o.addEventListener("input",()=>{const u=o.dataset.identidadeCustom;if(u.startsWith("ficha-")||!A)return;A[`${u}Custom`]=o.value;const d=a.querySelector("[data-criacao-avancar]");d&&(d.disabled=!_t(A))}),o.addEventListener("change",()=>{const u=o.dataset.identidadeCustom;if(u.startsWith("ficha-")){const d=u.slice(6);o.value.trim()&&(La=null,r(g=>({ficha:{...g,[d]:o.value.trim()}})));return}A&&(A[`${u}Custom`]=o.value)})}),(M=a.querySelector("#criacao-kit"))==null||M.addEventListener("change",o=>{A&&(A.kit=Number(o.target.value))}),i("[data-atributo-mais]",o=>{A&&(A.atributos[o.dataset.atributoMais]+=1),E()}),i("[data-atributo-menos]",o=>{A&&(A.atributos[o.dataset.atributoMenos]-=1),E()}),i("[data-evolucao-pv]",()=>{A&&(A.pontosPv+=1),E()}),i("[data-evolucao-pm]",()=>{A&&(A.pontosPm+=1),E()}),i("[data-evolucao-pv-menos]",()=>{A&&(A.pontosPv-=1),E()}),i("[data-evolucao-pm-menos]",()=>{A&&(A.pontosPm-=1),E()}),i("[data-evolucao-atributo]",o=>{A&&(A.atributosPares[o.dataset.evolucaoAtributo]+=1),E()}),i("[data-evolucao-refazer]",()=>{A&&(A.pontosPv=0,A.pontosPm=0,A.atributosPares={FOR:0,DES:0,INT:0,VON:0}),E()}),i("[data-criacao-voltar]",()=>{A&&(A.passo-=1),E()}),i("[data-criacao-avancar]",()=>{A&&(A.passo+=1),k="",E()}),i("[data-criacao-criar]",async()=>{if(!A)return;const o=A,u=Jt(o),d=Oa(o);if(d===void 0||!Gt(o.atributos,d)){k="Confira os atributos: 1 ponto de ancestralidade fora do restrito (redistribuição pode ir nele).",E();return}if(!Oo(u,s.papel)){k="Só o mestre cria Ameaça ou ficha acima do N1.",E();return}let g=!1;const q=await Ea(c,(C,R)=>{if(C)return null;g=u.tipo==="ameaca"&&!!R.donoId;const K=u.tipo==="ameaca"?null:R.donoId??(s.papel==="PLAYER"?s.id:null);return{ficha:zo(u),recursos:Ft(u,Ut(o),K)}},s).catch(()=>({ok:!1,truncou:!1}));k=q.ok?g?"Ameaça criada sem dono: só o mestre acessa a ficha dela.":"":"Não deu para criar: a ficha já existe ou sem permissão.",q.ok&&(A=null),E()}),i("[data-subguia]",o=>{pa=o.dataset.subguia,E()}),(y=a.querySelector("#ficha-dono"))==null||y.addEventListener("change",o=>{const u=o.target.value||null;r((d,g)=>({ficha:d,recursos:{...g,donoId:u}}))}),(G=a.querySelector("#ficha-nome"))==null||G.addEventListener("change",o=>{const u=o.target.value;r(d=>({ficha:d,nome:u}))}),i("[data-xp-mais]",()=>r(o=>({ficha:{...o,xp:o.xp+1}}))),i("[data-xp-menos]",()=>r(o=>({ficha:{...o,xp:Math.max(0,o.xp-1)}}))),i("[data-exaustao-mais]",()=>r(o=>({ficha:{...o,exaustao:o.exaustao+1}}))),i("[data-exaustao-menos]",()=>r(o=>({ficha:{...o,exaustao:Math.max(0,o.exaustao-1)}}))),i("[data-ficha-passo]",o=>{const[,u,d]=o.dataset.fichaPasso.split(":");p(g=>lo(g,u,Number(d)))}),i("[data-ficha-pip]",o=>{const[,u,d]=o.dataset.fichaPip.split(":");p(g=>uo(g,u,Number(d)))}),a.querySelectorAll("[data-ficha-valor]").forEach(o=>{let u=!1;const d=()=>{if(u)return;u=!0;const[,g]=o.dataset.fichaValor.split(":"),q=o.value;o.blur(),p(C=>po(C,g,q)??C)};o.addEventListener("keydown",g=>{g.key==="Enter"&&(g.preventDefault(),d()),g.key==="Escape"&&(u=!0,o.blur(),E())}),o.addEventListener("blur",d)}),i("[data-talento-mostrar]",async o=>{var mt,bt;const u=o.dataset.talentoMostrar,g=(await Ot()).get(c),q=w(g),C=q==null?void 0:q.talentos.find(Qt=>Qt.id===u);if(!g||!q||!C)return;if(!ka(g,Ia(g),s,q.tipo)){k="Você não acessa esta ficha.",E();return}const R=(mt=a.querySelector(`[data-talento-nome="${u}"]`))==null?void 0:mt.value,K=(bt=a.querySelector(`[data-talento-texto="${u}"]`))==null?void 0:bt.value,ua=(R??C.nome).trim(),Xt=K??C.texto,Yt=ua||"Talento";await T.broadcast.sendMessage(V,{tipo:"talento-balao",tokenId:c,titulo:Yt,texto:Xt,registrarLog:!0,talentoId:u},{destination:"LOCAL"}).catch(()=>{})});const m=o=>r(u=>({ficha:{...u,talentos:o([...u.talentos])}}));i("[data-condicao-remover]",o=>r(u=>({ficha:{...u,condicoes:(u.condicoes??[]).filter(d=>d.id!==o.dataset.condicaoRemover)}}))),i("[data-casas-abrir]",o=>{ta.add(o.dataset.casasAbrir),E()}),i("[data-casas-fechar]",o=>{ta.delete(o.dataset.casasFechar),E()}),i("[data-casas-pronto]",o=>{const u=o.dataset.casasPronto,d=w(v),g=d==null?void 0:d.talentos.find(C=>C.id===u);if(!d||!g)return;const q=et(g,d);if(!qt(q)){k="Acima do teto pelo N: não salvou.",E();return}ta.delete(u),ma.delete(u),m(C=>C.map(R=>R.id===u?{...R,casas:q}:R))}),i("[data-casas-remover]",o=>{ma.delete(o.dataset.casasRemover),m(u=>u.map(d=>d.id===o.dataset.casasRemover?{...d,casas:void 0}:d))}),i("[data-talento-usar]",async o=>{o.disabled=!0,await T.broadcast.sendMessage(V,{tipo:"talento-usar",tokenId:c,talentoId:o.dataset.talentoUsar},{destination:"LOCAL"}).catch(()=>{})});const n=(o,u,d)=>{const g=w(v),q=g==null?void 0:g.talentos.find(K=>K.id===o);if(!g||!q)return;const R={...et(q,g)};if(u==="nivel"?R.nivel=Number(d)||1:u==="danoFaces"?R.danoFaces=Number(d)||0:u==="bloqueiosGratuitos"?R.bloqueiosGratuitos=Math.max(0,Math.min(2,Number(d)||0)):u==="ajustePm"?R.ajustePm=Math.max(-5,Math.min(5,Number(d)||0)):u==="alvoNumero"?R.alvoNumero=Math.max(1,Math.min(4,Number(d)||1)):u==="alvoTipo"?(R.alvoTipo=d,R.alvoTipo==="si"&&(R.alvoNumero=1)):u==="condicaoNome"?R.condicaoNome=d:R[u]=d,!qt(R)){ma.set(o,R),k="Acima do teto pelo N: não salvou.",E(!0);return}ma.set(o,R),m(K=>K.map(ua=>ua.id===o?{...ua,casas:R}:ua)),E(!0)};a.querySelectorAll("[data-casa]").forEach(o=>o.addEventListener("change",()=>{const[u,d]=o.dataset.casa.split(":");n(u,d,o.value)})),a.querySelectorAll("[data-casa-nome]").forEach(o=>o.addEventListener("change",()=>n(o.dataset.casaNome,"condicaoNome",o.value))),i("[data-talento-mais]",()=>{const o=sa("talento");ta.add(o),m(u=>u.length>=Ja?u:[...u,{id:o,nome:"",texto:""}])}),i("[data-talento-excluir]",o=>m(u=>u.filter(d=>d.id!==o.dataset.talentoExcluir)));const b=(o,u)=>m(d=>{const g=d.findIndex(C=>C.id===o),q=g+u;return g<0||q<0||q>=d.length||([d[q],d[g]]=[d[g],d[q]]),d});i("[data-talento-cima]",o=>b(o.dataset.talentoCima,-1)),i("[data-talento-baixo]",o=>b(o.dataset.talentoBaixo,1)),i("[data-vantagem-remover]",()=>r(o=>({ficha:{...o,vantagem:!1}}))),i("[data-desvantagem-remover]",()=>r(o=>({ficha:{...o,desvantagem:!1}})));const l=o=>{var q,C;const u=a.querySelector(`[data-talento-mostrar="${o}"]`);if(!u)return;const d=((q=a.querySelector(`[data-talento-nome="${o}"]`))==null?void 0:q.value)??"",g=((C=a.querySelector(`[data-talento-texto="${o}"]`))==null?void 0:C.value)??"";u.disabled=!(d.trim()||g.trim())};a.querySelectorAll("[data-talento-nome]").forEach(o=>{o.addEventListener("input",()=>l(o.dataset.talentoNome)),o.addEventListener("change",()=>m(u=>u.map(d=>d.id===o.dataset.talentoNome?{...d,nome:o.value}:d)))}),a.querySelectorAll("[data-talento-texto]").forEach(o=>{o.addEventListener("input",()=>l(o.dataset.talentoTexto)),o.addEventListener("change",()=>m(u=>u.map(d=>d.id===o.dataset.talentoTexto?{...d,texto:o.value}:d)))}),a.querySelectorAll("[data-rp]").forEach(o=>o.addEventListener("change",()=>r(u=>({ficha:{...u,rp:{...u.rp,[o.dataset.rp]:o.value}}})))),i("[data-equip-mais]",()=>r(o=>({ficha:{...o,equipamentos:o.equipamentos.length>=Xa?o.equipamentos:[...o.equipamentos,{id:sa("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),i("[data-equip-excluir]",o=>r(u=>({ficha:{...u,equipamentos:u.equipamentos.filter(d=>d.id!==o.dataset.equipExcluir)}}))),a.querySelectorAll("[data-equip-nome]").forEach(o=>o.addEventListener("change",()=>r(u=>({ficha:{...u,equipamentos:u.equipamentos.map(d=>d.id===o.dataset.equipNome?{...d,nome:o.value}:d)}})))),a.querySelectorAll("[data-equip-descricao]").forEach(o=>o.addEventListener("change",()=>r(u=>({ficha:{...u,equipamentos:u.equipamentos.map(d=>d.id===o.dataset.equipDescricao?{...d,descricao:o.value}:d)}})))),a.querySelectorAll("[data-equip-macro]").forEach(o=>o.addEventListener("change",()=>{const[u,d]=o.dataset.equipMacro.split(":");r(g=>({ficha:{...g,equipamentos:g.equipamentos.map(q=>{if(q.id!==u)return q;const C={ataque:"sem",alcance:"curto",danoFaces:0,bloqueioFaces:0,bloqueiosGratuitos:0,...q.macro};return d==="ataque"?C.ataque=o.value:d==="alcance"?C.alcance=o.value:d==="danoFaces"?C.danoFaces=Number(o.value)||0:d==="bloqueioFaces"?C.bloqueioFaces=Number(o.value)||0:d==="bloqueiosGratuitos"&&(C.bloqueiosGratuitos=Number(o.value)||0),{...q,macro:C}})}})).then(()=>E(!0))})),i("[data-equip-mostrar]",async o=>{await T.broadcast.sendMessage(V,{tipo:"item-balao",tokenId:c,equipId:o.dataset.equipMostrar},{destination:"LOCAL"}).catch(()=>{})}),i("[data-equip-usar]",async o=>{o.disabled=!0;const[u,d]=o.dataset.equipUsar.split(":");await T.broadcast.sendMessage(V,{tipo:"item-macro-usar",tokenId:c,equipId:u,acao:d},{destination:"LOCAL"}).catch(()=>{})}),a.querySelectorAll("[data-riqueza]").forEach(o=>o.addEventListener("change",()=>{r(u=>({ficha:{...u,riquezas:{...u.riquezas,[Number(o.dataset.riqueza)]:o.value}}})).then(()=>E(!0))}));const P=o=>r(u=>({ficha:{...u,notas:o([...u.notas])}}));i("[data-nota-mais]",()=>P(o=>o.length>=Ya?o:[...o,{id:sa("nota"),titulo:"",texto:""}])),i("[data-nota-excluir]",o=>P(u=>u.filter(d=>d.id!==o.dataset.notaExcluir)));const f=(o,u)=>P(d=>{const g=d.findIndex(C=>C.id===o),q=g+u;return g<0||q<0||q>=d.length||([d[q],d[g]]=[d[g],d[q]]),d});i("[data-nota-cima]",o=>f(o.dataset.notaCima,-1)),i("[data-nota-baixo]",o=>f(o.dataset.notaBaixo,1)),a.querySelectorAll("[data-nota-titulo]").forEach(o=>o.addEventListener("change",()=>P(u=>u.map(d=>d.id===o.dataset.notaTitulo?{...d,titulo:o.value}:d)))),a.querySelectorAll("[data-nota-texto]").forEach(o=>o.addEventListener("change",()=>P(u=>u.map(d=>d.id===o.dataset.notaTexto?{...d,texto:o.value}:d))));const x=(o,u={})=>{var g,q;const d=w(v);if(d){if(!ka(v,Ia(v),s,d.tipo)){k="Você não acessa esta ficha.",E(!0);return}Ht(),T.broadcast.sendMessage(V,{tipo:"abrir-popup-rolagem",tokenId:c,nome:v.name||"Token",atributo:o,atributos:d.atributos,tipoRolagem:u.tipoRolagem??"teste",dadoRiqueza:u.dadoRiqueza??0,categoriaRiqueza:u.categoriaRiqueza??"",riquezas:Object.entries(d.riquezas).filter(([,C])=>C!=="—").map(([C,R])=>`${C}:${R.slice(1)}`).join(","),pa:((g=ca(v))==null?void 0:g.pa)??0,par:((q=ca(v))==null?void 0:q.par)??0,soMestre:!v.visible||d.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};i("[data-atributo-rolar]",o=>x(o.dataset.atributoRolar)),i("[data-riqueza-rolar]",o=>{const u=Number(o.dataset.riquezaRolar),d=w(v),g=d==null?void 0:d.riquezas[u];x(null,{tipoRolagem:"riqueza",dadoRiqueza:g&&g!=="—"?Number(g.slice(1)):0,categoriaRiqueza:String(u)})}),i("[data-subida-pv]",()=>{I&&(I.pontosPv+=1),E()}),i("[data-subida-pm]",()=>{I&&(I.pontosPm+=1),E()}),i("[data-subida-pv-menos]",()=>{I&&(I.pontosPv-=1),E()}),i("[data-subida-pm-menos]",()=>{I&&(I.pontosPm-=1),E()}),i("[data-subida-atributo]",o=>{I&&(I.atributo=o.dataset.subidaAtributo),E()}),(Y=a.querySelector("#subida-talento-nome"))==null||Y.addEventListener("input",o=>{I&&(I.talentoNome=o.target.value)}),(pt=a.querySelector("#subida-talento-texto"))==null||pt.addEventListener("input",o=>{I&&(I.talentoTexto=o.target.value)}),i("[data-subida-depois]",()=>{I=null,E()}),i("[data-subida-aplicar]",async()=>{var d,g;if(!I)return;const o=I;o.talentoNome=((d=a.querySelector("#subida-talento-nome"))==null?void 0:d.value)??"",o.talentoTexto=((g=a.querySelector("#subida-talento-texto"))==null?void 0:g.value)??"";const u=await Ea(c,(q,C)=>q?jo(q,C,o):null,s).catch(()=>({ok:!1,truncou:!1}));k=u.ok?"":"Subida recusada: confira pontos e atributo.",u.ok&&(I=null),E()})}function ja(){try{return window.localStorage}catch{return null}}function O(){return j===null&&(j=vo(ja())),j}function fe(){return Ca===void 0&&(Ca=Po(ja())),Ca}function Fa(t){Ca=t,na=!1,fo(ja(),t)}const Ga=`Biblioteca cheia (${Dt} fichas): não salvou. Apague alguma ficha antes de salvar outra.`;function Z(){const t=$o(ja(),j??[]);return t||(N="Não deu para guardar no aparelho (armazenamento cheio ou bloqueado). Exporte o arquivo para não perder."),t}function L(){H="",z()}function $e(t,s){const a=w(t);if(!a)return null;const i=ca(t)??{...kt};return nt({id:sa("biblioteca"),nome:t.name||"Token",ficha:a,recursos:{...i,donoId:i.donoId},imagem:Ra(t)?t.image:null,grade:Ra(t)?t.grid:null,escala:t.scale,rotacao:t.rotation})}function he(t){return nt({id:sa("biblioteca"),nome:t.name||"Token",ficha:t.metadata[it],recursos:t.metadata[Rt],imagem:Ra(t)?t.image:null,grade:Ra(t)?t.grid:null,escala:t.scale,rotacao:t.rotation})}const Tt={url:"https://ilsanfer.github.io/Degraus-de-Dados/icon.png",mime:"image/png",width:200,height:200};function Lt(t,s,a,i,e,c){const{grade:v,escala:r}=Ao(t,Tt),m=Zt(t.imagem??Tt,v).name(s).layer("CHARACTER").position(c).scale(r).rotation(t.rotacao).visible(e).build();return m.metadata[it]=wo({...a,tokenId:m.id}),m.metadata[Rt]=mo(i),m}function ge(t){return t.imagem?`<img class="retrato" src="${h(t.imagem.url)}" alt="" loading="lazy" decoding="async" />`:`<span class="retrato retrato-letra">${h(t.nome.slice(0,1).toUpperCase())}</span>`}function Ae(t){const s=t.ficha,a=t.recursos,i=(e,c,v,r,p)=>`
    <label class="bib-campo">${c}
      <input type="number" data-bib-editar="${e}" value="${v}"
        min="${r}" max="${p}" /></label>`;return`<div class="ficha-cartao bib-editor">
    <div class="linha-espaco"><strong>Editar guardada</strong>
      <span class="chip">${s.tipo==="jogador"?"Jogador":`Ameaça · ${oa[s.categoria??"comum"]}`}</span></div>
    <p class="ficha-dica">Editar a guardada não mexe nos tokens já em cena.
      Talentos, equipamentos e notas ficam como estão — ajuste-os
      invocando, editando na ficha e salvando de novo.</p>
    <label class="ficha-rotulo">Nome</label>
    <input class="ficha-campo" data-bib-editar="nome"
      maxlength="${F}" value="${h(t.nome)}" />
    <div class="bib-grade">
      ${i("nivel","N",s.nivel,1,12)}
      ${i("xp","XP",s.xp,0,999)}
      ${i("exaustao","Exaustão",s.exaustao,0,99)}
      ${_.map(e=>i(`atributo-${e}`,e,s.atributos[e],-1,4)).join("")}
    </div>
    ${["ancestralidade","origem","profissao"].map(e=>`
      <label class="ficha-rotulo">${e==="ancestralidade"?"Ancestralidade":e==="origem"?"Origem":"Profissão"}</label>
      <input class="ficha-campo" data-bib-editar="${e}"
        maxlength="${F}" value="${h(s[e])}" />`).join("")}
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
  </div>`}function Pe(){const t=fe();if(!t)return"";const s=a=>`<li>${h(a.origem)}${a.posicao?` · registro ${a.posicao}`:""}${a.nome?` · “${h(a.nome)}”`:""}${a.id?` · id ${h(a.id)}`:""} — ${h(a.motivo)}</li>`;return`<div class="ficha-cartao bib-resumo">
    <div class="linha-espaco"><strong>Última importação</strong>
      <button class="controle" data-bib-resumo-dispensar>Dispensar</button>
    </div>
    ${t.linhas.map(a=>`<p class="ficha-dica">${h(a)}</p>`).join("")}
    ${t.totalRecusadas?`<div class="ficha-acoes">
      <button class="controle" data-bib-resumo-recusadas
        aria-expanded="${na}">${na?"Esconder recusadas":`Ver recusadas (${t.totalRecusadas})`}</button>
    </div>`:""}
    ${na&&t.recusadas.length?`<ul class="bib-recusadas">${t.recusadas.map(s).join("")}</ul>${t.totalRecusadas>t.recusadas.length?`<p class="ficha-dica">…e mais ${t.totalRecusadas-t.recusadas.length} recusada(s) além das listadas.</p>`:""}`:""}
  </div>`}function xe(t,s,a){const i=O(),e=Ua(i,s,Za,at),c=(a==null?void 0:a.length)===1?t.get(a[0]):void 0,v=!!c&&Aa(t,s).some(m=>m.id===c.id)&&!!w(c),r=[["tudo","Tudo"],["jogadores","Jogadores"],["ameacas","Ameaças"],["chefes","Chefes"]],p=e.map(m=>{const n=m.ficha,b=m.recursos;return`<div class="bastidor-linha bib-linha">
      ${ge(m)}
      <span class="bastidor-textos">
        <span class="nome">${h(m.nome)}</span>
        <span class="sub">${n.tipo==="jogador"?"Jogador":`Ameaça · ${oa[n.categoria??"comum"]}`} · N ${n.nivel}
          · PV ${b.pv}/${b.pvMax} · PM ${b.pm}/${b.pmMax}
          · PA ${b.pa}/${b.paMax} · PR ${b.par}/${b.parMax}</span>
      </span>
      <span class="bib-acoes">
        <button class="controle principal" data-bib-invocar="${m.id}">Invocar</button>
        <button class="controle" data-bib-editar-abrir="${m.id}">Editar</button>
        ${ea===m.id?`<button class="controle bib-apagar" data-bib-apagar-confirmar="${m.id}">Apagar mesmo</button>
             <button class="controle" data-bib-apagar-cancelar>Não</button>`:`<button class="controle" data-bib-apagar="${m.id}">Apagar</button>`}
      </span>
    </div>${aa===m.id?Ae(m):""}`}).join("");return`
    <button class="controle principal bib-largo" data-bib-salvar-selecionado
      ${v?"":"disabled"}>
      Salvar ficha do token selecionado</button>
    ${v?"":`<p class="ficha-dica">Selecione um token com ficha
      na mesa para salvar aqui.</p>`}
    ${X?`<div class="ficha-cartao">
      <p class="ficha-dica">Já existe “${h(X.nome)}”
        na biblioteca. Substituir a guardada ou salvar nova cópia?</p>
      <div class="ficha-acoes">
        <button class="controle" data-bib-salvar-cancelar>Cancelar</button>
        <button class="controle" data-bib-salvar-copia>Nova cópia</button>
        <button class="controle principal" data-bib-salvar-substituir>Substituir</button>
      </div></div>`:""}
    <input class="ficha-campo" id="busca-biblioteca" placeholder="Buscar na biblioteca…"
      maxlength="${F}"
      value="${h(Za)}" autocomplete="off" />
    <div class="subguias bib-filtros">${r.map(([m,n])=>`<button data-bib-filtro="${m}"
        class="${at===m?"on":""}">${n}</button>`).join("")}
    </div>
    <div class="bib-ferramentas">
      <button class="controle" data-bib-importar>Importar arquivo(s)</button>
      <button class="controle" data-bib-exportar>Exportar arquivo</button>
      <button class="controle" data-bib-owlbear-guardar>Guardar no Owlbear</button>
      <button class="controle" data-bib-owlbear-carregar>Carregar do Owlbear</button>
      <input type="file" id="bib-arquivos" accept=".json,application/json"
        multiple hidden />
    </div>
    <p class="ficha-dica">${e.length} de ${i.length}
      ficha(s) neste aparelho (limite ${Dt}).
      Importe várias bibliotecas para montar um bestiário;
      invocar aparece como salvou${s.papel==="GM"?"; Ameaça surge invisível":""}.</p>
    ${N?`<div class="mensagem">${h(N)}</div>`:""}
    ${Pe()}
    <div id="lista-biblioteca">${p||`<p class="vazio grande">Nenhuma ficha aqui ainda. Salve a do
        token selecionado, importe um arquivo ou carregue do Owlbear.</p>`}</div>`}function qe(t,s){if(Da!==t.id)return"";const a={leve:"leve",media:"média",grave:"grave"};return`<div class="bastidor-condicoes">
    <div class="bastidor-cond-chips">${(s.condicoes??[]).map(e=>`<span class="chip chip-condicao" title="${h(e.fonte)} · ${h(jt(e.duracao))}">${h(e.nome)} · ${a[e.gravidade]} <button data-bastidor-cond-remover="${t.id}" data-cond-id="${h(e.id)}" aria-label="Remover ${h(e.nome)}">×</button></span>`).join("")||'<span class="sub">Sem condições.</span>'}
      ${s.vantagem?'<span class="chip chip-vantagem">⭐ Vantagem</span>':""}
      ${s.desvantagem?'<span class="chip chip-desvantagem">🔻 Desvantagem</span>':""}
    </div>
    <div class="bastidor-cond-linha">
      <select data-bastidor-cond-escolha aria-label="Condição">
        ${rt.map(e=>`<option value="${e.id}" ${ia===e.id?"selected":""}>${e.nome}</option>`).join("")}
        <option value="personalizada" ${ia==="personalizada"?"selected":""}>Personalizada…</option>
      </select>
      ${ia==="personalizada"?`<input data-bastidor-cond-nome maxlength="${F}"
            placeholder="Nome da condição" autocomplete="off"
            value="${h(Wa)}" />`:""}
      <select data-bastidor-cond-gravidade aria-label="Gravidade">
        ${["leve","media","grave"].map(e=>`<option value="${e}" ${Ka===e?"selected":""}>${a[e]}</option>`).join("")}
      </select>
      <button class="controle principal"
        data-bastidor-cond-aplicar="${t.id}">Aplicar</button>
    </div>
    <div class="bastidor-cond-linha">
      <button class="controle ${s.vantagem?"on":""}"
        data-bastidor-vantagem="${t.id}">⭐ Vantagem</button>
      <button class="controle ${s.desvantagem?"on":""}"
        data-bastidor-desvantagem="${t.id}">🔻 Desvantagem</button>
    </div>
  </div>`}function Ee(t,s,a,i,e){var f;const c=da("bastidores"),v=`<div class="subguias bib-subguias">
    <button data-bastidor-subguia="tokens"
      class="${fa==="tokens"?"on":""}">Tokens</button>
    <button data-bastidor-subguia="biblioteca"
      class="${fa==="biblioteca"?"on":""}">Biblioteca</button>
  </div>`;if(fa==="biblioteca"){const x=`<div class="bastidores">${v}${xe(t,s,e)}</div>`;if(x===H)return;H=x;const $=document.activeElement,S=($==null?void 0:$.id)==="busca-biblioteca"?$.selectionStart:null,M=c.scrollTop;if(c.innerHTML=x,c.scrollTop=M,Va(c,t,s,i,e),S!==null){const y=c.querySelector("#busca-biblioteca");y==null||y.focus(),y==null||y.setSelectionRange(S,S)}return}const r=Aa(t,s),p=new Map(i.map(x=>[x.id,x.name])),m=r.filter(x=>(x.name||"").toLowerCase().includes(Ba.trim().toLowerCase())).map(x=>{const $=w(x),S=ca(x),M=io(a,x.id),y=Ia(x),G=s.papel!=="GM"?"":`<label class="bastidor-dono">Dono
            <select data-bastidor-dono="${x.id}"
              data-dono-atual="${h(y??"")}"
              aria-label="Dono de ${h(x.name||"Token")}">
              <option value="" ${y?"":"selected"}>Mestre</option>
              ${y&&!p.has(y)?`<option value="${h(y)}" selected>Jogador (fora da sala)</option>`:""}
              ${i.filter(Y=>Y.role!=="GM").map(Y=>`<option value="${h(Y.id)}" ${y===Y.id?"selected":""}>${h(Y.name)}</option>`).join("")}
            </select>
          </label>`;return`<div class="bastidor-item"><div class="bastidor-linha">
        <button class="bastidor-abrir" data-bastidor-token="${x.id}">
        ${oe(x,x.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${h(x.name||"Token")}</span>
          <span class="sub">${$?`${$.tipo==="jogador"?"Jogador":`Ameaça · ${oa[$.categoria??"comum"]}`} · N ${$.nivel}`:"Sem ficha"}
          ${M?` · ${no(M.grupo)}`:""}
          ${s.papel==="GM"?"":y?` · dono: ${h(p.get(y)??"jogador")}`:" · dono: mestre"}
          ${x.visible?"":" · oculto"}</span>
          ${S?`<span class="sub">PV ${S.pv}/${S.pvMax} · PM ${S.pm}/${S.pmMax} · PA ${S.pa}/${S.paMax} · PR ${S.par}/${S.parMax}</span>`:""}
        </span>
        </button>
        ${$?`<button class="controle"
          data-bastidor-condicoes="${x.id}"
          aria-expanded="${Da===x.id}">Condições</button>`:`<button class="controle principal"
          data-bastidor-criar="${x.id}">Criar ficha</button>`}
        ${G}
      </div>${$?qe(x,$):""}</div>`}).join(""),n=`<div class="bastidores">${v}
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      maxlength="${F}"
      value="${h(Ba)}" autocomplete="off" />
    <p class="ficha-dica">${s.papel==="GM"?`${r.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${m||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(n===H)return;H=n;const b=document.activeElement,l=c.querySelector("#lista-bastidores");if(b&&c.contains(b)&&b.id==="busca-bastidores"&&l){l.innerHTML=m||'<p class="vazio grande">Nenhum token acessível.</p>',Va(c,t,s,i,e);return}const P=c.scrollTop;c.innerHTML=n,c.scrollTop=P,(f=c.querySelector("#busca-bastidores"))==null||f.addEventListener("input",x=>{Ba=x.target.value,H="",z()}),Va(c,t,s,i,e)}function Va(t,s,a,i,e){var r,p,m;t.querySelectorAll("[data-bastidor-subguia]").forEach(n=>n.addEventListener("click",()=>{fa=n.dataset.bastidorSubguia,N="",L()}));const c=n=>{B=n,A=null,I=null,k="",D="ficha",za(),ha=0,E()};t.querySelectorAll("[data-bastidor-token]").forEach(n=>n.addEventListener("click",()=>c(n.dataset.bastidorToken))),t.querySelectorAll("[data-bastidor-criar]").forEach(n=>n.addEventListener("click",()=>c(n.dataset.bastidorCriar))),fa==="biblioteca"&&Me(t,s,a,e),t.querySelectorAll("[data-bastidor-condicoes]").forEach(n=>n.addEventListener("click",()=>{const b=n.dataset.bastidorCondicoes;Da=Da===b?null:b,L()}));const v=async(n,b)=>{await Ea(n,l=>l?{ficha:b(l)}:null,a).catch(()=>({ok:!1,truncou:!1})),L()};(r=t.querySelector("[data-bastidor-cond-escolha]"))==null||r.addEventListener("change",n=>{ia=n.target.value,L()}),(p=t.querySelector("[data-bastidor-cond-nome]"))==null||p.addEventListener("input",n=>{Wa=n.target.value}),(m=t.querySelector("[data-bastidor-cond-gravidade]"))==null||m.addEventListener("change",n=>{Ka=n.target.value}),t.querySelectorAll("[data-bastidor-cond-aplicar]").forEach(n=>n.addEventListener("click",()=>{var l;const b=ia==="personalizada"?Wa.trim():((l=rt.find(P=>P.id===ia))==null?void 0:l.nome)??"";b&&v(n.dataset.bastidorCondAplicar,P=>({...P,condicoes:Mo(P.condicoes??[],{id:sa("condicao"),nome:b,gravidade:Ka})}))})),t.querySelectorAll("[data-bastidor-cond-remover]").forEach(n=>n.addEventListener("click",()=>{v(n.dataset.bastidorCondRemover,b=>({...b,condicoes:Co(b.condicoes??[],n.dataset.condId)}))})),t.querySelectorAll("[data-bastidor-vantagem]").forEach(n=>n.addEventListener("click",()=>{v(n.dataset.bastidorVantagem,b=>({...b,vantagem:!b.vantagem,desvantagem:b.vantagem?b.desvantagem:!1}))})),t.querySelectorAll("[data-bastidor-desvantagem]").forEach(n=>n.addEventListener("click",()=>{v(n.dataset.bastidorDesvantagem,b=>({...b,desvantagem:!b.desvantagem,vantagem:b.desvantagem?b.vantagem:!1}))})),a.papel==="GM"&&t.querySelectorAll("[data-bastidor-dono]").forEach(n=>n.addEventListener("change",async()=>{const b=n.dataset.bastidorDono,l=n.value||null;if(!(l===null||l===n.dataset.donoAtual||i.some(f=>f.id===l&&f.role!=="GM"))){z();return}await zt(b,f=>({...f,donoId:l}),a).catch(()=>!1),H="",z()}))}function Me(t,s,a,i){var v;const e=(r,p)=>t.querySelectorAll(r).forEach(m=>m.addEventListener("click",()=>p(m)));(v=t.querySelector("#busca-biblioteca"))==null||v.addEventListener("input",r=>{Za=r.target.value,L()}),e("[data-bib-filtro]",r=>{at=r.dataset.bibFiltro,L()}),e("[data-bib-salvar-selecionado]",()=>{const r=(i==null?void 0:i.length)===1?s.get(i[0]):void 0;if(!r||!Aa(s,a).some(n=>n.id===r.id))return;const p=$e(r);if(!p)return;if(O().find(n=>Q(n,a)&&n.nome.trim().toLowerCase()===p.nome.trim().toLowerCase()))X=p,N="";else{const n=Pa(O(),p);n.salvou?(j=n.entradas,Z()&&(N=`“${p.nome}” guardada na biblioteca.`)):N=Ga}L()}),e("[data-bib-salvar-substituir]",()=>{const r=X;if(!r)return;const p=O().find(n=>Q(n,a)&&n.nome.trim().toLowerCase()===r.nome.trim().toLowerCase()),m=Pa(O(),r,p==null?void 0:p.id);X=null,m.salvou?(j=m.entradas,Z()&&(N=`“${r.nome}” substituída na biblioteca.`)):N=m.motivo==="limite"?Ga:"A ficha guardada não foi encontrada para substituir.",L()}),e("[data-bib-salvar-copia]",()=>{const r=X;if(!r)return;const p=Pa(O(),r);p.salvou?(j=p.entradas,X=null,Z()&&(N=`Nova cópia de “${r.nome}” guardada.`)):N=Ga,L()}),e("[data-bib-resumo-dispensar]",()=>{Fa(null),L()}),e("[data-bib-resumo-recusadas]",()=>{na=!na,L()}),e("[data-bib-salvar-cancelar]",()=>{X=null,L()}),e("[data-bib-invocar]",async r=>{const p=O().find(n=>n.id===r.dataset.bibInvocar);if(!p)return;const m=ho(p,[...s.values()].map(n=>n.name||""),a);if(!m){N="Você só invoca as suas fichas.",L();return}try{const[n,b]=await Promise.all([T.viewport.getWidth(),T.viewport.getHeight()]),l=await T.viewport.inverseTransformPoint({x:n/2,y:b/2}),P=await T.scene.grid.snapPosition(l).catch(()=>l),f=Lt(p,m.nome,m.ficha,m.recursos,m.visivel,P);await T.scene.items.addItems([f]),await T.player.select([f.id],!0).catch(()=>{}),N=m.visivel?`“${m.nome}” invocada no centro da vista, como salvou.`:`“${m.nome}” invocada invisível, como salvou.`}catch{N="Não deu para invocar nesta cena."}L()}),e("[data-bib-editar-abrir]",r=>{aa=r.dataset.bibEditarAbrir,ea=null,L()}),e("[data-bib-editar-cancelar]",()=>{aa=null,L()}),e("[data-bib-editar-salvar]",r=>{const p=O().find(P=>P.id===r.dataset.bibEditarSalvar);if(!p||!Q(p,a))return;const m=P=>{var f;return((f=t.querySelector(`[data-bib-editar="${P}"]`))==null?void 0:f.value)??""},n=(P,f)=>{const x=Number(m(P));return Number.isFinite(x)?x:f},b=nt({...p,nome:m("nome").trim()||p.nome,ficha:{...p.ficha,nivel:n("nivel",p.ficha.nivel),xp:n("xp",p.ficha.xp),exaustao:n("exaustao",p.ficha.exaustao),ancestralidade:m("ancestralidade"),origem:m("origem"),profissao:m("profissao"),atributos:Object.fromEntries(_.map(P=>[P,n(`atributo-${P}`,p.ficha.atributos[P])]))},recursos:{...p.recursos,pv:n("pv",p.recursos.pv),pvMax:n("pvMax",p.recursos.pvMax),pm:n("pm",p.recursos.pm),pmMax:n("pmMax",p.recursos.pmMax),pa:n("pa",p.recursos.pa),paMax:n("paMax",p.recursos.paMax),par:n("par",p.recursos.par),parMax:n("parMax",p.recursos.parMax),donoId:p.recursos.donoId}});if(!b)return;const l=Pa(O(),b,p.id);if(!l.salvou){N="A ficha guardada não foi encontrada para atualizar.",L();return}j=l.entradas,aa=null,Z()&&(N=`“${b.nome}” atualizada na biblioteca.`),L()}),e("[data-bib-apagar]",r=>{ea=r.dataset.bibApagar,L()}),e("[data-bib-apagar-cancelar]",()=>{ea=null,L()}),e("[data-bib-apagar-confirmar]",r=>{const p=O().find(m=>m.id===r.dataset.bibApagarConfirmar);!p||!Q(p,a)||(j=O().filter(m=>m.id!==p.id),ea=null,aa===p.id&&(aa=null),Z()&&(N=`“${p.nome}” apagada da biblioteca.`),L())});const c=t.querySelector("#bib-arquivos");e("[data-bib-importar]",()=>{xa(),c==null||c.click()}),c==null||c.addEventListener("change",async()=>{const r=[...c.files??[]];if(!r.length)return;const p=[],m=[];let n=0;for(const b of r){if(b.size>20*1024*1024){p.push(`${b.name}: não importado — arquivo acima de 20 MB.`),m.push({origem:b.name,posicao:null,nome:"",id:"",motivo:"arquivo acima de 20 MB"});continue}const l=bo(await b.text());if(l.erroArquivo){p.push(`${b.name}: não importado — ${l.erroArquivo}.`),m.push(...l.recusadas.map(M=>({...M,origem:b.name})));continue}const P=l.entradas.filter(M=>Q(M,a)),f=M=>l.posicoes[l.entradas.indexOf(M)]??null,x=l.entradas.filter(M=>!Q(M,a)).map(M=>({origem:b.name,posicao:f(M),nome:M.nome,id:M.id,motivo:"sem permissão para esta ficha"})),$=vt(O(),P);j=$.entradas,n+=$.adicionadas;const S=l.recusadas.length+x.length+$.descartadasPorLimite.length;p.push(`${b.name}: ${$.adicionadas} nova(s), ${$.repetidas} repetida(s), ${S} recusada(s) de ${l.total}.`),m.push(...l.recusadas.map(M=>({...M,origem:b.name})),...x,...$.descartadasPorLimite.map(M=>{const y=P.find(G=>G.id===M.id);return{...M,origem:b.name,posicao:y?f(y):M.posicao}}))}Fa({linhas:p,recusadas:m,totalRecusadas:m.length}),Z()&&(N=`Importação: ${n} ficha(s) nova(s). Detalhes no resumo abaixo.`),L()}),e("[data-bib-exportar]",()=>{xa();const r=Ua(O(),a,"","tudo"),p=new Blob([go(r)],{type:"application/json"}),m=URL.createObjectURL(p),n=document.createElement("a");n.href=m,n.download="degraus-de-dados-biblioteca.json",n.click(),setTimeout(()=>URL.revokeObjectURL(m),1e3),N=`Arquivo exportado com ${r.length} ficha(s).`,L()}),e("[data-bib-owlbear-guardar]",async()=>{const r=Ua(O(),a,"","tudo");if(!r.length){N="Biblioteca vazia: nada para guardar no Owlbear.",L();return}try{const p=r.map((m,n)=>Lt(m,m.nome,m.ficha,m.recursos,!0,{x:n%5*300,y:Math.floor(n/5)*300}));xa(),await T.assets.uploadScenes([{name:"Biblioteca Degraus",grid:{dpi:150,style:{lineType:"SOLID",lineOpacity:.4,lineColor:"LIGHT",lineWidth:1},type:"SQUARE",measurement:"CHEBYSHEV",scale:"5ft"},fog:{filled:!1,style:{color:"#000"}},items:p}]),N=`Biblioteca guardada no Owlbear (${r.length} ficha(s)). Guardar de novo gera cena nova: apague a antiga no drive.`}catch{N="Não deu para guardar no Owlbear."}L()}),e("[data-bib-owlbear-carregar]",async()=>{try{xa();const r=await T.assets.downloadScenes(!1,"Biblioteca Degraus");if(!r.length)N="Nenhuma cena escolhida.";else{const p=[],m=[];r[0].items.forEach((l,P)=>{const f=he(l);if(f){m.push(f);return}l.metadata[it]&&p.push({origem:"Owlbear",posicao:P+1,nome:l.name||"",id:l.id,motivo:"ficha inválida na cena guardada"})});const n=m.filter(l=>Q(l,a));p.push(...m.filter(l=>!Q(l,a)).map(l=>({origem:"Owlbear",posicao:m.indexOf(l)+1,nome:l.nome,id:l.id,motivo:"sem permissão para esta ficha"})));const b=vt(O(),n);j=b.entradas,p.push(...b.descartadasPorLimite.map(l=>({...l,origem:"Owlbear"}))),Fa({linhas:[`Owlbear: ${b.adicionadas} nova(s), ${b.repetidas} repetida(s), ${p.length} recusada(s).`],recusadas:p,totalRecusadas:p.length}),Z()&&(N=`Do Owlbear: ${b.adicionadas} ficha(s) nova(s). Detalhes no resumo abaixo.`)}}catch{N="Não deu para carregar do Owlbear."}L()})}function st(t,s,a,i){var m;const e=da("dados");if(t&&s){const n=Aa(t,s).filter(f=>w(f)),b=To(a,n.map(f=>f.id)),l=b?t.get(b):void 0,P=l?w(l):null;if(tt=l&&P?{id:l.id,nome:l.name||"Token"}:null,l&&P){const f=ca(l),x={pa:(f==null?void 0:f.pa)??0,par:(f==null?void 0:f.par)??0},$=i?ro(i,l.id,x):x.par>0?"par":x.pa>0?"pa":null,S={nome:l.name||"Token",valores:P.atributos,riquezasFicha:new Map(Object.entries(P.riquezas).filter(([,y])=>y!=="—").map(([y,G])=>[Number(y),Number(G.slice(1))])),custo:$?{recurso:$==="par"?"PR":"PA",saldo:x[$]}:null,soMestre:!l.visible||P.tipo==="ameaca",efeitoTeste:P.vantagem?"vantagem":P.desvantagem?"desvantagem":null},M=JSON.stringify([l.id,S.nome,S.valores,[...S.riquezasFicha],S.custo,S.soMestre,S.efeitoTeste]);if(J&&Sa===l.id){M!==ba&&(ba=M,J.atualizar(S));return}Sa=l.id,ba=M,ra=`menu-dados:${l.id}`,e.innerHTML="",J=xo(e,{tokenId:l.id,atributoDefinido:null,livre:!1,travado:!1,tipoInicial:"teste",areaInicial:"",danoModoInicial:null,macroContexto:"",categoriaRiquezaInicial:2,dadoRiquezaInicial:0,modificadorInicial:W,mostrarModificador:!0,selecaoInicial:U,cdInicial:0,confirmacaoRiqueza:null,confirmarRiquezaExterna:!0,envolverPopup:!1,...S},{onCancelar:()=>J==null?void 0:J.reiniciar(),onFechar:()=>{},onMudou:y=>{U=y.selecao,W=y.modificador,Ma()}}),J.desenhar();return}}if(tt)return;J=null,Sa=null,ba="";const c=Et(U)===0,r=`<div class="guia-dados">
    <span class="seletor-dica">Rolagem avulsa — selecione um token com ficha para Teste/Dano/Riqueza</span>
    <span class="seletor-dados">${dt.map(n=>{const b=U[n]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${n}"
          data-dado-guia="${n}"
          style="background:${Vo[n]}"
          title="d${n}: clique adiciona, clique direito tira"
          aria-label="Adicionar um d${n} ao conjunto">${n}</button>
        ${b>0?`<span class="seletor-selo">${b}</span>
        <button class="seletor-tirar" data-dado-guia-tirar="${n}"
          aria-label="Tirar um d${n} do conjunto">−</button>`:""}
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
      <strong>${Ho(U,W)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${c?"disabled":""}>🎲 Rolar</button>
  </div>`;if(r===ra)return;ra=r,e.innerHTML=r;const p=(n,b)=>{U=Jo(U,n,b),st(),Ma()};e.querySelectorAll("[data-dado-guia]").forEach(n=>{const b=Number(n.dataset.dadoGuia);n.addEventListener("click",()=>p(b,1)),n.addEventListener("contextmenu",l=>{l.preventDefault(),p(b,-1)})}),e.querySelectorAll("[data-dado-guia-tirar]").forEach(n=>n.addEventListener("click",()=>p(Number(n.dataset.dadoGuiaTirar),-1))),e.querySelectorAll("[data-modificador]").forEach(n=>n.addEventListener("click",()=>{W=_o(W,Number(n.dataset.modificador)),st(),Ma()})),(m=e.querySelector("[data-dados-rolar]"))==null||m.addEventListener("click",()=>{Et(U)!==0&&T.broadcast.sendMessage(V,{tipo:"abrir-popup-rolagem",tokenId:"",nome:Ht(),atributo:null,atributos:{},tipoRolagem:"comum",selecao:Object.entries(U).filter(([,n])=>n>0).map(([n,b])=>`${n}:${b}`).join(","),modificador:W,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})})}async function Ce(){const t=++yt,s=[la,H,ra],[a,i,e,c,v]=await Promise.all([qo(),Ot(),se(),T.player.getSelection(),ee()]);if(t!==yt)return;const r=v.find(m=>m.id===e.id);r!=null&&r.name&&(ya=r.name),D==="ficha"&&be(i,e,c,v),D==="bastidores"&&Ee(i,e,a,v,c),D==="dados"&&st(i,e,c,a),(s[0]!==la||s[1]!==H||s[2]!==ra||D!==St)&&(St=D,Ma())}let Ha=0,_a=null;async function Se(){var t,s;if(!(It(!1,(t=document.activeElement)==null?void 0:t.tagName)&&((s=document.activeElement)!=null&&s.classList.contains("mini-valor"))))try{await Promise.race([Wo("desenhos-painel",Ce),new Promise((a,i)=>setTimeout(()=>i(new Error("leitura demorou")),3e3))]),Ha=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),Ha<10&&_a===null&&(Ha+=1,_a=setTimeout(()=>{_a=null,z()},600))}}const ye=eo(Se,50);function z(t=!0){var s,a;It(!1,(s=document.activeElement)==null?void 0:s.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))||ye(t)}let Nt=!1;T.onReady(()=>{if(Nt)return;Nt=!0,te(),Zo(),Xo();let t="";T.scene.onMetadataChange(e=>{const c=ao(e,Wt,{incluirHistorico:!1});c!==t&&(t=c,z(!1))});let s="";T.scene.items.onChange(e=>{Yo("eventos-itens");const c=Qo("impressao-itens",()=>Mt.impressao(e,Kt,{tokenFichaId:D==="ficha"?B:null}));c!==s&&(s=c,z(!1))});let a="";T.player.onChange(e=>{va={id:e.id,papel:e.role};const c=to(e);c!==a&&(a=c,z(!1))});let i="";T.party.onChange(e=>{j=null,Ta=e.map(v=>({id:v.id,name:v.name,role:v.role}));const c=oo(e);c!==i&&(i=c,z(!1))}),T.scene.onReadyChange(e=>{e&&(Mt.limpar(),A=null,I=null,k="",j=null,N="",aa=null,ea=null,X=null,la="",H="",ra="",tt=null,J=null,Sa=null,ba="",z())}),z()});
