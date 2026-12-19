/* =========================================================
   Comportements du site.
   Pour l'instant une seule chose : faire apparaitre la
   barre de navigation des que l'on quitte la photo
   d'ouverture.
   ========================================================= */

const nav = document.getElementById('nav');

function updateNav() {
  // window.scrollY = nombre de pixels deja defiles depuis le haut.
  // Au-dela de 60, on ajoute la classe ; en deca, on la retire.
  nav.classList.toggle('is-scrolled', window.scrollY > 60);
}

// On appelle la fonction une premiere fois, au cas ou la page
// serait rechargee alors qu'on avait deja defile.
updateNav();

// Puis a chaque defilement.
// { passive: true } indique au navigateur qu'il peut continuer
// a faire defiler sans attendre notre code : le scroll reste fluide.
window.addEventListener('scroll', updateNav, { passive: true });


/* ---------------------------------------------------------
   LE LIEN ACTIF (2026-12-12) : le lien de la section visible
   s'allume dans la barre. La section active est la DERNIERE
   dont le haut a depasse le tiers superieur de l'ecran.
   Tout en bas de page, c'est la derniere section, meme si elle
   est trop courte pour atteindre cette ligne (Info).
   Le lien recoit aria-current="location" : le CSS s'en sert
   pour l'allumer, et un lecteur d'ecran annonce « page actuelle ».
   --------------------------------------------------------- */
const navLinks = [...document.querySelectorAll('.nav__link')]
  .filter(a => a.hash && document.querySelector(a.hash));

function updateActive() {
  const ligne = window.innerHeight / 3;
  let actif = navLinks[0];
  for (const a of navLinks) {
    if (document.querySelector(a.hash).getBoundingClientRect().top <= ligne) actif = a;
  }
  const enBas = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (enBas) actif = navLinks[navLinks.length - 1];

  navLinks.forEach(a => {
    if (a === actif) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}

if (navLinks.length) {
  updateActive();
  window.addEventListener('scroll', updateActive, { passive: true });
  window.addEventListener('resize', updateActive);
}


/* =========================================================
   Quiz : les questions en video.
   Fonctionnement : la video demarre seule quand elle est
   visible, s'arrete a la seconde `data-pause`, et les
   reponses apparaissent a cote. Une fois la reponse donnee,
   on affiche le verdict et la video reprend.
   ========================================================= */

// Les reponses de l'invite, question par question (true = bonne reponse).
// Servira plus tard a afficher le score final "You know us 4/5".
const storyAnswers = {};

document.querySelectorAll('.quiz').forEach(initQuiz);

function initQuiz(quiz) {
  const video   = quiz.querySelector('.quiz__video');
  const play    = quiz.querySelector('.quiz__play');
  const verdict = quiz.querySelector('.quiz__verdict');
  const answers = quiz.querySelectorAll('.quiz__answer');
  const replay  = quiz.querySelector('.quiz__replay');

  const pauseAt = parseFloat(quiz.dataset.pause);
  const goodOne = quiz.dataset.answer;
  let answered  = false;

  // Commun a toutes les questions : noter la reponse, barrer la mauvaise,
  // entourer le choix de l'invite et afficher le verdict.
  function revealAnswer(button) {
    const isRight = button.dataset.choice === goodOne;
    storyAnswers[quiz.id] = isRight;
    answers.forEach((b) => {
      b.disabled = true;
      if (b.dataset.choice !== goodOne) b.classList.add('is-wrong');
    });
    button.classList.add('is-picked');
    verdict.textContent = isRight ? quiz.dataset.right : quiz.dataset.wrong;
  }

  // Question sans video (variante `quiz--card`) : les reponses sont
  // disponibles tout de suite, et le reste de la fonction ne concerne pas
  // la video.
  if (!video) {
    quiz.classList.add('is-asking');
    answers.forEach((button) => button.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      revealAnswer(button);
      // La photo remplace le cadre, juste apres le verdict.
      setTimeout(() => quiz.classList.add('is-revealed'), 700);
    }));
    return;
  }

  // Tant que les reponses ne sont pas visibles, on ne peut pas les atteindre
  // au clavier non plus.
  answers.forEach((b) => { b.disabled = true; });

  // Lancement. Si le navigateur refuse (economie d'energie de l'iPhone),
  // on montre le bouton de secours pour que l'invite lance lui-meme.
  function start() {
    play.classList.add('is-gone');
    video.play().catch(() => play.classList.remove('is-gone'));
  }
  play.addEventListener('click', start);

  // Demarrage automatique quand la video est visible aux deux tiers.
  // Pas plus tot : elle s'arreterait sur la question avant que l'invite
  // soit arrive. S'il repart avant la question, la video se met en pause
  // et reprend a son retour.
  // Pour qui a demande moins d'animations dans son systeme, pas de demarrage
  // automatique : le bouton lecture est affiche a la place.
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (calm) {
    play.classList.remove('is-gone');
  } else {
    const observer = new IntersectionObserver(([entry]) => {
      const waiting = quiz.classList.contains('is-asking') && !answered;
      if (entry.isIntersecting && video.paused && !video.ended && !waiting) {
        start();
      } else if (!entry.isIntersecting && !video.paused) {
        video.pause();
      }
    }, { threshold: 0.66 });
    observer.observe(video);
  }

  // Surveillance de la lecture, a chaque image affichee par l'ecran.
  // Plus precis que l'evenement `timeupdate`, qui ne se declenche que
  // quatre fois par seconde : la pause tomberait trop tard.
  function watch() {
    if (answered || video.paused || video.ended) return;
    if (video.currentTime >= pauseAt) {
      video.pause();
      quiz.classList.add('is-asking');
      answers.forEach((b) => { b.disabled = false; });
      return;
    }
    requestAnimationFrame(watch);
  }
  video.addEventListener('play', () => requestAnimationFrame(watch));

  // Reponse de l'invite.
  answers.forEach((button) => {
    button.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      revealAnswer(button);

      // Un court temps pour lire le verdict, puis la suite de la video.
      setTimeout(() => video.play(), 1200);
    });
  });

  // A la fin : proposer de revoir la video, sans reposer la question.
  video.addEventListener('ended', () => { replay.hidden = false; });
  replay.addEventListener('click', () => {
    replay.hidden = true;
    video.currentTime = 0;
    video.play();
  });
}


/* ============================================================
   LA CARTE DE LA REGION
   Un marqueur ouvre sa bulle et ferme les autres. La bulle se ferme
   aussi au clic ailleurs et a la touche Echap. Rien de plus : pas de
   bibliotheque, pas de requete reseau, la carte est une simple image.
   ============================================================ */
(function () {
  const atlas = document.querySelector('.atlas');
  if (!atlas) return;

  const pins = atlas.querySelectorAll('.pin');
  const liste = document.querySelector('.legend');
  const MARGE = 8; // ecart minimal, en pixels, entre une bulle et le bord de l'ecran

  // Tous les boutons qui ouvrent une bulle : les marqueurs ET les noms de la liste.
  // Ils partagent aria-expanded, pour qu'on voie d'un coup lequel est ouvert.
  const declencheurs = () => document.querySelectorAll('[data-pin][aria-controls]');

  function fermerTout() {
    atlas.querySelectorAll('.tip').forEach(t => { t.hidden = true; });
    declencheurs().forEach(b => b.setAttribute('aria-expanded', 'false'));
  }

  // RECALE LA BULLE DANS L'ECRAN. Elle est centree sur son marqueur : pres
  // du bord de la carte, elle depassait de l'ecran sur telephone (Col des
  // Aravis : 30 px coupes a droite). On la decale juste ce qu'il faut ;
  // sa pointe, elle, reste sur le marqueur (variable --tip-shift en CSS).
  function recaler(bulle) {
    bulle.style.setProperty('--tip-shift', '0px');
    const r = bulle.getBoundingClientRect();
    const largeur = document.documentElement.clientWidth;
    let decalage = 0;
    if (r.left < MARGE) decalage = MARGE - r.left;
    else if (r.right > largeur - MARGE) decalage = (largeur - MARGE) - r.right;
    bulle.style.setProperty('--tip-shift', decalage + 'px');
  }

  // Ouvre (ou referme) la bulle d'un lieu, d'ou que vienne le clic.
  function basculer(nom) {
    const bulle = atlas.querySelector('#tip-' + nom);
    const dejaOuverte = !bulle.hidden;
    fermerTout();
    if (dejaOuverte) return;
    bulle.hidden = false;
    document.querySelectorAll('[data-pin="' + nom + '"]')
      .forEach(b => b.setAttribute('aria-expanded', 'true'));
    recaler(bulle);
    // Si la bulle n'est pas entierement visible (carte hors de l'ecran quand on
    // vient de la liste, ou bulle cachee sous la barre fixe quand le marqueur est
    // tout en haut), la page defile juste ce qu'il faut. Visible : rien ne bouge.
    const doux = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    bulle.scrollIntoView({ block: 'nearest', behavior: doux ? 'smooth' : 'auto' });
  }

  // Ordre des familles dans la liste, et rien d'autre a regler ici.
  const FAMILLES = ['wedding', 'restaurant', 'beach', 'hike', 'view', 'city', 'bike'];
  const famille = pin => FAMILLES.find(f => pin.classList.contains('pin--' + f)) || '';

  const ordonnes = [...pins]
    .filter(pin => atlas.querySelector('#tip-' + pin.dataset.pin))
    .sort((a, b) => FAMILLES.indexOf(famille(a)) - FAMILLES.indexOf(famille(b)));

  ordonnes.forEach(pin => {
    const nom = pin.dataset.pin;
    pin.setAttribute('aria-expanded', 'false');
    pin.setAttribute('aria-controls', 'tip-' + nom);
    pin.addEventListener('click', e => { e.stopPropagation(); basculer(nom); });

    // L'entree de la liste : la meme pastille que le marqueur, puis le nom.
    if (!liste) return;
    const li = document.createElement('li');
    const bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = 'legend__item';
    bouton.dataset.pin = nom;
    bouton.setAttribute('aria-expanded', 'false');
    bouton.setAttribute('aria-controls', 'tip-' + nom);

    const pastille = document.createElement('span');
    pastille.className = 'legend__dot legend__dot--' + famille(pin);
    pastille.setAttribute('aria-hidden', 'true');
    pastille.append(pin.querySelector('svg').cloneNode(true));

    const texte = document.createElement('span');
    texte.className = 'legend__name';
    texte.textContent = pin.getAttribute('aria-label');

    bouton.append(pastille, texte);
    bouton.addEventListener('click', e => { e.stopPropagation(); basculer(nom); });
    li.append(bouton);
    liste.append(li);
  });

  // Un clic dans la bulle ne doit pas la refermer : on veut pouvoir
  // cliquer le lien vers Maps.
  atlas.querySelectorAll('.tip').forEach(t => {
    t.addEventListener('click', e => e.stopPropagation());
  });

  // L'ecran tourne ou la fenetre change de taille : la bulle ouverte se recale.
  window.addEventListener('resize', () => {
    const ouverte = atlas.querySelector('.tip:not([hidden])');
    if (ouverte) recaler(ouverte);
  });

  document.addEventListener('click', fermerTout);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') fermerTout(); });
})();


/* ============================================================
   L'OUVERTURE : LE CIEL DE COEURS ET DE NOTES
   Transpose de maquette-animation.html (la REFERENCE). Le script
   ne fait que CONSTRUIRE la scene et reagir au geste : le
   mouvement lui-meme est entierement en CSS (section 4 de
   styles.css). Ne pas le remplacer par une boucle JavaScript.
   ============================================================ */
(function () {
  const sky = document.querySelector('.sky');
  if (!sky) return;
  const field = sky.querySelector('.sky__field');
  const content = sky.querySelector('.sky__content');

  /* --- Les figures : coeurs et notes de musique, or et noir. --- */
  function coeur(c) {
    return '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="' + c +
      '" d="M12 21.3 C12 21.3 2.3 14.6 2.3 8.5 C2.3 5.3 4.8 2.9 7.8 2.9 C9.7 2.9 11.3 3.9 12 5.4' +
      ' C12.7 3.9 14.3 2.9 16.2 2.9 C19.2 2.9 21.7 5.3 21.7 8.5 C21.7 14.6 12 21.3 12 21.3 Z"/></svg>';
  }
  function croche(c) {
    return '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g fill="' + c + '">' +
      '<ellipse cx="8.2" cy="18.1" rx="4.1" ry="3.2" transform="rotate(-22 8.2 18.1)"/>' +
      '<rect x="11.2" y="3.1" width="2" height="14.8"/>' +
      '<path d="M13.2 3.1 C17.4 4.8 19.6 6.9 19.6 10.4 C19.6 7.7 16.7 5.9 13.2 5.0 Z"/></g></svg>';
  }
  function doubleCroche(c) {
    return '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g fill="' + c + '">' +
      '<ellipse cx="6.1" cy="18.6" rx="3.8" ry="3" transform="rotate(-22 6.1 18.6)"/>' +
      '<ellipse cx="16.6" cy="16.8" rx="3.8" ry="3" transform="rotate(-22 16.6 16.8)"/>' +
      '<rect x="8.9" y="4.2" width="1.9" height="14"/><rect x="19.4" y="2.4" width="1.9" height="14"/>' +
      '<path d="M8.9 4.2 L21.3 2.4 L21.3 6.0 L8.9 7.8 Z"/></g></svg>';
  }

  // Les couleurs de la maquette validee. Ce sont des dessins, pas des
  // actions : l'or des boutons (--cosmos) n'est pas en jeu.
  const GOLD = '#B08D3F', INK = '#141414';
  // Plus d'or que de noir : le noir ponctue, il ne domine pas, sinon le ciel se salit.
  const MIX = [
    { f: coeur,        c: GOLD, w: 30 }, { f: coeur,        c: INK, w: 16 },
    { f: croche,       c: GOLD, w: 16 }, { f: croche,       c: INK, w: 9  },
    { f: doubleCroche, c: GOLD, w: 17 }, { f: doubleCroche, c: INK, w: 10 }
  ];
  const TOTALW = MIX.reduce((s, m) => s + m.w, 0);
  function figure() {
    let r = Math.random() * TOTALW;
    for (const m of MIX) { r -= m.w; if (r <= 0) return m.f(m.c); }
    return MIX[0].f(MIX[0].c);
  }

  /* --- Les medias. On essaie photo-01, video-01, photo-02... et on s'arrete
     au premier numero absent. Cesar ajoute ou retire une image en deposant
     ou supprimant un fichier : aucune liste a tenir a jour ici. --- */
  const DOSSIER = 'images/animation/';
  const MAX = 60;

  function existe(url) {
    return fetch(url, { method: 'HEAD' })
      .then(r => r.ok)
      .catch(() => false);
  }

  /* Les verifications partent EN MEME TEMPS, par lots de 20 numeros. La
     maquette les faisait une par une : une vingtaine d'allers-retours, soit
     12 s sur une 4G lente avant la moindre figure (mesure du 2026-12-19).
     La regle ne change pas : on s'arrete au premier numero absent. */
  const LOT = 20;
  function chercher(n) {
    const nn = String(n).padStart(2, '0');
    const p = DOSSIER + 'photo-' + nn + '.webp';
    const v = DOSSIER + 'video-' + nn + '.mp4';
    return existe(p).then(okP => okP ? { type: 'img', src: p }
      : existe(v).then(okV => okV ? { type: 'video', src: v, poster: DOSSIER + 'video-' + nn + '.jpg' } : null));
  }
  async function listeMedias() {
    const out = [];
    for (let debut = 1; debut <= MAX; debut += LOT) {
      const nums = [];
      for (let n = debut; n < debut + LOT && n <= MAX; n++) nums.push(n);
      const lot = await Promise.all(nums.map(chercher));
      for (const m of lot) {
        if (!m) return out;       // premier trou : on arrete
        out.push(m);
      }
    }
    return out;
  }

  const BASE = 13;              // = --speed dans styles.css, en secondes
  const LIBRES = 58;            // figures qui ne cachent rien
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const videos = [];

  /* L'ECART ENTRE LES PHOTOS (2026-12-19). Tirees au hasard, deux photos
     qui se suivent pouvaient partir du meme cote et se superposer. Chaque
     photo part desormais a 137,5 degres de la precedente (l'« angle d'or »,
     celui des graines de tournesol) : deux voisines ne se croisent jamais,
     et le cercle se remplit regulierement. Un leger jeu garde l'air naturel. */
  const ANGLE_OR = Math.PI * (3 - Math.sqrt(5));     // 137,5 degres
  const depart = Math.random() * Math.PI * 2;

  /* Un objet du ciel. `media` absent : une figure libre. */
  function objet(media, delay) {
    const porte = !!media;
    const o = document.createElement('div');
    o.className = 'sky__obj' + (porte ? '' : ' sky__obj--free');

    // On ecarte du centre. Les medias sont tenus PLUS LOIN que les
    // figures : une photo qui passe au milieu couvrirait les prenoms.
    const ang = porte
      ? depart + media.rang * ANGLE_OR + (Math.random() - 0.5) * 0.35
      : Math.random() * Math.PI * 2;
    const rad = porte ? 250 + Math.random() * 230 : 70 + Math.random() * 450;
    o.style.setProperty('--x', Math.round(Math.cos(ang) * rad) + 'px');
    o.style.setProperty('--y', Math.round(Math.sin(ang) * rad * 0.70) + 'px');
    o.style.animationDelay = delay + 's';

    const mark = document.createElement('span');
    mark.className = 'sky__mark';
    mark.style.animationDelay = delay + 's';
    const k = porte ? 1 : (0.6 + Math.random() * 0.9);
    mark.style.width = mark.style.height = (20 * k) + 'px';
    mark.style.margin = (-10 * k) + 'px 0 0 ' + (-10 * k) + 'px';
    mark.innerHTML = figure();
    o.appendChild(mark);

    if (porte) {
      const box = document.createElement('div');
      box.className = 'sky__media';
      box.style.animationDelay = delay + 's';

      if (media.type === 'video') {
        const vd = document.createElement('video');
        vd.muted = true; vd.loop = true; vd.playsInline = true;
        vd.setAttribute('muted', ''); vd.setAttribute('playsinline', '');
        vd.preload = 'none';           // chargee seulement quand elle sert
        vd.poster = media.poster;
        vd.src = media.src;
        box.appendChild(vd);
        videos.push(vd);
      } else {
        const im = document.createElement('img');
        im.alt = '';
        // Chargement progressif : les premieres tout de suite, les
        // suivantes en arriere-plan. Une image pas encore arrivee reste
        // une figure doree : l'animation n'attend personne.
        im.loading = media.rang < 4 ? 'eager' : 'lazy';
        im.decoding = 'async';
        // Image cassee : on retire la case, la figure doree reste.
        im.addEventListener('error', () => box.remove());
        im.src = media.src;
        box.appendChild(im);
      }
      o.appendChild(box);
    }
    return o;
  }

  (async function construire() {
    // 1. Les figures libres, TOUT DE SUITE : le ciel vit des le premier
    //    instant, sans attendre la liste des photos.
    let frag = document.createDocumentFragment();
    for (let i = 0; i < LIBRES; i++) frag.appendChild(objet(null, -Math.random() * BASE));
    field.appendChild(frag);

    // 2. Les photos et videos, des que la liste est connue.
    //    L'ordre des numeros EST l'ordre d'apparition.
    const medias = await listeMedias();
    frag = document.createDocumentFragment();
    medias.forEach((m, i) => {
      m.rang = i;
      frag.appendChild(objet(m, -(i / medias.length) * BASE));
    });
    field.appendChild(frag);
    brancher();
  })();

  /* --- LES VIDEOS NE JOUENT QU'EN APPROCHANT. Decoder plusieurs videos a la
     fois fait saccader les telephones, iOS en particulier. Au loin, ce n'est
     qu'une figure doree : il n'y a rien a jouer. --- */
  let ciel = true;              // l'ouverture est-elle a l'ecran ?
  function surveillerVideos() {
    if (reduced) return;        // scene figee : aucune video ne tourne
    setInterval(() => {
      for (const v of videos) {
        const r = v.getBoundingClientRect();
        const visible = ciel && r.width > 90 && r.bottom > 0 && r.top < innerHeight;
        if (visible && v.paused) v.play().catch(() => {});
        else if (!visible && !v.paused) v.pause();
      }
    }, 350);
  }

  function brancher() {
    surveillerVideos();

    /* LE CHAMP SUIT LA SOURIS ET LE DOIGT. Le point de fuite se deplace a
       contre-sens (les objets derivent dans le sens du geste, les proches
       plus vite : la parallaxe est calculee par le navigateur) et le champ
       glisse un peu. Le texte derive a l'oppose : il se pose DEVANT la scene.
       La boucle ne touche que DEUX elements, et s'arrete des que le
       mouvement est rattrape. */
    let tx = 0, ty = 0, cx = 0, cy = 0, running = false;

    function viser(X, Y) {
      if (reduced) return;
      const r = sky.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((X - r.left) / r.width  - 0.5) * 2));
      ty = Math.max(-1, Math.min(1, ((Y - r.top)  / r.height - 0.5) * 2));
      if (!running) { running = true; requestAnimationFrame(tick); }
    }
    function tick() {
      // Amortissement : le champ rattrape le geste au lieu d'y coller.
      // Ce retard donne une sensation de poids.
      cx += (tx - cx) * 0.075; cy += (ty - cy) * 0.075;
      sky.style.perspectiveOrigin = (50 - cx * 15) + '% ' + (50 - cy * 13) + '%';
      field.style.transform   = 'translate(' + (cx * 30) + 'px,' + (cy * 22) + 'px)';
      content.style.transform = 'translate(' + (cx * -7) + 'px,' + (cy * -5) + 'px)';
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) requestAnimationFrame(tick);
      else running = false;
    }
    sky.addEventListener('pointermove', e => viser(e.clientX, e.clientY));
    sky.addEventListener('touchmove', e => {
      if (e.touches[0]) viser(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    sky.addEventListener('pointerleave', () => {
      tx = 0; ty = 0;
      if (!running) { running = true; requestAnimationFrame(tick); }
    });

    // Le defilement pousse le voyage : le lecteur a l'impression de piloter.
    let anims = [];
    field.querySelectorAll('.sky__obj, .sky__mark, .sky__media').forEach(n => {
      if (n.getAnimations) anims = anims.concat(n.getAnimations());
    });
    let boost = 1, idle;
    addEventListener('scroll', () => {
      if (!ciel) return;
      boost = Math.min(3.4, boost + 0.5);
      anims.forEach(a => { a.playbackRate = boost; });
      clearTimeout(idle);
      idle = setTimeout(() => {
        boost = 1; anims.forEach(a => { a.playbackRate = 1; });
      }, 420);
    }, { passive: true });

    // On arrete tout quand l'ouverture sort de l'ecran : rien ne doit
    // tourner pour personne.
    new IntersectionObserver(([e]) => {
      ciel = e.isIntersecting;
      anims.forEach(a => { ciel ? a.play() : a.pause(); });
      if (!ciel) videos.forEach(v => v.pause());
    }, { threshold: 0 }).observe(sky);
  }
})();
