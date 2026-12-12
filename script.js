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
