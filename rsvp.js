/* ============================================================
   LE FORMULAIRE RSVP

   Un tableau de convives : une ligne par personne, qu'on ajoute d'un
   bouton et qu'on retire d'une croix. La case « Child » fait apparaitre
   l'age : pas de bouton separe pour les enfants, un adulte par defaut.

   L'ENVOI N'EST PAS ENCORE BRANCHE. Tant que `ENDPOINT` est vide, le
   formulaire fonctionne entierement mais n'envoie rien.
   ============================================================ */

// L'adresse du script Google qui recoit les reponses et les ecrit dans
// le tableur. Elle est visible dans le code de la page : c'est inevitable
// sur un site statique, et sans gravite (elle permet d'ECRIRE une ligne,
// jamais de lire le tableur).
const ENDPOINT = "https://script.google.com/macros/s/AKfycbx6APC5VfyhwZLKo0FqdaVjfGrTSJc_xj-kQlzgCA4hX1zGe-4IR_z9ZV5MW5I43DF21g/exec";

const form   = document.getElementById("rsvp-form");
const ifYes  = document.getElementById("if-yes");
const guests = document.getElementById("guests");
const hidden = form.querySelector('input[name="attending"]');
const erreur = document.getElementById("form-error");

/* ---------- Votre nom, repris en tete du tableau ---------- */

const champPrenom = form.querySelector('input[name="firstName"]');
const champNom    = form.querySelector('input[name="lastName"]');
const vousPrenom = document.getElementById("you-first");
const vousNom    = document.getElementById("you-last");

/* Chaque moitie du nom va dans SA colonne, sous l'en-tete correspondant :
   « Cesar » sous First name, « Reversade » sous Last name. */
function majVous() {
  [[vousPrenom, champPrenom], [vousNom, champNom]].forEach(([cible, source]) => {
    if (!cible) return;
    const v = source.value.trim();
    cible.textContent = v || (cible.dataset.empty === "&mdash;" ? "\u2014" : (cible.dataset.empty || ""));
    cible.classList.toggle("is-empty", !v);
  });
}

// `input` suffit pour la frappe, mais pas toujours pour le remplissage
// automatique du navigateur : on ecoute aussi `change` et `blur`.
["input", "change", "blur"].forEach(ev => {
  champPrenom.addEventListener(ev, majVous);
  champNom.addEventListener(ev, majVous);
});
majVous();

/* ---------- La reponse ---------- */

form.querySelectorAll(".choice__btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const oui = btn.dataset.answer === "yes";
    form.querySelectorAll(".choice__btn").forEach(b => {
      b.setAttribute("aria-checked", String(b === btn));
    });
    hidden.value = btn.dataset.answer;
    ifYes.hidden = !oui;        // inutile de demander les allergies d'un absent
    majVous();
    cacherErreur();
  });
});

/* ---------- Une ligne de convive ---------- */

function ligne() {
  const div = document.createElement("div");
  div.className = "tbl__row";
  div.setAttribute("role", "row");
  div.innerHTML = `
    <span data-th="First name">
      <input class="field__input" type="text" data-k="firstName" aria-label="First name">
    </span>
    <span data-th="Last name">
      <input class="field__input" type="text" data-k="lastName" aria-label="Last name">
    </span>
    <span class="tbl__c" data-th="Child">
      <input type="checkbox" data-k="child" aria-label="Child">
    </span>
    <span class="tbl__c" data-th="Age">
      <input class="field__input tbl__age" type="number" min="0" max="25"
             inputmode="numeric" data-k="age" aria-label="Age" disabled>
    </span>
    <span class="tbl__c" data-th="Veg">
      <input type="checkbox" data-k="vegetarian" aria-label="Vegetarian">
    </span>
    <span class="tbl__c" data-th="Vegan">
      <input type="checkbox" data-k="vegan" aria-label="Vegan">
    </span>
    <span data-th="Allergies">
      <input class="field__input" type="text" data-k="allergies"
             aria-label="Allergies" placeholder="gluten, nuts&hellip;">
    </span>
    <span class="tbl__c">
      <button class="tbl__del" type="button" aria-label="Remove this guest">&times;</button>
    </span>`;

  // L'age ne s'ouvre que pour un enfant : ferme, il reste visible mais
  // grise, ce qui garde les colonnes alignees d'une ligne a l'autre.
  const estEnfant = div.querySelector('[data-k="child"]');
  const age       = div.querySelector('[data-k="age"]');
  estEnfant.addEventListener("change", () => {
    age.disabled = !estEnfant.checked;
    if (!estEnfant.checked) age.value = "";
    else age.focus();
  });

  div.querySelector(".tbl__del").addEventListener("click", () => div.remove());
  return div;
}

document.getElementById("add-person").addEventListener("click", () => {
  guests.appendChild(ligne());
  guests.lastElementChild.querySelector("input").focus();
});

/* ---------- Lecture et envoi ---------- */

function lire() {
  return [...guests.querySelectorAll(".tbl__row")].map(r => {
    const o = {};
    r.querySelectorAll("[data-k]").forEach(el => {
      o[el.dataset.k] = el.type === "checkbox" ? el.checked : el.value.trim();
    });
    return o;
  }).filter(p => p.firstName || p.lastName);   // les lignes vides sont ignorees
}

function montrerErreur(message) {
  erreur.textContent = message;
  erreur.hidden = false;
  erreur.scrollIntoView({ behavior: "smooth", block: "center" });
}
function cacherErreur() { erreur.hidden = true; }

form.addEventListener("submit", async e => {
  e.preventDefault();
  cacherErreur();

  const d = Object.fromEntries(new FormData(form).entries());
  const prenom = (d.firstName || "").trim();
  const nom    = (d.lastName  || "").trim();

  if (!prenom || !nom) return montrerErreur("Please tell us your first and last name.");
  if (!d.attending)    return montrerErreur("Please let us know if you can join us.");

  const vient = d.attending === "yes";
  const tous  = vient ? lire() : [];

  const reponse = {
    firstName: prenom,
    lastName:  nom,
    email:     (d.email || "").trim(),
    phone:     (d.phone || "").trim(),
    attending: vient,
    you: vient ? {
      vegetarian: !!d.you_vegetarian,
      vegan:      !!d.you_vegan,
      allergies:  (d.you_allergies || "").trim()
    } : null,
    adults:   tous.filter(p => !p.child),
    children: tous.filter(p =>  p.child),
    sentAt:   new Date().toISOString()
  };

  const bouton = document.getElementById("submit");
  bouton.disabled = true;
  bouton.textContent = "Sending…";

  try {
    if (ENDPOINT) {
      // `no-cors` : Apps Script ne renvoie pas les en-tetes qui permettraient
      // de lire sa reponse. On n'en a pas besoin, mais un echec cote Google
      // passerait inapercu.
      await fetch(ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(reponse)
      });
    } else {
      console.log("RSVP (non envoye, ENDPOINT vide) :", reponse);
      await new Promise(r => setTimeout(r, 400));   // ne sert plus : ENDPOINT est renseigne
    }
    confirmer(reponse);
  } catch (err) {
    bouton.disabled = false;
    bouton.textContent = "Send our answer";
    montrerErreur("Something went wrong. Please try again, or send us a message.");
  }
});

function confirmer(r) {
  const total = r.attending ? 1 + r.adults.length + r.children.length : 0;
  document.getElementById("done-text").textContent = r.attending
    ? `We have you down for ${total} ${total > 1 ? "people" : "person"}. We cannot wait to see you in Giez.`
    : "We are sorry you cannot make it. We will raise a glass to you anyway.";

  form.hidden = true;
  const done = document.getElementById("done");
  done.hidden = false;
  done.scrollIntoView({ behavior: "smooth", block: "center" });

  if (!ENDPOINT) {
    const note = document.createElement("p");
    note.className = "done__note";
    note.textContent = "Test mode: nothing was sent. The answer is in the browser console.";
    done.appendChild(note);
  }
}
