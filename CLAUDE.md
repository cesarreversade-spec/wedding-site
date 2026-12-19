# CLAUDE.md — Site de mariage Cesar & Brooke

> Fichier de contexte du projet. Claude Code doit le lire au démarrage de chaque session
> et le METTRE A JOUR apres chaque decision validee (voir la section "Entretien de ce fichier").

---

## 1. Le projet en une phrase

Site web statique (HTML / CSS / JavaScript) pour le mariage de **Cesar Reversade** et
**Brooke Lanziner**, le **28 aout 2027** a **La Ferme de Gy, 307 route du Thovey, 74210 Giez**
(Haute-Savoie, France).

- Page unique avec defilement et barre de navigation fixe.
- Contenu **entierement en anglais**. Les echanges avec Cesar se font **en francais**.
- Hebergement actuel : GitHub Pages (`cesarreversade-spec.github.io/wedding-site`), **lien non partage**.
  Mise en ligne finale prevue **une fois le site termine a 100 %**, avec un **nom de domaine achete**
  (sans accent, du type `cesarandbrooke.com`), probablement chez **Cloudflare** : domaine +
  Cloudflare Pages gratuit, qui accepte un depot prive. Decision du 2026-12-06.
  **Attention : un domaine ne rend PAS le depot prive.** Ce sont deux reglages independants.
- Chaque invite recoit un lien personnel vers le site.

---

## 2. Qui est Cesar, et comment travailler avec lui

Cesar **n'est pas developpeur**. Il travaille sous **Windows**, dans VS Code avec Live Server.

Regles de collaboration, non negociables :

1. **Expliquer avant d'agir.** Annoncer ce qui va etre fait et pourquoi, puis le faire.
2. **Petites etapes.** Une seule chose a la fois. Jamais trois fichiers refondus d'un coup.
3. **Valider chaque etape** avant de passer a la suivante. Attendre son retour.
4. **Ne pas aller trop vite.** C'est une demande explicite et repetee.
5. **Commenter le code en francais**, meme si le contenu du site est en anglais.
6. Expliquer le vocabulaire technique a la premiere occurrence.
7. Utiliser le **mode plan** pour toute modification touchant plusieurs fichiers.

---

## 3. Exigences de qualite

Cesar n'est pas codeur, mais il est exigeant sur le resultat :

- Le site doit etre **beau**, soigne, artistique. Pas un template generique.
- **Fluide** : animations discretes, chargement rapide, aucun a-coup au defilement.
- **Mobile d'abord dans les faits** : la majorite des invites ouvriront le lien sur telephone.
- Accessible : contrastes suffisants, navigation clavier, respect de `prefers-reduced-motion`.

---

## 4. Direction artistique — GELEE, ne pas modifier sans accord explicite

### 4.1 Palette — « NOIR ET OR SUR CREME », choix de Cesar du 2026-12-19

**Tout le fond est creme**, barre de navigation et page RSVP comprises. **Plus aucun fond noir.**
Les ecritures sont **en noir et en or**. (Cesar : « je n'aime pas qu'il y ait des sections noires
et des sections blanc creme [...] l'ecriture en noir et en or ».)

Les cinq variables gardent leurs NOMS historiques :

| Variable CSS | Code | Role |
|---|---|---|
| `--chalk`    | `#F8F4EC` | Le fond, partout. |
| `--linen`    | `#F8F4EC` | Sections alternees : **le meme creme**. Pas de second ton : deux fonds presque pareils se lisent comme une erreur (lecon des deux noirs, 2026-12-12). |
| `--sage`     | `#B89A52` | Filets, separateurs, pictogrammes : or. |
| `--pine`     | `#141414` | Titres et texte courant ; texte pose sur les boutons or. |
| `--cosmos`   | `#BE9433` | **Ce qui se clique** : aplats or des boutons (texte noir dessus), soulignement des liens, lien actif du menu. |
| `--ink-soft` | `#86682A` | **L'or des ecritures** : sur-titres, etiquettes du formulaire, « & » et phrase de la date limite du hero (la date elle-meme en noir 600), « Watch closely… », mention OpenStreetMap. |

**Pourquoi deux ors.** L'or des boutons `#BE9433` ne fait que **2,6:1** de contraste en texte sur
le creme : illisible. L'or des ecritures `#86682A`, plus fonce, fait **4,75:1** (seuil 4,5).

**Entorse assumee a l'ancienne regle « la couleur d'accent = uniquement ce qui se clique »**,
a la demande de Cesar. Ce qui distingue encore l'action : elle est en **aplat** or (boutons,
reponses du Quiz) ou **soulignee** d'or (liens) ; l'or des ecritures est du texte nu, plus fonce,
en petites capitales ou en italique.

Le texte des boutons or est en `#141414`, jamais en creme (illisible).

Les **cadres des questions 2 a 4 du Quiz restent noirs** (`--pine`), texte creme : ce sont des
caches a reveler, comme dans la version d'origine. Seuls elements noirs du site, **confirmes
par Cesar le 2026-12-19**.

Exceptions assumees : boutons **Accept (vert) / Decline (rouge)** du RSVP (2026-12-06), et
**familles de marqueurs de la carte** (couleurs **conservees** par Cesar le 2026-12-19).

Palettes precedentes, en commentaire en tete de `styles.css` :
- **Origine (2026-09)** : chalk `#F7F2E6`, linen `#E8E0D0`, sage `#8E9C7C`, pine `#2F3E33`,
  cosmos `#D0708A` (rose).
- **« Gold on Black » (essai du 2026-12-12)** : tout le site sur fond noir.
- **« Banded » (2026-12-19, quelques heures)** : bandes creme et bandes noires alternees.

Pistes ecartees, ne pas reproposer : dore / jaune des foins avec le rose (querelle), mauve
sauvage (trop froid), palette pierre-bois-sapin seule (trop terne), **tout en noir** (Gold on
Black), **alternance de bandes creme et noires** (Banded : Cesar n'aime pas l'alternance).

### 4.2 Typographies

Google Fonts, gratuites :

- **Cormorant Garamond** — graisses 300 et 400, plus les italiques. Titres, prenoms, chiffres.
- **Jost** — graisses 300 et 400. Texte courant, navigation, formulaires.
  **Graisse 600 ajoutee le 2026-12-12, reservee a la MISE EN EVIDENCE** : le lieu ouvert
  dans la liste de la carte, les boutons Accept / Decline, le lien actif du menu, la date
  limite du hero (« 30 April 2027 »). Pas de 600 dans le texte courant.

Pas de police script ou manuscrite. Les touches "ecrites a la main" se font avec
**l'italique de Cormorant Garamond**.

---

## 5. Structure du site

Ordre des sections, valide :

1. **Wedding** — accueil : le **ciel de coeurs et de notes** (voir 5.1). Prenoms (**« Brooke & Cesar »**,
   dans cet ordre), date, **heure**, lieu, bouton RSVP. Court et fort.
2. ~~**Schedule**~~ — **SUPPRIMEE le 2026-12-06.** Voir le journal. Son contenu utile
   (le traiteur, le groupe) est passe dans **Info** ; l'horaire est passe dans le hero ;
   la bande *Then / Today* et le bloc *The stage* ont ete supprimes sans remplacement.
3. **Quiz** (anciennement Our Story, renomme le 2026-10-03, ancre `#quiz`) — cinq questions interactives sur l'histoire du couple.
   **Au 2026-12-19** : 1 *What will Cesar do next?* (video du ponton) ; 2 *Brooke's favorite animal*
   (vaches) ; 3 *Who carries the groceries?* ; 4 *Who handles spicy food the best?* (`spicy.jpg`,
   « Not Cesar, lol ») ; 5 *Who likes to dance with the Chinese?* (video `china-dance.mp4`, pause a
   5 s, Brooke apparait au zoom). La question *For once, can't you just do what I say!* a ete
   **retiree** (Cesar : « pas drole »). Les deux videos ouvrent et ferment le quiz, chacune sur sa
   ligne ; les trois cartes entre elles (la derniere seule sur sa ligne sur ordinateur). **Le dessin au crayon n'y sert plus de fond** : voir 5.2.
   Sur-titre « How well do you know us as a couple? » (equilibre sur deux lignes en mobile
   par `text-wrap: balance`). **Pas d'intro** : le quiz demarre sous le filet (2026-12-12).
4. **Explore** (ex Travel, renomme le 2026-12-06, ancre `#explore`, sur-titre « Places we like »)
   — une seule chose : la **carte illustree de la region** et sa legende. Le bandeau photo,
   la vignette de carte et le tableau des distances ont ete retires ; ces informations
   sont passees dans Info, ligne *The journey*.

   **Marqueurs, au 2026-12-12 (12, en 7 familles)** — textes ecrits par Brooke :

   | Famille (variable CSS) | Marqueurs |
   |---|---|
   | The wedding (`--fam-wedding`) | La Ferme de Gy |
   | Restaurant (`--fam-restaurant`) | Le Balcon du Lac, Le Bon Wagon, Creperie Les Filles en A, Les Jardins du Taillefer |
   | Beach (`--fam-beach`) | The secret beach (Talloires) |
   | Hike (`--fam-hike`) | La Tournette, Col de la Cochette |
   | Viewpoint (`--fam-view`) | Le Semnoz, Col des Aravis |
   | Towns & sights (`--fam-city`) | Annecy |
   | Cycling (`--fam-bike`, bleu ardoise `#64829E`, pictogramme creme) | Cycling the lake (voie verte a Sevrier) |

   Regles de la carte :
   - **Position INDICATIVE** (decision de Cesar, 2026-12-12, qui remplace la consigne de
     Brooke « ne pas deplacer ») : on part des coordonnees GPS reelles (longitude lineaire
     sur 5.939-6.597, latitude en Mercator sur 45.720-45.940), puis on **decale un marqueur
     si necessaire pour qu'il ne chevauche pas un voisin**. Seul impose : le lien
     *Open in Maps* doit mener au VRAI lieu. Decales a ce jour : presque tous, pour ne pas
     se chevaucher ET ne pas cacher les noms de villages (Annecy, Sevrier, Saint-Jorioz,
     Talloires, Duingt, Menthon-Saint-Bernard, Montmin, Semnoz, Saint-Eustache,
     Entrevernes, Giez). Seul « Lathuile » reste a demi cache par le Taillefer.
   - **Sur ordinateur, un marqueur reste a au moins 30 unites (sur 1600) d'un nom de
     village** ; 38 pour la Ferme de Gy, plus grosse. Les boites des noms se mesurent
     dans Chrome sur `carte-region.svg` (`getBBox`). Sur telephone, les noms font 3 px
     de haut : illisibles de toute facon, seul l'ecart entre marqueurs y compte.
   - **Ecart minimal entre deux centres : 20 px sur une carte de telephone (327 x 157 px).**
     Les pastilles font 18 px : en dessous, elles se recouvrent et le doigt ouvre la mauvaise.
     A verifier pour tout nouveau marqueur.
   - Le marqueur *Cycling the lake* designe la piste entiere, pas un lieu : point choisi sur
     la voie verte a Sevrier, cote Annecy.
   - Les familles de la legende ne prennent **jamais le cosmos** (sauf le mariage, qui est
     un lieu cliquable comme les autres mais garde sa couleur historique).
   - Le marqueur ouvert passe au-dessus de ses voisins (`z-index` sur `aria-expanded`).
   - **La legende est une LISTE CLIQUABLE des lieux**, sous la carte (a cote au-dela de
     1360 px). Elle est **construite par `script.js`** a partir des marqueurs, triee par
     famille : ajouter un lieu = ajouter un bouton `.pin` et sa bulle `.tip`, la liste suit
     seule. Toucher un nom ouvre la bulle et ramene la carte a l'ecran.
     **Texte normal, sans soulignement rose** (choix de Cesar, entorse assumee a 4.1).
   - Une bulle qui depasserait du bord de l'ecran est recalee par `script.js` (variable
     CSS `--tip-shift`) ; sa pointe reste sur le marqueur.
5. **Info** (anciennement Q&A, renomme le 2026-12-06, ancre `#info` ; affiche INFO dans le menu, qui passe tout en majuscules) — **liste d'informations pratiques, une par ligne**, a completer au fur et a mesure.
   Forme : vignette **carree** a gauche, titre + texte + lien a droite, filet sage entre les lignes.
   **Pleine largeur de la colonne (1080 px)**, et non 640 px comme les autres sections.
   Ajouter une information = copier un `<li class="infoitem">`, rien d'autre a redessiner.
   Ordre valide le 2026-12-06, du plus utile au plus agreable :
   1. *The journey to La Ferme de Gy* (acces, parking ; 4 reperes a pictogrammes)
   2. *What to wear* (pas de dress code)
   3. *The band* (The Honeyrunners + lien Spotify)
   4. *The little ones* (enfants bienvenus)
   5. *The table* (traiteur local et bio, **sans nom ni lien** : voir le journal)
   Ancienne redaction :
   *The little ones* (enfants bienvenus, ages a donner au RSVP, babysitters au-dessus de 3 ans,
   salle calme avec films), illustree par `little-ones.svg`.
   La classe `.infoitem__figure--empty` reste disponible pour une information sans image :
   un aplat creme borde de sage, qui tient l'alignement sans ressembler a une erreur.
   A venir : dress code, hebergement, questions diverses.

Regles de navigation :

- Barre fixe en haut, **fond creme** (`--chalk`) en permanence, liens noirs. Bordure basse qui
  apparait au defilement (classe `is-scrolled`, geree dans `script.js`). Elle a ete noire
  quelques heures le 2026-12-19 (palette Banded), puis remise en creme a la demande de Cesar.
- Lien actif surligne selon la section visible. **Construit le 2026-12-12** (il etait annonce
  ici mais n'existait pas) : `script.js` pose `aria-current="location"` sur le lien de la
  derniere section dont le haut a depasse le tiers de l'ecran ; en bas de page, Info.
  Style : or `--cosmos`, **Jost 600** et fin soulignement. Chaque lien reserve la largeur
  de sa version grasse (`data-label`), pour que les autres ne se decalent pas.
- ~~Menu burger sous 860 pixels.~~ **N'existe pas dans le code** (constate le 2026-12-19) :
  sur telephone, les quatre liens tiennent sur la barre.
- **Le RSVP ne figure PAS dans la barre de navigation.** Un seul bouton, dans la section Wedding.
- Pas de galerie photo separee : les photos sont reparties dans les sections.
- Pied de page : email de contact et numero pour le jour J.

### 5.1 Ouverture — le ciel de coeurs et de notes (validee le 2026-12-19)

**REECRITE le 2026-12-19.** L'ouverture en deux volets (photo verticale a gauche, texte a droite)
**n'existe plus**, ni son CSS (`.hero__photo`, `.hero__panel`, `.button--rsvp`).

**Principe.** On avance sans fin dans le creme du site. Au loin, une poussiere de coeurs et de
notes de musique, en or et en noir ; en approchant, certaines figures **se revelent etre nos
photos et nos videos**. Le texte (prenoms, date, lieu, RSVP) reste au centre, devant la scene.

**REFERENCE : `maquette-animation.html`, a la racine.** C'est la que l'on experimente si
l'animation doit evoluer, AVANT de toucher au site. Elle n'est pas liee depuis le site.

**Les trois reglages retenus par Cesar** (maquette du 2026-12-19) :
1. **Vitesse** : rapide a l'origine (11 s par traversee), **ralentie a 13 s** le meme jour
   (« un petit peu plus lent »). `--speed` dans `styles.css` ET `BASE` dans `script.js`.
2. **Halo creme allume** : voile radial au centre (`.sky__veil`) + halo autour des lettres
   (`text-shadow`). **Les deux se cumulent, garder les deux** : l'un sans l'autre laisse des
   moments ou les prenoms deviennent illisibles.
3. **Le champ suit le pointeur et le doigt** (point de fuite et champ derivent, le texte derive
   a contre-sens). Le defilement accelere le voyage.

Ajustes le 2026-12-19 a la demande de Cesar : **photos plus grandes (164 -> 210 px)** et
**mieux ecartees** : chaque photo part a 137,5 degres de la precedente (« angle d'or »), au
lieu d'une direction au hasard qui laissait deux photos voisines se superposer.

**Pourquoi ni cadre ni bordure.**
- La scene n'a **aucune bordure** et se fond dans le creme en bas (`mask-image`) : Cesar ne
  veut aucune distinction de bandeau entre l'ouverture et la section suivante.
- Les medias **n'ont pas de cadre** : ils arrivent delaves, eclaircis, a peine contrastes
  (presque la couleur du papier) et ne prennent leur force qu'a la fin. **C'est la valeur qui
  les detache, pas une bordure.** Un filet annulerait tout le principe.

**Regles techniques, non negociables :**
- **Tout est anime en CSS**, rien en JavaScript image par image : 76 objets recalcules 60 fois
  par seconde feraient chauffer le telephone. Le script ne fait que construire la scene et
  suivre le geste (deux elements touches par image, la boucle s'arrete d'elle-meme).
- **Les videos ne jouent qu'en approchant** (et une fois l'ouverture a l'ecran) : decoder
  plusieurs videos a la fois fait saccader les telephones, iOS en particulier.
- **Tout s'arrete quand l'ouverture sort de l'ecran** (animations ET videos).
- **`prefers-reduced-motion` FIGE la scene** : une avancee continue donne reellement la nausee
  a certaines personnes.
- Une image cassee est retiree : la figure doree reste, jamais de case vide.

**Difference voulue avec la maquette : le chargement.** La maquette verifiait les fichiers un par
un : sur une 4G lente, **12,5 s** avant la moindre figure. Le site affiche les figures libres
**tout de suite** et verifie les numeros **en parallele, par lots de 20** : figures avec le texte
(3,2 s en 4G lente, 0,8 s en 4G correcte), premiere photo a 9,4 s / 2,1 s. Le poids des medias
(1,4 Mo) n'etait pas en cause : reduire le nombre de carres n'aurait rien change.

Les couleurs des figures (`#B08D3F` et `#141414`) sont celles de la maquette : des dessins, pas
des actions. Le bouton RSVP, lui, prend `--cosmos` ; les petites ecritures `--ink-soft`.

### 5.2 Regles de composition — etablies le 2026-09-17

Une premiere version de Schedule a ete jugee « pas belle du tout » par Cesar, qui a demande
une refonte complete en donnant carte blanche. Le diagnostic, a retenir pour les sections
suivantes :

> **Le defaut n'etait pas la quantite d'elements, mais leur heterogeneite.**
> Trois formats d'images differents, des blocs de tailles disparates, chacun traite a sa
> maniere. L'oeil ne trouvait aucun rythme. La beaute vient ici de la repetition d'une meme
> forme et du vide autour, jamais de l'accumulation.

Regles qui en decoulent :

1. **Une seule FORME d'image par section.** Formulation corrigee le 2026-09-18 : la regle
   disait d'abord « une seule zone image par section, pas de vignettes semees entre les
   paragraphes ». Elle interdisait donc ce qu'elle voulait permettre. Le diagnostic d'origine
   visait l'heterogeneite, pas le nombre. Plusieurs vignettes sont donc admises **a la
   condition stricte** qu'elles partagent un format et une largeur rigoureusement identiques,
   et qu'elles forment une serie visible. Motif de reference : les trois temps de Schedule,
   tous en `4/3` et brides a 260 px (230 px sur telephone). Ce qui reste interdit, et n'a
   jamais cesse de l'etre : des images de formats differents semees au fil du texte.
2. **Toutes les images d'un meme bloc partagent exactement le meme format.** Un `aspect-ratio`
   commun, pas des hauteurs qui se repondent approximativement.
3. **Aucun `border-radius` sur les images.** Les bords nets font editorial ; les coins
   arrondis font diapositive.
4. **Un bloc REELLEMENT different se detache par un bandeau pleine largeur teinte**, jamais en
   empilant une carte de plus dans la colonne. Precision ajoutee le 2026-09-18 apres coup :
   encore faut-il qu'il soit different. Un bandeau pose sur un element qui appartient a une
   serie ne le met pas en valeur, il l'exclut. Voir le bandeau du groupe, cree le 17 puis
   supprime le 18.
5. **Sur telephone, brider les vignettes en `max-width`.** Sans cela, une grille qui passe en
   une colonne rend chaque image pleine largeur — exactement l'effet que l'on fuit.
6. Le texte porte les sections, l'image accompagne.

**Composition retenue pour Schedule** — trois temps numerotes :

| Zone | Traitement |
|---|---|
| Rappel jour et lieu | `Saturday 28 August 2027 · La Ferme de Gy, Giez`, en petites capitales espacees sage, juste au-dessus de l'horaire. Classe `.daystamp`. Repere, jamais titre. |
| Horaire | `3:00 PM` et `2:00 AM` relies par un filet sage qui traverse la page. La duree se lit dans la distance, pas dans la taille des chiffres. |
| Bande « Then / Today » | Une seule bande continue, deux moities **jointives** en `aspect-ratio: 1337/802` : le dessin a gauche, la vue aerienne a droite. **Bridee a 640 px**, la largeur exacte de l'horaire. |
| 01 The table, 02 The stage, 03 The band | **Trois colonnes egales sur une seule ligne** (`repeat(3, 1fr)`), numero en Cormorant sage, sans encadre ni fond. Chacune ouvre par une vignette `.moment__figure` en `4/3`. |

**Les trois vignettes forment une serie et doivent le rester.** Meme `aspect-ratio: 4/3`,
largeur donnee par la colonne (donc egale par construction), bridee a 230 px sous 860 px.
Changer le format de l'une sans changer les deux autres ramenerait exactement le defaut
d'heterogeneite qui avait fait rejeter la premiere Schedule.

La vignette precede le numero dans le HTML : les trois colonnes demarrent alors a la meme
hauteur et les chiffres `01`, `02`, `03` restent alignes. Inverser l'ordre casse cet alignement.

**Le bandeau `--linen` du groupe a ete supprime le 2026-09-18**, ainsi que tout le CSS `.band*`.
Raison, a retenir : il avait ete cree la veille pour detacher `03`, alors seul bloc a porter une
image. Des que `01` et `02` ont recu la meme vignette, il ne distinguait plus rien — il separait
le groupe de ses deux freres. **Un bandeau teinte ne se justifie que face a un bloc reellement
different du reste.** Corollaire pour Our Story et Q&A : ne pas poser un bandeau par habitude.

**La photo du groupe doit rester en `4/3`**, son ratio natif. Un cadre carre a ete essaye puis
abandonne : il rognait un quart de la largeur et coupait les musiciens des deux bords, alors
qu'on doit voir les trois.

**A propos de la bande « Then / Today ».** Cesar aimait l'idee mais pas le format initial
(deux vignettes separees de traitements differents, qui faisaient collage). Version retenue :
un objet unique, large et bas.

- Les deux moities gardent **leurs deux colonnes meme sur telephone** : c'est leur
  rapprochement qui porte le sens, les empiler le detruirait.
- **Le format du cadre est celui du dessin : `aspect-ratio: 1337 / 802`.** Ce n'est pas un
  chiffre decoratif, c'est la taille exacte du fichier. Valable a TOUTES les largeurs d'ecran,
  sans exception mobile. Ne le changer que si le fichier du dessin change lui-meme.
- Meme largeur et meme `aspect-ratio` pour les deux moities : leurs hauteurs sont donc
  rigoureusement egales. `align-self: start` empeche la grille de les etirer, ce qui
  fausserait cette egalite.
- **Le dessin est en `object-fit: contain`, jamais `cover`.** C'est un trait de crayon fin :
  rogne, il devient illisible. La photo aerienne, elle, est en `cover`.
- **Pourquoi les deux points ci-dessus sont lies, corrige le 2026-09-18.** `contain` affiche le
  dessin en entier. Si le cadre n'a pas son format, il reste du vide en haut et en bas de sa
  moitie, pendant que la photo voisine remplit la sienne : les lignes du haut et du bas cessent
  d'etre alignees. Un cadre mobile en `4/3` avait ete pose pour gagner de la hauteur — il n'en
  donnait qu'a la photo et laissait **20 % de vide** autour du dessin. Cesar : « la hauteur
  n'est pas la meme et ca se voit, surtout en version mobile ». Le scan n'ayant aucune marge
  blanche (crayon bord a bord, verifie), caler le cadre sur le format du fichier suffit :
  alignement au pixel, et aucun trait perdu. **Ne pas resoudre ce probleme en passant le dessin
  en `cover` :** en `4/3` cela rognait 20 % de sa largeur, soit le batiment de gauche et la
  montagne de droite.
- Le fond de scan du dessin est un blanc froid `#F5F5F5` qui formerait un rectangle blanchatre
  sur le creme. `mix-blend-mode: multiply` le fait disparaitre et ne laisse que le trait de
  crayon. **Ne pas retirer cette ligne de CSS.** Effet secondaire recherche : le passe reste
  pale, le present colore.
- Les legendes se limitent a `Then` et `Today`. **Aucune date** : la signature manuscrite du
  dessin n'est pas dechiffrable avec certitude — voir l'avertissement sur « 1250 » en section 7.

**`porte-ferme.webp` n'est plus employee.** Elle encombrait Schedule. A reserver pour Q&A ou
Our Story. Rappel : elle ne fait que 400 px de large, donc jamais au-dela de cette taille.

---

## 6. Le RSVP — tel qu'il est construit

**Page separee : `rsvp.html` + `rsvp.js`.** Le bouton de l'accueil y mene.
Le formulaire etait trop long pour tenir en bas de la page d'accueil.

### 6.1 Ce que le formulaire demande

- **Qui repond** : prenom et nom **obligatoires**, email et telephone **facultatifs**
  (choix de Cesar, 2026-12-06 : chaque champ obligatoire en plus est un abandon en plus).
- **Ordre de la page depuis le 2026-12-12** : *Who you are* -> *Your party* (le tableau,
  toujours visible) -> *Will you join us?* avec les deux boutons, en bas.
- **Le tableau des convives (*Your party*)** : une ligne par personne. Votre ligne en tete,
  ou votre nom se recopie a mesure que vous le tapez plus haut. Puis un bouton unique
  **Add a person**. Chaque ligne : prenom, nom, case **Child** (qui ouvre la colonne Age),
  cases **Veg** et **Vegan**, champ **Allergies**, et une croix pour retirer la ligne.
  Note : « Can't make it? Names are enough. »
  **Sur telephone aussi, UNE LIGNE PAR PERSONNE** (2026-12-13) : les huit colonnes
  resserrees, titres une seule fois en haut, sans texte d'exemple dans Allergies.
- **La reponse ENVOIE** : **Joyfully accept** (vert, coche) et **Regretfully decline**
  (rouge, croix). Toucher l'un des deux envoie tout, sans confirmation. **Il n'y a plus de
  bouton « Send our answer ».** Si le nom manque, rien ne part : message sous le nom, la
  page y remonte. La touche Entree n'envoie rien.
- **En cas de refus**, les regimes et allergies ne sont pas envoyes ; les noms des
  personnes ajoutees partent dans un champ a part, `declinedGuests` (voir 6.3).
- Une fois la reponse envoyee, la consigne « One form per household… » disparait avec le
  formulaire : elle ne sert plus a rien (Cesar, 2026-12-12).
- L'ecran de remerciement propose **Send another answer** : une erreur de bouton se
  corrige en renvoyant un formulaire (choix de Cesar : pas de confirmation, il trie le
  tableur et supprime les doublons).
- **Pas de message libre**, pas d'adresse, pas de code d'invitation.
- **Couleurs (2026-12-19)** : fond creme comme tout le site, champs en rectangles blancs.

### 6.2 Ce qui a ete ECARTE, et pourquoi

- **Lien personnel par foyer** (`?c=k4p9`) : ecarte par Cesar. Il preferait la simplicite
  et se chargera lui-meme du rapprochement avec sa liste d'invitations.
- **Liste deroulante des foyers invites** : proposee, puis ecartee par Cesar —
  « les gens vont litteralement voir les invites, ce n'est pas elegant,
  c'est mieux de garder un effet surprise ». L'argument est l'elegance, pas la confidentialite.
- **Code opaque dans le lien**, avec la correspondance dans le tableur : propose en secours,
  non retenu. **A ressortir si le rapprochement manuel devient penible.**
- Risque assume : trois semaines avant le mariage, savoir QUI n'a pas repondu demandera
  de croiser a la main. Cesar en a ete averti et l'accepte. Parade prevue : relance
  groupee par WhatsApp avec le lien standard.

### 6.3 Ou vont les reponses

**Google Sheet**, sur le compte de Cesar, partage ensuite avec Brooke et la wedding planner.
Le site envoie les reponses a un **Google Apps Script** publie en application web.

- Script source : **`google-sheet-script.gs`**, a la racine du projet. Ce fichier est la
  reference : toute modification doit y etre faite PUIS recollee dans l'editeur Apps Script.
- Adresse du script : renseignee dans `ENDPOINT`, en tete de `rsvp.js`.
- **Une ligne par personne**, pas par foyer. Colonnes : Sent at, Household, Household key,
  First name, Last name, Type, Age, Attending, Vegetarian, Vegan, Allergies, Email, Phone.
- `Household key` est le nom du repondant en minuscules sans accents : c'est la colonne
  de tri de Cesar.
- Le script repere les colonnes **par leur en-tete**, pas par leur position : Cesar peut
  les reordonner et en ajouter a cote. **Ne pas changer le TEXTE des en-tetes**,
  ni le nom de l'onglet `Responses`.
- Il ecrit **apres la derniere ligne occupee** et ne relit jamais : Cesar peut corriger,
  completer, trier et supprimer sans rien casser.
- **`declinedGuests`** (2026-12-12) : en cas de refus, les personnes ajoutees au tableau
  arrivent dans ce champ, et le script les ecrit en `Attending: No`. Pourquoi un champ a
  part : l'ancien script ecrivait `Attending: Yes` pour tout `adults` / `children`. Tant que
  le nouveau script n'est pas recolle dans Google, ces noms sont simplement ignores
  (comportement d'avant), jamais inscrits en Yes.
  **Script recolle et publie par Cesar le 2026-12-12.**
- La colonne **Phone est forcee en format texte** : sinon Google Sheets lit « 0620… »
  comme un nombre et jette le zero.

### 6.4 Limite connue

L'envoi se fait en `mode: "no-cors"` : Apps Script ne renvoie pas les en-tetes qui
permettraient de lire sa reponse. **Le site affiche donc sa confirmation meme si Google
a echoue.** Le seul juge est le tableur. A verifier apres chaque modification du script.

---

## 7. Le lieu — faits verifies

Utilisables tels quels pour la redaction en anglais :

- Propriete de la **meme famille depuis 24 generations**, depuis Humbert, seigneur de Chevron.
  Plus de 800 ans d'histoire familiale.
- Batie autour des communs du XVIIe siecle du chateau de Gy, repensee au XIXe en **ferme modele**.
- **Facades boisees sculptees uniques en Savoie**, inspirees des architectures suisses, bavaroises
  et prussiennes decouvertes par Victor de Chevron Villette lors de missions diplomatiques.
- Embleme du domaine : une **tete de vache**.
- Restauration profonde dans les annees 2000, ouverture comme centre de reception en **juin 2011**.
- Monument Historique.
- Vue sur le Mont-Blanc et le lac d'Annecy depuis les jardins.
- Acces : 30 min d'Annecy, 1 h de Geneve. Gares : **Albertville et Annecy** (correction de
  Cesar le 2026-09-17 ; ce fichier n'indiquait qu'Albertville). Aeroport : Geneve.
  Parking prive de 200 voitures.

### 7.1 Prestataires — verifie le 2026-09-17

- **Traiteur : Idee'O Traiteur** — orthographe exacte, avec l'accent et l'apostrophe.
  Base a Gilly-sur-Isere, Savoie. Site : `ideeotraiteur.com`.
  **Point de vigilance :** leur site public ne revendique ni bio, ni produits locaux, ni
  boissons naturelles, ni service a volonte. Ces arguments figurent sur le site du mariage
  parce que Cesar les tient de son **devis**. A reconfirmer par ecrit avant la mise en ligne :
  ce sont des promesses que les invites liront comme acquises.

- **Groupe : The Honeyrunners** — avec l'article, c'est leur nom officiel.
  Toronto. Folk-rock et americana, menes au piano. Amis de Brooke, invites au mariage,
  et joueront en live pendant la soiree.
  Spotify : `open.spotify.com/artist/6sJKBtpEQZmSCSTb7LAtBZ`
  Le genre musical a ete verifie mais **Cesar a demande de ne pas le detailler** sur le site.

- **Coordonnees GPS du domaine : 45.750943, 6.247674**, obtenues via l'API officielle
  `api-adresse.data.gouv.fr`. Servent a la vignette de carte.

**A reconfirmer aupres du domaine avant publication :** hebergement sur place — maisonnette des
maries, dortoir 28 couchages, gite l'Orangerie (9 personnes), gite les Clarines (12 a 14 personnes).

**ATTENTION :** la date "1250" a circule dans une maquette. Elle etait **inventee**. Ne jamais la
reutiliser. Toute date ou chiffre nouveau doit etre verifie aupres du domaine.

Contact du domaine pour obtenir le kit photo haute definition : `contact@fermedegy.fr`

Ne pas recuperer de photos trouvees en ligne : droits des photographes et du domaine.

---

## 8. Fichiers et nommage

### 8.1 Arborescence

```
wedding-site/
  index.html
  rsvp.html               <- la page du formulaire
  styles.css              <- partage par les deux pages
  script.js               <- accueil : ouverture animee, quiz, carte, barre de navigation
  rsvp.js                 <- formulaire : ENDPOINT du Google Script en tete
  google-sheet-script.gs  <- source du script Apps Script. Modifier ICI, puis recoller
  CLAUDE.md
  maquette-animation.html <- REFERENCE de l'ouverture : on experimente ici d'abord
  images/
    couple/     b-c1.jpg a b-c5.jpg, b-c7.jpg, brooke1.jpg, cesar1.jpg,
                brooke-perform.jpg  (voir 8.4)
    venue/      vue-generale.webp, vue-aerienne-generale.webp, vue-facade.webp,
                porte-ferme.webp, carte-giez.webp
    info/       UNE IMAGE PAR LIGNE de la section Info.
                journey.webp (vue du domaine), dress-code.svg (dessin maison) Le nom du fichier = la ligne.
                band.jpg (ex honeyrunners.jpg)
                table.jpg (vraie photo deposee par Cesar, a alleger : 2,4 Mo)
                little-ones.svg (dessin vectoriel fait maison)
                Remplacer une image : deposer la sienne SOUS LE MEME NOM, rien a coder.
    story/      lift-to-water.mp4 (+ -poster.jpg), china-dance.mp4 (+ -poster.jpg),
                cows.jpg, grocery.jpg, spicy.jpg, foroncedoasisay.jpg (plus utilisee).
                Les .mov d'origine restent sur le disque mais sont exclus de GitHub (.gitignore).
    animation/  LES CARRES DE L'OUVERTURE (voir 5.1). photo-NN.webp, ou video-NN.mp4 avec
                son image d'attente video-NN.jpg, numerotes 01, 02, 03... (18 au 2026-12-19,
                videos en 05, 11, 16). AUCUNE LISTE dans le code : le script essaie chaque
                numero et s'arrete au PREMIER NUMERO ABSENT. Ajouter = deposer le numero
                suivant ; retirer = supprimer ET renumeroter (un trou coupe la suite).
                L'ordre des numeros est l'ordre d'apparition.
                sources/ : les originaux (209 Mo), exclus de GitHub par .gitignore.
    site/       dessin-ferme-historique.webp, logo.png
  docs/
    screenshots/
```

Deux ecarts a corriger un jour, sans urgence :

- `honeyrunners.jpg` est range dans `venue/` alors que ce n'est pas une photo du lieu.
  Sa place serait un futur `images/music/`.
- `dessin-ferme-historique.png` est dans `site/`, alors que ce fichier annoncait `story/`.
  L'arborescence ci-dessus reflete desormais la realite du disque, pas l'intention initiale.

**`images/story/lift-to-water.mov` pese 74 Mo.** A ne surtout pas publier tel quel : ce seul
fichier est quinze fois plus lourd que tout le reste du site. S'il doit servir, il faudra le
convertir en MP4 compresse et le charger a la demande.

### 8.2 Convention de nommage — source de bugs frequents

Pour **tous** les fichiers : **minuscules, pas d'espaces, pas d'accents, pas d'esperluette**,
tirets comme separateurs.

GitHub Pages et Netlify tournent sous Linux, qui est **sensible a la casse**. Windows ne l'est pas.
C'est la cause classique du "ca marche chez moi, c'est casse en ligne".

### 8.3 Emplacement du projet — DEPLACE le 2026-12-06

Chemin actuel : **`C:\Users\cesar\Projets\wedding-site`**

Le projet etait dans `OneDrive\Desktop\FAMILLE\WEDDING\`. OneDrive verrouillait les
fichiers pendant que Git ecrivait dedans : chaque commande laissait un `.lock` qui faisait
echouer la suivante. Deplace hors de OneDrive le 2026-12-06, verifie : depot intact,
23 Mo, aucune image restee en ligne, `git push` fonctionne depuis VS Code.

**Le projet n'est plus sauvegarde par OneDrive.** La sauvegarde, c'est GitHub :
`github.com/cesarreversade-spec/wedding-site`. Site en ligne :
`https://cesarreversade-spec.github.io/wedding-site/`

### 8.4 Qui pousse sur GitHub — IMPORTANT

**La connexion entre une conversation Claude et l'ordinateur de Cesar autorise la lecture
depuis GitHub, mais BLOQUE `git push`** (« only git clone, git fetch and plain downloads
from GitHub work here »). Verifie le 2026-12-06, avant et apres le deplacement du dossier :
ce n'est pas lie a OneDrive, c'est une limite de l'outil.

Trois façons de mettre en ligne, de la plus rapide a la plus lente :

1. **Claude Code dans VS Code** — travaille dans le dossier et le terminal, pousse
   directement. La plus rapide pour le code.
2. **Cesar valide dans VS Code** — Claude modifie les fichiers, Cesar clique sur Valider
   (`Ctrl+Shift+G`). Deux secondes pour lui, supprime l'etape lente.
3. **Claude recopie dans un espace distant et pousse de la** — fonctionne, mais ajoute
   une etape a chaque mise en ligne. C'est le detour a eviter.

Identite Git configuree sur la machine de Cesar le 2026-12-06 :
`Cesar Reversade` / `cesarreversade-spec@users.noreply.github.com` (adresse masquee GitHub,
pour que l'email reel n'apparaisse pas dans l'historique public).

`.vscode/settings.json` regle `git.postCommitCommand: "sync"` : le bouton Valider envoie
directement sur GitHub, sans seconde action.

**Repartition des roles entre les deux Claude :** VS Code pour ecrire le code ; la
conversation navigateur pour les arbitrages de style et pour VERIFIER LE RENDU — elle seule
a un navigateur et peut regarder le site en 375 px. Regle a tenir : **synchroniser avant de
changer de cote.**

### 8.5 Inventaire de `images/couple/` — verifie le 2026-09-17, complete le 2026-09-18

Neuf fichiers, **sept scenes differentes**. `b-c6` et `b-c8` ont ete supprimes : doublons
confirmes par comparaison pixel par pixel (ecart 0,53 et 1,31 sur une echelle de 0 a 255).

| Fichier | Contenu | Remarque |
|---|---|---|
| `b-c1` | Couple sur les marches, debout cote a cote | Pouce leve |
| `b-c2` | Couple sur les marches, pose dansante — **cadrage large** | Pouce leve |
| `b-c7` | **Meme instant que `b-c2`, cadrage serre** | Utilise dans `index.html` |
| `b-c3` | Couple au bord de l'eau, plein pied | Pouce leve |
| `b-c4` | Couple au bord de l'eau, cadrage rapproche | **Pas de pouce leve** |
| `b-c5` | Cesar seul — **mode portrait, fond flou** | |
| `cesar1` | **Meme pose que `b-c5`, net partout** | Lettrage "EL RASCO" en fond |
| `brooke1` | Brooke seule, geste de la robe | |
| `brooke-perform` | **Brooke de profil contre un ciel de coucher de soleil**, cheveux au vent, epaules nues. 1600 x 1083, 170 Ko | Ajoutee le 2026-09-18. Utilisee dans Schedule, bloc `02 The stage` |

**Piege a ne pas repeter :** `b-c2`/`b-c7` et `b-c5`/`cesar1` avaient d'abord ete pris pour
des doublons sur la foi de vignettes. Ce sont en realite deux cadrages et deux rendus
distincts. Ne jamais conclure au doublon sans comparaison pixel par pixel **et** verification
des deux images cote a cote en grand.

**`brooke-perform.jpg` est la seule exception utile a la reserve ci-dessous.** Horizontale,
tons chauds de coucher de soleil, aucun jaune sature : c'est la seule image du dossier qui
s'accorde franchement au rose cosmos. Precision a garder en tete : **ce n'est pas une photo de
scene.** Elle evoque, elle ne documente pas. Le bloc `02 The stage` l'assume.

**Toutes les AUTRES photos du couple sont verticales.** Verifie fichier par fichier. La mise en page
en deux volets de la section 5.1 reste donc justifiee.

**Reserve sur la direction artistique :** les six scenes proviennent de la meme soiree, en
decor urbain (beton, quai), sans rapport avec la Savoie. La robe est d'un **jaune vif et
saturé**, couleur explicitement ecartee de la palette en section 4.1 parce qu'elle se querelle
avec le rose cosmos. A surveiller des qu'une de ces photos cotoie un bouton RSVP.
La seance photo de fiancailles (section 13) repondrait aux deux problemes d'un coup.

---

## 9. Entretien de ce fichier — IMPORTANT

**Ce fichier est la memoire du projet. Il doit rester a jour.**

Cesar travaille en parallele dans une conversation Claude classique (navigateur) pour les
arbitrages de style, de couleur et de strategie marketing. Ce fichier est ce qu'il y transfere
pour donner le contexte. S'il est perime, cette conversation repart a l'aveugle.

Regles a appliquer :

1. **Apres chaque decision validee par Cesar**, mettre a jour la section concernee dans les
   minutes qui suivent. Ne pas attendre la fin de la session.
2. **Consigner le pourquoi, pas seulement le quoi.** "Ouverture en deux volets parce que la photo
   est verticale" vaut infiniment mieux que "ouverture en deux volets".
3. **Consigner aussi les pistes ecartees** et leur raison, pour ne pas les reproposer plus tard.
4. **Tenir a jour la section 11 (Journal)** : une ligne datee par decision.
5. **Tenir a jour la section 10 (Etat d'avancement)** : deplacer les items entre "fait",
   "en cours" et "a faire".
6. Si une decision **contredit** ce fichier, le signaler a Cesar avant d'ecrire, puis corriger
   la section concernee plutot que d'empiler les exceptions.

### 9.1 Captures d'ecran

Un fichier Markdown ne contient pas d'images, il y renvoie. Le dossier `docs/screenshots/`
est prevu pour cela.

- Apres chaque changement visuel notable, demander a Cesar une capture, ou en produire une.
- Nommage : `AAAA-MM-JJ-section-variante.png`, par exemple `2026-09-14-hero-deux-volets.png`.
- Les referencer dans la section 12 avec une ligne de contexte : ce qu'on voit, ce qui a change,
  ce qui reste a regler.
- Garder les versions precedentes plutot que les ecraser : la comparaison est utile.

---

## 10. Etat d'avancement

### Fait
- Structure des cinq sections validee
- Palette et typographies validees et gelees
- VS Code et Live Server installes
- Sous-dossiers d'images crees
- Photos du couple renommees correctement
- Premiere version des trois fichiers en place, ouverture en deux volets
- Photos du couple allegees : 1600 px de large, JPEG qualite 85 progressif, remplacement
  EN PLACE (memes noms, aucune copie). Dossier `images/` : 36,4 Mo -> 5,9 Mo.
  Rotation EXIF appliquee physiquement : les fichiers etaient stockes couches, ce qui aurait
  affiche les photos de travers en ligne. Bug desarme.
- ~~Section Schedule construite~~ — **SUPPRIMEE le 2026-12-06**, avec tout son CSS
  (`.daystamp`, `.timing`, `.era*`, `.moments`, `.moment*`). `styles.css` : 29,8 -> 25,3 Ko.
- **Section Info construite** (2026-12-06) : liste `.infolist` / `.infoitem`, deux entrees
  (The band, The table). Colonne de 640 px, vignettes carrees, filets sage.
- **Heure ajoutee dans le hero** (2026-12-06) : `3:00 PM - 2:00 AM` en italique Cormorant,
  sous la date, tiret separateur en sage.
- **Section Travel construite** : bandeau `vue-generale`, vignette de carte cliquable,
  parking, distances.
- **Vignette de carte `images/venue/carte-giez.webp`** fabriquee a partir de tuiles
  OpenStreetMap, desaturee et recolorisee dans la palette du site, marqueur cosmos sur
  le domaine. 79 Ko, hebergee par nous, aucun traceur.

- **Quiz, question 1 construite** (2026-10-03). Format compact : video 9/16 a gauche
  (200 px, 140 px sur telephone, reglee par `--quiz-w`), question a droite. Deux questions par ecran.
  Les reponses apparaissent a cote de la video a la pause (indice « Watch closely… » avant). : video `images/story/lift-to-water.mp4`
  (coupee de 0:02 a 0:16, 720 x 1280, sans son, 2,9 Mo ; original `.mov` de 77 Mo a sortir
  du projet). Pause a 9 s, question « What will Cesar do next? », bonne reponse B.
  Image d'attente `lift-to-water-poster.jpg`. Code generique : bloc `.quiz` regle par
  attributs `data-pause`, `data-answer`, `data-right`, `data-wrong`.
- **Quiz, question 2 construite** (2026-10-03) : citation « For once, can't you just do what I say! »,
  reponses Brooke / Cesar, bonne reponse Brooke. Variante `.quiz--card` sans video : cadre pine en 16/9,
  remplace au clic par `images/story/foroncedoasisay.jpg` (allegee en place : 4032 px / 4 Mo ->
  1200 x 900 / 247 Ko).
- **Quiz, question 3 construite** (2026-10-03) : « What is Brooke's favorite animal? », 4 reponses
  (A Horses, B Cats, C Cows, D Dogs — leurres choisis par Claude, modifiables), bonne reponse Cows.
  Meme variante `.quiz--card` 16/9. Photo de reponse `images/story/cows.jpg` : montage 2 x 2 de
  cow1 a cow4, 1600 x 900, filet chalk de 6 px, 322 Ko. Chaque photo (verticale) est recadree en
  bande paysage autour du visage de Brooke et des vaches ; orange en diagonale (cow1 / cow4).
  Les originaux cow1-4 ne sont pas utilises par le site.
- **Quiz, question 4 construite** (2026-10-03) : « Who carries the groceries? », A Brooke / B Cesar,
  bonne reponse Brooke. Photo `images/story/grocery.jpg` : trois bandes verticales (grocery1 a 3),
  1600 x 900, filets chalk 6 px, 372 Ko. Bulle HTML « 8 months pregnant 😬 » en bas a droite de la
  3e photo + fleche SVG pine (viewBox 1600 x 900, coordonnees = pixels de l'image) jusqu'au ventre.

- **Carte illustree de la region** construite sur les donnees OpenStreetMap reelles
  (`images/venue/carte-region.svg`, 250 Ko), avec 9 marqueurs cliquables, 2 traces de
  randonnee et une legende a 6 familles de lieux.
- **Section Info** : 5 informations, chacune avec son image.
- **Page RSVP complete** : formulaire en tableau, reliee au Google Sheet. Testee par Claude
  dans le navigateur en 375 px et en 1280 px le 2026-12-06.

- **Projet deplace hors de OneDrive** (2026-12-06) vers `C:\Users\cesar\Projets\wedding-site`.
  Verifie : depot intact, git fonctionne, push depuis VS Code teste avec succes.
- **Mise en ligne sur GitHub Pages** : `https://cesarreversade-spec.github.io/wedding-site/`
- **Marqueurs de la carte reduits sur telephone** (2026-12-06) : 34 px -> 18 px
  (24 px pour le mariage), zone tactile de 34 px conservee via `.pin::after`.
- **Controle mobile complet en 375 px** (2026-12-06) : hero, Quiz, Explore, Info, RSVP.
- **Retours de Brooke integres** (2026-12-12) : sur-titre du Quiz, intro supprimee ;
  carte : Duingt retire, Balcon du Lac renomme, 5 textes remplaces, 4 marqueurs ajoutes
  dont une famille Cycling. Marqueurs serres decales, legende en liste cliquable,
  bulles recalees dans l'ecran. Fichiers en `?v=11`.
- **Nouvelle ouverture integree** (2026-12-19) : le ciel de coeurs et de notes (voir 5.1),
  transpose de `maquette-animation.html`. Verifie en 375 et 1280 px : RSVP et date lisibles
  quand une photo passe derriere, image cassee sans case vide, arret hors ecran, scene figee
  en mouvement reduit. Fichiers en `?v=29`.
- **Quiz : questions *spicy* et *danse en Chine* ajoutees, *For once…* retiree** (2026-12-19).
  `ffmpeg` disponible sur la machine via le paquet Python `imageio-ffmpeg` (couper et
  convertir les videos).
- **Palette « noir et or sur creme » en place** (2026-12-19) : tout le fond creme, ecritures
  noir et or, deux ors. `dress-code.svg` et `little-ones.svg` recolories en noir et or.
  Verifie en 375 et 1280 px, fichiers en `?v=26`.
- **Capture automatique en 375 px depuis VS Code** (2026-12-12) : Playwright est installe
  sur la machine de Cesar et pilote son Chrome. Claude Code peut donc verifier le rendu
  mobile lui-meme, sans passer par la conversation navigateur.

### En cours
- Renommage des photos du domaine en minuscules sans accent
- Contenu reel de Schedule : l'horaire detaille reste a fournir

### A faire
- **Passer le depot GitHub en prive** (Settings > Danger Zone > Change visibility). Conseille
  le 2026-12-06, pas encore fait. Tant qu'il est public, `CLAUDE.md` et son historique sont
  lisibles sur github.com. Effet : le lien GitHub Pages cesse de marcher (sans gravite, non partage).
- **A la mise en ligne sur Cloudflare Pages** : `_config.yml` ne sert qu'a GitHub Pages.
  Il faudra exclure a nouveau `CLAUDE.md`, `google-sheet-script.gs` et `docs/` du site publie.
- **Trois images ne sont plus utilisees par le site** depuis la suppression de Schedule :
  `images/couple/brooke-perform.jpg` (bloc *The stage*), `images/site/dessin-ferme-historique.webp`
  et `images/venue/vue-aerienne-generale.webp` (bande *Then / Today*). Elles sont **conservees
  sur le disque**, non supprimees : a decider plus tard, elles peuvent resservir ailleurs.
- ~~Cache de position du traiteur~~ **REGLE.** Cesar a depose sa vraie photo sous
  `images/info/table.jpg` (2,4 Mo). **Lecon a retenir : verifier le fichier avant de
  repeter un avertissement de ce fichier.** Claude a affirme le 2026-12-06 que le cache
  etait encore en ligne en se fiant a cette note, sans regarder l'image.
  Reste a faire : la photo pese 2,4 Mo, a alleger comme les autres (1600 px, qualite 85).
- Convertir les photos du couple en WebP. Le redimensionnement est fait, la conversion non :
  elle ferait gagner encore 25 a 35 %, mais change l'extension des fichiers et impose de
  modifier `index.html`. A traiter comme une etape a part, pas en meme temps que l'allegement.
- Decider s'il faut garder les deux cadrages `b-c2` / `b-c7`, et les deux rendus
  `b-c5` / `cesar1` (voir section 8.5). Ce ne sont pas des doublons.
- Our Story : questions 2 a 5 (silhouettes, Who said it?, carte de la rencontre, ticket a gratter)
  puis score final « You know us x/5 ». Q&A encore a l'etat de bloc vide
- **Le bouton RSVP de l'ouverture pointe vers `#rsvp`, une ancre qui n'existe pas.**
  Le clic ne fait rien aujourd'hui. A regler avec le formulaire.
- **Reconfirmer par ecrit les arguments du traiteur** (bio, local, boissons naturelles,
  a volonte) avant la mise en ligne — voir section 7.1.
- Demander le kit photo haute definition au domaine : `porte-ferme.webp` ne fait que
  400 px de large et `vue-generale.webp` 900 px. Suffisant aujourd'hui, juste sur grand ecran.
- Formulaire RSVP et liaison au Google Sheet
- Animations discretes au defilement
- Mise en ligne et tests sur telephones reels

---

## 11. Journal des decisions

| Date | Decision | Raison |
|---|---|---|
| 2026-09 | Page unique avec ancres, pas de pages separees | Simplicite pour les invites, une seule URL a partager |
| 2026-09 | RSVP hors de la barre de navigation | Un seul point d'entree clair, dans la section Wedding |
| 2026-09 | Palette chalk / linen / sage / pine / cosmos | Accordee aux tons du domaine ; rose reserve aux actions |
| 2026-09 | Cormorant Garamond plus Jost | Elegance classique sans police script |
| 2026-09 | Ouverture en deux volets plutot qu'en plein ecran | La photo disponible est verticale et en pied |
| 2026-09 | Texte des boutons en pine, pas en blanc | Contraste insuffisant du blanc sur cosmos |
| 2026-09 | Nombre de convives libre dans le RSVP | Cesar veut etre genereux tout en connaissant le nombre reel |
| 2026-09-14 | Le prenom s'ecrit **"Cesar"**, sans accent, partout sur le site | Choix de Cesar. Ne plus reposer la question. |
| 2026-09-17 | Photos allegees en remplacant les originaux, sans copie de sauvegarde dans le projet | Demande explicite de Cesar : aucun doublon dans ses dossiers. Originaux pleine resolution a conserver ailleurs, hors projet. |
| 2026-09-17 | Allegement en JPEG, pas en WebP | Le WebP change l'extension et impose de toucher `index.html`. Une etape a la fois. |
| 2026-09-17 | Suppression de `b-c6` et `b-c8` uniquement | Seuls doublons confirmes pixel par pixel. `b-c2`/`b-c7` et `b-c5`/`cesar1` conserves : cadrages et rendus differents, pas des doublons. |
| 2026-09-17 | "The wedding of" passe de 0,72 a 0,86 rem | Trop discret au-dessus des prenoms. Demande de Cesar. |
| 2026-09-17 | **"Cesar & Brooke" tient sur une seule ligne**, jamais deux | Demande de Cesar. Deux prenoms coupes en deux lignes affaiblissent l'ouverture. |
| 2026-09-17 | Taille des prenoms calee sur la largeur du PANNEAU (`cqi`), plus sur celle de la fenetre (`vw`) | Sur grand ecran le panneau ne fait que la moitie de l'ecran : une taille en `vw` produisait un texte trop grand pour son cadre, d'ou le retour a la ligne. `.hero__content` elargi de 400 px a 30 rem pour la meme raison. |
| 2026-09-17 | Sections **Schedule** et **Travel** construites, contenu provisoire | Le site n'avait qu'une seule section reelle. Carte et parking places dans Travel, conformement a la section 5. |
| 2026-09-17 | Horaire affiche **en 12 h uniquement** (`3:00 PM → 2:00 AM`) | Choix de Cesar. Le double affichage 24 h / AM-PM a ete essaye puis abandonne : trop lourd. Les attributs `datetime` restent en 24 h pour les machines. |
| 2026-09-17 | Vignette de carte **OpenStreetMap hebergee par nous**, pas d'iframe Google | Une carte Google integree pese 1 a 2 Mo et depose des traceurs. L'invite veut son itineraire : un clic ouvre son application de cartes. Licence ODbL : la mention « © OpenStreetMap contributors » doit rester affichee. |
| 2026-09-17 | **Une seule image en grand par ecran**, le reste en vignette | Premiere version jugee saturee par Cesar : « on doit eviter l'effet je pose un carre devant le texte en mode PowerPoint ». Regle detaillee en section 5.2. |
| 2026-09-17 | Dessin du domaine **converti en WebP**, PNG supprime | 692 Ko -> 91 Ko, soit -87 %. Le canal alpha du PNG etait entierement opaque : il ne servait a rien. Devenu une image bien visible, son poids comptait. |
| 2026-09-17 | Dessin **apparie a la vue aerienne** (« Then / Today ») | Cesar : « le dessin seul n'est pas representatif du site ». La vue aerienne donne l'echelle du domaine que le dessin ne montre pas. |
| 2026-09-17 | **Schedule entierement refaite**, carte blanche donnee par Cesar | Premiere version jugee « pas belle du tout ». Diagnostic : heterogeneite des formats, pas surcharge de contenu. Voir section 5.2. |
| 2026-09-17 | ~~Le groupe passe dans un **bandeau `--linen` pleine largeur**~~ **ANNULEE le 2026-09-18** | Empile dans la colonne, il n'etait qu'un bloc de plus. Sorti de la colonne et teinte, il devient le troisieme temps de la soiree. |
| 2026-09-17 | `porte-ferme.webp` **retiree** de Schedule | Une image de trop. C'est l'accumulation qui saturait la section. |
| 2026-09-17 | Marge laterale portee par `.section__inner`, plus par `.section` | Permet a un bandeau de s'etendre sur toute la largeur de l'ecran tout en restant dans sa section. Motif reutilisable pour les sections suivantes. |
| 2026-09-18 | **Regle 5.2.1 reecrite** : « une seule FORME d'image par section », au lieu de « une seule zone image ». Plusieurs vignettes sont admises si leur format est rigoureusement identique. | La regle interdisait ce qu'elle voulait permettre. Le diagnostic de la Schedule rejetee visait l'heterogeneite des formats, pas leur nombre. Demande de Cesar d'illustrer les trois temps. |
| 2026-09-18 | **Une vignette `4/3` de 260 px pour 01 The table et 02 The stage**, au meme format que celle du groupe | Les trois temps forment desormais une serie. Une vignette posee avant le numero aligne les chiffres `01` et `02` sur la meme ligne. |
| 2026-09-18 | `brooke-perform.jpg` retenue pour **02 The stage**, bien que ce ne soit pas une photo de scene | Portrait au coucher de soleil, tons chauds accordes au rose cosmos. Signale a Cesar avant integration : elle evoque les artistes, elle ne les montre pas. Choix assume. |
| 2026-09-18 | **Rappel `Saturday 28 August 2027 · La Ferme de Gy, Giez` en tete de Schedule** | Demande de Cesar. Un invite qui arrive par une ancre, ou qui revient juste consulter l'horaire, n'a pas l'ouverture sous les yeux. En petites capitales sage : repere, pas titre. |
| 2026-09-18 | **Cadre de la bande « Then / Today » cale sur le format natif du dessin (`1337/802`)**, a toutes les largeurs. L'exception mobile `4/3` est supprimee | Cesar : « la hauteur de la photo Then et Today n'est pas la meme et ca se voit, surtout en version mobile ». Le dessin, affiche en `contain`, laissait 20 % de vide en haut et en bas sur mobile. Solution retenue plutot que le rognage demande : rogner en `4/3` aurait coute 20 % de la largeur du dessin. Le scan n'a aucune marge blanche, donc caler le cadre suffit. |
| 2026-09-18 | **Les trois temps passent sur une seule ligne**, en trois colonnes egales. Le bandeau `--linen` du groupe est supprime, ainsi que tout le CSS `.band*` | Demande de Cesar. Annule la decision du 2026-09-17. Elle n'est plus valable : le bandeau existait pour detacher `03`, seul bloc a porter une image. Depuis que les trois partagent la meme vignette, il separait le groupe de ses deux freres au lieu de le distinguer. |
| 2026-09-18 | **Bande « Then / Today » bridee de 1080 a 640 px**, la largeur exacte de l'horaire | Demande de Cesar : « il faut que la photo Then/Today soit plus petite, pas plus large que le 3PM 2AM ». A 1080 px elle ecrasait la section. Le rappel du jour, l'horaire et la bande partagent desormais une meme colonne centrale de 640 px. |
| 2026-09-18 | **Les deux moities restent deux fichiers**, pas une image fusionnee | Cesar avait envisage de les rassembler en une seule photo. Inutile : elles sont deja jointives, donc visuellement un seul objet. Les fusionner ferait perdre le `contain` et le `mix-blend-mode: multiply` propres au dessin, et le fond de scan blanchatre reapparaitrait. |
| 2026-09-18 | **Cache de position pour l'image du traiteur**, sous son nom definitif | Aucun outil de generation d'image disponible dans la session. Le nom definitif evite d'avoir a retoucher le code au moment du remplacement. Consigne en section 10 pour qu'il ne parte pas en ligne par oubli. |
| 2026-09-17 | **Esperluette du hero en romain, plus en italique** | L'italique de Cormorant Garamond dessine une esperluette calligraphique que Cesar ne reconnaissait pas comme un "&". **Exception assumee a la regle 4.2** (l'italique reste la touche manuscrite partout ailleurs). Le caractere HTML `&amp;` etait correct : le probleme etait le dessin de la police, pas le signe. |
| 2026-10-03 | **Our Story devient un jeu de cinq questions interactives**, une par moment de l'histoire, dans un cadre commun | Idee de Cesar. Une seule forme de cadre pour les cinq, conformement a la regle 5.2. |
| 2026-10-03 | **Pas de pourcentage des autres invites**, seulement juste / faux et un score final | Un site statique ne connait pas les reponses des autres. Option Google Sheet ecartee pour l'instant, a reconsiderer apres le RSVP. |
| 2026-10-03 | **Video sans son, demarrage automatique quand elle est visible aux deux tiers**, pas de bouton lecture | Demande de Cesar. Muette, elle peut demarrer seule sur tous les navigateurs. Bouton de secours affiche seulement si le telephone refuse (economie d'energie) ou si l'invite a demande moins d'animations. |
| 2026-10-03 | **Our Story renommee Quiz** (titre, menu, ancre `#quiz`) ; intro : « Five ordinary moments captured from our life together. Get all five right and win! » | Demande de Cesar. |
| 2026-10-03 | **Video reduite et question placee A COTE**, plus en surimpression | Demande de Cesar : avec cinq questions, le format pleine hauteur faisait trop defiler. Objectif : deux questions dans un ecran. A 140-200 px de large, la question ne tenait plus sur l'image. |
| 2026-10-03 | **Question 2 en rectangle horizontal (4/3), et non en cadre vertical 9/16 comme la question 1** | Demande explicite de Cesar. **Entorse assumee a la regle 5.2** (une seule forme d'image par section) : la photo a reveler est horizontale. Le « noir » est le vert pine de la palette. Cadre bride a 480 px, bord gauche aligne sur les autres questions. |
| 2026-10-03 | **Question 2 refaite** : cadre 16/9 pleine largeur (bords alignes sur la question 1), photo rognee en CSS (`object-position: center 8%`, fichier intact), reponses A Brooke / B Cesar SOUS le cadre, au meme style que la question 1. **Bulle** creme « For once… » a droite du visage de Brooke, apparait 0,9 s apres la photo | Demande de Cesar : montage « beau, pas un collage Paint ». La bulle est du texte HTML pose sur la photo, pas incrustee dans l'image : nette sur tout ecran, reglable en CSS. Remplace la decision precedente du cadre 4/3 bride a 480 px. |
| 2026-10-03 | **« Question 1 / 5 » devient « Quiz 1 / 5 »**, en etiquette posee dans le coin haut gauche de la video / photo | Demande de Cesar. Pastille pine semi-opaque + flou, texte creme : lisible sur fond clair comme sombre. Orthographe anglaise « Quiz » (Cesar avait ecrit « Quizz »). |
| 2026-10-03 | **Question 3 : quatre reponses** (une ligne de 4 sur ordinateur, 2 x 2 sur telephone) et montage 2 x 2 des photos de vaches | Cesar n'avait donne que la bonne reponse. Quatre choix rendent la devinette moins evidente qu'un pile ou face ; une seule ligne sur ordinateur garde deux questions par ecran. Grille 2 x 2 plutot que 4 bandes verticales : en bandes de 4/9, les vaches etaient coupees. |
| 2026-10-03 | **Annotation de la question 4 : bulle en HTML, fleche en SVG** | Un premier essai tout en SVG rendait le texte illisible sur telephone (il retrecit avec la photo). La bulle HTML garde une taille de texte lisible ; la fleche SVG suit l'image. Fleche pine, pas creme : elle passe sur un sol clair. Bulle posee sur le sol, sous Brooke, pour ne couvrir personne. |
| 2026-12-06 | **Q&A renommee Info** (menu, titre, ancre `#qa` -> `#info`). Un essai intermediaire « FAQ » a ete abandonne aussitot | Demande de Cesar. Le menu met deja tous les liens en majuscules : « INFO » s'affiche comme les autres. |
| 2026-12-06 | **Section Schedule supprimee entierement** (HTML + CSS) | Demande de Cesar : « la categorie schedule qui en fait ne sert a rien ». L'horaire tenait en deux heures, qui sont remontees dans le hero. |
| 2026-12-06 | **Bande « Then / Today » supprimee** | Demande de Cesar : « elles ne servent a rien ». Annule tout le travail des 2026-09-17 et 2026-09-18 sur son cadrage. Les deux images restent sur le disque. |
| 2026-12-06 | **Bloc « The stage » supprime** (Brooke et sa famille) | Demande explicite de Cesar. `brooke-perform.jpg` n'est plus utilisee. |
| 2026-12-06 | **Heure du mariage ajoutee sous la date, dans le hero**, en italique Cormorant | Demande de Cesar (« un format sympa, peut-etre en italique »). L'horaire detaille ayant disparu avec Schedule, l'heure n'etait plus indiquee nulle part. L'italique est la touche manuscrite prevue par la regle 4.2. |
| 2026-12-06 | **Info devient une LISTE**, une information par ligne, et non une grille de cartes | Demande de Cesar : « une ligne par information avec peut-etre un icone photo et un lien ». La liste absorbe les ajouts futurs sans redessiner la section, ce qu'une grille ne fait pas. |
| 2026-12-06 | **Vignettes de la liste en carre**, pas au format natif des photos | Les deux photos disponibles sont en `4/3` mais les suivantes ne le seront pas. Le carre impose une forme unique quelle que soit la source (regle 5.2) et tient le regard sur une colonne d'images alignees. |
| 2026-12-06 | **Liste Info elargie a toute la colonne (1080 px)** et `max-width` du texte supprime | Demande de Cesar : « que le texte prenne presque toute la largeur de la page [...] pour que ca fasse seulement 1 ou 2 lignes ». A 640 px avec une vignette, chaque information s'empilait sur quatre lignes etroites. **Entorse assumee** a la colonne de 640 px utilisee partout ailleurs. |
| 2026-12-06 | **Carte de la region construite sur les VRAIES donnees OpenStreetMap**, plus dessinee de memoire | Trois dessins a main levee ont ete rejetes par Cesar : « tu as vraiment fait un dessin a main levee, alors que je voulais que les formes et les routes restent exactement les memes ». Le reseau de la session refuse OSM (overpass-api.de bloque depuis le cloud ET depuis la machine) : Cesar a exporte lui-meme un GeoJSON depuis **overpass-turbo.eu** (8,2 Mo). Fichier source a reconserver pour toute refonte. |
| 2026-12-06 | **Capture d'ecran Google Maps ECARTEE** comme base de la carte | Les cartes Google sont protegees : en tirer une illustration publiee est interdit par leurs conditions. OpenStreetMap est libre (ODbL), a condition d'afficher « Map data (c) OpenStreetMap contributors ». La mention est en pied de carte. |
| 2026-12-06 | **Cadrage de la carte : lon 5.939-6.597, lat 45.720-45.940**, SVG 1600 x 768 | Lu dans l'URL de la capture de Cesar (`#map=12/45.8300/6.2677`). Projection Mercator locale, d'ou la hauteur 768 et non 800 : sinon les formes sont etirees. |
| 2026-12-06 | **36 communes retirees** de la carte, sur demande de Cesar. **La Clusaz** reintegree, **Semnoz** ajoute sur le Cret de Chatillon (1702 m), **La Giettaz** retiree | La Clusaz etait bien dans les donnees : l'algorithme anti-chevauchement l'avait sacrifiee. Elle est desormais dans la liste PRIORITAIRES du generateur. Semnoz n'est pas une commune, d'ou le rattachement a son sommet. |
| 2026-12-06 | **Tous les plans d'eau affiches**, seuil abaisse a 2,5 px2 | Demande de Cesar (« rajouter tous les autres lacs... je veux aussi dire plan d'eau »). 97 surfaces : lac des Confins, lac du Mont Charvin, plans d'eau de Marlens et de Flumet, plus les rivieres (le Fier, l'Arly). Les petits portent un trait plus epais, sinon invisibles. |
| 2026-12-06 | **Marqueurs en HTML, traces en SVG superpose**, et non tout dans l'image | Le SVG superpose partage le `viewBox` du fond : l'alignement est automatique a toute largeur d'ecran, sans une ligne de JavaScript. Les marqueurs restent des `<button>`, donc cliquables au doigt et accessibles au clavier. |
| 2026-12-06 | **Traces de randonnee indicatifs, jamais des itineraires** | Annonce a Cesar : les traces ne suivent aucun sentier reel, faute de traces GPS. Chaque bulle ouvre Maps sur le PARKING DE DEPART. Prevoir une mention du type « Download the route on Visorando before you go » avant mise en ligne. |
| 2026-12-06 | **Photo de la Ferme de Gy retiree de Travel** | Demande de Cesar : « ca ne fait pas de sens ». La carte prend sa place. |
| 2026-12-06 | **Troisieme information : *The little ones*** (enfants et bebes) | Demande de Cesar. Renvoie au RSVP pour le nombre et les ages, ce qui lie les deux sections. |
| 2026-12-06 | **Cadre vide plutot qu'un cache de position** pour l'information sans photo | Un aplat creme borde de sage, sans croix ni mention : il tient l'alignement de la colonne sans ressembler a une erreur, contrairement au cache du traiteur fabrique en septembre. Classe `.infoitem__figure--empty`, reutilisable pour les informations a venir. |
| 2026-12-06 | **Dossier `images/info/` cree**, une image par ligne : `band.jpg`, `table.jpg`, `little-ones.svg`. Deplacees depuis `venue/` et `site/` | Demande de Cesar : savoir ou deposer une photo de remplacement. Un dossier PAR information aurait fait un dossier par fichier : c'est le NOM du fichier qui porte la ligne, pas le dossier. Remplacer une image = deposer la sienne sous le meme nom, aucune ligne de code a toucher. |
| 2026-12-06 | **Illustration `little-ones.svg` dessinee a la main en SVG**, pas generee par IA | Le connecteur de generation d'images demandait une reconnexion. Mais le SVG est meilleur ici : 3 Ko, net a toutes les resolutions, couleurs EXACTES de la palette, modifiable au texte. Trois ballons sur une prairie, **sans cosmos** (le rose reste reserve a ce qui se clique) et sans personnage : une photo d'enfant inventee aurait jure avec les vraies photos du site. |
| 2026-12-06 | Le traiteur garde son **cache de position** dans la nouvelle liste | Aucune vraie photo fournie a ce jour. Le nom de fichier est inchange : deposer la vraie image suffira. |
| 2026-12-06 | **Travel renommee Explore**, sur-titre « Places we like », ancre `#explore` | La section ne contient plus que la carte : « Getting here » annoncait un contenu parti dans Info. |
| 2026-12-06 | **Distances et parking deplaces dans Info**, ligne *The journey to La Ferme de Gy* | Demande de Cesar. Le nom du lieu figure dans le titre ET dans le lien : « the farm » en anglais veut dire « une ferme », pas « LA ferme ». |
| 2026-12-06 | **Nom et lien du traiteur retires** | Demande de Cesar : « simplement dire qu'un traiteur local et bio ». Regle au passage le point en suspens depuis septembre : on ne promet plus rien au nom d'un tiers. |
| 2026-12-06 | **Ligne *What to wear*** : pas de dress code, illustree par un dessin SVG maison (robe longue contre short et tongs) | Aucune photo de mariage prise en ligne : elles appartiennent a leurs photographes. L'illustration est faite main, dans la palette. |
| 2026-12-06 | **Quiz sur deux colonnes au-dela de 861 px**, la video d'ouverture gardant sa ligne entiere | Demande de Cesar (defilement trop long). La video est VERTICALE et les cartes HORIZONTALES : cote a cote, la ligne prend la hauteur de la plus haute et laisse un trou. D'ou l'exception pour la premiere question. |
| 2026-12-06 | **Viewpoint : sable (#CBB89A) -> brun de roche (#B0795E)**, pictogramme en creme | Le sable se noyait dans le creme du fond. Ce brun est le seul fond assez fonce pour que le pine n'y soit plus lisible. |
| 2026-12-06 | **Date et heure du hero sur UNE ligne**, sans heure de fin | Demande de Cesar. Deux lignes repoussaient le bouton RSVP sous le bas de l'ecran. |
| 2026-12-06 | **Bouton RSVP vers `rsvp.html`**, agrandi, avec fleche et rappel de la date limite (**30 avril 2027**, validee) | Il pointait vers `#rsvp`, une ancre inexistante : le clic ne faisait rien depuis septembre. |
| 2026-12-06 | **Champs de formulaire en rectangles BLANCS**, et non en trait souligne | Demande de Cesar : sur un fond creme, un champ sans contour ne se lit pas comme un champ. |
| 2026-12-06 | **Accept / Decline en vert et rouge, avec coche et croix** | Demande de Cesar. **Seules couleurs hors palette de tout le site**, assumees : accepter et refuser se lisent universellement par la couleur, et une erreur de bouton serait un vrai probleme. |
| 2026-12-06 | **Numero de version sur les fichiers** (`styles.css?v=8`) | Le navigateur servait son ancienne copie et le site paraissait casse. **A incrementer a chaque modification importante.** |
| 2026-12-06 | **`styles.css` contenait DEUX FOIS tout le bloc RSVP** (57 -> 45 Ko) | Un remplacement avait duplique au lieu de remplacer, et l'ancienne copie, plus bas, gagnait. Expliquait plusieurs corrections qui « ne prenaient pas ». **A verifier au moindre symptome de ce genre.** |
| 2026-12-06 | **Tournette : depart au parking du Chalet de l'Aulp** (texte + lien Maps), plus aux Pres Ronds. Duree et mention « route fermee » retirees. Texte refait : « The summit hike · 2351 m · about 930 m elevation gain » + une phrase | Correction de Cesar (prononce « Olpe ») ; « The big one » juge mauvais. **Les 930 m sont CALCULES** (2351 - environ 1420 m pour l'Aulp), pas lus sur une source : a verifier avant mise en ligne. |
| 2026-12-06 | **`_config.yml` cree : `CLAUDE.md`, `google-sheet-script.gs` et `docs/` ne sont plus publies sur le site** (verifie : 404 en ligne) | Le site est en ligne sur `cesarreversade-spec.github.io/wedding-site` et GitHub Pages publiait TOUT le dossier : ces notes etaient lisibles par n'importe quel invite. **Le depot GitHub reste public** : ces fichiers et leur historique y sont encore lisibles. Etape 2 (depot prive) en attente de la decision de Cesar. |
| 2026-12-06 | **Mise en ligne finale reportee a la fin du site, avec un nom de domaine** (Cloudflare envisage) | Choix de Cesar : faire plus professionnel qu'une adresse GitHub. Cloudflare Pages heberge gratuitement depuis un depot prive, ce qui regle aussi la question des notes publiques. |
| 2026-12-06 | ~~**Tableau RSVP replie en TROIS RANGEES sur telephone**~~ **REMPLACE le 2026-12-13**, et non en blocs empiles | Demande de Cesar : « garder, meme si c'est plus petit, le format tableau ». Un bloc est passe de 340 a 140 px de haut. Verifie par Claude dans le navigateur. |
| 2026-12-06 | **Marqueurs de la carte reduits sur telephone** : 18 px au lieu de 34 (24 px pour le mariage) | Cesar : « les icones sont beaucoup trop gros, ca prend presque tout l'espace de la map ». Une zone tactile transparente de 34 px (`.pin::after`) garde les marqueurs touchables au doigt malgre leur petite taille. |
| 2026-12-06 | **Une regle mobile en double ecrasait la nouvelle taille** | `.pin { width: 1.8rem }` figurait plus bas dans le MEME media query et gagnait. Diagnostique en lisant la taille calculee dans le navigateur (`getComputedStyle`), pas en relisant le CSS. **Methode a reutiliser** : quand une correction CSS « ne prend pas », mesurer dans le navigateur avant de rechercher la cause. |
| 2026-12-06 | **Projet deplace hors de OneDrive** vers `C:\Users\cesar\Projets\wedding-site` | En suspens depuis septembre. OneDrive verrouillait les fichiers pendant que Git ecrivait : chaque commande laissait un `.lock` bloquant la suivante. Cesar : « tu n'arrives meme pas a te connecter a GitHub ». |
| 2026-12-06 | **Le push depuis la connexion Claude-ordinateur est BLOQUE par l'outil**, pas par un reglage GitHub | Teste avant ET apres le deplacement : `git clone` et `git fetch` passent, `git push` renvoie 403. Rien a changer sur GitHub. Voir section 8.4 pour les trois façons de mettre en ligne. |
| 2026-12-06 | **Identite Git posee sur la machine de Cesar** et `.vscode/settings.json` cree (`postCommitCommand: sync`) | Le bouton Valider de VS Code tournait indefiniment sans message d'erreur : il manquait `user.name` et `user.email`. Avec le reglage de synchro, un clic sur Valider envoie desormais directement sur GitHub. |
| 2026-12-06 | **Cesar bascule l'ecriture du code vers Claude Code dans VS Code** | Beaucoup plus rapide : pas d'aller-retour, et VS Code pousse directement. La conversation navigateur garde les arbitrages de style et la VERIFICATION DU RENDU, qu'elle seule peut faire (navigateur en 375 px). |
| 2026-12-12 | **Sur-titre du Quiz : « How well do you know us as a couple? »**, intro « Five ordinary moments… » supprimee | Retours de Brooke. Le quiz demarre directement apres le titre. |
| 2026-12-12 | **`text-wrap: balance` sur tous les sur-titres** | Le nouveau sur-titre passait sur deux lignes en 375 px avec « COUPLE? » seul en bas. Les lignes sont maintenant de longueur egale. Sans effet sur les sur-titres qui tiennent sur une ligne. |
| 2026-12-12 | **Chateau de Duingt retire de la carte** | Brooke : on ne peut pas le visiter, c'est trompeur pour les invites. |
| 2026-12-12 | **« Les Balcons du Lac » devient « Le Balcon du Lac »**, lien Maps sur l'adresse exacte (2299 route de Talloires) | Nom verifie par Brooke : ancien restaurant L'Edelweiss, col de la Forclaz. L'ancien lien cherchait un nom faux. |
| 2026-12-12 | **Textes de 5 bulles remplaces par ceux de Brooke**, mot pour mot, puis 5 coquilles corrigees avec l'accord de Cesar | Brooke ecrit les textes de la carte. « follow the dotted line » retire de la Cochette : elle ne comprenait pas la reference. Le texte ne dit plus ou se garer, Cesar l'accepte : le lien Maps y mene. |
| 2026-12-12 | **« Reserve in advance » en Jost 400** dans les bulles, pas en gras | Brooke l'avait marque `**`. Le gras (700) n'est pas charge : le navigateur l'aurait fabrique, et il serait laid. 400 est deja chargee. |
| 2026-12-12 | **4 marqueurs ajoutes** : Le Bon Wagon, Les Filles en A, Les Jardins du Taillefer (restaurants), Cycling the lake | Retours de Brooke, coordonnees GPS fournies par elle. Positions calculees, jamais ajustees. |
| 2026-12-12 | **Famille Cycling en bleu ardoise `#64829E`**, pictogramme creme | Il fallait une 7e couleur distincte des six autres, et pas le cosmos (reserve a ce qui se clique). Plus fonce que le gris-bleu des villes pour ne pas s'y confondre. A confirmer avec Brooke. |
| 2026-12-12 | **Le marqueur ouvert passe au-dessus de ses voisins** | Le Bon Wagon recouvre en partie la plage : celui qu'on ouvre doit se voir entier. Ne regle PAS le probleme au doigt, voir section 10. |
| 2026-12-12 | **Marqueurs decales pour ne plus se chevaucher**, position desormais INDICATIVE | Cesar : « l'emplacement est a titre indicatif, tant que le lien Google Maps amene au bon endroit on est bon ». Remplace la consigne de Brooke. En 375 px, toucher la plage ouvrait Le Bon Wagon et toucher la Cochette ouvrait le Taillefer (mesure au doigt simule). Ecart minimal fixe a 20 px entre centres. |
| 2026-12-12 | **Legende transformee en liste cliquable des 12 lieux**, construite par `script.js` | Solution prevue par Brooke, validee par Cesar. Le moyen sur d'atteindre un lieu au doigt sur une carte de 157 px de haut. Generee depuis les marqueurs pour ne jamais diverger de la carte. |
| 2026-12-12 | **Liste en texte normal, sans soulignement cosmos** | Demande de Cesar. **Entorse assumee a la regle 4.1** (le rose signale ce qui se clique) : douze noms soulignes chargeaient la liste. Le lieu ouvert passe en graisse 400. |
| 2026-12-12 | **Bulles recalees dans l'ecran** | Defaut anterieur : en 375 px, la bulle du Col des Aravis etait coupee de 30 px, celle du Semnoz de 14 px. |
| 2026-12-12 | **Couleur Cycling `#64829E` confirmee** par Cesar | |
| 2026-12-12 | **« Reserve in advance! » identique dans les trois bulles**, « crêperie » et « crêpe » avec accent | Cesar : « tout pareil ». |
| 2026-12-12 | **Trace pointille de la Tournette : cosmos -> sage** | Le trace est decoratif, il ne se clique pas : le rose y contredisait la regle 4.1. Valide par Cesar, verifie a l'ecran : reste visible sur le fond creme. |
| 2026-12-12 | **Marqueurs decales pour degager les noms de villages** | Demande de Cesar : voir Talloires, Saint-Jorioz, Annecy, Giez et Saint-Eustache. Semnoz, Duingt et Entrevernes ajoutes par Claude : la correction ci-dessous les avait recouverts. Positions calculees, pas a l'oeil. |
| 2026-12-12 | **BUG CORRIGE : tous les marqueurs etaient dessines trop bas** depuis leur creation | Ils sont places en % de la hauteur du cadre `.atlas`, qui contenait aussi la mention OpenStreetMap : le cadre etait plus haut que la carte. Ecart : 30 unites sur ordinateur (Gy a 690 au lieu de 660), davantage sur telephone. La mention est sortie du cadre (`position: absolute`). Le trace de la Tournette, etire par le meme biais, est aussi revenu a sa place. |
| 2026-12-12 | **Zone tactile des marqueurs ronde**, plus carree | Les coins du carre de 34 px debordaient en diagonale sur le voisin : toucher la Cochette ouvrait Le Bon Wagon, alors que les centres etaient a 20 px. |
| 2026-12-12 | ESSAI de la palette Gold on Black (ouverture noire, or sur les actions) | Demande de Cesar pour voir le rendu sur tout le site. Brooke n'a pas encore tranche. Ancienne palette conservee en commentaire dans styles.css. A confirmer ou annuler. |
| 2026-12-12 | **Les 45 couleurs ecrites en dur (`rgba(47, 62, 51, ...)` etc.) remplacees par `color-mix(... var(--pine) ...)`** | Sans cela, changer les cinq variables ne changeait PAS tout le site : textes et filets restaient vert sapin / sauge. Rendu strictement identique avec l'ancienne palette. A garder quelle que soit la palette retenue : c'est ce qui rend le retour en arriere immediat. |
| 2026-12-12 | **Textes secondaires en `--ink-soft` (62 % de `--pine`)**, plus en `--sage` : sur-titres, etiquettes du formulaire, en-tetes du tableau RSVP, « Watch closely… », mention OpenStreetMap | Pendant l'essai Gold on Black, le sage devenu or pale tombait a 1,9:1 de contraste : illisible. 62 % passe 4,5:1 sur chalk ET linen (60 % donnait 4,49 sur linen). Valide par Cesar. Le sage reste pour les filets et pictogrammes. NB : l'ancien sage en texte ne faisait deja que 2,6:1. |
| 2026-12-12 | **Asterisque des champs obligatoires et point central des filets : cosmos -> sage** | Ni l'un ni l'autre ne se clique : le cosmos y contredisait la regle 4.1. Ecart anterieur a l'essai, revele par l'or. |
| 2026-12-12 | **Bouton « Send our answer » : contour et police corriges** | C'est un `<button>` : il arrivait avec le contour en relief du navigateur et la police du systeme, pas Jost. `.button` efface desormais ces reglages par defaut. |
| 2026-12-12 | **Lien actif de la navigation construit** | Annonce en section 5 depuis le debut, jamais code. Demande de Cesar. Le soulignement double la couleur : l'or (2,9:1 sur creme) se distingue moins du noir que l'ancien rose. |
| 2026-12-12 | ESSAI Gold on Black etendu : **Explore et Info passent sur fond noir**, ecritures blanc et or ; le Quiz reste clair | Cesar : l'ouverture noire est « top », mais les autres sections changeaient trop peu. Classe `.section--night` qui inverse localement les variables (fond noir, texte creme, filets or sombre, actions or clair, textes secondaires or doux). Info en noir plus chaud (#1C1A17) pour garder l'alternance. Pour annuler : supprimer le bloc dans styles.css et la classe dans index.html. Toujours NON VALIDE par Brooke. |
| 2026-12-12 | ESSAI Gold on Black etendu a **TOUT le site** (Quiz et page RSVP compris) ; seule la barre de navigation reste creme | Cesar : « pour avoir un peu plus de coherence, c'est peut-etre mieux de tout mettre en noir ». Les variables sont inversees sur `<body>` ; la classe `.section--night` de l'etape precedente est supprimee. Toujours NON VALIDE par Brooke. Pour annuler : supprimer le bloc « tout le site » dans styles.css. |
| 2026-12-12 | **Elements clairs (carte, vignettes Info, cadres du Quiz, champs RSVP) en creme, avec un HALO FLOU** qui se fond dans le noir | Demande de Cesar : qu'un carre clair ne « choque » pas sur le noir, « flouter ou arrondir ». **Le flou a ete retenu, pas l'arrondi** : la regle 5.2.3 interdit les coins arrondis sur les images. Variable `--glow`. |
| 2026-12-12 | **Lieu ouvert dans la liste de la carte : Jost 600, texte +25 %, pastille +25 %** | Cesar : le passage en 400 « ne se voit pas assez ». Il faut voir d'un coup a quoi correspond le marqueur touche. |
| 2026-12-12 | **Accept / Decline : texte en Jost 600, contour 2 px en couleur pleine** ; couleurs inchangees | Cesar : sur le noir, le vert et le rouge se voyaient moins. Les teintes restent celles du 2026-12-06. |
| 2026-12-12 | **Un seul noir (#141414) pour toutes les sections**, plus d'alternance | Le second noir plus chaud (#1C1A17), pose pour garder l'alternance chalk / linen, etait trop proche du premier : Cesar l'a pris pour une incoherence. Les sections se separent par leurs titres, filets et l'espace vide. |
| 2026-12-12 | ESSAI : **barre de navigation en noir aussi**, liens creme ; lien de la section visible en **or et gras (Jost 600)** | Proposition de Cesar. Sur un site tout noir, la bande creme de la consigne d'essai etait le seul grand aplat clair. Seul le lien actif est en gras, pour qu'il se distingue par la couleur ET l'epaisseur. Chaque lien reserve la largeur de sa version grasse (`data-label` + `::after`) : sans cela, les liens se decalaient a chaque changement de section. |
| 2026-12-12 | **RSVP : Accept / Decline ENVOIENT directement**, bouton « Send our answer » supprime ; tableau des convives remonte sous les coordonnees, toujours visible (*Your party*) ; boutons renommes *Joyfully accept* / *Regretfully decline* | Idee de Cesar : chaque clic en plus fait perdre des reponses. Une seule decision, a la fin. **Pas de confirmation, meme pour Decline** : Cesar juge le clic accidentel « un faux probleme », l'invite renvoie un formulaire et Cesar supprime le doublon. Le script Google recoit les memes donnees, plus `declinedGuests`. |
| 2026-12-12 | **Script Apps Script recolle et republie** par Cesar (version avec `declinedGuests`) | Les personnes d'un foyer qui refuse arrivent desormais dans le tableur en `Attending: No`. |
| 2026-12-13 | **Tableau RSVP : une ligne par personne sur telephone**, titres de colonnes en haut comme sur ordinateur. Remplace les trois rangees du 2026-12-06. Texte d'exemple « gluten, nuts… » masque sur telephone. Fichiers en `?v=24` | Cesar : sur deux lignes, « ca porte a confusion ». Avec le fond noir de l'essai, le fond linen qui delimitait chaque bloc est devenu noir : on ne voyait plus a qui appartenaient les cases. Lisible des 375 px ; a 320 px un nom long se coupe, rare. |
| 2026-12-19 | ~~**Palette « Banded » (option 11) adoptee**~~ **ABANDONNEE le jour meme**, remplace l'essai Gold on Black. Alternance de bandes creme (hero, Explore) et encre (Quiz, Info), barre de navigation noire. Deux ors : `#BE9433` sur creme, `#D4AF37` sur noir. Section 4.1 reecrite. `?v=25` | Choix de Cesar. Le tout-noir manquait de rythme ; l'alternance le rend. Un seul or est terne sur l'un ou criard sur l'autre. Hero, eyebrow, esperluette et date limite passent de l'or au gris d'encre : texte non cliquable. Cadres du Quiz en `#1F1F1F` + filet or sombre plutot que creme (grands rectangles clairs dans le noir). `little-ones.svg` cassait : un `--` dans un commentaire SVG est interdit, corrige. |
| 2026-12-19 | **Palette « noir et or sur creme »** : tout le fond creme (navigation et RSVP compris), plus aucun fond noir ; ecritures en noir et en or. Or des boutons `#BE9433`, or des ecritures `#86682A`. Section 4.1 reecrite. `?v=26` | Cesar : il n'aime pas l'alternance de sections noires et creme ; « un peu comme la version d'avant, mais avec que le fond en blanc creme », et « on insiste, l'ecriture en noir et en or ». Deux ors parce que l'or des boutons ne fait que 2,6:1 en texte sur creme. **Entorse assumee** a la regle « l'accent = ce qui se clique » : l'action reste reconnaissable par l'aplat ou le soulignement. |
| 2026-12-19 | **Les prenoms s'ecrivent « Brooke & Cesar »**, dans cet ordre : titre du hero, onglet du navigateur (deux pages), texte alternatif de la photo | Choix de Cesar : « c'est mieux dans ce sens ». Regle la question ouverte de la section 13. Verifie : tient sur une ligne en 320, 375 et 1280 px (regle du 2026-09-17). |
| 2026-12-19 | **Quiz : question *Who likes to dance with the Chinese?*** (video `china-dance.mp4`, de 2 s a 13,6 s de l'original, pause a 7 s de l'original) | Demande de Cesar. Coupee juste apres le zoom sur Brooke, avant le retour au plan large et la marche dans la rue. 41 Mo en .mov -> 2,6 Mo en MP4 sans son. |
| 2026-12-19 | **BUG CORRIGE : « Watch closely… » captait le doigt** au-dessus de la reponse A des questions video | Le texte, efface mais toujours la, recouvrait le haut du bouton A : un toucher a cet endroit ne faisait rien. `pointer-events: none`. Present depuis la question 1. |
| 2026-12-19 | **Trace de la Cochette retire du dessin de la question des courses** | Glisse par erreur dans le SVG de la fleche le 2026-12-06. Brooke avait de toute facon retire « follow the dotted line ». |
| 2026-12-19 | **Nouvelle ouverture : le ciel de coeurs et de notes**, remplace les deux volets. Section 5.1 reecrite | Validee par Cesar sur `maquette-animation.html`, qui reste la reference. Le chargement differe de la maquette (figures immediates, verification en parallele) : 12,5 s -> 3,2 s en 4G lente avant les premieres figures. |
| 2026-12-19 | **Ouverture : photos 164 -> 210 px, traversee 11 -> 13 s, photos ecartees a l'angle d'or** | Cesar : « plus grandes », « un petit peu plus lent, pas beaucoup », « mieux ecartees pour ne pas qu'elles se superposent ». Reporte aussi dans la maquette. |
| 2026-12-19 | **Quiz : question *spicy* ajoutee (en 4), question *For once…* retiree** ; le quiz garde cinq questions | Demandes de Cesar (« pas drole »). *Spicy* placee avant la video de danse pour que les deux videos encadrent le quiz. Photo verticale allegee en place (1,8 Mo -> 330 Ko), cadree au milieu du visage. |
| 2026-12-19 | **Formulation « Who likes to dance with the Chinese? » confirmee** | Cesar l'a preferee a « Who joined the dancers in China? », proposee comme plus neutre. Ne plus reposer la question. |
| 2026-12-19 | **Cadres noirs des questions 2 a 4 du Quiz CONSERVES** | Confirme par Cesar : ce sont des caches a reveler. Seuls fonds noirs du site, assumes. |
| 2026-12-19 | **Couleurs des familles de marqueurs de la carte CONSERVEES** | Cesar : « c'est bien comme ca ». La piste des pastilles creme a symbole noir est ecartee, ne pas la reproposer. |
| 2026-12-19 | **Date limite du hero renforcee** : 10 -> 12 px, trait normal (400), « 30 April 2027 » en **noir Jost 600**, halo creme serre colle aux lettres en plus du halo commun. `?v=30` | Cesar : « on ne le voit plus bien avec l'animation ». Mesure : une photo passait derriere 12 a 13 images sur 16. A 10 px, or clair et trait fin, le halo large ne suffisait plus. La phrase reste en or, la date passe en noir : noir et or, et c'est la date qu'on doit retenir. |

---

## 12. Captures d'ecran

| Fichier | Date | Ce qu'on voit | Statut |
|---|---|---|---|
| _(a completer)_ | | | |

---

## 13. Questions ouvertes

- ~~Ordre des prenoms~~ **REGLE le 2026-12-19 : « Brooke & Cesar »** (voir le journal).
- Une seance photo de fiancailles est-elle prevue ? Cela debloquerait l'ouverture plein ecran.
- Nombre approximatif d'invitations a prevoir pour les codes RSVP.
- Date limite de reponse au RSVP.
- Email de contact et numero du jour J a afficher en pied de page.
