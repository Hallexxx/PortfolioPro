export default function start(signal) {
const addEventListener = (type, listener, options) => window.addEventListener(type, listener, { ...options, signal });
// Animations des fiches projet. La classe "vif" n'est posée que si le mouvement est accepté :
// sans elle, projets.css et le fichier de chaque application montrent tout, à plat.
(() => {
  const page = document.querySelector('.pj');
  if (!page) return;
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const all = (selector, from = page) => [...from.querySelectorAll(selector)];
  const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);
  if (!calme) document.documentElement.classList.add('vif');

  const header = document.querySelector('.portfolio-nav');
  const setHeader = () => page.style.setProperty('--tete', `${header.offsetHeight}px`);
  setHeader();

  const onFrame = []; // appelées à chaque image de défilement
  let waiting = false;
  const run = () => { waiting = false; onFrame.forEach((fn) => fn()); };
  const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(run); } };

  // Scènes épinglées et passages : --p de 0 à 1.
  const progress = new Map();
  if (!calme) {
    const pins = all('[data-pin]');
    const passes = all('[data-pass]');
    onFrame.push(() => {
      const top = header.offsetHeight;
      const view = innerHeight - top;
      pins.map((el) => [el, el.getBoundingClientRect(), el.firstElementChild]).forEach(([el, box, first]) => {
        const before = first.matches('.pin') ? 0 : first.offsetHeight; // un titre peut précéder la scène
        const p = clamp((top - box.top - before) / (box.height - before - view));
        progress.set(el, p);
        el.style.setProperty('--p', p.toFixed(4));
      });
      passes.map((el) => [el, el.getBoundingClientRect()]).forEach(([el, box]) => {
        const p = clamp((innerHeight - box.top) / (innerHeight + box.height));
        progress.set(el, p);
        el.style.setProperty('--p', p.toFixed(4));
      });
    });
  }

  // En vue ou non : lance et suspend ce qui tourne en boucle.
  const visible = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    target.classList.toggle('en-vue', isIntersecting);
    target.dispatchEvent(new CustomEvent('vue', { detail: isIntersecting }));
  }), { rootMargin: '-8% 0px' });

  // Vidéos de jeu : en boucle à l'écran, avec un bouton pour les arrêter.
  const PAUSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h3v12H3zM10 2h3v12h-3z" fill="currentColor"/></svg>';
  const PLAY = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z" fill="currentColor"/></svg>';
  all('[data-film]').forEach((film) => {
    const video = film.querySelector('video');
    const button = document.createElement('button');
    let stopped = calme;
    const draw = () => {
      button.innerHTML = stopped ? PLAY : PAUSE;
      button.setAttribute('aria-label', stopped ? film.dataset.play : film.dataset.pause);
    };
    const update = () => (stopped || !film.classList.contains('en-vue') ? video.pause() : video.play().catch(() => {}));
    button.type = 'button';
    button.addEventListener('click', () => { stopped = !stopped; draw(); update(); });
    film.addEventListener('vue', update);
    film.append(button);
    draw();
    visible.observe(film);
  });

  const press = (buttons, chosen) => buttons.forEach((button) => button.setAttribute('aria-pressed', String(button === chosen)));

  // Vidéo épinglée : le défilement la fait avancer. data-film-epingle donne [défilement, seconde], data-etapes les seuils des textes.
  all('[data-film-epingle]').forEach((section) => {
    const film = section.querySelector('video');
    const marks = JSON.parse(section.dataset.filmEpingle);
    const limits = JSON.parse(section.dataset.etapes);
    const steps = all('li', section);
    if (calme) { film.controls = true; return; }
    new IntersectionObserver(([entry], self) => {
      if (!entry.isIntersecting) return;
      self.disconnect();
      // Chargée en entier : on peut alors avancer et reculer partout, quel que soit l'hébergeur.
      fetch(film.currentSrc || film.src).then((answer) => answer.blob()).then((blob) => { film.src = URL.createObjectURL(blob); }).catch(() => {});
    }, { rootMargin: '100% 0px' }).observe(section);
    const follow = () => {
      const p = progress.get(section) ?? 0;
      const i = Math.max(1, marks.findIndex(([at]) => at >= p));
      const [[a, from], [b, to]] = [marks[i - 1], marks[i]];
      const time = from + ((p - a) / (b - a)) * (to - from);
      const now = limits.filter((limit) => p >= limit).length;
      steps.forEach((step, k) => step.classList.toggle('actif', k === now));
      if (film.readyState > 0 && !film.seeking && Math.abs(film.currentTime - time) > 0.02) film.currentTime = time;
    };
    onFrame.push(follow);
    film.addEventListener('seeked', follow);
    film.addEventListener('loadeddata', follow);
  });

  // Images superposées : le bouton choisi amène la sienne. data-pile donne la façon d'arriver.
  const ARRIVE = {
    soleil: (i) => { const at = ['24% 12%', '50% 46%', '78% 14%'][i]; return [`circle(0% at ${at})`, `circle(120% at ${at})`]; },
    portes: () => ['inset(0 50%)', 'inset(0 0%)'],
    couture: () => ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'],
  };
  all('[data-pile]').forEach((section) => {
    const views = all('img', section);
    const buttons = all('[data-vers]', section);
    const notes = all('li', section);
    let depth = 1;
    let shown = 0;
    let touched = false;
    const show = (i) => {
      if (i === shown) return;
      shown = i;
      press(buttons, buttons[i]);
      notes.forEach((note, k) => note.classList.toggle('actif', k === i));
      views.forEach((view, k) => view.classList.toggle('la', k === i));
      views[i].style.zIndex = String(++depth);
      if (calme) return;
      const [from, to] = ARRIVE[section.dataset.pile](i);
      views[i].animate([{ clipPath: from }, { clipPath: to }], { duration: 1100, easing: 'cubic-bezier(.32,.72,0,1)' });
    };
    buttons.forEach((button, i) => button.addEventListener('click', () => { touched = true; show(i); }));
    // Tant qu'on n'a rien choisi, le passage de la page les montre l'une après l'autre.
    if (!calme && section.dataset.pile === 'couture') onFrame.push(() => {
      const p = progress.get(section);
      if (!touched && p > 0 && p < 1) show(clamp(Math.floor((p - 0.3) / 0.45 * views.length), 0, views.length - 1));
    });
  });

  // Rideau ou lame : il suit le passage de la page tant qu'on n'y a pas touché.
  all('[data-ab]').forEach((pair) => {
    const range = pair.querySelector('input');
    const pull = (value) => { range.value = value; pair.style.setProperty('--x', `${value}%`); };
    let touched = false;
    range.addEventListener('input', () => { touched = true; pull(range.value); });
    if (!calme) onFrame.push(() => {
      const box = pair.getBoundingClientRect();
      if (!touched && box.top < innerHeight && box.bottom > 0) pull(Math.round(clamp((innerHeight - box.top) / (innerHeight + box.height) * 1.6 - 0.3) * 1000) / 10);
    });
  });

  // Vue à 360 degrés : changer de place.
  all('[data-vue]').forEach((button, _, buttons) => button.addEventListener('click', () => {
    press(buttons, button);
    button.closest('[data-regard]').regard?.montrer(button.dataset.vue);
  }));

  // Marginalia : filet d'or de la page, rayon, tampon, hélice.
  const gilt = page.querySelector('.fil-or');
  if (gilt) {
    onFrame.push(() => gilt.style.setProperty('--lu', clamp(scrollY / (document.documentElement.scrollHeight - innerHeight)).toFixed(4)));
    const cards = all('.fiches article');
    const spines = all('[data-dos]');
    spines.forEach((spine, index) => spine.addEventListener('click', () => {
      spines.forEach((other) => other.setAttribute('aria-pressed', String(other === spine)));
      cards.forEach((card, i) => card.classList.toggle('ouvert', i === index));
    }));
    page.querySelector('.fiches').classList.add('choix');
    const scene = page.querySelector('.dorure');
    onFrame.push(() => scene.classList.toggle('fini', (progress.get(scene) ?? 1) > 0.76));

    const canvas = page.querySelector('[data-adn]');
    const c = canvas.getContext('2d');
    const inks = ['#4d8a6e', '#b23a50', '#45609f', '#8a5aa8', '#b07a1e', '#2d7c86'];
    const genres = [0, 2, 1, 0, 3, 2, 2, 5, 1, 0, 4, 3, 1, 0, 2, 5, 0, 1, 4, 2, 3, 0, 1, 5, 2, 0];
    let turn = 0.6;
    let speed = 0;
    let drag = null;
    let raf = 0;
    const draw = () => {
      const ratio = Math.min(devicePixelRatio, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== Math.round(width * ratio)) { canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio); }
      c.setTransform(ratio, 0, 0, ratio, 0, 0);
      c.clearRect(0, 0, width, height);
      const radius = Math.min(width * 0.36, 150);
      const step = height / (genres.length - 3);
      genres.map((genre, i) => ({ genre, y: (i - 0.5) * step, a: turn + i * 0.42 }))
        .sort((one, two) => Math.sin(one.a) - Math.sin(two.a))
        .forEach(({ genre, y, a }) => {
          const x = Math.cos(a) * radius;
          const z = Math.sin(a);
          const middle = width / 2;
          c.lineWidth = 5;
          c.globalAlpha = 0.55 + Math.abs(x / radius) * 0.45;
          c.strokeStyle = inks[genre];
          c.beginPath(); c.moveTo(middle - x, y); c.lineTo(middle + x, y); c.stroke();
          c.globalAlpha = 1;
          [[x, z], [-x, -z]].sort((one, two) => one[1] - two[1]).forEach(([px, pz], front) => {
            c.fillStyle = front ? '#1b2036' : inks[genre];
            c.beginPath(); c.arc(middle + px, y, 9 + pz * 4, 0, 7); c.fill();
          });
        });
    };
    const spin = () => { turn += 0.006 + speed; speed *= 0.95; draw(); raf = requestAnimationFrame(spin); };
    canvas.addEventListener('vue', ({ detail }) => { cancelAnimationFrame(raf); if (detail && !calme) spin(); });
    canvas.addEventListener('pointerdown', (event) => { drag = event.clientX; canvas.setPointerCapture(event.pointerId); });
    canvas.addEventListener('pointermove', (event) => {
      if (drag === null) return;
      const move = (event.clientX - drag) * 0.004;
      drag = event.clientX;
      if (calme) { turn += move; draw(); } else speed = move * 1.5;
    });
    ['pointerup', 'pointercancel'].forEach((name) => canvas.addEventListener(name, () => { drag = null; }));
    draw();
    addEventListener('resize', draw);
    visible.observe(canvas);
  }

  // Redite : les papiers s'essuient.
  if (page.matches('.pj-redite')) {
    all('.voie').forEach((lane) => visible.observe(lane));
    const worlds = all('.monde');
    const squeegee = page.querySelector('.raclette');
    const stage = page.querySelector('.mondes');
    if (!calme) onFrame.push(() => {
      const at = progress.get(stage) * 4.5; // le dernier papier reste un instant
      let edge = -0.1;
      worlds.forEach((world, i) => {
        if (!i) return;
        const m = clamp((at - (i - 1) - 0.4) / 0.6);
        world.style.setProperty('--m', m.toFixed(4));
        if (m > 0 && m < 1) edge = m;
      });
      squeegee.style.setProperty('--rx', edge.toFixed(4));
    });
  }

  // Mine de rien : les regards suivent le pointeur, sauf un.
  const heads = all('[data-tete]');
  if (heads.length) {
    const pupils = heads.filter((head) => !('fixe' in head.dataset)).map((head) => [head, head.querySelector('.pupilles')]);
    const look = (x, y) => pupils.forEach(([head, eyes]) => {
      const box = head.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) return;
      const dx = x - box.x - box.width / 2;
      const dy = y - box.y - box.height * 0.43;
      const far = Math.hypot(dx, dy) || 1;
      const reach = Math.min(far / 60, 1) * 3.8;
      eyes.style.transform = `translate(${((dx / far) * reach).toFixed(2)}px,${((dy / far) * reach).toFixed(2)}px)`;
    });
    let next = null;
    addEventListener('pointermove', (event) => {
      if (!next) requestAnimationFrame(() => { look(...next); next = null; });
      next = [event.clientX, event.clientY];
    }, { passive: true });
    if (!calme && matchMedia('(hover: none)').matches) onFrame.push(() => look(innerWidth / 2, innerHeight * 0.35));
    heads.forEach((head) => head.addEventListener('pointerdown', () => {
      head.classList.add('pris');
      setTimeout(() => head.classList.remove('pris'), 700);
    }));
  }

  // À tâtons : picots sous le doigt, deux regards sur le labyrinthe, symboles jumeaux.
  const studs = page.querySelector('[data-picots]');
  if (studs) {
    const dots = [...studs.children].map((dot) => ({ dot, x: Number(dot.getAttribute('cx')), y: Number(dot.getAttribute('cy')), up: dot.classList.contains('leve') }));
    const feel = (x, y) => dots.forEach(({ dot, x: cx, y: cy, up }) => {
      const near = 1 - Math.hypot(cx - x, cy - y) / 5;
      dot.style.transform = near > 0 ? `scale(${1 + near * (up ? 0.14 : 1.1)})` : '';
    });
    studs.addEventListener('pointermove', ({ clientX, clientY }) => {
      const box = studs.getBoundingClientRect();
      feel(((clientX - box.x) / box.width) * 37, ((clientY - box.y) / box.height) * 21);
    });
    studs.addEventListener('pointerleave', () => feel(-99, -99));
    if (!calme) {
      const start = performance.now();
      const sweep = (now) => { // une main passe une fois sur la dalle
        const t = (now - start) / 1500;
        feel(-5 + t * 47, 15 + Math.sin(t * 5) * 2);
        if (t < 1) requestAnimationFrame(sweep); else feel(-99, -99);
      };
      requestAnimationFrame(sweep);
    }

    const scene = page.querySelector('[data-chemin]');
    const path = JSON.parse(scene.dataset.chemin);
    const tokens = all('[data-jeton]', scene);
    const lamp = scene.querySelector('[data-lampe]');
    if (!calme) onFrame.push(() => {
      const at = clamp((progress.get(scene) - 0.04) / 0.9) * (path.length - 1);
      const i = Math.min(Math.floor(at), path.length - 2);
      const part = clamp((at - i - 0.15) / 0.7);
      const ease = part * part * (3 - 2 * part);
      const [x, y] = [0, 1].map((k) => path[i][k] + (path[i + 1][k] - path[i][k]) * ease);
      tokens.forEach((token) => token.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`));
      lamp.setAttribute('cx', x);
      lamp.setAttribute('cy', y);
    });
    all('.chapitres li').forEach((row) => visible.observe(row));

    const signs = all('[data-signe]');
    const twin = (index) => signs.forEach((sign, i) => sign.classList.toggle('jumeau', i >> 1 === index >> 1));
    signs.forEach((sign, i) => sign.addEventListener('pointerenter', () => twin(i)));
    const block = page.querySelector('.signes');
    if (!calme) onFrame.push(() => {
      const box = block.getBoundingClientRect();
      const p = (innerHeight * 0.8 - box.top) / box.height;
      if (p > 0 && p < 1.2 && !block.matches(':hover')) twin(clamp(Math.floor(p * 6), 0, 5) * 2);
    });
  }

  // Sourdine : durées réelles des vibrations de l'app.
  const watches = page.querySelector('[data-montres]');
  if (watches) {
    const LENGTH = { L: 450, C: 120 };
    const GAP = 140;
    const wait = (ms) => new Promise((done) => setTimeout(done, ms));
    const play = async (mark, motif, body) => {
      if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.([...motif].flatMap((pulse) => [GAP, LENGTH[pulse]]).slice(1));
      const teeth = [...mark.children];
      teeth.forEach((tooth) => tooth.classList.remove('fait'));
      mark.classList.add('joue');
      for (const [i, pulse] of [...motif].entries()) {
        await wait(GAP);
        teeth[i].classList.add('fait');
        if (!calme) body.classList.add('vibre');
        await wait(LENGTH[pulse]);
        body.classList.remove('vibre');
      }
      mark.classList.remove('joue');
    };

    const words = JSON.parse(watches.dataset.montres);
    const [julie, nora] = all('.montre', watches);
    const place = julie.querySelector('.lieu');
    const status = watches.querySelector('.consigne');
    const received = nora.querySelector('.recu');
    let round = 0;
    nora.querySelector('.heure').textContent = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    watches.classList.add('pret');

    const send = (button) => {
      round += 1;
      place.textContent = words.place;
      const mark = button.querySelector('.empreinte').cloneNode(true);
      mark.className = `empreinte ${button.className}`;
      received.querySelector('.empreinte').replaceWith(mark);
      received.querySelector('strong').textContent = button.textContent;
      nora.classList.add('recoit');
      status.textContent = words.sent;
      play(mark, button.dataset.motif, nora);
    };
    const signals = all('.grille button', julie);
    signals.forEach((button) => button.addEventListener('click', () => send(button)));
    all('[data-reponse]', nora).forEach((button) => button.addEventListener('click', async () => {
      const answer = words[button.dataset.reponse];
      nora.classList.remove('recoit');
      place.textContent = answer;
      status.textContent = `${answer}. ${words.done}`;
      navigator.vibrate?.(LENGTH.C);
      if (!calme) julie.classList.add('vibre');
      await wait(LENGTH.C);
      julie.classList.remove('vibre');
      signals[0].focus({ preventScroll: true });
    }));
    // Une première démonstration, pour montrer que la montre de Julie se touche.
    if (!calme) setTimeout(() => { if (!round) { send(signals[0]); } }, 1600);

    all('.signaux button').forEach((button) => {
      let busy = false;
      button.addEventListener('click', async () => {
        if (busy) return;
        busy = true;
        const mark = button.querySelector('.empreinte');
        await play(mark, button.dataset.motif, mark);
        busy = false;
      });
    });
    const nap = page.querySelector('.sieste');
    const moments = all('li', nap);
    if (!calme) onFrame.push(() => {
      const p = clamp(((progress.get(nap) ?? 0) - 0.28) * 2.1);
      moments.forEach((moment, i) => {
        const reached = p > i * 0.25;
        if (reached && !moment.classList.contains('atteint')) {
          const mark = moment.querySelector('.empreinte');
          if (mark) play(mark, i === 1 ? 'LL' : 'C', mark);
        }
        moment.classList.toggle('atteint', reached);
      });
    });
  }

  // Sellerine : places et harmonies.
  const cabin = page.matches('.pj-sellerine') && page.querySelector('[data-regard]');
  if (cabin) {
    const seats = all('[data-place]', cabin);
    const tones = all('[data-ton]', cabin);
    const on = (buttons) => buttons.find((button) => button.getAttribute('aria-pressed') === 'true');
    [seats, tones].forEach((group) => group.forEach((button) => button.addEventListener('click', () => {
      press(group, button);
      cabin.regard?.montrer(`/projets/sellerine/pano-${on(seats).dataset.place}-${on(tones).dataset.ton}.webp`);
    })));
  }

  // Praetor : l'affirmation de trop, puis la pièce qui la dément. La balance suit.
  const trial = page.querySelector('[data-contredire]');
  if (trial) {
    const said = all('[data-dit]', trial);
    const papers = all('[data-piece]', trial);
    const word = trial.querySelector('.mot');
    const refuse = (button, text) => {
      word.textContent = text;
      if (!calme) button.animate([0, -7, 6, -4, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 360 });
    };
    const step = (n) => {
      trial.dataset.etape = n;
      said.forEach((button) => { button.disabled = n > 0; });
      papers.forEach((button) => { button.disabled = n !== 1; });
      word.textContent = '';
    };
    step(0);
    said.forEach((button) => button.addEventListener('click', () => {
      if (button.dataset.dit !== '1') { refuse(button, trial.dataset.non); return; }
      step(1);
      papers[0].focus({ preventScroll: true });
    }));
    papers.forEach((button) => button.addEventListener('click', () => {
      if (button.dataset.piece !== '3') { refuse(button, trial.dataset.pas); return; }
      step(2);
      trial.querySelector('[data-reprendre]').focus({ preventScroll: true });
    }));
    trial.querySelector('[data-reprendre]').addEventListener('click', () => { step(0); said[0].focus({ preventScroll: true }); });
  }

  // Nidovya VR : les dangers de la pièce.
  const hunt = page.querySelector('[data-chasse]');
  if (hunt) {
    const spots = all('[data-danger]', hunt);
    const notes = all('li', hunt);
    const count = hunt.querySelector('.compte');
    const every = hunt.querySelector('[data-tout]');
    const label = every.textContent;
    const say = (text) => {
      const n = spots.filter((spot) => spot.classList.contains('vu')).length;
      count.textContent = n === spots.length ? hunt.dataset.fini : `${hunt.dataset.compte.replace('{n}', n)}. ${text}`;
      every.textContent = n === spots.length ? every.dataset.encore : label;
    };
    const find = (i, on) => { spots[i].classList.toggle('vu', on); notes[i].classList.toggle('vu', on); };
    spots.forEach((spot, i) => spot.addEventListener('click', (event) => { event.stopPropagation(); find(i, true); say(''); }));
    hunt.querySelector('.chasse-piece').addEventListener('click', () => say(hunt.dataset.rien));
    every.addEventListener('click', () => { const all6 = spots.every((spot) => spot.classList.contains('vu')); spots.forEach((_, i) => find(i, !all6)); say(''); });
    say('');

    // La journée : l'heure avance avec la page, chaque moment s'ouvre depuis l'horloge.
    const day = page.querySelector('[data-journee]');
    const times = JSON.parse(day.dataset.journee);
    const moments = all('li', day);
    const clock = day.querySelector('.horloge');
    const setTime = (minutes) => { clock.style.setProperty('--h', `${minutes / 2}deg`); clock.style.setProperty('--m', `${minutes * 6}deg`); };
    setTime(times[0]);
    if (!calme) onFrame.push(() => {
      const at = Math.min(progress.get(day) * (times.length - 0.4), times.length - 1);
      const i = Math.floor(at);
      const part = clamp((at - i - 0.35) / 0.65);
      const ease = part * part * (3 - 2 * part);
      setTime(times[i] + (i + 1 < times.length ? (times[i + 1] - times[i]) * ease : 0));
      moments.forEach((moment, k) => {
        moment.style.setProperty('--ouvre', k <= i ? 1 : k === i + 1 ? ease.toFixed(4) : 0);
        moment.classList.toggle('actif', k === (ease > 0.5 ? i + 1 : i));
      });
    });

    // Le rythme : la moyenne des derniers intervalles, l'aiguille au milieu entre 100 et 120.
    const beat = page.querySelector('[data-rythme]');
    const [idle, slow, good, fast, unit] = JSON.parse(beat.dataset.mots);
    const reading = beat.querySelector('.mesure');
    const needle = beat.querySelector('.aiguille');
    const taps = [];
    reading.textContent = idle;
    beat.querySelector('.appui').addEventListener('click', () => {
      const now = performance.now();
      if (taps.length && now - taps.at(-1) > 2000) taps.length = 0;
      taps.push(now);
      if (taps.length > 6) taps.shift();
      if (taps.length < 3) { reading.textContent = idle; beat.classList.remove('bon'); return; }
      const rate = Math.round((60000 * (taps.length - 1)) / (taps.at(-1) - taps[0]));
      needle.style.transform = `rotate(${clamp((rate - 110) * 1.8, -88, 88)}deg)`;
      beat.classList.toggle('bon', rate >= 100 && rate <= 120);
      reading.textContent = `${rate} ${unit}. ${rate < 100 ? slow : rate > 120 ? fast : good}`;
    });
  }

  // Démontoir : l'établi 3D, les cotes, la décision.
  const bench = page.querySelector('[data-etabli]');
  if (bench) {
    new IntersectionObserver(([entry], self) => {
      if (!entry.isIntersecting) return;
      self.disconnect();
      import('./etabli.js').then(({ default: start }) => start(bench, calme)).catch((error) => { console.error(error); bench.classList.add('sans-3d'); });
    }, { rootMargin: '40% 0px' }).observe(bench);

    const gaps = page.querySelector('[data-ecarts]');
    const versions = all('[data-v]', gaps);
    const turn = (v) => { versions.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.v === v))); gaps.classList.toggle('en-v1', v === '1'); };
    versions.forEach((button) => button.addEventListener('click', () => { gaps.dataset.choisi = '1'; turn(button.dataset.v); }));
    if (!calme) onFrame.push(() => {
      if (gaps.dataset.choisi) return;
      const box = gaps.getBoundingClientRect();
      if (box.top < innerHeight && box.bottom > 0) turn(box.top + box.height / 2 > innerHeight * 0.72 ? '1' : '2');
    });

    const choice = page.querySelector('[data-decision]');
    const [approve, solve, again, stamp, note, word] = ['[data-valider]', '[data-traiter]', '[data-reprendre]', '.tampon', '.note', '.revue-mot'].map((selector) => choice.querySelector(selector));
    approve.addEventListener('click', () => {
      if (!note.classList.contains('traitee')) {
        word.textContent = choice.dataset.refus;
        if (!calme) note.animate([0, -9, 8, -6, 4, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 420 });
        return;
      }
      approve.hidden = true;
      stamp.hidden = again.hidden = false;
      word.textContent = '';
      again.focus({ preventScroll: true });
      if (!calme) stamp.animate([{ transform: 'rotate(-6deg) scale(2.4)', opacity: 0 }, { transform: 'rotate(-6deg) scale(1)', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.5,0,.1,1)' });
    });
    solve.addEventListener('click', () => { note.classList.add('traitee'); solve.disabled = true; word.textContent = choice.dataset.libre; approve.focus({ preventScroll: true }); });
    again.addEventListener('click', () => { note.classList.remove('traitee'); solve.disabled = approve.hidden = false; stamp.hidden = again.hidden = true; word.textContent = ''; approve.focus({ preventScroll: true }); });
  }

  run();
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', () => { setHeader(); ask(); });
})();

}
