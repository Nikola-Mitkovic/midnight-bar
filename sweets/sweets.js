'use strict';
let table=[], point=0, rolling=false;
function sketch(r) {
 const colour=r.colour;
 let vessel='';
 if(r.kind==='cocoa') vessel=`<path d="M163 92 C221 76 220 151 166 151" fill="none" stroke="#987d58" stroke-width="10"/><path d="M164 96 C205 89 204 143 168 142" fill="none" stroke="#eee1c1" stroke-width="5"/><path d="M61 85 Q58 171 114 177 Q170 177 174 85Z" fill="#eadcbd" stroke="#8f7656" stroke-width="2"/><path d="M70 108 Q75 155 105 164" fill="none" stroke="#fff6dc" stroke-width="6" opacity=".7"/><ellipse cx="118" cy="85" rx="57" ry="15" fill="${colour}" stroke="#8f7656" stroke-width="2"/><path d="M81 85 Q104 65 120 83 Q139 96 151 79" fill="none" stroke="#dfc49e" stroke-width="3"/><path d="M95 57 Q82 42 98 26 M119 58 Q138 44 124 22 M145 57 Q156 41 148 32" fill="none" stroke="#a78e6d" stroke-width="2" opacity=".6"/><path d="M88 130 Q118 144 145 130" fill="none" stroke="#ae8d51"/><text x="117" y="148" text-anchor="middle" fill="#9a7845" font-family="Georgia" font-size="15">M</text>`;
 else if(r.kind==='trifle'||r.kind==='tiramisu') vessel=`<path d="M66 62 L77 156 Q120 178 163 156 L174 62Z" fill="#fff8e044" stroke="#9e8d71" stroke-width="2"/><path d="M72 87 L76 111 Q120 125 164 111 L168 87Z" fill="${colour}" opacity=".85"/><path d="M76 111 L79 130 Q121 145 161 130 L164 111 Q121 125 76 111" fill="#f5e9ce"/><path d="M79 132 L82 151 Q120 171 158 151 L161 132Z" fill="${colour}" opacity=".75"/><ellipse cx="120" cy="83" rx="48" ry="12" fill="#f0dfbd"/><path d="M76 77 Q85 60 99 65 Q108 47 124 60 Q147 50 157 66 Q172 66 166 79 Q121 98 76 77" fill="#fbefd2" stroke="#b5a080" stroke-width="1.5"/><path d="M120 168 V194 M91 198 Q120 187 149 198 Q121 206 91 198" fill="none" stroke="#9e8d71" stroke-width="3"/><path d="M82 91 L88 145" stroke="white" stroke-width="4" opacity=".55"/>`;
 else if(r.kind==='muffin') vessel=`<path d="M74 110 Q64 99 76 86 Q71 70 91 64 Q97 45 119 57 Q140 45 153 64 Q176 71 166 91 Q181 106 166 117Z" fill="${colour}" stroke="#8d6841" stroke-width="2"/><path d="M71 115 L84 167 Q122 184 158 167 L171 115Z" fill="#dcc69d" stroke="#9a7b50" stroke-width="2"/><path d="M88 120 L96 165 M109 124 L112 172 M131 124 L131 172 M151 120 L145 168" stroke="#ae8f5f" stroke-width="2"/><path d="M163 128 Q196 113 195 142 Q193 160 163 155" fill="none" stroke="#9a7b50" stroke-width="6"/><ellipse cx="121" cy="115" rx="50" ry="9" fill="none" stroke="#b19160" stroke-width="2"/>`;
 else if(r.kind==='cookie') vessel=`<g fill="${colour}" stroke="#513728" stroke-width="2"><ellipse cx="98" cy="99" rx="28" ry="44" transform="rotate(-23 98 99)"/><ellipse cx="143" cy="92" rx="29" ry="45" transform="rotate(22 143 92)"/></g><g stroke="#bb9470" fill="none" stroke-width="2"><path d="M78 77 L95 91 L85 111 M96 66 L108 82 L103 103 M132 64 L146 84 L134 108 M154 76 L147 101 L163 115"/></g><path d="M66 116 L77 181 Q121 197 164 181 L175 116Z" fill="#efe1c066" stroke="#9e8d71" stroke-width="2"/><ellipse cx="121" cy="116" rx="55" ry="12" fill="none" stroke="#9e8d71" stroke-width="2"/><path d="M81 129 L88 171" stroke="#fff8dc" stroke-width="4" opacity=".7"/>`;
 else vessel=`<path d="M163 115 Q202 103 201 136 Q197 155 166 148" fill="none" stroke="#987d58" stroke-width="7"/><path d="M66 100 Q68 167 121 172 Q173 169 174 100Z" fill="#e6d5b3" stroke="#987d58" stroke-width="2"/><ellipse cx="120" cy="98" rx="55" ry="32" fill="#c99762" stroke="#916341" stroke-width="2"/><path d="M151 98 C155 73 89 67 83 94 C77 120 143 124 143 98 C143 80 99 80 98 99 C97 114 130 112 131 99 C132 92 112 90 111 98" fill="none" stroke="#80502f" stroke-width="7"/><path d="M81 85 Q114 61 157 91 M81 105 Q107 129 148 109" fill="none" stroke="#f6e7c9" stroke-width="4"/><path d="M91 143 Q120 154 150 140" fill="none" stroke="#a98b58"/><text x="121" y="154" text-anchor="middle" fill="#967344" font-family="Georgia" font-size="14">M</text>`;
 const dots=r.kind==='muffin'?'<g fill="#4f3630" opacity=".7"><circle cx="97" cy="78" r="4"/><circle cx="135" cy="74" r="4"/><circle cx="151" cy="94" r="3"/><circle cx="112" cy="100" r="4"/></g>':r.kind==='trifle'||r.kind==='tiramisu'?`<g fill="${colour}" opacity=".8"><circle cx="104" cy="67" r="3"/><circle cx="129" cy="71" r="2"/><circle cx="143" cy="67" r="3"/><circle cx="117" cy="62" r="2"/></g>`:'';
 return `<svg class="kitchen-art" viewBox="0 0 240 220" role="img" aria-label="${escapeText(r.name)} — illustrated ${r.kind==='cocoa'?'cup':'dessert vessel'} sketch"><ellipse cx="122" cy="195" rx="65" ry="8" fill="#8d6e4520"/><ellipse cx="121" cy="115" rx="84" ry="77" fill="${colour}" opacity=".05"/>${vessel}${dots}</svg>`;
}
const initialCheckers={1:[2,'dark'],6:[5,'light'],8:[3,'light'],12:[5,'dark'],13:[5,'light'],17:[3,'dark'],19:[5,'dark'],24:[2,'light']};
let checkerState={},turn='light',turnCount=0;
function resetCheckers(){checkerState=Object.fromEntries(Object.entries(initialCheckers).map(([n,v])=>[n,[...v]]));turn='light';turnCount=0;}
// A circulating exhibition game: opposing stacks block entry; no hits or bearing off.
// Dessert selection retains its own ivory marker and original dice arithmetic.
const board = $('.board');
const activeMoves = new Set();
motion.addEventListener('change', () => {
  if (motion.matches) for (const animation of activeMoves) animation.finish();
});
async function playMove(element, frames, duration) {
  if (motion.matches || !element.animate) return;
  const animation = element.animate(frames, duration);
  activeMoves.add(animation);
  try {
    await animation.finished;
  } finally {
    activeMoves.delete(animation);
  }
}

const pointButton = n => board.querySelector(`[data-point="${n-1}"]`);
async function moveCheckers(values){

 for(const distance of values){
  const options=Object.keys(checkerState).map(Number).filter(n=>{
   const to=((n-1+(turn==='light'?-distance:distance)+24)%24)+1;
   return checkerState[n][1]===turn&&(!checkerState[to]||checkerState[to][1]===turn);
  });
  if(!options.length)continue;
  const from=options[Math.floor(Math.random()*options.length)],to=((from-1+(turn==='light'?-distance:distance)+24)%24)+1;
  const start = pointButton(from).lastElementChild.getBoundingClientRect();
  if(--checkerState[from][0]===0)delete checkerState[from];
  if(!checkerState[to])checkerState[to]=[0,turn];checkerState[to][0]++;
  renderBoard();
  const destination = pointButton(to);
  const piece = destination.lastElementChild;
  const end = piece.getBoundingClientRect();
  const dx = start.left - end.left;
  const dy = start.top - end.top;
  destination.style.zIndex = 6;
  const frames = [];
  for (let i = 0; i <= 32; i++) {
    const t = i / 32;
    const progress = t*t*(3-2*t);
    const lift = Math.sin(Math.PI*progress);
    const x = dx*(1-progress);
    const y = dy*(1-progress) - end.width*.45*lift;
    frames.push({
      transform:`translate(${x}px,${y}px) scale(${1+.12*lift})`,
      filter:`drop-shadow(0 ${8*lift}px ${5*lift}px rgba(36,18,6,${.4*lift}))`
    });
  }
  await playMove(piece, frames, 330 + Math.min(260,Math.hypot(dx,dy)*.5));
  destination.style.zIndex = '';
 }
 turnCount++;turn=turn==='light'?'dark':'light';
}
function renderBoard(){
 const makePoint=n=>{const r=table[n-1],stack=checkerState[n];return `<button class="point ${point===n-1?'selected':''}" data-point="${n-1}" aria-label="Point ${n}: ${escapeText(r.name)}${stack?`, ${stack[0]} ${stack[1]==='dark'?'ebony':'ivory'} checkers`:''}" aria-pressed="${point===n-1}" ${rolling?'disabled':''}><span class="marker" aria-hidden="true"></span><span class="point-number">${n}</span>${stack?Array.from({length:Math.min(5,stack[0])},(_,i)=>`<i class="checker ${stack[1]==='dark'?'dark':''}" style="--stack:${i}" aria-hidden="true">${i===4&&stack[0]>5?`<span class="stack-count">${stack[0]}</span>`:''}</i>`).join(''):''}</button>`;};
 $('#points-top').innerHTML=Array.from({length:12},(_,i)=>makePoint(i+13)).join('');
 $('#points-bottom').innerHTML=Array.from({length:12},(_,i)=>makePoint(12-i)).join('');
 $('#turn-status').textContent=`Turn ${turnCount+1} · ${turn==='light'?'Ivory':'Ebony'} to play`;
}
function showPick(){const r=table[point];$('#board-pick').innerHTML=`<p class="eyebrow">POINT ${String(point+1).padStart(2,'0')} · THE HOUSE SUGGESTS</p><button class="kitchen-card game-result" type="button" aria-label="Find ${escapeText(r.name)} in the dessert menu">${art(r,true)}<h3>${escapeText(r.name)}</h3><span class="result-hint">Find it in the menu ↓</span></button>`;loadArt($('#board-pick'));
 $('#board-pick button').addEventListener('click',()=>revealRecipe(r.id));
}
function newTable(){
 if(rolling)return;
 board.querySelectorAll('.throw-die').forEach(node => node.remove());
 // Fisher–Yates gives all 31 recipes a chance at any of the 24 points.
 table=[...sweetsOrder];for(let i=table.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[table[i],table[j]]=[table[j],table[i]];}table=table.slice(0,24);point=0;resetCheckers();renderBoard();showPick();
}
$('.board').addEventListener('click',e=>{const button=e.target.closest('[data-point]');if(!button||rolling)return;point=Number(button.dataset.point);renderBoard();showPick();$('.board [data-point="'+point+'"]').focus({preventScroll:true});$('#roll-status').textContent=`Point ${point+1} · ${table[point].name}. Choose the highlighted suggestion to find it in the menu.`;});
$('#new-table').addEventListener('click',()=>{newTable();$('#roll-status').textContent='A fresh table: 24 recipes drawn from the full collection.';});
async function advanceMarker(moves) {
  const marker = board.querySelector('.selected .marker');
  const origin = marker.getBoundingClientRect();
  const frames = [{transform:'translate(0,0)'}];
  marker.parentElement.style.zIndex = 5;
  for (let i = 0; i < moves; i++) {
    point = (point + 1) % 24;
    const rect = pointButton(point+1).getBoundingClientRect();
    const x = rect.left + rect.width/2 - origin.left - origin.width/2;
    const y = point < 12 ? rect.bottom - rect.height*.76 - origin.height : rect.top + rect.height*.76;
    frames.push({transform:`translate(${x}px,${y-origin.top}px)`});
  }
  await playMove(marker, frames, 220 + moves*84);
  renderBoard();
}

async function toss(value, tone) {
  const ivory = tone === 'ivory';
  const holder = document.createElement('div');
  holder.className = 'throw-die ' + tone;
  holder.setAttribute('aria-hidden','true');
  const [right,top] = [1,2,3].filter(n => n !== value && n !== 7-value);
  const faces = [value,7-value,right,7-right,top,7-top];
  holder.innerHTML = '<span class="die-shadow"></span><div class="cube">' + faces.map(n => die(n,tone)).join('') + '</div>';
  board.append(holder);
  const cube = holder.lastElementChild;
  const direction = ivory ? -1 : 1;
  const twist = direction * (7 + value);
  cube.style.transform = `rotateZ(${twist}deg)`;
  if (motion.matches) return;
  // Successive impacts shorten each flight while the cube loses angular speed.
  const impacts = [0,.46,.72,.89,1];
  const heights = [1.9,.78,.29,.08];
  const width = board.clientWidth;
  const size = holder.offsetWidth;
  const travel = [], tumble = [], shadows = [];
  let hop = 0;
  for (let i = 0; i <= 100; i++) {
    const t = i / 100;
    if (t > impacts[hop+1]) hop++;
    const u = (t - impacts[hop]) / (impacts[hop+1] - impacts[hop]);
    const height = heights[hop] * 4 * u * (1-u);
    const remaining = (1-t) ** 2;
    const x = width * (ivory ? .19 : -.17) * remaining;
    const y = size * (ivory ? 2.8 : -2.3) * remaining;
    travel.push({transform:`translate(${x}px,${y}px)`, opacity:Math.min(1,t*12)});
    tumble.push({transform:`translateY(${-height*size*.55}px) scale(${1+height*.13}) rotateZ(${twist+direction*155*remaining}deg) rotateX(${direction*650*remaining}deg) rotateY(${(ivory?470:575)*remaining}deg)`});
    shadows.push({transform:`scale(${1+height*.32})`, opacity:.54/(1+height*2)});
  }
  const duration = ivory ? 1240 : 1430;
  await Promise.all([playMove(holder,travel,duration), playMove(cube,tumble,duration), playMove(holder.firstElementChild,shadows,duration)]);
}

$('#roll').addEventListener('click', async () => {
  if (rolling) return;
  rolling = true;
  $('#roll').disabled = $('#new-table').disabled = true;
  renderBoard();
  const a = 1 + Math.floor(Math.random()*6);
  const b = 1 + Math.floor(Math.random()*6);
  const values = a === b ? [a,a,a,a] : [a,b];
  const moves = values.reduce((sum,n) => sum+n,0);
  const played = turn === 'light' ? 'Ivory' : 'Ebony';
  $('#roll-status').textContent = 'Rolling…';
  board.querySelectorAll('.throw-die').forEach(node => node.remove());
  await Promise.all([toss(a,'ivory'),toss(b,'ebony')]);
  $('#dice').setAttribute('aria-label',`Dice: ${a} and ${b}`);
  $('#dice').innerHTML = die(a,'ivory') + die(b,'ebony');
  $('#roll-status').textContent = `${a} and ${b}${a===b?' — doubles':''}. Moving ${moves} points…`;
  await advanceMarker(moves);
  await moveCheckers(values);
  rolling = false;
  $('#roll').disabled = $('#new-table').disabled = false;
  renderBoard();
  showPick();
  $('#roll-status').textContent = `${played} played. ${a} + ${b}${a===b?' · doubles, four moves':''} → Point ${point+1}: ${table[point].name}.`;
});
$('#dice').innerHTML=die(3,'ivory')+die(5,'ebony');
newTable();renderMenu();
function die(value,tone){
 const positions={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};
 return `<span class="physical-die ${tone}" data-value="${value}" aria-hidden="true">${Array.from({length:9},(_,i)=>`<i class="pip ${positions[value].includes(i+1)?'filled':''}"></i>`).join('')}</span>`;
}

