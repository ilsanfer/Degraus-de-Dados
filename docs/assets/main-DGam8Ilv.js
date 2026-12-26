import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as N,c as ot,b as et,d as Z}from"./constantes-BAbChU5F.js";import{h as st,j as it,k as nt,l as rt,c as ct,o as lt,p as la,M as G,R as aa,A as j,q as _a,r as dt,s as ut,u as Ua,O as Sa,P as Ta,K as Ia,v as $a,w as pt,x as mt,y as Da,z as Oa,B as Ba,C as bt,D as Ja,E as Aa,F as ea,G as vt,H as $t,I as ft,J as ht,b as fa,L as Ea,N as qa,Q as gt,S as xt,T as Pt}from"./reconciliacao-IJyGko0Z.js";import{$ as Xa,P as At,b as Et,J as qt,x as Ct,a2 as yt,a3 as Mt,a1 as St}from"./iniciativa-zix7NpxU.js";import{l as Tt,t as Qa,q as Nt,f as O,r as da,d as ua,e as ha,b as kt}from"./combate-jy-V7kKG.js";import{C as Rt,c as za,d as Ya,e as Lt,p as It,f as Dt,s as Ot,h as zt}from"./rolador-DLCqH7CE.js";import{e as jt,c as Gt,m as Vt,a as Ft}from"./contadores-CSMbTEHT.js";import{i as wt,r as Ht,t as _t,h as Ut}from"./macros-MQ4-plGD.js";import{e as Bt}from"./texto-sentFWZL.js";const Na=document.getElementById("app"),ja=ct();document.body.classList.add("painel-plugin");const pa=new URLSearchParams(location.search);let T=["ficha","bastidores","dados"].includes(pa.get("guia"))?pa.get("guia"):"ficha",k=pa.get("token")||null;const Jt=pa.get("instancia")||"";Na.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const B=o=>document.getElementById(`guia-${o}`);function ka(){Na.querySelectorAll("[data-guia]").forEach(o=>{const s=o.dataset.guia===T;o.classList.toggle("ativa",s),o.setAttribute("aria-selected",String(s))}),["ficha","bastidores","dados"].forEach(o=>{B(o).hidden=o!==T})}Na.querySelectorAll("[data-guia]").forEach(o=>o.addEventListener("click",()=>{T!==o.dataset.guia&&(T=o.dataset.guia,ka(),ma=0,L())}));ka();let ma=0,Ga=null,Va=null;function Ca(o=!1){requestAnimationFrame(()=>{const s=document.querySelector(".painel-shell");if(!s)return;const a=B(T),e=[s,a].map(d=>d?{height:d.style.height,flex:d.style.flex,overflowY:d.style.overflowY}:null),r=a.scrollTop;s.style.height="auto",a.style.height="auto",a.style.flex="0 0 auto",a.style.overflowY="visible";const c=Math.ceil(s.offsetHeight)+12;[s,a].forEach((d,u)=>{const A=e[u];d&&A&&(d.style.height=A.height,d.style.flex=A.flex,d.style.overflowY=A.overflowY)}),a.scrollTop=r,!(Math.abs(c-ma)<=2&&T===Ga)&&(ma=c,Ga=T,N.broadcast.sendMessage(Z,{tipo:"painel-altura",altura:c,guia:T,token:k,instancia:Jt},{destination:"LOCAL"}).catch(()=>{}))})}let Fa=0;const h=Bt;function Xt(o,s){var e;const a=o&&o.type==="IMAGE"?(e=o.image)==null?void 0:e.url:void 0;return a?`<img class="retrato" src="${h(a)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${h(s.slice(0,1).toUpperCase())}</span>`}let Y="jogo",S="",ga="",z=Ot(),H=0,oa="",K=null,ia=null,na=null,W=null;async function Qt(){if(na)return na;const s=(await N.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role}));return s.length&&(na=s),s}async function Yt(){return W||(W=await Nt(),W)}function Ka(){return ia||(N.player.getName().then(o=>{o&&(ia=o)}).catch(()=>{}),"Jogador")}let ra=null,U="",_="",ya=!1,sa=null,b=null;const Kt=o=>({tokenId:o,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",atributoRestritoPersonalizado:null,origem:Sa[0],origemCustom:"",profissao:Ta[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let C=null;const ta=(o,s)=>o==="Personalizada…"?s.trim():o,Wa=o=>["ancestralidade","origem","profissao"].every(s=>ta(o[s],o[`${s}Custom`])!=="")&&ba(o)!==void 0,ba=o=>$t(o.ancestralidade,o.atributoRestritoPersonalizado,o.ancestralidade==="Personalizada…");function Ra(o,s){return[...o.values()].filter(a=>a.layer==="CHARACTER").filter(a=>{var e;return la(a,ua(a),s,((e=O(a))==null?void 0:e.tipo)??null)}).sort((a,e)=>(a.name||"").localeCompare(e.name||"","pt-BR"))}function Wt(o,s){var e;const a=o.type==="IMAGE"?(e=o.image)==null?void 0:e.url:void 0;return a?`<img class="ficha-token" src="${h(a)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${h(s.slice(0,1).toUpperCase())}</span>`}function ca(o,s,a,e,r){return`<label class="ficha-rotulo">${s}</label>
  <select class="ficha-campo" data-identidade="${o}">
    ${[...a,"Personalizada…"].map(c=>`<option ${c===e?"selected":""}>${h(c)}</option>`).join("")}
  </select>
  ${e==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${o}"
        maxlength="${G}"
        placeholder="Escreva a sua opção" value="${h(r)}" />`:""}`}function Zt(o,s){(!b||b.tokenId!==o.id)&&(b=Kt(o.id));const a=b;s.papel!=="GM"&&(a.tipo!=="jogador"||a.nivel!==1)&&(a.tipo="jogador",a.nivel=1,a.passo=Math.min(a.passo,4));const e=a.tipo==="ameaca"&&a.nivel>1?5:4,r=`<div class="criacao-passos">${Array.from({length:e},(f,l)=>`<i class="${l<a.passo?"on":""}"></i>`).join("")}</div>`;let c="";if(a.passo===1)c=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${h(o.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      ${s.papel==="GM"?`<button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>`:""}
    </div>
    ${s.papel!=="GM"?'<p class="ficha-dica">Ameaças são criadas pelo mestre.</p>':""}
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(f=>`<button data-criacao-categoria="${f}"
        class="${a.categoria===f?"sel":""}">${aa[f]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)c=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${ca("ancestralidade","Ancestralidade",Ua,a.ancestralidade,a.ancestralidadeCustom)}
    ${a.ancestralidade==="Personalizada…"?`
    <label class="ficha-rotulo">Atributo restrito dela</label>
    <div class="escolha-4">${j.map(f=>`<button data-criacao-restrito="${f}"
        class="${a.atributoRestritoPersonalizado===f?"sel":""}">${f}</button>`).join("")}
    </div>
    <p class="ficha-dica">O restrito não recebe o ponto de ancestralidade
    na criação; só ponto de redistribuição. Ao evoluir, sem restrição.</p>`:""}
    ${ca("origem","Origem",Sa,a.origem,a.origemCustom)}
    ${ca("profissao","Profissão",Ta,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${Ia.map((f,l)=>`<option value="${l}" ${a.kit===l?"selected":""}>${h(f.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const f=ta(a.ancestralidade,a.ancestralidadeCustom),l=ba(a)??null,E=1-$a(a.atributos);c=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">1 ponto de ancestralidade${l?`; ${l} é o restrito de ${h(f)} e não recebe esse ponto — nele só entra redistribuição`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${E}</strong></p>
    <div class="ficha-atributos">${j.map(g=>`
      <div class="ficha-atributo"><span>${g}${g===l?" · restrito":""}</span>
      <b>${a.atributos[g]>0?"+":""}${a.atributos[g]}</b>
      <small>CD ${_a(a.atributos[g])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${g}" ${pt(a.atributos,g)?"":"disabled"}>−</button>
        <button data-atributo-mais="${g}" ${mt(a.atributos,g,l)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&e===5){const l=Da(a)-a.pontosPv-a.pontosPm,E=Oa(a.nivel),g=$a(a.atributosPares);c=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${aa[a.categoria]}: distribua os pontos de PV/PM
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
      <span class="chip">${E-g} restantes</span></div>
      <div class="escolha-4">${j.map(y=>{const $=a.atributos[y]+a.atributosPares[y];return`<button data-evolucao-atributo="${y}"
          ${g>=E||$>=4?"disabled":""}>${y} + (${$>0?"+":""}${$})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const f=at(a),l=Ba(f,Za(a),null);c=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${aa[a.categoria]}`}
    · ${h(f.ancestralidade)} · ${h(f.origem)} · ${h(f.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${l.pvMax}</b></div>
      <div>PM<b>${l.pmMax}</b></div><div>PA<b>${l.paMax}</b></div>
      <div>PAr<b>${l.parMax}</b></div>
    </div>
    <p class="ficha-dica">${bt(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${h(Ia[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const d=Wa(a),u=ba(a),A=u!==void 0&&Ja(a.atributos,u),p=e<5||a.pontosPv+a.pontosPm===Da(a)&&$a(a.atributosPares)===Oa(a.nivel),q=a.passo===1?!0:a.passo===2?d:a.passo===3?A:p;return`${r}${c}
  ${S?`<div class="mensagem">${h(S)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<e?`<button class="controle principal" data-criacao-avancar ${q?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${q?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Za(o){return{pv:o.atributosPares.FOR+o.atributosPares.DES,pm:o.atributosPares.INT+o.atributosPares.VON}}function at(o){const s={...o.atributos};for(const a of j)s[a]+=o.atributosPares[a];return{tipo:o.tipo,categoria:o.tipo==="ameaca"?o.categoria:null,nivel:o.tipo==="jogador"?1:o.nivel,ancestralidade:ta(o.ancestralidade,o.ancestralidadeCustom),origem:ta(o.origem,o.origemCustom),profissao:ta(o.profissao,o.profissaoCustom),atributos:s,pontosPv:o.pontosPv,pontosPm:o.pontosPm,kit:o.tipo==="jogador"?o.kit:null}}function ao(o,s,a){const e=a?"":"disabled",r=(d,u,A,p)=>`
    <span class="mini-recurso" title="${p} ${u}/${A}">
      <span class="mini-rotulo">${p}</span>
      <button class="mini-passo" data-ficha-passo="${o}:${d}:-1" ${e}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${d}"
        style="width:${Math.round(Ct(u,A)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${o}:${d}"
          value="${u}/${A}" ${e} autocomplete="off" spellcheck="false"
          aria-label="${p} ${u} de ${A}" /></span>
      <button class="mini-passo" data-ficha-passo="${o}:${d}:1" ${e}>+</button>
    </span>`,c=(d,u,A,p)=>`<span class="mini-pips" title="${p} ${u}/${A}">
      <span class="mini-rotulo">${p}</span>${A===0?`<span class="ficha-dica">sem ${p}</span>`:Array.from({length:Math.min(A,6)},(q,f)=>`<button class="mini-pip ${d} ${f<u?"aceso":""}"
            data-ficha-pip="${o}:${d}:${f}" ${e}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${r("pv",s.pv,s.pvMax,"PV")}${r("pm",s.pm,s.pmMax,"PM")}
    <span class="linha-pips">${c("pa",s.pa,s.paMax,"PA")}${c("par",s.par,s.parMax,"PAr")}</span>
  </div>`}function to(o,s){const a=wt(o);return a.some(e=>e.tipo==="macro")?`<div class="talento-texto-macros">${a.map(e=>e.tipo==="texto"?h(e.texto):`<button class="macro-chip macro-${e.macro.tipo}"
          data-macro-executar="${s}:${e.indice}"
          title="Executar macro">${h(Ht(e.macro))}</button>`).join("")}</div>`:""}function oo(o,s){const a=s?"":"disabled",e=o.talentos.length>=Aa;return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${s&&!e?"":"disabled"}
      title="${e?`Limite de ${Aa} talentos`:"Acrescentar talento"}"
      aria-label="Acrescentar talento">+</button></div>`+o.talentos.map((r,c)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${r.id}" value="${h(r.nome)}"
        maxlength="${G}"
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
      maxlength="${ea}"
      placeholder="Texto editável do talento" ${a}>${h(r.texto)}</textarea>
    ${to(r.texto,r.id)}
    <div class="macro-menu">
      <button class="macro-mais" data-macro-menu="${c}" ${a}>+ Macro</button>
      <span class="macro-opcoes" data-macro-opcoes="${c}" hidden>
        <select data-macro-pm-qtd="${c}" aria-label="Quantidade de PM">
          ${[1,2,3,4,5].map(d=>`<option value="${d}">${d} PM</option>`).join("")}
        </select>
        <button data-macro-inserir="${r.id}:${c}:pm" ${a}>Gastar PM</button>
        <select data-macro-atributo="${c}" aria-label="Atributo do teste">
          ${j.map(d=>`<option value="${d}">${d}</option>`).join("")}
        </select>
        <button data-macro-inserir="${r.id}:${c}:teste" ${a}>🎯 Teste</button>
        <select data-macro-dado="${c}" aria-label="Dado do dano/comum">
          ${Ya.map(d=>`<option value="${d}" ${d===8?"selected":""}>d${d}</option>`).join("")}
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
  </div>`).join("")}function eo(o,s){const a=s?"":"disabled",e=o.equipamentos.length>=Ea;return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${s&&!e?"":"disabled"}
      title="${e?`Limite de ${Ea} equipamentos`:"Acrescentar equipamento"}"
      aria-label="Acrescentar equipamento">+</button></div>`+o.equipamentos.map(r=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${r.id}" value="${h(r.nome)}"
      maxlength="${G}" ${a} />
    <button class="iconbtn" data-equip-excluir="${r.id}" ${a} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${r.id}"
    maxlength="${ea}"
    placeholder="Descrição do equipamento" ${a}>${h(r.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+xt.map(({categoria:r,condicao:c})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${r}</b><small>${c}</small></div>
    <select data-riqueza="${r}" ${a}>${Pt.map(d=>`<option ${o.riquezas[r]===d?"selected":""}>${d}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${r}"
      ${s&&o.riquezas[r]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${r} (${o.riquezas[r]}) no popup"
      aria-label="Rolar Riqueza ${r}">🎲</button></div>`).join("")}function so(o,s){const a=s?"":"disabled",e=o.notas.length>=qa;return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${s&&!e?"":"disabled"}
      title="${e?`Limite de ${qa} notas`:"Acrescentar nota"}"
      aria-label="Acrescentar nota">+</button></div>`+(o.notas.length?o.notas.map((r,c)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${r.id}" value="${h(r.titulo)}"
        maxlength="${G}"
        placeholder="Título da nota" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${r.id}" ${c===0||!s?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${r.id}" ${c===o.notas.length-1||!s?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${r.id}" ${a} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${r.id}"
      maxlength="${ea}"
      placeholder="Texto da nota" ${a}>${h(r.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function io(o,s){(!C||C.tokenId!==o.id)&&(C={tokenId:o.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=C,e=s.nivel+1,r=vt(s),c=2-a.pontosPv-a.pontosPm,d=c===0&&(!r||a.atributo!==null);return`<div class="ficha-cartao subida">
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
    <div class="escolha-4">${j.map(u=>`<button data-subida-atributo="${u}" class="${a.atributo===u?"sel":""}"
        ${s.atributos[u]>=4?"disabled":""}>${u} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      maxlength="${G}"
      value="${h(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      maxlength="${ea}"
      placeholder="Texto editável">${h(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${d?"":"disabled"}>Aplicar N ${e}</button></div>
  </div>`}function no(o,s,a,e=[]){const r=B("ficha"),c=document.activeElement;if(!ya&&c&&r.contains(c)&&["INPUT","TEXTAREA","SELECT"].includes(c.tagName))return;ya=!1;const d=Ra(o,s);k=lt(k,a,d.map(l=>l.id));const u=k?o.get(k):void 0,A=d.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${d.map(l=>`<option value="${l.id}"
        ${l.id===k?"selected":""}>${h(l.name||"Token")}</option>`).join("")}
    </select>`:"";let p;if(!u)p=`<p class="vazio grande">Nenhum token acessível na cena.
      ${s.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const l=O(u);if(!l)p=Zt(u,s);else{const E=da(u)??{...At},g=la(u,E.donoId,s,l.tipo),y=Y==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${l.exaustao}</span>${l.vantagem?`<span class="chip chip-vantagem">⭐ Vantagem${g?' <button data-vantagem-remover aria-label="Remover vantagem">×</button>':""}</span>`:""}${l.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem${g?' <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>':""}</span>`:""}</div></div>
          ${oo(l,g)}`:Y==="personagem"?(s.papel==="GM"&&l.tipo==="ameaca"?'<p class="ficha-dica">Ameaça: só o mestre acessa (sem dono).</p>':s.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${E.donoId?"":"selected"}>Mestre</option>
            ${e.filter($=>$.role!=="GM").map($=>`<option value="${$.id}" ${E.donoId===$.id?"selected":""}>${h($.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map($=>{const R=$==="ancestralidade"?Ua:$==="origem"?Sa:Ta,V=l[$],J=ra===$||!R.includes(V),X=$==="ancestralidade"?"Ancestralidade":$==="origem"?"Origem":"Profissão";return ca(`ficha-${$}`,X,R,J?"Personalizada…":V,J?V:"")+`<textarea class="ficha-campo rp" data-rp="${$}"
              maxlength="${ea}"
              placeholder="RP — como ${X.toLowerCase()} aparece no personagem"
              ${g?"":"disabled"}>${h(l.rp[$])}</textarea>`}).join(""):Y==="itens"?eo(l,g):so(l,g);p=`
      <div class="ficha-cabecalho">
        ${Wt(u,u.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${h(u.name||"")}"
            maxlength="${G}"
            ${g?"":"disabled"} aria-label="Nome" />
          <span class="sub">${h(l.ancestralidade)} · ${h(l.origem)} · ${h(l.profissao)}</span>
          <span class="sub">${l.tipo==="jogador"?"Jogador":`Ameaça · ${aa[l.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${l.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${g?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${l.xp}/10</span>
            <button data-xp-mais ${g?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${ao(u.id,E,g)}
      <div class="ficha-atributos">${j.map($=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${$}" ${g?"":"disabled"}
          title="Rolar ${$} (abre o popup de rolagem, padrão ${Rt})"
          aria-label="Rolar ${$} ${l.atributos[$]>0?"+":""}${l.atributos[$]} ">
        <span>${$} 🎲</span>
        <b>${l.atributos[$]>0?"+":""}${l.atributos[$]}</b>
        <small>CD ${_a(l.atributos[$])}</small></button>`).join("")}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${l.exaustao>0?`−${l.exaustao} degrau${l.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${g?"":"disabled"}>−</button>
          <b>${l.exaustao}</b>
          <button data-exaustao-mais ${g?"":"disabled"}>+</button>
        </span></div>
      ${dt(l)&&g?io(u,l):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([$,R])=>`<button data-subguia="${$}" class="${Y===$?"on":""}">${R}</button>`).join("")}
      </div>
      ${y}`}}const q=`<div class="ficha">${A}${p}
    ${S&&u&&O(u)?`<div class="mensagem">${h(S)}</div>`:""}</div>`;if(q===U)return;U=q;const f=r.scrollTop;r.innerHTML=q,r.scrollTop=f,ro(o,s)}function P(o=!1){U="",o&&(ya=!0),L()}function ro(o,s){var y,$,R,V,J,X,La;const a=B("ficha"),e=(t,i)=>a.querySelectorAll(t).forEach(n=>n.addEventListener("click",()=>i(n))),r=k?o.get(k):void 0;if((y=a.querySelector("#ficha-token"))==null||y.addEventListener("change",t=>{k=t.target.value,b=null,C=null,S="",P(!0)}),!r)return;const c=r.id,d=r,u=async(t,i="Só o dono do token ou o mestre edita esta ficha.")=>{const n=await ha(c,(m,v)=>m?t(m,v):null,s).catch(()=>({ok:!1,truncou:!1}));S=n.ok?n.truncou?"Texto longo demais: foi truncado no limite da ficha.":"":i,P()},A=async t=>{S=await kt(c,t,s).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",P()};e("[data-criacao-tipo]",t=>{b&&(b.tipo=t.dataset.criacaoTipo,b.tipo==="jogador"&&(b.nivel=1),P())}),e("[data-criacao-categoria]",t=>{b&&(b.categoria=t.dataset.criacaoCategoria),P()}),e("[data-criacao-restrito]",t=>{b&&(b.atributoRestritoPersonalizado=t.dataset.criacaoRestrito),P()}),($=a.querySelector("#criacao-nivel"))==null||$.addEventListener("change",t=>{b&&(b.nivel=Math.max(1,Math.min(12,Math.round(Number(t.target.value))||1))),P()}),a.querySelectorAll("[data-identidade]").forEach(t=>t.addEventListener("change",()=>{const i=t.dataset.identidade;if(i.startsWith("ficha-")){const n=i.slice(6);t.value!=="Personalizada…"?(ra=null,u(m=>({ficha:{...m,[n]:t.value}}))):(ra=n,sa=i,P(!0));return}b&&(b[i]=t.value,t.value==="Personalizada…"&&(sa=i),P(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(t=>{sa===t.dataset.identidadeCustom&&(sa=null,t.focus(),t.select()),t.addEventListener("input",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")||!b)return;b[`${i}Custom`]=t.value;const n=a.querySelector("[data-criacao-avancar]");n&&(n.disabled=!Wa(b))}),t.addEventListener("change",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")){const n=i.slice(6);t.value.trim()&&(ra=null,u(m=>({ficha:{...m,[n]:t.value.trim()}})));return}b&&(b[`${i}Custom`]=t.value)})}),(R=a.querySelector("#criacao-kit"))==null||R.addEventListener("change",t=>{b&&(b.kit=Number(t.target.value))}),e("[data-atributo-mais]",t=>{b&&(b.atributos[t.dataset.atributoMais]+=1),P()}),e("[data-atributo-menos]",t=>{b&&(b.atributos[t.dataset.atributoMenos]-=1),P()}),e("[data-evolucao-pv]",()=>{b&&(b.pontosPv+=1),P()}),e("[data-evolucao-pm]",()=>{b&&(b.pontosPm+=1),P()}),e("[data-evolucao-pv-menos]",()=>{b&&(b.pontosPv-=1),P()}),e("[data-evolucao-pm-menos]",()=>{b&&(b.pontosPm-=1),P()}),e("[data-evolucao-atributo]",t=>{b&&(b.atributosPares[t.dataset.evolucaoAtributo]+=1),P()}),e("[data-evolucao-refazer]",()=>{b&&(b.pontosPv=0,b.pontosPm=0,b.atributosPares={FOR:0,DES:0,INT:0,VON:0}),P()}),e("[data-criacao-voltar]",()=>{b&&(b.passo-=1),P()}),e("[data-criacao-avancar]",()=>{b&&(b.passo+=1),S="",P()}),e("[data-criacao-criar]",async()=>{if(!b)return;const t=b,i=at(t),n=ba(t);if(n===void 0||!Ja(t.atributos,n)){S="Confira os atributos: 1 ponto de ancestralidade fora do restrito (redistribuição pode ir nele).",P();return}if(!ft(i,s.papel)){S="Só o mestre cria Ameaça ou ficha acima do N1.",P();return}let m=!1;const v=await ha(c,(x,M)=>{if(x)return null;m=i.tipo==="ameaca"&&!!M.donoId;const D=i.tipo==="ameaca"?null:M.donoId??(s.papel==="PLAYER"?s.id:null);return{ficha:ht(i),recursos:Ba(i,Za(t),D)}},s).catch(()=>({ok:!1,truncou:!1}));S=v.ok?m?"Ameaça criada sem dono: só o mestre acessa a ficha dela.":"":"Não deu para criar: a ficha já existe ou sem permissão.",v.ok&&(b=null),P()}),e("[data-subguia]",t=>{Y=t.dataset.subguia,P()}),(V=a.querySelector("#ficha-dono"))==null||V.addEventListener("change",t=>{const i=t.target.value||null;u((n,m)=>({ficha:n,recursos:{...m,donoId:i}}))}),(J=a.querySelector("#ficha-nome"))==null||J.addEventListener("change",t=>{const i=t.target.value;u(n=>({ficha:n,nome:i}))}),e("[data-xp-mais]",()=>u(t=>({ficha:{...t,xp:t.xp+1}}))),e("[data-xp-menos]",()=>u(t=>({ficha:{...t,xp:Math.max(0,t.xp-1)}}))),e("[data-exaustao-mais]",()=>u(t=>({ficha:{...t,exaustao:t.exaustao+1}}))),e("[data-exaustao-menos]",()=>u(t=>({ficha:{...t,exaustao:Math.max(0,t.exaustao-1)}}))),e("[data-ficha-passo]",t=>{const[,i,n]=t.dataset.fichaPasso.split(":");A(m=>yt(m,i,Number(n)))}),e("[data-ficha-pip]",t=>{const[,i,n]=t.dataset.fichaPip.split(":");A(m=>Mt(m,i,Number(n)))}),a.querySelectorAll("[data-ficha-valor]").forEach(t=>{let i=!1;const n=()=>{if(i)return;i=!0;const[,m]=t.dataset.fichaValor.split(":"),v=t.value;t.blur(),A(x=>St(x,m,v)??x)};t.addEventListener("keydown",m=>{m.key==="Enter"&&(m.preventDefault(),n()),m.key==="Escape"&&(i=!0,t.blur(),P())}),t.addEventListener("blur",n)}),e("[data-talento-mostrar]",async t=>{var w,I;const i=t.dataset.talentoMostrar,m=(await Qa()).get(c),v=O(m),x=v==null?void 0:v.talentos.find(tt=>tt.id===i);if(!m||!v||!x)return;if(!la(m,ua(m),s,v.tipo)){S="Você não acessa esta ficha.",P();return}const M=(w=a.querySelector(`[data-talento-nome="${i}"]`))==null?void 0:w.value,D=(I=a.querySelector(`[data-talento-texto="${i}"]`))==null?void 0:I.value,Q=(M??x.nome).trim(),F=D??x.texto,va=Q||"Talento";await N.broadcast.sendMessage(Z,{tipo:"talento-balao",tokenId:c,titulo:va,texto:F,registrarLog:!0},{destination:"LOCAL"}).catch(()=>{})});const p=t=>u(i=>({ficha:{...i,talentos:t([...i.talentos])}}));e("[data-talento-mais]",()=>p(t=>t.length>=Aa?t:[...t,{id:fa("talento"),nome:"",texto:""}])),e("[data-talento-excluir]",t=>p(i=>i.filter(n=>n.id!==t.dataset.talentoExcluir)));const q=(t,i)=>p(n=>{const m=n.findIndex(x=>x.id===t),v=m+i;return m<0||v<0||v>=n.length||([n[v],n[m]]=[n[m],n[v]]),n});e("[data-talento-cima]",t=>q(t.dataset.talentoCima,-1)),e("[data-talento-baixo]",t=>q(t.dataset.talentoBaixo,1)),e("[data-vantagem-remover]",()=>u(t=>({ficha:{...t,vantagem:!1}}))),e("[data-desvantagem-remover]",()=>u(t=>({ficha:{...t,desvantagem:!1}}))),e("[data-macro-menu]",t=>{const i=a.querySelector(`[data-macro-opcoes="${t.dataset.macroMenu}"]`);i&&(i.hidden=!i.hidden)}),e("[data-macro-inserir]",t=>{const[i,n,m]=t.dataset.macroInserir.split(":"),v=Number(n),x=a.querySelector(`[data-talento-texto="${i}"]`);if(!x)return;const M=w=>{var I;return((I=a.querySelector(w))==null?void 0:I.value)??""},D=m==="pm"?{tipo:"pm",quantidade:Number(M(`[data-macro-pm-qtd="${v}"]`))||1}:m==="teste"?{tipo:"teste",atributo:M(`[data-macro-atributo="${v}"]`)||"FOR"}:m==="dano"?{tipo:"dano",faces:Number(M(`[data-macro-dado="${v}"]`))||8,dados:1,area:M(`[data-macro-modo="${v}"]`)==="area",ligacao:M(`[data-macro-ligacao="${v}"]`)||void 0}:{tipo:"comum",faces:Number(M(`[data-macro-dado="${v}"]`))||8,dados:1},Q=_t(D),F=x.selectionStart??x.value.length,va=x.selectionEnd??F;x.value=x.value.slice(0,F)+Q+x.value.slice(va),x.focus(),x.setSelectionRange(F+Q.length,F+Q.length),p(w=>w.map(I=>I.id===i?{...I,texto:x.value}:I))}),e("[data-macro-executar]",async t=>{var M,D;t.disabled=!0;const[i,n]=t.dataset.macroExecutar.split(":"),m=((M=a.querySelector(`[data-talento-texto="${i}"]`))==null?void 0:M.value)??"",v=Ut(m),x=v[Number(n)];x&&await N.broadcast.sendMessage(Z,{tipo:"macro-executar",tokenId:c,macro:x,indice:Number(n),macros:v,talentoNome:((D=a.querySelector(`[data-talento-nome="${i}"]`))==null?void 0:D.value)??""},{destination:"LOCAL"}).catch(()=>{})});const f=t=>{var v,x;const i=a.querySelector(`[data-talento-mostrar="${t}"]`);if(!i)return;const n=((v=a.querySelector(`[data-talento-nome="${t}"]`))==null?void 0:v.value)??"",m=((x=a.querySelector(`[data-talento-texto="${t}"]`))==null?void 0:x.value)??"";i.disabled=!(n.trim()||m.trim())};a.querySelectorAll("[data-talento-nome]").forEach(t=>{t.addEventListener("input",()=>f(t.dataset.talentoNome)),t.addEventListener("change",()=>p(i=>i.map(n=>n.id===t.dataset.talentoNome?{...n,nome:t.value}:n)))}),a.querySelectorAll("[data-talento-texto]").forEach(t=>{t.addEventListener("input",()=>f(t.dataset.talentoTexto)),t.addEventListener("change",()=>p(i=>i.map(n=>n.id===t.dataset.talentoTexto?{...n,texto:t.value}:n)))}),a.querySelectorAll("[data-rp]").forEach(t=>t.addEventListener("change",()=>u(i=>({ficha:{...i,rp:{...i.rp,[t.dataset.rp]:t.value}}})))),e("[data-equip-mais]",()=>u(t=>({ficha:{...t,equipamentos:t.equipamentos.length>=Ea?t.equipamentos:[...t.equipamentos,{id:fa("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),e("[data-equip-excluir]",t=>u(i=>({ficha:{...i,equipamentos:i.equipamentos.filter(n=>n.id!==t.dataset.equipExcluir)}}))),a.querySelectorAll("[data-equip-nome]").forEach(t=>t.addEventListener("change",()=>u(i=>({ficha:{...i,equipamentos:i.equipamentos.map(n=>n.id===t.dataset.equipNome?{...n,nome:t.value}:n)}})))),a.querySelectorAll("[data-equip-descricao]").forEach(t=>t.addEventListener("change",()=>u(i=>({ficha:{...i,equipamentos:i.equipamentos.map(n=>n.id===t.dataset.equipDescricao?{...n,descricao:t.value}:n)}})))),a.querySelectorAll("[data-riqueza]").forEach(t=>t.addEventListener("change",()=>{u(i=>({ficha:{...i,riquezas:{...i.riquezas,[Number(t.dataset.riqueza)]:t.value}}})).then(()=>P(!0))}));const l=t=>u(i=>({ficha:{...i,notas:t([...i.notas])}}));e("[data-nota-mais]",()=>l(t=>t.length>=qa?t:[...t,{id:fa("nota"),titulo:"",texto:""}])),e("[data-nota-excluir]",t=>l(i=>i.filter(n=>n.id!==t.dataset.notaExcluir)));const E=(t,i)=>l(n=>{const m=n.findIndex(x=>x.id===t),v=m+i;return m<0||v<0||v>=n.length||([n[v],n[m]]=[n[m],n[v]]),n});e("[data-nota-cima]",t=>E(t.dataset.notaCima,-1)),e("[data-nota-baixo]",t=>E(t.dataset.notaBaixo,1)),a.querySelectorAll("[data-nota-titulo]").forEach(t=>t.addEventListener("change",()=>l(i=>i.map(n=>n.id===t.dataset.notaTitulo?{...n,titulo:t.value}:n)))),a.querySelectorAll("[data-nota-texto]").forEach(t=>t.addEventListener("change",()=>l(i=>i.map(n=>n.id===t.dataset.notaTexto?{...n,texto:t.value}:n))));const g=(t,i={})=>{var m,v;const n=O(d);if(n){if(!la(d,ua(d),s,n.tipo)){S="Você não acessa esta ficha.",P(!0);return}Ka(),N.broadcast.sendMessage(Z,{tipo:"abrir-popup-rolagem",tokenId:c,nome:d.name||"Token",atributo:t,atributos:n.atributos,tipoRolagem:i.tipoRolagem??"teste",dadoRiqueza:i.dadoRiqueza??0,categoriaRiqueza:i.categoriaRiqueza??"",riquezas:Object.entries(n.riquezas).filter(([,x])=>x!=="—").map(([x,M])=>`${x}:${M.slice(1)}`).join(","),pa:((m=da(d))==null?void 0:m.pa)??0,par:((v=da(d))==null?void 0:v.par)??0,soMestre:!d.visible||n.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};e("[data-atributo-rolar]",t=>g(t.dataset.atributoRolar)),e("[data-riqueza-rolar]",t=>{const i=Number(t.dataset.riquezaRolar),n=O(d),m=n==null?void 0:n.riquezas[i];g(null,{tipoRolagem:"riqueza",dadoRiqueza:m&&m!=="—"?Number(m.slice(1)):0,categoriaRiqueza:String(i)})}),e("[data-subida-pv]",()=>{C&&(C.pontosPv+=1),P()}),e("[data-subida-pm]",()=>{C&&(C.pontosPm+=1),P()}),e("[data-subida-pv-menos]",()=>{C&&(C.pontosPv-=1),P()}),e("[data-subida-pm-menos]",()=>{C&&(C.pontosPm-=1),P()}),e("[data-subida-atributo]",t=>{C&&(C.atributo=t.dataset.subidaAtributo),P()}),(X=a.querySelector("#subida-talento-nome"))==null||X.addEventListener("input",t=>{C&&(C.talentoNome=t.target.value)}),(La=a.querySelector("#subida-talento-texto"))==null||La.addEventListener("input",t=>{C&&(C.talentoTexto=t.target.value)}),e("[data-subida-depois]",()=>{C=null,P()}),e("[data-subida-aplicar]",async()=>{var n,m;if(!C)return;const t=C;t.talentoNome=((n=a.querySelector("#subida-talento-nome"))==null?void 0:n.value)??"",t.talentoTexto=((m=a.querySelector("#subida-talento-texto"))==null?void 0:m.value)??"";const i=await ha(c,(v,x)=>v?gt(v,x,t):null,s).catch(()=>({ok:!1,truncou:!1}));S=i.ok?"":"Subida recusada: confira pontos e atributo.",i.ok&&(C=null),P()})}function co(o,s,a,e){var l;const r=B("bastidores"),c=Ra(o,s),d=new Map(e.map(E=>[E.id,E.name])),u=c.filter(E=>(E.name||"").toLowerCase().includes(ga.trim().toLowerCase())).map(E=>{const g=O(E),y=da(E),$=Et(a,E.id),R=ua(E);return`<button class="bastidor-linha" data-bastidor-token="${E.id}">
        ${Xt(E,E.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${h(E.name||"Token")}</span>
          <span class="sub">${g?`${g.tipo==="jogador"?"Jogador":`Ameaça · ${aa[g.categoria??"comum"]}`} · N ${g.nivel}`:"Sem ficha — clique para criar"}
          ${$?` · ${qt($.grupo)}`:""}
          ${R?` · dono: ${h(d.get(R)??"jogador")}`:" · dono: mestre"}
          ${E.visible?"":" · oculto"}</span>
          ${y?`<span class="sub">PV ${y.pv}/${y.pvMax} · PM ${y.pm}/${y.pmMax} · PA ${y.pa}/${y.paMax} · PAr ${y.par}/${y.parMax}</span>`:""}
        </span>
      </button>`}).join(""),A=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      maxlength="${G}"
      value="${h(ga)}" autocomplete="off" />
    <p class="ficha-dica">${s.papel==="GM"?`${c.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${u||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(A===_)return;_=A;const p=document.activeElement,q=r.querySelector("#lista-bastidores");if(p&&r.contains(p)&&p.id==="busca-bastidores"&&q){q.innerHTML=u||'<p class="vazio grande">Nenhum token acessível.</p>',wa(r);return}const f=r.scrollTop;r.innerHTML=A,r.scrollTop=f,(l=r.querySelector("#busca-bastidores"))==null||l.addEventListener("input",E=>{ga=E.target.value,_="",L()}),wa(r)}function wa(o){o.querySelectorAll("[data-bastidor-token]").forEach(s=>s.addEventListener("click",()=>{k=s.dataset.bastidorToken,b=null,C=null,S="",T="ficha",ka(),ma=0,P()}))}function Ma(o,s,a){var A;if(o&&s){const p=Ra(o,s).filter(l=>O(l)),q=ut(a,p.map(l=>l.id)),f=q?o.get(q):void 0;K=f?{id:f.id,nome:f.name||"Token"}:null}const e=B("dados"),r=za(z)===0,c=Ya.map(p=>{const q=z[p]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${p}"
          data-dado-guia="${p}"
          style="background:${Lt[p]}"
          
          title="d${p}: clique adiciona, clique direito tira"
          aria-label="Adicionar um d${p} ao conjunto">${p}</button>
        ${q>0?`<span class="seletor-selo">${q}</span>
        <button class="seletor-tirar" data-dado-guia-tirar="${p}"
          
          aria-label="Tirar um d${p} do conjunto">−</button>`:""}
      </span>`}).join(""),d=`<div class="guia-dados">
    <span class="seletor-dica">${K?`🎲 Rolando por: <strong>${h(K.nome)}</strong>`:"Rolagem avulsa — selecione um token com ficha para Teste/Dano/Riqueza"}</span>
    <span class="seletor-dados">${c}</span>
    <span class="seletor-dica">clique adiciona · clique direito tira</span>
    <span class="dados-modificador">
      <button class="iconbtn" data-modificador="-1"
        
        aria-label="Diminuir o modificador">−</button>
      <span>modificador <strong>${H>0?"+":""}${H}</strong></span>
      <button class="iconbtn" data-modificador="1"
        
        aria-label="Aumentar o modificador">+</button>
    </span>
    <span class="seletor-previa">Conjunto:
      <strong>${It(z,H)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${r?"disabled":""}>🎲 Rolar</button>
  </div>`;if(d===oa)return;oa=d,e.innerHTML=d;const u=(p,q)=>{z=zt(z,p,q),Ma(),Ca()};e.querySelectorAll("[data-dado-guia]").forEach(p=>{const q=Number(p.dataset.dadoGuia);p.addEventListener("click",()=>u(q,1)),p.addEventListener("contextmenu",f=>{f.preventDefault(),u(q,-1)})}),e.querySelectorAll("[data-dado-guia-tirar]").forEach(p=>p.addEventListener("click",()=>u(Number(p.dataset.dadoGuiaTirar),-1))),e.querySelectorAll("[data-modificador]").forEach(p=>p.addEventListener("click",()=>{H=Dt(H,Number(p.dataset.modificador)),Ma(),Ca()})),(A=e.querySelector("[data-dados-rolar]"))==null||A.addEventListener("click",()=>{if(za(z)===0)return;const p=K;N.broadcast.sendMessage(Z,{tipo:"abrir-popup-rolagem",tokenId:p?p.id:"",nome:p?p.nome:Ka(),atributo:null,atributos:{},tipoRolagem:p?"teste":"comum",selecao:Object.entries(z).filter(([,q])=>q>0).map(([q,f])=>`${q}:${f}`).join(","),modificador:H,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})})}async function lo(){const o=++Fa,s=[U,_,oa],[a,e,r,c,d]=await Promise.all([Tt(),Qa(),Yt(),N.player.getSelection(),Qt()]);if(o!==Fa)return;const u=d.find(p=>p.id===r.id);u!=null&&u.name&&(ia=u.name),T==="ficha"&&no(e,r,c,d),T==="bastidores"&&co(e,r,a,d),T==="dados"&&Ma(e,r,c),(s[0]!==U||s[1]!==_||s[2]!==oa||T!==Va)&&(Va=T,Ca())}let xa=0,Pa=null;async function uo(){var o,s;if(!(Xa(!1,(o=document.activeElement)==null?void 0:o.tagName)&&((s=document.activeElement)!=null&&s.classList.contains("mini-valor"))))try{await Promise.race([Ft("desenhos-painel",lo),new Promise((a,e)=>setTimeout(()=>e(new Error("leitura demorou")),3e3))]),xa=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),xa<10&&Pa===null&&(xa+=1,Pa=setTimeout(()=>{Pa=null,L()},600))}}const po=rt(uo,50);function L(o=!0){var s,a;Xa(!1,(s=document.activeElement)==null?void 0:s.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))||po(o)}let Ha=!1;N.onReady(()=>{if(Ha)return;Ha=!0,jt();let o="";N.scene.onMetadataChange(r=>{const c=st(r,ot,{incluirHistorico:!1});c!==o&&(o=c,L(!1))});let s="";N.scene.items.onChange(r=>{Gt("eventos-itens");const c=Vt("impressao-itens",()=>ja.impressao(r,et,{tokenFichaId:T==="ficha"?k:null}));c!==s&&(s=c,L(!1))});let a="";N.player.onChange(r=>{W={id:r.id,papel:r.role};const c=it(r);c!==a&&(a=c,L(!1))});let e="";N.party.onChange(r=>{na=r.map(d=>({id:d.id,name:d.name,role:d.role}));const c=nt(r);c!==e&&(e=c,L(!1))}),N.scene.onReadyChange(r=>{r&&(ja.limpar(),b=null,C=null,S="",U="",_="",oa="",K=null,L())}),L()});
