const $ = (id) => document.getElementById(id);
const api = window.setup;
const mb = (b) => { const v = (b || 0) / 1048576; return v >= 10 || v === 0 ? Math.round(v) : v.toFixed(1); };

function view(text, { percent = null, done = false } = {}) {
  $("text").textContent = text;
  const bar = $("bar");
  bar.classList.toggle("indeterminate", percent === null && !done);
  bar.classList.toggle("done", done);
  $("fill").style.width = done ? "100%" : percent === null ? "" : Math.max(1, Math.min(100, percent)) + "%";
}

let phase = "download";
api.onPhase((p) => { phase = p; if (p === "install") view("Instalando o ESMP e criando atalhos…"); });
api.onProgress(({ got, total }) => {
  if (phase !== "download") return;
  if (!total) return view("Baixando o ESMP…");
  const p = Math.round((got / total) * 100);
  view(`Baixando o ESMP… ${p}% (${mb(got)} de ${mb(total)} MB)`, { percent: p });
});
document.addEventListener("click", (e) => { const w = e.target.closest("[data-win]"); if (w) api.win(w.dataset.win); });

async function run() {
  document.body.classList.remove("failed"); $("fail").hidden = true;
  phase = "download"; view("Conectando…");
  const r = await api.install();
  if (!r.ok) {
    document.body.classList.add("failed");
    $("text").textContent = "Não foi possível instalar";
    $("fail-msg").textContent = r.error; $("fail").hidden = false;
    return;
  }
  view("Tudo pronto! Abrindo o ESMP…", { done: true });
  setTimeout(() => api.launch(), 1100);
}
$("retry").onclick = run;
run();   // começa sozinho: sem boas-vindas e sem escolher pasta
