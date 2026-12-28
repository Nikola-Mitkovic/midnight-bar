'use strict';
const canvas = $('#pool');
const view = poolTable(canvas);
const gameMode = $('.modes');
const salon = $('.salon');
const draw = luckyDraw(collection);
let balls, angle, savedAngle, mode, match, placing, shot, strokeStart;
let phase = 'ready', lastTime = 0, elapsed = 0, pending = 0, visible = true;
let gesture = null, follow = null, breakPower;

function drawTable(pull = 12) {
  const ready=phase==='ready';
  const aiming=phase==='stroke' || (ready && !(mode==='lucky' && match.down.length));
  const guide=ready && mode!=='lucky' && $('#guide').checked;
  const target=ready && mode==='rotation' ? match.down.length+1 : null;
  view.draw(balls,angle,guide,aiming && !placing ? pull : null,placing,target,follow);
}
function controls() {
  const locked = phase !== 'ready';
  for (const id of ['shoot','left','right','power']) $('#'+id).disabled = locked;
  $('#shoot').textContent = mode==='lucky' ? (match.down.length?'Break again':'Break the rack') :
    placing ? 'Place white' : 'Take shot ↗';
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
    const power=mode==='lucky' ? breakPower : Number($('#power').value);
    const t=motion.matches ? 1 : Math.min(1,(time-strokeStart)/460);
    const pull = 12 + power*.79;
    drawTable(t<.72 ? 12+(pull-12)*Math.sin(t/.72*Math.PI/2) : pull*(1-((t-.72)/.28)**2));
    if (t<1) { schedule(); return; }
    if(!motion.matches)follow={x:balls[0].x,y:balls[0].y,start:time};
    shot=Pool.strike(balls,angle,power);
    phase='moving';
    lastTime=time;
  }
  if (phase==='moving') {
    elapsed+=Math.min(.06,(time-lastTime)/1000);
    if(follow){
      follow.t=Math.min(1,(time-follow.start)/230);
      if(follow.t===1 || motion.matches)follow=null;
    }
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
  document.body.classList.toggle('pool-in-view',visible);
  resumeTable();
}).observe($('.table-area'));
view.portrait.addEventListener('change',()=>{view.surface();drawTable()});

function shoot() {
  if (phase!=='ready') return;
  if(mode==='lucky'){
    if(match.down.length)prepareBreak();
    $('#board-pick').replaceChildren();
    $('#notice').textContent='The break is in play…';
  }
  if (placing) {
    placing=false;
    $('#notice').textContent='White placed. Aim your shot.';
    controls();drawTable();return;
  }
  gesture=null;phase='stroke';strokeStart=null;elapsed=0;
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
  if (mode==='lucky' || !event.isPrimary || event.button!==0 || phase!=='ready') return;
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
  else if(mode==='lucky')return;
  else if(event.key==='Escape' && !salon.classList.contains('expanded')){angle=savedAngle;drawTable()}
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
  if(mode==='lucky'){
    $('#match').replaceChildren();
    return;
  }
  if(mode==='rotation'){
    const cleared=match.down.length;
    $('#match').innerHTML=`<strong>${cleared===15?'Table cleared':'Next '+counter(cleared+1)}</strong>
      <span>${cleared} / 15 pocketed</span><span>Shots · ${match.shots}</span>`;
    return;
  }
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
function prepareBreak() {
  const plan=Pool.luckyRack(draw.peek().ball);
  balls=plan.balls;
  breakPower=plan.power;
  angle=savedAngle=plan.angle;
  match=newMatch();
}
function showLuckyPick() {
  const recipe=draw.take();
  match.down.push(recipe.ball);
  $('#notice').textContent='Ball '+recipe.ball+' · '+recipe.name;
  $('#board-pick').innerHTML=`<button type="button" data-recipe="${recipe.id}" data-from-board="true">
    ${counter(recipe.ball)}<span>${escapeText(recipe.name)}<small>View recipe ↗</small></span>
    <img alt="" src="${escapeText(ArtworkImage.url(recipe.image))}"></button>`;
}
function resolveTurn() {
  phase='ready';follow=null;
  const pots=shot.pots.filter(Boolean);
  const scratch=shot.pots.includes(0);
  let message='';
  if(mode==='lucky'){
    showLuckyPick();
    controls();
    return;
  }else if(mode==='rotation'){
    const returns=scoreRotation(match,shot);
    for(const n of returns)Pool.respot(balls,n);
    if(match.down.length===15) {
      phase='over';
      message='All fifteen in order in '+match.shots+' shots. Play again to beat your score.';
    } else {
      placing=scratch;
      if(scratch)message='Scratch. ';
      if(returns.length)message+='Back on the table · '+returns.join(', ')+'. ';
      message+='Pocket the '+(match.down.length+1)+' next.';
    }
  }else if(mode==='eight'){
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
    const discover=$('#discover').checked;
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
  gesture=null;follow=null;
  mode=nextMode;
  salon.dataset.mode=mode;
  if(mode==='lucky')prepareBreak();
  else {
    balls=Pool.rack(mode==='rotation');
    angle=savedAngle=0;
    match=newMatch();
  }
  phase='ready';placing=false;
  canvas.setAttribute('aria-label',mode==='lucky'?'The Lucky Break. Press Enter to break the rack.':
    'Pool table. Aim with arrow keys, hold Shift for fine aim. Press Enter to shoot.');
  for(const button of gameMode.children)button.setAttribute('aria-pressed',button.dataset.mode===mode);
  $('#discovery').hidden=mode!=='practice';
  $('#reset').textContent=(mode==='practice'?'Rerack':'New game')+' ↻';
  $('#board-pick').replaceChildren();
  $('#notice').textContent={
    lucky:'The house takes the shot. The ball that drops picks your sandwich.',
    practice:'Play at your own pace. Rerack whenever you like.',
    rotation:'Pocket 1 through 15 in order. Start with the gold ring.',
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

const expand=$('#fullscreen');
let tableTop;
function expanded(active) {
  if(active===salon.classList.contains('expanded'))return;
  salon.classList.toggle('expanded',active);
  expand.setAttribute('aria-pressed',String(active));
  expand.querySelector('span').textContent=active?'Exit full screen':'Full screen';
  if(!active){
    // The browser may anchor to the menu while the game is out of flow.
    // Restore the table's position, including after a display size change.
    const top=Math.min(tableTop,innerHeight/3);
    window.scrollBy({top:salon.getBoundingClientRect().top-top,behavior:'instant'});
  }
}
document.addEventListener('fullscreenchange',()=>expanded(document.fullscreenElement===salon));
expand.addEventListener('click',async()=>{
  if(document.fullscreenElement===salon){
    await document.exitFullscreen();
  }else if(salon.classList.contains('expanded')){
    expanded(false);
  }else{
    tableTop=salon.getBoundingClientRect().top;
    // Embedded browsers may disallow native fullscreen. Keep a window-filling view.
    try { await salon.requestFullscreen(); }
    catch { expanded(true); }
  }
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && salon.classList.contains('expanded') && !$('#recipe').open){
    if(document.fullscreenElement===salon)document.exitFullscreen();
    else expanded(false);
  }
});
startGame('lucky');
renderMenu();
