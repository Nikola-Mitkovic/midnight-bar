'use strict';
// A simple showcase card, independent from menu filters and the open recipe.
// Change HERO_INTERVAL_MS to adjust the time between random cards.
const HERO_INTERVAL_MS = 20000;
const featuredCard = document.querySelector('.featured-card');
const heroPause = document.querySelector('#hero-pause');
const heroNext = document.querySelector('#hero-next');
// Keep one set of controls, in reading and keyboard order below the mobile card.
const heroControls = document.querySelector('.hero-controls');
const heroMobile = window.matchMedia('(max-width: 600px)');
function positionHeroControls() {
  document.querySelector('.hero-art').after(heroControls);
}
positionHeroControls();
heroMobile.addEventListener('change', positionHeroControls);
let heroCurrentId = null;
let heroPaused = false;
let heroTimer = null;
let heroDealing = false;
let heroFlight = null;
const heroMotion = matchMedia('(prefers-reduced-motion: reduce)');
let heroPendingCard = null;
function renderHeroCard(c) {
  heroCurrentId = c.id;
  const rank = c.rank === 'JOKER' ? 'Jkr' : c.rank;
  featuredCard.classList.toggle('red-suit', ['♥', '♦'].includes(c.suit));
  featuredCard.dataset.cocktail = c.id;
  featuredCard.setAttribute('aria-label', 'Go to ' + c.name + ' in the cocktail menu');
  featuredCard.innerHTML = `<div class="featured-content"><span class="corner" aria-hidden="true">${escapeHTML(rank)}<br>${escapeHTML(c.suit)}</span><p class="card-kicker">${escapeHTML(c.label)}</p><h2>${escapeHTML(c.name)}</h2><div id="hero-drink">${artwork(c, 'hero')}</div><p class="card-caption">${escapeHTML(c.spirit)} · ${escapeHTML(c.method)}</p><span class="corner bottom" aria-hidden="true">${escapeHTML(rank)}<br>${escapeHTML(c.suit)}</span></div>`;
  activateArtwork(featuredCard);
}
// Measure in the table's own coordinates so responsive scaling applies only once.
function dealFrames(returning) {
  const deck = document.querySelector('.dealing-deck');
  const compact = !deck.offsetWidth;
  const stack = compact ? document.querySelector('.ghost-card') : deck;
  const dx = stack.offsetLeft - featuredCard.offsetLeft + (stack.offsetWidth - featuredCard.offsetWidth) / 2;
  const dy = stack.offsetTop - featuredCard.offsetTop + (stack.offsetHeight - featuredCard.offsetHeight) / 2;
  const scaleX = stack.offsetWidth / featuredCard.offsetWidth;
  const scaleY = stack.offsetHeight / featuredCard.offsetHeight;
  const angle = compact ? -10 : -13;
  const frames = [];

  // Sample one continuous sweep. The turn trails the pull, then leads the landing.
  for (let i = 0; i <= 90; i++) {
    const t = returning ? 1 - i / 90 : i / 90;
    const sweep = t * t * (3 - 2 * t);
    const arc = Math.sin(Math.PI * sweep);
    const turn = Math.max(0, Math.min(1, (t - (returning ? .12 : .21)) / .65));
    const flip = turn * turn * (3 - 2 * turn);
    const flick = Math.sin(2 * Math.PI * sweep) * arc;
    const x = dx * (1 - sweep) + (compact ? 18 : 38) * flick;
    const draw = compact ? 64 * arc + 52 * flick : 72 * flick - 18 * arc;
    const y = dy * (1 - sweep) + (returning ? 25 * arc : draw);
    const roll = angle + (9 - angle) * sweep + (returning ? -10 : compact ? 14 : 24) * flick;
    const pitch = (returning ? -9 : compact ? 10 : 17) * arc;
    const yaw = 180 * (1 - flip) - (returning ? 0 : 9 * arc);
    const lift = compact ? -.15 * arc : (returning ? .025 : .085) * arc;
    const sx = scaleX + (1 - scaleX) * sweep + lift;
    const sy = scaleY + (1 - scaleY) * sweep + lift;
    frames.push({
      transform: `translate(${x}px,${y}px) rotateZ(${roll}deg) rotateX(${pitch}deg) rotateY(${yaw}deg) scale(${sx},${sy})`,
      // Cross the stack edge-on, when the narrow edge conceals the change of depth.
      zIndex: yaw > 90 ? 1 : 3,
      boxShadow: `0 ${8 + 17 * sweep + 20 * arc}px ${12 + 43 * sweep + 12 * arc}px rgb(0 0 0 / ${.4 * sweep})`
    });
  }
  return frames;
}

function finishHeroDeal() {
  heroFlight?.cancel();
  heroFlight = null;
  if (heroPendingCard) renderHeroCard(heroPendingCard);
  heroPendingCard = null;
  heroDealing = false;
  heroNext.disabled = false;
  featuredCard.removeAttribute('aria-busy');
}

function animateHeroCard(returning) {
  heroFlight = featuredCard.animate(dealFrames(returning), {
    duration: returning ? 920 : 1980,
    fill: 'both'
  });
  heroFlight.onfinish = event => {
    if (event.target !== heroFlight) return;
    if (!returning) {
      finishHeroDeal();
      return;
    }
    renderHeroCard(heroPendingCard);
    heroPendingCard = null;
    heroFlight.cancel();
    animateHeroCard(false);
  };
}

heroMotion.addEventListener('change', () => {
  if (heroMotion.matches && heroDealing) finishHeroDeal();
});
function dealHeroCard() {
  if (heroDealing) return;
  const choices = cocktails.filter(c => c.id !== heroCurrentId);
  const card = choices[Math.floor(Math.random() * choices.length)];
  if (!card) return;
  if (heroCurrentId === null || heroMotion.matches || !featuredCard.animate) {
    renderHeroCard(card);
    return;
  }
  heroPendingCard = card;
  heroDealing = true;
  heroNext.disabled = true;
  featuredCard.setAttribute('aria-busy', 'true');
  animateHeroCard(true);
}

function scheduleHero() {
  clearInterval(heroTimer);
  heroTimer = null;
  if (!heroPaused && !document.hidden) {
    heroTimer = setInterval(() => {
      // Reading a full recipe should not reshuffle the background.
      if (!document.hidden && !dialog.open) dealHeroCard();
    }, HERO_INTERVAL_MS);
  }
}

heroPause.addEventListener('click', () => {
  heroPaused = !heroPaused;
  heroPause.textContent = heroPaused ? 'Resume shuffle' : 'Pause shuffle';
  heroPause.setAttribute('aria-pressed', String(heroPaused));
  scheduleHero();
});
heroNext.addEventListener('click', () => {
  dealHeroCard();
  scheduleHero();
});
document.addEventListener('visibilitychange', scheduleHero);
dealHeroCard();
scheduleHero();


// Featured card: reveal its matching cocktail in the grid, then scroll to it.
featuredCard.setAttribute('role', 'link');
featuredCard.setAttribute('tabindex', '0');
featuredCard.setAttribute('aria-label', 'Go to featured cocktail');
function jumpToFeatured() {
  if(heroDealing)return;
  const id = featuredCard.dataset.cocktail;
  const drink = cocktails.find(c => c.id === id);
  if (!drink) return;
  SelectedCard.set('bar',id);
  // Show the full grid even if a previous filter or deck view is active.
  search.value = '';
  spiritSelect.value = 'all';
  suitSelect.value = 'all';
  styleSelect.value = 'all';
  if (typeof setDeckView === 'function') setDeckView(false);
  else {
    document.querySelector('#cards').hidden = false;
    document.querySelector('#deck').hidden = true;
    document.querySelector('#view-grid').setAttribute('aria-pressed', 'true');
    document.querySelector('#view-deck').setAttribute('aria-pressed', 'false');
  }
  renderCards();
  const target = [...grid.querySelectorAll('.recipe-button')]
    .find(button => button.dataset.recipe === id)?.closest('.cocktail-card');
  if (!target) return;
  target.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center'});

}
featuredCard.addEventListener('click', jumpToFeatured);
featuredCard.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    jumpToFeatured();
  }
});
const topButton = document.querySelector('#back-to-top');
function updateTopButton() {
  topButton.classList.toggle('is-visible', window.scrollY > 320);
}
topButton.addEventListener('click', () => {
  window.scrollTo({top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
});
window.addEventListener('scroll', updateTopButton, {passive: true});
updateTopButton();
