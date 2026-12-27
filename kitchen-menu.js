'use strict';
const $ = selector => document.querySelector(selector);
const escapeText = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const loungeRoom = document.body.dataset.room === 'lounge';
const collection = loungeRoom ? sandwiches : document.body.dataset.room === 'bites' ? bites : sweetsOrder;
const selectionKey = 'midnight-selected-' + document.body.dataset.room;
let selectedId = null;
try { selectedId = sessionStorage.getItem(selectionKey); } catch {}
let single = false, index = 0, filtered = [];
let dialogRecipe = null, returnFocus = null;

function art(r,eager=false){return `<div class="art-wrap">${r.image?`<img class="kitchen-art custom-art" src="${escapeText(ArtworkImage.url(r.image))}" alt="Illustration of ${escapeText(r.name)}" ${ArtworkImage.attributes(eager)}><div class="fallback-art" hidden>${sketch(r)}</div>`:sketch(r)}</div>${r.image?'':'<span class="sketch-label">FROM THE HOUSE SKETCHBOOK</span>'}`;}
function loadArt(root){root.querySelectorAll('.custom-art').forEach(img=>{const fallback=()=>{img.hidden=true;img.nextElementSibling.hidden=false;};img.addEventListener('error',fallback,{once:true});if(img.complete&&!img.naturalWidth)fallback();});}
const regionFilter = $('#region');
function categoryLabel(recipe) {
 if (recipe.ball) return 'Ball '+recipe.ball+' · '+boardCollections[recipe.region];
 return recipe.region ? boardCollections[recipe.region]+' · '+recipe.category : recipe.category;
}
function resetMenuFilters() {
 $('#search').value='';
 $('#category').value=$('#flavour').value='all';
 if(regionFilter) regionFilter.value='all';
}
function card(r,board=false){return `<article class="kitchen-card ${selectedId===r.id?'chosen':''}" data-card="${r.id}"><p class="card-category">${r.ball ? counter(r.ball) : '<span aria-hidden="true">◈</span>'}${escapeText(categoryLabel(r))}</p>${art(r)}<h3>${escapeText(r.name)}</h3><p class="description">${escapeText(r.expect.split('. ')[0].replace(/\.$/,''))}.</p><div class="tags">${r.tags.map(t=>`<button type="button" class="tag" data-tag="${escapeText(t)}" aria-pressed="${$('#flavour').value===t}">${escapeText(t)}</button>`).join('')}</div><p class="card-meta">${escapeText(r.serves)} · ${escapeText(r.time)}</p><button class="recipe-button" data-recipe="${r.id}" ${board?'data-from-board="true"':''} aria-label="Discover ${escapeText(r.name)} recipe">Discover the recipe <span aria-hidden="true">↗</span></button></article>`;}
function renderMenu(){
 const q=$('#search').value.trim().toLocaleLowerCase();
 const active=[...(regionFilter ? [['region','Collection']] : []),['category','Category'],['flavour','Flavour'],['search','Search']].filter(([id])=>id==='search'?q:$('#'+id).value!=='all');
 $('#clear-filters').hidden=!active.length;
 $('#kitchen-active').innerHTML=active.map(([id,label])=>`<button type="button" data-remove-filter="${id}" aria-label="Remove ${label}: ${escapeText(id==='region'?boardCollections[regionFilter.value]:$('#'+id).value)}">${label}: ${escapeText(id==='region'?boardCollections[regionFilter.value]:$('#'+id).value)} <span aria-hidden="true">×</span></button>`).join('');
 filtered=collection.filter(r=>(!regionFilter||regionFilter.value==='all'||regionFilter.value===r.region)&&($('#category').value==='all'||r.category===$('#category').value)&&($('#flavour').value==='all'||r.tags.includes($('#flavour').value))&&[r.name,r.category,...r.tags,...r.ingredients].join(' ').toLocaleLowerCase().includes(q));
 index=Math.max(0,Math.min(index,filtered.length-1));
 $('#count').textContent=`${filtered.length} OF ${collection.length} RECIPES`;
 $('#empty').hidden=filtered.length>0;
 $('#cards').classList.toggle('single',single);
 $('#cards').innerHTML=(single?filtered.slice(index,index+1):filtered).map(r=>card(r)).join('');
 $('#single-controls').hidden=!single||!filtered.length;$('#swipe-hint').hidden=!single||!filtered.length;
 $('#position').textContent=filtered.length?`${index+1} / ${filtered.length} · ${filtered[index].name}`:'';
 $('#previous').disabled=index===0;$('#next').disabled=index>=filtered.length-1;
 $('#cards').tabIndex=single?0:-1;
 $('#grid-view').setAttribute('aria-pressed',String(!single));$('#single-view').setAttribute('aria-pressed',String(single));
 loadArt($('#cards'));
 $('#board-pick').querySelectorAll('[data-tag]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tag===$('#flavour').value)));
}
for(const tag of [...new Set(collection.flatMap(r=>r.tags))].sort()){const o=document.createElement('option');o.textContent=tag;$('#flavour').append(o);}
[...(regionFilter?['#region']:[]),'#category','#flavour','#search'].forEach(selector=>$(selector).addEventListener(selector==='#search'?'input':'change',()=>{index=0;renderMenu();}));
$('#clear-filters').addEventListener('click',()=>{resetMenuFilters();index=0;renderMenu();});
$('#grid-view').addEventListener('click',()=>{single=false;renderMenu();});$('#single-view').addEventListener('click',()=>{single=true;index=0;renderMenu();});
function stepCard(delta){if(!single)return;index=Math.max(0,Math.min(filtered.length-1,index+delta));renderMenu();}
$('#previous').addEventListener('click',()=>stepCard(-1));$('#next').addEventListener('click',()=>stepCard(1));
$('#cards').addEventListener('keydown',e=>{if(single&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();stepCard(e.key==='ArrowLeft'?-1:1);$('#cards').focus({preventScroll:true});}});
let touchStart=null;
$('#cards').addEventListener('touchstart',e=>{if(e.touches.length===1)touchStart={x:e.touches[0].clientX,y:e.touches[0].clientY};},{passive:true});
$('#cards').addEventListener('touchend',e=>{if(!touchStart||!single)return;const dx=e.changedTouches[0].clientX-touchStart.x,dy=e.changedTouches[0].clientY-touchStart.y;touchStart=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)stepCard(dx<0?1:-1);},{passive:true});

function selectRecipe(id){selectedId=id;try{sessionStorage.setItem(selectionKey,id);}catch{}renderMenu();}
function renderDetail(back=false){
 const r=dialogRecipe,source=!r.source ? null : r.source.startsWith('https://') ? [new URL(r.source).hostname.replace(/^www\./,''), r.source] : sweetsSources[r.source];
 $('#recipe').classList.toggle('showing-back',back);
 $('#detail').innerHTML=`<div class="detail-heading"><p class="eyebrow">THE MIDNIGHT KITCHEN · ${escapeText(categoryLabel(r))}</p><h2 id="recipe-title">${escapeText(r.name)}</h2><p>${escapeText(r.serves)} · ${escapeText(r.time)}</p></div><button class="flip-toggle" aria-expanded="${back}" aria-controls="recipe-face">${back?'↶ Return to the front':'Flip card · full recipe ↻'}</button><section id="recipe-face" class="${back?'detail-back':'detail-front'}">${back?`<p class="back-ornament" aria-hidden="true">◈ · ◆ · ◈</p><h3>The full ritual</h3><ol class="steps">${r.steps.map(s=>`<li>${escapeText(s)}</li>`).join('')}</ol><div class="learning"><section><h3>Technique</h3><p>${escapeText(r.technique)}</p></section>${r.learn ? '<section><h3>One thing to learn</h3><p>'+escapeText(r.learn)+'</p></section>' : ''}</div><section class="detail-panel"><h3>What to expect</h3><p class="ritual">${escapeText(r.expect)}</p></section><section class="detail-panel"><h3>Keep a little for later</h3><p class="storage">${escapeText(r.storage)}</p></section><p class="source-note">${loungeRoom ? loungeCredit(r,source) : `House adaptation, with independently written flavour variations. Reference for the base method: <a href="${source[1]}" target="_blank" rel="noopener noreferrer">${escapeText(source[0])} ↗</a>. These house variations have not been kitchen-tested.`}</p>`:`<div class="illustrated-detail">${art(r,true)}<div class="compact-detail"><h3>The measures</h3><ul class="ingredients">${r.ingredients.map(i=>`<li>${escapeText(i)}</li>`).join('')}</ul></div></div><section class="short-method"><h3>The Ritual</h3><p class="ritual">${escapeText(r.ritual)}</p></section><p class="house-note">“${escapeText(r.note)}”</p>`}</section>`;
 loadArt($('#detail'));RecipeUnits.install($('#detail'));
 $('#detail .flip-toggle').addEventListener('click',()=>{renderDetail(!back);$('#detail .flip-toggle').focus({preventScroll:true});$('#recipe').scrollTo({top:0,behavior:'instant'});});
}
document.addEventListener('click',e=>{const button=e.target.closest('[data-recipe]');if(!button)return;returnFocus=button;dialogRecipe=collection.find(r=>r.id===button.dataset.recipe);if(!dialogRecipe)return;if(button.dataset.fromBoard)selectRecipe(dialogRecipe.id);RecipeUnits.reset($('#recipe'));renderDetail();$('#recipe').showModal();$('#recipe').scrollTop=0;});
$('#close-recipe').addEventListener('click',()=>$('#recipe').close());
$('#recipe').addEventListener('click',e=>{if(e.target===$('#recipe')){const b=$('#recipe').getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)$('#recipe').close();}});
$('#recipe').addEventListener('close',()=>{if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});});

function revealRecipe(id){
 selectedId=id;try{sessionStorage.setItem(selectionKey,id);}catch{}
 resetMenuFilters();single=false;index=0;renderMenu();
 const chosen=$('#cards [data-card="'+id+'"]');
 chosen.scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'center'});
 chosen.querySelector('[data-recipe]').focus({preventScroll:true});
}
document.addEventListener('click',e=>{
 const tag=e.target.closest('[data-tag]');if(!tag)return;
 e.preventDefault();e.stopPropagation();
 $('#flavour').value=$('#flavour').value===tag.dataset.tag?'all':tag.dataset.tag;
 index=0;renderMenu();
 // Board contents and state are deliberately untouched by menu filters.
 $('#board-pick').querySelectorAll('[data-tag]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tag===$('#flavour').value)));
 $('#flavour').focus({preventScroll:true});
 $('#menu').scrollIntoView({behavior:motion.matches?'instant':'smooth'});
});
const topButton=$('#kitchen-top');
const updateTop=()=>topButton.classList.toggle('visible',scrollY>320);
window.addEventListener('scroll',updateTop,{passive:true});updateTop();
topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:motion.matches?'instant':'smooth'}));

$('#kitchen-active').addEventListener('click',e=>{const b=e.target.closest('[data-remove-filter]');if(!b)return;const input=$('#'+b.dataset.removeFilter);input.value=input.id==='search'?'':'all';index=0;renderMenu();input.focus({preventScroll:true});});
