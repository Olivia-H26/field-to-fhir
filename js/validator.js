"use strict";

const ONLINE_VALIDATOR = "https://validator.fhir.org/";
const INSTALLED_VALIDATOR = "http://localhost:8082/";
const INSTALLED_MIN_VERSION = "7.0.10";
const US_CORE_CHECK = { key: "F2F_US_CORE", igs: ["hl7.fhir.us.core#6.1.0"] };
const IPS_CHECK = { key: "F2F_IPS", igs: ["hl7.fhir.uv.ips#2.0.1", "hl7.fhir.us.core#6.1.0"] };

class ValidatorDown extends Error {
  constructor(kind, message) { super(message); this.kind = kind; }
}

async function validatorFetch(url, options, ms) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const r = await fetch(url, { ...options, signal: ctrl.signal, cache: "no-store" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    return await r.json();
  } finally { clearTimeout(timer); }
}

async function internetWorks() {
  const reach = url => {
    const ctrl = new AbortController();
    setTimeout(() => ctrl.abort(), 10000);
    return fetch(url, { mode: "no-cors", cache: "no-store", signal: ctrl.signal });
  };
  try { await Promise.any([reach("https://launch.smarthealthit.org/"), reach("https://api.vaxx.link/")]); return true; }
  catch { return false; }
}

function versionAtLeast(have, need) {
  const h = String(have).split(".").map(n => parseInt(n, 10) || 0), n = need.split(".").map(Number);
  for (let i = 0; i < n.length; i++) if ((h[i] || 0) !== n[i]) return (h[i] || 0) > n[i];
  return true;
}

async function runValidator(name, content, check, useInstalled) {
  const base = useInstalled ? INSTALLED_VALIDATOR : ONLINE_VALIDATOR;
  const context = { sv: "4.0.1", igs: check.igs };
  let version = "";
  try {
    version = (await validatorFetch(base + "validator/version", {}, useInstalled ? 60000 : 20000)).validatorVersion || "";
    if (useInstalled) {
      if (!versionAtLeast(version, INSTALLED_MIN_VERSION)) throw new ValidatorDown("old", version);
      const presets = await validatorFetch(base + "validator/presets", {}, 20000);
      if (presets.some(p => p.key === check.key)) context.baseEngine = check.key;
    }
    const j = await validatorFetch(base + "validate", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ cliContext: context, filesToValidate: [{ fileName: name, fileContent: content, fileType: "json" }] })
    }, 240000);
    if (!Array.isArray(j.outcomes) || !j.outcomes.length) throw new Error("no result");
    const issues = j.outcomes.flatMap(o => o.issues || []);
    return {
      issues,
      errors: issues.filter(i => i.level === "ERROR" || i.level === "FATAL"),
      warnings: issues.filter(i => i.level === "WARNING"),
      by: "HL7 FHIR Validator" + (version ? " " + version : "") + (useInstalled ? " (installed on this computer)" : " (online)")
    };
  } catch (e) {
    if (e instanceof ValidatorDown) throw e;
    const why = e.name === "AbortError" ? "timed out" : e.message;
    if (useInstalled) throw new ValidatorDown("installed", why);
    throw new ValidatorDown(await internetWorks() ? "online" : "internet", why);
  }
}

function showValidatorDown(box, err, notDone, again) {
  const el = (tag, text, css) => { const n = document.createElement(tag); if (text) n.textContent = text; if (css) n.style.cssText = css; return n; };
  const p = (...parts) => { const n = el("p", "", "margin:.5rem 0"); n.append(...parts); return n; };
  const card = el("div", "", "background:#fffbeb;border:2px solid #f59e0b;border-radius:12px;padding:.8rem 1rem;margin:.6rem 0;color:#1f2937;font-size:.92rem;line-height:1.45;text-align:left");
  card.setAttribute("role", "alert");
  const title = {
    online: "HL7's online validator is not responding",
    internet: "No internet connection",
    installed: "The installed HL7 FHIR Validator is not responding",
    old: "The installed HL7 FHIR Validator needs to be updated"
  }[err.kind];
  card.append(el("div", "\u26A0\uFE0F " + title, "font-weight:700;font-size:1.05rem;color:#78350f"));
  if (err.kind === "online") card.append(p("Field to FHIR is working. This check uses HL7's public service, validator.fhir.org, which is not answering right now."));
  if (err.kind === "internet") card.append(p("Check your connection and try again."));
  if (err.kind === "installed") card.append(p("Start the validator on this computer and wait until it is ready. If the browser asks to let this site reach this computer, choose Allow. Then try again."));
  if (err.kind === "old") card.append(p("This computer has version " + (err.message || "unknown") + ". Field to FHIR needs version " + INSTALLED_MIN_VERSION + " or newer."));
  card.append(p(el("strong", notDone[0]), notDone[1]));
  const row = el("div", "", "display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin:.7rem 0 .3rem");
  const button = (text, useInstalled) => {
    const b = el("button", text, "width:auto;margin:0;padding:.5rem .9rem;font-size:.9rem;font-weight:600;border-radius:8px;border:1px solid #92400e;cursor:pointer;" +
      (useInstalled ? "background:#fff;color:#78350f" : "background:#92400e;color:#fff"));
    b.type = "button";
    b.addEventListener("click", () => { box.replaceChildren(); again(useInstalled); });
    return b;
  };
  row.append(button(err.kind === "installed" || err.kind === "old" ? "Try the online validator" : "Try again", false));
  if (err.kind !== "internet") row.append(el("span", "or"), button("Use an installed HL7 FHIR Validator (version " + INSTALLED_MIN_VERSION + " or newer)", true));
  card.append(row);
  if (err.kind === "online") {
    const a = el("a", "validator.fhir.org", "color:#78350f");
    a.href = ONLINE_VALIDATOR; a.target = "_blank"; a.rel = "noopener";
    card.append(p("Check HL7's site: ", a));
  }
  box.replaceChildren(card);
}
