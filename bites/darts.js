'use strict';
const sectors = [20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];
const board = $('#target');
const assignments = Object.fromEntries(Object.keys(boardCollections).map(region =>
 [region, bites.filter(recipe => recipe.region === region)]
));
const ringRadius = {single:132, double:164, triple:101, bull:0};
let manualRing = 'single';
let manualNumber = 20;
const regionPicker = $('.region-picker');
function showRing(ring) {
 manualRing = ring;
 for (const button of regionPicker.querySelectorAll('[data-ring]')) {
  button.setAttribute('aria-pressed', String(button.dataset.ring === ring));
 }
 $('#sector').disabled = ring === 'bull';
}
let throwing = false;

function xy(angle, radius) {
 const radians = angle * Math.PI / 180;
 return [Math.sin(radians)*radius, -Math.cos(radians)*radius];
}
function wedge(angle, inner, outer) {
 const a=angle-9, b=angle+9;
 return 'M'+xy(a,outer)+' A'+outer+' '+outer+' 0 0 1 '+xy(b,outer)+' L'+xy(b,inner)+' A'+inner+' '+inner+' 0 0 0 '+xy(a,inner)+'Z';
}
function drawBoard() {
 const parts=[`<defs><radialGradient id="rim"><stop offset=".75" stop-color="#1d1b19"/><stop offset=".94" stop-color="#323331"/><stop offset=".97" stop-color="#826c55"/><stop offset=".98" stop-color="#211b17"/><stop offset="1" stop-color="#ac8058"/></radialGradient>
 <linearGradient id="brass"><stop stop-color="#713820"/><stop offset=".4" stop-color="#f5d599"/><stop offset=".65" stop-color="#ac7343"/><stop offset="1" stop-color="#6c3924"/></linearGradient>
 <pattern id="sisal" width="7" height="9" patternUnits="userSpaceOnUse"><path d="M1 1l1 2m3 2l-1 3M0 7l1 1" stroke="#473520" stroke-opacity=".28" stroke-width=".75"/></pattern></defs><circle r="209" fill="url(#rim)"/>`];
 sectors.forEach((number,i)=>{
  const angle=i*18, base=i%2?'#e4cfaa':'#343230', band=i%2?'#426453':'#984638';
  for(const [inner,outer,fill,mult] of [[8,96,base,1],[96,106,band,3],[106,159,base,1],[159,169,band,2]]) {
   parts.push(`<path data-n="${number}" data-m="${mult}" d="${wedge(angle,inner,outer)}" fill="${fill}" stroke="#b5a78d" stroke-width=".95"/>`);
  }
  const [x,y]=xy(angle,186);
  parts.push(`<text data-n="${number}" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" fill="#efdfc7" font-family="Georgia" font-size="18">${number}</text>`);
 });
 parts.push('<circle r="169" fill="url(#sisal)" pointer-events="none"/><circle data-bull="25" r="16" fill="#456a53" stroke="#c2b79b"/><circle data-bull="50" r="7" fill="#a0483c" stroke="#d0bfa4"/>');
 parts.push(`<g id="landing" pointer-events="none" visibility="hidden"><g id="dart"><path d="M0 0L18 -17" stroke="#dad9ce" stroke-width="2"/><path d="M12 -13l3 3 23 -20 -5 -6Z" fill="url(#brass)" stroke="#533c30"/><path d="M18 -15l-3 -3m8 -1l-3 -3m8 -1l-3 -3" stroke="#654b36"/><path d="M35 -32l14 -14" stroke="#e0ceb2" stroke-width="3"/><path d="M43 -39l1 -16 18 -7 -5 17Z" fill="#984b3a" stroke="#502d2b"/><path d="M43 -39l15 -3 8 -13 -13 5Z" fill="#cea266" stroke="#694833"/></g></g>`);
 board.innerHTML=parts.join('');
}
function sketch() {return '<span class="fallback-mark" aria-hidden="true">◎</span>';}
function suggest(recipe,heading) {
 $('#board-pick').innerHTML='<p class="eyebrow">'+escapeText(heading)+'</p><button type="button" class="kitchen-card game-result">'+art(recipe,true)+'<h3>'+escapeText(recipe.name)+'</h3><span class="result-hint">Find it in the menu ↓</span></button>';
 loadArt($('#board-pick'));
 $('#board-pick button').onclick=()=>revealRecipe(recipe.id);
}
function announce(number,mult,bull) {
 const region = bull ? 'bull' : ['','single','double','triple'][mult];
 const recipe = bull ? assignments.bull[0] : assignments[region][number-1];
 if (!bull) manualNumber = number;
 $('#sector').value = String(manualNumber);
 showRing(region);
 const label=bull?'Bullseye Special · '+bull+' points':['','Single','Double','Triple'][mult]+' '+number+' · '+number*mult+' points';
 $('#score').textContent=label+' · '+recipe.name;
 suggest(recipe,label);
}
function throwFrames(x, y, tilt) {
  const frames = [];
  const impact = .54;
  const arcHeight = Math.min(42, (242 - y) * .18);
  // Perspective shortens the throw as the dart travels away from the player.
  for (let i = 0; i <= 36; i++) {
    const t = i / 36;
    const distance = (1 - t) / (1 + .85 * t);
    const dx = (96 - x) * distance;
    const dy = (242 - y) * distance - 4 * t * (1 - t) * arcHeight;
    const rotation = tilt + (72 - tilt) * distance;
    frames.push({
      offset: t * impact,
      transform: `translate(${dx}px,${dy}px) rotate(${rotation}deg) scale(${1 + 1.55 * distance})`,
      filter: `drop-shadow(2px ${3 + 38 * distance}px ${1.5 + 8 * distance}px #140d0d80)`
    });
  }
  // The point stays embedded at the local origin while the shaft flexes and settles.
  for (let i = 1; i <= 42; i++) {
    const t = i / 42;
    const wobble = Math.sin(6 * Math.PI * t) * Math.exp(-4 * t) * (1 - t);
    frames.push({
      offset: impact + t * (1 - impact),
      transform: `translate(0px,0px) rotate(${tilt + 13 * wobble}deg) scale(${1 - .055 * wobble})`,
      filter: 'drop-shadow(2px 3px 1.5px #140d0d80)'
    });
  }
  return frames;
}

function landing(angle,radius,animate) {
 if(throwing)return;
 const [x,y]=xy(angle,radius);
 const index=Math.floor(((angle+9)%360)/18);
 const bull=radius<=7?50:radius<=16?25:0;
 const mult=radius>=159?2:radius>=96&&radius<=106?3:1;
 const dart = $('#dart');
 // Keep the flights inside the cabinet even on the outer double ring.
 const tilt = x > 132 ? -36 : y < -132 ? 36 : 0;
 dart.style.transform = `rotate(${tilt}deg)`;
 $('#landing').setAttribute('transform','translate('+x+' '+y+')');
 $('#landing').setAttribute('visibility','visible');
 function finish(){throwing=false;regionPicker.disabled=false;$('#throw').disabled=$('#shuffle').disabled=$('#sector').disabled=false;announce(sectors[index],mult,bull);}
 if(!animate||motion.matches){finish();return;}
 throwing=true;regionPicker.disabled=true;$('#throw').disabled=$('#shuffle').disabled=$('#sector').disabled=true;
 const flight = dart.animate(throwFrames(x,y,tilt), 1200);
 const settle = () => { if (motion.matches) flight.finish(); };
 motion.addEventListener('change', settle);
 function complete() {
   motion.removeEventListener('change', settle);
   finish();
 }
 flight.finished.then(complete, complete);
}
function shuffleBoard() {
 if(throwing)return;
 for (const ring of ['single','double','triple']) {
  const recipes = assignments[ring];
  for(let i=recipes.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [recipes[i],recipes[j]]=[recipes[j],recipes[i]];
  }
 }
 $('#landing').setAttribute('visibility','hidden');
 $('#sector').value=String(manualNumber);$('#score').textContent='Fresh board. Each number has a new draw.';
 $('#board-pick').innerHTML='<p class="eyebrow">THE HOUSE SUGGESTS</p><p class="waiting">Your next bite awaits the first dart.</p>';
}
drawBoard();
$('#sector').innerHTML=assignments.single.map((_,i)=>'<option>'+(i+1)+'</option>').join('');
$('#sector').value=String(manualNumber);
$('#sector').onchange=e=>landing(18*sectors.indexOf(Number(e.target.value)),ringRadius[manualRing],false);
regionPicker.onclick=e=>{
 const button=e.target.closest('[data-ring]');
 if(button)landing(18*sectors.indexOf(manualNumber),ringRadius[button.dataset.ring],false);
};
board.onclick=e=>{
 if(throwing)return;
 const area=e.target.closest('[data-n],[data-bull]');if(!area)return;
 if(area.dataset.bull){landing(0,area.dataset.bull==='50'?0:12,false);return;}
 const number=+area.dataset.n, mult=+area.dataset.m;
 const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(board.getScreenCTM().inverse());
 const r=Math.hypot(pt.x,pt.y);
 if(mult&&r>16&&r<169){landing((Math.atan2(pt.x,-pt.y)*180/Math.PI+360)%360,r,false);return;}
 landing(sectors.indexOf(number)*18, mult===2?164:mult===3?101:132,false);
};
// Choose the discovery tier first, then a point strictly inside its painted band.
$('#throw').onclick=()=>{
 const draw=Math.random();
 let range;
 if(draw<.08) range=[0,15.8];
 else if(draw<.34) range=[96.5,105.5];
 else if(draw<.6) range=[159.5,168.5];
 else range=Math.random()<.5?[17,95]:[107,158];
 landing(Math.random()*360,range[0]+Math.random()*(range[1]-range[0]),true);
};
$('#shuffle').onclick=shuffleBoard;
renderMenu();

