// Ikota Paper Co. Studio — small behaviours. The page reads fine without any of this.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Section entrances, once
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  $$('[data-reveal]').forEach((el) => io.observe(el));

  // The kit: three pages in one frame
  const pages = $$('.kit__frame img');
  const tabs = $$('[data-kit]');
  tabs.forEach((t) => t.addEventListener('click', () => {
    const k = Number(t.dataset.kit);
    pages.forEach((p, i) => p.classList.toggle('is-on', i === k));
    tabs.forEach((o) => o.setAttribute('aria-selected', String(o === t)));
  }));

  // Draw a card: one of the sixteen games, at random
  const btn = $('#draw-btn');
  const data = $('#games-data');
  if (btn && data) {
    const games = JSON.parse(data.textContent);
    const card = $('.draw__card'), img = $('#draw-img'), title = $('#draw-title'), hook = $('#draw-hook'), etsy = $('#draw-etsy');
    let last = 4;
    btn.hidden = false;
    btn.addEventListener('click', () => {
      let pick = last;
      while (pick === last) pick = Math.floor(Math.random() * games.length);
      last = pick;
      const g = games[pick];
      img.src = g.c; img.alt = `Cover of ${g.t}`;
      title.textContent = g.t; hook.textContent = g.h; etsy.href = g.e;
      if (!calm) { card.classList.remove('is-flip'); void card.offsetWidth; card.classList.add('is-flip'); }
    });
  }
})();
