/* Institutional landing page; independent from the orchestration application. */
(() => {
  "use strict";
  const sections = Array.from(document.querySelectorAll(".essay-section"));
  const navLinks = Array.from(document.querySelectorAll(".essay-toc a"));
  const progress = document.getElementById("reading-progress");
  const progressCount = document.getElementById("progress-count");
  const resume = document.getElementById("resume");
  const key = "compute-commons:landing-reading:v1";
  let saved = {last: null, read: []};
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "null");
    if (parsed && typeof parsed === "object") saved = parsed;
  } catch (_) { /* Private browsing or blocked storage: reading still works. */ }
  const valid = n => Number.isInteger(n) && n >= 0 && n < sections.length;
  let last = valid(saved.last) ? saved.last : null;
  let read = new Set(Array.isArray(saved.read) ? saved.read.filter(valid) : []);
  let current = null;
  function persist() {
    try { localStorage.setItem(key, JSON.stringify({last, read:[...read]})); } catch (_) {}
  }
  function update() {
    progress.value = read.size;
    progressCount.textContent = read.size + " of " + sections.length;
    navLinks.forEach((link,i) => {
      if (current === i) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
      link.classList.toggle("is-read", read.has(i));
      link.setAttribute("aria-label", sections[i].querySelector("summary h3").textContent + (read.has(i) ? ", marked read" : ""));
    });
    if (last !== null) {
      resume.hidden = false;
      resume.href = "#" + sections[last].id;
      resume.dataset.section = String(last);
      resume.textContent = "Continue at " + sections[last].querySelector(".section-roman").textContent;
    } else resume.hidden = true;
  }
  function select(i, move, remember = true) {
    if (!valid(i)) return;
    const section = sections[i];
    section.open = true;
    current = i;
    if (remember) { last = i; persist(); }
    update();
    if (move) {
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => {
        section.querySelector("summary").focus({preventScroll:true});
        section.scrollIntoView({block:"start",behavior:reduced?"instant":"smooth"});
      });
    }
  }
  function chooseFromHash(move) {
    const id = location.hash.slice(1);
    const i = sections.findIndex(section => section.id === id);
    if (i >= 0) select(i, move);
    else { current = null; update(); }
  }
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-section], a[data-complete]");
    if (!a || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    if (a.hasAttribute("data-complete")) {
      const completed = Number(a.dataset.complete);
      if (valid(completed)) { read.add(completed); persist(); update(); }
    }
    if (a.hasAttribute("data-section")) {
      const i = Number(a.dataset.section);
      if (!valid(i)) return;
      e.preventDefault();
      const hash="#" + sections[i].id;
      if (location.hash !== hash) history.pushState(null, "", hash);
      select(i, true);
    }
  });
  sections.forEach((section,i) => {
    const summary = section.querySelector("summary");
    summary.addEventListener("click", () => {
      // The native details element toggles after the click.
      if (!section.open) { current=i; last=i; persist(); update(); }
      else if (current === i) { current=null; update(); }
    });
  });
  update();
  if (location.hash) chooseFromHash(true);
  else {current = 0; update();}
  addEventListener("hashchange", () => chooseFromHash(true));
  // Optional campaign: no fake URL or dead fundraising button in the preview.
  const giveth = document.getElementById("giveth-link");
  const pending = document.getElementById("giveth-pending");
  try {
    const exact = window.COMMONS_SITE_CONFIG?.givethUrl;
    if (typeof exact === "string" && exact.trim()) {
      const url = new URL(exact);
      if (url.protocol === "https:" && (url.hostname === "giveth.io" || url.hostname.endsWith(".giveth.io"))) {
        giveth.setAttribute("href", exact);
        giveth.hidden = false;
        pending.hidden = true;
      }
    }
  } catch (_) { /* Keep the campaign placeholder until a valid campaign is supplied. */ }
  let printOpen=null;
  addEventListener("beforeprint", () => {printOpen=sections.map(s=>s.open);sections.forEach(s=>s.open=true)});
  addEventListener("afterprint", () => {if(printOpen)sections.forEach((s,i)=>s.open=printOpen[i]);printOpen=null});
})();
