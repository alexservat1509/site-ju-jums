/* ==========================================================================
   Ju&Jum's — Réservations des ateliers
   À coller dans Google Sheets : Extensions > Apps Script. Mode d'emploi dans
   le README, partie « Mettre en service le tableau des réservations ».

   À chaque réservation faite sur le site, ce script :
     1. vérifie que tout est rempli et qu'il reste assez de places, sinon il refuse ;
     2. ajoute une ligne au tableau, avec les coordonnées de la personne ;
     3. envoie un e-mail d'alerte au propriétaire du tableau.

   Une ligne = une réservation. Pour libérer des places (annulation), supprimez
   la ligne. Pour une réservation prise par téléphone, ajoutez une ligne :
   seules les colonnes « Atelier » et « Places » sont obligatoires.
   ========================================================================== */

const PLACES_MAX = 6; // nombre maximum de personnes par atelier
const ONGLET = 'Réservations';
const COLONNES = ['Reçue le', 'Atelier', 'Places', 'Nom', 'Prénom', 'E-mail', 'Téléphone', 'Référence'];
const OBLIGATOIRES = ['atelier', 'nom', 'prenom', 'email', 'telephone', 'reference']; // sinon la réservation est refusée

/* Le site demande combien de places sont prises : aucun nom n'est transmis. */
function doGet() {
  const prises = {};
  lireReservations().forEach((r) => { prises[r.atelier] = (prises[r.atelier] || 0) + r.places; });
  return repondre({ ok: true, max: PLACES_MAX, prises: prises });
}

/* Le site envoie une réservation : elle est refusée s'il ne reste pas assez de places. */
function doPost(e) {
  let recu;
  try { recu = JSON.parse(e.postData.contents); } catch (erreur) { return repondre({ ok: false, raison: 'invalide' }); }

  const d = { places: Number(recu.places) };
  OBLIGATOIRES.forEach((champ) => { d[champ] = texte(recu[champ]); });
  const incomplet = OBLIGATOIRES.some((champ) => !d[champ]);
  if (incomplet || !Number.isInteger(d.places) || d.places < 1 || d.places > PLACES_MAX) {
    return repondre({ ok: false, raison: 'invalide' });
  }

  let reste;
  // Une seule réservation à la fois : deux personnes ne peuvent pas prendre la même dernière place
  const verrou = LockService.getScriptLock();
  verrou.waitLock(20000);
  try {
    const reservations = lireReservations();
    // Même référence = la même personne renvoie son formulaire : on corrige sa ligne au lieu d'en ajouter une
    const dejaLa = reservations.find((r) => r.reference === d.reference);
    const prises = reservations
      .filter((r) => r.atelier === d.atelier && r !== dejaLa)
      .reduce((total, r) => total + r.places, 0);
    reste = Math.max(0, PLACES_MAX - prises);
    if (d.places > reste) return repondre({ ok: false, raison: 'complet', reste: reste });
    reste -= d.places;

    const ligne = [new Date(), d.atelier, d.places, d.nom, d.prenom, d.email, d.telephone, d.reference]
      .map((valeur) => (typeof valeur === 'string' && valeur ? "'" + valeur : valeur)); // l'apostrophe empêche un texte de devenir une formule
    const feuille = ouvrirOnglet();
    if (dejaLa) feuille.getRange(dejaLa.ligne, 1, 1, ligne.length).setValues([ligne]);
    else feuille.appendRow(ligne);
    SpreadsheetApp.flush();
  } finally {
    verrou.releaseLock();
  }

  alerter(d, reste);
  return repondre({ ok: true, reste: reste });
}

/* E-mail d'alerte. « Répondre » écrit directement à la personne. S'il échoue, la réservation reste dans le tableau. */
function alerter(d, reste) {
  try {
    const message = {
      to: Session.getEffectiveUser().getEmail(),
      subject: 'Réservation atelier : ' + d.prenom + ' ' + d.nom + ' (' + d.places + (d.places > 1 ? ' places)' : ' place)'),
      body: [
        d.atelier,
        '',
        'Nom : ' + d.nom,
        'Prénom : ' + d.prenom,
        'Places : ' + d.places,
        'E-mail : ' + d.email,
        'Téléphone : ' + d.telephone,
        '',
        'Places encore libres : ' + reste,
        'Tableau : ' + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
      ].join('\n'),
    };
    if (d.email.includes('@')) message.replyTo = d.email;
    MailApp.sendEmail(message);
  } catch (erreur) {
    console.error(erreur);
  }
}

function ouvrirOnglet() {
  const classeur = SpreadsheetApp.getActiveSpreadsheet();
  let feuille = classeur.getSheetByName(ONGLET);
  if (!feuille) {
    feuille = classeur.insertSheet(ONGLET);
    feuille.appendRow(COLONNES);
    feuille.setFrozenRows(1);
  }
  return feuille;
}

function lireReservations() {
  return ouvrirOnglet().getDataRange().getValues().slice(1)
    .map((v, i) => ({ ligne: i + 2, atelier: texte(v[1]), places: Number(v[2]) || 0, reference: texte(v[7]) }))
    .filter((r) => r.atelier);
}

function texte(valeur) {
  return String(valeur === undefined || valeur === null ? '' : valeur).replace(/\s+/g, ' ').trim().slice(0, 150);
}

function repondre(objet) {
  return ContentService.createTextOutput(JSON.stringify(objet)).setMimeType(ContentService.MimeType.JSON);
}
