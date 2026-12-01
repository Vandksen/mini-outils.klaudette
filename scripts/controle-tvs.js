// Contrôles du moteur des taxes sur l'affectation des véhicules de tourisme (ex-TVS).
// À lancer depuis la racine du dépôt : node scripts/controle-tvs.js
// Montants recalculés à la main et exemples publiés (BOFiP, simulateurs).
"use strict";
var T = require("../tvs-moteur.js");
var echecs = 0;
function verifie(nom, obtenu, attendu) {
  var bon = obtenu === attendu;
  if (!bon) echecs++;
  console.log((bon ? "ok    " : "ÉCHEC ") + nom + (bon ? "" : " : obtenu " + obtenu + ", attendu " + attendu));
}
function tarif(annee, cle, g) { return T.detailCO2(T.BAREMES[annee][cle], g).reduce(function (t, x) { return t + x.montant; }, 0); }
function vp(o) {
  var v = { annee: 2026, b: { a: 2022, m: 6, j: 28 }, categorie: "M1", genre: "VP", energie: "ES", co2: 120, cv: 7, reception: true,
            detention: "propriete", periodes: [{}] };
  Object.keys(o || {}).forEach(function (k) { v[k] = o[k]; });
  return v;
}

// --- Barème WLTP ---
verifie("WLTP 2025, 100 g/km : 193 € (exemple du BOFiP)", tarif(2025, "wltp", 100), 193);
verifie("WLTP 2026, 100 g/km : 213 € (exemple du BOFiP)", tarif(2026, "wltp", 100), 213);
verifie("WLTP 2027, 100 g/km : 232 € (exemple du BOFiP)", tarif(2027, "wltp", 100), 232);
verifie("WLTP 2025, 120 g/km : 333 €", tarif(2025, "wltp", 120), 333);
verifie("WLTP 2026, 120 g/km : 383 €", tarif(2026, "wltp", 120), 383);
verifie("WLTP 2026, 130 g/km : 683 €", tarif(2026, "wltp", 130), 683);
verifie("WLTP 2027, 130 g/km : 932 €", tarif(2027, "wltp", 130), 932);
verifie("WLTP 2026, 4 g/km : 0 €", tarif(2026, "wltp", 4), 0);
verifie("WLTP 2026, 5 g/km : 1 €", tarif(2026, "wltp", 5), 1);
verifie("WLTP 2026, 0 g/km : 0 €", tarif(2026, "wltp", 0), 0);
// 166 g/km en 2026 : 41 + 16 + 96 + 80 + 200 + 1000 + 1200 + 65.
verifie("WLTP 2026, 166 g/km : 2 698 €", tarif(2026, "wltp", 166), 2698);
// --- Barème NEDC ---
// 2026, 100 g/km : 34 x 1 + 7 x 2 + 26 x 3 + 17 x 4 + 13 x 10.
verifie("NEDC 2026, 100 g/km : 324 €", tarif(2026, "nedc", 100), 324);
verifie("NEDC 2027, 33 g/km : 33 € (pas de tranche à 0 €)", tarif(2027, "nedc", 33), 33);
// --- Puissance administrative ---
// 2026, 7 CV : 3 x 2 000 + 3 x 3 000 + 1 x 4 500.
verifie("Puissance administrative 2026, 7 CV : 19 500 €", T.detailPA(T.BAREMES[2026].pa, 7).reduce(function (t, x) { return t + x.montant; }, 0), 19500);

// --- Véhicule complet ---
var r = T.calcule(vp());
verifie("Essence 2022, 120 g/km, année 2026 entière : barème WLTP", r.methode.cle, "wltp");
verifie("… taxe CO2 383,00 €", r.taxeCO2, 38300);
verifie("… catégorie polluants 1", r.categorie.cle, "1");
// 100 € x 59 / 365 + 130 € x 306 / 365 = 125,15 €.
verifie("… taxe polluants 2026 : 125,15 € (tarif relevé au 1er mars)", r.taxePolluants, 12515);
r = T.calcule(vp({ energie: "GO", periodes: [{ debut: { a: 2026, m: 7, j: 1 }, fin: { a: 2026, m: 12, j: 31 } }] }));
verifie("Gazole, 184 jours en 2026 : catégorie la plus polluante", r.categorie.cle, "autre");
verifie("… 184 jours", r.jours, 184);
verifie("… taxe CO2 = 383 x 184 / 365", r.taxeCO2, Math.round(38300 * 184 / 365));
verifie("… taxe polluants = 650 x 184 / 365", r.taxePolluants, Math.round(65000 * 184 / 365));
r = T.calcule(vp({ b: { a: 2018, m: 3, j: 1 }, co2: 100 }));
verifie("Première immatriculation 2018 : barème NEDC", r.methode.cle, "nedc");
r = T.calcule(vp({ b: { a: 2003, m: 3, j: 1 }, energie: "ES" }));
verifie("Première immatriculation 2003 : puissance administrative", r.methode.cle, "pa");
verifie("… essence avant 2011 sans norme Euro : la plus polluante", r.categorie.cle, "autre");
r = T.calcule(vp({ energie: "EL", co2: 0 }));
verifie("Électrique : taxe CO2 nulle", r.taxeCO2, 0);
verifie("Électrique : catégorie E, taxe polluants nulle", r.taxePolluants, 0);
r = T.calcule(vp({ ei: true }));
verifie("Entreprise individuelle : rien à payer", r.total, 0);
r = T.calcule(vp({ e85: true, energie: "FE", co2: 140 }));
verifie("E85, 140 g/km : 84 g/km retenus", r.co2.retenu, 84);
r = T.calcule(vp({ categorie: "N1", genre: "CTTE", carrosserie: "BB", places: 3 }));
verifie("Camionnette 3 places : non soumise", r.soumis.oui, false);
r = T.calcule(vp({ categorie: "N1", genre: "CTTE", carrosserie: "PICK UP", places: 5, cv: 10 }));
verifie("Pick-up 5 places : soumis, barème puissance administrative", r.soumis.oui && r.methode.cle, "pa");
r = T.calcule(vp({ periodes: [{ debut: { a: 2026, m: 1, j: 1 }, fin: { a: 2026, m: 6, j: 30 } }, { debut: { a: 2026, m: 6, j: 1 }, fin: { a: 2026, m: 7, j: 31 } }] }));
verifie("Périodes qui se chevauchent : 212 jours comptés une fois", r.jours, 212);

// --- Véhicules de salariés ---
r = T.calcule(vp({ detention: "salarie", km: 20000 }));
verifie("Salarié, 20 000 km remboursés : coefficient 25 %", r.coefficient, 25);
verifie("… taxe CO2 = 383 x 25 %", r.taxeCO2, 9575);
var t = T.parc([r, T.calcule(vp())]);
verifie("Parc : abattement de 15 000 € absorbe la part du salarié", t.abattement, r.total);
verifie("Parc : taxe CO2 déclarée arrondie à l'euro", t.co2Declare, 38300);

console.log(echecs ? "\n" + echecs + " contrôle(s) en échec." : "\nTous les contrôles sont bons.");
process.exitCode = echecs ? 1 : 0;
