// Contrôles du moteur du récapitulatif des déclarations CA3.
// À lancer depuis la racine du dépôt : node scripts/controle-ca3.js
// Textes construits sur les deux présentations lues : récapitulatif imprimé depuis
// impots.gouv.fr (EFI) et formulaire 3310-CA3 imprimé par le logiciel (EDI), avec les écarts
// que rend lecteur.js (deux espaces ou plus entre deux colonnes).
"use strict";
var C = require("../ca3-moteur.js");
var echecs = 0;
function verifie(nom, obtenu, attendu) {
  var bon = JSON.stringify(obtenu) === JSON.stringify(attendu);
  if (!bon) echecs++;
  console.log((bon ? "ok    " : "ÉCHEC ") + nom + (bon ? "" : " : obtenu " + JSON.stringify(obtenu) + ", attendu " + JSON.stringify(attendu)));
}

// --- Montants ---
verifie("montant 125 000", C.centimes("125 000"), 12500000);
verifie("montant 1 234,56", C.centimes("1 234,56"), 123456);
verifie("montant 1.234", C.centimes("1.234"), 123400);
verifie("montant négatif (1 200)", C.centimes("(1 200)"), -120000);
verifie("cellule à deux montants", C.montantsCellule("125 000 25 000"), [12500000, 2500000]);
verifie("cellule de texte", C.montantsCellule("Taux normal 20 %"), null);

// --- Récapitulatif EFI (impots.gouv.fr) ---
var efi = [
  "N° 3310-CA3",
  "Taxe sur la valeur ajoutée et taxes assimilées  Régime du réel normal – mini réel",
  "Dénomination : SARL EXEMPLE",
  "N° SIRET : 123 456 789 00012",
  "Période d'imposition : Janvier 2026",
  "A  MONTANT DES OPÉRATIONS RÉALISÉES",
  "A1  Ventes, prestations de services  125 000",
  "F2  Livraisons intracommunautaires à destination d'une personne assujettie  8 000",
  "B  DÉCOMPTE DE LA TVA À PAYER",
  "Base hors taxe  Taxe due",
  "08  Taux normal 20 %  100 000  20 000",
  "9B  Taux réduit 10 %  25 000  2 500",
  "16  Total de la TVA brute due (lignes 08 à 5B)  22 500",
  "19  Biens constituant des immobilisations  1 200",
  "20  Autres biens et services  4 300",
  "23  Total TVA déductible (lignes 19 à 2C)  5 500",
  "TD  TVA due (ligne 16 - ligne 23)  17 000",
  "28  TVA nette due (ligne TD - ligne X5)  17 000",
  "32  Total à payer  17 000"
];
var d = C.lire(efi, "efi.pdf");
verifie("EFI : une déclaration", d.length, 1);
d = d[0];
verifie("EFI : présentation", d.presentation, "recapitulatif");
verifie("EFI : période janvier 2026", C.libellePeriode(d.periode), "janvier 2026");
verifie("EFI : SIRET", d.siret, "12345678900012");
verifie("EFI : nom", d.nom, "SARL EXEMPLE");
verifie("EFI : A1", d.v.A1, { m: 12500000 });
verifie("EFI : 08", d.v["08"], { base: 10000000, taxe: 2000000 });
verifie("EFI : 9B", d.v["9B"], { base: 2500000, taxe: 250000 });
verifie("EFI : 20", d.v["20"], { m: 430000 });
verifie("EFI : 32", d.v["32"], { m: 1700000 });
var a = C.analyser(d);
verifie("EFI : contrôles sans écart", a.controles.map(function (c) { return c.ok; }), [true]);
var r = C.recapitulatif([d]);
verifie("EFI : 12 mois affichés", r.lignes.length, 12);
verifie("EFI : janvier B 20 %", r.lignes[0].cols.B, 10000000);
verifie("EFI : janvier C 10 %", r.lignes[0].cols.C, 2500000);
verifie("EFI : janvier I intraco", r.lignes[0].cols.I, 800000);
verifie("EFI : janvier J total", r.lignes[0].cols.J, 13300000);
verifie("EFI : janvier K TVA brute", r.lignes[0].cols.K, 2250000);
verifie("EFI : janvier L ABS", r.lignes[0].cols.L, 430000);
verifie("EFI : janvier M immo", r.lignes[0].cols.M, 120000);
verifie("EFI : janvier O net à payer", r.lignes[0].cols.O, 1700000);
verifie("EFI : 11 mois manquants signalés", /Déclarations manquantes : février/.test(r.alertes[0] || ""), true);

// --- Formulaire imprimé par le logiciel (EDI), trimestriel, crédit ---
var edi = [
  "N°3310-CA3-SD",
  "TAXE SUR LA VALEUR AJOUTÉE ET TAXES ASSIMILÉES",
  "PÉRIODE DE DÉCLARATION Du  01 / 04 / 2026  au  30 / 06 / 2026",
  "Nom ou dénomination  RESTAURANT MIRABELLE",
  "N° d'identification de l'établissement (SIRET) |9|8|7|6|5|4|3|2|1| |0|0|0|1|8|",
  "A1   Ventes, prestations de services     0979   30 000      E1   Exportations hors UE     0032   …………………",
  "A2   Autres opérations imposables        0981   …………………     E2   Autres opérations non imposables   0033   1 500",
  "B2   Acquisitions intracommunautaires    0031   10          F1   Acquisitions intracommunautaires   0055   …………………",
  "08   Taux normal 20 %      0207    10 010     2 002",
  "09   Taux réduit 5,5 %     0105    …………………   …………………",
  "9B   Taux réduit 10 %      0151    20 000     2 000",
  "16    Total de la TVA brute due (lignes 08 à 5B)      4 002",
  "17    Dont TVA sur acquisitions intracommunautaires      0035     2",
  "19    Biens constituant des immobilisations      0703     6 000",
  "20    Autres biens et services       0702     2 500",
  "22    Report du crédit apparaissant ligne 27 de la précédente déclaration     8001     498",
  "23    Total TVA déductible (ligne 19 à 2C)     8 998",
  "25    Crédit de TVA (ligne 23 – ligne 16)     0705     4 996      TD    TVA due (ligne 16 – ligne 23)    8900   …………………",
  "26    Remboursement demandé    8002    …………………",
  "27    Crédit à reporter (ligne 25 – ligne 26)    8003    4 996",
  "28    TVA nette due    8901    0",
  "32    Total à payer    9992    0",
  "0010  0207  0979  0703  0702  8900  0705"
];
d = C.lire(edi, "edi.pdf");
verifie("EDI : une déclaration", d.length, 1);
d = d[0];
verifie("EDI : présentation formulaire", d.presentation, "formulaire");
verifie("EDI : période 2e trimestre", C.libellePeriode(d.periode), "2e trimestre 2026");
verifie("EDI : nom", d.nom, "RESTAURANT MIRABELLE");
verifie("EDI : SIRET dans les cases", d.siret, "98765432100018");
verifie("EDI : A1 (cadre A sur deux colonnes)", d.v.A1, { m: 3000000 });
verifie("EDI : E2 (colonne de droite)", d.v.E2, { m: 150000 });
verifie("EDI : B2 = 10 € (petit montant après le code)", d.v.B2, { m: 1000 });
verifie("EDI : E1 vide non lu", d.v.E1, undefined);
verifie("EDI : 08", d.v["08"], { base: 1001000, taxe: 200200 });
verifie("EDI : 09 vide non lu", d.v["09"], undefined);
verifie("EDI : 22", d.v["22"], { m: 49800 });
verifie("EDI : 25", d.v["25"], { m: 499600 });
verifie("EDI : TD vide", d.v.TD, undefined);
a = C.analyser(d);
verifie("EDI : contrôles sans écart", a.controles.map(function (c) { return c.texte; }), ["Totaux cohérents (lignes 16, 23, TD ou 25, 27, 28 et 32)."]);
r = C.recapitulatif([d]);
verifie("EDI : 4 trimestres affichés", r.lignes.length, 4);
verifie("EDI : T2 crédit P", r.lignes[1].cols.P, 499600);
verifie("EDI : T2 report Q", r.lignes[1].cols.Q, 49800);
verifie("EDI : T2 non impo H", r.lignes[1].cols.H, 150000);
verifie("EDI : T2 net à payer O", r.lignes[1].cols.O, 0);

// --- Écart détecté ---
var faux = efi.slice();
faux[faux.indexOf("16  Total de la TVA brute due (lignes 08 à 5B)  22 500")] = "16  Total de la TVA brute due (lignes 08 à 5B)  23 500";
a = C.analyser(C.lire(faux)[0]);
verifie("Écart sur la ligne 16 signalé", a.controles.some(function (c) { return !c.ok && /Ligne 16/.test(c.texte); }), true);
var tauxFaux = efi.slice();
tauxFaux[tauxFaux.indexOf("08  Taux normal 20 %  100 000  20 000")] = "08  Taux normal 20 %  100 000  19 000";
a = C.analyser(C.lire(tauxFaux)[0]);
verifie("Taxe ≠ base × taux signalée", a.controles.some(function (c) { return /Ligne 08 : la taxe lue/.test(c.texte); }), true);

// --- Plusieurs déclarations dans un même document ---
var deux = efi.concat(efi.map(function (l) { return l.replace("Janvier 2026", "Février 2026"); }));
d = C.lire(deux);
verifie("Deux déclarations dans un document", d.map(function (x) { return C.libellePeriode(x.periode); }), ["janvier 2026", "février 2026"]);
var det = C.detail(d);
verifie("Détail : première colonne date", det.lignes.map(function (l) { return l.date; }), ["31/01/2026", "28/02/2026"]);
verifie("Détail : totaux de janvier et février (08 base, 20, 32)", [det.totaux.ca308b, det.totaux.ca320, det.totaux.ca332], [20000000, 860000, 3400000]);
verifie("Détail : colonnes", det.colonnes.map(function (c) { return c.titre; }).join(" "), "A1 F2 08 base 08 taxe 9B base 9B taxe 16 19 20 23 25 TD 27 28 32");

// --- CA12 (3517-S) imprimée par ACD ---
// Lignes de texte telles que lecteur.js les rend sur une CA12 réelle (montants fictifs) : les
// montants des lignes 16, 19 et 56 sont imprimés un peu plus haut que leur numéro, celui de la
// ligne 54 un peu plus bas ; le numéro « 04 » termine la ligne de texte de la ligne 01.
var ca12 = [
  "N°3517-S-SD",
  "CA 12 (1)",
  "DÉCLARATION RELATIVE À L'EXERCICE OU À LA PÉRIODE DU 01/01/2025  AU 31/12/2025",
  "Nom ou dénomination  Cabinet MARCHAL",
  "Si vous n'avez à remplir aucune ligne de ce formulaire (déclaration \"néant\"), veuillez cocher la case à droite  0010",
  "Taux  5%  9005",
  "01 Achats en franchise ......................................  0037  ....................................  04",
  "personne assujettie ......................................  0034  1 200",
  "02 Exportations hors UE .....................................  0032  ....................................",
  "5A  0207  40 000  8 000",
  "Taux nor mal 20 % ..................................",
  "6C Taux r éduit 10 % ........................  0151  5 000  500",
  "13 Autr es opér ations imposables ..........  0981  ......................",
  "TOTAL DE LA TAXE DUE ( lign es 5A à 13 ) ..........................  8 500",
  "16",
  "18 TVA antér ieur ement déduite à r ever ser ...........  0600  ............",
  "TOTAL DE LA TVA BRUTE DUE ( lign es 16 + 17 + 18 + AD ) ................  8 500",
  "19",
  "20  1 500",
  "Déductions sur factur es (1) ................................  0702  ..........",
  "22  1 500",
  "23 TVA déductible sur immobilisations (1) ..................  0703  300",
  "26  1 800",
  "3 99 25  ST  12345678900012",
  "28 TVA due : ( Ligne 19 - ligne 26 ) ou......................  8900  6 700",
  "29 CRÉDIT : ( Ligne 26 - ligne 19 ) ........................  0705  ..........",
  "30 Acomptes payés et/ou r estant dus (Tot.1 + Tot. 2) ......  0018  2 000",
  "33 SOLDE DÛ  si ligne 28 - (lignes 29+30)  0  ou .............  4 700",
  "70B Taxe annuelle sur les émissions de dioxyde de carbone ......  4323  ..........",
  "51 Crédit à reporter (cette somme est à reporter ligne 24  54 TVA nette due (ligne 33-ligne X5) ...  8901  .....",
  "5 700",
  "de la prochaine déclaration CA 12/CA 12 E) ...  8003  ......",
  "Acomptes (cochez les cases correspondant aux acomptes déduits l. 30). Précisez l'année.",
  "4 700",
  "56 TOTAL À PAY ER (lignes 54+55+Z5) 9992 ....................................."
];
d = C.lire(ca12, "ca12.pdf");
verifie("CA12 : une déclaration", d.length, 1);
d = d[0];
verifie("CA12 : formulaire reconnu", d.formulaire, "ca12");
verifie("CA12 : période année 2025", C.libellePeriode(d.periode), "année 2025");
verifie("CA12 : 04 (numéro en fin de ligne)", d.v["04"], { m: 120000 });
verifie("CA12 : 5A (libellé sous les montants)", d.v["5A"], { base: 4000000, taxe: 800000 });
verifie("CA12 : 6C", d.v["6C"], { base: 500000, taxe: 50000 });
verifie("CA12 : 16 (montant au-dessus du numéro)", d.v["16"], { m: 850000 });
verifie("CA12 : 19", d.v["19"], { m: 850000 });
verifie("CA12 : 20", d.v["20"], { m: 150000 });
verifie("CA12 : 23", d.v["23"], { m: 30000 });
verifie("CA12 : 28", d.v["28"], { m: 670000 });
verifie("CA12 : 30", d.v["30"], { m: 200000 });
verifie("CA12 : 33 (le 0 du libellé écarté)", d.v["33"], { m: 470000 });
verifie("CA12 : 54 (montant sous la ligne)", d.v["54"], { m: 570000 });
verifie("CA12 : 56 (montant au-dessus de la ligne)", d.v["56"], { m: 470000 });
verifie("CA12 : en-tête et SIRET non lus comme montants", d.ignorees, []);
verifie("CA12 : aucune alerte de lecture", d.alertesLecture, []);
a = C.analyser(d);
verifie("CA12 : écart ligne 54 signalé (5 700 au lieu de 4 700)", a.controles.map(function (c) { return c.texte.replace(/[\u00a0\u202f]/g, " "); }), ["Ligne 54 lue 5 700 €, alors que la ligne 33 − la ligne X5 donne 4 700 €.", "Ligne 56 lue 4 700 €, alors que les lignes 54 + 55 + Z5 donne 5 700 €."]);
r = C.recapitulatif([d]);
verifie("CA12 : une ligne dans le récapitulatif", r.lignes.length, 1);
verifie("CA12 : colonne Mois avec l'année sur deux chiffres", r.lignes[0].libelle, "année 25");
verifie("CA3 : colonne Mois « janvier 26 »", C.recapitulatif(C.lire(efi)).lignes.map(function (l) { return l.libelle; }).slice(0, 2), ["janvier 26", "février 26"]);
verifie("CA12 : colonnes du modèle", [r.lignes[0].cols.B, r.lignes[0].cols.C, r.lignes[0].cols.I, r.lignes[0].cols.J, r.lignes[0].cols.K, r.lignes[0].cols.L, r.lignes[0].cols.M, r.lignes[0].cols.O],
        [4000000, 500000, 120000, 4620000, 850000, 150000, 30000, 670000]);

console.log(echecs ? "\n" + echecs + " échec(s)" : "\nTous les contrôles passent.");
process.exit(echecs ? 1 : 0);
