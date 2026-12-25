import "./estilo-mesa.css";
import {
  COR_NUMERO, CORES_DEGRAU, DURACAO_ANIMACAO_MS, escurecerCor,
  girarVec, lugaresDados, malhaDoDado, posicaoNumeroD4, trajetoriaDado,
  type Quat, type Vec3,
} from "./rolador";
import { escaparHtml } from "./texto";

/**
 * Rolagem visível na mesa (v0.13.0): modal tela cheia transparente,
 * sem fundo e sem capturar cliques — os dados rolam sobre o mapa,
 * sem bandeja. Renderização Canvas 2D da malha poliédrica verdadeira
 * (pré-computada): só faces viradas para a câmera, ordenadas por
 * profundidade, fundo sombreado pela normal, número PRETO puro.
 * Sem sombra projetada. A trajetória vem da física de rolador.ts
 * (passo fixo, impulso de contato); aqui só se desenha o quadro.
 */
const parametros = new URLSearchParams(location.search);
const dados = (parametros.get("dados") ?? "").split(",")
  .map((parte) => {
    const [faces, valor] = parte.split(":").map(Number);
    return { faces, valor };
  })
  .filter((d) => CORES_DEGRAU[d.faces] && d.valor >= 1 && d.valor <= d.faces)
  .slice(0, 12); // teto defensivo (revisão P0 9)
const rotulo = parametros.get("rotulo") ?? "";
const total = parametros.get("total") ?? "";
const grau = parametros.get("grau") ?? "";
const detalhe = parametros.get("detalhe") ?? "";
const corGrau = parametros.get("cor") ?? "";
const topoNotificacao = Math.max(0,
  Number(parametros.get("topo")) || 170);
const app = document.getElementById("app")!;

const escapar = escaparHtml;

// Notificação no centro superior: quem rolou/atributo, resultado
// e grau (avulsa sem CD: só resultado). Fica 5 s após assentar e some (o fundo fecha o
// modal); nova rolagem substitui e reinicia. Texto puro.
app.innerHTML = `<div class="mesa-rolagem">
  <div class="mesa-notificacao" style="top:${topoNotificacao}px">
    ${rotulo ? `<div class="mesa-quem">${escapar(rotulo)}</div>` : ""}
    ${total ? `<div class="mesa-resultado">${escapar(total)}${
      grau ? ` · <span style="color:${escapar(corGrau)}">${escapar(grau)}</span>` : ""
    }</div>` : ""}
    ${detalhe ? `<div class="mesa-detalhe">${escapar(detalhe)}</div>` : ""}
  </div>
  <canvas class="mesa-canvas"></canvas>
</div>`;

const canvas = app.querySelector<HTMLCanvasElement>(".mesa-canvas")!;
const ctx = canvas.getContext("2d")!;
let largura = window.innerWidth, altura = window.innerHeight;
const dpr = Math.min(window.devicePixelRatio || 1, 2);
const dimensionar = () => {
  largura = window.innerWidth; altura = window.innerHeight;
  canvas.width = largura * dpr;
  canvas.height = altura * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
};
dimensionar();
// Redimensionar a janela no meio da rolagem (revisão P2 31):
// canvas e lugares acompanham em vez de desenhar fora da tela.
window.addEventListener("resize", () => {
  dimensionar();
  lugares = lugaresDados(largura, altura, dados.length);
});

// Semente determinística: todos os clientes veem a mesma trajetória.
const sementeBase = [...`${rotulo}|${total}|${grau}`]
  .reduce((s, c) => (Math.imul(s, 31) + c.charCodeAt(0)) >>> 0, 7);
const trajetorias = dados.map((d, i) =>
  trajetoriaDado(d.faces, d.valor, sementeBase + i * 104729));
const duracao = Math.max(DURACAO_ANIMACAO_MS,
  ...trajetorias.map((t) => t.duracaoMs));

// Dados contidos na área direita da tela (0.0.13): grade de
// lugares dentro de x 66–96%, y 24–70% da janela.
let lugares = lugaresDados(largura, altura, dados.length);
const LUZ: Vec3 = [0.45, 0.8, 0.55];
const VISTA: Vec3 = [0, 0.36, 0.93];

function desenharDado(
  faces: number, centroX: number, baseY: number, ESCALA: number,
  px: number, py: number, pz: number, q: Quat,
): void {
  const malha = malhaDoDado(faces);
  const cor = CORES_DEGRAU[faces];
  // Vértices girados uma vez por quadro (malha pré-computada).
  const girados = malha.vertices.map((v) => girarVec(q, v));
  const projetar = (v: Vec3): [number, number] => [
    centroX + (px + v[0]) * ESCALA,
    baseY - (py + v[1]) * ESCALA + (pz + v[2]) * ESCALA * 0.38,
  ];
  const visiveis = malha.listaFaces
    .map((face) => {
      const normal = girarVec(q, face.normal);
      const centroide = girarVec(q, face.centroide);
      return { face, normal, centroide };
    })
    .filter(({ normal }) =>
      normal[0] * VISTA[0] + normal[1] * VISTA[1] + normal[2] * VISTA[2] > 0.02)
    .sort((a, b) =>
      (a.centroide[2] + a.centroide[1] * 0.38)
      - (b.centroide[2] + b.centroide[1] * 0.38));
  for (const { face, normal, centroide } of visiveis) {
    const brilho = 0.55 + 0.45 * Math.max(0,
      normal[0] * LUZ[0] + normal[1] * LUZ[1] + normal[2] * LUZ[2]);
    ctx.beginPath();
    face.vertices.forEach((vi, i) => {
      const [sx, sy] = projetar(girados[vi]);
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    });
    ctx.closePath();
    ctx.fillStyle = escurecerCor(cor, brilho);
    ctx.fill();
    ctx.strokeStyle = escurecerCor(cor, 0.45);
    ctx.lineWidth = 1.5;
    ctx.stroke();
    const deFrente = normal[0] * VISTA[0] + normal[1] * VISTA[1]
      + normal[2] * VISTA[2];
    ctx.fillStyle = COR_NUMERO;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if (faces !== 4) {
      // Número no incentro da face (d10: extremidade larga da pipa),
      // fonte limitada pelo raio inscrito para não vazar da face.
      const [cx, cy] = projetar(girarVec(q, face.numeroPosicao));
      const fonte = Math.min(0.52, face.numeroRaio * 1.5);
      ctx.font = `900 ${Math.max(10, ESCALA * fonte * Math.sqrt(deFrente))}px system-ui`;
      ctx.fillText(String(face.valor), cx, cy);
    } else {
      // d4 top-read (dado real): em cada face, um número perto de
      // cada canto, recuado para dentro da face e com o topo do
      // algarismo apontando para o vértice dele.
      ctx.font = `900 ${Math.max(10, ESCALA * 0.34 * Math.sqrt(deFrente))}px system-ui`;
      const [ccx, ccy] = projetar(centroide);
      for (const vi of face.vertices) {
        const [sx, sy] = projetar(posicaoNumeroD4(girados[vi], centroide));
        const [vx, vy] = projetar(girados[vi]);
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(Math.atan2(vy - ccy, vx - ccx) + Math.PI / 2);
        ctx.fillText(String(malha.valorNoVertice[vi]), 0, 0);
        ctx.restore();
      }
    }
  }
}

const inicio = performance.now();
function quadro(agora: number): void {
  const decorrido = agora - inicio;
  ctx.clearRect(0, 0, largura, altura);
  dados.forEach((d, i) => {
    const t = trajetorias[i];
    const total = t.quadros.length / 7;
    const posicao = Math.min(total - 1, (decorrido / 1000) * 60);
    const indice = Math.floor(posicao);
    const fracao = posicao - indice;
    const a = indice * 7, b = Math.min(total - 1, indice + 1) * 7;
    const mistura = (k: number) =>
      t.quadros[a + k] + (t.quadros[b + k] - t.quadros[a + k]) * fracao;
    let qx = mistura(3), qy = mistura(4), qz = mistura(5), qw = mistura(6);
    const l = Math.hypot(qx, qy, qz, qw) || 1;
    qx /= l; qy /= l; qz /= l; qw /= l;
    const lugar = lugares[i];
    desenharDado(d.faces, lugar.centroX, lugar.baseY, lugar.escala,
      mistura(0), mistura(1), mistura(2), [qx, qy, qz, qw]);
  });
  if (decorrido < duracao + 400) requestAnimationFrame(quadro);
}
requestAnimationFrame(quadro);
// Ao assentar, os dados somem e só a notificação fica (mesmo
// timeout que já existia para mostrar o resultado — nenhum novo).
window.setTimeout(() => {
  document.querySelector(".mesa-rolagem")?.classList.add("assentado");
}, duracao + 250);
