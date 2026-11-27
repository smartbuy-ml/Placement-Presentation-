(() => {
  const { rounds, qaList, quizBank } = window.PREP_DATA;

  const STORAGE_KEY = "prepready_state_v1";

  const defaultProgress = {
    mastered: [],
    bookmarked: [],
    bestQuizPct: null,
    theme: "light"
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultProgress };
      const parsed = JSON.parse(raw);
      return {
        mastered: Array.isArray(parsed.mastered) ? parsed.mastered : [],
        bookmarked: Array.isArray(parsed.bookmarked) ? parsed.bookmarked : [],
        bestQuizPct: typeof parsed.bestQuizPct === "number" ? parsed.bestQuizPct : null,
        theme: parsed.theme === "dark" ? "dark" : "light"
      };
    } catch {
      return { ...defaultProgress };
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  let progress = loadProgress();

  const filterState = {
    round: "all",
    subtopic: "all",
    difficulty: "all",
    search: "",
    bookmarkedOnly: false,
    unmasteredOnly: false
  };

  const openIds = new Set();

  const quizState = {
    questions: [],
    currentIndex: 0,
    answers: [],
    timed: true,
    secondsLeft: 60,
    timerId: null,
    locked: false
  };

  // DOM References
  const el = {
    navTabs: document.querySelectorAll(".nav-tab"),
    views: {
      qa: document.getElementById("view-qa"),
      quiz: document.getElementById("view-quiz"),
      readiness: document.getElementById("view-readiness")
    },
    themeToggle: document.getElementById("themeToggle"),
    themeIcon: document.getElementById("themeIcon"),
    statTotal: document.getElementById("statTotal"),
    statMastered: document.getElementById("statMastered"),
    statBookmarked: document.getElementById("statBookmarked"),
    statBestQuiz: document.getElementById("statBestQuiz"),

    roundCards: document.getElementById("roundCards"),
    searchInput: document.getElementById("searchInput"),
    subtopicSelect: document.getElementById("subtopicSelect"),
    clearFiltersBtn: document.getElementById("clearFiltersBtn"),
    difficultyPills: document.getElementById("difficultyPills"),
    filterBookmarked: document.getElementById("filterBookmarked"),
    filterUnmastered: document.getElementById("filterUnmastered"),
    toggleAllAnswersBtn: document.getElementById("toggleAllAnswersBtn"),
    resultsCount: document.getElementById("resultsCount"),
    qaList: document.getElementById("qaList"),

    quizSetupCard: document.getElementById("quizSetupCard"),
    quizActiveCard: document.getElementById("quizActiveCard"),
    quizResultCard: document.getElementById("quizResultCard"),
    quizRoundSelect: document.getElementById("quizRoundSelect"),
    quizCountSelect: document.getElementById("quizCountSelect"),
    quizTimerToggle: document.getElementById("quizTimerToggle"),
    startQuizBtn: document.getElementById("startQuizBtn"),
    quizProgressLabel: document.getElementById("quizProgressLabel"),
    quizRoundLabel: document.getElementById("quizRoundLabel"),
    quizTimerBadge: document.getElementById("quizTimerBadge"),
    quizProgressFill: document.getElementById("quizProgressFill"),
    quizQuestionText: document.getElementById("quizQuestionText"),
    quizOptionsList: document.getElementById("quizOptionsList"),
    quizExplanationBox: document.getElementById("quizExplanationBox"),
    quizFeedbackTitle: document.getElementById("quizFeedbackTitle"),
    quizFeedbackText: document.getElementById("quizFeedbackText"),
    quitQuizBtn: document.getElementById("quitQuizBtn"),
    nextQuestionBtn: document.getElementById("nextQuestionBtn"),
    quizScoreHeadline: document.getElementById("quizScoreHeadline"),
    quizScoreSubtext: document.getElementById("quizScoreSubtext"),
    quizReviewList: document.getElementById("quizReviewList"),
    retakeQuizBtn: document.getElementById("retakeQuizBtn"),

    readinessBars: document.getElementById("readinessBars"),
    resetProgressBtn: document.getElementById("resetProgressBtn")
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getRoundTitle(roundId) {
    const found = rounds.find((r) => r.id === roundId);
    return found ? found.title : roundId;
  }

  function getDifficultyBadgeClass(difficulty) {
    if (difficulty === "Easy") return "badge-emerald";
    if (difficulty === "Medium") return "badge-amber";
    return "badge-rose";
  }

  // Theme
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    el.themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  el.themeToggle.addEventListener("click", () => {
    progress.theme = progress.theme === "dark" ? "light" : "dark";
    applyTheme(progress.theme);
    saveProgress();
  });

  // View Navigation
  function switchView(viewName) {
    el.navTabs.forEach((tab) => {
      const isActive = tab.dataset.view === viewName;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    Object.entries(el.views).forEach(([key, section]) => {
      const show = key === viewName;
      section.hidden = !show;
      section.classList.toggle("active", show);
    });

    if (viewName === "readiness") {
      renderReadiness();
    }
  }

  el.navTabs.forEach((tab) => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });

  // Stats
  function renderStats() {
    el.statTotal.textContent = String(qaList.length);
    el.statMastered.textContent = String(progress.mastered.length);
    el.statBookmarked.textContent = String(progress.bookmarked.length);
    el.statBestQuiz.textContent =
      progress.bestQuizPct !== null ? `${progress.bestQuizPct}%` : "—";
  }

  // Round Cards
  function renderRoundCards() {
    const counts = rounds.reduce((acc, r) => {
      acc[r.id] =
        r.id === "all"
          ? qaList.length
          : qaList.filter((item) => item.round === r.id).length;
      return acc;
    }, {});

    el.roundCards.innerHTML = rounds
      .map(
        (r) => `
      <button
        type="button"
        class="round-card ${filterState.round === r.id ? "active" : ""}"
        data-round="${escapeHtml(r.id)}"
      >
        <div class="round-card-top">
          <span class="round-icon" aria-hidden="true">${r.icon}</span>
          <span class="round-count">${counts[r.id]} Q&amp;As</span>
        </div>
        <span class="round-title">${escapeHtml(r.title)}</span>
        <span class="round-desc">${escapeHtml(r.desc)}</span>
      </button>
    `
      )
      .join("");
  }

  el.roundCards.addEventListener("click", (event) => {
    const card = event.target.closest(".round-card");
    if (!card) return;
    filterState.round = card.dataset.round;
    filterState.subtopic = "all";
    renderRoundCards();
    populateSubtopics();
    renderQaList();
  });

  function populateSubtopics() {
    const pool =
      filterState.round === "all"
        ? qaList
        : qaList.filter((item) => item.round === filterState.round);

    const subtopics = Array.from(new Set(pool.map((item) => item.subtopic))).sort();
    el.subtopicSelect.innerHTML =
      `<option value="all">All Subtopics (${subtopics.length})</option>` +
      subtopics
        .map(
          (st) =>
            `<option value="${escapeHtml(st)}" ${
              filterState.subtopic === st ? "selected" : ""
            }>${escapeHtml(st)}</option>`
        )
        .join("");
  }

  function getFilteredQuestions() {
    const q = filterState.search.trim().toLowerCase();
    return qaList.filter((item) => {
      if (filterState.round !== "all" && item.round !== filterState.round) return false;
      if (filterState.subtopic !== "all" && item.subtopic !== filterState.subtopic) return false;
      if (filterState.difficulty !== "all" && item.difficulty !== filterState.difficulty)
        return false;
      if (filterState.bookmarkedOnly && !progress.bookmarked.includes(item.id)) return false;
      if (filterState.unmasteredOnly && progress.mastered.includes(item.id)) return false;

      if (q) {
        const haystack = [
          item.question,
          item.summary,
          item.answer,
          item.subtopic,
          getRoundTitle(item.round),
          ...(item.bullets || []),
          item.tip || ""
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }

  function renderQaList() {
    const items = getFilteredQuestions();
    el.resultsCount.textContent = `Showing ${items.length} of ${qaList.length} questions`;

    const allFilteredOpen = items.length > 0 && items.every((item) => openIds.has(item.id));
    el.toggleAllAnswersBtn.textContent = allFilteredOpen ? "Collapse All" : "Expand All";

    if (items.length === 0) {
      el.qaList.innerHTML = `
        <div class="empty-state">
          <p><strong>No matching questions found.</strong></p>
          <p>Try clearing your search or switching back to All Rounds.</p>
        </div>
      `;
      return;
    }

    el.qaList.innerHTML = items
      .map((item) => {
        const isOpen = openIds.has(item.id);
        const isMastered = progress.mastered.includes(item.id);
        const isBookmarked = progress.bookmarked.includes(item.id);

        const bulletsHtml =
          item.bullets && item.bullets.length
            ? `<ul class="qa-bullets">${item.bullets
                .map((b) => `<li>${escapeHtml(b)}</li>`)
                .join("")}</ul>`
            : "";

        const codeHtml = item.code
          ? `
          <div class="code-block-wrap">
            <div class="code-header">
              <span>${escapeHtml(item.codeLang || "code")}</span>
              <button type="button" class="copy-btn" data-copy-id="${escapeHtml(item.id)}">
                Copy
              </button>
            </div>
            <pre><code>${escapeHtml(item.code)}</code></pre>
          </div>
        `
          : "";

        const tipHtml = item.tip
          ? `<div class="qa-tip"><strong>Interviewer Tip:</strong> ${escapeHtml(item.tip)}</div>`
          : "";

        return `
        <article class="qa-card ${isOpen ? "open" : ""} ${isMastered ? "is-mastered" : ""}" data-id="${escapeHtml(item.id)}">
          <div class="qa-header" role="button" tabindex="0" aria-expanded="${isOpen}">
            <div>
              <div class="qa-meta">
                <span class="badge badge-indigo">${escapeHtml(getRoundTitle(item.round))}</span>
                <span class="badge badge-sky">${escapeHtml(item.subtopic)}</span>
                <span class="badge ${getDifficultyBadgeClass(item.difficulty)}">${escapeHtml(item.difficulty)}</span>
              </div>
              <h3 class="qa-question">${escapeHtml(item.question)}</h3>
            </div>

            <div class="qa-actions">
              <button
                type="button"
                class="action-pill ${isBookmarked ? "bookmarked" : ""}"
                data-action="bookmark"
                title="Bookmark for revision"
              >
                ${isBookmarked ? "★ Saved" : "☆ Save"}
              </button>
              <button
                type="button"
                class="action-pill ${isMastered ? "mastered" : ""}"
                data-action="master"
                title="Mark as mastered"
              >
                ${isMastered ? "✓ Mastered" : "○ Mark Done"}
              </button>
              <span class="chevron" aria-hidden="true">▼</span>
            </div>
          </div>

          <div class="qa-body" ${isOpen ? "" : "hidden"}>
            <div class="qa-summary">${escapeHtml(item.summary)}</div>
            <p class="qa-answer-text">${escapeHtml(item.answer)}</p>
            ${bulletsHtml}
            ${codeHtml}
            ${tipHtml}
          </div>
        </article>
      `;
      })
      .join("");
  }

  function toggleItemInList(arr, id) {
    const idx = arr.indexOf(id);
    if (idx === -1) arr.push(id);
    else arr.splice(idx, 1);
  }

  // Q&A List Interactions
  el.qaList.addEventListener("click", (event) => {
    const copyBtn = event.target.closest(".copy-btn");
    if (copyBtn) {
      event.stopPropagation();
      const item = qaList.find((q) => q.id === copyBtn.dataset.copyId);
      if (item && item.code && navigator.clipboard) {
        navigator.clipboard.writeText(item.code).then(() => {
          copyBtn.textContent = "Copied!";
          setTimeout(() => {
            copyBtn.textContent = "Copy";
          }, 1400);
        });
      }
      return;
    }

    const actionBtn = event.target.closest("[data-action]");
    if (actionBtn) {
      event.stopPropagation();
      const card = actionBtn.closest(".qa-card");
      const id = card.dataset.id;
      if (actionBtn.dataset.action === "bookmark") {
        toggleItemInList(progress.bookmarked, id);
      } else if (actionBtn.dataset.action === "master") {
        toggleItemInList(progress.mastered, id);
      }
      saveProgress();
      renderStats();
      renderQaList();
      return;
    }

    const header = event.target.closest(".qa-header");
    if (header) {
      const card = header.closest(".qa-card");
      const id = card.dataset.id;
      if (openIds.has(id)) openIds.delete(id);
      else openIds.add(id);
      renderQaList();
    }
  });

  el.qaList.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const header = event.target.closest(".qa-header");
    if (!header || event.target.closest("button")) return;
    event.preventDefault();
    const id = header.closest(".qa-card").dataset.id;
    if (openIds.has(id)) openIds.delete(id);
    else openIds.add(id);
    renderQaList();
  });

  // Filter Controls
  el.searchInput.addEventListener("input", () => {
    filterState.search = el.searchInput.value;
    renderQaList();
  });

  el.subtopicSelect.addEventListener("change", () => {
    filterState.subtopic = el.subtopicSelect.value;
    renderQaList();
  });

  el.difficultyPills.addEventListener("click", (event) => {
    const pill = event.target.closest(".pill");
    if (!pill) return;
    filterState.difficulty = pill.dataset.difficulty;
    el.difficultyPills.querySelectorAll(".pill").forEach((p) => {
      p.classList.toggle("active", p === pill);
    });
    renderQaList();
  });

  el.filterBookmarked.addEventListener("change", () => {
    filterState.bookmarkedOnly = el.filterBookmarked.checked;
    renderQaList();
  });

  el.filterUnmastered.addEventListener("change", () => {
    filterState.unmasteredOnly = el.filterUnmastered.checked;
    renderQaList();
  });

  el.toggleAllAnswersBtn.addEventListener("click", () => {
    const items = getFilteredQuestions();
    const allOpen = items.length > 0 && items.every((item) => openIds.has(item.id));
    items.forEach((item) => {
      if (allOpen) openIds.delete(item.id);
      else openIds.add(item.id);
    });
    renderQaList();
  });

  el.clearFiltersBtn.addEventListener("click", () => {
    filterState.round = "all";
    filterState.subtopic = "all";
    filterState.difficulty = "all";
    filterState.search = "";
    filterState.bookmarkedOnly = false;
    filterState.unmasteredOnly = false;

    el.searchInput.value = "";
    el.filterBookmarked.checked = false;
    el.filterUnmastered.checked = false;
    el.difficultyPills.querySelectorAll(".pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.difficulty === "all");
    });

    renderRoundCards();
    populateSubtopics();
    renderQaList();
  });

  // Keyboard shortcut '/' for search
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "/" &&
      !el.views.qa.hidden &&
      document.activeElement.tagName !== "INPUT" &&
      document.activeElement.tagName !== "SELECT"
    ) {
      event.preventDefault();
      el.searchInput.focus();
    }
  });

  // ================= MOCK QUIZ ENGINE =================
  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function clearQuizTimer() {
    if (quizState.timerId) {
      clearInterval(quizState.timerId);
      quizState.timerId = null;
    }
  }

  function formatSeconds(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function startQuestionTimer() {
    clearQuizTimer();
    if (!quizState.timed) {
      el.quizTimerBadge.textContent = "Untimed";
      return;
    }
    quizState.secondsLeft = 60;
    el.quizTimerBadge.textContent = formatSeconds(quizState.secondsLeft);

    quizState.timerId = setInterval(() => {
      quizState.secondsLeft -= 1;
      el.quizTimerBadge.textContent = formatSeconds(Math.max(0, quizState.secondsLeft));
      if (quizState.secondsLeft <= 0) {
        clearQuizTimer();
        handleAnswerSelection(-1);
      }
    }, 1000);
  }

  function startQuiz() {
    const roundChoice = el.quizRoundSelect.value;
    const requestedCount = Number(el.quizCountSelect.value);
    const timed = el.quizTimerToggle.value === "timed";

    const pool =
      roundChoice === "all"
        ? quizBank
        : quizBank.filter((q) => q.round === roundChoice);

    const selected = shuffleArray(pool).slice(0, Math.min(requestedCount, pool.length));

    quizState.questions = selected;
    quizState.currentIndex = 0;
    quizState.answers = [];
    quizState.timed = timed;
    quizState.locked = false;

    el.quizSetupCard.hidden = true;
    el.quizResultCard.hidden = true;
    el.quizActiveCard.hidden = false;

    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    const q = quizState.questions[quizState.currentIndex];
    const total = quizState.questions.length;
    quizState.locked = false;

    el.quizProgressLabel.textContent = `Question ${quizState.currentIndex + 1} of ${total}`;
    el.quizRoundLabel.textContent = getRoundTitle(q.round);
    el.quizProgressFill.style.width = `${(quizState.currentIndex / total) * 100}%`;

    el.quizQuestionText.textContent = q.question;
    el.quizExplanationBox.hidden = true;
    el.nextQuestionBtn.disabled = true;
    el.nextQuestionBtn.textContent =
      quizState.currentIndex === total - 1 ? "Finish & View Score" : "Next Question";

    const letters = ["A", "B", "C", "D"];
    el.quizOptionsList.innerHTML = q.options
      .map(
        (opt, idx) => `
      <button type="button" class="quiz-option-btn" data-opt-index="${idx}">
        <span class="option-letter">${letters[idx]}.</span>
        <span>${escapeHtml(opt)}</span>
      </button>
    `
      )
      .join("");

    startQuestionTimer();
  }

  function handleAnswerSelection(chosenIdx) {
    if (quizState.locked) return;
    quizState.locked = true;
    clearQuizTimer();

    const q = quizState.questions[quizState.currentIndex];
    const isCorrect = chosenIdx === q.answerIndex;

    quizState.answers.push({
      question: q,
      chosenIndex: chosenIdx,
      isCorrect
    });

    const buttons = el.quizOptionsList.querySelectorAll(".quiz-option-btn");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answerIndex) {
        btn.classList.add("correct");
      } else if (idx === chosenIdx && !isCorrect) {
        btn.classList.add("wrong");
      }
    });

    el.quizFeedbackTitle.textContent =
      chosenIdx === -1
        ? "Time's up!"
        : isCorrect
        ? "Correct!"
        : "Incorrect";
    el.quizFeedbackText.textContent = q.explanation;
    el.quizExplanationBox.hidden = false;
    el.nextQuestionBtn.disabled = false;
  }

  function finishQuiz() {
    clearQuizTimer();
    el.quizActiveCard.hidden = true;
    el.quizResultCard.hidden = false;

    const total = quizState.questions.length;
    const correctCount = quizState.answers.filter((a) => a.isCorrect).length;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    if (progress.bestQuizPct === null || pct > progress.bestQuizPct) {
      progress.bestQuizPct = pct;
      saveProgress();
      renderStats();
    }

    el.quizScoreHeadline.textContent = `You scored ${correctCount} / ${total} (${pct}%)`;
    el.quizScoreSubtext.textContent =
      pct >= 80
        ? "Strong placement readiness! Keep sharpening your edge cases."
        : pct >= 50
        ? "Solid base—review the missed explanations below and revise those subtopics."
        : "Good diagnostic run! Spend time in the Q&A Bank and retry.";

    el.quizReviewList.innerHTML = quizState.answers
      .map((entry, idx) => {
        const chosenText =
          entry.chosenIndex === -1
            ? "No answer (timed out)"
            : entry.question.options[entry.chosenIndex];
        const correctText = entry.question.options[entry.question.answerIndex];
        return `
        <div class="review-item ${entry.isCorrect ? "is-right" : "is-wrong"}">
          <h4>Q${idx + 1}. ${escapeHtml(entry.question.question)}</h4>
          <p><strong>Your answer:</strong> ${escapeHtml(chosenText)}</p>
          ${
            entry.isCorrect
              ? ""
              : `<p><strong>Correct answer:</strong> ${escapeHtml(correctText)}</p>`
          }
          <p><strong>Explanation:</strong> ${escapeHtml(entry.question.explanation)}</p>
        </div>
      `;
      })
      .join("");
  }

  el.startQuizBtn.addEventListener("click", startQuiz);

  el.quizOptionsList.addEventListener("click", (event) => {
    const btn = event.target.closest(".quiz-option-btn");
    if (!btn) return;
    handleAnswerSelection(Number(btn.dataset.optIndex));
  });

  el.nextQuestionBtn.addEventListener("click", () => {
    if (quizState.currentIndex < quizState.questions.length - 1) {
      quizState.currentIndex += 1;
      renderCurrentQuestion();
    } else {
      finishQuiz();
    }
  });

  el.quitQuizBtn.addEventListener("click", () => {
    clearQuizTimer();
    el.quizActiveCard.hidden = true;
    el.quizResultCard.hidden = true;
    el.quizSetupCard.hidden = false;
  });

  el.retakeQuizBtn.addEventListener("click", () => {
    el.quizResultCard.hidden = true;
    el.quizSetupCard.hidden = false;
  });

  // ================= READINESS =================
  function renderReadiness() {
    const roundEntries = rounds.filter((r) => r.id !== "all");
    el.readinessBars.innerHTML = roundEntries
      .map((r) => {
        const items = qaList.filter((q) => q.round === r.id);
        const masteredCount = items.filter((q) => progress.mastered.includes(q.id)).length;
        const pct = items.length ? Math.round((masteredCount / items.length) * 100) : 0;

        return `
        <div class="readiness-row">
          <div class="readiness-row-top">
            <span>${r.icon} ${escapeHtml(r.title)}</span>
            <span>${masteredCount} / ${items.length} mastered (${pct}%)</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
      })
      .join("");
  }

  el.resetProgressBtn.addEventListener("click", () => {
    const ok = window.confirm(
      "Reset all mastered questions, bookmarks, and mock quiz scores?"
    );
    if (!ok) return;
    progress = { ...defaultProgress, theme: progress.theme };
    saveProgress();
    renderStats();
    renderQaList();
    renderReadiness();
  });

  // Init
  applyTheme(progress.theme);
  renderStats();
  renderRoundCards();
  populateSubtopics();
  renderQaList();
})();
