// Network+ matching game — tap-to-pair logic.
// Picks N random pairs from the chosen mode, shuffles both columns,
// player taps a left card then a right card to match.

const ROUND_SIZE = 8;
const STORAGE_KEY = "netplus-matching-best";

const state = {
  mode: null,
  pairs: [],
  leftCards: [],
  rightCards: [],
  selectedLeft: null,
  selectedRight: null,
  matched: 0,
  attempts: 0,
  startedAt: 0,
  endedAt: 0,
  locked: false
};

const $ = (id) => document.getElementById(id);

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function loadBest() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch { return {}; }
}

function saveBest(modeKey, accuracy, timeSec) {
  const best = loadBest();
  const prev = best[modeKey];
  // Best = highest accuracy; tiebreaker = fastest time
  if (!prev || accuracy > prev.accuracy ||
      (accuracy === prev.accuracy && timeSec < prev.timeSec)) {
    best[modeKey] = { accuracy, timeSec, date: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(best));
    return true;
  }
  return false;
}

function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

// ============================================================
// Mode selection screen
// ============================================================

function renderModeSelector() {
  const best = loadBest();
  const grid = $("mode-grid");
  grid.innerHTML = "";

  Object.entries(BANK).forEach(([key, mode]) => {
    const btn = document.createElement("button");
    btn.className = "mode-card";
    btn.type = "button";

    const bestStr = best[key]
      ? `Best: ${best[key].accuracy}% in ${fmtTime(best[key].timeSec)}`
      : `Best: —`;

    btn.innerHTML = `
      ${mode.title}
      <span class="desc">${mode.pairs.length} items in bank · ${ROUND_SIZE} per round</span>
      <span class="best">${bestStr}</span>
    `;
    btn.addEventListener("click", () => startRound(key));
    grid.appendChild(btn);
  });

  $("mode-screen").style.display = "block";
  $("game-screen").style.display = "none";
  $("results-screen").style.display = "none";
}

// ============================================================
// Round lifecycle
// ============================================================

function startRound(modeKey) {
  const mode = BANK[modeKey];
  const picked = shuffle(mode.pairs).slice(0, Math.min(ROUND_SIZE, mode.pairs.length));

  state.mode = modeKey;
  state.pairs = picked;
  state.leftCards = shuffle(picked.map((p, i) => ({ id: i, text: p[0] })));
  state.rightCards = shuffle(picked.map((p, i) => ({ id: i, text: p[1] })));
  state.selectedLeft = null;
  state.selectedRight = null;
  state.matched = 0;
  state.attempts = 0;
  state.startedAt = Date.now();
  state.endedAt = 0;
  state.locked = false;

  $("mode-screen").style.display = "none";
  $("game-screen").style.display = "block";
  $("results-screen").style.display = "none";

  $("game-title").textContent = mode.title;
  $("left-header").textContent = mode.leftLabel;
  $("right-header").textContent = mode.rightLabel;
  $("status").textContent = "Tap a card on the left, then its match on the right.";

  renderBoard();
  updateHud();
  tickTimer();
}

function renderBoard() {
  const leftCol = $("left-col");
  const rightCol = $("right-col");
  leftCol.innerHTML = "";
  rightCol.innerHTML = "";

  state.leftCards.forEach((card) => {
    const el = makeCardEl(card, "left");
    leftCol.appendChild(el);
  });
  state.rightCards.forEach((card) => {
    const el = makeCardEl(card, "right");
    rightCol.appendChild(el);
  });
}

function makeCardEl(card, side) {
  const el = document.createElement("div");
  el.className = "card";
  el.dataset.id = card.id;
  el.dataset.side = side;
  el.textContent = card.text;
  el.setAttribute("role", "button");
  el.setAttribute("tabindex", "0");
  el.addEventListener("click", () => onCardClick(el, side, card.id));
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onCardClick(el, side, card.id);
    }
  });
  return el;
}

function onCardClick(el, side, id) {
  if (state.locked) return;
  if (el.classList.contains("matched")) return;

  // Toggle off if re-tapping the same selection
  if (side === "left" && state.selectedLeft && state.selectedLeft.id === id) {
    el.classList.remove("selected");
    state.selectedLeft = null;
    return;
  }
  if (side === "right" && state.selectedRight && state.selectedRight.id === id) {
    el.classList.remove("selected");
    state.selectedRight = null;
    return;
  }

  if (side === "left") {
    if (state.selectedLeft) state.selectedLeft.el.classList.remove("selected");
    state.selectedLeft = { id, el };
  } else {
    if (state.selectedRight) state.selectedRight.el.classList.remove("selected");
    state.selectedRight = { id, el };
  }
  el.classList.add("selected");

  if (state.selectedLeft && state.selectedRight) {
    evaluateMatch();
  }
}

function evaluateMatch() {
  state.attempts++;
  const { selectedLeft: L, selectedRight: R } = state;

  if (L.id === R.id) {
    // Correct match
    state.matched++;
    L.el.classList.remove("selected");
    R.el.classList.remove("selected");
    L.el.classList.add("matched");
    R.el.classList.add("matched");

    // Animate fade
    setTimeout(() => {
      L.el.classList.add("matched-fade");
      R.el.classList.add("matched-fade");
    }, 200);

    $("status").textContent = "Correct.";
    state.selectedLeft = null;
    state.selectedRight = null;
    updateHud();

    if (state.matched === state.pairs.length) {
      state.endedAt = Date.now();
      setTimeout(endRound, 600);
    }
  } else {
    // Wrong
    state.locked = true;
    L.el.classList.add("wrong");
    R.el.classList.add("wrong");
    L.el.classList.remove("selected");
    R.el.classList.remove("selected");
    $("status").textContent = "Not a match — try again.";

    setTimeout(() => {
      L.el.classList.remove("wrong");
      R.el.classList.remove("wrong");
      state.selectedLeft = null;
      state.selectedRight = null;
      state.locked = false;
      updateHud();
    }, 600);
  }
}

function updateHud() {
  $("hud-matched").textContent = `${state.matched} / ${state.pairs.length}`;
  const acc = state.attempts === 0 ? 100 : Math.round((state.matched / state.attempts) * 100);
  $("hud-accuracy").textContent = `${acc}%`;
}

let timerHandle = null;
function tickTimer() {
  clearInterval(timerHandle);
  timerHandle = setInterval(() => {
    if (state.endedAt) {
      clearInterval(timerHandle);
      return;
    }
    const sec = (Date.now() - state.startedAt) / 1000;
    $("hud-time").textContent = fmtTime(sec);
  }, 250);
}

function endRound() {
  clearInterval(timerHandle);
  const sec = Math.round((state.endedAt - state.startedAt) / 1000);
  const accuracy = Math.round((state.matched / state.attempts) * 100);
  const isPersonalBest = saveBest(state.mode, accuracy, sec);

  $("game-screen").style.display = "none";
  $("results-screen").style.display = "block";

  $("result-title").textContent = isPersonalBest ? "New personal best." : "Round complete.";
  $("result-mode").textContent = BANK[state.mode].title;
  $("result-time").textContent = fmtTime(sec);
  $("result-accuracy").textContent = `${accuracy}%`;
  $("result-attempts").textContent = `${state.attempts} attempts for ${state.matched} matches`;
}

// ============================================================
// Wire up
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  renderModeSelector();

  $("btn-quit").addEventListener("click", () => {
    if (confirm("Quit this round? Progress will be lost.")) {
      clearInterval(timerHandle);
      renderModeSelector();
    }
  });

  $("btn-replay").addEventListener("click", () => startRound(state.mode));
  $("btn-back").addEventListener("click", renderModeSelector);

  $("btn-reset-best").addEventListener("click", () => {
    if (confirm("Clear all personal-best records?")) {
      localStorage.removeItem(STORAGE_KEY);
      renderModeSelector();
    }
  });
});
