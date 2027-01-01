/* Open the actual founding deck beneath a brief architectural page peel. */
(() => {
  'use strict';
  const data=window.COMMONS_DECK;
  const launch=document.getElementById('deck-launch');
  const dialog=document.getElementById('deck-dialog');
  if(!Array.isArray(data)||!data.length||!launch||typeof dialog?.showModal!=='function')return;
  const img=document.getElementById('deck-slide'),stage=document.getElementById('deck-stage');
  const previous=document.getElementById('deck-prev'),next=document.getElementById('deck-next');
  const count=document.getElementById('deck-count'),progress=document.getElementById('deck-progress');
  const close=document.getElementById('deck-close'),zoom=document.getElementById('deck-zoom');
  let index=0,peelTimer=null,touchX=null,touchY=null;
  progress.max=data.length;
  function showSlide(value){
    index=Math.min(data.length-1,Math.max(0,value));
    const slide=data[index];
    img.src=slide.src;img.alt='Slide '+(index+1)+' of '+data.length+'. '+slide.text.replace(/\s+/g,' ');
    img.width=slide.width;img.height=slide.height;count.textContent=(index+1)+' of '+data.length;
    progress.value=index+1;previous.disabled=index===0;next.disabled=index===data.length-1;
    stage.scrollTo({top:0,left:0,behavior:'instant'});
    if(index+1<data.length){const preload=new Image();preload.src=data[index+1].src;}
  }
  function resetZoom(){stage.classList.remove('is-zoomed');zoom.setAttribute('aria-pressed','false');zoom.textContent='Zoom';}
  function removePeel(){dialog.querySelectorAll('.peel-sheet,.peel-curl').forEach(e=>e.remove());clearTimeout(peelTimer);peelTimer=null;}
  function openDeck(){
    showSlide(0);resetZoom();removePeel();
    document.body.classList.add('deck-open');dialog.showModal();
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      
      const sheet=document.createElement('div');sheet.className='peel-sheet';sheet.setAttribute('aria-hidden','true');sheet.inert=true;
      const original=document.getElementById('entrance').cloneNode(true);
      original.removeAttribute('id');original.removeAttribute('aria-labelledby');original.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
      sheet.append(original);const curl=document.createElement('div');curl.className='peel-curl';curl.setAttribute('aria-hidden','true');
      dialog.append(sheet,curl);sheet.addEventListener('animationend',removePeel,{once:true});peelTimer=setTimeout(removePeel,800);
    }
    close.focus({preventScroll:true});
  }
  launch.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.button!==0)return;e.preventDefault();openDeck()});
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{removePeel();document.body.classList.remove('deck-open');launch.focus({preventScroll:true});});
  previous.addEventListener('click',()=>showSlide(index-1));next.addEventListener('click',()=>showSlide(index+1));
  zoom.addEventListener('click',()=>{const active=stage.classList.toggle('is-zoomed');zoom.setAttribute('aria-pressed',String(active));zoom.textContent=active?'Fit':'Zoom';if(!active)stage.scrollTo(0,0);});
  document.addEventListener('keydown',e=>{
    if(!dialog.open)return;
    if(e.key==='ArrowLeft'){e.preventDefault();showSlide(index-1);}
    else if(e.key==='ArrowRight'){e.preventDefault();showSlide(index+1);}
    else if(e.key==='Home'){e.preventDefault();showSlide(0);}
    else if(e.key==='End'){e.preventDefault();showSlide(data.length-1);}
  });
  stage.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].screenX;touchY=e.changedTouches[0].screenY;},{passive:true});
  stage.addEventListener('touchend',e=>{if(touchX===null||stage.classList.contains('is-zoomed'))return;const dx=e.changedTouches[0].screenX-touchX,dy=e.changedTouches[0].screenY-touchY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)showSlide(index+(dx<0?1:-1));touchX=null;touchY=null;},{passive:true});
})();

