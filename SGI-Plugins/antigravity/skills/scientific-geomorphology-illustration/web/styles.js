(() => {
  'use strict';
  const section = document.getElementById('styles');
  if (!section) return;
  const i18n = window.SGI || {language:'en',text:value=>value};
  const cards = [...section.querySelectorAll('[data-style-id]')];
  const byId = new Map(cards.map(card=>[card.dataset.styleId,card]));
  const filter = document.getElementById('style-filter');
  const count = document.getElementById('style-count');
  const dialog = document.getElementById('style-dialog');
  let openCard;
  function cardText(card, selector) {return card.querySelector(selector).textContent.trim();}
  function updateDialog() {
    if (!openCard) return;
    document.getElementById('style-dialog-title').textContent=cardText(openCard,'h3');
    document.getElementById('style-dialog-description').textContent=cardText(openCard,'.card-body p');
    document.getElementById('style-dialog-image').alt=cardText(openCard,'h3');
  }
  cards.forEach(card=>card.querySelector('a').addEventListener('click',event=>{
    if (!dialog?.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openCard=card;
    const href=card.querySelector('a').href;
    document.getElementById('style-dialog-image').src=href;
    document.getElementById('style-dialog-original').href=href;
    updateDialog();
    dialog.showModal();
  }));
  function updateFilter() {
    let visible=0;
    cards.forEach(card=>{card.hidden=filter.value!=='all' && filter.value!==card.dataset.styleFamily;if(!card.hidden)visible++;});
    count.textContent=i18n.language==='ar'?`${visible} نموذج رسم`:`${visible} style models`;
  }
  function updateComparison(side) {
    const selected=byId.get(document.getElementById('style-'+side).value);
    const image=document.getElementById('style-'+side+'-image');
    const link=document.getElementById('style-'+side+'-link');
    link.href=selected.querySelector('a').href;
    image.src=link.href;
    image.alt=cardText(selected,'h3');
  }
  for(const side of ['left','right']) {
    const select=document.getElementById('style-'+side);
    select.value=side==='left'?'sgi-pictorial-atlas':'sgi-hybrid-illustration';
    select.addEventListener('change',()=>updateComparison(side));
    updateComparison(side);
  }
  filter.addEventListener('change',updateFilter);
  document.addEventListener('site:languagechange',()=>{updateFilter();updateComparison('left');updateComparison('right');updateDialog();});
  updateFilter();
})();
