import{O as T,a4 as Lt,_ as It,e as ee,a5 as pt,c as oe,a as se,a6 as ie,a7 as ne,a8 as re,C as ce,g as le,b as mt,f as de,a9 as Ua,aa as ue,d as nt,ab as pe,ac as vt,ad as Nt,l as Ja,a1 as Tt,$ as wt,a0 as Rt,v as jt,ae as me,a2 as Dt,a3 as Ot}from"./contadores-BTWc6OQo.js";import{l as Da,A as pa,k as ft,p as $a,d as Q,a as ha,B as bt,C as $t,D as ve,E as fe,q as ga,F as Vt,f as Fa,x as be,G as ht,r as $e,t as he,H as ge,I as Ee,J as Pe,K as rt,R as gt,c as ye,L as zt,M as Aa,N as Ga,O as Na,P as wa,Q as Ht,S as Ae,T as ke,U as Bt,V as ct,W as lt,X as Et,Y as Ya,Z as xe,_ as Se,$ as Ce,a0 as Pt,a1 as yt,a2 as Ft,a3 as qe,a4 as Me,a5 as Le,a6 as Xa,a7 as At,a8 as Ie,o as Qa,a9 as Ne,aa as Te,ab as we,ac as Re,ad as je,w as De,ae as Oe,af as Ve}from"./combate---LsYLB6.js";const Ra="2d8",ze=[4,6,8,10,12],kt=12,Gt=700;class Ea extends Error{constructor(a){super(a),this.name="ErroRolador"}}function _t(e){const a=e.replace(/\s+/g,"").toLowerCase();if(!a)throw new Ea(`Escreva o conjunto, ex.: ${Ra}.`);const o=[];let s=0;for(const n of a.split("+")){const l=/^(\d*)d(\d+)$/.exec(n);if(!l)throw new Ea(`Conjunto não entendido: "${e}". Use ex.: 2d8 ou d8+d10.`);const v=l[1]===""?1:Number(l[1]),u=Number(l[2]);if(!ze.includes(u))throw new Ea(`d${u} não é degrau do sistema — use d4, d6, d8, d10 ou d12.`);if(v<1)throw new Ea("Quantidade de dados precisa ser pelo menos 1.");if(s+=v,s>kt)throw new Ea(`No máximo ${kt} dados por rolagem.`);o.push({quantidade:v,faces:u})}return o}function He(e,a){const o=_t(e).map(s=>`${s.quantidade===1?"":s.quantidade}d${s.faces}`).join("+");return a>0?`${o}+${a}`:a<0?`${o}-${Math.abs(a)}`:o}function Be(e,a=Ut){const o=Math.floor(4294967296/e)*e;let s=a();for(;s>=o;)s=a();return s%e+1}function Ut(){const e=new Uint32Array(1);return crypto.getRandomValues(e),e[0]}function Fe(e,a,o=Ut){const s=_t(e),n=[];for(const d of s)for(let E=0;E<d.quantidade;E+=1)n.push({faces:d.faces,valor:Be(d.faces,o)});const l=n.reduce((d,E)=>d+E.valor,0),v=l+a,u=`[${n.map(d=>d.valor).join(", ")}]`,g=a===0?`${u} = ${v}`:`${u} ${l} ${a>0?"+":"−"} ${Math.abs(a)} = ${v}`;return{dados:n,somaDados:l,bonus:a,total:v,notacao:He(e,a),resumo:g}}function Ge(e){return`dado3d dado3d-d${e}`}const G=document.getElementById("app"),xt=le();document.body.classList.add("painel-iniciativa");const Sa=new URLSearchParams(location.search);let H=["ficha","iniciativa","bastidores"].includes(Sa.get("guia"))?Sa.get("guia"):"iniciativa",U=Sa.get("token")||null,Pa=Sa.get("opcoes")==="1",z=Sa.get("colapsado")==="1",ta=Sa.get("log")==="1";G.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="iniciativa">Iniciativa</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-iniciativa" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
</div>`;const Ca=e=>document.getElementById(`guia-${e}`);function dt(){G.querySelectorAll("[data-guia]").forEach(e=>{const a=e.dataset.guia===H;e.classList.toggle("ativa",a),e.setAttribute("aria-selected",String(a))}),["ficha","iniciativa","bastidores"].forEach(e=>{Ca(e).hidden=e!==H})}G.querySelectorAll("[data-guia]").forEach(e=>e.addEventListener("click",()=>{H!==e.dataset.guia&&(H=e.dataset.guia,dt(),ma=0,N())}));dt();let Wa="aliados",ma=0,St=null;function ka(e=!1){requestAnimationFrame(()=>{const a=document.querySelector(".painel-shell");if(!a)return;const o=Ca(H),s=o.querySelector(".painel"),n=o.querySelector(".lista-combate"),l=[a,o,s,n].map(d=>d?{height:d.style.height,flex:d.style.flex,overflowY:d.style.overflowY}:null),v=o.scrollTop,u=(n==null?void 0:n.scrollTop)??0;a.style.height="auto",o.style.height="auto",o.style.flex="0 0 auto",o.style.overflowY="visible",s&&(s.style.height="auto"),n&&(n.style.flex="0 0 auto",n.style.overflowY="visible");const g=Math.ceil(a.offsetHeight)+12;if([a,o,s,n].forEach((d,E)=>{const x=l[E];d&&x&&(d.style.height=x.height,d.style.flex=x.flex,d.style.overflowY=x.overflowY)}),o.scrollTop=v,n&&(n.scrollTop=u),e&&n){n.scrollTop=n.scrollHeight;const d=o.querySelector(".log-lista");d&&(d.scrollTop=d.scrollHeight)}Math.abs(g-ma)<=2||(ma=g,T.broadcast.sendMessage(nt,{tipo:"painel-altura",altura:g,guia:H,token:U,colapsado:z,opcoes:Pa,log:ta},{destination:"LOCAL"}).catch(()=>{}))})}let V="",Oa=0,F="";function Ka(e){F=Nt(F,Pa,ta),ma=0,ka(e)}let ya=!1,Za=-1,at=null;async function Ct(e){if(!$e(e.revisao,Za))return;Za=Math.max(Za,e.revisao);const a=he(e);a!==at&&(at=a,await T.action.setBadgeText(a).catch(()=>{at=null}))}function h(e){return e.replace(/[&<>\"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a])}function Jt(e,a){var s;const o=e&&e.type==="IMAGE"?(s=e.image)==null?void 0:s.url:void 0;return o?`<img class="retrato" src="${h(o)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${h((a||"?").slice(0,1).toUpperCase())}</span>`}function _e(e,a,o){const s=o?"":"disabled",n=(v,u,g,d)=>`
    <span class="mini-recurso" title="${d} ${u}/${g}">
      <span class="mini-rotulo">${d}</span>
      <button class="mini-passo" data-recurso-passo="${e}:${v}:-1" ${s}
        aria-label="tirar 1 de ${d}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${v}"
        style="width:${Math.round(jt(u,g)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${e}:${v}"
          value="${u}/${g}" ${s} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${d} ${u} de ${g}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${e}:${v}:1" ${s}
        aria-label="somar 1 de ${d}">+</button>
    </span>`,l=(v,u,g,d)=>`<span class="mini-pips" title="${d} ${u}/${g}">
      <span class="mini-rotulo">${d}</span>${Array.from({length:Math.min(g,6)},(E,x)=>`<button class="mini-pip ${v} ${x<u?"aceso":""}"
          data-recurso-pip="${e}:${v}:${x}" ${s}
          aria-label="${d} ${x+1} de ${g}${x<u?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${n("pv",a.pv,a.pvMax,"PV")}${n("pm",a.pm,a.pmMax,"PM")}
    <span class="linha-pips">${l("pa",a.pa,a.paMax,"PA")}${l("par",a.par,a.parMax,"PAr")}</span>
  </span>`}let Ma="jogo",_="",tt="",y=null,et=!1,Ue=0;const Yt=new Set;function Xt(e,a){e.innerHTML=a.dados.map(l=>`<span class="${Ge(l.faces)} rolando">${l.valor}</span>`).join("");const o=[...e.querySelectorAll(".dado3d")],s=performance.now(),n=window.setInterval(()=>{if(performance.now()-s>=Gt-90){window.clearInterval(n),o.forEach((l,v)=>{l.textContent=String(a.dados[v].valor)});return}o.forEach((l,v)=>{l.textContent=String(1+Math.floor(Math.random()*a.dados[v].faces))})},70)}function Je(e){var o;(o=document.querySelector(".bandeja-assistir"))==null||o.remove();const a=document.createElement("div");a.className="bandeja-assistir",a.innerHTML=`<span class="rotulo">${h(e.rotulo)}: ${h(e.notacao)} = ${e.total}</span><div class="bandeja-dados"></div>`,G.prepend(a),Xt(a.querySelector(".bandeja-dados"),{dados:e.dados,total:e.total,notacao:e.notacao,resumo:e.resumo}),window.setTimeout(()=>a.remove(),3200)}T.onReady(()=>{T.broadcast.onMessage(Lt,e=>{const a=e.data;!a||typeof a!="object"||Yt.has(a.id)||!Array.isArray(a.dados)||!a.dados.length||Je(a)})});let za=null,La=null,Ia=null;async function Ye(){return La||(La=(await T.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role})),La)}async function qt(){return Ia||(Ia=await ga(),Ia)}function Xe(){return za||(T.player.getName().then(e=>{e&&(za=e)}).catch(()=>{}),"Jogador")}let Ha=null,va="",Ta="",it=!1,Va=null,b=null;const Qe=e=>({tokenId:e,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",origem:ct[0],origemCustom:"",profissao:lt[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let I=null;const xa=(e,a)=>e==="Personalizada…"?a.trim():e,Qt=e=>["ancestralidade","origem","profissao"].every(a=>xa(e[a],e[`${a}Custom`])!=="");function Wt(e,a){return[...e.values()].filter(o=>o.layer==="CHARACTER").filter(o=>Ga(o,Q(o),a)).sort((o,s)=>(o.name||"").localeCompare(s.name||"","pt-BR"))}function We(e,a){var s;const o=e.type==="IMAGE"?(s=e.image)==null?void 0:s.url:void 0;return o?`<img class="ficha-token" src="${h(o)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${h(a.slice(0,1).toUpperCase())}</span>`}function Ba(e,a,o,s,n){return`<label class="ficha-rotulo">${a}</label>
  <select class="ficha-campo" data-identidade="${e}">
    ${[...o,"Personalizada…"].map(l=>`<option ${l===s?"selected":""}>${h(l)}</option>`).join("")}
  </select>
  ${s==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${e}"
        placeholder="Escreva a sua opção" value="${h(n)}" />`:""}`}function Ke(e){(!b||b.tokenId!==e.id)&&(b=Qe(e.id));const a=b,o=a.tipo==="ameaca"&&a.nivel>1?5:4,s=`<div class="criacao-passos">${Array.from({length:o},(d,E)=>`<i class="${E<a.passo?"on":""}"></i>`).join("")}</div>`;let n="";if(a.passo===1)n=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${h(e.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      <button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>
    </div>
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(d=>`<button data-criacao-categoria="${d}"
        class="${a.categoria===d?"sel":""}">${Na[d]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)n=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${Ba("ancestralidade","Ancestralidade",Bt,a.ancestralidade,a.ancestralidadeCustom)}
    ${Ba("origem","Origem",ct,a.origem,a.origemCustom)}
    ${Ba("profissao","Profissão",lt,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${Et.map((d,E)=>`<option value="${E}" ${a.kit===E?"selected":""}>${h(d.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const d=xa(a.ancestralidade,a.ancestralidadeCustom),E=xe[d],x=2-Ya(a.atributos);n=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${E?`; ${E} é o restrito de ${h(d)} e não recebe o ponto de ancestralidade`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${x}</strong></p>
    <div class="ficha-atributos">${wa.map(L=>`
      <div class="ficha-atributo"><span>${L}${L===E?" · restrito":""}</span>
      <b>${a.atributos[L]>0?"+":""}${a.atributos[L]}</b>
      <small>CD ${Ht(a.atributos[L])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${L}" ${Se(a.atributos,L)?"":"disabled"}>−</button>
        <button data-atributo-mais="${L}" ${Ce(a.atributos,L,d)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&o===5){const E=Pt(a)-a.pontosPv-a.pontosPm,x=yt(a.nivel),L=Ya(a.atributosPares);n=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${Na[a.categoria]}: distribua os pontos de PV/PM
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
      <span class="chip">${x-L} restantes</span></div>
      <div class="escolha-4">${wa.map(m=>{const w=a.atributos[m]+a.atributosPares[m];return`<button data-evolucao-atributo="${m}"
          ${L>=x||w>=4?"disabled":""}>${m} + (${w>0?"+":""}${w})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const d=Zt(a),E=Ft(d,Kt(a),null);n=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${Na[a.categoria]}`}
    · ${h(d.ancestralidade)} · ${h(d.origem)} · ${h(d.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${E.pvMax}</b></div>
      <div>PM<b>${E.pmMax}</b></div><div>PA<b>${E.paMax}</b></div>
      <div>PAr<b>${E.parMax}</b></div>
    </div>
    <p class="ficha-dica">${qe(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${h(Et[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const l=Qt(a),v=Me(a.atributos,xa(a.ancestralidade,a.ancestralidadeCustom)),u=o<5||a.pontosPv+a.pontosPm===Pt(a)&&Ya(a.atributosPares)===yt(a.nivel),g=a.passo===1?!0:a.passo===2?l:a.passo===3?v:u;return`${s}${n}
  ${_?`<div class="mensagem">${h(_)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<o?`<button class="controle principal" data-criacao-avancar ${g?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${g?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Kt(e){return{pv:e.atributosPares.FOR+e.atributosPares.DES,pm:e.atributosPares.INT+e.atributosPares.VON}}function Zt(e){const a={...e.atributos};for(const o of wa)a[o]+=e.atributosPares[o];return{tipo:e.tipo,categoria:e.tipo==="ameaca"?e.categoria:null,nivel:e.tipo==="jogador"?1:e.nivel,ancestralidade:xa(e.ancestralidade,e.ancestralidadeCustom),origem:xa(e.origem,e.origemCustom),profissao:xa(e.profissao,e.profissaoCustom),atributos:a,pontosPv:e.pontosPv,pontosPm:e.pontosPm,kit:e.tipo==="jogador"?e.kit:null}}function Ze(e,a,o){const s=o?"":"disabled",n=(v,u,g,d)=>`
    <span class="mini-recurso" title="${d} ${u}/${g}">
      <span class="mini-rotulo">${d}</span>
      <button class="mini-passo" data-ficha-passo="${e}:${v}:-1" ${s}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${v}"
        style="width:${Math.round(jt(u,g)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${e}:${v}"
          value="${u}/${g}" ${s} autocomplete="off" spellcheck="false"
          aria-label="${d} ${u} de ${g}" /></span>
      <button class="mini-passo" data-ficha-passo="${e}:${v}:1" ${s}>+</button>
    </span>`,l=(v,u,g,d)=>`<span class="mini-pips" title="${d} ${u}/${g}">
      <span class="mini-rotulo">${d}</span>${g===0?`<span class="ficha-dica">sem ${d}</span>`:Array.from({length:Math.min(g,6)},(E,x)=>`<button class="mini-pip ${v} ${x<u?"aceso":""}"
            data-ficha-pip="${e}:${v}:${x}" ${s}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${n("pv",a.pv,a.pvMax,"PV")}${n("pm",a.pm,a.pmMax,"PM")}
    <span class="linha-pips">${l("pa",a.pa,a.paMax,"PA")}${l("par",a.par,a.parMax,"PAr")}</span>
  </div>`}function ao(e,a){const o=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${o} aria-label="Acrescentar talento">+</button></div>`+e.talentos.map((s,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${n}" value="${h(s.nome)}"
        placeholder="Nome do talento" ${o} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${n}"
          ${s.nome.trim()||s.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${n}" ${n===0||!a?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${n}" ${n===e.talentos.length-1||!a?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${n}" ${o} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${n}"
      placeholder="Texto editável do talento" ${o}>${h(s.texto)}</textarea>
  </div>`).join("")}function to(e,a){const o=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${o} aria-label="Acrescentar equipamento">+</button></div>`+e.equipamentos.map((s,n)=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${n}" value="${h(s.nome)}" ${o} />
    <button class="iconbtn" data-equip-excluir="${n}" ${o} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${n}"
    placeholder="Descrição do equipamento" ${o}>${h(s.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+Oe.map(({categoria:s,condicao:n})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${s}</b><small>${n}</small></div>
    <select data-riqueza="${s}" ${o}>${Ve.map(l=>`<option ${e.riquezas[s]===l?"selected":""}>${l}</option>`).join("")}
    </select></div>`).join("")}function eo(e,a){const o=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${o} aria-label="Acrescentar nota">+</button></div>`+(e.notas.length?e.notas.map((s,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${n}" value="${h(s.titulo)}"
        placeholder="Título da nota" ${o} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${n}" ${n===0||!a?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${n}" ${n===e.notas.length-1||!a?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${n}" ${o} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${n}"
      placeholder="Texto da nota" ${o}>${h(s.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function oo(e,a){(!I||I.tokenId!==e.id)&&(I={tokenId:e.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const o=I,s=a.nivel+1,n=Le(a),l=2-o.pontosPv-o.pontosPm,v=l===0&&(!n||o.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${s}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${a.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${l} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${l<=0?"disabled":""}>PV + (${o.pontosPv})</button>
      <button data-subida-pm ${l<=0?"disabled":""}>PM + (${o.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${o.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${o.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${n?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${wa.map(u=>`<button data-subida-atributo="${u}" class="${o.atributo===u?"sel":""}"
        ${a.atributos[u]>=4?"disabled":""}>${u} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      value="${h(o.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      placeholder="Texto editável">${h(o.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${v?"":"disabled"}>Aplicar N ${s}</button></div>
  </div>`}function ae(e,a){const o=e.atributos[a.atributo];return`
        <div class="rolagem-atributo">
          <span class="rolagem-rotulo">${a.atributo}
            ${o>0?"+":""}${o} · conjunto</span>
          <input class="ficha-campo" id="conjunto-atributo"
            value="${h(a.conjunto)}"
            placeholder="${Ra}" autocomplete="off" spellcheck="false"
            ${a.rolando?"disabled":""}
            aria-label="Conjunto de dados para rolar ${a.atributo}, padrão ${Ra}" />
          <button class="controle principal" data-atributo-confirmar
            ${a.rolando?"disabled":""}>${a.rolando?"Rolando…":"🎲 Rolar"}</button>
          <button class="iconbtn" data-atributo-cancelar
            ${a.rolando?"disabled":""}
            aria-label="Cancelar rolagem">×</button>
          ${a.resultado?`<p class="rolagem-resultado">${h(a.resultado)}</p>`:""}
        </div>`}function so(e,a,o,s=[]){var L;const n=Ca("ficha"),l=document.activeElement;if(!it&&l&&n.contains(l)&&["INPUT","TEXTAREA","SELECT"].includes(l.tagName))return;it=!1;const v=Wt(e,a);(!U||!v.some(m=>m.id===U))&&(U=(o??[]).find(w=>v.some(S=>S.id===w))??((L=v[0])==null?void 0:L.id)??null);const u=U?e.get(U):void 0,g=v.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${v.map(m=>`<option value="${m.id}"
        ${m.id===U?"selected":""}>${h(m.name||"Token")}</option>`).join("")}
    </select>`:"";let d;if(!u)d=`<p class="vazio grande">Nenhum token acessível na cena.
      ${a.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const m=Aa(u);if(!m)d=Ke(u);else{const w=rt(u)??{...Tt},S=wt(w,a)||Ga(u,w.donoId,a),Y=Ma==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${m.exaustao}</span></div></div>
          ${ao(m,S)}`:Ma==="personagem"?(a.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${w.donoId?"":"selected"}>Mestre</option>
            ${s.filter(A=>A.role!=="GM").map(A=>`<option value="${A.id}" ${w.donoId===A.id?"selected":""}>${h(A.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(A=>{const X=A==="ancestralidade"?Bt:A==="origem"?ct:lt,W=m[A],ea=Ha===A||!X.includes(W),t=A==="ancestralidade"?"Ancestralidade":A==="origem"?"Origem":"Profissão";return Ba(`ficha-${A}`,t,X,ea?"Personalizada…":W,ea?W:"")+`<textarea class="ficha-campo rp" data-rp="${A}"
              placeholder="RP — como ${t.toLowerCase()} aparece no personagem"
              ${S?"":"disabled"}>${h(m.rp[A])}</textarea>`}).join(""):Ma==="itens"?to(m,S):eo(m,S);d=`
      <div class="ficha-cabecalho">
        ${We(u,u.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${h(u.name||"")}"
            ${S?"":"disabled"} aria-label="Nome" />
          <span class="sub">${h(m.ancestralidade)} · ${h(m.origem)} · ${h(m.profissao)}</span>
          <span class="sub">${m.tipo==="jogador"?"Jogador":`Ameaça · ${Na[m.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${m.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${S?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${m.xp}/10</span>
            <button data-xp-mais ${S?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${Ze(u.id,w,S)}
      <div class="ficha-atributos">${wa.map(A=>`
        <button class="ficha-atributo ${(y==null?void 0:y.tokenId)===u.id&&y.atributo===A?"sel":""}"
          data-atributo-rolar="${A}" ${S?"":"disabled"}
          title="Rolar ${A} (pergunta o conjunto, padrão ${Ra})"
          aria-label="Rolar ${A} ${m.atributos[A]>0?"+":""}${m.atributos[A]} ">
        <span>${A} 🎲</span>
        <b>${m.atributos[A]>0?"+":""}${m.atributos[A]}</b>
        <small>CD ${Ht(m.atributos[A])}</small></button>`).join("")}
        ${(y==null?void 0:y.tokenId)===u.id?ae(m,y):""}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${m.exaustao>0?`−${m.exaustao} degrau${m.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${S?"":"disabled"}>−</button>
          <b>${m.exaustao}</b>
          <button data-exaustao-mais ${S?"":"disabled"}>+</button>
        </span></div>
      ${Ae(m)&&S?oo(u,m):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([A,X])=>`<button data-subguia="${A}" class="${Ma===A?"on":""}">${X}</button>`).join("")}
      </div>
      ${Y}`}}const E=`<div class="ficha">${g}${d}
    ${_&&u&&Aa(u)?`<div class="mensagem">${h(_)}</div>`:""}</div>`;if(E===va)return;va=E;const x=n.scrollTop;n.innerHTML=E,n.scrollTop=x,io(e,a)}function k(e=!1){va="",e&&(it=!0),N()}function io(e,a){var w,S,Y,A,X,W,ea;const o=Ca("ficha"),s=(t,i)=>o.querySelectorAll(t).forEach(r=>r.addEventListener("click",()=>i(r))),n=U?e.get(U):void 0;if((w=o.querySelector("#ficha-token"))==null||w.addEventListener("change",t=>{U=t.target.value,b=null,I=null,_="",y=null,k(!0)}),!n)return;const l=n.id,v=n,u=async(t,i="Só o dono do token ou o mestre edita esta ficha.")=>{_=await Xa(l,(p,$)=>p?t(p,$):null,a).catch(()=>!1)?"":i,k()},g=async t=>{_=await zt(l,t,a).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",k()};s("[data-criacao-tipo]",t=>{b&&(b.tipo=t.dataset.criacaoTipo,b.tipo==="jogador"&&(b.nivel=1),k())}),s("[data-criacao-categoria]",t=>{b&&(b.categoria=t.dataset.criacaoCategoria),k()}),(S=o.querySelector("#criacao-nivel"))==null||S.addEventListener("change",t=>{b&&(b.nivel=Math.max(1,Math.min(12,Math.round(Number(t.target.value))||1))),k()}),o.querySelectorAll("[data-identidade]").forEach(t=>t.addEventListener("change",()=>{const i=t.dataset.identidade;if(i.startsWith("ficha-")){const r=i.slice(6);t.value!=="Personalizada…"?(Ha=null,u(p=>({ficha:{...p,[r]:t.value}}))):(Ha=r,Va=i,k(!0));return}b&&(b[i]=t.value,t.value==="Personalizada…"&&(Va=i),k(!0))})),o.querySelectorAll("[data-identidade-custom]").forEach(t=>{Va===t.dataset.identidadeCustom&&(Va=null,t.focus(),t.select()),t.addEventListener("input",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")||!b)return;b[`${i}Custom`]=t.value;const r=o.querySelector("[data-criacao-avancar]");r&&(r.disabled=!Qt(b))}),t.addEventListener("change",()=>{const i=t.dataset.identidadeCustom;if(i.startsWith("ficha-")){const r=i.slice(6);t.value.trim()&&(Ha=null,u(p=>({ficha:{...p,[r]:t.value.trim()}})));return}b&&(b[`${i}Custom`]=t.value)})}),(Y=o.querySelector("#criacao-kit"))==null||Y.addEventListener("change",t=>{b&&(b.kit=Number(t.target.value))}),s("[data-atributo-mais]",t=>{b&&(b.atributos[t.dataset.atributoMais]+=1),k()}),s("[data-atributo-menos]",t=>{b&&(b.atributos[t.dataset.atributoMenos]-=1),k()}),s("[data-evolucao-pv]",()=>{b&&(b.pontosPv+=1),k()}),s("[data-evolucao-pm]",()=>{b&&(b.pontosPm+=1),k()}),s("[data-evolucao-pv-menos]",()=>{b&&(b.pontosPv-=1),k()}),s("[data-evolucao-pm-menos]",()=>{b&&(b.pontosPm-=1),k()}),s("[data-evolucao-atributo]",t=>{b&&(b.atributosPares[t.dataset.evolucaoAtributo]+=1),k()}),s("[data-evolucao-refazer]",()=>{b&&(b.pontosPv=0,b.pontosPm=0,b.atributosPares={FOR:0,DES:0,INT:0,VON:0}),k()}),s("[data-criacao-voltar]",()=>{b&&(b.passo-=1),k()}),s("[data-criacao-avancar]",()=>{b&&(b.passo+=1),_="",k()}),s("[data-criacao-criar]",async()=>{if(!b)return;const t=b,i=Zt(t),r=await Xa(l,(p,$)=>{if(p)return null;const R=$.donoId??(a.papel==="PLAYER"?a.id:null);return{ficha:Ie(i),recursos:Ft(i,Kt(t),R)}},a).catch(()=>!1);_=r?"":"Não deu para criar: a ficha já existe ou sem permissão.",r&&(b=null),k()}),s("[data-subguia]",t=>{Ma=t.dataset.subguia,k()}),(A=o.querySelector("#ficha-dono"))==null||A.addEventListener("change",t=>{const i=t.target.value||null;u((r,p)=>({ficha:r,recursos:{...p,donoId:i}}))}),(X=o.querySelector("#ficha-nome"))==null||X.addEventListener("change",t=>{const i=t.target.value;u(r=>({ficha:r,nome:i}))}),s("[data-xp-mais]",()=>u(t=>({ficha:{...t,xp:t.xp+1}}))),s("[data-xp-menos]",()=>u(t=>({ficha:{...t,xp:Math.max(0,t.xp-1)}}))),s("[data-exaustao-mais]",()=>u(t=>({ficha:{...t,exaustao:t.exaustao+1}}))),s("[data-exaustao-menos]",()=>u(t=>({ficha:{...t,exaustao:Math.max(0,t.exaustao-1)}}))),s("[data-ficha-passo]",t=>{const[,i,r]=t.dataset.fichaPasso.split(":");g(p=>Dt(p,i,Number(r)))}),s("[data-ficha-pip]",t=>{const[,i,r]=t.dataset.fichaPip.split(":");g(p=>Ot(p,i,Number(r)))}),o.querySelectorAll("[data-ficha-valor]").forEach(t=>{let i=!1;const r=()=>{if(i)return;i=!0;const[,p]=t.dataset.fichaValor.split(":"),$=t.value;t.blur(),g(R=>Rt(R,p,$)??R)};t.addEventListener("keydown",p=>{p.key==="Enter"&&(p.preventDefault(),r()),p.key==="Escape"&&(i=!0,t.blur(),k())}),t.addEventListener("blur",r)}),s("[data-talento-mostrar]",async t=>{var sa,Z;const i=Number(t.dataset.talentoMostrar),p=(await pa()).get(l),$=Aa(p),R=$==null?void 0:$.talentos[i];if(!p||!$||!R)return;if(!Ga(p,Q(p),a)){_="Você não acessa esta ficha.",k();return}const oa=(sa=o.querySelector(`[data-talento-nome="${i}"]`))==null?void 0:sa.value,J=(Z=o.querySelector(`[data-talento-texto="${i}"]`))==null?void 0:Z.value,K=(oa??R.nome).trim(),B=J??R.texto,ca=K||"Talento";await T.broadcast.sendMessage(nt,{tipo:"talento-balao",tokenId:l,titulo:ca,texto:B},{destination:"LOCAL"}).catch(()=>{});const fa=!p.visible||$.tipo==="ameaca",j=`${p.name||"Token"} mostrou o talento “${ca}”${B.trim()?`: ${B.trim()}`:""}`;await Fa(qa=>At(qa,j,fa)).catch(()=>null)});const d=t=>u(i=>({ficha:{...i,talentos:t([...i.talentos])}}));s("[data-talento-mais]",()=>d(t=>[...t,{id:Qa("talento"),nome:"",texto:""}])),s("[data-talento-excluir]",t=>d(i=>i.filter((r,p)=>p!==Number(t.dataset.talentoExcluir)))),s("[data-talento-cima]",t=>d(i=>{const r=Number(t.dataset.talentoCima);return[i[r-1],i[r]]=[i[r],i[r-1]],i})),s("[data-talento-baixo]",t=>d(i=>{const r=Number(t.dataset.talentoBaixo);return[i[r+1],i[r]]=[i[r],i[r+1]],i}));const E=t=>{var $,R;const i=o.querySelector(`[data-talento-mostrar="${t}"]`);if(!i)return;const r=(($=o.querySelector(`[data-talento-nome="${t}"]`))==null?void 0:$.value)??"",p=((R=o.querySelector(`[data-talento-texto="${t}"]`))==null?void 0:R.value)??"";i.disabled=!(r.trim()||p.trim())};o.querySelectorAll("[data-talento-nome]").forEach(t=>{t.addEventListener("input",()=>E(Number(t.dataset.talentoNome))),t.addEventListener("change",()=>d(i=>{const r=Number(t.dataset.talentoNome);return i[r]={...i[r],nome:t.value},i}))}),o.querySelectorAll("[data-talento-texto]").forEach(t=>{t.addEventListener("input",()=>E(Number(t.dataset.talentoTexto))),t.addEventListener("change",()=>d(i=>{const r=Number(t.dataset.talentoTexto);return i[r]={...i[r],texto:t.value},i}))}),o.querySelectorAll("[data-rp]").forEach(t=>t.addEventListener("change",()=>u(i=>({ficha:{...i,rp:{...i.rp,[t.dataset.rp]:t.value}}})))),s("[data-equip-mais]",()=>u(t=>({ficha:{...t,equipamentos:[...t.equipamentos,{id:Qa("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),s("[data-equip-excluir]",t=>u(i=>({ficha:{...i,equipamentos:i.equipamentos.filter((r,p)=>p!==Number(t.dataset.equipExcluir))}}))),o.querySelectorAll("[data-equip-nome]").forEach(t=>t.addEventListener("change",()=>u(i=>{const r=[...i.equipamentos],p=Number(t.dataset.equipNome);return r[p]={...r[p],nome:t.value},{ficha:{...i,equipamentos:r}}}))),o.querySelectorAll("[data-equip-descricao]").forEach(t=>t.addEventListener("change",()=>u(i=>{const r=[...i.equipamentos],p=Number(t.dataset.equipDescricao);return r[p]={...r[p],descricao:t.value},{ficha:{...i,equipamentos:r}}}))),o.querySelectorAll("[data-riqueza]").forEach(t=>t.addEventListener("change",()=>u(i=>({ficha:{...i,riquezas:{...i.riquezas,[Number(t.dataset.riqueza)]:t.value}}}))));const x=t=>u(i=>({ficha:{...i,notas:t([...i.notas])}}));s("[data-nota-mais]",()=>x(t=>[...t,{id:Qa("nota"),titulo:"",texto:""}])),s("[data-nota-excluir]",t=>x(i=>i.filter((r,p)=>p!==Number(t.dataset.notaExcluir)))),s("[data-nota-cima]",t=>x(i=>{const r=Number(t.dataset.notaCima);return[i[r-1],i[r]]=[i[r],i[r-1]],i})),s("[data-nota-baixo]",t=>x(i=>{const r=Number(t.dataset.notaBaixo);return[i[r+1],i[r]]=[i[r],i[r+1]],i})),o.querySelectorAll("[data-nota-titulo]").forEach(t=>t.addEventListener("change",()=>x(i=>{const r=Number(t.dataset.notaTitulo);return i[r]={...i[r],titulo:t.value},i}))),o.querySelectorAll("[data-nota-texto]").forEach(t=>t.addEventListener("change",()=>x(i=>{const r=Number(t.dataset.notaTexto);return i[r]={...i[r],texto:t.value},i}))),s("[data-atributo-rolar]",t=>{const i=t.dataset.atributoRolar;y!=null&&y.rolando||(Xe(),(y==null?void 0:y.tokenId)===l&&y.atributo===i?y=null:(y={tokenId:l,atributo:i,conjunto:Ra,resultado:"",rolando:!1},et=!0),L())});function L(){var p;const t=o.querySelector(".ficha-atributos"),i=Aa(v);if(!t||!i){k(!0);return}(p=t.querySelector(".rolagem-atributo"))==null||p.remove(),o.querySelectorAll("[data-atributo-rolar]").forEach($=>$.classList.toggle("sel",(y==null?void 0:y.atributo)===$.dataset.atributoRolar));const r=y?ae(i,y):"";r&&t.insertAdjacentHTML("beforeend",r),va=me(va,(y==null?void 0:y.atributo)??null,r),r&&m(),ka()}function m(){var r,p;const t=o.querySelector("#conjunto-atributo");t&&et&&(et=!1,t.focus(),t.select()),t==null||t.addEventListener("input",()=>{y&&(y.conjunto=t.value)}),(r=o.querySelector("[data-atributo-cancelar]"))==null||r.addEventListener("click",()=>{y!=null&&y.rolando||(y=null,L())});const i=async()=>{var K;const $=y;if(!$||$.tokenId!==l||$.rolando)return;$.conjunto=(t==null?void 0:t.value)??$.conjunto,$.rolando=!0,$.resultado="";const R=o.querySelector("[data-atributo-confirmar]");R&&(R.disabled=!0,R.textContent="Rolando…"),t&&(t.disabled=!0);const oa=o.querySelector("[data-atributo-cancelar]");oa&&(oa.disabled=!0);let J=!1;try{const B=Aa(v);if(!B)throw new Error("ficha sumiu");if(!Ga(v,Q(v),a)){$.resultado="Você não acessa esta ficha.";return}const ca=B.atributos[$.atributo],fa=!v.visible||B.tipo==="ameaca",j=Fe($.conjunto,ca),sa=j.notacao,Z=document.createElement("div");if(Z.className="bandeja-dados",(K=o.querySelector(".rolagem-atributo"))==null||K.append(Z),Xt(Z,j),ka(),!fa){const ia=`rolagem-${Date.now().toString(36)}-${++Ue}`;Yt.add(ia),T.broadcast.sendMessage(Lt,{id:ia,rotulo:`${v.name||"Token"} rolou ${$.atributo}`,dados:j.dados,total:j.total,resumo:j.resumo,notacao:sa},{destination:"REMOTE"}).catch(()=>{})}await new Promise(ia=>setTimeout(ia,Gt)),$.resultado=`🎲 ${$.atributo} ${sa} = ${j.total} (${j.resumo})`;const qa=`${v.name||"Token"} rolou ${$.atributo}: ${sa} = ${j.total} (${j.resumo})`;Fa(ia=>At(ia,qa,fa)).catch(()=>null),$.rolando=!1,J=!0,y===$&&k(!0)}catch(B){$.resultado=B instanceof Ea?B.message:"Não deu para rolar agora."}finally{$.rolando=!1,!J&&y===$&&k(!0)}};(p=o.querySelector("[data-atributo-confirmar]"))==null||p.addEventListener("click",()=>{i()}),t==null||t.addEventListener("keydown",$=>{$.key==="Enter"&&($.preventDefault(),i()),$.key==="Escape"&&($.preventDefault(),y!=null&&y.rolando||(y=null,L()))})}m(),s("[data-subida-pv]",()=>{I&&(I.pontosPv+=1),k()}),s("[data-subida-pm]",()=>{I&&(I.pontosPm+=1),k()}),s("[data-subida-pv-menos]",()=>{I&&(I.pontosPv-=1),k()}),s("[data-subida-pm-menos]",()=>{I&&(I.pontosPm-=1),k()}),s("[data-subida-atributo]",t=>{I&&(I.atributo=t.dataset.subidaAtributo),k()}),(W=o.querySelector("#subida-talento-nome"))==null||W.addEventListener("input",t=>{I&&(I.talentoNome=t.target.value)}),(ea=o.querySelector("#subida-talento-texto"))==null||ea.addEventListener("input",t=>{I&&(I.talentoTexto=t.target.value)}),s("[data-subida-depois]",()=>{I=null,k()}),s("[data-subida-aplicar]",async()=>{var r,p;if(!I)return;const t=I;t.talentoNome=((r=o.querySelector("#subida-talento-nome"))==null?void 0:r.value)??"",t.talentoTexto=((p=o.querySelector("#subida-talento-texto"))==null?void 0:p.value)??"";const i=await Xa(l,($,R)=>$?Ne($,R,t):null,a).catch(()=>!1);_=i?"":"Subida recusada: confira pontos e atributo.",i&&(I=null),k()})}function te(e,a,o,s){var L;const n=Ca("bastidores"),l=Wt(e,a),v=new Map(s.map(m=>[m.id,m.name])),u=l.filter(m=>(m.name||"").toLowerCase().includes(tt.trim().toLowerCase())).map(m=>{const w=Aa(m),S=rt(m),Y=Vt(o,m.id),A=Q(m);return`<button class="bastidor-linha" data-bastidor-token="${m.id}">
        ${Jt(m,m.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${h(m.name||"Token")}</span>
          <span class="sub">${w?`${w.tipo==="jogador"?"Jogador":`Ameaça · ${Na[w.categoria??"comum"]}`} · N ${w.nivel}`:"Sem ficha — clique para criar"}
          ${Y?` · ${ha(Y.grupo)}`:""}
          ${A?` · dono: ${h(v.get(A)??"jogador")}`:" · dono: mestre"}
          ${m.visible?"":" · oculto"}</span>
          ${S?`<span class="sub">PV ${S.pv}/${S.pvMax} · PM ${S.pm}/${S.pmMax} · PA ${S.pa}/${S.paMax} · PAr ${S.par}/${S.parMax}</span>`:""}
        </span>
      </button>`}).join(""),g=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      value="${h(tt)}" autocomplete="off" />
    <p class="ficha-dica">${a.papel==="GM"?`${l.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${u||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(g===Ta)return;Ta=g;const d=document.activeElement,E=n.querySelector("#lista-bastidores");if(d&&n.contains(d)&&d.id==="busca-bastidores"&&E){E.innerHTML=u||'<p class="vazio grande">Nenhum token acessível.</p>',Mt(n);return}const x=n.scrollTop;n.innerHTML=g,n.scrollTop=x,(L=n.querySelector("#busca-bastidores"))==null||L.addEventListener("input",m=>{tt=m.target.value,Ta="",n.querySelector("#lista-bastidores")&&te(e,a,o,s)}),Mt(n)}function Mt(e){e.querySelectorAll("[data-bastidor-token]").forEach(a=>a.addEventListener("click",()=>{U=a.dataset.bastidorToken,b=null,I=null,_="",H="ficha",dt(),ma=0,k()}))}async function no(){var E,x,L,m,w,S,Y,A,X,W,ea,t,i,r;const e=++Oa,a=[F,va,Ta],o=((E=document.querySelector(".lista-combate"))==null?void 0:E.scrollTop)??0,[s,n,l,v,u]=await Promise.all([Da(),pa(),qt(),T.player.getSelection(),Ye()]);if(e!==Oa)return;const g=u.find(p=>p.id===l.id);if(g!=null&&g.name&&(za=g.name),Ct(s),H==="iniciativa"){const p=l.papel==="GM",$=new Set(v??[]),R=C=>{var D;return ht(((D=n.get(C))==null?void 0:D.visible)??!0,l.papel)},oa={...s,participantes:s.participantes.filter(C=>R(C.tokenId))},J=ft(s,v),K=J?n.get(J):void 0,B=J?R(J):!1,ca=!!J&&$a(Q(K),l),fa=s.fase==="combate"?`Rodada ${s.rodada} · <strong>${s.detentor?ha(s.detentor):"—"}</strong>`:s.fase==="encerrado"?`Encerrado (rodada ${s.rodada})`:"Preparando",j=(C,D,aa,na,la="")=>`<button class="controle ${la}" id="${C}" ${aa?"":"disabled"}
       title="${h(na)}" aria-label="${h(na)}">${D}</button>`,sa=`
    <div class="controles">
      ${s.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(C=>`
            <button class="segmento ${Wa===C?"ativo":""}"
              data-detentor="${C}" ${p?"":"disabled"}
              title="${ha(C)} abrem com a iniciativa">${ha(C)}</button>`).join("")}
        </span>
        ${j("iniciar","▶ Iniciar",p&&s.participantes.length>0,p?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal iniciar")}
      `:""}
      ${j("preparar","⚙ Preparar",p,s.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos","preparar")}
      ${j("reiniciar","↺",p&&s.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${j("encerrar","■",p&&s.fase!=="encerrado","Encerrar: sair de combate e remover os chevrons, sem apagar recursos","icone")}
      ${j("voltar-turno","↩",p&&s.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
    </div>
    ${s.fase==="combate"?`
    <div class="acoes-turno">
      ${j("passar-iniciativa","Passar iniciativa",ca,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${j("perder-iniciativa","Perder iniciativa",ca,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${J?`Agindo: <strong>${B?h((K==null?void 0:K.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com chevron."}</p>`:""}`,Z=C=>{const{podemAgir:D,total:aa}=ge(oa,C),na=s.fase==="combate"&&s.detentor===C,la=oa.participantes.filter(c=>c.grupo===C).map(c=>{const f=n.get(c.tokenId),P=(f==null?void 0:f.name)||"Token removido",q=Ee(s,c.tokenId),M=$a(Q(f),l),O=ke(C),ra=Pe(C,l.papel)?rt(f):null,ba=!!ra&&wt(ra,l),ja=f&&!f.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${q} ${M?"":"sem-acoes"} ${$.has(c.tokenId)?"selecionado":""}"
             data-token="${c.tokenId}" title="${h(P)} — ${gt[q]}">
          ${Jt(f,P)}
          <span class="nome-bloco"><span class="nome">${h(P)} ${ja}</span>
            <span class="estado">${gt[q]}</span></span>
          ${M?`<button class="mini" data-mover="${c.tokenId}:${O}"
              title="Mover para ${ha(O)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${c.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${ra?_e(c.tokenId,ra,ba):""}
        </div>`}).join("");return`
    <section class="grupo ${na?"detem":""}">
      <h2>${ha(C)} <span class="contador">${D}/${aa}</span>
        ${na?'<span class="selo">iniciativa</span>':""}</h2>
      ${la||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},qa=s.participantes.filter(C=>!R(C.tokenId)).map(C=>{var D;return(D=n.get(C.tokenId))==null?void 0:D.name}).filter(C=>!!C),ia=ta?bt($t(s,T.room.id).filter(C=>!qa.some(D=>C.includes(D))),l.papel):[],_a=`
  <div class="painel${z?" lista-colapsada":""}">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados (proto rolador)</span><span class="estado-combate">${fa}</span></span><button class="controle icone fechar" id="fechar" title="Fechar o painel" aria-label="Fechar o painel">✕</button></div>
      ${sa}
      ${V?`<div class="mensagem">${h(V)}</div>`:""}
    </header>
    <button class="divisor-lista" id="alternar-lista" aria-expanded="${!z}"
      title="${z?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo"}">
      <span class="divisor-linha"></span><span class="divisor-seta">${z?"▸":"▾"}</span><span class="divisor-linha"></span>
    </button>
    <main class="lista-combate" ${z?"hidden":""}>
      ${oa.participantes.length===0?`
        <p class="vazio grande">${p?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${Z("aliados")}
      ${Z("ameacas")}
      <details class="opcoes" ${Pa?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <details class="log-interno" ${ta?"open":""}>
          <summary>📜 Log da rodada ${s.rodada}</summary>
          <ul class="log-lista">${Ua(ia.map(h))}</ul>
        </details>
        <p>Contadores (depuração): ${h(ue())}</p>
        <p>Recursos no token: selecionar abre PV acima, PM abaixo e PA/PAr à
        direita — clique no número, digite <strong>-3</strong> e Enter. Dono do
        token é quem detém a ficha. Ao passar/perder o turno, o fôlego de
        combate recupera PA/PAr cheios de quem agiu.</p>
        ${p?`
        <div class="opcoes-botoes">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>`:"<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>"}
      </details>
    </main>
  </div>`;if(_a!==F){F=_a,Ca("iniciativa").innerHTML=_a;const C=document.querySelector(".lista-combate");C&&C.scrollTop===0&&(C.scrollTop=o);const D=async(c,f)=>{c&&await Ct(c),V=c?"":f,N()},aa=async(c,f)=>D(await Fa(c),f);G.querySelectorAll("[data-detentor]").forEach(c=>c.addEventListener("click",()=>{Wa=c.dataset.detentor,N()})),(x=document.getElementById("iniciar"))==null||x.addEventListener("click",()=>aa(c=>Te(c,Wa),"Não dá para iniciar: o grupo escolhido está vazio.")),(L=document.getElementById("preparar"))==null||L.addEventListener("click",async()=>{const c=await ve().catch(()=>null);if(c){const f=c.participantes.filter(P=>P.grupo==="aliados").length;V=`Preparado: ${f} Aliado(s), ${c.participantes.length-f} Ameaça(s), todos com recursos.`,N()}else V="Nada para preparar (sem tokens Character novos na cena).",N()}),(m=document.getElementById("reiniciar"))==null||m.addEventListener("click",()=>aa(we,"Nada para reiniciar.")),(w=document.getElementById("encerrar"))==null||w.addEventListener("click",()=>aa(Re,"Combate já encerrado.")),(S=document.getElementById("voltar-turno"))==null||S.addEventListener("click",async()=>D(await fe(),"Nada para voltar.")),(Y=document.getElementById("fechar"))==null||Y.addEventListener("click",async()=>{await T.broadcast.sendMessage(nt,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const na=c=>async()=>{const f=await Da(),P=ft(f,await T.player.getSelection().catch(()=>{}));if(!P){V="Selecione um token com chevron primeiro.",N();return}const q=(await pa()).get(P);if(!$a(Q(q),await ga())){V="Só o dono do token ou o mestre conclui este turno.",N();return}D(await ye(P,c,(q==null?void 0:q.name)||"Token"),"Este turno já foi concluído.")};(A=document.getElementById("passar-iniciativa"))==null||A.addEventListener("click",na("passar")),(X=document.getElementById("perder-iniciativa"))==null||X.addEventListener("click",na("perder")),G.querySelectorAll("[data-mover]").forEach(c=>c.addEventListener("click",async f=>{f.stopPropagation();const[P,q]=c.dataset.mover.split(":"),M=(await pa()).get(P);if(!$a(Q(M),await ga())){V="Só o dono do token ou o mestre move este token.",N();return}aa(O=>je(O,P,q),"Token já está nesse grupo.")})),G.querySelectorAll("[data-remover]").forEach(c=>c.addEventListener("click",async f=>{f.stopPropagation();const P=c.dataset.remover,q=(await pa()).get(P);if(!$a(Q(q),await ga())){V="Só o dono do token ou o mestre remove este token.",N();return}aa(M=>De(M,[P]),"Token já saiu da iniciativa.")})),G.querySelectorAll(".linha-participante").forEach(c=>c.addEventListener("click",async()=>{const f=c.dataset.token;await T.player.select([f],!0).catch(()=>{});const P=await Da(),q=Vt(P,f),M=(await pa()).get(f);q&&q.grupo===P.detentor&&!q.agiu&&$a(Q(M),await ga())&&await Fa(O=>be(O,f)),N()})),(W=document.getElementById("alternar-lista"))==null||W.addEventListener("click",()=>{z=!z;const c=document.querySelector(".lista-combate"),f=document.getElementById("alternar-lista"),P=document.querySelector(".painel");if(c&&(c.hidden=z),P==null||P.classList.toggle("lista-colapsada",z),f){f.setAttribute("aria-expanded",String(!z)),f.title=z?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo";const q=f.querySelector(".divisor-seta");q&&(q.textContent=z?"▸":"▾")}F=pe(F,z),ma=0,ka()}),(ea=document.querySelector(".log-interno"))==null||ea.addEventListener("toggle",async c=>{if(ta=c.target.open,!ta){F=vt(F,Ua([])),Ka(!1);return}Ka(!0);const f=Oa,P=await Promise.all([Da(),pa(),qt()]).catch(()=>null);if(!P||f!==Oa||!ta)return;const[q,M,O]=P,ra=q.participantes.filter(da=>{var ua;return!ht(((ua=M.get(da.tokenId))==null?void 0:ua.visible)??!0,O.papel)}).map(da=>{var ua;return(ua=M.get(da.tokenId))==null?void 0:ua.name}).filter(da=>!!da),ba=bt($t(q,T.room.id).filter(da=>!ra.some(ua=>da.includes(ua))),O.papel),ja=Ua(ba.map(h)),ut=document.querySelector(".log-lista");ut&&(ut.innerHTML=ja),F=vt(Nt(F,Pa,ta),ja),ma=0,ka(!0)});const la=async(c,f)=>{V=await zt(c,f,await ga()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",N()};G.querySelectorAll(".recursos-linha").forEach(c=>c.addEventListener("click",f=>f.stopPropagation())),G.querySelectorAll("[data-recurso-passo]").forEach(c=>c.addEventListener("click",f=>{f.stopPropagation();const[P,q,M]=c.dataset.recursoPasso.split(":");la(P,O=>Dt(O,q,Number(M)))})),G.querySelectorAll("[data-recurso-pip]").forEach(c=>c.addEventListener("click",f=>{f.stopPropagation();const[P,q,M]=c.dataset.recursoPip.split(":");la(P,O=>Ot(O,q,Number(M)))})),G.querySelectorAll("[data-recurso-valor]").forEach(c=>{let f=!1;const P=()=>{ya=!0,document.activeElement!==c&&c.focus({preventScroll:!0}),c.select()};c.addEventListener("pointerdown",M=>{c.disabled||(M.preventDefault(),M.stopPropagation(),P())}),c.addEventListener("click",M=>{M.stopPropagation(),c.disabled||P()}),c.addEventListener("focus",()=>{ya=!0,c.select()});const q=async()=>{if(f)return;const[M,O]=c.dataset.recursoValor.split(":");f=!0,ya=!1;const ra=c.value;c.blur(),await la(M,ba=>Rt(ba,O,ra)??ba)};c.addEventListener("keydown",M=>{M.key==="Enter"&&(M.preventDefault(),q()),M.key==="Escape"&&(f=!0,ya=!1,c.blur(),N())}),c.addEventListener("blur",()=>{f||q()})}),(t=document.querySelector(".opcoes"))==null||t.addEventListener("toggle",c=>{Pa=c.target.open,Ka(Pa)}),(i=document.getElementById("ativar"))==null||i.addEventListener("click",async()=>{const c=await T.player.getSelection();if(!(c!=null&&c.length)){V="Selecione um token primeiro.",N();return}await T.scene.items.updateItems(c,f=>{for(const P of f)P.layer==="CHARACTER"&&!P.metadata[Ja]&&(P.metadata[Ja]={...Tt})}),V="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",N()}),(r=document.getElementById("remover-recursos"))==null||r.addEventListener("click",async()=>{const c=await T.player.getSelection();if(!(c!=null&&c.length)){V="Selecione um token primeiro.",N();return}await T.scene.items.updateItems(c,f=>{for(const P of f)delete P.metadata[Ja]}),V="Recursos removidos do token.",N()})}}H==="ficha"&&so(n,l,v,u),H==="bastidores"&&te(n,l,s,u),(a[0]!==F||a[1]!==va||a[2]!==Ta||H!==St)&&(St=H,ka())}let ot=0,st=null;async function ro(){var e,a;if(!(It(ya,(e=document.activeElement)==null?void 0:e.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))))try{await Promise.race([de("desenhos-painel",no),new Promise((o,s)=>setTimeout(()=>s(new Error("leitura demorou")),3e3))]),ot=0}catch(o){console.error("Degraus: painel não desenhou, tentará de novo",o),ot<10&&st===null&&(ot+=1,st=setTimeout(()=>{st=null,N()},600))}}const co=re(ro,50);function N(e=!0){var a,o;It(ya,(a=document.activeElement)==null?void 0:a.tagName)&&((o=document.activeElement)!=null&&o.classList.contains("mini-valor"))||co(e)}T.onReady(()=>{ee();let e={comHistorico:"",semHistorico:""};T.scene.onMetadataChange(n=>{const l=n,v=pt(l,mt),u=pt(l,mt,{incluirHistorico:!1}),d=H==="iniciativa"&&ta?v!==e.comHistorico:u!==e.semHistorico;e={comHistorico:v,semHistorico:u},d&&N(!1)});let a="";T.scene.items.onChange(n=>{oe("eventos-itens");const l=se("impressao-itens",()=>xt.impressao(n,ce,{tokenFichaId:H==="ficha"?U:null}));l!==a&&(a=l,N(!1))});let o="";T.player.onChange(n=>{Ia={id:n.id,papel:n.role};const l=ie(n);l!==o&&(o=l,N(!1))});let s="";T.party.onChange(n=>{La=n.map(v=>({id:v.id,name:v.name,role:v.role}));const l=ne(n);l!==s&&(s=l,N(!1))}),T.scene.onReadyChange(n=>{n&&(xt.limpar(),N())}),N()});
