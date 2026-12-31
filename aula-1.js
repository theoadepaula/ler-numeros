const $ = (id) => document.getElementById(id);
const br = (x, d = 1) => x.toLocaleString("pt-BR", { maximumFractionDigits: d });
const br1 = (x) => x.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const media = (v) => v.reduce((a, b) => a + b, 0) / v.length;
const mediana = (v) => { const o = [...v].sort((a, b) => a - b), m = o.length / 2; return o.length % 2 ? o[Math.floor(m)] : (o[m - 1] + o[m]) / 2; };

// A fila de dez pessoas
function fila() {
  const k = +$("presas").value, d = +$("dias").value, v = [...Array(10 - k).fill(2), ...Array(k).fill(d)];
  const m = media(v), md = mediana(v), topo = Math.max(20, ...v), y = (t) => 125 - (t / topo) * 100;
  $("v-presas").textContent = k; $("v-dias").textContent = d;
  $("m-media").textContent = br(m); $("m-mediana").textContent = br(md); $("m-pior").textContent = br(Math.max(...v));
  $("fila").innerHTML = v.map((t, i) => `<rect x="${i * 60 + 10}" width="40" y="${y(t)}" height="${125 - y(t)}" fill="${t > 2 ? "#cfae72" : "#616a75"}"/><text x="${i * 60 + 30}" y="146" text-anchor="middle">${t}</text>`).join("") +
    `<line x1="0" x2="600" y1="${y(m)}" y2="${y(m)}" stroke="#dde1e6" stroke-dasharray="5 5"/><text x="4" y="${y(m) - 7}" style="fill:#dde1e6">média ${br(m)}</text>`;
  const perto = v.filter((t) => Math.abs(t - m) <= 1).length;
  $("f-texto").textContent = perto === 10 ? "Todos esperam o mesmo. Aqui a média descreve bem a fila."
    : perto === 0 ? `Ninguém esperou perto de ${br(m)} dias. ${10 - k} esperaram 2, e ${k} ${k === 1 ? "esperou" : "esperaram"} ${d}.`
    : `A média fica a menos de um dia de ${perto} das dez pessoas, e esconde as outras.`;
}
$("presas").addEventListener("input", fila); $("dias").addEventListener("input", fila); fila();

// As escolas
const escolas = IDEB_2025.flatMap(([v, n]) => Array.from({ length: n }, (_, i) => ({ v, i })));
const mEsc = media(escolas.map((e) => e.v)), X = (v) => 20 + ((v - 4.4) / 3.4) * 560;
$("escolas").innerHTML = escolas.map((e) => `<circle cx="${X(e.v)}" cy="${225 - e.i * 7.4}" r="3.3" fill="#616a75"/>`).join("") +
  `<line x1="${X(mEsc)}" x2="${X(mEsc)}" y1="26" y2="232" stroke="#cfae72" stroke-width="1.5"/><text x="${X(mEsc)}" y="17" text-anchor="middle" style="fill:#cfae72">média ${br1(mEsc)}</text>` +
  [4.5, 5, 5.5, 6, 6.5, 7, 7.5].map((t) => `<text x="${X(t)}" y="256" text-anchor="middle">${br1(t)}</text>`).join("");
const bolas = $("escolas").querySelectorAll("circle");
let antes;
$("sortear").addEventListener("click", () => {
  if (antes) { antes.setAttribute("r", 3.3); antes.setAttribute("fill", "#616a75"); }
  const j = Math.floor(Math.random() * escolas.length), e = escolas[j], dif = Math.round((e.v - mEsc) * 10) / 10;
  antes = bolas[j]; antes.setAttribute("r", 8); antes.setAttribute("fill", "#dde1e6"); antes.parentNode.append(antes);
  const pior = escolas.filter((o) => o.v < e.v).length;
  $("e-texto").textContent = `Esta escola tem ${br1(e.v)}: ` + (dif === 0 ? "bem na média." : `${br1(Math.abs(dif))} ${dif > 0 ? "acima" : "abaixo"} da média.`) + ` ${pior === 0 ? "Nenhuma escola tem" : pior === 1 ? "Uma escola tem" : pior + " escolas têm"} resultado menor que o dela.`;
});

// O exercício
$("exercicio").addEventListener("submit", (ev) => {
  ev.preventDefault();
  const ler = (id) => parseFloat($(id).value.replace(",", ".")), a = ler("r-media"), b = ler("r-mediana");
  const okA = Math.abs(a - 29.6) < 0.5, okB = b === 2, p = $("r-texto");
  p.className = "saida " + (okA && okB ? "certo" : "errado");
  p.textContent = okA && okB ? "Isso: média de 29,6 dias e mediana de 2."
    : [okA ? "A média está certa." : "Média: some os dez valores (296) e divida por 10.", okB ? "A mediana está certa." : "Mediana: ponha em ordem e olhe o 5º e o 6º valores."].join(" ");
});
