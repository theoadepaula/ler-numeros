// Usado por todas as aulas
const $ = (id) => document.getElementById(id);
const br = (x, d = 1) => x.toLocaleString("pt-BR", { maximumFractionDigits: d });
const br1 = (x) => x.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const media = (v) => v.reduce((a, b) => a + b, 0) / v.length;
const mediana = (v) => { const o = [...v].sort((a, b) => a - b), m = o.length / 2; return o.length % 2 ? o[Math.floor(m)] : (o[m - 1] + o[m]) / 2; };
const ler = (id) => parseFloat($(id).value.replace(".", "").replace(",", "."));
const marcado = (nome) => document.querySelector(`input[name=${nome}]:checked`).value;
const aoMudar = (nome, f) => document.querySelectorAll(`input[name=${nome}]`).forEach((e) => e.addEventListener("change", f));
