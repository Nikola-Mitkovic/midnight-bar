'use strict';
// Mirrored master paths give menu, preview and detail artwork the same cache key.
window.ArtworkImage={
 sources:new Set(["bites/images/smoked-salmon-blinis.png", "bites/images/devilled-eggs.png", "bites/images/pate-crostini.png", "bites/images/whipped-feta-honey-toasts.png", "bites/images/caprese-skewers.png", "bites/images/mini-sausage-rolls.png", "bites/images/gruyere-gougeres.png", "coffee/images/affogato-v2.webp", "coffee/images/cafe-bombon.webp", "coffee/images/cappuccino-v2.webp", "coffee/images/caramel-macchiato.webp", "coffee/images/coconut-latte.webp", "coffee/images/cold-brew.webp", "coffee/images/dalgona.webp", "coffee/images/espresso-tonic.webp", "coffee/images/freddo-cappuccino.webp", "coffee/images/freddo-espresso.webp", "coffee/images/gingerbread-latte.webp", "coffee/images/hazelnut-latte.webp", "coffee/images/iced-americano.webp", "coffee/images/latte.webp", "coffee/images/lavender-honey.webp", "coffee/images/maple-cinnamon.webp", "coffee/images/nutella-latte.webp", "coffee/images/pistachio-latte.webp", "coffee/images/pumpkin-spice-v2.webp", "coffee/images/salted-caramel.webp", "coffee/images/shakerato.webp", "coffee/images/spanish-latte.webp", "coffee/images/tiramisu-latte.webp", "coffee/images/vanilla-latte.webp", "coffee/images/vietnamese-iced.webp", "coffee/images/white-mocha.webp", "images/aviation.png", "images/batanga.png", "images/bee-s-knees.png", "images/blood-and-sand.png", "images/bloody-mary.png", "images/boulevardier.png", "images/caipirinha.png", "images/corpse-reviver-2.png", "images/cosmopolitan.png", "images/cuba-libre.png", "images/daiquiri.png", "images/dark-n-stormy.png", "images/death-in-the-afternoon.png", "images/dry-martini.png", "images/el-diablo.png", "images/espresso-martini.png", "images/french-75.png", "images/gimlet.png", "images/gin-tonic.png", "images/godfather.png", "images/hemingway-daiquiri.png", "images/hurricane.png", "images/irish-coffee.png", "images/jack-rose.png", "images/lemon-drop.png", "images/mai-tai.png", "images/manhattan.png", "images/margarita.png", "images/mint-julep.png", "images/mojito.png", "images/moscow-mule.png", "images/negroni.png", "images/new-york-sour.png", "images/old-fashioned.png", "images/painkiller.png", "images/paloma.png", "images/penicillin.png", "images/pi-a-colada.png", "images/planter-s-punch.png", "images/rob-roy.png", "images/rusty-nail.png", "images/sazerac.png", "images/sex-on-the-beach.png", "images/singapore-sling.png", "images/tequila-sunrise.png", "images/the-last-word.png", "images/ti-punch.png", "images/tom-collins.png", "images/tommy-s-margarita.png", "images/vesper.png", "images/whiskey-sour.png", "images/white-lady.png", "images/white-russian.png", "images/zombie.png"]),
 url(path){
  if(!path||/^(?:https?:|data:|blob:)/.test(path))return path;
  const room=document.body.dataset.room;
  const prefix='../';
  const folder=room==='bar'?'':room==='cafe'?'coffee/':room+'/';
  if(!this.sources.has(folder+path.split('?')[0]))return room==='bar' && !path.startsWith('/') ? prefix+path : path;
  return prefix+'optimized/'+folder+path.split('?')[0].replace(/\.[^.]+$/,'.webp')+'?v=1';
 },
 attributes(eager=false){return ' width="960" height="960" decoding="async" loading="'+(eager?'eager':'lazy')+'"'+(eager?' fetchpriority="high"':'');}
};
document.addEventListener('error',event=>{
 const image=event.target;
 if(image.tagName!=='IMG'||document.body.dataset.room!=='cafe'||image.classList.contains('wheel-painting'))return;
 const fallback=document.createElement('div');fallback.className='coffee-placeholder';fallback.setAttribute('role','img');fallback.setAttribute('aria-label',image.alt);fallback.textContent=image.alt;
 image.replaceWith(fallback);
},true);
