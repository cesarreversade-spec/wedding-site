/* ============================================================
   RSVP — reception des reponses dans le Google Sheet
   Site de mariage Cesar & Brooke, 28 aout 2027

   A COLLER dans Extensions > Apps Script du tableur, puis publier
   (voir la marche a suivre donnee dans la conversation).

   Ce script ecrit UNE LIGNE PAR PERSONNE. Les personnes d'un meme
   foyer partagent la colonne « Household » : c'est elle qui permet
   de regrouper, et la colonne « Household key » de trier sans se
   soucier des majuscules ni des accents.
   ============================================================ */

/* ============================================================
   A LIRE AVANT D'EXECUTER

   1. Ce script doit etre ouvert DEPUIS LE TABLEUR :
      Extensions > Apps Script. S'il a ete cree sur script.google.com,
      il ne sait pas a quel tableur parler et n'ecrira jamais rien.

   2. Pour l'essayer : choisir `essai` dans la liste deroulante en haut
      de l'editeur, puis Executer. Trois lignes doivent apparaitre dans
      l'onglet Responses du tableur.
   ============================================================ */

/* --- Pour essayer sans passer par le site ---
   Dans l'editeur Apps Script, choisir « essai » dans la liste des
   fonctions, puis Executer. Une fausse reponse de trois personnes
   doit apparaitre dans l'onglet Responses. */
function essai() {
  var classeur = SpreadsheetApp.getActiveSpreadsheet();
  if (!classeur) {
    throw new Error(
      "Ce script n'est rattache a aucun tableur. Ouvrez-le depuis le tableur " +
      "lui-meme : Extensions > Apps Script.");
  }
  Logger.log('Tableur : ' + classeur.getName());

  var r = doPost({ postData: { contents: JSON.stringify({
    firstName: 'Jean-Pierre', lastName: 'Martin',
    email: 'jp@exemple.fr', phone: '',
    attending: true,
    you:      { vegetarian: false, vegan: false, allergies: '' },
    adults:   [{ firstName: 'Claire', lastName: 'Martin',
                 vegetarian: true, vegan: false, allergies: 'nuts' }],
    children: [{ firstName: 'Lea', lastName: 'Martin', age: '6',
                 vegetarian: false, vegan: false, allergies: '' }]
  }) } });

  var bilan = JSON.parse(r.getContent());
  if (!bilan.ok) throw new Error('Echec : ' + bilan.error);
  Logger.log('OK, ' + bilan.rows + ' lignes ecrites dans l\'onglet Responses.');
}


var ONGLET = 'Responses';

var ENTETES = [
  'Sent at',          // quand la reponse est arrivee
  'Household',        // le nom du repondant, tel qu'il l'a ecrit
  'Household key',    // le meme, en minuscules sans accents : pour TON tri
  'First name',
  'Last name',
  'Type',             // Adult ou Child
  'Age',              // les enfants seulement
  'Attending',        // Yes ou No
  'Vegetarian',
  'Vegan',
  'Allergies',
  'Email',            // sur la ligne du repondant seulement
  'Phone'
];

/* Minuscules, sans accents, espaces en trop supprimes.
   « Jean-Pierre MARTIN  » devient « jean-pierre martin ». */
function cle(texte) {
  if (!texte) return '';
  return texte
    .toString()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')   // retire les accents
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function ouiNon(v) { return v ? 'Yes' : 'No'; }

/* Lit la ligne d'en-tetes et rend un index { 'First name': 3, ... }.
   C'est ce qui rend le script insensible a l'ordre des colonnes : vous
   pouvez les deplacer dans le tableur, il saura toujours ou ecrire.
   Seul le TEXTE de l'en-tete compte, alors ne le changez pas. */
function indexColonnes(feuille) {
  var entetes = feuille.getRange(1, 1, 1, feuille.getLastColumn()).getValues()[0];
  var idx = {};
  entetes.forEach(function (h, i) {
    var nom = String(h).trim();
    if (nom) idx[nom] = i;
  });
  return idx;
}

/* Fabrique une ligne de la largeur du tableau, en posant chaque valeur
   sous son en-tete. Les colonnes que VOUS avez ajoutees restent vides,
   donc intactes. */
function enLigne(idx, largeur, valeurs) {
  var ligne = new Array(largeur).fill('');
  Object.keys(valeurs).forEach(function (cle) {
    if (idx[cle] !== undefined) ligne[idx[cle]] = valeurs[cle];
  });
  return ligne;
}

function doPost(e) {
  // Un verrou : si deux foyers repondent a la meme seconde, les lignes
  // ne se melangent pas.
  var verrou = LockService.getScriptLock();
  verrou.waitLock(25000);

  try {
    var classeur = SpreadsheetApp.getActiveSpreadsheet();
    var feuille  = classeur.getSheetByName(ONGLET);

    if (!feuille) feuille = classeur.insertSheet(ONGLET);

    if (feuille.getLastRow() === 0) {
      feuille.appendRow(ENTETES);
      feuille.getRange(1, 1, 1, ENTETES.length).setFontWeight('bold');
      feuille.setFrozenRows(1);
      // La colonne des telephones naît en texte : sinon le 0 initial saute.
      var colTel = ENTETES.indexOf('Phone') + 1;
      feuille.getRange(2, colTel, feuille.getMaxRows() - 1, 1).setNumberFormat('@');
    }

    var idx     = indexColonnes(feuille);
    var largeur = Math.max(feuille.getLastColumn(), ENTETES.length);

    // Google Sheets lit « 0620479282 » comme un NOMBRE et jette le zero de
    // tete. On impose donc le format texte a la colonne Phone, une bonne
    // fois pour toutes, avant d'y ecrire quoi que ce soit.
    if (idx['Phone'] !== undefined) {
      feuille.getRange(2, idx['Phone'] + 1, feuille.getMaxRows() - 1, 1)
             .setNumberFormat('@');
    }

    var d        = JSON.parse(e.postData.contents);
    var foyer    = ((d.firstName || '') + ' ' + (d.lastName || '')).trim();
    var cleFoyer = cle(foyer);
    var quand    = new Date();
    var vient    = d.attending === true || d.attending === 'yes';
    var lignes   = [];

    // --- Le repondant ---
    var moi = d.you || {};
    lignes.push(enLigne(idx, largeur, {
      'Sent at': quand, 'Household': foyer, 'Household key': cleFoyer,
      'First name': d.firstName || '', 'Last name': d.lastName || '',
      'Type': 'Adult', 'Attending': ouiNon(vient),
      'Vegetarian': vient ? ouiNon(moi.vegetarian) : '',
      'Vegan':      vient ? ouiNon(moi.vegan)      : '',
      'Allergies':  vient ? (moi.allergies || '')  : '',
      'Email': d.email || '', 'Phone': String(d.phone || '').trim()
    }));

    // --- Les adultes qui l'accompagnent ---
    (d.adults || []).forEach(function (a) {
      lignes.push(enLigne(idx, largeur, {
        'Sent at': quand, 'Household': foyer, 'Household key': cleFoyer,
        'First name': a.firstName || '', 'Last name': a.lastName || '',
        'Type': 'Adult', 'Attending': 'Yes',
        'Vegetarian': ouiNon(a.vegetarian), 'Vegan': ouiNon(a.vegan),
        'Allergies': a.allergies || ''
      }));
    });

    // --- Les enfants ---
    (d.children || []).forEach(function (c) {
      lignes.push(enLigne(idx, largeur, {
        'Sent at': quand, 'Household': foyer, 'Household key': cleFoyer,
        'First name': c.firstName || '', 'Last name': c.lastName || '',
        'Type': 'Child', 'Age': c.age || '', 'Attending': 'Yes',
        'Vegetarian': ouiNon(c.vegetarian), 'Vegan': ouiNon(c.vegan),
        'Allergies': c.allergies || ''
      }));
    });

    // --- Les personnes d'un foyer qui REFUSE (ajoute le 2026-12-12) ---
    // Le site envoie leurs noms a part, sans regimes : une ligne chacune,
    // en « Attending: No ». Avant cette version, un refus n'ecrivait que
    // le repondant.
    (d.declinedGuests || []).forEach(function (g) {
      lignes.push(enLigne(idx, largeur, {
        'Sent at': quand, 'Household': foyer, 'Household key': cleFoyer,
        'First name': g.firstName || '', 'Last name': g.lastName || '',
        'Type': g.child ? 'Child' : 'Adult', 'Attending': 'No'
      }));
    });

    // Ecrit APRES la derniere ligne occupee : rien n'est jamais ecrase.
    feuille.getRange(feuille.getLastRow() + 1, 1, lignes.length, largeur)
           .setValues(lignes);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, rows: lignes.length })
    ).setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    console.error(err);
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);

  } finally {
    verrou.releaseLock();
  }
}

/* Ouvrir l'adresse du script dans un navigateur affiche ce message :
   pratique pour verifier d'un coup d'oeil que la publication a marche. */
function doGet() {
  return ContentService.createTextOutput(
    'RSVP endpoint is live. Send answers with POST.'
  );
}
