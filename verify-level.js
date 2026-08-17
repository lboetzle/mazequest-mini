/* Vérification du niveau : la clé, la plaque et la sortie sont-elles atteignables,
 * en respectant l'ordre porte (clé) puis grille (plaque) ? */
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
const ROWS = LEVEL.length, COLS = LEVEL[0].length;
const find = ch => { for (let y=0;y<ROWS;y++) for (let x=0;x<COLS;x++) if (LEVEL[y][x]===ch) return {x,y}; return null; };

function reach(from, {doorOpen=false, gateOpen=false}={}) {
  const seen = new Set([`${from.x},${from.y}`]);
  const q = [from];
  while (q.length) {
    const {x,y} = q.shift();
    for (const [dx,dy] of [[0,1],[0,-1],[1,0],[-1,0]]) {
      const nx=x+dx, ny=y+dy;
      if (nx<0||ny<0||nx>=COLS||ny>=ROWS) continue;
      const c = LEVEL[ny][nx];
      if (c==='#') continue;
      if (c==='D' && !doorOpen) continue;
      if (c==='G' && !gateOpen) continue;
      const id=`${nx},${ny}`;
      if (seen.has(id)) continue;
      seen.add(id); q.push({x:nx,y:ny});
    }
  }
  return seen;
}

const S=find('S'), K=find('K'), P=find('P'), E=find('E');
const r1 = reach(S);
const okKey = r1.has(`${K.x},${K.y}`);
const r2 = reach(S,{doorOpen:true});
const okPlate = r2.has(`${P.x},${P.y}`);
const r3 = reach(S,{doorOpen:true, gateOpen:true});
const okExit = r3.has(`${E.x},${E.y}`);

const gems=[]; for (let y=0;y<ROWS;y++) for (let x=0;x<COLS;x++) if (LEVEL[y][x]==='*') gems.push(`${x},${y}`);
const gemsReachable = gems.filter(g=>r3.has(g)).length;

console.log('clé atteignable sans porte :', okKey);
console.log('plaque atteignable porte ouverte :', okPlate);
console.log('sortie atteignable porte+grille ouvertes :', okExit);
console.log('sortie atteignable AVANT la plaque (doit être false) :', r2.has(`${E.x},${E.y}`));
console.log(`gemmes atteignables : ${gemsReachable}/${gems.length}`);
