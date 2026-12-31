// As capitais
function capitais() {
  const taxa = marcado("modo") === "taxa", val = ([, pop, pct]) => (taxa ? pct : (pop * pct) / 100);
  const o = [...CAPITAIS].sort((a, b) => val(b) - val(a)), topo = val(o[0]), rio = o.findIndex((c) => c[0] === "Rio de Janeiro") + 1;
  $("capitais").innerHTML = o.slice(0, 8).map((c) => `<li><span>${c[0]}</span><i style="width:${(val(c) / topo) * 100}%"></i><b>${taxa ? br(val(c), 0) + "%" : br(Math.round(val(c) / 1000), 0) + " mil"}</b></li>`).join("");
  $("c-texto").textContent = taxa
    ? `${o[0][0]} assume a ponta: ${br(val(o[0]), 0)}% da população está sem rede. O Rio de Janeiro sai da lista e fica em ${rio}º entre as 27 capitais, com 14%.`
    : `${o[0][0]} vem primeiro. O Rio de Janeiro aparece em ${rio}º, com quase 900 mil pessoas sem rede, porque é uma cidade enorme.`;
}
aoMudar("modo", capitais); capitais();

// O FPM
const A = FPM.ano, fim = A.length - 1, fx = (a) => 20 + ((a - 1997) / 28) * 560, fy = (v) => 215 - (v / 210) * 190;
const traco = (v) => A.map((a, i) => (i ? "L" : "M") + fx(a) + " " + fy(v[i])).join("");
$("inicio").max = fim - 1;
function fpm() {
  const i = +$("inicio").value, e = FPM.epoca[fim] / FPM.epoca[i], r = FPM.real[fim] / FPM.real[i], cresc = Math.round((r - 1) * 100);
  $("v-ano").textContent = A[i]; $("x-epoca").textContent = br1(e) + " vezes"; $("x-real").textContent = br1(r) + " vezes";
  $("fpm").innerHTML = `<line x1="${fx(A[i])}" x2="${fx(A[i])}" y1="20" y2="215" stroke="#616a75" stroke-dasharray="4 4"/>
    <path d="${traco(FPM.epoca)}" fill="none" stroke="#a9b0b8" stroke-width="2.5"/><path d="${traco(FPM.real)}" fill="none" stroke="#cfae72" stroke-width="2.5"/>
    ${[[FPM.epoca, "#a9b0b8"], [FPM.real, "#cfae72"]].map(([v, c]) => `<circle cx="${fx(A[i])}" cy="${fy(v[i])}" r="5" fill="${c}"/>`).join("")}
    <text x="${fx(2009)}" y="${fy(140)}" text-anchor="end" style="fill:#cfae72">sem inflação</text><text x="${fx(2012)}" y="${fy(28)}">reais da época</text>
    ${[1997, 2005, 2015, 2025].map((a) => `<text x="${fx(a)}" y="242" text-anchor="${a === 1997 ? "start" : a === 2025 ? "end" : "middle"}">${a}</text>`).join("")}`;
  $("i-texto").textContent = `De ${A[i]} a 2025, o valor passou de R$ ${br(FPM.epoca[i], 0)} para R$ ${br(FPM.epoca[fim], 0)} bilhões. Em poder de compra, cresceu ${cresc}%.`;
}
$("inicio").addEventListener("input", fpm); fpm();

$("exercicio").addEventListener("submit", (ev) => {
  ev.preventDefault();
  const a = ler("r-a") === 5, b = ler("r-b") === 7.5, p = $("r-texto");
  p.className = "saida " + (a && b ? "certo" : "errado");
  p.textContent = a && b ? "Isso: 5 por mil na cidade A e 7,5 por mil na B." : [a ? "A cidade A está certa." : "Cidade A: divida 500 por 100, que são os milhares de habitantes.", b ? "A cidade B está certa." : "Cidade B: divida 300 por 40."].join(" ");
});
