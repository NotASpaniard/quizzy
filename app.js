(() => {
  "use strict";

  const STORAGE_KEY = "quizzyform_state_v1";
  const THEME_KEY = "quizzyform_theme";

  const uid = () => Math.random().toString(36).slice(2, 10);

  const ICONS = {
    arrowUp:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>',
    arrowDown:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    copy:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    trash:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    close:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    check:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    xCircle:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    trophy:
      '<svg class="icon icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    target:
      '<svg class="icon icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  };

  const createDefaultQuestion = (type = "single") => {
    if (type === "boolean") {
      return {
        id: uid(),
        type: "boolean",
        prompt: "",
        options: ["Đúng", "Sai"],
        correctIndices: [0],
        shortAnswer: "",
        explanation: "",
      };
    }
    if (type === "short") {
      return {
        id: uid(),
        type: "short",
        prompt: "",
        options: [],
        correctIndices: [],
        shortAnswer: "",
        explanation: "",
      };
    }
    return {
      id: uid(),
      type,
      prompt: "",
      options: ["", "", "", ""],
      correctIndices: [0],
      shortAnswer: "",
      explanation: "",
    };
  };

  const SAMPLE_QUIZ = {
    title: "Kiến thức Web & Tư duy nhanh",
    description: "Bộ quiz mẫu gồm 4 dạng câu hỏi được tạo tự động từ Form.",
    timeLimitMin: 5,
    passScore: 60,
    shuffleQuestions: false,
    shuffleOptions: false,
    instantFeedback: true,
    questions: [
      {
        id: uid(),
        type: "single",
        prompt: "Thẻ HTML nào dùng để tạo liên kết (hyperlink)?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        correctIndices: [1],
        shortAnswer: "",
        explanation: "Thẻ <a> (anchor) với thuộc tính href dùng để tạo liên kết.",
      },
      {
        id: uid(),
        type: "multi",
        prompt: "Những ngôn ngữ nào chạy trực tiếp trên trình duyệt web?",
        options: ["HTML", "CSS", "JavaScript", "Python (mặc định)"],
        correctIndices: [0, 1, 2],
        shortAnswer: "",
        explanation: "Trình duyệt web hỗ trợ trực tiếp HTML, CSS và JavaScript.",
      },
      {
        id: uid(),
        type: "boolean",
        prompt: "CSS là viết tắt của Cascading Style Sheets.",
        options: ["Đúng", "Sai"],
        correctIndices: [0],
        shortAnswer: "",
        explanation: "Chính xác. CSS là viết tắt của Cascading Style Sheets.",
      },
      {
        id: uid(),
        type: "short",
        prompt: "Mã trạng thái HTTP khi trang web không tìm thấy là số mấy?",
        options: [],
        correctIndices: [],
        shortAnswer: "404",
        explanation: "HTTP 404 Not Found nghĩa là không tìm thấy tài nguyên.",
      },
    ],
  };

  let state = {
    title: "Bộ Quiz mới của tôi",
    description: "",
    timeLimitMin: 5,
    passScore: 60,
    shuffleQuestions: false,
    shuffleOptions: false,
    instantFeedback: true,
    questions: [createDefaultQuestion("single")],
  };

  // O(1) lookup map synced with state.questions
  let questionMap = new Map();
  let saveTimer = null;

  let playSession = {
    questions: [],
    currentIndex: 0,
    answers: {},
    streak: 0,
    timerSeconds: 0,
    timerId: null,
  };

  const $ = (id) => document.getElementById(id);

  const els = {
    tabBuilder: $("tabBuilder"),
    tabPlay: $("tabPlay"),
    viewBuilder: $("viewBuilder"),
    viewPlay: $("viewPlay"),
    questionCountBadge: $("questionCountBadge"),
    quizTitle: $("quizTitle"),
    quizDesc: $("quizDesc"),
    quizTimeLimit: $("quizTimeLimit"),
    quizPassScore: $("quizPassScore"),
    optShuffleQuestions: $("optShuffleQuestions"),
    optShuffleOptions: $("optShuffleOptions"),
    optInstantFeedback: $("optInstantFeedback"),
    quickCountInput: $("quickCountInput"),
    btnGenerateCount: $("btnGenerateCount"),
    btnLoadSample: $("btnLoadSample"),
    btnClearAll: $("btnClearAll"),
    btnAddQuestion: $("btnAddQuestion"),
    btnEmptyAdd: $("btnEmptyAdd"),
    btnEmptySample: $("btnEmptySample"),
    questionsContainer: $("questionsContainer"),
    emptyBuilderState: $("emptyBuilderState"),
    btnThemeToggle: $("btnThemeToggle"),
    iconThemeMoon: $("iconThemeMoon"),
    iconThemeSun: $("iconThemeSun"),
    btnImportModal: $("btnImportModal"),
    btnExportDocx: $("btnExportDocx"),
    btnExportHtml: $("btnExportHtml"),
    btnSaveToNeon: $("btnSaveToNeon"),
    btnLoadFromNeon: $("btnLoadFromNeon"),
    btnExportJson: $("btnExportJson"),
    inputImportJson: $("inputImportJson"),
    btnOpenPicPicker: $("btnOpenPicPicker"),
    picPickerModal: $("picPickerModal"),
    btnClosePicPicker: $("btnClosePicPicker"),
    btnCancelPicPicker: $("btnCancelPicPicker"),
    btnClearPicSelection: $("btnClearPicSelection"),
    btnConfirmPicPicker: $("btnConfirmPicPicker"),
    picSelectionSummary: $("picSelectionSummary"),
    picGrid3x3: $("picGrid3x3"),
    btnPicPrevPage: $("btnPicPrevPage"),
    btnPicNextPage: $("btnPicNextPage"),
    btnLoadUsQuiz: $("btnLoadUsQuiz"),
    btnLoadUkQuiz: $("btnLoadUkQuiz"),
    allPicSummaryText: $("allPicSummaryText"),
    btnLoadAllPicBoth: $("btnLoadAllPicBoth"),
    btnDownloadAllPicDocx: $("btnDownloadAllPicDocx"),
    btnDownloadAllPicJson: $("btnDownloadAllPicJson"),
    btnPlaySwitchUs: $("btnPlaySwitchUs"),
    btnPlaySwitchUk: $("btnPlaySwitchUk"),
    btnPlaySwitchAll: $("btnPlaySwitchAll"),
    playStartScreen: $("playStartScreen"),
    playActiveScreen: $("playActiveScreen"),
    playResultScreen: $("playResultScreen"),
    playTitle: $("playTitle"),
    playDesc: $("playDesc"),
    playTotalQ: $("playTotalQ"),
    playTimeInfo: $("playTimeInfo"),
    playPassInfo: $("playPassInfo"),
    btnStartQuiz: $("btnStartQuiz"),
    hudStepText: $("hudStepText"),
    hudStreak: $("hudStreak"),
    hudProgressFill: $("hudProgressFill"),
    hudTimer: $("hudTimer"),
    hudTimerText: $("hudTimerText"),
    stageTypeTag: $("stageTypeTag"),
    stageQuestionText: $("stageQuestionText"),
    stageOptionsArea: $("stageOptionsArea"),
    stageFeedback: $("stageFeedback"),
    btnPrevQ: $("btnPrevQ"),
    btnSubmitAnswer: $("btnSubmitAnswer"),
    btnNextQ: $("btnNextQ"),
    resultIconWrap: $("resultIconWrap"),
    resultHeading: $("resultHeading"),
    resultSub: $("resultSub"),
    resultScorePercent: $("resultScorePercent"),
    resultScoreDetail: $("resultScoreDetail"),
    btnRetryQuiz: $("btnRetryQuiz"),
    btnBackToBuilder: $("btnBackToBuilder"),
    reviewList: $("reviewList"),
    importModal: $("importModal"),
    importRawText: $("importRawText"),
    importReplaceExisting: $("importReplaceExisting"),
    btnCloseImport: $("btnCloseImport"),
    btnCancelImport: $("btnCancelImport"),
    btnFillImportExample: $("btnFillImportExample"),
    btnRunImport: $("btnRunImport"),
    toastContainer: $("toastContainer"),
  };

  function rebuildQuestionMap() {
    questionMap.clear();
    for (let i = 0; i < state.questions.length; i++) {
      questionMap.set(state.questions[i].id, state.questions[i]);
    }
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    els.toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 2600);
  }

  function saveStateNow() {
    els.questionCountBadge.textContent = state.questions.length;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function scheduleSave() {
    els.questionCountBadge.textContent = state.questions.length;
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(saveStateNow, 250);
  }

  function loadState() {
    let hasSaved = false;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.questions)) {
          state = { ...state, ...parsed };
          hasSaved = parsed.questions.some((q) => (q.prompt || "").trim().length > 0);
        }
      }
    } catch (_) {
      // Keep default state
    }
    rebuildQuestionMap();
    return hasSaved;
  }

  function applyThemeIcons(theme) {
    const isDark = theme === "dark";
    els.iconThemeMoon.classList.toggle("hidden", isDark);
    els.iconThemeSun.classList.toggle("hidden", !isDark);
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    document.documentElement.setAttribute("data-theme", saved);
    applyThemeIcons(saved);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    applyThemeIcons(next);
  }

  function syncSettingsToUI() {
    els.quizTitle.value = state.title;
    els.quizDesc.value = state.description;
    els.quizTimeLimit.value = state.timeLimitMin;
    els.quizPassScore.value = state.passScore;
    els.optShuffleQuestions.checked = state.shuffleQuestions;
    els.optShuffleOptions.checked = state.shuffleOptions;
    els.optInstantFeedback.checked = state.instantFeedback;
    els.questionCountBadge.textContent = state.questions.length;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildQuestionCardElement(q, idx, total) {
    const card = document.createElement("div");
    card.className = "q-card";
    card.dataset.id = q.id;

    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let optionsHtml = "";

    if (q.type === "short") {
      optionsHtml = `
        <div class="form-group">
          <label>Đáp án đúng (không phân biệt hoa/thường)</label>
          <input type="text" class="q-short-input" value="${escapeHtml(q.shortAnswer)}" placeholder="Nhập đáp án chính xác..." />
        </div>
      `;
    } else {
      const inputType = q.type === "multi" ? "checkbox" : "radio";
      optionsHtml = `
        <div class="options-editor">
          ${q.options
            .map((opt, oIdx) => {
              const isCorrect = q.correctIndices.includes(oIdx);
              const readonlyAttr = q.type === "boolean" ? "readonly" : "";
              return `
                <div class="option-row ${isCorrect ? "is-correct" : ""}" data-oidx="${oIdx}">
                  <input
                    type="${inputType}"
                    name="correct_${q.id}"
                    class="option-correct-check"
                    data-oidx="${oIdx}"
                    ${isCorrect ? "checked" : ""}
                    title="Đánh dấu là đáp án đúng"
                  />
                  <span class="option-letter">${letters[oIdx] || oIdx + 1}</span>
                  <input
                    type="text"
                    class="option-text-input"
                    data-oidx="${oIdx}"
                    value="${escapeHtml(opt)}"
                    placeholder="Nhập lựa chọn ${letters[oIdx] || oIdx + 1}..."
                    ${readonlyAttr}
                  />
                  ${
                    q.type !== "boolean" && q.options.length > 2
                      ? `<button type="button" class="btn btn-xs btn-ghost danger-text" data-action="del-opt" data-oidx="${oIdx}" title="Xóa lựa chọn">${ICONS.close}</button>`
                      : ""
                  }
                </div>
              `;
            })
            .join("")}
        </div>
        ${
          q.type !== "boolean" && q.options.length < 8
            ? `<button type="button" class="btn btn-xs btn-outline" data-action="add-opt">+ Thêm lựa chọn</button>`
            : ""
        }
      `;
    }

    card.innerHTML = `
      <div class="q-card-header">
        <div class="q-index-pill">
          <span class="q-number">${idx + 1}</span>
          <span class="q-index-label">Form Câu ${idx + 1}</span>
        </div>
        <div class="q-card-controls">
          <select class="q-type-select" title="Loại câu hỏi">
            <option value="single" ${q.type === "single" ? "selected" : ""}>Trắc nghiệm (1 đáp án)</option>
            <option value="multi" ${q.type === "multi" ? "selected" : ""}>Nhiều đáp án</option>
            <option value="boolean" ${q.type === "boolean" ? "selected" : ""}>Đúng / Sai</option>
            <option value="short" ${q.type === "short" ? "selected" : ""}>Điền đáp án ngắn</option>
          </select>
          <button type="button" class="btn btn-xs btn-ghost" data-action="move-up" title="Lên trên" ${idx === 0 ? "disabled" : ""}>${ICONS.arrowUp}</button>
          <button type="button" class="btn btn-xs btn-ghost" data-action="move-down" title="Xuống dưới" ${idx === total - 1 ? "disabled" : ""}>${ICONS.arrowDown}</button>
          <button type="button" class="btn btn-xs btn-ghost" data-action="dup-q" title="Nhân bản">${ICONS.copy}</button>
          <button type="button" class="btn btn-xs btn-ghost danger-text" data-action="del-q" title="Xóa câu hỏi">${ICONS.trash}</button>
        </div>
      </div>

      <input
        type="text"
        class="q-prompt-input"
        value="${escapeHtml(q.prompt)}"
        placeholder="Nhập nội dung câu hỏi ${idx + 1}..."
      />

      ${optionsHtml}

      <div class="q-extra-row">
        <input
          type="text"
          class="q-explain-input"
          value="${escapeHtml(q.explanation)}"
          placeholder="Giải thích đáp án (tùy chọn, hiện sau khi trả lời)..."
        />
      </div>
    `;

    return card;
  }

  function updateEmptyState() {
    const hasQ = state.questions.length > 0;
    els.emptyBuilderState.classList.toggle("hidden", hasQ);
    els.questionsContainer.classList.toggle("hidden", !hasQ);
  }

  function reindexCards() {
    const cards = els.questionsContainer.children;
    const total = cards.length;
    for (let i = 0; i < total; i++) {
      const card = cards[i];
      card.querySelector(".q-number").textContent = i + 1;
      card.querySelector(".q-index-label").textContent = `Form Câu ${i + 1}`;
      card.querySelector('[data-action="move-up"]').disabled = i === 0;
      card.querySelector('[data-action="move-down"]').disabled = i === total - 1;
    }
  }

  function renderBuilder() {
    updateEmptyState();
    const frag = document.createDocumentFragment();
    const total = state.questions.length;
    for (let i = 0; i < total; i++) {
      frag.appendChild(buildQuestionCardElement(state.questions[i], i, total));
    }
    els.questionsContainer.replaceChildren(frag);
    saveStateNow();
  }

  function replaceSingleCard(q, idx) {
    const oldCard = els.questionsContainer.children[idx];
    if (!oldCard) {
      renderBuilder();
      return;
    }
    const newCard = buildQuestionCardElement(q, idx, state.questions.length);
    els.questionsContainer.replaceChild(newCard, oldCard);
  }

  // Event delegation on questionsContainer (eliminates N*M listeners & redundant re-renders)
  function bindDelegatedBuilderEvents() {
    const container = els.questionsContainer;

    container.addEventListener("input", (e) => {
      const card = e.target.closest(".q-card");
      if (!card) return;
      const q = questionMap.get(card.dataset.id);
      if (!q) return;

      if (e.target.classList.contains("q-prompt-input")) {
        q.prompt = e.target.value;
        scheduleSave();
      } else if (e.target.classList.contains("q-explain-input")) {
        q.explanation = e.target.value;
        scheduleSave();
      } else if (e.target.classList.contains("q-short-input")) {
        q.shortAnswer = e.target.value;
        scheduleSave();
      } else if (e.target.classList.contains("option-text-input")) {
        const oIdx = Number(e.target.dataset.oidx);
        q.options[oIdx] = e.target.value;
        scheduleSave();
      }
    });

    container.addEventListener("change", (e) => {
      const card = e.target.closest(".q-card");
      if (!card) return;
      const q = questionMap.get(card.dataset.id);
      if (!q) return;

      if (e.target.classList.contains("q-type-select")) {
        const nextType = e.target.value;
        q.type = nextType;
        if (nextType === "boolean") {
          q.options = ["Đúng", "Sai"];
          q.correctIndices = [0];
        } else if (nextType === "short") {
          q.options = [];
          q.correctIndices = [];
        } else {
          if (q.options.length < 2 || (q.options.length === 2 && q.options[0] === "Đúng")) {
            q.options = ["", "", "", ""];
          }
          if (q.correctIndices.length === 0) q.correctIndices = [0];
          if (nextType === "single" && q.correctIndices.length > 1) {
            q.correctIndices = [q.correctIndices[0]];
          }
        }
        saveStateNow();
        const idx = state.questions.indexOf(q);
        replaceSingleCard(q, idx);
      } else if (e.target.classList.contains("option-correct-check")) {
        const oIdx = Number(e.target.dataset.oidx);
        if (q.type === "multi") {
          if (e.target.checked) {
            if (!q.correctIndices.includes(oIdx)) q.correctIndices.push(oIdx);
          } else {
            q.correctIndices = q.correctIndices.filter((i) => i !== oIdx);
          }
        } else {
          q.correctIndices = [oIdx];
        }
        // Update only CSS classes in this card without rebuilding DOM
        const rows = card.querySelectorAll(".option-row");
        for (let i = 0; i < rows.length; i++) {
          rows[i].classList.toggle("is-correct", q.correctIndices.includes(i));
        }
        saveStateNow();
      }
    });

    container.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const card = btn.closest(".q-card");
      if (!card) return;
      const q = questionMap.get(card.dataset.id);
      if (!q) return;

      const idx = state.questions.indexOf(q);
      const action = btn.dataset.action;

      if (action === "add-opt") {
        q.options.push("");
        saveStateNow();
        replaceSingleCard(q, idx);
      } else if (action === "del-opt") {
        const oIdx = Number(btn.dataset.oidx);
        q.options.splice(oIdx, 1);
        q.correctIndices = q.correctIndices
          .filter((i) => i !== oIdx)
          .map((i) => (i > oIdx ? i - 1 : i));
        if (q.correctIndices.length === 0) q.correctIndices = [0];
        saveStateNow();
        replaceSingleCard(q, idx);
      } else if (action === "del-q") {
        state.questions.splice(idx, 1);
        questionMap.delete(q.id);
        card.remove();
        updateEmptyState();
        reindexCards();
        saveStateNow();
        showToast("Đã xóa câu hỏi");
      } else if (action === "dup-q") {
        const clone = JSON.parse(JSON.stringify(q));
        clone.id = uid();
        state.questions.splice(idx + 1, 0, clone);
        questionMap.set(clone.id, clone);
        const newCard = buildQuestionCardElement(clone, idx + 1, state.questions.length);
        card.insertAdjacentElement("afterend", newCard);
        reindexCards();
        saveStateNow();
        showToast("Đã nhân bản câu hỏi");
      } else if (action === "move-up" && idx > 0) {
        [state.questions[idx - 1], state.questions[idx]] = [state.questions[idx], state.questions[idx - 1]];
        container.insertBefore(card, card.previousElementSibling);
        reindexCards();
        saveStateNow();
      } else if (action === "move-down" && idx < state.questions.length - 1) {
        [state.questions[idx + 1], state.questions[idx]] = [state.questions[idx], state.questions[idx + 1]];
        container.insertBefore(card.nextElementSibling, card);
        reindexCards();
        saveStateNow();
      }
    });
  }

  // Smart Form Parser: parses raw text into quiz questions
  function parseFormTextToQuestions(raw) {
    const lines = raw
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    const parsed = [];
    let current = null;

    const qStartRe = /^(?:Câu\s*\d+[:.)\/]?|\d+[.)\/])\s*(.+)$/i;
    const optRe = /^(\*)?\s*([A-Ha-h])[.)]\s*(.+)$/;
    const inlineOptSplitRe = /\s{2,}(?=(?:\*)?[A-Ha-h][.)]\s+)/g;
    const ansRe = /^(?:Đáp án|Answer|Ans)[:\s]+([A-Ha-h,\s]+)$/i;

    const flushCurrent = () => {
      if (!current) return;
      if (current.options.length === 0) {
        current.type = "short";
      } else if (current.correctIndices.length > 1) {
        current.type = "multi";
      } else if (
        current.options.length === 2 &&
        /đúng|true/i.test(current.options[0]) &&
        /sai|false/i.test(current.options[1])
      ) {
        current.type = "boolean";
      } else {
        current.type = "single";
      }
      if (current.type !== "short" && current.correctIndices.length === 0) {
        current.correctIndices = [0];
      }
      parsed.push(current);
      current = null;
    };

    for (const line of lines) {
      const qMatch = line.match(qStartRe);
      if (qMatch) {
        flushCurrent();
        current = {
          id: uid(),
          type: "single",
          prompt: qMatch[1].trim(),
          options: [],
          correctIndices: [],
          shortAnswer: "",
          explanation: "",
        };
        continue;
      }

      if (!current) {
        current = {
          id: uid(),
          type: "single",
          prompt: line,
          options: [],
          correctIndices: [],
          shortAnswer: "",
          explanation: "",
        };
        continue;
      }

      if (optRe.test(line)) {
        const parts = line.split(inlineOptSplitRe);
        for (const part of parts) {
          const m = part.trim().match(optRe);
          if (m) {
            const isMarked = Boolean(m[1]);
            const optText = m[3].trim();
            const oIdx = current.options.length;
            current.options.push(optText);
            if (isMarked) current.correctIndices.push(oIdx);
          }
        }
        continue;
      }

      const ansMatch = line.match(ansRe);
      if (ansMatch) {
        const letters = ansMatch[1].toUpperCase().match(/[A-H]/g) || [];
        current.correctIndices = letters
          .map((ch) => ch.charCodeAt(0) - 65)
          .filter((i) => i >= 0 && i < current.options.length);
        continue;
      }

      const shortAnsMatch = line.match(/^(?:Đáp án|Answer)[:\s]+(.+)$/i);
      if (shortAnsMatch && current.options.length === 0) {
        current.shortAnswer = shortAnsMatch[1].trim();
        continue;
      }

      if (current.options.length === 0) {
        current.prompt += " " + line;
      }
    }

    flushCurrent();
    return parsed;
  }

  function switchTab(tab) {
    const isPlay = tab === "play";
    els.tabBuilder.classList.toggle("active", !isPlay);
    els.tabPlay.classList.toggle("active", isPlay);
    els.viewBuilder.classList.toggle("active", !isPlay);
    els.viewPlay.classList.toggle("active", isPlay);

    stopTimer();
    if (isPlay) {
      preparePlayStartScreen();
    }
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function preparePlayStartScreen() {
    els.playStartScreen.classList.remove("hidden");
    els.playActiveScreen.classList.add("hidden");
    els.playResultScreen.classList.add("hidden");

    const validCount = state.questions.filter((q) => q.prompt.trim().length > 0).length;
    els.playTitle.textContent = state.title.trim() || "Bộ Quiz chưa đặt tên";
    els.playDesc.textContent =
      state.description.trim() || "Hoàn thành các câu hỏi được tạo từ Form để xem kết quả.";
    els.playTotalQ.textContent = validCount;
    els.playTimeInfo.textContent = state.timeLimitMin > 0 ? `${state.timeLimitMin} phút` : "Không giới hạn";
    els.playPassInfo.textContent = `${state.passScore}%`;
    els.btnStartQuiz.disabled = validCount === 0;
    els.btnStartQuiz.textContent =
      validCount === 0 ? "Hãy thêm ít nhất 1 câu hỏi có nội dung" : "Bắt đầu làm Quiz";
  }

  function startQuiz() {
    let list = state.questions
      .filter((q) => q.prompt.trim().length > 0)
      .map((q) => {
        const clone = JSON.parse(JSON.stringify(q));
        if (state.shuffleOptions && (clone.type === "single" || clone.type === "multi")) {
          const indexed = clone.options.map((text, idx) => ({
            text,
            isCorrect: clone.correctIndices.includes(idx),
          }));
          const shuffled = shuffleArray(indexed);
          clone.options = shuffled.map((x) => x.text);
          clone.correctIndices = shuffled
            .map((x, idx) => (x.isCorrect ? idx : -1))
            .filter((idx) => idx !== -1);
        }
        return clone;
      });

    if (list.length === 0) {
      showToast("Chưa có câu hỏi hợp lệ để chơi!");
      return;
    }

    if (state.shuffleQuestions) {
      list = shuffleArray(list);
    }

    playSession = {
      questions: list,
      currentIndex: 0,
      answers: {},
      streak: 0,
      timerSeconds: state.timeLimitMin > 0 ? state.timeLimitMin * 60 : 0,
      timerId: null,
    };

    els.playStartScreen.classList.add("hidden");
    els.playResultScreen.classList.add("hidden");
    els.playActiveScreen.classList.remove("hidden");

    startTimer();
    renderPlayQuestion();
  }

  function startTimer() {
    stopTimer();
    if (state.timeLimitMin <= 0) {
      els.hudTimerText.textContent = "Tự do";
      els.hudTimer.classList.remove("danger");
      return;
    }
    updateTimerDisplay();
    playSession.timerId = setInterval(() => {
      playSession.timerSeconds--;
      updateTimerDisplay();
      if (playSession.timerSeconds <= 0) {
        stopTimer();
        showToast("Hết thời gian làm bài!");
        finishQuiz();
      }
    }, 1000);
  }

  function stopTimer() {
    if (playSession.timerId) {
      clearInterval(playSession.timerId);
      playSession.timerId = null;
    }
  }

  function updateTimerDisplay() {
    const s = Math.max(0, playSession.timerSeconds);
    const mins = String(Math.floor(s / 60)).padStart(2, "0");
    const secs = String(s % 60).padStart(2, "0");
    els.hudTimerText.textContent = `${mins}:${secs}`;
    els.hudTimer.classList.toggle("danger", s <= 30);
  }

  function checkQuestionCorrect(q, ans) {
    if (!ans) return false;
    if (q.type === "short") {
      return ans.shortText.trim().toLowerCase() === q.shortAnswer.trim().toLowerCase();
    }
    const sel = [...(ans.selectedIndices || [])].sort((a, b) => a - b);
    const cor = [...(q.correctIndices || [])].sort((a, b) => a - b);
    return sel.length === cor.length && sel.every((v, i) => v === cor[i]);
  }

  function renderPlayQuestion() {
    const { questions, currentIndex, answers } = playSession;
    const q = questions[currentIndex];
    const total = questions.length;

    els.hudStepText.textContent = `Câu ${currentIndex + 1} / ${total}`;
    els.hudProgressFill.style.width = `${((currentIndex + 1) / total) * 100}%`;

    if (playSession.streak >= 2) {
      els.hudStreak.textContent = `Chuỗi đúng: ${playSession.streak}`;
      els.hudStreak.classList.remove("hidden");
    } else {
      els.hudStreak.classList.add("hidden");
    }

    const typeLabels = {
      single: "Trắc nghiệm 1 đáp án",
      multi: "Chọn nhiều đáp án",
      boolean: "Đúng / Sai",
      short: "Điền đáp án ngắn",
    };
    els.stageTypeTag.textContent = typeLabels[q.type] || "Câu hỏi";
    els.stageQuestionText.textContent = q.prompt;

    if (!answers[q.id]) {
      answers[q.id] = { selectedIndices: [], shortText: "", submitted: false, isCorrect: false };
    }
    const ans = answers[q.id];

    els.stageOptionsArea.innerHTML = "";
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (q.type === "short") {
      const input = document.createElement("input");
      input.type = "text";
      input.placeholder = "Nhập câu trả lời của bạn...";
      input.value = ans.shortText;
      input.disabled = ans.submitted && state.instantFeedback;
      input.addEventListener("input", (e) => {
        ans.shortText = e.target.value;
      });
      els.stageOptionsArea.appendChild(input);
    } else {
      const frag = document.createDocumentFragment();
      q.options.forEach((optText, oIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "stage-option-btn";
        const isSelected = ans.selectedIndices.includes(oIdx);
        if (isSelected) btn.classList.add("selected");

        if (ans.submitted && state.instantFeedback) {
          btn.disabled = true;
          if (q.correctIndices.includes(oIdx)) btn.classList.add("correct");
          else if (isSelected) btn.classList.add("wrong");
        }

        btn.innerHTML = `
          <span class="opt-key">${letters[oIdx] || oIdx + 1}</span>
          <span>${escapeHtml(optText || `(Lựa chọn ${oIdx + 1})`)}</span>
        `;

        btn.addEventListener("click", () => {
          if (ans.submitted && state.instantFeedback) return;
          if (q.type === "multi") {
            if (ans.selectedIndices.includes(oIdx)) {
              ans.selectedIndices = ans.selectedIndices.filter((i) => i !== oIdx);
            } else {
              ans.selectedIndices.push(oIdx);
            }
          } else {
            ans.selectedIndices = [oIdx];
          }
          renderPlayQuestion();
        });

        frag.appendChild(btn);
      });
      els.stageOptionsArea.appendChild(frag);
    }

    els.btnPrevQ.disabled = currentIndex === 0;

    if (state.instantFeedback) {
      if (ans.submitted) {
        els.stageFeedback.classList.remove("hidden", "is-correct", "is-wrong");
        els.stageFeedback.classList.add(ans.isCorrect ? "is-correct" : "is-wrong");
        const explainText = q.explanation ? ` — ${q.explanation}` : "";
        els.stageFeedback.innerHTML = `${ans.isCorrect ? ICONS.check : ICONS.xCircle} <span>${
          ans.isCorrect ? "Chính xác!" : "Chưa đúng."
        }${escapeHtml(explainText)}</span>`;
        els.btnSubmitAnswer.classList.add("hidden");
        els.btnNextQ.classList.remove("hidden");
        els.btnNextQ.textContent = currentIndex === total - 1 ? "Xem kết quả" : "Câu tiếp theo";
      } else {
        els.stageFeedback.classList.add("hidden");
        els.btnSubmitAnswer.classList.remove("hidden");
        els.btnNextQ.classList.add("hidden");
      }
    } else {
      els.stageFeedback.classList.add("hidden");
      els.btnSubmitAnswer.classList.add("hidden");
      els.btnNextQ.classList.remove("hidden");
      els.btnNextQ.textContent = currentIndex === total - 1 ? "Nộp bài" : "Câu tiếp theo";
    }
  }

  function submitCurrentAnswer() {
    const q = playSession.questions[playSession.currentIndex];
    const ans = playSession.answers[q.id];
    if (q.type === "short" && !ans.shortText.trim()) {
      showToast("Hãy nhập câu trả lời trước khi kiểm tra!");
      return;
    }
    if (q.type !== "short" && ans.selectedIndices.length === 0) {
      showToast("Hãy chọn ít nhất 1 đáp án!");
      return;
    }

    ans.submitted = true;
    ans.isCorrect = checkQuestionCorrect(q, ans);
    playSession.streak = ans.isCorrect ? playSession.streak + 1 : 0;
    renderPlayQuestion();
  }

  function finishQuiz() {
    stopTimer();
    const { questions, answers } = playSession;
    let correctCount = 0;

    questions.forEach((q) => {
      const ans = answers[q.id];
      const ok = checkQuestionCorrect(q, ans);
      if (ans) ans.isCorrect = ok;
      if (ok) correctCount++;
    });

    const percent = Math.round((correctCount / questions.length) * 100);
    const passed = percent >= state.passScore;

    els.playActiveScreen.classList.add("hidden");
    els.playResultScreen.classList.remove("hidden");

    els.resultIconWrap.innerHTML = passed ? ICONS.trophy : ICONS.target;
    els.resultHeading.textContent = passed ? "Chúc mừng! Bạn đã đạt!" : "Cố gắng hơn ở lần sau nhé!";
    els.resultSub.textContent = `Mức đạt yêu cầu: ${state.passScore}%`;
    els.resultScorePercent.textContent = `${percent}%`;
    els.resultScoreDetail.textContent = `${correctCount} / ${questions.length} câu đúng`;

    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    els.reviewList.innerHTML = questions
      .map((q, idx) => {
        const ans = answers[q.id];
        const ok = checkQuestionCorrect(q, ans);
        let yourAnsText = "Chưa trả lời";
        let rightAnsText = "";

        if (q.type === "short") {
          yourAnsText = ans?.shortText?.trim() || "Chưa trả lời";
          rightAnsText = q.shortAnswer;
        } else {
          if (ans && ans.selectedIndices.length > 0) {
            yourAnsText = ans.selectedIndices.map((i) => `${letters[i]}. ${q.options[i]}`).join(", ");
          }
          rightAnsText = q.correctIndices.map((i) => `${letters[i]}. ${q.options[i]}`).join(", ");
        }

        return `
          <div class="review-item ${ok ? "pass" : "fail"}">
            <div class="review-q">${idx + 1}. ${escapeHtml(q.prompt)}</div>
            <div class="review-meta">
              <div>Bạn chọn: <strong>${escapeHtml(yourAnsText)}</strong></div>
              ${!ok ? `<div>Đáp án đúng: <strong>${escapeHtml(rightAnsText)}</strong></div>` : ""}
              ${q.explanation ? `<div>Giải thích: ${escapeHtml(q.explanation)}</div>` : ""}
            </div>
          </div>
        `;
      })
      .join("");
  }

  function exportStandaloneHtml() {
    const validQuestions = state.questions.filter((q) => q.prompt.trim().length > 0);
    if (validQuestions.length === 0) {
      showToast("Cần ít nhất 1 câu hỏi có nội dung để xuất file!");
      return;
    }

    const payload = JSON.stringify({ ...state, questions: validQuestions });
    const safeTitle = escapeHtml(state.title || "Quiz");

    const htmlDoc = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${safeTitle}</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; background: #f4f6fb; color: #0f172a; margin: 0; padding: 24px; }
  .wrap { max-width: 720px; margin: 0 auto; background: #fff; border-radius: 16px; padding: 28px; box-shadow: 0 10px 30px rgba(15,23,42,0.08); }
  h1 { margin-top: 0; }
  .q { margin-bottom: 22px; padding-bottom: 18px; border-bottom: 1px solid #e2e8f0; }
  .opt { display: block; padding: 10px 14px; margin: 6px 0; border: 1px solid #cbd5e1; border-radius: 10px; cursor: pointer; }
  .opt:hover { background: #eef2ff; border-color: #6366f1; }
  input[type="text"] { width: 100%; padding: 10px; border-radius: 10px; border: 1px solid #cbd5e1; box-sizing: border-box; }
  button { background: #6366f1; color: #fff; border: none; padding: 12px 24px; border-radius: 10px; font-weight: 700; cursor: pointer; font-size: 1rem; }
  .res { margin-top: 20px; padding: 16px; border-radius: 12px; background: #eef2ff; font-weight: 700; display: none; }
</style>
</head>
<body>
<div class="wrap">
  <h1 id="t"></h1>
  <p id="d"></p>
  <form id="f"></form>
  <button type="button" id="sub">Nộp bài</button>
  <div id="r" class="res"></div>
</div>
<script>
const DATA = ${payload};
document.getElementById("t").textContent = DATA.title;
document.getElementById("d").textContent = DATA.description || "";
const f = document.getElementById("f");
DATA.questions.forEach((q, idx) => {
  const div = document.createElement("div");
  div.className = "q";
  const strong = document.createElement("strong");
  strong.textContent = (idx + 1) + ". " + q.prompt;
  div.appendChild(strong);
  if (q.type === "short") {
    const wrap = document.createElement("div");
    wrap.style.marginTop = "8px";
    const inp = document.createElement("input");
    inp.type = "text";
    inp.name = "q_" + idx;
    inp.placeholder = "Nhập đáp án...";
    wrap.appendChild(inp);
    div.appendChild(wrap);
  } else {
    const t = q.type === "multi" ? "checkbox" : "radio";
    q.options.forEach((o, oIdx) => {
      const lbl = document.createElement("label");
      lbl.className = "opt";
      const inp = document.createElement("input");
      inp.type = t;
      inp.name = "q_" + idx;
      inp.value = oIdx;
      lbl.appendChild(inp);
      lbl.appendChild(document.createTextNode(" " + o));
      div.appendChild(lbl);
    });
  }
  f.appendChild(div);
});
document.getElementById("sub").onclick = () => {
  let score = 0;
  DATA.questions.forEach((q, idx) => {
    if (q.type === "short") {
      const val = (f.querySelector('[name="q_' + idx + '"]').value || "").trim().toLowerCase();
      if (val === q.shortAnswer.trim().toLowerCase()) score++;
    } else {
      const checked = Array.from(f.querySelectorAll('[name="q_' + idx + '"]:checked')).map(el => Number(el.value)).sort();
      const cor = [...q.correctIndices].sort();
      if (checked.length === cor.length && checked.every((v, i) => v === cor[i])) score++;
    }
  });
  const pct = Math.round((score / DATA.questions.length) * 100);
  const r = document.getElementById("r");
  r.style.display = "block";
  r.textContent = "Kết quả: " + score + "/" + DATA.questions.length + " câu đúng (" + pct + "%)";
};
</script>
</body>
</html>`;

    const blob = new Blob([htmlDoc], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(state.title || "quiz").toLowerCase().replace(/[^a-z0-9]+/gi, "-")}.html`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Đã xuất file HTML Quiz độc lập!");
  }

  // Pure-JS DOCX (OpenXML + Uncompressed ZIP STORE) Generator
  const CRC32_TABLE = (() => {
    const tbl = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      tbl[i] = c >>> 0;
    }
    return tbl;
  })();

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function buildZipStore(entries) {
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const entry of entries) {
      const nameBytes = enc.encode(entry.name);
      const dataBytes = typeof entry.content === "string" ? enc.encode(entry.content) : entry.content;
      const crc = crc32(dataBytes);
      const size = dataBytes.length;

      const localHeader = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
      lv.setUint16(8, 0, true); // STORE (no compression)
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localHeader.set(nameBytes, 30);

      localParts.push(localHeader, dataBytes);

      const centralHeader = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(centralHeader.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      centralHeader.set(nameBytes, 46);

      centralParts.push(centralHeader);
      offset += localHeader.length + dataBytes.length;
    }

    const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    const totalSize = offset + centralSize + eocd.length;
    const out = new Uint8Array(totalSize);
    let pos = 0;
    for (const part of localParts) {
      out.set(part, pos);
      pos += part.length;
    }
    for (const part of centralParts) {
      out.set(part, pos);
      pos += part.length;
    }
    out.set(eocd, pos);
    return out;
  }

  function escapeXml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function docxParagraph(text, { bold = false, sizeHalfPt = 22, spaceAfter = 100 } = {}) {
    const rPr = `<w:rPr>${bold ? "<w:b/>" : ""}<w:sz w:val="${sizeHalfPt}"/><w:szCs w:val="${sizeHalfPt}"/></w:rPr>`;
    return `<w:p><w:pPr><w:spacing w:after="${spaceAfter}"/></w:pPr><w:r>${rPr}<w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r></w:p>`;
  }

  function buildDocxBlob(title, description, questions) {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const bodyParagraphs = [];

    bodyParagraphs.push(docxParagraph(title || "QuizzyForm Quiz", { bold: true, sizeHalfPt: 34, spaceAfter: 120 }));
    if (description) {
      bodyParagraphs.push(docxParagraph(description, { sizeHalfPt: 22, spaceAfter: 180 }));
    }
    bodyParagraphs.push(docxParagraph(`Total questions: ${questions.length}`, { bold: true, sizeHalfPt: 22, spaceAfter: 200 }));

    questions.forEach((q, idx) => {
      bodyParagraphs.push(docxParagraph(`${idx + 1}. ${q.prompt}`, { bold: true, sizeHalfPt: 22, spaceAfter: 80 }));
      if (q.type === "short") {
        bodyParagraphs.push(docxParagraph("Answer: ............................................................", { sizeHalfPt: 21, spaceAfter: 140 }));
      } else {
        q.options.forEach((opt, oIdx) => {
          const isLast = oIdx === q.options.length - 1;
          bodyParagraphs.push(
            docxParagraph(`   ${letters[oIdx] || oIdx + 1}. ${opt}`, {
              sizeHalfPt: 21,
              spaceAfter: isLast ? 140 : 40,
            })
          );
        });
      }
    });

    // Page break + Answer Key
    bodyParagraphs.push('<w:p><w:r><w:br w:type="page"/></w:r></w:p>');
    bodyParagraphs.push(docxParagraph("ANSWER KEY & EXPLANATIONS", { bold: true, sizeHalfPt: 30, spaceAfter: 160 }));

    questions.forEach((q, idx) => {
      let ansText = "";
      if (q.type === "short") {
        ansText = q.shortAnswer || "(open)";
      } else {
        ansText = (q.correctIndices || [])
          .map((ci) => `${letters[ci] || ci + 1}. ${q.options[ci] || ""}`)
          .join(" | ");
      }
      const line = q.explanation
        ? `${idx + 1}. ${ansText} — ${q.explanation}`
        : `${idx + 1}. ${ansText}`;
      bodyParagraphs.push(docxParagraph(line, { sizeHalfPt: 20, spaceAfter: 80 }));
    });

    const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

    const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

    const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${bodyParagraphs.join("\n    ")}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/>
    </w:sectPr>
  </w:body>
</w:document>`;

    const zipBytes = buildZipStore([
      { name: "[Content_Types].xml", content: contentTypesXml },
      { name: "_rels/.rels", content: relsXml },
      { name: "word/document.xml", content: documentXml },
    ]);

    return new Blob([zipBytes], {
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    });
  }

  function exportDocx(title, description, questions, filenameBase = "quizzyform") {
    const valid = questions.filter((q) => (q.prompt || "").trim().length > 0);
    if (valid.length === 0) {
      showToast("Cần ít nhất 1 câu hỏi có nội dung để xuất DOCX!");
      return;
    }
    const blob = buildDocxBlob(title, description, valid);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(filenameBase || "quiz").toLowerCase().replace(/[^a-z0-9]+/gi, "-")}.docx`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Đã xuất file Word (.docx) gồm ${valid.length} câu hỏi!`);
  }

  function bindGlobalEvents() {
    els.tabBuilder.addEventListener("click", () => switchTab("builder"));
    els.tabPlay.addEventListener("click", () => switchTab("play"));
    els.btnThemeToggle.addEventListener("click", toggleTheme);

    els.quizTitle.addEventListener("input", (e) => {
      state.title = e.target.value;
      scheduleSave();
    });
    els.quizDesc.addEventListener("input", (e) => {
      state.description = e.target.value;
      scheduleSave();
    });
    els.quizTimeLimit.addEventListener("input", (e) => {
      state.timeLimitMin = Math.max(0, Number(e.target.value) || 0);
      scheduleSave();
    });
    els.quizPassScore.addEventListener("input", (e) => {
      state.passScore = Math.min(100, Math.max(10, Number(e.target.value) || 60));
      scheduleSave();
    });
    els.optShuffleQuestions.addEventListener("change", (e) => {
      state.shuffleQuestions = e.target.checked;
      saveStateNow();
    });
    els.optShuffleOptions.addEventListener("change", (e) => {
      state.shuffleOptions = e.target.checked;
      saveStateNow();
    });
    els.optInstantFeedback.addEventListener("change", (e) => {
      state.instantFeedback = e.target.checked;
      saveStateNow();
    });

    els.btnGenerateCount.addEventListener("click", () => {
      const count = Math.min(50, Math.max(1, Number(els.quickCountInput.value) || 1));
      const frag = document.createDocumentFragment();
      const startIdx = state.questions.length;
      const newTotal = startIdx + count;
      for (let i = 0; i < count; i++) {
        const q = createDefaultQuestion("single");
        state.questions.push(q);
        questionMap.set(q.id, q);
        frag.appendChild(buildQuestionCardElement(q, startIdx + i, newTotal));
      }
      els.questionsContainer.appendChild(frag);
      updateEmptyState();
      reindexCards();
      saveStateNow();
      showToast(`Đã tạo thêm ${count} form câu hỏi tương ứng!`);
    });

    const addOne = () => {
      const q = createDefaultQuestion("single");
      state.questions.push(q);
      questionMap.set(q.id, q);
      const card = buildQuestionCardElement(q, state.questions.length - 1, state.questions.length);
      els.questionsContainer.appendChild(card);
      updateEmptyState();
      reindexCards();
      saveStateNow();
    };
    els.btnAddQuestion.addEventListener("click", addOne);
    els.btnEmptyAdd.addEventListener("click", addOne);

    const loadSample = () => {
      state = JSON.parse(JSON.stringify(SAMPLE_QUIZ));
      state.questions.forEach((q) => (q.id = uid()));
      rebuildQuestionMap();
      syncSettingsToUI();
      renderBuilder();
      showToast("Đã nạp bộ Quiz mẫu!");
    };
    els.btnLoadSample.addEventListener("click", loadSample);
    els.btnEmptySample.addEventListener("click", loadSample);

    els.btnClearAll.addEventListener("click", () => {
      if (state.questions.length === 0) return;
      state.questions = [];
      questionMap.clear();
      els.questionsContainer.replaceChildren();
      updateEmptyState();
      saveStateNow();
      showToast("Đã xóa toàn bộ câu hỏi");
    });

    els.btnExportJson.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "quizzyform-backup.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Đã tải file JSON!");
    });

    els.inputImportJson.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (parsed && Array.isArray(parsed.questions)) {
            state = { ...state, ...parsed };
            rebuildQuestionMap();
            syncSettingsToUI();
            renderBuilder();
            showToast(`Đã nhập ${state.questions.length} câu hỏi từ JSON!`);
          }
        } catch {
          showToast("File JSON không hợp lệ!");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    els.btnExportDocx.addEventListener("click", () => {
      exportDocx(state.title || "QuizzyForm", state.description, state.questions, state.title || "quizzyform");
    });
    els.btnExportHtml.addEventListener("click", exportStandaloneHtml);

    const closeModal = () => els.importModal.classList.add("hidden");
    els.btnImportModal.addEventListener("click", () => els.importModal.classList.remove("hidden"));
    els.btnCloseImport.addEventListener("click", closeModal);
    els.btnCancelImport.addEventListener("click", closeModal);

    els.btnFillImportExample.addEventListener("click", () => {
      els.importRawText.value = `1. Ngôn ngữ nào dùng để tạo kiểu dáng cho trang web?
A. HTML
*B. CSS
C. SQL
D. Python

2. Trái Đất quay quanh Mặt Trời?
*A. Đúng
B. Sai

3. Những trình duyệt web phổ biến hiện nay?
*A. Google Chrome
*B. Mozilla Firefox
C. Microsoft Word
*D. Safari`;
    });

    els.btnRunImport.addEventListener("click", () => {
      const raw = els.importRawText.value.trim();
      if (!raw) {
        showToast("Hãy dán nội dung form trước!");
        return;
      }
      const parsed = parseFormTextToQuestions(raw);
      if (parsed.length === 0) {
        showToast("Không nhận diện được câu hỏi nào!");
        return;
      }
      if (els.importReplaceExisting.checked) {
        state.questions = parsed;
      } else {
        state.questions.push(...parsed);
      }
      rebuildQuestionMap();
      renderBuilder();
      closeModal();
      showToast(`Đã tự động tạo ${parsed.length} quiz từ form!`);
    });

    els.btnStartQuiz.addEventListener("click", startQuiz);
    els.btnPrevQ.addEventListener("click", () => {
      if (playSession.currentIndex > 0) {
        playSession.currentIndex--;
        renderPlayQuestion();
      }
    });
    els.btnSubmitAnswer.addEventListener("click", submitCurrentAnswer);
    els.btnNextQ.addEventListener("click", () => {
      if (playSession.currentIndex < playSession.questions.length - 1) {
        playSession.currentIndex++;
        renderPlayQuestion();
      } else {
        finishQuiz();
      }
    });
    els.btnRetryQuiz.addEventListener("click", startQuiz);
    els.btnBackToBuilder.addEventListener("click", () => switchTab("builder"));
  }

  function mapDatasetQuestion(q, prefix = "") {
    return {
      id: uid(),
      type: q.type || "single",
      prompt: prefix ? `${prefix}${q.prompt}` : q.prompt,
      options: Array.isArray(q.options) ? [...q.options] : [],
      correctIndices: Array.isArray(q.correctIndices) ? [...q.correctIndices] : [],
      shortAnswer: q.shortAnswer || "",
      explanation: q.explanation || "",
    };
  }

  function initPicGridPicker(chapters, midtermChapters = []) {
    const allSets = [
      ...(Array.isArray(chapters) ? chapters : []),
      ...(Array.isArray(midtermChapters) ? midtermChapters : []),
    ];
    if (!els.picGrid3x3 || allSets.length === 0) return;

    const PAGE_SIZE = 9;
    const picCount = (Array.isArray(chapters) ? chapters : []).reduce((s, c) => s + c.questions.length, 0);
    const items = allSets.map((ch) => {
      const shortTitle = ch.title
        .replace(/^(?:Chapter\s*\d+|Unit\s*\d+|Review)\s*:\s*/i, "")
        .replace(/\s*\(British-American Culture\)/i, "");
      return {
        id: ch.id,
        code: ch.id.toUpperCase(),
        title: shortTitle,
        fullTitle: ch.title,
        count: ch.questions.length,
        chapter: ch,
      };
    });
    items.push({
      id: "all",
      code: "ALL",
      title: "Tất cả phần pic/",
      fullTitle: `Tất cả ${(chapters || []).length} phần (pic/)`,
      count: picCount,
      chapter: null,
    });

    const totalPages = Math.ceil(items.length / PAGE_SIZE);
    let currentPage = 0;
    const selectedIds = new Set();
    const picChapterIds = (Array.isArray(chapters) ? chapters : []).map((c) => c.id);

    const isAllPicSelected = () =>
      picChapterIds.length > 0 && picChapterIds.every((id) => selectedIds.has(id));

    const updateSelectionSummary = () => {
      const selectedSets = allSets.filter((ch) => selectedIds.has(ch.id));
      const totalQ = selectedSets.reduce((sum, ch) => sum + ch.questions.length, 0);
      if (els.picSelectionSummary) {
        els.picSelectionSummary.textContent =
          selectedSets.length === 0
            ? "Chưa chọn đề nào"
            : `Đã chọn ${selectedSets.length} đề (${totalQ} câu)`;
      }
      if (els.btnConfirmPicPicker) {
        els.btnConfirmPicPicker.disabled = selectedSets.length === 0;
      }
      if (els.btnClearPicSelection) {
        els.btnClearPicSelection.disabled = selectedSets.length === 0;
      }
    };

    const renderPage = () => {
      const start = currentPage * PAGE_SIZE;
      const slice = items.slice(start, start + PAGE_SIZE);
      const frag = document.createDocumentFragment();
      const allPicActive = isAllPicSelected();

      for (const item of slice) {
        const isSelected = item.id === "all" ? allPicActive : selectedIds.has(item.id);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pic-grid-cell" + (isSelected ? " active" : "");
        btn.dataset.id = item.id;
        btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
        btn.title = `${item.fullTitle} (${item.count} câu)`;
        btn.innerHTML = `
          <div class="pic-cell-top">
            <span class="pic-cell-code">${escapeHtml(item.code)}</span>
            <span class="pic-cell-check">${isSelected ? ICONS.check : ""}</span>
          </div>
          <span class="pic-cell-title">${escapeHtml(item.title)}</span>
          <span class="pic-cell-count">${item.count} câu</span>
        `;
        frag.appendChild(btn);
      }

      els.picGrid3x3.replaceChildren(frag);
      if (els.btnPicPrevPage) els.btnPicPrevPage.disabled = currentPage === 0;
      if (els.btnPicNextPage) els.btnPicNextPage.disabled = currentPage >= totalPages - 1;
      updateSelectionSummary();
    };

    const goPage = (delta) => {
      const next = Math.max(0, Math.min(totalPages - 1, currentPage + delta));
      if (next !== currentPage) {
        currentPage = next;
        renderPage();
      }
    };

    if (els.btnPicPrevPage) els.btnPicPrevPage.addEventListener("click", () => goPage(-1));
    if (els.btnPicNextPage) els.btnPicNextPage.addEventListener("click", () => goPage(1));

    // Support swipe left/right on the 3x3 grid
    let pointerStartX = null;
    els.picGrid3x3.addEventListener("pointerdown", (e) => {
      pointerStartX = e.clientX;
    });
    els.picGrid3x3.addEventListener("pointerup", (e) => {
      if (pointerStartX === null) return;
      const dx = e.clientX - pointerStartX;
      pointerStartX = null;
      if (Math.abs(dx) > 36) {
        goPage(dx < 0 ? 1 : -1);
      }
    });

    // Event delegation for toggling multiple cells in the 3x3 grid
    els.picGrid3x3.addEventListener("click", (e) => {
      const cell = e.target.closest(".pic-grid-cell");
      if (!cell) return;
      const clickedId = cell.dataset.id;

      if (clickedId === "all") {
        if (isAllPicSelected()) {
          picChapterIds.forEach((id) => selectedIds.delete(id));
        } else {
          picChapterIds.forEach((id) => selectedIds.add(id));
        }
      } else if (selectedIds.has(clickedId)) {
        selectedIds.delete(clickedId);
      } else {
        selectedIds.add(clickedId);
      }

      renderPage();
    });

    const openPicker = () => {
      renderPage();
      if (els.picPickerModal) els.picPickerModal.classList.remove("hidden");
    };
    const closePicker = () => {
      if (els.picPickerModal) els.picPickerModal.classList.add("hidden");
    };

    if (els.btnClearPicSelection) {
      els.btnClearPicSelection.addEventListener("click", () => {
        selectedIds.clear();
        renderPage();
      });
    }

    if (els.btnConfirmPicPicker) {
      els.btnConfirmPicPicker.addEventListener("click", () => {
        const chosen = allSets.filter((ch) => selectedIds.has(ch.id));
        if (chosen.length === 0) {
          showToast("Hãy chọn ít nhất 1 đề!");
          return;
        }

        if (chosen.length === 1) {
          const ch = chosen[0];
          state.title = ch.title;
          state.description = ch.description;
          state.timeLimitMin = ch.questions.length >= 40 ? 60 : 15;
          state.questions = ch.questions.map((q) => mapDatasetQuestion(q));
        } else {
          const codes = chosen.map((ch) => ch.id.toUpperCase()).join(", ");
          const combined = chosen.flatMap((ch) =>
            ch.questions.map((q) => mapDatasetQuestion(q, `[${ch.id.toUpperCase()}] `))
          );
          state.title = `Tổng hợp ${chosen.length} đề (${codes})`;
          state.description = `Gồm ${combined.length} câu hỏi từ các đề: ${chosen.map((c) => c.title).join(" | ")}.`;
          state.timeLimitMin = Math.min(120, Math.max(20, Math.round(combined.length * 0.8)));
          state.questions = combined;
        }

        rebuildQuestionMap();
        syncSettingsToUI();
        renderBuilder();
        if (els.viewPlay.classList.contains("active")) {
          preparePlayStartScreen();
        }
        closePicker();
        showToast(`Đã nạp ${state.questions.length} câu hỏi từ ${chosen.length} đề đã chọn!`);
      });
    }

    if (els.btnOpenPicPicker) els.btnOpenPicPicker.addEventListener("click", openPicker);
    if (els.btnClosePicPicker) els.btnClosePicPicker.addEventListener("click", closePicker);
    if (els.btnCancelPicPicker) els.btnCancelPicPicker.addEventListener("click", closePicker);
    if (els.picPickerModal) {
      els.picPickerModal.addEventListener("click", (e) => {
        if (e.target === els.picPickerModal) closePicker();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && els.picPickerModal && !els.picPickerModal.classList.contains("hidden")) {
        closePicker();
      }
    });

    renderPage();
  }

  const US_CHAPTER_IDS = new Set(["ch1", "ch2", "ch3", "ch4", "ch10", "ch12", "ch14"]);
  const UK_CHAPTER_IDS = new Set(["u1", "u2", "u3", "c4", "c10", "c12", "pol"]);

  function initCombinedPicLoader() {
    const chapters = Array.isArray(window.PIC_CHAPTERS) ? window.PIC_CHAPTERS : [];
    const buildQuestions = (filterFn) =>
      chapters
        .filter(filterFn)
        .flatMap((ch) => ch.questions.map((q) => mapDatasetQuestion(q, `[${ch.id.toUpperCase()}] `)));

    const totalAll = chapters.reduce((s, c) => s + c.questions.length, 0);
    const totalUs = chapters.filter((c) => US_CHAPTER_IDS.has(c.id)).reduce((s, c) => s + c.questions.length, 0);
    const totalUk = chapters.filter((c) => UK_CHAPTER_IDS.has(c.id)).reduce((s, c) => s + c.questions.length, 0);

    if (els.allPicSummaryText) {
      els.allPicSummaryText.textContent = `Văn hoá Mỹ (${totalUs} câu) & Văn hoá Anh (${totalUk} câu) — Tổng ${totalAll} câu.`;
    }

    const loadPicSubset = (mode) => {
      if (mode === "us") {
        const list = buildQuestions((c) => US_CHAPTER_IDS.has(c.id));
        applyLoadedPayload({
          title: `Văn hoá Mỹ — American Civilization (${list.length} câu)`,
          description: `Bộ đề trắc nghiệm Văn hoá Mỹ gồm 7 chương (${list.length} câu).`,
          timeLimitMin: 45,
          questions: list,
        });
        showToast(`Đã nạp bài quiz Văn hoá Mỹ (${list.length} câu)!`);
      } else if (mode === "uk") {
        const list = buildQuestions((c) => UK_CHAPTER_IDS.has(c.id));
        applyLoadedPayload({
          title: `Văn hoá Anh — British Civilization (${list.length} câu)`,
          description: `Bộ đề trắc nghiệm Văn hoá Anh gồm 7 phần (${list.length} câu).`,
          timeLimitMin: 45,
          questions: list,
        });
        showToast(`Đã nạp bài quiz Văn hoá Anh (${list.length} câu)!`);
      } else {
        const list = buildQuestions(() => true);
        applyLoadedPayload({
          title: `Tổng hợp bộ đề pic/ (${list.length} câu)`,
          description: `Toàn bộ ${list.length} câu trắc nghiệm (Văn hoá Mỹ + Văn hoá Anh).`,
          timeLimitMin: 90,
          questions: list,
        });
        showToast(`Đã nạp toàn bộ ${list.length} câu hỏi!`);
      }
    };

    if (els.btnLoadUsQuiz) els.btnLoadUsQuiz.addEventListener("click", () => loadPicSubset("us"));
    if (els.btnLoadUkQuiz) els.btnLoadUkQuiz.addEventListener("click", () => loadPicSubset("uk"));
    if (els.btnLoadAllPicBoth) els.btnLoadAllPicBoth.addEventListener("click", () => loadPicSubset("all"));

    if (els.btnPlaySwitchUs) els.btnPlaySwitchUs.addEventListener("click", () => loadPicSubset("us"));
    if (els.btnPlaySwitchUk) els.btnPlaySwitchUk.addEventListener("click", () => loadPicSubset("uk"));
    if (els.btnPlaySwitchAll) els.btnPlaySwitchAll.addEventListener("click", () => loadPicSubset("all"));

    if (els.btnDownloadAllPicDocx) {
      els.btnDownloadAllPicDocx.addEventListener("click", () => {
        const list = buildQuestions(() => true);
        exportDocx(
          `Tong hop Quiz pic (${list.length} cau)`,
          `Toan bo ${list.length} cau trac nghiem tu thu muc pic/.`,
          list,
          "all-230-quiz-pic"
        );
      });
    }

    if (els.btnDownloadAllPicJson) {
      els.btnDownloadAllPicJson.addEventListener("click", () => {
        const list = buildQuestions(() => true);
        const payload = {
          title: `Tổng hợp bộ đề pic/ (${list.length} câu)`,
          description: `Toàn bộ ${list.length} câu trắc nghiệm trích xuất từ 47 ảnh trong thư mục pic/.`,
          timeLimitMin: 90,
          passScore: state.passScore,
          shuffleQuestions: state.shuffleQuestions,
          shuffleOptions: state.shuffleOptions,
          instantFeedback: state.instantFeedback,
          questions: list,
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "all-230-pic-quizzes.json";
        a.click();
        URL.revokeObjectURL(url);
        showToast(`Đã tải file JSON gồm ${payload.questions.length} câu hỏi!`);
      });
    }
  }

  function applyLoadedPayload(payload) {
    if (!payload || !Array.isArray(payload.questions) || payload.questions.length === 0) return false;
    state = {
      ...state,
      ...payload,
      questions: payload.questions.map((q) => mapDatasetQuestion(q)),
    };
    rebuildQuestionMap();
    syncSettingsToUI();
    renderBuilder();
    if (els.viewPlay.classList.contains("active")) {
      preparePlayStartScreen();
    }
    return true;
  }

  async function fetchLatestFromNeon(silent = false) {
    try {
      const res = await fetch("/api/quizzes/latest");
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (data && data.item && data.item.payload && applyLoadedPayload(data.item.payload)) {
        if (!silent) {
          const srcLabel = data.source === "neon" ? "Neon PostgreSQL" : "dữ liệu mặc định";
          showToast(`Đã tải ${state.questions.length} câu hỏi từ ${srcLabel}!`);
        }
        return true;
      }
    } catch (_) {
      // Fallback below when running via file:// or offline
    }
    return false;
  }

  function initNeonSync(hasSavedLocal) {
    if (els.btnSaveToNeon) {
      els.btnSaveToNeon.addEventListener("click", async () => {
        const valid = state.questions.filter((q) => (q.prompt || "").trim().length > 0);
        if (valid.length === 0) {
          showToast("Cần ít nhất 1 câu hỏi có nội dung để lưu lên Neon!");
          return;
        }
        try {
          const res = await fetch("/api/quizzes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              title: state.title || "QuizzyForm",
              payload: { ...state, questions: valid },
            }),
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Lỗi lưu Neon");
          showToast(`Đã lưu ${valid.length} câu hỏi lên Neon PostgreSQL!`);
        } catch (err) {
          showToast(`Không lưu được lên Neon: ${err.message}`);
        }
      });
    }

    if (els.btnLoadFromNeon) {
      els.btnLoadFromNeon.addEventListener("click", async () => {
        const ok = await fetchLatestFromNeon(false);
        if (!ok) showToast("Không tìm thấy dữ liệu trên Neon!");
      });
    }

    // On a fresh device/browser, auto-load the 230 questions from Neon (or static fallback)
    if (!hasSavedLocal) {
      fetchLatestFromNeon(true).then((loaded) => {
        if (!loaded && Array.isArray(window.PIC_CHAPTERS) && window.PIC_CHAPTERS.length > 0) {
          const fallbackQuestions = window.PIC_CHAPTERS.flatMap((ch) =>
            ch.questions.map((q) => mapDatasetQuestion(q, `[${ch.id.toUpperCase()}] `))
          );
          applyLoadedPayload({
            title: `Tổng hợp bộ đề pic/ (${fallbackQuestions.length} câu)`,
            description: `Toàn bộ ${fallbackQuestions.length} câu trắc nghiệm trích xuất từ 47 ảnh trong thư mục pic/.`,
            timeLimitMin: 90,
            questions: fallbackQuestions,
          });
        }
      });
    }
  }

  initTheme();
  const hasSavedLocal = loadState();
  syncSettingsToUI();
  initPicGridPicker(window.PIC_CHAPTERS, window.MIDTERM_CHAPTERS);
  initCombinedPicLoader();
  initNeonSync(hasSavedLocal);
  bindDelegatedBuilderEvents();
  bindGlobalEvents();
  renderBuilder();
})();
