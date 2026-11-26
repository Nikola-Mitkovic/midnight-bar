'use strict';
// Room renderers keep their data and flip events; this module arranges shared chrome.
window.RecipeDialog = {
 prepare(root) {
  const dialog = root.closest('dialog');
  dialog.classList.add('collection-dialog');
  const header = document.createElement('div');
  header.className = 'recipe-heading';
  const headerNodes = [
   root.querySelector('.heart-rank'),
   root.querySelector('.eyebrow'),
   root.querySelector('h2'),
   root.querySelector('.recipe-yield, .detail-heading > p:last-child')
  ];
  for (const node of headerNodes) {
   if (node) header.append(node);
  }
  root.prepend(header);

  const toolbar = document.createElement('div');
  toolbar.className = 'recipe-toolbar';
  const units = root.querySelector('.measurement-switch, .unit-toggle');
  const flip = root.querySelector('.flip-toggle, #flip-coffee, #flip-card');
  if (units) toolbar.append(units);
  if (flip) toolbar.append(flip);
  header.after(toolbar);

  let indicator = root.querySelector('#face-status');
  if (!indicator) {
   indicator = document.createElement('p');
   indicator.id = 'face-status';
   indicator.textContent = dialog.classList.contains('showing-back')
    ? 'BACK · THE FULL RECIPE' : 'FRONT · AT A GLANCE';
  }
  indicator.className = 'face-status';
  indicator.setAttribute('aria-live', 'polite');
  toolbar.after(indicator);
  root.querySelectorAll('.heart-title, .detail-heading, .flip-tools, .coffee-flip-tools')
   .forEach(node => node.remove());

  root.querySelectorAll('.ingredients li, .coffee-ingredients li').forEach(item => {
   if (item.querySelector('strong')) return;
   const text = item.textContent;
   const quantityMatch = text.match(/^([\d¼½¾⅛⅓⅔⅜⅝⅞][\d.,–×\s/¼½¾⅛⅓⅔⅜⅝⅞]*(?:(?:ml|g|US fl oz|oz \(weight\)|tsp|tbsp|cm|in)\b)?)/);
   if (!quantityMatch) return;
   const quantity = document.createElement('strong');
   quantity.textContent = quantityMatch[0];
   item.replaceChildren(quantity, document.createTextNode(text.slice(quantityMatch[0].length)));
  });
 }
};
