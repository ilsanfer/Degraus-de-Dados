import{B as Ee,O as L,i as ye,C as Ae,b as ee,c as da,H as te,D as oe,G as se,j as ie,J as ne,K as re}from"./reconciliacao-2vXgt9Hv.js";/* empty css               */import{l as ua,w as aa,q as J,j as Ua,p as X,d as U,a as Q,x as ke,y as xe,z as Se,g as ce,e as _a,r as Ce,t as qe,A as Ie,B as Me,C as Le,D as Te,E as qa,R as Ya,c as Ne,F as le,G as ya,H as de,I as oa,J as sa,K as ue,L as Re,M as we,N as pe,O as Ia,Q as Ma,S as Ja,T as pa,U as je,V as Oe,W as De,X as Xa,Y as Qa,Z as me,_ as ze,$ as Ve,a0 as Be,a1 as Fe,a2 as He,a3 as ma,a4 as Ge,a5 as Ka,a6 as Ue,a7 as _e,a8 as Ye,a9 as Je,aa as Xe,f as Qe,s as Ke}from"./combate-DO8n48ae.js";const D=document.getElementById("app");document.body.classList.add("painel-iniciativa");const W=new URLSearchParams(location.search);let H=["ficha","iniciativa","bastidores"].includes(W.get("guia"))?W.get("guia"):"iniciativa",z=W.get("token")||null,Aa=W.get("opcoes")==="1",w=W.get("colapsado")==="1",ka=W.get("log")==="1";D.innerHTML=`
<div class="painel-shell">
  <nav class="guias" role="tablist" aria-label="Guias do plugin">
    <button role="tab" data-guia="ficha">Ficha</button>
    <button role="tab" data-guia="iniciativa">Iniciativa</button>
    <button role="tab" data-guia="bastidores">Bastidores</button>
  </nav>
  <section id="guia-ficha" class="guia-conteudo" hidden></section>
  <section id="guia-iniciativa" class="guia-conteudo" hidden></section>
  <section id="guia-bastidores" class="guia-conteudo" hidden></section>
</div>`;const Z=t=>document.getElementById(`guia-${t}`);function La(){D.querySelectorAll("[data-guia]").forEach(t=>{const o=t.dataset.guia===H;t.classList.toggle("ativa",o),t.setAttribute("aria-selected",String(o))}),["ficha","iniciativa","bastidores"].forEach(t=>{Z(t).hidden=t!==H})}D.querySelectorAll("[data-guia]").forEach(t=>t.addEventListener("click",()=>{H!==t.dataset.guia&&(H=t.dataset.guia,La(),ia=0,q())}));La();let va="aliados",ia=0;function ea(){requestAnimationFrame(()=>{const t=document.querySelector(".painel-shell");if(!t)return;const o=Z(H),a=o.querySelector(".painel"),s=o.querySelector(".lista-combate"),u=[t,o,a,s].map(l=>l?{height:l.style.height,flex:l.style.flex,overflowY:l.style.overflowY}:null);t.style.height="auto",o.style.height="auto",o.style.flex="0 0 auto",o.style.overflowY="visible",a&&(a.style.height="auto"),s&&(s.style.flex="0 0 auto",s.style.overflowY="visible");const v=Math.ceil(t.offsetHeight)+12;[t,o,a,s].forEach((l,d)=>{const b=u[d];l&&b&&(l.style.height=b.height,l.style.flex=b.flex,l.style.overflowY=b.overflowY)}),!(Math.abs(v-ia)<=2)&&(ia=v,L.broadcast.sendMessage(ee,{tipo:"painel-altura",altura:v,guia:H,token:z,colapsado:w,opcoes:Aa,log:ka},{destination:"LOCAL"}).catch(()=>{}))})}let R="",Wa=0,ba="",ta=!1,fa=-1,$a=null;async function Za(t){if(!Ce(t.revisao,fa))return;fa=Math.max(fa,t.revisao);const o=qe(t);o!==$a&&($a=o,await L.action.setBadgeText(o).catch(()=>{$a=null}))}function $(t){return t.replace(/[&<>\"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o])}function ve(t,o){var s;const a=t&&t.type==="IMAGE"?(s=t.image)==null?void 0:s.url:void 0;return a?`<img class="retrato" src="${$(a)}" alt="" loading="eager" decoding="sync" />`:`<span class="retrato retrato-letra">${$((o||"?").slice(0,1).toUpperCase())}</span>`}function We(t,o,a){const s=a?"":"disabled",u=(l,d,b,h)=>`
    <span class="mini-recurso" title="${h} ${d}/${b}">
      <span class="mini-rotulo">${h}</span>
      <button class="mini-passo" data-recurso-passo="${t}:${l}:-1" ${s}
        aria-label="tirar 1 de ${h}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${l}"
        style="width:${Math.round(ie(d,b)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${t}:${l}"
          value="${d}/${b}" ${s} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${h} ${d} de ${b}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${t}:${l}:1" ${s}
        aria-label="somar 1 de ${h}">+</button>
    </span>`,v=(l,d,b,h)=>`<span class="mini-pips" title="${h} ${d}/${b}">
      <span class="mini-rotulo">${h}</span>${Array.from({length:Math.min(b,6)},(E,f)=>`<button class="mini-pip ${l} ${f<d?"aceso":""}"
          data-recurso-pip="${t}:${l}:${f}" ${s}
          aria-label="${h} ${f+1} de ${b}${f<d?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${u("pv",o.pv,o.pvMax,"PV")}${u("pm",o.pm,o.pmMax,"PM")}
    <span class="linha-pips">${v("pa",o.pa,o.paMax,"PA")}${v("par",o.par,o.parMax,"PAr")}</span>
  </span>`}let xa="jogo",V="",ha="",ca=null,Sa="",ga="",Ca=!1,ra=null,m=null;const Ze=t=>({tokenId:t,passo:1,tipo:"jogador",categoria:"comum",nivel:1,ancestralidade:"Humano",ancestralidadeCustom:"",origem:Ia[0],origemCustom:"",profissao:Ma[0],profissaoCustom:"",atributos:{FOR:0,DES:0,INT:0,VON:0},atributosPares:{FOR:0,DES:0,INT:0,VON:0},pontosPv:0,pontosPm:0,kit:0});let C=null;const K=(t,o)=>t==="Personalizada…"?o.trim():t,be=t=>["ancestralidade","origem","profissao"].every(o=>K(t[o],t[`${o}Custom`])!=="");function fe(t,o){return[...t.values()].filter(a=>a.layer==="CHARACTER").filter(a=>de(a,U(a),o)).sort((a,s)=>(a.name||"").localeCompare(s.name||"","pt-BR"))}function at(t,o){var s;const a=t.type==="IMAGE"?(s=t.image)==null?void 0:s.url:void 0;return a?`<img class="ficha-token" src="${$(a)}" alt="" />`:`<span class="ficha-token ficha-token-letra">${$(o.slice(0,1).toUpperCase())}</span>`}function la(t,o,a,s,u){return`<label class="ficha-rotulo">${o}</label>
  <select class="ficha-campo" data-identidade="${t}">
    ${[...a,"Personalizada…"].map(v=>`<option ${v===s?"selected":""}>${$(v)}</option>`).join("")}
  </select>
  ${s==="Personalizada…"?`<input class="ficha-campo" data-identidade-custom="${t}"
        placeholder="Escreva a sua opção" value="${$(u)}" />`:""}`}function et(t,o){(!m||m.tokenId!==t.id)&&(m=Ze(t.id));const a=m,s=a.tipo==="ameaca"&&a.nivel>1?5:4,u=`<div class="criacao-passos">${Array.from({length:s},(E,f)=>`<i class="${f<a.passo?"on":""}"></i>`).join("")}</div>`;let v="";if(a.passo===1)v=`<div class="ficha-pergunta">Que tipo de ficha é esta?</div>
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
    ${la("ancestralidade","Ancestralidade",pe,a.ancestralidade,a.ancestralidadeCustom)}
    ${la("origem","Origem",Ia,a.origem,a.origemCustom)}
    ${la("profissao","Profissão",Ma,a.profissao,a.profissaoCustom)}
    ${a.tipo==="jogador"?`<label class="ficha-rotulo">Kit inicial (Riqueza 2 · d4)</label>
    <select class="ficha-campo" id="criacao-kit">${Ja.map((E,f)=>`<option value="${f}" ${a.kit===f?"selected":""}>${$(E.rotulo)}</option>`).join("")}
    </select>`:""}`;else if(a.passo===3){const E=K(a.ancestralidade,a.ancestralidadeCustom),f=je[E],M=2-pa(a.atributos);v=`<div class="ficha-pergunta">Distribua os atributos</div>
    <p class="ficha-dica">2 pontos${f?`; ${f} é o restrito de ${$(E)} e não recebe o ponto de ancestralidade`:""}.
    Teto +2. Pode baixar um atributo a −1 para ganhar +1 em outro. Restam: <strong>${M}</strong></p>
    <div class="ficha-atributos">${sa.map(r=>`
      <div class="ficha-atributo"><span>${r}${r===f?" · restrito":""}</span>
      <b>${a.atributos[r]>0?"+":""}${a.atributos[r]}</b>
      <small>CD ${ue(a.atributos[r])}</small>
      <span class="passo-linha">
        <button data-atributo-menos="${r}" ${Oe(a.atributos,r)?"":"disabled"}>−</button>
        <button data-atributo-mais="${r}" ${De(a.atributos,r,E)?"":"disabled"}>+</button>
      </span></div>`).join("")}</div>`}else if(a.passo===4&&s===5){const f=Xa(a)-a.pontosPv-a.pontosPm,M=Qa(a.nivel),r=pa(a.atributosPares);v=`<div class="ficha-pergunta">Evolução até o N ${a.nivel}</div>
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
      <button class="controle" data-evolucao-refazer>Refazer distribuição</button></div>`}else{const E=he(a),f=me(E,$e(a),null);v=`<div class="ficha-pergunta">Resumo calculado</div>
    <p class="ficha-dica">${a.tipo==="jogador"?"Jogador":`Ameaça · ${oa[a.categoria]}`}
    · ${$(E.ancestralidade)} · ${$(E.origem)} · ${$(E.profissao)}</p>
    <div class="resumo-calc">
      <div>N<b>${a.nivel}</b></div><div>PV<b>${f.pvMax}</b></div>
      <div>PM<b>${f.pmMax}</b></div><div>PA<b>${f.paMax}</b></div>
      <div>PAr<b>${f.parMax}</b></div>
    </div>
    <p class="ficha-dica">${ze(a.tipo,a.categoria,a.nivel)} espaços de talento editáveis
    ${a.tipo==="jogador"?`· kit: ${$(Ja[a.kit].rotulo)} · Riqueza 2 (d4)`:""}.</p>`}const l=be(a),d=Ve(a.atributos,K(a.ancestralidade,a.ancestralidadeCustom)),b=s<5||a.pontosPv+a.pontosPm===Xa(a)&&pa(a.atributosPares)===Qa(a.nivel),h=a.passo===1?!0:a.passo===2?l:a.passo===3?d:b;return`${u}${v}
  ${V?`<div class="mensagem">${$(V)}</div>`:""}
  <div class="ficha-acoes">
    ${a.passo>1?'<button class="controle" data-criacao-voltar>Voltar</button>':"<span></span>"}
    ${a.passo<s?`<button class="controle principal" data-criacao-avancar ${h?"":"disabled"}>Continuar</button>`:`<button class="controle principal" data-criacao-criar ${h?"":"disabled"}>Criar ficha</button>`}
  </div>`}function $e(t){return{pv:t.atributosPares.FOR+t.atributosPares.DES,pm:t.atributosPares.INT+t.atributosPares.VON}}function he(t){const o={...t.atributos};for(const a of sa)o[a]+=t.atributosPares[a];return{tipo:t.tipo,categoria:t.tipo==="ameaca"?t.categoria:null,nivel:t.tipo==="jogador"?1:t.nivel,ancestralidade:K(t.ancestralidade,t.ancestralidadeCustom),origem:K(t.origem,t.origemCustom),profissao:K(t.profissao,t.profissaoCustom),atributos:o,pontosPv:t.pontosPv,pontosPm:t.pontosPm,kit:t.tipo==="jogador"?t.kit:null}}function tt(t,o,a){const s=a?"":"disabled",u=(l,d,b,h)=>`
    <span class="mini-recurso" title="${h} ${d}/${b}">
      <span class="mini-rotulo">${h}</span>
      <button class="mini-passo" data-ficha-passo="${t}:${l}:-1" ${s}>−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${l}"
        style="width:${Math.round(ie(d,b)*100)}%"></span>
        <input class="mini-valor" data-ficha-valor="${t}:${l}"
          value="${d}/${b}" ${s} autocomplete="off" spellcheck="false"
          aria-label="${h} ${d} de ${b}" /></span>
      <button class="mini-passo" data-ficha-passo="${t}:${l}:1" ${s}>+</button>
    </span>`,v=(l,d,b,h)=>`<span class="mini-pips" title="${h} ${d}/${b}">
      <span class="mini-rotulo">${h}</span>${b===0?`<span class="ficha-dica">sem ${h}</span>`:Array.from({length:Math.min(b,6)},(E,f)=>`<button class="mini-pip ${l} ${f<d?"aceso":""}"
            data-ficha-pip="${t}:${l}:${f}" ${s}></button>`).join("")}
    </span>`;return`<div class="ficha-recursos">
    ${u("pv",o.pv,o.pvMax,"PV")}${u("pm",o.pm,o.pmMax,"PM")}
    <span class="linha-pips">${v("pa",o.pa,o.paMax,"PA")}${v("par",o.par,o.parMax,"PAr")}</span>
  </div>`}function ot(t,o){const a=o?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Talentos</strong>
    <button class="iconbtn" data-talento-mais ${a} aria-label="Acrescentar talento">+</button></div>`+t.talentos.map((s,u)=>`<div class="ficha-cartao">
    <div class="linha-espaco">
      <input class="ficha-campo" data-talento-nome="${u}" value="${$(s.nome)}"
        placeholder="Nome do talento" ${a} />
      <span class="tal-tools">
        <button class="iconbtn" data-talento-cima="${u}" ${u===0||!o?"disabled":""} aria-label="Mover para cima">↑</button>
        <button class="iconbtn" data-talento-baixo="${u}" ${u===t.talentos.length-1||!o?"disabled":""} aria-label="Mover para baixo">↓</button>
        <button class="iconbtn" data-talento-excluir="${u}" ${a} aria-label="Excluir talento">×</button>
      </span></div>
    <textarea class="ficha-campo" data-talento-texto="${u}"
      placeholder="Texto editável do talento" ${a}>${$(s.texto)}</textarea>
  </div>`).join("")}function st(t,o){const a=o?"":"disabled";return`<div class="linha-espaco ficha-secao"><strong>Equipamentos</strong>
    <button class="iconbtn" data-equip-mais ${a} aria-label="Acrescentar equipamento">+</button></div>`+t.equipamentos.map((s,u)=>`<div class="ficha-cartao"><div class="linha-espaco">
    <input class="ficha-campo" data-equip-nome="${u}" value="${$(s.nome)}" ${a} />
    <button class="iconbtn" data-equip-excluir="${u}" ${a} aria-label="Excluir equipamento">×</button>
  </div></div>`).join("")+'<div class="ficha-secao"><strong>Riquezas</strong></div>'+Be.map(({categoria:s,condicao:u})=>`
    <div class="riqueza-linha"><div><b>Riqueza ${s}</b><small>${u}</small></div>
    <select data-riqueza="${s}" ${a}>${Fe.map(v=>`<option ${t.riquezas[s]===v?"selected":""}>${v}</option>`).join("")}
    </select></div>`).join("")}function it(t,o){(!C||C.tokenId!==t.id)&&(C={tokenId:t.id,pontosPv:0,pontosPm:0,atributo:null,talentoNome:"",talentoTexto:""});const a=C,s=o.nivel+1,u=He(o),v=2-a.pontosPv-a.pontosPm,l=v===0&&(!u||a.atributo!==null);return`<div class="ficha-cartao subida">
    <div class="ficha-pergunta">Atualizar para o N ${s}</div>
    <p class="ficha-dica">Usa 10 XP; excedente de ${o.xp-10} passa para o próximo nível.</p>
    <div class="linha-espaco"><strong>Pontos de PV/PM</strong><span class="chip">${v} restantes</span></div>
    <div class="escolha-2">
      <button data-subida-pv ${v<=0?"disabled":""}>PV + (${a.pontosPv})</button>
      <button data-subida-pm ${v<=0?"disabled":""}>PM + (${a.pontosPm})</button>
    </div>
    <div class="escolha-2">
      <button data-subida-pv-menos ${a.pontosPv<=0?"disabled":""}>PV −</button>
      <button data-subida-pm-menos ${a.pontosPm<=0?"disabled":""}>PM −</button>
    </div>
    ${u?`<div class="ficha-secao"><strong>Atributo do nível par</strong></div>
    <div class="escolha-4">${sa.map(d=>`<button data-subida-atributo="${d}" class="${a.atributo===d?"sel":""}"
        ${o.atributos[d]>=4?"disabled":""}>${d} +</button>`).join("")}</div>
    <p class="ficha-dica">FOR/DES rende +1 PV máximo; INT/VON, +1 PM máximo. Teto +4.</p>`:""}
    <label class="ficha-rotulo">Novo talento</label>
    <input class="ficha-campo" id="subida-talento-nome" placeholder="Nome do talento"
      value="${$(a.talentoNome)}" />
    <textarea class="ficha-campo" id="subida-talento-texto"
      placeholder="Texto editável">${$(a.talentoTexto)}</textarea>
    <div class="ficha-acoes"><button class="controle" data-subida-depois>Depois</button>
    <button class="controle principal" data-subida-aplicar ${l?"":"disabled"}>Aplicar N ${s}</button></div>
  </div>`}function nt(t,o,a,s=[]){var M;const u=Z("ficha"),v=document.activeElement;if(!Ca&&v&&u.contains(v)&&["INPUT","TEXTAREA","SELECT"].includes(v.tagName))return;Ca=!1;const l=fe(t,o);(!z||!l.some(r=>r.id===z))&&(z=(a??[]).find(S=>l.some(y=>y.id===S))??((M=l[0])==null?void 0:M.id)??null);const d=z?t.get(z):void 0,b=l.length>1?`
    <select class="ficha-campo" id="ficha-token" aria-label="Token da ficha">
      ${l.map(r=>`<option value="${r.id}"
        ${r.id===z?"selected":""}>${$(r.name||"Token")}</option>`).join("")}
    </select>`:"";let h;if(!d)h=`<p class="vazio grande">Nenhum token acessível na cena.
      ${o.papel==="GM"?"Adicione um token Character para criar a ficha dele.":"Você acessa apenas os seus tokens."}</p>`;else{const r=ya(d);if(!r)h=et(d);else{const S=qa(d)??{...te},y=oe(S,o)||de(d,S.donoId,o),T={jogo:`<div class="ficha-cartao"><div class="linha-espaco">
            <strong>Estados ativos</strong><span class="chip">Exaustão ${r.exaustao}</span></div></div>
          ${ot(r,y)}`,personagem:(o.papel==="GM"?`
          <label class="ficha-rotulo">Dono da ficha (quem detém e edita)</label>
          <select class="ficha-campo" id="ficha-dono">
            <option value="" ${S.donoId?"":"selected"}>Mestre</option>
            ${s.filter(e=>e.role!=="GM").map(e=>`<option value="${e.id}" ${S.donoId===e.id?"selected":""}>${$(e.name)}</option>`).join("")}
          </select>`:"")+["ancestralidade","origem","profissao"].map(e=>{const i=e==="ancestralidade"?pe:e==="origem"?Ia:Ma,c=r[e],g=ca===e||!i.includes(c);return la(`ficha-${e}`,e==="ancestralidade"?"Ancestralidade":e==="origem"?"Origem":"Profissão",i,g?"Personalizada…":c,g?c:"")}).join(""),itens:st(r,y),notas:`<div class="ficha-cartao"><strong>Notas</strong>
          <textarea class="ficha-campo notas" id="ficha-notas"
            placeholder="Texto livre" ${y?"":"disabled"}>${$(r.notas)}</textarea></div>`}[xa];h=`
      <div class="ficha-cabecalho">
        ${at(d,d.name||"Token")}
        <div class="ficha-identidade">
          <input class="ficha-nome" id="ficha-nome" value="${$(d.name||"")}"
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
      ${tt(d.id,S,y)}
      <div class="ficha-atributos">${sa.map(e=>`
        <div class="ficha-atributo"><span>${e}</span>
        <b>${r.atributos[e]>0?"+":""}${r.atributos[e]}</b>
        <small>CD ${ue(r.atributos[e])}</small></div>`).join("")}</div>
      <div class="exaustao-linha">
        <span><strong>Exaustão</strong> <small>${r.exaustao>0?`−${r.exaustao} degrau${r.exaustao>1?"s":""} em todos os testes`:"sem efeito"}</small></span>
        <span class="passo-linha">
          <button data-exaustao-menos ${y?"":"disabled"}>−</button>
          <b>${r.exaustao}</b>
          <button data-exaustao-mais ${y?"":"disabled"}>+</button>
        </span></div>
      ${Re(r)&&y?it(d,r):""}
      <div class="subguias">${[["jogo","Jogo"],["personagem","Personagem"],["itens","Itens"],["notas","Notas"]].map(([e,i])=>`<button data-subguia="${e}" class="${xa===e?"on":""}">${i}</button>`).join("")}
      </div>
      ${T}`}}const E=`<div class="ficha">${b}${h}
    ${V&&d&&ya(d)?`<div class="mensagem">${$(V)}</div>`:""}</div>`;if(E===Sa)return;Sa=E;const f=u.scrollTop;u.innerHTML=E,u.scrollTop=f,rt(t,o)}function k(t=!1){Sa="",t&&(Ca=!0),q()}function rt(t,o){var h,E,f,M,r,S,y,T;const a=Z("ficha"),s=(e,i)=>a.querySelectorAll(e).forEach(c=>c.addEventListener("click",()=>i(c))),u=z?t.get(z):void 0;if((h=a.querySelector("#ficha-token"))==null||h.addEventListener("change",e=>{z=e.target.value,m=null,C=null,V="",k(!0)}),!u)return;const v=u.id,l=async(e,i="Só o dono do token ou o mestre edita esta ficha.")=>{V=await ma(v,(g,j)=>g?e(g,j):null,o).catch(()=>!1)?"":i,k()},d=async e=>{V=await le(v,e,o).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",k()};s("[data-criacao-tipo]",e=>{m&&(m.tipo=e.dataset.criacaoTipo,m.tipo==="jogador"&&(m.nivel=1),k())}),s("[data-criacao-categoria]",e=>{m&&(m.categoria=e.dataset.criacaoCategoria),k()}),(E=a.querySelector("#criacao-nivel"))==null||E.addEventListener("change",e=>{m&&(m.nivel=Math.max(1,Math.min(12,Math.round(Number(e.target.value))||1))),k()}),a.querySelectorAll("[data-identidade]").forEach(e=>e.addEventListener("change",()=>{const i=e.dataset.identidade;if(i.startsWith("ficha-")){const c=i.slice(6);e.value!=="Personalizada…"?(ca=null,l(g=>({ficha:{...g,[c]:e.value}}))):(ca=c,ra=i,k(!0));return}m&&(m[i]=e.value,e.value==="Personalizada…"&&(ra=i),k(!0))})),a.querySelectorAll("[data-identidade-custom]").forEach(e=>{ra===e.dataset.identidadeCustom&&(ra=null,e.focus(),e.select()),e.addEventListener("input",()=>{const i=e.dataset.identidadeCustom;if(i.startsWith("ficha-")||!m)return;m[`${i}Custom`]=e.value;const c=a.querySelector("[data-criacao-avancar]");c&&(c.disabled=!be(m))}),e.addEventListener("change",()=>{const i=e.dataset.identidadeCustom;if(i.startsWith("ficha-")){const c=i.slice(6);e.value.trim()&&(ca=null,l(g=>({ficha:{...g,[c]:e.value.trim()}})));return}m&&(m[`${i}Custom`]=e.value)})}),(f=a.querySelector("#criacao-kit"))==null||f.addEventListener("change",e=>{m&&(m.kit=Number(e.target.value))}),s("[data-atributo-mais]",e=>{m&&(m.atributos[e.dataset.atributoMais]+=1),k()}),s("[data-atributo-menos]",e=>{m&&(m.atributos[e.dataset.atributoMenos]-=1),k()}),s("[data-evolucao-pv]",()=>{m&&(m.pontosPv+=1),k()}),s("[data-evolucao-pm]",()=>{m&&(m.pontosPm+=1),k()}),s("[data-evolucao-pv-menos]",()=>{m&&(m.pontosPv-=1),k()}),s("[data-evolucao-pm-menos]",()=>{m&&(m.pontosPm-=1),k()}),s("[data-evolucao-atributo]",e=>{m&&(m.atributosPares[e.dataset.evolucaoAtributo]+=1),k()}),s("[data-evolucao-refazer]",()=>{m&&(m.pontosPv=0,m.pontosPm=0,m.atributosPares={FOR:0,DES:0,INT:0,VON:0}),k()}),s("[data-criacao-voltar]",()=>{m&&(m.passo-=1),k()}),s("[data-criacao-avancar]",()=>{m&&(m.passo+=1),V="",k()}),s("[data-criacao-criar]",async()=>{if(!m)return;const e=m,i=he(e),c=await ma(v,(g,j)=>{if(g)return null;const B=j.donoId??(o.papel==="PLAYER"?o.id:null);return{ficha:Ge(i),recursos:me(i,$e(e),B)}},o).catch(()=>!1);V=c?"":"Não deu para criar: a ficha já existe ou sem permissão.",c&&(m=null),k()}),s("[data-subguia]",e=>{xa=e.dataset.subguia,k()}),(M=a.querySelector("#ficha-dono"))==null||M.addEventListener("change",e=>{const i=e.target.value||null;l((c,g)=>({ficha:c,recursos:{...g,donoId:i}}))}),(r=a.querySelector("#ficha-nome"))==null||r.addEventListener("change",e=>{const i=e.target.value;l(c=>({ficha:c,nome:i}))}),s("[data-xp-mais]",()=>l(e=>({ficha:{...e,xp:e.xp+1}}))),s("[data-xp-menos]",()=>l(e=>({ficha:{...e,xp:Math.max(0,e.xp-1)}}))),s("[data-exaustao-mais]",()=>l(e=>({ficha:{...e,exaustao:e.exaustao+1}}))),s("[data-exaustao-menos]",()=>l(e=>({ficha:{...e,exaustao:Math.max(0,e.exaustao-1)}}))),s("[data-ficha-passo]",e=>{const[,i,c]=e.dataset.fichaPasso.split(":");d(g=>ne(g,i,Number(c)))}),s("[data-ficha-pip]",e=>{const[,i,c]=e.dataset.fichaPip.split(":");d(g=>re(g,i,Number(c)))}),a.querySelectorAll("[data-ficha-valor]").forEach(e=>{let i=!1;const c=()=>{if(i)return;i=!0;const[,g]=e.dataset.fichaValor.split(":"),j=e.value;e.blur(),d(B=>se(B,g,j)??B)};e.addEventListener("keydown",g=>{g.key==="Enter"&&(g.preventDefault(),c()),g.key==="Escape"&&(i=!0,e.blur(),k())}),e.addEventListener("blur",c)});const b=e=>l(i=>({ficha:{...i,talentos:e([...i.talentos])}}));s("[data-talento-mais]",()=>b(e=>[...e,{id:Ka("talento"),nome:"",texto:""}])),s("[data-talento-excluir]",e=>b(i=>i.filter((c,g)=>g!==Number(e.dataset.talentoExcluir)))),s("[data-talento-cima]",e=>b(i=>{const c=Number(e.dataset.talentoCima);return[i[c-1],i[c]]=[i[c],i[c-1]],i})),s("[data-talento-baixo]",e=>b(i=>{const c=Number(e.dataset.talentoBaixo);return[i[c+1],i[c]]=[i[c],i[c+1]],i})),a.querySelectorAll("[data-talento-nome]").forEach(e=>e.addEventListener("change",()=>b(i=>{const c=Number(e.dataset.talentoNome);return i[c]={...i[c],nome:e.value},i}))),a.querySelectorAll("[data-talento-texto]").forEach(e=>e.addEventListener("change",()=>b(i=>{const c=Number(e.dataset.talentoTexto);return i[c]={...i[c],texto:e.value},i}))),s("[data-equip-mais]",()=>l(e=>({ficha:{...e,equipamentos:[...e.equipamentos,{id:Ka("equipamento"),nome:"Novo equipamento"}]}}))),s("[data-equip-excluir]",e=>l(i=>({ficha:{...i,equipamentos:i.equipamentos.filter((c,g)=>g!==Number(e.dataset.equipExcluir))}}))),a.querySelectorAll("[data-equip-nome]").forEach(e=>e.addEventListener("change",()=>l(i=>{const c=[...i.equipamentos],g=Number(e.dataset.equipNome);return c[g]={...c[g],nome:e.value},{ficha:{...i,equipamentos:c}}}))),a.querySelectorAll("[data-riqueza]").forEach(e=>e.addEventListener("change",()=>l(i=>({ficha:{...i,riquezas:{...i.riquezas,[Number(e.dataset.riqueza)]:e.value}}})))),(S=a.querySelector("#ficha-notas"))==null||S.addEventListener("change",e=>l(i=>({ficha:{...i,notas:e.target.value}}))),s("[data-subida-pv]",()=>{C&&(C.pontosPv+=1),k()}),s("[data-subida-pm]",()=>{C&&(C.pontosPm+=1),k()}),s("[data-subida-pv-menos]",()=>{C&&(C.pontosPv-=1),k()}),s("[data-subida-pm-menos]",()=>{C&&(C.pontosPm-=1),k()}),s("[data-subida-atributo]",e=>{C&&(C.atributo=e.dataset.subidaAtributo),k()}),(y=a.querySelector("#subida-talento-nome"))==null||y.addEventListener("input",e=>{C&&(C.talentoNome=e.target.value)}),(T=a.querySelector("#subida-talento-texto"))==null||T.addEventListener("input",e=>{C&&(C.talentoTexto=e.target.value)}),s("[data-subida-depois]",()=>{C=null,k()}),s("[data-subida-aplicar]",async()=>{var c,g;if(!C)return;const e=C;e.talentoNome=((c=a.querySelector("#subida-talento-nome"))==null?void 0:c.value)??"",e.talentoTexto=((g=a.querySelector("#subida-talento-texto"))==null?void 0:g.value)??"";const i=await ma(v,(j,B)=>j?Ue(j,B,e):null,o).catch(()=>!1);V=i?"":"Subida recusada: confira pontos e atributo.",i&&(C=null),k()})}function ge(t,o,a,s){var M;const u=Z("bastidores"),v=fe(t,o),l=new Map(s.map(r=>[r.id,r.name])),d=v.filter(r=>(r.name||"").toLowerCase().includes(ha.trim().toLowerCase())).map(r=>{const S=ya(r),y=qa(r),T=ce(a,r.id),e=U(r);return`<button class="bastidor-linha" data-bastidor-token="${r.id}">
        ${ve(r,r.name||"Token")}
        <span class="bastidor-textos">
          <span class="nome">${$(r.name||"Token")}</span>
          <span class="sub">${S?`${S.tipo==="jogador"?"Jogador":`Ameaça · ${oa[S.categoria??"comum"]}`} · N ${S.nivel}`:"Sem ficha — clique para criar"}
          ${T?` · ${Q(T.grupo)}`:""}
          ${e?` · dono: ${$(l.get(e)??"jogador")}`:" · dono: mestre"}
          ${r.visible?"":" · oculto"}</span>
          ${y?`<span class="sub">PV ${y.pv}/${y.pvMax} · PM ${y.pm}/${y.pmMax} · PA ${y.pa}/${y.paMax} · PAr ${y.par}/${y.parMax}</span>`:""}
        </span>
      </button>`}).join(""),b=`<div class="bastidores">
    <input class="ficha-campo" id="busca-bastidores" placeholder="Buscar token…"
      value="${$(ha)}" autocomplete="off" />
    <p class="ficha-dica">${o.papel==="GM"?`${v.length} token(s) na cena. Clique para abrir a ficha.`:"Você acessa apenas os seus tokens. Clique para abrir a ficha."}</p>
    <div id="lista-bastidores">${d||'<p class="vazio grande">Nenhum token acessível.</p>'}</div>
  </div>`;if(b===ga)return;ga=b;const h=document.activeElement,E=u.querySelector("#lista-bastidores");if(h&&u.contains(h)&&h.id==="busca-bastidores"&&E){E.innerHTML=d||'<p class="vazio grande">Nenhum token acessível.</p>',ae(u);return}const f=u.scrollTop;u.innerHTML=b,u.scrollTop=f,(M=u.querySelector("#busca-bastidores"))==null||M.addEventListener("input",r=>{ha=r.target.value,ga="",u.querySelector("#lista-bastidores")&&ge(t,o,a,s)}),ae(u)}function ae(t){t.querySelectorAll("[data-bastidor-token]").forEach(o=>o.addEventListener("click",()=>{z=o.dataset.bastidorToken,m=null,C=null,V="",H="ficha",La(),ia=0,k()}))}async function ct(){var B,Ta,Na,Ra,wa,ja,Oa,Da,za,Va,Ba,Fa,Ha,Ga;const t=++Wa,o=((B=document.querySelector(".lista-combate"))==null?void 0:B.scrollTop)??0,[a,s,u,v,l]=await Promise.all([ua(),aa(),J(),L.player.getSelection(),L.party.getPlayers().catch(()=>[])]);if(t!==Wa)return;Za(a);const d=u.papel==="GM",b=new Set(v??[]),h=A=>{var N;return Ie(((N=s.get(A))==null?void 0:N.visible)??!0,u.papel)},E={...a,participantes:a.participantes.filter(A=>h(A.tokenId))},f=Ua(a,v),M=f?s.get(f):void 0,r=f?h(f):!1,S=!!f&&X(U(M),u),y=a.fase==="combate"?`Rodada ${a.rodada} · <strong>${a.detentor?Q(a.detentor):"—"}</strong>`:a.fase==="encerrado"?`Encerrado (rodada ${a.rodada})`:"Preparando",T=(A,N,F,G,_="")=>`<button class="controle ${_}" id="${A}" ${F?"":"disabled"}
       title="${$(G)}" aria-label="${$(G)}">${N}</button>`,e=`
    <div class="controles">
      ${a.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(A=>`
            <button class="segmento ${va===A?"ativo":""}"
              data-detentor="${A}" ${d?"":"disabled"}
              title="${Q(A)} abrem com a iniciativa">${Q(A)}</button>`).join("")}
        </span>
        ${T("iniciar","▶ Iniciar",d&&a.participantes.length>0,d?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal iniciar")}
      `:""}
      ${T("preparar","⚙ Preparar",d,a.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos","preparar")}
      ${T("reiniciar","↺",d&&a.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${T("encerrar","■",d&&a.fase!=="encerrado","Encerrar: sair de combate e remover as luzes, sem apagar recursos","icone")}
      ${T("voltar-turno","↩",d&&a.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
    </div>
    ${a.fase==="combate"?`
    <div class="acoes-turno">
      ${T("passar-iniciativa","Passar iniciativa",S,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${T("perder-iniciativa","Perder iniciativa",S,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${f?`Agindo: <strong>${r?$((M==null?void 0:M.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com luz."}</p>`:""}`,i=A=>{const{podemAgir:N,total:F}=Me(E,A),G=a.fase==="combate"&&a.detentor===A,_=E.participantes.filter(n=>n.grupo===A).map(n=>{const p=s.get(n.tokenId),P=(p==null?void 0:p.name)||"Token removido",x=Le(a,n.tokenId),I=X(U(p),u),O=we(A),Y=Te(A,u.papel)?qa(p):null,na=!!Y&&oe(Y,u),Pe=p&&!p.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${x} ${I?"":"sem-acoes"} ${b.has(n.tokenId)?"selecionado":""}"
             data-token="${n.tokenId}" title="${$(P)} — ${Ya[x]}">
          ${ve(p,P)}
          <span class="nome-bloco"><span class="nome">${$(P)} ${Pe}</span>
            <span class="estado">${Ya[x]}</span></span>
          ${I?`<button class="mini" data-mover="${n.tokenId}:${O}"
              title="Mover para ${Q(O)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${n.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${Y?We(n.tokenId,Y,na):""}
        </div>`}).join("");return`
    <section class="grupo ${G?"detem":""}">
      <h2>${Q(A)} <span class="contador">${N}/${F}</span>
        ${G?'<span class="selo">iniciativa</span>':""}</h2>
      ${_||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},c=a.participantes.filter(A=>!h(A.tokenId)).map(A=>{var N;return(N=s.get(A.tokenId))==null?void 0:N.name}).filter(A=>!!A),g=ke(a,L.room.id).filter(A=>!c.some(N=>A.includes(N))),j=`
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
        <p class="vazio grande">${d?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${i("aliados")}
      ${i("ameacas")}
      <details class="opcoes" ${Aa?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <details class="log-interno" ${ka?"open":""}>
          <summary>📜 Log da rodada ${a.rodada}</summary>
          <ul class="log-lista">
            ${g.length?g.map(A=>`<li>${$(A)}</li>`).join(""):'<li class="log-vazio">Nada nesta rodada ainda.</li>'}
          </ul>
        </details>
        <p>Recursos no token: selecionar abre PV acima, PM abaixo e PA/PAr à
        direita — clique no número, digite <strong>-3</strong> e Enter. Dono do
        token é quem detém a ficha. Ao passar/perder o turno, o fôlego de
        combate recupera PA/PAr cheios de quem agiu.</p>
        ${d?`
        <div class="opcoes-botoes">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>`:"<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>"}
      </details>
    </main>
  </div>`;if(j!==ba){ba=j,Z("iniciativa").innerHTML=j;const A=document.querySelector(".lista-combate");A&&(A.scrollTop=o),ea();const N=async(n,p)=>{n&&await Za(n),R=n?"":p,q()},F=async(n,p)=>N(await _a(n),p);D.querySelectorAll("[data-detentor]").forEach(n=>n.addEventListener("click",()=>{va=n.dataset.detentor,q()})),(Ta=document.getElementById("iniciar"))==null||Ta.addEventListener("click",()=>F(n=>_e(n,va),"Não dá para iniciar: o grupo escolhido está vazio.")),(Na=document.getElementById("preparar"))==null||Na.addEventListener("click",async()=>{const n=await xe().catch(()=>null);if(n){const p=n.participantes.filter(P=>P.grupo==="aliados").length;R=`Preparado: ${p} Aliado(s), ${n.participantes.length-p} Ameaça(s), todos com recursos.`,q()}else R="Nada para preparar (sem tokens Character novos na cena).",q()}),(Ra=document.getElementById("reiniciar"))==null||Ra.addEventListener("click",()=>F(Ye,"Nada para reiniciar.")),(wa=document.getElementById("encerrar"))==null||wa.addEventListener("click",()=>F(Je,"Combate já encerrado.")),(ja=document.getElementById("voltar-turno"))==null||ja.addEventListener("click",async()=>N(await Se(),"Nada para voltar.")),(Oa=document.getElementById("fechar"))==null||Oa.addEventListener("click",async()=>{await L.broadcast.sendMessage(ee,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const G=n=>async()=>{const p=await ua(),P=Ua(p,await L.player.getSelection().catch(()=>{}));if(!P){R="Selecione um token com luz primeiro.",q();return}const x=(await aa()).get(P);if(!X(U(x),await J())){R="Só o dono do token ou o mestre conclui este turno.",q();return}N(await Ne(P,n,(x==null?void 0:x.name)||"Token"),"Este turno já foi concluído.")};(Da=document.getElementById("passar-iniciativa"))==null||Da.addEventListener("click",G("passar")),(za=document.getElementById("perder-iniciativa"))==null||za.addEventListener("click",G("perder")),D.querySelectorAll("[data-mover]").forEach(n=>n.addEventListener("click",async p=>{p.stopPropagation();const[P,x]=n.dataset.mover.split(":"),I=(await aa()).get(P);if(!X(U(I),await J())){R="Só o dono do token ou o mestre move este token.",q();return}F(O=>Xe(O,P,x),"Token já está nesse grupo.")})),D.querySelectorAll("[data-remover]").forEach(n=>n.addEventListener("click",async p=>{p.stopPropagation();const P=n.dataset.remover,x=(await aa()).get(P);if(!X(U(x),await J())){R="Só o dono do token ou o mestre remove este token.",q();return}F(I=>Qe(I,[P]),"Token já saiu da iniciativa.")})),D.querySelectorAll(".linha-participante").forEach(n=>n.addEventListener("click",async()=>{const p=n.dataset.token;await L.player.select([p],!0).catch(()=>{});const P=await ua(),x=ce(P,p),I=(await aa()).get(p);x&&x.grupo===P.detentor&&!x.agiu&&X(U(I),await J())&&await _a(O=>Ke(O,p)),q()})),(Va=document.getElementById("alternar-lista"))==null||Va.addEventListener("click",()=>{w=!w;const n=document.querySelector(".lista-combate"),p=document.getElementById("alternar-lista"),P=document.querySelector(".painel");if(n&&(n.hidden=w),P==null||P.classList.toggle("lista-colapsada",w),p){p.setAttribute("aria-expanded",String(!w)),p.title=w?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo";const x=p.querySelector(".divisor-seta");x&&(x.textContent=w?"▸":"▾")}ba="",ia=0,ea()}),(Ba=document.querySelector(".log-interno"))==null||Ba.addEventListener("toggle",n=>{ka=n.target.open,ea()});const _=async(n,p)=>{R=await le(n,p,await J()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",q()};D.querySelectorAll(".recursos-linha").forEach(n=>n.addEventListener("click",p=>p.stopPropagation())),D.querySelectorAll("[data-recurso-passo]").forEach(n=>n.addEventListener("click",p=>{p.stopPropagation();const[P,x,I]=n.dataset.recursoPasso.split(":");_(P,O=>ne(O,x,Number(I)))})),D.querySelectorAll("[data-recurso-pip]").forEach(n=>n.addEventListener("click",p=>{p.stopPropagation();const[P,x,I]=n.dataset.recursoPip.split(":");_(P,O=>re(O,x,Number(I)))})),D.querySelectorAll("[data-recurso-valor]").forEach(n=>{let p=!1;const P=()=>{ta=!0,document.activeElement!==n&&n.focus({preventScroll:!0}),n.select()};n.addEventListener("pointerdown",I=>{n.disabled||(I.preventDefault(),I.stopPropagation(),P())}),n.addEventListener("click",I=>{I.stopPropagation(),n.disabled||P()}),n.addEventListener("focus",()=>{ta=!0,n.select()});const x=async()=>{if(p)return;const[I,O]=n.dataset.recursoValor.split(":");p=!0,ta=!1;const Y=n.value;n.blur(),await _(I,na=>se(na,O,Y)??na)};n.addEventListener("keydown",I=>{I.key==="Enter"&&(I.preventDefault(),x()),I.key==="Escape"&&(p=!0,ta=!1,n.blur(),q())}),n.addEventListener("blur",()=>{p||x()})}),(Fa=document.querySelector(".opcoes"))==null||Fa.addEventListener("toggle",n=>{Aa=n.target.open,ea()}),(Ha=document.getElementById("ativar"))==null||Ha.addEventListener("click",async()=>{const n=await L.player.getSelection();if(!(n!=null&&n.length)){R="Selecione um token primeiro.",q();return}await L.scene.items.updateItems(n,p=>{for(const P of p)P.layer==="CHARACTER"&&!P.metadata[da]&&(P.metadata[da]={...te})}),R="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",q()}),(Ga=document.getElementById("remover-recursos"))==null||Ga.addEventListener("click",async()=>{const n=await L.player.getSelection();if(!(n!=null&&n.length)){R="Selecione um token primeiro.",q();return}await L.scene.items.updateItems(n,p=>{for(const P of p)delete P.metadata[da]}),R="Recursos removidos do token.",q()})}H==="ficha"&&nt(s,u,v,l),H==="bastidores"&&ge(s,u,a,l),ea()}let Pa=0,Ea=null;async function q(){var t,o;if(!(Ee(ta,(t=document.activeElement)==null?void 0:t.tagName)&&((o=document.activeElement)!=null&&o.classList.contains("mini-valor"))))try{await Promise.race([ct(),new Promise((a,s)=>setTimeout(()=>s(new Error("leitura demorou")),3e3))]),Pa=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),Pa<10&&Ea===null&&(Pa+=1,Ea=setTimeout(()=>{Ea=null,q()},600))}}L.onReady(()=>{L.scene.onMetadataChange(()=>{q()});let t="";L.scene.items.onChange(o=>{const a=ye(o,Ae);a!==t&&(t=a,q())}),L.player.onChange(()=>{q()}),L.party.onChange(()=>{q()}),L.scene.onReadyChange(o=>{o&&q()}),q()});
