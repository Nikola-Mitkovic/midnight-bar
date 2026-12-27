'use strict';
const canvas = $('#pool');
const view = poolTable(canvas);
const gameMode = $('.modes');
let balls, angle, savedAngle, mode, match, placing, shot, strokeStart;
let phase = 'ready', lastTime = 0, elapsed = 0, pending = 0, visible = true;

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
  canvas.setPointerCapture(event.pointerId);
  if(event.pointerType==='mouse') aim(event);
});
canvas.addEventListener('pointermove',event=>{
  if(canvas.hasPointerCapture(event.pointerId)) aim(event);
});
canvas.addEventListener('pointerup',event=>{
  if(canvas.hasPointerCapture(event.pointerId)) aim(event);
});
function adjust(delta) {
  if(phase!=='ready'||placing)return;
  angle+=delta*Math.PI/180;
  drawTable();
}
canvas.addEventListener('keydown',event=>{
  if(phase!=='ready')return;
  const arrows={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  if(event.key==='Enter')shoot();
  else if(event.key==='Escape'){angle=savedAngle;drawTable()}
  else if(arrows[event.key]){
    const [x,y]=arrows[event.key];
    if(placing){
      const step=event.shiftKey?1:10;
      const cue=balls[0];
      const nextX=cue.x+step*(view.portrait.matches?-y:x);
      const nextY=cue.y+step*(view.portrait.matches?x:y);
      if(Pool.free(balls,nextX,nextY)){cue.x=nextX;cue.y=nextY;drawTable()}
    }else adjust((x+y)*(event.shiftKey?.1:1));
  }else return;
  event.preventDefault();
});
$('#left').onclick=()=>adjust(-.25);
$('#right').onclick=()=>adjust(.25);
$('#power').oninput=()=>{$('#strength').value=$('#power').value+'%'};
$('#guide').onchange=()=>drawTable();
$('#shoot').onclick=shoot;
