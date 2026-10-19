(() => {
  "use strict";
  const CFG = window.TURF_SLAM_CONFIG;
  const LIVE = !!(CFG && typeof CFG.apiBase === "string");
  const API = LIVE ? CFG.apiBase.replace(/\/$/, "") : "";
  const MAX = 8 * 1024 * 1024;
  const ROLES = ["Only batter", "Only bowler", "All rounder", "Wicket keeper"];
  const $ = (s, r = document) => r.querySelector(s);

  const form = $("#reg");
  const els = {
    name: $("#name"), age: $("#age"), role: $("#role"),
    phone: $("#phone"), crichero: $("#crichero"), played: $("#played"), consent: $("#consent"),
  };
  const files = { photo: null, payment: null };
  const touched = new Set();
  let busy = false;
  let pending = null; // {id, upload_token} after uploads succeed but completion did not

  if (!LIVE) {
    $("#preview-note").hidden = false;
    $("#foot-mode").textContent = "Preview";
  }

  // ---------- helpers ----------
  const tidy = (s) => s.replace(/\s+/g, " ").trim();
  const fmtSize = (n) => n < 1024 * 1024 ? Math.max(1, Math.round(n / 1024)) + " KB" : (n / 1024 / 1024).toFixed(1) + " MB";
  function uuid() {
    if (crypto.randomUUID) return crypto.randomUUID();
    const b = crypto.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    const h = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
    return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`;
  }
  let clientToken;
  try { clientToken = sessionStorage.getItem("ts-client-token"); } catch (_) {}
  if (!clientToken) { clientToken = uuid(); try { sessionStorage.setItem("ts-client-token", clientToken); } catch (_) {} }

  // ---------- validators (mirror api/_lib/validate.js) ----------
  const NAME_RE = /^\p{L}[\p{L}\p{M}'’.\- ]*$/u;
  function normCric(v) {
    let s = v.trim();
    if (!s) return { value: null };
    if (s.length > 300) return { error: "That link is too long. Paste the link from CricHeroes." };
    if (!/^[a-z][a-z0-9+.-]*:/i.test(s)) s = "https://" + s;
    let u;
    try { u = new URL(s); } catch (_) { return { error: "Enter a full link, like https://cricheroes.com/player-profile/…" }; }
    if (u.protocol !== "https:" && u.protocol !== "http:") return { error: "Enter a web link that starts with https://" };
    const host = u.hostname.toLowerCase();
    const ok = host === "cricheroes.com" || host === "cricheroes.in" || host.endsWith(".cricheroes.com") || host.endsWith(".cricheroes.in") || host.includes("cricheroes");
    if (!ok) return { error: "This doesn’t look like a CricHeroes link. Copy it from your CricHeroes profile." };
    u.protocol = "https:";
    return { value: u.toString() };
  }
  // Phone: Indian mobile (with or without +91 / 91 / 0) or any number with a + country code. Mirrors api/_lib/validate.js.
  function normPhone(v) {
    let s = v.trim();
    if (!s) return { error: "Enter your phone number." };
    if (s.length > 32) return { error: "Enter a 10-digit mobile number, or include your country code with +." };
    s = s.replace(/[\s\-.()]/g, "");
    if (s.startsWith("00")) s = "+" + s.slice(2);
    let m;
    if (/^[6-9]\d{9}$/.test(s)) return { value: "+91" + s };
    if ((m = s.match(/^0([6-9]\d{9})$/))) return { value: "+91" + m[1] };
    if ((m = s.match(/^91([6-9]\d{9})$/))) return { value: "+91" + m[1] };
    if (/^\+[1-9]\d{7,14}$/.test(s)) return { value: s };
    return { error: "Enter a 10-digit mobile number, or include your country code with +." };
  }
  const rules = {
    name() {
      const v = tidy(els.name.value);
      if (!v) return "Enter your full name.";
      if (v.length < 2) return "Enter your full name, at least 2 letters.";
      if (!NAME_RE.test(v)) return "Use letters, spaces, apostrophes, hyphens or full stops only.";
      return "";
    },
    age() {
      const v = els.age.value.trim();
      if (!v) return "Enter your age.";
      if (!/^\d+$/.test(v)) return "Enter your age as a whole number, like 24.";
      const n = +v;
      if (n < 5 || n > 99) return "Enter an age between 5 and 99.";
      return "";
    },
    phone() { return normPhone(els.phone.value).error || ""; },
    role() { return ROLES.includes(els.role.value) ? "" : "Select your playing role."; },
    crichero() { return normCric(els.crichero.value).error || ""; },
    played() {
      const v = tidy(els.played.value);
      if (!v) return "List the tournaments you have played, or enter ‘First tournament’.";
      if (v.length < 2) return "Enter at least one tournament name.";
      if (v.length > 300) return "Keep this under 300 characters.";
      return "";
    },
    photo() { return files.photo ? "" : "Upload a clear photo of yourself."; },
    payment() { return files.payment ? "" : "Upload your payment screenshot."; },
    consent() { return els.consent.checked ? "" : "Tick the box to confirm your details and agree to share them."; },
  };
  const order = ["name", "age", "phone", "role", "played", "crichero", "photo", "payment", "consent"];
  const labels = { name: "Name", age: "Age", phone: "Phone number", role: "Role", played: "Tournaments played", crichero: "CricHeroes profile link", photo: "Photograph", payment: "Payment screenshot", consent: "Confirmation" };
  const inputFor = (k) => k === "photo" || k === "payment" ? $("#" + k) : els[k];

  function setError(k, msg) {
    const input = inputFor(k);
    const out = $("#" + k + "-error");
    out.textContent = msg || "";
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (k === "photo" || k === "payment") $("#" + k + "-drop").classList.toggle("invalid", !!msg);
    if (typeof updateOver === "function" && sheetReady) updateOver();
  }
  let sheetReady = false;
  function check(k) { const m = rules[k](); setError(k, m); return m; }

  // ---------- completion indicator ----------
  const REQUIRED = ["name", "age", "phone", "role", "played", "photo", "payment"];
  const balls = [...document.querySelectorAll(".balls i")];
  const SHEET = ["name", "age", "phone", "role", "played", "crichero", "photo", "payment"];
  const blank = {};
  document.querySelectorAll(".sheet li").forEach((li) => { blank[li.dataset.row] = $(".v", li).textContent; });
  function sheetValue(k) {
    if (k === "name" || k === "played") return tidy(els[k].value);
    if (k === "phone") return normPhone(els.phone.value).value || "";
    if (k === "age") return els.age.value.trim() ? "Age " + els.age.value.trim() : "";
    if (k === "role") return els.role.value;
    if (k === "crichero") { const r = normCric(els.crichero.value); return r.value ? r.value.replace(/^https:\/\/(www\.)?/, "") : ""; }
    if (k === "photo" || k === "payment") return files[k] ? files[k].file.name || "Added" : "";
    return "";
  }
  function updateOver() {
    const n = REQUIRED.filter((k) => !rules[k]()).length;
    $("#done-n").textContent = n;
    balls.forEach((b, i) => b.classList.toggle("on", i < n));
    let inCount = 0;
    for (const k of SHEET) {
      const li = document.querySelector(`.sheet li[data-row="${k}"]`);
      const ok = !rules[k]() && (k !== "crichero" || !!els.crichero.value.trim());
      const val = ok ? sheetValue(k) : "";
      const bad = !!$("#" + k + "-error").textContent;
      if (ok) inCount++;
      if (ok && !li.classList.contains("filled")) { li.classList.remove("pop"); void li.offsetWidth; li.classList.add("pop"); }
      li.classList.toggle("filled", ok);
      li.classList.toggle("bad", bad);
      $(".v", li).textContent = val || blank[k];
      $(".tag", li).textContent = bad ? "Check" : ok ? "In" : k === "crichero" ? "Optional" : "Required";
      const f = inputFor(k).closest(".field"); if (f) f.classList.toggle("ok", ok);
    }
    $("#sheet-chip").textContent = `${inCount} of 7 in`;
  }
  document.querySelectorAll(".sheet [data-go]").forEach((b) => b.addEventListener("click", () => {
    const el = inputFor(b.dataset.go);
    el.closest(".field").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    el.focus({ preventScroll: true });
  }));

  // ---------- field events ----------
  for (const k of ["name", "age", "phone", "played", "crichero"]) {
    els[k].addEventListener("blur", () => { touched.add(k); if (els[k].value.trim() || k !== "crichero") check(k); updateOver(); });
    els[k].addEventListener("input", () => { if (touched.has(k) && $("#" + k + "-error").textContent) check(k); updateOver(); });
  }
  els.age.addEventListener("input", () => { const d = els.age.value.replace(/\D+/g, ""); if (d !== els.age.value) els.age.value = d; });
  els.role.addEventListener("change", () => { els.role.classList.toggle("placeholder", !els.role.value); check("role"); updateOver(); });
  els.consent.addEventListener("change", () => { if ($("#consent-error").textContent) check("consent"); });

  // ---------- uploads ----------
  async function sniff(file) {
    const b = new Uint8Array(await file.slice(0, 12).arrayBuffer());
    if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
    if ([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((x, i) => b[i] === x)) return "image/png";
    const s = String.fromCharCode(...b);
    if (s.slice(0, 4) === "RIFF" && s.slice(8, 12) === "WEBP") return "image/webp";
    return null;
  }
  function setupUpload(key) {
    const input = $("#" + key);
    const drop = $("#" + key + "-drop");
    const empty = $(".drop-empty", drop);
    const filled = $(".drop-filled", drop);
    const img = $("img", filled);
    let url = null;

    function render() {
      const f = files[key];
      if (url) { URL.revokeObjectURL(url); url = null; }
      drop.classList.toggle("filled", !!f);
      empty.hidden = !!f; filled.hidden = !f;
      if (f) {
        url = URL.createObjectURL(f.file);
        img.src = url;
        img.alt = key === "photo" ? "Preview of your photo" : "Preview of your payment screenshot";
        $(".fname", filled).textContent = f.file.name || (key + ".jpg");
        $(".fsize", filled).textContent = f.type.replace("image/", "").toUpperCase() + ", " + fmtSize(f.file.size);
      } else { img.removeAttribute("src"); }
      updateOver();
    }
    async function take(file) {
      if (!file) return;
      let msg = "";
      if (file.size === 0) msg = "That file is empty. Choose another image.";
      else if (file.size > MAX) msg = `That image is ${fmtSize(file.size)}. Choose one under 8 MB.`;
      let type = null;
      if (!msg) {
        type = await sniff(file).catch(() => null);
        if (!type) msg = "Use a JPG, PNG or WebP image. On iPhone, a photo from your library works.";
      }
      if (msg) { setError(key, msg); input.value = ""; return; }
      if (pending) { abortPending(); }
      files[key] = { file, type };
      setError(key, "");
      render();
    }
    input.addEventListener("change", () => take(input.files && input.files[0]));
    filled.addEventListener("click", (e) => {
      const act = e.target.closest("[data-act]")?.dataset.act;
      if (act === "replace") { input.value = ""; input.click(); }
      if (act === "remove") {
        files[key] = null; input.value = ""; render();
        if (pending) abortPending();
        input.focus({ preventScroll: true });
      }
    });
    ["dragenter", "dragover"].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add("dragging"); }));
    ["dragleave", "dragend"].forEach((t) => drop.addEventListener(t, (e) => { if (!drop.contains(e.relatedTarget)) drop.classList.remove("dragging"); }));
    drop.addEventListener("drop", (e) => {
      e.preventDefault(); drop.classList.remove("dragging");
      const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) take(f);
    });
  }
  setupUpload("photo"); setupUpload("payment");
  // Dropping a file outside a drop zone must not navigate away from a half-filled form.
  ["dragover", "drop"].forEach((t) => window.addEventListener(t, (e) => { if (!e.target.closest || !e.target.closest(".drop")) e.preventDefault(); }));

  // ---------- submit ----------
  const btn = $("#submit"), btnLabel = $("#submit-label"), bar = $("#bar"), notice = $("#notice");
  function setBusy(on, text) {
    busy = on;
    btn.setAttribute("aria-busy", on ? "true" : "false");
    btn.disabled = on;
    btnLabel.textContent = text || "Submit registration";
    const sp = btn.querySelector(".spinner"), st = btn.querySelector(".stumps");
    if (on && !sp) { const s = document.createElement("span"); s.className = "spinner"; s.setAttribute("aria-hidden", "true"); btn.insertBefore(s, btnLabel); st.style.display = "none"; }
    if (!on) { sp && sp.remove(); st.style.display = ""; bar.style.width = "0"; }
  }
  function showNotice(title, body, bad) {
    notice.hidden = false;
    notice.className = "notice" + (bad ? " bad" : "");
    notice.innerHTML = "";
    const s = document.createElement("strong"); s.textContent = title;
    const p = document.createElement("span"); p.textContent = body;
    notice.append(s, p);
  }
  function showSummary(errs) {
    const box = $("#summary"), list = $("#summary-list");
    list.innerHTML = "";
    if (!errs.length) { box.hidden = true; return; }
    $("#summary-h").textContent = errs.length === 1 ? "Check this before submitting" : `Check these ${errs.length} things before submitting`;
    for (const [k, m] of errs) {
      const li = document.createElement("li"); const a = document.createElement("a");
      a.href = "#" + inputFor(k).id; a.textContent = `${labels[k]}: ${m}`;
      a.addEventListener("click", (e) => { e.preventDefault(); const el = inputFor(k); el.focus({ preventScroll: true }); el.closest(".field").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" }); });
      li.append(a); list.append(li);
    }
    box.hidden = false; box.focus();
  }
  function applyServerErrors(errors) {
    const map = { crichero_url: "crichero", tournaments_played: "played" };
    const list = [];
    for (const [f, m] of Object.entries(errors || {})) {
      const k = map[f] || f;
      if (rules[k]) { setError(k, m); list.push([k, m]); }
    }
    if (list.length) showSummary(list);
    return list.length;
  }

  async function postJSON(path, body) {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 30000);
    try {
      const r = await fetch(API + path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), signal: ctl.signal });
      let data = null; try { data = await r.json(); } catch (_) {}
      return { status: r.status, data: data || { ok: false, message: "The server sent an unexpected reply." } };
    } catch (e) {
      return { status: 0, data: { ok: false, message: e.name === "AbortError" ? "The server took too long to reply." : "Couldn’t reach the server. Check your connection." } };
    } finally { clearTimeout(t); }
  }
  function putFile(signedUrl, f, onProgress) {
    // Browser → private Supabase Storage through a one-time signed upload URL issued by /api/register/start.
    return new Promise((resolve) => {
      const x = new XMLHttpRequest();
      x.open("PUT", signedUrl);
      x.setRequestHeader("content-type", f.type);
      x.setRequestHeader("x-upsert", "false");
      x.setRequestHeader("cache-control", "max-age=3600");
      x.upload.onprogress = (e) => { if (e.lengthComputable) onProgress(e.loaded); };
      x.onload = () => resolve(x.status >= 200 && x.status < 300);
      x.onerror = x.ontimeout = () => resolve(false);
      x.timeout = 120000;
      x.send(f.file);
    });
  }
  function abortPending() {
    const p = pending; pending = null;
    if (p && LIVE) postJSON("/api/register/abort", p);
  }

  function payload() {
    return {
      client_token: clientToken,
      name: tidy(els.name.value),
      age: els.age.value.trim(),
      phone: normPhone(els.phone.value).value,
      role: els.role.value,
      tournaments_played: tidy(els.played.value),
      crichero_url: normCric(els.crichero.value).value,
      consent: els.consent.checked,
      photo: { type: files.photo.type, size: files.photo.file.size },
      payment: { type: files.payment.type, size: files.payment.file.size },
    };
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (busy) return;
    notice.hidden = true;
    const errs = [];
    for (const k of order) { const m = check(k); if (m) errs.push([k, m]); }
    order.forEach((k) => touched.add(k));
    if (errs.length) { showSummary(errs); return; }
    $("#summary").hidden = true;

    if (!LIVE) {
      showNotice("Everything checks out.", "This is a preview, so nothing was submitted. Real registrations go through once the page is connected to its server.", false);
      notice.scrollIntoView({ block: "nearest" });
      return;
    }

    const body = payload();
    try {
      let completeWith = pending;
      if (!completeWith) {
        setBusy(true, "Checking details…");
        const s = await postJSON("/api/register/start", body);
        if (!s.data.ok) {
          setBusy(false);
          if (!applyServerErrors(s.data.errors)) showNotice("Registration not sent.", s.data.message || "Something went wrong. Your details are still here, so try again.", true);
          return;
        }
        if (s.data.already && s.data.reference) { setBusy(false); return succeed(s.data.reference, s.data.created_at, body); }
        const total = files.photo.file.size + files.payment.file.size;
        const loaded = { photo: 0, payment: 0 };
        const prog = () => {
          const pct = Math.min(99, Math.round(((loaded.photo + loaded.payment) / total) * 100));
          bar.style.width = pct + "%"; btnLabel.textContent = `Uploading images · ${pct}%`;
        };
        setBusy(true, "Uploading images · 0%");
        const ups = s.data.uploads;
        const [a, b] = await Promise.all([
          putFile(ups.photo.signedUrl, files.photo, (n) => { loaded.photo = n; prog(); }),
          putFile(ups.payment.signedUrl, files.payment, (n) => { loaded.payment = n; prog(); }),
        ]);
        if (!a || !b) {
          postJSON("/api/register/abort", { id: s.data.id, upload_token: s.data.upload_token });
          setBusy(false);
          showNotice("Upload didn’t finish.", "Your images didn’t reach the server, so nothing was saved. Check your connection and submit again. Your details are still filled in.", true);
          return;
        }
        completeWith = { id: s.data.id, upload_token: s.data.upload_token };
        pending = completeWith;
      }
      setBusy(true, "Saving registration…");
      bar.style.width = "100%";
      const c = await postJSON("/api/register/complete", completeWith);
      if (!c.data.ok) {
        setBusy(false);
        if (c.status && c.status < 500) { pending = null; }
        if (!applyServerErrors(c.data.errors)) showNotice("Registration not confirmed yet.", (c.data.message || "The server didn’t confirm your registration.") + " Submit again to retry. Your details are still here.", true);
        return;
      }
      pending = null;
      setBusy(false);
      succeed(c.data.reference, c.data.created_at, body);
    } catch (err) {
      setBusy(false);
      showNotice("Registration not sent.", "Something went wrong on this page. Your details are still here, so try again.", true);
    }
  });

  function succeed(reference, createdAt, body) {
    $("#ref-out").textContent = reference;
    $("#f-name").textContent = body.name;
    $("#f-role").textContent = body.role;
    const d = createdAt ? new Date(createdAt) : new Date();
    $("#f-time").textContent = d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
    $("#form-view").hidden = true;
    const dv = $("#done-view"); dv.hidden = false; dv.focus();
    dv.scrollIntoView({ block: "start" });
    try { sessionStorage.removeItem("ts-client-token"); } catch (_) {}
  }
  $("#copy-ref").addEventListener("click", async (e) => {
    const t = $("#ref-out").textContent;
    try { await navigator.clipboard.writeText(t); e.target.textContent = "Copied"; setTimeout(() => (e.target.textContent = "Copy reference"), 1800); }
    catch (_) { const r = document.createRange(); r.selectNodeContents($("#ref-out")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
  });
  const printBtn = $("#print-btn");
  if (!LIVE) printBtn.closest(".done-actions").hidden = true;
  printBtn.addEventListener("click", () => window.print());

  sheetReady = true;
  updateOver();
})();
