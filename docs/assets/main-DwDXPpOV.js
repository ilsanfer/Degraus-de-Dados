import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as k,c as it,b as nt,d as ta}from"./constantes-De9d4PX5.js";import{h as rt,j as lt,k as ct,l as dt,c as ut,o as pt,p as ma,M as _,R as oa,A as H,q as Ja,r as mt,s as bt,u as Xa,O as ka,P as Ra,K as Oa,v as ga,w as vt,x as ft,y as ja,z as Fa,B as Qa,C as $t,D as Ya,E as Ca,F as ia,G as ht,H as gt,I as xt,J as Pt,b as xa,L as Ma,N as ya,Q as At,S as Et,T as qt}from"./reconciliacao-IJyGko0Z.js";import{$ as Ka,P as Ct,b as Mt,J as yt,r as Tt,x as St,a2 as Nt,a3 as kt,a1 as Rt}from"./iniciativa-zix7NpxU.js";import{m as Lt}from"./menu-rolagem-h95zq16f.js";import{l as It,t as Wa,q as zt,f as F,r as sa,d as ba,e as Pa,b as Dt}from"./combate-DqLbqVCI.js";import{C as Ot,c as Ga,d as Za,e as jt,p as Ft,f as Gt,s as Vt,h as wt}from"./rolador-CwivTJaM.js";import{e as Ht,c as _t,m as Ut,a as Bt}from"./contadores-CSMbTEHT.js";import{i as Jt,r as Xt,t as Qt,h as Yt}from"./macros-Cm6QLfAI.js";import{e as Kt}from"./texto-sentFWZL.js";const La=document.getElementById("app"),Va=ut();document.body.classList.add("painel-plugin");const va=new URLSearchParams(location.search);let N=["ficha","bastidores","dados"].includes(va.get("guia"))?va.get("guia"):"ficha",L=va.get("token")||null;const Wt=va.get("instancia")||"";La.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const Y=o=>document.getElementById(`guia-${o}`);function Ia(){La.querySelectorAll("[data-guia]").forEach(o=>{const s=o.dataset.guia===N;o.classList.toggle("ativa",s),o.setAttribute("aria-selected",String(s))}),["ficha","bastidores","dados"].forEach(o=>{Y(o).hidden=o!==N})}La.querySelectorAll("[data-guia]").forEach(o=>o.addEventListener("click",()=>{N!==o.dataset.guia&&(N=o.dataset.guia,Ia(),fa=0,z())}));Ia();let fa=0,wa=null,Ha=null;function ra(o=!1){requestAnimationFrame(()=>{const s=document.querySelector(".painel-shell");if(!s)return;const a=Y(N),e=[s,a].map(u=>u?{height:u.style.height,flex:u.style.flex,overflowY:u.style.overflowY}:null),r=a.scrollTop;s.style.height="auto",a.style.height="auto",a.style.flex="0 0 auto",a.style.overflowY="visible";const c=Math.ceil(s.offsetHeight)+12;[s,a].forEach((u,d)=>{const E=e[d];u&&E&&(u.style.height=E.height,u.style.flex=E.flex,u.style.overflowY=E.overflowY)}),a.scrollTop=r,!(Math.abs(c-fa)<=2&&N===wa)&&(fa=c,wa=N,k.broadcast.sendMessage(ta,{tipo:"painel-altura",altura:c,guia:N,token:L,instancia:Wt},{destination:"LOCAL"}).catch(()=>{}))})}let _a=0;const A=Kt;function Zt(o,s){var e;const a=o&&o.type==="IMAGE"?(e=o.image)==null?void 0:e.url:void 0;return a?`<img class="retrato" src="${A(a)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${A(s.slice(0,1).toUpperCase())}</span>`}let W="jogo",S="",Aa="",O=Vt(),V=0,J="",Ta=null,j=null,la=null,Z="",ca=null,da=null,aa=null;async function ao(){if(da)return da;const s=(await k.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role}));return s.length&&(da=s),s}async function to(){return aa||(aa=await zt(),aa)}function at(){return ca||(k.player.getName().then(o=>{o&&(ca=o)}).catch(()=>{}),"Jogador")}let ua=null,Q="",X="",Sa=!1,na=null,m=null;const oo=o=>({tokenId:o,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",atributoRestritoPersonalizado:null,origem:ka[0],origemCustom:"",profissao:Ra[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let C=null;const ea=(o,s)=>o==="Personalizada…"?s.trim():o,tt=o=>["ancestralidade","origem","profissao"].every(s=>ea(o[s],o[`${s}Custom`])!=="")&&$a(o)!==void 0,$a=o=>gt(o.ancestralidade,o.atributoRestritoPersonalizado,o.ancestralidade==="Personalizada…");function za(o,s){return[...o.values()].filter(a=>a.layer==="CHARACTER").filter(a=>{var e;return ma(a,ba(a),s,((e=F(a))==null?void 0:e.tipo)??null)}).sort((a,e)=>(a.name||"").localeCompare(e.name||"","pt-BR"))}function eo(o,s){var e;const a=o.type==="IMAGE"?(e=o.image)==null?void 0:e.url:void 0;return a?`<img class="ficha-token" src="${A(a)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${A(s.slice(0,1).toUpperCase())}</span>`}function pa(o,s,a,e,r){return`<label class="ficha-rotulo">${s}</label>
  <select class="ficha-campo" data-identidade="${o}">
    ${[...a,"Personalizada…"].map(c=>`<option ${c===e?"selected":""}>${A(c)}</option>`).join("")}
  </select>
  ${e==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${o}"
        maxlength="${_}"
        placeholder="Escreva a sua opção" value="${A(r)}" />`:""}`}function so(o,s){(!m||m.tokenId!==o.id)&&(m=oo(o.id));const a=m;s.papel!=="GM"&&(a.tipo!=="jogador"||a.nivel!==1)&&(a.tipo="jogador",a.nivel=1,a.passo=Math.min(a.passo,4));const e=a.tipo==="ameaca"&&a.nivel>1?5:4,r=`<div class="criacao-passos">${Array.from({length:e},($,l)=>`<i class="${l<a.passo?"on":""}"></i>`).join("")}</div>`;let c="";if(a.passo===1)c=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${A(o.name||"token")}.</p>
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
    ${pa("profissao","Profissão",Ra,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${Oa.map(($,l)=>`<option value="${l}" ${a.kit===l?"selected":""}>${A($.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const $=ea(a.ancestralidade,a.ancestralidadeCustom),l=$a(a)??null,g=1-ga(a.atributos);c=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">1 ponto de ancestralidade${l?`; ${l} é o restrito de ${A($)} e não recebe esse ponto — nele só entra redistribuição`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${g}</strong></p>
    <div class="ficha-atributos">${H.map(b=>`
      <div class="ficha-atributo"><span>${b}${b===l?" · restrito":""}</span>
      <b>${a.atributos[b]>0?"+":""}${a.atributos[b]}</b>
      <small>CD ${Ja(a.atributos[b])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${b}" ${vt(a.atributos,b)?"":"disabled"}>−</button>
        <button data-atributo-mais="${b}" ${ft(a.atributos,b,l)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&e===5){const l=ja(a)-a.pontosPv-a.pontosPm,g=Fa(a.nivel),b=ga(a.atributosPares);c=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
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
      <span class="chip">${g-b} restantes</span></div>
      <div class="escolha-4">${H.map(M=>{const v=a.atributos[M]+a.atributosPares[M];return`<button data-evolucao-atributo="${M}"
          ${b>=g||v>=4?"disabled":""}>${M} + (${v>0?"+":""}${v})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const $=et(a),l=Qa($,ot(a),null);c=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${oa[a.categoria]}`}
    · ${A($.ancestralidade)} · ${A($.origem)} · ${A($.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${l.pvMax}</b></div>
      <div>PM<b>${l.pmMax}</b></div><div>PA<b>${l.paMax}</b></div>
      <div>PAr<b>${l.parMax}</b></div>
    </div>
    <p class="ficha-dica">${$t(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${A(Oa[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const u=tt(a),d=$a(a),E=d!==void 0&&Ya(a.atributos,d),q=e<5||a.pontosPv+a.pontosPm===ja(a)&&ga(a.atributosPares)===Fa(a.nivel),f=a.passo===1?!0:a.passo===2?u:a.passo===3?E:q;return`${r}${c}
  ${S?`<div class="mensagem">${A(S)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<e?`<button class="controle principal" data-criacao-avancar ${f?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${f?"":"disabled"}>Criar ficha</button>`}
  </div>`}function ot(o){return{pv:o.atributosPares.FOR+o.atributosPares.DES,pm:o.atributosPares.INT+o.atributosPares.VON}}function et(o){const s={...o.atributos};for(const a of H)s[a]+=o.atributosPares[a];return{tipo:o.tipo,categoria:o.tipo==="ameaca"?o.categoria:null,nivel:o.tipo==="jogador"?1:o.nivel,ancestralidade:ea(o.ancestralidade,o.ancestralidadeCustom),origem:ea(o.origem,o.origemCustom),profissao:ea(o.profissao,o.profissaoCustom),atributos:s,pontosPv:o.pontosPv,pontosPm:o.pontosPm,kit:o.tipo==="jogador"?o.kit:null}}function io(o,s,a){const e=a?"":"disabled",r=(u,d,E,q)=>`
    <span class="mini-recurso" title="${q} ${d}/${E}">
      <span class="mini-rotulo">${q}</span>
      <button class="mini-passo" data-ficha-passo="${o}:${u}:-1" ${e}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${u}"
        style="width:${Math.round(St(d,E)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${o}:${u}"
          value="${d}/${E}" ${e} autocomplete="off" spellcheck="false"
          aria-label="${q} ${d} de ${E}" /></span>
      <button class="mini-passo" data-ficha-passo="${o}:${u}:1" ${e}>+</button>
    </span>`,c=(u,d,E,q)=>`<span class="mini-pips" title="${q} ${d}/${E}">
      <span class="mini-rotulo">${q}</span>${E===0?`<span class="ficha-dica">sem ${q}</span>`:Array.from({length:Math.min(E,6)},(f,$)=>`<button class="mini-pip ${u} ${$<d?"aceso":""}"
            data-ficha-pip="${o}:${u}:${$}" ${e}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${r("pv",s.pv,s.pvMax,"PV")}${r("pm",s.pm,s.pmMax,"PM")}
    <span class="linha-pips">${c("pa",s.pa,s.paMax,"PA")}${c("par",s.par,s.parMax,"PAr")}</span>
  </div>`}function no(o,s){const a=Jt(o);return a.some(e=>e.tipo==="macro")?`<div class="talento-texto-macros">${a.map(e=>e.tipo==="texto"?A(e.texto):`<button class="macro-chip macro-${e.macro.tipo}"
          data-macro-executar="${s}:${e.indice}"
          title="Executar macro">${A(Xt(e.macro))}</button>`).join("")}</div>`:""}function ro(o,s){const a=s?"":"disabled",e=o.talentos.length>=Ca;return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${s&&!e?"":"disabled"}
      title="${e?`Limite de ${Ca} talentos`:"Acrescentar talento"}"
      aria-label="Acrescentar talento">+</button></div>`+o.talentos.map((r,c)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${r.id}" value="${A(r.nome)}"
        maxlength="${_}"
        placeholder="Nome do talento" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${r.id}"
          ${r.nome.trim()||r.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${r.id}" ${c===0||!s?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${r.id}" ${c===o.talentos.length-1||!s?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${r.id}" ${a} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${r.id}"
      maxlength="${ia}"
      placeholder="Texto editável do talento" ${a}>${A(r.texto)}</textarea>
    ${no(r.texto,r.id)}
    <div class="macro-menu">
      <button class="macro-mais" data-macro-menu="${c}" ${a}>+ Macro</button>
      <span class="macro-opcoes" data-macro-opcoes="${c}" hidden>
        <select data-macro-pm-qtd="${c}" aria-label="Quantidade de PM">
          ${[1,2,3,4,5].map(u=>`<option value="${u}">${u} PM</option>`).join("")}
        </select>
        <button data-macro-inserir="${r.id}:${c}:pm" ${a}>Gastar PM</button>
        <select data-macro-atributo="${c}" aria-label="Atributo do teste">
          ${H.map(u=>`<option value="${u}">${u}</option>`).join("")}
        </select>
        <button data-macro-inserir="${r.id}:${c}:teste" ${a}>🎯 Teste</button>
        <select data-macro-dado="${c}" aria-label="Dado do dano/comum">
          ${Za.map(u=>`<option value="${u}" ${u===8?"selected":""}>d${u}</option>`).join("")}
        </select>
        <select data-macro-modo="${c}" aria-label="Dano em alvo ou área">
          <option value="alvo">Alvo</option><option value="area">Área</option>
        </select>
        <select data-macro-ligacao="${c}" aria-label="Ligação do dano ao teste">
          <option value="">sem ligação</option>
          <option value="falha">se falhar</option>
          <option value="falha-critica">se falha crítica</option>
        </select>
        <button data-macro-inserir="${r.id}:${c}:dano" ${a}>💥 Dano</button>
        <button data-macro-inserir="${r.id}:${c}:comum" ${a}>🎲 Comum</button>
      </span>
    </div>
  </div>`).join("")}function lo(o,s){const a=s?"":"disabled",e=o.equipamentos.length>=Ma;return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${s&&!e?"":"disabled"}
      title="${e?`Limite de ${Ma} equipamentos`:"Acrescentar equipamento"}"
      aria-label="Acrescentar equipamento">+</button></div>`+o.equipamentos.map(r=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${r.id}" value="${A(r.nome)}"
      maxlength="${_}" ${a} />
    <button class="iconbtn" data-equip-excluir="${r.id}" ${a} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${r.id}"
    maxlength="${ia}"
    placeholder="Descrição do equipamento" ${a}>${A(r.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+Et.map(({categoria:r,condicao:c})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${r}</b><small>${c}</small></div>
    <select data-riqueza="${r}" ${a}>${qt.map(u=>`<option ${o.riquezas[r]===u?"selected":""}>${u}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${r}"
      ${s&&o.riquezas[r]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${r} (${o.riquezas[r]}) no popup"
      aria-label="Rolar Riqueza ${r}">🎲</button></div>`).join("")}function co(o,s){const a=s?"":"disabled",e=o.notas.length>=ya;return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${s&&!e?"":"disabled"}
      title="${e?`Limite de ${ya} notas`:"Acrescentar nota"}"
      aria-label="Acrescentar nota">+</button></div>`+(o.notas.length?o.notas.map((r,c)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${r.id}" value="${A(r.titulo)}"
        maxlength="${_}"
        placeholder="Título da nota" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${r.id}" ${c===0||!s?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${r.id}" ${c===o.notas.length-1||!s?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${r.id}" ${a} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${r.id}"
      maxlength="${ia}"
      placeholder="Texto da nota" ${a}>${A(r.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function uo(o,s){(!C||C.tokenId!==o.id)&&(C={tokenId:o.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=C,e=s.nivel+1,r=ht(s),c=2-a.pontosPv-a.pontosPm,u=c===0&&(!r||a.atributo!==null);return`<div class="ficha-cartao subida">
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
    ${r?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${H.map(d=>`<button data-subida-atributo="${d}" class="${a.atributo===d?"sel":""}"
        ${s.atributos[d]>=4?"disabled":""}>${d} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      maxlength="${_}"
      value="${A(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      maxlength="${ia}"
      placeholder="Texto editável">${A(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${u?"":"disabled"}>Aplicar N ${e}</button></div>
  </div>`}function po(o,s,a,e=[]){const r=Y("ficha"),c=document.activeElement;if(!Sa&&c&&r.contains(c)&&["INPUT","TEXTAREA","SELECT"].includes(c.tagName))return;Sa=!1;const u=za(o,s);L=pt(L,a,u.map(l=>l.id));const d=L?o.get(L):void 0,E=u.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${u.map(l=>`<option value="${l.id}"
        ${l.id===L?"selected":""}>${A(l.name||"Token")}</option>`).join("")}
    </select>`:"";let q;if(!d)q=`<p class="vazio grande">Nenhum token acessível na cena.
      ${s.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const l=F(d);if(!l)q=so(d,s);else{const g=sa(d)??{...Ct},b=ma(d,g.donoId,s,l.tipo),M=W==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${l.exaustao}</span>${l.vantagem?`<span class="chip chip-vantagem">⭐ Vantagem${b?' <button data-vantagem-remover aria-label="Remover vantagem">×</button>':""}</span>`:""}${l.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem${b?' <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>':""}</span>`:""}</div></div>
          ${ro(l,b)}`:W==="personagem"?(s.papel==="GM"&&l.tipo==="ameaca"?'<p class="ficha-dica">Ameaça: só o mestre acessa (sem dono).</p>':s.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${g.donoId?"":"selected"}>Mestre</option>
            ${e.filter(v=>v.role!=="GM").map(v=>`<option value="${v.id}" ${g.donoId===v.id?"selected":""}>${A(v.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(v=>{const y=v==="ancestralidade"?Xa:v==="origem"?ka:Ra,I=l[v],R=ua===v||!y.includes(I),w=v==="ancestralidade"?"Ancestralidade":v==="origem"?"Origem":"Profissão";return pa(`ficha-${v}`,w,y,R?"Personalizada…":I,R?I:"")+`<textarea class="ficha-campo rp" data-rp="${v}"
              maxlength="${ia}"
              placeholder="RP — como ${w.toLowerCase()} aparece no personagem"
              ${b?"":"disabled"}>${A(l.rp[v])}</textarea>`}).join(""):W==="itens"?lo(l,b):co(l,b);q=`
      <div class="ficha-cabecalho">
        ${eo(d,d.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${A(d.name||"")}"
            maxlength="${_}"
            ${b?"":"disabled"} aria-label="Nome" />
          <span class="sub">${A(l.ancestralidade)} · ${A(l.origem)} · ${A(l.profissao)}</span>
          <span class="sub">${l.tipo==="jogador"?"Jogador":`Ameaça · ${oa[l.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${l.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${b?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${l.xp}/10</span>
            <button data-xp-mais ${b?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${io(d.id,g,b)}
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
      ${mt(l)&&b?uo(d,l):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([v,y])=>`<button data-subguia="${v}" class="${W===v?"on":""}">${y}</button>`).join("")}
      </div>
      ${M}`}}const f=`<div class="ficha">${E}${q}
    ${S&&d&&F(d)?`<div class="mensagem">${A(S)}</div>`:""}</div>`;if(f===Q)return;Q=f;const $=r.scrollTop;r.innerHTML=f,r.scrollTop=$,mo(o,s)}function P(o=!1){Q="",o&&(Sa=!0),z()}function mo(o,s){var M,v,y,I,R,w,Da;const a=Y("ficha"),e=(t,i)=>a.querySelectorAll(t).forEach(n=>n.addEventListener("click",()=>i(n))),r=L?o.get(L):void 0;if((M=a.querySelector("#ficha-token"))==null||M.addEventListener("change",t=>{L=t.target.value,m=null,C=null,S="",P(!0)}),!r)return;const c=r.id,u=r,d=async(t,i="Só o dono do token ou o mestre edita esta ficha.")=>{const n=await Pa(c,(p,h)=>p?t(p,h):null,s).catch(()=>({ok:!1,truncou:!1}));S=n.ok?n.truncou?"Texto longo demais: foi truncado no limite da ficha.":"":i,P()},E=async t=>{S=await Dt(c,t,s).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",P()};e("[data-criacao-tipo]",t=>{m&&(m.tipo=t.dataset.criacaoTipo,m.tipo==="jogador"&&(m.nivel=1),P())}),e("[data-criacao-categoria]",t=>{m&&(m.categoria=t.dataset.criacaoCategoria),P()}),e("[data-criacao-restrito]",t=>{m&&(m.atributoRestritoPersonalizado=t.dataset.criacaoRestrito),P()}),(v=a.querySelector("#criacao-nivel"))==null||v.addEventListener("change",t=>{m&&(m.nivel=Math.max(1,Math.min(12,Math.round(Number(t.target.value))||1))),P()}),a.querySelectorAll("[data-identidade]").forEach(t=>t.addEventListener("change",()=>{const i=t.dataset.identidade;if(i.startsWith("ficha-")){const n=i.slice(6);t.value!=="Personalizada…"?(ua=null,d(p=>({ficha:{...p,[n]:t.value}}))):(ua=n,na=i,P(!0));return}m&&(m[i]=t.value,t.value==="Personalizada…"&&(na=i),P(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(t=>{na===t.dataset.identidadeCustom&&(na=null,t.focus(),t.select()),t.addEventListener("input",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")||!m)return;m[`${i}Custom`]=t.value;const n=a.querySelector("[data-criacao-avancar]");n&&(n.disabled=!tt(m))}),t.addEventListener("change",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")){const n=i.slice(6);t.value.trim()&&(ua=null,d(p=>({ficha:{...p,[n]:t.value.trim()}})));return}m&&(m[`${i}Custom`]=t.value)})}),(y=a.querySelector("#criacao-kit"))==null||y.addEventListener("change",t=>{m&&(m.kit=Number(t.target.value))}),e("[data-atributo-mais]",t=>{m&&(m.atributos[t.dataset.atributoMais]+=1),P()}),e("[data-atributo-menos]",t=>{m&&(m.atributos[t.dataset.atributoMenos]-=1),P()}),e("[data-evolucao-pv]",()=>{m&&(m.pontosPv+=1),P()}),e("[data-evolucao-pm]",()=>{m&&(m.pontosPm+=1),P()}),e("[data-evolucao-pv-menos]",()=>{m&&(m.pontosPv-=1),P()}),e("[data-evolucao-pm-menos]",()=>{m&&(m.pontosPm-=1),P()}),e("[data-evolucao-atributo]",t=>{m&&(m.atributosPares[t.dataset.evolucaoAtributo]+=1),P()}),e("[data-evolucao-refazer]",()=>{m&&(m.pontosPv=0,m.pontosPm=0,m.atributosPares={FOR:0,DES:0,INT:0,VON:0}),P()}),e("[data-criacao-voltar]",()=>{m&&(m.passo-=1),P()}),e("[data-criacao-avancar]",()=>{m&&(m.passo+=1),S="",P()}),e("[data-criacao-criar]",async()=>{if(!m)return;const t=m,i=et(t),n=$a(t);if(n===void 0||!Ya(t.atributos,n)){S="Confira os atributos: 1 ponto de ancestralidade fora do restrito (redistribuição pode ir nele).",P();return}if(!xt(i,s.papel)){S="Só o mestre cria Ameaça ou ficha acima do N1.",P();return}let p=!1;const h=await Pa(c,(x,T)=>{if(x)return null;p=i.tipo==="ameaca"&&!!T.donoId;const G=i.tipo==="ameaca"?null:T.donoId??(s.papel==="PLAYER"?s.id:null);return{ficha:Pt(i),recursos:Qa(i,ot(t),G)}},s).catch(()=>({ok:!1,truncou:!1}));S=h.ok?p?"Ameaça criada sem dono: só o mestre acessa a ficha dela.":"":"Não deu para criar: a ficha já existe ou sem permissão.",h.ok&&(m=null),P()}),e("[data-subguia]",t=>{W=t.dataset.subguia,P()}),(I=a.querySelector("#ficha-dono"))==null||I.addEventListener("change",t=>{const i=t.target.value||null;d((n,p)=>({ficha:n,recursos:{...p,donoId:i}}))}),(R=a.querySelector("#ficha-nome"))==null||R.addEventListener("change",t=>{const i=t.target.value;d(n=>({ficha:n,nome:i}))}),e("[data-xp-mais]",()=>d(t=>({ficha:{...t,xp:t.xp+1}}))),e("[data-xp-menos]",()=>d(t=>({ficha:{...t,xp:Math.max(0,t.xp-1)}}))),e("[data-exaustao-mais]",()=>d(t=>({ficha:{...t,exaustao:t.exaustao+1}}))),e("[data-exaustao-menos]",()=>d(t=>({ficha:{...t,exaustao:Math.max(0,t.exaustao-1)}}))),e("[data-ficha-passo]",t=>{const[,i,n]=t.dataset.fichaPasso.split(":");E(p=>Nt(p,i,Number(n)))}),e("[data-ficha-pip]",t=>{const[,i,n]=t.dataset.fichaPip.split(":");E(p=>kt(p,i,Number(n)))}),a.querySelectorAll("[data-ficha-valor]").forEach(t=>{let i=!1;const n=()=>{if(i)return;i=!0;const[,p]=t.dataset.fichaValor.split(":"),h=t.value;t.blur(),E(x=>Rt(x,p,h)??x)};t.addEventListener("keydown",p=>{p.key==="Enter"&&(p.preventDefault(),n()),p.key==="Escape"&&(i=!0,t.blur(),P())}),t.addEventListener("blur",n)}),e("[data-talento-mostrar]",async t=>{var B,D;const i=t.dataset.talentoMostrar,p=(await Wa()).get(c),h=F(p),x=h==null?void 0:h.talentos.find(st=>st.id===i);if(!p||!h||!x)return;if(!ma(p,ba(p),s,h.tipo)){S="Você não acessa esta ficha.",P();return}const T=(B=a.querySelector(`[data-talento-nome="${i}"]`))==null?void 0:B.value,G=(D=a.querySelector(`[data-talento-texto="${i}"]`))==null?void 0:D.value,K=(T??x.nome).trim(),U=G??x.texto,ha=K||"Talento";await k.broadcast.sendMessage(ta,{tipo:"talento-balao",tokenId:c,titulo:ha,texto:U,registrarLog:!0},{destination:"LOCAL"}).catch(()=>{})});const q=t=>d(i=>({ficha:{...i,talentos:t([...i.talentos])}}));e("[data-talento-mais]",()=>q(t=>t.length>=Ca?t:[...t,{id:xa("talento"),nome:"",texto:""}])),e("[data-talento-excluir]",t=>q(i=>i.filter(n=>n.id!==t.dataset.talentoExcluir)));const f=(t,i)=>q(n=>{const p=n.findIndex(x=>x.id===t),h=p+i;return p<0||h<0||h>=n.length||([n[h],n[p]]=[n[p],n[h]]),n});e("[data-talento-cima]",t=>f(t.dataset.talentoCima,-1)),e("[data-talento-baixo]",t=>f(t.dataset.talentoBaixo,1)),e("[data-vantagem-remover]",()=>d(t=>({ficha:{...t,vantagem:!1}}))),e("[data-desvantagem-remover]",()=>d(t=>({ficha:{...t,desvantagem:!1}}))),e("[data-macro-menu]",t=>{const i=a.querySelector(`[data-macro-opcoes="${t.dataset.macroMenu}"]`);i&&(i.hidden=!i.hidden)}),e("[data-macro-inserir]",t=>{const[i,n,p]=t.dataset.macroInserir.split(":"),h=Number(n),x=a.querySelector(`[data-talento-texto="${i}"]`);if(!x)return;const T=B=>{var D;return((D=a.querySelector(B))==null?void 0:D.value)??""},G=p==="pm"?{tipo:"pm",quantidade:Number(T(`[data-macro-pm-qtd="${h}"]`))||1}:p==="teste"?{tipo:"teste",atributo:T(`[data-macro-atributo="${h}"]`)||"FOR"}:p==="dano"?{tipo:"dano",faces:Number(T(`[data-macro-dado="${h}"]`))||8,dados:1,area:T(`[data-macro-modo="${h}"]`)==="area",ligacao:T(`[data-macro-ligacao="${h}"]`)||void 0}:{tipo:"comum",faces:Number(T(`[data-macro-dado="${h}"]`))||8,dados:1},K=Qt(G),U=x.selectionStart??x.value.length,ha=x.selectionEnd??U;x.value=x.value.slice(0,U)+K+x.value.slice(ha),x.focus(),x.setSelectionRange(U+K.length,U+K.length),q(B=>B.map(D=>D.id===i?{...D,texto:x.value}:D))}),e("[data-macro-executar]",async t=>{var T,G;t.disabled=!0;const[i,n]=t.dataset.macroExecutar.split(":"),p=((T=a.querySelector(`[data-talento-texto="${i}"]`))==null?void 0:T.value)??"",h=Yt(p),x=h[Number(n)];x&&await k.broadcast.sendMessage(ta,{tipo:"macro-executar",tokenId:c,macro:x,indice:Number(n),macros:h,talentoNome:((G=a.querySelector(`[data-talento-nome="${i}"]`))==null?void 0:G.value)??""},{destination:"LOCAL"}).catch(()=>{})});const $=t=>{var h,x;const i=a.querySelector(`[data-talento-mostrar="${t}"]`);if(!i)return;const n=((h=a.querySelector(`[data-talento-nome="${t}"]`))==null?void 0:h.value)??"",p=((x=a.querySelector(`[data-talento-texto="${t}"]`))==null?void 0:x.value)??"";i.disabled=!(n.trim()||p.trim())};a.querySelectorAll("[data-talento-nome]").forEach(t=>{t.addEventListener("input",()=>$(t.dataset.talentoNome)),t.addEventListener("change",()=>q(i=>i.map(n=>n.id===t.dataset.talentoNome?{...n,nome:t.value}:n)))}),a.querySelectorAll("[data-talento-texto]").forEach(t=>{t.addEventListener("input",()=>$(t.dataset.talentoTexto)),t.addEventListener("change",()=>q(i=>i.map(n=>n.id===t.dataset.talentoTexto?{...n,texto:t.value}:n)))}),a.querySelectorAll("[data-rp]").forEach(t=>t.addEventListener("change",()=>d(i=>({ficha:{...i,rp:{...i.rp,[t.dataset.rp]:t.value}}})))),e("[data-equip-mais]",()=>d(t=>({ficha:{...t,equipamentos:t.equipamentos.length>=Ma?t.equipamentos:[...t.equipamentos,{id:xa("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),e("[data-equip-excluir]",t=>d(i=>({ficha:{...i,equipamentos:i.equipamentos.filter(n=>n.id!==t.dataset.equipExcluir)}}))),a.querySelectorAll("[data-equip-nome]").forEach(t=>t.addEventListener("change",()=>d(i=>({ficha:{...i,equipamentos:i.equipamentos.map(n=>n.id===t.dataset.equipNome?{...n,nome:t.value}:n)}})))),a.querySelectorAll("[data-equip-descricao]").forEach(t=>t.addEventListener("change",()=>d(i=>({ficha:{...i,equipamentos:i.equipamentos.map(n=>n.id===t.dataset.equipDescricao?{...n,descricao:t.value}:n)}})))),a.querySelectorAll("[data-riqueza]").forEach(t=>t.addEventListener("change",()=>{d(i=>({ficha:{...i,riquezas:{...i.riquezas,[Number(t.dataset.riqueza)]:t.value}}})).then(()=>P(!0))}));const l=t=>d(i=>({ficha:{...i,notas:t([...i.notas])}}));e("[data-nota-mais]",()=>l(t=>t.length>=ya?t:[...t,{id:xa("nota"),titulo:"",texto:""}])),e("[data-nota-excluir]",t=>l(i=>i.filter(n=>n.id!==t.dataset.notaExcluir)));const g=(t,i)=>l(n=>{const p=n.findIndex(x=>x.id===t),h=p+i;return p<0||h<0||h>=n.length||([n[h],n[p]]=[n[p],n[h]]),n});e("[data-nota-cima]",t=>g(t.dataset.notaCima,-1)),e("[data-nota-baixo]",t=>g(t.dataset.notaBaixo,1)),a.querySelectorAll("[data-nota-titulo]").forEach(t=>t.addEventListener("change",()=>l(i=>i.map(n=>n.id===t.dataset.notaTitulo?{...n,titulo:t.value}:n)))),a.querySelectorAll("[data-nota-texto]").forEach(t=>t.addEventListener("change",()=>l(i=>i.map(n=>n.id===t.dataset.notaTexto?{...n,texto:t.value}:n))));const b=(t,i={})=>{var p,h;const n=F(u);if(n){if(!ma(u,ba(u),s,n.tipo)){S="Você não acessa esta ficha.",P(!0);return}at(),k.broadcast.sendMessage(ta,{tipo:"abrir-popup-rolagem",tokenId:c,nome:u.name||"Token",atributo:t,atributos:n.atributos,tipoRolagem:i.tipoRolagem??"teste",dadoRiqueza:i.dadoRiqueza??0,categoriaRiqueza:i.categoriaRiqueza??"",riquezas:Object.entries(n.riquezas).filter(([,x])=>x!=="—").map(([x,T])=>`${x}:${T.slice(1)}`).join(","),pa:((p=sa(u))==null?void 0:p.pa)??0,par:((h=sa(u))==null?void 0:h.par)??0,soMestre:!u.visible||n.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};e("[data-atributo-rolar]",t=>b(t.dataset.atributoRolar)),e("[data-riqueza-rolar]",t=>{const i=Number(t.dataset.riquezaRolar),n=F(u),p=n==null?void 0:n.riquezas[i];b(null,{tipoRolagem:"riqueza",dadoRiqueza:p&&p!=="—"?Number(p.slice(1)):0,categoriaRiqueza:String(i)})}),e("[data-subida-pv]",()=>{C&&(C.pontosPv+=1),P()}),e("[data-subida-pm]",()=>{C&&(C.pontosPm+=1),P()}),e("[data-subida-pv-menos]",()=>{C&&(C.pontosPv-=1),P()}),e("[data-subida-pm-menos]",()=>{C&&(C.pontosPm-=1),P()}),e("[data-subida-atributo]",t=>{C&&(C.atributo=t.dataset.subidaAtributo),P()}),(w=a.querySelector("#subida-talento-nome"))==null||w.addEventListener("input",t=>{C&&(C.talentoNome=t.target.value)}),(Da=a.querySelector("#subida-talento-texto"))==null||Da.addEventListener("input",t=>{C&&(C.talentoTexto=t.target.value)}),e("[data-subida-depois]",()=>{C=null,P()}),e("[data-subida-aplicar]",async()=>{var n,p;if(!C)return;const t=C;t.talentoNome=((n=a.querySelector("#subida-talento-nome"))==null?void 0:n.value)??"",t.talentoTexto=((p=a.querySelector("#subida-talento-texto"))==null?void 0:p.value)??"";const i=await Pa(c,(h,x)=>h?At(h,x,t):null,s).catch(()=>({ok:!1,truncou:!1}));S=i.ok?"":"Subida recusada: confira pontos e atributo.",i.ok&&(C=null),P()})}function bo(o,s,a,e){var l;const r=Y("bastidores"),c=za(o,s),u=new Map(e.map(g=>[g.id,g.name])),d=c.filter(g=>(g.name||"").toLowerCase().includes(Aa.trim().toLowerCase())).map(g=>{const b=F(g),M=sa(g),v=Mt(a,g.id),y=ba(g);return`<button class="bastidor-linha" data-bastidor-token="${g.id}">
        ${Zt(g,g.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${A(g.name||"Token")}</span>
          <span class="sub">${b?`${b.tipo==="jogador"?"Jogador":`Ameaça · ${oa[b.categoria??"comum"]}`} · N ${b.nivel}`:"Sem ficha — clique para criar"}
          ${v?` · ${yt(v.grupo)}`:""}
          ${y?` · dono: ${A(u.get(y)??"jogador")}`:" · dono: mestre"}
          ${g.visible?"":" · oculto"}</span>
          ${M?`<span class="sub">PV ${M.pv}/${M.pvMax} · PM ${M.pm}/${M.pmMax} · PA ${M.pa}/${M.paMax} · PAr ${M.par}/${M.parMax}</span>`:""}
        </span>
      </button>`}).join(""),E=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      maxlength="${_}"
      value="${A(Aa)}" autocomplete="off" />
    <p class="ficha-dica">${s.papel==="GM"?`${c.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${d||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(E===X)return;X=E;const q=document.activeElement,f=r.querySelector("#lista-bastidores");if(q&&r.contains(q)&&q.id==="busca-bastidores"&&f){f.innerHTML=d||'<p class="vazio grande">Nenhum token acessível.</p>',Ua(r);return}const $=r.scrollTop;r.innerHTML=E,r.scrollTop=$,(l=r.querySelector("#busca-bastidores"))==null||l.addEventListener("input",g=>{Aa=g.target.value,X="",z()}),Ua(r)}function Ua(o){o.querySelectorAll("[data-bastidor-token]").forEach(s=>s.addEventListener("click",()=>{L=s.dataset.bastidorToken,m=null,C=null,S="",N="ficha",Ia(),fa=0,P()}))}function Na(o,s,a,e){var q;const r=Y("dados");if(o&&s){const f=za(o,s).filter(b=>F(b)),$=bt(a,f.map(b=>b.id)),l=$?o.get($):void 0,g=l?F(l):null;if(Ta=l&&g?{id:l.id,nome:l.name||"Token"}:null,l&&g){const b=sa(l),M={pa:(b==null?void 0:b.pa)??0,par:(b==null?void 0:b.par)??0},v=e?Tt(e,l.id,M):M.par>0?"par":M.pa>0?"pa":null,y={nome:l.name||"Token",valores:g.atributos,riquezasFicha:new Map(Object.entries(g.riquezas).filter(([,R])=>R!=="—").map(([R,w])=>[Number(R),Number(w.slice(1))])),custo:v?{recurso:v==="par"?"PAr":"PA",saldo:M[v]}:null,soMestre:!l.visible||g.tipo==="ameaca"},I=JSON.stringify([l.id,y.nome,y.valores,[...y.riquezasFicha],y.custo,y.soMestre]);if(j&&la===l.id){I!==Z&&(Z=I,j.atualizar(y));return}la=l.id,Z=I,J=`menu-dados:${l.id}`,r.innerHTML="",j=Lt(r,{tokenId:l.id,atributoDefinido:null,livre:!1,travado:!1,tipoInicial:"teste",areaInicial:"",danoModoInicial:null,macroContexto:"",categoriaRiquezaInicial:2,dadoRiquezaInicial:0,modificadorInicial:V,mostrarModificador:!0,selecaoInicial:O,confirmacaoRiqueza:null,confirmarRiquezaExterna:!0,envolverPopup:!1,...y},{onCancelar:()=>j==null?void 0:j.reiniciar(),onFechar:()=>{},onMudou:R=>{O=R.selecao,V=R.modificador,ra()}}),j.desenhar();return}}if(Ta)return;j=null,la=null,Z="";const c=Ga(O)===0,d=`<div class="guia-dados">
    <span class="seletor-dica">Rolagem avulsa — selecione um token com ficha para Teste/Dano/Riqueza</span>
    <span class="seletor-dados">${Za.map(f=>{const $=O[f]??0;return`<span class="seletor-dado">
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
      <strong>${Ft(O,V)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${c?"disabled":""}>🎲 Rolar</button>
  </div>`;if(d===J)return;J=d,r.innerHTML=d;const E=(f,$)=>{O=wt(O,f,$),Na(),ra()};r.querySelectorAll("[data-dado-guia]").forEach(f=>{const $=Number(f.dataset.dadoGuia);f.addEventListener("click",()=>E($,1)),f.addEventListener("contextmenu",l=>{l.preventDefault(),E($,-1)})}),r.querySelectorAll("[data-dado-guia-tirar]").forEach(f=>f.addEventListener("click",()=>E(Number(f.dataset.dadoGuiaTirar),-1))),r.querySelectorAll("[data-modificador]").forEach(f=>f.addEventListener("click",()=>{V=Gt(V,Number(f.dataset.modificador)),Na(),ra()})),(q=r.querySelector("[data-dados-rolar]"))==null||q.addEventListener("click",()=>{Ga(O)!==0&&k.broadcast.sendMessage(ta,{tipo:"abrir-popup-rolagem",tokenId:"",nome:at(),atributo:null,atributos:{},tipoRolagem:"comum",selecao:Object.entries(O).filter(([,f])=>f>0).map(([f,$])=>`${f}:${$}`).join(","),modificador:V,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})})}async function vo(){const o=++_a,s=[Q,X,J],[a,e,r,c,u]=await Promise.all([It(),Wa(),to(),k.player.getSelection(),ao()]);if(o!==_a)return;const d=u.find(q=>q.id===r.id);d!=null&&d.name&&(ca=d.name),N==="ficha"&&po(e,r,c,u),N==="bastidores"&&bo(e,r,a,u),N==="dados"&&Na(e,r,c,a),(s[0]!==Q||s[1]!==X||s[2]!==J||N!==Ha)&&(Ha=N,ra())}let Ea=0,qa=null;async function fo(){var o,s;if(!(Ka(!1,(o=document.activeElement)==null?void 0:o.tagName)&&((s=document.activeElement)!=null&&s.classList.contains("mini-valor"))))try{await Promise.race([Bt("desenhos-painel",vo),new Promise((a,e)=>setTimeout(()=>e(new Error("leitura demorou")),3e3))]),Ea=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),Ea<10&&qa===null&&(Ea+=1,qa=setTimeout(()=>{qa=null,z()},600))}}const $o=dt(fo,50);function z(o=!0){var s,a;Ka(!1,(s=document.activeElement)==null?void 0:s.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))||$o(o)}let Ba=!1;k.onReady(()=>{if(Ba)return;Ba=!0,Ht();let o="";k.scene.onMetadataChange(r=>{const c=rt(r,it,{incluirHistorico:!1});c!==o&&(o=c,z(!1))});let s="";k.scene.items.onChange(r=>{_t("eventos-itens");const c=Ut("impressao-itens",()=>Va.impressao(r,nt,{tokenFichaId:N==="ficha"?L:null}));c!==s&&(s=c,z(!1))});let a="";k.player.onChange(r=>{aa={id:r.id,papel:r.role};const c=lt(r);c!==a&&(a=c,z(!1))});let e="";k.party.onChange(r=>{da=r.map(u=>({id:u.id,name:u.name,role:u.role}));const c=ct(r);c!==e&&(e=c,z(!1))}),k.scene.onReadyChange(r=>{r&&(Va.limpar(),m=null,C=null,S="",Q="",X="",J="",Ta=null,j=null,la=null,Z="",z())}),z()});
