export default function start(signal) {
const addEventListener = (type, listener, options) => window.addEventListener(type, listener, { ...options, signal });
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Titres découpés en mots, chaque mot monte de sous sa ligne.
const splitTitles = reduceMotion ? [] : [...document.querySelectorAll('[data-split]')];
splitTitles.forEach((title) => {
  let index = 0;
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.ELEMENT_NODE) return walk(child);
      if (child.nodeType !== Node.TEXT_NODE || !child.textContent.trim()) return;
      const fragment = document.createDocumentFragment();
      child.textContent.split(/([^\S\u00a0]+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) return fragment.append(document.createTextNode(' '));
        const outer = document.createElement('span');
        const inner = document.createElement('span');
        outer.className = 'split-word';
        inner.textContent = part;
        inner.style.setProperty('--w', String(Math.min(index++, 14)));
        outer.append(inner);
        fragment.append(outer);
      });
      child.replaceWith(fragment);
    });
  };
  walk(title);
});

// Apparitions : seuls les éléments encore sous la ligne de flottaison sont mis en attente.
const motionItems = [...document.querySelectorAll('[data-motion], [data-reveal]')];
motionItems.forEach((item) => {
  if (!item.dataset.motion) item.dataset.motion = 'lift';
  const siblings = item.parentElement ? [...item.parentElement.children].filter((el) => el.matches('[data-motion], [data-reveal]')) : [];
  if (siblings.length > 1) item.style.setProperty('--i', String(Math.min(siblings.indexOf(item), 5)));
});

if (!reduceMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('motion-pending', 'split-pending');
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -7% 0px' });
  const below = (item) => item.getBoundingClientRect().top > window.innerHeight * 0.92;
  motionItems.forEach((item) => {
    if (below(item)) item.classList.add('motion-pending'); else item.classList.add('is-visible');
    observer.observe(item);
  });
  splitTitles.forEach((title) => {
    // Un titre déjà à l'écran n'est jamais caché : il se pose en restant lisible, même si la page
    // est capturée avant toute image d'animation (onglet en arrière-plan, robot, aperçu de lien).
    if (!below(title)) return title.classList.add('split-settle');
    title.classList.add('split-pending');
    observer.observe(title);
  });
} else {
  motionItems.forEach((item) => item.classList.add('is-visible'));
}

// Galeries de captures : la piste avance quand la page descend. En mouvement réduit, une rangée qu'on fait glisser.
const pins = [...document.querySelectorAll('[data-hscroll]')].map((section) => ({
  section,
  sticky: section.querySelector('.hscroll-sticky'),
  track: section.querySelector('[data-hscroll-track]'),
  bar: section.querySelector('.hscroll-progress i'),
  distance: 0,
}));

function measurePins() {
  pins.forEach((pin) => {
    const active = !reduceMotion && window.innerHeight >= 520;
    pin.section.classList.toggle('is-hscroll', active);
    // Hauteurs réelles de l'en-tête et du titre : les captures prennent la place qui reste.
    const header = document.querySelector('.portfolio-nav');
    const heading = pin.sticky.querySelector('.vues-tete');
    pin.sticky.style.setProperty('--pin-top', `${header ? header.offsetHeight : 86}px`);
    if (heading) pin.sticky.style.setProperty('--head-h', `${heading.offsetHeight}px`);
    const distance = active ? pin.track.scrollWidth - pin.sticky.clientWidth : 0;
    if (distance < 60) {
      pin.section.classList.remove('is-hscroll');
      pin.track.style.transform = '';
      pin.section.style.height = '';
      pin.distance = 0;
      return;
    }
    // La hauteur n'est jamais remise à zéro : la page raccourcirait d'un coup et le défilement sauterait en bas.
    pin.distance = distance;
    pin.stickyHeight = pin.sticky.offsetHeight;
    pin.stickyTop = parseFloat(getComputedStyle(pin.sticky).top) || 0;
    pin.section.style.height = `${distance + pin.stickyHeight}px`;
  });
}

// Parallaxe : un léger décalage vertical, posé sur la propriété translate pour ne pas
// écraser les transform déjà utilisés par les animations d'entrée.
const layers = reduceMotion ? [] : [...document.querySelectorAll('[data-parallax], [data-drift]')].map((el) => ({
  el,
  speed: Number(el.dataset.parallax || 0),
  drift: Number(el.dataset.drift || 0),
  shift: 0,
}));

const progress = document.querySelector('.scroll-progress');
let ticking = false;

function frame() {
  ticking = false;
  const vh = window.innerHeight;
  const max = document.documentElement.scrollHeight - vh;
  if (progress) progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;

  const pinRects = pins.map((pin) => (pin.distance ? pin.section.getBoundingClientRect() : null));
  const layerRects = layers.map((layer) => layer.el.getBoundingClientRect());

  pins.forEach((pin, i) => {
    const rect = pinRects[i];
    if (!rect) return;
    const ratio = Math.min(Math.max((pin.stickyTop - rect.top) / (rect.height - pin.stickyHeight), 0), 1);
    pin.track.style.transform = `translate3d(${(-ratio * pin.distance).toFixed(1)}px,0,0)`;
    if (pin.bar) pin.bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
  });
  layers.forEach((layer, i) => {
    const rect = layerRects[i];
    const top = rect.top - layer.shift;
    if (top > vh * 1.2 || top + rect.height < -vh * 0.2) return;
    const offset = top + rect.height / 2 - vh / 2;
    layer.shift = layer.drift ? -offset * layer.drift * 0.4 : offset * layer.speed;
    layer.el.style.translate = layer.drift ? `${layer.shift.toFixed(1)}px 0` : `0 ${layer.shift.toFixed(1)}px`;
    if (layer.drift) layer.shift = 0;
  });
}

function requestFrame() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(frame);
}

if (progress) {
  progress.style.width = '100%';
  progress.style.transformOrigin = 'left';
  progress.style.transform = 'scaleX(0)';
}
measurePins();
frame();
addEventListener('scroll', requestFrame, { passive: true });
let resizeTimer = 0;
addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { measurePins(); frame(); }, 120);
});
// Une capture qui arrive change la largeur de la piste : on remesure.
pins.forEach((pin) => pin.track.querySelectorAll('img').forEach((img) => {
  if (!img.complete) img.addEventListener('load', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { measurePins(); frame(); }, 60); }, { once: true });
}));
addEventListener('load', () => {
  measurePins();
  // Les sections épinglées changent de hauteur une fois mesurées : on recale l'ancre demandée.
  const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target && pins.some((pin) => pin.distance)) setTimeout(() => target.scrollIntoView({ behavior: 'instant' }), 0);
  frame();
});


}
