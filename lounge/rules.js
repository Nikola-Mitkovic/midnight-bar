'use strict';
function groupOf(n) {
  if (!n || n===8) return null;
  return n<8 ? 'solids' : 'stripes';
}
function newMatch() {
  return {player:0,groups:[null,null],winner:null,down:[],shots:0};
}

// Solo house game. A combination counts in pocket order, regardless of
// which ball was struck first. A later ball comes back onto the table.
function scoreRotation(game,shot) {
  game.shots++;
  const returns=[];
  for (const n of shot.pots) {
    if (!n) continue;
    if (n===game.down.length+1) game.down.push(n);
    else returns.push(n);
  }
  return returns;
}

// Two rounds of fifteen. Deal one of each ball's recipes in the first
// round and its partner in the second. Only a completed break uses a pick.
function luckyDraw(recipes) {
  const key='midnight-lucky-break';
  let queue=[], lastBall;
  try {
    const saved=JSON.parse(sessionStorage.getItem(key));
    if (Array.isArray(saved?.ids)) {
      queue=saved.ids.map(id=>recipes.find(r=>r.id===id)).filter(Boolean);
      lastBall=saved.lastBall;
    }
  } catch {} // Storage is optional in private browsing.

  function shuffle(round,previous) {
    for (let i=round.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [round[i],round[j]]=[round[j],round[i]];
    }
    if (round[0].ball===previous) [round[0],round[1]]=[round[1],round[0]];
  }
  function peek() {
    if (!queue.length) {
      const first=[], second=[];
      for (let n=1;n<=15;n++) {
        const pair=recipes.filter(r=>r.ball===n);
        if (Math.random()<.5) pair.reverse();
        first.push(pair[0]);
        second.push(pair[1]);
      }
      shuffle(first,lastBall);
      shuffle(second,first[first.length-1].ball);
      queue=first.concat(second);
    }
    return queue[0];
  }
  function take() {
    const recipe=queue.shift();
    lastBall=recipe.ball;
    try {
      sessionStorage.setItem(key,JSON.stringify({ids:queue.map(r=>r.id),lastBall}));
    } catch {}
    return recipe;
  }
  return {peek,take};
}
// Evaluate eligibility from the start of the shot. Clearing the last ball
// and pocketing the eight on that same shot is an early eight.
function scoreEight(game,shot) {
  const player=game.player, other=1-player;
  const group=game.groups[player];
  const onEight=group && game.down.filter(n=>groupOf(n)===group).length===7;
  const pots=shot.pots.filter(Boolean);
  let foul='';
  if (shot.pots.includes(0)) foul='Scratch';
  else if (!shot.first) foul='No contact';
  else if (onEight ? shot.first!==8 : !groupOf(shot.first) || (group && groupOf(shot.first)!==group)) foul='Wrong first ball';
  else if (!pots.length && !shot.rail) foul='No cushion after contact';
  game.down.push(...pots);
  if (pots.includes(8)) {
    game.winner=onEight && !foul ? player : other;
    return foul || (onEight ? 'Eight pocketed' : 'Early eight');
  }
  if (!group && !foul && pots.length) {
    game.groups[player]=groupOf(pots[0]);
    game.groups[other]=game.groups[player]==='solids'?'stripes':'solids';
  }
  if (foul || !pots.some(n=>groupOf(n)===game.groups[player])) game.player=other;
  return foul;
}
