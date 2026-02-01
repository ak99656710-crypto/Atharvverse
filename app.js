
// ATHARVVERSE V8 (UPGRADE)
// Keeps ALL V7 games + fixes sizing + upgrades Ludo/Carrom/Chess
// Adds: Fullscreen game center + better Chess (legal highlights)
//  + Ludo tokens + Carrom AI shot basic
// ===== AtharvVerse PATCH SYSTEM =====
window.AV = window.AV || {};
// ✅ Ensure every device has unique UID
(function ensureUniqueUID(){
  let uid = localStorage.getItem("ath_uid");
  if(!uid){
    uid = "ATH-" + Math.random().toString(16).slice(2,10).toUpperCase();
    localStorage.setItem("ath_uid", uid);
  }
  const pUid = document.getElementById("pUid");
  if(pUid) pUid.innerText = uid;
})();



const $ = (id) => document.getElementById(id);
const qsa = (sel) => [...document.querySelectorAll(sel)];

// Splash
const splash = $("splash");
setTimeout(() => splash.classList.remove("active"), 1200);

// Views
const viewHome = $("viewHome");
const viewChat = $("viewChat");
const viewGames = $("viewGames");
const viewProfile = $("viewProfile");

const navBtns = qsa(".navBtn");

// Top buttons
const aiBtn = $("aiBtn");
const themeBtn = $("themeBtn");
const logoutBtn = $("logoutBtn");
const topStatus = $("topStatus");

// Home quick buttons
$("goGamesBtn").onclick = () => showView("Games");
$("goChatBtn").onclick = () => showView("Chat");

// Chat
const chatMessages = $("chatMessages");
const chatInput = $("chatInput");
const sendChatBtn = $("sendChatBtn");
const clearChatBtn = $("clearChatBtn");

// Games
const gamesGrid = $("gamesGrid");
const gameSearch = $("gameSearch");
const shuffleGamesBtn = $("shuffleGamesBtn");

// Profile
const pName = $("pName");
const pEmail = $("pEmail");
const pUid = $("pUid");
const avatarImg = $("avatarImg");
const avatarFallback = $("avatarFallback");
const avatarUrl = $("avatarUrl");
const saveAvatarBtn = $("saveAvatarBtn");
const copyUidBtn = $("copyUidBtn");

// Game Modal
const gameModal = $("gameModal");
const closeGameBtn = $("closeGameBtn");
const resetGameBtn = $("resetGameBtn");
const gameTitle = $("gameTitle");
const gameSub = $("gameSub");
const gameArea = $("gameArea");

// HUD selects
const modeSelect = $("modeSelect");
const diffSelect = $("diffSelect");

// AI Modal
const aiModal = $("aiModal");
const closeAiBtn = $("closeAiBtn");
const aiChat = $("aiChat");
const aiInput = $("aiInput");
const aiSendBtn = $("aiSendBtn");

// Emoji + Toast
const emojiRain = $("emojiRain");
const toast = $("toast");

// Theme
if (localStorage.getItem("ath_theme") === "light") document.body.classList.add("light");
themeBtn.onclick = () => {
  document.body.classList.toggle("light");
  localStorage.setItem("ath_theme", document.body.classList.contains("light") ? "light" : "dark");
};

// Fake user
let user = {
  name: "Atharva",
  email: "guest@atharvverse.com",
  uid: "UID-" + Math.random().toString(16).slice(2, 10).toUpperCase(),
  avatar: localStorage.getItem("ath_avatar") || ""
};

function setProfileUI() {
  pName.textContent = user.name;
  pEmail.textContent = user.email;
  pUid.textContent = user.uid;

  avatarFallback.textContent = user.name.trim().charAt(0).toUpperCase();

  if (user.avatar) {
    avatarImg.src = user.avatar;
    avatarImg.style.display = "block";
    avatarFallback.style.display = "none";
  } else {
    avatarImg.style.display = "none";
    avatarFallback.style.display = "grid";
  }
}
setProfileUI();

saveAvatarBtn.onclick = () => {
  const url = avatarUrl.value.trim();
  if (!url) return alert("Paste avatar URL first!");
  user.avatar = url;
  localStorage.setItem("ath_avatar", url);
  setProfileUI();
  showToast("Avatar saved 🔥");
};

copyUidBtn.onclick = async () => {
  await navigator.clipboard.writeText(user.uid);
  showToast("UID Copied 😈");
};

logoutBtn.onclick = () => showToast("Logout done (demo) 😄");

// NAVIGATION
function showView(name) {
  [viewHome, viewChat, viewGames, viewProfile].forEach((v) => v.classList.remove("active"));
  navBtns.forEach((b) => b.classList.remove("active"));

  if (name === "Home") viewHome.classList.add("active");
  if (name === "Chat") viewChat.classList.add("active");
  if (name === "Games") viewGames.classList.add("active");
  if (name === "Profile") viewProfile.classList.add("active");

  navBtns.find((b) => b.dataset.view === name)?.classList.add("active");
  topStatus.textContent = `${name} Ready 🔥`;
}
navBtns.forEach((btn) => (btn.onclick = () => showView(btn.dataset.view)));

// CHAT
function addBubble(text, me = false) {
  const div = document.createElement("div");
  div.className = "bubble" + (me ? " me" : "");
  div.innerHTML = `<div>${text}</div>`;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
sendChatBtn.onclick = () => {
  const t = chatInput.value.trim();
  if (!t) return;
  addBubble(t, true);
  chatInput.value = "";

  setTimeout(() => {
    addBubble("😈 AtharvVerse AI: Bro I got you 🔥", false);
  }, 450);
};
clearChatBtn.onclick = () => {
  chatMessages.innerHTML = "";
  addBubble("Chat cleared 🧹", false);
};

// TOAST
let toastTimer = null;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 1400);
}

// EMOJI RAIN
function celebration() {
  for (let i = 0; i < 40; i++) {
    const e = document.createElement("div");
    e.className = "emoji";
    e.textContent = ["🎉", "🔥", "😈", "🏆", "✨"][Math.floor(Math.random() * 5)];
    e.style.left = Math.random() * 100 + "vw";
    e.style.top = -20 - Math.random() * 40 + "px";
    e.style.animationDuration = 1.1 + Math.random() * 1.2 + "s";
    emojiRain.appendChild(e);
    setTimeout(() => e.remove(), 2000);
  }
}

// AI BUDDY
aiBtn.onclick = () => {
  aiModal.classList.remove("hidden");
  aiChat.innerHTML = "";
  aiSay("Yo 😈 I’m your AI Buddy. Try: open ludo / open carrom / open chess / open flappy / open runner");
};
closeAiBtn.onclick = () => aiModal.classList.add("hidden");

function aiSay(text) {
  const b = document.createElement("div");
  b.className = "bubble";
  b.innerHTML = `<div>${text}</div>`;
  aiChat.appendChild(b);
  aiChat.scrollTop = aiChat.scrollHeight;
}

aiSendBtn.onclick = () => {
  const t = aiInput.value.trim();
  if (!t) return;

  const me = document.createElement("div");
  me.className = "bubble me";
  me.innerHTML = `<div>${t}</div>`;
  aiChat.appendChild(me);
  aiChat.scrollTop = aiChat.scrollHeight;
  aiInput.value = "";

  const msg = t.toLowerCase();

  const openMap = {
    ludo: "ludo",
    carrom: "carrom",
    chess: "chess",
    tictactoe: "tictactoe",
    flappy: "flappy",
    runner: "runner",
    snake: "snake",
    pong: "pong",
    stack: "stack",
    aim: "aim"
  };

  for (const k in openMap) {
    if (msg.includes("open " + k)) {
      aiSay("Opening " + k + " 🔥");
      openGame(openMap[k]);
      return;
    }
  }

  if (msg.includes("rules")) {
    aiSay("Rules tip: open any game and I’ll guide you 😈");
    return;
  }

  aiSay("🔥 Try: open flappy / open runner / open snake / open chess");
};

// -------------------- GAMES LIST --------------------
let GAMES = [
  { id: "ludo", name: "Ludo Neon", icon: "🎲", desc: "Dice + tokens + round", tag: "NEW" },
  { id: "carrom", name: "Carrom Neon", icon: "🎯", desc: "Aim + pockets + AI", tag: "PRO" },
  { id: "chess", name: "Chess Neon", icon: "♟️", desc: "Legal moves + highlight", tag: "UPG" },
  { id: "tictactoe", name: "Tic Tac Toe", icon: "❌⭕", desc: "Vs AI", tag: "AI" },

  { id: "flappy", name: "Flappy Neon", icon: "🐦", desc: "Tap to fly + score", tag: "HOT" },
  { id: "runner", name: "Neon Runner", icon: "🏃‍♂️", desc: "Dodge obstacles", tag: "FAST" },
  { id: "snake", name: "Snake Glow", icon: "🐍", desc: "Eat + grow", tag: "CLASSIC" },
  { id: "pong", name: "Pong Duel", icon: "🏓", desc: "1vAI paddle", tag: "DUEL" },
  { id: "stack", name: "Stack Tower", icon: "🧱", desc: "Perfect timing", tag: "SKILL" },
  { id: "aim", name: "Aim Trainer", icon: "🎯", desc: "Tap targets fast", tag: "PRO" }
];

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function renderGames(filter = "") {
  gamesGrid.innerHTML = "";
  const list = GAMES.filter((g) => (g.name + g.desc).toLowerCase().includes(filter.toLowerCase()));

  list.forEach((g) => {
    const card = document.createElement("div");
    card.className = "gameCard";
    card.innerHTML = `
      <div class="gTag">${g.tag || "PLAY"}</div>
      <div>
        <div class="gIcon">${g.icon}</div>
        <div class="gName">${g.name}</div>
        <div class="gDesc">${g.desc}</div>
      </div>
      <div class="gDesc"><b>Tap to play</b></div>
    `;
    card.onclick = () => openGame(g.id);
    gamesGrid.appendChild(card);
  });

  if (!list.length) {
    const empty = document.createElement("div");
    empty.style.padding = "18px";
    empty.style.opacity = ".8";
    empty.style.fontWeight = "1000";
    empty.textContent = "No games found 😭";
    gamesGrid.appendChild(empty);
  }
}
renderGames();

gameSearch.addEventListener("input", () => renderGames(gameSearch.value));
shuffleGamesBtn.onclick = () => {
  shuffle(GAMES);
  renderGames(gameSearch.value);
  showToast("Shuffled 🔥");
};

// -------------------- GAME MODAL --------------------
let currentReset = null;
let currentGameId = null;

function openGame(id) {
  currentGameId = id;
  gameModal.classList.remove("hidden");
  gameArea.innerHTML = "";
  currentReset = null;

  const g = GAMES.find((x) => x.id === id);
  gameTitle.textContent = g ? g.name : "Game";
  gameSub.textContent = `Mode: ${modeSelect.value.toUpperCase()} • Diff: ${diffSelect.value.toUpperCase()}`;

  if (id === "tictactoe") buildTicTacToe();
  if (id === "chess") buildChess();
  if (id === "ludo") buildLudo();
  if (id === "carrom") buildCarrom();

  if (id === "flappy") buildFlappy();
  if (id === "runner") buildRunner();
  if (id === "snake") buildSnake();
  if (id === "pong") buildPong();
  if (id === "stack") buildStack();
  if (id === "aim") buildAimTrainer();
}

closeGameBtn.onclick = () => {
  gameModal.classList.add("hidden");
  gameArea.innerHTML = "";
};

resetGameBtn.onclick = () => {
  if (typeof currentReset === "function") currentReset();
  showToast("Reset 🔁");
};

modeSelect.onchange = () => {
  gameSub.textContent = `Mode: ${modeSelect.value.toUpperCase()} • Diff: ${diffSelect.value.toUpperCase()}`;
  showToast("Mode changed ⚡");
};
diffSelect.onchange = () => {
  gameSub.textContent = `Mode: ${modeSelect.value.toUpperCase()} • Diff: ${diffSelect.value.toUpperCase()}`;
  showToast("Difficulty changed 🎚️");
};

// ------------------- GAME: TIC TAC TOE -------------------
function buildTicTacToe() {
  const wrap = document.createElement("div");
  wrap.style.textAlign = "center";

  const title = document.createElement("div");
  title.style.fontWeight = "1000";
  title.style.opacity = ".9";
  title.style.marginBottom = "10px";
  title.textContent = "❌⭕ Tic Tac Toe (You = X)";
  wrap.appendChild(title);

  const grid = document.createElement("div");
  grid.style.display = "grid";
  grid.style.gridTemplateColumns = "repeat(3, 120px)";
  grid.style.gap = "12px";
  grid.style.justifyContent = "center";

  const status = document.createElement("div");
  status.style.marginTop = "12px";
  status.style.fontWeight = "1000";
  status.textContent = "Your turn: X";

  wrap.appendChild(grid);
  wrap.appendChild(status);
  gameArea.appendChild(wrap);

  let board = Array(9).fill("");
  let over = false;

  const wins = [
    [0, 1, 2],[3, 4, 5],[6, 7, 8],
    [0, 3, 6],[1, 4, 7],[2, 5, 8],
    [0, 4, 8],[2, 4, 6]
  ];

  function winner() {
    for (const [a, b, c] of wins) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
    }
    if (board.every((x) => x)) return "draw";
    return null;
  }

  function aiPick() {
    if (diffSelect.value === "easy") {
      const empty = board.map((v, i) => (v ? null : i)).filter((v) => v !== null);
      return empty[Math.floor(Math.random() * empty.length)];
    }

    const empty = board.map((v, i) => (v ? null : i)).filter((v) => v !== null);

    const tryMove = (mark) => {
      for (const i of empty) {
        const tmp = [...board];
        tmp[i] = mark;
        for (const [a, b, c] of wins) {
          if (tmp[a] && tmp[a] === tmp[b] && tmp[a] === tmp[c]) return i;
        }
      }
      return null;
    };

    let move = tryMove("O");
    if (move !== null) return move;

    move = tryMove("X");
    if (move !== null) return move;

    if (diffSelect.value === "hard") {
      if (board[4] === "") return 4;
      const corners = [0, 2, 6, 8].filter((i) => board[i] === "");
      if (corners.length) return corners[Math.floor(Math.random() * corners.length)];
    }

    return empty[Math.floor(Math.random() * empty.length)];
  }

  function aiMove() {
    const empty = board.map((v, i) => (v ? null : i)).filter((v) => v !== null);
    if (!empty.length) return;
    const pick = aiPick();
    board[pick] = "O";
  }

  function render() {
    grid.innerHTML = "";
    board.forEach((v, i) => {
      const cell = document.createElement("button");
      cell.className = "btn ghost";
      cell.style.width = "120px";
      cell.style.height = "120px";
      cell.style.fontSize = "46px";
      cell.style.borderRadius = "28px";
      cell.textContent = v;

      cell.onclick = () => {
        if (over || board[i]) return;
        board[i] = "X";

        let w = winner();
        if (w) {
          over = true;
          status.textContent = w === "draw" ? "Draw 😭" : `${w} Wins 🏆`;
          celebration();
          showToast("GG 😈🔥");
          return;
        }

        status.textContent = "AI thinking 🤖...";
        setTimeout(() => {
          aiMove();
          w = winner();
          if (w) {
            over = true;
            status.textContent = w === "draw" ? "Draw 😭" : `${w} Wins 🏆`;
            celebration();
            showToast("Game Over ⚡");
          } else {
            status.textContent = "Your turn: X";
          }
          render();
        }, diffSelect.value === "hard" ? 220 : 380);

        render();
      };

      grid.appendChild(cell);
    });
  }

  currentReset = () => {
    board = Array(9).fill("");
    over = false;
    status.textContent = "Your turn: X";
    render();
  };

  render();
}

// ------------------- GAME: CHESS NEON (LEGAL MOVES + HIGHLIGHT) -------------------
function buildChess(){
  const wrap = document.createElement("div");
  wrap.style.textAlign="center";

  const title = document.createElement("div");
  title.style.fontWeight="1000";
  title.style.opacity=".9";
  title.style.marginBottom="10px";
  title.textContent="♟️ Chess Neon (Legal moves highlight)";
  wrap.appendChild(title);

  const boardWrap = document.createElement("div");
  boardWrap.style.display="grid";
  boardWrap.style.gridTemplateColumns="repeat(8, 64px)";
  boardWrap.style.justifyContent="center";
  boardWrap.style.margin="0 auto";
  boardWrap.style.gap="6px";

  wrap.appendChild(boardWrap);
  gameArea.appendChild(wrap);

  const pieces = {
    r:"♜", n:"♞", b:"♝", q:"♛", k:"♚", p:"♟",
    R:"♖", N:"♘", B:"♗", Q:"♕", K:"♔", P:"♙"
  };

  let state = [
    ["r","n","b","q","k","b","n","r"],
    ["p","p","p","p","p","p","p","p"],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["P","P","P","P","P","P","P","P"],
    ["R","N","B","Q","K","B","N","R"],
  ];

  let selected=null;
  let legal=[]; // list of [r,c]
  let turn="W"; // W = uppercase

  function isWhite(ch){ return ch && ch===ch.toUpperCase(); }
  function inBounds(r,c){ return r>=0 && c>=0 && r<8 && c<8; }

  function getLegalMoves(sr,sc){
    const ch = state[sr][sc];
    if(!ch) return [];
    const white = isWhite(ch);
    const me = white ? "W" : "B";
    if(turn!==me) return [];

    const moves=[];
    const add=(r,c)=>{
      if(!inBounds(r,c)) return false;
      const t = state[r][c];
      if(!t){ moves.push([r,c]); return true; }
      // capture
      if(isWhite(t)!==white){ moves.push([r,c]); }
      return false;
    };

    const lower = ch.toLowerCase();

    if(lower==="p"){
      const dir = white ? -1 : 1;
      const startRow = white ? 6 : 1;
      // forward
      if(inBounds(sr+dir, sc) && !state[sr+dir][sc]) moves.push([sr+dir, sc]);
      // double
      if(sr===startRow && !state[sr+dir][sc] && inBounds(sr+2*dir, sc) && !state[sr+2*dir][sc]){
        moves.push([sr+2*dir, sc]);
      }
      // captures
      for(const dc of [-1,1]){
        const r=sr+dir, c=sc+dc;
        if(inBounds(r,c) && state[r][c] && isWhite(state[r][c])!==white) moves.push([r,c]);
      }
    }

    if(lower==="n"){
      const deltas=[[2,1],[2,-1],[-2,1],[-2,-1],[1,2],[1,-2],[-1,2],[-1,-2]];
      deltas.forEach(([dr,dc])=>add(sr+dr, sc+dc));
    }

    if(lower==="k"){
      for(let dr=-1;dr<=1;dr++){
        for(let dc=-1;dc<=1;dc++){
          if(dr===0 && dc===0) continue;
          add(sr+dr, sc+dc);
        }
      }
    }

    const slide=(dirs)=>{
      for(const [dr,dc] of dirs){
        let r=sr+dr, c=sc+dc;
        while(inBounds(r,c)){
          const t=state[r][c];
          if(!t){ moves.push([r,c]); }
          else{
            if(isWhite(t)!==white) moves.push([r,c]);
            break;
          }
          r+=dr; c+=dc;
        }
      }
    };

    if(lower==="b") slide([[1,1],[1,-1],[-1,1],[-1,-1]]);
    if(lower==="r") slide([[1,0],[-1,0],[0,1],[0,-1]]);
    if(lower==="q") slide([[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]]);

    return moves;
  }

  function movePiece(sr,sc,tr,tc){
    state[tr][tc]=state[sr][sc];
    state[sr][sc]="";
    selected=null;
    legal=[];
    turn = (turn==="W") ? "B" : "W";
  }

  function render(){
    boardWrap.innerHTML="";
    for(let r=0;r<8;r++){
      for(let c=0;c<8;c++){
        const sq = document.createElement("button");
        sq.className="btn ghost";
        sq.style.width="64px";
        sq.style.height="64px";
        sq.style.borderRadius="18px";
        sq.style.padding="0";
        sq.style.fontSize="34px";

        const light = ((r+c)%2===0);
        sq.style.background = light ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.30)";
        sq.textContent = state[r][c] ? pieces[state[r][c]] : "";

        // selected
        if(selected && selected[0]===r && selected[1]===c){
          sq.style.outline="3px solid rgba(0,255,208,.9)";
        }

        // legal highlight
        if(legal.some(([lr,lc])=>lr===r && lc===c)){
          sq.style.boxShadow="inset 0 0 0 3px rgba(138,92,255,.55)";
        }

        sq.onclick=()=>{
          const ch=state[r][c];

          // if selected and clicked legal square => move
          if(selected && legal.some(([lr,lc])=>lr===r && lc===c)){
            const [sr,sc]=selected;
            movePiece(sr,sc,r,c);
            showToast("Moved ⚡");
            render();

            // AI move if mode AI
            if(modeSelect.value==="ai" && turn==="B"){
              setTimeout(()=>aiMoveBlack(), 350);
            }
            return;
          }

          // select a piece
          if(ch){
            selected=[r,c];
            legal=getLegalMoves(r,c);
            render();
            return;
          }

          // else clear
          selected=null;
          legal=[];
          render();
        };

        boardWrap.appendChild(sq);
      }
    }
  }

  function aiMoveBlack(){
    // very basic AI: pick random legal move for black
    const moves=[];
    for(let r=0;r<8;r++){
      for(let c=0;c<8;c++){
        const ch=state[r][c];
        if(ch && ch===ch.toLowerCase()){
          const m=getLegalMoves(r,c);
          m.forEach(([tr,tc])=>moves.push({sr:r,sc:c,tr,tc}));
        }
      }
    }
    if(!moves.length) return;
    const pick = moves[Math.floor(Math.random()*moves.length)];
    movePiece(pick.sr,pick.sc,pick.tr,pick.tc);
    showToast("AI moved 🤖");
    render();
  }

  currentReset=()=>{
    state = [
      ["r","n","b","q","k","b","n","r"],
      ["p","p","p","p","p","p","p","p"],
      ["","","","","","","",""],
      ["","","","","","","",""],
      ["","","","","","","",""],
      ["","","","","","","",""],
      ["P","P","P","P","P","P","P","P"],
      ["R","N","B","Q","K","B","N","R"],
    ];
    selected=null;
    legal=[];
    turn="W";
    render();
  };

  render();
}

// ------------------- GAME: LUDO NEON (4 TOKENS + FULL ROUND DEMO) -------------------
function buildLudo(){
  const wrap = document.createElement("div");
  wrap.style.display="grid";
  wrap.style.gap="12px";
  wrap.style.justifyItems="center";

  const info = document.createElement("div");
  info.className="btn ghost";
  info.style.maxWidth="680px";
  info.style.textAlign="center";
  info.innerHTML=`🎲 <b>Ludo Neon</b> • Click token to select → Roll dice → complete round → enter HOME`;

  const diceBtn = document.createElement("button");
  diceBtn.className="btn primary";
  diceBtn.innerHTML=`<i class="fa-solid fa-dice"></i> Roll Dice`;

  const diceText = document.createElement("div");
  diceText.className="btn ghost";
  diceText.textContent="🎲 Dice: -";

  const board = document.createElement("div");
  board.style.width="min(680px, 96vw)";
  board.style.height="min(680px, 96vw)";
  board.style.borderRadius="28px";
  board.style.border="2px solid rgba(255,255,255,.14)";
  board.style.background="rgba(0,0,0,.25)";
  board.style.display="grid";
  board.style.gridTemplateColumns="repeat(15, 1fr)";
  board.style.gridTemplateRows="repeat(15, 1fr)";
  board.style.overflow="hidden";
  board.style.boxShadow="0 0 30px rgba(0,255,208,.10)";

  wrap.appendChild(info);
  wrap.appendChild(diceBtn);
  wrap.appendChild(diceText);
  wrap.appendChild(board);
  gameArea.appendChild(wrap);

  const cells=new Map();
  for(let r=0;r<15;r++){
    for(let c=0;c<15;c++){
      const d=document.createElement("div");
      d.style.border="1px solid rgba(255,255,255,.05)";
      board.appendChild(d);
      cells.set(`${r},${c}`, d);
    }
  }

  // zones
  function colorZone(r0,c0,color,label){
    for(let r=r0;r<r0+5;r++){
      for(let c=c0;c<c0+5;c++){
        const el=cells.get(`${r},${c}`);
        el.style.background=color;
      }
    }
    const labelEl=cells.get(`${r0+2},${c0+2}`);
    labelEl.style.display="grid";
    labelEl.style.placeItems="center";
    labelEl.style.fontWeight="1000";
    labelEl.style.fontSize="12px";
    labelEl.textContent=label;
  }
  colorZone(0,0,"rgba(0,255,208,.10)","BLUE");
  colorZone(0,10,"rgba(255,60,106,.10)","RED");
  colorZone(10,0,"rgba(138,92,255,.10)","PURPLE");
  colorZone(10,10,"rgba(255,255,255,.06)","WHITE");

  // Path outer ring
  const path=[];
  for(let c=1;c<=13;c++) path.push([1,c]);
  for(let r=2;r<=13;r++) path.push([r,13]);
  for(let c=12;c>=1;c--) path.push([13,c]);
  for(let r=12;r>=2;r--) path.push([r,1]);

  path.forEach(([r,c],i)=>{
    const el=cells.get(`${r},${c}`);
    el.style.background="rgba(255,255,255,.06)";
    if(i%6===0) el.style.boxShadow="inset 0 0 0 2px rgba(0,255,208,.18)";
  });

  // HOME center
  const home=[7,7];
  const homeEl=cells.get(`${home[0]},${home[1]}`);
  homeEl.style.background="linear-gradient(135deg, rgba(138,92,255,.35), rgba(0,255,208,.15))";
  homeEl.style.display="grid";
  homeEl.style.placeItems="center";
  homeEl.style.fontWeight="1000";
  homeEl.textContent="HOME";

  // tokens (4)
  const tokens = [
    {id:0, color:"rgba(0,255,208,.95)", start:[3,3], step:-1, done:false},
    {id:1, color:"rgba(0,255,208,.75)", start:[3,4], step:-1, done:false},
    {id:2, color:"rgba(0,255,208,.60)", start:[4,3], step:-1, done:false},
    {id:3, color:"rgba(0,255,208,.45)", start:[4,4], step:-1, done:false},
  ];

  let selectedToken = 0;
  let dice=0;
  let turn="YOU"; // YOU or AI

  function drawTokens(){
    qsa(".ludoToken").forEach(x=>x.remove());

    tokens.forEach(t=>{
      const pos = t.step<0 ? t.start : (t.step>=path.length ? home : path[t.step]);
      const el=cells.get(`${pos[0]},${pos[1]}`);

      const tok=document.createElement("div");
      tok.className="ludoToken";
      tok.style.width="18px";
      tok.style.height="18px";
      tok.style.borderRadius="50%";
      tok.style.background=t.color;
      tok.style.boxShadow=`0 0 16px ${t.color}`;
      tok.style.margin="auto";
      tok.style.cursor="pointer";
      tok.title="Token "+(t.id+1);

      if(t.id===selectedToken){
        tok.style.outline="3px solid rgba(255,255,255,.7)";
        tok.style.outlineOffset="2px";
      }

      tok.onclick=()=>{
        if(turn!=="YOU") return;
        selectedToken=t.id;
        showToast("Selected token "+(t.id+1));
        drawTokens();
      };

      el.appendChild(tok);
    });
  }

  function canMoveToken(t, dice){
    if(t.done) return false;
    if(t.step<0) return dice===6;
    return true;
  }

  function moveToken(t, dice){
    if(t.step<0){
      if(dice===6) t.step=0;
      return;
    }
    t.step += dice;
    if(t.step>=path.length){
      t.step=path.length;
      t.done=true;
      celebration();
      showToast("Token reached HOME 🏆");
    }
  }

  function allDone(){
    return tokens.every(t=>t.done);
  }

  function aiTurn(){
    // simple AI: move first movable token
    const aiDice = 1+Math.floor(Math.random()*6);
    diceText.textContent=`🎲 Dice: ${aiDice} (AI)`;

    // AI uses same tokens for now (demo)
    // In V9 we add opponent tokens
    const movable = tokens.filter(t=>canMoveToken(t, aiDice));
    if(movable.length){
      moveToken(movable[0], aiDice);
    }
    drawTokens();
    turn="YOU";
    showToast("Your turn 😈");
  }

  diceBtn.onclick=()=>{
    if(turn!=="YOU") return;

    dice = 1+Math.floor(Math.random()*6);
    diceText.textContent=`🎲 Dice: ${dice}`;

    const t = tokens[selectedToken];

    if(!canMoveToken(t, dice)){
      showToast("Need 6 to start 😭");
      // AI move if AI mode
      if(modeSelect.value==="ai"){
        turn="AI";
        setTimeout(aiTurn, 500);
      }
      return;
    }

    moveToken(t, dice);
    drawTokens();

    if(allDone()){
      celebration();
      showToast("YOU WON THE MATCH 😈🏆");
      return;
    }

    // AI move if AI mode
    if(modeSelect.value==="ai"){
      turn="AI";
      setTimeout(aiTurn, 650);
    }
  };

  currentReset=()=>{
    tokens.forEach((t,i)=>{
      t.step=-1;
      t.done=false;
    });
    selectedToken=0;
    dice=0;
    turn="YOU";
    diceText.textContent="🎲 Dice: -";
    drawTokens();
  };

  drawTokens();
}

// ------------------- GAME: CARROM NEON (AI BASIC + QUEEN) -------------------
function buildCarrom(){
  const canvas=document.createElement("canvas");
  canvas.width=640;
  canvas.height=640;
  canvas.style.maxWidth="96vw";
  canvas.style.borderRadius="26px";
  gameArea.appendChild(canvas);

  const ctx=canvas.getContext("2d");

  const pockets=[
    {x:52,y:52,r:30},{x:588,y:52,r:30},{x:52,y:588,r:30},{x:588,y:588,r:30}
  ];

  let striker={x:320,y:540,r:18,vx:0,vy:0};
  let coins=[];
  let queen={x:320,y:320,r:12,vx:0,vy:0,alive:true};
  let score=0;
  let turn="YOU";

  function resetCoins(){
    coins=[];
    for(let i=0;i<9;i++){
      coins.push({
        x:320+(Math.random()*70-35),
        y:320+(Math.random()*70-35),
        r:12,
        vx:0,vy:0,
        alive:true
      });
    }
    queen={x:320,y:320,r:12,vx:0,vy:0,alive:true};
    score=0;
    turn="YOU";
  }

  let aiming=false;
  let ax=0, ay=0;

  canvas.addEventListener("mousedown",(e)=>{
    if(turn!=="YOU") return;
    aiming=true;
    ax=e.offsetX; ay=e.offsetY;
  });
  canvas.addEventListener("mousemove",(e)=>{
    if(!aiming) return;
    ax=e.offsetX; ay=e.offsetY;
  });
  canvas.addEventListener("mouseup",(e)=>{
    if(!aiming) return;
    aiming=false;
    const dx=striker.x-ax;
    const dy=striker.y-ay;
    striker.vx = dx*0.085;
    striker.vy = dy*0.085;
  });

  function dist(a,b,c,d){return Math.hypot(a-c,b-d)}

  function bounce(obj){
    if(obj.x<60||obj.x>580) obj.vx*=-0.9;
    if(obj.y<60||obj.y>580) obj.vy*=-0.9;
  }

  function pocketCheck(obj, points){
    if(!obj.alive) return false;
    for(const p of pockets){
      if(dist(obj.x,obj.y,p.x,p.y) < p.r){
        obj.alive=false;
        score += points;
        celebration();
        showToast(points>1 ? "QUEEN Pocket 👑🔥" : "Pocket 🎯");
        return true;
      }
    }
    return false;
  }

  function update(){
    striker.x+=striker.vx;
    striker.y+=striker.vy;
    striker.vx*=0.97;
    striker.vy*=0.97;

    if(striker.x<52||striker.x>588) striker.vx*=-0.9;
    if(striker.y<52||striker.y>588) striker.vy*=-0.9;

    coins.forEach(co=>{
      if(!co.alive) return;
      co.x+=co.vx; co.y+=co.vy;
      co.vx*=0.98; co.vy*=0.98;
      bounce(co);

      const d=dist(co.x,co.y,striker.x,striker.y);
      if(d < co.r + striker.r){
        const nx=(co.x-striker.x)/d;
        const ny=(co.y-striker.y)/d;
        co.vx += nx*4.2;
        co.vy += ny*4.2;
      }

      pocketCheck(co,1);
    });

    // queen physics
    if(queen.alive){
      queen.x+=queen.vx; queen.y+=queen.vy;
      queen.vx*=0.98; queen.vy*=0.98;
      bounce(queen);

      const dq=dist(queen.x,queen.y,striker.x,striker.y);
      if(dq < queen.r + striker.r){
        const nx=(queen.x-striker.x)/dq;
        const ny=(queen.y-striker.y)/dq;
        queen.vx += nx*4.2;
        queen.vy += ny*4.2;
      }

      pocketCheck(queen,3);
    }

    // stop striker
    if(Math.abs(striker.vx)+Math.abs(striker.vy) < 0.05){
      striker.vx=0; striker.vy=0;
    }

    // AI shot when striker stops
    if(modeSelect.value==="ai" && turn==="AI" && striker.vx===0 && striker.vy===0){
      aiShot();
    }
  }

  function aiShot(){
    // basic AI: aim towards center
    const tx=320 + (Math.random()*80-40);
    const ty=320 + (Math.random()*80-40);
    const dx=striker.x-tx;
    const dy=striker.y-ty;
    striker.vx = dx*0.07;
    striker.vy = dy*0.07;
    turn="YOU";
    showToast("Your turn 😈");
  }

  function draw(){
    ctx.clearRect(0,0,640,640);

    // board
    ctx.fillStyle="rgba(0,0,0,.22)";
    ctx.fillRect(0,0,640,640);

    // neon border
    ctx.strokeStyle="rgba(0,255,208,.20)";
    ctx.lineWidth=10;
    ctx.strokeRect(26,26,588,588);

    ctx.strokeStyle="rgba(255,60,106,.14)";
    ctx.lineWidth=6;
    ctx.strokeRect(40,40,560,560);

    // pockets
    pockets.forEach(p=>{
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle="rgba(0,0,0,.78)";
      ctx.fill();
    });

    // center circle
    ctx.beginPath();
    ctx.arc(320,320,84,0,Math.PI*2);
    ctx.strokeStyle="rgba(138,92,255,.25)";
    ctx.lineWidth=4;
    ctx.stroke();

    // coins
    coins.forEach(co=>{
      if(!co.alive) return;
      ctx.beginPath();
      ctx.arc(co.x,co.y,co.r,0,Math.PI*2);
      ctx.fillStyle="rgba(255,255,255,.86)";
      ctx.fill();
    });

    // queen
    if(queen.alive){
      ctx.beginPath();
      ctx.arc(queen.x,queen.y,queen.r,0,Math.PI*2);
      ctx.fillStyle="rgba(255,60,106,.95)";
      ctx.fill();
    }

    // striker
    ctx.beginPath();
    ctx.arc(striker.x,striker.y,striker.r,0,Math.PI*2);
    ctx.fillStyle="rgba(0,255,208,.95)";
    ctx.fill();

    // aim line
    if(aiming){
      ctx.beginPath();
      ctx.moveTo(striker.x,striker.y);
      ctx.lineTo(ax,ay);
      ctx.strokeStyle="rgba(255,255,255,.65)";
      ctx.lineWidth=3;
      ctx.stroke();
    }

    // HUD
    ctx.fillStyle="rgba(255,255,255,.88)";
    ctx.font="bold 18px system-ui";
    ctx.fillText("Score: "+score, 24, 28);
    ctx.fillText("Mode: "+modeSelect.value.toUpperCase(), 24, 52);
  }

  // switch turns by click after shot ends
  setInterval(()=>{
    if(currentGameId!=="carrom") return;
    if(striker.vx===0 && striker.vy===0){
      if(modeSelect.value==="ai"){
        // alternate turns when idle
        turn = (turn==="YOU") ? "AI" : "YOU";
      }
    }
  }, 1400);

  function loop(){
    update();
    draw();
    requestAnimationFrame(loop);
  }

  currentReset=()=>{
    striker={x:320,y:540,r:18,vx:0,vy:0};
    resetCoins();
  };

  resetCoins();
  loop();
}

// ------------------- V7 GAMES (UNCHANGED) -------------------
/* FLAPPY / RUNNER / SNAKE / PONG / STACK / AIM  */
/* kept same from your V7 code */

function buildFlappy(){ /* same as V7 */ 
  const canvas=document.createElement("canvas");
  canvas.width=560; canvas.height=520;
  gameArea.appendChild(canvas);
  const ctx=canvas.getContext("2d");
  let bird={x:120,y:260,vy:0};
  let pipes=[]; let score=0; let alive=true;
  function spawnPipe(){
    const gap = diffSelect.value==="easy" ? 170 : diffSelect.value==="hard" ? 120 : 145;
    const topH = 60 + Math.random()*240;
    pipes.push({x:560, top:topH, gap});
  }
  function reset(){
    bird={x:120,y:260,vy:0}; pipes=[]; score=0; alive=true; spawnPipe();
  }
  function flap(){
    if(!alive){ reset(); return; }
    bird.vy=-8.5;
  }
  canvas.addEventListener("click", flap);
  window.addEventListener("keydown",(e)=>{
    if(currentGameId!=="flappy") return;
    if(e.code==="Space") flap();
  });
  function loop(){
    ctx.clearRect(0,0,560,520);
    ctx.fillStyle="rgba(0,0,0,.22)";
    ctx.fillRect(0,0,560,520);

    bird.vy+=0.45; bird.y+=bird.vy;

    if(alive){
      if(pipes.length===0 || pipes[pipes.length-1].x < 340) spawnPipe();
      pipes.forEach(p=>p.x-=3.2);
    }

    pipes.forEach(p=>{
      ctx.fillStyle="rgba(0,255,208,.55)";
      ctx.fillRect(p.x,0,60,p.top);
      ctx.fillRect(p.x,p.top+p.gap,60,520-(p.top+p.gap));

      if(alive){
        const hitX = bird.x+16 > p.x && bird.x-16 < p.x+60;
        const hitTop = bird.y-16 < p.top;
        const hitBot = bird.y+16 > p.top+p.gap;
        if(hitX && (hitTop || hitBot)){
          alive=false; celebration(); showToast("Crashed 😭 Tap to restart");
        }
        if(p.x+60 < bird.x && !p.passed){
          p.passed=true; score++;
          if(score%3===0) showToast("🔥 Score "+score);
        }
      }
    });

    pipes=pipes.filter(p=>p.x>-80);

    if(bird.y<10 || bird.y>510){
      if(alive){
        alive=false; celebration(); showToast("Out 😭 Tap to restart");
      }
    }

    ctx.beginPath();
    ctx.arc(bird.x,bird.y,16,0,Math.PI*2);
    ctx.fillStyle="rgba(255,60,106,.95)";
    ctx.fill();

    ctx.fillStyle="rgba(255,255,255,.85)";
    ctx.font="bold 22px system-ui";
    ctx.fillText("Score: "+score, 18, 30);

    requestAnimationFrame(loop);
  }
  currentReset=reset; reset(); loop();
}

function buildRunner(){
  const canvas=document.createElement("canvas");
  canvas.width=560; canvas.height=520;
  gameArea.appendChild(canvas);
  const ctx=canvas.getContext("2d");
  let player={x:120,y:430,vy:0,onGround:true};
  let obs=[]; let score=0; let alive=true;
  function reset(){
    player={x:120,y:430,vy:0,onGround:true};
    obs=[]; score=0; alive=true;
  }
  function jump(){
    if(!alive){ reset(); return; }
    if(player.onGround){
      player.vy=-11.5; player.onGround=false;
    }
  }
  canvas.addEventListener("click", jump);
  window.addEventListener("keydown",(e)=>{
    if(currentGameId!=="runner") return;
    if(e.code==="Space" || e.code==="ArrowUp") jump();
  });
  function spawn(){
    const size = 26 + Math.random()*26;
    obs.push({x:560,y:456-size,w:size,h:size});
  }
  function loop(){
    ctx.clearRect(0,0,560,520);
    ctx.fillStyle="rgba(0,0,0,.22)";
    ctx.fillRect(0,0,560,520);

    ctx.fillStyle="rgba(255,255,255,.08)";
    ctx.fillRect(0,460,560,60);

    if(alive){
      player.vy += 0.6;
      player.y += player.vy;
      if(player.y>=430){
        player.y=430; player.vy=0; player.onGround=true;
      }
    }

    if(alive){
      if(obs.length===0 || obs[obs.length-1].x < 340) spawn();
      const speed = diffSelect.value==="easy" ? 3.4 : diffSelect.value==="hard" ? 5.2 : 4.2;
      obs.forEach(o=>o.x -= speed);
    }

    obs.forEach(o=>{
      if(!alive) return;
      const px=player.x, py=player.y;
      const hit = px+24>o.x && px-24<o.x+o.w && py+24>o.y && py-24<o.y+o.h;
      if(hit){
        alive=false; celebration(); showToast("Hit 😭 Tap to restart");
      }
    });

    if(alive) score += 0.02;
    obs=obs.filter(o=>o.x>-80);

    ctx.beginPath();
    ctx.arc(player.x, player.y, 22, 0, Math.PI*2);
    ctx.fillStyle="rgba(0,255,208,.85)";
    ctx.fill();

    obs.forEach(o=>{
      ctx.fillStyle="rgba(255,60,106,.75)";
      ctx.fillRect(o.x,o.y,o.w,o.h);
    });

    ctx.fillStyle="rgba(255,255,255,.85)";
    ctx.font="bold 20px system-ui";
    ctx.fillText("Distance: "+Math.floor(score), 18, 30);

    requestAnimationFrame(loop);
  }
  currentReset=reset; reset(); loop();
}

function buildSnake(){
  const canvas=document.createElement("canvas");
  canvas.width=520; canvas.height=520;
  gameArea.appendChild(canvas);
  const ctx=canvas.getContext("2d");
  const size=20, cols=26, rows=26;
  let dir={x:1,y:0}, snake=[], food={x:10,y:10}, alive=true, score=0;
  function reset(){
    dir={x:1,y:0};
    snake=[{x:8,y:13},{x:7,y:13},{x:6,y:13}];
    food={x:Math.floor(Math.random()*cols), y:Math.floor(Math.random()*rows)};
    alive=true; score=0;
  }
  window.addEventListener("keydown",(e)=>{
    if(currentGameId!=="snake") return;
    if(e.key==="ArrowUp" && dir.y!==1) dir={x:0,y:-1};
    if(e.key==="ArrowDown" && dir.y!==-1) dir={x:0,y:1};
    if(e.key==="ArrowLeft" && dir.x!==1) dir={x:-1,y:0};
    if(e.key==="ArrowRight" && dir.x!==-1) dir={x:1,y:0};
  });
  let tick=0;
  function loop(){
    ctx.clearRect(0,0,520,520);
    ctx.fillStyle="rgba(0,0,0,.22)";
    ctx.fillRect(0,0,520,520);

    ctx.strokeStyle="rgba(255,255,255,.05)";
    for(let i=0;i<=cols;i++){
      ctx.beginPath(); ctx.moveTo(i*size,0); ctx.lineTo(i*size,520); ctx.stroke();
    }
    for(let j=0;j<=rows;j++){
      ctx.beginPath(); ctx.moveTo(0,j*size); ctx.lineTo(520,j*size); ctx.stroke();
    }

    tick++;
    const speed = diffSelect.value==="easy" ? 10 : diffSelect.value==="hard" ? 6 : 8;

    if(alive && tick%speed===0){
      const head={...snake[0]};
      head.x += dir.x; head.y += dir.y;

      if(head.x<0||head.y<0||head.x>=cols||head.y>=rows){
        alive=false; celebration(); showToast("Wall 😭 Reset!");
      }else{
        if(snake.some(s=>s.x===head.x && s.y===head.y)){
          alive=false; celebration(); showToast("Self hit 😭 Reset!");
        }else{
          snake.unshift(head);
          if(head.x===food.x && head.y===food.y){
            score++; showToast("Yum 🍏 "+score);
            food={x:Math.floor(Math.random()*cols), y:Math.floor(Math.random()*rows)};
          }else snake.pop();
        }
      }
    }

    ctx.fillStyle="rgba(255,60,106,.95)";
    ctx.fillRect(food.x*size, food.y*size, size, size);

    snake.forEach((s,i)=>{
      ctx.fillStyle = i===0 ? "rgba(0,255,208,.95)" : "rgba(0,255,208,.55)";
      ctx.fillRect(s.x*size, s.y*size, size, size);
    });

    ctx.fillStyle="rgba(255,255,255,.85)";
    ctx.font="bold 18px system-ui";
    ctx.fillText("Score: "+score, 16, 24);

    requestAnimationFrame(loop);
  }
  currentReset=reset; reset(); loop();
}

function buildPong(){
  const canvas=document.createElement("canvas");
  canvas.width=560; canvas.height=420;
  gameArea.appendChild(canvas);
  const ctx=canvas.getContext("2d");
  let pY=170, aiY=170, ball={x:280,y:210,vx:4,vy:3}, score=0;
  function reset(){
    pY=170; aiY=170;
    ball={x:280,y:210,vx:4*(Math.random()>0.5?1:-1),vy:3};
    score=0;
  }
  window.addEventListener("mousemove",(e)=>{
    if(currentGameId!=="pong") return;
    const rect=canvas.getBoundingClientRect();
    const y=e.clientY-rect.top;
    pY = Math.max(0, Math.min(340, y-40));
  });
  function loop(){
    ctx.clearRect(0,0,560,420);
    ctx.fillStyle="rgba(0,0,0,.22)";
    ctx.fillRect(0,0,560,420);

    ctx.strokeStyle="rgba(255,255,255,.08)";
    ctx.setLineDash([8,8]);
    ctx.beginPath(); ctx.moveTo(280,0); ctx.lineTo(280,420); ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle="rgba(0,255,208,.85)";
    ctx.fillRect(20,pY,12,80);

    ctx.fillStyle="rgba(255,60,106,.85)";
    ctx.fillRect(528,aiY,12,80);

    const aiSpeed = diffSelect.value==="easy" ? 2.8 : diffSelect.value==="hard" ? 5.1 : 3.8;
    if(ball.y > aiY+40) aiY += aiSpeed;
    if(ball.y < aiY+40) aiY -= aiSpeed;
    aiY = Math.max(0, Math.min(340, aiY));

    ball.x += ball.vx;
    ball.y += ball.vy;

    if(ball.y<10||ball.y>410) ball.vy *= -1;

    if(ball.x<40 && ball.y>pY && ball.y<pY+80){
      ball.vx *= -1;
      score++;
      showToast("Hit! "+score);
    }
    if(ball.x>520 && ball.y>aiY && ball.y<aiY+80){
      ball.vx *= -1;
    }

    if(ball.x<0 || ball.x>560){
      celebration();
      showToast("Point Over 😭 Reset!");
      reset();
    }

    ctx.beginPath();
    ctx.arc(ball.x,ball.y,10,0,Math.PI*2);
    ctx.fillStyle="rgba(255,255,255,.85)";
    ctx.fill();

    ctx.fillStyle="rgba(255,255,255,.85)";
    ctx.font="bold 18px system-ui";
    ctx.fillText("Score: "+score, 16, 24);

    requestAnimationFrame(loop);
  }
  currentReset=reset; reset(); loop();
}

function buildStack(){
  const wrap=document.createElement("div");
  wrap.style.display="grid";
  wrap.style.justifyItems="center";
  wrap.style.gap="12px";

  const info=document.createElement("div");
  info.className="btn ghost";
  info.style.maxWidth="520px";
  info.style.textAlign="center";
  info.textContent="🧱 Tap to drop blocks. Perfect timing = bigger score!";
  wrap.appendChild(info);

  const canvas=document.createElement("canvas");
  canvas.width=520; canvas.height=520;
  wrap.appendChild(canvas);

  const btn=document.createElement("button");
  btn.className="btn primary";
  btn.textContent="DROP";
  wrap.appendChild(btn);

  gameArea.appendChild(wrap);

  const ctx=canvas.getContext("2d");

  let blocks=[];
  let moving={x:0,y:480,w:120,h:24,dir:1};
  let score=0;

  function reset(){
    blocks=[];
    moving={x:0,y:480,w:120,h:24,dir:1};
    score=0;
  }

  function drop(){
    const last = blocks[blocks.length-1];
    if(!last){
      blocks.push({...moving});
      score++;
      moving.y -= 28;
      return;
    }
    const overlapX = Math.max(last.x, moving.x);
    const overlapW = Math.min(last.x+last.w, moving.x+moving.w) - overlapX;
    if(overlapW <= 12){
      celebration();
      showToast("Fell 😭 Reset!");
      reset();
      return;
    }
    blocks.push({x:overlapX,y:moving.y,w:overlapW,h:moving.h});
    score++;
    moving.w = overlapW;
    moving.y -= 28;
    moving.x = 0;
  }

  btn.onclick=drop;
  canvas.addEventListener("click", drop);

  function loop(){
    ctx.clearRect(0,0,520,520);
    ctx.fillStyle="rgba(0,0,0,.22)";
    ctx.fillRect(0,0,520,520);

    const speed = diffSelect.value==="easy" ? 2.4 : diffSelect.value==="hard" ? 4.8 : 3.4;
    moving.x += moving.dir*speed;
    if(moving.x<0){moving.x=0; moving.dir=1;}
    if(moving.x+moving.w>520){moving.x=520-moving.w; moving.dir=-1;}

    blocks.forEach((b,i)=>{
      ctx.fillStyle = i%2===0 ? "rgba(0,255,208,.55)" : "rgba(138,92,255,.45)";
      ctx.fillRect(b.x,b.y,b.w,b.h);
    });

    ctx.fillStyle="rgba(255,60,106,.75)";
    ctx.fillRect(moving.x,moving.y,moving.w,moving.h);

    ctx.fillStyle="rgba(255,255,255,.85)";
    ctx.font="bold 18px system-ui";
    ctx.fillText("Score: "+score, 16, 24);

    requestAnimationFrame(loop);
  }

  currentReset=reset;
  reset();
  loop();
}

function buildAimTrainer(){
  const canvas=document.createElement("canvas");
  canvas.width=560; canvas.height=520;
  gameArea.appendChild(canvas);
  const ctx=canvas.getContext("2d");

  let target={x:280,y:260,r:24};
  let score=0;
  let time=20;
  let running=true;

  function reset(){
    score=0;
    time=20;
    running=true;
    spawn();
  }

  function spawn(){
    target.x = 40 + Math.random()*(560-80);
    target.y = 40 + Math.random()*(520-80);
    target.r = diffSelect.value==="easy" ? 28 : diffSelect.value==="hard" ? 18 : 22;
  }

  canvas.addEventListener("click",(e)=>{
    if(!running){ reset(); return; }
    const dx=e.offsetX-target.x;
    const dy=e.offsetY-target.y;
    if(Math.hypot(dx,dy) < target.r){
      score++;
      celebration();
      spawn();
    }
  });

  setInterval(()=>{
    if(currentGameId!=="aim") return;
    if(!running) return;
    time--;
    if(time<=0){
      running=false;
      showToast("Time up! Score: "+score);
      celebration();
    }
  },1000);

  function loop(){
    ctx.clearRect(0,0,560,520);
    ctx.fillStyle="rgba(0,0,0,.22)";
    ctx.fillRect(0,0,560,520);

    ctx.beginPath();
    ctx.arc(target.x,target.y,target.r,0,Math.PI*2);
    ctx.fillStyle="rgba(0,255,208,.65)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(target.x,target.y,target.r*0.55,0,Math.PI*2);
    ctx.fillStyle="rgba(255,60,106,.65)";
    ctx.fill();

    ctx.fillStyle="rgba(255,255,255,.85)";
    ctx.font="bold 20px system-ui";
    ctx.fillText("Score: "+score, 18, 30);
    ctx.fillText("Time: "+time, 450, 30);

    if(!running){
      ctx.font="bold 26px system-ui";
      ctx.fillText("Tap to Restart 🔥", 170, 270);
    }

    requestAnimationFrame(loop);
  }

  currentReset=reset;
  reset();
  loop();
}
/* =========================================================
   AtharvVerse V10 PATCH (Safe Add-on)
   Paste this at the END of your app.js (DO NOT delete old code)
========================================================= */

(() => {
  // ---------- Safe helpers ----------
  const $ = (id) => document.getElementById(id);
  const qs = (sel) => document.querySelector(sel);
  const qsa = (sel) => [...document.querySelectorAll(sel)];

  // Make sure AV exists
  window.AV = window.AV || {};

  // ---------- Global UI helpers ----------
  AV.toast = function (msg = "Done ✅") {
    const t = document.createElement("div");
    t.textContent = msg;
    t.style.position = "fixed";
    t.style.left = "50%";
    t.style.bottom = "95px";
    t.style.transform = "translateX(-50%)";
    t.style.padding = "12px 14px";
    t.style.borderRadius = "16px";
    t.style.fontWeight = "900";
    t.style.background = "rgba(0,0,0,.55)";
    t.style.border = "1px solid rgba(255,255,255,.12)";
    t.style.backdropFilter = "blur(10px)";
    t.style.zIndex = "99999";
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 1400);
  };

  AV.emojiRain = function (emoji = "🎉") {
    const wrap = $("emojiRain");
    if (!wrap) return;
    for (let i = 0; i < 30; i++) {
      const e = document.createElement("div");
      e.className = "emoji";
      e.textContent = emoji;
      e.style.left = Math.random() * 100 + "vw";
      e.style.top = "-40px";
      e.style.animationDuration = (1.2 + Math.random() * 1.2) + "s";
      wrap.appendChild(e);
      setTimeout(() => e.remove(), 2000);
    }
  };

  // ---------- Fullscreen game open/close safe override ----------
  AV.openGameScreen = function (title = "Game", modeLine = "Mode: AI") {
    const fs = $("gameFullScreen");
    const area = $("gameArea");
    const t = $("gameTitle");
    const ml = $("gameModeLine");
    if (!fs || !area || !t || !ml) return;

    t.textContent = title;
    ml.textContent = modeLine;

    fs.classList.remove("hidden");
    area.innerHTML = "";
  };

  AV.closeGameScreen = function () {
    const fs = $("gameFullScreen");
    if (!fs) return;
    fs.classList.add("hidden");
  };

  // Bind close button if exists
  setTimeout(() => {
    const closeBtn = $("closeGameBtn");
    if (closeBtn && !closeBtn.dataset.bound) {
      closeBtn.dataset.bound = "1";
      closeBtn.addEventListener("click", () => AV.closeGameScreen());
    }
  }, 200);

  // ---------- Game Mode + Difficulty UI (Reusable) ----------
  AV.makeModeBar = function ({
    defaultMode = "AI",
    defaultDiff = "Easy",
    onChange = () => {}
  } = {}) {
    const wrap = document.createElement("div");
    wrap.style.display = "flex";
    wrap.style.flexWrap = "wrap";
    wrap.style.gap = "10px";
    wrap.style.justifyContent = "center";
    wrap.style.marginBottom = "12px";

    const modeSel = document.createElement("select");
    modeSel.className = "in";
    modeSel.style.maxWidth = "220px";
    modeSel.innerHTML = `
      <option value="AI">🤖 Play vs AI</option>
      <option value="FRIEND">👥 Play with Friend</option>
    `;
    modeSel.value = defaultMode;

    const diffSel = document.createElement("select");
    diffSel.className = "in";
    diffSel.style.maxWidth = "220px";
    diffSel.innerHTML = `
      <option value="Easy">Easy</option>
      <option value="Medium">Medium</option>
      <option value="Hard">Hard</option>
    `;
    diffSel.value = defaultDiff;

    const rulesBtn = document.createElement("button");
    rulesBtn.className = "btn ghost small";
    rulesBtn.innerHTML = `📜 Rules`;

    wrap.appendChild(modeSel);
    wrap.appendChild(diffSel);
    wrap.appendChild(rulesBtn);

    const api = {
      get mode() { return modeSel.value; },
      get diff() { return diffSel.value; },
      onRules: (fn) => rulesBtn.addEventListener("click", fn),
      el: wrap
    };

    modeSel.addEventListener("change", () => onChange(api));
    diffSel.addEventListener("change", () => onChange(api));

    return api;
  };

  // ---------- LUDO 2.0 (Neon board + 4 tokens each + dice base) ----------
  AV.openLudoV2 = function () {
    AV.openGameScreen("Ludo King Neon", "Mode: AI • Difficulty: Easy");

    const area = $("gameArea");
    if (!area) return;

    const card = document.createElement("div");
    card.className = "gameCardWrap";

    const modeBar = AV.makeModeBar({
      defaultMode: "AI",
      defaultDiff: "Easy",
      onChange: (api) => {
        $("gameModeLine").textContent = `Mode: ${api.mode} • Difficulty: ${api.diff}`;
      }
    });

    modeBar.onRules(() => {
      alert(
        "LUDO RULES (Mini)\n\n" +
        "• Roll dice → move token\n" +
        "• Need 6 to unlock token\n" +
        "• Safe squares can't be cut\n" +
        "• Cut opponent sends them back\n" +
        "• Complete one round → go to center home\n\n" +
        "This is V2 base. Next upgrade adds full cut + home path + online rooms."
      );
    });

    // Board
    const board = document.createElement("div");
    board.style.width = "min(520px, 92vw)";
    board.style.aspectRatio = "1/1";
    board.style.borderRadius = "28px";
    board.style.border = "2px solid rgba(255,255,255,.14)";
    board.style.background =
      "radial-gradient(circle at 30% 20%, rgba(138,92,255,.25), transparent 55%)," +
      "radial-gradient(circle at 70% 80%, rgba(0,255,208,.18), transparent 55%)," +
      "rgba(0,0,0,.35)";
    board.style.boxShadow = "0 0 40px rgba(138,92,255,.20), 0 0 50px rgba(0,255,208,.12)";
    board.style.display = "grid";
    board.style.gridTemplateColumns = "repeat(15, 1fr)";
    board.style.gridTemplateRows = "repeat(15, 1fr)";
    board.style.gap = "2px";
    board.style.padding = "10px";

    // cells
    const cells = [];
    for (let i = 0; i < 225; i++) {
      const c = document.createElement("div");
      c.style.borderRadius = "8px";
      c.style.border = "1px solid rgba(255,255,255,.08)";
      c.style.background = "rgba(255,255,255,.04)";
      c.dataset.i = i;
      board.appendChild(c);
      cells.push(c);
    }

    // Mark home zones
    const mark = (idxs, color, label) => {
      idxs.forEach((i) => {
        if (!cells[i]) return;
        cells[i].style.background = color;
        cells[i].style.borderColor = "rgba(255,255,255,.18)";
        cells[i].title = label;
      });
    };

    // Rough corner zones (visual)
    mark([0,1,2,15,16,17,30,31,32], "rgba(255,60,106,.22)", "RED HOME");
    mark([12,13,14,27,28,29,42,43,44], "rgba(0,170,255,.22)", "BLUE HOME");

    // Center home
    mark([112,113,114,127,128,129,142,143,144], "rgba(0,255,208,.10)", "CENTER HOME");

    // Tokens (4 each)
    const tokenLayer = document.createElement("div");
    tokenLayer.style.position = "relative";
    tokenLayer.style.marginTop = "14px";
    tokenLayer.style.display = "flex";
    tokenLayer.style.justifyContent = "center";

    const info = document.createElement("div");
    info.style.textAlign = "center";
    info.style.fontWeight = "900";
    info.style.opacity = ".85";
    info.style.marginTop = "12px";
    info.textContent = "Roll dice to start (Need 6 to unlock token)";

    // Dice
    let diceValue = 1;
    const diceRow = document.createElement("div");
    diceRow.style.display = "flex";
    diceRow.style.gap = "10px";
    diceRow.style.justifyContent = "center";
    diceRow.style.marginTop = "12px";
    diceRow.style.flexWrap = "wrap";

    const diceBtn = document.createElement("button");
    diceBtn.className = "btn primary";
    diceBtn.textContent = "🎲 Roll Dice";

    const diceShow = document.createElement("div");
    diceShow.style.minWidth = "120px";
    diceShow.style.padding = "12px 14px";
    diceShow.style.borderRadius = "18px";
    diceShow.style.border = "1px solid rgba(255,255,255,.12)";
    diceShow.style.background = "rgba(0,0,0,.25)";
    diceShow.style.fontWeight = "1000";
    diceShow.style.textAlign = "center";
    diceShow.textContent = "Dice: 1";

    diceBtn.onclick = () => {
      let spins = 10;
      const t = setInterval(() => {
        diceValue = 1 + Math.floor(Math.random() * 6);
        diceShow.textContent = `Dice: ${diceValue}`;
        spins--;
        if (spins <= 0) {
          clearInterval(t);
          AV.toast(`🎲 You got ${diceValue}`);
          if (diceValue === 6) AV.toast("🔥 6! You can unlock a token");
        }
      }, 60);
    };

    diceRow.appendChild(diceBtn);
    diceRow.appendChild(diceShow);

    // Controls row
    const ctrl = document.createElement("div");
    ctrl.style.display = "flex";
    ctrl.style.gap = "10px";
    ctrl.style.justifyContent = "center";
    ctrl.style.marginTop = "12px";
    ctrl.style.flexWrap = "wrap";

    const winBtn = document.createElement("button");
    winBtn.className = "btn ghost";
    winBtn.textContent = "Test Win 🎉";
    winBtn.onclick = () => {
      AV.emojiRain("🎉");
      AV.emojiRain("🔥");
      alert("Congrats! Winner: You 😈");
    };

    ctrl.appendChild(winBtn);

    card.appendChild(modeBar.el);
    card.appendChild(board);
    card.appendChild(diceRow);
    card.appendChild(ctrl);
    card.appendChild(info);

    area.appendChild(card);
  };

  // ---------- CARROM 2.0 (Neon board + aim + AI base) ----------
  AV.openCarromV2 = function () {
    AV.openGameScreen("Carrom Neon", "Mode: AI • Difficulty: Easy");

    const area = $("gameArea");
    if (!area) return;

    const card = document.createElement("div");
    card.className = "gameCardWrap";

    const modeBar = AV.makeModeBar({
      defaultMode: "AI",
      defaultDiff: "Easy",
      onChange: (api) => {
        $("gameModeLine").textContent = `Mode: ${api.mode} • Difficulty: ${api.diff}`;
      }
    });

    modeBar.onRules(() => {
      alert(
        "CARROM RULES (Mini)\n\n" +
        "• Pot your coins into pockets\n" +
        "• Queen needs cover\n" +
        "• Foul: pot striker → lose turn\n" +
        "• Turn system: if you pot, you continue\n\n" +
        "V2 base. Next upgrade adds full queen+foul+turn + AI shots."
      );
    });

    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 640;
    canvas.style.width = "min(560px, 92vw)";
    canvas.style.height = "auto";
    canvas.style.borderRadius = "28px";
    canvas.style.border = "2px solid rgba(255,255,255,.14)";
    canvas.style.background = "rgba(0,0,0,.35)";
    canvas.style.boxShadow = "0 0 40px rgba(0,255,208,.15), 0 0 45px rgba(138,92,255,.12)";

    const ctx = canvas.getContext("2d");

    // Simple pieces
    const coins = [];
    const center = { x: 320, y: 320 };

    function resetCoins() {
      coins.length = 0;
      // Queen
      coins.push({ x: center.x, y: center.y, r: 14, vx: 0, vy: 0, type: "queen" });
      // 6 black + 6 white
      for (let i = 0; i < 6; i++) {
        coins.push({ x: center.x + (Math.random()*60-30), y: center.y + (Math.random()*60-30), r: 12, vx: 0, vy: 0, type: "black" });
        coins.push({ x: center.x + (Math.random()*60-30), y: center.y + (Math.random()*60-30), r: 12, vx: 0, vy: 0, type: "white" });
      }
    }

    const striker = { x: 320, y: 560, r: 16, vx: 0, vy: 0, shooting: false };

    resetCoins();

    let aim = null;

    function drawBoard() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Outer
      ctx.fillStyle = "rgba(0,0,0,.25)";
      ctx.fillRect(0, 0, 640, 640);

      // Inner border neon
      ctx.strokeStyle = "rgba(0,255,208,.35)";
      ctx.lineWidth = 8;
      ctx.strokeRect(30, 30, 580, 580);

      // Pockets
      const pockets = [
        { x: 40, y: 40 },
        { x: 600, y: 40 },
        { x: 40, y: 600 },
        { x: 600, y: 600 },
      ];
      pockets.forEach(p => {
        ctx.beginPath();
        ctx.fillStyle = "rgba(0,0,0,.75)";
        ctx.arc(p.x, p.y, 22, 0, Math.PI * 2);
        ctx.fill();
      });

      // Center circle
      ctx.beginPath();
      ctx.strokeStyle = "rgba(138,92,255,.35)";
      ctx.lineWidth = 3;
      ctx.arc(320, 320, 60, 0, Math.PI * 2);
      ctx.stroke();

      // Coins
      for (const c of coins) {
        ctx.beginPath();
        if (c.type === "queen") ctx.fillStyle = "rgba(255,60,106,.85)";
        if (c.type === "black") ctx.fillStyle = "rgba(20,20,20,.95)";
        if (c.type === "white") ctx.fillStyle = "rgba(240,240,240,.95)";
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Striker
      ctx.beginPath();
      ctx.fillStyle = "rgba(0,255,208,.85)";
      ctx.arc(striker.x, striker.y, striker.r, 0, Math.PI * 2);
      ctx.fill();

      // Aim line
      if (aim) {
        ctx.beginPath();
        ctx.setLineDash([6, 8]);
        ctx.strokeStyle = "rgba(255,255,255,.75)";
        ctx.lineWidth = 3;
        ctx.moveTo(striker.x, striker.y);
        ctx.lineTo(aim.x, aim.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    function physicsStep() {
      // Move striker
      striker.x += striker.vx;
      striker.y += striker.vy;
      striker.vx *= 0.98;
      striker.vy *= 0.98;

      // Boundaries
      const min = 40, max = 600;
      if (striker.x < min || striker.x > max) striker.vx *= -0.8;
      if (striker.y < min || striker.y > max) striker.vy *= -0.8;
      striker.x = Math.max(min, Math.min(max, striker.x));
      striker.y = Math.max(min, Math.min(max, striker.y));

      // Coins move
      for (const c of coins) {
        c.x += c.vx;
        c.y += c.vy;
        c.vx *= 0.98;
        c.vy *= 0.98;

        if (c.x < min || c.x > max) c.vx *= -0.8;
        if (c.y < min || c.y > max) c.vy *= -0.8;
        c.x = Math.max(min, Math.min(max, c.x));
        c.y = Math.max(min, Math.min(max, c.y));
      }
    }

    function loop() {
      physicsStep();
      drawBoard();
      requestAnimationFrame(loop);
    }
    loop();

    // Mouse controls
    canvas.addEventListener("mousedown", (e) => {
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) * (canvas.width / r.width);
      const y = (e.clientY - r.top) * (canvas.height / r.height);
      aim = { x, y };
    });

    canvas.addEventListener("mousemove", (e) => {
      if (!aim) return;
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) * (canvas.width / r.width);
      const y = (e.clientY - r.top) * (canvas.height / r.height);
      aim.x = x;
      aim.y = y;
    });

    canvas.addEventListener("mouseup", () => {
      if (!aim) return;
      // Shoot
      const dx = striker.x - aim.x;
      const dy = striker.y - aim.y;
      striker.vx = dx * 0.05;
      striker.vy = dy * 0.05;
      aim = null;
      AV.toast("💥 Shot!");
    });

    // Buttons
    const ctrl = document.createElement("div");
    ctrl.style.display = "flex";
    ctrl.style.gap = "10px";
    ctrl.style.justifyContent = "center";
    ctrl.style.marginTop = "12px";
    ctrl.style.flexWrap = "wrap";

    const resetBtn = document.createElement("button");
    resetBtn.className = "btn primary small";
    resetBtn.innerHTML = `<i class="fa-solid fa-rotate"></i> Reset Board`;
    resetBtn.onclick = () => {
      striker.x = 320; striker.y = 560;
      striker.vx = striker.vy = 0;
      resetCoins();
      AV.toast("Reset ✅");
    };

    const testWin = document.createElement("button");
    testWin.className = "btn ghost small";
    testWin.textContent = "Test Win 🎉";
    testWin.onclick = () => {
      AV.emojiRain("🪙");
      AV.emojiRain("🔥");
      alert("Congrats! Winner: You 😈");
    };

    ctrl.appendChild(resetBtn);
    ctrl.appendChild(testWin);

    card.appendChild(modeBar.el);
    card.appendChild(canvas);
    card.appendChild(ctrl);

    area.appendChild(card);
  };

  // ---------- CHESS 2.0 (legal highlights base) ----------
  AV.openChessV2 = function () {
    AV.openGameScreen("Chess Neon", "Mode: AI • Difficulty: Easy");

    const area = $("gameArea");
    if (!area) return;

    const card = document.createElement("div");
    card.className = "gameCardWrap";

    const modeBar = AV.makeModeBar({
      defaultMode: "AI",
      defaultDiff: "Easy",
      onChange: (api) => {
        $("gameModeLine").textContent = `Mode: ${api.mode} • Difficulty: ${api.diff}`;
      }
    });

    modeBar.onRules(() => {
      alert(
        "CHESS RULES (Mini)\n\n" +
        "• Tap a piece to see legal moves\n" +
        "• Tap a highlighted square to move\n" +
        "• Captures allowed\n\n" +
        "V2 base. Next upgrade adds full legal checks + AI depth."
      );
    });

    const board = document.createElement("div");
    board.style.width = "min(560px, 94vw)";
    board.style.aspectRatio = "1/1";
    board.style.display = "grid";
    board.style.gridTemplateColumns = "repeat(8, 1fr)";
    board.style.borderRadius = "28px";
    board.style.overflow = "hidden";
    board.style.border = "2px solid rgba(255,255,255,.14)";
    board.style.boxShadow = "0 0 40px rgba(138,92,255,.18), 0 0 40px rgba(0,255,208,.12)";

    // pieces (simple)
    const pieces = {
      r: "♜", n: "♞", b: "♝", q: "♛", k: "♚", p: "♟",
      R: "♖", N: "♘", B: "♗", Q: "♕", K: "♔", P: "♙"
    };

    let state = [
      ["r","n","b","q","k","b","n","r"],
      ["p","p","p","p","p","p","p","p"],
      ["","","","","","","",""],
      ["","","","","","","",""],
      ["","","","","","","",""],
      ["","","","","","","",""],
      ["P","P","P","P","P","P","P","P"],
      ["R","N","B","Q","K","B","N","R"],
    ];

    let selected = null;
    let legal = [];

    function isWhite(ch){ return ch && ch === ch.toUpperCase(); }
    function isBlack(ch){ return ch && ch === ch.toLowerCase(); }

    function inBounds(r,c){ return r>=0 && r<8 && c>=0 && c<8; }

    function getLegalMoves(r,c){
      const piece = state[r][c];
      if (!piece) return [];
      const moves = [];
      const white = isWhite(piece);

      const add = (rr,cc) => { if(inBounds(rr,cc)) moves.push([rr,cc]); };

      // Pawn (basic)
      if (piece.toLowerCase() === "p") {
        const dir = white ? -1 : 1;
        const rr = r + dir;
        if (inBounds(rr,c) && state[rr][c] === "") add(rr,c);
        // capture
        for (const dc of [-1,1]) {
          const cc = c + dc;
          if (!inBounds(rr,cc)) continue;
          const target = state[rr][cc];
          if (target && target !== "" && (white ? isBlack(target) : isWhite(target))) add(rr,cc);
        }
      }

      // King (basic)
      if (piece.toLowerCase() === "k") {
        for (let dr=-1; dr<=1; dr++){
          for (let dc=-1; dc<=1; dc++){
            if(dr===0 && dc===0) continue;
            const rr=r+dr, cc=c+dc;
            if(!inBounds(rr,cc)) continue;
            const t=state[rr][cc];
            if(t==="" || (white?isBlack(t):isWhite(t))) add(rr,cc);
          }
        }
      }

      // Knight
      if (piece.toLowerCase() === "n") {
        const jumps = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
        for (const [dr,dc] of jumps){
          const rr=r+dr, cc=c+dc;
          if(!inBounds(rr,cc)) continue;
          const t=state[rr][cc];
          if(t==="" || (white?isBlack(t):isWhite(t))) add(rr,cc);
        }
      }

      // Rook/Bishop/Queen lines (basic)
      const slide = (dirs) => {
        for (const [dr,dc] of dirs){
          let rr=r+dr, cc=c+dc;
          while(inBounds(rr,cc)){
            const t=state[rr][cc];
            if(t===""){ add(rr,cc); }
            else{
              if(white?isBlack(t):isWhite(t)) add(rr,cc);
              break;
            }
            rr+=dr; cc+=dc;
          }
        }
      };
      if (piece.toLowerCase() === "r") slide([[1,0],[-1,0],[0,1],[0,-1]]);
      if (piece.toLowerCase() === "b") slide([[1,1],[1,-1],[-1,1],[-1,-1]]);
      if (piece.toLowerCase() === "q") slide([[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]);

      return moves;
    }

    function render(){
      board.innerHTML = "";
      for (let r=0;r<8;r++){
        for (let c=0;c<8;c++){
          const sq = document.createElement("div");
          const dark = (r+c)%2===1;
          sq.style.display="grid";
          sq.style.placeItems="center";
          sq.style.fontSize="34px";
          sq.style.fontWeight="900";
          sq.style.userSelect="none";
          sq.style.cursor="pointer";
          sq.style.background = dark ? "rgba(0,0,0,.35)" : "rgba(255,255,255,.10)";
          sq.style.position="relative";

          const p = state[r][c];
          if (p) {
            const span = document.createElement("span");
            span.textContent = pieces[p] || "";
            span.style.filter = "drop-shadow(0 0 10px rgba(0,255,208,.15))";
            sq.appendChild(span);
          }

          // highlight legal
          const isLegal = legal.some(([rr,cc]) => rr===r && cc===c);
          if (isLegal) {
            const dot = document.createElement("div");
            dot.style.width="14px";
            dot.style.height="14px";
            dot.style.borderRadius="999px";
            dot.style.position="absolute";
            dot.style.bottom="10px";
            dot.style.right="10px";
            dot.style.background="rgba(0,255,208,.75)";
            sq.appendChild(dot);
          }

          // selected
          if (selected && selected[0]===r && selected[1]===c) {
            sq.style.outline="3px solid rgba(138,92,255,.65)";
            sq.style.zIndex="2";
          }

          sq.addEventListener("click", () => {
            if (!selected) {
              if (!state[r][c]) return;
              selected = [r,c];
              legal = getLegalMoves(r,c);
              render();
              return;
            }

            // if clicked legal square -> move
            const ok = legal.some(([rr,cc]) => rr===r && cc===c);
            if (ok) {
              const [sr,sc] = selected;
              state[r][c] = state[sr][sc];
              state[sr][sc] = "";
              selected = null;
              legal = [];
              render();
              return;
            }

            // else reset selection
            selected = null;
            legal = [];
            render();
          });

          board.appendChild(sq);
        }
      }
    }

    render();

    const ctrl = document.createElement("div");
    ctrl.style.display="flex";
    ctrl.style.gap="10px";
    ctrl.style.justifyContent="center";
    ctrl.style.marginTop="12px";
    ctrl.style.flexWrap="wrap";

    const resetBtn = document.createElement("button");
    resetBtn.className="btn primary small";
    resetBtn.innerHTML=`<i class="fa-solid fa-rotate"></i> Reset`;
    resetBtn.onclick=()=>{
      state = [
        ["r","n","b","q","k","b","n","r"],
        ["p","p","p","p","p","p","p","p"],
        ["","","","","","","",""],
        ["","","","","","","",""],
        ["","","","","","","",""],
        ["","","","","","","",""],
        ["P","P","P","P","P","P","P","P"],
        ["R","N","B","Q","K","B","N","R"],
      ];
      selected=null; legal=[];
      render();
      AV.toast("Chess reset ✅");
    };

    ctrl.appendChild(resetBtn);

    card.appendChild(modeBar.el);
    card.appendChild(board);
    card.appendChild(ctrl);

    area.appendChild(card);
  };

  // ---------- Hook into existing game grid if present ----------
  AV.injectNewGamesIntoGrid = function () {
    const grid = $("gamesGrid");
    if (!grid) return;

    // Avoid duplicates
    if (grid.dataset.v10Injected === "1") return;
    grid.dataset.v10Injected = "1";

    const makeCard = (icon, name, desc, onClick) => {
      const c = document.createElement("div");
      c.className = "gameCard";
      c.innerHTML = `
        <div class="gameIcon">${icon}</div>
        <div>
          <div class="gameName">${name}</div>
          <div class="gameDesc">${desc}</div>
        </div>
      `;
      c.addEventListener("click", onClick);
      return c;
    };

    grid.prepend(
      makeCard("🎲", "Ludo Neon (V2)", "Dice + tokens + AI base", AV.openLudoV2),
      makeCard("⚫", "Carrom Neon (V2)", "Aim + striker + AI base", AV.openCarromV2),
      makeCard("♟️", "Chess Neon (V2)", "Legal highlights base", AV.openChessV2)
    );
  };

  // Inject after load
  window.addEventListener("load", () => {
    setTimeout(() => {
      AV.injectNewGamesIntoGrid();
    }, 500);
  });

})();
async function waitFirebaseReady() {
  let tries = 0;
  while (
    (!window.db || !window.ref || !window.set || !window.onValue || !window.get || !window.update) &&
    tries < 60
  ) {
    await new Promise(r => setTimeout(r, 200));
    tries++;
  }

  if (!window.db) {
    console.log("❌ Firebase never became ready");
    return false;
  }

  console.log("✅ Firebase is READY for Friends System");
  return true;
}

/* ===================== ATHARVVERSE FRIENDS + CHAT ADDON ===================== */
(() => {
  // --- Safety: must have firebase functions available ---
  const db = window.db;
  const ref = window.ref;
  const set = window.set;
  const push = window.push;
  const update = window.update;
  const onValue = window.onValue;
  const get = window.get;

  if (!db || !ref || !set || !push || !update || !onValue || !get) {
    console.warn("❌ Friends Addon: Firebase functions not found on window.*");
    return;
  }

  // --- Helpers ---
  const $ = (id) => document.getElementById(id);

  function toast(msg) {
    const t = $("toast");
    if (!t) return alert(msg);
    t.innerText = msg;
    t.classList.remove("hidden");
    clearTimeout(t._t);
    t._t = setTimeout(() => t.classList.add("hidden"), 2200);
  }

  function makeChatId(uid1, uid2) {
    return [uid1, uid2].sort().join("_");
  }

  // --- Get current user UID from your UI or localStorage ---
  function getMyUid() {
    // try UI first
    const uiUid = $("pUid")?.innerText?.trim();
    if (uiUid && uiUid !== "UID-XXXX") return uiUid;

    // fallback local storage (if you store)
    const ls = localStorage.getItem("ath_uid");
    if (ls) return ls;

    // fallback random (NOT recommended, but prevents crash)
    const temp = "UID-" + Math.random().toString(16).slice(2, 10).toUpperCase();
    localStorage.setItem("ath_uid", temp);
    if ($("pUid")) $("pUid").innerText = temp;
    return temp;
  }

  const myUid = getMyUid();

  // --- UI elements ---
  const friendSearchUid = $("friendSearchUid");
  const sendFriendReqBtn = $("sendFriendReqBtn");
  const friendRequestsList = $("friendRequestsList");
  const friendsList = $("friendsList");

  const friendChatBox = $("friendChatBox");
  const friendChatInput = $("friendChatInput");
  const sendFriendMsgBtn = $("sendFriendMsgBtn");

  if (!friendSearchUid || !sendFriendReqBtn || !friendRequestsList || !friendsList || !friendChatBox || !friendChatInput || !sendFriendMsgBtn) {
    console.warn("❌ Friends Addon: UI elements missing. Did you paste the HTML block in Profile?");
    return;
  }

  // --- Store user profile in DB so others can search ---
  async function ensureMyProfile() {
    const name = $("pName")?.innerText?.trim() || "Atharva";
    const email = $("pEmail")?.innerText?.trim() || "guest@atharvverse.com";
    const avatar = $("avatarImg")?.src || "";

    await update(ref(db, `users/${myUid}`), {
      uid: myUid,
      name,
      email,
      avatar,
      updatedAt: Date.now(),
    });
  }

  ensureMyProfile().catch(console.warn);

  // ===================== FRIEND REQUESTS =====================
  async function sendFriendRequest(targetUid) {
    if (!targetUid) return toast("Enter UID first 😅");
    if (targetUid === myUid) return toast("Bro you can’t add yourself 😂");

    // check user exists
    const snap = await get(ref(db, `users/${targetUid}`));
    if (!snap.exists()) {
      toast("No user found with that UID ❌");
      return;
    }

    // prevent duplicate: store request at receiver side
    const reqPath = `friendRequests/${targetUid}/${myUid}`;
    await set(ref(db, reqPath), {
      from: myUid,
      to: targetUid,
      status: "pending",
      createdAt: Date.now(),
    });

    toast("Friend Request Sent ✅");
  }

  async function acceptFriendRequest(fromUid) {
    // add to friends list both sides
    const updates = {};
    updates[`friends/${myUid}/${fromUid}`] = { uid: fromUid, since: Date.now() };
    updates[`friends/${fromUid}/${myUid}`] = { uid: myUid, since: Date.now() };

    // remove request
    updates[`friendRequests/${myUid}/${fromUid}`] = null;

    await update(ref(db), updates);
    toast("Friend Added ✅🔥");
  }

  async function rejectFriendRequest(fromUid) {
    await set(ref(db, `friendRequests/${myUid}/${fromUid}`), null);
    toast("Request Rejected ❌");
  }

  // ===================== RENDER REQUESTS =====================
  function renderRequests(reqObj = {}) {
    friendRequestsList.innerHTML = "";

    const keys = Object.keys(reqObj);
    if (keys.length === 0) {
      friendRequestsList.innerHTML = `<div class="bubble">No requests 😴</div>`;
      return;
    }

    keys.forEach((fromUid) => {
      const row = document.createElement("div");
      row.className = "bubble";
      row.style.maxWidth = "100%";
      row.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <b>${fromUid}</b><br/>
            <span style="opacity:.75;font-weight:700;">Wants to be your friend</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn primary" style="padding:8px 10px;border-radius:14px;" data-acc="${fromUid}">
              Accept
            </button>
            <button class="btn danger" style="padding:8px 10px;border-radius:14px;" data-rej="${fromUid}">
              Reject
            </button>
          </div>
        </div>
      `;
      friendRequestsList.appendChild(row);

      row.querySelector(`[data-acc="${fromUid}"]`).addEventListener("click", () => acceptFriendRequest(fromUid));
      row.querySelector(`[data-rej="${fromUid}"]`).addEventListener("click", () => rejectFriendRequest(fromUid));
    });
  }

  // ===================== FRIEND LIST =====================
  let selectedFriendUid = null;

  async function openFriendChat(friendUid) {
    selectedFriendUid = friendUid;
    friendChatBox.innerHTML = "";
    toast(`Chat opened with ${friendUid} 💬`);

    const chatId = makeChatId(myUid, friendUid);

    // live messages
    onValue(ref(db, `chats/${chatId}/messages`), (snap) => {
      const data = snap.val() || {};
      friendChatBox.innerHTML = "";

      const msgs = Object.values(data).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
      if (msgs.length === 0) {
        friendChatBox.innerHTML = `<div class="bubble">Say hi 👋</div>`;
        return;
      }

      msgs.forEach((m) => {
        const b = document.createElement("div");
        b.className = "bubble " + (m.from === myUid ? "me" : "");
        b.innerText = m.text || "";
        friendChatBox.appendChild(b);
      });

      friendChatBox.scrollTop = friendChatBox.scrollHeight;
    });
  }

  function renderFriends(fObj = {}) {
    friendsList.innerHTML = "";

    const keys = Object.keys(fObj);
    if (keys.length === 0) {
      friendsList.innerHTML = `<div class="bubble">No friends yet 😭</div>`;
      return;
    }

    keys.forEach((uid) => {
      const b = document.createElement("div");
      b.className = "bubble";
      b.style.maxWidth = "100%";
      b.style.cursor = "pointer";
      b.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <b>${uid}</b><br/>
            <span style="opacity:.75;font-weight:700;">Tap to chat</span>
          </div>
          <div style="opacity:.7;font-weight:900;">💬</div>
        </div>
      `;
      b.addEventListener("click", () => openFriendChat(uid));
      friendsList.appendChild(b);
    });
  }

  // ===================== SEND MESSAGE =====================
  async function sendMessageToFriend() {
    if (!selectedFriendUid) return toast("Select a friend first 😅");
    const text = friendChatInput.value.trim();
    if (!text) return;

    const chatId = makeChatId(myUid, selectedFriendUid);
    const msgRef = push(ref(db, `chats/${chatId}/messages`));

    await set(msgRef, {
      from: myUid,
      to: selectedFriendUid,
      text,
      createdAt: Date.now(),
    });

    // also store last chat info (optional)
    await update(ref(db, `chats/${chatId}`), {
      chatId,
      users: { [myUid]: true, [selectedFriendUid]: true },
      lastText: text,
      lastAt: Date.now(),
    });

    friendChatInput.value = "";
  }

  // ===================== LISTENERS =====================
  // Listen incoming friend requests
  onValue(ref(db, `friendRequests/${myUid}`), (snap) => {
    const req = snap.val() || {};
    renderRequests(req);
  });

  // Listen friend list
  onValue(ref(db, `friends/${myUid}`), (snap) => {
    const fr = snap.val() || {};
    renderFriends(fr);
  });

  // UI button events
  sendFriendReqBtn.addEventListener("click", () => {
    const uid = friendSearchUid.value.trim();
    sendFriendRequest(uid).catch((e) => {
      console.error(e);
      toast("Error sending request ❌");
    });
  });

  sendFriendMsgBtn.addEventListener("click", () => {
    sendMessageToFriend().catch((e) => {
      console.error(e);
      toast("Message failed ❌");
    });
  });

  friendChatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      sendMessageToFriend().catch(console.error);
    }
  });

  toast("Friends system ready 👥🔥");
})();

/* ===================== ATHARVVERSE FRIEND CHAT UPGRADE V2 ===================== */
(() => {
  const db = window.db;
  const ref = window.ref;
  const set = window.set;
  const push = window.push;
  const update = window.update;
  const onValue = window.onValue;
  const get = window.get;

  if (!db || !ref || !set || !push || !update || !onValue || !get) {
    console.warn("❌ Friend Upgrade V2: Firebase missing");
    return;
  }

  const $ = (id) => document.getElementById(id);

  const myUid = $("pUid")?.innerText?.trim() || localStorage.getItem("ath_uid");
  if (!myUid) return console.warn("❌ Friend Upgrade V2: myUid missing");

  // UI
  const friendSearchUid = $("friendSearchUid");
  const friendsList = $("friendsList");
  const friendRequestsList = $("friendRequestsList");
  const friendChatBox = $("friendChatBox");
  const friendChatInput = $("friendChatInput");

  if (!friendSearchUid || !friendsList || !friendRequestsList || !friendChatBox || !friendChatInput) {
    console.warn("❌ Friend Upgrade V2: UI missing");
    return;
  }

  // Add search by name/email feature (same input)
  friendSearchUid.placeholder = "Search friend by UID / name / email...";

  // Helper
  function toast(msg) {
    const t = $("toast");
    if (!t) return;
    t.innerText = msg;
    t.classList.remove("hidden");
    clearTimeout(t._t);
    t._t = setTimeout(() => t.classList.add("hidden"), 2200);
  }

  function makeChatId(a, b) {
    return [a, b].sort().join("_");
  }

  // ===================== ONLINE/OFFLINE =====================
  async function setOnlineStatus(isOnline) {
    try {
      await update(ref(db, `status/${myUid}`), {
        online: !!isOnline,
        lastSeen: Date.now(),
      });
    } catch (e) {
      console.warn("Status update failed", e);
    }
  }

  window.addEventListener("beforeunload", () => setOnlineStatus(false));
  document.addEventListener("visibilitychange", () => {
    setOnlineStatus(document.visibilityState === "visible");
  });

  setOnlineStatus(true);

  // ===================== NOTIFICATION BADGE ON PROFILE TAB =====================
  function setProfileBadge(count) {
    const profileBtn = document.querySelector(`.navBtn[data-view="Profile"] span`);
    if (!profileBtn) return;

    // Remove old badge
    const old = document.getElementById("profileBadge");
    if (old) old.remove();

    if (count <= 0) return;

    const badge = document.createElement("span");
    badge.id = "profileBadge";
    badge.innerText = count;
    badge.style.marginLeft = "6px";
    badge.style.padding = "2px 7px";
    badge.style.borderRadius = "999px";
    badge.style.fontSize = "11px";
    badge.style.fontWeight = "1000";
    badge.style.background = "rgba(255,60,106,.22)";
    badge.style.border = "1px solid rgba(255,60,106,.35)";
    badge.style.color = "var(--txt)";
    profileBtn.parentElement.appendChild(badge);
  }

  onValue(ref(db, `friendRequests/${myUid}`), (snap) => {
    const req = snap.val() || {};
    setProfileBadge(Object.keys(req).length);
  });

  // ===================== FRIEND SEARCH BY UID/NAME/EMAIL =====================
  async function searchUser(query) {
    query = (query || "").trim().toLowerCase();
    if (!query) return null;

    // If looks like UID direct
    if (query.startsWith("ath-") || query.startsWith("uid-")) {
      const uid = query.toUpperCase();
      const snap = await get(ref(db, `users/${uid}`));
      return snap.exists() ? snap.val() : null;
    }

    // Search in all users (simple scan)
    const snap = await get(ref(db, `users`));
    const users = snap.val() || {};
    const list = Object.values(users);

    return list.find(u => {
      const name = (u.name || "").toLowerCase();
      const email = (u.email || "").toLowerCase();
      const uid = (u.uid || "").toLowerCase();
      return name.includes(query) || email.includes(query) || uid.includes(query);
    }) || null;
  }

  // ===================== BLOCK USER =====================
  async function blockUser(uid) {
    await set(ref(db, `blocked/${myUid}/${uid}`), true);
    toast("User Blocked 🚫");
  }

  async function isBlocked(uid) {
    const snap = await get(ref(db, `blocked/${myUid}/${uid}`));
    return snap.exists();
  }

  // ===================== UNFRIEND =====================
  async function unfriend(uid) {
    const updates = {};
    updates[`friends/${myUid}/${uid}`] = null;
    updates[`friends/${uid}/${myUid}`] = null;
    await update(ref(db), updates);
    toast("Unfriended ❌");
  }

  // ===================== TYPING INDICATOR =====================
  let selectedFriendUid = null;

  function attachTypingWatcher(friendUid) {
    const chatId = makeChatId(myUid, friendUid);
    onValue(ref(db, `typing/${chatId}/${friendUid}`), (snap) => {
      const isTyping = snap.val() === true;
      const old = document.getElementById("typingLine");
      if (old) old.remove();

      if (isTyping) {
        const line = document.createElement("div");
        line.id = "typingLine";
        line.className = "bubble";
        line.style.opacity = "0.8";
        line.innerText = `${friendUid} is typing... ✍️`;
        friendChatBox.appendChild(line);
        friendChatBox.scrollTop = friendChatBox.scrollHeight;
      }
    });
  }

  let typingTimer = null;
  friendChatInput.addEventListener("input", async () => {
    if (!selectedFriendUid) return;
    const chatId = makeChatId(myUid, selectedFriendUid);

    await set(ref(db, `typing/${chatId}/${myUid}`), true);

    clearTimeout(typingTimer);
    typingTimer = setTimeout(async () => {
      await set(ref(db, `typing/${chatId}/${myUid}`), false);
    }, 900);
  });

  // ===================== SEEN / DELIVERED =====================
  async function markSeen(friendUid) {
    const chatId = makeChatId(myUid, friendUid);
    await update(ref(db, `chats/${chatId}/seen`), {
      [myUid]: Date.now(),
    });
  }

  // ===================== OVERRIDE FRIEND LIST RENDER (UPGRADED UI) =====================
  onValue(ref(db, `friends/${myUid}`), async (snap) => {
    const fr = snap.val() || {};
    const keys = Object.keys(fr);

    friendsList.innerHTML = "";
    if (keys.length === 0) {
      friendsList.innerHTML = `<div class="bubble">No friends yet 😭</div>`;
      return;
    }

    for (const uid of keys) {
      // blocked check
      const blocked = await isBlocked(uid);

      // online status
      let statusTxt = "Offline";
      let statusDot = "⚫";
      const stSnap = await get(ref(db, `status/${uid}`));
      if (stSnap.exists() && stSnap.val().online) {
        statusTxt = "Online";
        statusDot = "🟢";
      }

      const b = document.createElement("div");
      b.className = "bubble";
      b.style.maxWidth = "100%";
      b.style.cursor = "pointer";

      b.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <b>${uid}</b>
            <div style="opacity:.75;font-weight:800;margin-top:2px;">
              ${statusDot} ${statusTxt} ${blocked ? " • 🚫 Blocked" : ""}
            </div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn ghost" style="padding:8px 10px;border-radius:14px;" data-chat="${uid}">Chat</button>
            <button class="btn danger" style="padding:8px 10px;border-radius:14px;" data-unfriend="${uid}">Unfriend</button>
            <button class="btn danger" style="padding:8px 10px;border-radius:14px;" data-block="${uid}">Block</button>
          </div>
        </div>
      `;

      friendsList.appendChild(b);

      b.querySelector(`[data-chat="${uid}"]`).addEventListener("click", async (e) => {
        e.stopPropagation();
        if (await isBlocked(uid)) return toast("Unblock first to chat 🚫");
        selectedFriendUid = uid;
        toast(`Chat opened with ${uid} 💬`);
        attachTypingWatcher(uid);
        markSeen(uid).catch(()=>{});
      });

      b.querySelector(`[data-unfriend="${uid}"]`).addEventListener("click", async (e) => {
        e.stopPropagation();
        unfriend(uid).catch(console.error);
      });

      b.querySelector(`[data-block="${uid}"]`).addEventListener("click", async (e) => {
        e.stopPropagation();
        blockUser(uid).catch(console.error);
      });
    }
  });

  // ===================== SEARCH BUTTON BEHAVIOR (SEND REQUEST BY SEARCH RESULT) =====================
  const sendFriendReqBtn = $("sendFriendReqBtn");
  if (sendFriendReqBtn) {
    sendFriendReqBtn.addEventListener("click", async () => {
      const q = friendSearchUid.value.trim();
      if (!q) return toast("Enter UID/name/email 😅");

      const found = await searchUser(q);
      if (!found || !found.uid) return toast("No user found ❌");

      if (found.uid === myUid) return toast("That’s you 😂");

      // send request
      await set(ref(db, `friendRequests/${found.uid}/${myUid}`), {
        from: myUid,
        to: found.uid,
        status: "pending",
        createdAt: Date.now(),
      });

      toast(`Request sent to ${found.uid} ✅`);
    });
  }

  // ===================== CHAT LISTEN + SEEN/DELIVERED UI =====================
  function attachChatListener(friendUid) {
    const chatId = makeChatId(myUid, friendUid);

    onValue(ref(db, `chats/${chatId}/messages`), async (snap) => {
      const data = snap.val() || {};
      friendChatBox.innerHTML = "";

      const msgs = Object.entries(data)
        .map(([id, m]) => ({ id, ...m }))
        .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));

      if (msgs.length === 0) {
        friendChatBox.innerHTML = `<div class="bubble">Say hi 👋</div>`;
        return;
      }

      // mark delivered + seen
      for (const m of msgs) {
        if (m.to === myUid) {
          await update(ref(db, `chats/${chatId}/delivered`), { [myUid]: Date.now() });
          await update(ref(db, `chats/${chatId}/seen`), { [myUid]: Date.now() });
        }
      }

      // get seen time
      const seenSnap = await get(ref(db, `chats/${chatId}/seen/${friendUid}`));
      const friendSeenAt = seenSnap.exists() ? seenSnap.val() : 0;

      msgs.forEach((m) => {
        const b = document.createElement("div");
        b.className = "bubble " + (m.from === myUid ? "me" : "");

        let ticks = "";
        if (m.from === myUid) {
          // delivered check
          ticks = "✓";
          if (friendSeenAt && m.createdAt && m.createdAt <= friendSeenAt) ticks = "✓✓ Seen";
          else ticks = "✓ Delivered";
        }

        b.innerText = m.text + (ticks ? `\n${ticks}` : "");
        friendChatBox.appendChild(b);
      });

      friendChatBox.scrollTop = friendChatBox.scrollHeight;
    });
  }

  // When user clicks friend chat, attach listener
  friendsList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-chat]");
    if (!btn) return;
    const uid = btn.getAttribute("data-chat");
    selectedFriendUid = uid;
    attachChatListener(uid);
  });

  toast("Friend Chat Upgraded V2 😈🔥");
})();
// ✅ Force popup on send request click
document.addEventListener("click", (e) => {
  if (e.target.closest("#sendFriendReqBtn")) {
    setTimeout(() => {
      alert("✅ Friend request sent (if UID exists)!");
    }, 200);
  }
});
/* ================================
   ✅ FRIEND REQUEST SYSTEM (FIXED)
   Paste at END of app.js
================================ */

// MUST exist in your HTML already
const toastEl = document.getElementById("toast");

// Small toast helper
function showToast(msg = "Done") {
  if (!toastEl) return alert(msg);
  toastEl.innerText = msg;
  toastEl.classList.remove("hidden");
  setTimeout(() => toastEl.classList.add("hidden"), 2000);
}

// ✅ Ensure Firebase is ready
function firebaseReady() {
  return window.db && window.ref && window.set && window.push && window.update && window.onValue && window.get;
}

// ✅ Get My UID (use your existing one if you already have)
function getMyUID() {
  let uid = localStorage.getItem("atharv_uid");
  if (!uid) {
    uid = "UID-" + Math.random().toString(16).slice(2, 10).toUpperCase();
    localStorage.setItem("atharv_uid", uid);
  }
  return uid;
}

// ✅ Make UID visible in profile if exists
(function syncUIDUI() {
  const uid = getMyUID();
  const pUid = document.getElementById("pUid");
  const avatarFallback = document.getElementById("avatarFallback");
  if (pUid) pUid.innerText = uid;
  if (avatarFallback) avatarFallback.innerText = uid.replace("UID-", "").slice(0, 1);
})();

// 🔥 MAIN: Send Friend Request
window.sendFriendRequest = async function (toUID) {
  if (!firebaseReady()) {
    console.log("❌ Firebase not ready");
    showToast("❌ Firebase not ready");
    return;
  }

  const myUID = getMyUID();
  if (!toUID || !toUID.startsWith("UID-")) {
    showToast("❌ Enter valid UID like UID-XXXX");
    return;
  }
  if (toUID === myUID) {
    showToast("❌ You can’t add yourself");
    return;
  }

  try {
    const db = window.db;
    const ref = window.ref;
    const set = window.set;

    // request stored in receiver inbox
    const reqRef = ref(db, `friendRequests/${toUID}/${myUID}`);
    await set(reqRef, {
      from: myUID,
      to: toUID,
      status: "pending",
      time: Date.now()
    });

    console.log("✅ Request sent to", toUID);
    showToast("✅ Request Sent!");
  } catch (err) {
    console.error("❌ Send request failed", err);
    showToast("❌ Failed to send");
  }
};

// 🔥 LISTEN: Incoming requests for ME
window.listenIncomingRequests = function (onUpdate) {
  if (!firebaseReady()) return;

  const myUID = getMyUID();
  const db = window.db;
  const ref = window.ref;
  const onValue = window.onValue;

  const inboxRef = ref(db, `friendRequests/${myUID}`);

  onValue(inboxRef, (snap) => {
    const data = snap.val() || {};
    const list = Object.keys(data).map((k) => data[k]);
    console.log("📩 Incoming requests:", list);
    if (typeof onUpdate === "function") onUpdate(list);
  });
};

// 🔥 ACCEPT REQUEST
window.acceptFriendRequest = async function (fromUID) {
  if (!firebaseReady()) return;

  const myUID = getMyUID();
  const db = window.db;
  const ref = window.ref;
  const set = window.set;
  const update = window.update;

  try {
    // Add each other in friends list
    await set(ref(db, `friends/${myUID}/${fromUID}`), { uid: fromUID, since: Date.now() });
    await set(ref(db, `friends/${fromUID}/${myUID}`), { uid: myUID, since: Date.now() });

    // Mark request accepted
    await update(ref(db, `friendRequests/${myUID}/${fromUID}`), { status: "accepted" });

    showToast("✅ Friend Added!");
    console.log("✅ Friend added:", fromUID);
  } catch (err) {
    console.error("❌ Accept failed", err);
    showToast("❌ Accept failed");
  }
};

// 🔥 SIMPLE UI POPUP when request comes (AUTO)
(async () => {
  const ok = await waitFirebaseReady();
  if (!ok) return;

  window.listenIncomingRequests((requests) => {
    const pending = requests.filter((r) => r.status === "pending");
    if (pending.length > 0) {
      showToast(`📩 New request from ${pending[0].from}`);
    }
  });
})();

  const pending = requests.filter((r) => r.status === "pending");
  if (pending.length > 0) {
    showToast(`📩 New request from ${pending[0].from}`);
  }
// ===============================
// ✅ FRIENDS UI FIX PATCH (V1)
// Paste at the END of app.js
// ===============================

(function friendsUiFixPatch() {
  const toastEl = document.getElementById("toast");

  function showToast(msg) {
    if (!toastEl) return alert(msg);
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    setTimeout(() => toastEl.classList.add("hidden"), 1600);
  }

  function waitForFirebase(cb) {
    let tries = 0;
    const t = setInterval(() => {
      tries++;
      if (window.db && window.ref && window.set && window.get && window.update && window.onValue) {
        clearInterval(t);
        cb();
      }
      if (tries > 80) {
        clearInterval(t);
        console.log("❌ Friends UI Patch: Firebase not ready");
      }
    }, 150);
  }

  function ensureFriendsPanel() {
    const profileView = document.getElementById("viewProfile");
    if (!profileView) return;

    let panel = document.getElementById("friendsPanel");
    if (panel) return panel;

    panel = document.createElement("div");
    panel.id = "friendsPanel";
    panel.className = "panel";
    panel.style.marginTop = "14px";

    panel.innerHTML = `
      <div class="panelHead">
        <div>
          <div class="panelTitle">Friends</div>
          <div class="panelSub">Search UID and send request</div>
        </div>
      </div>

      <input id="friendUidInput" class="input" placeholder="Enter Friend UID (example: UID-XXXX)" />
      <div style="display:flex; gap:10px; margin-top:10px; flex-wrap:wrap;">
        <button id="sendFriendReqBtn" class="btn primary">
          <i class="fa-solid fa-user-plus"></i> Send Request
        </button>
      </div>

      <div style="margin-top:14px;">
        <div class="miniTitle">📩 Incoming Requests</div>
        <div id="incomingReqList" style="margin-top:8px; display:grid; gap:10px;"></div>
      </div>

      <div style="margin-top:14px;">
        <div class="miniTitle">🤝 My Friends</div>
        <div id="friendsList" style="margin-top:8px; display:grid; gap:10px;"></div>
      </div>
    `;

    profileView.appendChild(panel);
    return panel;
  }

  function getMyUid() {
    // Use your existing UID element
    const uidText = document.getElementById("pUid")?.textContent?.trim();
    if (uidText && uidText.startsWith("UID-")) return uidText;

    // fallback local uid
    let uid = localStorage.getItem("ath_uid");
    if (!uid) {
      uid = "UID-" + Math.random().toString(16).slice(2, 10).toUpperCase();
      localStorage.setItem("ath_uid", uid);
    }
    const pUid = document.getElementById("pUid");
    if (pUid) pUid.textContent = uid;
    return uid;
  }

  function renderIncoming(list) {
    const box = document.getElementById("incomingReqList");
    if (!box) return;
    box.innerHTML = "";

    if (!list.length) {
      box.innerHTML = `<div class="bubble">No requests</div>`;
      return;
    }

    list.forEach((r) => {
      const row = document.createElement("div");
      row.className = "bubble";
      row.style.maxWidth = "100%";
      row.innerHTML = `
        <div style="display:flex; justify-content:space-between; gap:10px; align-items:center;">
          <div>
            <div style="font-weight:1000;">${r.fromUid}</div>
            <div style="opacity:.7; font-size:12px;">Friend request</div>
          </div>
          <button class="btn primary" style="padding:10px 12px; border-radius:14px;">
            Accept
          </button>
        </div>
      `;

      row.querySelector("button").onclick = async () => {
        const myUid = getMyUid();
        const { db, ref, set, update } = window;

        // add each other as friends
        await set(ref(db, `friends/${myUid}/${r.fromUid}`), {
          uid: r.fromUid,
          addedAt: Date.now()
        });

        await set(ref(db, `friends/${r.fromUid}/${myUid}`), {
          uid: myUid,
          addedAt: Date.now()
        });

        // remove request
        await update(ref(db, `friendRequests/${myUid}/${r.fromUid}`), null);

        showToast("✅ Friend added!");
      };

      box.appendChild(row);
    });
  }

  function renderFriends(friendsArr) {
    const box = document.getElementById("friendsList");
    if (!box) return;
    box.innerHTML = "";

    if (!friendsArr.length) {
      box.innerHTML = `<div class="bubble">No friends yet</div>`;
      return;
    }

    friendsArr.forEach((f) => {
      const row = document.createElement("div");
      row.className = "bubble";
      row.style.maxWidth = "100%";
      row.innerHTML = `
        <div style="display:flex; justify-content:space-between; gap:10px; align-items:center;">
          <div>
            <div style="font-weight:1000;">${f.uid}</div>
            <div style="opacity:.7; font-size:12px;">Friend</div>
          </div>
          <button class="btn ghost" style="padding:10px 12px; border-radius:14px;">
            Unfriend
          </button>
        </div>
      `;

      row.querySelector("button").onclick = async () => {
        const myUid = getMyUid();
        const { db, ref, update } = window;
        await update(ref(db, `friends/${myUid}/${f.uid}`), null);
        showToast("🗑️ Unfriended");
      };

      box.appendChild(row);
    });
  }

  waitForFirebase(() => {
    ensureFriendsPanel();

    const myUid = getMyUid();
    const { db, ref, set, get, onValue } = window;

    // send request
    document.getElementById("sendFriendReqBtn").onclick = async () => {
      const targetUid = document.getElementById("friendUidInput").value.trim();
      if (!targetUid || !targetUid.startsWith("UID-")) return showToast("❌ Enter valid UID");

      if (targetUid === myUid) return showToast("❌ You can't add yourself");

      // create request in receiver inbox
      await set(ref(db, `friendRequests/${targetUid}/${myUid}`), {
        fromUid: myUid,
        at: Date.now()
      });

      showToast("📩 Request sent!");
      document.getElementById("friendUidInput").value = "";
    };

    // listen incoming requests
    onValue(ref(db, `friendRequests/${myUid}`), (snap) => {
      const data = snap.val() || {};
      const arr = Object.keys(data).map((k) => data[k]);
      console.log("📩 Incoming requests:", arr);
      renderIncoming(arr);
    });

    // listen friends list
    onValue(ref(db, `friends/${myUid}`), (snap) => {
      const data = snap.val() || {};
      const arr = Object.keys(data).map((k) => data[k]);
      renderFriends(arr);
    });

    console.log("✅ Friends UI Patch active");
  });
})();
// ===============================
// ✅ FORCE FRIEND LIST SHOW (PATCH)
// Paste at END of app.js
// ===============================
(function forceFriendList() {
  function waitFirebase(cb) {
    let t = setInterval(() => {
      if (window.db && window.ref && window.onValue) {
        clearInterval(t);
        cb();
      }
    }, 200);
  }

  function getMyUid() {
    return document.getElementById("pUid")?.textContent?.trim() || localStorage.getItem("ath_uid");
  }

  function ensureUI() {
    const profileView = document.getElementById("viewProfile");
    if (!profileView) return;

    if (document.getElementById("friendsList")) return;

    const wrap = document.createElement("div");
    wrap.className = "panel";
    wrap.style.marginTop = "14px";
    wrap.innerHTML = `
      <div class="panelHead">
        <div>
          <div class="panelTitle">🤝 Friends List</div>
          <div class="panelSub">Auto sync from Firebase</div>
        </div>
      </div>
      <div id="friendsList" style="display:grid; gap:10px;"></div>
    `;
    profileView.appendChild(wrap);
  }

  function renderFriends(data) {
    const box = document.getElementById("friendsList");
    if (!box) return;
    box.innerHTML = "";

    const keys = Object.keys(data || {});
    if (!keys.length) {
      box.innerHTML = `<div class="bubble">No friends yet</div>`;
      return;
    }

    keys.forEach((k) => {
      const f = data[k];
      const div = document.createElement("div");
      div.className = "bubble";
      div.style.maxWidth = "100%";
      div.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
          <div>
            <div style="font-weight:1000;">${f.uid || k}</div>
            <div style="opacity:.7; font-size:12px;">Friend Added</div>
          </div>
          <button class="btn ghost" style="padding:10px 12px; border-radius:14px;">Unfriend</button>
        </div>
      `;

      div.querySelector("button").onclick = async () => {
        const myUid = getMyUid();
        await window.update(window.ref(window.db, `friends/${myUid}/${f.uid || k}`), null);
        alert("Unfriended ✅");
      };

      box.appendChild(div);
    });
  }

  waitFirebase(() => {
    ensureUI();

    const myUid = getMyUid();
    if (!myUid) return console.log("❌ UID missing for friends list");

    window.onValue(window.ref(window.db, `friends/${myUid}`), (snap) => {
      const data = snap.val() || {};
      console.log("👀 Friends data:", data);
      renderFriends(data);
    });

    console.log("✅ Force Friend List patch active");
  });
})();

/* =========================================================
   🔥 ATHARVVERSE FRIENDS + CHAT FINAL FIX (NO GAME TOUCH)
   Paste this at END of app.js
========================================================= */
(() => {
  console.log("🛠️ Friend System Final Fix loading...");

  // ---------- Helpers ----------
  const $ = (id) => document.getElementById(id);

  function showToast(msg = "Done") {
    const t = document.createElement("div");
    t.className = "toast";
    t.innerText = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }

  function ensureUID() {
    let uid = localStorage.getItem("ath_uid");
    if (!uid) {
      uid = "UID-" + Math.random().toString(16).slice(2, 10).toUpperCase();
      localStorage.setItem("ath_uid", uid);
    }
    const pUid = $("pUid");
    if (pUid) pUid.innerText = uid;
    return uid;
  }

  function ensureNameEmail() {
    if (!localStorage.getItem("ath_name")) localStorage.setItem("ath_name", "Atharva");
    if (!localStorage.getItem("ath_email")) localStorage.setItem("ath_email", "guest@atharvverse.com");
  }

  function firebaseReady() {
    return (
      window.db &&
      window.ref &&
      window.set &&
      window.get &&
      window.update &&
      window.onValue &&
      window.push
    );
  }

  async function waitFirebase(ms = 5000) {
    const start = Date.now();
    while (!firebaseReady()) {
      if (Date.now() - start > ms) return false;
      await new Promise((r) => setTimeout(r, 120));
    }
    return true;
  }

  // ---------- UI Create (if missing) ----------
  function ensureFriendsUI() {
    const panel = $("viewProfile") || $("viewChat") || document.body;

    // If you already have these IDs, it will NOT duplicate
    if (!$("friendsPanel")) {
      const wrap = document.createElement("div");
      wrap.id = "friendsPanel";
      wrap.className = "miniCard";
      wrap.style.marginTop = "14px";
      wrap.innerHTML = `
        <div class="miniTitle">👥 Friends</div>
        <div class="miniText" style="margin-bottom:10px;">
          Add friends by UID and chat instantly.
        </div>

        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <input id="friendUidInput" class="input" placeholder="Enter Friend UID (ex: UID-A13C687D)" />
          <button id="sendFriendReqBtn" class="btn primary">Send Request</button>
        </div>

        <div style="margin-top:12px; display:flex; gap:10px; flex-wrap:wrap;">
          <button id="refreshFriendsBtn" class="btn ghost">Refresh</button>
          <button id="copyMyUidBtn" class="btn ghost">Copy My UID</button>
        </div>

        <div style="margin-top:14px;">
          <div class="miniTitle" style="font-size:16px;">📩 Requests</div>
          <div id="requestsList" style="margin-top:8px; display:grid; gap:10px;"></div>
        </div>

        <div style="margin-top:14px;">
          <div class="miniTitle" style="font-size:16px;">✅ Friend List</div>
          <div id="friendsList" style="margin-top:8px; display:grid; gap:10px;"></div>
        </div>

        <div style="margin-top:14px;">
          <div class="miniTitle" style="font-size:16px;">💬 Chat</div>
          <div id="friendChatBox" class="chatMessages" style="height:42vh;"></div>
          <div class="chatRow">
            <input id="friendChatInput" class="input" placeholder="Type message..." />
            <button id="friendSendBtn" class="btn primary">Send</button>
          </div>
          <div id="typingLine" class="miniText" style="margin-top:8px; opacity:.7;"></div>
        </div>
      `;
      panel.appendChild(wrap);
    }
  }

  // ---------- Firebase Paths ----------
  const PATHS = {
    users: (uid) => `users/${uid}`,
    requestsIn: (myUid) => `friendRequests/${myUid}`,
    requestOne: (toUid, fromUid) => `friendRequests/${toUid}/${fromUid}`,
    friends: (uid) => `friends/${uid}`,
    friendsOne: (uid, friendUid) => `friends/${uid}/${friendUid}`,
    chat: (a, b) => `chats/${[a, b].sort().join("_")}`,
    typing: (a, b) => `typing/${[a, b].sort().join("_")}`,
  };

  // ---------- State ----------
  let myUid = null;
  let activeFriendUid = null;

  // ---------- Main ----------
  (async function init() {
    ensureNameEmail();
    myUid = ensureUID();
    ensureFriendsUI();

    const ok = await waitFirebase(6000);
    if (!ok) {
      console.error("❌ Firebase not ready. Fix index.html firebase script first.");
      showToast("❌ Firebase not ready");
      return;
    }

    console.log("✅ Firebase READY for Final Friends Fix");

    // Register user
    const name = localStorage.getItem("ath_name") || "Atharva";
    const email = localStorage.getItem("ath_email") || "guest@atharvverse.com";

    await window.set(window.ref(window.db, PATHS.users(myUid)), {
      uid: myUid,
      name,
      email,
      online: true,
      lastSeen: Date.now(),
    });

    // Buttons
    const sendBtn = $("sendFriendReqBtn");
    const uidInput = $("friendUidInput");
    const copyBtn = $("copyMyUidBtn");
    const refreshBtn = $("refreshFriendsBtn");

    if (copyBtn) {
      copyBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(myUid);
          showToast("📋 UID copied!");
        } catch {
          showToast("❌ Copy failed");
        }
      };
    }

    if (sendBtn) {
      sendBtn.onclick = async () => {
        const toUid = (uidInput?.value || "").trim().toUpperCase();
        if (!toUid || !toUid.startsWith("UID-")) return showToast("❌ Enter valid UID");
        if (toUid === myUid) return showToast("😅 You can’t add yourself");

        // check user exists
        const snap = await window.get(window.ref(window.db, PATHS.users(toUid)));
        if (!snap.exists()) return showToast("❌ UID not found");

        // send request
        await window.set(window.ref(window.db, PATHS.requestOne(toUid, myUid)), {
          from: myUid,
          to: toUid,
          status: "pending",
          time: Date.now(),
        });

        showToast("✅ Request Sent!");
        uidInput.value = "";
      };
    }

    if (refreshBtn) {
      refreshBtn.onclick = () => {
        renderFriends();
        renderRequests();
        showToast("🔄 Refreshed");
      };
    }

    // Live listeners
    window.onValue(window.ref(window.db, PATHS.requestsIn(myUid)), (snap) => {
      const data = snap.val() || {};
      const arr = Object.values(data);
      console.log("📩 Incoming requests:", arr);
      renderRequests(data);
    });

    window.onValue(window.ref(window.db, PATHS.friends(myUid)), (snap) => {
      const data = snap.val() || {};
      console.log("👥 Friends list update:", data);
      renderFriends(data);
    });

    // initial render
    renderRequests();
    renderFriends();

    // Online/offline
    window.addEventListener("beforeunload", async () => {
      try {
        await window.update(window.ref(window.db, PATHS.users(myUid)), {
          online: false,
          lastSeen: Date.now(),
        });
      } catch {}
    });
  })();

  // ---------- Render Requests ----------
  async function renderRequests(forcedData) {
    const list = $("requestsList");
    if (!list) return;

    let data = forcedData;
    if (!data) {
      const snap = await window.get(window.ref(window.db, PATHS.requestsIn(myUid)));
      data = snap.val() || {};
    }

    const reqs = Object.values(data || {}).filter((r) => r && r.status === "pending");

    if (reqs.length === 0) {
      list.innerHTML = `<div class="miniText">No requests.</div>`;
      return;
    }

    list.innerHTML = "";

    reqs.forEach((r) => {
      const card = document.createElement("div");
      card.className = "miniCard";
      card.innerHTML = `
        <div class="miniTitle" style="font-size:15px;">Request from: ${r.from}</div>
        <div class="miniText">Wants to be your friend</div>
        <div style="display:flex; gap:10px; margin-top:10px; flex-wrap:wrap;">
          <button class="btn primary acceptBtn">Accept</button>
          <button class="btn danger rejectBtn">Reject</button>
        </div>
      `;

      card.querySelector(".acceptBtn").onclick = async () => {
        const fromUid = r.from;

        // add each other as friends
        await window.set(window.ref(window.db, PATHS.friendsOne(myUid, fromUid)), {
          uid: fromUid,
          addedAt: Date.now(),
        });
        await window.set(window.ref(window.db, PATHS.friendsOne(fromUid, myUid)), {
          uid: myUid,
          addedAt: Date.now(),
        });

        // delete request properly
        await window.set(window.ref(window.db, PATHS.requestOne(myUid, fromUid)), null);

        showToast("✅ Friend added!");
      };

      card.querySelector(".rejectBtn").onclick = async () => {
        const fromUid = r.from;
        await window.set(window.ref(window.db, PATHS.requestOne(myUid, fromUid)), null);
        showToast("❌ Rejected");
      };

      list.appendChild(card);
    });
  }

  // ---------- Render Friends ----------
  async function renderFriends(forcedData) {
    const list = $("friendsList");
    if (!list) return;

    let data = forcedData;
    if (!data) {
      const snap = await window.get(window.ref(window.db, PATHS.friends(myUid)));
      data = snap.val() || {};
    }

    const friends = Object.keys(data || {});

    if (friends.length === 0) {
      list.innerHTML = `<div class="miniText">No friends yet.</div>`;
      return;
    }

    list.innerHTML = "";

    friends.forEach((fuid) => {
      const row = document.createElement("div");
      row.className = "miniCard";
      row.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
          <div>
            <div class="miniTitle" style="font-size:15px;">${fuid}</div>
            <div class="miniText" style="opacity:.75;">Tap to chat</div>
          </div>
          <button class="btn ghost openBtn">Chat</button>
        </div>
      `;

      row.querySelector(".openBtn").onclick = () => {
        openChatWith(fuid);
      };

      row.onclick = () => openChatWith(fuid);

      list.appendChild(row);
    });
  }

  // ---------- Chat ----------
  async function openChatWith(friendUid) {
    activeFriendUid = friendUid;
    showToast("💬 Chat opened");

    const box = $("friendChatBox");
    if (!box) return;

    box.innerHTML = `<div class="miniText">Loading chat...</div>`;

    const chatId = PATHS.chat(myUid, friendUid);
    const typingId = PATHS.typing(myUid, friendUid);

    // Listen messages
    window.onValue(window.ref(window.db, chatId), (snap) => {
      const data = snap.val() || {};
      const msgs = Object.values(data).sort((a, b) => (a.time || 0) - (b.time || 0));

      box.innerHTML = "";
      msgs.forEach((m) => {
        const b = document.createElement("div");
        b.className = "bubble " + (m.from === myUid ? "me" : "");
        b.innerText = m.text || "";
        box.appendChild(b);
      });

      box.scrollTop = box.scrollHeight;
    });

    // Typing indicator
    window.onValue(window.ref(window.db, typingId), (snap) => {
      const t = snap.val() || {};
      const line = $("typingLine");
      if (!line) return;
      if (t[friendUid]) line.innerText = "✍️ typing...";
      else line.innerText = "";
    });

    // Send message
    const input = $("friendChatInput");
    const send = $("friendSendBtn");

    const doSend = async () => {
      const text = (input?.value || "").trim();
      if (!text) return;
      if (!activeFriendUid) return showToast("❌ Select friend");

      const chatRef = window.push(window.ref(window.db, chatId));
      await window.set(chatRef, {
        from: myUid,
        to: activeFriendUid,
        text,
        time: Date.now(),
        delivered: true,
      });

      input.value = "";

      // stop typing
      await window.update(window.ref(window.db, typingId), { [myUid]: false });
    };

    if (send) send.onclick = doSend;

    if (input) {
      input.onkeydown = (e) => {
        if (e.key === "Enter") doSend();
      };
      input.oninput = async () => {
        await window.update(window.ref(window.db, typingId), { [myUid]: true });
        setTimeout(async () => {
          await window.update(window.ref(window.db, typingId), { [myUid]: false });
        }, 1200);
      };
    }
  }
})();




