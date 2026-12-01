/* Ville de Trois-Rivières – menu mobile, carrousel, filtres « À la une »
   JavaScript natif, sans bibliothèque. Amélioration progressive :
   sans JS, le menu est ouvert, le carrousel défile au doigt et toutes
   les actualités sont visibles. */

/* ---------- 1. Menu mobile ---------- */
(() => {
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('menu');
  if (!toggle || !menu) return;

  const close = () => { toggle.setAttribute('aria-expanded', 'false'); menu.classList.remove('is-open'); };

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    menu.classList.toggle('is-open', !open);
  });
  // Échap referme le menu et rend le focus au bouton
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) { close(); toggle.focus(); }
  });
})();

/* ---------- 2. Carrousel (pas de défilement automatique) ---------- */
(() => {
  const track = document.querySelector('.slider__track');
  const controls = document.querySelector('.slider__controls');
  if (!track || !controls) return;

  const slides = [...track.querySelectorAll('.slide')];
  const current = controls.querySelector('.slider__current');
  let index = 0;

  const goTo = (i) => {
    index = (i + slides.length) % slides.length;
    track.scrollTo({ left: slides[index].offsetLeft, behavior: 'smooth' });
  };

  controls.addEventListener('click', (e) => {
    const btn = e.target.closest('.slider__btn');
    if (btn) goTo(index + Number(btn.dataset.dir));
  });

  // Met à jour « 2 / 3 » quand on glisse au doigt
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        index = slides.indexOf(entry.target);
        current.textContent = String(index + 1);
      }
    });
  }, { root: track, threshold: 0.6 });
  slides.forEach((s) => io.observe(s));

  // Flèches du clavier quand le focus est dans le carrousel
  track.parentElement.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goTo(index + 1);
    if (e.key === 'ArrowLeft') goTo(index - 1);
  });

  controls.hidden = false;
})();

/* ---------- 3. Filtres + « Voir plus » ---------- */
(() => {
  const LIMITE = 6; // 2 lignes de 3 sur desktop

  const filters = document.querySelector('.filters');
  const status = document.querySelector('.filters__status');
  const moreBtn = document.querySelector('.more__btn');
  const cards = [...document.querySelectorAll('.card[data-cat]')];
  if (!filters || !cards.length) return;

  const buttons = [...filters.querySelectorAll('.chip')];
  const valid = buttons.map((b) => b.dataset.filter);
  let current = 'tout';
  let showAll = false;

  const matching = (key) => cards.filter((c) => key === 'tout' || c.dataset.cat === key);

  buttons.forEach((btn) => {
    const span = document.createElement('span');
    span.className = 'chip__count';
    span.textContent = ` (${matching(btn.dataset.filter).length})`;
    btn.append(span);
  });

  const render = (announce = true) => {
    const list = matching(current);
    const visible = showAll ? list : list.slice(0, LIMITE);

    cards.forEach((card) => { card.hidden = !visible.includes(card); });
    moreBtn.hidden = showAll || list.length <= LIMITE;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === current)));

    if (announce) {
      const label = buttons.find((b) => b.dataset.filter === current).firstChild.textContent.trim();
      const n = visible.length;
      status.textContent = current === 'tout'
        ? `${n} actualités affichées sur ${list.length}.`
        : `${label} : ${n} actualité${n > 1 ? 's' : ''} affichée${n > 1 ? 's' : ''}.`;
    }

    const url = new URL(window.location.href);
    if (current === 'tout') url.searchParams.delete('theme');
    else url.searchParams.set('theme', current);
    history.replaceState(null, '', url);
  };

  filters.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    current = btn.dataset.filter;
    showAll = false;
    render();
  });

  moreBtn.addEventListener('click', () => {
    const firstNew = matching(current)[LIMITE];
    showAll = true;
    render();
    if (firstNew) firstNew.querySelector('a').focus(); // focus sur le contenu ajouté
  });

  const fromUrl = new URLSearchParams(window.location.search).get('theme');
  if (valid.includes(fromUrl)) current = fromUrl;

  filters.hidden = false;
  render(false);
})();
