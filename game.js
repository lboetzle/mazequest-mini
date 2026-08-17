/* MazeQuest Mini — niveau 1
 * Grille 15x11. Légende de la carte :
 *   # mur   . sol   S départ   E sortie   K clé   D porte verrouillée
 *   P plaque de pression   G grille (s'ouvre avec la plaque)   T piège   * gemme
 */
const LEVEL = [
  '###############',
  '#S..........*.#',
  '#.####.#####.##',
  '#..K.#.#..T..*#',
  '###..#.#.###..#',
  '#*..........*.#',
  '######D########',
  '#P........T...#',
  '#.######.######',
  '#*..T...G.*..E#',
  '###############'
];

const TILE = 40;                       // taille d'une case en pixels du canvas
const COLS = LEVEL[0].length;
const ROWS = LEVEL.length;

const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');
canvas.width = COLS * TILE;
canvas.height = ROWS * TILE;

const el = id => document.getElementById(id);
const menu = el('menu'), gameEl = el('game'), winEl = el('win');

let state = null;

/** Construit l'état de départ à partir de la carte : positions, objets, drapeaux. */
function newState() {
  const grid = LEVEL.map(row => row.split(''));
  let start = { x: 1, y: 1 }, exit = null;
  const gems = new Set(), traps = new Set();
  let key = null, door = null, plate = null, gate = null;

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const c = grid[y][x];
      const id = `${x},${y}`;
      if (c === 'S') start = { x, y };
      else if (c === 'E') exit = { x, y };
      else if (c === '*') gems.add(id);
      else if (c === 'T') traps.add(id);
      else if (c === 'K') key = { x, y };
      else if (c === 'D') door = { x, y };
      else if (c === 'P') plate = { x, y };
      else if (c === 'G') gate = { x, y };
    }
  }
  return {
    grid, player: { ...start }, start, exit,
    gems, traps, key, door, plate, gate,
    hasKey: false, doorOpen: false, gateOpen: false,
    lives: 3, moves: 0, collected: 0, totalGems: gems.size, over: false
  };
}

/** Une case est franchissable si ce n'est ni un mur, ni une porte/grille encore fermée. */
function walkable(x, y) {
  if (x < 0 || y < 0 || x >= COLS || y >= ROWS) return false;
  const c = state.grid[y][x];
  if (c === '#') return false;
  if (c === 'D' && !state.doorOpen) return false;
  if (c === 'G' && !state.gateOpen) return false;
  return true;
}

/** Déplace le joueur d'une case et applique les effets de la case atteinte. */
function move(dx, dy) {
  if (!state || state.over) return;
  const nx = state.player.x + dx, ny = state.player.y + dy;

  if (!walkable(nx, ny)) {
    const c = (nx >= 0 && ny >= 0 && nx < COLS && ny < ROWS) ? state.grid[ny][nx] : '#';
    if (c === 'D') say('La porte est verrouillée. Il te faut la clé.');
    else if (c === 'G') say('La grille est baissée. Trouve la plaque de pression.');
    return;
  }

  state.player = { x: nx, y: ny };
  state.moves++;
  applyTile(nx, ny);
  draw();
  updateHud();
}

/** Effets déclenchés en entrant sur une case : gemme, clé, plaque, piège, sortie. */
function applyTile(x, y) {
  const id = `${x},${y}`;

  if (state.gems.has(id)) {
    state.gems.delete(id);
    state.collected++;
    say(`Gemme ramassée (${state.collected}/${state.totalGems}).`);
  }
  if (state.key && state.key.x === x && state.key.y === y && !state.hasKey) {
    state.hasKey = true;
    state.doorOpen = true;
    state.key = null;
    say('Clé récupérée : la porte est ouverte.');
  }
  if (state.plate && state.plate.x === x && state.plate.y === y && !state.gateOpen) {
    openGate();
  }
  if (state.traps.has(id)) {
    state.traps.delete(id);
    state.lives--;
    if (state.lives <= 0) {
      say('Plus de vies. Le niveau redémarre.');
      setTimeout(restart, 900);
      return;
    }
    state.player = { ...state.start };
    say(`Piège ! Il te reste ${state.lives} vie(s). Retour au départ.`);
  }
  if (state.exit && state.exit.x === x && state.exit.y === y) finish();
}

/** Ouvre la grille (plaque de pression, ou clic direct sur la plaque). */
function openGate() {
  if (!state || state.gateOpen) return;
  state.gateOpen = true;
  say('Clic. La grille se rétracte près de la sortie.');
  draw();
}

function say(text) { el('msg').textContent = text; }

function updateHud() {
  el('hud-gems').textContent = state.collected;
  el('hud-key').textContent = state.hasKey ? 'oui' : 'non';
  el('hud-lives').textContent = state.lives;
  el('hud-moves').textContent = state.moves;
}

/** Rendu complet de la grille et des objets. */
function draw() {
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const c = state.grid[y][x], px = x * TILE, py = y * TILE, id = `${x},${y}`;

      if (c === '#') { ctx.fillStyle = '#334155'; ctx.fillRect(px, py, TILE, TILE); continue; }

      ctx.fillStyle = '#243047';
      ctx.fillRect(px + 1, py + 1, TILE - 2, TILE - 2);

      if (c === 'E') { ctx.fillStyle = '#34d399'; ctx.fillRect(px + 6, py + 6, TILE - 12, TILE - 12); }
      if (c === 'D') { ctx.fillStyle = state.doorOpen ? '#3f6f56' : '#b45309'; ctx.fillRect(px + 3, py + 3, TILE - 6, TILE - 6); }
      if (c === 'G') { ctx.fillStyle = state.gateOpen ? '#3f6f56' : '#64748b';
        if (state.gateOpen) ctx.fillRect(px + 16, py + 16, 8, 8);
        else for (let i = 4; i < TILE - 4; i += 8) ctx.fillRect(px + i, py + 4, 3, TILE - 8);
      }
      if (c === 'P') { ctx.fillStyle = state.gateOpen ? '#34d399' : '#f59e0b';
        ctx.beginPath(); ctx.arc(px + TILE / 2, py + TILE / 2, 9, 0, Math.PI * 2); ctx.fill(); }
      if (state.gems.has(id)) { ctx.fillStyle = '#7dd3fc';
        ctx.beginPath(); ctx.moveTo(px + TILE / 2, py + 10); ctx.lineTo(px + TILE - 10, py + TILE / 2);
        ctx.lineTo(px + TILE / 2, py + TILE - 10); ctx.lineTo(px + 10, py + TILE / 2); ctx.closePath(); ctx.fill(); }
      if (state.traps.has(id)) { ctx.fillStyle = '#fb7185';
        ctx.beginPath(); ctx.moveTo(px + 10, py + TILE - 10); ctx.lineTo(px + TILE / 2, py + 10);
        ctx.lineTo(px + TILE - 10, py + TILE - 10); ctx.closePath(); ctx.fill(); }
      if (state.key && state.key.x === x && state.key.y === y) { ctx.fillStyle = '#fde68a';
        ctx.beginPath(); ctx.arc(px + 15, py + TILE / 2, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(px + 19, py + TILE / 2 - 2, 12, 4); }
    }
  }

  // Personnage
  const cx = state.player.x * TILE + TILE / 2, cy = state.player.y * TILE + TILE / 2;
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath(); ctx.arc(cx, cy, TILE / 2 - 8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3; ctx.stroke();
}

/** Fin de niveau : score, meilleur score persistant, écran de victoire. */
function finish() {
  state.over = true;
  const score = state.collected * 100 - state.moves;
  const best = Number(localStorage.getItem('mazequest-best') || 0);
  if (score > best) localStorage.setItem('mazequest-best', String(score));
  el('win-summary').textContent =
    `${state.collected}/${state.totalGems} gemmes · ${state.moves} coups · ${state.lives} vie(s) restante(s) · score ${score}`;
  gameEl.hidden = true;
  winEl.hidden = false;
}

function restart() {
  state = newState();
  say('Nouveau départ.');
  updateHud();
  draw();
}

function startGame() {
  menu.hidden = true; winEl.hidden = true; gameEl.hidden = false;
  restart();
}

/* --- Contrôles --- */
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

document.addEventListener('keydown', e => {
  if (gameEl.hidden) return;
  const k = e.key.toLowerCase();
  const map = { arrowup: 'up', arrowdown: 'down', arrowleft: 'left', arrowright: 'right',
                w: 'up', z: 'up', s: 'down', a: 'left', q: 'left', d: 'right' };
  const dir = map[k];
  if (!dir) return;
  e.preventDefault();
  move(...DIRS[dir]);
});

document.querySelectorAll('.pad button').forEach(b =>
  b.addEventListener('click', () => move(...DIRS[b.dataset.dir])));

// Clic direct sur la plaque de pression : deuxième façon de résoudre l'énigme.
canvas.addEventListener('click', e => {
  if (!state || state.over) return;
  const r = canvas.getBoundingClientRect();
  const x = Math.floor((e.clientX - r.left) / r.width * COLS);
  const y = Math.floor((e.clientY - r.top) / r.height * ROWS);
  if (state.plate && state.plate.x === x && state.plate.y === y) openGate();
});

el('btn-play').addEventListener('click', startGame);
el('btn-again').addEventListener('click', startGame);
el('btn-restart').addEventListener('click', restart);
el('btn-menu').addEventListener('click', () => { winEl.hidden = true; menu.hidden = false; });
el('btn-help').addEventListener('click', () => {
  const h = el('help');
  h.hidden = !h.hidden;
  const best = localStorage.getItem('mazequest-best');
  el('best').textContent = best ? `Meilleur score : ${best}` : '';
});
