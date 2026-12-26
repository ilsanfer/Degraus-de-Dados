import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as T,c as tt,b as ot,d as W}from"./constantes-C9c2b0A0.js";import{h as et,j as st,k as it,l as nt,c as rt,o as ct,p as ra,M as G,R as Z,A as z,q as wa,r as lt,s as Ha,O as Ma,P as Sa,K as Ra,u as va,v as dt,w as ut,x as La,y as Ia,z as _a,B as pt,C as Ua,D as Pa,E as ta,F as mt,G as bt,H as vt,I as $t,b as $a,J as Aa,L as Ea,N as ft,Q as ht,S as gt}from"./reconciliacao-DMNEwQdH.js";import{$ as Ba,P as xt,b as Pt,J as At,x as Et,a2 as qt,a3 as Ct,a1 as yt}from"./iniciativa-zix7NpxU.js";import{l as Mt,t as Ja,q as St,f as j,r as ca,d as la,e as fa,b as Tt}from"./combate-Cojog9UP.js";import{C as Nt,c as Da,d as Xa,e as kt,p as Rt,f as Lt,s as It,h as Dt}from"./rolador-DLCqH7CE.js";import{e as Ot,c as zt,m as jt,a as Gt}from"./contadores-CSMbTEHT.js";import{i as Vt,r as Ft,t as wt,h as Ht}from"./macros-MQ4-plGD.js";import{e as _t}from"./texto-sentFWZL.js";const Ta=document.getElementById("app"),Oa=rt();document.body.classList.add("painel-plugin");const da=new URLSearchParams(location.search);let S=["ficha","bastidores","dados"].includes(da.get("guia"))?da.get("guia"):"ficha",k=da.get("token")||null;const Ut=da.get("instancia")||"";Ta.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const B=o=>document.getElementById(`guia-${o}`);function Na(){Ta.querySelectorAll("[data-guia]").forEach(o=>{const s=o.dataset.guia===S;o.classList.toggle("ativa",s),o.setAttribute("aria-selected",String(s))}),["ficha","bastidores","dados"].forEach(o=>{B(o).hidden=o!==S})}Ta.querySelectorAll("[data-guia]").forEach(o=>o.addEventListener("click",()=>{S!==o.dataset.guia&&(S=o.dataset.guia,Na(),ua=0,L())}));Na();let ua=0,za=null,ja=null;function qa(o=!1){requestAnimationFrame(()=>{const s=document.querySelector(".painel-shell");if(!s)return;const a=B(S),e=[s,a].map(c=>c?{height:c.style.height,flex:c.style.flex,overflowY:c.style.overflowY}:null),r=a.scrollTop;s.style.height="auto",a.style.height="auto",a.style.flex="0 0 auto",a.style.overflowY="visible";const l=Math.ceil(s.offsetHeight)+12;[s,a].forEach((c,d)=>{const P=e[d];c&&P&&(c.style.height=P.height,c.style.flex=P.flex,c.style.overflowY=P.overflowY)}),a.scrollTop=r,!(Math.abs(l-ua)<=2&&S===za)&&(ua=l,za=S,T.broadcast.sendMessage(W,{tipo:"painel-altura",altura:l,guia:S,token:k,instancia:Ut},{destination:"LOCAL"}).catch(()=>{}))})}let Ga=0;const g=_t;function Bt(o,s){var e;const a=o&&o.type==="IMAGE"?(e=o.image)==null?void 0:e.url:void 0;return a?`<img class="retrato" src="${g(a)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${g(s.slice(0,1).toUpperCase())}</span>`}let Y="jogo",M="",ha="",O=It(),H=0,pa="",ea=null,sa=null,K=null;async function Jt(){if(sa)return sa;const s=(await T.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role}));return s.length&&(sa=s),s}async function Xt(){return K||(K=await St(),K)}function Qa(){return ea||(T.player.getName().then(o=>{o&&(ea=o)}).catch(()=>{}),"Jogador")}let ia=null,U="",_="",Ca=!1,oa=null,m=null;const Qt=o=>({tokenId:o,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",atributoRestritoPersonalizado:null,origem:Ma[0],origemCustom:"",profissao:Sa[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let q=null;const aa=(o,s)=>o==="Personalizada…"?s.trim():o,Ya=o=>["ancestralidade","origem","profissao"].every(s=>aa(o[s],o[`${s}Custom`])!=="")&&ma(o)!==void 0,ma=o=>bt(o.ancestralidade,o.atributoRestritoPersonalizado,o.ancestralidade==="Personalizada…");function Ka(o,s){return[...o.values()].filter(a=>a.layer==="CHARACTER").filter(a=>{var e;return ra(a,la(a),s,((e=j(a))==null?void 0:e.tipo)??null)}).sort((a,e)=>(a.name||"").localeCompare(e.name||"","pt-BR"))}function Yt(o,s){var e;const a=o.type==="IMAGE"?(e=o.image)==null?void 0:e.url:void 0;return a?`<img class="ficha-token" src="${g(a)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${g(s.slice(0,1).toUpperCase())}</span>`}function na(o,s,a,e,r){return`<label class="ficha-rotulo">${s}</label>
  <select class="ficha-campo" data-identidade="${o}">
    ${[...a,"Personalizada…"].map(l=>`<option ${l===e?"selected":""}>${g(l)}</option>`).join("")}
  </select>
  ${e==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${o}"
        maxlength="${G}"
        placeholder="Escreva a sua opção" value="${g(r)}" />`:""}`}function Kt(o,s){(!m||m.tokenId!==o.id)&&(m=Qt(o.id));const a=m;s.papel!=="GM"&&(a.tipo!=="jogador"||a.nivel!==1)&&(a.tipo="jogador",a.nivel=1,a.passo=Math.min(a.passo,4));const e=a.tipo==="ameaca"&&a.nivel>1?5:4,r=`<div class="criacao-passos">${Array.from({length:e},(A,u)=>`<i class="${u<a.passo?"on":""}"></i>`).join("")}</div>`;let l="";if(a.passo===1)l=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${g(o.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      ${s.papel==="GM"?`<button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>`:""}
    </div>
    ${s.papel!=="GM"?'<p class="ficha-dica">Ameaças são criadas pelo mestre.</p>':""}
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(A=>`<button data-criacao-categoria="${A}"
        class="${a.categoria===A?"sel":""}">${Z[A]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)l=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${na("ancestralidade","Ancestralidade",Ha,a.ancestralidade,a.ancestralidadeCustom)}
    ${a.ancestralidade==="Personalizada…"?`
    <label class="ficha-rotulo">Atributo restrito dela</label>
    <div class="escolha-4">${z.map(A=>`<button data-criacao-restrito="${A}"
        class="${a.atributoRestritoPersonalizado===A?"sel":""}">${A}</button>`).join("")}
    </div>
    <p class="ficha-dica">O restrito não recebe o ponto de ancestralidade
    na criação; só ponto de redistribuição. Ao evoluir, sem restrição.</p>`:""}
    ${na("origem","Origem",Ma,a.origem,a.origemCustom)}
    ${na("profissao","Profissão",Sa,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${Ra.map((A,u)=>`<option value="${u}" ${a.kit===u?"selected":""}>${g(A.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const A=aa(a.ancestralidade,a.ancestralidadeCustom),u=ma(a)??null,x=1-va(a.atributos);l=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">1 ponto de ancestralidade${u?`; ${u} é o restrito de ${g(A)} e não recebe esse ponto — nele só entra redistribuição`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${x}</strong></p>
    <div class="ficha-atributos">${z.map($=>`
      <div class="ficha-atributo"><span>${$}${$===u?" · restrito":""}</span>
      <b>${a.atributos[$]>0?"+":""}${a.atributos[$]}</b>
      <small>CD ${wa(a.atributos[$])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${$}" ${dt(a.atributos,$)?"":"disabled"}>−</button>
        <button data-atributo-mais="${$}" ${ut(a.atributos,$,u)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&e===5){const u=La(a)-a.pontosPv-a.pontosPm,x=Ia(a.nivel),$=va(a.atributosPares);l=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${Z[a.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${u} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${u<=0?"disabled":""}>PV + (${a.pontosPv})</button>
        <button data-evolucao-pm ${u<=0?"disabled":""}>PM + (${a.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
        <button data-evolucao-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${x-$} restantes</span></div>
      <div class="escolha-4">${z.map(C=>{const v=a.atributos[C]+a.atributosPares[C];return`<button data-evolucao-atributo="${C}"
          ${$>=x||v>=4?"disabled":""}>${C} + (${v>0?"+":""}${v})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const A=Za(a),u=_a(A,Wa(a),null);l=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${Z[a.categoria]}`}
    · ${g(A.ancestralidade)} · ${g(A.origem)} · ${g(A.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${u.pvMax}</b></div>
      <div>PM<b>${u.pmMax}</b></div><div>PA<b>${u.paMax}</b></div>
      <div>PAr<b>${u.parMax}</b></div>
    </div>
    <p class="ficha-dica">${pt(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${g(Ra[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const c=Ya(a),d=ma(a),P=d!==void 0&&Ua(a.atributos,d),E=e<5||a.pontosPv+a.pontosPm===La(a)&&va(a.atributosPares)===Ia(a.nivel),N=a.passo===1?!0:a.passo===2?c:a.passo===3?P:E;return`${r}${l}
  ${M?`<div class="mensagem">${g(M)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<e?`<button class="controle principal" data-criacao-avancar ${N?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${N?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Wa(o){return{pv:o.atributosPares.FOR+o.atributosPares.DES,pm:o.atributosPares.INT+o.atributosPares.VON}}function Za(o){const s={...o.atributos};for(const a of z)s[a]+=o.atributosPares[a];return{tipo:o.tipo,categoria:o.tipo==="ameaca"?o.categoria:null,nivel:o.tipo==="jogador"?1:o.nivel,ancestralidade:aa(o.ancestralidade,o.ancestralidadeCustom),origem:aa(o.origem,o.origemCustom),profissao:aa(o.profissao,o.profissaoCustom),atributos:s,pontosPv:o.pontosPv,pontosPm:o.pontosPm,kit:o.tipo==="jogador"?o.kit:null}}function Wt(o,s,a){const e=a?"":"disabled",r=(c,d,P,E)=>`
    <span class="mini-recurso" title="${E} ${d}/${P}">
      <span class="mini-rotulo">${E}</span>
      <button class="mini-passo" data-ficha-passo="${o}:${c}:-1" ${e}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${c}"
        style="width:${Math.round(Et(d,P)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${o}:${c}"
          value="${d}/${P}" ${e} autocomplete="off" spellcheck="false"
          aria-label="${E} ${d} de ${P}" /></span>
      <button class="mini-passo" data-ficha-passo="${o}:${c}:1" ${e}>+</button>
    </span>`,l=(c,d,P,E)=>`<span class="mini-pips" title="${E} ${d}/${P}">
      <span class="mini-rotulo">${E}</span>${P===0?`<span class="ficha-dica">sem ${E}</span>`:Array.from({length:Math.min(P,6)},(N,A)=>`<button class="mini-pip ${c} ${A<d?"aceso":""}"
            data-ficha-pip="${o}:${c}:${A}" ${e}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${r("pv",s.pv,s.pvMax,"PV")}${r("pm",s.pm,s.pmMax,"PM")}
    <span class="linha-pips">${l("pa",s.pa,s.paMax,"PA")}${l("par",s.par,s.parMax,"PAr")}</span>
  </div>`}function Zt(o,s){const a=Vt(o);return a.some(e=>e.tipo==="macro")?`<div class="talento-texto-macros">${a.map(e=>e.tipo==="texto"?g(e.texto):`<button class="macro-chip macro-${e.macro.tipo}"
          data-macro-executar="${s}:${e.indice}"
          title="Executar macro">${g(Ft(e.macro))}</button>`).join("")}</div>`:""}function ao(o,s){const a=s?"":"disabled",e=o.talentos.length>=Pa;return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${s&&!e?"":"disabled"}
      title="${e?`Limite de ${Pa} talentos`:"Acrescentar talento"}"
      aria-label="Acrescentar talento">+</button></div>`+o.talentos.map((r,l)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${r.id}" value="${g(r.nome)}"
        maxlength="${G}"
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
      placeholder="Texto editável do talento" ${a}>${g(r.texto)}</textarea>
    ${Zt(r.texto,r.id)}
    <div class="macro-menu">
      <button class="macro-mais" data-macro-menu="${l}" ${a}>+ Macro</button>
      <span class="macro-opcoes" data-macro-opcoes="${l}" hidden>
        <select data-macro-pm-qtd="${l}" aria-label="Quantidade de PM">
          ${[1,2,3,4,5].map(c=>`<option value="${c}">${c} PM</option>`).join("")}
        </select>
        <button data-macro-inserir="${r.id}:${l}:pm" ${a}>Gastar PM</button>
        <select data-macro-atributo="${l}" aria-label="Atributo do teste">
          ${z.map(c=>`<option value="${c}">${c}</option>`).join("")}
        </select>
        <button data-macro-inserir="${r.id}:${l}:teste" ${a}>🎯 Teste</button>
        <select data-macro-dado="${l}" aria-label="Dado do dano/comum">
          ${Xa.map(c=>`<option value="${c}" ${c===8?"selected":""}>d${c}</option>`).join("")}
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
  </div>`).join("")}function to(o,s){const a=s?"":"disabled",e=o.equipamentos.length>=Aa;return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${s&&!e?"":"disabled"}
      title="${e?`Limite de ${Aa} equipamentos`:"Acrescentar equipamento"}"
      aria-label="Acrescentar equipamento">+</button></div>`+o.equipamentos.map(r=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${r.id}" value="${g(r.nome)}"
      maxlength="${G}" ${a} />
    <button class="iconbtn" data-equip-excluir="${r.id}" ${a} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${r.id}"
    maxlength="${ta}"
    placeholder="Descrição do equipamento" ${a}>${g(r.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+ht.map(({categoria:r,condicao:l})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${r}</b><small>${l}</small></div>
    <select data-riqueza="${r}" ${a}>${gt.map(c=>`<option ${o.riquezas[r]===c?"selected":""}>${c}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${r}"
      ${s&&o.riquezas[r]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${r} (${o.riquezas[r]}) no popup"
      aria-label="Rolar Riqueza ${r}">🎲</button></div>`).join("")}function oo(o,s){const a=s?"":"disabled",e=o.notas.length>=Ea;return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${s&&!e?"":"disabled"}
      title="${e?`Limite de ${Ea} notas`:"Acrescentar nota"}"
      aria-label="Acrescentar nota">+</button></div>`+(o.notas.length?o.notas.map((r,l)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${r.id}" value="${g(r.titulo)}"
        maxlength="${G}"
        placeholder="Título da nota" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${r.id}" ${l===0||!s?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${r.id}" ${l===o.notas.length-1||!s?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${r.id}" ${a} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${r.id}"
      maxlength="${ta}"
      placeholder="Texto da nota" ${a}>${g(r.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function eo(o,s){(!q||q.tokenId!==o.id)&&(q={tokenId:o.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=q,e=s.nivel+1,r=mt(s),l=2-a.pontosPv-a.pontosPm,c=l===0&&(!r||a.atributo!==null);return`<div class="ficha-cartao subida">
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
    <div class="escolha-4">${z.map(d=>`<button data-subida-atributo="${d}" class="${a.atributo===d?"sel":""}"
        ${s.atributos[d]>=4?"disabled":""}>${d} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      maxlength="${G}"
      value="${g(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      maxlength="${ta}"
      placeholder="Texto editável">${g(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${c?"":"disabled"}>Aplicar N ${e}</button></div>
  </div>`}function so(o,s,a,e=[]){const r=B("ficha"),l=document.activeElement;if(!Ca&&l&&r.contains(l)&&["INPUT","TEXTAREA","SELECT"].includes(l.tagName))return;Ca=!1;const c=Ka(o,s);k=ct(k,a,c.map(u=>u.id));const d=k?o.get(k):void 0,P=c.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${c.map(u=>`<option value="${u.id}"
        ${u.id===k?"selected":""}>${g(u.name||"Token")}</option>`).join("")}
    </select>`:"";let E;if(!d)E=`<p class="vazio grande">Nenhum token acessível na cena.
      ${s.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const u=j(d);if(!u)E=Kt(d,s);else{const x=ca(d)??{...xt},$=ra(d,x.donoId,s,u.tipo),C=Y==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${u.exaustao}</span>${u.vantagem?`<span class="chip chip-vantagem">⭐ Vantagem${$?' <button data-vantagem-remover aria-label="Remover vantagem">×</button>':""}</span>`:""}${u.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem${$?' <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>':""}</span>`:""}</div></div>
          ${ao(u,$)}`:Y==="personagem"?(s.papel==="GM"&&u.tipo==="ameaca"?'<p class="ficha-dica">Ameaça: só o mestre acessa (sem dono).</p>':s.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${x.donoId?"":"selected"}>Mestre</option>
            ${e.filter(v=>v.role!=="GM").map(v=>`<option value="${v.id}" ${x.donoId===v.id?"selected":""}>${g(v.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(v=>{const R=v==="ancestralidade"?Ha:v==="origem"?Ma:Sa,V=u[v],J=ia===v||!R.includes(V),X=v==="ancestralidade"?"Ancestralidade":v==="origem"?"Origem":"Profissão";return na(`ficha-${v}`,X,R,J?"Personalizada…":V,J?V:"")+`<textarea class="ficha-campo rp" data-rp="${v}"
              maxlength="${ta}"
              placeholder="RP — como ${X.toLowerCase()} aparece no personagem"
              ${$?"":"disabled"}>${g(u.rp[v])}</textarea>`}).join(""):Y==="itens"?to(u,$):oo(u,$);E=`
      <div class="ficha-cabecalho">
        ${Yt(d,d.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${g(d.name||"")}"
            maxlength="${G}"
            ${$?"":"disabled"} aria-label="Nome" />
          <span class="sub">${g(u.ancestralidade)} · ${g(u.origem)} · ${g(u.profissao)}</span>
          <span class="sub">${u.tipo==="jogador"?"Jogador":`Ameaça · ${Z[u.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${u.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${$?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${u.xp}/10</span>
            <button data-xp-mais ${$?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${Wt(d.id,x,$)}
      <div class="ficha-atributos">${z.map(v=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${v}" ${$?"":"disabled"}
          title="Rolar ${v} (abre o popup de rolagem, padrão ${Nt})"
          aria-label="Rolar ${v} ${u.atributos[v]>0?"+":""}${u.atributos[v]} ">
        <span>${v} 🎲</span>
        <b>${u.atributos[v]>0?"+":""}${u.atributos[v]}</b>
        <small>CD ${wa(u.atributos[v])}</small></button>`).join("")}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${u.exaustao>0?`−${u.exaustao} degrau${u.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${$?"":"disabled"}>−</button>
          <b>${u.exaustao}</b>
          <button data-exaustao-mais ${$?"":"disabled"}>+</button>
        </span></div>
      ${lt(u)&&$?eo(d,u):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([v,R])=>`<button data-subguia="${v}" class="${Y===v?"on":""}">${R}</button>`).join("")}
      </div>
      ${C}`}}const N=`<div class="ficha">${P}${E}
    ${M&&d&&j(d)?`<div class="mensagem">${g(M)}</div>`:""}</div>`;if(N===U)return;U=N;const A=r.scrollTop;r.innerHTML=N,r.scrollTop=A,io(o,s)}function h(o=!1){U="",o&&(Ca=!0),L()}function io(o,s){var C,v,R,V,J,X,ka;const a=B("ficha"),e=(t,i)=>a.querySelectorAll(t).forEach(n=>n.addEventListener("click",()=>i(n))),r=k?o.get(k):void 0;if((C=a.querySelector("#ficha-token"))==null||C.addEventListener("change",t=>{k=t.target.value,m=null,q=null,M="",h(!0)}),!r)return;const l=r.id,c=r,d=async(t,i="Só o dono do token ou o mestre edita esta ficha.")=>{const n=await fa(l,(p,b)=>p?t(p,b):null,s).catch(()=>({ok:!1,truncou:!1}));M=n.ok?n.truncou?"Texto longo demais: foi truncado no limite da ficha.":"":i,h()},P=async t=>{M=await Tt(l,t,s).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",h()};e("[data-criacao-tipo]",t=>{m&&(m.tipo=t.dataset.criacaoTipo,m.tipo==="jogador"&&(m.nivel=1),h())}),e("[data-criacao-categoria]",t=>{m&&(m.categoria=t.dataset.criacaoCategoria),h()}),e("[data-criacao-restrito]",t=>{m&&(m.atributoRestritoPersonalizado=t.dataset.criacaoRestrito),h()}),(v=a.querySelector("#criacao-nivel"))==null||v.addEventListener("change",t=>{m&&(m.nivel=Math.max(1,Math.min(12,Math.round(Number(t.target.value))||1))),h()}),a.querySelectorAll("[data-identidade]").forEach(t=>t.addEventListener("change",()=>{const i=t.dataset.identidade;if(i.startsWith("ficha-")){const n=i.slice(6);t.value!=="Personalizada…"?(ia=null,d(p=>({ficha:{...p,[n]:t.value}}))):(ia=n,oa=i,h(!0));return}m&&(m[i]=t.value,t.value==="Personalizada…"&&(oa=i),h(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(t=>{oa===t.dataset.identidadeCustom&&(oa=null,t.focus(),t.select()),t.addEventListener("input",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")||!m)return;m[`${i}Custom`]=t.value;const n=a.querySelector("[data-criacao-avancar]");n&&(n.disabled=!Ya(m))}),t.addEventListener("change",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")){const n=i.slice(6);t.value.trim()&&(ia=null,d(p=>({ficha:{...p,[n]:t.value.trim()}})));return}m&&(m[`${i}Custom`]=t.value)})}),(R=a.querySelector("#criacao-kit"))==null||R.addEventListener("change",t=>{m&&(m.kit=Number(t.target.value))}),e("[data-atributo-mais]",t=>{m&&(m.atributos[t.dataset.atributoMais]+=1),h()}),e("[data-atributo-menos]",t=>{m&&(m.atributos[t.dataset.atributoMenos]-=1),h()}),e("[data-evolucao-pv]",()=>{m&&(m.pontosPv+=1),h()}),e("[data-evolucao-pm]",()=>{m&&(m.pontosPm+=1),h()}),e("[data-evolucao-pv-menos]",()=>{m&&(m.pontosPv-=1),h()}),e("[data-evolucao-pm-menos]",()=>{m&&(m.pontosPm-=1),h()}),e("[data-evolucao-atributo]",t=>{m&&(m.atributosPares[t.dataset.evolucaoAtributo]+=1),h()}),e("[data-evolucao-refazer]",()=>{m&&(m.pontosPv=0,m.pontosPm=0,m.atributosPares={FOR:0,DES:0,INT:0,VON:0}),h()}),e("[data-criacao-voltar]",()=>{m&&(m.passo-=1),h()}),e("[data-criacao-avancar]",()=>{m&&(m.passo+=1),M="",h()}),e("[data-criacao-criar]",async()=>{if(!m)return;const t=m,i=Za(t),n=ma(t);if(n===void 0||!Ua(t.atributos,n)){M="Confira os atributos: 1 ponto de ancestralidade fora do restrito (redistribuição pode ir nele).",h();return}if(!vt(i,s.papel)){M="Só o mestre cria Ameaça ou ficha acima do N1.",h();return}let p=!1;const b=await fa(l,(f,y)=>{if(f)return null;p=i.tipo==="ameaca"&&!!y.donoId;const D=i.tipo==="ameaca"?null:y.donoId??(s.papel==="PLAYER"?s.id:null);return{ficha:$t(i),recursos:_a(i,Wa(t),D)}},s).catch(()=>({ok:!1,truncou:!1}));M=b.ok?p?"Ameaça criada sem dono: só o mestre acessa a ficha dela.":"":"Não deu para criar: a ficha já existe ou sem permissão.",b.ok&&(m=null),h()}),e("[data-subguia]",t=>{Y=t.dataset.subguia,h()}),(V=a.querySelector("#ficha-dono"))==null||V.addEventListener("change",t=>{const i=t.target.value||null;d((n,p)=>({ficha:n,recursos:{...p,donoId:i}}))}),(J=a.querySelector("#ficha-nome"))==null||J.addEventListener("change",t=>{const i=t.target.value;d(n=>({ficha:n,nome:i}))}),e("[data-xp-mais]",()=>d(t=>({ficha:{...t,xp:t.xp+1}}))),e("[data-xp-menos]",()=>d(t=>({ficha:{...t,xp:Math.max(0,t.xp-1)}}))),e("[data-exaustao-mais]",()=>d(t=>({ficha:{...t,exaustao:t.exaustao+1}}))),e("[data-exaustao-menos]",()=>d(t=>({ficha:{...t,exaustao:Math.max(0,t.exaustao-1)}}))),e("[data-ficha-passo]",t=>{const[,i,n]=t.dataset.fichaPasso.split(":");P(p=>qt(p,i,Number(n)))}),e("[data-ficha-pip]",t=>{const[,i,n]=t.dataset.fichaPip.split(":");P(p=>Ct(p,i,Number(n)))}),a.querySelectorAll("[data-ficha-valor]").forEach(t=>{let i=!1;const n=()=>{if(i)return;i=!0;const[,p]=t.dataset.fichaValor.split(":"),b=t.value;t.blur(),P(f=>yt(f,p,b)??f)};t.addEventListener("keydown",p=>{p.key==="Enter"&&(p.preventDefault(),n()),p.key==="Escape"&&(i=!0,t.blur(),h())}),t.addEventListener("blur",n)}),e("[data-talento-mostrar]",async t=>{var w,I;const i=t.dataset.talentoMostrar,p=(await Ja()).get(l),b=j(p),f=b==null?void 0:b.talentos.find(at=>at.id===i);if(!p||!b||!f)return;if(!ra(p,la(p),s,b.tipo)){M="Você não acessa esta ficha.",h();return}const y=(w=a.querySelector(`[data-talento-nome="${i}"]`))==null?void 0:w.value,D=(I=a.querySelector(`[data-talento-texto="${i}"]`))==null?void 0:I.value,Q=(y??f.nome).trim(),F=D??f.texto,ba=Q||"Talento";await T.broadcast.sendMessage(W,{tipo:"talento-balao",tokenId:l,titulo:ba,texto:F,registrarLog:!0},{destination:"LOCAL"}).catch(()=>{})});const E=t=>d(i=>({ficha:{...i,talentos:t([...i.talentos])}}));e("[data-talento-mais]",()=>E(t=>t.length>=Pa?t:[...t,{id:$a("talento"),nome:"",texto:""}])),e("[data-talento-excluir]",t=>E(i=>i.filter(n=>n.id!==t.dataset.talentoExcluir)));const N=(t,i)=>E(n=>{const p=n.findIndex(f=>f.id===t),b=p+i;return p<0||b<0||b>=n.length||([n[b],n[p]]=[n[p],n[b]]),n});e("[data-talento-cima]",t=>N(t.dataset.talentoCima,-1)),e("[data-talento-baixo]",t=>N(t.dataset.talentoBaixo,1)),e("[data-vantagem-remover]",()=>d(t=>({ficha:{...t,vantagem:!1}}))),e("[data-desvantagem-remover]",()=>d(t=>({ficha:{...t,desvantagem:!1}}))),e("[data-macro-menu]",t=>{const i=a.querySelector(`[data-macro-opcoes="${t.dataset.macroMenu}"]`);i&&(i.hidden=!i.hidden)}),e("[data-macro-inserir]",t=>{const[i,n,p]=t.dataset.macroInserir.split(":"),b=Number(n),f=a.querySelector(`[data-talento-texto="${i}"]`);if(!f)return;const y=w=>{var I;return((I=a.querySelector(w))==null?void 0:I.value)??""},D=p==="pm"?{tipo:"pm",quantidade:Number(y(`[data-macro-pm-qtd="${b}"]`))||1}:p==="teste"?{tipo:"teste",atributo:y(`[data-macro-atributo="${b}"]`)||"FOR"}:p==="dano"?{tipo:"dano",faces:Number(y(`[data-macro-dado="${b}"]`))||8,dados:1,area:y(`[data-macro-modo="${b}"]`)==="area",ligacao:y(`[data-macro-ligacao="${b}"]`)||void 0}:{tipo:"comum",faces:Number(y(`[data-macro-dado="${b}"]`))||8,dados:1},Q=wt(D),F=f.selectionStart??f.value.length,ba=f.selectionEnd??F;f.value=f.value.slice(0,F)+Q+f.value.slice(ba),f.focus(),f.setSelectionRange(F+Q.length,F+Q.length),E(w=>w.map(I=>I.id===i?{...I,texto:f.value}:I))}),e("[data-macro-executar]",async t=>{var y,D;t.disabled=!0;const[i,n]=t.dataset.macroExecutar.split(":"),p=((y=a.querySelector(`[data-talento-texto="${i}"]`))==null?void 0:y.value)??"",b=Ht(p),f=b[Number(n)];f&&await T.broadcast.sendMessage(W,{tipo:"macro-executar",tokenId:l,macro:f,indice:Number(n),macros:b,talentoNome:((D=a.querySelector(`[data-talento-nome="${i}"]`))==null?void 0:D.value)??""},{destination:"LOCAL"}).catch(()=>{})});const A=t=>{var b,f;const i=a.querySelector(`[data-talento-mostrar="${t}"]`);if(!i)return;const n=((b=a.querySelector(`[data-talento-nome="${t}"]`))==null?void 0:b.value)??"",p=((f=a.querySelector(`[data-talento-texto="${t}"]`))==null?void 0:f.value)??"";i.disabled=!(n.trim()||p.trim())};a.querySelectorAll("[data-talento-nome]").forEach(t=>{t.addEventListener("input",()=>A(t.dataset.talentoNome)),t.addEventListener("change",()=>E(i=>i.map(n=>n.id===t.dataset.talentoNome?{...n,nome:t.value}:n)))}),a.querySelectorAll("[data-talento-texto]").forEach(t=>{t.addEventListener("input",()=>A(t.dataset.talentoTexto)),t.addEventListener("change",()=>E(i=>i.map(n=>n.id===t.dataset.talentoTexto?{...n,texto:t.value}:n)))}),a.querySelectorAll("[data-rp]").forEach(t=>t.addEventListener("change",()=>d(i=>({ficha:{...i,rp:{...i.rp,[t.dataset.rp]:t.value}}})))),e("[data-equip-mais]",()=>d(t=>({ficha:{...t,equipamentos:t.equipamentos.length>=Aa?t.equipamentos:[...t.equipamentos,{id:$a("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),e("[data-equip-excluir]",t=>d(i=>({ficha:{...i,equipamentos:i.equipamentos.filter(n=>n.id!==t.dataset.equipExcluir)}}))),a.querySelectorAll("[data-equip-nome]").forEach(t=>t.addEventListener("change",()=>d(i=>({ficha:{...i,equipamentos:i.equipamentos.map(n=>n.id===t.dataset.equipNome?{...n,nome:t.value}:n)}})))),a.querySelectorAll("[data-equip-descricao]").forEach(t=>t.addEventListener("change",()=>d(i=>({ficha:{...i,equipamentos:i.equipamentos.map(n=>n.id===t.dataset.equipDescricao?{...n,descricao:t.value}:n)}})))),a.querySelectorAll("[data-riqueza]").forEach(t=>t.addEventListener("change",()=>{d(i=>({ficha:{...i,riquezas:{...i.riquezas,[Number(t.dataset.riqueza)]:t.value}}})).then(()=>h(!0))}));const u=t=>d(i=>({ficha:{...i,notas:t([...i.notas])}}));e("[data-nota-mais]",()=>u(t=>t.length>=Ea?t:[...t,{id:$a("nota"),titulo:"",texto:""}])),e("[data-nota-excluir]",t=>u(i=>i.filter(n=>n.id!==t.dataset.notaExcluir)));const x=(t,i)=>u(n=>{const p=n.findIndex(f=>f.id===t),b=p+i;return p<0||b<0||b>=n.length||([n[b],n[p]]=[n[p],n[b]]),n});e("[data-nota-cima]",t=>x(t.dataset.notaCima,-1)),e("[data-nota-baixo]",t=>x(t.dataset.notaBaixo,1)),a.querySelectorAll("[data-nota-titulo]").forEach(t=>t.addEventListener("change",()=>u(i=>i.map(n=>n.id===t.dataset.notaTitulo?{...n,titulo:t.value}:n)))),a.querySelectorAll("[data-nota-texto]").forEach(t=>t.addEventListener("change",()=>u(i=>i.map(n=>n.id===t.dataset.notaTexto?{...n,texto:t.value}:n))));const $=(t,i={})=>{var p,b;const n=j(c);if(n){if(!ra(c,la(c),s,n.tipo)){M="Você não acessa esta ficha.",h(!0);return}Qa(),T.broadcast.sendMessage(W,{tipo:"abrir-popup-rolagem",tokenId:l,nome:c.name||"Token",atributo:t,atributos:n.atributos,tipoRolagem:i.tipoRolagem??"teste",dadoRiqueza:i.dadoRiqueza??0,categoriaRiqueza:i.categoriaRiqueza??"",riquezas:Object.entries(n.riquezas).filter(([,f])=>f!=="—").map(([f,y])=>`${f}:${y.slice(1)}`).join(","),pa:((p=ca(c))==null?void 0:p.pa)??0,par:((b=ca(c))==null?void 0:b.par)??0,soMestre:!c.visible||n.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};e("[data-atributo-rolar]",t=>$(t.dataset.atributoRolar)),e("[data-riqueza-rolar]",t=>{const i=Number(t.dataset.riquezaRolar),n=j(c),p=n==null?void 0:n.riquezas[i];$(null,{tipoRolagem:"riqueza",dadoRiqueza:p&&p!=="—"?Number(p.slice(1)):0,categoriaRiqueza:String(i)})}),e("[data-subida-pv]",()=>{q&&(q.pontosPv+=1),h()}),e("[data-subida-pm]",()=>{q&&(q.pontosPm+=1),h()}),e("[data-subida-pv-menos]",()=>{q&&(q.pontosPv-=1),h()}),e("[data-subida-pm-menos]",()=>{q&&(q.pontosPm-=1),h()}),e("[data-subida-atributo]",t=>{q&&(q.atributo=t.dataset.subidaAtributo),h()}),(X=a.querySelector("#subida-talento-nome"))==null||X.addEventListener("input",t=>{q&&(q.talentoNome=t.target.value)}),(ka=a.querySelector("#subida-talento-texto"))==null||ka.addEventListener("input",t=>{q&&(q.talentoTexto=t.target.value)}),e("[data-subida-depois]",()=>{q=null,h()}),e("[data-subida-aplicar]",async()=>{var n,p;if(!q)return;const t=q;t.talentoNome=((n=a.querySelector("#subida-talento-nome"))==null?void 0:n.value)??"",t.talentoTexto=((p=a.querySelector("#subida-talento-texto"))==null?void 0:p.value)??"";const i=await fa(l,(b,f)=>b?ft(b,f,t):null,s).catch(()=>({ok:!1,truncou:!1}));M=i.ok?"":"Subida recusada: confira pontos e atributo.",i.ok&&(q=null),h()})}function no(o,s,a,e){var u;const r=B("bastidores"),l=Ka(o,s),c=new Map(e.map(x=>[x.id,x.name])),d=l.filter(x=>(x.name||"").toLowerCase().includes(ha.trim().toLowerCase())).map(x=>{const $=j(x),C=ca(x),v=Pt(a,x.id),R=la(x);return`<button class="bastidor-linha" data-bastidor-token="${x.id}">
        ${Bt(x,x.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${g(x.name||"Token")}</span>
          <span class="sub">${$?`${$.tipo==="jogador"?"Jogador":`Ameaça · ${Z[$.categoria??"comum"]}`} · N ${$.nivel}`:"Sem ficha — clique para criar"}
          ${v?` · ${At(v.grupo)}`:""}
          ${R?` · dono: ${g(c.get(R)??"jogador")}`:" · dono: mestre"}
          ${x.visible?"":" · oculto"}</span>
          ${C?`<span class="sub">PV ${C.pv}/${C.pvMax} · PM ${C.pm}/${C.pmMax} · PA ${C.pa}/${C.paMax} · PAr ${C.par}/${C.parMax}</span>`:""}
        </span>
      </button>`}).join(""),P=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      maxlength="${G}"
      value="${g(ha)}" autocomplete="off" />
    <p class="ficha-dica">${s.papel==="GM"?`${l.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${d||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(P===_)return;_=P;const E=document.activeElement,N=r.querySelector("#lista-bastidores");if(E&&r.contains(E)&&E.id==="busca-bastidores"&&N){N.innerHTML=d||'<p class="vazio grande">Nenhum token acessível.</p>',Va(r);return}const A=r.scrollTop;r.innerHTML=P,r.scrollTop=A,(u=r.querySelector("#busca-bastidores"))==null||u.addEventListener("input",x=>{ha=x.target.value,_="",L()}),Va(r)}function Va(o){o.querySelectorAll("[data-bastidor-token]").forEach(s=>s.addEventListener("click",()=>{k=s.dataset.bastidorToken,m=null,q=null,M="",S="ficha",Na(),ua=0,h()}))}function ya(){var l;const o=B("dados"),s=Da(O)===0,e=`<div class="guia-dados">
    <span class="seletor-dados">${Xa.map(c=>{const d=O[c]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${c}"
          data-dado-guia="${c}"
          style="background:${kt[c]}"
          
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
      <span>modificador <strong>${H>0?"+":""}${H}</strong></span>
      <button class="iconbtn" data-modificador="1"
        
        aria-label="Aumentar o modificador">+</button>
    </span>
    <span class="seletor-previa">Conjunto:
      <strong>${Rt(O,H)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${s?"disabled":""}>🎲 Rolar</button>
  </div>`;if(e===pa)return;pa=e,o.innerHTML=e;const r=(c,d)=>{O=Dt(O,c,d),ya(),qa()};o.querySelectorAll("[data-dado-guia]").forEach(c=>{const d=Number(c.dataset.dadoGuia);c.addEventListener("click",()=>r(d,1)),c.addEventListener("contextmenu",P=>{P.preventDefault(),r(d,-1)})}),o.querySelectorAll("[data-dado-guia-tirar]").forEach(c=>c.addEventListener("click",()=>r(Number(c.dataset.dadoGuiaTirar),-1))),o.querySelectorAll("[data-modificador]").forEach(c=>c.addEventListener("click",()=>{H=Lt(H,Number(c.dataset.modificador)),ya(),qa()})),(l=o.querySelector("[data-dados-rolar]"))==null||l.addEventListener("click",()=>{Da(O)!==0&&T.broadcast.sendMessage(W,{tipo:"abrir-popup-rolagem",tokenId:"",nome:Qa(),atributo:null,atributos:{},tipoRolagem:"comum",selecao:Object.entries(O).filter(([,c])=>c>0).map(([c,d])=>`${c}:${d}`).join(","),modificador:H,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})})}async function ro(){const o=++Ga,s=[U,_,pa],[a,e,r,l,c]=await Promise.all([Mt(),Ja(),Xt(),T.player.getSelection(),Jt()]);if(o!==Ga)return;const d=c.find(E=>E.id===r.id);d!=null&&d.name&&(ea=d.name),S==="ficha"&&so(e,r,l,c),S==="bastidores"&&no(e,r,a,c),S==="dados"&&ya(),(s[0]!==U||s[1]!==_||s[2]!==pa||S!==ja)&&(ja=S,qa())}let ga=0,xa=null;async function co(){var o,s;if(!(Ba(!1,(o=document.activeElement)==null?void 0:o.tagName)&&((s=document.activeElement)!=null&&s.classList.contains("mini-valor"))))try{await Promise.race([Gt("desenhos-painel",ro),new Promise((a,e)=>setTimeout(()=>e(new Error("leitura demorou")),3e3))]),ga=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),ga<10&&xa===null&&(ga+=1,xa=setTimeout(()=>{xa=null,L()},600))}}const lo=nt(co,50);function L(o=!0){var s,a;Ba(!1,(s=document.activeElement)==null?void 0:s.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))||lo(o)}let Fa=!1;T.onReady(()=>{if(Fa)return;Fa=!0,Ot();let o="";T.scene.onMetadataChange(r=>{const l=et(r,tt,{incluirHistorico:!1});l!==o&&(o=l,L(!1))});let s="";T.scene.items.onChange(r=>{zt("eventos-itens");const l=jt("impressao-itens",()=>Oa.impressao(r,ot,{tokenFichaId:S==="ficha"?k:null}));l!==s&&(s=l,L(!1))});let a="";T.player.onChange(r=>{K={id:r.id,papel:r.role};const l=st(r);l!==a&&(a=l,L(!1))});let e="";T.party.onChange(r=>{sa=r.map(c=>({id:c.id,name:c.name,role:c.role}));const l=it(r);l!==e&&(e=l,L(!1))}),T.scene.onReadyChange(r=>{r&&(Oa.limpar(),m=null,q=null,M="",U="",_="",L())}),L()});
