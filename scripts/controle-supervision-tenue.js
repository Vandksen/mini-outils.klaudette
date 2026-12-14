// Contrôles du moteur de la Supervision de la tenue, sur le FEC de démonstration.
// À lancer depuis la racine du dépôt : node scripts/controle-supervision-tenue.js
"use strict";
var F = require("../fec-moteur.js");
var S = require("../supervision-tenue-moteur.js");
var D = require("../supervision-tenue-demo.js");
var echecs = 0;
function verifie(nom, obtenu, attendu) {
  var bon = obtenu === attendu;
  if (!bon) echecs++;
  console.log((bon ? "ok    " : "ÉCHEC ") + nom + (bon ? "" : " : obtenu " + JSON.stringify(obtenu) + ", attendu " + JSON.stringify(attendu)));
}
var r = F.lire(D.texte(), D.nom);
verifie("FEC de démonstration lu sans rejet", r.rejets.length, 0);
var a = S.analyser(r);
function de(ctrl, mot) { return a.constats.filter(function (c) { return c.controle === ctrl && (!mot || (c.compte + " " + c.correction).indexOf(mot) !== -1); }); }

verifie("Exercice 2026", a.exercice.debut + "-" + a.exercice.fin, "01/01/2026-31/12/2026");
verifie("Arrêté au 30/09/2026", a.exercice.arrete, "30/09/2026");
verifie("Régime de TVA détecté : mensuel", a.regimeTva, "mensuel");
verifie("Salariés détectés", a.salaries, true);

verifie("21 numéro FA0020 en double", de("21", "FA0020").length, 1);
verifie("21 trou FA0012", de("21", "FA0012").length, 1);
verifie("22 TTC faux sur FA0008", de("22", "FA0008").length, 1);
verifie("22 écart de 100 €", de("22", "FA0008")[0].montant, 10000);
verifie("23 vente sans TVA FA0010", de("23", "FA0010").length, 1);
verifie("24 pièce hors exercice FA0016", de("24", "FA0016").length, 1);
verifie("24 en rouge", de("24", "FA0016")[0].importance, "rouge");
verifie("31 achat en double BUREAU PLUS", de("31", "BUREAU PLUS").length, 1);
verifie("32 vente en double FA0020", de("32", "FA0020").length, 1);
verifie("33 prélèvement importé deux fois", de("33", "FREE MOBILE").length, 1);
verifie("41 client C004 non lettré ancien", de("41", "C004").length, 1);
verifie("41 hors paires : rien pour C002", de("41", "C002").length, 0);
verifie("42 paire FA0018 sur C002", de("42", "C002").length, 1);
verifie("43 GARAGE CENTRAL débiteur de 600 €", de("43", "GARAGE")[0].montant, 60000);
verifie("51 caisse créditrice le 10/02", de("51", "10/02/2026").length, 1);
verifie("51 solde de −100 €", de("51")[0].montant, -10000);
verifie("51 piste égale au montant", de("51")[0].piste.lignes[3][2], -10000);
verifie("52 caisse au-delà de 5 000 €", de("52", "7 100,00").length, 1);
verifie("61 compte d'attente de −1 200 €", de("61")[0].montant, -120000);
verifie("62 piste vers FA0004", de("62", "FA0004").length, 1);
verifie("71 taux de 19 % sur FA0014", de("71", "FA0014").length, 1);
verifie("71 achat à taux mêlés EP-4410 : pas d'alerte", de("71", "EP-4410").length, 0);
verifie("71 achat avec TVA au-delà de 20 % EP-5120", de("71", "EP-5120").length, 1);
verifie("31 loyer mensuel à référence « Bail » : pas de doublon", de("31", "SCI DU MARCHÉ").length + de("31", "Bail").length, 0);
verifie("72 cadeaux", de("72", "Cadeaux").length, 1);
verifie("72 hébergement", de("72", "VC-301").length, 1);
verifie("72 essence", de("72", "SP-9021").length, 1);
verifie("72 pas d'alerte sur l'entretien du garage", de("72", "GC-112").length, 0);
verifie("73 écart de TVA de mars : 100 €", de("73", "mars")[0].montant, 10000);
verifie("73 seul mois en écart", de("73").length, 1);
verifie("81 paie d'avril manquante", de("81", "avril").length, 1);
verifie("81 seul mois manquant", de("81").length, 1);
verifie("82 OD de TVA de juin manquante", de("82", "juin").length, 1);
verifie("82 seule période manquante", de("82").length, 1);

// Chaque constat suit le format de la revue : « compte : correction », puis la justification.
verifie("Colonne fusionnée « compte : correction »", a.constats.every(function (c) { return c.point === c.compte + " : " + c.correction; }), true);
verifie("Tous les constats ont compte, correction et justification", a.constats.every(function (c) { return c.compte && c.correction && c.justification; }), true);
verifie("Identifiants uniques", a.constats.length, Object.keys(a.constats.reduce(function (o, c) { o[c.id] = 1; return o; }, {})).length);
// Chaque piste de calcul tombe juste : la dernière ligne « = » égale le résultat des lignes qui précèdent.
var pistesJustes = a.constats.filter(function (c) { return c.piste; }).every(function (c) {
  var l = c.piste.lignes, der = l[l.length - 1];
  if (der[0] !== "=" || false) return true;
  var t = 0;
  l.slice(0, -1).forEach(function (x) { t += x[0] === "−" ? -x[2] : x[2]; });
  return t === der[2];
});
verifie("Pistes de calcul justes au centime", pistesJustes, true);

// Réglages : régime forcé, sans salariés, plafond de caisse relevé.
var b = S.analyser(r, { regimeTva: "trimestriel", salaries: "non", plafondCaisse: 1000000 });
verifie("Régime forcé trimestriel", b.regimeTva, "trimestriel");
verifie("Sans salariés : pas de contrôle 81", b.constats.filter(function (c) { return c.controle === "81"; }).length, 0);
verifie("Plafond 10 000 € : pas de contrôle 52", b.constats.filter(function (c) { return c.controle === "52"; }).length, 0);
verifie("FEC vide : aucun constat", S.analyser({ lignes: [] }).constats.length, 0);

console.log(echecs ? "\n" + echecs + " échec(s)" : "\nTous les contrôles passent.");
process.exit(echecs ? 1 : 0);
