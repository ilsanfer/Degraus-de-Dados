import"./modulepreload-polyfill-B5Qt9EMX.js";import{X as mt,O as w,a as Tt,b as at,c as Na,h as Oa,_ as vt,Y as bt,Z as ft,s as $t,C as Rt,$ as ht,a0 as gt}from"./recursos-DwAdn6h9.js";import{e as wt,h as tt,c as Dt,a as Ot,j as jt,k as zt,l as Vt,d as Ht,b as Bt,t as Ft,s as Gt,n as _t,o as Ut}from"./contadores-CqywOVYQ.js";import{e as et,p as da,a as ua,k as Et,s as Jt,r as Yt,t as Xt,l as Qt,m as Kt,o as Wt,q as Zt,R as ot,u as ae,v as st,w as te,x as ee,y as oe,z as se,f as ie}from"./iniciativa-DfZdmMCx.js";import{l as ja,h as pa,d as X,p as ne,v as re,q as ma,a as Ta,r as Qa,c as ce,i as Pt,j as ba,k as Ra,R as ya,A as xa,m as yt,o as le,s as kt,O as Ka,P as Wa,K as it,u as za,w as de,x as ue,y as pe,z as nt,B as rt,C as At,D as me,E as ve,F as be,G as Va,H as fe,b as Ha,I as $e,J as he,L as ge}from"./combate-CT-V-Ywv.js";import{C as wa,r as Ee,D as Pe,E as ye}from"./rolador-BvQgBSJy.js";const G=document.getElementById("app"),ct=Ht();document.body.classList.add("painel-iniciativa");const Ca=new URLSearchParams(location.search);let z=["ficha","iniciativa","bastidores"].includes(Ca.get("guia"))?Ca.get("guia"):"iniciativa",B=Ca.get("token")||null,ka=Ca.get("opcoes")==="1",j=Ca.get("colapsado")==="1";const ke=!1;G.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="iniciativa">Iniciativa</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-iniciativa" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
</div>`;const ha=e=>document.getElementById(`guia-${e}`);function Za(){G.querySelectorAll("[data-guia]").forEach(e=>{const a=e.dataset.guia===z;e.classList.toggle("ativa",a),e.setAttribute("aria-selected",String(a))}),["ficha","iniciativa","bastidores"].forEach(e=>{ha(e).hidden=e!==z})}G.querySelectorAll("[data-guia]").forEach(e=>e.addEventListener("click",()=>{z!==e.dataset.guia&&(z=e.dataset.guia,Za(),$a=0,L())}));Za();let Ba="aliados",$a=0,lt=null;function Da(e=!1){requestAnimationFrame(()=>{const a=document.querySelector(".painel-shell");if(!a)return;const s=ha(z),i=s.querySelector(".painel"),r=s.querySelector(".lista-combate"),p=[a,s,i,r].map(d=>d?{height:d.style.height,flex:d.style.flex,overflowY:d.style.overflowY}:null),$=s.scrollTop,l=(r==null?void 0:r.scrollTop)??0;a.style.height="auto",s.style.height="auto",s.style.flex="0 0 auto",s.style.overflowY="visible",i&&(i.style.height="auto"),r&&(r.style.flex="0 0 auto",r.style.overflowY="visible");const g=Math.ceil(a.offsetHeight)+12;[a,s,i,r].forEach((d,k)=>{const x=p[k];d&&x&&(d.style.height=x.height,d.style.flex=x.flex,d.style.overflowY=x.overflowY)}),s.scrollTop=$,r&&(r.scrollTop=l),e&&r&&(r.scrollTop=r.scrollHeight),!(Math.abs(g-$a)<=2)&&($a=g,w.broadcast.sendMessage(Na,{tipo:"painel-altura",altura:g,guia:z,token:B,colapsado:j,opcoes:ka,log:ke},{destination:"LOCAL"}).catch(()=>{}))})}let O="",dt=0,sa="";function Ae(e){sa=_t(sa,ka),$a=0,Da(e)}let va=!1,Fa=-1,Ga=null;async function ut(e){if(!Yt(e.revisao,Fa))return;Fa=Math.max(Fa,e.revisao);const a=Xt(e);a!==Ga&&(Ga=a,await w.action.setBadgeText(a).catch(()=>{Ga=null}))}function h(e){return e.replace(/[&<>\"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a])}function xt(e,a){var i;const s=e&&e.type==="IMAGE"?(i=e.image)==null?void 0:i.url:void 0;return s?`<img class="retrato" src="${h(s)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${h((a||"?").slice(0,1).toUpperCase())}</span>`}function xe(e,a,s){const i=s?"":"disabled",r=($,l,g,d)=>`
    <span class="mini-recurso" title="${d} ${l}/${g}">
      <span class="mini-rotulo">${d}</span>
      <button class="mini-passo" data-recurso-passo="${e}:${$}:-1" ${i}
        aria-label="tirar 1 de ${d}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${$}"
        style="width:${Math.round($t(l,g)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${e}:${$}"
          value="${l}/${g}" ${i} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${d} ${l} de ${g}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${e}:${$}:1" ${i}
        aria-label="somar 1 de ${d}">+</button>
    </span>`,p=($,l,g,d)=>`<span class="mini-pips" title="${d} ${l}/${g}">
      <span class="mini-rotulo">${d}</span>${Array.from({length:Math.min(g,6)},(k,x)=>`<button class="mini-pip ${$} ${x<l?"aceso":""}"
          data-recurso-pip="${e}:${$}:${x}" ${i}
          aria-label="${d} ${x+1} de ${g}${x<l?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${r("pv",a.pv,a.pvMax,"PV")}${r("pm",a.pm,a.pmMax,"PM")}
    <span class="linha-pips">${p("pa",a.pa,a.paMax,"PA")}${p("par",a.par,a.parMax,"PAr")}</span>
  </span>`}let ga="jogo",H="",_a="",E=null,Ua=!1,Ce=0,Ma=null,Ea=null,Pa=null;async function Se(){return Ea||(Ea=(await w.party.getPlayers().catch(()=>[])).map(a=>({id:a.id,name:a.name,role:a.role})),Ea)}async function qe(){return Pa||(Pa=await ma(),Pa)}function Me(){return Ma||(w.player.getName().then(e=>{e&&(Ma=e)}).catch(()=>{}),"Jogador")}let Ia=null,ca="",Aa="",Xa=!1,qa=null,f=null;const Ie=e=>({tokenId:e,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",origem:Ka[0],origemCustom:"",profissao:Wa[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let I=null;const fa=(e,a)=>e==="Personalizada…"?a.trim():e,Ct=e=>["ancestralidade","origem","profissao"].every(a=>fa(e[a],e[`${a}Custom`])!=="");function St(e,a){return[...e.values()].filter(s=>s.layer==="CHARACTER").filter(s=>Ra(s,X(s),a)).sort((s,i)=>(s.name||"").localeCompare(i.name||"","pt-BR"))}function Le(e,a){var i;const s=e.type==="IMAGE"?(i=e.image)==null?void 0:i.url:void 0;return s?`<img class="ficha-token" src="${h(s)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${h(a.slice(0,1).toUpperCase())}</span>`}function La(e,a,s,i,r){return`<label class="ficha-rotulo">${a}</label>
  <select class="ficha-campo" data-identidade="${e}">
    ${[...s,"Personalizada…"].map(p=>`<option ${p===i?"selected":""}>${h(p)}</option>`).join("")}
  </select>
  ${i==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${e}"
        placeholder="Escreva a sua opção" value="${h(r)}" />`:""}`}function Ne(e){(!f||f.tokenId!==e.id)&&(f=Ie(e.id));const a=f,s=a.tipo==="ameaca"&&a.nivel>1?5:4,i=`<div class="criacao-passos">${Array.from({length:s},(d,k)=>`<i class="${k<a.passo?"on":""}"></i>`).join("")}</div>`;let r="";if(a.passo===1)r=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${h(e.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      <button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>
    </div>
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(d=>`<button data-criacao-categoria="${d}"
        class="${a.categoria===d?"sel":""}">${ya[d]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)r=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${La("ancestralidade","Ancestralidade",kt,a.ancestralidade,a.ancestralidadeCustom)}
    ${La("origem","Origem",Ka,a.origem,a.origemCustom)}
    ${La("profissao","Profissão",Wa,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${it.map((d,k)=>`<option value="${k}" ${a.kit===k?"selected":""}>${h(d.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const d=fa(a.ancestralidade,a.ancestralidadeCustom),k=de[d],x=2-za(a.atributos);r=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${k?`; ${k} é o restrito de ${h(d)} e não recebe o ponto de ancestralidade`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${x}</strong></p>
    <div class="ficha-atributos">${xa.map(M=>`
      <div class="ficha-atributo"><span>${M}${M===k?" · restrito":""}</span>
      <b>${a.atributos[M]>0?"+":""}${a.atributos[M]}</b>
      <small>CD ${yt(a.atributos[M])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${M}" ${ue(a.atributos,M)?"":"disabled"}>−</button>
        <button data-atributo-mais="${M}" ${pe(a.atributos,M,d)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&s===5){const k=nt(a)-a.pontosPv-a.pontosPm,x=rt(a.nivel),M=za(a.atributosPares);r=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${ya[a.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${k} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${k<=0?"disabled":""}>PV + (${a.pontosPv})</button>
        <button data-evolucao-pm ${k<=0?"disabled":""}>PM + (${a.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
        <button data-evolucao-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${x-M} restantes</span></div>
      <div class="escolha-4">${xa.map(u=>{const N=a.atributos[u]+a.atributosPares[u];return`<button data-evolucao-atributo="${u}"
          ${M>=x||N>=4?"disabled":""}>${u} + (${N>0?"+":""}${N})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const d=Mt(a),k=At(d,qt(a),null);r=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${ya[a.categoria]}`}
    · ${h(d.ancestralidade)} · ${h(d.origem)} · ${h(d.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${k.pvMax}</b></div>
      <div>PM<b>${k.pmMax}</b></div><div>PA<b>${k.paMax}</b></div>
      <div>PAr<b>${k.parMax}</b></div>
    </div>
    <p class="ficha-dica">${me(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${h(it[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const p=Ct(a),$=ve(a.atributos,fa(a.ancestralidade,a.ancestralidadeCustom)),l=s<5||a.pontosPv+a.pontosPm===nt(a)&&za(a.atributosPares)===rt(a.nivel),g=a.passo===1?!0:a.passo===2?p:a.passo===3?$:l;return`${i}${r}
  ${H?`<div class="mensagem">${h(H)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<s?`<button class="controle principal" data-criacao-avancar ${g?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${g?"":"disabled"}>Criar ficha</button>`}
  </div>`}function qt(e){return{pv:e.atributosPares.FOR+e.atributosPares.DES,pm:e.atributosPares.INT+e.atributosPares.VON}}function Mt(e){const a={...e.atributos};for(const s of xa)a[s]+=e.atributosPares[s];return{tipo:e.tipo,categoria:e.tipo==="ameaca"?e.categoria:null,nivel:e.tipo==="jogador"?1:e.nivel,ancestralidade:fa(e.ancestralidade,e.ancestralidadeCustom),origem:fa(e.origem,e.origemCustom),profissao:fa(e.profissao,e.profissaoCustom),atributos:a,pontosPv:e.pontosPv,pontosPm:e.pontosPm,kit:e.tipo==="jogador"?e.kit:null}}function Te(e,a,s){const i=s?"":"disabled",r=($,l,g,d)=>`
    <span class="mini-recurso" title="${d} ${l}/${g}">
      <span class="mini-rotulo">${d}</span>
      <button class="mini-passo" data-ficha-passo="${e}:${$}:-1" ${i}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${$}"
        style="width:${Math.round($t(l,g)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${e}:${$}"
          value="${l}/${g}" ${i} autocomplete="off" spellcheck="false"
          aria-label="${d} ${l} de ${g}" /></span>
      <button class="mini-passo" data-ficha-passo="${e}:${$}:1" ${i}>+</button>
    </span>`,p=($,l,g,d)=>`<span class="mini-pips" title="${d} ${l}/${g}">
      <span class="mini-rotulo">${d}</span>${g===0?`<span class="ficha-dica">sem ${d}</span>`:Array.from({length:Math.min(g,6)},(k,x)=>`<button class="mini-pip ${$} ${x<l?"aceso":""}"
            data-ficha-pip="${e}:${$}:${x}" ${i}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${r("pv",a.pv,a.pvMax,"PV")}${r("pm",a.pm,a.pmMax,"PM")}
    <span class="linha-pips">${p("pa",a.pa,a.paMax,"PA")}${p("par",a.par,a.parMax,"PAr")}</span>
  </div>`}function Re(e,a){const s=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${s} aria-label="Acrescentar talento">+</button></div>`+e.talentos.map((i,r)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${r}" value="${h(i.nome)}"
        placeholder="Nome do talento" ${s} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${r}"
          ${i.nome.trim()||i.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${r}" ${r===0||!a?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${r}" ${r===e.talentos.length-1||!a?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${r}" ${s} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${r}"
      placeholder="Texto editável do talento" ${s}>${h(i.texto)}</textarea>
  </div>`).join("")}function we(e,a){const s=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${s} aria-label="Acrescentar equipamento">+</button></div>`+e.equipamentos.map((i,r)=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${r}" value="${h(i.nome)}" ${s} />
    <button class="iconbtn" data-equip-excluir="${r}" ${s} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${r}"
    placeholder="Descrição do equipamento" ${s}>${h(i.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+he.map(({categoria:i,condicao:r})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${i}</b><small>${r}</small></div>
    <select data-riqueza="${i}" ${s}>${ge.map(p=>`<option ${e.riquezas[i]===p?"selected":""}>${p}</option>`).join("")}
    </select></div>`).join("")}function De(e,a){const s=a?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${s} aria-label="Acrescentar nota">+</button></div>`+(e.notas.length?e.notas.map((i,r)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${r}" value="${h(i.titulo)}"
        placeholder="Título da nota" ${s} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${r}" ${r===0||!a?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${r}" ${r===e.notas.length-1||!a?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${r}" ${s} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${r}"
      placeholder="Texto da nota" ${s}>${h(i.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function Oe(e,a){(!I||I.tokenId!==e.id)&&(I={tokenId:e.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const s=I,i=a.nivel+1,r=be(a),p=2-s.pontosPv-s.pontosPm,$=p===0&&(!r||s.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${i}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${a.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${p} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${p<=0?"disabled":""}>PV + (${s.pontosPv})</button>
      <button data-subida-pm ${p<=0?"disabled":""}>PM + (${s.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${s.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${s.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${r?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${xa.map(l=>`<button data-subida-atributo="${l}" class="${s.atributo===l?"sel":""}"
        ${a.atributos[l]>=4?"disabled":""}>${l} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      value="${h(s.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      placeholder="Texto editável">${h(s.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${$?"":"disabled"}>Aplicar N ${i}</button></div>
  </div>`}function It(e,a){const s=e.atributos[a.atributo];return`
        <div class="rolagem-atributo">
          <span class="rolagem-rotulo">${a.atributo}
            ${s>0?"+":""}${s} · conjunto</span>
          <input class="ficha-campo" id="conjunto-atributo"
            value="${h(a.conjunto)}"
            placeholder="${wa}" autocomplete="off" spellcheck="false"
            ${a.rolando?"disabled":""}
            aria-label="Conjunto de dados para rolar ${a.atributo}, padrão ${wa}" />
          <button class="controle principal" data-atributo-confirmar
            ${a.rolando?"disabled":""}>${a.rolando?"Rolando…":"🎲 Rolar"}</button>
          <button class="iconbtn" data-atributo-cancelar
            ${a.rolando?"disabled":""}
            aria-label="Cancelar rolagem">×</button>
          ${a.resultado?`<p class="rolagem-resultado">${h(a.resultado)}</p>`:""}
        </div>`}function je(e,a,s,i=[]){var M;const r=ha("ficha"),p=document.activeElement;if(!Xa&&p&&r.contains(p)&&["INPUT","TEXTAREA","SELECT"].includes(p.tagName))return;Xa=!1;const $=St(e,a);(!B||!$.some(u=>u.id===B))&&(B=(s??[]).find(N=>$.some(C=>C.id===N))??((M=$[0])==null?void 0:M.id)??null);const l=B?e.get(B):void 0,g=$.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${$.map(u=>`<option value="${u.id}"
        ${u.id===B?"selected":""}>${h(u.name||"Token")}</option>`).join("")}
    </select>`:"";let d;if(!l)d=`<p class="vazio grande">Nenhum token acessível na cena.
      ${a.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const u=ba(l);if(!u)d=Ne(l);else{const N=Qa(l)??{...vt},C=bt(N,a)||Ra(l,N.donoId,a),_=ga==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${u.exaustao}</span></div></div>
          ${Re(u,C)}`:ga==="personagem"?(a.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${N.donoId?"":"selected"}>Mestre</option>
            ${i.filter(P=>P.role!=="GM").map(P=>`<option value="${P.id}" ${N.donoId===P.id?"selected":""}>${h(P.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(P=>{const U=P==="ancestralidade"?kt:P==="origem"?Ka:Wa,Q=u[P],Z=Ia===P||!U.includes(Q),t=P==="ancestralidade"?"Ancestralidade":P==="origem"?"Origem":"Profissão";return La(`ficha-${P}`,t,U,Z?"Personalizada…":Q,Z?Q:"")+`<textarea class="ficha-campo rp" data-rp="${P}"
              placeholder="RP — como ${t.toLowerCase()} aparece no personagem"
              ${C?"":"disabled"}>${h(u.rp[P])}</textarea>`}).join(""):ga==="itens"?we(u,C):De(u,C);d=`
      <div class="ficha-cabecalho">
        ${Le(l,l.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${h(l.name||"")}"
            ${C?"":"disabled"} aria-label="Nome" />
          <span class="sub">${h(u.ancestralidade)} · ${h(u.origem)} · ${h(u.profissao)}</span>
          <span class="sub">${u.tipo==="jogador"?"Jogador":`Ameaça · ${ya[u.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${u.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${C?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${u.xp}/10</span>
            <button data-xp-mais ${C?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${Te(l.id,N,C)}
      <div class="ficha-atributos">${xa.map(P=>`
        <button class="ficha-atributo ${(E==null?void 0:E.tokenId)===l.id&&E.atributo===P?"sel":""}"
          data-atributo-rolar="${P}" ${C?"":"disabled"}
          title="Rolar ${P} (pergunta o conjunto, padrão ${wa})"
          aria-label="Rolar ${P} ${u.atributos[P]>0?"+":""}${u.atributos[P]} ">
        <span>${P} 🎲</span>
        <b>${u.atributos[P]>0?"+":""}${u.atributos[P]}</b>
        <small>CD ${yt(u.atributos[P])}</small></button>`).join("")}
        ${(E==null?void 0:E.tokenId)===l.id?It(u,E):""}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${u.exaustao>0?`−${u.exaustao} degrau${u.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${C?"":"disabled"}>−</button>
          <b>${u.exaustao}</b>
          <button data-exaustao-mais ${C?"":"disabled"}>+</button>
        </span></div>
      ${le(u)&&C?Oe(l,u):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([P,U])=>`<button data-subguia="${P}" class="${ga===P?"on":""}">${U}</button>`).join("")}
      </div>
      ${_}`}}const k=`<div class="ficha">${g}${d}
    ${H&&l&&ba(l)?`<div class="mensagem">${h(H)}</div>`:""}</div>`;if(k===ca)return;ca=k;const x=r.scrollTop;r.innerHTML=k,r.scrollTop=x,ze(e,a)}function A(e=!1){ca="",e&&(Xa=!0),L()}function ze(e,a){var N,C,_,P,U,Q,Z;const s=ha("ficha"),i=(t,o)=>s.querySelectorAll(t).forEach(n=>n.addEventListener("click",()=>o(n))),r=B?e.get(B):void 0;if((N=s.querySelector("#ficha-token"))==null||N.addEventListener("change",t=>{B=t.target.value,f=null,I=null,H="",E=null,A(!0)}),!r)return;const p=r.id,$=r,l=async(t,o="Só o dono do token ou o mestre edita esta ficha.")=>{H=await Va(p,(m,v)=>m?t(m,v):null,a).catch(()=>!1)?"":o,A()},g=async t=>{H=await Pt(p,t,a).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",A()};i("[data-criacao-tipo]",t=>{f&&(f.tipo=t.dataset.criacaoTipo,f.tipo==="jogador"&&(f.nivel=1),A())}),i("[data-criacao-categoria]",t=>{f&&(f.categoria=t.dataset.criacaoCategoria),A()}),(C=s.querySelector("#criacao-nivel"))==null||C.addEventListener("change",t=>{f&&(f.nivel=Math.max(1,Math.min(12,Math.round(Number(t.target.value))||1))),A()}),s.querySelectorAll("[data-identidade]").forEach(t=>t.addEventListener("change",()=>{const o=t.dataset.identidade;if(o.startsWith("ficha-")){const n=o.slice(6);t.value!=="Personalizada…"?(Ia=null,l(m=>({ficha:{...m,[n]:t.value}}))):(Ia=n,qa=o,A(!0));return}f&&(f[o]=t.value,t.value==="Personalizada…"&&(qa=o),A(!0))})),s.querySelectorAll("[data-identidade-custom]").forEach(t=>{qa===t.dataset.identidadeCustom&&(qa=null,t.focus(),t.select()),t.addEventListener("input",()=>{const o=t.dataset.identidadeCustom;if(o.startsWith("ficha-")||!f)return;f[`${o}Custom`]=t.value;const n=s.querySelector("[data-criacao-avancar]");n&&(n.disabled=!Ct(f))}),t.addEventListener("change",()=>{const o=t.dataset.identidadeCustom;if(o.startsWith("ficha-")){const n=o.slice(6);t.value.trim()&&(Ia=null,l(m=>({ficha:{...m,[n]:t.value.trim()}})));return}f&&(f[`${o}Custom`]=t.value)})}),(_=s.querySelector("#criacao-kit"))==null||_.addEventListener("change",t=>{f&&(f.kit=Number(t.target.value))}),i("[data-atributo-mais]",t=>{f&&(f.atributos[t.dataset.atributoMais]+=1),A()}),i("[data-atributo-menos]",t=>{f&&(f.atributos[t.dataset.atributoMenos]-=1),A()}),i("[data-evolucao-pv]",()=>{f&&(f.pontosPv+=1),A()}),i("[data-evolucao-pm]",()=>{f&&(f.pontosPm+=1),A()}),i("[data-evolucao-pv-menos]",()=>{f&&(f.pontosPv-=1),A()}),i("[data-evolucao-pm-menos]",()=>{f&&(f.pontosPm-=1),A()}),i("[data-evolucao-atributo]",t=>{f&&(f.atributosPares[t.dataset.evolucaoAtributo]+=1),A()}),i("[data-evolucao-refazer]",()=>{f&&(f.pontosPv=0,f.pontosPm=0,f.atributosPares={FOR:0,DES:0,INT:0,VON:0}),A()}),i("[data-criacao-voltar]",()=>{f&&(f.passo-=1),A()}),i("[data-criacao-avancar]",()=>{f&&(f.passo+=1),H="",A()}),i("[data-criacao-criar]",async()=>{if(!f)return;const t=f,o=Mt(t),n=await Va(p,(m,v)=>{if(m)return null;const R=v.donoId??(a.papel==="PLAYER"?a.id:null);return{ficha:fe(o),recursos:At(o,qt(t),R)}},a).catch(()=>!1);H=n?"":"Não deu para criar: a ficha já existe ou sem permissão.",n&&(f=null),A()}),i("[data-subguia]",t=>{ga=t.dataset.subguia,A()}),(P=s.querySelector("#ficha-dono"))==null||P.addEventListener("change",t=>{const o=t.target.value||null;l((n,m)=>({ficha:n,recursos:{...m,donoId:o}}))}),(U=s.querySelector("#ficha-nome"))==null||U.addEventListener("change",t=>{const o=t.target.value;l(n=>({ficha:n,nome:o}))}),i("[data-xp-mais]",()=>l(t=>({ficha:{...t,xp:t.xp+1}}))),i("[data-xp-menos]",()=>l(t=>({ficha:{...t,xp:Math.max(0,t.xp-1)}}))),i("[data-exaustao-mais]",()=>l(t=>({ficha:{...t,exaustao:t.exaustao+1}}))),i("[data-exaustao-menos]",()=>l(t=>({ficha:{...t,exaustao:Math.max(0,t.exaustao-1)}}))),i("[data-ficha-passo]",t=>{const[,o,n]=t.dataset.fichaPasso.split(":");g(m=>ht(m,o,Number(n)))}),i("[data-ficha-pip]",t=>{const[,o,n]=t.dataset.fichaPip.split(":");g(m=>gt(m,o,Number(n)))}),s.querySelectorAll("[data-ficha-valor]").forEach(t=>{let o=!1;const n=()=>{if(o)return;o=!0;const[,m]=t.dataset.fichaValor.split(":"),v=t.value;t.blur(),g(R=>ft(R,m,v)??R)};t.addEventListener("keydown",m=>{m.key==="Enter"&&(m.preventDefault(),n()),m.key==="Escape"&&(o=!0,t.blur(),A())}),t.addEventListener("blur",n)}),i("[data-talento-mostrar]",async t=>{var ta,ea;const o=Number(t.dataset.talentoMostrar),m=(await pa()).get(p),v=ba(m),R=v==null?void 0:v.talentos[o];if(!m||!v||!R)return;if(!Ra(m,X(m),a)){H="Você não acessa esta ficha.",A();return}const F=(ta=s.querySelector(`[data-talento-nome="${o}"]`))==null?void 0:ta.value,K=(ea=s.querySelector(`[data-talento-texto="${o}"]`))==null?void 0:ea.value,J=(F??R.nome).trim(),aa=K??R.texto,ia=J||"Talento";await w.broadcast.sendMessage(Na,{tipo:"talento-balao",tokenId:p,titulo:ia,texto:aa},{destination:"LOCAL"}).catch(()=>{});const D=!m.visible||v.tipo==="ameaca",na=`${m.name||"Token"} mostrou o talento “${ia}”${aa.trim()?`: ${aa.trim()}`:""}`;await Ta(S=>st(S,na,D)).catch(()=>null)});const d=t=>l(o=>({ficha:{...o,talentos:t([...o.talentos])}}));i("[data-talento-mais]",()=>d(t=>[...t,{id:Ha("talento"),nome:"",texto:""}])),i("[data-talento-excluir]",t=>d(o=>o.filter((n,m)=>m!==Number(t.dataset.talentoExcluir)))),i("[data-talento-cima]",t=>d(o=>{const n=Number(t.dataset.talentoCima);return[o[n-1],o[n]]=[o[n],o[n-1]],o})),i("[data-talento-baixo]",t=>d(o=>{const n=Number(t.dataset.talentoBaixo);return[o[n+1],o[n]]=[o[n],o[n+1]],o}));const k=t=>{var v,R;const o=s.querySelector(`[data-talento-mostrar="${t}"]`);if(!o)return;const n=((v=s.querySelector(`[data-talento-nome="${t}"]`))==null?void 0:v.value)??"",m=((R=s.querySelector(`[data-talento-texto="${t}"]`))==null?void 0:R.value)??"";o.disabled=!(n.trim()||m.trim())};s.querySelectorAll("[data-talento-nome]").forEach(t=>{t.addEventListener("input",()=>k(Number(t.dataset.talentoNome))),t.addEventListener("change",()=>d(o=>{const n=Number(t.dataset.talentoNome);return o[n]={...o[n],nome:t.value},o}))}),s.querySelectorAll("[data-talento-texto]").forEach(t=>{t.addEventListener("input",()=>k(Number(t.dataset.talentoTexto))),t.addEventListener("change",()=>d(o=>{const n=Number(t.dataset.talentoTexto);return o[n]={...o[n],texto:t.value},o}))}),s.querySelectorAll("[data-rp]").forEach(t=>t.addEventListener("change",()=>l(o=>({ficha:{...o,rp:{...o.rp,[t.dataset.rp]:t.value}}})))),i("[data-equip-mais]",()=>l(t=>({ficha:{...t,equipamentos:[...t.equipamentos,{id:Ha("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),i("[data-equip-excluir]",t=>l(o=>({ficha:{...o,equipamentos:o.equipamentos.filter((n,m)=>m!==Number(t.dataset.equipExcluir))}}))),s.querySelectorAll("[data-equip-nome]").forEach(t=>t.addEventListener("change",()=>l(o=>{const n=[...o.equipamentos],m=Number(t.dataset.equipNome);return n[m]={...n[m],nome:t.value},{ficha:{...o,equipamentos:n}}}))),s.querySelectorAll("[data-equip-descricao]").forEach(t=>t.addEventListener("change",()=>l(o=>{const n=[...o.equipamentos],m=Number(t.dataset.equipDescricao);return n[m]={...n[m],descricao:t.value},{ficha:{...o,equipamentos:n}}}))),s.querySelectorAll("[data-riqueza]").forEach(t=>t.addEventListener("change",()=>l(o=>({ficha:{...o,riquezas:{...o.riquezas,[Number(t.dataset.riqueza)]:t.value}}}))));const x=t=>l(o=>({ficha:{...o,notas:t([...o.notas])}}));i("[data-nota-mais]",()=>x(t=>[...t,{id:Ha("nota"),titulo:"",texto:""}])),i("[data-nota-excluir]",t=>x(o=>o.filter((n,m)=>m!==Number(t.dataset.notaExcluir)))),i("[data-nota-cima]",t=>x(o=>{const n=Number(t.dataset.notaCima);return[o[n-1],o[n]]=[o[n],o[n-1]],o})),i("[data-nota-baixo]",t=>x(o=>{const n=Number(t.dataset.notaBaixo);return[o[n+1],o[n]]=[o[n],o[n+1]],o})),s.querySelectorAll("[data-nota-titulo]").forEach(t=>t.addEventListener("change",()=>x(o=>{const n=Number(t.dataset.notaTitulo);return o[n]={...o[n],titulo:t.value},o}))),s.querySelectorAll("[data-nota-texto]").forEach(t=>t.addEventListener("change",()=>x(o=>{const n=Number(t.dataset.notaTexto);return o[n]={...o[n],texto:t.value},o}))),i("[data-atributo-rolar]",t=>{const o=t.dataset.atributoRolar;E!=null&&E.rolando||(Me(),(E==null?void 0:E.tokenId)===p&&E.atributo===o?E=null:(E={tokenId:p,atributo:o,conjunto:wa,resultado:"",rolando:!1},Ua=!0),M())});function M(){var m;const t=s.querySelector(".ficha-atributos"),o=ba($);if(!t||!o){A(!0);return}(m=t.querySelector(".rolagem-atributo"))==null||m.remove(),s.querySelectorAll("[data-atributo-rolar]").forEach(v=>v.classList.toggle("sel",(E==null?void 0:E.atributo)===v.dataset.atributoRolar));const n=E?It(o,E):"";n&&t.insertAdjacentHTML("beforeend",n),ca=Ut(ca,(E==null?void 0:E.atributo)??null,n),n&&u(),Da()}function u(){var n,m;const t=s.querySelector("#conjunto-atributo");t&&Ua&&(Ua=!1,t.focus(),t.select()),t==null||t.addEventListener("input",()=>{E&&(E.conjunto=t.value)}),(n=s.querySelector("[data-atributo-cancelar]"))==null||n.addEventListener("click",()=>{E!=null&&E.rolando||(E=null,M())});const o=async()=>{const v=E;if(!v||v.tokenId!==p||v.rolando)return;v.conjunto=(t==null?void 0:t.value)??v.conjunto,v.rolando=!0,v.resultado="";const R=s.querySelector("[data-atributo-confirmar]");R&&(R.disabled=!0,R.textContent="Rolando…"),t&&(t.disabled=!0);const F=s.querySelector("[data-atributo-cancelar]");F&&(F.disabled=!0);let K=!1;try{const J=ba($);if(!J)throw new Error("ficha sumiu");if(!Ra($,X($),a)){v.resultado="Você não acessa esta ficha.";return}const aa=J.atributos[v.atributo],ia=!$.visible||J.tipo==="ameaca",D=Ee(v.conjunto,aa),na=D.notacao,ta={id:`rolagem-${Date.now().toString(36)}-${++Ce}`,rotulo:`${$.name||"Token"} rolou ${v.atributo}`,dados:D.dados,total:D.total,resumo:D.resumo,notacao:na};w.broadcast.sendMessage(Na,{tipo:"rolagem-mesa",...ta},{destination:"LOCAL"}).catch(()=>{}),ia||w.broadcast.sendMessage(Rt,ta,{destination:"REMOTE"}).catch(()=>{}),await new Promise(S=>setTimeout(S,Pe)),v.resultado=`🎲 ${v.atributo} ${na} = ${D.total} (${D.resumo})`;const ea=`${$.name||"Token"} rolou ${v.atributo}: ${na} = ${D.total} (${D.resumo})`;Ta(S=>st(S,ea,ia)).catch(()=>null),v.rolando=!1,K=!0,E===v&&A(!0)}catch(J){v.resultado=J instanceof ye?J.message:"Não deu para rolar agora."}finally{v.rolando=!1,!K&&E===v&&A(!0)}};(m=s.querySelector("[data-atributo-confirmar]"))==null||m.addEventListener("click",()=>{o()}),t==null||t.addEventListener("keydown",v=>{v.key==="Enter"&&(v.preventDefault(),o()),v.key==="Escape"&&(v.preventDefault(),E!=null&&E.rolando||(E=null,M()))})}u(),i("[data-subida-pv]",()=>{I&&(I.pontosPv+=1),A()}),i("[data-subida-pm]",()=>{I&&(I.pontosPm+=1),A()}),i("[data-subida-pv-menos]",()=>{I&&(I.pontosPv-=1),A()}),i("[data-subida-pm-menos]",()=>{I&&(I.pontosPm-=1),A()}),i("[data-subida-atributo]",t=>{I&&(I.atributo=t.dataset.subidaAtributo),A()}),(Q=s.querySelector("#subida-talento-nome"))==null||Q.addEventListener("input",t=>{I&&(I.talentoNome=t.target.value)}),(Z=s.querySelector("#subida-talento-texto"))==null||Z.addEventListener("input",t=>{I&&(I.talentoTexto=t.target.value)}),i("[data-subida-depois]",()=>{I=null,A()}),i("[data-subida-aplicar]",async()=>{var n,m;if(!I)return;const t=I;t.talentoNome=((n=s.querySelector("#subida-talento-nome"))==null?void 0:n.value)??"",t.talentoTexto=((m=s.querySelector("#subida-talento-texto"))==null?void 0:m.value)??"";const o=await Va(p,(v,R)=>v?$e(v,R,t):null,a).catch(()=>!1);H=o?"":"Subida recusada: confira pontos e atributo.",o&&(I=null),A()})}function Lt(e,a,s,i){var M;const r=ha("bastidores"),p=St(e,a),$=new Map(i.map(u=>[u.id,u.name])),l=p.filter(u=>(u.name||"").toLowerCase().includes(_a.trim().toLowerCase())).map(u=>{const N=ba(u),C=Qa(u),_=Et(s,u.id),P=X(u);return`<button class="bastidor-linha" data-bastidor-token="${u.id}">
        ${xt(u,u.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${h(u.name||"Token")}</span>
          <span class="sub">${N?`${N.tipo==="jogador"?"Jogador":`Ameaça · ${ya[N.categoria??"comum"]}`} · N ${N.nivel}`:"Sem ficha — clique para criar"}
          ${_?` · ${ua(_.grupo)}`:""}
          ${P?` · dono: ${h($.get(P)??"jogador")}`:" · dono: mestre"}
          ${u.visible?"":" · oculto"}</span>
          ${C?`<span class="sub">PV ${C.pv}/${C.pvMax} · PM ${C.pm}/${C.pmMax} · PA ${C.pa}/${C.paMax} · PAr ${C.par}/${C.parMax}</span>`:""}
        </span>
      </button>`}).join(""),g=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      value="${h(_a)}" autocomplete="off" />
    <p class="ficha-dica">${a.papel==="GM"?`${p.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${l||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(g===Aa)return;Aa=g;const d=document.activeElement,k=r.querySelector("#lista-bastidores");if(d&&r.contains(d)&&d.id==="busca-bastidores"&&k){k.innerHTML=l||'<p class="vazio grande">Nenhum token acessível.</p>',pt(r);return}const x=r.scrollTop;r.innerHTML=g,r.scrollTop=x,(M=r.querySelector("#busca-bastidores"))==null||M.addEventListener("input",u=>{_a=u.target.value,Aa="",r.querySelector("#lista-bastidores")&&Lt(e,a,s,i)}),pt(r)}function pt(e){e.querySelectorAll("[data-bastidor-token]").forEach(a=>a.addEventListener("click",()=>{B=a.dataset.bastidorToken,f=null,I=null,H="",z="ficha",Za(),$a=0,A()}))}async function Ve(){var k,x,M,u,N,C,_,P,U,Q,Z,t,o;const e=++dt,a=[sa,ca,Aa],s=((k=document.querySelector(".lista-combate"))==null?void 0:k.scrollTop)??0,[i,r,p,$,l]=await Promise.all([ja(),pa(),qe(),w.player.getSelection(),Se()]);if(e!==dt)return;const g=l.find(n=>n.id===p.id);if(g!=null&&g.name&&(Ma=g.name),ut(i),z==="iniciativa"){const n=p.papel==="GM",m=new Set($??[]),v=S=>{var Y;return Qt(((Y=r.get(S))==null?void 0:Y.visible)??!0,p.papel)},R={...i,participantes:i.participantes.filter(S=>v(S.tokenId))},F=et(i,$),K=F?r.get(F):void 0,J=F?v(F):!1,aa=!!F&&da(X(K),p),ia=i.fase==="combate"?`Rodada ${i.rodada} · <strong>${i.detentor?ua(i.detentor):"—"}</strong>`:i.fase==="encerrado"?`Encerrado (rodada ${i.rodada})`:"Preparando",D=(S,Y,W,oa,ra="")=>`<button class="controle ${ra}" id="${S}" ${W?"":"disabled"}
       title="${h(oa)}" aria-label="${h(oa)}">${Y}</button>`,na=`
    <div class="controles">
      ${i.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(S=>`
            <button class="segmento ${Ba===S?"ativo":""}"
              data-detentor="${S}" ${n?"":"disabled"}
              title="${ua(S)} abrem com a iniciativa">${ua(S)}</button>`).join("")}
        </span>
        ${D("iniciar","▶ Iniciar",n&&i.participantes.length>0,n?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal iniciar")}
      `:""}
      ${D("preparar","⚙ Preparar",n,i.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos","preparar")}
      ${D("reiniciar","↺",n&&i.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${D("encerrar","■",n&&i.fase!=="encerrado","Encerrar: sair de combate e remover os chevrons, sem apagar recursos","icone")}
      ${D("voltar-turno","↩",n&&i.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
    </div>
    ${i.fase==="combate"?`
    <div class="acoes-turno">
      ${D("passar-iniciativa","Passar iniciativa",aa,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${D("perder-iniciativa","Perder iniciativa",aa,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${F?`Agindo: <strong>${J?h((K==null?void 0:K.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com chevron."}</p>`:""}`,ta=S=>{const{podemAgir:Y,total:W}=Kt(R,S),oa=i.fase==="combate"&&i.detentor===S,ra=R.participantes.filter(c=>c.grupo===S).map(c=>{const b=r.get(c.tokenId),y=(b==null?void 0:b.name)||"Token removido",q=Wt(i,c.tokenId),T=da(X(b),p),V=ae(S),la=Zt(S,p.papel)?Qa(b):null,Sa=!!la&&bt(la,p),Nt=b&&!b.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${q} ${T?"":"sem-acoes"} ${m.has(c.tokenId)?"selecionado":""}"
             data-token="${c.tokenId}" title="${h(y)} — ${ot[q]}">
          ${xt(b,y)}
          <span class="nome-bloco"><span class="nome">${h(y)} ${Nt}</span>
            <span class="estado">${ot[q]}</span></span>
          ${T?`<button class="mini" data-mover="${c.tokenId}:${V}"
              title="Mover para ${ua(V)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${c.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${la?xe(c.tokenId,la,Sa):""}
        </div>`}).join("");return`
    <section class="grupo ${oa?"detem":""}">
      <h2>${ua(S)} <span class="contador">${Y}/${W}</span>
        ${oa?'<span class="selo">iniciativa</span>':""}</h2>
      ${ra||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},ea=`
  <div class="painel${j?" lista-colapsada":""}">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados (proto rolador)</span><span class="estado-combate">${ia}</span></span><button class="controle icone fechar" id="fechar" title="Fechar o painel" aria-label="Fechar o painel">✕</button></div>
      ${na}
      ${O?`<div class="mensagem">${h(O)}</div>`:""}
    </header>
    <button class="divisor-lista" id="alternar-lista" aria-expanded="${!j}"
      title="${j?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo"}">
      <span class="divisor-linha"></span><span class="divisor-seta">${j?"▸":"▾"}</span><span class="divisor-linha"></span>
    </button>
    <main class="lista-combate" ${j?"hidden":""}>
      ${R.participantes.length===0?`
        <p class="vazio grande">${n?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${ta("aliados")}
      ${ta("ameacas")}
      <details class="opcoes" ${ka?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <p>Contadores (depuração): ${h(Ft())}</p>
        <p>Recursos no token: selecionar abre PV acima, PM abaixo e PA/PAr à
        direita — clique no número, digite <strong>-3</strong> e Enter. Dono do
        token é quem detém a ficha. Ao passar/perder o turno, o fôlego de
        combate recupera PA/PAr cheios de quem agiu.</p>
        ${n?`
        <div class="opcoes-botoes">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>`:"<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>"}
      </details>
    </main>
  </div>`;if(ea!==sa){sa=ea,ha("iniciativa").innerHTML=ea;const S=document.querySelector(".lista-combate");S&&S.scrollTop===0&&(S.scrollTop=s);const Y=async(c,b)=>{c&&await ut(c),O=c?"":b,L()},W=async(c,b)=>Y(await Ta(c),b);G.querySelectorAll("[data-detentor]").forEach(c=>c.addEventListener("click",()=>{Ba=c.dataset.detentor,L()})),(x=document.getElementById("iniciar"))==null||x.addEventListener("click",()=>W(c=>te(c,Ba),"Não dá para iniciar: o grupo escolhido está vazio.")),(M=document.getElementById("preparar"))==null||M.addEventListener("click",async()=>{const c=await ne().catch(()=>null);if(c){const b=c.participantes.filter(y=>y.grupo==="aliados").length;O=`Preparado: ${b} Aliado(s), ${c.participantes.length-b} Ameaça(s), todos com recursos.`,L()}else O="Nada para preparar (sem tokens Character novos na cena).",L()}),(u=document.getElementById("reiniciar"))==null||u.addEventListener("click",()=>W(ee,"Nada para reiniciar.")),(N=document.getElementById("encerrar"))==null||N.addEventListener("click",()=>W(oe,"Combate já encerrado.")),(C=document.getElementById("voltar-turno"))==null||C.addEventListener("click",async()=>Y(await re(),"Nada para voltar.")),(_=document.getElementById("fechar"))==null||_.addEventListener("click",async()=>{await w.broadcast.sendMessage(Na,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const oa=c=>async()=>{const b=await ja(),y=et(b,await w.player.getSelection().catch(()=>{}));if(!y){O="Selecione um token com chevron primeiro.",L();return}const q=(await pa()).get(y);if(!da(X(q),await ma())){O="Só o dono do token ou o mestre conclui este turno.",L();return}Y(await ce(y,c,(q==null?void 0:q.name)||"Token"),"Este turno já foi concluído.")};(P=document.getElementById("passar-iniciativa"))==null||P.addEventListener("click",oa("passar")),(U=document.getElementById("perder-iniciativa"))==null||U.addEventListener("click",oa("perder")),G.querySelectorAll("[data-mover]").forEach(c=>c.addEventListener("click",async b=>{b.stopPropagation();const[y,q]=c.dataset.mover.split(":"),T=(await pa()).get(y);if(!da(X(T),await ma())){O="Só o dono do token ou o mestre move este token.",L();return}W(V=>se(V,y,q),"Token já está nesse grupo.")})),G.querySelectorAll("[data-remover]").forEach(c=>c.addEventListener("click",async b=>{b.stopPropagation();const y=c.dataset.remover,q=(await pa()).get(y);if(!da(X(q),await ma())){O="Só o dono do token ou o mestre remove este token.",L();return}W(T=>ie(T,[y]),"Token já saiu da iniciativa.")})),G.querySelectorAll(".linha-participante").forEach(c=>c.addEventListener("click",async()=>{const b=c.dataset.token;await w.player.select([b],!0).catch(()=>{});const y=await ja(),q=Et(y,b),T=(await pa()).get(b);q&&q.grupo===y.detentor&&!q.agiu&&da(X(T),await ma())&&await Ta(V=>Jt(V,b)),L()})),(Q=document.getElementById("alternar-lista"))==null||Q.addEventListener("click",()=>{j=!j;const c=document.querySelector(".lista-combate"),b=document.getElementById("alternar-lista"),y=document.querySelector(".painel");if(c&&(c.hidden=j),y==null||y.classList.toggle("lista-colapsada",j),b){b.setAttribute("aria-expanded",String(!j)),b.title=j?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo";const q=b.querySelector(".divisor-seta");q&&(q.textContent=j?"▸":"▾")}sa=Gt(sa,j),$a=0,Da()});const ra=async(c,b)=>{O=await Pt(c,b,await ma()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",L()};G.querySelectorAll(".recursos-linha").forEach(c=>c.addEventListener("click",b=>b.stopPropagation())),G.querySelectorAll("[data-recurso-passo]").forEach(c=>c.addEventListener("click",b=>{b.stopPropagation();const[y,q,T]=c.dataset.recursoPasso.split(":");ra(y,V=>ht(V,q,Number(T)))})),G.querySelectorAll("[data-recurso-pip]").forEach(c=>c.addEventListener("click",b=>{b.stopPropagation();const[y,q,T]=c.dataset.recursoPip.split(":");ra(y,V=>gt(V,q,Number(T)))})),G.querySelectorAll("[data-recurso-valor]").forEach(c=>{let b=!1;const y=()=>{va=!0,document.activeElement!==c&&c.focus({preventScroll:!0}),c.select()};c.addEventListener("pointerdown",T=>{c.disabled||(T.preventDefault(),T.stopPropagation(),y())}),c.addEventListener("click",T=>{T.stopPropagation(),c.disabled||y()}),c.addEventListener("focus",()=>{va=!0,c.select()});const q=async()=>{if(b)return;const[T,V]=c.dataset.recursoValor.split(":");b=!0,va=!1;const la=c.value;c.blur(),await ra(T,Sa=>ft(Sa,V,la)??Sa)};c.addEventListener("keydown",T=>{T.key==="Enter"&&(T.preventDefault(),q()),T.key==="Escape"&&(b=!0,va=!1,c.blur(),L())}),c.addEventListener("blur",()=>{b||q()})}),(Z=document.querySelector(".opcoes"))==null||Z.addEventListener("toggle",c=>{ka=c.target.open,Ae(ka)}),(t=document.getElementById("ativar"))==null||t.addEventListener("click",async()=>{const c=await w.player.getSelection();if(!(c!=null&&c.length)){O="Selecione um token primeiro.",L();return}await w.scene.items.updateItems(c,b=>{for(const y of b)y.layer==="CHARACTER"&&!y.metadata[Oa]&&(y.metadata[Oa]={...vt})}),O="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",L()}),(o=document.getElementById("remover-recursos"))==null||o.addEventListener("click",async()=>{const c=await w.player.getSelection();if(!(c!=null&&c.length)){O="Selecione um token primeiro.",L();return}await w.scene.items.updateItems(c,b=>{for(const y of b)delete y.metadata[Oa]}),O="Recursos removidos do token.",L()})}}z==="ficha"&&je(r,p,$,l),z==="bastidores"&&Lt(r,p,i,l),(a[0]!==sa||a[1]!==ca||a[2]!==Aa||z!==lt)&&(lt=z,Da())}let Ja=0,Ya=null;async function He(){var e,a;if(!(mt(va,(e=document.activeElement)==null?void 0:e.tagName)&&((a=document.activeElement)!=null&&a.classList.contains("mini-valor"))))try{await Promise.race([Bt("desenhos-painel",Ve),new Promise((s,i)=>setTimeout(()=>i(new Error("leitura demorou")),3e3))]),Ja=0}catch(s){console.error("Degraus: painel não desenhou, tentará de novo",s),Ja<10&&Ya===null&&(Ja+=1,Ya=setTimeout(()=>{Ya=null,L()},600))}}const Be=Vt(He,50);function L(e=!0){var a,s;mt(va,(a=document.activeElement)==null?void 0:a.tagName)&&((s=document.activeElement)!=null&&s.classList.contains("mini-valor"))||Be(e)}w.onReady(()=>{wt();let e={semHistorico:""};w.scene.onMetadataChange(r=>{const p=r,$=tt(p,at),l=tt(p,at,{incluirHistorico:!1}),g=l!==e.semHistorico;e={comHistorico:$,semHistorico:l},g&&L(!1)});let a="";w.scene.items.onChange(r=>{Dt("eventos-itens");const p=Ot("impressao-itens",()=>ct.impressao(r,Tt,{tokenFichaId:z==="ficha"?B:null}));p!==a&&(a=p,L(!1))});let s="";w.player.onChange(r=>{Pa={id:r.id,papel:r.role};const p=jt(r);p!==s&&(s=p,L(!1))});let i="";w.party.onChange(r=>{Ea=r.map($=>({id:$.id,name:$.name,role:$.role}));const p=zt(r);p!==i&&(i=p,L(!1))}),w.scene.onReadyChange(r=>{r&&(ct.limpar(),L())}),L()});
