import{O as r,a as se,b as T,D as $e,f as he}from"./recursos-Cj7ERXW0.js";/* empty css               */import{l as q,m as E,q as I,p as b,d as k,a as P,o as fe,v as be,f as ke,b as re,r as ye,t as Ae,u as Ee,w as Ie,x as Pe,y as we,z as Ce,R as ie,c as Le,A as Se,B as Me,C as Re,D as Te,E as qe,e as De,s as Be}from"./combate-1KvRe_JW.js";const y=document.getElementById("app");document.body.classList.add("painel-iniciativa");function ze(){y.innerHTML=`
  <div class="painel">
    <header class="topo">
      <div class="titulo"><span>Degraus de Dados</span>
      <span class="estado-combate">Carregando…</span></div>
    </header>
    <main class="lista-combate"><p class="vazio grande">Lendo a cena…</p></main>
  </div>`}ze();let D="aliados",l="",ce=0,de=!1,B=-1,z=null;async function le(t){if(!ye(t.revisao,B))return;B=Math.max(B,t.revisao);const i=Ae(t);i!==z&&(z=i,await r.action.setBadgeText(i).catch(()=>{z=null}))}function h(t){return t.replace(/[&<>\"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i])}function Oe(t,i){var u;const a=t&&t.type==="IMAGE"?(u=t.image)==null?void 0:u.url:void 0;return a?`<img class="retrato" src="${h(a)}" alt="" />`:`<span class="retrato retrato-letra">${h(i.slice(0,1).toUpperCase())}</span>`}function je(t){const i=(u,p,f,c)=>`
    <span class="mini-recurso" title="${c} ${p}/${f}">
      <span class="mini-trilha"><span class="mini-preenchimento ${u}"
        style="width:${Math.round(he(p,f)*100)}%"></span></span>
      <span class="mini-numero">${p}/${f}</span>
    </span>`,a=(u,p,f,c)=>`<span class="mini-pips" title="${c} ${u}/${p}">${Array.from({length:Math.min(p,6)},(V,w)=>`<span class="mini-pip ${f} ${w<u?"aceso":""}"></span>`).join("")}</span>`;return`<span class="recursos-linha">
    ${i("pv",t.pv,t.pvMax,"PV")}${i("pm",t.pm,t.pmMax,"PM")}
    ${a(t.pa,t.paMax,"pa","PA")}${a(t.par,t.parMax,"par","PAr")}
  </span>`}async function Ve(){var U,_,F,Q,J,K,W,X,Y,Z,ee,ae,oe;const t=++ce,i=((U=document.querySelector(".lista-combate"))==null?void 0:U.scrollTop)??0,[a,u,p,f]=await Promise.all([q(),E(),I(),r.player.getSelection()]);if(t!==ce)return;le(a);const c=p.papel==="GM",V=new Set(f??[]),w=e=>{var o;return Ee(((o=u.get(e))==null?void 0:o.visible)??!0,p.papel)},L={...a,participantes:a.participantes.filter(e=>w(e.tokenId))},C=a.agindoId?u.get(a.agindoId):void 0,pe=a.agindoId?w(a.agindoId):!1,x=!!a.agindoId&&b(k(C),p),me=a.fase==="combate"?`Rodada ${a.rodada} · <strong>${a.detentor?P(a.detentor):"—"}</strong>`:a.fase==="encerrado"?`Encerrado (rodada ${a.rodada})`:"Preparando",g=(e,o,n,d,v="")=>`<button class="controle ${v}" id="${e}" ${n?"":"disabled"}
       title="${h(d)}" aria-label="${h(d)}">${o}</button>`,ue=`
    <div class="controles">
      ${a.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(e=>`
            <button class="segmento ${D===e?"ativo":""}"
              data-detentor="${e}" ${c?"":"disabled"}
              title="${P(e)} abrem com a iniciativa">${P(e)}</button>`).join("")}
        </span>
        ${g("iniciar","▶",c&&a.participantes.length>0,c?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal icone")}
      `:""}
      ${g("preparar","⚙ Preparar",c&&a.fase!=="combate",a.fase==="combate"?"Em combate não prepara (sem reforço nesta etapa)":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos")}
      ${g("reiniciar","↺",c&&a.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${g("encerrar","■",c&&a.fase!=="encerrado","Encerrar: sair de combate e remover as luzes, sem apagar recursos","icone")}
      ${g("voltar-turno","↩",c&&a.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
      ${g("log","📜",!0,"Mostrar/ocultar o log da rodada","icone")}
      ${g("fechar","✕",!0,"Fechar o painel","icone")}
    </div>
    ${a.fase==="combate"?`
    <div class="acoes-turno">
      ${g("passar-iniciativa","Passar iniciativa",x,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${g("perder-iniciativa","Perder iniciativa",x,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${a.agindoId?`Agindo: <strong>${pe?h((C==null?void 0:C.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com luz."}</p>`:""}`,G=e=>{const{podemAgir:o,total:n}=Ie(L,e),d=a.fase==="combate"&&a.detentor===e,v=L.participantes.filter(m=>m.grupo===e).map(m=>{const $=u.get(m.tokenId),M=($==null?void 0:$.name)||"Token removido",R=Pe(a,m.tokenId),ge=b(k($),p),te=Se(e),ne=we(e,p.papel)?Ce($):null,ve=$&&!$.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${R} ${V.has(m.tokenId)?"selecionado":""}"
             data-token="${m.tokenId}" title="${h(M)} — ${ie[R]}">
          ${Oe($,M)}
          <span class="nome-bloco"><span class="nome">${h(M)} ${ve}</span>
          ${ne?je(ne):""}</span>
          <span class="estado">${ie[R]}</span>
          ${ge?`<button class="mini" data-mover="${m.tokenId}:${te}"
              title="Mover para ${P(te)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${m.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
        </div>`}).join("");return`
    <section class="grupo ${d?"detem":""}">
      <h2>${P(e)} <span class="contador">${o}/${n}</span>
        ${d?'<span class="selo">iniciativa</span>':""}</h2>
      ${v||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`};y.innerHTML=`
  <div class="painel">
    <header class="topo">
      <div class="titulo"><span>Degraus de Dados</span><span class="estado-combate">${me}</span></div>
      ${ue}
      ${l?`<div class="mensagem">${h(l)}</div>`:""}
    </header>
    <main class="lista-combate">
      ${L.participantes.length===0?`
        <p class="vazio grande">${c?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${G("aliados")}
      ${G("ameacas")}
      <details class="opcoes" ${de?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <p>Recursos no token: selecionar abre PV acima, PM abaixo e PA/PAr à
        direita — clique no número, digite <strong>-3</strong> e Enter. Dono do
        token é quem detém a ficha. Ao passar/perder o turno, o fôlego de
        combate recupera PA/PAr cheios de quem agiu.</p>
        ${c?`
        <div class="linha">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>`:"<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>"}
      </details>
    </main>
  </div>`;const N=document.querySelector(".lista-combate");N&&(N.scrollTop=i);const S=async(e,o)=>{e&&await le(e),l=e?"":o,s()},A=async(e,o)=>S(await re(e),o);y.querySelectorAll("[data-detentor]").forEach(e=>e.addEventListener("click",()=>{D=e.dataset.detentor,s()})),(_=document.getElementById("iniciar"))==null||_.addEventListener("click",()=>A(e=>Me(e,D),"Não dá para iniciar: o grupo escolhido está vazio.")),(F=document.getElementById("preparar"))==null||F.addEventListener("click",async()=>{const e=await fe().catch(()=>null);if(e){const o=e.participantes.filter(n=>n.grupo==="aliados").length;l=`Preparado: ${o} Aliado(s), ${e.participantes.length-o} Ameaça(s), todos com recursos.`,s()}else l="Nada para preparar (sem tokens na cena ou combate em andamento).",s()}),(Q=document.getElementById("reiniciar"))==null||Q.addEventListener("click",()=>A(Re,"Nada para reiniciar.")),(J=document.getElementById("encerrar"))==null||J.addEventListener("click",()=>A(Te,"Combate já encerrado.")),(K=document.getElementById("voltar-turno"))==null||K.addEventListener("click",async()=>S(await be(),"Nada para voltar.")),(W=document.getElementById("log"))==null||W.addEventListener("click",()=>r.broadcast.sendMessage(se,{tipo:"log-alternar"},{destination:"LOCAL"}).catch(()=>{})),(X=document.getElementById("fechar"))==null||X.addEventListener("click",async()=>{await r.broadcast.sendMessage(se,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{})});const H=e=>async()=>{const o=await q();if(!o.agindoId){l="Selecione um token com luz primeiro.",s();return}const n=(await E()).get(o.agindoId);if(!b(k(n),await I())){l="Só o dono do token ou o mestre conclui este turno.",s();return}S(await Le(o.agindoId,e,(n==null?void 0:n.name)||"Token"),"Este turno já foi concluído.")};(Y=document.getElementById("passar-iniciativa"))==null||Y.addEventListener("click",H("passar")),(Z=document.getElementById("perder-iniciativa"))==null||Z.addEventListener("click",H("perder")),y.querySelectorAll("[data-mover]").forEach(e=>e.addEventListener("click",async o=>{o.stopPropagation();const[n,d]=e.dataset.mover.split(":"),v=(await E()).get(n);if(!b(k(v),await I())){l="Só o dono do token ou o mestre move este token.",s();return}A(m=>qe(m,n,d),"Token já está nesse grupo.")})),y.querySelectorAll("[data-remover]").forEach(e=>e.addEventListener("click",async o=>{o.stopPropagation();const n=e.dataset.remover,d=(await E()).get(n);if(!b(k(d),await I())){l="Só o dono do token ou o mestre remove este token.",s();return}A(v=>De(v,[n]),"Token já saiu da iniciativa.")})),y.querySelectorAll(".linha-participante").forEach(e=>e.addEventListener("click",async()=>{const o=e.dataset.token;await r.player.select([o],!0).catch(()=>{});const n=await q(),d=ke(n,o),v=(await E()).get(o);d&&d.grupo===n.detentor&&!d.agiu&&b(k(v),await I())&&await re(m=>Be(m,o)),s()})),(ee=document.querySelector(".opcoes"))==null||ee.addEventListener("toggle",e=>{de=e.target.open}),(ae=document.getElementById("ativar"))==null||ae.addEventListener("click",async()=>{const e=await r.player.getSelection();if(!(e!=null&&e.length)){l="Selecione um token primeiro.",s();return}await r.scene.items.updateItems(e,o=>{for(const n of o)n.layer==="CHARACTER"&&!n.metadata[T]&&(n.metadata[T]={...$e})}),l="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",s()}),(oe=document.getElementById("remover-recursos"))==null||oe.addEventListener("click",async()=>{const e=await r.player.getSelection();if(!(e!=null&&e.length)){l="Selecione um token primeiro.",s();return}await r.scene.items.updateItems(e,o=>{for(const n of o)delete n.metadata[T]}),l="Recursos removidos do token.",s()})}let O=0,j=null;async function s(){try{await Promise.race([Ve(),new Promise((t,i)=>setTimeout(()=>i(new Error("leitura demorou")),3e3))]),O=0}catch(t){console.error("Degraus: painel não desenhou, tentará de novo",t),O<10&&j===null&&(O+=1,j=setTimeout(()=>{j=null,s()},600))}}r.onReady(()=>{r.scene.onMetadataChange(()=>{s()}),r.scene.items.onChange(()=>{s()}),r.player.onChange(()=>{s()}),r.party.onChange(()=>{s()}),r.scene.onReadyChange(t=>{t&&s()}),s()});
