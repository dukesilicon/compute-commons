/* Event-driven activity gate: no timer, canvas, frame loop or animation library. */
(() => {
  const layer = document.querySelector('.atmosphere');
  const entrance = document.querySelector('#entrance');
  const deck = document.querySelector('#deck-dialog');
  if (!layer || !entrance) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection;
  // A low reported thread count alone is not evidence of insufficient GPU capacity.
  const lowPower = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 1;
  let inView = false;
  function update() {
    const staticMode = reduced.matches || lowPower || !!connection?.saveData || !('IntersectionObserver' in window);
    layer.toggleAttribute('data-static', staticMode);
    layer.toggleAttribute('data-active', !staticMode && inView && document.visibilityState === 'visible' && !deck?.open);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      inView = entries[0].isIntersecting && entries[0].intersectionRatio >= .15;
      update();
    }, {threshold:[0,.15]}).observe(entrance);
  }
  if (deck && 'MutationObserver' in window) {
    new MutationObserver(update).observe(deck,{attributes:true,attributeFilter:['open']});
  }
  document.addEventListener('visibilitychange',update);
  window.addEventListener('pageshow',update);
  if (reduced.addEventListener) reduced.addEventListener('change',update);
  else reduced.addListener?.(update);
  connection?.addEventListener?.('change',update);
  update();
})();
