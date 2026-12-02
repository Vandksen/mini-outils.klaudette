// Moteur des taxes de dépôt de marque : marque française (INPI) et marque de l'Union
// européenne (EUIPO). Taxes de dépôt selon le nombre de classes de Nice, échéances de
// l'enregistrement, et fichier calendrier (.ics) des relances de renouvellement.
//
// Montants en centimes. Dates au format {a, m, j}.
// Le fichier ne touche pas à la page : il sert au navigateur (window.MoteurMarques) comme aux
// contrôles lancés avec node (scripts/controle-marques.js).
(function (racine) {
  "use strict";

  // ---------- Barèmes. Quand un tarif change : tout est ici. ----------
  // Marques individuelles, dépôt et renouvellement en ligne.
  var BAREMES = {
    inpi: {
      nom: "Marque française (INPI)",
      office: "INPI",
      // Redevance de dépôt pour une classe, puis par classe au-delà de la première.
      depot: { premiere: 19000, deuxieme: 4000, suivantes: 4000 },
      renouvellement: { premiere: 29000, deuxieme: 4000, suivantes: 4000 },
      retard: { taux: 0.5, plafond: null },   // 50 % de la redevance de renouvellement due
      source: "INPI, « Tarifs applicables au 2 juillet 2026 » (arrêté du 24 avril 2008 modifié)",
      lien: "https://www.inpi.fr/ressources/propriete-intellectuelle/tarifs-procedures-et-prestations-de-linpi",
      verifieLe: "2026-12-02",
      confirme: true
    },
    euipo: {
      nom: "Marque de l'Union européenne (EUIPO)",
      office: "EUIPO",
      // Taxe de base (une classe), 2e classe, puis chaque classe à partir de la 3e.
      depot: { premiere: 85000, deuxieme: 5000, suivantes: 15000 },
      renouvellement: { premiere: 85000, deuxieme: 5000, suivantes: 15000 },
      retard: { taux: 0.25, plafond: 150000 },   // 25 % de la taxe de renouvellement, au plus 1 500 €
      source: "EUIPO, « Fees and payments » (règlement (UE) 2017/1001, annexe I)",
      lien: "https://www.euipo.europa.eu/en/trade-marks/before-applying/fees-payments",
      verifieLe: "2026-12-02",
      // Montants repris des pages de l'EUIPO via un moteur de recherche : la page officielle
      // n'a pas pu être lue directement. À confirmer, puis passer à true.
      confirme: false
    }
  };

  // ---------- Classes ----------
  // « 9, 35 et 42 » -> [9, 35, 42] : numéros de 1 à 45, sans doublon, triés.
  // Les nombres hors de 1 à 45 sont rendus à part pour être signalés.
  function lireClasses(texte) {
    var vues = {}, classes = [], invalides = [];
    (String(texte).match(/\d+/g) || []).forEach(function (n) {
      var k = parseInt(n, 10);
      if (k < 1 || k > 45) { invalides.push(n); return; }
      if (!vues[k]) { vues[k] = true; classes.push(k); }
    });
    classes.sort(function (x, y) { return x - y; });
    return { classes: classes, invalides: invalides };
  }

  // ---------- Taxes ----------
  // Détail d'une taxe à n classes : [{libelle, nombre, unitaire, montant}] et total.
  function detail(grille, n) {
    var lignes = [];
    if (n < 1) return { lignes: lignes, total: 0 };
    lignes.push({ libelle: "Première classe", nombre: 1, unitaire: grille.premiere, montant: grille.premiere });
    if (n >= 2) lignes.push({ libelle: "Deuxième classe", nombre: 1, unitaire: grille.deuxieme, montant: grille.deuxieme });
    if (n >= 3) lignes.push({ libelle: "Classes suivantes", nombre: n - 2, unitaire: grille.suivantes, montant: (n - 2) * grille.suivantes });
    // Quand la 2e classe et les suivantes ont le même prix (INPI), une seule ligne.
    if (n >= 3 && grille.deuxieme === grille.suivantes) {
      lignes.splice(1, 2, { libelle: "Classes supplémentaires", nombre: n - 1, unitaire: grille.suivantes, montant: (n - 1) * grille.suivantes });
    } else if (n === 2 && grille.deuxieme === grille.suivantes) {
      lignes[1].libelle = "Classes supplémentaires";
    }
    return { lignes: lignes, total: lignes.reduce(function (t, l) { return t + l.montant; }, 0) };
  }
  function depot(office, n) { return detail(BAREMES[office].depot, n); }
  function renouvellement(office, n) { return detail(BAREMES[office].renouvellement, n); }
  // Supplément pour renouvellement dans le délai de grâce.
  function surtaxe(office, n) {
    var r = BAREMES[office].retard, s = Math.round(renouvellement(office, n).total * r.taux);
    return r.plafond !== null ? Math.min(s, r.plafond) : s;
  }

  // ---------- Dates ----------
  function deux(n) { return (n < 10 ? "0" : "") + n; }
  function finDeMois(a, m) { return new Date(a, m, 0).getDate(); }
  // Décale de k mois : même jour, ramené à la fin du mois si besoin (29 février -> 28).
  function decale(d, k) {
    var t = (d.m - 1) + k, an = d.a + Math.floor(t / 12), mo = ((t % 12) + 12) % 12 + 1;
    return { a: an, m: mo, j: Math.min(d.j, finDeMois(an, mo)) };
  }
  function lendemain(d) {
    var x = new Date(d.a, d.m - 1, d.j + 1);
    return { a: x.getFullYear(), m: x.getMonth() + 1, j: x.getDate() };
  }
  function dateFr(d) { return deux(d.j) + "/" + deux(d.m) + "/" + d.a; }
  function iso(d) { return d.a + "-" + deux(d.m) + "-" + deux(d.j); }
  function compacte(d) { return d.a + deux(d.m) + deux(d.j); }
  function jourOuvrable(d) { var s = new Date(d.a, d.m - 1, d.j).getDay(); return s !== 0 && s !== 6; }

  // Échéances de l'enregistrement, à partir de la date de dépôt.
  //   INPI : l'enregistrement expire au jour anniversaire, 10 ans après le dépôt (CPI, L. 712-1) ;
  //     renouvellement dans l'année qui précède ce jour, puis délai de grâce de 6 mois à compter
  //     du lendemain, avec un supplément de 50 % (R. 712-24) ; une échéance tombant un samedi,
  //     un dimanche ou un jour férié est reportée au premier jour ouvrable suivant (R. 718-2).
  //   EUIPO : l'enregistrement expire au dernier jour du mois de l'anniversaire (règlement
  //     2017/1001, art. 52 et 53) ; renouvellement dans les 6 mois qui précèdent, puis délai de
  //     grâce de 6 mois, avec une surtaxe de 25 % plafonnée à 1 500 €.
  function echeances(office, dateDepot) {
    var anniversaire = decale(dateDepot, 120), expiration, ouverture, grace;
    if (office === "inpi") {
      expiration = anniversaire;
      ouverture = decale(expiration, -12);
      grace = decale(expiration, 6);
    } else {
      expiration = { a: anniversaire.a, m: anniversaire.m, j: finDeMois(anniversaire.a, anniversaire.m) };
      // 6 mois qui se terminent le dernier jour du mois d'échéance : du 1er du 5e mois qui précède.
      ouverture = decale({ a: expiration.a, m: expiration.m, j: 1 }, -5);
      // Grâce : 6 mois à compter du lendemain de l'échéance, soit jusqu'à la fin du 6e mois suivant.
      var g = decale({ a: expiration.a, m: expiration.m, j: 1 }, 6);
      grace = { a: g.a, m: g.m, j: finDeMois(g.a, g.m) };
    }
    return {
      expiration: expiration,
      ouverture: ouverture,
      grace: grace,
      relance6: decale(expiration, -6),
      relance3: decale(expiration, -3),
      priorite: decale(dateDepot, 6),   // délai de priorité (Convention de Paris, art. 4) pour étendre la marque
      expirationOuvrable: jourOuvrable(expiration)
    };
  }

  // ---------- Calendrier (.ics, RFC 5545) ----------
  function echappe(t) {
    return String(t).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  }
  // Lignes de 75 octets au plus, suites précédées d'une espace.
  function plie(ligne) {
    var sortie = [], courant = "", taille = 0, limite = 75;
    Array.from(ligne).forEach(function (c) {
      var o = unescape(encodeURIComponent(c)).length;
      if (taille + o > limite) { sortie.push(courant); courant = " "; taille = 1; }
      courant += c; taille += o;
    });
    sortie.push(courant);
    return sortie.join("\r\n");
  }
  function euros(c) {
    var s = (c / 100).toFixed(2).split(".");
    return s[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ") + "," + s[1] + " €";
  }
  // Petit hachage stable pour les identifiants d'événements.
  function hache(texte) {
    var h = 7;
    for (var i = 0; i < texte.length; i++) h = (h * 131 + texte.charCodeAt(i)) % 2176782336;
    return h.toString(36);
  }

  // Événements d'un dépôt : [{cle, date, titre, description}].
  // d = {office, marque, client, numero, dateDepot, classes:[...], priorite: bool}
  function evenements(d) {
    var e = echeances(d.office, d.dateDepot), b = BAREMES[d.office], n = d.classes.length;
    var nom = "« " + d.marque + " »" + (d.client ? " (" + d.client + ")" : "");
    var ident = [
      "Marque : " + d.marque,
      d.client ? "Client : " + d.client : "",
      "Office : " + b.nom,
      d.numero ? "N° de dépôt : " + d.numero : "",
      "Date de dépôt : " + dateFr(d.dateDepot),
      "Classes : " + d.classes.join(", ") + " (" + n + ")"
    ].filter(Boolean).join("\n");
    var renouv = "Renouvellement possible du " + dateFr(e.ouverture) + " au " + dateFr(e.expiration) + ".\n" +
                 "Taxe de renouvellement en ligne au barème actuel : " + euros(renouvellement(d.office, n).total) + ".\n" +
                 "Délai de grâce jusqu'au " + dateFr(e.grace) + ", avec un supplément de " + euros(surtaxe(d.office, n)) +
                 (d.office === "inpi" ? " (50 %)." : " (25 %, au plus 1 500 €).");
    var liste = [
      { cle: "relance6", date: e.relance6, titre: "Relance client : renouvellement de la marque " + nom + ", échéance dans 6 mois",
        description: "Échéance de l'enregistrement : " + dateFr(e.expiration) + ".\n" + renouv + "\n\n" + ident },
      { cle: "relance3", date: e.relance3, titre: "Relance client : renouvellement de la marque " + nom + ", échéance dans 3 mois",
        description: "Échéance de l'enregistrement : " + dateFr(e.expiration) + ".\n" + renouv + "\n\n" + ident },
      { cle: "expiration", date: e.expiration, titre: "Fin de validité de la marque " + nom + " (" + b.office + ")",
        description: "Dernier jour de l'enregistrement, 10 ans après le dépôt" +
                     (d.office === "euipo" ? " (fin du mois de l'anniversaire)" : "") + ".\n" + renouv +
                     (d.office === "inpi" && !e.expirationOuvrable ? "\nCe jour n'est pas ouvré : le renouvellement reste possible sans supplément le premier jour ouvrable suivant." : "") +
                     "\n\n" + ident }
    ];
    if (d.priorite) {
      liste.unshift({ cle: "priorite", date: e.priorite, titre: "Fin du délai de priorité de la marque " + nom + " (" + b.office + ")",
        description: "Dernier jour pour déposer la même marque dans d'autres pays en revendiquant la priorité de ce dépôt " +
                     "(6 mois, Convention de Paris, art. 4).\n\n" + ident });
    }
    return liste;
  }

  // Fichier .ics de plusieurs dépôts. maintenant : Date, pour l'horodatage.
  function calendrier(depots, maintenant) {
    var t = maintenant || new Date();
    var stamp = t.getUTCFullYear() + deux(t.getUTCMonth() + 1) + deux(t.getUTCDate()) + "T" +
                deux(t.getUTCHours()) + deux(t.getUTCMinutes()) + deux(t.getUTCSeconds()) + "Z";
    var l = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Mini-outils//Taxes de depot de marque//FR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
    depots.forEach(function (d) {
      evenements(d).forEach(function (ev) {
        var uid = hache([d.office, d.marque, d.numero || "", iso(d.dateDepot), ev.cle].join("|")) + "-" + ev.cle + "@mini-outils.fr";
        l.push("BEGIN:VEVENT",
               "UID:" + uid,
               "DTSTAMP:" + stamp,
               "DTSTART;VALUE=DATE:" + compacte(ev.date),
               "DTEND;VALUE=DATE:" + compacte(lendemain(ev.date)),
               "SUMMARY:" + echappe(ev.titre),
               "DESCRIPTION:" + echappe(ev.description),
               "TRANSP:TRANSPARENT",
               // Rappel le jour même, à 9 heures.
               "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + echappe(ev.titre), "TRIGGER:PT9H", "END:VALARM",
               "END:VEVENT");
      });
    });
    l.push("END:VCALENDAR");
    return l.map(plie).join("\r\n") + "\r\n";
  }

  var api = { BAREMES: BAREMES, lireClasses: lireClasses, depot: depot, renouvellement: renouvellement, surtaxe: surtaxe,
              echeances: echeances, evenements: evenements, calendrier: calendrier, decale: decale, dateFr: dateFr,
              iso: iso, euros: euros };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.MoteurMarques = api;
})(typeof window !== "undefined" ? window : this);
