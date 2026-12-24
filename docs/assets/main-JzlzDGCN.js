import{O as r,e as R,t as se}from"./recursos-Bnwkr-Al.js";/* empty css               */import{l as L,m as f,q as y,p as $,d as k,e as E,j as re,a as W,r as ce,t as de,o as le,u as me,R as X,v as ue,w as pe,x as ge,y as ve,z as $e,c as ke,A as be,i as he,s as fe}from"./combate-C5outaQX.js";const I=document.getElementById("app");document.body.classList.add("painel-iniciativa");let T="aliados",d="",Y=0,Z=!1,B=-1,z=null;async function ee(s){if(!ce(s.revisao,B))return;B=Math.max(B,s.revisao);const l=de(s);l!==z&&(z=l,await r.action.setBadgeText(l).catch(()=>{z=null}))}function p(s){return s.replace(/[&<>\"']/g,l=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[l])}function ye(s,l){var b;const a=s&&s.type==="IMAGE"?(b=s.image)==null?void 0:b.url:void 0;return a?`<img class="retrato" src="${p(a)}" alt="" />`:`<span class="retrato retrato-letra">${p(l.slice(0,1).toUpperCase())}</span>`}async function n(){var O,G,V,x,H,N,U,_,Q,F,J;const s=++Y,l=((O=document.querySelector(".lista-combate"))==null?void 0:O.scrollTop)??0,[a,b,A,ae]=await Promise.all([L(),f(),y(),r.player.getSelection()]);if(s!==Y)return;ee(a);const g=A.papel==="GM",oe=new Set(ae??[]),S=a.agindoId?b.get(a.agindoId):void 0,w=!!a.agindoId&&$(k(S),A),te=a.fase==="combate"?`Rodada ${a.rodada} · Iniciativa: <strong>${a.detentor?E(a.detentor):"—"}</strong>`:a.fase==="encerrado"?`Combate encerrado (rodada ${a.rodada})`:"Preparando combate",u=(e,t,o,i,m="")=>`<button class="controle ${m}" id="${e}" ${o?"":"disabled"}
       title="${p(i)}">${t}</button>`,ne=`
    <div class="controles">
      ${a.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(e=>`
            <button class="segmento ${T===e?"ativo":""}"
              data-detentor="${e}" ${g?"":"disabled"}
              title="${E(e)} abrem com a iniciativa">${E(e)}</button>`).join("")}
        </span>
        ${u("iniciar","▶ Iniciar",g&&a.participantes.length>0,g?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal")}
      `:u("iniciar","▶ Iniciar",!1,"Combate já iniciado")}
      ${u("reiniciar","↺ Reiniciar",g&&a.participantes.length>0,"Voltar à rodada 1 mantendo participantes e grupos")}
      ${u("encerrar","■ Encerrar",g&&a.fase!=="encerrado","Sair de combate e remover as luzes, sem apagar recursos")}
      ${u("passar-turno","Passar turno",w,a.agindoId?"Encerra o turno; o grupo continua escolhendo":"Selecione um token com luz para ele agir")}
      ${u("voltar-turno","↩ Voltar turno",g&&a.pilha.length>0,"Desfaz a última transição, inclusive a virada de rodada")}
    </div>
    ${a.fase==="combate"?`
    <div class="acoes-turno">
      ${u("passar-iniciativa","Passar iniciativa",w,"Terminou: o mesmo grupo continua escolhendo quem age","passar")}
      ${u("perder-iniciativa","Perder iniciativa",w,"Quebrou: o outro grupo passa a escolher quem age","perder")}
    </div>
    <p class="dica-turno">${a.agindoId?`Agindo: <strong>${p((S==null?void 0:S.name)||"Token")}</strong>`:"Grupo com a iniciativa escolhe quem age — selecione um token com luz."}</p>`:""}`,j=e=>{const{podemAgir:t,total:o}=le(a,e),i=a.fase==="combate"&&a.detentor===e,m=a.participantes.filter(c=>c.grupo===e).map(c=>{const h=b.get(c.tokenId),q=(h==null?void 0:h.name)||"Token removido",P=me(a,c.tokenId),ie=$(k(h),A),K=ue(e);return`
        <div class="linha-participante estado-${P} ${oe.has(c.tokenId)?"selecionado":""}"
             data-token="${c.tokenId}" title="${p(q)} — ${X[P]}">
          ${ye(h,q)}
          <span class="nome">${p(q)}</span>
          <span class="estado">${X[P]}</span>
          ${ie?`<button class="mini" data-mover="${c.tokenId}:${K}"
              title="Mover para ${E(K)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${c.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
        </div>`}).join("");return`
    <section class="grupo ${i?"detem":""}">
      <h2>${E(e)} <span class="contador">${t}/${o} podem agir</span>
        ${i?'<span class="selo">iniciativa</span>':""}</h2>
      ${m||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},D=a.historico.slice(-4).reverse().map(e=>`<li>${p(e)}</li>`).join("");I.innerHTML=`
  <div class="painel">
    <header class="topo">
      <div class="titulo"><span>Degraus de Dados</span><span class="estado-combate">${te}</span></div>
      ${ne}
      ${d?`<div class="mensagem">${p(d)}</div>`:""}
    </header>
    <main class="lista-combate">
      ${a.participantes.length===0?`
        <p class="vazio grande">Selecione os tokens no mapa, abra o menu do Owlbear
        e use <strong>Adicionar à iniciativa</strong>. Todos entram como Ameaças;
        depois mova os personagens para Aliados aqui.</p>`:""}
      ${j("aliados")}
      ${j("ameacas")}
      ${D?`<ul class="historico">${D}</ul>`:""}
      <details class="opcoes" ${Z?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <p>Recursos no token (Etapa 1): selecionar um token abre PV acima,
        PM abaixo e PA/PAr à direita. Clique no número, digite <strong>-3</strong>
        e Enter. Dono do token é quem detém a ficha.</p>
        ${g?`
        <div class="linha">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>`:"<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>"}
      </details>
    </main>
  </div>`;const M=document.querySelector(".lista-combate");M&&(M.scrollTop=l);const v=async(e,t)=>{const o=await W(e);o&&await ee(o),d=o?"":t,n()};I.querySelectorAll("[data-detentor]").forEach(e=>e.addEventListener("click",()=>{T=e.dataset.detentor,n()})),(G=document.getElementById("iniciar"))==null||G.addEventListener("click",()=>v(e=>pe(e,T),"Não dá para iniciar: o grupo escolhido está vazio.")),(V=document.getElementById("reiniciar"))==null||V.addEventListener("click",()=>v(ge,"Nada para reiniciar.")),(x=document.getElementById("encerrar"))==null||x.addEventListener("click",()=>v(ve,"Combate já encerrado.")),(H=document.getElementById("voltar-turno"))==null||H.addEventListener("click",()=>v($e,"Nada para voltar."));const C=e=>async()=>{const t=await L();if(!t.agindoId){d="Selecione um token com luz primeiro.",n();return}const o=(await f()).get(t.agindoId);if(!$(k(o),await y())){d="Só o dono do token ou o mestre conclui este turno.",n();return}v(i=>i.agindoId?ke(i,i.agindoId,e,(o==null?void 0:o.name)||"Token"):null,"Este turno já foi concluído.")};(N=document.getElementById("passar-turno"))==null||N.addEventListener("click",C("passar")),(U=document.getElementById("passar-iniciativa"))==null||U.addEventListener("click",C("passar")),(_=document.getElementById("perder-iniciativa"))==null||_.addEventListener("click",C("perder")),I.querySelectorAll("[data-mover]").forEach(e=>e.addEventListener("click",async t=>{t.stopPropagation();const[o,i]=e.dataset.mover.split(":"),m=(await f()).get(o);if(!$(k(m),await y())){d="Só o dono do token ou o mestre move este token.",n();return}v(c=>be(c,o,i),"Token já está nesse grupo.")})),I.querySelectorAll("[data-remover]").forEach(e=>e.addEventListener("click",async t=>{t.stopPropagation();const o=e.dataset.remover,i=(await f()).get(o);if(!$(k(i),await y())){d="Só o dono do token ou o mestre remove este token.",n();return}v(m=>he(m,[o]),"Token já saiu da iniciativa.")})),I.querySelectorAll(".linha-participante").forEach(e=>e.addEventListener("click",async()=>{const t=e.dataset.token;await r.player.select([t],!0).catch(()=>{});const o=await L(),i=re(o,t),m=(await f()).get(t);i&&i.grupo===o.detentor&&!i.agiu&&$(k(m),await y())&&await W(c=>fe(c,t)),n()})),(Q=document.querySelector(".opcoes"))==null||Q.addEventListener("toggle",e=>{Z=e.target.open}),(F=document.getElementById("ativar"))==null||F.addEventListener("click",async()=>{const e=await r.player.getSelection();if(!(e!=null&&e.length)){d="Selecione um token primeiro.",n();return}await r.scene.items.updateItems(e,t=>{for(const o of t)o.layer==="CHARACTER"&&!o.metadata[R]&&(o.metadata[R]={...se})}),d="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",n()}),(J=document.getElementById("remover-recursos"))==null||J.addEventListener("click",async()=>{const e=await r.player.getSelection();if(!(e!=null&&e.length)){d="Selecione um token primeiro.",n();return}await r.scene.items.updateItems(e,t=>{for(const o of t)delete o.metadata[R]}),d="Recursos removidos do token.",n()})}r.onReady(async()=>{await n(),r.scene.onMetadataChange(()=>{n()}),r.scene.items.onChange(()=>{n()}),r.player.onChange(()=>{n()}),r.party.onChange(()=>{n()}),r.scene.onReadyChange(s=>{s&&n()})});
