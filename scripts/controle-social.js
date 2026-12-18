// Contrôles du moteur du « Contrôle du cycle social ».
// À lancer depuis la racine du dépôt : node scripts/controle-social.js
// Données : l'exemple fictif du moteur (MIRABELLE ENTREPRISE) et des lignes d'édition construites ici.
"use strict";
var S = require("../social-moteur.js");
var echecs = 0;
function verifie(nom, obtenu, attendu) {
  var bon = obtenu === attendu;
  if (!bon) echecs++;
  console.log((bon ? "ok    " : "ÉCHEC ") + nom + (bon ? "" : " : obtenu " + obtenu + ", attendu " + attendu));
}
function point(r, num) { return r.points.filter(function (p) { return p.num === num; })[0] || {}; }

// --- Exemple fictif ---
var e = S.exemple(), b = S.lireBalance(e.balance);
verifie("Balance de l'exemple : 19 comptes lus, sous-totaux écartés", b.comptes.length, 19);
verifie("Balance : date de clôture lue dans l'en-tête", b.cloture && b.cloture.a, 2025);
var r = S.controler({ balance: b, journal: e.journal, charges: e.charges, repos: e.repos });
verifie("Exemple : 22 points validés", r.bilan.ok, 22);
verifie("Exemple : 3 points à justifier", r.bilan.ecart, 3);
verifie("21. Cotisations patronales concordantes", point(r, "21").statut, "ok");
verifie("24. Net à payer recalculé : 92 591,70 €", point(r, "24").attendu.v, 9259170);
verifie("31. Brut 120 000 € = comptes 641 hors congés", point(r, "31").statut, "ok");
verifie("33. Dotation aux congés payés : écart de -50,00 €", point(r, "33").ecart, -5000);
verifie("41. Charges patronales : TVA de médecine laissée en charge, écart 120,00 €", point(r, "41").ecart, 12000);
verifie("43. Médecine du travail à justifier", point(r, "43").statut, "ecart");
verifie("53. URSSAF : dette attendue 46 008,30 ÷ 12 = 3 834,03 €", point(r, "53").attendu.v, 383403);
verifie("54. Autres organismes : échéances trimestrielles et mensuelle, 3 615,00 €", point(r, "54").attendu.v, 361500);
verifie("55. Prélèvement à la source mensuel par défaut : 200,00 €", point(r, "55").attendu.v, 20000);

// --- Anomalies ---
var repos = JSON.parse(JSON.stringify(e.repos));
repos.arrete = { m: 9, a: 2025 };
r = S.controler({ balance: b, journal: e.journal, charges: e.charges, repos: repos });
verifie("14. État des soldes de repos de septembre : à justifier", point(r, "14").statut, "ecart");
r = S.controler({ balance: S.lireBalance(e.balance + "\nH\t791000\tTransferts de charges\t\t\t-500,00\t0,00\t500,00\t0,00\nH\t425000\tAcompte\t\t\t200,00\t200,00\t0\t0"), journal: e.journal, charges: e.charges, repos: e.repos });
verifie("61. Compte 79 en 2025 : à justifier", point(r, "61").statut, "ecart");
verifie("52. Acompte inchangé depuis N-1 : à justifier", point(r, "52").statut, "ecart");
r = S.controler({ balance: b });
verifie("Sans édition de paie : 11 non contrôlé", point(r, "11").statut, "manque");

// --- Lecture d'une ligne d'édition par la position des montants ---
var entete = [{ x: 216, fin: 241, t: "salariés" }, { x: 264, fin: 281, t: "Base" }, { x: 313, fin: 332, t: "Taux" }, { x: 358, fin: 388, t: "Montant" },
              { x: 422, fin: 439, t: "Base" }, { x: 472, fin: 490, t: "Taux" }, { x: 516, fin: 546, t: "Montant" }];
var lignes = ["0001##DTLSCOTIS##01-2025##12345678900012", "Détails des cotisations De janvier 2025 à décembre 2025", "salariés  Base  Taux  Montant  Base  Taux  Montant",
              "SS001  Maladie  1  1 000.00  7.0000  70.00", "SS021  CSG déductible  1  1 000.00  6.8000  68.00", "URSSAF  68.00  70.00", "Salarial + Patronal  138.00",
              "123, paiement mensuel le 15", "Total des charges  68.00  70.00", "Salarial + Patronal  138.00"];
var positions = [null, null, entete,
  [{ x: 4, fin: 27, t: "SS001" }, { x: 47, fin: 100, t: "Maladie" }, { x: 233, fin: 237, t: "1" }, { x: 418, fin: 454, t: "1 000.00" }, { x: 472, fin: 497, t: "7.0000" }, { x: 530, fin: 554, t: "70.00" }],
  [{ x: 4, fin: 27, t: "SS021" }, { x: 47, fin: 102, t: "CSG déductible" }, { x: 233, fin: 237, t: "1" }, { x: 259, fin: 295, t: "1 000.00" }, { x: 314, fin: 338, t: "6.8000" }, { x: 371, fin: 396, t: "68.00" }],
  [{ x: 47, fin: 90, t: "URSSAF" }, { x: 371, fin: 396, t: "68.00" }, { x: 530, fin: 554, t: "70.00" }],
  [{ x: 47, fin: 120, t: "Salarial + Patronal" }, { x: 530, fin: 554, t: "138.00" }],
  [{ x: 47, fin: 226, t: "123, paiement mensuel le 15" }],
  [{ x: 47, fin: 108, t: "Total des charges" }, { x: 371, fin: 396, t: "68.00" }, { x: 530, fin: 554, t: "70.00" }],
  [{ x: 47, fin: 120, t: "Salarial + Patronal" }, { x: 530, fin: 554, t: "138.00" }]];
var c = S.lirePiece({ lignes: lignes, positions: positions });
verifie("Tableau des charges reconnu", c && c.type, "charges");
verifie("Maladie : taux patronal (colonne de droite)", c.cotisations[0].pat.taux, 7);
verifie("CSG : montant salarial (colonne de gauche)", c.cotisations[1].sal.montant, 6800);
verifie("CSG : aucune part patronale", c.cotisations[1].pat.montant, undefined);
verifie("Organisme URSSAF, paiement mensuel", c.organismes[0].periodicite, "mensuel");
verifie("Total des charges patronales", c.totalPat, 7000);
verifie("SIRET lu", c.siret, "12345678900012");

// --- Document scanné (sans positions), sans codes, décimale virgule ---
var j = S.lirePiece({ lignes: ["Récapitulatif de paie De janvier 2025 à décembre 2025", "Salaire Brut  0  10 000,00",
  "Maladie  1  10 000,00  7,0000  700,00", "CSG déductible  1  9 825,00  6,8000  668,10", "Absence maladie  1  - 7,00  5,0000  - 35,00",
  "Réduction générale  1  - 300,00  - 300,00", "Total des retenues  0  668,10  400,00", "Impôt prélevé à la source  1  9 000,00  - 100,00",
  "Net à payer  0  9 231,90"] });
verifie("Scanné : journal reconnu", j && j.type, "journal");
verifie("Scanné : brut 10 000,00", j.brut, 1000000);
verifie("Scanné : retenues salariales et patronales", j.retenuesSal + "/" + j.retenuesPat, "66810/40000");
verifie("Scanné : prélèvement à la source (montant, pas la base)", j.pas, 10000);
verifie("Scanné : 3 cotisations, absence écartée", j.cotisations.length, 3);
verifie("Scanné : maladie en part patronale", j.cotisations[0].pat.montant, 70000);
verifie("Scanné : CSG en part salariale", j.cotisations[1].sal.montant, 66810);
verifie("Scanné : réduction générale en part patronale", j.cotisations[2].pat.montant, -30000);
verifie("Scanné : période lue", j.periode && j.periode.au.m, 12);
verifie("Scanné : aucune valeur clé manquante", j.manquants.length, 0);
verifie("Document sans titre : non reconnu", S.lirePiece({ lignes: ["Salaire Brut  0  10 000,00"] }), null);
verifie("Document sans titre lu comme journal à la demande", S.lirePiece({ lignes: ["Salaire Brut  0  10 000,00"] }, "journal").brut, 1000000);
verifie("Correction appliquée", S.corrigee(j, { brut: 1200000 }).brut, 1200000);

// --- Repères des lignes et liens comptabilité ↔ pièces (depuis 1.150.0) ---
verifie("Scanné : repère du brut J-2 (rang de la ligne)", j.reperes.brut, "J-2");
verifie("Scanné : repère de la CSG J-4", j.cotisations[1].ref, "J-4");
verifie("Scanné : aucune position, donc aucune boîte", j.lignes[0].boite, null);
verifie("Scanné : lignes lues gardées avec leur page", j.lignes.length + "/" + j.lignes[0].page, "9/1");
verifie("Tableau des charges : repère de l'organisme URSSAF", c.organismes[0].ref, "C-6");
verifie("Tableau des charges : repère de la ligne de périodicité", c.organismes[0].refPer, "C-8");
verifie("Tableau des charges : repère du total", c.reperes.totalPat, "C-9");
// Ligne positionnée (y : ligne de base depuis le bas, h : corps), page A4 de 595 × 842 points.
var A4 = { cadre: [0, 0, 595, 842], rotation: 0 };
var posBrut = [{ x: 59.5, fin: 119, t: "Salaire Brut", y: 742, h: 10 }, { x: 476, fin: 535.5, t: "10 000,00", y: 742, h: 10 }];
var jp = S.lirePiece({ lignes: ["Récapitulatif de paie De janvier 2025 à décembre 2025", "Salaire Brut  10 000,00"], positions: [null, posBrut], pages: [1, 2], formats: { 2: A4 } });
var bx = jp.lignes.filter(function (l) { return l.ref === jp.reperes.brut; })[0];
verifie("Positionné : page de la ligne", bx.page, 2);
verifie("Positionné : boîte x de 10 % à 90 % de la largeur", bx.boite.x + "/" + bx.boite.l, "0.1/0.8");
verifie("Positionné : haut de la boîte (100 points sous le haut de page, moins le corps)", Math.round(bx.boite.y * 842), 92);
var jr = S.lirePiece({ lignes: ["Récapitulatif de paie De janvier 2025 à décembre 2025", "Salaire Brut  10 000,00"], positions: [null, posBrut], pages: [1, 1], formats: { 1: { cadre: [0, 0, 595, 842], rotation: 90 } } });
var br = jr.lignes.filter(function (l) { return l.ref === jr.reperes.brut; })[0].boite;
verifie("Page tournée d'un quart de tour : la ligne devient verticale, à droite", br.l < br.h && br.x > 0.8, true);
var rp = S.lirePiece({ lignes: ["Soldes de repos décembre 2025", "Durand Jean  100,00  40,00  140,00", "Total général  980,00  392,00  1 372,00"] }, "repos");
verifie("Soldes de repos : seule la ligne retenue est gardée (pas les salariés)", rp.lignes.length + "/" + rp.lignes[0].ref, "1/R-3");
// Exemple : liens des points et correspondances.
r = S.controler({ balance: b, journal: e.journal, charges: e.charges, repos: e.repos });
verifie("31. Lien : comptes 641 hors congés et ligne du brut", point(r, "31").lien.comptes.join(",") + " " + point(r, "31").lien.reperes.join(","), "641100,641400 " + e.journal.reperes.brut);
verifie("33. Lien de type variation, sans ligne de pièce", point(r, "33").lien.type + "/" + point(r, "33").lien.reperes.length, "variation/0");
var k = S.correspondances(r, b);
var g645 = k.groupes.filter(function (g) { return g.cle === "645"; })[0];
var c645100 = g645.comptes.filter(function (x) { return x.compte === "645100"; })[0];
verifie("Correspondances : 645100 justifié par les 8 lignes URSSAF du journal", c645100.familles.join() + "/" + c645100.reperes.length, "urssaf/8");
verifie("Correspondances : groupe 641 avec le point 31", k.groupes[0].cle + "/" + k.groupes[0].points.join(), "641/31");
verifie("Correspondances : la ligne du brut renvoie aux comptes 641", k.parRepere[e.journal.reperes.brut].comptes.join(), "641100,641400");
verifie("Correspondances : provision R-3 ↔ 428200", k.parRepere[e.repos.reperes.provision].comptes.join(), "428200,438200");
verifie("Exemple : journal et tableau des charges ont des repères distincts", e.journal.cotisations[0].ref.charAt(0) + e.charges.cotisations[0].ref.charAt(0), "JC");

console.log(echecs ? echecs + " échec(s)" : "Tous les contrôles sont bons.");
process.exit(echecs ? 1 : 0);
