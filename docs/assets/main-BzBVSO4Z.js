import{O as c,a as V,b as T,J as be,f as ke}from"./recursos-BNuZrWgA.js";/* empty css               */import{l as D,u as P,q as w,i as ie,p as b,d as k,a as C,v as Ae,w as Ee,g as Pe,e as ce,r as we,t as Ce,x as Ie,y as Le,z as Se,A as Me,B as qe,R as le,c as Re,C as Te,D as De,E as Be,F as Oe,G as xe,f as ze,s as je}from"./combate-CCbvLXO_.js";const A=document.getElementById("app");document.body.classList.add("painel-iniciativa");function Ve(){A.innerHTML=`
  <div class="painel">
    <header class="topo">
      <div class="titulo"><span class="nome-plugin">Degraus de Dados</span>
      <span class="estado-combate">Carregando…</span></div>
    </header>
    <main class="lista-combate"><p class="vazio grande">Lendo a cena…</p></main>
  </div>`}Ve();let B="aliados",de=0;function pe(){requestAnimationFrame(()=>{const a=document.querySelector(".painel"),s=document.querySelector(".lista-combate");if(!a||!s)return;const t=a.style.height,d=s.style.flex,l=s.style.overflowY;a.style.height="auto",s.style.flex="0 0 auto",s.style.overflowY="visible";const u=Math.ceil(a.offsetHeight)+2;a.style.height=t,s.style.flex=d,s.style.overflowY=l,!(Math.abs(u-de)<=2)&&(de=u,c.broadcast.sendMessage(V,{tipo:"painel-altura",altura:u},{destination:"LOCAL"}).catch(()=>{}))})}let m="",me=0,ue=!1,O=-1,x=null;async function ge(a){if(!we(a.revisao,O))return;O=Math.max(O,a.revisao);const s=Ce(a);s!==x&&(x=s,await c.action.setBadgeText(s).catch(()=>{x=null}))}function f(a){return a.replace(/[&<>\"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s])}function Ge(a,s){var d;const t=a&&a.type==="IMAGE"?(d=a.image)==null?void 0:d.url:void 0;return t?`<img class="retrato" src="${f(t)}" alt="" />`:`<span class="retrato retrato-letra">${f(s.slice(0,1).toUpperCase())}</span>`}function He(a){const s=(d,l,u,p)=>`
    <span class="mini-recurso" title="${p} ${l}/${u}">
      <span class="mini-trilha"><span class="mini-preenchimento ${d}"
        style="width:${Math.round(ke(l,u)*100)}%"></span></span>
      <span class="mini-numero">${l}/${u}</span>
    </span>`,t=(d,l,u,p)=>`<span class="mini-pips" title="${p} ${d}/${l}">${Array.from({length:Math.min(l,6)},(G,I)=>`<span class="mini-pip ${u} ${I<d?"aceso":""}"></span>`).join("")}</span>`;return`<span class="recursos-linha">
    ${s("pv",a.pv,a.pvMax,"PV")}${s("pm",a.pm,a.pmMax,"PM")}
    ${t(a.pa,a.paMax,"pa","PA")}${t(a.par,a.parMax,"par","PAr")}
  </span>`}async function Ne(){var _,Y,J,Q,K,W,X,Z,ee,ae,te,oe,ne;const a=++me,s=((_=document.querySelector(".lista-combate"))==null?void 0:_.scrollTop)??0,[t,d,l,u]=await Promise.all([D(),P(),w(),c.player.getSelection()]);if(a!==me)return;ge(t);const p=l.papel==="GM",G=new Set(u??[]),I=e=>{var o;return Ie(((o=d.get(e))==null?void 0:o.visible)??!0,l.papel)},S={...t,participantes:t.participantes.filter(e=>I(e.tokenId))},y=ie(t,u),L=y?d.get(y):void 0,ve=y?I(y):!1,H=!!y&&b(k(L),l),$e=t.fase==="combate"?`Rodada ${t.rodada} · <strong>${t.detentor?C(t.detentor):"—"}</strong>`:t.fase==="encerrado"?`Encerrado (rodada ${t.rodada})`:"Preparando",v=(e,o,n,i,$="")=>`<button class="controle ${$}" id="${e}" ${n?"":"disabled"}
       title="${f(i)}" aria-label="${f(i)}">${o}</button>`,he=`
    <div class="controles">
      ${t.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(e=>`
            <button class="segmento ${B===e?"ativo":""}"
              data-detentor="${e}" ${p?"":"disabled"}
              title="${C(e)} abrem com a iniciativa">${C(e)}</button>`).join("")}
        </span>
        ${v("iniciar","▶",p&&t.participantes.length>0,p?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal icone")}
      `:""}
      ${v("preparar","⚙ Preparar",p,t.fase==="combate"?"Readicionar tokens Character que ficaram fora, sem reiniciar o combate":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos")}
      ${v("reiniciar","↺",p&&t.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${v("encerrar","■",p&&t.fase!=="encerrado","Encerrar: sair de combate e remover as luzes, sem apagar recursos","icone")}
      ${v("voltar-turno","↩",p&&t.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
      ${v("log","📜",!0,"Mostrar/ocultar o log da rodada","icone")}
      ${v("fechar","✕",!0,"Fechar o painel","icone")}
    </div>
    ${t.fase==="combate"?`
    <div class="acoes-turno">
      ${v("passar-iniciativa","Passar iniciativa",H,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${v("perder-iniciativa","Perder iniciativa",H,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${y?`Agindo: <strong>${ve?f((L==null?void 0:L.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com luz."}</p>`:""}`,N=e=>{const{podemAgir:o,total:n}=Le(S,e),i=t.fase==="combate"&&t.detentor===e,$=S.participantes.filter(g=>g.grupo===e).map(g=>{const h=d.get(g.tokenId),q=(h==null?void 0:h.name)||"Token removido",R=Se(t,g.tokenId),fe=b(k(h),l),se=Te(e),re=Me(e,l.papel)?qe(h):null,ye=h&&!h.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${R} ${G.has(g.tokenId)?"selecionado":""}"
             data-token="${g.tokenId}" title="${f(q)} — ${le[R]}">
          ${Ge(h,q)}
          <span class="nome-bloco"><span class="nome">${f(q)} ${ye}</span>
          ${re?He(re):""}</span>
          <span class="estado">${le[R]}</span>
          ${fe?`<button class="mini" data-mover="${g.tokenId}:${se}"
              title="Mover para ${C(se)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${g.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
        </div>`}).join("");return`
    <section class="grupo ${i?"detem":""}">
      <h2>${C(e)} <span class="contador">${o}/${n}</span>
        ${i?'<span class="selo">iniciativa</span>':""}</h2>
      ${$||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`};A.innerHTML=`
  <div class="painel">
    <header class="topo">
      <div class="titulo"><span class="nome-plugin">Degraus de Dados</span><span class="estado-combate">${$e}</span></div>
      ${he}
      ${m?`<div class="mensagem">${f(m)}</div>`:""}
    </header>
    <main class="lista-combate">
      ${S.participantes.length===0?`
        <p class="vazio grande">${p?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${N("aliados")}
      ${N("ameacas")}
      <details class="opcoes" ${ue?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <p>Recursos no token: selecionar abre PV acima, PM abaixo e PA/PAr à
        direita — clique no número, digite <strong>-3</strong> e Enter. Dono do
        token é quem detém a ficha. Ao passar/perder o turno, o fôlego de
        combate recupera PA/PAr cheios de quem agiu.</p>
        ${p?`
        <div class="linha">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>`:"<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>"}
      </details>
    </main>
  </div>`;const U=document.querySelector(".lista-combate");U&&(U.scrollTop=s),pe();const M=async(e,o)=>{e&&await ge(e),m=e?"":o,r()},E=async(e,o)=>M(await ce(e),o);A.querySelectorAll("[data-detentor]").forEach(e=>e.addEventListener("click",()=>{B=e.dataset.detentor,r()})),(Y=document.getElementById("iniciar"))==null||Y.addEventListener("click",()=>E(e=>De(e,B),"Não dá para iniciar: o grupo escolhido está vazio.")),(J=document.getElementById("preparar"))==null||J.addEventListener("click",async()=>{const e=await Ae().catch(()=>null);if(e){const o=e.participantes.filter(n=>n.grupo==="aliados").length;m=`Preparado: ${o} Aliado(s), ${e.participantes.length-o} Ameaça(s), todos com recursos.`,r()}else m="Nada para preparar (sem tokens Character novos na cena).",r()}),(Q=document.getElementById("reiniciar"))==null||Q.addEventListener("click",()=>E(Be,"Nada para reiniciar.")),(K=document.getElementById("encerrar"))==null||K.addEventListener("click",()=>E(Oe,"Combate já encerrado.")),(W=document.getElementById("voltar-turno"))==null||W.addEventListener("click",async()=>M(await Ee(),"Nada para voltar.")),(X=document.getElementById("log"))==null||X.addEventListener("click",()=>c.broadcast.sendMessage(V,{tipo:"log-alternar"},{destination:"LOCAL"}).catch(()=>{})),(Z=document.getElementById("fechar"))==null||Z.addEventListener("click",async()=>{await c.broadcast.sendMessage(V,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const F=e=>async()=>{const o=await D(),n=ie(o,await c.player.getSelection().catch(()=>{}));if(!n){m="Selecione um token com luz primeiro.",r();return}const i=(await P()).get(n);if(!b(k(i),await w())){m="Só o dono do token ou o mestre conclui este turno.",r();return}M(await Re(n,e,(i==null?void 0:i.name)||"Token"),"Este turno já foi concluído.")};(ee=document.getElementById("passar-iniciativa"))==null||ee.addEventListener("click",F("passar")),(ae=document.getElementById("perder-iniciativa"))==null||ae.addEventListener("click",F("perder")),A.querySelectorAll("[data-mover]").forEach(e=>e.addEventListener("click",async o=>{o.stopPropagation();const[n,i]=e.dataset.mover.split(":"),$=(await P()).get(n);if(!b(k($),await w())){m="Só o dono do token ou o mestre move este token.",r();return}E(g=>xe(g,n,i),"Token já está nesse grupo.")})),A.querySelectorAll("[data-remover]").forEach(e=>e.addEventListener("click",async o=>{o.stopPropagation();const n=e.dataset.remover,i=(await P()).get(n);if(!b(k(i),await w())){m="Só o dono do token ou o mestre remove este token.",r();return}E($=>ze($,[n]),"Token já saiu da iniciativa.")})),A.querySelectorAll(".linha-participante").forEach(e=>e.addEventListener("click",async()=>{const o=e.dataset.token;await c.player.select([o],!0).catch(()=>{});const n=await D(),i=Pe(n,o),$=(await P()).get(o);i&&i.grupo===n.detentor&&!i.agiu&&b(k($),await w())&&await ce(g=>je(g,o)),r()})),(te=document.querySelector(".opcoes"))==null||te.addEventListener("toggle",e=>{ue=e.target.open,pe()}),(oe=document.getElementById("ativar"))==null||oe.addEventListener("click",async()=>{const e=await c.player.getSelection();if(!(e!=null&&e.length)){m="Selecione um token primeiro.",r();return}await c.scene.items.updateItems(e,o=>{for(const n of o)n.layer==="CHARACTER"&&!n.metadata[T]&&(n.metadata[T]={...be})}),m="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",r()}),(ne=document.getElementById("remover-recursos"))==null||ne.addEventListener("click",async()=>{const e=await c.player.getSelection();if(!(e!=null&&e.length)){m="Selecione um token primeiro.",r();return}await c.scene.items.updateItems(e,o=>{for(const n of o)delete n.metadata[T]}),m="Recursos removidos do token.",r()})}let z=0,j=null;async function r(){try{await Promise.race([Ne(),new Promise((a,s)=>setTimeout(()=>s(new Error("leitura demorou")),3e3))]),z=0}catch(a){console.error("Degraus: painel não desenhou, tentará de novo",a),z<10&&j===null&&(z+=1,j=setTimeout(()=>{j=null,r()},600))}}c.onReady(()=>{c.scene.onMetadataChange(()=>{r()}),c.scene.items.onChange(()=>{r()}),c.player.onChange(()=>{r()}),c.party.onChange(()=>{r()}),c.scene.onReadyChange(a=>{a&&r()}),r()});
