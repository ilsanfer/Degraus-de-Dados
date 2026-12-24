import{O as i,a as ta,P as ga,i as q,D as va,r as $a}from"./recursos-Drre0og0.js";/* empty css               */import{l as B,m as E,q as A,p as k,d as b,e as I,o as fa,v as ha,j as ka,a as na,r as ba,t as ya,u as Ea,w as Aa,x as Ia,y as Pa,z as wa,R as sa,c as Ca,A as La,B as Sa,C as Ma,D as Ra,E as qa,i as Ba,s as Ta}from"./combate-XFbwT_11.js";const P=document.getElementById("app");document.body.classList.add("painel-iniciativa");let T="aliados",d="",ia=0,ra=!1,O=-1,j=null;async function ca(n){if(!ba(n.revisao,O))return;O=Math.max(O,n.revisao);const l=ya(n);l!==j&&(j=l,await i.action.setBadgeText(l).catch(()=>{j=null}))}function f(n){return n.replace(/[&<>\"']/g,l=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[l])}function Oa(n,l){var u;const e=n&&n.type==="IMAGE"?(u=n.image)==null?void 0:u.url:void 0;return e?`<img class="retrato" src="${f(e)}" alt="" />`:`<span class="retrato retrato-letra">${f(l.slice(0,1).toUpperCase())}</span>`}function ja(n){const l=(u,p,h,r)=>`
    <span class="mini-recurso" title="${r} ${p}/${h}">
      <span class="mini-trilha"><span class="mini-preenchimento ${u}"
        style="width:${Math.round($a(p,h)*100)}%"></span></span>
      <span class="mini-numero">${p}/${h}</span>
    </span>`,e=(u,p,h,r)=>`<span class="mini-pips" title="${r} ${u}/${p}">${Array.from({length:Math.min(p,6)},(D,w)=>`<span class="mini-pip ${h} ${w<u?"aceso":""}"></span>`).join("")}</span>`;return`<span class="recursos-linha">
    ${l("pv",n.pv,n.pvMax,"PV")}${l("pm",n.pm,n.pmMax,"PM")}
    ${e(n.pa,n.paMax,"pa","PA")}${e(n.par,n.parMax,"par","PAr")}
  </span>`}async function s(){var G,H,U,_,F,Q,J,K,W,X,Y,Z,aa;const n=++ia,l=((G=document.querySelector(".lista-combate"))==null?void 0:G.scrollTop)??0,[e,u,p,h]=await Promise.all([B(),E(),A(),i.player.getSelection()]);if(n!==ia)return;ca(e);const r=p.papel==="GM",D=new Set(h??[]),w=a=>{var o;return Ea(((o=u.get(a))==null?void 0:o.visible)??!0,p.papel)},L={...e,participantes:e.participantes.filter(a=>w(a.tokenId))},C=e.agindoId?u.get(e.agindoId):void 0,da=e.agindoId?w(e.agindoId):!1,V=!!e.agindoId&&k(b(C),p),la=e.fase==="combate"?`Rodada ${e.rodada} · <strong>${e.detentor?I(e.detentor):"—"}</strong>`:e.fase==="encerrado"?`Encerrado (rodada ${e.rodada})`:"Preparando",g=(a,o,t,c,v="")=>`<button class="controle ${v}" id="${a}" ${t?"":"disabled"}
       title="${f(c)}" aria-label="${f(c)}">${o}</button>`,pa=`
    <div class="controles">
      ${e.fase!=="combate"?`
        <span class="segmentado" role="group" aria-label="Grupo que abre o combate">
          ${["aliados","ameacas"].map(a=>`
            <button class="segmento ${T===a?"ativo":""}"
              data-detentor="${a}" ${r?"":"disabled"}
              title="${I(a)} abrem com a iniciativa">${I(a)}</button>`).join("")}
        </span>
        ${g("iniciar","▶",r&&e.participantes.length>0,r?"Iniciar combate com o grupo escolhido":"Só o mestre inicia o combate","principal icone")}
      `:""}
      ${g("preparar","⚙ Preparar",r&&e.fase!=="combate",e.fase==="combate"?"Em combate não prepara (sem reforço nesta etapa)":"Puxar todos os tokens da cena: mestre → Ameaças, jogadores → Aliados, com recursos")}
      ${g("reiniciar","↺",r&&e.participantes.length>0,"Reiniciar: voltar à rodada 1 mantendo participantes e grupos","icone")}
      ${g("encerrar","■",r&&e.fase!=="encerrado","Encerrar: sair de combate e remover as luzes, sem apagar recursos","icone")}
      ${g("voltar-turno","↩",r&&e.pilha.length>0,"Voltar turno: desfaz a última transição, inclusive a virada de rodada e o fôlego","icone")}
      ${g("log","📜",!0,"Mostrar/ocultar o log da rodada","icone")}
      ${g("fechar","✕",!0,"Fechar o painel","icone")}
    </div>
    ${e.fase==="combate"?`
    <div class="acoes-turno">
      ${g("passar-iniciativa","Passar iniciativa",V,"Terminou: fôlego recupera PA/PAr e o mesmo grupo continua escolhendo","passar")}
      ${g("perder-iniciativa","Perder iniciativa",V,"Quebrou: fôlego recupera PA/PAr e o outro grupo passa a escolher","perder")}
    </div>
    <p class="dica-turno">${e.agindoId?`Agindo: <strong>${da?f((C==null?void 0:C.name)||"Token"):"—"}</strong>`:"Grupo com a iniciativa escolhe — selecione um token com luz."}</p>`:""}`,z=a=>{const{podemAgir:o,total:t}=Aa(L,a),c=e.fase==="combate"&&e.detentor===a,v=L.participantes.filter(m=>m.grupo===a).map(m=>{const $=u.get(m.tokenId),M=($==null?void 0:$.name)||"Token removido",R=Ia(e,m.tokenId),ma=k(b($),p),ea=La(a),oa=Pa(a,p.papel)?wa($):null,ua=$&&!$.visible?'<span class="oculto" title="Oculto para os jogadores">👁‍🗨</span>':"";return`
        <div class="linha-participante estado-${R} ${D.has(m.tokenId)?"selecionado":""}"
             data-token="${m.tokenId}" title="${f(M)} — ${sa[R]}">
          ${Oa($,M)}
          <span class="nome-bloco"><span class="nome">${f(M)} ${ua}</span>
          ${oa?ja(oa):""}</span>
          <span class="estado">${sa[R]}</span>
          ${ma?`<button class="mini" data-mover="${m.tokenId}:${ea}"
              title="Mover para ${I(ea)} (mantém o já agiu)">⇄</button>
            <button class="mini" data-remover="${m.tokenId}"
              title="Remover da iniciativa (não apaga o token)">×</button>`:""}
        </div>`}).join("");return`
    <section class="grupo ${c?"detem":""}">
      <h2>${I(a)} <span class="contador">${o}/${t}</span>
        ${c?'<span class="selo">iniciativa</span>':""}</h2>
      ${v||'<p class="vazio">Ninguém aqui ainda.</p>'}
    </section>`};P.innerHTML=`
  <div class="painel">
    <header class="topo">
      <div class="titulo"><span>Degraus de Dados</span><span class="estado-combate">${la}</span></div>
      ${pa}
      ${d?`<div class="mensagem">${f(d)}</div>`:""}
    </header>
    <main class="lista-combate">
      ${L.participantes.length===0?`
        <p class="vazio grande">${r?`Use <strong>⚙ Preparar</strong> para puxar todos os tokens da cena
             (mestre → Ameaças, jogadores → Aliados), ou selecione tokens e use
             <strong>Adicionar à iniciativa</strong> no menu do Owlbear.`:"Nenhum participante visível ainda."}</p>`:""}
      ${z("aliados")}
      ${z("ameacas")}
      <details class="opcoes" ${ra?"open":""}>
        <summary>☰ Opções do plugin</summary>
        <p>Recursos no token: selecionar abre PV acima, PM abaixo e PA/PAr à
        direita — clique no número, digite <strong>-3</strong> e Enter. Dono do
        token é quem detém a ficha. Ao passar/perder o turno, o fôlego de
        combate recupera PA/PAr cheios de quem agiu.</p>
        ${r?`
        <div class="linha">
          <button class="controle" id="ativar">Ativar recursos no selecionado</button>
          <button class="controle" id="remover-recursos">Remover recursos</button>
        </div>`:"<p>Você comanda o token do qual é dono; o mestre comanda todos.</p>"}
      </details>
    </main>
  </div>`;const x=document.querySelector(".lista-combate");x&&(x.scrollTop=l);const S=async(a,o)=>{a&&await ca(a),d=a?"":o,s()},y=async(a,o)=>S(await na(a),o);P.querySelectorAll("[data-detentor]").forEach(a=>a.addEventListener("click",()=>{T=a.dataset.detentor,s()})),(H=document.getElementById("iniciar"))==null||H.addEventListener("click",()=>y(a=>Sa(a,T),"Não dá para iniciar: o grupo escolhido está vazio.")),(U=document.getElementById("preparar"))==null||U.addEventListener("click",async()=>{const a=await fa().catch(()=>null);if(a){const o=a.participantes.filter(t=>t.grupo==="aliados").length;d=`Preparado: ${o} Aliado(s), ${a.participantes.length-o} Ameaça(s), todos com recursos.`,s()}else d="Nada para preparar (sem tokens na cena ou combate em andamento).",s()}),(_=document.getElementById("reiniciar"))==null||_.addEventListener("click",()=>y(Ma,"Nada para reiniciar.")),(F=document.getElementById("encerrar"))==null||F.addEventListener("click",()=>y(Ra,"Combate já encerrado.")),(Q=document.getElementById("voltar-turno"))==null||Q.addEventListener("click",async()=>S(await ha(),"Nada para voltar.")),(J=document.getElementById("log"))==null||J.addEventListener("click",()=>i.broadcast.sendMessage(ta,{tipo:"log-alternar"},{destination:"LOCAL"}).catch(()=>{})),(K=document.getElementById("fechar"))==null||K.addEventListener("click",async()=>{await i.broadcast.sendMessage(ta,{tipo:"painel-fechar"},{destination:"LOCAL"}).catch(()=>{}),await i.popover.close(ga).catch(()=>{})});const N=a=>async()=>{const o=await B();if(!o.agindoId){d="Selecione um token com luz primeiro.",s();return}const t=(await E()).get(o.agindoId);if(!k(b(t),await A())){d="Só o dono do token ou o mestre conclui este turno.",s();return}S(await Ca(o.agindoId,a,(t==null?void 0:t.name)||"Token"),"Este turno já foi concluído.")};(W=document.getElementById("passar-iniciativa"))==null||W.addEventListener("click",N("passar")),(X=document.getElementById("perder-iniciativa"))==null||X.addEventListener("click",N("perder")),P.querySelectorAll("[data-mover]").forEach(a=>a.addEventListener("click",async o=>{o.stopPropagation();const[t,c]=a.dataset.mover.split(":"),v=(await E()).get(t);if(!k(b(v),await A())){d="Só o dono do token ou o mestre move este token.",s();return}y(m=>qa(m,t,c),"Token já está nesse grupo.")})),P.querySelectorAll("[data-remover]").forEach(a=>a.addEventListener("click",async o=>{o.stopPropagation();const t=a.dataset.remover,c=(await E()).get(t);if(!k(b(c),await A())){d="Só o dono do token ou o mestre remove este token.",s();return}y(v=>Ba(v,[t]),"Token já saiu da iniciativa.")})),P.querySelectorAll(".linha-participante").forEach(a=>a.addEventListener("click",async()=>{const o=a.dataset.token;await i.player.select([o],!0).catch(()=>{});const t=await B(),c=ka(t,o),v=(await E()).get(o);c&&c.grupo===t.detentor&&!c.agiu&&k(b(v),await A())&&await na(m=>Ta(m,o)),s()})),(Y=document.querySelector(".opcoes"))==null||Y.addEventListener("toggle",a=>{ra=a.target.open}),(Z=document.getElementById("ativar"))==null||Z.addEventListener("click",async()=>{const a=await i.player.getSelection();if(!(a!=null&&a.length)){d="Selecione um token primeiro.",s();return}await i.scene.items.updateItems(a,o=>{for(const t of o)t.layer==="CHARACTER"&&!t.metadata[q]&&(t.metadata[q]={...va})}),d="Recursos ativados: 15 PV, 8 PM, 2 PA, 1 PAr.",s()}),(aa=document.getElementById("remover-recursos"))==null||aa.addEventListener("click",async()=>{const a=await i.player.getSelection();if(!(a!=null&&a.length)){d="Selecione um token primeiro.",s();return}await i.scene.items.updateItems(a,o=>{for(const t of o)delete t.metadata[q]}),d="Recursos removidos do token.",s()})}i.onReady(async()=>{await s(),i.scene.onMetadataChange(()=>{s()}),i.scene.items.onChange(()=>{s()}),i.player.onChange(()=>{s()}),i.party.onChange(()=>{s()}),i.scene.onReadyChange(n=>{n&&s()})});
