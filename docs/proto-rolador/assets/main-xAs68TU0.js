import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as N,c as Ja,b as Ya,d as X}from"./constantes-4iZGVZlQ.js";import{d as Xa,e as Qa,f as Ka,g as Wa,c as Za}from"./reconciliacao-BA1FzfCs.js";import{i as La,p as at,P as tt,f as ot,k as et,m as st,j as it}from"./recursos-Cn3Nav9P.js";import{c as nt,a as rt,k as ct}from"./iniciativa-Buase2XI.js";import{l as lt,t as Ia,q as dt,j as ut,k as F,r as sa,m as ia,R as Q,A as G,o as Da,s as pt,d as na,u as za,O as ga,P as xa,K as Ca,w as la,x as mt,y as bt,z as vt,B as ya,C as Na,D as Oa,E as ft,F as $t,G as ht,e as da,H as gt,I as xt,a as Pt,g as ua,J as Et,L as At,M as qt}from"./combate--ZF-0fyn.js";import{C as Ct,c as Sa,d as ja,e as yt,p as Nt,f as St,s as Mt,h as Tt}from"./rolador-DUpwKxk1.js";import{e as kt,c as Rt,m as Lt,a as It}from"./contadores-CSMbTEHT.js";import{h as Dt,r as zt,t as Ot,f as jt}from"./macros-BS39x9OV.js";const Pa=document.getElementById("app"),Ma=Za();document.body.classList.add("painel-plugin");const va=new URLSearchParams(location.search);let M=["ficha","bastidores","dados"].includes(va.get("guia"))?va.get("guia"):"ficha",T=va.get("token")||null;Pa.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
    <button role="tab" data-guia="dados">Dados</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
  <section id="guia-dados" class="guia-conteudo" hidden></section>
</div>`;const H=e=>document.getElementById(`guia-${e}`);function Ea(){Pa.querySelectorAll("[data-guia]").forEach(e=>{const t=e.dataset.guia===M;e.classList.toggle("ativa",t),e.setAttribute("aria-selected",String(t))}),["ficha","bastidores","dados"].forEach(e=>{H(e).hidden=e!==M})}Pa.querySelectorAll("[data-guia]").forEach(e=>e.addEventListener("click",()=>{M!==e.dataset.guia&&(M=e.dataset.guia,Ea(),ra=0,L())}));Ea();let ra=0,Ta=null;function fa(e=!1){requestAnimationFrame(()=>{const t=document.querySelector(".painel-shell");if(!t)return;const s=H(M),i=[t,s].map(c=>c?{height:c.style.height,flex:c.style.flex,overflowY:c.style.overflowY}:null),n=s.scrollTop;t.style.height="auto",s.style.height="auto",s.style.flex="0 0 auto",s.style.overflowY="visible";const u=Math.ceil(t.offsetHeight)+12;[t,s].forEach((c,l)=>{const x=i[l];c&&x&&(c.style.height=x.height,c.style.flex=x.flex,c.style.overflowY=x.overflowY)}),s.scrollTop=n,!(Math.abs(u-ra)<=2)&&(ra=u,N.broadcast.sendMessage(X,{tipo:"painel-altura",altura:u,guia:M,token:T},{destination:"LOCAL"}).catch(()=>{}))})}let ka=0;function v(e){return e.replace(/[&<>\"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Vt(e,t){var i;const s=e&&e.type==="IMAGE"?(i=e.image)==null?void 0:i.url:void 0;return s?`<img class="retrato" src="${v(s)}" alt="" loading="eager" decoding="async" />`:`<span class="retrato retrato-letra">${v(t.slice(0,1).toUpperCase())}</span>`}let _="jogo",S="",pa="",O=Mt(),V=0,ca="",ta=null,J=null,Y=null;async function Ft(){return J||(J=(await N.party.getPlayers().catch(()=>[])).map(t=>({id:t.id,name:t.name,role:t.role})),J)}async function wt(){return Y||(Y=await dt(),Y)}function Va(){return ta||(N.player.getName().then(e=>{e&&(ta=e)}).catch(()=>{}),"Jogador")}let oa=null,W="",K="",$a=!1,aa=null,m=null;const Gt=e=>({tokenId:e,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",origem:ga[0],origemCustom:"",profissao:xa[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let q=null;const w=(e,t)=>e==="Personalizada…"?t.trim():e,Fa=e=>["ancestralidade","origem","profissao"].every(t=>w(e[t],e[`${t}Custom`])!=="");function wa(e,t){return[...e.values()].filter(s=>s.layer==="CHARACTER").filter(s=>ia(s,na(s),t)).sort((s,i)=>(s.name||"").localeCompare(i.name||"","pt-BR"))}function Ht(e,t){var i;const s=e.type==="IMAGE"?(i=e.image)==null?void 0:i.url:void 0;return s?`<img class="ficha-token" src="${v(s)}" alt="" decoding="async" />`:`<span class="ficha-token ficha-token-letra">${v(t.slice(0,1).toUpperCase())}</span>`}function ea(e,t,s,i,n){return`<label class="ficha-rotulo">${t}</label>
  <select class="ficha-campo" data-identidade="${e}">
    ${[...s,"Personalizada…"].map(u=>`<option ${u===i?"selected":""}>${v(u)}</option>`).join("")}
  </select>
  ${i==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${e}"
        placeholder="Escreva a sua opção" value="${v(n)}" />`:""}`}function Bt(e){(!m||m.tokenId!==e.id)&&(m=Gt(e.id));const t=m,s=t.tipo==="ameaca"&&t.nivel>1?5:4,i=`<div class="criacao-passos">${Array.from({length:s},(b,P)=>`<i class="${P<t.passo?"on":""}"></i>`).join("")}</div>`;let n="";if(t.passo===1)n=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${v(e.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${t.tipo==="jogador"?"sel":""}">Jogador</button>
      <button data-criacao-tipo="ameaca" class="${t.tipo==="ameaca"?"sel":""}">Ameaça</button>
    </div>
    ${t.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(b=>`<button data-criacao-categoria="${b}"
        class="${t.categoria===b?"sel":""}">${Q[b]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${t.nivel}" />`:""}`;else if(t.passo===2)n=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${ea("ancestralidade","Ancestralidade",za,t.ancestralidade,t.ancestralidadeCustom)}
    ${ea("origem","Origem",ga,t.origem,t.origemCustom)}
    ${ea("profissao","Profissão",xa,t.profissao,t.profissaoCustom)}
    ${t.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${Ca.map((b,P)=>`<option value="${P}" ${t.kit===P?"selected":""}>${v(b.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(t.passo===3){const b=w(t.ancestralidade,t.ancestralidadeCustom),P=mt[b],C=2-la(t.atributos);n=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${P?`; ${P} é o restrito de ${v(b)} e não recebe o ponto de ancestralidade`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${C}</strong></p>
    <div class="ficha-atributos">${G.map(p=>`
      <div class="ficha-atributo"><span>${p}${p===P?" · restrito":""}</span>
      <b>${t.atributos[p]>0?"+":""}${t.atributos[p]}</b>
      <small>CD ${Da(t.atributos[p])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${p}" ${bt(t.atributos,p)?"":"disabled"}>−</button>
        <button data-atributo-mais="${p}" ${vt(t.atributos,p,b)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(t.passo===4&&s===5){const P=ya(t)-t.pontosPv-t.pontosPm,C=Na(t.nivel),p=la(t.atributosPares);n=`<div class="ficha-pergunta">Evolução até o N ${t.nivel}</div>
    <p class="ficha-dica">${Q[t.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${P} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${P<=0?"disabled":""}>PV + (${t.pontosPv})</button>
        <button data-evolucao-pm ${P<=0?"disabled":""}>PM + (${t.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${t.pontosPv<=0?"disabled":""}>PV −</button>
        <button data-evolucao-pm-menos ${t.pontosPm<=0?"disabled":""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${C-p} restantes</span></div>
      <div class="escolha-4">${G.map(g=>{const E=t.atributos[g]+t.atributosPares[g];return`<button data-evolucao-atributo="${g}"
          ${p>=C||E>=4?"disabled":""}>${g} + (${E>0?"+":""}${E})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const b=Ha(t),P=Oa(b,Ga(t),null);n=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${t.tipo==="jogador"?"Jogador":`Ameaça · ${Q[t.categoria]}`}
    · ${v(b.ancestralidade)} · ${v(b.origem)} · ${v(b.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${t.nivel}</b></div><div>PV<b>${P.pvMax}</b></div>
      <div>PM<b>${P.pmMax}</b></div><div>PA<b>${P.paMax}</b></div>
      <div>PAr<b>${P.parMax}</b></div>
    </div>
    <p class="ficha-dica">${ft(t.tipo,t.categoria,t.nivel)} espaços de talento editáveis
    ${t.tipo==="jogador"?`· kit: ${v(Ca[t.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const u=Fa(t),c=$t(t.atributos,w(t.ancestralidade,t.ancestralidadeCustom)),l=s<5||t.pontosPv+t.pontosPm===ya(t)&&la(t.atributosPares)===Na(t.nivel),x=t.passo===1?!0:t.passo===2?u:t.passo===3?c:l;return`${i}${n}
  ${S?`<div class="mensagem">${v(S)}</div>`:""}
  <div class="ficha-acoes">
    ${t.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${t.passo<s?`<button class="controle principal" data-criacao-avancar ${x?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${x?"":"disabled"}>Criar ficha</button>`}
  </div>`}function Ga(e){return{pv:e.atributosPares.FOR+e.atributosPares.DES,pm:e.atributosPares.INT+e.atributosPares.VON}}function Ha(e){const t={...e.atributos};for(const s of G)t[s]+=e.atributosPares[s];return{tipo:e.tipo,categoria:e.tipo==="ameaca"?e.categoria:null,nivel:e.tipo==="jogador"?1:e.nivel,ancestralidade:w(e.ancestralidade,e.ancestralidadeCustom),origem:w(e.origem,e.origemCustom),profissao:w(e.profissao,e.profissaoCustom),atributos:t,pontosPv:e.pontosPv,pontosPm:e.pontosPm,kit:e.tipo==="jogador"?e.kit:null}}function Ut(e,t,s){const i=s?"":"disabled",n=(c,l,x,b)=>`
    <span class="mini-recurso" title="${b} ${l}/${x}">
      <span class="mini-rotulo">${b}</span>
      <button class="mini-passo" data-ficha-passo="${e}:${c}:-1" ${i}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${c}"
        style="width:${Math.round(ot(l,x)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${e}:${c}"
          value="${l}/${x}" ${i} autocomplete="off" spellcheck="false"
          aria-label="${b} ${l} de ${x}" /></span>
      <button class="mini-passo" data-ficha-passo="${e}:${c}:1" ${i}>+</button>
    </span>`,u=(c,l,x,b)=>`<span class="mini-pips" title="${b} ${l}/${x}">
      <span class="mini-rotulo">${b}</span>${x===0?`<span class="ficha-dica">sem ${b}</span>`:Array.from({length:Math.min(x,6)},(P,C)=>`<button class="mini-pip ${c} ${C<l?"aceso":""}"
            data-ficha-pip="${e}:${c}:${C}" ${i}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${n("pv",t.pv,t.pvMax,"PV")}${n("pm",t.pm,t.pmMax,"PM")}
    <span class="linha-pips">${u("pa",t.pa,t.paMax,"PA")}${u("par",t.par,t.parMax,"PAr")}</span>
  </div>`}function _t(e,t){const s=Dt(e);return s.some(i=>i.tipo==="macro")?`<div class="talento-texto-macros">${s.map(i=>i.tipo==="texto"?v(i.texto):`<button class="macro-chip macro-${i.macro.tipo}"
          data-macro-executar="${t}:${i.indice}"
          title="Executar macro">${v(zt(i.macro))}</button>`).join("")}</div>`:""}function Jt(e,t){const s=t?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${s} aria-label="Acrescentar talento">+</button></div>`+e.talentos.map((i,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${n}" value="${v(i.nome)}"
        placeholder="Nome do talento" ${s} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-mostrar="${n}"
          ${i.nome.trim()||i.texto.trim()?"":"disabled"}
          title="Mostrar no token (balão de texto) e registrar no log"
          aria-label="Mostrar talento no token">💬</button>
        <button class="iconbtn" data-talento-cima="${n}" ${n===0||!t?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${n}" ${n===e.talentos.length-1||!t?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${n}" ${s} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${n}"
      placeholder="Texto editável do talento" ${s}>${v(i.texto)}</textarea>
    ${_t(i.texto,n)}
    <div class="macro-menu">
      <button class="macro-mais" data-macro-menu="${n}" ${s}>+ Macro</button>
      <span class="macro-opcoes" data-macro-opcoes="${n}" hidden>
        <select data-macro-pm-qtd="${n}" aria-label="Quantidade de PM">
          ${[1,2,3,4,5].map(u=>`<option value="${u}">${u} PM</option>`).join("")}
        </select>
        <button data-macro-inserir="${n}:pm" ${s}>Gastar PM</button>
        <select data-macro-atributo="${n}" aria-label="Atributo do teste">
          ${G.map(u=>`<option value="${u}">${u}</option>`).join("")}
        </select>
        <button data-macro-inserir="${n}:teste" ${s}>🎯 Teste</button>
        <select data-macro-dado="${n}" aria-label="Dado do dano/comum">
          ${ja.map(u=>`<option value="${u}" ${u===8?"selected":""}>d${u}</option>`).join("")}
        </select>
        <select data-macro-modo="${n}" aria-label="Dano em alvo ou área">
          <option value="alvo">Alvo</option><option value="area">Área</option>
        </select>
        <select data-macro-ligacao="${n}" aria-label="Ligação do dano ao teste">
          <option value="">sem ligação</option>
          <option value="falha">se falhar</option>
          <option value="falha-critica">se falha crítica</option>
        </select>
        <button data-macro-inserir="${n}:dano" ${s}>💥 Dano</button>
        <button data-macro-inserir="${n}:comum" ${s}>🎲 Comum</button>
      </span>
    </div>
  </div>`).join("")}function Yt(e,t){const s=t?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${s} aria-label="Acrescentar equipamento">+</button></div>`+e.equipamentos.map((i,n)=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${n}" value="${v(i.nome)}" ${s} />
    <button class="iconbtn" data-equip-excluir="${n}" ${s} aria-label="Excluir equipamento">×</button>
  </div>
  <textarea class="ficha-campo" data-equip-descricao="${n}"
    placeholder="Descrição do equipamento" ${s}>${v(i.descricao)}</textarea>
  </div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+At.map(({categoria:i,condicao:n})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${i}</b><small>${n}</small></div>
    <select data-riqueza="${i}" ${s}>${qt.map(u=>`<option ${e.riquezas[i]===u?"selected":""}>${u}</option>`).join("")}
    </select>
    <button class="iconbtn" data-riqueza-rolar="${i}"
      ${t&&e.riquezas[i]!=="—"?"":"disabled"}
      title="Rolar Riqueza ${i} (${e.riquezas[i]}) no popup"
      aria-label="Rolar Riqueza ${i}">🎲</button></div>`).join("")}function Xt(e,t){const s=t?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Notas</strong>
    <button class="iconbtn" data-nota-mais ${s} aria-label="Acrescentar nota">+</button></div>`+(e.notas.length?e.notas.map((i,n)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-nota-titulo="${n}" value="${v(i.titulo)}"
        placeholder="Título da nota" ${s} />
      <span class="tal-tools">
        <button class="iconbtn" data-nota-cima="${n}" ${n===0||!t?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-nota-baixo="${n}" ${n===e.notas.length-1||!t?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-nota-excluir="${n}" ${s} aria-label="Excluir nota">×</button>
      </span></div>
    <textarea class="ficha-campo notas" data-nota-texto="${n}"
      placeholder="Texto da nota" ${s}>${v(i.texto)}</textarea>
  </div>`).join(""):'<p class="ficha-dica">Nenhuma nota ainda — o + cria a primeira.</p>')}function Qt(e,t){(!q||q.tokenId!==e.id)&&(q={tokenId:e.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const s=q,i=t.nivel+1,n=ht(t),u=2-s.pontosPv-s.pontosPm,c=u===0&&(!n||s.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${i}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${t.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${u} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${u<=0?"disabled":""}>PV + (${s.pontosPv})</button>
      <button data-subida-pm ${u<=0?"disabled":""}>PM + (${s.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${s.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${s.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${n?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${G.map(l=>`<button data-subida-atributo="${l}" class="${s.atributo===l?"sel":""}"
        ${t.atributos[l]>=4?"disabled":""}>${l} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      value="${v(s.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      placeholder="Texto editável">${v(s.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${c?"":"disabled"}>Aplicar N ${i}</button></div>
  </div>`}function Kt(e,t,s,i=[]){const n=H("ficha"),u=document.activeElement;if(!$a&&u&&n.contains(u)&&["INPUT","TEXTAREA","SELECT"].includes(u.tagName))return;$a=!1;const c=wa(e,t);T=ut(T,s,c.map(p=>p.id));const l=T?e.get(T):void 0,x=c.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${c.map(p=>`<option value="${p.id}"
        ${p.id===T?"selected":""}>${v(p.name||"Token")}</option>`).join("")}
    </select>`:"";let b;if(!l)b=`<p class="vazio grande">Nenhum token acessível na cena.
      ${t.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const p=F(l);if(!p)b=Bt(l);else{const g=sa(l)??{...tt},E=at(g,t)||ia(l,g.donoId,t),y=_==="jogo"?`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${p.exaustao}</span>${p.vantagem?`<span class="chip chip-vantagem">⭐ Vantagem${E?' <button data-vantagem-remover aria-label="Remover vantagem">×</button>':""}</span>`:""}${p.desvantagem?`<span class="chip chip-desvantagem">🔻 Desvantagem${E?' <button data-desvantagem-remover aria-label="Remover desvantagem">×</button>':""}</span>`:""}</div></div>
          ${Jt(p,E)}`:_==="personagem"?(t.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${g.donoId?"":"selected"}>Mestre</option>
            ${i.filter(f=>f.role!=="GM").map(f=>`<option value="${f.id}" ${g.donoId===f.id?"selected":""}>${v(f.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(f=>{const k=f==="ancestralidade"?za:f==="origem"?ga:xa,j=p[f],B=oa===f||!k.includes(j),a=f==="ancestralidade"?"Ancestralidade":f==="origem"?"Origem":"Profissão";return ea(`ficha-${f}`,a,k,B?"Personalizada…":j,B?j:"")+`<textarea class="ficha-campo rp" data-rp="${f}"
              placeholder="RP — como ${a.toLowerCase()} aparece no personagem"
              ${E?"":"disabled"}>${v(p.rp[f])}</textarea>`}).join(""):_==="itens"?Yt(p,E):Xt(p,E);b=`
      <div class="ficha-cabecalho">
        ${Ht(l,l.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${v(l.name||"")}"
            ${E?"":"disabled"} aria-label="Nome" />
          <span class="sub">${v(p.ancestralidade)} · ${v(p.origem)} · ${v(p.profissao)}</span>
          <span class="sub">${p.tipo==="jogador"?"Jogador":`Ameaça · ${Q[p.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${p.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${E?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${p.xp}/10</span>
            <button data-xp-mais ${E?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${Ut(l.id,g,E)}
      <div class="ficha-atributos">${G.map(f=>`
        <button class="ficha-atributo"
          data-atributo-rolar="${f}" ${E?"":"disabled"}
          title="Rolar ${f} (abre o popup de rolagem, padrão ${Ct})"
          aria-label="Rolar ${f} ${p.atributos[f]>0?"+":""}${p.atributos[f]} ">
        <span>${f} 🎲</span>
        <b>${p.atributos[f]>0?"+":""}${p.atributos[f]}</b>
        <small>CD ${Da(p.atributos[f])}</small></button>`).join("")}
      </div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${p.exaustao>0?`−${p.exaustao} degrau${p.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${E?"":"disabled"}>−</button>
          <b>${p.exaustao}</b>
          <button data-exaustao-mais ${E?"":"disabled"}>+</button>
        </span></div>
      ${pt(p)&&E?Qt(l,p):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([f,k])=>`<button data-subguia="${f}" class="${_===f?"on":""}">${k}</button>`).join("")}
      </div>
      ${y}`}}const P=`<div class="ficha">${x}${b}
    ${S&&l&&F(l)?`<div class="mensagem">${v(S)}</div>`:""}</div>`;if(P===W)return;W=P;const C=n.scrollTop;n.innerHTML=P,n.scrollTop=C,Wt(e,t)}function h(e=!1){W="",e&&($a=!0),L()}function Wt(e,t){var g,E,y,f,k,j,B;const s=H("ficha"),i=(a,o)=>s.querySelectorAll(a).forEach(r=>r.addEventListener("click",()=>o(r))),n=T?e.get(T):void 0;if((g=s.querySelector("#ficha-token"))==null||g.addEventListener("change",a=>{T=a.target.value,m=null,q=null,S="",h(!0)}),!n)return;const u=n.id,c=n,l=async(a,o="Só o dono do token ou o mestre edita esta ficha.")=>{S=await da(u,(d,$)=>d?a(d,$):null,t).catch(()=>!1)?"":o,h()},x=async a=>{S=await gt(u,a,t).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",h()};i("[data-criacao-tipo]",a=>{m&&(m.tipo=a.dataset.criacaoTipo,m.tipo==="jogador"&&(m.nivel=1),h())}),i("[data-criacao-categoria]",a=>{m&&(m.categoria=a.dataset.criacaoCategoria),h()}),(E=s.querySelector("#criacao-nivel"))==null||E.addEventListener("change",a=>{m&&(m.nivel=Math.max(1,Math.min(12,Math.round(Number(a.target.value))||1))),h()}),s.querySelectorAll("[data-identidade]").forEach(a=>a.addEventListener("change",()=>{const o=a.dataset.identidade;if(o.startsWith("ficha-")){const r=o.slice(6);a.value!=="Personalizada…"?(oa=null,l(d=>({ficha:{...d,[r]:a.value}}))):(oa=r,aa=o,h(!0));return}m&&(m[o]=a.value,a.value==="Personalizada…"&&(aa=o),h(!0))})),s.querySelectorAll("[data-identidade-custom]").forEach(a=>{aa===a.dataset.identidadeCustom&&(aa=null,a.focus(),a.select()),a.addEventListener("input",()=>{const o=a.dataset.identidadeCustom;if(o.startsWith("ficha-")||!m)return;m[`${o}Custom`]=a.value;const r=s.querySelector("[data-criacao-avancar]");r&&(r.disabled=!Fa(m))}),a.addEventListener("change",()=>{const o=a.dataset.identidadeCustom;if(o.startsWith("ficha-")){const r=o.slice(6);a.value.trim()&&(oa=null,l(d=>({ficha:{...d,[r]:a.value.trim()}})));return}m&&(m[`${o}Custom`]=a.value)})}),(y=s.querySelector("#criacao-kit"))==null||y.addEventListener("change",a=>{m&&(m.kit=Number(a.target.value))}),i("[data-atributo-mais]",a=>{m&&(m.atributos[a.dataset.atributoMais]+=1),h()}),i("[data-atributo-menos]",a=>{m&&(m.atributos[a.dataset.atributoMenos]-=1),h()}),i("[data-evolucao-pv]",()=>{m&&(m.pontosPv+=1),h()}),i("[data-evolucao-pm]",()=>{m&&(m.pontosPm+=1),h()}),i("[data-evolucao-pv-menos]",()=>{m&&(m.pontosPv-=1),h()}),i("[data-evolucao-pm-menos]",()=>{m&&(m.pontosPm-=1),h()}),i("[data-evolucao-atributo]",a=>{m&&(m.atributosPares[a.dataset.evolucaoAtributo]+=1),h()}),i("[data-evolucao-refazer]",()=>{m&&(m.pontosPv=0,m.pontosPm=0,m.atributosPares={FOR:0,DES:0,INT:0,VON:0}),h()}),i("[data-criacao-voltar]",()=>{m&&(m.passo-=1),h()}),i("[data-criacao-avancar]",()=>{m&&(m.passo+=1),S="",h()}),i("[data-criacao-criar]",async()=>{if(!m)return;const a=m,o=Ha(a),r=await da(u,(d,$)=>{if(d)return null;const A=$.donoId??(t.papel==="PLAYER"?t.id:null);return{ficha:xt(o),recursos:Oa(o,Ga(a),A)}},t).catch(()=>!1);S=r?"":"Não deu para criar: a ficha já existe ou sem permissão.",r&&(m=null),h()}),i("[data-subguia]",a=>{_=a.dataset.subguia,h()}),(f=s.querySelector("#ficha-dono"))==null||f.addEventListener("change",a=>{const o=a.target.value||null;l((r,d)=>({ficha:r,recursos:{...d,donoId:o}}))}),(k=s.querySelector("#ficha-nome"))==null||k.addEventListener("change",a=>{const o=a.target.value;l(r=>({ficha:r,nome:o}))}),i("[data-xp-mais]",()=>l(a=>({ficha:{...a,xp:a.xp+1}}))),i("[data-xp-menos]",()=>l(a=>({ficha:{...a,xp:Math.max(0,a.xp-1)}}))),i("[data-exaustao-mais]",()=>l(a=>({ficha:{...a,exaustao:a.exaustao+1}}))),i("[data-exaustao-menos]",()=>l(a=>({ficha:{...a,exaustao:Math.max(0,a.exaustao-1)}}))),i("[data-ficha-passo]",a=>{const[,o,r]=a.dataset.fichaPasso.split(":");x(d=>et(d,o,Number(r)))}),i("[data-ficha-pip]",a=>{const[,o,r]=a.dataset.fichaPip.split(":");x(d=>st(d,o,Number(r)))}),s.querySelectorAll("[data-ficha-valor]").forEach(a=>{let o=!1;const r=()=>{if(o)return;o=!0;const[,d]=a.dataset.fichaValor.split(":"),$=a.value;a.blur(),x(A=>it(A,d,$)??A)};a.addEventListener("keydown",d=>{d.key==="Enter"&&(d.preventDefault(),r()),d.key==="Escape"&&(o=!0,a.blur(),h())}),a.addEventListener("blur",r)}),i("[data-talento-mostrar]",async a=>{var Aa,qa;const o=Number(a.dataset.talentoMostrar),d=(await Ia()).get(u),$=F(d),A=$==null?void 0:$.talentos[o];if(!d||!$||!A)return;if(!ia(d,na(d),t)){S="Você não acessa esta ficha.",h();return}const I=(Aa=s.querySelector(`[data-talento-nome="${o}"]`))==null?void 0:Aa.value,D=(qa=s.querySelector(`[data-talento-texto="${o}"]`))==null?void 0:qa.value,R=(I??A.nome).trim(),U=D??A.texto,z=R||"Talento";await N.broadcast.sendMessage(X,{tipo:"talento-balao",tokenId:u,titulo:z,texto:U},{destination:"LOCAL"}).catch(()=>{});const Z=!d.visible||$.tipo==="ameaca",Ua=`${d.name||"Token"} mostrou o talento “${z}”${U.trim()?`: ${U.trim()}`:""}`;await Pt(_a=>ct(_a,Ua,Z)).catch(()=>null)});const b=a=>l(o=>({ficha:{...o,talentos:a([...o.talentos])}}));i("[data-talento-mais]",()=>b(a=>[...a,{id:ua("talento"),nome:"",texto:""}])),i("[data-talento-excluir]",a=>b(o=>o.filter((r,d)=>d!==Number(a.dataset.talentoExcluir)))),i("[data-talento-cima]",a=>b(o=>{const r=Number(a.dataset.talentoCima);return[o[r-1],o[r]]=[o[r],o[r-1]],o})),i("[data-talento-baixo]",a=>b(o=>{const r=Number(a.dataset.talentoBaixo);return[o[r+1],o[r]]=[o[r],o[r+1]],o})),i("[data-vantagem-remover]",()=>l(a=>({ficha:{...a,vantagem:!1}}))),i("[data-desvantagem-remover]",()=>l(a=>({ficha:{...a,desvantagem:!1}}))),i("[data-macro-menu]",a=>{const o=s.querySelector(`[data-macro-opcoes="${a.dataset.macroMenu}"]`);o&&(o.hidden=!o.hidden)}),i("[data-macro-inserir]",a=>{const[o,r]=a.dataset.macroInserir.split(":"),d=Number(o),$=s.querySelector(`[data-talento-texto="${d}"]`);if(!$)return;const A=z=>{var Z;return((Z=s.querySelector(z))==null?void 0:Z.value)??""},I=r==="pm"?{tipo:"pm",quantidade:Number(A(`[data-macro-pm-qtd="${d}"]`))||1}:r==="teste"?{tipo:"teste",atributo:A(`[data-macro-atributo="${d}"]`)||"FOR"}:r==="dano"?{tipo:"dano",faces:Number(A(`[data-macro-dado="${d}"]`))||8,dados:1,area:A(`[data-macro-modo="${d}"]`)==="area",ligacao:A(`[data-macro-ligacao="${d}"]`)||void 0}:{tipo:"comum",faces:Number(A(`[data-macro-dado="${d}"]`))||8,dados:1},D=Ot(I),R=$.selectionStart??$.value.length,U=$.selectionEnd??R;$.value=$.value.slice(0,R)+D+$.value.slice(U),$.focus(),$.setSelectionRange(R+D.length,R+D.length),b(z=>(z[d]={...z[d],texto:$.value},z))}),i("[data-macro-executar]",async a=>{var D,R;const[o,r]=a.dataset.macroExecutar.split(":"),d=Number(o),$=((D=s.querySelector(`[data-talento-texto="${d}"]`))==null?void 0:D.value)??"",A=jt($),I=A[Number(r)];I&&await N.broadcast.sendMessage(X,{tipo:"macro-executar",tokenId:u,macro:I,indice:Number(r),macros:A,talentoNome:((R=s.querySelector(`[data-talento-nome="${d}"]`))==null?void 0:R.value)??""},{destination:"LOCAL"}).catch(()=>{})});const P=a=>{var $,A;const o=s.querySelector(`[data-talento-mostrar="${a}"]`);if(!o)return;const r=(($=s.querySelector(`[data-talento-nome="${a}"]`))==null?void 0:$.value)??"",d=((A=s.querySelector(`[data-talento-texto="${a}"]`))==null?void 0:A.value)??"";o.disabled=!(r.trim()||d.trim())};s.querySelectorAll("[data-talento-nome]").forEach(a=>{a.addEventListener("input",()=>P(Number(a.dataset.talentoNome))),a.addEventListener("change",()=>b(o=>{const r=Number(a.dataset.talentoNome);return o[r]={...o[r],nome:a.value},o}))}),s.querySelectorAll("[data-talento-texto]").forEach(a=>{a.addEventListener("input",()=>P(Number(a.dataset.talentoTexto))),a.addEventListener("change",()=>b(o=>{const r=Number(a.dataset.talentoTexto);return o[r]={...o[r],texto:a.value},o}))}),s.querySelectorAll("[data-rp]").forEach(a=>a.addEventListener("change",()=>l(o=>({ficha:{...o,rp:{...o.rp,[a.dataset.rp]:a.value}}})))),i("[data-equip-mais]",()=>l(a=>({ficha:{...a,equipamentos:[...a.equipamentos,{id:ua("equipamento"),nome:"Novo equipamento",descricao:""}]}}))),i("[data-equip-excluir]",a=>l(o=>({ficha:{...o,equipamentos:o.equipamentos.filter((r,d)=>d!==Number(a.dataset.equipExcluir))}}))),s.querySelectorAll("[data-equip-nome]").forEach(a=>a.addEventListener("change",()=>l(o=>{const r=[...o.equipamentos],d=Number(a.dataset.equipNome);return r[d]={...r[d],nome:a.value},{ficha:{...o,equipamentos:r}}}))),s.querySelectorAll("[data-equip-descricao]").forEach(a=>a.addEventListener("change",()=>l(o=>{const r=[...o.equipamentos],d=Number(a.dataset.equipDescricao);return r[d]={...r[d],descricao:a.value},{ficha:{...o,equipamentos:r}}}))),s.querySelectorAll("[data-riqueza]").forEach(a=>a.addEventListener("change",()=>{l(o=>({ficha:{...o,riquezas:{...o.riquezas,[Number(a.dataset.riqueza)]:a.value}}})).then(()=>h(!0))}));const C=a=>l(o=>({ficha:{...o,notas:a([...o.notas])}}));i("[data-nota-mais]",()=>C(a=>[...a,{id:ua("nota"),titulo:"",texto:""}])),i("[data-nota-excluir]",a=>C(o=>o.filter((r,d)=>d!==Number(a.dataset.notaExcluir)))),i("[data-nota-cima]",a=>C(o=>{const r=Number(a.dataset.notaCima);return[o[r-1],o[r]]=[o[r],o[r-1]],o})),i("[data-nota-baixo]",a=>C(o=>{const r=Number(a.dataset.notaBaixo);return[o[r+1],o[r]]=[o[r],o[r+1]],o})),s.querySelectorAll("[data-nota-titulo]").forEach(a=>a.addEventListener("change",()=>C(o=>{const r=Number(a.dataset.notaTitulo);return o[r]={...o[r],titulo:a.value},o}))),s.querySelectorAll("[data-nota-texto]").forEach(a=>a.addEventListener("change",()=>C(o=>{const r=Number(a.dataset.notaTexto);return o[r]={...o[r],texto:a.value},o})));const p=(a,o={})=>{var d,$;const r=F(c);if(r){if(!ia(c,na(c),t)){S="Você não acessa esta ficha.",h(!0);return}Va(),N.broadcast.sendMessage(X,{tipo:"abrir-popup-rolagem",tokenId:u,nome:c.name||"Token",atributo:a,atributos:r.atributos,tipoRolagem:o.tipoRolagem??"teste",dadoRiqueza:o.dadoRiqueza??0,categoriaRiqueza:o.categoriaRiqueza??"",riquezas:Object.entries(r.riquezas).filter(([,A])=>A!=="—").map(([A,I])=>`${A}:${I.slice(1)}`).join(","),pa:((d=sa(c))==null?void 0:d.pa)??0,par:(($=sa(c))==null?void 0:$.par)??0,soMestre:!c.visible||r.tipo==="ameaca"},{destination:"LOCAL"}).catch(()=>{})}};i("[data-atributo-rolar]",a=>p(a.dataset.atributoRolar)),i("[data-riqueza-rolar]",a=>{const o=Number(a.dataset.riquezaRolar),r=F(c),d=r==null?void 0:r.riquezas[o];p(null,{tipoRolagem:"riqueza",dadoRiqueza:d&&d!=="—"?Number(d.slice(1)):0,categoriaRiqueza:String(o)})}),i("[data-subida-pv]",()=>{q&&(q.pontosPv+=1),h()}),i("[data-subida-pm]",()=>{q&&(q.pontosPm+=1),h()}),i("[data-subida-pv-menos]",()=>{q&&(q.pontosPv-=1),h()}),i("[data-subida-pm-menos]",()=>{q&&(q.pontosPm-=1),h()}),i("[data-subida-atributo]",a=>{q&&(q.atributo=a.dataset.subidaAtributo),h()}),(j=s.querySelector("#subida-talento-nome"))==null||j.addEventListener("input",a=>{q&&(q.talentoNome=a.target.value)}),(B=s.querySelector("#subida-talento-texto"))==null||B.addEventListener("input",a=>{q&&(q.talentoTexto=a.target.value)}),i("[data-subida-depois]",()=>{q=null,h()}),i("[data-subida-aplicar]",async()=>{var r,d;if(!q)return;const a=q;a.talentoNome=((r=s.querySelector("#subida-talento-nome"))==null?void 0:r.value)??"",a.talentoTexto=((d=s.querySelector("#subida-talento-texto"))==null?void 0:d.value)??"";const o=await da(u,($,A)=>$?Et($,A,a):null,t).catch(()=>!1);S=o?"":"Subida recusada: confira pontos e atributo.",o&&(q=null),h()})}function Ba(e,t,s,i){var p;const n=H("bastidores"),u=wa(e,t),c=new Map(i.map(g=>[g.id,g.name])),l=u.filter(g=>(g.name||"").toLowerCase().includes(pa.trim().toLowerCase())).map(g=>{const E=F(g),y=sa(g),f=nt(s,g.id),k=na(g);return`<button class="bastidor-linha" data-bastidor-token="${g.id}">
        ${Vt(g,g.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${v(g.name||"Token")}</span>
          <span class="sub">${E?`${E.tipo==="jogador"?"Jogador":`Ameaça · ${Q[E.categoria??"comum"]}`} · N ${E.nivel}`:"Sem ficha — clique para criar"}
          ${f?` · ${rt(f.grupo)}`:""}
          ${k?` · dono: ${v(c.get(k)??"jogador")}`:" · dono: mestre"}
          ${g.visible?"":" · oculto"}</span>
          ${y?`<span class="sub">PV ${y.pv}/${y.pvMax} · PM ${y.pm}/${y.pmMax} · PA ${y.pa}/${y.paMax} · PAr ${y.par}/${y.parMax}</span>`:""}
        </span>
      </button>`}).join(""),x=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      value="${v(pa)}" autocomplete="off" />
    <p class="ficha-dica">${t.papel==="GM"?`${u.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${l||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(x===K)return;K=x;const b=document.activeElement,P=n.querySelector("#lista-bastidores");if(b&&n.contains(b)&&b.id==="busca-bastidores"&&P){P.innerHTML=l||'<p class="vazio grande">Nenhum token acessível.</p>',Ra(n);return}const C=n.scrollTop;n.innerHTML=x,n.scrollTop=C,(p=n.querySelector("#busca-bastidores"))==null||p.addEventListener("input",g=>{pa=g.target.value,K="",n.querySelector("#lista-bastidores")&&Ba(e,t,s,i)}),Ra(n)}function Ra(e){e.querySelectorAll("[data-bastidor-token]").forEach(t=>t.addEventListener("click",()=>{T=t.dataset.bastidorToken,m=null,q=null,S="",M="ficha",Ea(),ra=0,h()}))}function ha(){var u;const e=H("dados"),t=Sa(O)===0,i=`<div class="guia-dados">
    <span class="seletor-dados">${ja.map(c=>{const l=O[c]??0;return`<span class="seletor-dado">
        <button class="seletor-forma forma-d${c}"
          data-dado-guia="${c}"
          style="background:${yt[c]}"
          
          title="d${c}: clique adiciona, clique direito tira"
          aria-label="Adicionar um d${c} ao conjunto">${c}</button>
        ${l>0?`<span class="seletor-selo">${l}</span>
        <button class="seletor-tirar" data-dado-guia-tirar="${c}"
          
          aria-label="Tirar um d${c} do conjunto">−</button>`:""}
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
      <strong>${Nt(O,V)}</strong></span>
    <button class="controle principal" data-dados-rolar
      ${t?"disabled":""}>🎲 Rolar</button>
  </div>`;if(i===ca)return;ca=i,e.innerHTML=i;const n=(c,l)=>{O=Tt(O,c,l),ha(),fa()};e.querySelectorAll("[data-dado-guia]").forEach(c=>{const l=Number(c.dataset.dadoGuia);c.addEventListener("click",()=>n(l,1)),c.addEventListener("contextmenu",x=>{x.preventDefault(),n(l,-1)})}),e.querySelectorAll("[data-dado-guia-tirar]").forEach(c=>c.addEventListener("click",()=>n(Number(c.dataset.dadoGuiaTirar),-1))),e.querySelectorAll("[data-modificador]").forEach(c=>c.addEventListener("click",()=>{V=St(V,Number(c.dataset.modificador)),ha(),fa()})),(u=e.querySelector("[data-dados-rolar]"))==null||u.addEventListener("click",()=>{Sa(O)!==0&&N.broadcast.sendMessage(X,{tipo:"abrir-popup-rolagem",tokenId:T??"",nome:Va(),atributo:null,atributos:{},tipoRolagem:"comum",selecao:Object.entries(O).filter(([,c])=>c>0).map(([c,l])=>`${c}:${l}`).join(","),modificador:V,pa:0,par:0,soMestre:!1},{destination:"LOCAL"}).catch(()=>{})})}async function Zt(){const e=++ka,t=[W,K,ca],[s,i,n,u,c]=await Promise.all([lt(),Ia(),wt(),N.player.getSelection(),Ft()]);if(e!==ka)return;const l=c.find(b=>b.id===n.id);l!=null&&l.name&&(ta=l.name),M==="ficha"&&Kt(i,n,u,c),M==="bastidores"&&Ba(i,n,s,c),M==="dados"&&ha(),(t[0]!==W||t[1]!==K||t[2]!==ca||M!==Ta)&&(Ta=M,fa())}let ma=0,ba=null;async function ao(){var e,t;if(!(La(!1,(e=document.activeElement)==null?void 0:e.tagName)&&((t=document.activeElement)!=null&&t.classList.contains("mini-valor"))))try{await Promise.race([It("desenhos-painel",Zt),new Promise((s,i)=>setTimeout(()=>i(new Error("leitura demorou")),3e3))]),ma=0}catch(s){console.error("Degraus: painel não desenhou, tentará de novo",s),ma<10&&ba===null&&(ma+=1,ba=setTimeout(()=>{ba=null,L()},600))}}const to=Wa(ao,50);function L(e=!0){var t,s;La(!1,(t=document.activeElement)==null?void 0:t.tagName)&&((s=document.activeElement)!=null&&s.classList.contains("mini-valor"))||to(e)}N.onReady(()=>{kt();let e="";N.scene.onMetadataChange(n=>{const u=Xa(n,Ja,{incluirHistorico:!1});u!==e&&(e=u,L(!1))});let t="";N.scene.items.onChange(n=>{Rt("eventos-itens");const u=Lt("impressao-itens",()=>Ma.impressao(n,Ya,{tokenFichaId:M==="ficha"?T:null}));u!==t&&(t=u,L(!1))});let s="";N.player.onChange(n=>{Y={id:n.id,papel:n.role};const u=Qa(n);u!==s&&(s=u,L(!1))});let i="";N.party.onChange(n=>{J=n.map(c=>({id:c.id,name:c.name,role:c.role}));const u=Ka(n);u!==i&&(i=u,L(!1))}),N.scene.onReadyChange(n=>{n&&(Ma.limpar(),L())}),L()});
