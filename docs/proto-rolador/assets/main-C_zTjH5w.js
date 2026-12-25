import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as L,b as It,c as at,d as ma,a as ja}from"./constantes-B50kcVvH.js";import{e as wt,h as tt,c as Dt,a as jt,j as zt,k as Ot,l as Vt,d as Ht,b as Ft,t as Bt,s as Gt,n as Ut}from"./contadores-u0H8sT7N.js";import{i as mt,P as vt,p as bt,j as $t,f as ft,k as ht,m as gt}from"./recursos-Cn3Nav9P.js";import{k as et,p as ra,a as la,q as Et,s as _t,r as Jt,t as Yt,u as Xt,v as Qt,w as Kt,x as Wt,R as ot,y as Zt,c as ae,z as te,A as ee,B as oe,C as se,g as ie}from"./iniciativa-C1xAcDZJ.js";import{l as za,i as da,d as X,p as ne,v as re,q as ua,a as Ya,r as ka,c as ce,j as Pt,k as le,m as va,o as Ia,R as Aa,A as $a,s as At,u as de,w as xt,O as Ka,P as Wa,K as st,x as Oa,y as ue,z as pe,B as me,C as it,D as nt,E as yt,F as ve,G as be,H as $e,e as Va,I as fe,b as Ha,J as he,L as ge,M as Ee}from"./combate-CDf66r9x.js";import{C as Pe,c as rt,d as kt,e as Ae,p as xe,f as ye,s as ke,h as qe}from"./rolador-DUpwKxk1.js";import{h as Se,r as Ce,t as Me,f as Ne}from"./macros-BS39x9OV.js";const _=document.getElementById("app"),ct=Ht();document.body.classList.add("painel-iniciativa");const qa=new URLSearchParams(location.search);let z=["ficha","iniciativa","bastidores","dados"].includes(qa.get("guia"))?qa.get("guia"):"iniciativa",B=qa.get("token")||null,xa=qa.get("opcoes")==="1",j=qa.get("colapsado")==="1";const Te=!1;_.innerHTML=`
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
</div>`;const sa=o=>document.getElementById(`guia-${o}`);function Za(){_.querySelectorAll("[data-guia]").forEach(o=>{const a=o.dataset.guia===z;o.classList.toggle("ativa",a),o.setAttribute("aria-selected",String(a))}),["ficha","iniciativa","bastidores","dados"].forEach(o=>{sa(o).hidden=o!==z})}_.querySelectorAll("[data-guia]").forEach(o=>o.addEventListener("click",()=>{z!==o.dataset.guia&&(z=o.dataset.guia,Za(),fa=0,M())}));Za();let Fa="aliados",fa=0,lt=null;function Sa(o=!1){requestAnimationFrame(()=>{const a=document.querySelector(".painel-shell");if(!a)return;const i=sa(z),e=i.querySelector(".painel"),n=i.querySelector(".lista-combate"),u=[a,i,e,n].map(m=>m?{height:m.style.height,flex:m.style.flex,overflowY:m.style.overflowY}:null),d=i.scrollTop,c=(n==null?void 0:n.scrollTop)??0;a.style.height="auto",i.style.height="auto",i.style.flex="0 0 auto",i.style.overflowY="visible",e&&(e.style.height="auto"),n&&(n.style.flex="0 0 auto",n.style.overflowY="visible");const f=Math.ceil(a.offsetHeight)+12;[a,i,e,n].forEach((m,A)=>{const k=u[A];m&&k&&(m.style.height=k.height,m.style.flex=k.flex,m.style.overflowY=k.overflowY)}),i.scrollTop=d,n&&(n.scrollTop=c),o&&n&&(n.scrollTop=n.scrollHeight),!(Math.abs(f-fa)<=2)&&(fa=f,L.broadcast.sendMessage(ma,{tipo:"painel-altura",altura:f,guia:z,token:B,colapsado:j,opcoes:xa,log:Te},{destination:"LOCAL"}).catch(()=>{}))})}let D="",dt=0,Z="";function Le(o){Z=Ut(Z,xa),fa=0,Sa(o)}let pa=!1,Ba=-1,Ga=null;async function ut(o){if(!Jt(o.revisao,Ba))return;Ba=Math.max(Ba,o.revisao);const a=Yt(o);a!==Ga&&(Ga=a,await L.action.setBadgeText(a).catch(()=>{Ga=null}))}function h(o){return o.replace(/[&<>\"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a])}function qt(o,a){var e;const i=o&&o.type==="IMAGE"?(e=o.image)==null?void 0:e.url:void 0;return i?`<img class="retrato" src="${h(i)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${h((a||"?").slice(0,1).toUpperCase())}</span>`}function Re(o,a,i){const e=i?"":"disabled",n=(d,c,f,m)=>`
    <span class="mini-recurso" title="${m} ${c}/${f}">
      <span class="mini-rotulo">${m}</span>
      <button class="mini-passo" data-recurso-passo="${o}:${d}:-1" ${e}
        aria-label="tirar 1 de ${m}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${d}"
        style="width:${Math.round(ft(c,f)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${o}:${d}"
          value="${c}/${f}" ${e} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${m} ${c} de ${f}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${o}:${d}:1" ${e}
        aria-label="somar 1 de ${m}">+</button>
    </span>`,u=(d,c,f,m)=>`<span class="mini-pips" title="${m} ${c}/${f}">
      <span class="mini-rotulo">${m}</span>${Array.from({length:Math.min(f,6)},(A,k)=>`<button class="mini-pip ${d} ${k<c?"aceso":""}"
          data-recurso-pip="${o}:${d}:${k}" ${e}
          aria-label="${m} ${k+1} de ${f}${k<c?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${n("pv",a.pv,a.pvMax,"PV")}${n("pm",a.pm,a.pmMax,"PM")}
    <span class="linha-pips">${u("pa",a.pa,a.paMax,"PA")}${u("par",a.par,a.parMax,"PAr")}</span>
  </span>`}let ga="jogo",H="",Ua="",oa=ke(),ca=0,wa="",Ta=null,Ea=null,Pa=null;async function Ie(){return Ea||(Ea=(await L.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role})),Ea)}async function we(){return Pa||(Pa=await ua(),Pa)}function St(){return Ta||(L.player.getName().then(o=>{o&&(Ta=o)}).catch(()=>{}),"Jogador")}let La=null,Ca="",ya="",Xa=!1,Na=null,$=null;const De=o=>({tokenId:o,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",origem:Ka[0],origemCustom:"",profissao:Wa[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let C=null;const ba=(o,a)=>o==="Personalizada…"?a.trim():o,Ct=o=>["ancestralidade","origem","profissao"].every(a=>ba(o[a],o[`${a}Custom`])!=="");function Mt(o,a){return[...o.values()].filter(i=>i.layer==="CHARACTER").filter(i=>Ia(i,X(i),a)).sort((i,e)=>(i.name||"").localeCompare(e.name||"","pt-BR"))}function je(o,a){var e;const i=o.type==="IMAGE"?(e=o.image)==null?void 0:e.url:void 0;return i?`<img class="ficha-token" src="${h(i)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${h(a.slice(0,1).toUpperCase())}</span>`}function Ra(o,a,i,e,n){return`<label class="ficha-rotulo">${a}</label>
  <select class="ficha-campo" data-identidade="${o}">
    ${[...i,"Personalizada…"].map(u=>`<option ${u===e?"selected":""}>${h(u)}</option>`).join("")}
  </select>
  ${e==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${o}"
        placeholder="Escreva a sua opção" value="${h(n)}" />`:""}`}function ze(o){(!$||$.tokenId!==o.id)&&($=De(o.id));const a=$,i=a.tipo==="ameaca"&&a.nivel>1?5:4,e=`<div class="criacao-passos">${Array.from({length:i},(m,A)=>`<i class="${A<a.passo?"on":""}"></i>`).join("")}</div>`;let n="";if(a.passo===1)n=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${h(o.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      <button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>
    </div>
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(m=>`<button data-criacao-categoria="${m}"
        class="${a.categoria===m?"sel":""}">${Aa[m]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)n=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${Ra("ancestralidade","Ancestralidade",xt,a.ancestralidade,a.ancestralidadeCustom)}
    ${Ra("origem","Origem",Ka,a.origem,a.origemCustom)}
    ${Ra("profissao","Profissão",Wa,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${st.map((m,A)=>`<option value="${A}" ${a.kit===A?"selected":""}>${h(m.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const m=ba(a.ancestralidade,a.ancestralidadeCustom),A=ue[m],k=2-Oa(a.atributos);n=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${A?`; ${A} é o restrito de ${h(m)} e não recebe o ponto de ancestralidade`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${k}</strong></p>
    <div class="ficha-atributos">${$a.map(v=>`
      <div class="ficha-atributo"><span>${v}${v===A?" · restrito":""}</span>
      <b>${a.atributos[v]>0?"+":""}${a.atributos[v]}</b>
      <small>CD ${At(a.atributos[v])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${v}" ${pe(a.atributos,v)?"":"disabled"}>−</button>
        <button data-atributo-mais="${v}" ${me(a.atributos,v,m)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&i===5){const A=it(a)-a.pontosPv-a.pontosPm,k=nt(a.nivel),v=Oa(a.atributosPares);n=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${Aa[a.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${A} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${A<=0?"disabled":""}>PV + (${a.pontosPv})</button>
        <button data-evolucao-pm ${A<=0?"disabled":""}>PM + (${a.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
        <button data-evolucao-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${k-v} restantes</span></div>
      <div class="escolha-4">${$a.map(x=>{const S=a.atributos[x]+a.atributosPares[x];return`<button data-evolucao-atributo="${x}"
          ${v>=k||S>=4?"disabled":""}>${x} + (${S>0?"+":""}${S})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const m=Tt(a),A=yt(m,Nt(a),null);n=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${Aa[a.categoria]}`}
    · ${h(m.ancestralidade)} · ${h(m.origem)} · ${h(m.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${A.pvMax}</b></div>
      <div>PM<b>${A.pmMax}</b></div><div>PA<b>${A.paMax}</b></div>
      <div>PAr<b>${A.parMax}</b></div>
    </div>
    <p class="ficha-dica">${ve(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${h(st[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const u=Ct(a),d=be(a.atributos,ba(a.ancestralidade,a.ancestralidadeCustom)),c=i<5||a.pontosPv+a.pontosPm===it(a)&&Oa(a.atributosPares)===nt(a.nivel),f=a.passo===1?!0:a.passo===2?u:a.passo===3?d:c;return`${e}${n}
  ${H?`<div class="mensagem">${h(H)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<i?`<button class="controle principal" data-criacao-avancar ${f?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${f?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Nt(o){return{pv:o.atributosPares.FOR+o.atributosPares.DES,pm:o.atributosPares.INT+o.atributosPares.VON}}function Tt(o){const a={...o.atributos};for(const i of $a)a[i]+=o.atributosPares[i];return{tipo:o.tipo,categoria:o.tipo==="ameaca"?o.categoria:null,nivel:o.tipo==="jogador"?1:o.nivel,ancestralidade:ba(o.ancestralidade,o.ancestralidadeCustom),origem:ba(o.origem,o.origemCustom),profissao:ba(o.profissao,o.profissaoCustom),atributos:a,pontosPv:o.pontosPv,pontosPm:o.pontosPm,kit:o.tipo==="jogador"?o.kit:null}}function Oe(o,a,i){const e=i?"":"disabled",n=(d,c,f,m)=>`
    <span class="mini-recurso" title="${m} ${c}/${f}">
      <span class="mini-rotulo">${m}</span>
      <button class="mini-passo" data-ficha-passo="${o}:${d}:-1" ${e}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${d}"
        style="width:${Math.round(ft(c,f)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${o}:${d}"
          value="${c}/${f}" ${e} autocomplete="off" spellcheck="false"
          aria-label="${m} ${c} de ${f}" /></span>
      <button class="mini-passo" data-ficha-passo="${o}:${d}:1" ${e}>+</button>
    </span>`,u=(d,c,f,m)=>`<span class="mini-pips" title="${m} ${c}/${f}">
      <span class="mini-rotulo">${m}</span>${f===0?`<span class="ficha-dica">sem ${m}</span>`:Array.from({length:Math.min(f,6)},(A,k)=>`<button class="mini-pip ${d} ${k<c?"aceso":""}"
            data-ficha-pip="${o}:${d}:${k}" ${e}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${n("pv",a.pv,a.pvMax,"PV")}${n("pm",a.pm,a.pmMax,"PM")}
    <span class="linha-pips">${u("pa",a.pa,a.paMax,"PA")}${u("par",a.par,a.parMax,"PAr")}</span>
  </div>`}function Ve(o,a){const i=Se(o);return i.some(e=>e.tipo==="macro")?`<div class="talento-texto-macros">${i.map(e=>e.tipo==="texto"?h(e.texto):`<button class="macro-chip macro-${e.macro.tipo}"
          data-macro-executar="${a}:${e.indice}"
          title="Executar macro">${h(Ce(e.macro))}</button>`).join("")}</div>`:""}function He(o,a){const i=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${i} aria-label="Acrescentar talento">+</button></div>`+o.talentos.map((e,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${n}" value="${h(e.nome)}"
        placeholder="Nome do talento" ${i} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${n}"
          ${e.nome.trim()||e.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${n}" ${n===0||!a?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${n}" ${n===o.talentos.length-1||!a?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${n}" ${i} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${n}"
      placeholder="Texto editável do talento" ${i}>${h(e.texto)}</textarea>
    ${Ve(e.texto,n)}
    <div class="macro-menu">
      <button class="macro-mais" data-macro-menu="${n}" ${i}>+ Macro</button>
      <span class="macro-opcoes" data-macro-opcoes="${n}" hidden>
        <select data-macro-pm-qtd="${n}" aria-label="Quantidade de PM">
          ${[1,2,3,4,5].map(u=>`<option value="${u}">${u} PM</option>`).join("")}
        </select>
        <button data-macro-inserir="${n}:pm" ${i}>Gastar PM</button>
        <select data-macro-atributo="${n}" aria-label="Atributo do teste">
          ${$a.map(u=>`<option value="${u}">${u}</option>`).join("")}
        </select>
        <button data-macro-inserir="${n}:teste" ${i}>🎯 Teste</button>
        <select data-macro-dado="${n}" aria-label="Dado do dano/comum">
          ${kt.map(u=>`<option value="${u}" ${u===8?"selected":""}>d${u}</option>`).join("")}
        </select>
        <select data-macro-modo="${n}" aria-label="Dano em alvo ou área">
          <option value="alvo">Alvo</option><option value="area">Área</option>
        </select>
        <select data-macro-ligacao="${n}" aria-label="Ligação do dano ao teste">
          <option value="">sem ligação</option>
          <option value="falha">se falhar</option>
          <option value="falha-critica">se falha crítica</option>
        </select>
        <button data-macro-inserir="${n}:dano" ${i}>💥 Dano</button>
        <button data-macro-inserir="${n}:comum" ${i}>🎲 Comum</button>
      </span>
    </div>
  </div>`).join("")}function Fe(o,a){const i=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${i} aria-label="Acrescentar equipamento">+</button></div>`+o.equipamentos.map((e,n)=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${n}" value="${h(e.nome)}" ${i} />
    <button class="iconbtn" data-equip-excluir="${n}" ${i} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${n}"
    placeholder="Descrição do equipamento" ${i}>${h(e.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+ge.map(({categoria:e,condicao:n})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${e}</b><small>${n}</small></div>
    <select data-riqueza="${e}" ${i}>${Ee.map(u=>`<option ${o.riquezas[e]===u?"selected":""}>${u}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${e}"
      ${a&&o.riquezas[e]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${e} (${o.riquezas[e]}) no popup"
      aria-label="Rolar Riqueza ${e}">🎲</button></div>`).join("")}function Be(o,a){const i=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${i} aria-label="Acrescentar nota">+</button></div>`+(o.notas.length?o.notas.map((e,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${n}" value="${h(e.titulo)}"
        placeholder="Título da nota" ${i} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${n}" ${n===0||!a?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${n}" ${n===o.notas.length-1||!a?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${n}" ${i} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${n}"
      placeholder="Texto da nota" ${i}>${h(e.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function Ge(o,a){(!C||C.tokenId!==o.id)&&(C={tokenId:o.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const i=C,e=a.nivel+1,n=$e(a),u=2-i.pontosPv-i.pontosPm,d=u===0&&(!n||i.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${e}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${a.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${u} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${u<=0?"disabled":""}>PV + (${i.pontosPv})</button>
      <button data-subida-pm ${u<=0?"disabled":""}>PM + (${i.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${i.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${i.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${n?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${$a.map(c=>`<button data-subida-atributo="${c}" class="${i.atributo===c?"sel":""}"
        ${a.atributos[c]>=4?"disabled":""}>${c} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      value="${h(i.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      placeholder="Texto editável">${h(i.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${d?"":"disabled"}>Aplicar N ${e}</button></div>
  </div>`}function Ue(o,a,i,e=[]){const n=sa("ficha"),u=document.activeElement;if(!Xa&&u&&n.contains(u)&&["INPUT","TEXTAREA","SELECT"].includes(u.tagName))return;Xa=!1;const d=Mt(o,a);B=le(B,i,d.map(v=>v.id));const c=B?o.get(B):void 0,f=d.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${d.map(v=>`<option value="${v.id}"
        ${v.id===B?"selected":""}>${h(v.name||"Token")}</option>`).join("")}
    </select>`:"";let m;if(!c)m=`<p class="vazio grande">Nenhum token acessível na cena.
      ${a.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const v=va(c);if(!v)m=ze(c);else{const x=ka(c)??{...vt},S=bt(x,a)||Ia(c,x.donoId,a),I=ga==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${v.exaustao}</span>${v.vantagem?`<span class="chip chip-vantagem">⭐ Vantagem${S?' <button data-vantagem-remover aria-label="Remover vantagem">×</button>':""}</span>`:""}${v.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem${S?' <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>':""}</span>`:""}</div></div>
          ${He(v,S)}`:ga==="personagem"?(a.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${x.donoId?"":"selected"}>Mestre</option>
            ${e.filter(g=>g.role!=="GM").map(g=>`<option value="${g.id}" ${x.donoId===g.id?"selected":""}>${h(g.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(g=>{const O=g==="ancestralidade"?xt:g==="origem"?Ka:Wa,Q=v[g],W=La===g||!O.includes(Q),t=g==="ancestralidade"?"Ancestralidade":g==="origem"?"Origem":"Profissão";return Ra(`ficha-${g}`,t,O,W?"Personalizada…":Q,W?Q:"")+`<textarea class="ficha-campo rp" data-rp="${g}"
              placeholder="RP — como ${t.toLowerCase()} aparece no personagem"
              ${S?"":"disabled"}>${h(v.rp[g])}</textarea>`}).join(""):ga==="itens"?Fe(v,S):Be(v,S);m=`
      <div class="ficha-cabecalho">
        ${je(c,c.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${h(c.name||"")}"
            ${S?"":"disabled"} aria-label="Nome" />
          <span class="sub">${h(v.ancestralidade)} · ${h(v.origem)} · ${h(v.profissao)}</span>
          <span class="sub">${v.tipo==="jogador"?"Jogador":`Ameaça · ${Aa[v.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${v.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${S?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${v.xp}/10</span>
            <button data-xp-mais ${S?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${Oe(c.id,x,S)}
      <div class="ficha-atributos">${$a.map(g=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${g}" ${S?"":"disabled"}
          title="Rolar ${g} (abre o popup de rolagem, padrão ${Pe})"
          aria-label="Rolar ${g} ${v.atributos[g]>0?"+":""}${v.atributos[g]} ">
        <span>${g} 🎲</span>
        <b>${v.atributos[g]>0?"+":""}${v.atributos[g]}</b>
        <small>CD ${At(v.atributos[g])}</small></button>`).join("")}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${v.exaustao>0?`−${v.exaustao} degrau${v.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${S?"":"disabled"}>−</button>
          <b>${v.exaustao}</b>
          <button data-exaustao-mais ${S?"":"disabled"}>+</button>
        </span></div>
      ${de(v)&&S?Ge(c,v):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([g,O])=>`<button data-subguia="${g}" class="${ga===g?"on":""}">${O}</button>`).join("")}
      </div>
      ${I}`}}const A=`<div class="ficha">${f}${m}
    ${H&&c&&va(c)?`<div class="mensagem">${h(H)}</div>`:""}</div>`;if(A===Ca)return;Ca=A;const k=n.scrollTop;n.innerHTML=A,n.scrollTop=k,_e(o,a)}function y(o=!1){Ca="",o&&(Xa=!0),M()}function _e(o,a){var x,S,I,g,O,Q,W;const i=sa("ficha"),e=(t,s)=>i.querySelectorAll(t).forEach(r=>r.addEventListener("click",()=>s(r))),n=B?o.get(B):void 0;if((x=i.querySelector("#ficha-token"))==null||x.addEventListener("change",t=>{B=t.target.value,$=null,C=null,H="",y(!0)}),!n)return;const u=n.id,d=n,c=async(t,s="Só o dono do token ou o mestre edita esta ficha.")=>{H=await Va(u,(p,P)=>p?t(p,P):null,a).catch(()=>!1)?"":s,y()},f=async t=>{H=await Pt(u,t,a).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",y()};e("[data-criacao-tipo]",t=>{$&&($.tipo=t.dataset.criacaoTipo,$.tipo==="jogador"&&($.nivel=1),y())}),e("[data-criacao-categoria]",t=>{$&&($.categoria=t.dataset.criacaoCategoria),y()}),(S=i.querySelector("#criacao-nivel"))==null||S.addEventListener("change",t=>{$&&($.nivel=Math.max(1,Math.min(12,Math.round(Number(t.target.value))||1))),y()}),i.querySelectorAll("[data-identidade]").forEach(t=>t.addEventListener("change",()=>{const s=t.dataset.identidade;if(s.startsWith("ficha-")){const r=s.slice(6);t.value!=="Personalizada…"?(La=null,c(p=>({ficha:{...p,[r]:t.value}}))):(La=r,Na=s,y(!0));return}$&&($[s]=t.value,t.value==="Personalizada…"&&(Na=s),y(!0))})),i.querySelectorAll("[data-identidade-custom]").forEach(t=>{Na===t.dataset.identidadeCustom&&(Na=null,t.focus(),t.select()),t.addEventListener("input",()=>{const s=t.dataset.identidadeCustom;if(s.startsWith("ficha-")||!$)return;$[`${s}Custom`]=t.value;const r=i.querySelector("[data-criacao-avancar]");r&&(r.disabled=!Ct($))}),t.addEventListener("change",()=>{const s=t.dataset.identidadeCustom;if(s.startsWith("ficha-")){const r=s.slice(6);t.value.trim()&&(La=null,c(p=>({ficha:{...p,[r]:t.value.trim()}})));return}$&&($[`${s}Custom`]=t.value)})}),(I=i.querySelector("#criacao-kit"))==null||I.addEventListener("change",t=>{$&&($.kit=Number(t.target.value))}),e("[data-atributo-mais]",t=>{$&&($.atributos[t.dataset.atributoMais]+=1),y()}),e("[data-atributo-menos]",t=>{$&&($.atributos[t.dataset.atributoMenos]-=1),y()}),e("[data-evolucao-pv]",()=>{$&&($.pontosPv+=1),y()}),e("[data-evolucao-pm]",()=>{$&&($.pontosPm+=1),y()}),e("[data-evolucao-pv-menos]",()=>{$&&($.pontosPv-=1),y()}),e("[data-evolucao-pm-menos]",()=>{$&&($.pontosPm-=1),y()}),e("[data-evolucao-atributo]",t=>{$&&($.atributosPares[t.dataset.evolucaoAtributo]+=1),y()}),e("[data-evolucao-refazer]",()=>{$&&($.pontosPv=0,$.pontosPm=0,$.atributosPares={FOR:0,DES:0,INT:0,VON:0}),y()}),e("[data-criacao-voltar]",()=>{$&&($.passo-=1),y()}),e("[data-criacao-avancar]",()=>{$&&($.passo+=1),H="",y()}),e("[data-criacao-criar]",async()=>{if(!$)return;const t=$,s=Tt(t),r=await Va(u,(p,P)=>{if(p)return null;const q=P.donoId??(a.papel==="PLAYER"?a.id:null);return{ficha:fe(s),recursos:yt(s,Nt(t),q)}},a).catch(()=>!1);H=r?"":"Não deu para criar: a ficha já existe ou sem permissão.",r&&($=null),y()}),e("[data-subguia]",t=>{ga=t.dataset.subguia,y()}),(g=i.querySelector("#ficha-dono"))==null||g.addEventListener("change",t=>{const s=t.target.value||null;c((r,p)=>({ficha:r,recursos:{...p,donoId:s}}))}),(O=i.querySelector("#ficha-nome"))==null||O.addEventListener("change",t=>{const s=t.target.value;c(r=>({ficha:r,nome:s}))}),e("[data-xp-mais]",()=>c(t=>({ficha:{...t,xp:t.xp+1}}))),e("[data-xp-menos]",()=>c(t=>({ficha:{...t,xp:Math.max(0,t.xp-1)}}))),e("[data-exaustao-mais]",()=>c(t=>({ficha:{...t,exaustao:t.exaustao+1}}))),e("[data-exaustao-menos]",()=>c(t=>({ficha:{...t,exaustao:Math.max(0,t.exaustao-1)}}))),e("[data-ficha-passo]",t=>{const[,s,r]=t.dataset.fichaPasso.split(":");f(p=>ht(p,s,Number(r)))}),e("[data-ficha-pip]",t=>{const[,s,r]=t.dataset.fichaPip.split(":");f(p=>gt(p,s,Number(r)))}),i.querySelectorAll("[data-ficha-valor]").forEach(t=>{let s=!1;const r=()=>{if(s)return;s=!0;const[,p]=t.dataset.fichaValor.split(":"),P=t.value;t.blur(),f(q=>$t(q,p,P)??q)};t.addEventListener("keydown",p=>{p.key==="Enter"&&(p.preventDefault(),r()),p.key==="Escape"&&(s=!0,t.blur(),y())}),t.addEventListener("blur",r)}),e("[data-talento-mostrar]",async t=>{var ha,ia;const s=Number(t.dataset.talentoMostrar),p=(await da()).get(u),P=va(p),q=P==null?void 0:P.talentos[s];if(!p||!P||!q)return;if(!Ia(p,X(p),a)){H="Você não acessa esta ficha.",y();return}const w=(ha=i.querySelector(`[data-talento-nome="${s}"]`))==null?void 0:ha.value,V=(ia=i.querySelector(`[data-talento-texto="${s}"]`))==null?void 0:ia.value,G=(w??q.nome).trim(),aa=V??q.texto,J=G||"Talento";await L.broadcast.sendMessage(ma,{tipo:"talento-balao",tokenId:u,titulo:J,texto:aa},{destination:"LOCAL"}).catch(()=>{});const U=!p.visible||P.tipo==="ameaca",Da=`${p.name||"Token"} mostrou o talento “${J}”${aa.trim()?`: ${aa.trim()}`:""}`;await Ya(N=>ae(N,Da,U)).catch(()=>null)});const m=t=>c(s=>({ficha:{...s,talentos:t([...s.talentos])}}));e("[data-talento-mais]",()=>m(t=>[...t,{id:Ha("talento"),nome:"",texto:""}])),e("[data-talento-excluir]",t=>m(s=>s.filter((r,p)=>p!==Number(t.dataset.talentoExcluir)))),e("[data-talento-cima]",t=>m(s=>{const r=Number(t.dataset.talentoCima);return[s[r-1],s[r]]=[s[r],s[r-1]],s})),e("[data-talento-baixo]",t=>m(s=>{const r=Number(t.dataset.talentoBaixo);return[s[r+1],s[r]]=[s[r],s[r+1]],s})),e("[data-vantagem-remover]",()=>c(t=>({ficha:{...t,vantagem:!1}}))),e("[data-desvantagem-remover]",()=>c(t=>({ficha:{...t,desvantagem:!1}}))),e("[data-macro-menu]",t=>{const s=i.querySelector(`[data-macro-opcoes="${t.dataset.macroMenu}"]`);s&&(s.hidden=!s.hidden)}),e("[data-macro-inserir]",t=>{const[s,r]=t.dataset.macroInserir.split(":"),p=Number(s),P=i.querySelector(`[data-talento-texto="${p}"]`);if(!P)return;const q=J=>{var U;return((U=i.querySelector(J))==null?void 0:U.value)??""},w=r==="pm"?{tipo:"pm",quantidade:Number(q(`[data-macro-pm-qtd="${p}"]`))||1}:r==="teste"?{tipo:"teste",atributo:q(`[data-macro-atributo="${p}"]`)||"FOR"}:r==="dano"?{tipo:"dano",faces:Number(q(`[data-macro-dado="${p}"]`))||8,dados:1,area:q(`[data-macro-modo="${p}"]`)==="area",ligacao:q(`[data-macro-ligacao="${p}"]`)||void 0}:{tipo:"comum",faces:Number(q(`[data-macro-dado="${p}"]`))||8,dados:1},V=Me(w),G=P.selectionStart??P.value.length,aa=P.selectionEnd??G;P.value=P.value.slice(0,G)+V+P.value.slice(aa),P.focus(),P.setSelectionRange(G+V.length,G+V.length),m(J=>(J[p]={...J[p],texto:P.value},J))}),e("[data-macro-executar]",async t=>{var V,G;const[s,r]=t.dataset.macroExecutar.split(":"),p=Number(s),P=((V=i.querySelector(`[data-talento-texto="${p}"]`))==null?void 0:V.value)??"",q=Ne(P),w=q[Number(r)];w&&await L.broadcast.sendMessage(ma,{tipo:"macro-executar",tokenId:u,macro:w,indice:Number(r),macros:q,talentoNome:((G=i.querySelector(`[data-talento-nome="${p}"]`))==null?void 0:G.value)??""},{destination:"LOCAL"}).catch(()=>{})});const A=t=>{var P,q;const s=i.querySelector(`[data-talento-mostrar="${t}"]`);if(!s)return;const r=((P=i.querySelector(`[data-talento-nome="${t}"]`))==null?void 0:P.value)??"",p=((q=i.querySelector(`[data-talento-texto="${t}"]`))==null?void 0:q.value)??"";s.disabled=!(r.trim()||p.trim())};i.querySelectorAll("[data-talento-nome]").forEach(t=>{t.addEventListener("input",()=>A(Number(t.dataset.talentoNome))),t.addEventListener("change",()=>m(s=>{const r=Number(t.dataset.talentoNome);return s[r]={...s[r],nome:t.value},s}))}),i.querySelectorAll("[data-talento-texto]").forEach(t=>{t.addEventListener("input",()=>A(Number(t.dataset.talentoTexto))),t.addEventListener("change",()=>m(s=>{const r=Number(t.dataset.talentoTexto);return s[r]={...s[r],texto:t.value},s}))}),i.querySelectorAll("[data-rp]").forEach(t=>t.addEventListener("change",()=>c(s=>({ficha:{...s,rp:{...s.rp,[t.dataset.rp]:t.value}}})))),e("[data-equip-mais]",()=>c(t=>({ficha:{...t,equipamentos:[...t.equipamentos,{id:Ha("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),e("[data-equip-excluir]",t=>c(s=>({ficha:{...s,equipamentos:s.equipamentos.filter((r,p)=>p!==Number(t.dataset.equipExcluir))}}))),i.querySelectorAll("[data-equip-nome]").forEach(t=>t.addEventListener("change",()=>c(s=>{const r=[...s.equipamentos],p=Number(t.dataset.equipNome);return r[p]={...r[p],nome:t.value},{ficha:{...s,equipamentos:r}}}))),i.querySelectorAll("[data-equip-descricao]").forEach(t=>t.addEventListener("change",()=>c(s=>{const r=[...s.equipamentos],p=Number(t.dataset.equipDescricao);return r[p]={...r[p],descricao:t.value},{ficha:{...s,equipamentos:r}}}))),i.querySelectorAll("[data-riqueza]").forEach(t=>t.addEventListener("change",()=>{c(s=>({ficha:{...s,riquezas:{...s.riquezas,[Number(t.dataset.riqueza)]:t.value}}})).then(()=>y(!0))}));const k=t=>c(s=>({ficha:{...s,notas:t([...s.notas])}}));e("[data-nota-mais]",()=>k(t=>[...t,{id:Ha("nota"),titulo:"",texto:""}])),e("[data-nota-excluir]",t=>k(s=>s.filter((r,p)=>p!==Number(t.dataset.notaExcluir)))),e("[data-nota-cima]",t=>k(s=>{const r=Number(t.dataset.notaCima);return[s[r-1],s[r]]=[s[r],s[r-1]],s})),e("[data-nota-baixo]",t=>k(s=>{const r=Number(t.dataset.notaBaixo);return[s[r+1],s[r]]=[s[r],s[r+1]],s})),i.querySelectorAll("[data-nota-titulo]").forEach(t=>t.addEventListener("change",()=>k(s=>{const r=Number(t.dataset.notaTitulo);return s[r]={...s[r],titulo:t.value},s}))),i.querySelectorAll("[data-nota-texto]").forEach(t=>t.addEventListener("change",()=>k(s=>{const r=Number(t.dataset.notaTexto);return s[r]={...s[r],texto:t.value},s})));const v=(t,s={})=>{var p,P;const r=va(d);if(r){if(!Ia(d,X(d),a)){H="Você não acessa esta ficha.",y(!0);return}St(),L.broadcast.sendMessage(ma,{tipo:"abrir-popup-rolagem",tokenId:u,nome:d.name||"Token",atributo:t,atributos:r.atributos,tipoRolagem:s.tipoRolagem??"teste",dadoRiqueza:s.dadoRiqueza??0,categoriaRiqueza:s.categoriaRiqueza??"",riquezas:Object.entries(r.riquezas).filter(([,q])=>q!=="—").map(([q,w])=>`${q}:${w.slice(1)}`).join(","),pa:((p=ka(d))==null?void 0:p.pa)??0,par:((P=ka(d))==null?void 0:P.par)??0,soMestre:!d.visible||r.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};e("[data-atributo-rolar]",t=>v(t.dataset.atributoRolar)),e("[data-riqueza-rolar]",t=>{const s=Number(t.dataset.riquezaRolar),r=va(d),p=r==null?void 0:r.riquezas[s];v(null,{tipoRolagem:"riqueza",dadoRiqueza:p&&p!=="—"?Number(p.slice(1)):0,categoriaRiqueza:String(s)})}),e("[data-subida-pv]",()=>{C&&(C.pontosPv+=1),y()}),e("[data-subida-pm]",()=>{C&&(C.pontosPm+=1),y()}),e("[data-subida-pv-menos]",()=>{C&&(C.pontosPv-=1),y()}),e("[data-subida-pm-menos]",()=>{C&&(C.pontosPm-=1),y()}),e("[data-subida-atributo]",t=>{C&&(C.atributo=t.dataset.subidaAtributo),y()}),(Q=i.querySelector("#subida-talento-nome"))==null||Q.addEventListener("input",t=>{C&&(C.talentoNome=t.target.value)}),(W=i.querySelector("#subida-talento-texto"))==null||W.addEventListener("input",t=>{C&&(C.talentoTexto=t.target.value)}),e("[data-subida-depois]",()=>{C=null,y()}),e("[data-subida-aplicar]",async()=>{var r,p;if(!C)return;const t=C;t.talentoNome=((r=i.querySelector("#subida-talento-nome"))==null?void 0:r.value)??"",t.talentoTexto=((p=i.querySelector("#subida-talento-texto"))==null?void 0:p.value)??"";const s=await Va(u,(P,q)=>P?he(P,q,t):null,a).catch(()=>!1);H=s?"":"Subida recusada: confira pontos e atributo.",s&&(C=null),y()})}function Lt(o,a,i,e){var v;const n=sa("bastidores"),u=Mt(o,a),d=new Map(e.map(x=>[x.id,x.name])),c=u.filter(x=>(x.name||"").toLowerCase().includes(Ua.trim().toLowerCase())).map(x=>{const S=va(x),I=ka(x),g=Et(i,x.id),O=X(x);return`<button class="bastidor-linha" data-bastidor-token="${x.id}">
        ${qt(x,x.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${h(x.name||"Token")}</span>
          <span class="sub">${S?`${S.tipo==="jogador"?"Jogador":`Ameaça · ${Aa[S.categoria??"comum"]}`} · N ${S.nivel}`:"Sem ficha — clique para criar"}
          ${g?` · ${la(g.grupo)}`:""}
          ${O?` · dono: ${h(d.get(O)??"jogador")}`:" · dono: mestre"}
          ${x.visible?"":" · oculto"}</span>
          ${I?`<span class="sub">PV ${I.pv}/${I.pvMax} · PM ${I.pm}/${I.pmMax} · PA ${I.pa}/${I.paMax} · PAr ${I.par}/${I.parMax}</span>`:""}
        </span>
      </button>`}).join(""),f=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      value="${h(Ua)}" autocomplete="off" />
    <p class="ficha-dica">${a.papel==="GM"?`${u.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${c||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(f===ya)return;ya=f;const m=document.activeElement,A=n.querySelector("#lista-bastidores");if(m&&n.contains(m)&&m.id==="busca-bastidores"&&A){A.innerHTML=c||'<p class="vazio grande">Nenhum token acessível.</p>',pt(n);return}const k=n.scrollTop;n.innerHTML=f,n.scrollTop=k,(v=n.querySelector("#busca-bastidores"))==null||v.addEventListener("input",x=>{Ua=x.target.value,ya="",n.querySelector("#lista-bastidores")&&Lt(o,a,i,e)}),pt(n)}function pt(o){o.querySelectorAll("[data-bastidor-token]").forEach(a=>a.addEventListener("click",()=>{B=a.dataset.bastidorToken,$=null,C=null,H="",z="ficha",Za(),fa=0,y()}))}function Qa(){var u;const o=sa("dados"),a=rt(oa)===0,e=`<div class="guia-dados">
    <span class="seletor-dados">${kt.map(d=>{const c=oa[d]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${d}"
          data-dado-guia="${d}"
          style="background:${Ae[d]}"
          
          title="d${d}: clique adiciona, clique direito tira"
          aria-label="Adicionar um d${d} ao conjunto">${d}</button>
        ${c>0?`<span class="seletor-selo">${c}</span>
        <button class="seletor-tirar" data-dado-guia-tirar="${d}"
          
          aria-label="Tirar um d${d} do conjunto">−</button>`:""}
      </span>`}).join("")}</span>
    <span class="seletor-dica">clique adiciona · clique direito tira</span>
    <span class="dados-modificador">
      <button class="iconbtn" data-modificador="-1"
        
        aria-label="Diminuir o modificador">−</button>
      <span>modificador <strong>${ca>0?"+":""}${ca}</strong></span>
      <button class="iconbtn" data-modificador="1"
        
        aria-label="Aumentar o modificador">+</button>
    </span>
    <span class="seletor-previa">Conjunto:
      <strong>${xe(oa,ca)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${a?"disabled":""}>🎲 Rolar</button>
  </div>`;if(e===wa)return;wa=e,o.innerHTML=e;const n=(d,c)=>{oa=qe(oa,d,c),Qa(),Sa()};o.querySelectorAll("[data-dado-guia]").forEach(d=>{const c=Number(d.dataset.dadoGuia);d.addEventListener("click",()=>n(c,1)),d.addEventListener("contextmenu",f=>{f.preventDefault(),n(c,-1)})}),o.querySelectorAll("[data-dado-guia-tirar]").forEach(d=>d.addEventListener("click",()=>n(Number(d.dataset.dadoGuiaTirar),-1))),o.querySelectorAll("[data-modificador]").forEach(d=>d.addEventListener("click",()=>{ca=ye(ca,Number(d.dataset.modificador)),Qa(),Sa()})),(u=o.querySelector("[data-dados-rolar]"))==null||u.addEventListener("click",()=>{rt(oa)!==0&&L.broadcast.sendMessage(ma,{tipo:"abrir-popup-rolagem",tokenId:B??"",nome:St(),atributo:null,atributos:{},tipoRolagem:"comum",selecao:Object.entries(oa).filter(([,d])=>d>0).map(([d,c])=>`${d}:${c}`).join(","),modificador:ca,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})})}async function Je(){var A,k,v,x,S,I,g,O,Q,W,t,s;const o=++dt,a=[Z,Ca,ya,wa],i=((A=document.querySelector(".lista-combate"))==null?void 0:A.scrollTop)??0,[e,n,u,d,c]=await Promise.all([za(),da(),we(),L.player.getSelection(),Ie()]);if(o!==dt)return;const f=c.find(r=>r.id===u.id);if(f!=null&&f.name&&(Ta=f.name),ut(e),z==="iniciativa"){const r=u.papel==="GM",p=new Set(d??[]),P=N=>{var Y;return Xt(((Y=n.get(N))==null?void 0:Y.visible)??!0,u.papel)},q={...e,participantes:e.participantes.filter(N=>P(N.tokenId))},w=et(e,d),V=w?n.get(w):void 0,G=w?P(w):!1,aa=!!w&&ra(X(V),u),J=e.fase==="combate"?`Rodada ${e.rodada} · <strong>${e.detentor?la(e.detentor):"—"}</strong>`:e.fase==="encerrado"?`Encerrado (rodada ${e.rodada})`:"Preparando",U=(N,Y,K,ta,ea="")=>`<button class="controle ${ea}" id="${N}" ${K?"":"disabled"}
       title="${h(ta)}" aria-label="${h(ta)}">${Y}</button>`,Da=`
    <div class="controles">
      ${e.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(N=>`
            <button class="segmento ${Fa===N?"ativo":""}"
              data-detentor="${N}" ${r?"":"disabled"}
              title="${la(N)} abrem com a iniciativa">${la(N)}</button>`).join("")}
        </span>
        ${U("iniciar","▶ Iniciar",r&&e.participantes.length>0,r?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal iniciar")}
      `:""}
      ${U("preparar","⚙ Preparar",r,e.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos","preparar")}
      ${U("reiniciar","↺",r&&e.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${U("encerrar","■",r&&e.fase!=="encerrado","Encerrar: sair de combate e remover os chevrons, sem apagar recursos","icone")}
      ${U("voltar-turno","↩",r&&e.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
    </div>
    ${e.fase==="combate"?`
    <div class="acoes-turno">
      ${U("passar-iniciativa","Passar",aa,"Encerra o turno: os testes do turno decidem o grupo (sucesso mantém, falha entrega; sem testes mantém) e o fôlego recupera PA/PAr","passar")}
    </div>
    <p class="dica-turno">${w?`Agindo: <strong>${G?h((V==null?void 0:V.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com chevron."}</p>`:""}`,ha=N=>{const{podemAgir:Y,total:K}=Qt(q,N),ta=e.fase==="combate"&&e.detentor===N,ea=q.participantes.filter(l=>l.grupo===N).map(l=>{const b=n.get(l.tokenId),E=(b==null?void 0:b.name)||"Token removido",R=Kt(e,l.tokenId),T=ra(X(b),u),F=Zt(N),na=Wt(N,u.papel)?ka(b):null,Ma=!!na&&bt(na,u),Rt=b&&!b.visible?'<span class="oculto" role="img" aria-label="Oculto para os jogadores" title="Oculto para os jogadores"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.4 10.4 0 0 1 12 5c7 0 10 7 10 7a13.2 13.2 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.5 13.5 0 0 0 2 12s3 7 10 7a9.7 9.7 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg></span>':"";return`
        <div class="linha-participante estado-${R} ${T?"":"sem-acoes"} ${p.has(l.tokenId)?"selecionado":""}"
             data-token="${l.tokenId}" title="${h(E)} — ${ot[R]}">
          ${qt(b,E)}
          <span class="nome-bloco"><span class="nome">${h(E)} ${Rt}</span>
            <span class="estado">${ot[R]}</span></span>
          ${T?`<button class="mini" data-mover="${l.tokenId}:${F}"
              title="Mover para ${la(F)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${l.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${na?Re(l.tokenId,na,Ma):""}
        </div>`}).join("");return`
    <section class="grupo ${ta?"detem":""}">
      <h2>${la(N)} <span class="contador">${Y}/${K}</span>
        ${ta?'<span class="selo">iniciativa</span>':""}</h2>
      ${ea||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},ia=`
  <div class="painel${j?" lista-colapsada":""}">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados (proto rolador)</span><span class="estado-combate">${J}</span></span><button class="controle icone fechar" id="fechar" title="Fechar o painel" aria-label="Fechar o painel">✕</button></div>
      ${Da}
      ${D?`<div class="mensagem">${h(D)}</div>`:""}
    </header>
    <button class="divisor-lista" id="alternar-lista" aria-expanded="${!j}"
      title="${j?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo"}">
      <span class="divisor-linha"></span><span class="divisor-seta">${j?"▸":"▾"}</span><span class="divisor-linha"></span>
    </button>
    <main class="lista-combate" ${j?"hidden":""}>
      ${q.participantes.length===0?`
        <p class="vazio grande">${r?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${ha("aliados")}
      ${ha("ameacas")}
      <details class="opcoes" ${xa?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <p>Contadores (depuração): ${h(Bt())}</p>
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
  </div>`;if(ia!==Z){Z=ia,sa("iniciativa").innerHTML=ia;const N=document.querySelector(".lista-combate");N&&N.scrollTop===0&&(N.scrollTop=i);const Y=async(l,b)=>{l&&await ut(l),D=l?"":b,M()},K=async(l,b)=>Y(await Ya(l),b);_.querySelectorAll("[data-detentor]").forEach(l=>l.addEventListener("click",()=>{Fa=l.dataset.detentor,M()})),(k=document.getElementById("iniciar"))==null||k.addEventListener("click",()=>K(l=>te(l,Fa),"Não dá para iniciar: o grupo escolhido está vazio.")),(v=document.getElementById("preparar"))==null||v.addEventListener("click",async()=>{const l=await ne().catch(()=>null);if(l){const b=l.participantes.filter(E=>E.grupo==="aliados").length;D=`Preparado: ${b} Aliado(s), ${l.participantes.length-b} Ameaça(s), todos com recursos.`,M()}else D="Nada para preparar (sem tokens Character novos na cena).",M()}),(x=document.getElementById("reiniciar"))==null||x.addEventListener("click",()=>K(ee,"Nada para reiniciar.")),(S=document.getElementById("encerrar"))==null||S.addEventListener("click",()=>K(oe,"Combate já encerrado.")),(I=document.getElementById("voltar-turno"))==null||I.addEventListener("click",async()=>Y(await re(),"Nada para voltar.")),(g=document.getElementById("fechar"))==null||g.addEventListener("click",async()=>{await L.broadcast.sendMessage(ma,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const ta=async()=>{const l=await za(),b=et(l,await L.player.getSelection().catch(()=>{}));if(!b){D="Selecione um token com chevron primeiro.",M();return}const E=(await da()).get(b);if(!ra(X(E),await ua())){D="Só o dono do token ou o mestre conclui este turno.",M();return}Y(await ce(b,void 0,(E==null?void 0:E.name)||"Token"),"Este turno já foi concluído.")};(O=document.getElementById("passar-iniciativa"))==null||O.addEventListener("click",ta),_.querySelectorAll("[data-mover]").forEach(l=>l.addEventListener("click",async b=>{b.stopPropagation();const[E,R]=l.dataset.mover.split(":"),T=(await da()).get(E);if(!ra(X(T),await ua())){D="Só o dono do token ou o mestre move este token.",M();return}K(F=>se(F,E,R),"Token já está nesse grupo.")})),_.querySelectorAll("[data-remover]").forEach(l=>l.addEventListener("click",async b=>{b.stopPropagation();const E=l.dataset.remover,R=(await da()).get(E);if(!ra(X(R),await ua())){D="Só o dono do token ou o mestre remove este token.",M();return}K(T=>ie(T,[E]),"Token já saiu da iniciativa.")})),_.querySelectorAll(".linha-participante").forEach(l=>l.addEventListener("click",async()=>{const b=l.dataset.token;await L.player.select([b],!0).catch(()=>{});const E=await za(),R=Et(E,b),T=(await da()).get(b);R&&R.grupo===E.detentor&&!R.agiu&&ra(X(T),await ua())&&await Ya(F=>_t(F,b)),M()})),(Q=document.getElementById("alternar-lista"))==null||Q.addEventListener("click",()=>{j=!j;const l=document.querySelector(".lista-combate"),b=document.getElementById("alternar-lista"),E=document.querySelector(".painel");if(l&&(l.hidden=j),E==null||E.classList.toggle("lista-colapsada",j),b){b.setAttribute("aria-expanded",String(!j)),b.title=j?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo";const R=b.querySelector(".divisor-seta");R&&(R.textContent=j?"▸":"▾")}Z=Gt(Z,j),fa=0,Sa()});const ea=async(l,b)=>{D=await Pt(l,b,await ua()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",M()};_.querySelectorAll(".recursos-linha").forEach(l=>l.addEventListener("click",b=>b.stopPropagation())),_.querySelectorAll("[data-recurso-passo]").forEach(l=>l.addEventListener("click",b=>{b.stopPropagation();const[E,R,T]=l.dataset.recursoPasso.split(":");ea(E,F=>ht(F,R,Number(T)))})),_.querySelectorAll("[data-recurso-pip]").forEach(l=>l.addEventListener("click",b=>{b.stopPropagation();const[E,R,T]=l.dataset.recursoPip.split(":");ea(E,F=>gt(F,R,Number(T)))})),_.querySelectorAll("[data-recurso-valor]").forEach(l=>{let b=!1;const E=()=>{pa=!0,document.activeElement!==l&&l.focus({preventScroll:!0}),l.select()};l.addEventListener("pointerdown",T=>{l.disabled||(T.preventDefault(),T.stopPropagation(),E())}),l.addEventListener("click",T=>{T.stopPropagation(),l.disabled||E()}),l.addEventListener("focus",()=>{pa=!0,l.select()});const R=async()=>{if(b)return;const[T,F]=l.dataset.recursoValor.split(":");b=!0,pa=!1;const na=l.value;l.blur(),await ea(T,Ma=>$t(Ma,F,na)??Ma)};l.addEventListener("keydown",T=>{T.key==="Enter"&&(T.preventDefault(),R()),T.key==="Escape"&&(b=!0,pa=!1,l.blur(),M())}),l.addEventListener("blur",()=>{b||R()})}),(W=document.querySelector(".opcoes"))==null||W.addEventListener("toggle",l=>{xa=l.target.open,Le(xa)}),(t=document.getElementById("ativar"))==null||t.addEventListener("click",async()=>{const l=await L.player.getSelection();if(!(l!=null&&l.length)){D="Selecione um token primeiro.",M();return}await L.scene.items.updateItems(l,b=>{for(const E of b)E.layer==="CHARACTER"&&!E.metadata[ja]&&(E.metadata[ja]={...vt})}),D="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",M()}),(s=document.getElementById("remover-recursos"))==null||s.addEventListener("click",async()=>{const l=await L.player.getSelection();if(!(l!=null&&l.length)){D="Selecione um token primeiro.",M();return}await L.scene.items.updateItems(l,b=>{for(const E of b)delete E.metadata[ja]}),D="Recursos removidos do token.",M()})}}z==="ficha"&&Ue(n,u,d,c),z==="bastidores"&&Lt(n,u,e,c),z==="dados"&&Qa(),(a[0]!==Z||a[1]!==Ca||a[2]!==ya||a[3]!==wa||z!==lt)&&(lt=z,Sa())}let _a=0,Ja=null;async function Ye(){var o,a;if(!(mt(pa,(o=document.activeElement)==null?void 0:o.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))))try{await Promise.race([Ft("desenhos-painel",Je),new Promise((i,e)=>setTimeout(()=>e(new Error("leitura demorou")),3e3))]),_a=0}catch(i){console.error("Degraus: painel não desenhou, tentará de novo",i),_a<10&&Ja===null&&(_a+=1,Ja=setTimeout(()=>{Ja=null,M()},600))}}const Xe=Vt(Ye,50);function M(o=!0){var a,i;mt(pa,(a=document.activeElement)==null?void 0:a.tagName)&&((i=document.activeElement)!=null&&i.classList.contains("mini-valor"))||Xe(o)}L.onReady(()=>{wt();let o={semHistorico:""};L.scene.onMetadataChange(n=>{const u=n,d=tt(u,at),c=tt(u,at,{incluirHistorico:!1}),f=c!==o.semHistorico;o={comHistorico:d,semHistorico:c},f&&M(!1)});let a="";L.scene.items.onChange(n=>{Dt("eventos-itens");const u=jt("impressao-itens",()=>ct.impressao(n,It,{tokenFichaId:z==="ficha"?B:null}));u!==a&&(a=u,M(!1))});let i="";L.player.onChange(n=>{Pa={id:n.id,papel:n.role};const u=zt(n);u!==i&&(i=u,M(!1))});let e="";L.party.onChange(n=>{Ea=n.map(d=>({id:d.id,name:d.name,role:d.role}));const u=Ot(n);u!==e&&(e=u,M(!1))}),L.scene.onReadyChange(n=>{n&&(ct.limpar(),M())}),M()});
