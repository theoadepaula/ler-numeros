const certa = media(RENDA), sx = (v) => 20 + ((v - 1600) / 1600) * 560, reais = (v) => "R$ " + br(Math.round(v), 0);
let pontos = [], grandes = false;
function desenhar() {
  const pilha = {};
  $("sorteio").innerHTML = `<line x1="${sx(certa)}" x2="${sx(certa)}" y1="26" y2="212" stroke="#cfae72" stroke-width="1.5"/><text x="${sx(certa)}" y="17" text-anchor="middle" style="fill:#cfae72">valor certo</text>` +
    pontos.map((v) => { const k = Math.round(sx(v) / 9); pilha[k] = (pilha[k] || 0) + 1; return `<circle cx="${k * 9}" cy="${214 - pilha[k] * 9}" r="4" fill="#a9b0b8"/>`; }).join("") +
    (grandes ? `<circle cx="${sx(3032)}" cy="204" r="8" fill="#d08a7a"/><text x="${sx(3032)}" y="184" text-anchor="middle" style="fill:#d08a7a">só grandes</text>` : "") +
    [1600, 2000, 2400, 2800, 3200].map((t, i) => `<text x="${sx(t)}" y="242" text-anchor="${i === 0 ? "start" : i === 4 ? "end" : "middle"}">${br(t, 0)}</text>`).join("");
}
function amostra(n) {
  const s = new Set(); while (s.size < n) s.add(Math.floor(Math.random() * RENDA.length));
  return media([...s].map((i) => RENDA[i]));
}
const zerar = () => { pontos = []; grandes = false; $("s-texto").textContent = ""; desenhar(); };
$("sortear").addEventListener("click", () => {
  if (pontos.length >= 100) pontos = [];
  for (let i = 0; i < 20; i++) pontos.push(amostra(+marcado("n")));
  $("s-texto").textContent = `${pontos.length} amostras de ${marcado("n")} municípios. A que errou para baixo deu ${reais(Math.min(...pontos))}; para cima, ${reais(Math.max(...pontos))}. O certo é ${reais(certa)}.`;
  desenhar();
});
$("faceis").addEventListener("click", () => {
  grandes = true; const m = media(RENDA.slice(0, GRANDES));
  $("s-texto").textContent = `As ${GRANDES} cidades com mais de 100 mil habitantes dão ${reais(m)}: ${br((m / certa - 1) * 100, 0)}% acima do certo.`;
  desenhar();
});
$("limpar").addEventListener("click", zerar); aoMudar("n", zerar); desenhar();

const mx = (v) => 40 + ((v - 2800) / 680) * 520;
$("margem").innerHTML = `<line x1="${mx(2838)}" x2="${mx(3440)}" y1="50" y2="50" stroke="#616a75" stroke-width="10"/><circle cx="${mx(3139)}" cy="50" r="8" fill="#cfae72"/><line x1="${mx(3100)}" x2="${mx(3100)}" y1="34" y2="66" stroke="#dde1e6" stroke-width="3"/>
  <text x="${mx(3139)}" y="24" style="fill:#cfae72">3.139</text><text x="${mx(3100)}" y="24" text-anchor="end" style="fill:#dde1e6">3.100</text><text x="${mx(2838)}" y="96">2.838</text><text x="${mx(3440)}" y="96" text-anchor="end">3.440</text>`;
$("escolha").addEventListener("click", (ev) => {
  const r = ev.target.dataset.r, p = $("r-texto"); if (!r) return;
  p.className = "saida " + (r === "nao" ? "certo" : "errado");
  p.textContent = (r === "nao" ? "Isso. " : "Ainda não. ") + "A diferença é de R$ 39, e a margem é de cerca de R$ 300 para cada lado. Pode ter subido, caído ou ficado igual: com esses números, não dá para saber.";
});
