import{O as i,a as j,b as R,G as he,f as ye}from"./recursos-SDiQkNil.js";/* empty css               */import{l as T,m as E,q as I,p as y,d as b,a as P,o as be,v as ke,f as Ae,b as re,r as Ee,t as Ie,u as Pe,w as we,x as Ce,y as Le,z as Se,R as ie,c as Me,A as qe,B as Re,C as Te,D as De,E as Be,e as Oe,s as xe}from"./combate-DfQ1ATqi.js";const k=document.getElementById("app");document.body.classList.add("painel-iniciativa");function ze(){k.innerHTML=`
  <div class="painel">
    <header class="topo">
      <div class="titulo"><span class="nome-plugin">Degraus de Dados</span>
      <span class="estado-combate">Carregando…</span></div>
    </header>
    <main class="lista-combate"><p class="vazio grande">Lendo a cena…</p></main>
  </div>`}ze();let D="aliados",ce=0;function le(){requestAnimationFrame(()=>{const t=document.querySelector(".painel"),s=document.querySelector(".lista-combate");if(!t||!s)return;const a=t.style.height,l=s.style.flex,c=s.style.overflowY;t.style.height="auto",s.style.flex="0 0 auto",s.style.overflowY="visible";const g=Math.ceil(t.offsetHeight)+2;t.style.height=a,s.style.flex=l,s.style.overflowY=c,!(Math.abs(g-ce)<=2)&&(ce=g,i.broadcast.sendMessage(j,{tipo:"painel-altura",altura:g},{destination:"LOCAL"}).catch(()=>{}))})}let m="",de=0,pe=!1,B=-1,O=null;async function me(t){if(!Ee(t.revisao,B))return;B=Math.max(B,t.revisao);const s=Ie(t);s!==O&&(O=s,await i.action.setBadgeText(s).catch(()=>{O=null}))}function h(t){return t.replace(/[&<>\"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s])}function je(t,s){var l;const a=t&&t.type==="IMAGE"?(l=t.image)==null?void 0:l.url:void 0;return a?`<img class="retrato" src="${h(a)}" alt="" />`:`<span class="retrato retrato-letra">${h(s.slice(0,1).toUpperCase())}</span>`}function Ve(t){const s=(l,c,g,d)=>`
    <span class="mini-recurso" title="${d} ${c}/${g}">
      <span class="mini-trilha"><span class="mini-preenchimento ${l}"
        style="width:${Math.round(ye(c,g)*100)}%"></span></span>
      <span class="mini-numero">${c}/${g}</span>
    </span>`,a=(l,c,g,d)=>`<span class="mini-pips" title="${d} ${l}/${c}">${Array.from({length:Math.min(c,6)},(V,w)=>`<span class="mini-pip ${g} ${w<l?"aceso":""}"></span>`).join("")}</span>`;return`<span class="recursos-linha">
    ${s("pv",t.pv,t.pvMax,"PV")}${s("pm",t.pm,t.pmMax,"PM")}
    ${a(t.pa,t.paMax,"pa","PA")}${a(t.par,t.parMax,"par","PAr")}
  </span>`}async function Ge(){var _,F,Y,Q,J,K,W,X,Z,ee,ae,te,oe;const t=++de,s=((_=document.querySelector(".lista-combate"))==null?void 0:_.scrollTop)??0,[a,l,c,g]=await Promise.all([T(),E(),I(),i.player.getSelection()]);if(t!==de)return;me(a);const d=c.papel==="GM",V=new Set(g??[]),w=e=>{var o;return Pe(((o=l.get(e))==null?void 0:o.visible)??!0,c.papel)},L={...a,participantes:a.participantes.filter(e=>w(e.tokenId))},C=a.agindoId?l.get(a.agindoId):void 0,ue=a.agindoId?w(a.agindoId):!1,G=!!a.agindoId&&y(b(C),c),ge=a.fase==="combate"?`Rodada ${a.rodada} · <strong>${a.detentor?P(a.detentor):"—"}</strong>`:a.fase==="encerrado"?`Encerrado (rodada ${a.rodada})`:"Preparando",v=(e,o,n,p,$="")=>`<button class="controle ${$}" id="${e}" ${n?"":"disabled"}
       title="${h(p)}" aria-label="${h(p)}">${o}</button>`,ve=`
    <div class="controles">
      ${a.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(e=>`
            <button class="segmento ${D===e?"ativo":""}"
              data-detentor="${e}" ${d?"":"disabled"}
              title="${P(e)} abrem com a iniciativa">${P(e)}</button>`).join("")}
        </span>
        ${v("iniciar","▶",d&&a.participantes.length>0,d?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal icone")}
      `:""}
      ${v("preparar","⚙ Preparar",d&&a.fase!=="combate",a.fase==="combate"?"Em combate não prepara (sem reforço nesta etapa)":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos")}
      ${v("reiniciar","↺",d&&a.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${v("encerrar","■",d&&a.fase!=="encerrado","Encerrar: sair de combate e remover as luzes, sem apagar recursos","icone")}
      ${v("voltar-turno","↩",d&&a.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
      ${v("log","📜",!0,"Mostrar/ocultar o log da rodada","icone")}
      ${v("fechar","✕",!0,"Fechar o painel","icone")}
    </div>
    ${a.fase==="combate"?`
    <div class="acoes-turno">
      ${v("passar-iniciativa","Passar iniciativa",G,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${v("perder-iniciativa","Perder iniciativa",G,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${a.agindoId?`Agindo: <strong>${ue?h((C==null?void 0:C.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com luz."}</p>`:""}`,H=e=>{const{podemAgir:o,total:n}=we(L,e),p=a.fase==="combate"&&a.detentor===e,$=L.participantes.filter(u=>u.grupo===e).map(u=>{const f=l.get(u.tokenId),M=(f==null?void 0:f.name)||"Token removido",q=Ce(a,u.tokenId),$e=y(b(f),c),ne=qe(e),se=Le(e,c.papel)?Se(f):null,fe=f&&!f.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${q} ${V.has(u.tokenId)?"selecionado":""}"
             data-token="${u.tokenId}" title="${h(M)} — ${ie[q]}">
          ${je(f,M)}
          <span class="nome-bloco"><span class="nome">${h(M)} ${fe}</span>
          ${se?Ve(se):""}</span>
          <span class="estado">${ie[q]}</span>
          ${$e?`<button class="mini" data-mover="${u.tokenId}:${ne}"
              title="Mover para ${P(ne)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${u.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
        </div>`}).join("");return`
    <section class="grupo ${p?"detem":""}">
      <h2>${P(e)} <span class="contador">${o}/${n}</span>
        ${p?'<span class="selo">iniciativa</span>':""}</h2>
      ${$||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`};k.innerHTML=`
  <div class="painel">
    <header class="topo">
      <div class="titulo"><span class="nome-plugin">Degraus de Dados</span><span class="estado-combate">${ge}</span></div>
      ${ve}
      ${m?`<div class="mensagem">${h(m)}</div>`:""}
    </header>
    <main class="lista-combate">
      ${L.participantes.length===0?`
        <p class="vazio grande">${d?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${H("aliados")}
      ${H("ameacas")}
      <details class="opcoes" ${pe?"open":""}>
        <summary>☰ Opções do plugin</summary>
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
  </div>`;const N=document.querySelector(".lista-combate");N&&(N.scrollTop=s),le();const S=async(e,o)=>{e&&await me(e),m=e?"":o,r()},A=async(e,o)=>S(await re(e),o);k.querySelectorAll("[data-detentor]").forEach(e=>e.addEventListener("click",()=>{D=e.dataset.detentor,r()})),(F=document.getElementById("iniciar"))==null||F.addEventListener("click",()=>A(e=>Re(e,D),"Não dá para iniciar: o grupo escolhido está vazio.")),(Y=document.getElementById("preparar"))==null||Y.addEventListener("click",async()=>{const e=await be().catch(()=>null);if(e){const o=e.participantes.filter(n=>n.grupo==="aliados").length;m=`Preparado: ${o} Aliado(s), ${e.participantes.length-o} Ameaça(s), todos com recursos.`,r()}else m="Nada para preparar (sem tokens na cena ou combate em andamento).",r()}),(Q=document.getElementById("reiniciar"))==null||Q.addEventListener("click",()=>A(Te,"Nada para reiniciar.")),(J=document.getElementById("encerrar"))==null||J.addEventListener("click",()=>A(De,"Combate já encerrado.")),(K=document.getElementById("voltar-turno"))==null||K.addEventListener("click",async()=>S(await ke(),"Nada para voltar.")),(W=document.getElementById("log"))==null||W.addEventListener("click",()=>i.broadcast.sendMessage(j,{tipo:"log-alternar"},{destination:"LOCAL"}).catch(()=>{})),(X=document.getElementById("fechar"))==null||X.addEventListener("click",async()=>{await i.broadcast.sendMessage(j,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const U=e=>async()=>{const o=await T();if(!o.agindoId){m="Selecione um token com luz primeiro.",r();return}const n=(await E()).get(o.agindoId);if(!y(b(n),await I())){m="Só o dono do token ou o mestre conclui este turno.",r();return}S(await Me(o.agindoId,e,(n==null?void 0:n.name)||"Token"),"Este turno já foi concluído.")};(Z=document.getElementById("passar-iniciativa"))==null||Z.addEventListener("click",U("passar")),(ee=document.getElementById("perder-iniciativa"))==null||ee.addEventListener("click",U("perder")),k.querySelectorAll("[data-mover]").forEach(e=>e.addEventListener("click",async o=>{o.stopPropagation();const[n,p]=e.dataset.mover.split(":"),$=(await E()).get(n);if(!y(b($),await I())){m="Só o dono do token ou o mestre move este token.",r();return}A(u=>Be(u,n,p),"Token já está nesse grupo.")})),k.querySelectorAll("[data-remover]").forEach(e=>e.addEventListener("click",async o=>{o.stopPropagation();const n=e.dataset.remover,p=(await E()).get(n);if(!y(b(p),await I())){m="Só o dono do token ou o mestre remove este token.",r();return}A($=>Oe($,[n]),"Token já saiu da iniciativa.")})),k.querySelectorAll(".linha-participante").forEach(e=>e.addEventListener("click",async()=>{const o=e.dataset.token;await i.player.select([o],!0).catch(()=>{});const n=await T(),p=Ae(n,o),$=(await E()).get(o);p&&p.grupo===n.detentor&&!p.agiu&&y(b($),await I())&&await re(u=>xe(u,o)),r()})),(ae=document.querySelector(".opcoes"))==null||ae.addEventListener("toggle",e=>{pe=e.target.open,le()}),(te=document.getElementById("ativar"))==null||te.addEventListener("click",async()=>{const e=await i.player.getSelection();if(!(e!=null&&e.length)){m="Selecione um token primeiro.",r();return}await i.scene.items.updateItems(e,o=>{for(const n of o)n.layer==="CHARACTER"&&!n.metadata[R]&&(n.metadata[R]={...he})}),m="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",r()}),(oe=document.getElementById("remover-recursos"))==null||oe.addEventListener("click",async()=>{const e=await i.player.getSelection();if(!(e!=null&&e.length)){m="Selecione um token primeiro.",r();return}await i.scene.items.updateItems(e,o=>{for(const n of o)delete n.metadata[R]}),m="Recursos removidos do token.",r()})}let x=0,z=null;async function r(){try{await Promise.race([Ge(),new Promise((t,s)=>setTimeout(()=>s(new Error("leitura demorou")),3e3))]),x=0}catch(t){console.error("Degraus: painel não desenhou, tentará de novo",t),x<10&&z===null&&(x+=1,z=setTimeout(()=>{z=null,r()},600))}}i.onReady(()=>{i.scene.onMetadataChange(()=>{r()}),i.scene.items.onChange(()=>{r()}),i.player.onChange(()=>{r()}),i.party.onChange(()=>{r()}),i.scene.onReadyChange(t=>{t&&r()}),r()});
