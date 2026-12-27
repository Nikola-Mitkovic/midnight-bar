'use strict';
const canvas = $('#pool');
const view = poolTable(canvas);
const gameMode = $('.modes');
let balls, angle, savedAngle, mode, match, placing, shot, strokeStart;
let phase = 'ready', lastTime = 0, elapsed = 0, pending = 0, visible = true;
let gesture = null;

function drawTable(pull = 12) {
  const aiming = phase === 'ready' || phase === 'stroke';
  view.draw(balls,angle,$('#guide').checked && phase==='ready',aiming && !placing ? pull : null,placing);
}
function controls() {
  const locked = phase !== 'ready';
  for (const id of ['shoot','left','right','power']) $('#'+id).disabled = locked;
  $('#shoot').textContent = placing ? 'Place white' : 'Take shot ↗';
  $('#left').parentElement.hidden = placing;
}
function schedule() {
  if (!pending && visible && !document.hidden) pending = requestAnimationFrame(frame);
}
function frame(time) {
  pending=0;
  if (!visible || document.hidden) return;
  if (phase==='stroke') {
    strokeStart ??= time;
    const t=motion.matches ? 1 : Math.min(1,(time-strokeStart)/360);
    const pull = 12 + Number($('#power').value)*.72;
    drawTable(t<.68 ? 12+(pull-12)*Math.sin(t/.68*Math.PI/2) : pull*(1-((t-.68)/.32)**2));
    if (t<1) { schedule(); return; }
    shot=Pool.strike(balls,angle,Number($('#power').value));
    phase='moving';
    lastTime=time;
  }
  if (phase==='moving') {
    elapsed+=Math.min(.06,(time-lastTime)/1000);
    lastTime=time;
    while (elapsed>=Pool.step) {
      elapsed-=Pool.step;
      if (!Pool.tick(balls,shot)) {
        resolveTurn();
        break;
      }
    }
    if (phase==='moving') schedule();
  }
  drawTable();
}
function resumeTable() {
  if (document.hidden || !visible) return;
  lastTime=performance.now();
  if (phase==='stroke') strokeStart=null;
  schedule();
}
document.addEventListener('visibilitychange',resumeTable);
new IntersectionObserver(entries=>{
  visible=entries[0].isIntersecting;
  resumeTable();
}).observe(canvas);
view.portrait.addEventListener('change',()=>{view.surface();drawTable()});

function shoot() {
  if (phase!=='ready') return;
  if (placing) {
    placing=false;
    $('#notice').textContent='White placed. Aim your shot.';
    controls();drawTable();return;
  }
  phase='stroke';strokeStart=null;elapsed=0;
  controls();schedule();
}
function aim(event) {
  if (phase!=='ready') return;
  const [x,y]=view.position(event);
  const cue=balls[0];
  if (placing) {
    if (!Pool.free(balls,x,y)) return;
    cue.x=x;cue.y=y;
  } else {
    angle=Math.atan2(y-cue.y,x-cue.x);
  }
  drawTable();
}
canvas.addEventListener('pointerdown',event=>{
  if (!event.isPrimary || event.button!==0 || phase!=='ready') return;
  savedAngle=angle;
  gesture={id:event.pointerId,x:balls[0].x,y:balls[0].y};
  canvas.setPointerCapture(event.pointerId);
  if(event.pointerType==='mouse') aim(event);
});
canvas.addEventListener('pointermove',event=>{
  if(gesture?.id===event.pointerId) aim(event);
});
canvas.addEventListener('pointerup',event=>{
  if(gesture?.id!==event.pointerId)return;
  aim(event);
  gesture=null;
});
// A scroll beginning on the cloth must leave both aim and placement intact.
canvas.addEventListener('pointercancel',event=>{
  if(gesture?.id!==event.pointerId)return;
  if(phase==='ready'){
    angle=savedAngle;
    if(placing){balls[0].x=gesture.x;balls[0].y=gesture.y}
    drawTable();
  }
  gesture=null;
});
function adjust(delta) {
  if(phase!=='ready'||placing)return;
  savedAngle=angle;
  angle+=delta*Math.PI/180;
  drawTable();
}
canvas.addEventListener('keydown',event=>{
  if(phase!=='ready')return;
  const arrows={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  if(event.key==='Enter'){if(!event.repeat)shoot()}
  else if(event.key==='Escape'){angle=savedAngle;drawTable()}
  else if(arrows[event.key]){
    const [x,y]=arrows[event.key];
    if(placing){
      const step=event.shiftKey?1:10;
      const cue=balls[0];
      const nextX=cue.x+step*(view.portrait.matches?-y:x);
      const nextY=cue.y+step*(view.portrait.matches?x:y);
      if(Pool.free(balls,nextX,nextY)){cue.x=nextX;cue.y=nextY;drawTable()}
    }else adjust((x+y)*(event.shiftKey ? .1 : 1));
  }else return;
  event.preventDefault();
});
$('#left').onclick=()=>adjust(-.25);
$('#right').onclick=()=>adjust(.25);
$('#power').oninput=()=>{$('#strength').value=$('#power').value+'%'};
$('#guide').onchange=()=>drawTable();
$('#shoot').onclick=shoot;

function counter(n) {
  const style=n===8?'black':n>8?'stripe':'solid';
  return `<span class="counter ${style}" style="--paint:${ballColour(n)}"><b>${n}</b></span>`;
}
const players=['Player One','Player Two'];
function scoreboard() {
  if(mode!=='eight'){
    $('#match').innerHTML=match.down.length?'Pocketed '+match.down.map(counter).join(''):'';
    return;
  }
  $('#match').innerHTML=players.map((name,i)=>{
    const group=match.groups[i];
    const left=balls.filter(b=>!b.down && group && groupOf(b.n)===group);
    const display=group ? left.map(b=>counter(b.n)).join('') || counter(8) : 'Open table';
    return `<div class="${i===(match.winner??match.player)?'current':''}"><strong>${name} · ${group||'unassigned'}</strong>${display}</div>`;
  }).join('');
}
function discoverBalls(numbers) {
  const buttons=numbers.map(n=>{
    const pair=collection.filter(r=>r.ball===n);
    const recipe=pair[Math.floor(Math.random()*pair.length)];
    return `<button data-recipe="${recipe.id}" data-from-board="true">${counter(n)} ${escapeText(recipe.name)} ↗</button>`;
  });
  $('#board-pick').innerHTML=buttons.join('');
}
function resolveTurn() {
  phase='ready';
  const pots=shot.pots.filter(Boolean);
  const scratch=shot.pots.includes(0);
  let message='';
  if(mode==='eight'){
    const reason=scoreEight(match,shot);
    if(match.winner!==null){
      phase='over';
      message=reason+'. '+players[match.winner]+' wins.';
    }else{
      placing=Boolean(reason);
      message=(reason?reason+'. ':'')+players[match.player]+' to play.';
    }
  }else{
    match.down.push(...pots);
    const discover=mode==='lucky'||$('#discover').checked;
    discoverBalls(discover?pots:[]);
    placing=scratch;
    if(match.down.length===15){
      phase='over';placing=false;
      message='Table cleared. Rack again for another round.';
    }else if(pots.length){
      message=discover?'Choose a recipe or take another shot.':'Keep playing.';
    }else message='No numbered ball down. Take another shot or rerack.';
    if(scratch)message='Scratch. '+message;
  }
  if(scratch && phase!=='over')Pool.replaceCue(balls);
  if(placing)message+=' Ball in hand. Tap a clear spot, then choose Place white.';
  $('#notice').textContent=message;
  scoreboard();
  controls();
}
function startGame(nextMode) {
  gesture=null;
  mode=nextMode;
  balls=Pool.rack();
  angle=savedAngle=0;
  phase='ready';placing=false;
  match=newMatch();
  for(const button of gameMode.children)button.setAttribute('aria-pressed',button.dataset.mode===mode);
  $('#discovery').hidden=mode!=='practice';
  $('#reset').textContent={lucky:'New break',practice:'Rerack',eight:'New game'}[mode]+' ↻';
  $('#board-pick').replaceChildren();
  $('#notice').textContent={
    lucky:'Tap the cloth to aim. Pocket a ball to draw one of its two recipes.',
    practice:'Play at your own pace. Rerack whenever you like.',
    eight:'Player One breaks. The table is open.'
  }[mode];
  scoreboard();controls();drawTable();
}
gameMode.addEventListener('click',event=>{
  const next=event.target.dataset.mode;
  if(next && next!==mode)startGame(next);
});
$('#reset').onclick=()=>startGame(mode);
$('#discover').onchange=()=>{if(!$('#discover').checked)$('#board-pick').replaceChildren()};
startGame('lucky');
renderMenu();
