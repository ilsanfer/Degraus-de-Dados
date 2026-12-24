import{O as p,i as Re,C as qe,y as Me,b as Ae,c as O,H as De,z as Te,G as xe,g as ze,J as Be,K as Oe}from"./reconciliacao-DfBtNqw7.js";/* empty css               */import{l as j,v as q,q as L,i as he,p as S,d as C,a as M,w as je,x as Ve,y as Ne,g as He,e as be,r as Ge,t as Ue,z as Fe,A as _e,B as Ye,C as Je,D as Ke,R as ye,c as Qe,F as We,G as Xe,H as Ze,I as ea,J as aa,K as ta,f as oa,s as sa}from"./combate-BCKNVK1F.js";const b=document.getElementById("app");document.body.classList.add("painel-iniciativa");function na(){b.innerHTML=`
  <div class="painel">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados</span>
      <span class="estado-combate">Carregando…</span></span></div>
    </header>
    <main class="lista-combate"><p class="vazio grande">Lendo a cena…</p></main>
  </div>`}na();let V="aliados",_=0;function N(){requestAnimationFrame(()=>{const n=document.querySelector(".painel"),o=document.querySelector(".lista-combate");if(!n||!o)return;const t=n.style.height,u=o.style.flex,$=o.style.overflowY;n.style.height="auto",o.style.flex="0 0 auto",o.style.overflowY="visible";const y=Math.ceil(n.offsetHeight)+12;n.style.height=t,o.style.flex=u,o.style.overflowY=$;const l=K;!l&&Math.abs(y-_)<=2||(K=!1,_=y,p.broadcast.sendMessage(Ae,{tipo:"painel-altura",altura:y,forcarReabrir:l,colapsado:w,opcoes:Y,log:J},{destination:"LOCAL"}).catch(()=>{}))})}let m="",ke=0;const Q=new URLSearchParams(location.search);let Y=Q.get("opcoes")==="1",w=Q.get("colapsado")==="1",J=Q.get("log")==="1",K=!1,D=!1,H=-1,G=null;async function Ee(n){if(!Ge(n.revisao,H))return;H=Math.max(H,n.revisao);const o=Ue(n);o!==G&&(G=o,await p.action.setBadgeText(o).catch(()=>{G=null}))}function E(n){return n.replace(/[&<>\"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o])}function ra(n,o){var u;const t=n&&n.type==="IMAGE"?(u=n.image)==null?void 0:u.url:void 0;return t?`<img class="retrato" src="${E(t)}" alt="" />`:`<span class="retrato retrato-letra">${E(o.slice(0,1).toUpperCase())}</span>`}function ia(n,o,t){const u=t?"":"disabled",$=(l,f,g,v)=>`
    <span class="mini-recurso" title="${v} ${f}/${g}">
      <span class="mini-rotulo">${v}</span>
      <button class="mini-passo" data-recurso-passo="${n}:${l}:-1" ${u}
        aria-label="tirar 1 de ${v}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${l}"
        style="width:${Math.round(ze(f,g)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${n}:${l}"
          value="${f}/${g}" ${u} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${v} ${f} de ${g}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${n}:${l}:1" ${u}
        aria-label="somar 1 de ${v}">+</button>
    </span>`,y=(l,f,g,v)=>`<span class="mini-pips" title="${v} ${f}/${g}">
      <span class="mini-rotulo">${v}</span>${Array.from({length:Math.min(g,6)},(A,k)=>`<button class="mini-pip ${l} ${k<f?"aceso":""}"
          data-recurso-pip="${n}:${l}:${k}" ${u}
          aria-label="${v} ${k+1} de ${g}${k<f?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${$("pv",o.pv,o.pvMax,"PV")}${$("pm",o.pm,o.pmMax,"PM")}
    <span class="linha-pips">${y("pa",o.pa,o.paMax,"PA")}${y("par",o.par,o.parMax,"PAr")}</span>
  </span>`}async function ca(){var te,oe,se,ne,re,ie,ce,le,de,pe,ue,me,ve,ge;const n=++ke,o=((te=document.querySelector(".lista-combate"))==null?void 0:te.scrollTop)??0,[t,u,$,y]=await Promise.all([j(),q(),L(),p.player.getSelection()]);if(n!==ke)return;Ee(t);const l=$.papel==="GM",f=new Set(y??[]),g=e=>{var a;return Fe(((a=u.get(e))==null?void 0:a.visible)??!0,$.papel)},v={...t,participantes:t.participantes.filter(e=>g(e.tokenId))},A=he(t,y),k=A?u.get(A):void 0,Pe=A?g(A):!1,W=!!A&&S(C(k),$),we=t.fase==="combate"?`Rodada ${t.rodada} · <strong>${t.detentor?M(t.detentor):"—"}</strong>`:t.fase==="encerrado"?`Encerrado (rodada ${t.rodada})`:"Preparando",P=(e,a,s,r,i="")=>`<button class="controle ${i}" id="${e}" ${s?"":"disabled"}
       title="${E(r)}" aria-label="${E(r)}">${a}</button>`,Ie=`
    <div class="controles">
      ${t.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(e=>`
            <button class="segmento ${V===e?"ativo":""}"
              data-detentor="${e}" ${l?"":"disabled"}
              title="${M(e)} abrem com a iniciativa">${M(e)}</button>`).join("")}
        </span>
        ${P("iniciar","▶ Iniciar",l&&t.participantes.length>0,l?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal iniciar")}
      `:""}
      ${P("preparar","⚙ Preparar",l,t.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos","preparar")}
      ${P("reiniciar","↺",l&&t.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${P("encerrar","■",l&&t.fase!=="encerrado","Encerrar: sair de combate e remover as luzes, sem apagar recursos","icone")}
      ${P("voltar-turno","↩",l&&t.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
    </div>
    ${t.fase==="combate"?`
    <div class="acoes-turno">
      ${P("passar-iniciativa","Passar iniciativa",W,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${P("perder-iniciativa","Perder iniciativa",W,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${A?`Agindo: <strong>${Pe?E((k==null?void 0:k.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com luz."}</p>`:""}`,X=e=>{const{podemAgir:a,total:s}=_e(v,e),r=t.fase==="combate"&&t.detentor===e,i=v.participantes.filter(d=>d.grupo===e).map(d=>{const h=u.get(d.tokenId),I=(h==null?void 0:h.name)||"Token removido",B=Ye(t,d.tokenId),$e=S(C(h),$),fe=Xe(e),T=Je(e,$.papel)?Ke(h):null,Se=!!T&&Te(T,$),Ce=h&&!h.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${B} ${$e?"":"sem-acoes"} ${f.has(d.tokenId)?"selecionado":""}"
             data-token="${d.tokenId}" title="${E(I)} — ${ye[B]}">
          ${ra(h,I)}
          <span class="nome-bloco"><span class="nome">${E(I)} ${Ce}</span>
            <span class="estado">${ye[B]}</span></span>
          ${$e?`<button class="mini" data-mover="${d.tokenId}:${fe}"
              title="Mover para ${M(fe)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${d.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${T?ia(d.tokenId,T,Se):""}
        </div>`}).join("");return`
    <section class="grupo ${r?"detem":""}">
      <h2>${M(e)} <span class="contador">${a}/${s}</span>
        ${r?'<span class="selo">iniciativa</span>':""}</h2>
      ${i||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},Le=t.participantes.filter(e=>!g(e.tokenId)).map(e=>{var a;return(a=u.get(e.tokenId))==null?void 0:a.name}).filter(e=>!!e),Z=je(t,p.room.id).filter(e=>!Le.some(a=>e.includes(a)));b.innerHTML=`
  <div class="painel">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados</span><span class="estado-combate">${we}</span></span><button class="controle icone fechar" id="fechar" title="Fechar o painel" aria-label="Fechar o painel">✕</button></div>
      ${Ie}
      ${m?`<div class="mensagem">${E(m)}</div>`:""}
    </header>
    <button class="divisor-lista" id="alternar-lista" aria-expanded="${!w}"
      title="${w?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo"}">
      <span class="divisor-linha"></span><span class="divisor-seta">${w?"▸":"▾"}</span><span class="divisor-linha"></span>
    </button>
    <main class="lista-combate" ${w?"hidden":""}>
      ${v.participantes.length===0?`
        <p class="vazio grande">${l?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${X("aliados")}
      ${X("ameacas")}
      <details class="opcoes" ${Y?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <details class="log-interno" ${J?"open":""}>
          <summary>📜 Log da rodada ${t.rodada}</summary>
          <ul class="log-lista">
            ${Z.length?Z.map(e=>`<li>${E(e)}</li>`).join(""):'<li class="log-vazio">Nada nesta rodada ainda.</li>'}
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
  </div>`;const ee=document.querySelector(".lista-combate");ee&&(ee.scrollTop=o),N();const x=async(e,a)=>{e&&await Ee(e),m=e?"":a,c()},R=async(e,a)=>x(await be(e),a);b.querySelectorAll("[data-detentor]").forEach(e=>e.addEventListener("click",()=>{V=e.dataset.detentor,c()})),(oe=document.getElementById("iniciar"))==null||oe.addEventListener("click",()=>R(e=>Ze(e,V),"Não dá para iniciar: o grupo escolhido está vazio.")),(se=document.getElementById("preparar"))==null||se.addEventListener("click",async()=>{const e=await Ve().catch(()=>null);if(e){const a=e.participantes.filter(s=>s.grupo==="aliados").length;m=`Preparado: ${a} Aliado(s), ${e.participantes.length-a} Ameaça(s), todos com recursos.`,c()}else m="Nada para preparar (sem tokens Character novos na cena).",c()}),(ne=document.getElementById("reiniciar"))==null||ne.addEventListener("click",()=>R(ea,"Nada para reiniciar.")),(re=document.getElementById("encerrar"))==null||re.addEventListener("click",()=>R(aa,"Combate já encerrado.")),(ie=document.getElementById("voltar-turno"))==null||ie.addEventListener("click",async()=>x(await Ne(),"Nada para voltar.")),(ce=document.getElementById("fechar"))==null||ce.addEventListener("click",async()=>{await p.broadcast.sendMessage(Ae,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const ae=e=>async()=>{const a=await j(),s=he(a,await p.player.getSelection().catch(()=>{}));if(!s){m="Selecione um token com luz primeiro.",c();return}const r=(await q()).get(s);if(!S(C(r),await L())){m="Só o dono do token ou o mestre conclui este turno.",c();return}x(await Qe(s,e,(r==null?void 0:r.name)||"Token"),"Este turno já foi concluído.")};(le=document.getElementById("passar-iniciativa"))==null||le.addEventListener("click",ae("passar")),(de=document.getElementById("perder-iniciativa"))==null||de.addEventListener("click",ae("perder")),b.querySelectorAll("[data-mover]").forEach(e=>e.addEventListener("click",async a=>{a.stopPropagation();const[s,r]=e.dataset.mover.split(":"),i=(await q()).get(s);if(!S(C(i),await L())){m="Só o dono do token ou o mestre move este token.",c();return}R(d=>ta(d,s,r),"Token já está nesse grupo.")})),b.querySelectorAll("[data-remover]").forEach(e=>e.addEventListener("click",async a=>{a.stopPropagation();const s=e.dataset.remover,r=(await q()).get(s);if(!S(C(r),await L())){m="Só o dono do token ou o mestre remove este token.",c();return}R(i=>oa(i,[s]),"Token já saiu da iniciativa.")})),b.querySelectorAll(".linha-participante").forEach(e=>e.addEventListener("click",async()=>{const a=e.dataset.token;await p.player.select([a],!0).catch(()=>{});const s=await j(),r=He(s,a),i=(await q()).get(a);r&&r.grupo===s.detentor&&!r.agiu&&S(C(i),await L())&&await be(d=>sa(d,a)),c()})),(pe=document.getElementById("alternar-lista"))==null||pe.addEventListener("click",()=>{w=!w,K=!0,_=0,c()}),(ue=document.querySelector(".log-interno"))==null||ue.addEventListener("toggle",e=>{J=e.target.open,N()});const z=async(e,a)=>{m=await We(e,a,await L()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",c()};b.querySelectorAll(".recursos-linha").forEach(e=>e.addEventListener("click",a=>a.stopPropagation())),b.querySelectorAll("[data-recurso-passo]").forEach(e=>e.addEventListener("click",a=>{a.stopPropagation();const[s,r,i]=e.dataset.recursoPasso.split(":");z(s,d=>Be(d,r,Number(i)))})),b.querySelectorAll("[data-recurso-pip]").forEach(e=>e.addEventListener("click",a=>{a.stopPropagation();const[s,r,i]=e.dataset.recursoPip.split(":");z(s,d=>Oe(d,r,Number(i)))})),b.querySelectorAll("[data-recurso-valor]").forEach(e=>{let a=!1;const s=()=>{D=!0,document.activeElement!==e&&e.focus({preventScroll:!0}),e.select()};e.addEventListener("pointerdown",i=>{e.disabled||(i.preventDefault(),i.stopPropagation(),s())}),e.addEventListener("click",i=>{i.stopPropagation(),e.disabled||s()}),e.addEventListener("focus",()=>{D=!0,e.select()});const r=async()=>{if(a)return;const[i,d]=e.dataset.recursoValor.split(":");a=!0,D=!1;const h=e.value;e.blur(),await z(i,I=>xe(I,d,h)??I)};e.addEventListener("keydown",i=>{i.key==="Enter"&&(i.preventDefault(),r()),i.key==="Escape"&&(a=!0,D=!1,e.blur(),c())}),e.addEventListener("blur",()=>{a||r()})}),(me=document.querySelector(".opcoes"))==null||me.addEventListener("toggle",e=>{Y=e.target.open,N()}),(ve=document.getElementById("ativar"))==null||ve.addEventListener("click",async()=>{const e=await p.player.getSelection();if(!(e!=null&&e.length)){m="Selecione um token primeiro.",c();return}await p.scene.items.updateItems(e,a=>{for(const s of a)s.layer==="CHARACTER"&&!s.metadata[O]&&(s.metadata[O]={...De})}),m="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",c()}),(ge=document.getElementById("remover-recursos"))==null||ge.addEventListener("click",async()=>{const e=await p.player.getSelection();if(!(e!=null&&e.length)){m="Selecione um token primeiro.",c();return}await p.scene.items.updateItems(e,a=>{for(const s of a)delete s.metadata[O]}),m="Recursos removidos do token.",c()})}let U=0,F=null;async function c(){var n,o;if(!(Me(D,(n=document.activeElement)==null?void 0:n.tagName)&&((o=document.activeElement)!=null&&o.classList.contains("mini-valor"))))try{await Promise.race([ca(),new Promise((t,u)=>setTimeout(()=>u(new Error("leitura demorou")),3e3))]),U=0}catch(t){console.error("Degraus: painel não desenhou, tentará de novo",t),U<10&&F===null&&(U+=1,F=setTimeout(()=>{F=null,c()},600))}}p.onReady(()=>{p.scene.onMetadataChange(()=>{c()});let n="";p.scene.items.onChange(o=>{const t=Re(o,qe);t!==n&&(n=t,c())}),p.player.onChange(()=>{c()}),p.party.onChange(()=>{c()}),p.scene.onReadyChange(o=>{o&&c()}),c()});
