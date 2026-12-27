import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as N,c as nt,b as rt,d as ta}from"./constantes-B3PbFAq7.js";import{h as lt,j as ct,k as dt,l as ut,c as pt,o as mt,p as ma,M as U,R as oa,A as H,q as Ja,r as bt,s as vt,u as Xa,O as ka,P as Na,K as Oa,v as ga,w as ft,x as $t,y as ja,z as Ga,B as Qa,C as ht,D as Ya,E as Ma,F as ia,G as gt,H as xt,I as Pt,J as At,b as xa,L as Ca,N as ya,Q as Et,S as qt,T as Mt}from"./reconciliacao-BLkdLZGj.js";import{_ as Ka,P as Ct,b as yt,G as Tt,r as St,v as Rt,a1 as kt,a2 as Nt,a0 as It}from"./iniciativa-C4WU4NNr.js";import{m as Lt}from"./menu-rolagem-IQ2_A96p.js";import{l as Dt,t as Wa,q as zt,f as G,r as sa,d as ba,b as Za,e as Pa}from"./combate-DlUXDeTF.js";import{C as Ot,c as Fa,d as at,e as jt,p as Gt,f as Ft,s as Vt,h as wt}from"./rolador-CwivTJaM.js";import{e as Ht,c as _t,m as Ut,a as Bt}from"./contadores-CSMbTEHT.js";import{i as Jt,r as Xt,t as Qt,h as Yt}from"./macros-Cm6QLfAI.js";import{e as Kt}from"./texto-sentFWZL.js";const Ia=document.getElementById("app"),Va=pt();document.body.classList.add("painel-plugin");const va=new URLSearchParams(location.search);let k=["ficha","bastidores","dados"].includes(va.get("guia"))?va.get("guia"):"ficha",D=va.get("token")||null;const Wt=va.get("instancia")||"";Ia.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const Y=o=>document.getElementById(`guia-${o}`);function La(){Ia.querySelectorAll("[data-guia]").forEach(o=>{const s=o.dataset.guia===k;o.classList.toggle("ativa",s),o.setAttribute("aria-selected",String(s))}),["ficha","bastidores","dados"].forEach(o=>{Y(o).hidden=o!==k})}Ia.querySelectorAll("[data-guia]").forEach(o=>o.addEventListener("click",()=>{k!==o.dataset.guia&&(k=o.dataset.guia,La(),fa=0,L())}));La();let fa=0,wa=null,Ha=null;function ra(o=!1){requestAnimationFrame(()=>{const s=document.querySelector(".painel-shell");if(!s)return;const a=Y(k),e=[s,a].map(u=>u?{height:u.style.height,flex:u.style.flex,overflowY:u.style.overflowY}:null),n=a.scrollTop;s.style.height="auto",a.style.height="auto",a.style.flex="0 0 auto",a.style.overflowY="visible";const c=Math.ceil(s.offsetHeight)+12;[s,a].forEach((u,d)=>{const E=e[d];u&&E&&(u.style.height=E.height,u.style.flex=E.flex,u.style.overflowY=E.overflowY)}),a.scrollTop=n,!(Math.abs(c-fa)<=2&&k===wa)&&(fa=c,wa=k,N.broadcast.sendMessage(ta,{tipo:"painel-altura",altura:c,guia:k,token:D,instancia:Wt},{destination:"LOCAL"}).catch(()=>{}))})}let _a=0;const g=Kt;function Zt(o,s){var e;const a=o&&o.type==="IMAGE"?(e=o.image)==null?void 0:e.url:void 0;return a?`<img class="retrato" src="${g(a)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${g(s.slice(0,1).toUpperCase())}</span>`}let W="jogo",R="",Aa="",O=Vt(),V=0,X="",Ta=null,j=null,la=null,Z="",ca=null,da=null,aa=null;async function ao(){if(da)return da;const s=(await N.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role}));return s.length&&(da=s),s}async function to(){return aa||(aa=await zt(),aa)}function tt(){return ca||(N.player.getName().then(o=>{o&&(ca=o)}).catch(()=>{}),"Jogador")}let ua=null,Q="",_="",Sa=!1,na=null,m=null;const oo=o=>({tokenId:o,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",atributoRestritoPersonalizado:null,origem:ka[0],origemCustom:"",profissao:Na[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let M=null;const ea=(o,s)=>o==="Personalizada…"?s.trim():o,ot=o=>["ancestralidade","origem","profissao"].every(s=>ea(o[s],o[`${s}Custom`])!=="")&&$a(o)!==void 0,$a=o=>xt(o.ancestralidade,o.atributoRestritoPersonalizado,o.ancestralidade==="Personalizada…");function Da(o,s){return[...o.values()].filter(a=>a.layer==="CHARACTER").filter(a=>{var e;return ma(a,ba(a),s,((e=G(a))==null?void 0:e.tipo)??null)}).sort((a,e)=>(a.name||"").localeCompare(e.name||"","pt-BR"))}function eo(o,s){var e;const a=o.type==="IMAGE"?(e=o.image)==null?void 0:e.url:void 0;return a?`<img class="ficha-token" src="${g(a)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${g(s.slice(0,1).toUpperCase())}</span>`}function pa(o,s,a,e,n){return`<label class="ficha-rotulo">${s}</label>
  <select class="ficha-campo" data-identidade="${o}">
    ${[...a,"Personalizada…"].map(c=>`<option ${c===e?"selected":""}>${g(c)}</option>`).join("")}
  </select>
  ${e==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${o}"
        maxlength="${U}"
        placeholder="Escreva a sua opção" value="${g(n)}" />`:""}`}function so(o,s){(!m||m.tokenId!==o.id)&&(m=oo(o.id));const a=m;s.papel!=="GM"&&(a.tipo!=="jogador"||a.nivel!==1)&&(a.tipo="jogador",a.nivel=1,a.passo=Math.min(a.passo,4));const e=a.tipo==="ameaca"&&a.nivel>1?5:4,n=`<div class="criacao-passos">${Array.from({length:e},($,l)=>`<i class="${l<a.passo?"on":""}"></i>`).join("")}</div>`;let c="";if(a.passo===1)c=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${g(o.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      ${s.papel==="GM"?`<button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>`:""}
    </div>
    ${s.papel!=="GM"?'<p class="ficha-dica">Ameaças são criadas pelo mestre.</p>':""}
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map($=>`<button data-criacao-categoria="${$}"
        class="${a.categoria===$?"sel":""}">${oa[$]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)c=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${pa("ancestralidade","Ancestralidade",Xa,a.ancestralidade,a.ancestralidadeCustom)}
    ${a.ancestralidade==="Personalizada…"?`
    <label class="ficha-rotulo">Atributo restrito dela</label>
    <div class="escolha-4">${H.map($=>`<button data-criacao-restrito="${$}"
        class="${a.atributoRestritoPersonalizado===$?"sel":""}">${$}</button>`).join("")}
    </div>
    <p class="ficha-dica">O restrito não recebe o ponto de ancestralidade
    na criação; só ponto de redistribuição. Ao evoluir, sem restrição.</p>`:""}
    ${pa("origem","Origem",ka,a.origem,a.origemCustom)}
    ${pa("profissao","Profissão",Na,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${Oa.map(($,l)=>`<option value="${l}" ${a.kit===l?"selected":""}>${g($.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const $=ea(a.ancestralidade,a.ancestralidadeCustom),l=$a(a)??null,x=1-ga(a.atributos);c=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">1 ponto de ancestralidade${l?`; ${l} é o restrito de ${g($)} e não recebe esse ponto — nele só entra redistribuição`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${x}</strong></p>
    <div class="ficha-atributos">${H.map(b=>`
      <div class="ficha-atributo"><span>${b}${b===l?" · restrito":""}</span>
      <b>${a.atributos[b]>0?"+":""}${a.atributos[b]}</b>
      <small>CD ${Ja(a.atributos[b])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${b}" ${ft(a.atributos,b)?"":"disabled"}>−</button>
        <button data-atributo-mais="${b}" ${$t(a.atributos,b,l)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&e===5){const l=ja(a)-a.pontosPv-a.pontosPm,x=Ga(a.nivel),b=ga(a.atributosPares);c=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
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
      <span class="chip">${x-b} restantes</span></div>
      <div class="escolha-4">${H.map(C=>{const v=a.atributos[C]+a.atributosPares[C];return`<button data-evolucao-atributo="${C}"
          ${b>=x||v>=4?"disabled":""}>${C} + (${v>0?"+":""}${v})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const $=st(a),l=Qa($,et(a),null);c=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${oa[a.categoria]}`}
    · ${g($.ancestralidade)} · ${g($.origem)} · ${g($.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${l.pvMax}</b></div>
      <div>PM<b>${l.pmMax}</b></div><div>PA<b>${l.paMax}</b></div>
      <div>PR<b>${l.parMax}</b></div>
    </div>
    <p class="ficha-dica">${ht(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${g(Oa[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const u=ot(a),d=$a(a),E=d!==void 0&&Ya(a.atributos,d),q=e<5||a.pontosPv+a.pontosPm===ja(a)&&ga(a.atributosPares)===Ga(a.nivel),f=a.passo===1?!0:a.passo===2?u:a.passo===3?E:q;return`${n}${c}
  ${R?`<div class="mensagem">${g(R)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<e?`<button class="controle principal" data-criacao-avancar ${f?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${f?"":"disabled"}>Criar ficha</button>`}
  </div>`}function et(o){return{pv:o.atributosPares.FOR+o.atributosPares.DES,pm:o.atributosPares.INT+o.atributosPares.VON}}function st(o){const s={...o.atributos};for(const a of H)s[a]+=o.atributosPares[a];return{tipo:o.tipo,categoria:o.tipo==="ameaca"?o.categoria:null,nivel:o.tipo==="jogador"?1:o.nivel,ancestralidade:ea(o.ancestralidade,o.ancestralidadeCustom),origem:ea(o.origem,o.origemCustom),profissao:ea(o.profissao,o.profissaoCustom),atributos:s,pontosPv:o.pontosPv,pontosPm:o.pontosPm,kit:o.tipo==="jogador"?o.kit:null}}function io(o,s,a){const e=a?"":"disabled",n=(u,d,E,q)=>`
    <span class="mini-recurso" title="${q} ${d}/${E}">
      <span class="mini-rotulo">${q}</span>
      <button class="mini-passo" data-ficha-passo="${o}:${u}:-1" ${e}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${u}"
        style="width:${Math.round(Rt(d,E)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${o}:${u}"
          value="${d}/${E}" ${e} autocomplete="off" spellcheck="false"
          aria-label="${q} ${d} de ${E}" /></span>
      <button class="mini-passo" data-ficha-passo="${o}:${u}:1" ${e}>+</button>
    </span>`,c=(u,d,E,q)=>`<span class="mini-pips" title="${q} ${d}/${E}">
      <span class="mini-rotulo">${q}</span>${E===0?`<span class="ficha-dica">sem ${q}</span>`:Array.from({length:Math.min(E,6)},(f,$)=>`<button class="mini-pip ${u} ${$<d?"aceso":""}"
            data-ficha-pip="${o}:${u}:${$}" ${e}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${n("pv",s.pv,s.pvMax,"PV")}${n("pm",s.pm,s.pmMax,"PM")}
    <span class="linha-pips">${c("pa",s.pa,s.paMax,"PA")}${c("par",s.par,s.parMax,"PR")}</span>
  </div>`}function no(o,s){const a=Jt(o);return a.some(e=>e.tipo==="macro")?`<div class="talento-texto-macros">${a.map(e=>e.tipo==="texto"?g(e.texto):`<button class="macro-chip macro-${e.macro.tipo}"
          data-macro-executar="${s}:${e.indice}"
          title="Executar macro">${g(Xt(e.macro))}</button>`).join("")}</div>`:""}function ro(o,s){const a=s?"":"disabled",e=o.talentos.length>=Ma;return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${s&&!e?"":"disabled"}
      title="${e?`Limite de ${Ma} talentos`:"Acrescentar talento"}"
      aria-label="Acrescentar talento">+</button></div>`+o.talentos.map((n,c)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${n.id}" value="${g(n.nome)}"
        maxlength="${U}"
        placeholder="Nome do talento" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${n.id}"
          ${n.nome.trim()||n.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${n.id}" ${c===0||!s?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${n.id}" ${c===o.talentos.length-1||!s?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${n.id}" ${a} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${n.id}"
      maxlength="${ia}"
      placeholder="Texto editável do talento" ${a}>${g(n.texto)}</textarea>
    ${no(n.texto,n.id)}
    <div class="macro-menu">
      <button class="macro-mais" data-macro-menu="${c}" ${a}>+ Macro</button>
      <span class="macro-opcoes" data-macro-opcoes="${c}" hidden>
        <select data-macro-pm-qtd="${c}" aria-label="Quantidade de PM">
          ${[1,2,3,4,5].map(u=>`<option value="${u}">${u} PM</option>`).join("")}
        </select>
        <button data-macro-inserir="${n.id}:${c}:pm" ${a}>Gastar PM</button>
        <select data-macro-atributo="${c}" aria-label="Atributo do teste">
          ${H.map(u=>`<option value="${u}">${u}</option>`).join("")}
        </select>
        <button data-macro-inserir="${n.id}:${c}:teste" ${a}>🎯 Teste</button>
        <select data-macro-dado="${c}" aria-label="Dado do dano/comum">
          ${at.map(u=>`<option value="${u}" ${u===8?"selected":""}>d${u}</option>`).join("")}
        </select>
        <select data-macro-modo="${c}" aria-label="Dano em alvo ou área">
          <option value="alvo">Alvo</option><option value="area">Área</option>
        </select>
        <select data-macro-ligacao="${c}" aria-label="Ligação do dano ao teste">
          <option value="">sem ligação</option>
          <option value="falha">se falhar</option>
          <option value="falha-critica">se falha crítica</option>
        </select>
        <button data-macro-inserir="${n.id}:${c}:dano" ${a}>💥 Dano</button>
        <button data-macro-inserir="${n.id}:${c}:comum" ${a}>🎲 Comum</button>
      </span>
    </div>
  </div>`).join("")}function lo(o,s){const a=s?"":"disabled",e=o.equipamentos.length>=Ca;return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${s&&!e?"":"disabled"}
      title="${e?`Limite de ${Ca} equipamentos`:"Acrescentar equipamento"}"
      aria-label="Acrescentar equipamento">+</button></div>`+o.equipamentos.map(n=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${n.id}" value="${g(n.nome)}"
      maxlength="${U}" ${a} />
    <button class="iconbtn" data-equip-excluir="${n.id}" ${a} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${n.id}"
    maxlength="${ia}"
    placeholder="Descrição do equipamento" ${a}>${g(n.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+qt.map(({categoria:n,condicao:c})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${n}</b><small>${c}</small></div>
    <select data-riqueza="${n}" ${a}>${Mt.map(u=>`<option ${o.riquezas[n]===u?"selected":""}>${u}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${n}"
      ${s&&o.riquezas[n]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${n} (${o.riquezas[n]}) no popup"
      aria-label="Rolar Riqueza ${n}">🎲</button></div>`).join("")}function co(o,s){const a=s?"":"disabled",e=o.notas.length>=ya;return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${s&&!e?"":"disabled"}
      title="${e?`Limite de ${ya} notas`:"Acrescentar nota"}"
      aria-label="Acrescentar nota">+</button></div>`+(o.notas.length?o.notas.map((n,c)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${n.id}" value="${g(n.titulo)}"
        maxlength="${U}"
        placeholder="Título da nota" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${n.id}" ${c===0||!s?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${n.id}" ${c===o.notas.length-1||!s?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${n.id}" ${a} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${n.id}"
      maxlength="${ia}"
      placeholder="Texto da nota" ${a}>${g(n.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function uo(o,s){(!M||M.tokenId!==o.id)&&(M={tokenId:o.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=M,e=s.nivel+1,n=gt(s),c=2-a.pontosPv-a.pontosPm,u=c===0&&(!n||a.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${e}</div>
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
    ${n?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${H.map(d=>`<button data-subida-atributo="${d}" class="${a.atributo===d?"sel":""}"
        ${s.atributos[d]>=4?"disabled":""}>${d} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      maxlength="${U}"
      value="${g(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      maxlength="${ia}"
      placeholder="Texto editável">${g(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${u?"":"disabled"}>Aplicar N ${e}</button></div>
  </div>`}function po(o,s,a,e=[]){const n=Y("ficha"),c=document.activeElement;if(!Sa&&c&&n.contains(c)&&["INPUT","TEXTAREA","SELECT"].includes(c.tagName))return;Sa=!1;const u=Da(o,s);D=mt(D,a,u.map(l=>l.id));const d=D?o.get(D):void 0,E=u.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${u.map(l=>`<option value="${l.id}"
        ${l.id===D?"selected":""}>${g(l.name||"Token")}</option>`).join("")}
    </select>`:"";let q;if(!d)q=`<p class="vazio grande">Nenhum token acessível na cena.
      ${s.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const l=G(d);if(!l)q=so(d,s);else{const x=sa(d)??{...Ct},b=ma(d,x.donoId,s,l.tipo),C=W==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${l.exaustao}</span>${l.vantagem?`<span class="chip chip-vantagem">⭐ Vantagem${b?' <button data-vantagem-remover aria-label="Remover vantagem">×</button>':""}</span>`:""}${l.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem${b?' <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>':""}</span>`:""}</div></div>
          ${ro(l,b)}`:W==="personagem"?(s.papel==="GM"&&l.tipo==="ameaca"?'<p class="ficha-dica">Ameaça: só o mestre acessa (sem dono).</p>':s.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${x.donoId?"":"selected"}>Mestre</option>
            ${e.filter(v=>v.role!=="GM").map(v=>`<option value="${v.id}" ${x.donoId===v.id?"selected":""}>${g(v.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(v=>{const y=v==="ancestralidade"?Xa:v==="origem"?ka:Na,I=l[v],T=ua===v||!y.includes(I),w=v==="ancestralidade"?"Ancestralidade":v==="origem"?"Origem":"Profissão";return pa(`ficha-${v}`,w,y,T?"Personalizada…":I,T?I:"")+`<textarea class="ficha-campo rp" data-rp="${v}"
              maxlength="${ia}"
              placeholder="RP — como ${w.toLowerCase()} aparece no personagem"
              ${b?"":"disabled"}>${g(l.rp[v])}</textarea>`}).join(""):W==="itens"?lo(l,b):co(l,b);q=`
      <div class="ficha-cabecalho">
        ${eo(d,d.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${g(d.name||"")}"
            maxlength="${U}"
            ${b?"":"disabled"} aria-label="Nome" />
          <span class="sub">${g(l.ancestralidade)} · ${g(l.origem)} · ${g(l.profissao)}</span>
          <span class="sub">${l.tipo==="jogador"?"Jogador":`Ameaça · ${oa[l.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${l.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${b?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${l.xp}/10</span>
            <button data-xp-mais ${b?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${io(d.id,x,b)}
      <div class="ficha-atributos">${H.map(v=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${v}" ${b?"":"disabled"}
          title="Rolar ${v} (abre o popup de rolagem, padrão ${Ot})"
          aria-label="Rolar ${v} ${l.atributos[v]>0?"+":""}${l.atributos[v]} ">
        <span>${v} 🎲</span>
        <b>${l.atributos[v]>0?"+":""}${l.atributos[v]}</b>
        <small>CD ${Ja(l.atributos[v])}</small></button>`).join("")}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${l.exaustao>0?`−${l.exaustao} degrau${l.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${b?"":"disabled"}>−</button>
          <b>${l.exaustao}</b>
          <button data-exaustao-mais ${b?"":"disabled"}>+</button>
        </span></div>
      ${bt(l)&&b?uo(d,l):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([v,y])=>`<button data-subguia="${v}" class="${W===v?"on":""}">${y}</button>`).join("")}
      </div>
      ${C}`}}const f=`<div class="ficha">${E}${q}
    ${R&&d&&G(d)?`<div class="mensagem">${g(R)}</div>`:""}</div>`;if(f===Q)return;Q=f;const $=n.scrollTop;n.innerHTML=f,n.scrollTop=$,mo(o,s)}function A(o=!1){Q="",o&&(Sa=!0),L()}function mo(o,s){var C,v,y,I,T,w,za;const a=Y("ficha"),e=(t,i)=>a.querySelectorAll(t).forEach(r=>r.addEventListener("click",()=>i(r))),n=D?o.get(D):void 0;if((C=a.querySelector("#ficha-token"))==null||C.addEventListener("change",t=>{D=t.target.value,m=null,M=null,R="",A(!0)}),!n)return;const c=n.id,u=n,d=async(t,i="Só o dono do token ou o mestre edita esta ficha.")=>{const r=await Pa(c,(p,h)=>p?t(p,h):null,s).catch(()=>({ok:!1,truncou:!1}));R=r.ok?r.truncou?"Texto longo demais: foi truncado no limite da ficha.":"":i,A()},E=async t=>{R=await Za(c,t,s).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",A()};e("[data-criacao-tipo]",t=>{m&&(m.tipo=t.dataset.criacaoTipo,m.tipo==="jogador"&&(m.nivel=1),A())}),e("[data-criacao-categoria]",t=>{m&&(m.categoria=t.dataset.criacaoCategoria),A()}),e("[data-criacao-restrito]",t=>{m&&(m.atributoRestritoPersonalizado=t.dataset.criacaoRestrito),A()}),(v=a.querySelector("#criacao-nivel"))==null||v.addEventListener("change",t=>{m&&(m.nivel=Math.max(1,Math.min(12,Math.round(Number(t.target.value))||1))),A()}),a.querySelectorAll("[data-identidade]").forEach(t=>t.addEventListener("change",()=>{const i=t.dataset.identidade;if(i.startsWith("ficha-")){const r=i.slice(6);t.value!=="Personalizada…"?(ua=null,d(p=>({ficha:{...p,[r]:t.value}}))):(ua=r,na=i,A(!0));return}m&&(m[i]=t.value,t.value==="Personalizada…"&&(na=i),A(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(t=>{na===t.dataset.identidadeCustom&&(na=null,t.focus(),t.select()),t.addEventListener("input",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")||!m)return;m[`${i}Custom`]=t.value;const r=a.querySelector("[data-criacao-avancar]");r&&(r.disabled=!ot(m))}),t.addEventListener("change",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")){const r=i.slice(6);t.value.trim()&&(ua=null,d(p=>({ficha:{...p,[r]:t.value.trim()}})));return}m&&(m[`${i}Custom`]=t.value)})}),(y=a.querySelector("#criacao-kit"))==null||y.addEventListener("change",t=>{m&&(m.kit=Number(t.target.value))}),e("[data-atributo-mais]",t=>{m&&(m.atributos[t.dataset.atributoMais]+=1),A()}),e("[data-atributo-menos]",t=>{m&&(m.atributos[t.dataset.atributoMenos]-=1),A()}),e("[data-evolucao-pv]",()=>{m&&(m.pontosPv+=1),A()}),e("[data-evolucao-pm]",()=>{m&&(m.pontosPm+=1),A()}),e("[data-evolucao-pv-menos]",()=>{m&&(m.pontosPv-=1),A()}),e("[data-evolucao-pm-menos]",()=>{m&&(m.pontosPm-=1),A()}),e("[data-evolucao-atributo]",t=>{m&&(m.atributosPares[t.dataset.evolucaoAtributo]+=1),A()}),e("[data-evolucao-refazer]",()=>{m&&(m.pontosPv=0,m.pontosPm=0,m.atributosPares={FOR:0,DES:0,INT:0,VON:0}),A()}),e("[data-criacao-voltar]",()=>{m&&(m.passo-=1),A()}),e("[data-criacao-avancar]",()=>{m&&(m.passo+=1),R="",A()}),e("[data-criacao-criar]",async()=>{if(!m)return;const t=m,i=st(t),r=$a(t);if(r===void 0||!Ya(t.atributos,r)){R="Confira os atributos: 1 ponto de ancestralidade fora do restrito (redistribuição pode ir nele).",A();return}if(!Pt(i,s.papel)){R="Só o mestre cria Ameaça ou ficha acima do N1.",A();return}let p=!1;const h=await Pa(c,(P,S)=>{if(P)return null;p=i.tipo==="ameaca"&&!!S.donoId;const F=i.tipo==="ameaca"?null:S.donoId??(s.papel==="PLAYER"?s.id:null);return{ficha:At(i),recursos:Qa(i,et(t),F)}},s).catch(()=>({ok:!1,truncou:!1}));R=h.ok?p?"Ameaça criada sem dono: só o mestre acessa a ficha dela.":"":"Não deu para criar: a ficha já existe ou sem permissão.",h.ok&&(m=null),A()}),e("[data-subguia]",t=>{W=t.dataset.subguia,A()}),(I=a.querySelector("#ficha-dono"))==null||I.addEventListener("change",t=>{const i=t.target.value||null;d((r,p)=>({ficha:r,recursos:{...p,donoId:i}}))}),(T=a.querySelector("#ficha-nome"))==null||T.addEventListener("change",t=>{const i=t.target.value;d(r=>({ficha:r,nome:i}))}),e("[data-xp-mais]",()=>d(t=>({ficha:{...t,xp:t.xp+1}}))),e("[data-xp-menos]",()=>d(t=>({ficha:{...t,xp:Math.max(0,t.xp-1)}}))),e("[data-exaustao-mais]",()=>d(t=>({ficha:{...t,exaustao:t.exaustao+1}}))),e("[data-exaustao-menos]",()=>d(t=>({ficha:{...t,exaustao:Math.max(0,t.exaustao-1)}}))),e("[data-ficha-passo]",t=>{const[,i,r]=t.dataset.fichaPasso.split(":");E(p=>kt(p,i,Number(r)))}),e("[data-ficha-pip]",t=>{const[,i,r]=t.dataset.fichaPip.split(":");E(p=>Nt(p,i,Number(r)))}),a.querySelectorAll("[data-ficha-valor]").forEach(t=>{let i=!1;const r=()=>{if(i)return;i=!0;const[,p]=t.dataset.fichaValor.split(":"),h=t.value;t.blur(),E(P=>It(P,p,h)??P)};t.addEventListener("keydown",p=>{p.key==="Enter"&&(p.preventDefault(),r()),p.key==="Escape"&&(i=!0,t.blur(),A())}),t.addEventListener("blur",r)}),e("[data-talento-mostrar]",async t=>{var J,z;const i=t.dataset.talentoMostrar,p=(await Wa()).get(c),h=G(p),P=h==null?void 0:h.talentos.find(it=>it.id===i);if(!p||!h||!P)return;if(!ma(p,ba(p),s,h.tipo)){R="Você não acessa esta ficha.",A();return}const S=(J=a.querySelector(`[data-talento-nome="${i}"]`))==null?void 0:J.value,F=(z=a.querySelector(`[data-talento-texto="${i}"]`))==null?void 0:z.value,K=(S??P.nome).trim(),B=F??P.texto,ha=K||"Talento";await N.broadcast.sendMessage(ta,{tipo:"talento-balao",tokenId:c,titulo:ha,texto:B,registrarLog:!0},{destination:"LOCAL"}).catch(()=>{})});const q=t=>d(i=>({ficha:{...i,talentos:t([...i.talentos])}}));e("[data-talento-mais]",()=>q(t=>t.length>=Ma?t:[...t,{id:xa("talento"),nome:"",texto:""}])),e("[data-talento-excluir]",t=>q(i=>i.filter(r=>r.id!==t.dataset.talentoExcluir)));const f=(t,i)=>q(r=>{const p=r.findIndex(P=>P.id===t),h=p+i;return p<0||h<0||h>=r.length||([r[h],r[p]]=[r[p],r[h]]),r});e("[data-talento-cima]",t=>f(t.dataset.talentoCima,-1)),e("[data-talento-baixo]",t=>f(t.dataset.talentoBaixo,1)),e("[data-vantagem-remover]",()=>d(t=>({ficha:{...t,vantagem:!1}}))),e("[data-desvantagem-remover]",()=>d(t=>({ficha:{...t,desvantagem:!1}}))),e("[data-macro-menu]",t=>{const i=a.querySelector(`[data-macro-opcoes="${t.dataset.macroMenu}"]`);i&&(i.hidden=!i.hidden)}),e("[data-macro-inserir]",t=>{const[i,r,p]=t.dataset.macroInserir.split(":"),h=Number(r),P=a.querySelector(`[data-talento-texto="${i}"]`);if(!P)return;const S=J=>{var z;return((z=a.querySelector(J))==null?void 0:z.value)??""},F=p==="pm"?{tipo:"pm",quantidade:Number(S(`[data-macro-pm-qtd="${h}"]`))||1}:p==="teste"?{tipo:"teste",atributo:S(`[data-macro-atributo="${h}"]`)||"FOR"}:p==="dano"?{tipo:"dano",faces:Number(S(`[data-macro-dado="${h}"]`))||8,dados:1,area:S(`[data-macro-modo="${h}"]`)==="area",ligacao:S(`[data-macro-ligacao="${h}"]`)||void 0}:{tipo:"comum",faces:Number(S(`[data-macro-dado="${h}"]`))||8,dados:1},K=Qt(F),B=P.selectionStart??P.value.length,ha=P.selectionEnd??B;P.value=P.value.slice(0,B)+K+P.value.slice(ha),P.focus(),P.setSelectionRange(B+K.length,B+K.length),q(J=>J.map(z=>z.id===i?{...z,texto:P.value}:z))}),e("[data-macro-executar]",async t=>{var S,F;t.disabled=!0;const[i,r]=t.dataset.macroExecutar.split(":"),p=((S=a.querySelector(`[data-talento-texto="${i}"]`))==null?void 0:S.value)??"",h=Yt(p),P=h[Number(r)];P&&await N.broadcast.sendMessage(ta,{tipo:"macro-executar",tokenId:c,macro:P,indice:Number(r),macros:h,talentoNome:((F=a.querySelector(`[data-talento-nome="${i}"]`))==null?void 0:F.value)??""},{destination:"LOCAL"}).catch(()=>{})});const $=t=>{var h,P;const i=a.querySelector(`[data-talento-mostrar="${t}"]`);if(!i)return;const r=((h=a.querySelector(`[data-talento-nome="${t}"]`))==null?void 0:h.value)??"",p=((P=a.querySelector(`[data-talento-texto="${t}"]`))==null?void 0:P.value)??"";i.disabled=!(r.trim()||p.trim())};a.querySelectorAll("[data-talento-nome]").forEach(t=>{t.addEventListener("input",()=>$(t.dataset.talentoNome)),t.addEventListener("change",()=>q(i=>i.map(r=>r.id===t.dataset.talentoNome?{...r,nome:t.value}:r)))}),a.querySelectorAll("[data-talento-texto]").forEach(t=>{t.addEventListener("input",()=>$(t.dataset.talentoTexto)),t.addEventListener("change",()=>q(i=>i.map(r=>r.id===t.dataset.talentoTexto?{...r,texto:t.value}:r)))}),a.querySelectorAll("[data-rp]").forEach(t=>t.addEventListener("change",()=>d(i=>({ficha:{...i,rp:{...i.rp,[t.dataset.rp]:t.value}}})))),e("[data-equip-mais]",()=>d(t=>({ficha:{...t,equipamentos:t.equipamentos.length>=Ca?t.equipamentos:[...t.equipamentos,{id:xa("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),e("[data-equip-excluir]",t=>d(i=>({ficha:{...i,equipamentos:i.equipamentos.filter(r=>r.id!==t.dataset.equipExcluir)}}))),a.querySelectorAll("[data-equip-nome]").forEach(t=>t.addEventListener("change",()=>d(i=>({ficha:{...i,equipamentos:i.equipamentos.map(r=>r.id===t.dataset.equipNome?{...r,nome:t.value}:r)}})))),a.querySelectorAll("[data-equip-descricao]").forEach(t=>t.addEventListener("change",()=>d(i=>({ficha:{...i,equipamentos:i.equipamentos.map(r=>r.id===t.dataset.equipDescricao?{...r,descricao:t.value}:r)}})))),a.querySelectorAll("[data-riqueza]").forEach(t=>t.addEventListener("change",()=>{d(i=>({ficha:{...i,riquezas:{...i.riquezas,[Number(t.dataset.riqueza)]:t.value}}})).then(()=>A(!0))}));const l=t=>d(i=>({ficha:{...i,notas:t([...i.notas])}}));e("[data-nota-mais]",()=>l(t=>t.length>=ya?t:[...t,{id:xa("nota"),titulo:"",texto:""}])),e("[data-nota-excluir]",t=>l(i=>i.filter(r=>r.id!==t.dataset.notaExcluir)));const x=(t,i)=>l(r=>{const p=r.findIndex(P=>P.id===t),h=p+i;return p<0||h<0||h>=r.length||([r[h],r[p]]=[r[p],r[h]]),r});e("[data-nota-cima]",t=>x(t.dataset.notaCima,-1)),e("[data-nota-baixo]",t=>x(t.dataset.notaBaixo,1)),a.querySelectorAll("[data-nota-titulo]").forEach(t=>t.addEventListener("change",()=>l(i=>i.map(r=>r.id===t.dataset.notaTitulo?{...r,titulo:t.value}:r)))),a.querySelectorAll("[data-nota-texto]").forEach(t=>t.addEventListener("change",()=>l(i=>i.map(r=>r.id===t.dataset.notaTexto?{...r,texto:t.value}:r))));const b=(t,i={})=>{var p,h;const r=G(u);if(r){if(!ma(u,ba(u),s,r.tipo)){R="Você não acessa esta ficha.",A(!0);return}tt(),N.broadcast.sendMessage(ta,{tipo:"abrir-popup-rolagem",tokenId:c,nome:u.name||"Token",atributo:t,atributos:r.atributos,tipoRolagem:i.tipoRolagem??"teste",dadoRiqueza:i.dadoRiqueza??0,categoriaRiqueza:i.categoriaRiqueza??"",riquezas:Object.entries(r.riquezas).filter(([,P])=>P!=="—").map(([P,S])=>`${P}:${S.slice(1)}`).join(","),pa:((p=sa(u))==null?void 0:p.pa)??0,par:((h=sa(u))==null?void 0:h.par)??0,soMestre:!u.visible||r.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};e("[data-atributo-rolar]",t=>b(t.dataset.atributoRolar)),e("[data-riqueza-rolar]",t=>{const i=Number(t.dataset.riquezaRolar),r=G(u),p=r==null?void 0:r.riquezas[i];b(null,{tipoRolagem:"riqueza",dadoRiqueza:p&&p!=="—"?Number(p.slice(1)):0,categoriaRiqueza:String(i)})}),e("[data-subida-pv]",()=>{M&&(M.pontosPv+=1),A()}),e("[data-subida-pm]",()=>{M&&(M.pontosPm+=1),A()}),e("[data-subida-pv-menos]",()=>{M&&(M.pontosPv-=1),A()}),e("[data-subida-pm-menos]",()=>{M&&(M.pontosPm-=1),A()}),e("[data-subida-atributo]",t=>{M&&(M.atributo=t.dataset.subidaAtributo),A()}),(w=a.querySelector("#subida-talento-nome"))==null||w.addEventListener("input",t=>{M&&(M.talentoNome=t.target.value)}),(za=a.querySelector("#subida-talento-texto"))==null||za.addEventListener("input",t=>{M&&(M.talentoTexto=t.target.value)}),e("[data-subida-depois]",()=>{M=null,A()}),e("[data-subida-aplicar]",async()=>{var r,p;if(!M)return;const t=M;t.talentoNome=((r=a.querySelector("#subida-talento-nome"))==null?void 0:r.value)??"",t.talentoTexto=((p=a.querySelector("#subida-talento-texto"))==null?void 0:p.value)??"";const i=await Pa(c,(h,P)=>h?Et(h,P,t):null,s).catch(()=>({ok:!1,truncou:!1}));R=i.ok?"":"Subida recusada: confira pontos e atributo.",i.ok&&(M=null),A()})}function bo(o,s,a,e){var l;const n=Y("bastidores"),c=Da(o,s),u=new Map(e.map(x=>[x.id,x.name])),d=c.filter(x=>(x.name||"").toLowerCase().includes(Aa.trim().toLowerCase())).map(x=>{const b=G(x),C=sa(x),v=yt(a,x.id),y=ba(x),I=s.papel!=="GM"?"":(b==null?void 0:b.tipo)==="ameaca"?'<span class="bastidor-dono-fixo">dono: mestre</span>':`<label class="bastidor-dono">Dono
            <select data-bastidor-dono="${x.id}"
              data-dono-atual="${g(y??"")}"
              aria-label="Dono de ${g(x.name||"Token")}">
              <option value="" ${y?"":"selected"}>Mestre</option>
              ${y&&!u.has(y)?`<option value="${g(y)}" selected>Jogador (fora da sala)</option>`:""}
              ${e.filter(T=>T.role!=="GM").map(T=>`<option value="${g(T.id)}" ${y===T.id?"selected":""}>${g(T.name)}</option>`).join("")}
            </select>
          </label>`;return`<div class="bastidor-linha">
        <button class="bastidor-abrir" data-bastidor-token="${x.id}">
        ${Zt(x,x.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${g(x.name||"Token")}</span>
          <span class="sub">${b?`${b.tipo==="jogador"?"Jogador":`Ameaça · ${oa[b.categoria??"comum"]}`} · N ${b.nivel}`:"Sem ficha — clique para criar"}
          ${v?` · ${Tt(v.grupo)}`:""}
          ${s.papel==="GM"?"":y?` · dono: ${g(u.get(y)??"jogador")}`:" · dono: mestre"}
          ${x.visible?"":" · oculto"}</span>
          ${C?`<span class="sub">PV ${C.pv}/${C.pvMax} · PM ${C.pm}/${C.pmMax} · PA ${C.pa}/${C.paMax} · PR ${C.par}/${C.parMax}</span>`:""}
        </span>
        </button>
        ${I}
      </div>`}).join(""),E=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      maxlength="${U}"
      value="${g(Aa)}" autocomplete="off" />
    <p class="ficha-dica">${s.papel==="GM"?`${c.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${d||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(E===_)return;_=E;const q=document.activeElement,f=n.querySelector("#lista-bastidores");if(q&&n.contains(q)&&q.id==="busca-bastidores"&&f){f.innerHTML=d||'<p class="vazio grande">Nenhum token acessível.</p>',Ua(n,s,e);return}const $=n.scrollTop;n.innerHTML=E,n.scrollTop=$,(l=n.querySelector("#busca-bastidores"))==null||l.addEventListener("input",x=>{Aa=x.target.value,_="",L()}),Ua(n,s,e)}function Ua(o,s,a){o.querySelectorAll("[data-bastidor-token]").forEach(e=>e.addEventListener("click",()=>{D=e.dataset.bastidorToken,m=null,M=null,R="",k="ficha",La(),fa=0,A()})),s.papel==="GM"&&o.querySelectorAll("[data-bastidor-dono]").forEach(e=>e.addEventListener("change",async()=>{const n=e.dataset.bastidorDono,c=e.value||null;if(!(c===null||c===e.dataset.donoAtual||a.some(d=>d.id===c&&d.role!=="GM"))){L();return}await Za(n,d=>({...d,donoId:c}),s).catch(()=>!1),_="",L()}))}function Ra(o,s,a,e){var q;const n=Y("dados");if(o&&s){const f=Da(o,s).filter(b=>G(b)),$=vt(a,f.map(b=>b.id)),l=$?o.get($):void 0,x=l?G(l):null;if(Ta=l&&x?{id:l.id,nome:l.name||"Token"}:null,l&&x){const b=sa(l),C={pa:(b==null?void 0:b.pa)??0,par:(b==null?void 0:b.par)??0},v=e?St(e,l.id,C):C.par>0?"par":C.pa>0?"pa":null,y={nome:l.name||"Token",valores:x.atributos,riquezasFicha:new Map(Object.entries(x.riquezas).filter(([,T])=>T!=="—").map(([T,w])=>[Number(T),Number(w.slice(1))])),custo:v?{recurso:v==="par"?"PR":"PA",saldo:C[v]}:null,soMestre:!l.visible||x.tipo==="ameaca"},I=JSON.stringify([l.id,y.nome,y.valores,[...y.riquezasFicha],y.custo,y.soMestre]);if(j&&la===l.id){I!==Z&&(Z=I,j.atualizar(y));return}la=l.id,Z=I,X=`menu-dados:${l.id}`,n.innerHTML="",j=Lt(n,{tokenId:l.id,atributoDefinido:null,livre:!1,travado:!1,tipoInicial:"teste",areaInicial:"",danoModoInicial:null,macroContexto:"",categoriaRiquezaInicial:2,dadoRiquezaInicial:0,modificadorInicial:V,mostrarModificador:!0,selecaoInicial:O,confirmacaoRiqueza:null,confirmarRiquezaExterna:!0,envolverPopup:!1,...y},{onCancelar:()=>j==null?void 0:j.reiniciar(),onFechar:()=>{},onMudou:T=>{O=T.selecao,V=T.modificador,ra()}}),j.desenhar();return}}if(Ta)return;j=null,la=null,Z="";const c=Fa(O)===0,d=`<div class="guia-dados">
    <span class="seletor-dica">Rolagem avulsa — selecione um token com ficha para Teste/Dano/Riqueza</span>
    <span class="seletor-dados">${at.map(f=>{const $=O[f]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${f}"
          data-dado-guia="${f}"
          style="background:${jt[f]}"
          title="d${f}: clique adiciona, clique direito tira"
          aria-label="Adicionar um d${f} ao conjunto">${f}</button>
        ${$>0?`<span class="seletor-selo">${$}</span>
        <button class="seletor-tirar" data-dado-guia-tirar="${f}"
          aria-label="Tirar um d${f} do conjunto">−</button>`:""}
      </span>`}).join("")}</span>
    <span class="seletor-dica">clique adiciona · clique direito tira</span>
    <span class="dados-modificador">
      <button class="iconbtn" data-modificador="-1"
        aria-label="Diminuir o modificador">−</button>
      <span>modificador <strong>${V>0?"+":""}${V}</strong></span>
      <button class="iconbtn" data-modificador="1"
        aria-label="Aumentar o modificador">+</button>
    </span>
    <span class="seletor-previa">Conjunto:
      <strong>${Gt(O,V)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${c?"disabled":""}>🎲 Rolar</button>
  </div>`;if(d===X)return;X=d,n.innerHTML=d;const E=(f,$)=>{O=wt(O,f,$),Ra(),ra()};n.querySelectorAll("[data-dado-guia]").forEach(f=>{const $=Number(f.dataset.dadoGuia);f.addEventListener("click",()=>E($,1)),f.addEventListener("contextmenu",l=>{l.preventDefault(),E($,-1)})}),n.querySelectorAll("[data-dado-guia-tirar]").forEach(f=>f.addEventListener("click",()=>E(Number(f.dataset.dadoGuiaTirar),-1))),n.querySelectorAll("[data-modificador]").forEach(f=>f.addEventListener("click",()=>{V=Ft(V,Number(f.dataset.modificador)),Ra(),ra()})),(q=n.querySelector("[data-dados-rolar]"))==null||q.addEventListener("click",()=>{Fa(O)!==0&&N.broadcast.sendMessage(ta,{tipo:"abrir-popup-rolagem",tokenId:"",nome:tt(),atributo:null,atributos:{},tipoRolagem:"comum",selecao:Object.entries(O).filter(([,f])=>f>0).map(([f,$])=>`${f}:${$}`).join(","),modificador:V,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})})}async function vo(){const o=++_a,s=[Q,_,X],[a,e,n,c,u]=await Promise.all([Dt(),Wa(),to(),N.player.getSelection(),ao()]);if(o!==_a)return;const d=u.find(q=>q.id===n.id);d!=null&&d.name&&(ca=d.name),k==="ficha"&&po(e,n,c,u),k==="bastidores"&&bo(e,n,a,u),k==="dados"&&Ra(e,n,c,a),(s[0]!==Q||s[1]!==_||s[2]!==X||k!==Ha)&&(Ha=k,ra())}let Ea=0,qa=null;async function fo(){var o,s;if(!(Ka(!1,(o=document.activeElement)==null?void 0:o.tagName)&&((s=document.activeElement)!=null&&s.classList.contains("mini-valor"))))try{await Promise.race([Bt("desenhos-painel",vo),new Promise((a,e)=>setTimeout(()=>e(new Error("leitura demorou")),3e3))]),Ea=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),Ea<10&&qa===null&&(Ea+=1,qa=setTimeout(()=>{qa=null,L()},600))}}const $o=ut(fo,50);function L(o=!0){var s,a;Ka(!1,(s=document.activeElement)==null?void 0:s.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))||$o(o)}let Ba=!1;N.onReady(()=>{if(Ba)return;Ba=!0,Ht();let o="";N.scene.onMetadataChange(n=>{const c=lt(n,nt,{incluirHistorico:!1});c!==o&&(o=c,L(!1))});let s="";N.scene.items.onChange(n=>{_t("eventos-itens");const c=Ut("impressao-itens",()=>Va.impressao(n,rt,{tokenFichaId:k==="ficha"?D:null}));c!==s&&(s=c,L(!1))});let a="";N.player.onChange(n=>{aa={id:n.id,papel:n.role};const c=ct(n);c!==a&&(a=c,L(!1))});let e="";N.party.onChange(n=>{da=n.map(u=>({id:u.id,name:u.name,role:u.role}));const c=dt(n);c!==e&&(e=c,L(!1))}),N.scene.onReadyChange(n=>{n&&(Va.limpar(),m=null,M=null,R="",Q="",_="",X="",Ta=null,j=null,la=null,Z="",L())}),L()});
