'use strict';
function groupOf(n) {
  if (!n || n===8) return null;
  return n<8 ? 'solids' : 'stripes';
}
function newMatch() {
  return {player:0,groups:[null,null],winner:null,down:[]};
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
