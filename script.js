const CATEGORIES = [
  { key: "single", label: "SINGLE" },
  { key: "album", label: "ALBUM" },
  { key: "mini-album", label: "MINI-ALBUM" },
  { key: "dvdbd", label: "DVD&BD" },
  { key: "digital", label: "DIGITAL" },
];

const TRACKS = [
  { file: "al-1.png", category: "album", title: "どきどき♡クリスマスパーティー Vol.2" },
  { file: "al-2.jpg", category: "album", title: "TOKIOTOME" },
  { file: "al-3.jpg", category: "album", title: "ときめきがすべて" },
  { file: "al-4.jpg", category: "album", title: "ときめく恋と青春" },
  { file: "al-5.jpg", category: "album", title: "ときめきルールブック" },
  { file: "al-6.jpg", category: "album", title: "ときめきえがお" },

  { file: "db-1.jpg", category: "dvdbd", title: "Tynamite!!" },
  { file: "db-2.jpg", category: "dvdbd", title: "どきどき♡クリスマスパーティー2019 ~夢に続く魔法のストーリー~" },

  { file: "dig-1.jpg", category: "digital", title: "ツヨクなる" },
  { file: "dig-2.jpg", category: "digital", title: "超ときめき♡宣伝部" },
  { file: "dig-3.jpg", category: "digital", title: "かわいいメモリアル" },
  { file: "dig-4.jpg", category: "digital", title: "Sora" },
  { file: "dig-5.jpg", category: "digital", title: "リトライ、青春!" },
  { file: "dig-6.jpeg", category: "digital", title: "きみにとっての幸せになりたいの" },
  { file: "dig-7.jpg", category: "digital", title: "THE FIRST TAKE" },
  { file: "dig-8.jpg", category: "digital", title: "プリンセスヒーロー" },
  { file: "dig-9.jpeg", category: "digital", title: "こんなあたしはいかがですか" },
  { file: "dig-10.jpeg", category: "digital", title: "SHINY PINK" },
  { file: "dig-11.jpg", category: "digital", title: "うぬぼれくらいでいいじゃない" },
  { file: "dig-12.jpg", category: "digital", title: "ひみつのぶぶ" },
  { file: "dig-13.jpeg", category: "digital", title: "Happy Time" },
  { file: "dig-14.jpg", category: "digital", title: "キラキラミライ" },
  { file: "dig-15.jpg", category: "digital", title: "来世でも誇れる人生をっ!" },
  { file: "dig-16.jpeg", category: "digital", title: "あっち向いてキュン" },
  { file: "dig-17.jpg", category: "digital", title: "1000000000万%愛♡" },
  { file: "dig-18.jpeg", category: "digital", title: "画面越しのエンジェル" },
  { file: "dig-19.jpg", category: "digital", title: "開花宣言!" },
  { file: "dig-20.jpg", category: "digital", title: "私がチョコです♥" },
  { file: "dig-21.jpeg", category: "digital", title: "絶対的主人公" },
  { file: "dig-22.jpg", category: "digital", title: "どりーむじゃんぼ！" },
  { file: "dig-23.jpg", category: "digital", title: "くらえ、乙女泣き！" },

  { file: "mal-1.jpg", category: "mini-album", title: "すきすきすきすきすきすきっ！" },
  { file: "mal-2.jpg", category: "mini-album", title: "ハートギュンッと！" },

  { file: "sin-1.jpg", category: "single", title: "ドッキュン♡!!少女" },
  { file: "sin-2.jpg", category: "single", title: "季節外れのときめき♡サマー" },
  { file: "sin-3.jpg", category: "single", title: "むてきのうた" },
  { file: "sin-4.jpg", category: "single", title: "GAMBA!!" },
  { file: "sin-5.jpg", category: "single", title: "どどどどりーむ！" },
  { file: "sin-6.jpg", category: "single", title: "DEADHEAT" },
  { file: "sin-7.jpg", category: "single", title: "VICTORY STORY" },
  { file: "sin-8.jpg", category: "single", title: "恋のシェイプアップ♡" },
  { file: "sin-9.gif", category: "single", title: "トゥモロー最強説!!" },
  { file: "sin-10.jpg", category: "single", title: "STAR" },
  { file: "sin-11.jpg", category: "single", title: "LOVEイヤイヤ期" },
  { file: "sin-12.jpg", category: "single", title: "KAWAII MEMORIAL" },
  { file: "sin-13.jpg", category: "single", title: "最上級にかわいいの!" },
  { file: "sin-14.jpg", category: "single", title: "世界でいちばんアイドル×ひみつのふふふ" },
  { file: "sin-15.jpg", category: "single", title: "ハニートリガー" },
  { file: "sin-16.jpeg", category: "single", title: "Twinkle Start" },
  { file: "sin-17.jpg", category: "single", title: "ハートな胸の内♡超最強" },
  { file: "sin-18.jpg", category: "single", title: "どりーむじゃんぼ!" },
].map((t) => ({ ...t, src: "img/" + t.file }));

const state = {
  selectedImage: null,
  category: "single",
  size: 3,
  n: 3,
  board: [],
  emptyIndex: 0,
  solved: false,
  autoSolving: false,
  startTime: null,
  timerId: null,
};

function init() {
  renderTabs();
  renderImageGrid();
  bindEvents();
}

function renderTabs() {
  const tabsEl = document.getElementById("category-tabs");
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "tab-btn";
    btn.textContent = cat.label;
    btn.dataset.category = cat.key;
    if (cat.key === state.category) btn.classList.add("selected");
    btn.addEventListener("click", () => {
      state.category = cat.key;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      renderImageGrid();
    });
    tabsEl.appendChild(btn);
  });
}

function renderImageGrid() {
  const grid = document.getElementById("image-grid");
  grid.innerHTML = "";
  const tracks = TRACKS.filter((t) => t.category === state.category);
  tracks.forEach((track) => {
    const card = document.createElement("button");
    card.className = "image-thumb";
    if (track.src === state.selectedImage) card.classList.add("selected");

    const pic = document.createElement("span");
    pic.className = "image-thumb-pic";
    pic.style.backgroundImage = `url("${track.src}")`;
    card.appendChild(pic);

    const label = document.createElement("span");
    label.className = "image-thumb-title";
    label.textContent = track.title;
    card.appendChild(label);

    card.addEventListener("click", () => selectImage(track.src, card));
    grid.appendChild(card);
  });
}

function selectImage(src, btn) {
  state.selectedImage = src;
  document
    .querySelectorAll(".image-thumb")
    .forEach((b) => b.classList.remove("selected"));
  btn.classList.add("selected");
  updateStartButton();
}

function bindEvents() {
  document.querySelectorAll(".size-btn").forEach((b) => {
    b.addEventListener("click", () => {
      document
        .querySelectorAll(".size-btn")
        .forEach((x) => x.classList.remove("selected"));
      b.classList.add("selected");
      state.size = parseInt(b.dataset.size, 10);
    });
  });
  document.querySelector('.size-btn[data-size="3"]').classList.add("selected");

  document.getElementById("start-btn").addEventListener("click", startGame);
  document.getElementById("home-btn").addEventListener("click", goHome);
  document.getElementById("autosolve-btn").addEventListener("click", autoSolve);
  document.getElementById("retry-btn").addEventListener("click", () => {
    hideClearOverlay();
    startGame();
  });
  document.getElementById("to-home-btn").addEventListener("click", () => {
    hideClearOverlay();
    goHome();
  });
}

function updateStartButton() {
  document.getElementById("start-btn").disabled = !state.selectedImage;
}

function switchScreen(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function startGame() {
  state.n = state.size;
  state.solved = false;
  state.autoSolving = false;
  hideClearOverlay();
  resetAutoSolveButton();
  switchScreen("game-screen");
  buildSolvedBoard();
  shuffleBoard();
  renderBoard();
  startTimer();
}

function buildSolvedBoard() {
  const total = state.n * state.n;
  state.board = Array.from({ length: total }, (_, i) => i);
  state.emptyIndex = total - 1;
}

function getNeighbors(idx, n) {
  const row = Math.floor(idx / n);
  const col = idx % n;
  const neighbors = [];
  if (row > 0) neighbors.push(idx - n);
  if (row < n - 1) neighbors.push(idx + n);
  if (col > 0) neighbors.push(idx - 1);
  if (col < n - 1) neighbors.push(idx + 1);
  return neighbors;
}

function shuffleBoard() {
  const n = state.n;
  let empty = state.emptyIndex;
  let lastMoved = -1;
  const moveCount = n * n * 40;
  for (let i = 0; i < moveCount; i++) {
    const candidates = getNeighbors(empty, n).filter((idx) => idx !== lastMoved);
    const next = candidates[Math.floor(Math.random() * candidates.length)];
    [state.board[empty], state.board[next]] = [state.board[next], state.board[empty]];
    lastMoved = empty;
    empty = next;
  }
  state.emptyIndex = empty;
}

function renderBoard() {
  const boardEl = document.getElementById("board");
  boardEl.style.setProperty("--n", state.n);
  boardEl.innerHTML = "";
  const n = state.n;
  const total = n * n;

  state.board.forEach((tileValue, idx) => {
    const tileEl = document.createElement("div");
    tileEl.className = "tile";

    if (tileValue === total - 1) {
      tileEl.classList.add("empty");
    } else {
      const row = Math.floor(tileValue / n);
      const col = tileValue % n;
      const inner = document.createElement("div");
      inner.className = "tile-inner";
      inner.style.backgroundImage = `url("${state.selectedImage}")`;
      inner.style.width = n * 100 + "%";
      inner.style.height = n * 100 + "%";
      inner.style.transform = `translate(${-(col / n) * 100}%, ${-(row / n) * 100}%)`;
      tileEl.appendChild(inner);
      tileEl.addEventListener("click", () => onTileClick(idx));
    }
    boardEl.appendChild(tileEl);
  });
}

function onTileClick(idx) {
  if (state.solved || state.autoSolving) return;
  const neighbors = getNeighbors(idx, state.n);
  if (!neighbors.includes(state.emptyIndex)) return;
  applyMove(idx);
}

function applyMove(idx) {
  [state.board[idx], state.board[state.emptyIndex]] = [
    state.board[state.emptyIndex],
    state.board[idx],
  ];
  state.emptyIndex = idx;
  renderBoard();
  if (checkWin()) onWin();
}

function checkWin() {
  return state.board.every((v, i) => v === i);
}

function startTimer() {
  stopTimer();
  state.startTime = Date.now();
  updateTimerDisplay();
  state.timerId = setInterval(updateTimerDisplay, 1000);
}

function stopTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function updateTimerDisplay() {
  const elapsed = Math.floor((Date.now() - state.startTime) / 1000);
  document.getElementById("timer-display").textContent = formatTime(elapsed);
}

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const s = (totalSeconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function onWin() {
  state.solved = true;
  stopTimer();
  const elapsed = Math.floor((Date.now() - state.startTime) / 1000);
  document.getElementById("clear-time").textContent = formatTime(elapsed);
  showClearOverlay();
}

function showClearOverlay() {
  document.getElementById("clear-banner").classList.add("active");
}

function hideClearOverlay() {
  document.getElementById("clear-banner").classList.remove("active");
}

function goHome() {
  stopTimer();
  state.autoSolving = false;
  hideClearOverlay();
  switchScreen("home-screen");
}

function resetAutoSolveButton() {
  const btn = document.getElementById("autosolve-btn");
  btn.disabled = false;
  btn.textContent = "自動で解く";
}

/* 自動で解く: Manhattan距離 + Linear Conflict を使ったIDA*探索で手順を求め、順番に動かして見せる */
function heuristic(board, n) {
  const total = board.length;
  const blankValue = total - 1;
  let manhattan = 0;
  for (let i = 0; i < total; i++) {
    const v = board[i];
    if (v === blankValue) continue;
    const curRow = Math.floor(i / n);
    const curCol = i % n;
    const goalRow = Math.floor(v / n);
    const goalCol = v % n;
    manhattan += Math.abs(curRow - goalRow) + Math.abs(curCol - goalCol);
  }

  let conflicts = 0;
  for (let row = 0; row < n; row++) {
    const goalColsInRow = [];
    for (let col = 0; col < n; col++) {
      const v = board[row * n + col];
      if (v === blankValue) continue;
      if (Math.floor(v / n) === row) goalColsInRow.push(v % n);
    }
    for (let i = 0; i < goalColsInRow.length; i++) {
      for (let j = i + 1; j < goalColsInRow.length; j++) {
        if (goalColsInRow[i] > goalColsInRow[j]) conflicts++;
      }
    }
  }
  for (let col = 0; col < n; col++) {
    const goalRowsInCol = [];
    for (let row = 0; row < n; row++) {
      const v = board[row * n + col];
      if (v === blankValue) continue;
      if (v % n === col) goalRowsInCol.push(Math.floor(v / n));
    }
    for (let i = 0; i < goalRowsInCol.length; i++) {
      for (let j = i + 1; j < goalRowsInCol.length; j++) {
        if (goalRowsInCol[i] > goalRowsInCol[j]) conflicts++;
      }
    }
  }

  return manhattan + conflicts * 2;
}

function solveBoard(initialBoard, initialEmpty, n) {
  const board = initialBoard.slice();
  const blankValue = board.length - 1;
  const path = [];
  // ヒューリスティックに重みをかけた weighted IDA*。
  // 最短手順ではなくなるが、4x4でも探索がすぐ終わるようにするための調整。
  const WEIGHT = 1.5;
  const MAX_THRESHOLD = 2000;

  function search(empty, g, bound, lastMove) {
    const h = heuristic(board, n);
    const f = g + WEIGHT * h;
    if (f > bound) return f;
    if (h === 0) return -1;

    let min = Infinity;
    const neighbors = getNeighbors(empty, n);
    for (const nb of neighbors) {
      if (nb === lastMove) continue;
      const movedValue = board[nb];
      board[empty] = movedValue;
      board[nb] = blankValue;
      path.push(nb);

      const t = search(nb, g + 1, bound, empty);
      if (t === -1) return -1;
      if (t < min) min = t;

      board[nb] = movedValue;
      board[empty] = blankValue;
      path.pop();
    }
    return min;
  }

  let bound = WEIGHT * heuristic(board, n);
  while (bound <= MAX_THRESHOLD) {
    const t = search(initialEmpty, 0, bound, -1);
    if (t === -1) return path.slice();
    if (t === Infinity) return null;
    bound = t;
  }
  return null;
}

function autoSolve() {
  if (state.solved || state.autoSolving) return;
  const btn = document.getElementById("autosolve-btn");
  state.autoSolving = true;
  btn.disabled = true;
  btn.textContent = "解いています...";

  setTimeout(() => {
    const path = solveBoard(state.board, state.emptyIndex, state.n);
    if (!path) {
      state.autoSolving = false;
      resetAutoSolveButton();
      return;
    }

    let i = 0;
    function step() {
      if (!state.autoSolving) return;
      if (i >= path.length) {
        state.autoSolving = false;
        resetAutoSolveButton();
        return;
      }
      applyMove(path[i]);
      i++;
      if (state.solved) {
        state.autoSolving = false;
        resetAutoSolveButton();
        return;
      }
      setTimeout(step, 180);
    }
    step();
  }, 30);
}

init();
