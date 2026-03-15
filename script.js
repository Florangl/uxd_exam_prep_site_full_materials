const STORAGE_KEY = "uxd_exam_prep_state_v1";

const state = {
  currentSection: "dashboard",
  currentMaterialWeek: 1,
  mcqFilterWeek: "all",
  essayFilterWeek: "all",
  mcqList: [],
  mcqIndex: 0,
  mcqSelected: null,
  mcqAnswered: {},
  essayList: [],
  essayIndex: 0,
  exam: {
    questions: [],
    currentIndex: 0,
    answers: {},
    endAt: null,
    timerId: null,
    running: false,
    durationMinutes: 25
  },
  progress: {
    theme: "light",
    materialsOpened: [],
    bestMcqScore: 0,
    essayPracticed: [],
    lastExam: null
  }
};

const els = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  loadProgress();
  bindGlobalEvents();
  initMaterials();
  initMcq();
  initEssay();
  updateDashboard();
  applyTheme();
  showSection("dashboard");
});

function cacheElements() {
  els.navButtons = [...document.querySelectorAll(".nav-btn")];
  els.pages = {
    dashboard: document.getElementById("dashboardSection"),
    materials: document.getElementById("materialsSection"),
    mcq: document.getElementById("mcqSection"),
    essay: document.getElementById("essaySection"),
    exam: document.getElementById("examSection")
  };
  els.pageTitle = document.getElementById("pageTitle");
  els.pageSubtitle = document.getElementById("pageSubtitle");
  els.themeToggle = document.getElementById("themeToggle");
  els.sidebar = document.getElementById("sidebar");
  els.menuBtn = document.getElementById("menuBtn");

  els.materialWeekTabs = document.getElementById("materialWeekTabs");
  els.materialContent = document.getElementById("materialContent");

  els.mcqWeekFilter = document.getElementById("mcqWeekFilter");
  els.shuffleMcqBtn = document.getElementById("shuffleMcqBtn");
  els.resetMcqBtn = document.getElementById("resetMcqBtn");
  els.mcqProgressLabel = document.getElementById("mcqProgressLabel");
  els.mcqScoreLabel = document.getElementById("mcqScoreLabel");
  els.mcqProgressBar = document.getElementById("mcqProgressBar");
  els.mcqContainer = document.getElementById("mcqContainer");

  els.essayWeekFilter = document.getElementById("essayWeekFilter");
  els.resetEssayBtn = document.getElementById("resetEssayBtn");
  els.essayProgressLabel = document.getElementById("essayProgressLabel");
  els.essayProgressBar = document.getElementById("essayProgressBar");
  els.essayContainer = document.getElementById("essayContainer");

  els.examStartView = document.getElementById("examStartView");
  els.examRunningView = document.getElementById("examRunningView");
  els.examResultView = document.getElementById("examResultView");
  els.examDurationInput = document.getElementById("examDurationInput");
  els.examMcqCountInput = document.getElementById("examMcqCountInput");
  els.examEssayCountInput = document.getElementById("examEssayCountInput");
  els.startExamBtn = document.getElementById("startExamBtn");
  els.submitExamBtn = document.getElementById("submitExamBtn");
  els.restartExamBtn = document.getElementById("restartExamBtn");
  els.examTimer = document.getElementById("examTimer");
  els.examQuestionMap = document.getElementById("examQuestionMap");
  els.examQuestionContainer = document.getElementById("examQuestionContainer");
  els.examResultScore = document.getElementById("examResultScore");
  els.examResultCorrect = document.getElementById("examResultCorrect");
  els.examResultWrong = document.getElementById("examResultWrong");
  els.examResultDetails = document.getElementById("examResultDetails");

  els.materialsOpenedStat = document.getElementById("materialsOpenedStat");
  els.bestMcqStat = document.getElementById("bestMcqStat");
  els.essayPracticedStat = document.getElementById("essayPracticedStat");
  els.lastExamStat = document.getElementById("lastExamStat");
}

function bindGlobalEvents() {
  els.navButtons.forEach((btn) => {
    btn.addEventListener("click", () => showSection(btn.dataset.section));
  });

  [...document.querySelectorAll("[data-jump]")].forEach((btn) => {
    btn.addEventListener("click", () => showSection(btn.dataset.jump));
  });

  els.themeToggle.addEventListener("click", toggleTheme);
  els.menuBtn.addEventListener("click", () => els.sidebar.classList.toggle("open"));

  els.mcqWeekFilter.addEventListener("change", () => {
    state.mcqFilterWeek = els.mcqWeekFilter.value;
    resetMcqSession(false);
  });
  els.shuffleMcqBtn.addEventListener("click", () => {
    state.mcqList = shuffle([...state.mcqList]);
    state.mcqIndex = 0;
    state.mcqSelected = null;
    renderMcq();
  });
  els.resetMcqBtn.addEventListener("click", () => resetMcqSession(false));

  els.essayWeekFilter.addEventListener("change", () => {
    state.essayFilterWeek = els.essayWeekFilter.value;
    resetEssaySession(false);
  });
  els.resetEssayBtn.addEventListener("click", () => resetEssaySession(false));

  els.startExamBtn.addEventListener("click", startExam);
  els.submitExamBtn.addEventListener("click", () => {
    if (confirm("Yakin ingin submit ujian sekarang?")) finishExam();
  });
  els.restartExamBtn.addEventListener("click", resetExamViews);
}

function showSection(section) {
  state.currentSection = section;
  Object.entries(els.pages).forEach(([key, page]) => page.classList.toggle("active", key === section));
  els.navButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.section === section));

  const titles = {
    dashboard: ["Dashboard", "Pantau progres belajar Anda."],
    materials: ["Materi", "Baca ringkasan, definisi ahli, diagram, dan poin essay per week."],
    mcq: ["Latihan Pilihan Ganda", "Jawab soal, lihat pembahasan, dan pantau skor."],
    essay: ["Latihan Essay", "Tulis jawaban, bandingkan dengan jawaban ideal, dan cek kata kunci."],
    exam: ["Simulasi Ujian", "Mode fokus seperti ujian dengan timer dan review di akhir."]
  };
  const [title, subtitle] = titles[section];
  els.pageTitle.textContent = title;
  els.pageSubtitle.textContent = subtitle;
  els.sidebar.classList.remove("open");
}

function initMaterials() {
  const tabs = MATERIALS.map((item) => `
    <button class="week-tab ${item.week === state.currentMaterialWeek ? "active" : ""}" data-week="${item.week}">Week ${item.week}</button>
  `).join("");
  els.materialWeekTabs.innerHTML = tabs;
  els.materialWeekTabs.querySelectorAll(".week-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.currentMaterialWeek = Number(btn.dataset.week);
      markMaterialOpened(state.currentMaterialWeek);
      initMaterials();
    });
  });
  renderMaterial();
}

function renderMaterial() {
  const data = MATERIALS.find((item) => item.week === state.currentMaterialWeek);
  if (!data) return;

  const expertHtml = data.experts.length
    ? data.experts.map((exp) => `
      <div class="definition-card">
        <h4>${exp.name}</h4>
        <p><strong>Ringkas:</strong> ${exp.simple}</p>
        <p><strong>Fokus:</strong> ${exp.focus}</p>
        <p><strong>Mnemonic:</strong> ${exp.mnemonic}</p>
      </div>
    `).join("")
    : `<p>Tidak ada definisi ahli khusus pada week ini, fokus utama ada pada konsep dan struktur materi.</p>`;

  const compareHtml = data.comparisons.map((item) => `
    <div class="compare-card">
      <h4>${item.title}</h4>
      <ul class="material-summary">${item.points.map((p) => `<li>${p}</li>`).join("")}</ul>
    </div>
  `).join("");

  const content = `
    <div class="material-meta">
      <div>
        <h3>${data.title}</h3>
        <p>${data.summary}</p>
      </div>
      <div>
        <h4>Kata kunci hafalan</h4>
        <div>${data.keywords.map((item) => `<span class="highlight-inline">${item}</span>`).join("")}</div>
      </div>
    </div>

    <div class="material-blocks">
      ${accordionTemplate("Ringkasan inti & konsep utama", `<ul class="material-summary">${data.concepts.map((c) => `<li>${c}</li>`).join("")}</ul>`, true)}
      ${accordionTemplate("Definisi ahli / peneliti", expertHtml)}
      ${accordionTemplate("Perbedaan konsep yang mirip", compareHtml)}
      ${accordionTemplate("Poin penting yang berpotensi keluar di essay", `<ul class="material-summary">${data.essayPoints.map((p) => `<li>${p}</li>`).join("")}</ul>`)}
      ${accordionTemplate("Penjelasan gambar / diagram / tabel", `<ul class="material-summary">${data.visuals.map((v) => `<li>${v}</li>`).join("")}</ul>`)}
    </div>
  `;

  els.materialContent.innerHTML = content;
  els.materialContent.querySelectorAll(".accordion-toggle").forEach((btn) => {
    btn.addEventListener("click", () => btn.parentElement.classList.toggle("open"));
  });
}

function accordionTemplate(title, inner, isOpen = false) {
  return `
    <div class="accordion-item ${isOpen ? "open" : ""}">
      <button class="accordion-toggle">${title}</button>
      <div class="accordion-panel">${inner}</div>
    </div>
  `;
}

function initMcq() {
  fillWeekFilter(els.mcqWeekFilter, true);
  resetMcqSession(true);
}

function resetMcqSession(initial = false) {
  state.mcqAnswered = {};
  state.mcqSelected = null;
  state.mcqIndex = 0;
  state.mcqList = getFilteredList(MCQ_QUESTIONS, state.mcqFilterWeek);
  if (!state.mcqList.length) {
    els.mcqContainer.innerHTML = `<p>Tidak ada soal untuk filter ini.</p>`;
    return;
  }
  if (!initial) renderMcq();
  renderMcq();
}

function renderMcq() {
  const question = state.mcqList[state.mcqIndex];
  if (!question) return;
  const answered = state.mcqAnswered[question.id];
  const currentNumber = state.mcqIndex + 1;
  const total = state.mcqList.length;
  const score = Object.values(state.mcqAnswered).filter((item) => item.correct).length;
  els.mcqProgressLabel.textContent = `Soal ${currentNumber} / ${total}`;
  els.mcqScoreLabel.textContent = `Skor: ${score}`;
  els.mcqProgressBar.style.width = `${(currentNumber / total) * 100}%`;

  const optionsHtml = question.options.map((opt, idx) => {
    let className = "option-btn";
    if (state.mcqSelected === idx) className += " selected";
    if (answered) {
      if (idx === question.answer) className += " correct";
      else if (idx === answered.selected && answered.selected !== question.answer) className += " wrong";
    }
    return `<button class="${className}" data-option="${idx}" ${answered ? "disabled" : ""}>${String.fromCharCode(65 + idx)}. ${opt}</button>`;
  }).join("");

  els.mcqContainer.innerHTML = `
    <p class="exam-question-type">Week ${question.week}</p>
    <h3 class="question-title">${question.question}</h3>
    <div class="option-list">${optionsHtml}</div>
    ${answered ? renderMcqFeedback(answered, question) : ""}
    <div class="question-nav">
      <button class="secondary-btn" id="mcqPrevBtn" ${state.mcqIndex === 0 ? "disabled" : ""}>Previous</button>
      <div>
        ${answered ? "" : `<button class="primary-btn" id="submitMcqBtn" ${state.mcqSelected === null ? "disabled" : ""}>Jawab</button>`}
      </div>
      <button class="secondary-btn" id="mcqNextBtn" ${state.mcqIndex === total - 1 ? "disabled" : ""}>Next</button>
    </div>
  `;

  els.mcqContainer.querySelectorAll("[data-option]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mcqSelected = Number(btn.dataset.option);
      renderMcq();
    });
  });

  const submitBtn = document.getElementById("submitMcqBtn");
  if (submitBtn) submitBtn.addEventListener("click", submitMcqAnswer);
  document.getElementById("mcqPrevBtn").addEventListener("click", () => changeMcqIndex(-1));
  document.getElementById("mcqNextBtn").addEventListener("click", () => changeMcqIndex(1));
}

function renderMcqFeedback(answered, question) {
  return `
    <div class="feedback-panel ${answered.correct ? "correct" : "wrong"}">
      <h4>${answered.correct ? "Jawaban benar" : "Jawaban salah"}</h4>
      <p><strong>Jawaban yang benar:</strong> ${question.options[question.answer]}</p>
      <p><strong>Pembahasan:</strong> ${question.explanation}</p>
      <p><strong>Konsep inti:</strong> ${question.concept}</p>
    </div>
  `;
}

function submitMcqAnswer() {
  const question = state.mcqList[state.mcqIndex];
  if (state.mcqSelected === null || !question) return;
  state.mcqAnswered[question.id] = {
    selected: state.mcqSelected,
    correct: state.mcqSelected === question.answer
  };
  const scorePercent = Math.round((Object.values(state.mcqAnswered).filter((item) => item.correct).length / state.mcqList.length) * 100);
  if (scorePercent > state.progress.bestMcqScore) {
    state.progress.bestMcqScore = scorePercent;
    saveProgress();
    updateDashboard();
  }
  renderMcq();
}

function changeMcqIndex(step) {
  state.mcqIndex = Math.max(0, Math.min(state.mcqList.length - 1, state.mcqIndex + step));
  state.mcqSelected = null;
  renderMcq();
}

function initEssay() {
  fillWeekFilter(els.essayWeekFilter, true);
  resetEssaySession(true);
}

function resetEssaySession(initial = false) {
  state.essayIndex = 0;
  state.essayList = getFilteredList(ESSAY_QUESTIONS, state.essayFilterWeek);
  if (!initial) renderEssay();
  renderEssay();
}

function renderEssay() {
  const question = state.essayList[state.essayIndex];
  if (!question) {
    els.essayContainer.innerHTML = `<p>Tidak ada soal essay untuk filter ini.</p>`;
    return;
  }
  const currentNumber = state.essayIndex + 1;
  const total = state.essayList.length;
  els.essayProgressLabel.textContent = `Soal ${currentNumber} / ${total}`;
  els.essayProgressBar.style.width = `${(currentNumber / total) * 100}%`;

  els.essayContainer.innerHTML = `
    <p class="exam-question-type">Week ${question.week}</p>
    <h3 class="question-title">${question.question}</h3>
    <textarea class="essay-textarea" id="essayAnswerInput" placeholder="Tulis jawaban Anda di sini..."></textarea>
    <div class="question-nav">
      <button class="secondary-btn" id="essayPrevBtn" ${state.essayIndex === 0 ? "disabled" : ""}>Previous</button>
      <button class="primary-btn" id="essayCheckBtn">Selesai menjawab</button>
      <button class="secondary-btn" id="essayNextBtn" ${state.essayIndex === total - 1 ? "disabled" : ""}>Next</button>
    </div>
    <div id="essayFeedbackMount"></div>
  `;

  document.getElementById("essayPrevBtn").addEventListener("click", () => changeEssayIndex(-1));
  document.getElementById("essayNextBtn").addEventListener("click", () => changeEssayIndex(1));
  document.getElementById("essayCheckBtn").addEventListener("click", () => {
    const userAnswer = document.getElementById("essayAnswerInput").value.trim();
    showEssayFeedback(question, userAnswer);
    if (userAnswer) markEssayPracticed(question.id);
  });
}

function showEssayFeedback(question, userAnswer) {
  const missingKeywords = question.requiredKeywords.filter((item) => !userAnswer.toLowerCase().includes(item.toLowerCase()));
  document.getElementById("essayFeedbackMount").innerHTML = `
    <div class="feedback-panel">
      <h4>Poin kunci jawaban</h4>
      <ul class="material-summary">${question.keyPoints.map((point) => `<li>${point}</li>`).join("")}</ul>
      <div class="compare-box">
        <article>
          <h4>Jawaban saya</h4>
          <p>${userAnswer || "Anda belum menulis jawaban."}</p>
        </article>
        <article>
          <h4>Jawaban ideal singkat</h4>
          <p>${question.shortAnswer}</p>
        </article>
      </div>
      <div class="result-panel">
        <h4>Jawaban ideal lengkap</h4>
        <p>${question.longAnswer}</p>
      </div>
      <div class="result-panel">
        <h4>Kata kunci yang wajib ada</h4>
        <div>${question.requiredKeywords.map((item) => `<span class="highlight-inline">${item}</span>`).join("")}</div>
      </div>
      <div class="result-panel">
        <h4>Bandingkan jawaban saya dengan jawaban ideal</h4>
        <p>${missingKeywords.length ? `Kata kunci yang belum tampak jelas dalam jawaban Anda: ${missingKeywords.join(", ")}.` : "Bagus, kata kunci utama sudah cukup tampak dalam jawaban Anda."}</p>
      </div>
      <div class="result-panel">
        <h4>Tips agar jawaban terlihat paham</h4>
        <ul class="material-summary">${question.answerTips.map((tip) => `<li>${tip}</li>`).join("")}</ul>
      </div>
    </div>
  `;
}

function changeEssayIndex(step) {
  state.essayIndex = Math.max(0, Math.min(state.essayList.length - 1, state.essayIndex + step));
  renderEssay();
}

function startExam() {
  const duration = Number(els.examDurationInput.value) || 25;
  const mcqCount = Number(els.examMcqCountInput.value) || 4;
  const essayCount = Number(els.examEssayCountInput.value) || 2;

  const examMcq = shuffle([...MCQ_QUESTIONS]).slice(0, Math.min(mcqCount, MCQ_QUESTIONS.length)).map((q) => ({ ...q, type: "mcq" }));
  const examEssay = shuffle([...ESSAY_QUESTIONS]).slice(0, Math.min(essayCount, ESSAY_QUESTIONS.length)).map((q) => ({ ...q, type: "essay" }));

  state.exam.questions = shuffle([...examMcq, ...examEssay]);
  state.exam.currentIndex = 0;
  state.exam.answers = {};
  state.exam.running = true;
  state.exam.durationMinutes = duration;
  state.exam.endAt = Date.now() + duration * 60 * 1000;

  if (state.exam.timerId) clearInterval(state.exam.timerId);
  state.exam.timerId = setInterval(updateExamTimer, 1000);

  els.examStartView.classList.add("hidden");
  els.examResultView.classList.add("hidden");
  els.examRunningView.classList.remove("hidden");

  renderExamQuestionMap();
  renderExamQuestion();
  updateExamTimer();
}

function updateExamTimer() {
  const diff = state.exam.endAt - Date.now();
  if (diff <= 0) {
    els.examTimer.textContent = "00:00";
    finishExam();
    return;
  }
  const minutes = Math.floor(diff / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  els.examTimer.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function renderExamQuestionMap() {
  els.examQuestionMap.innerHTML = state.exam.questions.map((_, idx) => {
    const answer = state.exam.answers[idx];
    const classes = [idx === state.exam.currentIndex ? "current" : "", answer ? "answered" : ""].filter(Boolean).join(" ");
    return `<button class="${classes}" data-exam-index="${idx}">${idx + 1}</button>`;
  }).join("");
  els.examQuestionMap.querySelectorAll("[data-exam-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.exam.currentIndex = Number(btn.dataset.examIndex);
      renderExamQuestionMap();
      renderExamQuestion();
    });
  });
}

function renderExamQuestion() {
  const question = state.exam.questions[state.exam.currentIndex];
  if (!question) return;
  const saved = state.exam.answers[state.exam.currentIndex];

  if (question.type === "mcq") {
    const optionsHtml = question.options.map((opt, idx) => `
      <button class="option-btn ${saved?.selected === idx ? "selected" : ""}" data-exam-option="${idx}">${String.fromCharCode(65 + idx)}. ${opt}</button>
    `).join("");
    els.examQuestionContainer.innerHTML = `
      <div class="exam-question-card">
        <span class="exam-question-type">Pilihan Ganda • Week ${question.week}</span>
        <h3 class="question-title">${question.question}</h3>
        <div class="option-list">${optionsHtml}</div>
        <div class="question-nav">
          <button class="secondary-btn" id="examPrevBtn" ${state.exam.currentIndex === 0 ? "disabled" : ""}>Previous</button>
          <button class="primary-btn" id="saveExamAnswerBtn">Simpan jawaban</button>
          <button class="secondary-btn" id="examNextBtn" ${state.exam.currentIndex === state.exam.questions.length - 1 ? "disabled" : ""}>Next</button>
        </div>
      </div>
    `;
    let tempSelected = saved?.selected ?? null;
    els.examQuestionContainer.querySelectorAll("[data-exam-option]").forEach((btn) => {
      btn.addEventListener("click", () => {
        tempSelected = Number(btn.dataset.examOption);
        els.examQuestionContainer.querySelectorAll("[data-exam-option]").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
      });
    });
    document.getElementById("saveExamAnswerBtn").addEventListener("click", () => {
      if (tempSelected === null) return alert("Pilih salah satu jawaban terlebih dahulu.");
      state.exam.answers[state.exam.currentIndex] = { type: "mcq", selected: tempSelected };
      renderExamQuestionMap();
      alert("Jawaban tersimpan.");
    });
  } else {
    els.examQuestionContainer.innerHTML = `
      <div class="exam-question-card">
        <span class="exam-question-type">Essay • Week ${question.week}</span>
        <h3 class="question-title">${question.question}</h3>
        <textarea class="essay-textarea" id="examEssayInput" placeholder="Tulis jawaban essay Anda di sini...">${saved?.text || ""}</textarea>
        <div class="question-nav">
          <button class="secondary-btn" id="examPrevBtn" ${state.exam.currentIndex === 0 ? "disabled" : ""}>Previous</button>
          <button class="primary-btn" id="saveExamEssayBtn">Simpan jawaban</button>
          <button class="secondary-btn" id="examNextBtn" ${state.exam.currentIndex === state.exam.questions.length - 1 ? "disabled" : ""}>Next</button>
        </div>
      </div>
    `;
    document.getElementById("saveExamEssayBtn").addEventListener("click", () => {
      const text = document.getElementById("examEssayInput").value.trim();
      state.exam.answers[state.exam.currentIndex] = { type: "essay", text };
      renderExamQuestionMap();
      alert("Jawaban essay tersimpan.");
    });
  }

  document.getElementById("examPrevBtn").addEventListener("click", () => changeExamIndex(-1));
  document.getElementById("examNextBtn").addEventListener("click", () => changeExamIndex(1));
}

function changeExamIndex(step) {
  state.exam.currentIndex = Math.max(0, Math.min(state.exam.questions.length - 1, state.exam.currentIndex + step));
  renderExamQuestionMap();
  renderExamQuestion();
}

function finishExam() {
  if (!state.exam.running) return;
  state.exam.running = false;
  clearInterval(state.exam.timerId);

  const mcqQuestions = state.exam.questions.filter((q) => q.type === "mcq");
  const mcqResults = mcqQuestions.map((question) => {
    const idx = state.exam.questions.findIndex((q) => q.id === question.id && q.type === question.type);
    const answer = state.exam.answers[idx];
    const isCorrect = answer && answer.selected === question.answer;
    return { question, answer, isCorrect };
  });

  const correct = mcqResults.filter((r) => r.isCorrect).length;
  const wrong = mcqResults.length - correct;
  const score = mcqResults.length ? Math.round((correct / mcqResults.length) * 100) : 0;

  els.examResultScore.textContent = `${score}%`;
  els.examResultCorrect.textContent = String(correct);
  els.examResultWrong.textContent = String(wrong);

  const reviewHtml = state.exam.questions.map((question, idx) => {
    const answer = state.exam.answers[idx];
    if (question.type === "mcq") {
      const isCorrect = answer && answer.selected === question.answer;
      return `
        <div class="result-panel mcq-review-item ${isCorrect ? "correct" : "wrong"}">
          <h4>MCQ ${idx + 1}. ${question.question}</h4>
          <p><strong>Jawaban Anda:</strong> ${answer ? question.options[answer.selected] : "Belum dijawab"}</p>
          <p><strong>Jawaban benar:</strong> ${question.options[question.answer]}</p>
          <p><strong>Pembahasan:</strong> ${question.explanation}</p>
        </div>
      `;
    }

    const userText = answer?.text || "Belum dijawab";
    const missingKeywords = question.requiredKeywords.filter((item) => !userText.toLowerCase().includes(item.toLowerCase()));
    return `
      <div class="result-panel">
        <h4>Essay ${idx + 1}. ${question.question}</h4>
        <p><strong>Jawaban Anda:</strong> ${userText}</p>
        <p><strong>Jawaban ideal singkat:</strong> ${question.shortAnswer}</p>
        <p><strong>Jawaban ideal lengkap:</strong> ${question.longAnswer}</p>
        <p><strong>Kata kunci yang wajib ada:</strong> ${question.requiredKeywords.join(", ")}</p>
        <p><strong>Ringkasan kelemahan jawaban:</strong> ${missingKeywords.length ? `Beberapa kata kunci yang belum tampak jelas adalah ${missingKeywords.join(", ")}.` : "Kata kunci utama sudah cukup tercakup."}</p>
      </div>
    `;
  }).join("");

  els.examResultDetails.innerHTML = reviewHtml;
  els.examRunningView.classList.add("hidden");
  els.examResultView.classList.remove("hidden");

  state.progress.lastExam = `${score}% (${correct}/${mcqResults.length} MCQ benar)`;
  saveProgress();
  updateDashboard();
}

function resetExamViews() {
  clearInterval(state.exam.timerId);
  state.exam.running = false;
  els.examStartView.classList.remove("hidden");
  els.examRunningView.classList.add("hidden");
  els.examResultView.classList.add("hidden");
}

function fillWeekFilter(selectEl, includeAll = false) {
  const weeks = [...new Set(MATERIALS.map((item) => item.week))];
  const options = [includeAll ? `<option value="all">Semua week</option>` : "", ...weeks.map((week) => `<option value="${week}">Week ${week}</option>`)].join("");
  selectEl.innerHTML = options;
}

function getFilteredList(list, weekFilter) {
  if (weekFilter === "all") return [...list];
  return list.filter((item) => item.week === Number(weekFilter));
}

function markMaterialOpened(week) {
  if (!state.progress.materialsOpened.includes(week)) {
    state.progress.materialsOpened.push(week);
    saveProgress();
    updateDashboard();
  }
}

function markEssayPracticed(id) {
  if (!state.progress.essayPracticed.includes(id)) {
    state.progress.essayPracticed.push(id);
    saveProgress();
    updateDashboard();
  }
}

function updateDashboard() {
  els.materialsOpenedStat.textContent = String(state.progress.materialsOpened.length);
  els.bestMcqStat.textContent = `${state.progress.bestMcqScore}%`;
  els.essayPracticedStat.textContent = String(state.progress.essayPracticed.length);
  els.lastExamStat.textContent = state.progress.lastExam || "Belum ada";
}

function toggleTheme() {
  state.progress.theme = state.progress.theme === "dark" ? "light" : "dark";
  saveProgress();
  applyTheme();
}

function applyTheme() {
  document.body.classList.toggle("dark", state.progress.theme === "dark");
  els.themeToggle.textContent = state.progress.theme === "dark" ? "☀️ Light mode" : "🌙 Dark mode";
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
}

function loadProgress() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;
  try {
    const parsed = JSON.parse(saved);
    state.progress = { ...state.progress, ...parsed };
  } catch (error) {
    console.warn("Gagal memuat progress tersimpan.", error);
  }
}

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
