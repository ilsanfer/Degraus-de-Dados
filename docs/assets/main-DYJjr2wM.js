import{O as u,w as Se,a as ye,b as x,F as Ce,x as qe,B as Re,g as Me,G as De,H as Te}from"./recursos-DQUZdHx0.js";/* empty css               */import{l as O,u as R,q as L,i as ue,p as I,d as S,a as M,v as Be,w as ze,x as je,g as xe,e as me,r as Oe,t as Ve,y as Ne,z as Ge,A as He,B as Fe,C as Ue,R as ve,c as _e,D as Ye,E as Qe,F as Je,G as Ke,H as We,I as Xe,f as Ze,s as ea}from"./combate-BqGx_e6H.js";const b=document.getElementById("app");document.body.classList.add("painel-iniciativa");function aa(){b.innerHTML=`
  <div class="painel">
    <header class="topo">
      <div class="titulo"><span class="nome-plugin">Degraus de Dados</span>
      <span class="estado-combate">Carregando…</span></div>
    </header>
    <main class="lista-combate"><p class="vazio grande">Lendo a cena…</p></main>
  </div>`}aa();let V="aliados",ge=0;function N(){requestAnimationFrame(()=>{const n=document.querySelector(".painel"),s=document.querySelector(".lista-combate");if(!n||!s)return;const t=n.style.height,p=s.style.flex,$=s.style.overflowY;n.style.height="auto",s.style.flex="0 0 auto",s.style.overflowY="visible";const y=Math.ceil(n.offsetHeight)+2;n.style.height=t,s.style.flex=p,s.style.overflowY=$,!(Math.abs(y-ge)<=2)&&(ge=y,u.broadcast.sendMessage(ye,{tipo:"painel-altura",altura:y},{destination:"LOCAL"}).catch(()=>{}))})}let m="",$e=0,fe=!1,C=!1,he=!1,D=!1,G=-1,H=null;async function be(n){if(!Oe(n.revisao,G))return;G=Math.max(G,n.revisao);const s=Ve(n);s!==H&&(H=s,await u.action.setBadgeText(s).catch(()=>{H=null}))}function E(n){return n.replace(/[&<>\"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s])}function ta(n,s){var p;const t=n&&n.type==="IMAGE"?(p=n.image)==null?void 0:p.url:void 0;return t?`<img class="retrato" src="${E(t)}" alt="" />`:`<span class="retrato retrato-letra">${E(s.slice(0,1).toUpperCase())}</span>`}function oa(n,s,t){const p=t?"":"disabled",$=(d,f,v,g)=>`
    <span class="mini-recurso" title="${g} ${f}/${v}">
      <button class="mini-passo" data-recurso-passo="${n}:${d}:-1" ${p}
        aria-label="tirar 1 de ${g}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${d}"
        style="width:${Math.round(Me(f,v)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${n}:${d}"
          value="${f}/${v}" ${p} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${g} ${f} de ${v}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${n}:${d}:1" ${p}
        aria-label="somar 1 de ${g}">+</button>
    </span>`,y=(d,f,v,g)=>`<span class="mini-pips" title="${g} ${f}/${v}">
      <span class="mini-rotulo">${g}</span>${Array.from({length:Math.min(v,6)},(P,k)=>`<button class="mini-pip ${d} ${k<f?"aceso":""}"
          data-recurso-pip="${n}:${d}:${k}" ${p}
          aria-label="${g} ${k+1} de ${v}${k<f?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${$("pv",s.pv,s.pvMax,"PV")}${$("pm",s.pm,s.pmMax,"PM")}
    ${y("pa",s.pa,s.paMax,"PA")}${y("par",s.par,s.parMax,"PAr")}
  </span>`}async function sa(){var W,X,Z,ee,ae,te,oe,se,ne,re,ie,ce,le,de;const n=++$e,s=((W=document.querySelector(".lista-combate"))==null?void 0:W.scrollTop)??0,[t,p,$,y]=await Promise.all([O(),R(),L(),u.player.getSelection()]);if(n!==$e)return;be(t);const d=$.papel==="GM",f=new Set(y??[]),v=e=>{var a;return Ne(((a=p.get(e))==null?void 0:a.visible)??!0,$.papel)},g={...t,participantes:t.participantes.filter(e=>v(e.tokenId))},P=ue(t,y),k=P?p.get(P):void 0,ke=P?v(P):!1,_=!!P&&I(S(k),$),Ee=t.fase==="combate"?`Rodada ${t.rodada} · <strong>${t.detentor?M(t.detentor):"—"}</strong>`:t.fase==="encerrado"?`Encerrado (rodada ${t.rodada})`:"Preparando",A=(e,a,o,r,i="")=>`<button class="controle ${i}" id="${e}" ${o?"":"disabled"}
       title="${E(r)}" aria-label="${E(r)}">${a}</button>`,Ae=`
    <div class="controles">
      ${t.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(e=>`
            <button class="segmento ${V===e?"ativo":""}"
              data-detentor="${e}" ${d?"":"disabled"}
              title="${M(e)} abrem com a iniciativa">${M(e)}</button>`).join("")}
        </span>
        ${A("iniciar","▶",d&&t.participantes.length>0,d?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal icone")}
      `:""}
      ${A("preparar","⚙ Preparar",d,t.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos")}
      ${A("reiniciar","↺",d&&t.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${A("encerrar","■",d&&t.fase!=="encerrado","Encerrar: sair de combate e remover as luzes, sem apagar recursos","icone")}
      ${A("voltar-turno","↩",d&&t.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
      ${A("fechar","✕",!0,"Fechar o painel","icone")}
    </div>
    ${t.fase==="combate"?`
    <div class="acoes-turno">
      ${A("passar-iniciativa","Passar iniciativa",_,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${A("perder-iniciativa","Perder iniciativa",_,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${P?`Agindo: <strong>${ke?E((k==null?void 0:k.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com luz."}</p>`:""}`,Y=e=>{const{podemAgir:a,total:o}=Ge(g,e),r=t.fase==="combate"&&t.detentor===e,i=g.participantes.filter(l=>l.grupo===e).map(l=>{const h=p.get(l.tokenId),w=(h==null?void 0:h.name)||"Token removido",j=He(t,l.tokenId),we=I(S(h),$),pe=Qe(e),T=Fe(e,$.papel)?Ue(h):null,Le=!!T&&qe(T,$),Ie=h&&!h.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${j} ${f.has(l.tokenId)?"selecionado":""}"
             data-token="${l.tokenId}" title="${E(w)} — ${ve[j]}">
          ${ta(h,w)}
          <span class="nome-bloco"><span class="nome">${E(w)} ${Ie}</span></span>
          <span class="estado">${ve[j]}</span>
          ${we?`<button class="mini" data-mover="${l.tokenId}:${pe}"
              title="Mover para ${M(pe)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${l.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${T?oa(l.tokenId,T,Le):""}
        </div>`}).join("");return`
    <section class="grupo ${r?"detem":""}">
      <h2>${M(e)} <span class="contador">${a}/${o}</span>
        ${r?'<span class="selo">iniciativa</span>':""}</h2>
      ${i||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},Pe=t.participantes.filter(e=>!v(e.tokenId)).map(e=>{var a;return(a=p.get(e.tokenId))==null?void 0:a.name}).filter(e=>!!e),Q=Be(t).filter(e=>!Pe.some(a=>e.includes(a)));b.innerHTML=`
  <div class="painel">
    <header class="topo">
      <div class="titulo"><span class="nome-plugin">Degraus de Dados</span><span class="estado-combate">${Ee}</span></div>
      ${Ae}
      ${m?`<div class="mensagem">${E(m)}</div>`:""}
    </header>
    <button class="divisor-lista" id="alternar-lista" aria-expanded="${!C}"
      title="${C?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo"}">
      <span class="divisor-linha"></span><span class="divisor-seta">${C?"▸":"▾"}</span><span class="divisor-linha"></span>
    </button>
    <main class="lista-combate" ${C?"hidden":""}>
      ${g.participantes.length===0?`
        <p class="vazio grande">${d?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${Y("aliados")}
      ${Y("ameacas")}
      <details class="opcoes" ${fe?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <details class="log-interno" ${he?"open":""}>
          <summary>📜 Log da rodada ${t.rodada}</summary>
          <ul class="log-lista">
            ${Q.length?Q.map(e=>`<li>${E(e)}</li>`).join(""):'<li class="log-vazio">Nada nesta rodada ainda.</li>'}
          </ul>
        </details>
        <p>Recursos no token: selecionar abre PV acima, PM abaixo e PA/PAr à
        direita — clique no número, digite <strong>-3</strong> e Enter. Dono do
        token é quem detém a ficha. Ao passar/perder o turno, o fôlego de
        combate recupera PA/PAr cheios de quem agiu.</p>
        ${d?`
        <div class="linha">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>`:"<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>"}
      </details>
    </main>
  </div>`;const J=document.querySelector(".lista-combate");J&&(J.scrollTop=s),N();const B=async(e,a)=>{e&&await be(e),m=e?"":a,c()},q=async(e,a)=>B(await me(e),a);b.querySelectorAll("[data-detentor]").forEach(e=>e.addEventListener("click",()=>{V=e.dataset.detentor,c()})),(X=document.getElementById("iniciar"))==null||X.addEventListener("click",()=>q(e=>Je(e,V),"Não dá para iniciar: o grupo escolhido está vazio.")),(Z=document.getElementById("preparar"))==null||Z.addEventListener("click",async()=>{const e=await ze().catch(()=>null);if(e){const a=e.participantes.filter(o=>o.grupo==="aliados").length;m=`Preparado: ${a} Aliado(s), ${e.participantes.length-a} Ameaça(s), todos com recursos.`,c()}else m="Nada para preparar (sem tokens Character novos na cena).",c()}),(ee=document.getElementById("reiniciar"))==null||ee.addEventListener("click",()=>q(Ke,"Nada para reiniciar.")),(ae=document.getElementById("encerrar"))==null||ae.addEventListener("click",()=>q(We,"Combate já encerrado.")),(te=document.getElementById("voltar-turno"))==null||te.addEventListener("click",async()=>B(await je(),"Nada para voltar.")),(oe=document.getElementById("fechar"))==null||oe.addEventListener("click",async()=>{await u.broadcast.sendMessage(ye,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const K=e=>async()=>{const a=await O(),o=ue(a,await u.player.getSelection().catch(()=>{}));if(!o){m="Selecione um token com luz primeiro.",c();return}const r=(await R()).get(o);if(!I(S(r),await L())){m="Só o dono do token ou o mestre conclui este turno.",c();return}B(await _e(o,e,(r==null?void 0:r.name)||"Token"),"Este turno já foi concluído.")};(se=document.getElementById("passar-iniciativa"))==null||se.addEventListener("click",K("passar")),(ne=document.getElementById("perder-iniciativa"))==null||ne.addEventListener("click",K("perder")),b.querySelectorAll("[data-mover]").forEach(e=>e.addEventListener("click",async a=>{a.stopPropagation();const[o,r]=e.dataset.mover.split(":"),i=(await R()).get(o);if(!I(S(i),await L())){m="Só o dono do token ou o mestre move este token.",c();return}q(l=>Xe(l,o,r),"Token já está nesse grupo.")})),b.querySelectorAll("[data-remover]").forEach(e=>e.addEventListener("click",async a=>{a.stopPropagation();const o=e.dataset.remover,r=(await R()).get(o);if(!I(S(r),await L())){m="Só o dono do token ou o mestre remove este token.",c();return}q(i=>Ze(i,[o]),"Token já saiu da iniciativa.")})),b.querySelectorAll(".linha-participante").forEach(e=>e.addEventListener("click",async()=>{const a=e.dataset.token;await u.player.select([a],!0).catch(()=>{});const o=await O(),r=xe(o,a),i=(await R()).get(a);r&&r.grupo===o.detentor&&!r.agiu&&I(S(i),await L())&&await me(l=>ea(l,a)),c()})),(re=document.getElementById("alternar-lista"))==null||re.addEventListener("click",()=>{C=!C,c()}),(ie=document.querySelector(".log-interno"))==null||ie.addEventListener("toggle",e=>{he=e.target.open,N()});const z=async(e,a)=>{m=await Ye(e,a,await L()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",c()};b.querySelectorAll(".recursos-linha").forEach(e=>e.addEventListener("click",a=>a.stopPropagation())),b.querySelectorAll("[data-recurso-passo]").forEach(e=>e.addEventListener("click",a=>{a.stopPropagation();const[o,r,i]=e.dataset.recursoPasso.split(":");z(o,l=>De(l,r,Number(i)))})),b.querySelectorAll("[data-recurso-pip]").forEach(e=>e.addEventListener("click",a=>{a.stopPropagation();const[o,r,i]=e.dataset.recursoPip.split(":");z(o,l=>Te(l,r,Number(i)))})),b.querySelectorAll("[data-recurso-valor]").forEach(e=>{let a=!1;const o=()=>{D=!0,document.activeElement!==e&&e.focus({preventScroll:!0}),e.select()};e.addEventListener("pointerdown",i=>{e.disabled||(i.preventDefault(),i.stopPropagation(),o())}),e.addEventListener("click",i=>{i.stopPropagation(),e.disabled||o()}),e.addEventListener("focus",()=>{D=!0,e.select()});const r=async()=>{if(a)return;const[i,l]=e.dataset.recursoValor.split(":");a=!0,D=!1;const h=e.value;e.blur(),await z(i,w=>Re(w,l,h)??w)};e.addEventListener("keydown",i=>{i.key==="Enter"&&(i.preventDefault(),r()),i.key==="Escape"&&(a=!0,D=!1,e.blur(),c())}),e.addEventListener("blur",()=>{a||r()})}),(ce=document.querySelector(".opcoes"))==null||ce.addEventListener("toggle",e=>{fe=e.target.open,N()}),(le=document.getElementById("ativar"))==null||le.addEventListener("click",async()=>{const e=await u.player.getSelection();if(!(e!=null&&e.length)){m="Selecione um token primeiro.",c();return}await u.scene.items.updateItems(e,a=>{for(const o of a)o.layer==="CHARACTER"&&!o.metadata[x]&&(o.metadata[x]={...Ce})}),m="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",c()}),(de=document.getElementById("remover-recursos"))==null||de.addEventListener("click",async()=>{const e=await u.player.getSelection();if(!(e!=null&&e.length)){m="Selecione um token primeiro.",c();return}await u.scene.items.updateItems(e,a=>{for(const o of a)delete o.metadata[x]}),m="Recursos removidos do token.",c()})}let F=0,U=null;async function c(){var n,s;if(!(Se(D,(n=document.activeElement)==null?void 0:n.tagName)&&((s=document.activeElement)!=null&&s.classList.contains("mini-valor"))))try{await Promise.race([sa(),new Promise((t,p)=>setTimeout(()=>p(new Error("leitura demorou")),3e3))]),F=0}catch(t){console.error("Degraus: painel não desenhou, tentará de novo",t),F<10&&U===null&&(F+=1,U=setTimeout(()=>{U=null,c()},600))}}u.onReady(()=>{u.scene.onMetadataChange(()=>{c()}),u.scene.items.onChange(()=>{c()}),u.player.onChange(()=>{c()}),u.party.onChange(()=>{c()}),u.scene.onReadyChange(n=>{n&&c()}),c()});
