import{O as p,i as Re,C as Me,z as De,b as Pe,c as V,G as Te,B as Be,D as xe,h as ze,H as je,J as Oe}from"./reconciliacao-gqcRMbwh.js";/* empty css               */import{l as N,w as R,q as S,j as be,p as L,d as C,a as M,x as Ve,y as Ne,z as He,g as Ge,e as ye,r as Ue,t as Fe,A as _e,B as Ye,C as Je,D as Ke,E as Qe,R as ke,c as We,F as Xe,G as Ze,H as ea,I as aa,J as ta,K as oa,f as sa,s as na}from"./combate-DM7AmsMo.js";const E=document.getElementById("app");document.body.classList.add("painel-iniciativa");let H="aliados",J=0;function B(){requestAnimationFrame(()=>{const n=document.querySelector(".painel"),s=document.querySelector(".lista-combate");if(!n||!s)return;const t=n.style.height,m=s.style.flex,f=s.style.overflowY;n.style.height="auto",s.style.flex="0 0 auto",s.style.overflowY="visible";const y=Math.ceil(n.offsetHeight)+12;n.style.height=t,s.style.flex=m,s.style.overflowY=f,!(Math.abs(y-J)<=2)&&(J=y,p.broadcast.sendMessage(Pe,{tipo:"painel-altura",altura:y,colapsado:g,opcoes:K,log:Q},{destination:"LOCAL"}).catch(()=>{}))})}let u="",Ee=0;const W=new URLSearchParams(location.search);let K=W.get("opcoes")==="1",g=W.get("colapsado")==="1",Q=W.get("log")==="1",G="",D=!1,U=-1,F=null;async function Ae(n){if(!Ue(n.revisao,U))return;U=Math.max(U,n.revisao);const s=Fe(n);s!==F&&(F=s,await p.action.setBadgeText(s).catch(()=>{F=null}))}function A(n){return n.replace(/[&<>\"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s])}function ra(n,s){var m;const t=n&&n.type==="IMAGE"?(m=n.image)==null?void 0:m.url:void 0;return t?`<img class="retrato" src="${A(t)}" alt="" loading="eager" decoding="sync" />`:`<span class="retrato retrato-letra">${A(s.slice(0,1).toUpperCase())}</span>`}function ia(n,s,t){const m=t?"":"disabled",f=(d,h,$,v)=>`
    <span class="mini-recurso" title="${v} ${h}/${$}">
      <span class="mini-rotulo">${v}</span>
      <button class="mini-passo" data-recurso-passo="${n}:${d}:-1" ${m}
        aria-label="tirar 1 de ${v}">−</button>
      <span class="mini-trilha"><span class="mini-preenchimento ${d}"
        style="width:${Math.round(ze(h,$)*100)}%"></span>
        <input class="mini-valor" data-recurso-valor="${n}:${d}"
          value="${h}/${$}" ${m} inputmode="text"
          autocomplete="off" spellcheck="false"
          aria-label="${v} ${h} de ${$}. Digite -3, +2 ou um valor e aperte Enter" /></span>
      <button class="mini-passo" data-recurso-passo="${n}:${d}:1" ${m}
        aria-label="somar 1 de ${v}">+</button>
    </span>`,y=(d,h,$,v)=>`<span class="mini-pips" title="${v} ${h}/${$}">
      <span class="mini-rotulo">${v}</span>${Array.from({length:Math.min($,6)},(P,k)=>`<button class="mini-pip ${d} ${k<h?"aceso":""}"
          data-recurso-pip="${n}:${d}:${k}" ${m}
          aria-label="${v} ${k+1} de ${$}${k<h?", aceso":", apagado"}"></button>`).join("")}</span>`;return`<span class="recursos-linha">
    ${f("pv",s.pv,s.pvMax,"PV")}${f("pm",s.pm,s.pmMax,"PM")}
    <span class="linha-pips">${y("pa",s.pa,s.paMax,"PA")}${y("par",s.par,s.parMax,"PAr")}</span>
  </span>`}async function ca(){var oe,se,ne,re,ie,ce,le,de,pe,me,ue,ve,ge,$e;const n=++Ee,s=((oe=document.querySelector(".lista-combate"))==null?void 0:oe.scrollTop)??0,[t,m,f,y]=await Promise.all([N(),R(),S(),p.player.getSelection()]);if(n!==Ee)return;Ae(t);const d=f.papel==="GM",h=new Set(y??[]),$=e=>{var a;return _e(((a=m.get(e))==null?void 0:a.visible)??!0,f.papel)},v={...t,participantes:t.participantes.filter(e=>$(e.tokenId))},P=be(t,y),k=P?m.get(P):void 0,Ie=P?$(P):!1,X=!!P&&L(C(k),f),we=t.fase==="combate"?`Rodada ${t.rodada} · <strong>${t.detentor?M(t.detentor):"—"}</strong>`:t.fase==="encerrado"?`Encerrado (rodada ${t.rodada})`:"Preparando",I=(e,a,o,r,i="")=>`<button class="controle ${i}" id="${e}" ${o?"":"disabled"}
       title="${A(r)}" aria-label="${A(r)}">${a}</button>`,Se=`
    <div class="controles">
      ${t.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(e=>`
            <button class="segmento ${H===e?"ativo":""}"
              data-detentor="${e}" ${d?"":"disabled"}
              title="${M(e)} abrem com a iniciativa">${M(e)}</button>`).join("")}
        </span>
        ${I("iniciar","▶ Iniciar",d&&t.participantes.length>0,d?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal iniciar")}
      `:""}
      ${I("preparar","⚙ Preparar",d,t.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos","preparar")}
      ${I("reiniciar","↺",d&&t.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${I("encerrar","■",d&&t.fase!=="encerrado","Encerrar: sair de combate e remover as luzes, sem apagar recursos","icone")}
      ${I("voltar-turno","↩",d&&t.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
    </div>
    ${t.fase==="combate"?`
    <div class="acoes-turno">
      ${I("passar-iniciativa","Passar iniciativa",X,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${I("perder-iniciativa","Perder iniciativa",X,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${P?`Agindo: <strong>${Ie?A((k==null?void 0:k.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com luz."}</p>`:""}`,Z=e=>{const{podemAgir:a,total:o}=Ye(v,e),r=t.fase==="combate"&&t.detentor===e,i=v.participantes.filter(l=>l.grupo===e).map(l=>{const b=m.get(l.tokenId),w=(b==null?void 0:b.name)||"Token removido",O=Je(t,l.tokenId),fe=L(C(b),f),he=Ze(e),T=Ke(e,f.papel)?Qe(b):null,Ce=!!T&&Be(T,f),qe=b&&!b.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${O} ${fe?"":"sem-acoes"} ${h.has(l.tokenId)?"selecionado":""}"
             data-token="${l.tokenId}" title="${A(w)} — ${ke[O]}">
          ${ra(b,w)}
          <span class="nome-bloco"><span class="nome">${A(w)} ${qe}</span>
            <span class="estado">${ke[O]}</span></span>
          ${fe?`<button class="mini" data-mover="${l.tokenId}:${he}"
              title="Mover para ${M(he)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${l.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
          ${T?ia(l.tokenId,T,Ce):""}
        </div>`}).join("");return`
    <section class="grupo ${r?"detem":""}">
      <h2>${M(e)} <span class="contador">${a}/${o}</span>
        ${r?'<span class="selo">iniciativa</span>':""}</h2>
      ${i||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},Le=t.participantes.filter(e=>!$(e.tokenId)).map(e=>{var a;return(a=m.get(e.tokenId))==null?void 0:a.name}).filter(e=>!!e),ee=Ve(t,p.room.id).filter(e=>!Le.some(a=>e.includes(a))),x=`
  <div class="painel${g?" lista-colapsada":""}">
    <header class="topo">
      <div class="titulo"><span class="titulo-textos"><span class="nome-plugin">Degraus de Dados</span><span class="estado-combate">${we}</span></span><button class="controle icone fechar" id="fechar" title="Fechar o painel" aria-label="Fechar o painel">✕</button></div>
      ${Se}
      ${u?`<div class="mensagem">${A(u)}</div>`:""}
    </header>
    <button class="divisor-lista" id="alternar-lista" aria-expanded="${!g}"
      title="${g?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo"}">
      <span class="divisor-linha"></span><span class="divisor-seta">${g?"▸":"▾"}</span><span class="divisor-linha"></span>
    </button>
    <main class="lista-combate" ${g?"hidden":""}>
      ${v.participantes.length===0?`
        <p class="vazio grande">${d?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${Z("aliados")}
      ${Z("ameacas")}
      <details class="opcoes" ${K?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <details class="log-interno" ${Q?"open":""}>
          <summary>📜 Log da rodada ${t.rodada}</summary>
          <ul class="log-lista">
            ${ee.length?ee.map(e=>`<li>${A(e)}</li>`).join(""):'<li class="log-vazio">Nada nesta rodada ainda.</li>'}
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
  </div>`;if(x===G)return;G=x,E.innerHTML=x;const ae=document.querySelector(".lista-combate");ae&&(ae.scrollTop=s),B();const z=async(e,a)=>{e&&await Ae(e),u=e?"":a,c()},q=async(e,a)=>z(await ye(e),a);E.querySelectorAll("[data-detentor]").forEach(e=>e.addEventListener("click",()=>{H=e.dataset.detentor,c()})),(se=document.getElementById("iniciar"))==null||se.addEventListener("click",()=>q(e=>ea(e,H),"Não dá para iniciar: o grupo escolhido está vazio.")),(ne=document.getElementById("preparar"))==null||ne.addEventListener("click",async()=>{const e=await Ne().catch(()=>null);if(e){const a=e.participantes.filter(o=>o.grupo==="aliados").length;u=`Preparado: ${a} Aliado(s), ${e.participantes.length-a} Ameaça(s), todos com recursos.`,c()}else u="Nada para preparar (sem tokens Character novos na cena).",c()}),(re=document.getElementById("reiniciar"))==null||re.addEventListener("click",()=>q(aa,"Nada para reiniciar.")),(ie=document.getElementById("encerrar"))==null||ie.addEventListener("click",()=>q(ta,"Combate já encerrado.")),(ce=document.getElementById("voltar-turno"))==null||ce.addEventListener("click",async()=>z(await He(),"Nada para voltar.")),(le=document.getElementById("fechar"))==null||le.addEventListener("click",async()=>{await p.broadcast.sendMessage(Pe,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const te=e=>async()=>{const a=await N(),o=be(a,await p.player.getSelection().catch(()=>{}));if(!o){u="Selecione um token com luz primeiro.",c();return}const r=(await R()).get(o);if(!L(C(r),await S())){u="Só o dono do token ou o mestre conclui este turno.",c();return}z(await We(o,e,(r==null?void 0:r.name)||"Token"),"Este turno já foi concluído.")};(de=document.getElementById("passar-iniciativa"))==null||de.addEventListener("click",te("passar")),(pe=document.getElementById("perder-iniciativa"))==null||pe.addEventListener("click",te("perder")),E.querySelectorAll("[data-mover]").forEach(e=>e.addEventListener("click",async a=>{a.stopPropagation();const[o,r]=e.dataset.mover.split(":"),i=(await R()).get(o);if(!L(C(i),await S())){u="Só o dono do token ou o mestre move este token.",c();return}q(l=>oa(l,o,r),"Token já está nesse grupo.")})),E.querySelectorAll("[data-remover]").forEach(e=>e.addEventListener("click",async a=>{a.stopPropagation();const o=e.dataset.remover,r=(await R()).get(o);if(!L(C(r),await S())){u="Só o dono do token ou o mestre remove este token.",c();return}q(i=>sa(i,[o]),"Token já saiu da iniciativa.")})),E.querySelectorAll(".linha-participante").forEach(e=>e.addEventListener("click",async()=>{const a=e.dataset.token;await p.player.select([a],!0).catch(()=>{});const o=await N(),r=Ge(o,a),i=(await R()).get(a);r&&r.grupo===o.detentor&&!r.agiu&&L(C(i),await S())&&await ye(l=>na(l,a)),c()})),(me=document.getElementById("alternar-lista"))==null||me.addEventListener("click",()=>{g=!g;const e=document.querySelector(".lista-combate"),a=document.getElementById("alternar-lista"),o=document.querySelector(".painel");if(e&&(e.hidden=g),o==null||o.classList.toggle("lista-colapsada",g),a){a.setAttribute("aria-expanded",String(!g)),a.title=g?"Mostrar a lista da iniciativa":"Minimizar a lista, mantendo só o topo";const r=a.querySelector(".divisor-seta");r&&(r.textContent=g?"▸":"▾")}G="",J=0,B()}),(ue=document.querySelector(".log-interno"))==null||ue.addEventListener("toggle",e=>{Q=e.target.open,B()});const j=async(e,a)=>{u=await Xe(e,a,await S()).catch(()=>!1)?"":"Só o dono do token ou o mestre edita estes recursos.",c()};E.querySelectorAll(".recursos-linha").forEach(e=>e.addEventListener("click",a=>a.stopPropagation())),E.querySelectorAll("[data-recurso-passo]").forEach(e=>e.addEventListener("click",a=>{a.stopPropagation();const[o,r,i]=e.dataset.recursoPasso.split(":");j(o,l=>je(l,r,Number(i)))})),E.querySelectorAll("[data-recurso-pip]").forEach(e=>e.addEventListener("click",a=>{a.stopPropagation();const[o,r,i]=e.dataset.recursoPip.split(":");j(o,l=>Oe(l,r,Number(i)))})),E.querySelectorAll("[data-recurso-valor]").forEach(e=>{let a=!1;const o=()=>{D=!0,document.activeElement!==e&&e.focus({preventScroll:!0}),e.select()};e.addEventListener("pointerdown",i=>{e.disabled||(i.preventDefault(),i.stopPropagation(),o())}),e.addEventListener("click",i=>{i.stopPropagation(),e.disabled||o()}),e.addEventListener("focus",()=>{D=!0,e.select()});const r=async()=>{if(a)return;const[i,l]=e.dataset.recursoValor.split(":");a=!0,D=!1;const b=e.value;e.blur(),await j(i,w=>xe(w,l,b)??w)};e.addEventListener("keydown",i=>{i.key==="Enter"&&(i.preventDefault(),r()),i.key==="Escape"&&(a=!0,D=!1,e.blur(),c())}),e.addEventListener("blur",()=>{a||r()})}),(ve=document.querySelector(".opcoes"))==null||ve.addEventListener("toggle",e=>{K=e.target.open,B()}),(ge=document.getElementById("ativar"))==null||ge.addEventListener("click",async()=>{const e=await p.player.getSelection();if(!(e!=null&&e.length)){u="Selecione um token primeiro.",c();return}await p.scene.items.updateItems(e,a=>{for(const o of a)o.layer==="CHARACTER"&&!o.metadata[V]&&(o.metadata[V]={...Te})}),u="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",c()}),($e=document.getElementById("remover-recursos"))==null||$e.addEventListener("click",async()=>{const e=await p.player.getSelection();if(!(e!=null&&e.length)){u="Selecione um token primeiro.",c();return}await p.scene.items.updateItems(e,a=>{for(const o of a)delete o.metadata[V]}),u="Recursos removidos do token.",c()})}let _=0,Y=null;async function c(){var n,s;if(!(De(D,(n=document.activeElement)==null?void 0:n.tagName)&&((s=document.activeElement)!=null&&s.classList.contains("mini-valor"))))try{await Promise.race([ca(),new Promise((t,m)=>setTimeout(()=>m(new Error("leitura demorou")),3e3))]),_=0}catch(t){console.error("Degraus: painel não desenhou, tentará de novo",t),_<10&&Y===null&&(_+=1,Y=setTimeout(()=>{Y=null,c()},600))}}p.onReady(()=>{p.scene.onMetadataChange(()=>{c()});let n="";p.scene.items.onChange(s=>{const t=Re(s,Me);t!==n&&(n=t,c())}),p.player.onChange(()=>{c()}),p.party.onChange(()=>{c()}),p.scene.onReadyChange(s=>{s&&c()}),c()});
