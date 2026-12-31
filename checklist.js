const $ = (id) => document.getElementById(id), form = $("lista");
const faltam = () => [...form.querySelectorAll("fieldset")].filter((f) => f.querySelector("input:checked")?.value === "nao").map((f) => f.dataset.q);
function mostrar() {
  const q = faltam(), feitas = form.querySelectorAll("input:checked").length;
  $("falta").replaceChildren();
  if (q.length) {
    const ul = document.createElement("ul");
    q.forEach((t) => { const li = document.createElement("li"); li.textContent = t; ul.append(li); });
    $("falta").append(ul);
  } else {
    const p = document.createElement("p");
    p.textContent = feitas === 10 ? "Nenhuma pergunta em aberto. Dá para discutir a decisão." : "As perguntas que você marcar como “Não sei” aparecem aqui.";
    $("falta").append(p);
  }
  $("copiar").disabled = !q.length;
  $("copiar").style.opacity = q.length ? 1 : 0.5;
  $("aviso").textContent = "";
}
form.addEventListener("change", mostrar);
$("copiar").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText("Antes de decidir, falta saber:\n" + faltam().map((t) => "- " + t).join("\n")); $("aviso").textContent = "Copiado."; }
  catch { $("aviso").textContent = "O navegador não deixou copiar. Selecione o texto acima."; }
});
$("imprimir").addEventListener("click", () => print());
$("limpar").addEventListener("click", () => { form.reset(); mostrar(); });
mostrar();
