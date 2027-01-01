/* Three entrances, one continuous architectural surface. No auto-opening. */
(() => {
  'use strict';
  const entrance = document.getElementById('entrance');
  const panels = [...document.querySelectorAll('.door-panel')];
  const triggers = [...document.querySelectorAll('[data-door]')];
  let active = null, lastTrigger = null;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scroll = (element) => element.scrollIntoView({block:'start', behavior:reduced?'instant':'smooth'});
  function show(panel, move, trigger = null, destination = null) {
    if (!panel) return;
    panels.forEach(p => {
      p.hidden = p !== panel;
      p.toggleAttribute('data-open', p === panel);
    });
    triggers.filter(a=>a.hasAttribute('data-door')).forEach(a => a.setAttribute('aria-expanded', String(a.dataset.door===panel.id)));
    active = panel;
    if (trigger) lastTrigger=trigger;
    if (move) requestAnimationFrame(() => {
      const close = panel.querySelector('[data-close-door]');
      close?.focus({preventScroll:true});
      scroll(destination || panel);
    });
  }
  function dismiss(move=true) {
    panels.forEach(p => {p.hidden=true;p.removeAttribute('data-open')});
    triggers.filter(a=>a.hasAttribute('data-door')).forEach(a => a.setAttribute('aria-expanded','false'));
    active=null;
    if(move) requestAnimationFrame(() => { (lastTrigger || document.getElementById('opening-title')).focus({preventScroll:true});scroll(entrance); });
  }
  function targetForHash(){
    const target=document.getElementById(location.hash.slice(1));
    return target ? (target.classList.contains('door-panel') ? target : target.closest('.door-panel')) : null;
  }
  function syncHash() {
    const panel=targetForHash();
    if(panel){show(panel,false);return;}
    if(location.hash===''||location.hash==='#entrance'||location.hash==='#top')dismiss(false);
  }
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[data-door],a[data-close-door]');
    if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
    e.preventDefault();
    if(a.hasAttribute('data-close-door')){
      history.pushState(null,'','#entrance');dismiss(true);return;
    }
    const panel=document.getElementById(a.dataset.door);
    if(!panel)return;
    const destination=a.dataset.destination ? document.getElementById(a.dataset.destination) : null;
    if(active===panel&&!destination){history.pushState(null,'','#entrance');dismiss(true);return;}
    history.pushState(null,'','#'+(destination?.id||panel.id));show(panel,true,a,destination);
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&active&&active.contains(document.activeElement)){
      history.pushState(null,'','#entrance');dismiss(true);
    }
  });
  addEventListener('hashchange',syncHash);
  addEventListener('popstate',syncHash);
  syncHash();
  // A configured campaign or public GitHub document is rendered only if its URL is valid.
  function applyLink(property, host, anchorId, pendingId){
    try{
      const val=window.COMMONS_SITE_CONFIG?.[property],url=new URL(val);
      if(url.protocol!=='https:'||!(url.hostname===host||url.hostname.endsWith('.'+host)))return;
      const anchor=document.getElementById(anchorId),pending=document.getElementById(pendingId);
      anchor.setAttribute('href',val);anchor.hidden=false;if(pending)pending.hidden=true;
      if(anchor.hasAttribute('data-door')){anchor.removeAttribute('data-door');anchor.removeAttribute('data-destination');anchor.removeAttribute('aria-expanded');anchor.removeAttribute('aria-controls')}
    }catch(_){/* Keep explicit placeholder; no dead external link. */}
  }
  applyLink('givethUrl','giveth.io','entrance-giveth','entrance-giveth-pending');
  applyLink('genesisGithubUrl','github.com','github-proposal','github-pending');
  try{
    const exact=window.COMMONS_SITE_CONFIG?.xUrl,url=new URL(exact);
    if(url.protocol==='https:'&&['x.com','www.x.com','twitter.com','www.twitter.com'].includes(url.hostname)){
      document.querySelectorAll('.contact-x').forEach(a=>{a.href=exact;a.hidden=false});
      document.querySelectorAll('.contact-x-pending').forEach(a=>a.hidden=true);
    }
  }catch(_){/* Keep the profile placeholder until the founder supplies it. */}
})();
