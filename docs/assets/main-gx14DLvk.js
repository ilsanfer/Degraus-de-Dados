import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as S,c as Wa,b as Za,d as Z}from"./constantes-CADZVyQx.js";import{h as at,j as tt,k as ot,l as et,c as st,o as it,p as ra,M as j,R as aa,A as U,q as Va,r as nt,s as Fa,O as ya,P as Ma,K as ka,u as ba,v as rt,w as ct,x as lt,y as La,z as Ra,B as wa,C as dt,D as ut,E as xa,F as ta,G as pt,H as mt,I as bt,b as va,J as Pa,L as Aa,N as vt,Q as $t,S as ft}from"./reconciliacao-CegYq6TW.js";import{$ as Ha,P as ht,b as gt,J as xt,x as Pt,a2 as At,a3 as Et,a1 as qt}from"./iniciativa-CDa8mmMs.js";import{l as Ct,t as _a,q as yt,f as D,r as ca,d as la,e as $a,b as Mt}from"./combate-Bkf6EljH.js";import{C as Tt,c as Ia,d as Ua,e as St,p as Nt,f as kt,s as Lt,h as Rt}from"./rolador-DLCqH7CE.js";import{e as It,c as Ot,m as Dt,a as jt}from"./contadores-CSMbTEHT.js";import{i as zt,r as Gt,t as Vt,h as Ft}from"./macros-MQ4-plGD.js";import{e as wt}from"./texto-sentFWZL.js";const Ta=document.getElementById("app"),Oa=st();document.body.classList.add("painel-plugin");const da=new URLSearchParams(location.search);let N=["ficha","bastidores","dados"].includes(da.get("guia"))?da.get("guia"):"ficha",k=da.get("token")||null;const Ht=da.get("instancia")||"";Ta.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const J=o=>document.getElementById(`guia-${o}`);function Sa(){Ta.querySelectorAll("[data-guia]").forEach(o=>{const s=o.dataset.guia===N;o.classList.toggle("ativa",s),o.setAttribute("aria-selected",String(s))}),["ficha","bastidores","dados"].forEach(o=>{J(o).hidden=o!==N})}Ta.querySelectorAll("[data-guia]").forEach(o=>o.addEventListener("click",()=>{N!==o.dataset.guia&&(N=o.dataset.guia,Sa(),ua=0,R())}));Sa();let ua=0,Da=null;function Ea(o=!1){requestAnimationFrame(()=>{const s=document.querySelector(".painel-shell");if(!s)return;const a=J(N),e=[s,a].map(c=>c?{height:c.style.height,flex:c.style.flex,overflowY:c.style.overflowY}:null),r=a.scrollTop;s.style.height="auto",a.style.height="auto",a.style.flex="0 0 auto",a.style.overflowY="visible";const l=Math.ceil(s.offsetHeight)+12;[s,a].forEach((c,d)=>{const x=e[d];c&&x&&(c.style.height=x.height,c.style.flex=x.flex,c.style.overflowY=x.overflowY)}),a.scrollTop=r,!(Math.abs(l-ua)<=2)&&(ua=l,S.broadcast.sendMessage(Z,{tipo:"painel-altura",altura:l,guia:N,token:k,instancia:Ht},{destination:"LOCAL"}).catch(()=>{}))})}let ja=0;const f=wt;function _t(o,s){var e;const a=o&&o.type==="IMAGE"?(e=o.image)==null?void 0:e.url:void 0;return a?`<img class="retrato" src="${f(a)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${f(s.slice(0,1).toUpperCase())}</span>`}let K="jogo",T="",fa="",O=Lt(),w=0,pa="",ea=null,sa=null,W=null;async function Ut(){if(sa)return sa;const s=(await S.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role}));return s.length&&(sa=s),s}async function Bt(){return W||(W=await yt(),W)}function Ba(){return ea||(S.player.getName().then(o=>{o&&(ea=o)}).catch(()=>{}),"Jogador")}let ia=null,B="",H="",qa=!1,oa=null,m=null;const Jt=o=>({tokenId:o,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",origem:ya[0],origemCustom:"",profissao:Ma[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let C=null;const _=(o,s)=>o==="Personalizada…"?s.trim():o,Ja=o=>["ancestralidade","origem","profissao"].every(s=>_(o[s],o[`${s}Custom`])!=="");function Xa(o,s){return[...o.values()].filter(a=>a.layer==="CHARACTER").filter(a=>{var e;return ra(a,la(a),s,((e=D(a))==null?void 0:e.tipo)??null)}).sort((a,e)=>(a.name||"").localeCompare(e.name||"","pt-BR"))}function Xt(o,s){var e;const a=o.type==="IMAGE"?(e=o.image)==null?void 0:e.url:void 0;return a?`<img class="ficha-token" src="${f(a)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${f(s.slice(0,1).toUpperCase())}</span>`}function na(o,s,a,e,r){return`<label class="ficha-rotulo">${s}</label>
  <select class="ficha-campo" data-identidade="${o}">
    ${[...a,"Personalizada…"].map(l=>`<option ${l===e?"selected":""}>${f(l)}</option>`).join("")}
  </select>
  ${e==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${o}"
        maxlength="${j}"
        placeholder="Escreva a sua opção" value="${f(r)}" />`:""}`}function Qt(o,s){(!m||m.tokenId!==o.id)&&(m=Jt(o.id));const a=m;s.papel!=="GM"&&(a.tipo!=="jogador"||a.nivel!==1)&&(a.tipo="jogador",a.nivel=1,a.passo=Math.min(a.passo,4));const e=a.tipo==="ameaca"&&a.nivel>1?5:4,r=`<div class="criacao-passos">${Array.from({length:e},(A,E)=>`<i class="${E<a.passo?"on":""}"></i>`).join("")}</div>`;let l="";if(a.passo===1)l=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${f(o.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      ${s.papel==="GM"?`<button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>`:""}
    </div>
    ${s.papel!=="GM"?'<p class="ficha-dica">Ameaças são criadas pelo mestre.</p>':""}
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(A=>`<button data-criacao-categoria="${A}"
        class="${a.categoria===A?"sel":""}">${aa[A]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)l=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${na("ancestralidade","Ancestralidade",Fa,a.ancestralidade,a.ancestralidadeCustom)}
    ${na("origem","Origem",ya,a.origem,a.origemCustom)}
    ${na("profissao","Profissão",Ma,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${ka.map((A,E)=>`<option value="${E}" ${a.kit===E?"selected":""}>${f(A.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const A=_(a.ancestralidade,a.ancestralidadeCustom),E=rt[A],p=2-ba(a.atributos);l=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${E?`; ${E} é o restrito de ${f(A)} e não recebe o ponto de ancestralidade`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${p}</strong></p>
    <div class="ficha-atributos">${U.map(v=>`
      <div class="ficha-atributo"><span>${v}${v===E?" · restrito":""}</span>
      <b>${a.atributos[v]>0?"+":""}${a.atributos[v]}</b>
      <small>CD ${Va(a.atributos[v])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${v}" ${ct(a.atributos,v)?"":"disabled"}>−</button>
        <button data-atributo-mais="${v}" ${lt(a.atributos,v,A)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&e===5){const E=La(a)-a.pontosPv-a.pontosPm,p=Ra(a.nivel),v=ba(a.atributosPares);l=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${aa[a.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${E} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${E<=0?"disabled":""}>PV + (${a.pontosPv})</button>
        <button data-evolucao-pm ${E<=0?"disabled":""}>PM + (${a.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
        <button data-evolucao-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${p-v} restantes</span></div>
      <div class="escolha-4">${U.map(q=>{const y=a.atributos[q]+a.atributosPares[q];return`<button data-evolucao-atributo="${q}"
          ${v>=p||y>=4?"disabled":""}>${q} + (${y>0?"+":""}${y})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const A=Ya(a),E=wa(A,Qa(a),null);l=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${aa[a.categoria]}`}
    · ${f(A.ancestralidade)} · ${f(A.origem)} · ${f(A.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${E.pvMax}</b></div>
      <div>PM<b>${E.pmMax}</b></div><div>PA<b>${E.paMax}</b></div>
      <div>PAr<b>${E.parMax}</b></div>
    </div>
    <p class="ficha-dica">${dt(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${f(ka[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const c=Ja(a),d=ut(a.atributos,_(a.ancestralidade,a.ancestralidadeCustom)),x=e<5||a.pontosPv+a.pontosPm===La(a)&&ba(a.atributosPares)===Ra(a.nivel),P=a.passo===1?!0:a.passo===2?c:a.passo===3?d:x;return`${r}${l}
  ${T?`<div class="mensagem">${f(T)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<e?`<button class="controle principal" data-criacao-avancar ${P?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${P?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Qa(o){return{pv:o.atributosPares.FOR+o.atributosPares.DES,pm:o.atributosPares.INT+o.atributosPares.VON}}function Ya(o){const s={...o.atributos};for(const a of U)s[a]+=o.atributosPares[a];return{tipo:o.tipo,categoria:o.tipo==="ameaca"?o.categoria:null,nivel:o.tipo==="jogador"?1:o.nivel,ancestralidade:_(o.ancestralidade,o.ancestralidadeCustom),origem:_(o.origem,o.origemCustom),profissao:_(o.profissao,o.profissaoCustom),atributos:s,pontosPv:o.pontosPv,pontosPm:o.pontosPm,kit:o.tipo==="jogador"?o.kit:null}}function Yt(o,s,a){const e=a?"":"disabled",r=(c,d,x,P)=>`
    <span class="mini-recurso" title="${P} ${d}/${x}">
      <span class="mini-rotulo">${P}</span>
      <button class="mini-passo" data-ficha-passo="${o}:${c}:-1" ${e}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${c}"
        style="width:${Math.round(Pt(d,x)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${o}:${c}"
          value="${d}/${x}" ${e} autocomplete="off" spellcheck="false"
          aria-label="${P} ${d} de ${x}" /></span>
      <button class="mini-passo" data-ficha-passo="${o}:${c}:1" ${e}>+</button>
    </span>`,l=(c,d,x,P)=>`<span class="mini-pips" title="${P} ${d}/${x}">
      <span class="mini-rotulo">${P}</span>${x===0?`<span class="ficha-dica">sem ${P}</span>`:Array.from({length:Math.min(x,6)},(A,E)=>`<button class="mini-pip ${c} ${E<d?"aceso":""}"
            data-ficha-pip="${o}:${c}:${E}" ${e}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${r("pv",s.pv,s.pvMax,"PV")}${r("pm",s.pm,s.pmMax,"PM")}
    <span class="linha-pips">${l("pa",s.pa,s.paMax,"PA")}${l("par",s.par,s.parMax,"PAr")}</span>
  </div>`}function Kt(o,s){const a=zt(o);return a.some(e=>e.tipo==="macro")?`<div class="talento-texto-macros">${a.map(e=>e.tipo==="texto"?f(e.texto):`<button class="macro-chip macro-${e.macro.tipo}"
          data-macro-executar="${s}:${e.indice}"
          title="Executar macro">${f(Gt(e.macro))}</button>`).join("")}</div>`:""}function Wt(o,s){const a=s?"":"disabled",e=o.talentos.length>=xa;return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${s&&!e?"":"disabled"}
      title="${e?`Limite de ${xa} talentos`:"Acrescentar talento"}"
      aria-label="Acrescentar talento">+</button></div>`+o.talentos.map((r,l)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${r.id}" value="${f(r.nome)}"
        maxlength="${j}"
        placeholder="Nome do talento" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${r.id}"
          ${r.nome.trim()||r.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${r.id}" ${l===0||!s?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${r.id}" ${l===o.talentos.length-1||!s?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${r.id}" ${a} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${r.id}"
      maxlength="${ta}"
      placeholder="Texto editável do talento" ${a}>${f(r.texto)}</textarea>
    ${Kt(r.texto,r.id)}
    <div class="macro-menu">
      <button class="macro-mais" data-macro-menu="${l}" ${a}>+ Macro</button>
      <span class="macro-opcoes" data-macro-opcoes="${l}" hidden>
        <select data-macro-pm-qtd="${l}" aria-label="Quantidade de PM">
          ${[1,2,3,4,5].map(c=>`<option value="${c}">${c} PM</option>`).join("")}
        </select>
        <button data-macro-inserir="${r.id}:${l}:pm" ${a}>Gastar PM</button>
        <select data-macro-atributo="${l}" aria-label="Atributo do teste">
          ${U.map(c=>`<option value="${c}">${c}</option>`).join("")}
        </select>
        <button data-macro-inserir="${r.id}:${l}:teste" ${a}>🎯 Teste</button>
        <select data-macro-dado="${l}" aria-label="Dado do dano/comum">
          ${Ua.map(c=>`<option value="${c}" ${c===8?"selected":""}>d${c}</option>`).join("")}
        </select>
        <select data-macro-modo="${l}" aria-label="Dano em alvo ou área">
          <option value="alvo">Alvo</option><option value="area">Área</option>
        </select>
        <select data-macro-ligacao="${l}" aria-label="Ligação do dano ao teste">
          <option value="">sem ligação</option>
          <option value="falha">se falhar</option>
          <option value="falha-critica">se falha crítica</option>
        </select>
        <button data-macro-inserir="${r.id}:${l}:dano" ${a}>💥 Dano</button>
        <button data-macro-inserir="${r.id}:${l}:comum" ${a}>🎲 Comum</button>
      </span>
    </div>
  </div>`).join("")}function Zt(o,s){const a=s?"":"disabled",e=o.equipamentos.length>=Pa;return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${s&&!e?"":"disabled"}
      title="${e?`Limite de ${Pa} equipamentos`:"Acrescentar equipamento"}"
      aria-label="Acrescentar equipamento">+</button></div>`+o.equipamentos.map(r=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${r.id}" value="${f(r.nome)}"
      maxlength="${j}" ${a} />
    <button class="iconbtn" data-equip-excluir="${r.id}" ${a} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${r.id}"
    maxlength="${ta}"
    placeholder="Descrição do equipamento" ${a}>${f(r.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+$t.map(({categoria:r,condicao:l})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${r}</b><small>${l}</small></div>
    <select data-riqueza="${r}" ${a}>${ft.map(c=>`<option ${o.riquezas[r]===c?"selected":""}>${c}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${r}"
      ${s&&o.riquezas[r]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${r} (${o.riquezas[r]}) no popup"
      aria-label="Rolar Riqueza ${r}">🎲</button></div>`).join("")}function ao(o,s){const a=s?"":"disabled",e=o.notas.length>=Aa;return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${s&&!e?"":"disabled"}
      title="${e?`Limite de ${Aa} notas`:"Acrescentar nota"}"
      aria-label="Acrescentar nota">+</button></div>`+(o.notas.length?o.notas.map((r,l)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${r.id}" value="${f(r.titulo)}"
        maxlength="${j}"
        placeholder="Título da nota" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${r.id}" ${l===0||!s?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${r.id}" ${l===o.notas.length-1||!s?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${r.id}" ${a} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${r.id}"
      maxlength="${ta}"
      placeholder="Texto da nota" ${a}>${f(r.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function to(o,s){(!C||C.tokenId!==o.id)&&(C={tokenId:o.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=C,e=s.nivel+1,r=pt(s),l=2-a.pontosPv-a.pontosPm,c=l===0&&(!r||a.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${e}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${s.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${l} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${l<=0?"disabled":""}>PV + (${a.pontosPv})</button>
      <button data-subida-pm ${l<=0?"disabled":""}>PM + (${a.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${r?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${U.map(d=>`<button data-subida-atributo="${d}" class="${a.atributo===d?"sel":""}"
        ${s.atributos[d]>=4?"disabled":""}>${d} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      maxlength="${j}"
      value="${f(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      maxlength="${ta}"
      placeholder="Texto editável">${f(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${c?"":"disabled"}>Aplicar N ${e}</button></div>
  </div>`}function oo(o,s,a,e=[]){const r=J("ficha"),l=document.activeElement;if(!qa&&l&&r.contains(l)&&["INPUT","TEXTAREA","SELECT"].includes(l.tagName))return;qa=!1;const c=Xa(o,s);k=it(k,a,c.map(p=>p.id));const d=k?o.get(k):void 0,x=c.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${c.map(p=>`<option value="${p.id}"
        ${p.id===k?"selected":""}>${f(p.name||"Token")}</option>`).join("")}
    </select>`:"";let P;if(!d)P=`<p class="vazio grande">Nenhum token acessível na cena.
      ${s.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const p=D(d);if(!p)P=Qt(d,s);else{const v=ca(d)??{...ht},q=ra(d,v.donoId,s,p.tipo),y=K==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${p.exaustao}</span>${p.vantagem?`<span class="chip chip-vantagem">⭐ Vantagem${q?' <button data-vantagem-remover aria-label="Remover vantagem">×</button>':""}</span>`:""}${p.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem${q?' <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>':""}</span>`:""}</div></div>
          ${Wt(p,q)}`:K==="personagem"?(s.papel==="GM"&&p.tipo==="ameaca"?'<p class="ficha-dica">Ameaça: só o mestre acessa (sem dono).</p>':s.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${v.donoId?"":"selected"}>Mestre</option>
            ${e.filter(h=>h.role!=="GM").map(h=>`<option value="${h.id}" ${v.donoId===h.id?"selected":""}>${f(h.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(h=>{const L=h==="ancestralidade"?Fa:h==="origem"?ya:Ma,z=p[h],X=ia===h||!L.includes(z),Q=h==="ancestralidade"?"Ancestralidade":h==="origem"?"Origem":"Profissão";return na(`ficha-${h}`,Q,L,X?"Personalizada…":z,X?z:"")+`<textarea class="ficha-campo rp" data-rp="${h}"
              maxlength="${ta}"
              placeholder="RP — como ${Q.toLowerCase()} aparece no personagem"
              ${q?"":"disabled"}>${f(p.rp[h])}</textarea>`}).join(""):K==="itens"?Zt(p,q):ao(p,q);P=`
      <div class="ficha-cabecalho">
        ${Xt(d,d.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${f(d.name||"")}"
            maxlength="${j}"
            ${q?"":"disabled"} aria-label="Nome" />
          <span class="sub">${f(p.ancestralidade)} · ${f(p.origem)} · ${f(p.profissao)}</span>
          <span class="sub">${p.tipo==="jogador"?"Jogador":`Ameaça · ${aa[p.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${p.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${q?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${p.xp}/10</span>
            <button data-xp-mais ${q?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${Yt(d.id,v,q)}
      <div class="ficha-atributos">${U.map(h=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${h}" ${q?"":"disabled"}
          title="Rolar ${h} (abre o popup de rolagem, padrão ${Tt})"
          aria-label="Rolar ${h} ${p.atributos[h]>0?"+":""}${p.atributos[h]} ">
        <span>${h} 🎲</span>
        <b>${p.atributos[h]>0?"+":""}${p.atributos[h]}</b>
        <small>CD ${Va(p.atributos[h])}</small></button>`).join("")}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${p.exaustao>0?`−${p.exaustao} degrau${p.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${q?"":"disabled"}>−</button>
          <b>${p.exaustao}</b>
          <button data-exaustao-mais ${q?"":"disabled"}>+</button>
        </span></div>
      ${nt(p)&&q?to(d,p):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([h,L])=>`<button data-subguia="${h}" class="${K===h?"on":""}">${L}</button>`).join("")}
      </div>
      ${y}`}}const A=`<div class="ficha">${x}${P}
    ${T&&d&&D(d)?`<div class="mensagem">${f(T)}</div>`:""}</div>`;if(A===B)return;B=A;const E=r.scrollTop;r.innerHTML=A,r.scrollTop=E,eo(o,s)}function g(o=!1){B="",o&&(qa=!0),R()}function eo(o,s){var y,h,L,z,X,Q,Na;const a=J("ficha"),e=(t,i)=>a.querySelectorAll(t).forEach(n=>n.addEventListener("click",()=>i(n))),r=k?o.get(k):void 0;if((y=a.querySelector("#ficha-token"))==null||y.addEventListener("change",t=>{k=t.target.value,m=null,C=null,T="",g(!0)}),!r)return;const l=r.id,c=r,d=async(t,i="Só o dono do token ou o mestre edita esta ficha.")=>{const n=await $a(l,(u,b)=>u?t(u,b):null,s).catch(()=>({ok:!1,truncou:!1}));T=n.ok?n.truncou?"Texto longo demais: foi truncado no limite da ficha.":"":i,g()},x=async t=>{T=await Mt(l,t,s).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",g()};e("[data-criacao-tipo]",t=>{m&&(m.tipo=t.dataset.criacaoTipo,m.tipo==="jogador"&&(m.nivel=1),g())}),e("[data-criacao-categoria]",t=>{m&&(m.categoria=t.dataset.criacaoCategoria),g()}),(h=a.querySelector("#criacao-nivel"))==null||h.addEventListener("change",t=>{m&&(m.nivel=Math.max(1,Math.min(12,Math.round(Number(t.target.value))||1))),g()}),a.querySelectorAll("[data-identidade]").forEach(t=>t.addEventListener("change",()=>{const i=t.dataset.identidade;if(i.startsWith("ficha-")){const n=i.slice(6);t.value!=="Personalizada…"?(ia=null,d(u=>({ficha:{...u,[n]:t.value}}))):(ia=n,oa=i,g(!0));return}m&&(m[i]=t.value,t.value==="Personalizada…"&&(oa=i),g(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(t=>{oa===t.dataset.identidadeCustom&&(oa=null,t.focus(),t.select()),t.addEventListener("input",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")||!m)return;m[`${i}Custom`]=t.value;const n=a.querySelector("[data-criacao-avancar]");n&&(n.disabled=!Ja(m))}),t.addEventListener("change",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")){const n=i.slice(6);t.value.trim()&&(ia=null,d(u=>({ficha:{...u,[n]:t.value.trim()}})));return}m&&(m[`${i}Custom`]=t.value)})}),(L=a.querySelector("#criacao-kit"))==null||L.addEventListener("change",t=>{m&&(m.kit=Number(t.target.value))}),e("[data-atributo-mais]",t=>{m&&(m.atributos[t.dataset.atributoMais]+=1),g()}),e("[data-atributo-menos]",t=>{m&&(m.atributos[t.dataset.atributoMenos]-=1),g()}),e("[data-evolucao-pv]",()=>{m&&(m.pontosPv+=1),g()}),e("[data-evolucao-pm]",()=>{m&&(m.pontosPm+=1),g()}),e("[data-evolucao-pv-menos]",()=>{m&&(m.pontosPv-=1),g()}),e("[data-evolucao-pm-menos]",()=>{m&&(m.pontosPm-=1),g()}),e("[data-evolucao-atributo]",t=>{m&&(m.atributosPares[t.dataset.evolucaoAtributo]+=1),g()}),e("[data-evolucao-refazer]",()=>{m&&(m.pontosPv=0,m.pontosPm=0,m.atributosPares={FOR:0,DES:0,INT:0,VON:0}),g()}),e("[data-criacao-voltar]",()=>{m&&(m.passo-=1),g()}),e("[data-criacao-avancar]",()=>{m&&(m.passo+=1),T="",g()}),e("[data-criacao-criar]",async()=>{if(!m)return;const t=m,i=Ya(t);if(!mt(i,s.papel)){T="Só o mestre cria Ameaça ou ficha acima do N1.",g();return}let n=!1;const u=await $a(l,(b,$)=>{if(b)return null;n=i.tipo==="ameaca"&&!!$.donoId;const M=i.tipo==="ameaca"?null:$.donoId??(s.papel==="PLAYER"?s.id:null);return{ficha:bt(i),recursos:wa(i,Qa(t),M)}},s).catch(()=>({ok:!1,truncou:!1}));T=u.ok?n?"Ameaça criada sem dono: só o mestre acessa a ficha dela.":"":"Não deu para criar: a ficha já existe ou sem permissão.",u.ok&&(m=null),g()}),e("[data-subguia]",t=>{K=t.dataset.subguia,g()}),(z=a.querySelector("#ficha-dono"))==null||z.addEventListener("change",t=>{const i=t.target.value||null;d((n,u)=>({ficha:n,recursos:{...u,donoId:i}}))}),(X=a.querySelector("#ficha-nome"))==null||X.addEventListener("change",t=>{const i=t.target.value;d(n=>({ficha:n,nome:i}))}),e("[data-xp-mais]",()=>d(t=>({ficha:{...t,xp:t.xp+1}}))),e("[data-xp-menos]",()=>d(t=>({ficha:{...t,xp:Math.max(0,t.xp-1)}}))),e("[data-exaustao-mais]",()=>d(t=>({ficha:{...t,exaustao:t.exaustao+1}}))),e("[data-exaustao-menos]",()=>d(t=>({ficha:{...t,exaustao:Math.max(0,t.exaustao-1)}}))),e("[data-ficha-passo]",t=>{const[,i,n]=t.dataset.fichaPasso.split(":");x(u=>At(u,i,Number(n)))}),e("[data-ficha-pip]",t=>{const[,i,n]=t.dataset.fichaPip.split(":");x(u=>Et(u,i,Number(n)))}),a.querySelectorAll("[data-ficha-valor]").forEach(t=>{let i=!1;const n=()=>{if(i)return;i=!0;const[,u]=t.dataset.fichaValor.split(":"),b=t.value;t.blur(),x($=>qt($,u,b)??$)};t.addEventListener("keydown",u=>{u.key==="Enter"&&(u.preventDefault(),n()),u.key==="Escape"&&(i=!0,t.blur(),g())}),t.addEventListener("blur",n)}),e("[data-talento-mostrar]",async t=>{var F,I;const i=t.dataset.talentoMostrar,u=(await _a()).get(l),b=D(u),$=b==null?void 0:b.talentos.find(Ka=>Ka.id===i);if(!u||!b||!$)return;if(!ra(u,la(u),s,b.tipo)){T="Você não acessa esta ficha.",g();return}const M=(F=a.querySelector(`[data-talento-nome="${i}"]`))==null?void 0:F.value,G=(I=a.querySelector(`[data-talento-texto="${i}"]`))==null?void 0:I.value,Y=(M??$.nome).trim(),V=G??$.texto,ma=Y||"Talento";await S.broadcast.sendMessage(Z,{tipo:"talento-balao",tokenId:l,titulo:ma,texto:V,registrarLog:!0},{destination:"LOCAL"}).catch(()=>{})});const P=t=>d(i=>({ficha:{...i,talentos:t([...i.talentos])}}));e("[data-talento-mais]",()=>P(t=>t.length>=xa?t:[...t,{id:va("talento"),nome:"",texto:""}])),e("[data-talento-excluir]",t=>P(i=>i.filter(n=>n.id!==t.dataset.talentoExcluir)));const A=(t,i)=>P(n=>{const u=n.findIndex($=>$.id===t),b=u+i;return u<0||b<0||b>=n.length||([n[b],n[u]]=[n[u],n[b]]),n});e("[data-talento-cima]",t=>A(t.dataset.talentoCima,-1)),e("[data-talento-baixo]",t=>A(t.dataset.talentoBaixo,1)),e("[data-vantagem-remover]",()=>d(t=>({ficha:{...t,vantagem:!1}}))),e("[data-desvantagem-remover]",()=>d(t=>({ficha:{...t,desvantagem:!1}}))),e("[data-macro-menu]",t=>{const i=a.querySelector(`[data-macro-opcoes="${t.dataset.macroMenu}"]`);i&&(i.hidden=!i.hidden)}),e("[data-macro-inserir]",t=>{const[i,n,u]=t.dataset.macroInserir.split(":"),b=Number(n),$=a.querySelector(`[data-talento-texto="${i}"]`);if(!$)return;const M=F=>{var I;return((I=a.querySelector(F))==null?void 0:I.value)??""},G=u==="pm"?{tipo:"pm",quantidade:Number(M(`[data-macro-pm-qtd="${b}"]`))||1}:u==="teste"?{tipo:"teste",atributo:M(`[data-macro-atributo="${b}"]`)||"FOR"}:u==="dano"?{tipo:"dano",faces:Number(M(`[data-macro-dado="${b}"]`))||8,dados:1,area:M(`[data-macro-modo="${b}"]`)==="area",ligacao:M(`[data-macro-ligacao="${b}"]`)||void 0}:{tipo:"comum",faces:Number(M(`[data-macro-dado="${b}"]`))||8,dados:1},Y=Vt(G),V=$.selectionStart??$.value.length,ma=$.selectionEnd??V;$.value=$.value.slice(0,V)+Y+$.value.slice(ma),$.focus(),$.setSelectionRange(V+Y.length,V+Y.length),P(F=>F.map(I=>I.id===i?{...I,texto:$.value}:I))}),e("[data-macro-executar]",async t=>{var M,G;t.disabled=!0;const[i,n]=t.dataset.macroExecutar.split(":"),u=((M=a.querySelector(`[data-talento-texto="${i}"]`))==null?void 0:M.value)??"",b=Ft(u),$=b[Number(n)];$&&await S.broadcast.sendMessage(Z,{tipo:"macro-executar",tokenId:l,macro:$,indice:Number(n),macros:b,talentoNome:((G=a.querySelector(`[data-talento-nome="${i}"]`))==null?void 0:G.value)??""},{destination:"LOCAL"}).catch(()=>{})});const E=t=>{var b,$;const i=a.querySelector(`[data-talento-mostrar="${t}"]`);if(!i)return;const n=((b=a.querySelector(`[data-talento-nome="${t}"]`))==null?void 0:b.value)??"",u=(($=a.querySelector(`[data-talento-texto="${t}"]`))==null?void 0:$.value)??"";i.disabled=!(n.trim()||u.trim())};a.querySelectorAll("[data-talento-nome]").forEach(t=>{t.addEventListener("input",()=>E(t.dataset.talentoNome)),t.addEventListener("change",()=>P(i=>i.map(n=>n.id===t.dataset.talentoNome?{...n,nome:t.value}:n)))}),a.querySelectorAll("[data-talento-texto]").forEach(t=>{t.addEventListener("input",()=>E(t.dataset.talentoTexto)),t.addEventListener("change",()=>P(i=>i.map(n=>n.id===t.dataset.talentoTexto?{...n,texto:t.value}:n)))}),a.querySelectorAll("[data-rp]").forEach(t=>t.addEventListener("change",()=>d(i=>({ficha:{...i,rp:{...i.rp,[t.dataset.rp]:t.value}}})))),e("[data-equip-mais]",()=>d(t=>({ficha:{...t,equipamentos:t.equipamentos.length>=Pa?t.equipamentos:[...t.equipamentos,{id:va("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),e("[data-equip-excluir]",t=>d(i=>({ficha:{...i,equipamentos:i.equipamentos.filter(n=>n.id!==t.dataset.equipExcluir)}}))),a.querySelectorAll("[data-equip-nome]").forEach(t=>t.addEventListener("change",()=>d(i=>({ficha:{...i,equipamentos:i.equipamentos.map(n=>n.id===t.dataset.equipNome?{...n,nome:t.value}:n)}})))),a.querySelectorAll("[data-equip-descricao]").forEach(t=>t.addEventListener("change",()=>d(i=>({ficha:{...i,equipamentos:i.equipamentos.map(n=>n.id===t.dataset.equipDescricao?{...n,descricao:t.value}:n)}})))),a.querySelectorAll("[data-riqueza]").forEach(t=>t.addEventListener("change",()=>{d(i=>({ficha:{...i,riquezas:{...i.riquezas,[Number(t.dataset.riqueza)]:t.value}}})).then(()=>g(!0))}));const p=t=>d(i=>({ficha:{...i,notas:t([...i.notas])}}));e("[data-nota-mais]",()=>p(t=>t.length>=Aa?t:[...t,{id:va("nota"),titulo:"",texto:""}])),e("[data-nota-excluir]",t=>p(i=>i.filter(n=>n.id!==t.dataset.notaExcluir)));const v=(t,i)=>p(n=>{const u=n.findIndex($=>$.id===t),b=u+i;return u<0||b<0||b>=n.length||([n[b],n[u]]=[n[u],n[b]]),n});e("[data-nota-cima]",t=>v(t.dataset.notaCima,-1)),e("[data-nota-baixo]",t=>v(t.dataset.notaBaixo,1)),a.querySelectorAll("[data-nota-titulo]").forEach(t=>t.addEventListener("change",()=>p(i=>i.map(n=>n.id===t.dataset.notaTitulo?{...n,titulo:t.value}:n)))),a.querySelectorAll("[data-nota-texto]").forEach(t=>t.addEventListener("change",()=>p(i=>i.map(n=>n.id===t.dataset.notaTexto?{...n,texto:t.value}:n))));const q=(t,i={})=>{var u,b;const n=D(c);if(n){if(!ra(c,la(c),s,n.tipo)){T="Você não acessa esta ficha.",g(!0);return}Ba(),S.broadcast.sendMessage(Z,{tipo:"abrir-popup-rolagem",tokenId:l,nome:c.name||"Token",atributo:t,atributos:n.atributos,tipoRolagem:i.tipoRolagem??"teste",dadoRiqueza:i.dadoRiqueza??0,categoriaRiqueza:i.categoriaRiqueza??"",riquezas:Object.entries(n.riquezas).filter(([,$])=>$!=="—").map(([$,M])=>`${$}:${M.slice(1)}`).join(","),pa:((u=ca(c))==null?void 0:u.pa)??0,par:((b=ca(c))==null?void 0:b.par)??0,soMestre:!c.visible||n.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};e("[data-atributo-rolar]",t=>q(t.dataset.atributoRolar)),e("[data-riqueza-rolar]",t=>{const i=Number(t.dataset.riquezaRolar),n=D(c),u=n==null?void 0:n.riquezas[i];q(null,{tipoRolagem:"riqueza",dadoRiqueza:u&&u!=="—"?Number(u.slice(1)):0,categoriaRiqueza:String(i)})}),e("[data-subida-pv]",()=>{C&&(C.pontosPv+=1),g()}),e("[data-subida-pm]",()=>{C&&(C.pontosPm+=1),g()}),e("[data-subida-pv-menos]",()=>{C&&(C.pontosPv-=1),g()}),e("[data-subida-pm-menos]",()=>{C&&(C.pontosPm-=1),g()}),e("[data-subida-atributo]",t=>{C&&(C.atributo=t.dataset.subidaAtributo),g()}),(Q=a.querySelector("#subida-talento-nome"))==null||Q.addEventListener("input",t=>{C&&(C.talentoNome=t.target.value)}),(Na=a.querySelector("#subida-talento-texto"))==null||Na.addEventListener("input",t=>{C&&(C.talentoTexto=t.target.value)}),e("[data-subida-depois]",()=>{C=null,g()}),e("[data-subida-aplicar]",async()=>{var n,u;if(!C)return;const t=C;t.talentoNome=((n=a.querySelector("#subida-talento-nome"))==null?void 0:n.value)??"",t.talentoTexto=((u=a.querySelector("#subida-talento-texto"))==null?void 0:u.value)??"";const i=await $a(l,(b,$)=>b?vt(b,$,t):null,s).catch(()=>({ok:!1,truncou:!1}));T=i.ok?"":"Subida recusada: confira pontos e atributo.",i.ok&&(C=null),g()})}function so(o,s,a,e){var p;const r=J("bastidores"),l=Xa(o,s),c=new Map(e.map(v=>[v.id,v.name])),d=l.filter(v=>(v.name||"").toLowerCase().includes(fa.trim().toLowerCase())).map(v=>{const q=D(v),y=ca(v),h=gt(a,v.id),L=la(v);return`<button class="bastidor-linha" data-bastidor-token="${v.id}">
        ${_t(v,v.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${f(v.name||"Token")}</span>
          <span class="sub">${q?`${q.tipo==="jogador"?"Jogador":`Ameaça · ${aa[q.categoria??"comum"]}`} · N ${q.nivel}`:"Sem ficha — clique para criar"}
          ${h?` · ${xt(h.grupo)}`:""}
          ${L?` · dono: ${f(c.get(L)??"jogador")}`:" · dono: mestre"}
          ${v.visible?"":" · oculto"}</span>
          ${y?`<span class="sub">PV ${y.pv}/${y.pvMax} · PM ${y.pm}/${y.pmMax} · PA ${y.pa}/${y.paMax} · PAr ${y.par}/${y.parMax}</span>`:""}
        </span>
      </button>`}).join(""),x=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      maxlength="${j}"
      value="${f(fa)}" autocomplete="off" />
    <p class="ficha-dica">${s.papel==="GM"?`${l.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${d||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(x===H)return;H=x;const P=document.activeElement,A=r.querySelector("#lista-bastidores");if(P&&r.contains(P)&&P.id==="busca-bastidores"&&A){A.innerHTML=d||'<p class="vazio grande">Nenhum token acessível.</p>',za(r);return}const E=r.scrollTop;r.innerHTML=x,r.scrollTop=E,(p=r.querySelector("#busca-bastidores"))==null||p.addEventListener("input",v=>{fa=v.target.value,H="",R()}),za(r)}function za(o){o.querySelectorAll("[data-bastidor-token]").forEach(s=>s.addEventListener("click",()=>{k=s.dataset.bastidorToken,m=null,C=null,T="",N="ficha",Sa(),ua=0,g()}))}function Ca(){var l;const o=J("dados"),s=Ia(O)===0,e=`<div class="guia-dados">
    <span class="seletor-dados">${Ua.map(c=>{const d=O[c]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${c}"
          data-dado-guia="${c}"
          style="background:${St[c]}"
          
          title="d${c}: clique adiciona, clique direito tira"
          aria-label="Adicionar um d${c} ao conjunto">${c}</button>
        ${d>0?`<span class="seletor-selo">${d}</span>
        <button class="seletor-tirar" data-dado-guia-tirar="${c}"
          
          aria-label="Tirar um d${c} do conjunto">−</button>`:""}
      </span>`}).join("")}</span>
    <span class="seletor-dica">clique adiciona · clique direito tira</span>
    <span class="dados-modificador">
      <button class="iconbtn" data-modificador="-1"
        
        aria-label="Diminuir o modificador">−</button>
      <span>modificador <strong>${w>0?"+":""}${w}</strong></span>
      <button class="iconbtn" data-modificador="1"
        
        aria-label="Aumentar o modificador">+</button>
    </span>
    <span class="seletor-previa">Conjunto:
      <strong>${Nt(O,w)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${s?"disabled":""}>🎲 Rolar</button>
  </div>`;if(e===pa)return;pa=e,o.innerHTML=e;const r=(c,d)=>{O=Rt(O,c,d),Ca(),Ea()};o.querySelectorAll("[data-dado-guia]").forEach(c=>{const d=Number(c.dataset.dadoGuia);c.addEventListener("click",()=>r(d,1)),c.addEventListener("contextmenu",x=>{x.preventDefault(),r(d,-1)})}),o.querySelectorAll("[data-dado-guia-tirar]").forEach(c=>c.addEventListener("click",()=>r(Number(c.dataset.dadoGuiaTirar),-1))),o.querySelectorAll("[data-modificador]").forEach(c=>c.addEventListener("click",()=>{w=kt(w,Number(c.dataset.modificador)),Ca(),Ea()})),(l=o.querySelector("[data-dados-rolar]"))==null||l.addEventListener("click",()=>{Ia(O)!==0&&S.broadcast.sendMessage(Z,{tipo:"abrir-popup-rolagem",tokenId:"",nome:Ba(),atributo:null,atributos:{},tipoRolagem:"comum",selecao:Object.entries(O).filter(([,c])=>c>0).map(([c,d])=>`${c}:${d}`).join(","),modificador:w,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})})}async function io(){const o=++ja,s=[B,H,pa],[a,e,r,l,c]=await Promise.all([Ct(),_a(),Bt(),S.player.getSelection(),Ut()]);if(o!==ja)return;const d=c.find(P=>P.id===r.id);d!=null&&d.name&&(ea=d.name),N==="ficha"&&oo(e,r,l,c),N==="bastidores"&&so(e,r,a,c),N==="dados"&&Ca(),(s[0]!==B||s[1]!==H||s[2]!==pa||N!==Da)&&(Da=N,Ea())}let ha=0,ga=null;async function no(){var o,s;if(!(Ha(!1,(o=document.activeElement)==null?void 0:o.tagName)&&((s=document.activeElement)!=null&&s.classList.contains("mini-valor"))))try{await Promise.race([jt("desenhos-painel",io),new Promise((a,e)=>setTimeout(()=>e(new Error("leitura demorou")),3e3))]),ha=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),ha<10&&ga===null&&(ha+=1,ga=setTimeout(()=>{ga=null,R()},600))}}const ro=et(no,50);function R(o=!0){var s,a;Ha(!1,(s=document.activeElement)==null?void 0:s.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))||ro(o)}let Ga=!1;S.onReady(()=>{if(Ga)return;Ga=!0,It();let o="";S.scene.onMetadataChange(r=>{const l=at(r,Wa,{incluirHistorico:!1});l!==o&&(o=l,R(!1))});let s="";S.scene.items.onChange(r=>{Ot("eventos-itens");const l=Dt("impressao-itens",()=>Oa.impressao(r,Za,{tokenFichaId:N==="ficha"?k:null}));l!==s&&(s=l,R(!1))});let a="";S.player.onChange(r=>{W={id:r.id,papel:r.role};const l=tt(r);l!==a&&(a=l,R(!1))});let e="";S.party.onChange(r=>{sa=r.map(c=>({id:c.id,name:c.name,role:c.role}));const l=ot(r);l!==e&&(e=l,R(!1))}),S.scene.onReadyChange(r=>{r&&(Oa.limpar(),m=null,C=null,T="",B="",H="",R())}),R()});
