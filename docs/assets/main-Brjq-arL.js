import{O as s,C as L,s as te}from"./recursos-kQA2bVeb.js";/* empty css               */import{l as R,t as y,q as E,p as v,d as $,r as f,g as ne,a as J,h as ie,i as re,R as K,o as se,j as ce,k as de,m as le,v as me,c as ue,n as pe,f as ge,s as ve}from"./combate-BRpPyuFp.js";const I=document.getElementById("app");document.body.classList.add("painel-iniciativa");let T="aliados",c="",W=0,X=!1;function u(d){return d.replace(/[&<>\"']/g,k=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[k])}function $e(d,k){var b;const a=d&&d.type==="IMAGE"?(b=d.image)==null?void 0:b.url:void 0;return a?`<img class="retrato" src="${u(a)}" alt="" />`:`<span class="retrato retrato-letra">${u(k.slice(0,1).toUpperCase())}</span>`}async function n(){var O,M,G,V,z,H,N,U,_,x,Q;const d=++W,k=((O=document.querySelector(".lista-combate"))==null?void 0:O.scrollTop)??0,[a,b,S,Y]=await Promise.all([R(),y(),E(),s.player.getSelection()]);if(d!==W)return;const p=S.papel==="GM",Z=new Set(Y??[]),A=a.agindoId?b.get(a.agindoId):void 0,C=!!a.agindoId&&v($(A),S),ee=a.fase==="combate"?`Rodada ${a.rodada} · Iniciativa: <strong>${a.detentor?f(a.detentor):"—"}</strong>`:a.fase==="encerrado"?`Combate encerrado (rodada ${a.rodada})`:"Preparando combate",m=(e,t,o,i,l="")=>`<button class="controle ${l}" id="${e}" ${o?"":"disabled"}
       title="${u(i)}">${t}</button>`,ae=`
    <div class="controles">
      ${a.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(e=>`
            <button class="segmento ${T===e?"ativo":""}"
              data-detentor="${e}" ${p?"":"disabled"}
              title="${f(e)} abrem com a iniciativa">${f(e)}</button>`).join("")}
        </span>
        ${m("iniciar","▶ Iniciar",p&&a.participantes.length>0,p?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal")}
      `:m("iniciar","▶ Iniciar",!1,"Combate já iniciado")}
      ${m("reiniciar","↺ Reiniciar",p&&a.participantes.length>0,"Voltar à rodada 1 mantendo participantes e grupos")}
      ${m("encerrar","■ Encerrar",p&&a.fase!=="encerrado","Sair de combate e remover os círculos, sem apagar recursos")}
      ${m("passar-turno","Passar turno",C,a.agindoId?"Encerra o turno; o grupo continua escolhendo":"Selecione um token com círculo para ele agir")}
      ${m("voltar-turno","↩ Voltar turno",p&&a.pilha.length>0,"Desfaz a última transição, inclusive a virada de rodada")}
    </div>
    ${a.fase==="combate"?`
    <div class="acoes-turno">
      ${m("passar-iniciativa","Passar iniciativa",C,"Terminou: o mesmo grupo continua escolhendo quem age","passar")}
      ${m("perder-iniciativa","Perder iniciativa",C,"Quebrou: o outro grupo passa a escolher quem age","perder")}
    </div>
    <p class="dica-turno">${a.agindoId?`Agindo: <strong>${u((A==null?void 0:A.name)||"Token")}</strong>`:"Grupo com a iniciativa escolhe quem age — selecione um token com círculo."}</p>`:""}`,B=e=>{const{podemAgir:t,total:o}=ie(a,e),i=a.fase==="combate"&&a.detentor===e,l=a.participantes.filter(r=>r.grupo===e).map(r=>{const h=b.get(r.tokenId),q=(h==null?void 0:h.name)||"Token removido",P=re(a,r.tokenId),oe=v($(h),S),F=se(e);return`
        <div class="linha-participante estado-${P} ${Z.has(r.tokenId)?"selecionado":""}"
             data-token="${r.tokenId}" title="${u(q)} — ${K[P]}">
          ${$e(h,q)}
          <span class="nome">${u(q)}</span>
          <span class="estado">${K[P]}</span>
          ${oe?`<button class="mini" data-mover="${r.tokenId}:${F}"
              title="Mover para ${f(F)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${r.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
        </div>`}).join("");return`
    <section class="grupo ${i?"detem":""}">
      <h2>${f(e)} <span class="contador">${t}/${o} podem agir</span>
        ${i?'<span class="selo">iniciativa</span>':""}</h2>
      ${l||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`},j=a.historico.slice(-4).reverse().map(e=>`<li>${u(e)}</li>`).join("");I.innerHTML=`
  <div class="painel">
    <header class="topo">
      <div class="titulo"><span>Degraus de Dados</span><span class="estado-combate">${ee}</span></div>
      ${ae}
      ${c?`<div class="mensagem">${u(c)}</div>`:""}
    </header>
    <main class="lista-combate">
      ${a.participantes.length===0?`
        <p class="vazio grande">Selecione os tokens no mapa, abra o menu do Owlbear
        e use <strong>Adicionar à iniciativa</strong>. Todos entram como Ameaças;
        depois mova os personagens para Aliados aqui.</p>`:""}
      ${B("aliados")}
      ${B("ameacas")}
      ${j?`<ul class="historico">${j}</ul>`:""}
      <details class="opcoes" ${X?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <p>Recursos no token (Etapa 1): selecionar um token abre PV acima,
        PM abaixo e PA/PAr à direita. Clique no número, digite <strong>-3</strong>
        e Enter. Dono do token é quem detém a ficha.</p>
        ${p?`
        <div class="linha">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>`:"<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>"}
      </details>
    </main>
  </div>`;const D=document.querySelector(".lista-combate");D&&(D.scrollTop=k);const g=async(e,t)=>{c=await J(e)?"":t,n()};I.querySelectorAll("[data-detentor]").forEach(e=>e.addEventListener("click",()=>{T=e.dataset.detentor,n()})),(M=document.getElementById("iniciar"))==null||M.addEventListener("click",()=>g(e=>ce(e,T),"Não dá para iniciar: o grupo escolhido está vazio.")),(G=document.getElementById("reiniciar"))==null||G.addEventListener("click",()=>g(de,"Nada para reiniciar.")),(V=document.getElementById("encerrar"))==null||V.addEventListener("click",()=>g(le,"Combate já encerrado.")),(z=document.getElementById("voltar-turno"))==null||z.addEventListener("click",()=>g(me,"Nada para voltar."));const w=e=>async()=>{const t=await R();if(!t.agindoId){c="Selecione um token com círculo primeiro.",n();return}const o=(await y()).get(t.agindoId);if(!v($(o),await E())){c="Só o dono do token ou o mestre conclui este turno.",n();return}g(i=>i.agindoId?ue(i,i.agindoId,e,(o==null?void 0:o.name)||"Token"):null,"Este turno já foi concluído.")};(H=document.getElementById("passar-turno"))==null||H.addEventListener("click",w("passar")),(N=document.getElementById("passar-iniciativa"))==null||N.addEventListener("click",w("passar")),(U=document.getElementById("perder-iniciativa"))==null||U.addEventListener("click",w("perder")),I.querySelectorAll("[data-mover]").forEach(e=>e.addEventListener("click",async t=>{t.stopPropagation();const[o,i]=e.dataset.mover.split(":"),l=(await y()).get(o);if(!v($(l),await E())){c="Só o dono do token ou o mestre move este token.",n();return}g(r=>pe(r,o,i),"Token já está nesse grupo.")})),I.querySelectorAll("[data-remover]").forEach(e=>e.addEventListener("click",async t=>{t.stopPropagation();const o=e.dataset.remover,i=(await y()).get(o);if(!v($(i),await E())){c="Só o dono do token ou o mestre remove este token.",n();return}g(l=>ge(l,[o]),"Token já saiu da iniciativa.")})),I.querySelectorAll(".linha-participante").forEach(e=>e.addEventListener("click",async()=>{const t=e.dataset.token;await s.player.select([t],!0).catch(()=>{});const o=await R(),i=ne(o,t),l=(await y()).get(t);i&&i.grupo===o.detentor&&!i.agiu&&v($(l),await E())&&await J(r=>ve(r,t)),n()})),(_=document.querySelector(".opcoes"))==null||_.addEventListener("toggle",e=>{X=e.target.open}),(x=document.getElementById("ativar"))==null||x.addEventListener("click",async()=>{const e=await s.player.getSelection();if(!(e!=null&&e.length)){c="Selecione um token primeiro.",n();return}await s.scene.items.updateItems(e,t=>{for(const o of t)o.layer==="CHARACTER"&&!o.metadata[L]&&(o.metadata[L]={...te})}),c="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",n()}),(Q=document.getElementById("remover-recursos"))==null||Q.addEventListener("click",async()=>{const e=await s.player.getSelection();if(!(e!=null&&e.length)){c="Selecione um token primeiro.",n();return}await s.scene.items.updateItems(e,t=>{for(const o of t)delete o.metadata[L]}),c="Recursos removidos do token.",n()})}s.onReady(async()=>{await n(),s.scene.onMetadataChange(()=>{n()}),s.scene.items.onChange(()=>{n()}),s.player.onChange(()=>{n()}),s.party.onChange(()=>{n()}),s.scene.onReadyChange(d=>{d&&n()})});
