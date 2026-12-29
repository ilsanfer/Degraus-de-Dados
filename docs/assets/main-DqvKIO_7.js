import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as R,d as U,c as ae,b as oe,f as no,Y as ee,a as Do}from"./constantes-B0_PpcpH.js";import{d as te,e as se,f as ie,g as ne,c as re}from"./reconciliacao-lNpTdem9.js";import{_ as Oo,P as zo,h as ce,H as le,r as de,y as ue,a1 as pe,a2 as me,a0 as be,n as ve}from"./iniciativa-BONxG1bW.js";import{b as fe,p as K,m as fo,l as $e,c as he,g as ge,t as Pa,M as jo,d as Ae,n as ro,f as Xa,s as Pe,i as Ia,e as xe,h as qe}from"./biblioteca-BDgOiA0Z.js";import{m as Me}from"./menu-rolagem-Ch-ESF5M.js";import{C as co,l as Ee,t as wo,q as Se,f as G,r as la,d as ka,o as Fo,e as Ma,k as Ce,n as Ne}from"./selos-condicoes-BAklw5MH.js";import{f as ye,p as Da,H as Bo,M as V,R as ta,J as _,K as Go,L as Te,N as Re,g as Le,O as Vo,P as lo,Q as uo,S as $o,T as Ba,U as Ie,V as ke,W as ho,X as go,Y as Ho,Z as De,_ as _o,$ as Qa,a0 as ga,a1 as Oe,I as ze,a2 as je,u as Ao,v as Po,q as xo,a3 as qo,a4 as we,i as Mo,a5 as Fe,a6 as Eo,a7 as Be,a8 as Ge,o as ia,a9 as Ya,aa as Wa,ab as Ve,m as So,a as He,ac as _e,ad as Ue}from"./ficha-kti7vzgf.js";import{C as Je,s as Co,c as ja,d as Xe,p as Qe,e as Ye,f as We}from"./rolador-D8r6hVdw.js";import{e as Ke,c as Ze,m as at,a as ot}from"./contadores-CSMbTEHT.js";import{e as et}from"./texto-sentFWZL.js";const po=document.getElementById("app"),No=re();document.body.classList.add("painel-plugin");const Ka=new URLSearchParams(location.search);let z=["ficha","bastidores","dados"].includes(Ka.get("guia"))?Ka.get("guia"):"ficha",F=Ka.get("token")||null;const tt=()=>{try{R.broadcast.sendMessage(U,{tipo:"painel-pronto"},{destination:"LOCAL"}).catch(()=>{})}catch{}};let Uo=0;const xa=()=>{Uo=Date.now()+3e3};function st(){var o;try{window.focus()}catch{}(o=document.querySelector(".painel-shell"))==null||o.focus({preventScroll:!0})}window.addEventListener("blur",()=>{if(!(Date.now()<Uo))try{R.broadcast.sendMessage(U,{tipo:"painel-perdeu-foco"},{destination:"LOCAL"}).catch(()=>{})}catch{}});function it(){R.broadcast.onMessage(U,o=>{const i=o.data;(i==null?void 0:i.tipo)==="painel-estado"&&((i.guia==="ficha"||i.guia==="bastidores"||i.guia==="dados")&&(z=i.guia),(typeof i.token=="string"||i.token===null)&&(F=i.token),wa(),ha=0,st(),w())})}po.innerHTML=`
<div class="painel-shell" tabindex="-1">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const ua=o=>document.getElementById(`guia-${o}`);function wa(){po.querySelectorAll("[data-guia]").forEach(o=>{const i=o.dataset.guia===z;o.classList.toggle("ativa",i),o.setAttribute("aria-selected",String(i))}),["ficha","bastidores","dados"].forEach(o=>{ua(o).hidden=o!==z})}po.querySelectorAll("[data-guia]").forEach(o=>o.addEventListener("click",()=>{z!==o.dataset.guia&&(z=o.dataset.guia,wa(),ha=0,w())}));wa();let ha=0,yo=null,To=null;function Ea(o=!1){requestAnimationFrame(()=>{const i=document.querySelector(".painel-shell");if(!i)return;const a=ua(z),n=[i,a].map(v=>v?{height:v.style.height,flex:v.style.flex,overflowY:v.style.overflowY}:null),t=a.scrollTop;i.style.height="auto",a.style.height="auto",a.style.flex="0 0 auto",a.style.overflowY="visible";const r=Math.ceil(i.offsetHeight)+12;[i,a].forEach((v,l)=>{const p=n[l];v&&p&&(v.style.height=p.height,v.style.flex=p.flex,v.style.overflowY=p.overflowY)}),a.scrollTop=t,!(Math.abs(r-ha)<=2&&z===yo)&&(ha=r,yo=z,R.broadcast.sendMessage(U,{tipo:"painel-altura",altura:r,guia:z,token:F},{destination:"LOCAL"}).catch(()=>{}))})}let Ro=0;const $=et;function nt(o,i){var n;const a=o&&o.type==="IMAGE"?(n=o.image)==null?void 0:n.url:void 0;return a?`<img class="retrato" src="${$(a)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${$(i.slice(0,1).toUpperCase())}</span>`}let pa="jogo",O="";const ea=new Set,ma=new Map;let Ga="",Oa=null,na=co[0].id,Za="",Sa=1,fa="tokens",B=null,ao="",oo="tudo",L="",oa=null,sa=null,Y=null,Ca,ra=!1,X=[8,8],Z=0,ca="",eo=null,Q=null,Na=null,ba="",ya=null,Ta=null,va=null;async function rt(){if(Ta)return Ta;const i=(await R.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role}));return i.length&&(Ta=i),i}async function ct(){return va||(va=await Se(),va)}function Jo(){return ya||(R.player.getName().then(o=>{o&&(ya=o)}).catch(()=>{}),"Jogador")}let Ra=null,da="",J="",to=!1,qa=null,P=null;const lt=o=>({tokenId:o,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",atributoRestritoPersonalizado:null,origem:lo[0],origemCustom:"",profissao:uo[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let I=null;const $a=(o,i)=>o==="Personalizada…"?i.trim():o,Xo=o=>["ancestralidade","origem","profissao"].every(i=>$a(o[i],o[`${i}Custom`])!=="")&&za(o)!==void 0,za=o=>je(o.ancestralidade,o.atributoRestritoPersonalizado,o.ancestralidade==="Personalizada…");function Aa(o,i){return[...o.values()].filter(a=>a.layer==="CHARACTER").filter(a=>{var n;return Da(a,ka(a),i,((n=G(a))==null?void 0:n.tipo)??null)}).sort((a,n)=>(a.name||"").localeCompare(n.name||"","pt-BR"))}function dt(o,i){var n;const a=o.type==="IMAGE"?(n=o.image)==null?void 0:n.url:void 0;return a?`<img class="ficha-token" src="${$(a)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${$(i.slice(0,1).toUpperCase())}</span>`}function La(o,i,a,n,t){return`<label class="ficha-rotulo">${i}</label>
  <select class="ficha-campo" data-identidade="${o}">
    ${[...a,"Personalizada…"].map(r=>`<option ${r===n?"selected":""}>${$(r)}</option>`).join("")}
  </select>
  ${n==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${o}"
        maxlength="${V}"
        placeholder="Escreva a sua opção" value="${$(t)}" />`:""}`}function ut(o,i){(!P||P.tokenId!==o.id)&&(P=lt(o.id));const a=P;i.papel!=="GM"&&(a.tipo!=="jogador"||a.nivel!==1)&&(a.tipo="jogador",a.nivel=1,a.passo=Math.min(a.passo,4));const n=a.tipo==="ameaca"&&a.nivel>1?5:4,t=`<div class="criacao-passos">${Array.from({length:n},(b,d)=>`<i class="${d<a.passo?"on":""}"></i>`).join("")}</div>`;let r="";if(a.passo===1)r=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${$(o.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      ${i.papel==="GM"?`<button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>`:""}
    </div>
    ${i.papel!=="GM"?'<p class="ficha-dica">Ameaças são criadas pelo mestre.</p>':""}
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(b=>`<button data-criacao-categoria="${b}"
        class="${a.categoria===b?"sel":""}">${ta[b]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)r=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${La("ancestralidade","Ancestralidade",Vo,a.ancestralidade,a.ancestralidadeCustom)}
    ${a.ancestralidade==="Personalizada…"?`
    <label class="ficha-rotulo">Atributo restrito dela</label>
    <div class="escolha-4">${_.map(b=>`<button data-criacao-restrito="${b}"
        class="${a.atributoRestritoPersonalizado===b?"sel":""}">${b}</button>`).join("")}
    </div>
    <p class="ficha-dica">O restrito não recebe o ponto de ancestralidade
    na criação; só ponto de redistribuição. Ao evoluir, sem restrição.</p>`:""}
    ${La("origem","Origem",lo,a.origem,a.origemCustom)}
    ${La("profissao","Profissão",uo,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${$o.map((b,d)=>`<option value="${d}" ${a.kit===d?"selected":""}>${$(b.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const b=$a(a.ancestralidade,a.ancestralidadeCustom),d=za(a)??null,A=1-Ba(a.atributos);r=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">1 ponto de ancestralidade${d?`; ${d} é o restrito de ${$(b)} e não recebe esse ponto — nele só entra redistribuição`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${A}</strong></p>
    <div class="ficha-atributos">${_.map(g=>`
      <div class="ficha-atributo"><span>${g}${g===d?" · restrito":""}</span>
      <b>${a.atributos[g]>0?"+":""}${a.atributos[g]}</b>
      <small>CD ${Go(a.atributos[g])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${g}" ${Ie(a.atributos,g)?"":"disabled"}>−</button>
        <button data-atributo-mais="${g}" ${ke(a.atributos,g,d)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&n===5){const d=ho(a)-a.pontosPv-a.pontosPm,A=go(a.nivel),g=Ba(a.atributosPares);r=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${ta[a.categoria]}: distribua os pontos de PV/PM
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
      <span class="chip">${A-g} restantes</span></div>
      <div class="escolha-4">${_.map(x=>{const f=a.atributos[x]+a.atributosPares[x];return`<button data-evolucao-atributo="${x}"
          ${g>=A||f>=4?"disabled":""}>${x} + (${f>0?"+":""}${f})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const b=Yo(a),d=Ho(b,Qo(a),null);r=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${ta[a.categoria]}`}
    · ${$(b.ancestralidade)} · ${$(b.origem)} · ${$(b.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${d.pvMax}</b></div>
      <div>PM<b>${d.pmMax}</b></div><div>PA<b>${d.paMax}</b></div>
      <div>PR<b>${d.parMax}</b></div>
    </div>
    <p class="ficha-dica">${De(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${$($o[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const v=Xo(a),l=za(a),p=l!==void 0&&_o(a.atributos,l),s=n<5||a.pontosPv+a.pontosPm===ho(a)&&Ba(a.atributosPares)===go(a.nivel),m=a.passo===1?!0:a.passo===2?v:a.passo===3?p:s;return`${t}${r}
  ${O?`<div class="mensagem">${$(O)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<n?`<button class="controle principal" data-criacao-avancar ${m?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${m?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Qo(o){return{pv:o.atributosPares.FOR+o.atributosPares.DES,pm:o.atributosPares.INT+o.atributosPares.VON}}function Yo(o){const i={...o.atributos};for(const a of _)i[a]+=o.atributosPares[a];return{tipo:o.tipo,categoria:o.tipo==="ameaca"?o.categoria:null,nivel:o.tipo==="jogador"?1:o.nivel,ancestralidade:$a(o.ancestralidade,o.ancestralidadeCustom),origem:$a(o.origem,o.origemCustom),profissao:$a(o.profissao,o.profissaoCustom),atributos:i,pontosPv:o.pontosPv,pontosPm:o.pontosPm,kit:o.tipo==="jogador"?o.kit:null}}function pt(o,i,a){const n=a?"":"disabled",t=(v,l,p,s)=>`
    <span class="mini-recurso" title="${s} ${l}/${p}">
      <span class="mini-rotulo">${s}</span>
      <button class="mini-passo" data-ficha-passo="${o}:${v}:-1" ${n}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${v}"
        style="width:${Math.round(ue(l,p)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${o}:${v}"
          value="${l}/${p}" ${n} autocomplete="off" spellcheck="false"
          aria-label="${s} ${l} de ${p}" /></span>
      <button class="mini-passo" data-ficha-passo="${o}:${v}:1" ${n}>+</button>
    </span>`,r=(v,l,p,s)=>`<span class="mini-pips" title="${s} ${l}/${p}">
      <span class="mini-rotulo">${s}</span>${p===0?`<span class="ficha-dica">sem ${s}</span>`:Array.from({length:Math.min(p,6)},(m,b)=>`<button class="mini-pip ${v} ${b<l?"aceso":""}"
            data-ficha-pip="${o}:${v}:${b}" ${n}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${t("pv",i.pv,i.pvMax,"PV")}${t("pm",i.pm,i.pmMax,"PM")}
    <span class="linha-pips">${r("pa",i.pa,i.paMax,"PA")}${r("par",i.par,i.parMax,"PR")}</span>
  </div>`}function so(o,i){return ma.get(o.id)??o.casas??{...Fe,nivel:i.nivel}}function mt(o,i,a){const n=a?"":"disabled";if(o.casas&&!ea.has(o.id)){const l=Ao(o.casas);return`<div class="casas-resumo">
      <p class="casas-frase">${$(Po(o.nome,o.casas))}</p>
      <div class="casas-acoes">
        <button class="casas-usar" data-talento-usar="${o.id}">Usar · ${xo(o.casas.quando)} + ${l.custo} PM</button>
      </div>
    </div>`}if(!ea.has(o.id))return"";const t=so(o,i),r=Ao(t),v=(l,p,s,m)=>`<label class="casa-campo">${p}<select data-casa="${o.id}:${l}" ${n}>${s.map(([b,d])=>`<option value="${b}" ${b===m?"selected":""}>${d}</option>`).join("")}</select></label>`;return`<div class="casas-talento">
    <div class="casas-linha-n">
      ${v("nivel","N do talento",Array.from({length:12},(l,p)=>[String(p+1),String(p+1)]),String(t.nivel))}
      <span>teto <b>${r.teto} PM</b> (${qo(t.nivel)})</span>
      <span>custo <b>${r.custo} PM</b></span>
      <span class="selo-teto ${r.dentroDoTeto?"ok":"acima"}">${r.dentroDoTeto?r.custo>r.teto?"✓ acima do teto só pelo ajuste PM":"✓ dentro do teto":"⚠ acima do teto — não salva"}</span>
    </div>
    <div class="casas-grade">
      ${v("quando","Quando",[["propria","própria · 1 PA"],["propria-2pa","própria · 2 PA"],["reacao","reação · 1 PR"]],t.quando)}
      ${v("alcance","alcance",[["curto","curto (até 6q)"],["medio","médio (até 12q)"],["longo","longo (até 18q)"]],t.alcance)}
      ${v("alvoTipo","alvos",[["si","em si"],["aliados","aliados"],["ameacas","ameaças"]],t.alvoTipo)}
      ${v("alvoNumero","número de alvos",[["1","1"],["2","2"],["3","3"],["4","4"]],String(t.alvoNumero))}
      ${v("atributo","testa",[["sem-teste","sem teste"],..._.map(l=>[l,l])],t.atributo)}
      ${v("danoFaces","se falhar",[["0","sem dano"],...ja.map(l=>[String(l),`dano d${l}`])],String(t.danoFaces))}
      ${v("condicao","condição",[["sem","sem condição"],["leve","leve"],["media","média"],["grave","grave"],["personalizada","personalizada"]],t.condicao)}
      ${v("efeito","efeito",[["nenhum","sem efeito"],["vantagem","vantagem"],["desvantagem","desvantagem"]],t.efeito)}
      ${v("bloqueiosGratuitos","bloqueio gratuito",[["0","não fornece"],["1","fornece 1/turno · +1 PM"],["2","fornece 2/turno · +2 PM"]],String(t.bloqueiosGratuitos??0))}
      ${v("ajustePm","PM",Array.from({length:11},(l,p)=>{const s=p-5;return[String(s),s===0?"0 PM":`${s>0?"+":"−"}${Math.abs(s)} PM`]}),String(t.ajustePm))}
      ${v("duracao","duração",[["instantanea","instantânea"],["proximo-turno","início do próximo turno"],["sustentado","sustentado"]],t.duracao)}
      ${t.duracao==="sustentado"?v("sustentacaoPm","sustentar (PM/turno)",Array.from({length:6},(l,p)=>[String(p),`${p} PM`]),String(t.sustentacaoPm??0)):""}
    </div>
    ${t.condicao==="personalizada"?`<div class="casas-grade">
      <label class="casa-campo">Nome da condição<input
        data-casa-nome="${o.id}" maxlength="${V}"
        placeholder="ex.: Congelado" value="${$(t.condicaoNome)}" ${n} /></label>
      ${v("gravidade","gravidade (preço)",[["leve","leve"],["media","média"],["grave","grave"]],t.gravidade)}
    </div>`:""}
    ${bt(o,t,v,n)}
    <p class="casas-frase">${$(Po(o.nome,t))}</p>
    <p class="casas-conta">Conta aberta: dano ${r.dano} + condição ${r.condicao}
      + alcance ${r.alcance} + alvos extras ${r.alvos} + efeito ${r.efeito} + bloqueio gratuito ${r.bloqueios}${t.efeitoSecundario?` + efeito secundário ${r.efeitoSecundario}`:""} ${r.ajuste>=0?"+":"−"} PM ${Math.abs(r.ajuste)} = <b>${r.custo} PM</b>
      · teto ${qo(t.nivel)}: ${r.teto} PM
      <span class="selo-teto ${r.dentroDoTeto?"ok":"acima"}">${r.dentroDoTeto?"✓ dentro do teto":"⚠ acima do teto"}</span></p>
    <div class="casas-acoes">
      <button class="balao-principal casas-usar" data-talento-usar="${o.id}"
        ${o.casas&&r.dentroDoTeto?"":"disabled"}>Usar · ${xo(t.quando)} + ${r.custo} PM</button>
      <button data-casas-pronto="${o.id}"
        ${a&&r.dentroDoTeto?"":"disabled"}>Pronto</button>
      ${o.casas?`<button data-casas-remover="${o.id}" ${n}>Remover macro</button>`:""}
    </div>
  </div>`}function bt(o,i,a,n){const t=i.efeitoSecundario,r=`<div class="linha-segunda"><span class="e">e</span>
    ${a("sec.tipo","efeito secundário (gatilho)",[["nenhuma","nenhum"],["secundaria","secundário — ao ativar, sempre resolve"],["condicional","condicional — ao ativar, depende do gatilho"],["atenuante","condição atenuante — não desconta"]],(t==null?void 0:t.tipo)??"nenhuma")}</div>`;if(!t)return r;const v=i.atributo==="sem-teste",l=t.tipo==="condicional"?v?[["perguntar","perguntar na hora (ficção)"]]:[["alvo-falha","alvo falhar"],["alvo-falha-critica","alvo falhar crítico"],["alvo-sucesso","alvo tiver sucesso"],["perguntar","perguntar na hora (ficção)"]]:t.tipo==="atenuante"?v?[["sempre","sempre ao usar"]]:[["sempre","sempre ao usar"],["alvo-sucesso","se o alvo tiver sucesso"]]:[],p=t.tipo==="atenuante"?0:Eo(t)+(t.tipo==="condicional"?1:0);return`${r}
  <div class="mini-bloco-segunda">
    <div class="casas-grade">
      ${l.length?a("sec.disparaQuando","dispara quando",l,t.disparaQuando):""}
      ${a("sec.quando","Quando",[["propria","própria · 1 PA"],["propria-2pa","própria · 2 PA"],["reacao","reação · 1 PR"]],t.quando)}
      ${a("sec.alcance","alcance",[["curto","curto (até 6q)"],["medio","médio (até 12q)"],["longo","longo (até 18q)"]],t.alcance)}
      ${a("sec.alvoTipo","alvos",[["si","em si"],["aliados","aliados"],["ameacas","ameaças"]],t.alvoTipo)}
      ${a("sec.alvoNumero","número de alvos",[["1","1"],["2","2"],["3","3"],["4","4"]],String(t.alvoNumero))}
      ${a("sec.atributo","testa",[["sem-teste","sem teste"],..._.map(s=>[s,s])],t.atributo)}
      ${a("sec.danoFaces","se falhar",[["0","sem dano"],...ja.map(s=>[String(s),`dano d${s}`])],String(t.danoFaces))}
      ${a("sec.condicao","condição",[["sem","sem condição"],["leve","leve"],["media","média"],["grave","grave"],["personalizada","personalizada"]],t.condicao)}
      ${a("sec.efeito","efeito",[["nenhum","sem efeito"],["vantagem","vantagem"],["desvantagem","desvantagem"]],t.efeito)}
      ${a("sec.extra","efeito extra",[["nenhum","sem efeito extra"],["mover","mover outro 2q"],["informacao","informação"]],t.extra)}
      ${t.extra==="informacao"?a("sec.informacao","informação",[["parcial","parcial · 1 PM"],["revelar","revelar · 2 PM"]],t.informacao):""}
      ${a("sec.bloqueiosGratuitos","bloqueio gratuito",[["0","não fornece"],["1","fornece 1/turno · +1 PM"],["2","fornece 2/turno · +2 PM"]],String(t.bloqueiosGratuitos))}
      ${a("sec.ajustePm","PM",Array.from({length:11},(s,m)=>{const b=m-5;return[String(b),b===0?"0 PM":`${b>0?"+":"−"}${Math.abs(b)} PM`]}),String(t.ajustePm))}
      ${a("sec.duracao","duração",[["instantanea","instantânea"],["proximo-turno","início do próximo turno"],["sustentado","sustentado"]],t.duracao)}
      ${t.duracao==="sustentado"?a("sec.sustentacaoPm","sustentar (PM/turno)",Array.from({length:6},(s,m)=>[String(m),`${m} PM`]),String(t.sustentacaoPm)):""}
    </div>
    ${t.condicao==="personalizada"?`<div class="casas-grade">
      <label class="casa-campo">Nome da condição<input
        data-casa-nome-sec="${o.id}" maxlength="${V}"
        placeholder="ex.: Atordoado" value="${$(t.condicaoNome)}" ${n} /></label>
      ${a("sec.gravidade","gravidade (preço)",[["leve","leve"],["media","média"],["grave","grave"]],t.gravidade)}
    </div>`:""}
    <p class="casas-conta">Efeito secundário nesta conta: <b>+${p} PM</b>${t.tipo==="secundaria"?" (soma das casas dele)":t.tipo==="condicional"?` (casas dele ${Eo(t)} + 1 do condicional)`:" (não desconta)"}. Gatilho: ao clicar em Usar, pergunta
      se ativa.</p>
  </div>`}function vt(o,i){const a=i?"":"disabled",n=o.talentos.length>=Qa;return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${i&&!n?"":"disabled"}
      title="${n?`Limite de ${Qa} talentos`:"Acrescentar talento"}"
      aria-label="Acrescentar talento">+</button></div>`+o.talentos.map((t,r)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${t.id}" value="${$(t.nome)}"
        maxlength="${V}"
        placeholder="Nome do talento" ${a} />
      <span class="tal-tools">
        ${ea.has(t.id)?`<button class="iconbtn" data-casas-fechar="${t.id}"
          title="Colapsar macro" aria-label="Colapsar macro">⚙</button>`:`<button class="iconbtn" data-casas-abrir="${t.id}" ${a}
          title="${t.casas?"Ajustar macro":"Macro"}"
          aria-label="${t.casas?"Ajustar macro":"Macro"}">⚙</button>`}
        <button class="iconbtn" data-talento-mostrar="${t.id}"
          ${t.nome.trim()||t.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${t.id}" ${r===0||!i?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${t.id}" ${r===o.talentos.length-1||!i?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${t.id}" ${a} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${t.id}"
      maxlength="${ga}"
      placeholder="Texto editável do talento" ${a}>${$(t.texto)}</textarea>
    ${mt(t,o,i)}
  </div>`).join("")}function ft(o,i){const a=i?"":"disabled",n=o.equipamentos.length>=Ya;return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${i&&!n?"":"disabled"}
      title="${n?`Limite de ${Ya} equipamentos`:"Acrescentar equipamento"}"
      aria-label="Acrescentar equipamento">+</button></div>`+o.equipamentos.map(t=>{const r=t.macro??{ataque:"sem",alcance:"curto",danoFaces:0,bloqueioFaces:0,bloqueiosGratuitos:0},v=(p,s,m,b)=>`<label class="casa-campo">${s}<select data-equip-macro="${t.id}:${p}" ${a}>${m.map(([d,A])=>`<option value="${d}" ${d===b?"selected":""}>${A}</option>`).join("")}</select></label>`,l=[["0","sem"],...ja.map(p=>[String(p),`d${p}`])];return`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${t.id}" value="${$(t.nome)}"
      maxlength="${V}" ${a} />
    ${t.macro?`<button class="iconbtn" data-equip-mostrar="${t.id}"
      title="Abrir cartão do item no canto inferior esquerdo (fecha a ficha)"
      aria-label="Abrir cartão do item">💬</button>`:""}
    <button class="iconbtn" data-equip-excluir="${t.id}" ${a} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${t.id}"
    maxlength="${ga}"
    placeholder="Descrição do equipamento" ${a}>${$(t.descricao)}</textarea>
  <div class="casas-grade">
    ${v("ataque","ataque",[["sem","sem ataque"],..._.map(p=>[p,p])],r.ataque)}
    ${v("alcance","alcance",[["curto","curto (até 6q)"],["medio","médio (até 12q)"],["longo","longo (até 18q)"]],r.alcance)}
    ${v("danoFaces","dano",l,String(r.danoFaces))}
    ${v("bloqueioFaces","bloqueio",l,String(r.bloqueioFaces))}
    ${v("bloqueiosGratuitos","bloq. gratuitos (escudo)",[["0","sem escudo"],["1","escudo leve · 1/turno"],["2","escudo pesado · 2/turno"]],String(r.bloqueiosGratuitos))}
  </div>
  <div class="casas-acoes">
    ${r.ataque!=="sem"?`<button data-equip-usar="${t.id}:ataque" ${a}>⚔ Ataque · 1 PA</button>`:""}
    ${r.danoFaces?`<button data-equip-usar="${t.id}:dano" ${a}>💥 Dano d${r.danoFaces}</button>`:""}
    ${r.bloqueioFaces?`<button data-equip-usar="${t.id}:bloqueio" ${a}>🛡 Bloqueio d${r.bloqueioFaces}</button>`:""}
  </div>
  </div>`}).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+_e.map(({categoria:t,condicao:r})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${t}</b><small>${r}</small></div>
    <select data-riqueza="${t}" ${a}>${Ue.map(v=>`<option ${o.riquezas[t]===v?"selected":""}>${v}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${t}"
      ${i&&o.riquezas[t]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${t} (${o.riquezas[t]}) no popup"
      aria-label="Rolar Riqueza ${t}">🎲</button></div>`).join("")}function $t(o,i){const a=i?"":"disabled",n=o.notas.length>=Wa;return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${i&&!n?"":"disabled"}
      title="${n?`Limite de ${Wa} notas`:"Acrescentar nota"}"
      aria-label="Acrescentar nota">+</button></div>`+(o.notas.length?o.notas.map((t,r)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${t.id}" value="${$(t.titulo)}"
        maxlength="${V}"
        placeholder="Título da nota" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${t.id}" ${r===0||!i?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${t.id}" ${r===o.notas.length-1||!i?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${t.id}" ${a} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${t.id}"
      maxlength="${ga}"
      placeholder="Texto da nota" ${a}>${$(t.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function ht(o,i){(!I||I.tokenId!==o.id)&&(I={tokenId:o.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=I,n=i.nivel+1,t=Oe(i),r=2-a.pontosPv-a.pontosPm,v=r===0&&(!t||a.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${n}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${i.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${r} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${r<=0?"disabled":""}>PV + (${a.pontosPv})</button>
      <button data-subida-pm ${r<=0?"disabled":""}>PM + (${a.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${t?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${_.map(l=>`<button data-subida-atributo="${l}" class="${a.atributo===l?"sel":""}"
        ${i.atributos[l]>=4?"disabled":""}>${l} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      maxlength="${V}"
      value="${$(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      maxlength="${ga}"
      placeholder="Texto editável">${$(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${v?"":"disabled"}>Aplicar N ${n}</button></div>
  </div>`}function gt(o,i,a,n=[]){const t=ua("ficha"),r=document.activeElement;if(!to&&r&&t.contains(r)&&["INPUT","TEXTAREA","SELECT"].includes(r.tagName))return;to=!1;const v=Aa(o,i);F=ye(F,a,v.map(d=>d.id));const l=F?o.get(F):void 0,p=v.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${v.map(d=>`<option value="${d.id}"
        ${d.id===F?"selected":""}>${$(d.name||"Token")}</option>`).join("")}
    </select>`:"";let s;if(!l)s=`<p class="vazio grande">Nenhum token acessível na cena.
      ${i.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const d=G(l);if(!d)s=ut(l,i);else{const A=la(l)??{...zo},g=Da(l,A.donoId,i,d.tipo),x=pa==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${d.exaustao}</span>${d.vantagem?`<span class="chip chip-vantagem">🔺 Vantagem ×${d.vantagem}${g?' <button data-vantagem-remover aria-label="Remover vantagem">×</button>':""}</span>`:""}${d.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem ×${d.desvantagem}${g?' <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>':""}</span>`:""}${(d.condicoes??[]).map(f=>`<span class="chip chip-condicao" title="${$(f.fonte)} · ${$(Bo(f.duracao))}">${$(f.nome)}${g?` <button data-condicao-remover="${f.id}" aria-label="Remover condição">×</button>`:""}</span>`).join("")}</div></div>
          ${vt(d,g)}`:pa==="personagem"?(i.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${A.donoId?"":"selected"}>Mestre</option>
            ${n.filter(f=>f.role!=="GM").map(f=>`<option value="${f.id}" ${A.donoId===f.id?"selected":""}>${$(f.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(f=>{const S=f==="ancestralidade"?Vo:f==="origem"?lo:uo,C=d[f],N=Ra===f||!S.includes(C),H=f==="ancestralidade"?"Ancestralidade":f==="origem"?"Origem":"Profissão";return La(`ficha-${f}`,H,S,N?"Personalizada…":C,N?C:"")+`<textarea class="ficha-campo rp" data-rp="${f}"
              maxlength="${ga}"
              placeholder="RP — como ${H.toLowerCase()} aparece no personagem"
              ${g?"":"disabled"}>${$(d.rp[f])}</textarea>`}).join(""):pa==="itens"?ft(d,g):$t(d,g);s=`
      <div class="ficha-cabecalho">
        ${dt(l,l.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${$(l.name||"")}"
            maxlength="${V}"
            ${g?"":"disabled"} aria-label="Nome" />
          <span class="sub">${$(d.ancestralidade)} · ${$(d.origem)} · ${$(d.profissao)}</span>
          <span class="sub">${d.tipo==="jogador"?"Jogador":`Ameaça · ${ta[d.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${d.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${g?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${d.xp}/10</span>
            <button data-xp-mais ${g?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${pt(l.id,A,g)}
      <div class="ficha-atributos">${_.map(f=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${f}" ${g?"":"disabled"}
          title="Rolar ${f} (abre o popup de rolagem, padrão ${Je})"
          aria-label="Rolar ${f} ${d.atributos[f]>0?"+":""}${d.atributos[f]} ">
        <span>${f} 🎲</span>
        <b>${d.atributos[f]>0?"+":""}${d.atributos[f]}</b>
        <small>CD ${Go(d.atributos[f])}</small></button>`).join("")}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${d.exaustao>0?`−${d.exaustao} degrau${d.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${g?"":"disabled"}>−</button>
          <b>${d.exaustao}</b>
          <button data-exaustao-mais ${g?"":"disabled"}>+</button>
        </span></div>
      ${Te(d)&&g?ht(l,d):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([f,S])=>`<button data-subguia="${f}" class="${pa===f?"on":""}">${S}</button>`).join("")}
      </div>
      ${x}`}}const m=`<div class="ficha">${p}${s}
    ${O&&l&&G(l)?`<div class="mensagem">${$(O)}</div>`:""}</div>`;if(m===da)return;da=m;const b=t.scrollTop;t.innerHTML=m,t.scrollTop=b,At(o,i)}function M(o=!1){da="",o&&(to=!0),w()}function At(o,i){var f,S,C,N,H,W,mo;const a=ua("ficha"),n=(e,u)=>a.querySelectorAll(e).forEach(c=>c.addEventListener("click",()=>u(c))),t=F?o.get(F):void 0;if((f=a.querySelector("#ficha-token"))==null||f.addEventListener("change",e=>{F=e.target.value,P=null,I=null,O="",M(!0)}),!t)return;const r=t.id,v=t,l=async(e,u="Só o dono do token ou o mestre edita esta ficha.")=>{const c=await Ma(r,(h,q)=>h?e(h,q):null,i).catch(()=>({ok:!1,truncou:!1}));O=c.ok?c.truncou?"Texto longo demais: foi truncado no limite da ficha.":"":u,M()},p=async e=>{O=await Fo(r,e,i).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",M()};n("[data-criacao-tipo]",e=>{P&&(P.tipo=e.dataset.criacaoTipo,P.tipo==="jogador"&&(P.nivel=1),M())}),n("[data-criacao-categoria]",e=>{P&&(P.categoria=e.dataset.criacaoCategoria),M()}),n("[data-criacao-restrito]",e=>{P&&(P.atributoRestritoPersonalizado=e.dataset.criacaoRestrito),M()}),(S=a.querySelector("#criacao-nivel"))==null||S.addEventListener("change",e=>{P&&(P.nivel=Math.max(1,Math.min(12,Math.round(Number(e.target.value))||1))),M()}),a.querySelectorAll("[data-identidade]").forEach(e=>e.addEventListener("change",()=>{const u=e.dataset.identidade;if(u.startsWith("ficha-")){const c=u.slice(6);e.value!=="Personalizada…"?(Ra=null,l(h=>({ficha:{...h,[c]:e.value}}))):(Ra=c,qa=u,M(!0));return}P&&(P[u]=e.value,e.value==="Personalizada…"&&(qa=u),M(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(e=>{qa===e.dataset.identidadeCustom&&(qa=null,e.focus(),e.select()),e.addEventListener("input",()=>{const u=e.dataset.identidadeCustom;if(u.startsWith("ficha-")||!P)return;P[`${u}Custom`]=e.value;const c=a.querySelector("[data-criacao-avancar]");c&&(c.disabled=!Xo(P))}),e.addEventListener("change",()=>{const u=e.dataset.identidadeCustom;if(u.startsWith("ficha-")){const c=u.slice(6);e.value.trim()&&(Ra=null,l(h=>({ficha:{...h,[c]:e.value.trim()}})));return}P&&(P[`${u}Custom`]=e.value)})}),(C=a.querySelector("#criacao-kit"))==null||C.addEventListener("change",e=>{P&&(P.kit=Number(e.target.value))}),n("[data-atributo-mais]",e=>{P&&(P.atributos[e.dataset.atributoMais]+=1),M()}),n("[data-atributo-menos]",e=>{P&&(P.atributos[e.dataset.atributoMenos]-=1),M()}),n("[data-evolucao-pv]",()=>{P&&(P.pontosPv+=1),M()}),n("[data-evolucao-pm]",()=>{P&&(P.pontosPm+=1),M()}),n("[data-evolucao-pv-menos]",()=>{P&&(P.pontosPv-=1),M()}),n("[data-evolucao-pm-menos]",()=>{P&&(P.pontosPm-=1),M()}),n("[data-evolucao-atributo]",e=>{P&&(P.atributosPares[e.dataset.evolucaoAtributo]+=1),M()}),n("[data-evolucao-refazer]",()=>{P&&(P.pontosPv=0,P.pontosPm=0,P.atributosPares={FOR:0,DES:0,INT:0,VON:0}),M()}),n("[data-criacao-voltar]",()=>{P&&(P.passo-=1),M()}),n("[data-criacao-avancar]",()=>{P&&(P.passo+=1),O="",M()}),n("[data-criacao-criar]",async()=>{if(!P)return;const e=P,u=Yo(e),c=za(e);if(c===void 0||!_o(e.atributos,c)){O="Confira os atributos: 1 ponto de ancestralidade fora do restrito (redistribuição pode ir nele).",M();return}if(!Be(u,i.papel)){O="Só o mestre cria Ameaça ou ficha acima do N1.",M();return}let h=!1;const q=await Ma(r,(E,y)=>{if(E)return null;h=u.tipo==="ameaca"&&!!y.donoId;const D=u.tipo==="ameaca"?null:y.donoId??(i.papel==="PLAYER"?i.id:null);return{ficha:Ge(u),recursos:Ho(u,Qo(e),D)}},i).catch(()=>({ok:!1,truncou:!1}));O=q.ok?h?"Ameaça criada sem dono: só o mestre acessa a ficha dela.":"":"Não deu para criar: a ficha já existe ou sem permissão.",q.ok&&(P=null),M()}),n("[data-subguia]",e=>{pa=e.dataset.subguia,M()}),(N=a.querySelector("#ficha-dono"))==null||N.addEventListener("change",e=>{const u=e.target.value||null;l((c,h)=>({ficha:c,recursos:{...h,donoId:u}}))}),(H=a.querySelector("#ficha-nome"))==null||H.addEventListener("change",e=>{const u=e.target.value;l(c=>({ficha:c,nome:u}))}),n("[data-xp-mais]",()=>l(e=>({ficha:{...e,xp:e.xp+1}}))),n("[data-xp-menos]",()=>l(e=>({ficha:{...e,xp:Math.max(0,e.xp-1)}}))),n("[data-exaustao-mais]",()=>l(e=>({ficha:{...e,exaustao:e.exaustao+1}}))),n("[data-exaustao-menos]",()=>l(e=>({ficha:{...e,exaustao:Math.max(0,e.exaustao-1)}}))),n("[data-ficha-passo]",e=>{const[,u,c]=e.dataset.fichaPasso.split(":");p(h=>pe(h,u,Number(c)))}),n("[data-ficha-pip]",e=>{const[,u,c]=e.dataset.fichaPip.split(":");p(h=>me(h,u,Number(c)))}),a.querySelectorAll("[data-ficha-valor]").forEach(e=>{let u=!1;const c=()=>{if(u)return;u=!0;const[,h]=e.dataset.fichaValor.split(":"),q=e.value;e.blur(),p(E=>be(E,h,q)??E)};e.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),c()),h.key==="Escape"&&(u=!0,e.blur(),M())}),e.addEventListener("blur",c)}),n("[data-talento-mostrar]",async e=>{var bo,vo;const u=e.dataset.talentoMostrar,h=(await wo()).get(r),q=G(h),E=q==null?void 0:q.talentos.find(Zo=>Zo.id===u);if(!h||!q||!E)return;if(!Da(h,ka(h),i,q.tipo)){O="Você não acessa esta ficha.",M();return}const y=(bo=a.querySelector(`[data-talento-nome="${u}"]`))==null?void 0:bo.value,D=(vo=a.querySelector(`[data-talento-texto="${u}"]`))==null?void 0:vo.value,k=(y??E.nome).trim(),Wo=D??E.texto,Ko=k||"Talento";await R.broadcast.sendMessage(U,{tipo:"talento-balao",tokenId:r,titulo:Ko,texto:Wo,registrarLog:!0,talentoId:u},{destination:"LOCAL"}).catch(()=>{})});const s=e=>l(u=>({ficha:{...u,talentos:e([...u.talentos])}}));n("[data-condicao-remover]",e=>l(u=>({ficha:{...u,condicoes:(u.condicoes??[]).filter(c=>c.id!==e.dataset.condicaoRemover)}}))),n("[data-casas-abrir]",e=>{ea.add(e.dataset.casasAbrir),M()}),n("[data-casas-fechar]",e=>{ea.delete(e.dataset.casasFechar),M()}),n("[data-casas-pronto]",e=>{const u=e.dataset.casasPronto,c=G(v),h=c==null?void 0:c.talentos.find(E=>E.id===u);if(!c||!h)return;const q=so(h,c);if(!Mo(q)){O="Acima do teto pelo N: não salvou.",M();return}ea.delete(u),ma.delete(u),s(E=>E.map(y=>y.id===u?{...y,casas:q}:y))}),n("[data-casas-remover]",e=>{ma.delete(e.dataset.casasRemover),s(u=>u.map(c=>c.id===e.dataset.casasRemover?{...c,casas:void 0}:c))}),n("[data-talento-usar]",async e=>{e.disabled=!0,await R.broadcast.sendMessage(U,{tipo:"talento-usar",tokenId:r,talentoId:e.dataset.talentoUsar},{destination:"LOCAL"}).catch(()=>{})});const m=(e,u,c)=>{const h=G(v),q=h==null?void 0:h.talentos.find(D=>D.id===e);if(!h||!q)return;const E=so(q,h),y={...E};if(u.startsWith("sec.")){const D=u.slice(4);if(D==="tipo"&&c==="nenhuma")y.efeitoSecundario=null;else{const k={...E.efeitoSecundario??we};D==="tipo"?(k.tipo=c,k.disparaQuando=k.tipo==="condicional"?y.atributo==="sem-teste"?"perguntar":"alvo-falha-critica":"sempre",k.tipo==="atenuante"&&(k.alvoTipo="si",k.alvoNumero=1)):D==="danoFaces"?k.danoFaces=Number(c)||0:D==="bloqueiosGratuitos"?k.bloqueiosGratuitos=Math.max(0,Math.min(2,Number(c)||0)):D==="ajustePm"?k.ajustePm=Math.max(-5,Math.min(5,Number(c)||0)):D==="sustentacaoPm"?k.sustentacaoPm=Math.max(0,Math.min(5,Number(c)||0)):D==="alvoNumero"?k.alvoNumero=Math.max(1,Math.min(4,Number(c)||1)):D==="alvoTipo"?(k.alvoTipo=k.tipo==="atenuante"?"si":c,k.alvoTipo==="si"&&(k.alvoNumero=1)):D==="condicaoNome"?k.condicaoNome=c:k[D]=c,y.efeitoSecundario=k}}else u==="nivel"?y.nivel=Number(c)||1:u==="danoFaces"?y.danoFaces=Number(c)||0:u==="bloqueiosGratuitos"?y.bloqueiosGratuitos=Math.max(0,Math.min(2,Number(c)||0)):u==="ajustePm"?y.ajustePm=Math.max(-5,Math.min(5,Number(c)||0)):u==="alvoNumero"?y.alvoNumero=Math.max(1,Math.min(4,Number(c)||1)):u==="alvoTipo"?(y.alvoTipo=c,y.alvoTipo==="si"&&(y.alvoNumero=1)):u==="condicaoNome"?y.condicaoNome=c:y[u]=c;if(!Mo(y)){ma.set(e,y),O="Acima do teto pelo N: não salvou.",M(!0);return}ma.set(e,y),s(D=>D.map(k=>k.id===e?{...k,casas:y}:k)),M(!0)};a.querySelectorAll("[data-casa]").forEach(e=>e.addEventListener("change",()=>{const[u,c]=e.dataset.casa.split(":");m(u,c,e.value)})),a.querySelectorAll("[data-casa-nome]").forEach(e=>e.addEventListener("change",()=>m(e.dataset.casaNome,"condicaoNome",e.value))),a.querySelectorAll("[data-casa-nome-sec]").forEach(e=>e.addEventListener("change",()=>m(e.dataset.casaNomeSec,"sec.condicaoNome",e.value))),n("[data-talento-mais]",()=>{const e=ia("talento");ea.add(e),s(u=>u.length>=Qa?u:[...u,{id:e,nome:"",texto:""}])}),n("[data-talento-excluir]",e=>s(u=>u.filter(c=>c.id!==e.dataset.talentoExcluir)));const b=(e,u)=>s(c=>{const h=c.findIndex(E=>E.id===e),q=h+u;return h<0||q<0||q>=c.length||([c[q],c[h]]=[c[h],c[q]]),c});n("[data-talento-cima]",e=>b(e.dataset.talentoCima,-1)),n("[data-talento-baixo]",e=>b(e.dataset.talentoBaixo,1)),n("[data-vantagem-remover]",()=>l(e=>({ficha:{...e,vantagem:0}}))),n("[data-desvantagem-remover]",()=>l(e=>({ficha:{...e,desvantagem:0}})));const d=e=>{var q,E;const u=a.querySelector(`[data-talento-mostrar="${e}"]`);if(!u)return;const c=((q=a.querySelector(`[data-talento-nome="${e}"]`))==null?void 0:q.value)??"",h=((E=a.querySelector(`[data-talento-texto="${e}"]`))==null?void 0:E.value)??"";u.disabled=!(c.trim()||h.trim())};a.querySelectorAll("[data-talento-nome]").forEach(e=>{e.addEventListener("input",()=>d(e.dataset.talentoNome)),e.addEventListener("change",()=>s(u=>u.map(c=>c.id===e.dataset.talentoNome?{...c,nome:e.value}:c)))}),a.querySelectorAll("[data-talento-texto]").forEach(e=>{e.addEventListener("input",()=>d(e.dataset.talentoTexto)),e.addEventListener("change",()=>s(u=>u.map(c=>c.id===e.dataset.talentoTexto?{...c,texto:e.value}:c)))}),a.querySelectorAll("[data-rp]").forEach(e=>e.addEventListener("change",()=>l(u=>({ficha:{...u,rp:{...u.rp,[e.dataset.rp]:e.value}}})))),n("[data-equip-mais]",()=>l(e=>({ficha:{...e,equipamentos:e.equipamentos.length>=Ya?e.equipamentos:[...e.equipamentos,{id:ia("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),n("[data-equip-excluir]",e=>l(u=>({ficha:{...u,equipamentos:u.equipamentos.filter(c=>c.id!==e.dataset.equipExcluir)}}))),a.querySelectorAll("[data-equip-nome]").forEach(e=>e.addEventListener("change",()=>l(u=>({ficha:{...u,equipamentos:u.equipamentos.map(c=>c.id===e.dataset.equipNome?{...c,nome:e.value}:c)}})))),a.querySelectorAll("[data-equip-descricao]").forEach(e=>e.addEventListener("change",()=>l(u=>({ficha:{...u,equipamentos:u.equipamentos.map(c=>c.id===e.dataset.equipDescricao?{...c,descricao:e.value}:c)}})))),a.querySelectorAll("[data-equip-macro]").forEach(e=>e.addEventListener("change",()=>{const[u,c]=e.dataset.equipMacro.split(":");l(h=>({ficha:{...h,equipamentos:h.equipamentos.map(q=>{if(q.id!==u)return q;const E={ataque:"sem",alcance:"curto",danoFaces:0,bloqueioFaces:0,bloqueiosGratuitos:0,...q.macro};return c==="ataque"?E.ataque=e.value:c==="alcance"?E.alcance=e.value:c==="danoFaces"?E.danoFaces=Number(e.value)||0:c==="bloqueioFaces"?E.bloqueioFaces=Number(e.value)||0:c==="bloqueiosGratuitos"&&(E.bloqueiosGratuitos=Number(e.value)||0),{...q,macro:E}})}})).then(()=>M(!0))})),n("[data-equip-mostrar]",async e=>{await R.broadcast.sendMessage(U,{tipo:"item-balao",tokenId:r,equipId:e.dataset.equipMostrar},{destination:"LOCAL"}).catch(()=>{})}),n("[data-equip-usar]",async e=>{e.disabled=!0;const[u,c]=e.dataset.equipUsar.split(":");await R.broadcast.sendMessage(U,{tipo:"item-macro-usar",tokenId:r,equipId:u,acao:c},{destination:"LOCAL"}).catch(()=>{})}),a.querySelectorAll("[data-riqueza]").forEach(e=>e.addEventListener("change",()=>{l(u=>({ficha:{...u,riquezas:{...u.riquezas,[Number(e.dataset.riqueza)]:e.value}}})).then(()=>M(!0))}));const A=e=>l(u=>({ficha:{...u,notas:e([...u.notas])}}));n("[data-nota-mais]",()=>A(e=>e.length>=Wa?e:[...e,{id:ia("nota"),titulo:"",texto:""}])),n("[data-nota-excluir]",e=>A(u=>u.filter(c=>c.id!==e.dataset.notaExcluir)));const g=(e,u)=>A(c=>{const h=c.findIndex(E=>E.id===e),q=h+u;return h<0||q<0||q>=c.length||([c[q],c[h]]=[c[h],c[q]]),c});n("[data-nota-cima]",e=>g(e.dataset.notaCima,-1)),n("[data-nota-baixo]",e=>g(e.dataset.notaBaixo,1)),a.querySelectorAll("[data-nota-titulo]").forEach(e=>e.addEventListener("change",()=>A(u=>u.map(c=>c.id===e.dataset.notaTitulo?{...c,titulo:e.value}:c)))),a.querySelectorAll("[data-nota-texto]").forEach(e=>e.addEventListener("change",()=>A(u=>u.map(c=>c.id===e.dataset.notaTexto?{...c,texto:e.value}:c))));const x=(e,u={})=>{var h,q;const c=G(v);if(c){if(!Da(v,ka(v),i,c.tipo)){O="Você não acessa esta ficha.",M(!0);return}Jo(),R.broadcast.sendMessage(U,{tipo:"abrir-popup-rolagem",tokenId:r,nome:v.name||"Token",atributo:e,atributos:c.atributos,tipoRolagem:u.tipoRolagem??"teste",dadoRiqueza:u.dadoRiqueza??0,categoriaRiqueza:u.categoriaRiqueza??"",riquezas:Object.entries(c.riquezas).filter(([,E])=>E!=="—").map(([E,y])=>`${E}:${y.slice(1)}`).join(","),pa:((h=la(v))==null?void 0:h.pa)??0,par:((q=la(v))==null?void 0:q.par)??0,soMestre:!v.visible||c.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};n("[data-atributo-rolar]",e=>x(e.dataset.atributoRolar)),n("[data-riqueza-rolar]",e=>{const u=Number(e.dataset.riquezaRolar),c=G(v),h=c==null?void 0:c.riquezas[u];x(null,{tipoRolagem:"riqueza",dadoRiqueza:h&&h!=="—"?Number(h.slice(1)):0,categoriaRiqueza:String(u)})}),n("[data-subida-pv]",()=>{I&&(I.pontosPv+=1),M()}),n("[data-subida-pm]",()=>{I&&(I.pontosPm+=1),M()}),n("[data-subida-pv-menos]",()=>{I&&(I.pontosPv-=1),M()}),n("[data-subida-pm-menos]",()=>{I&&(I.pontosPm-=1),M()}),n("[data-subida-atributo]",e=>{I&&(I.atributo=e.dataset.subidaAtributo),M()}),(W=a.querySelector("#subida-talento-nome"))==null||W.addEventListener("input",e=>{I&&(I.talentoNome=e.target.value)}),(mo=a.querySelector("#subida-talento-texto"))==null||mo.addEventListener("input",e=>{I&&(I.talentoTexto=e.target.value)}),n("[data-subida-depois]",()=>{I=null,M()}),n("[data-subida-aplicar]",async()=>{var c,h;if(!I)return;const e=I;e.talentoNome=((c=a.querySelector("#subida-talento-nome"))==null?void 0:c.value)??"",e.talentoTexto=((h=a.querySelector("#subida-talento-texto"))==null?void 0:h.value)??"";const u=await Ma(r,(q,E)=>q?Ve(q,E,e):null,i).catch(()=>({ok:!1,truncou:!1}));O=u.ok?"":"Subida recusada: confira pontos e atributo.",u.ok&&(I=null),M()})}function Fa(){try{return window.localStorage}catch{return null}}function j(){return B===null&&(B=$e(Fa())),B}function Pt(){return Ca===void 0&&(Ca=qe(Fa())),Ca}function Va(o){Ca=o,ra=!1,he(Fa(),o)}const Ha=`Biblioteca cheia (${jo} fichas): não salvou. Apague alguma ficha antes de salvar outra.`;function aa(){const o=ge(Fa(),B??[]);return o||(L="Não deu para guardar no aparelho (armazenamento cheio ou bloqueado). Exporte o arquivo para não perder."),o}function T(){J="",w()}function xt(o,i){const a=G(o);if(!a)return null;const n=la(o)??{...zo};return ro({id:ia("biblioteca"),nome:o.name||"Token",ficha:a,recursos:{...n,donoId:n.donoId},imagem:Ia(o)?o.image:null,grade:Ia(o)?o.grid:null,escala:o.scale,rotacao:o.rotation})}function qt(o){return ro({id:ia("biblioteca"),nome:o.name||"Token",ficha:o.metadata[no],recursos:o.metadata[Do],imagem:Ia(o)?o.image:null,grade:Ia(o)?o.grid:null,escala:o.scale,rotacao:o.rotation})}const Lo={url:"https://ilsanfer.github.io/Degraus-de-Dados/icon.png",mime:"image/png",width:200,height:200};function Io(o,i,a,n,t,r){const{grade:v,escala:l}=xe(o,Lo),s=ee(o.imagem??Lo,v).name(i).layer("CHARACTER").position(r).scale(l).rotation(o.rotacao).visible(t).build();return s.metadata[no]=He({...a,tokenId:s.id}),s.metadata[Do]=ve(n),s}function Mt(o){return o.imagem?`<img class="retrato" src="${$(o.imagem.url)}" alt="" loading="lazy" decoding="async" />`:`<span class="retrato retrato-letra">${$(o.nome.slice(0,1).toUpperCase())}</span>`}function Et(o){const i=o.ficha,a=o.recursos,n=(t,r,v,l,p)=>`
    <label class="bib-campo">${r}
      <input type="number" data-bib-editar="${t}" value="${v}"
        min="${l}" max="${p}" /></label>`;return`<div class="ficha-cartao bib-editor">
    <div class="linha-espaco"><strong>Editar guardada</strong>
      <span class="chip">${i.tipo==="jogador"?"Jogador":`Ameaça · ${ta[i.categoria??"comum"]}`}</span></div>
    <p class="ficha-dica">Editar a guardada não mexe nos tokens já em cena.
      Talentos, equipamentos e notas ficam como estão — ajuste-os
      invocando, editando na ficha e salvando de novo.</p>
    <label class="ficha-rotulo">Nome</label>
    <input class="ficha-campo" data-bib-editar="nome"
      maxlength="${V}" value="${$(o.nome)}" />
    <div class="bib-grade">
      ${n("nivel","N",i.nivel,1,12)}
      ${n("xp","XP",i.xp,0,999)}
      ${n("exaustao","Exaustão",i.exaustao,0,99)}
      ${_.map(t=>n(`atributo-${t}`,t,i.atributos[t],-1,4)).join("")}
    </div>
    ${["ancestralidade","origem","profissao"].map(t=>`
      <label class="ficha-rotulo">${t==="ancestralidade"?"Ancestralidade":t==="origem"?"Origem":"Profissão"}</label>
      <input class="ficha-campo" data-bib-editar="${t}"
        maxlength="${V}" value="${$(i[t])}" />`).join("")}
    <div class="bib-grade">
      ${n("pv","PV",a.pv,0,999)}${n("pvMax","PV máx.",a.pvMax,1,999)}
      ${n("pm","PM",a.pm,0,999)}${n("pmMax","PM máx.",a.pmMax,1,999)}
      ${n("pa","PA",a.pa,0,999)}${n("paMax","PA máx.",a.paMax,0,999)}
      ${n("par","PR",a.par,0,999)}${n("parMax","PR máx.",a.parMax,0,999)}
    </div>
    <div class="ficha-acoes">
      <button class="controle" data-bib-editar-cancelar>Cancelar</button>
      <button class="controle principal" data-bib-editar-salvar="${o.id}">Salvar guardada</button>
    </div>
  </div>`}function St(){const o=Pt();if(!o)return"";const i=a=>`<li>${$(a.origem)}${a.posicao?` · registro ${a.posicao}`:""}${a.nome?` · “${$(a.nome)}”`:""}${a.id?` · id ${$(a.id)}`:""} — ${$(a.motivo)}</li>`;return`<div class="ficha-cartao bib-resumo">
    <div class="linha-espaco"><strong>Última importação</strong>
      <button class="controle" data-bib-resumo-dispensar>Dispensar</button>
    </div>
    ${o.linhas.map(a=>`<p class="ficha-dica">${$(a)}</p>`).join("")}
    ${o.totalRecusadas?`<div class="ficha-acoes">
      <button class="controle" data-bib-resumo-recusadas
        aria-expanded="${ra}">${ra?"Esconder recusadas":`Ver recusadas (${o.totalRecusadas})`}</button>
    </div>`:""}
    ${ra&&o.recusadas.length?`<ul class="bib-recusadas">${o.recusadas.map(i).join("")}</ul>${o.totalRecusadas>o.recusadas.length?`<p class="ficha-dica">…e mais ${o.totalRecusadas-o.recusadas.length} recusada(s) além das listadas.</p>`:""}`:""}
  </div>`}function Ct(o,i,a){const n=j(),t=Xa(n,i,ao,oo),r=(a==null?void 0:a.length)===1?o.get(a[0]):void 0,v=!!r&&Aa(o,i).some(s=>s.id===r.id)&&!!G(r),l=[["tudo","Tudo"],["jogadores","Jogadores"],["ameacas","Ameaças"],["chefes","Chefes"]],p=t.map(s=>{const m=s.ficha,b=s.recursos;return`<div class="bastidor-linha bib-linha">
      ${Mt(s)}
      <span class="bastidor-textos">
        <span class="nome">${$(s.nome)}</span>
        <span class="sub">${m.tipo==="jogador"?"Jogador":`Ameaça · ${ta[m.categoria??"comum"]}`} · N ${m.nivel}
          · PV ${b.pv}/${b.pvMax} · PM ${b.pm}/${b.pmMax}
          · PA ${b.pa}/${b.paMax} · PR ${b.par}/${b.parMax}</span>
      </span>
      <span class="bib-acoes">
        <button class="controle principal" data-bib-invocar="${s.id}">Invocar</button>
        <button class="controle" data-bib-editar-abrir="${s.id}">Editar</button>
        ${sa===s.id?`<button class="controle bib-apagar" data-bib-apagar-confirmar="${s.id}">Apagar mesmo</button>
             <button class="controle" data-bib-apagar-cancelar>Não</button>`:`<button class="controle" data-bib-apagar="${s.id}">Apagar</button>`}
      </span>
    </div>${oa===s.id?Et(s):""}`}).join("");return`
    <button class="controle principal bib-largo" data-bib-salvar-selecionado
      ${v?"":"disabled"}>
      Salvar ficha do token selecionado</button>
    ${v?"":`<p class="ficha-dica">Selecione um token com ficha
      na mesa para salvar aqui.</p>`}
    ${Y?`<div class="ficha-cartao">
      <p class="ficha-dica">Já existe “${$(Y.nome)}”
        na biblioteca. Substituir a guardada ou salvar nova cópia?</p>
      <div class="ficha-acoes">
        <button class="controle" data-bib-salvar-cancelar>Cancelar</button>
        <button class="controle" data-bib-salvar-copia>Nova cópia</button>
        <button class="controle principal" data-bib-salvar-substituir>Substituir</button>
      </div></div>`:""}
    <input class="ficha-campo" id="busca-biblioteca" placeholder="Buscar na biblioteca…"
      maxlength="${V}"
      value="${$(ao)}" autocomplete="off" />
    <div class="subguias bib-filtros">${l.map(([s,m])=>`<button data-bib-filtro="${s}"
        class="${oo===s?"on":""}">${m}</button>`).join("")}
    </div>
    <div class="bib-ferramentas">
      <button class="controle" data-bib-importar>Importar arquivo(s)</button>
      <button class="controle" data-bib-exportar>Exportar arquivo</button>
      <button class="controle" data-bib-owlbear-guardar>Guardar no Owlbear</button>
      <button class="controle" data-bib-owlbear-carregar>Carregar do Owlbear</button>
      <input type="file" id="bib-arquivos" accept=".json,application/json"
        multiple hidden />
    </div>
    <p class="ficha-dica">${t.length} de ${n.length}
      ficha(s) neste aparelho (limite ${jo}).
      Importe várias bibliotecas para montar um bestiário;
      invocar aparece como salvou${i.papel==="GM"?"; Ameaça surge invisível":""}.</p>
    ${L?`<div class="mensagem">${$(L)}</div>`:""}
    ${St()}
    <div id="lista-biblioteca">${p||`<p class="vazio grande">Nenhuma ficha aqui ainda. Salve a do
        token selecionado, importe um arquivo ou carregue do Owlbear.</p>`}</div>`}function Nt(o,i){return Oa!==o.id?"":`<div class="bastidor-condicoes">
    <div class="bastidor-cond-chips">${(i.condicoes??[]).map(n=>`<span class="chip chip-condicao" title="${$(n.fonte)} · ${$(Bo(n.duracao))}">${$(n.nome)} · ${ze(n)} <button data-bastidor-cond-remover="${o.id}" data-cond-id="${$(n.id)}" aria-label="Remover ${$(n.nome)}">×</button></span>`).join("")||'<span class="sub">Sem condições.</span>'}
      ${i.vantagem?`<span class="chip chip-vantagem">🔺 Vantagem ×${i.vantagem}</span>`:""}
      ${i.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem ×${i.desvantagem}</span>`:""}
    </div>
    <div class="bastidor-cond-linha">
      <select data-bastidor-cond-escolha aria-label="Condição">
        ${co.map(n=>`<option value="${n.id}" ${na===n.id?"selected":""}>${n.nome}</option>`).join("")}
        <option value="personalizada" ${na==="personalizada"?"selected":""}>Personalizada…</option>
      </select>
      ${na==="personalizada"?`<input data-bastidor-cond-nome maxlength="${V}"
            placeholder="Nome da condição" autocomplete="off"
            value="${$(Za)}" />`:""}
      <span class="bastidor-cond-nivel" role="group" aria-label="Nível da condição">
        <button class="controle" data-bastidor-cond-nivel="-1"
          aria-label="Diminuir nível">−</button>
        <span class="bastidor-cond-numero" aria-label="Nível">${Sa}</span>
        <button class="controle" data-bastidor-cond-nivel="1"
          aria-label="Aumentar nível">+</button>
      </span>
      <button class="controle principal"
        data-bastidor-cond-aplicar="${o.id}">Aplicar</button>
    </div>
    <div class="bastidor-cond-linha">
      <button class="controle ${i.vantagem?"on":""}"
        data-bastidor-vantagem="${o.id}"
        title="Soma +1 contador (teto 4)">🔺 Vantagem${i.vantagem?` ×${i.vantagem}`:""} +</button>
      <button class="controle ${i.desvantagem?"on":""}"
        data-bastidor-desvantagem="${o.id}"
        title="Soma +1 contador (teto 4)">🔻 Desvantagem${i.desvantagem?` ×${i.desvantagem}`:""} +</button>
    </div>
  </div>`}function yt(o,i,a,n,t){var g;const r=ua("bastidores"),v=`<div class="subguias bib-subguias">
    <button data-bastidor-subguia="tokens"
      class="${fa==="tokens"?"on":""}">Tokens</button>
    <button data-bastidor-subguia="biblioteca"
      class="${fa==="biblioteca"?"on":""}">Biblioteca</button>
  </div>`;if(fa==="biblioteca"){const x=`<div class="bastidores">${v}${Ct(o,i,t)}</div>`;if(x===J)return;J=x;const f=document.activeElement,S=(f==null?void 0:f.id)==="busca-biblioteca"?f.selectionStart:null,C=r.scrollTop;if(r.innerHTML=x,r.scrollTop=C,_a(r,o,i,n,t),S!==null){const N=r.querySelector("#busca-biblioteca");N==null||N.focus(),N==null||N.setSelectionRange(S,S)}return}const l=Aa(o,i),p=new Map(n.map(x=>[x.id,x.name])),s=l.filter(x=>(x.name||"").toLowerCase().includes(Ga.trim().toLowerCase())).map(x=>{const f=G(x),S=la(x),C=ce(a,x.id),N=ka(x),H=i.papel!=="GM"?"":`<label class="bastidor-dono">Dono
            <select data-bastidor-dono="${x.id}"
              data-dono-atual="${$(N??"")}"
              aria-label="Dono de ${$(x.name||"Token")}">
              <option value="" ${N?"":"selected"}>Mestre</option>
              ${N&&!p.has(N)?`<option value="${$(N)}" selected>Jogador (fora da sala)</option>`:""}
              ${n.filter(W=>W.role!=="GM").map(W=>`<option value="${$(W.id)}" ${N===W.id?"selected":""}>${$(W.name)}</option>`).join("")}
            </select>
          </label>`;return`<div class="bastidor-item"><div class="bastidor-linha">
        <button class="bastidor-abrir" data-bastidor-token="${x.id}">
        ${nt(x,x.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${$(x.name||"Token")}</span>
          <span class="sub">${f?`${f.tipo==="jogador"?"Jogador":`Ameaça · ${ta[f.categoria??"comum"]}`} · N ${f.nivel}`:"Sem ficha"}
          ${C?` · ${le(C.grupo)}`:""}
          ${i.papel==="GM"?"":N?` · dono: ${$(p.get(N)??"jogador")}`:" · dono: mestre"}
          ${x.visible?"":" · oculto"}</span>
          ${S?`<span class="sub">PV ${S.pv}/${S.pvMax} · PM ${S.pm}/${S.pmMax} · PA ${S.pa}/${S.paMax} · PR ${S.par}/${S.parMax}</span>`:""}
        </span>
        </button>
        ${f?`<button class="controle"
          data-bastidor-condicoes="${x.id}"
          aria-expanded="${Oa===x.id}">Condições</button>`:`<button class="controle principal"
          data-bastidor-criar="${x.id}">Criar ficha</button>`}
        ${H}
      </div>${f?Nt(x,f):""}</div>`}).join(""),m=`<div class="bastidores">${v}
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      maxlength="${V}"
      value="${$(Ga)}" autocomplete="off" />
    <p class="ficha-dica">${i.papel==="GM"?`${l.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${s||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(m===J)return;J=m;const b=document.activeElement,d=r.querySelector("#lista-bastidores");if(b&&r.contains(b)&&b.id==="busca-bastidores"&&d){d.innerHTML=s||'<p class="vazio grande">Nenhum token acessível.</p>',_a(r,o,i,n,t);return}const A=r.scrollTop;r.innerHTML=m,r.scrollTop=A,(g=r.querySelector("#busca-bastidores"))==null||g.addEventListener("input",x=>{Ga=x.target.value,J="",w()}),_a(r,o,i,n,t)}function _a(o,i,a,n,t){var l,p;o.querySelectorAll("[data-bastidor-subguia]").forEach(s=>s.addEventListener("click",()=>{fa=s.dataset.bastidorSubguia,L="",T()}));const r=s=>{F=s,P=null,I=null,O="",z="ficha",wa(),ha=0,M()};o.querySelectorAll("[data-bastidor-token]").forEach(s=>s.addEventListener("click",()=>r(s.dataset.bastidorToken))),o.querySelectorAll("[data-bastidor-criar]").forEach(s=>s.addEventListener("click",()=>r(s.dataset.bastidorCriar))),fa==="biblioteca"&&Tt(o,i,a,t),o.querySelectorAll("[data-bastidor-condicoes]").forEach(s=>s.addEventListener("click",()=>{const m=s.dataset.bastidorCondicoes;Oa=Oa===m?null:m,T()}));const v=async(s,m)=>{await Ma(s,b=>b?{ficha:m(b)}:null,a).catch(()=>({ok:!1,truncou:!1})),T()};(l=o.querySelector("[data-bastidor-cond-escolha]"))==null||l.addEventListener("change",s=>{na=s.target.value,T()}),(p=o.querySelector("[data-bastidor-cond-nome]"))==null||p.addEventListener("input",s=>{Za=s.target.value}),o.querySelectorAll("[data-bastidor-cond-nivel]").forEach(s=>s.addEventListener("click",()=>{Sa=Math.max(1,Sa+Number(s.dataset.bastidorCondNivel)),T()})),o.querySelectorAll("[data-bastidor-cond-aplicar]").forEach(s=>s.addEventListener("click",()=>{var b;const m=na==="personalizada"?Za.trim():((b=co.find(d=>d.id===na))==null?void 0:b.nome)??"";m&&v(s.dataset.bastidorCondAplicar,d=>({...d,condicoes:Ce(d.condicoes??[],{id:ia("condicao"),nome:m,nivel:Sa})}))})),o.querySelectorAll("[data-bastidor-cond-remover]").forEach(s=>s.addEventListener("click",()=>{v(s.dataset.bastidorCondRemover,m=>({...m,condicoes:Ne(m.condicoes??[],s.dataset.condId)}))})),o.querySelectorAll("[data-bastidor-vantagem]").forEach(s=>s.addEventListener("click",()=>{v(s.dataset.bastidorVantagem,m=>({...m,...So(m,"vantagem")}))})),o.querySelectorAll("[data-bastidor-desvantagem]").forEach(s=>s.addEventListener("click",()=>{v(s.dataset.bastidorDesvantagem,m=>({...m,...So(m,"desvantagem")}))})),a.papel==="GM"&&o.querySelectorAll("[data-bastidor-dono]").forEach(s=>s.addEventListener("change",async()=>{const m=s.dataset.bastidorDono,b=s.value||null;if(!(b===null||b===s.dataset.donoAtual||n.some(A=>A.id===b&&A.role!=="GM"))){w();return}await Fo(m,A=>({...A,donoId:b}),a).catch(()=>!1),J="",w()}))}function Tt(o,i,a,n){var v;const t=(l,p)=>o.querySelectorAll(l).forEach(s=>s.addEventListener("click",()=>p(s)));(v=o.querySelector("#busca-biblioteca"))==null||v.addEventListener("input",l=>{ao=l.target.value,T()}),t("[data-bib-filtro]",l=>{oo=l.dataset.bibFiltro,T()}),t("[data-bib-salvar-selecionado]",()=>{const l=(n==null?void 0:n.length)===1?i.get(n[0]):void 0;if(!l||!Aa(i,a).some(m=>m.id===l.id))return;const p=xt(l);if(!p)return;if(j().find(m=>K(m,a)&&m.nome.trim().toLowerCase()===p.nome.trim().toLowerCase()))Y=p,L="";else{const m=Pa(j(),p);m.salvou?(B=m.entradas,aa()&&(L=`“${p.nome}” guardada na biblioteca.`)):L=Ha}T()}),t("[data-bib-salvar-substituir]",()=>{const l=Y;if(!l)return;const p=j().find(m=>K(m,a)&&m.nome.trim().toLowerCase()===l.nome.trim().toLowerCase()),s=Pa(j(),l,p==null?void 0:p.id);Y=null,s.salvou?(B=s.entradas,aa()&&(L=`“${l.nome}” substituída na biblioteca.`)):L=s.motivo==="limite"?Ha:"A ficha guardada não foi encontrada para substituir.",T()}),t("[data-bib-salvar-copia]",()=>{const l=Y;if(!l)return;const p=Pa(j(),l);p.salvou?(B=p.entradas,Y=null,aa()&&(L=`Nova cópia de “${l.nome}” guardada.`)):L=Ha,T()}),t("[data-bib-resumo-dispensar]",()=>{Va(null),T()}),t("[data-bib-resumo-recusadas]",()=>{ra=!ra,T()}),t("[data-bib-salvar-cancelar]",()=>{Y=null,T()}),t("[data-bib-invocar]",async l=>{const p=j().find(m=>m.id===l.dataset.bibInvocar);if(!p)return;const s=Ae(p,[...i.values()].map(m=>m.name||""),a);if(!s){L="Você só invoca as suas fichas.",T();return}try{const[m,b]=await Promise.all([R.viewport.getWidth(),R.viewport.getHeight()]),d=await R.viewport.inverseTransformPoint({x:m/2,y:b/2}),A=await R.scene.grid.snapPosition(d).catch(()=>d),g=Io(p,s.nome,s.ficha,s.recursos,s.visivel,A);await R.scene.items.addItems([g]),await R.player.select([g.id],!0).catch(()=>{}),L=s.visivel?`“${s.nome}” invocada no centro da vista, como salvou.`:`“${s.nome}” invocada invisível, como salvou.`}catch{L="Não deu para invocar nesta cena."}T()}),t("[data-bib-editar-abrir]",l=>{oa=l.dataset.bibEditarAbrir,sa=null,T()}),t("[data-bib-editar-cancelar]",()=>{oa=null,T()}),t("[data-bib-editar-salvar]",l=>{const p=j().find(A=>A.id===l.dataset.bibEditarSalvar);if(!p||!K(p,a))return;const s=A=>{var g;return((g=o.querySelector(`[data-bib-editar="${A}"]`))==null?void 0:g.value)??""},m=(A,g)=>{const x=Number(s(A));return Number.isFinite(x)?x:g},b=ro({...p,nome:s("nome").trim()||p.nome,ficha:{...p.ficha,nivel:m("nivel",p.ficha.nivel),xp:m("xp",p.ficha.xp),exaustao:m("exaustao",p.ficha.exaustao),ancestralidade:s("ancestralidade"),origem:s("origem"),profissao:s("profissao"),atributos:Object.fromEntries(_.map(A=>[A,m(`atributo-${A}`,p.ficha.atributos[A])]))},recursos:{...p.recursos,pv:m("pv",p.recursos.pv),pvMax:m("pvMax",p.recursos.pvMax),pm:m("pm",p.recursos.pm),pmMax:m("pmMax",p.recursos.pmMax),pa:m("pa",p.recursos.pa),paMax:m("paMax",p.recursos.paMax),par:m("par",p.recursos.par),parMax:m("parMax",p.recursos.parMax),donoId:p.recursos.donoId}});if(!b)return;const d=Pa(j(),b,p.id);if(!d.salvou){L="A ficha guardada não foi encontrada para atualizar.",T();return}B=d.entradas,oa=null,aa()&&(L=`“${b.nome}” atualizada na biblioteca.`),T()}),t("[data-bib-apagar]",l=>{sa=l.dataset.bibApagar,T()}),t("[data-bib-apagar-cancelar]",()=>{sa=null,T()}),t("[data-bib-apagar-confirmar]",l=>{const p=j().find(s=>s.id===l.dataset.bibApagarConfirmar);!p||!K(p,a)||(B=j().filter(s=>s.id!==p.id),sa=null,oa===p.id&&(oa=null),aa()&&(L=`“${p.nome}” apagada da biblioteca.`),T())});const r=o.querySelector("#bib-arquivos");t("[data-bib-importar]",()=>{xa(),r==null||r.click()}),r==null||r.addEventListener("change",async()=>{const l=[...r.files??[]];if(!l.length)return;const p=[],s=[];let m=0;for(const b of l){if(b.size>20*1024*1024){p.push(`${b.name}: não importado — arquivo acima de 20 MB.`),s.push({origem:b.name,posicao:null,nome:"",id:"",motivo:"arquivo acima de 20 MB"});continue}const d=fe(await b.text());if(d.erroArquivo){p.push(`${b.name}: não importado — ${d.erroArquivo}.`),s.push(...d.recusadas.map(C=>({...C,origem:b.name})));continue}const A=d.entradas.filter(C=>K(C,a)),g=C=>d.posicoes[d.entradas.indexOf(C)]??null,x=d.entradas.filter(C=>!K(C,a)).map(C=>({origem:b.name,posicao:g(C),nome:C.nome,id:C.id,motivo:"sem permissão para esta ficha"})),f=fo(j(),A);B=f.entradas,m+=f.adicionadas;const S=d.recusadas.length+x.length+f.descartadasPorLimite.length;p.push(`${b.name}: ${f.adicionadas} nova(s), ${f.repetidas} repetida(s), ${S} recusada(s) de ${d.total}.`),s.push(...d.recusadas.map(C=>({...C,origem:b.name})),...x,...f.descartadasPorLimite.map(C=>{const N=A.find(H=>H.id===C.id);return{...C,origem:b.name,posicao:N?g(N):C.posicao}}))}Va({linhas:p,recusadas:s,totalRecusadas:s.length}),aa()&&(L=`Importação: ${m} ficha(s) nova(s). Detalhes no resumo abaixo.`),T()}),t("[data-bib-exportar]",()=>{xa();const l=Xa(j(),a,"","tudo"),p=new Blob([Pe(l)],{type:"application/json"}),s=URL.createObjectURL(p),m=document.createElement("a");m.href=s,m.download="degraus-de-dados-biblioteca.json",m.click(),setTimeout(()=>URL.revokeObjectURL(s),1e3),L=`Arquivo exportado com ${l.length} ficha(s).`,T()}),t("[data-bib-owlbear-guardar]",async()=>{const l=Xa(j(),a,"","tudo");if(!l.length){L="Biblioteca vazia: nada para guardar no Owlbear.",T();return}try{const p=l.map((s,m)=>Io(s,s.nome,s.ficha,s.recursos,!0,{x:m%5*300,y:Math.floor(m/5)*300}));xa(),await R.assets.uploadScenes([{name:"Biblioteca Degraus",grid:{dpi:150,style:{lineType:"SOLID",lineOpacity:.4,lineColor:"LIGHT",lineWidth:1},type:"SQUARE",measurement:"CHEBYSHEV",scale:"5ft"},fog:{filled:!1,style:{color:"#000"}},items:p}]),L=`Biblioteca guardada no Owlbear (${l.length} ficha(s)). Guardar de novo gera cena nova: apague a antiga no drive.`}catch{L="Não deu para guardar no Owlbear."}T()}),t("[data-bib-owlbear-carregar]",async()=>{try{xa();const l=await R.assets.downloadScenes(!1,"Biblioteca Degraus");if(!l.length)L="Nenhuma cena escolhida.";else{const p=[],s=[];l[0].items.forEach((d,A)=>{const g=qt(d);if(g){s.push(g);return}d.metadata[no]&&p.push({origem:"Owlbear",posicao:A+1,nome:d.name||"",id:d.id,motivo:"ficha inválida na cena guardada"})});const m=s.filter(d=>K(d,a));p.push(...s.filter(d=>!K(d,a)).map(d=>({origem:"Owlbear",posicao:s.indexOf(d)+1,nome:d.nome,id:d.id,motivo:"sem permissão para esta ficha"})));const b=fo(j(),m);B=b.entradas,p.push(...b.descartadasPorLimite.map(d=>({...d,origem:"Owlbear"}))),Va({linhas:[`Owlbear: ${b.adicionadas} nova(s), ${b.repetidas} repetida(s), ${p.length} recusada(s).`],recusadas:p,totalRecusadas:p.length}),aa()&&(L=`Do Owlbear: ${b.adicionadas} ficha(s) nova(s). Detalhes no resumo abaixo.`)}}catch{L="Não deu para carregar do Owlbear."}T()})}function io(o,i,a,n){var s;const t=ua("dados");if(o&&i){const m=Aa(o,i).filter(g=>G(g)),b=Re(F,a,m.map(g=>g.id));b&&(F=b);const d=b?o.get(b):void 0,A=d?G(d):null;if(eo=d&&A?{id:d.id,nome:d.name||"Token"}:null,d&&A){const g=la(d),x={pa:(g==null?void 0:g.pa)??0,par:(g==null?void 0:g.par)??0},f=n?de(n,d.id,x):x.par>0?"par":x.pa>0?"pa":null,S={nome:d.name||"Token",valores:A.atributos,riquezasFicha:new Map(Object.entries(A.riquezas).filter(([,N])=>N!=="—").map(([N,H])=>[Number(N),Number(H.slice(1))])),custo:f?{recurso:f==="par"?"PR":"PA",saldo:x[f]}:null,soMestre:!d.visible||A.tipo==="ameaca",efeitoTeste:Le(A.vantagem,A.desvantagem),cargasTeste:{vantagem:A.vantagem,desvantagem:A.desvantagem}},C=JSON.stringify([d.id,S.nome,S.valores,[...S.riquezasFicha],S.custo,S.soMestre,S.efeitoTeste,S.cargasTeste]);if(Q&&Na===d.id){C!==ba&&(ba=C,Q.atualizar(S));return}Na=d.id,ba=C,ca=`menu-dados:${d.id}`,t.innerHTML="",Q=Me(t,{tokenId:d.id,atributoDefinido:null,livre:!1,travado:!1,tipoInicial:"teste",areaInicial:"",danoModoInicial:null,macroContexto:"",categoriaRiquezaInicial:2,dadoRiquezaInicial:0,modificadorInicial:Z,mostrarModificador:!0,selecaoInicial:Co(X),dadosIniciais:X,cdInicial:0,confirmacaoRiqueza:null,confirmarRiquezaExterna:!0,envolverPopup:!1,...S},{onCancelar:()=>Q==null?void 0:Q.reiniciar(),onFechar:()=>{},onMudou:N=>{X=N.dados,Z=N.modificador,Ea()}}),Q.desenhar();return}}if(eo)return;Q=null,Na=null,ba="";const r=X.length>=2?X.slice(-2):X.length===1?[X[0],X[0]]:[8,8],v=Co(r),p=`<div class="guia-dados">
    <span class="seletor-dica">Rolagem avulsa — nenhum token com ficha acessível para Teste/Dano/Riqueza</span>
    <span class="seletor-dados">${ja.map(m=>{const b=v[m]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${m}"
          data-dado-guia="${m}"
          style="background:${Xe[m]}"
          title="d${m}: clique troca um dado do par"
          aria-label="Selecionar d${m} no conjunto">${m}</button>
        ${b>0?`<span class="seletor-selo">${b}</span>`:""}
      </span>`}).join("")}</span>
    <span class="seletor-dica">clique troca um dos dois · de novo no mesmo forma o par</span>
    <span class="dados-modificador">
      <button class="iconbtn" data-modificador="-1"
        aria-label="Diminuir o modificador">−</button>
      <span>modificador <strong>${Z>0?"+":""}${Z}</strong></span>
      <button class="iconbtn" data-modificador="1"
        aria-label="Aumentar o modificador">+</button>
    </span>
    <span class="seletor-previa">Conjunto:
      <strong>${Qe(v,Z)}</strong></span>
    <button class="controle principal" data-dados-rolar>🎲 Rolar</button>
  </div>`;p!==ca&&(ca=p,t.innerHTML=p,t.querySelectorAll("[data-dado-guia]").forEach(m=>{const b=Number(m.dataset.dadoGuia);m.addEventListener("click",()=>{X=Ye(r,b,2),io(),Ea()}),m.addEventListener("contextmenu",d=>d.preventDefault())}),t.querySelectorAll("[data-modificador]").forEach(m=>m.addEventListener("click",()=>{Z=We(Z,Number(m.dataset.modificador)),io(),Ea()})),(s=t.querySelector("[data-dados-rolar]"))==null||s.addEventListener("click",()=>{R.broadcast.sendMessage(U,{tipo:"abrir-popup-rolagem",tokenId:"",nome:Jo(),atributo:null,atributos:{},tipoRolagem:"comum",selecao:Object.entries(v).filter(([,m])=>m>0).map(([m,b])=>`${m}:${b}`).join(","),modificador:Z,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})}))}async function Rt(){const o=++Ro,i=[da,J,ca],[a,n,t,r,v]=await Promise.all([Ee(),wo(),ct(),R.player.getSelection(),rt()]);if(o!==Ro)return;const l=v.find(s=>s.id===t.id);l!=null&&l.name&&(ya=l.name),z==="ficha"&&gt(n,t,r,v),z==="bastidores"&&yt(n,t,a,v,r),z==="dados"&&io(n,t,r,a),(i[0]!==da||i[1]!==J||i[2]!==ca||z!==To)&&(To=z,Ea())}let Ua=0,Ja=null;async function Lt(){var o,i;if(!(Oo(!1,(o=document.activeElement)==null?void 0:o.tagName)&&((i=document.activeElement)!=null&&i.classList.contains("mini-valor"))))try{await Promise.race([ot("desenhos-painel",Rt),new Promise((a,n)=>setTimeout(()=>n(new Error("leitura demorou")),3e3))]),Ua=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),Ua<10&&Ja===null&&(Ua+=1,Ja=setTimeout(()=>{Ja=null,w()},600))}}const It=ne(Lt,50);function w(o=!0){var i,a;Oo(!1,(i=document.activeElement)==null?void 0:i.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))||It(o)}let ko=!1;R.onReady(()=>{if(ko)return;ko=!0,it(),tt(),Ke();let o="";R.scene.onMetadataChange(t=>{const r=te(t,ae,{incluirHistorico:!1});r!==o&&(o=r,w(!1))});let i="";R.scene.items.onChange(t=>{Ze("eventos-itens");const r=at("impressao-itens",()=>No.impressao(t,oe,{tokenFichaId:z==="ficha"?F:null}));r!==i&&(i=r,w(!1))});let a="";R.player.onChange(t=>{va={id:t.id,papel:t.role};const r=se(t);r!==a&&(a=r,w(!1))});let n="";R.party.onChange(t=>{B=null,Ta=t.map(v=>({id:v.id,name:v.name,role:v.role}));const r=ie(t);r!==n&&(n=r,w(!1))}),R.scene.onReadyChange(t=>{t&&(No.limpar(),P=null,I=null,O="",B=null,L="",oa=null,sa=null,Y=null,da="",J="",ca="",eo=null,Q=null,Na=null,ba="",w())}),w()});
