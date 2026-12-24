import{B as he,O as T,i as ge,C as Pe,b as Za,c as la,H as ae,D as ee,G as te,j as oe,J as se,K as ie}from"./reconciliacao-_ZL80Fak.js";/* empty css               */import{l as da,w as aa,q as J,j as Ha,p as X,d as U,a as Q,x as Ee,y as ye,z as Ae,g as ne,e as Ga,r as ke,t as xe,A as Se,B as Ce,C as qe,D as Ie,E as Sa,R as Ua,c as Me,F as re,G as Ea,H as ce,I as oa,J as sa,K as le,L as Te,M as Le,N as de,O as Ca,Q as qa,S as _a,T as ua,U as Ne,V as Re,W as we,X as Ya,Y as Ja,Z as ue,_ as je,$ as Oe,a0 as De,a1 as ze,a2 as Ve,a3 as pa,a4 as Be,a5 as Xa,a6 as Fe,a7 as He,a8 as Ge,a9 as Ue,aa as _e,f as Ye,s as Je}from"./combate-DtyKSc_3.js";const D=document.getElementById("app");document.body.classList.add("painel-iniciativa");const W=new URLSearchParams(location.search);let H=["ficha","iniciativa","bastidores"].includes(W.get("guia"))?W.get("guia"):"iniciativa",z=W.get("token")||null,ya=W.get("opcoes")==="1",w=W.get("colapsado")==="1",Aa=W.get("log")==="1";D.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="iniciativa">Iniciativa</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-iniciativa" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
</div>`;const Z=t=>document.getElementById(`guia-${t}`);function Ia(){D.querySelectorAll("[data-guia]").forEach(t=>{const s=t.dataset.guia===H;t.classList.toggle("ativa",s),t.setAttribute("aria-selected",String(s))}),["ficha","iniciativa","bastidores"].forEach(t=>{Z(t).hidden=t!==H})}D.querySelectorAll("[data-guia]").forEach(t=>t.addEventListener("click",()=>{H!==t.dataset.guia&&(H=t.dataset.guia,Ia(),ia=0,q())}));Ia();let ma="aliados",ia=0;function ea(){requestAnimationFrame(()=>{const t=document.querySelector(".painel-shell");if(!t)return;const s=Z(H),a=s.querySelector(".painel"),o=s.querySelector(".lista-combate"),d=[t,s,a,o].map(c=>c?{height:c.style.height,flex:c.style.flex,overflowY:c.style.overflowY}:null);t.style.height="auto",s.style.height="auto",s.style.flex="0 0 auto",s.style.overflowY="visible",a&&(a.style.height="auto"),o&&(o.style.flex="0 0 auto",o.style.overflowY="visible");const v=Math.ceil(t.offsetHeight)+12;[t,s,a,o].forEach((c,l)=>{const b=d[l];c&&b&&(c.style.height=b.height,c.style.flex=b.flex,c.style.overflowY=b.overflowY)}),!(Math.abs(v-ia)<=2)&&(ia=v,T.broadcast.sendMessage(Za,{tipo:"painel-altura",altura:v,guia:H,token:z,colapsado:w,opcoes:ya,log:Aa},{destination:"LOCAL"}).catch(()=>{}))})}let R="",Qa=0,va="",ta=!1,ba=-1,fa=null;async function Ka(t){if(!ke(t.revisao,ba))return;ba=Math.max(ba,t.revisao);const s=xe(t);s!==fa&&(fa=s,await T.action.setBadgeText(s).catch(()=>{fa=null}))}function $(t){return t.replace(/[&<>\"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s])}function pe(t,s){var o;const a=t&&t.type==="IMAGE"?(o=t.image)==null?void 0:o.url:void 0;return a?`<img class="retrato" src="${$(a)}" alt="" loading="eager" decoding="sync" />`:`<span class="retrato retrato-letra">${$((s||"?").slice(0,1).toUpperCase())}</span>`}function Xe(t,s,a){const o=a?"":"disabled",d=(c,l,b,h)=>`
    <span class="mini-recurso" title="${h} ${l}/${b}">
      <span class="mini-rotulo">${h}</span>
      <button class="mini-passo" data-recurso-passo="${t}:${c}:-1" ${o}
        aria-label="tirar 1 de ${h}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${c}"
        style="width:${Math.round(oe(l,b)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${t}:${c}"
          value="${l}/${b}" ${o} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${h} ${l} de ${b}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${t}:${c}:1" ${o}
        aria-label="somar 1 de ${h}">+</button>
    </span>`,v=(c,l,b,h)=>`<span class="mini-pips" title="${h} ${l}/${b}">
      <span class="mini-rotulo">${h}</span>${Array.from({length:Math.min(b,6)},(E,f)=>`<button class="mini-pip ${c} ${f<l?"aceso":""}"
          data-recurso-pip="${t}:${c}:${f}" ${o}
          aria-label="${h} ${f+1} de ${b}${f<l?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${d("pv",s.pv,s.pvMax,"PV")}${d("pm",s.pm,s.pmMax,"PM")}
    <span class="linha-pips">${v("pa",s.pa,s.paMax,"PA")}${v("par",s.par,s.parMax,"PAr")}</span>
  </span>`}let ka="jogo",V="",$a="",ra=null,xa="",ha="",m=null;const Qe=t=>({tokenId:t,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",origem:Ca[0],origemCustom:"",profissao:qa[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let C=null;const K=(t,s)=>t==="Personalizada…"?s.trim():t;function me(t,s){return[...t.values()].filter(a=>a.layer==="CHARACTER").filter(a=>ce(a,U(a),s)).sort((a,o)=>(a.name||"").localeCompare(o.name||"","pt-BR"))}function Ke(t,s){var o;const a=t.type==="IMAGE"?(o=t.image)==null?void 0:o.url:void 0;return a?`<img class="ficha-token" src="${$(a)}" alt="" />`:`<span class="ficha-token ficha-token-letra">${$(s.slice(0,1).toUpperCase())}</span>`}function ca(t,s,a,o,d){return`<label class="ficha-rotulo">${s}</label>
  <select class="ficha-campo" data-identidade="${t}">
    ${[...a,"Personalizada…"].map(v=>`<option ${v===o?"selected":""}>${$(v)}</option>`).join("")}
  </select>
  ${o==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${t}"
        placeholder="Escreva a sua opção" value="${$(d)}" />`:""}`}function We(t,s){(!m||m.tokenId!==t.id)&&(m=Qe(t.id));const a=m,o=a.tipo==="ameaca"&&a.nivel>1?5:4,d=`<div class="criacao-passos">${Array.from({length:o},(E,f)=>`<i class="${f<a.passo?"on":""}"></i>`).join("")}</div>`;let v="";if(a.passo===1)v=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
    <p class="ficha-dica">Primeira pergunta da criação de ${$(t.name||"token")}.</p>
    <div class="escolha-2">
      <button data-criacao-tipo="jogador" class="${a.tipo==="jogador"?"sel":""}">Jogador</button>
      <button data-criacao-tipo="ameaca" class="${a.tipo==="ameaca"?"sel":""}">Ameaça</button>
    </div>
    ${a.tipo==="ameaca"?`
    <label class="ficha-rotulo">Categoria</label>
    <div class="escolha-4">${["lacaio","comum","elite","chefe"].map(E=>`<button data-criacao-categoria="${E}"
        class="${a.categoria===E?"sel":""}">${oa[E]}</button>`).join("")}
    </div>
    <label class="ficha-rotulo">N da ameaça</label>
    <input class="ficha-campo" id="criacao-nivel" type="number" min="1" max="12" value="${a.nivel}" />`:""}`;else if(a.passo===2)v=`<div class="ficha-pergunta">Ancestralidade, Origem e Profissão</div>
    <p class="ficha-dica">Listas do sistema, sempre com opção personalizada editável.
    O nome escrito é o que fica na ficha.</p>
    ${ca("ancestralidade","Ancestralidade",de,a.ancestralidade,a.ancestralidadeCustom)}
    ${ca("origem","Origem",Ca,a.origem,a.origemCustom)}
    ${ca("profissao","Profissão",qa,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${_a.map((E,f)=>`<option value="${f}" ${a.kit===f?"selected":""}>${$(E.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const E=K(a.ancestralidade,a.ancestralidadeCustom),f=Ne[E],M=2-ua(a.atributos);v=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${f?`; ${f} é o restrito de ${$(E)} e não recebe o ponto de ancestralidade`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${M}</strong></p>
    <div class="ficha-atributos">${sa.map(r=>`
      <div class="ficha-atributo"><span>${r}${r===f?" · restrito":""}</span>
      <b>${a.atributos[r]>0?"+":""}${a.atributos[r]}</b>
      <small>CD ${le(a.atributos[r])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${r}" ${Re(a.atributos,r)?"":"disabled"}>−</button>
        <button data-atributo-mais="${r}" ${we(a.atributos,r,E)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&o===5){const f=Ya(a)-a.pontosPv-a.pontosPm,M=Ja(a.nivel),r=ua(a.atributosPares);v=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
    <p class="ficha-dica">${oa[a.categoria]}: distribua os pontos de PV/PM
    dos níveis além do 1 e os atributos dos níveis pares. Nada é distribuído por você.</p>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Pontos de PV/PM</strong>
      <span class="chip">${f} restantes</span></div>
      <div class="escolha-2">
        <button data-evolucao-pv ${f<=0?"disabled":""}>PV + (${a.pontosPv})</button>
        <button data-evolucao-pm ${f<=0?"disabled":""}>PM + (${a.pontosPm})</button>
      </div>
      <div class="escolha-2">
        <button data-evolucao-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
        <button data-evolucao-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
      </div></div>
    <div class="ficha-cartao"><div class="linha-espaco"><strong>Atributos de níveis pares</strong>
      <span class="chip">${M-r} restantes</span></div>
      <div class="escolha-4">${sa.map(S=>{const y=a.atributos[S]+a.atributosPares[S];return`<button data-evolucao-atributo="${S}"
          ${r>=M||y>=4?"disabled":""}>${S} + (${y>0?"+":""}${y})</button>`}).join("")}</div>
      <p class="ficha-dica">FOR/DES rende +1 PV máximo por aumento; INT/VON, +1 PM máximo. Teto +4.</p>
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const E=be(a),f=ue(E,ve(a),null);v=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${oa[a.categoria]}`}
    · ${$(E.ancestralidade)} · ${$(E.origem)} · ${$(E.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${f.pvMax}</b></div>
      <div>PM<b>${f.pmMax}</b></div><div>PA<b>${f.paMax}</b></div>
      <div>PAr<b>${f.parMax}</b></div>
    </div>
    <p class="ficha-dica">${je(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${$(_a[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const c=["ancestralidade","origem","profissao"].every(E=>K(a[E],a[`${E}Custom`])!==""),l=Oe(a.atributos,K(a.ancestralidade,a.ancestralidadeCustom)),b=o<5||a.pontosPv+a.pontosPm===Ya(a)&&ua(a.atributosPares)===Ja(a.nivel),h=a.passo===1?!0:a.passo===2?c:a.passo===3?l:b;return`${d}${v}
  ${V?`<div class="mensagem">${$(V)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<o?`<button class="controle principal" data-criacao-avancar ${h?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${h?"":"disabled"}>Criar ficha</button>`}
  </div>`}function ve(t){return{pv:t.atributosPares.FOR+t.atributosPares.DES,pm:t.atributosPares.INT+t.atributosPares.VON}}function be(t){const s={...t.atributos};for(const a of sa)s[a]+=t.atributosPares[a];return{tipo:t.tipo,categoria:t.tipo==="ameaca"?t.categoria:null,nivel:t.tipo==="jogador"?1:t.nivel,ancestralidade:K(t.ancestralidade,t.ancestralidadeCustom),origem:K(t.origem,t.origemCustom),profissao:K(t.profissao,t.profissaoCustom),atributos:s,pontosPv:t.pontosPv,pontosPm:t.pontosPm,kit:t.tipo==="jogador"?t.kit:null}}function Ze(t,s,a){const o=a?"":"disabled",d=(c,l,b,h)=>`
    <span class="mini-recurso" title="${h} ${l}/${b}">
      <span class="mini-rotulo">${h}</span>
      <button class="mini-passo" data-ficha-passo="${t}:${c}:-1" ${o}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${c}"
        style="width:${Math.round(oe(l,b)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${t}:${c}"
          value="${l}/${b}" ${o} autocomplete="off" spellcheck="false"
          aria-label="${h} ${l} de ${b}" /></span>
      <button class="mini-passo" data-ficha-passo="${t}:${c}:1" ${o}>+</button>
    </span>`,v=(c,l,b,h)=>`<span class="mini-pips" title="${h} ${l}/${b}">
      <span class="mini-rotulo">${h}</span>${b===0?`<span class="ficha-dica">sem ${h}</span>`:Array.from({length:Math.min(b,6)},(E,f)=>`<button class="mini-pip ${c} ${f<l?"aceso":""}"
            data-ficha-pip="${t}:${c}:${f}" ${o}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${d("pv",s.pv,s.pvMax,"PV")}${d("pm",s.pm,s.pmMax,"PM")}
    <span class="linha-pips">${v("pa",s.pa,s.paMax,"PA")}${v("par",s.par,s.parMax,"PAr")}</span>
  </div>`}function at(t,s){const a=s?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${a} aria-label="Acrescentar talento">+</button></div>`+t.talentos.map((o,d)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${d}" value="${$(o.nome)}"
        placeholder="Nome do talento" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-cima="${d}" ${d===0||!s?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${d}" ${d===t.talentos.length-1||!s?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${d}" ${a} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${d}"
      placeholder="Texto editável do talento" ${a}>${$(o.texto)}</textarea>
  </div>`).join("")}function et(t,s){const a=s?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${a} aria-label="Acrescentar equipamento">+</button></div>`+t.equipamentos.map((o,d)=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${d}" value="${$(o.nome)}" ${a} />
    <button class="iconbtn" data-equip-excluir="${d}" ${a} aria-label="Excluir equipamento">×</button>
  </div></div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+De.map(({categoria:o,condicao:d})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${o}</b><small>${d}</small></div>
    <select data-riqueza="${o}" ${a}>${ze.map(v=>`<option ${t.riquezas[o]===v?"selected":""}>${v}</option>`).join("")}
    </select></div>`).join("")}function tt(t,s){(!C||C.tokenId!==t.id)&&(C={tokenId:t.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=C,o=s.nivel+1,d=Ve(s),v=2-a.pontosPv-a.pontosPm,c=v===0&&(!d||a.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${o}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${s.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${v} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${v<=0?"disabled":""}>PV + (${a.pontosPv})</button>
      <button data-subida-pm ${v<=0?"disabled":""}>PM + (${a.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${d?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${sa.map(l=>`<button data-subida-atributo="${l}" class="${a.atributo===l?"sel":""}"
        ${s.atributos[l]>=4?"disabled":""}>${l} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      value="${$(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      placeholder="Texto editável">${$(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${c?"":"disabled"}>Aplicar N ${o}</button></div>
  </div>`}function ot(t,s,a,o=[]){var M;const d=Z("ficha"),v=document.activeElement;if(v&&d.contains(v)&&["INPUT","TEXTAREA","SELECT"].includes(v.tagName))return;const c=me(t,s);(!z||!c.some(r=>r.id===z))&&(z=(a??[]).find(S=>c.some(y=>y.id===S))??((M=c[0])==null?void 0:M.id)??null);const l=z?t.get(z):void 0,b=c.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${c.map(r=>`<option value="${r.id}"
        ${r.id===z?"selected":""}>${$(r.name||"Token")}</option>`).join("")}
    </select>`:"";let h;if(!l)h=`<p class="vazio grande">Nenhum token acessível na cena.
      ${s.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const r=Ea(l);if(!r)h=We(l);else{const S=Sa(l)??{...ae},y=ee(S,s)||ce(l,S.donoId,s),L={jogo:`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${r.exaustao}</span></div></div>
          ${at(r,y)}`,personagem:(s.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${S.donoId?"":"selected"}>Mestre</option>
            ${o.filter(e=>e.role!=="GM").map(e=>`<option value="${e.id}" ${S.donoId===e.id?"selected":""}>${$(e.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(e=>{const n=e==="ancestralidade"?de:e==="origem"?Ca:qa,u=r[e],g=ra===e||!n.includes(u);return ca(`ficha-${e}`,e==="ancestralidade"?"Ancestralidade":e==="origem"?"Origem":"Profissão",n,g?"Personalizada…":u,g?u:"")}).join(""),itens:et(r,y),notas:`<div class="ficha-cartao"><strong>Notas</strong>
          <textarea class="ficha-campo notas" id="ficha-notas"
            placeholder="Texto livre" ${y?"":"disabled"}>${$(r.notas)}</textarea></div>`}[ka];h=`
      <div class="ficha-cabecalho">
        ${Ke(l,l.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${$(l.name||"")}"
            ${y?"":"disabled"} aria-label="Nome" />
          <span class="sub">${$(r.ancestralidade)} · ${$(r.origem)} · ${$(r.profissao)}</span>
          <span class="sub">${r.tipo==="jogador"?"Jogador":`Ameaça · ${oa[r.categoria??"comum"]}`}</span>
        </div>
        <div class="ficha-nivel"><b>N ${r.nivel}</b>
          <span class="xp-linha">
            <button data-xp-menos ${y?"":"disabled"} aria-label="Diminuir XP">−</button>
            <span>XP ${r.xp}/10</span>
            <button data-xp-mais ${y?"":"disabled"} aria-label="Aumentar XP">+</button>
          </span></div>
      </div>
      ${Ze(l.id,S,y)}
      <div class="ficha-atributos">${sa.map(e=>`
        <div class="ficha-atributo"><span>${e}</span>
        <b>${r.atributos[e]>0?"+":""}${r.atributos[e]}</b>
        <small>CD ${le(r.atributos[e])}</small></div>`).join("")}</div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${r.exaustao>0?`−${r.exaustao} degrau${r.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${y?"":"disabled"}>−</button>
          <b>${r.exaustao}</b>
          <button data-exaustao-mais ${y?"":"disabled"}>+</button>
        </span></div>
      ${Te(r)&&y?tt(l,r):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([e,n])=>`<button data-subguia="${e}" class="${ka===e?"on":""}">${n}</button>`).join("")}
      </div>
      ${L}`}}const E=`<div class="ficha">${b}${h}
    ${V&&l&&Ea(l)?`<div class="mensagem">${$(V)}</div>`:""}</div>`;if(E===xa)return;xa=E;const f=d.scrollTop;d.innerHTML=E,d.scrollTop=f,st(t,s)}function k(){xa="",q()}function st(t,s){var h,E,f,M,r,S,y,L;const a=Z("ficha"),o=(e,n)=>a.querySelectorAll(e).forEach(u=>u.addEventListener("click",()=>n(u))),d=z?t.get(z):void 0;if((h=a.querySelector("#ficha-token"))==null||h.addEventListener("change",e=>{z=e.target.value,m=null,C=null,V="",k()}),!d)return;const v=d.id,c=async(e,n="Só o dono do token ou o mestre edita esta ficha.")=>{V=await pa(v,(g,j)=>g?e(g,j):null,s).catch(()=>!1)?"":n,k()},l=async e=>{V=await re(v,e,s).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",k()};o("[data-criacao-tipo]",e=>{m&&(m.tipo=e.dataset.criacaoTipo,m.tipo==="jogador"&&(m.nivel=1),k())}),o("[data-criacao-categoria]",e=>{m&&(m.categoria=e.dataset.criacaoCategoria),k()}),(E=a.querySelector("#criacao-nivel"))==null||E.addEventListener("change",e=>{m&&(m.nivel=Math.max(1,Math.min(12,Math.round(Number(e.target.value))||1))),k()}),a.querySelectorAll("[data-identidade]").forEach(e=>e.addEventListener("change",()=>{const n=e.dataset.identidade;if(n.startsWith("ficha-")){const u=n.slice(6);e.value!=="Personalizada…"?(ra=null,c(g=>({ficha:{...g,[u]:e.value}}))):(ra=u,k());return}m&&(m[n]=e.value,k())})),a.querySelectorAll("[data-identidade-custom]").forEach(e=>e.addEventListener("change",()=>{const n=e.dataset.identidadeCustom;if(n.startsWith("ficha-")){const u=n.slice(6);e.value.trim()&&(ra=null,c(g=>({ficha:{...g,[u]:e.value.trim()}})));return}m&&(m[`${n}Custom`]=e.value,k())})),(f=a.querySelector("#criacao-kit"))==null||f.addEventListener("change",e=>{m&&(m.kit=Number(e.target.value))}),o("[data-atributo-mais]",e=>{m&&(m.atributos[e.dataset.atributoMais]+=1),k()}),o("[data-atributo-menos]",e=>{m&&(m.atributos[e.dataset.atributoMenos]-=1),k()}),o("[data-evolucao-pv]",()=>{m&&(m.pontosPv+=1),k()}),o("[data-evolucao-pm]",()=>{m&&(m.pontosPm+=1),k()}),o("[data-evolucao-pv-menos]",()=>{m&&(m.pontosPv-=1),k()}),o("[data-evolucao-pm-menos]",()=>{m&&(m.pontosPm-=1),k()}),o("[data-evolucao-atributo]",e=>{m&&(m.atributosPares[e.dataset.evolucaoAtributo]+=1),k()}),o("[data-evolucao-refazer]",()=>{m&&(m.pontosPv=0,m.pontosPm=0,m.atributosPares={FOR:0,DES:0,INT:0,VON:0}),k()}),o("[data-criacao-voltar]",()=>{m&&(m.passo-=1),k()}),o("[data-criacao-avancar]",()=>{m&&(m.passo+=1),V="",k()}),o("[data-criacao-criar]",async()=>{if(!m)return;const e=m,n=be(e),u=await pa(v,(g,j)=>{if(g)return null;const B=j.donoId??(s.papel==="PLAYER"?s.id:null);return{ficha:Be(n),recursos:ue(n,ve(e),B)}},s).catch(()=>!1);V=u?"":"Não deu para criar: a ficha já existe ou sem permissão.",u&&(m=null),k()}),o("[data-subguia]",e=>{ka=e.dataset.subguia,k()}),(M=a.querySelector("#ficha-dono"))==null||M.addEventListener("change",e=>{const n=e.target.value||null;c((u,g)=>({ficha:u,recursos:{...g,donoId:n}}))}),(r=a.querySelector("#ficha-nome"))==null||r.addEventListener("change",e=>{const n=e.target.value;c(u=>({ficha:u,nome:n}))}),o("[data-xp-mais]",()=>c(e=>({ficha:{...e,xp:e.xp+1}}))),o("[data-xp-menos]",()=>c(e=>({ficha:{...e,xp:Math.max(0,e.xp-1)}}))),o("[data-exaustao-mais]",()=>c(e=>({ficha:{...e,exaustao:e.exaustao+1}}))),o("[data-exaustao-menos]",()=>c(e=>({ficha:{...e,exaustao:Math.max(0,e.exaustao-1)}}))),o("[data-ficha-passo]",e=>{const[,n,u]=e.dataset.fichaPasso.split(":");l(g=>se(g,n,Number(u)))}),o("[data-ficha-pip]",e=>{const[,n,u]=e.dataset.fichaPip.split(":");l(g=>ie(g,n,Number(u)))}),a.querySelectorAll("[data-ficha-valor]").forEach(e=>{let n=!1;const u=()=>{if(n)return;n=!0;const[,g]=e.dataset.fichaValor.split(":"),j=e.value;e.blur(),l(B=>te(B,g,j)??B)};e.addEventListener("keydown",g=>{g.key==="Enter"&&(g.preventDefault(),u()),g.key==="Escape"&&(n=!0,e.blur(),k())}),e.addEventListener("blur",u)});const b=e=>c(n=>({ficha:{...n,talentos:e([...n.talentos])}}));o("[data-talento-mais]",()=>b(e=>[...e,{id:Xa("talento"),nome:"",texto:""}])),o("[data-talento-excluir]",e=>b(n=>n.filter((u,g)=>g!==Number(e.dataset.talentoExcluir)))),o("[data-talento-cima]",e=>b(n=>{const u=Number(e.dataset.talentoCima);return[n[u-1],n[u]]=[n[u],n[u-1]],n})),o("[data-talento-baixo]",e=>b(n=>{const u=Number(e.dataset.talentoBaixo);return[n[u+1],n[u]]=[n[u],n[u+1]],n})),a.querySelectorAll("[data-talento-nome]").forEach(e=>e.addEventListener("change",()=>b(n=>{const u=Number(e.dataset.talentoNome);return n[u]={...n[u],nome:e.value},n}))),a.querySelectorAll("[data-talento-texto]").forEach(e=>e.addEventListener("change",()=>b(n=>{const u=Number(e.dataset.talentoTexto);return n[u]={...n[u],texto:e.value},n}))),o("[data-equip-mais]",()=>c(e=>({ficha:{...e,equipamentos:[...e.equipamentos,{id:Xa("equipamento"),nome:"Novo equipamento"}]}}))),o("[data-equip-excluir]",e=>c(n=>({ficha:{...n,equipamentos:n.equipamentos.filter((u,g)=>g!==Number(e.dataset.equipExcluir))}}))),a.querySelectorAll("[data-equip-nome]").forEach(e=>e.addEventListener("change",()=>c(n=>{const u=[...n.equipamentos],g=Number(e.dataset.equipNome);return u[g]={...u[g],nome:e.value},{ficha:{...n,equipamentos:u}}}))),a.querySelectorAll("[data-riqueza]").forEach(e=>e.addEventListener("change",()=>c(n=>({ficha:{...n,riquezas:{...n.riquezas,[Number(e.dataset.riqueza)]:e.value}}})))),(S=a.querySelector("#ficha-notas"))==null||S.addEventListener("change",e=>c(n=>({ficha:{...n,notas:e.target.value}}))),o("[data-subida-pv]",()=>{C&&(C.pontosPv+=1),k()}),o("[data-subida-pm]",()=>{C&&(C.pontosPm+=1),k()}),o("[data-subida-pv-menos]",()=>{C&&(C.pontosPv-=1),k()}),o("[data-subida-pm-menos]",()=>{C&&(C.pontosPm-=1),k()}),o("[data-subida-atributo]",e=>{C&&(C.atributo=e.dataset.subidaAtributo),k()}),(y=a.querySelector("#subida-talento-nome"))==null||y.addEventListener("input",e=>{C&&(C.talentoNome=e.target.value)}),(L=a.querySelector("#subida-talento-texto"))==null||L.addEventListener("input",e=>{C&&(C.talentoTexto=e.target.value)}),o("[data-subida-depois]",()=>{C=null,k()}),o("[data-subida-aplicar]",async()=>{var u,g;if(!C)return;const e=C;e.talentoNome=((u=a.querySelector("#subida-talento-nome"))==null?void 0:u.value)??"",e.talentoTexto=((g=a.querySelector("#subida-talento-texto"))==null?void 0:g.value)??"";const n=await pa(v,(j,B)=>j?Fe(j,B,e):null,s).catch(()=>!1);V=n?"":"Subida recusada: confira pontos e atributo.",n&&(C=null),k()})}function fe(t,s,a,o){var M;const d=Z("bastidores"),v=me(t,s),c=new Map(o.map(r=>[r.id,r.name])),l=v.filter(r=>(r.name||"").toLowerCase().includes($a.trim().toLowerCase())).map(r=>{const S=Ea(r),y=Sa(r),L=ne(a,r.id),e=U(r);return`<button class="bastidor-linha" data-bastidor-token="${r.id}">
        ${pe(r,r.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${$(r.name||"Token")}</span>
          <span class="sub">${S?`${S.tipo==="jogador"?"Jogador":`Ameaça · ${oa[S.categoria??"comum"]}`} · N ${S.nivel}`:"Sem ficha — clique para criar"}
          ${L?` · ${Q(L.grupo)}`:""}
          ${e?` · dono: ${$(c.get(e)??"jogador")}`:" · dono: mestre"}
          ${r.visible?"":" · oculto"}</span>
          ${y?`<span class="sub">PV ${y.pv}/${y.pvMax} · PM ${y.pm}/${y.pmMax} · PA ${y.pa}/${y.paMax} · PAr ${y.par}/${y.parMax}</span>`:""}
        </span>
      </button>`}).join(""),b=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      value="${$($a)}" autocomplete="off" />
    <p class="ficha-dica">${s.papel==="GM"?`${v.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${l||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(b===ha)return;ha=b;const h=document.activeElement,E=d.querySelector("#lista-bastidores");if(h&&d.contains(h)&&h.id==="busca-bastidores"&&E){E.innerHTML=l||'<p class="vazio grande">Nenhum token acessível.</p>',Wa(d);return}const f=d.scrollTop;d.innerHTML=b,d.scrollTop=f,(M=d.querySelector("#busca-bastidores"))==null||M.addEventListener("input",r=>{$a=r.target.value,ha="",d.querySelector("#lista-bastidores")&&fe(t,s,a,o)}),Wa(d)}function Wa(t){t.querySelectorAll("[data-bastidor-token]").forEach(s=>s.addEventListener("click",()=>{z=s.dataset.bastidorToken,m=null,C=null,V="",H="ficha",Ia(),ia=0,k()}))}async function it(){var B,Ma,Ta,La,Na,Ra,wa,ja,Oa,Da,za,Va,Ba,Fa;const t=++Qa,s=((B=document.querySelector(".lista-combate"))==null?void 0:B.scrollTop)??0,[a,o,d,v,c]=await Promise.all([da(),aa(),J(),T.player.getSelection(),T.party.getPlayers().catch(()=>[])]);if(t!==Qa)return;Ka(a);const l=d.papel==="GM",b=new Set(v??[]),h=A=>{var N;return Se(((N=o.get(A))==null?void 0:N.visible)??!0,d.papel)},E={...a,participantes:a.participantes.filter(A=>h(A.tokenId))},f=Ha(a,v),M=f?o.get(f):void 0,r=f?h(f):!1,S=!!f&&X(U(M),d),y=a.fase==="combate"?`Rodada ${a.rodada} · <strong>${a.detentor?Q(a.detentor):"—"}</strong>`:a.fase==="encerrado"?`Encerrado (rodada ${a.rodada})`:"Preparando",L=(A,N,F,G,_="")=>`<button class="controle ${_}" id="${A}" ${F?"":"disabled"}
       title="${$(G)}" aria-label="${$(G)}">${N}</button>`,e=`
    <div class="controles">
      ${a.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(A=>`
            <button class="segmento ${ma===A?"ativo":""}"
              data-detentor="${A}" ${l?"":"disabled"}
              title="${Q(A)} abrem com a iniciativa">${Q(A)}</button>`).join("")}
        </span>
        ${L("iniciar","▶ Iniciar",l&&a.participantes.length>0,l?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal iniciar")}
      `:""}
      ${L("preparar","⚙ Preparar",l,a.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos","preparar")}
      ${L("reiniciar","↺",l&&a.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${L("encerrar","■",l&&a.fase!=="encerrado","Encerrar: sair de combate e remover as luzes, sem apagar recursos","icone")}
      ${L("voltar-turno","↩",l&&a.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
    </div>
    ${a.fase==="combate"?`
    <div class="acoes-turno">
      ${L("passar-iniciativa","Passar iniciativa",S,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${L("perder-iniciativa","Perder iniciativa",S,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${f?`Agindo: <strong>${r?$((M==null?void 0:M.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com luz."}</p>`:""}`,n=A=>{const{podemAgir:N,total:F}=Ce(E,A),G=a.fase==="combate"&&a.detentor===A,_=E.participantes.filter(i=>i.grupo===A).map(i=>{const p=o.get(i.tokenId),P=(p==null?void 0:p.name)||"Token removido",x=qe(a,i.tokenId),I=X(U(p),d),O=Le(A),Y=Ie(A,d.papel)?Sa(p):null,na=!!Y&&ee(Y,d),$e=p&&!p.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${x} ${I?"":"sem-acoes"} ${b.has(i.tokenId)?"selecionado":""}"
             data-token="${i.tokenId}" title="${$(P)} — ${Ua[x]}">
          ${pe(p,P)}
          <span class="nome-bloco"><span class="nome">${$(P)} ${$e}</span>
            <span class="estado">${Ua[x]}</span></span>
          ${I?`<button class="mini" data-mover="${i.tokenId}:${O}"
              title="Mover para ${Q(O)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${i.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${Y?Xe(i.tokenId,Y,na):""}
        </div>`}).join("");return`
    <section class="grupo ${G?"detem":""}">
      <h2>${Q(A)} <span class="contador">${N}/${F}</span>
        ${G?'<span class="selo">iniciativa</span>':""}</h2>
      ${_||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},u=a.participantes.filter(A=>!h(A.tokenId)).map(A=>{var N;return(N=o.get(A.tokenId))==null?void 0:N.name}).filter(A=>!!A),g=Ee(a,T.room.id).filter(A=>!u.some(N=>A.includes(N))),j=`
  <div class="painel${w?" lista-colapsada":""}">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados</span><span class="estado-combate">${y}</span></span><button class="controle icone fechar" id="fechar" title="Fechar o painel" aria-label="Fechar o painel">✕</button></div>
      ${e}
      ${R?`<div class="mensagem">${$(R)}</div>`:""}
    </header>
    <button class="divisor-lista" id="alternar-lista" aria-expanded="${!w}"
      title="${w?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo"}">
      <span class="divisor-linha"></span><span class="divisor-seta">${w?"▸":"▾"}</span><span class="divisor-linha"></span>
    </button>
    <main class="lista-combate" ${w?"hidden":""}>
      ${E.participantes.length===0?`
        <p class="vazio grande">${l?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${n("aliados")}
      ${n("ameacas")}
      <details class="opcoes" ${ya?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <details class="log-interno" ${Aa?"open":""}>
          <summary>📜 Log da rodada ${a.rodada}</summary>
          <ul class="log-lista">
            ${g.length?g.map(A=>`<li>${$(A)}</li>`).join(""):'<li class="log-vazio">Nada nesta rodada ainda.</li>'}
          </ul>
        </details>
        <p>Recursos no token: selecionar abre PV acima, PM abaixo e PA/PAr à
        direita — clique no número, digite <strong>-3</strong> e Enter. Dono do
        token é quem detém a ficha. Ao passar/perder o turno, o fôlego de
        combate recupera PA/PAr cheios de quem agiu.</p>
        ${l?`
        <div class="opcoes-botoes">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>`:"<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>"}
      </details>
    </main>
  </div>`;if(j!==va){va=j,Z("iniciativa").innerHTML=j;const A=document.querySelector(".lista-combate");A&&(A.scrollTop=s),ea();const N=async(i,p)=>{i&&await Ka(i),R=i?"":p,q()},F=async(i,p)=>N(await Ga(i),p);D.querySelectorAll("[data-detentor]").forEach(i=>i.addEventListener("click",()=>{ma=i.dataset.detentor,q()})),(Ma=document.getElementById("iniciar"))==null||Ma.addEventListener("click",()=>F(i=>He(i,ma),"Não dá para iniciar: o grupo escolhido está vazio.")),(Ta=document.getElementById("preparar"))==null||Ta.addEventListener("click",async()=>{const i=await ye().catch(()=>null);if(i){const p=i.participantes.filter(P=>P.grupo==="aliados").length;R=`Preparado: ${p} Aliado(s), ${i.participantes.length-p} Ameaça(s), todos com recursos.`,q()}else R="Nada para preparar (sem tokens Character novos na cena).",q()}),(La=document.getElementById("reiniciar"))==null||La.addEventListener("click",()=>F(Ge,"Nada para reiniciar.")),(Na=document.getElementById("encerrar"))==null||Na.addEventListener("click",()=>F(Ue,"Combate já encerrado.")),(Ra=document.getElementById("voltar-turno"))==null||Ra.addEventListener("click",async()=>N(await Ae(),"Nada para voltar.")),(wa=document.getElementById("fechar"))==null||wa.addEventListener("click",async()=>{await T.broadcast.sendMessage(Za,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const G=i=>async()=>{const p=await da(),P=Ha(p,await T.player.getSelection().catch(()=>{}));if(!P){R="Selecione um token com luz primeiro.",q();return}const x=(await aa()).get(P);if(!X(U(x),await J())){R="Só o dono do token ou o mestre conclui este turno.",q();return}N(await Me(P,i,(x==null?void 0:x.name)||"Token"),"Este turno já foi concluído.")};(ja=document.getElementById("passar-iniciativa"))==null||ja.addEventListener("click",G("passar")),(Oa=document.getElementById("perder-iniciativa"))==null||Oa.addEventListener("click",G("perder")),D.querySelectorAll("[data-mover]").forEach(i=>i.addEventListener("click",async p=>{p.stopPropagation();const[P,x]=i.dataset.mover.split(":"),I=(await aa()).get(P);if(!X(U(I),await J())){R="Só o dono do token ou o mestre move este token.",q();return}F(O=>_e(O,P,x),"Token já está nesse grupo.")})),D.querySelectorAll("[data-remover]").forEach(i=>i.addEventListener("click",async p=>{p.stopPropagation();const P=i.dataset.remover,x=(await aa()).get(P);if(!X(U(x),await J())){R="Só o dono do token ou o mestre remove este token.",q();return}F(I=>Ye(I,[P]),"Token já saiu da iniciativa.")})),D.querySelectorAll(".linha-participante").forEach(i=>i.addEventListener("click",async()=>{const p=i.dataset.token;await T.player.select([p],!0).catch(()=>{});const P=await da(),x=ne(P,p),I=(await aa()).get(p);x&&x.grupo===P.detentor&&!x.agiu&&X(U(I),await J())&&await Ga(O=>Je(O,p)),q()})),(Da=document.getElementById("alternar-lista"))==null||Da.addEventListener("click",()=>{w=!w;const i=document.querySelector(".lista-combate"),p=document.getElementById("alternar-lista"),P=document.querySelector(".painel");if(i&&(i.hidden=w),P==null||P.classList.toggle("lista-colapsada",w),p){p.setAttribute("aria-expanded",String(!w)),p.title=w?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo";const x=p.querySelector(".divisor-seta");x&&(x.textContent=w?"▸":"▾")}va="",ia=0,ea()}),(za=document.querySelector(".log-interno"))==null||za.addEventListener("toggle",i=>{Aa=i.target.open,ea()});const _=async(i,p)=>{R=await re(i,p,await J()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",q()};D.querySelectorAll(".recursos-linha").forEach(i=>i.addEventListener("click",p=>p.stopPropagation())),D.querySelectorAll("[data-recurso-passo]").forEach(i=>i.addEventListener("click",p=>{p.stopPropagation();const[P,x,I]=i.dataset.recursoPasso.split(":");_(P,O=>se(O,x,Number(I)))})),D.querySelectorAll("[data-recurso-pip]").forEach(i=>i.addEventListener("click",p=>{p.stopPropagation();const[P,x,I]=i.dataset.recursoPip.split(":");_(P,O=>ie(O,x,Number(I)))})),D.querySelectorAll("[data-recurso-valor]").forEach(i=>{let p=!1;const P=()=>{ta=!0,document.activeElement!==i&&i.focus({preventScroll:!0}),i.select()};i.addEventListener("pointerdown",I=>{i.disabled||(I.preventDefault(),I.stopPropagation(),P())}),i.addEventListener("click",I=>{I.stopPropagation(),i.disabled||P()}),i.addEventListener("focus",()=>{ta=!0,i.select()});const x=async()=>{if(p)return;const[I,O]=i.dataset.recursoValor.split(":");p=!0,ta=!1;const Y=i.value;i.blur(),await _(I,na=>te(na,O,Y)??na)};i.addEventListener("keydown",I=>{I.key==="Enter"&&(I.preventDefault(),x()),I.key==="Escape"&&(p=!0,ta=!1,i.blur(),q())}),i.addEventListener("blur",()=>{p||x()})}),(Va=document.querySelector(".opcoes"))==null||Va.addEventListener("toggle",i=>{ya=i.target.open,ea()}),(Ba=document.getElementById("ativar"))==null||Ba.addEventListener("click",async()=>{const i=await T.player.getSelection();if(!(i!=null&&i.length)){R="Selecione um token primeiro.",q();return}await T.scene.items.updateItems(i,p=>{for(const P of p)P.layer==="CHARACTER"&&!P.metadata[la]&&(P.metadata[la]={...ae})}),R="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",q()}),(Fa=document.getElementById("remover-recursos"))==null||Fa.addEventListener("click",async()=>{const i=await T.player.getSelection();if(!(i!=null&&i.length)){R="Selecione um token primeiro.",q();return}await T.scene.items.updateItems(i,p=>{for(const P of p)delete P.metadata[la]}),R="Recursos removidos do token.",q()})}H==="ficha"&&ot(o,d,v,c),H==="bastidores"&&fe(o,d,a,c),ea()}let ga=0,Pa=null;async function q(){var t,s;if(!(he(ta,(t=document.activeElement)==null?void 0:t.tagName)&&((s=document.activeElement)!=null&&s.classList.contains("mini-valor"))))try{await Promise.race([it(),new Promise((a,o)=>setTimeout(()=>o(new Error("leitura demorou")),3e3))]),ga=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),ga<10&&Pa===null&&(ga+=1,Pa=setTimeout(()=>{Pa=null,q()},600))}}T.onReady(()=>{T.scene.onMetadataChange(()=>{q()});let t="";T.scene.items.onChange(s=>{const a=ge(s,Pe);a!==t&&(t=a,q())}),T.player.onChange(()=>{q()}),T.party.onChange(()=>{q()}),T.scene.onReadyChange(s=>{s&&q()}),q()});
