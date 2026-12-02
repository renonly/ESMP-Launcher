const $ = (id) => document.getElementById(id);
const mb = (b) => { const v = (b || 0) / 1048576; return v >= 10 || v === 0 ? Math.round(v) : v.toFixed(1); };

function set(text, { percent = null, done = false } = {}) {
  $("text").textContent = text;
  const bar = $("bar");
  bar.classList.toggle("indeterminate", percent === null && !done);
  bar.classList.toggle("done", done);
  $("fill").style.width = done ? "100%" : percent === null ? "" : Math.max(1, Math.min(100, percent)) + "%";
}

const VIEWS = {
  checking: () => set("Procurando atualizações…"),
  downloading: (s) => {
    const p = Math.round(s.percent || 0);
    const size = s.total ? ` (${mb(s.transferred)} de ${mb(s.total)} MB)` : "";
    set(`Baixando a atualização${s.version ? " v" + s.version : ""}… ${p}%${size}`, { percent: p });
  },
  installing: () => set("Instalando a atualização… o ESMP abre sozinho em seguida"),
  updated: (s) => set(`ESMP atualizado${s.version ? " para a v" + s.version : ""}!`, { done: true }),
  starting: () => set("Iniciando…"),
};

window.splash.onState((s) => (VIEWS[s.phase] || VIEWS.starting)(s));
