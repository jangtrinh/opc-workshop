import { REAL_CASES, STARTER_KIT_FILES, SLIDES } from "./data.js";

const THEME_KEY = "opc_theme_v1";
const state = {
  activeCaseId: REAL_CASES[0].id,
  activeKitId: STARTER_KIT_FILES[0].id,
  slideIndex: 0,
  notesVisible: false,
  lastFocused: null
};

const $ = (id) => document.getElementById(id);

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function applyTheme(theme) {
  const next = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  const btn = $("themeToggleBtn");
  if (btn) {
    btn.textContent = next === "light" ? "Nền tối" : "Nền sáng";
    btn.setAttribute("aria-pressed", String(next === "light"));
  }
}

function initTheme() {
  let saved = "dark";
  try { saved = localStorage.getItem(THEME_KEY) || "dark"; } catch {}
  applyTheme(saved);
  $("themeToggleBtn")?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch {}
  });
}

function renderCases() {
  const tabs = $("caseTabs");
  if (tabs) {
    tabs.innerHTML = REAL_CASES.map((item) =>
      `<button class="tab-btn" type="button" role="tab" aria-selected="${item.id === state.activeCaseId}" data-case-id="${esc(item.id)}">${esc(item.tab)}</button>`
    ).join("");
  }
  const panel = $("caseDetailPanel");
  const item = REAL_CASES.find((entry) => entry.id === state.activeCaseId) || REAL_CASES[0];
  if (!panel || !item) return;

  const metricsHtml = item.metrics
    .map((m) => `<div class="metric-card"><span class="metric-val">${esc(m.value)}</span><span class="metric-lbl">${esc(m.label)}</span></div>`)
    .join("");
  const flowHtml = item.flow.map((step) =>
    typeof step === "string"
      ? `<li>${esc(step)}</li>`
      : `<li><strong>${esc(step.area)}:</strong> ${esc(step.text)}</li>`
  ).join("");
  panel.innerHTML = `
    <p class="panel-label">${esc(item.tag)}</p>
    <h3>${esc(item.headline)}</h3>
    <div class="case-metrics">${metricsHtml}</div>
    <ul class="case-flow">${flowHtml}</ul>
    <p class="case-lesson"><strong>Bài học:</strong> ${esc(item.lesson)}</p>
  `;
}

function getActiveKit() {
  return STARTER_KIT_FILES.find((item) => item.id === state.activeKitId) || STARTER_KIT_FILES[0];
}

function setStatus(id, message) {
  const el = $(id);
  if (!el) return;
  el.textContent = message;
  window.setTimeout(() => { if (el.textContent === message) el.textContent = ""; }, 2400);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
}

function renderKit() {
  const file = getActiveKit();
  const tabs = $("kitTabs");
  if (tabs) {
    tabs.innerHTML = STARTER_KIT_FILES.map((item) =>
      `<button class="tab-btn" type="button" role="tab" aria-selected="${item.id === file.id}" data-kit-id="${esc(item.id)}">${esc(item.id)}</button>`
    ).join("");
  }
  if ($("kitFileRole")) $("kitFileRole").textContent = file.role;
  if ($("kitCodeView")) $("kitCodeView").textContent = file.content;
}

function initKit() {
  renderKit();
  $("kitTabs")?.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-kit-id]");
    if (!btn) return;
    state.activeKitId = btn.dataset.kitId;
    renderKit();
    setStatus("kitCopyStatus", "");
  });

  $("copyKitBtn")?.addEventListener("click", async () => {
    const file = getActiveKit();
    await copyText(file.content);
    setStatus("kitCopyStatus", `Đã chép ${file.id}`);
  });

  $("copyKbPromptBtn")?.addEventListener("click", async () => {
    const text = $("kbPromptCode")?.textContent || "";
    if (!text) return;
    await copyText(text);
    setStatus("kbCopyStatus", "Đã chép prompt");
  });

  $("downloadKitBtn")?.addEventListener("click", () => {
    const file = getActiveKit();
    const url = URL.createObjectURL(new Blob([file.content], { type: "text/markdown;charset=utf-8" }));
    const link = Object.assign(document.createElement("a"), { href: url, download: file.id });
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setStatus("kitCopyStatus", `Đã tải ${file.id}`);
  });
}

function renderSlideBody(slide) {
  const { type, body } = slide;
  if (type === "title") {
    const meta = (body.meta || []).map((item) => `<span class="mono-label">${esc(item)}</span>`).join("");
    return `<p class="slide-subtitle">${esc(body.subtitle)}</p><div class="slide-meta">${meta}</div>`;
  }
  if (type === "table") {
    const ths = body.headers.map((h) => `<th scope="col">${esc(h)}</th>`).join("");
    const rows = body.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("");
    return `<div class="compare-wrap"><table class="compare-table"><thead><tr>${ths}</tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  if (type === "cards") {
    const cards = body.items
      .map((c) => `<article class="panel"><p class="panel-label">${esc(c.label)}</p><h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p></article>`)
      .join("");
    return `<div class="grid-2">${cards}</div>`;
  }
  if (type === "bullets") {
    const items = body.items.map((i) => `<li><strong>${esc(i.lead)}:</strong> ${esc(i.text)}</li>`).join("");
    return `<ul class="slide-bullets">${items}</ul>`;
  }
  if (type === "flow") {
    const steps = body.steps
      .map((s) => `<div class="flow-step"><p class="panel-label">${esc(s.num)}</p><strong>${esc(s.title)}</strong><span>${esc(s.desc)}</span></div>`)
      .join("");
    return `<div class="slide-flow">${steps}</div>`;
  }
  return "";
}

function renderSlide() {
  const slide = SLIDES[state.slideIndex] || SLIDES[0];
  $("slideCounter").textContent = `Slide ${slide.num} / ${String(SLIDES.length).padStart(2, "0")}`;
  $("slideChapterBadge").textContent = slide.chapter;
  $("slideEyebrow").textContent = `${slide.chapter} · ${slide.num}`;
  $("slideTitle").textContent = slide.title;
  $("slideBody").innerHTML = renderSlideBody(slide);
  $("slideTakeaway").textContent = `Điểm chốt: ${slide.takeaway}`;
  $("slideScriptText").textContent = slide.script;
  $("prevSlideBtn").disabled = state.slideIndex === 0;
  $("nextSlideBtn").disabled = state.slideIndex === SLIDES.length - 1;
}

function setNotes(visible) {
  state.notesVisible = visible;
  $("slideNotesBox").hidden = !visible;
  $("toggleNotesBtn")?.setAttribute("aria-expanded", String(visible));
}

function openDeck(index = 0) {
  const modal = $("presenterModal");
  if (!modal) return;
  state.lastFocused = document.activeElement;
  state.slideIndex = Math.max(0, Math.min(index, SLIDES.length - 1));
  setNotes(false);
  renderSlide();
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  $("closeDeckBtn")?.focus();
}

function closeDeck() {
  const modal = $("presenterModal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = "";
  if (state.lastFocused instanceof HTMLElement) state.lastFocused.focus();
}

function stepSlide(delta) {
  const next = state.slideIndex + delta;
  if (next >= 0 && next < SLIDES.length) {
    state.slideIndex = next;
    renderSlide();
  }
}

initTheme();
renderCases();
$("caseTabs")?.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-case-id]");
  if (!btn) return;
  state.activeCaseId = btn.dataset.caseId;
  renderCases();
});
initKit();
$("openDeckBtn")?.addEventListener("click", () => openDeck(0));
$("heroStartDeckBtn")?.addEventListener("click", () => openDeck(0));
$("closeDeckBtn")?.addEventListener("click", closeDeck);
$("toggleNotesBtn")?.addEventListener("click", () => setNotes(!state.notesVisible));
$("prevSlideBtn")?.addEventListener("click", () => stepSlide(-1));
$("nextSlideBtn")?.addEventListener("click", () => stepSlide(1));
$("presenterModal")?.addEventListener("click", (e) => { if (e.target.id === "presenterModal") closeDeck(); });
document.addEventListener("keydown", (event) => {
  if ($("presenterModal")?.hidden) return;
  if (event.key === "Escape") closeDeck();
  if (event.key === "ArrowLeft") stepSlide(-1);
  if (event.key === "ArrowRight") stepSlide(1);
  if (event.key === "s" || event.key === "S") setNotes(!state.notesVisible);
});
