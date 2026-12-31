const GRUPOS = { baixas: PARES.filter((p) => p[0] <= 5.2), altas: PARES.filter((p) => p[0] >= 6.8), todas: PARES };
const py = (v) => 285 - ((v - 4) / 4.2) * 255;
function pares() {
  const q = marcado("grupo"), g = GRUPOS[q], a = media(g.map((p) => p[0])), b = media(g.map((p) => p[1]));
  const subiram = g.filter((p) => p[1] > p[0]).length, cairam = g.filter((p) => p[1] < p[0]).length;
  $("pares").innerHTML = g.map((p) => `<line x1="110" x2="490" y1="${py(p[0])}" y2="${py(p[1])}" stroke="#616a75" stroke-width="1.3" opacity="${q === "todas" ? 0.3 : 0.75}"/>`).join("") +
    `<line x1="110" x2="490" y1="${py(a)}" y2="${py(b)}" stroke="#cfae72" stroke-width="4"/><text x="98" y="${py(a) + 6}" text-anchor="end" style="fill:#cfae72">${br1(a)}</text><text x="502" y="${py(b) + 6}" style="fill:#cfae72">${br1(b)}</text>
    <text x="110" y="320" text-anchor="middle">2023</text><text x="490" y="320" text-anchor="middle">2025</text>`;
  $("p-texto").textContent = `A média do grupo foi de ${br1(a)} para ${br1(b)}. Das ${g.length} escolas, ${subiram} subiram, ${cairam} caíram e ${g.length - subiram - cairam} ficaram iguais.`;
}
aoMudar("grupo", pares); pares();

$("exercicio").addEventListener("submit", (ev) => {
  ev.preventDefault();
  const a = Math.abs(ler("r-a")) === 25, b = Math.abs(ler("r-b")) === 25, p = $("r-texto");
  p.className = "saida " + (a && b ? "certo" : "errado");
  p.textContent = a && b ? "Isso: 25% nas duas. A queda da cidade com campanha não foi maior que a da vizinha, então falta outra evidência de que a campanha funcionou." : [a ? "Com campanha está certo." : "Com campanha: a queda foi de 50 em 200.", b ? "Sem campanha está certo." : "Sem campanha: a queda foi de 30 em 120."].join(" ");
});

const campos = ["d-numero", "d-limite", "d-acao", "d-outra"];
$("decisao").addEventListener("submit", (ev) => ev.preventDefault());
$("decisao").addEventListener("input", () => {
  const [n, l, x, y] = campos.map((c) => $(c).value.trim());
  $("d-texto").textContent = !(n && l && x && y) ? "" : x.toLowerCase() === y.toLowerCase() ? "As duas respostas são iguais. Esse número não muda a sua decisão."
    : `Se ${n} passar de ${l}, eu vou ${x}. Se não passar, eu vou ${y}.`;
});
