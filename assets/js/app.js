import {
  WORKSHOP_META,
  TIMING_BLOCKS,
  M0_ITEMS,
  U1_BREAKPOINTS,
  U1_REAL_COSTS,
  U2_PILLARS,
  FOUR_TIERS,
  P2_SCENARIOS,
  REAL_CASES,
  P3_CASES,
  STARTER_KIT_FILES,
  RUBRIC_CRITERIA,
  SLIDES
} from "./data.js";

const STORAGE_KEY = "opc_workshop_state_v1";

const state = loadState({
  mode: "full",
  theme: "dark",
  activeTier: 0,
  activeCase: 0,
  activeP3: "A",
  activeKit: 0,
  m0Selections: {},
  m0Checked: false,
  p2Selections: {},
  p2Checked: false,
  p3Inputs: { A: { l1: "", l2: "", l3: "" }, B: { l1: "", l2: "", l3: "" } },
  p3RevealedByCase: { A: false, B: false },
  labInputs: { who: "", bans: "", roles: "", risk: "" },
  rubricScores: {},
  slideIndex: 0,
  notesVisible: false
});

function loadState(defaults) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return { ...defaults, ...parsed };
  } catch {
    return defaults;
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage unavailable in restricted browser context; keep running in memory.
  }
}

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function init() {
  applyTheme(state.theme);
  renderFacts();
  renderTiming();
  renderU1();
  renderM0();
  renderU2Pillars();
  renderTierStack();
  renderP2();
  renderCases();
  renderP3();
  renderLabInputs();
  renderRubric();
  renderStarterKit();
  bindEvents();
}

function applyTheme(theme) {
  state.theme = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.theme);
  const btn = document.getElementById("themeToggleBtn");
  if (btn) btn.setAttribute("aria-pressed", String(state.theme === "light"));
}

function renderFacts() {
  const container = document.getElementById("factsRegister");
  container.innerHTML = WORKSHOP_META.facts
    .map(
      (f) => `<div class="facts-row"><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`
    )
    .join("");
}

function renderTiming() {
  const isCompact = state.mode === "compact";
  const blocks = isCompact ? TIMING_BLOCKS.compact : TIMING_BLOCKS.full;
  document.getElementById("modeFullBtn").setAttribute("aria-pressed", String(!isCompact));
  document.getElementById("modeCompactBtn").setAttribute("aria-pressed", String(isCompact));
  document.getElementById("timingTotalBadge").textContent = isCompact ? "90 phút (+30p tự làm)" : "180 phút";
  document.getElementById("timingSummaryNote").textContent = isCompact
    ? "Bản rút gọn giữ nguyên 4 mục tiêu O1–O4; bỏ giải lao giữa giờ và dành 30 phút hoàn thiện thêm tại nhà."
    : "Bản đầy đủ có 15 phút nghỉ giải lao giữa giờ và thời lượng làm trọn 8 tình huống P2 + 21 phút Lab.";

  document.getElementById("timingList").innerHTML = blocks
    .map(
      (b) => `
        <div class="timing-item">
          <span class="timing-min tabular">${esc(b.minutes)}p</span>
          <div>
            <span class="timing-title">${esc(b.label)}</span>
            <span class="timing-note">${esc(b.note)}</span>
          </div>
        </div>
      `
    )
    .join("");

  document.getElementById("m0ModeTag").textContent = isCompact
    ? "Bản 90p: ưu tiên 2 câu đánh dấu *"
    : "4 câu (180p)";
  document.getElementById("p2ModeTag").textContent = isCompact
    ? "Bản 90p: ưu tiên 5 câu * (đạt >= 4/5)"
    : "Đạt chuẩn: >= 6/8 câu (180p)";
}

function renderU1() {
  document.getElementById("breakpointsGrid").innerHTML = U1_BREAKPOINTS.map(
    (b) => `
      <article class="panel">
        <p class="small-mono" style="margin:0 0 6px;">ĐIỂM GÃY ${esc(b.code)}</p>
        <h3>${esc(b.name)}</h3>
        <p class="muted" style="margin:0 0 8px;"><strong>Triệu chứng:</strong> ${esc(b.symptom)}</p>
        <p class="muted" style="margin:0;"><strong>Hệ quả:</strong> ${esc(b.cost)}</p>
      </article>
    `
  ).join("");

  document.getElementById("realCostsGrid").innerHTML = U1_REAL_COSTS.map(
    (c) => `
      <article class="panel">
        <p class="metric-val tabular">${esc(c.metric)}</p>
        <p class="small-mono" style="margin:0 0 8px;">${esc(c.date)}</p>
        <h3 style="font-size:16px;">${esc(c.title)}</h3>
        <p class="muted" style="margin:0;">${esc(c.detail)}</p>
      </article>
    `
  ).join("");
}

function renderM0() {
  const isCompact = state.mode === "compact";
  const list = document.getElementById("m0List");
  list.innerHTML = M0_ITEMS.map((item) => {
    const selected = state.m0Selections[item.id] || "";
    const dimClass = isCompact && !item.compactIncluded ? "is-muted-compact" : "";
    const tag = item.compactIncluded ? `${item.id}*` : item.id;
    let feedbackHtml = "";
    if (state.m0Checked) {
      const ok = selected === item.answer;
      const boxClass = ok ? "is-ok" : "is-err";
      const label = selected ? (ok ? "Khớp chuẩn OPC" : `Khác chuẩn (đúng: ${item.answer})`) : `Chưa chọn (chuẩn: ${item.answer})`;
      feedbackHtml = `<div class="feedback-line ${boxClass}"><strong>${esc(label)}:</strong> ${esc(item.rationale)}</div>`;
    }
    return `
      <div class="q-item ${dimClass}">
        <div class="q-meta">
          <strong>${esc(tag)}</strong>
          ${item.compactIncluded ? '<span class="badge badge-accent">Chạy tại lớp 90p</span>' : '<span class="badge">Mở rộng 180p</span>'}
        </div>
        <p style="margin:0;">${esc(item.question)}</p>
        <div class="opt-group">
          ${item.options
            .map(
              (o) => `
                <button
                  type="button"
                  class="opt-btn"
                  data-m0-id="${esc(item.id)}"
                  data-opt="${esc(o.key)}"
                  aria-pressed="${String(selected === o.key)}"
                >
                  <span class="mono"><strong>${esc(o.key)}.</strong></span>
                  <span>${esc(o.text)}</span>
                </button>
              `
            )
            .join("")}
        </div>
        ${feedbackHtml}
      </div>
    `;
  }).join("");

  const scoreEl = document.getElementById("m0ScoreText");
  if (!state.m0Checked) {
    scoreEl.textContent = "Chưa kiểm tra";
  } else {
    const targetItems = isCompact ? M0_ITEMS.filter((i) => i.compactIncluded) : M0_ITEMS;
    const hits = targetItems.filter((i) => state.m0Selections[i.id] === i.answer).length;
    scoreEl.textContent = `Đúng ${hits} / ${targetItems.length} câu`;
  }
}

function renderU2Pillars() {
  document.getElementById("pillarsGrid").innerHTML = U2_PILLARS.map(
    (p) => `
      <article class="panel">
        <p class="small-mono" style="margin:0 0 6px;">TRỤ CỘT ${esc(p.id)} · ${esc(p.rule)}</p>
        <h3 style="font-size:16px;">${esc(p.title)}</h3>
        <p class="muted" style="margin:0 0 8px;">${esc(p.summary)}</p>
        <p class="small-mono" style="margin:0;color:var(--ink);font-weight:600;">${esc(p.contrast)}</p>
      </article>
    `
  ).join("");
}

function renderTierStack() {
  const stack = document.getElementById("tierStack");
  stack.innerHTML = FOUR_TIERS.map(
    (t, idx) => `
      <button
        type="button"
        class="tier-btn"
        role="tab"
        data-tier-idx="${idx}"
        aria-selected="${String(state.activeTier === idx)}"
      >
        <span>${esc(t.tier)}</span>
        <span class="small-mono">${esc(idx === 0 ? "Cao nhất" : `Mức ${idx + 1}`)}</span>
      </button>
    `
  ).join("");

  const cur = FOUR_TIERS[state.activeTier] || FOUR_TIERS[0];
  document.getElementById("tierDetailPanel").innerHTML = `
    <p class="small-mono" style="margin:0 0 8px;">${esc(cur.files)}</p>
    <h3>${esc(cur.tier)}</h3>
    <p class="muted" style="margin:0 0 12px;"><strong>Quyền sửa:</strong> ${esc(cur.authority)}</p>
    <p style="margin:0;"><strong>Ví dụ thực tế:</strong> ${esc(cur.example)}</p>
  `;
}

function renderP2() {
  const isCompact = state.mode === "compact";
  const labels = [
    { key: "A", text: "(A) Tự chạy nội bộ" },
    { key: "B", text: "(B) Tham vấn >= 2 vai" },
    { key: "C", text: "(C) Chờ duyệt nguyên văn" },
    { key: "D", text: "(D) Vi phạm quy tắc OPC" }
  ];

  document.getElementById("p2List").innerHTML = P2_SCENARIOS.map((s) => {
    const selected = state.p2Selections[s.id] || "";
    const dimClass = isCompact && !s.compactIncluded ? "is-muted-compact" : "";
    let feedbackHtml = "";
    if (state.p2Checked) {
      const ok = selected === s.answer;
      const boxClass = ok ? "is-ok" : "is-err";
      const statusTxt = selected ? (ok ? "Đúng" : `Sai (đáp án: ${s.answer})`) : `Chưa chọn (đáp án: ${s.answer})`;
      feedbackHtml = `<div class="feedback-line ${boxClass}"><strong>${esc(statusTxt)} · ${esc(s.rule)}:</strong> ${esc(s.rationale)}</div>`;
    }
    return `
      <div class="q-item ${dimClass}">
        <div class="q-meta">
          <strong>Câu ${esc(s.id)}${s.compactIncluded ? "*" : ""}</strong>
          ${s.compactIncluded ? '<span class="badge badge-accent">Ưu tiên bản 90p</span>' : '<span class="badge">Mở rộng / Tự làm</span>'}
        </div>
        <p style="margin:0;">${esc(s.prompt)}</p>
        <div class="opt-row-wrap">
          ${labels
            .map(
              (l) => `
                <button
                  type="button"
                  class="opt-btn"
                  data-p2-id="${s.id}"
                  data-opt="${esc(l.key)}"
                  aria-pressed="${String(selected === l.key)}"
                >
                  <span>${esc(l.text)}</span>
                </button>
              `
            )
            .join("")}
        </div>
        ${feedbackHtml}
      </div>
    `;
  }).join("");

  const scoreEl = document.getElementById("p2ScoreText");
  if (!state.p2Checked) {
    scoreEl.textContent = "Chưa chấm";
  } else {
    const activeSet = isCompact ? P2_SCENARIOS.filter((s) => s.compactIncluded) : P2_SCENARIOS;
    const passFloor = isCompact ? 4 : 6;
    const hits = activeSet.filter((s) => state.p2Selections[s.id] === s.answer).length;
    const passed = hits >= passFloor;
    scoreEl.textContent = `Đạt ${hits} / ${activeSet.length} (${passed ? "Đạt chuẩn" : `Cần >= ${passFloor}`})`;
  }
}

function renderCases() {
  document.getElementById("caseTabs").innerHTML = REAL_CASES.map(
    (c, idx) => `
      <button
        type="button"
        class="tab-btn"
        role="tab"
        data-case-idx="${idx}"
        aria-selected="${String(state.activeCase === idx)}"
      >${esc(c.tab)}</button>
    `
  ).join("");

  const cur = REAL_CASES[state.activeCase] || REAL_CASES[0];
  document.getElementById("caseDetailPanel").innerHTML = `
    <p class="small-mono" style="margin:0 0 8px;">${esc(cur.tag)}</p>
    <h3 style="margin:0 0 16px;">${esc(cur.headline)}</h3>
    <div class="case-metrics-strip" role="list">
      ${cur.metrics
        .map(
          (m) => `
            <div class="case-metric-cell" role="listitem">
              <p class="metric-val tabular" style="margin:0 0 4px;">${esc(m.value)}</p>
              <span class="muted" style="font-size:13px;">${esc(m.label)}</span>
            </div>
          `
        )
        .join("")}
    </div>
    <ol style="margin:0 0 16px;padding-left:20px;">
      ${cur.flow.map((line) => `<li style="margin-bottom:6px;">${esc(line)}</li>`).join("")}
    </ol>
    <p class="presenter-takeaway" style="margin:0;">Bài học vận hành: ${esc(cur.lesson)}</p>
  `;
}

function renderP3() {
  document.getElementById("p3Tabs").innerHTML = P3_CASES.map(
    (c) => `
      <button
        type="button"
        class="tab-btn"
        role="tab"
        data-p3-id="${esc(c.id)}"
        aria-selected="${String(state.activeP3 === c.id)}"
      >Sự cố ${esc(c.id)}</button>
    `
  ).join("");

  const cur = P3_CASES.find((c) => c.id === state.activeP3) || P3_CASES[0];
  document.getElementById("p3Prompt").textContent = `${cur.title}: ${cur.prompt}`;

  const vals = state.p3Inputs[cur.id] || { l1: "", l2: "", l3: "" };
  document.getElementById("p3L1").value = vals.l1;
  document.getElementById("p3L2").value = vals.l2;
  document.getElementById("p3L3").value = vals.l3;

  const box = document.getElementById("p3ExemplarBox");
  const btn = document.getElementById("toggleP3AnswerBtn");
  const revealed = Boolean(state.p3RevealedByCase?.[cur.id]);
  box.hidden = !revealed;
  btn.textContent = revealed ? "Ẩn đáp án mẫu 3 lớp" : "So sánh với đáp án mẫu 3 lớp";
  if (revealed) {
    box.innerHTML = `
      <p style="margin:0 0 8px;"><strong>Đáp án mẫu (${esc(cur.title)}):</strong></p>
      <p style="margin:0 0 6px;"><strong>Lớp 1 (Đúng tầng):</strong> ${esc(cur.exemplar.layer1)}</p>
      <p style="margin:0 0 6px;"><strong>Lớp 2 (Kiểm tra tất định):</strong> ${esc(cur.exemplar.layer2)}</p>
      <p style="margin:0;"><strong>Lớp 3 (Bằng chứng sau sửa):</strong> ${esc(cur.exemplar.layer3)}</p>
    `;
  }
}

function renderLabInputs() {
  document.getElementById("labWho").value = state.labInputs.who || "";
  document.getElementById("labBans").value = state.labInputs.bans || "";
  document.getElementById("labRoles").value = state.labInputs.roles || "";
  document.getElementById("labRisk").value = state.labInputs.risk || "";
}

function buildLabMarkdown() {
  const d = state.labInputs;
  return [
    "# Minimum Viable OPC Pack",
    "",
    "## 1. IDENTITY.md — Bản sắc & Điều cấm",
    `- Tôi là ai & bài toán gốc: ${d.who || "<chưa điền>"}`,
    `- Ba điều cấm & 3–5 mốc chuẩn: ${d.bans || "<chưa điền>"}`,
    "",
    "## 2. ROLES.md — Hợp đồng 3 vai (Maker != Checker)",
    `- Ranh giới Maker & Tiêu chuẩn Checker: ${d.roles || "<chưa điền>"}`,
    "",
    "## 3. COORDINATION.md — Ma trận rủi ro & Learning Log",
    `- Tự chạy vs. Chờ duyệt nguyên văn & lỗi tuần qua: ${d.risk || "<chưa điền>"}`
  ].join("\n");
}

function renderRubric() {
  document.getElementById("rubricRows").innerHTML = RUBRIC_CRITERIA.map((c) => {
    const val = state.rubricScores[c.id];
    return `
      <div class="rubric-row">
        <div>
          <strong style="display:block;">${esc(c.name)}</strong>
          <span class="muted" style="font-size:0.8125rem;">${esc(c.anchors)}</span>
        </div>
        <div class="score-pills" role="group" aria-label="Điểm ${esc(c.name)}">
          ${[0, 1, 2]
            .map(
              (n) => `
                <button
                  type="button"
                  class="score-pill tabular"
                  data-rubric-id="${esc(c.id)}"
                  data-score="${n}"
                  aria-pressed="${String(val === n)}"
                >${n}</button>
              `
            )
            .join("")}
        </div>
      </div>
    `;
  }).join("");

  const vals = RUBRIC_CRITERIA.map((c) => state.rubricScores[c.id]).filter((v) => typeof v === "number");
  const total = vals.reduce((acc, v) => acc + v, 0);
  const hasZero = vals.includes(0);
  const allRated = vals.length === RUBRIC_CRITERIA.length;

  const summary = document.getElementById("rubricSummary");
  summary.classList.remove("is-ok", "is-err");
  document.getElementById("rubricScoreBadge").textContent = `Tổng điểm: ${total} / 10`;

  const verdict = document.getElementById("rubricVerdictText");
  if (!allRated) {
    verdict.textContent = `Đã chấm ${vals.length}/5 tiêu chí. Chấm đủ 5 mục để nhận kết quả cổng.`;
  } else if (total >= 8 && !hasZero) {
    summary.classList.add("is-ok");
    verdict.textContent = "ĐẠT CỔNG (>= 8/10 và không có điểm 0). Sẵn sàng đưa bộ 5 tệp vào dự án thật sáng mai.";
  } else {
    summary.classList.add("is-err");
    verdict.textContent = hasZero
      ? "CHƯA ĐẠT: Có ít nhất 1 tiêu chí bị 0 điểm. Sửa dứt điểm mục bị 0 trước khi chạy thật."
      : "CHƯA ĐẠT: Tổng dưới 8/10. Bổ sung chi tiết cụ thể vào các mục mới đạt 1 điểm.";
  }
}

function renderStarterKit() {
  document.getElementById("kitTabs").innerHTML = STARTER_KIT_FILES.map(
    (f, idx) => `
      <button
        type="button"
        class="tab-btn"
        role="tab"
        data-kit-idx="${idx}"
        aria-selected="${String(state.activeKit === idx)}"
      >${esc(f.id)}</button>
    `
  ).join("");

  const cur = STARTER_KIT_FILES[state.activeKit] || STARTER_KIT_FILES[0];
  document.getElementById("kitFileRole").textContent = cur.role;
  document.getElementById("kitCodeView").textContent = cur.content;
}

function openPresenter(index) {
  if (typeof index === "number") state.slideIndex = index;
  saveState();
  renderSlide();
  const modal = document.getElementById("presenterModal");
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("closeDeckBtn").focus();
}

function closePresenter() {
  document.getElementById("presenterModal").hidden = true;
  document.body.style.overflow = "";
  document.getElementById("openDeckBtn").focus();
}

function renderSlide() {
  const s = SLIDES[state.slideIndex] || SLIDES[0];
  const isCompact = state.mode === "compact";
  const mins = isCompact ? `${s.minCompact} phút (90p)` : `${s.minFull} phút (180p)`;

  document.getElementById("slideCounter").textContent = `Slide ${s.num} / ${SLIDES.length}`;
  document.getElementById("slideUnitBadge").textContent = `${s.unit} · ${mins}`;
  document.getElementById("slideSectionEyebrow").textContent = `CHẶNG ${s.unit} · SLIDE ${s.num}`;
  document.getElementById("slideTitle").textContent = s.title;
  document.getElementById("slideTakeaway").textContent = `Điểm chốt: ${s.takeaway}`;

  const visual = document.getElementById("slideVisual");
  if (s.visualType === "compare-flow") {
    const d = s.visualData;
    visual.innerHTML = `
      <div class="grid-2" style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border);">
        <div style="padding-right:16px;">
          <p class="small-mono" style="margin:0 0 8px;">LỐI CŨ</p>
          <h3 style="margin:0 0 10px;">${esc(d.leftTitle)}</h3>
          <ul style="margin:0;padding-left:18px;">${d.leftPoints.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        </div>
        <div style="padding-left:16px;border-left:2px solid var(--accent);">
          <p class="small-mono" style="margin:0 0 8px;">HỆ ĐIỀU HÀNH OPC</p>
          <h3 style="margin:0 0 10px;">${esc(d.rightTitle)}</h3>
          <ul style="margin:0;padding-left:18px;">${d.rightPoints.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        </div>
      </div>
    `;
  } else if (s.visualType === "table") {
    const d = s.visualData;
    visual.innerHTML = `
      <div style="margin-top:16px;overflow-x:auto;border-top:1px solid var(--border);">
        <table>
          <thead><tr>${d.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
          <tbody>${d.rows.map((r) => `<tr>${r.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>
      </div>
    `;
  } else {
    visual.innerHTML = `
      <ol style="margin:16px 0 0;padding:16px 0 0 22px;border-top:1px solid var(--border);">
        ${s.visualData.map((step) => `<li style="margin-bottom:8px;">${esc(step)}</li>`).join("")}
      </ol>
    `;
  }

  const notesBox = document.getElementById("slideNotesBox");
  const notesBtn = document.getElementById("toggleNotesBtn");
  notesBox.hidden = !state.notesVisible;
  notesBtn.setAttribute("aria-pressed", String(state.notesVisible));
  document.getElementById("slideScriptText").textContent = s.script;

  document.getElementById("prevSlideBtn").disabled = state.slideIndex === 0;
  document.getElementById("nextSlideBtn").disabled = state.slideIndex === SLIDES.length - 1;
}

function downloadText(filename, content) {
  const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

async function copyText(text, statusEl) {
  try {
    await navigator.clipboard.writeText(text);
    statusEl.textContent = "Đã sao chép vào clipboard";
  } catch {
    statusEl.textContent = "Hãy dùng nút tải file nếu trình duyệt chặn clipboard";
  }
}

function bindEvents() {
  document.getElementById("modeFullBtn").addEventListener("click", () => {
    state.mode = "full";
    saveState();
    renderTiming();
    renderM0();
    renderP2();
    if (!document.getElementById("presenterModal").hidden) renderSlide();
  });

  document.getElementById("modeCompactBtn").addEventListener("click", () => {
    state.mode = "compact";
    saveState();
    renderTiming();
    renderM0();
    renderP2();
    if (!document.getElementById("presenterModal").hidden) renderSlide();
  });

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
    saveState();
  });

  document.getElementById("openDeckBtn").addEventListener("click", () => openPresenter());
  document.getElementById("heroStartDeckBtn").addEventListener("click", () => openPresenter(0));
  document.getElementById("closeDeckBtn").addEventListener("click", closePresenter);

  document.getElementById("prevSlideBtn").addEventListener("click", () => {
    if (state.slideIndex > 0) {
      state.slideIndex -= 1;
      saveState();
      renderSlide();
    }
  });

  document.getElementById("nextSlideBtn").addEventListener("click", () => {
    if (state.slideIndex < SLIDES.length - 1) {
      state.slideIndex += 1;
      saveState();
      renderSlide();
    }
  });

  document.getElementById("toggleNotesBtn").addEventListener("click", () => {
    state.notesVisible = !state.notesVisible;
    saveState();
    renderSlide();
  });

  document.addEventListener("keydown", (e) => {
    const modal = document.getElementById("presenterModal");
    if (modal.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closePresenter();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      if (state.slideIndex < SLIDES.length - 1) {
        state.slideIndex += 1;
        saveState();
        renderSlide();
      }
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (state.slideIndex > 0) {
        state.slideIndex -= 1;
        saveState();
        renderSlide();
      }
    } else if (e.key.toLowerCase() === "s") {
      const tag = document.activeElement?.tagName;
      if (tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        state.notesVisible = !state.notesVisible;
        saveState();
        renderSlide();
      }
    }
  });

  document.getElementById("m0List").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-m0-id]");
    if (!btn) return;
    state.m0Selections[btn.dataset.m0Id] = btn.dataset.opt;
    saveState();
    renderM0();
  });

  document.getElementById("checkM0Btn").addEventListener("click", () => {
    state.m0Checked = true;
    saveState();
    renderM0();
  });

  document.getElementById("resetM0Btn").addEventListener("click", () => {
    state.m0Selections = {};
    state.m0Checked = false;
    saveState();
    renderM0();
  });

  document.getElementById("tierStack").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tier-idx]");
    if (!btn) return;
    state.activeTier = Number(btn.dataset.tierIdx);
    saveState();
    renderTierStack();
  });

  document.getElementById("p2List").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-p2-id]");
    if (!btn) return;
    state.p2Selections[Number(btn.dataset.p2Id)] = btn.dataset.opt;
    saveState();
    renderP2();
  });

  document.getElementById("checkP2Btn").addEventListener("click", () => {
    state.p2Checked = true;
    saveState();
    renderP2();
  });

  document.getElementById("resetP2Btn").addEventListener("click", () => {
    state.p2Selections = {};
    state.p2Checked = false;
    saveState();
    renderP2();
  });

  document.getElementById("caseTabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-case-idx]");
    if (!btn) return;
    state.activeCase = Number(btn.dataset.caseIdx);
    saveState();
    renderCases();
  });

  document.getElementById("p3Tabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-p3-id]");
    if (!btn) return;
    state.activeP3 = btn.dataset.p3Id;
    saveState();
    renderP3();
  });

  ["p3L1", "p3L2", "p3L3"].forEach((id, idx) => {
    const fieldKey = ["l1", "l2", "l3"][idx];
    document.getElementById(id).addEventListener("input", (e) => {
      state.p3Inputs[state.activeP3][fieldKey] = e.target.value;
      saveState();
      document.getElementById("p3SavedState").textContent = "Đã lưu nháp cục bộ";
    });
  });

  document.getElementById("toggleP3AnswerBtn").addEventListener("click", () => {
    if (!state.p3RevealedByCase) state.p3RevealedByCase = { A: false, B: false };
    state.p3RevealedByCase[state.activeP3] = !state.p3RevealedByCase[state.activeP3];
    saveState();
    renderP3();
  });

  [
    ["labWho", "who"],
    ["labBans", "bans"],
    ["labRoles", "roles"],
    ["labRisk", "risk"]
  ].forEach(([elId, key]) => {
    document.getElementById(elId).addEventListener("input", (e) => {
      state.labInputs[key] = e.target.value;
      saveState();
      document.getElementById("labCopyStatus").textContent = "Đã lưu nháp";
    });
  });

  document.getElementById("copyLabBtn").addEventListener("click", () => {
    copyText(buildLabMarkdown(), document.getElementById("labCopyStatus"));
  });

  document.getElementById("downloadLabBtn").addEventListener("click", () => {
    downloadText("my-opc-pack.md", buildLabMarkdown());
    document.getElementById("labCopyStatus").textContent = "Đã tải my-opc-pack.md";
  });

  document.getElementById("rubricRows").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-rubric-id]");
    if (!btn) return;
    state.rubricScores[btn.dataset.rubricId] = Number(btn.dataset.score);
    saveState();
    renderRubric();
  });

  document.getElementById("kitTabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-kit-idx]");
    if (!btn) return;
    state.activeKit = Number(btn.dataset.kitIdx);
    saveState();
    document.getElementById("kitCopyStatus").textContent = "";
    renderStarterKit();
  });

  document.getElementById("copyKitBtn").addEventListener("click", () => {
    const cur = STARTER_KIT_FILES[state.activeKit] || STARTER_KIT_FILES[0];
    copyText(cur.content, document.getElementById("kitCopyStatus"));
  });

  document.getElementById("downloadKitBtn").addEventListener("click", () => {
    const cur = STARTER_KIT_FILES[state.activeKit] || STARTER_KIT_FILES[0];
    downloadText(cur.id, cur.content);
    document.getElementById("kitCopyStatus").textContent = `Đã tải ${cur.id}`;
  });
}

init();
