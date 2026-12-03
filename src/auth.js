const { app, safeStorage } = require("electron");
const fs = require("fs");
const path = require("path");
const { API_URL: RAW_API_URL } = require("./config");
const API_URL = RAW_API_URL.replace(/\/+$/, "");

const file = () => path.join(app.getPath("userData"), "session.bin");

async function call(route, body, token) {
  let res;
  try {
    res = await fetch(`${API_URL}${route}`, {
      method: "POST",
      headers: { "content-type": "application/json", ...(token ? { authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
    });
  } catch (e) {
    if (e && e.name === "TimeoutError") throw new Error("A API demorou demais pra responder. Tente de novo.");
    throw new Error("Não deu pra conectar na API. Verifique sua internet.");
  }
  if (res.status === 404)
    throw new Error("API não encontrada (404). Confira o API_URL em src/config.js.");
  const data = await res.json().catch(() => null);
  if (!data) throw new Error(`A API respondeu algo inesperado (HTTP ${res.status}).`);
  if (!res.ok) throw new Error(data.error || "Erro na autenticação.");
  return data;
}

function save(session) {
  const raw = JSON.stringify(session);
  const buf = safeStorage.isEncryptionAvailable()
    ? safeStorage.encryptString(raw)
    : Buffer.from(raw);
  fs.writeFileSync(file(), buf);
}

function load() {
  try {
    const buf = fs.readFileSync(file());
    const raw = safeStorage.isEncryptionAvailable()
      ? safeStorage.decryptString(buf)
      : buf.toString();
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function login(username, password) {
  const s = await call("/auth/login", { username, password });
  save(s);
  return s;
}

async function register(username, password) {
  const s = await call("/auth/register", { username, password });
  save(s);
  return s;
}

// Troca a senha da conta logada. A API precisa ter a rota POST /auth/change-password
// recebendo { username, password (atual), newPassword } e respondendo { ok: true } (ou uma sessão nova).
async function changePassword(current, next) {
  const s = load();
  if (!s) throw new Error("Faça login primeiro.");
  let r;
  try {
    r = await call("/auth/change-password", { username: s.username, password: current, newPassword: next }, s.token);
  } catch (e) {
    if (/^API não encontrada/.test(e.message))
      throw new Error("O servidor ainda não tem a troca de senha ativada. Fale com a administração.");
    throw e;
  }
  if (r && r.token) save({ ...s, ...r });
  return true;
}

function logout() {
  try { fs.unlinkSync(file()); } catch {}
}

module.exports = { login, register, logout, load, changePassword };
