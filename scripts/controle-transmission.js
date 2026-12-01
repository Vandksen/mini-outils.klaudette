// Contrôles du moteur de « Valorisation et transmission ».
// À lancer depuis la racine du dépôt : node scripts/controle-transmission.js
// 1. Reprise d'un dossier de référence (classeur Excel d'origine, montants transformés) : les montants
//    du classeur doivent être retrouvés là où le calcul est inchangé, et les écarts expliqués là où
//    l'outil corrige le classeur (moyennes avec un exercice vide, émoluments au barème réel).
// 2. Quelques montants recalculés à la main (barème, rappel fiscal, article 790, nue-propriété).
// 3. Lecture d'une balance collée.
"use strict";
var T = require("../transmission-moteur.js");
var echecs = 0;
function verifie(nom, obtenu, attendu, tolerance) {
  var bon = typeof attendu === "number" ? Math.abs(obtenu - attendu) <= (tolerance || 0.5) : obtenu === attendu;
  if (!bon) echecs++;
  console.log((bon ? "ok    " : "ÉCHEC ") + nom + (bon ? "" : " : obtenu " + obtenu + ", attendu " + attendu));
}

// --- 1. Dossier de référence ---
// Montants d'un dossier réel multipliés par un même coefficient K, pour ne rien publier du client.
// Les montants du classeur (calcul inchangé) sont attendus multipliés par K ; le ratio Dutreil et le
// taux de nue-propriété ne changent pas. Les droits, non proportionnels, sont recalculés au barème.
// Montants déjà multipliés par K = 0,83 et arrondis à l'euro : les attendus tolèrent l'écart d'arrondi.
var annees = [
  { poids: 1, ca: 699331, ebe: 284447, rex: 281861, cp: 465521, remReel: 90719, remNorm: 83000 },
  { poids: 2, ca: 646133, ebe: 279797, rex: 269132, cp: 216515, remReel: 55909, remNorm: 83000 },
  { poids: 3, ca: 631850, ebe: 181526, rex: 171191, cp: 164207, remReel: 132800, remNorm: 83000 },
  { poids: 4, ca: 636500, ebe: 99412, rex: 93089, cp: 152330, remReel: 132800, remNorm: 83000 }
];
var sarl = T.valoriseExploitation({ exercices: annees, coefReel: 1.3, coefNorm: 1.35, mEbe: 3, mRex: 3, mCa: 2, methode: "ca", decote: 0 });
verifie("Exploitation : 2 × CA moyen pondéré (classeur × K)", sarl.valeur, 1286629, 5);
verifie("Exploitation : moyenne EBE / REX (classeur × K)", sarl.methodes.moyenne, 781561, 5);
verifie("Exploitation : taux de charges différents signalés", sarl.coefsDifferents, true);

// Société immobilière : le classeur faisait la moyenne du CA sur trois ans avec un exercice vide.
var vide = { poids: [1, 1, 1], ca: [null, 30000, 32000] };
verifie("Immobilière : CA moyen sur les seuls exercices renseignés (et non sur trois)", T.moyennePonderee(vide.ca, vide.poids).valeur, 31000);
verifie("Immobilière : deux exercices comptés", T.moyennePonderee(vide.ca, vide.poids).exercices, 2);
var sci = T.valoriseImmobiliere({ exercices: [{ ac: 5000, dettes: 900000, ca: 36000 }], loyer: 36000, taux: 0.06, expertise: 700000, methode: "moyenne", plancher: true });
verifie("Immobilière : moyenne des seules valeurs de marché", sci.bien, 650000);
verifie("Immobilière : actif net réévalué négatif", sci.anr, -245000);
verifie("Immobilière : valeur plancher à zéro", sci.valeur, 0);

// Holding : mêmes actifs que le classeur pour retrouver la chaîne holding → Dutreil → droits.
var holding = T.valoriseHolding({
  actifs: [
    { libelle: "Participation exploitation (99 %)", montant: 1286629 * 0.99, eligible: true },
    { libelle: "Participation immobilière (99,91 %)", montant: 176607 * 0.9991, eligible: false },
    { libelle: "Participation immobilière (15 %)", montant: 0, eligible: false },
    { libelle: "Actif circulant", montant: 710863, eligible: false }
  ], dettes: 50618, decote: 0.20, pctTransmis: 0.55
});
verifie("Holding : valeur après décote (classeur × K)", holding.valeur, 1688365, 5);
verifie("Holding : quote-part transmise (classeur × K)", holding.quotePart, 928601, 5);
verifie("Holding : ratio Dutreil inchangé (58,94 %)", Math.round(holding.ratioDutreil * 10000) / 100, 58.94, 0.005);
var np = T.donation({ quotePart: holding.quotePart, dutreil: true, ratio: holding.ratioDutreil, tauxDutreil: 0.75, age: 51, enfants: 3, mode: "np" });
verifie("Donation NP : valeur imposable en PP après Dutreil (classeur × K)", np.apresDutreil, 518104, 5);
verifie("Donation NP : nue-propriété à 51 ans = 50 %", np.tauxNP, 0.5);
verifie("Donation NP : part par enfant (classeur × K)", np.parEnfant, 86351, 5);
verifie("Donation NP : droits = 3 × barème(part − 100 000)", np.droits, 3 * T.parTranches(Math.max(0, np.parEnfant - 100000), T.BAREME_LIGNE_DIRECTE).montant, 0.01);
verifie("Donation NP : pas de réduction de l'article 790 en démembrement", np.reduction790ParEnfant, 0);
// Émoluments au barème : 6 500 × 4,837 % + 10 500 × 1,995 % + 43 000 × 1,330 % + reste × 0,998 % (et non 1,2 % forfaitaire).
var attendu = 6500 * 0.04837 + 10500 * 0.01995 + 43000 * 0.0133 + (holding.quotePart - 60000) * 0.00998;
verifie("Émoluments HT au barème de l'article A444-67", np.emoluments.ht, attendu, 0.01);
verifie("Émoluments TTC = HT × 1,2", np.emoluments.ttc, attendu * 1.2, 0.01);

// --- 2. Calculs à la main ---
verifie("Barème : 100 000 € taxables", T.parTranches(100000, T.BAREME_LIGNE_DIRECTE).montant, 8072 * 0.05 + 4037 * 0.10 + 3823 * 0.15 + 84068 * 0.20, 0.01);
// Rappel fiscal : 80 000 € donnés il y a 10 ans, 150 000 € aujourd'hui (en PP, sans Dutreil).
var rappel = T.donation({ quotePart: 150000, dutreil: false, age: 60, enfants: 1, mode: "pp", anterieur: 80000 });
verifie("Rappel : abattement restant 20 000", rappel.abattementDispo, 20000);
verifie("Rappel : 130 000 taxables", rappel.taxableParEnfant, 130000);
verifie("Rappel : droits = barème(130 000)", rappel.droits, T.parTranches(130000, T.BAREME_LIGNE_DIRECTE).montant, 0.01);
var rappel2 = T.donation({ quotePart: 50000, dutreil: false, age: 60, enfants: 1, mode: "pp", anterieur: 120000 });
verifie("Rappel : tranches déjà entamées (20 000 taxés avant)", rappel2.droits,
  T.parTranches(70000, T.BAREME_LIGNE_DIRECTE).montant - T.parTranches(20000, T.BAREME_LIGNE_DIRECTE).montant, 0.01);
var pp = T.donation({ quotePart: 1000000, dutreil: true, ratio: 1, tauxDutreil: 0.75, age: 65, enfants: 2, mode: "pp" });
verifie("Article 790 : réduction de moitié en PP, donateur de 65 ans", pp.reduction790ParEnfant, pp.droitsBrutsParEnfant / 2, 0.01);
var pp70 = T.donation({ quotePart: 1000000, dutreil: true, ratio: 1, tauxDutreil: 0.75, age: 70, enfants: 2, mode: "pp" });
verifie("Article 790 : pas de réduction à 70 ans", pp70.reduction790ParEnfant, 0);
var ppSans = T.donation({ quotePart: 1000000, dutreil: false, age: 65, enfants: 2, mode: "pp" });
verifie("Article 790 : pas de réduction sans Dutreil", ppSans.reduction790ParEnfant, 0);
verifie("Art. 669 : 20 ans → NP 10 %", T.tauxNuePropriete(20), 0.1);
verifie("Art. 669 : 21 ans → NP 20 %", T.tauxNuePropriete(21), 0.2);
verifie("Art. 669 : 91 ans → NP 90 %", T.tauxNuePropriete(91), 0.9);
var remise = T.emoluments(300000, T.BAREME_EMOLUMENTS_DONATION, 0.2, 0.2);
verifie("Remise de 20 % sur la part au-delà de 100 000 €", remise.remise, 200000 * 0.00998 * 0.2, 0.01);

// --- 3. Balance collée (comparative, débit positif) ---
var balance = [
  "Compte\tIntitulé\tSld. 31/12/2025\tSld. 31/12/2024",
  "101000\tCapital\t-10000\t-10000",
  "106100\tRéserve légale\t-1000\t-1000",
  "110000\tReport à nouveau\t-50000\t-30000",
  "211000\tTerrains\t100000\t100000",
  "281000\tAmortissements\t-20000\t-15000",
  "164000\tEmprunt\t-60000\t-70000",
  "401000\tFournisseurs\t-5000\t-4000",
  "411000\tClients\t12000\t9000",
  "451100\tCompte courant filiale\t30000\t0",
  "512000\tBanque\t40000\t35000",
  "641000\tRémunérations\t50000\t45000",
  "606000\tAchats non stockés\t20000\t18000",
  "661100\tIntérêts\t2000\t2500",
  "695000\tIS\t3000\t2000",
  "706000\tPrestations\t-110000\t-100000",
  "764000\tProduits financiers\t-1000\t0"
].join("\n");
var lu = T.lireBalance(balance, "comparative");
verifie("Balance : 16 comptes lus", lu.comptes.length, 16);
verifie("Balance : comparative", lu.comparative, true);
verifie("Balance : date du solde N lue", lu.dates[0], "31/12/2025");
var n = T.agregats(lu.comptes, "n");
verifie("Balance N : chiffre d'affaires", n.ca, 110000);
verifie("Balance N : EBE", n.ebe, 40000);
verifie("Balance N : résultat financier", n.rf, -1000);
verifie("Balance N : résultat", n.resultat, 36000);
verifie("Balance N : capitaux propres (avec résultat)", n.cp, 97000);
verifie("Balance N : actif circulant (créances + banque)", n.ac, 82000);
verifie("Balance N : dettes (emprunt + fournisseurs)", n.dettes, 65000);
verifie("Balance N : trésorerie", n.treso, 40000);
verifie("Balance N : actif = passif", n.ain + n.ac, n.cp + n.dettes);
verifie("Balance N : compte courant repéré", n.comptesCourants.length, 1);
var retourne = T.lireBalance(balance.replace(/\t(-?)(\d+)/g, function (m, s, d) { return "\t" + (s ? "" : "-") + d; }), "comparative");
verifie("Balance au sens inverse : retournée", retourne.retourne, true);
verifie("Balance au sens inverse : même CA", T.agregats(retourne.comptes, "n").ca, 110000);

console.log(echecs ? "\n" + echecs + " contrôle(s) en échec." : "\nTous les contrôles passent.");
process.exit(echecs ? 1 : 0);
