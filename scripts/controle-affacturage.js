// Contrôle du moteur de l'outil « Relevé du factor » (affacturage-moteur.js) sur un relevé fictif.
// Usage : node scripts/controle-affacturage.js
"use strict";
var A = require("../affacturage-moteur.js");
var ok = 0, ko = 0;
function verifie(nom, cond, detail) {
  if (cond) ok++; else { ko++; console.log("ÉCHEC " + nom + (detail !== undefined ? " : " + JSON.stringify(detail) : "")); }
}

// Relevé fictif, construit ligne à ligne (soldes exacts), puis brouillé comme le rend la
// reconnaissance de caractères : annotations à la main, montant mal lu (« 82,00 » pour 92,00),
// point de milliers lu comme virgule, numéros parasites collés au solde.
function fmt(c) {
  var a = Math.abs(c), e = String(Math.floor(a / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, "."), ct = ("0" + (a % 100)).slice(-2);
  return e + "," + ct + (c < 0 ? "DB" : "");
}
var MOUV = [
  // [jour, pièce, libellé, sens, montant en euros, bruit]
  [3, "260303000001", "Accès Internet transactionnel", "D", 40, { apres: "627820" }],
  [3, "260303000001", "TVA sur Comm. Prestation de Service", "D", 8],
  [10, "260310000002", "Achat factures", "C", 50000, { avant: "1 D5" }],
  [10, "260310000002", "Avoirs", "D", 100],
  [10, "260310000002", "Virement Fonds De Garantie S/Achat |", "D", 4990, { apres: "ybHO" }],
  [10, "260310000002", "Virement Réserve URSSAF sur Achat", "D", 3992],
  [10, "260310000002", "Commission d'affacturage", "D", 92.5],
  [10, "260310000002", "TVA sur Achat", "D", 18.5],
  [10, "260310000002", "Virement en votre faveur", "D", 40000, { avant: "1 99", prefixe: "; " }],
  [10, "260310000002", "Virement Réserve sur Achat", "D", 10],
  [10, "260310000002", "Ajustement Positif de Balance)? C7", "C", 20000, { apres: "L1L" }],
  [10, "260310000002", "Ajustement Positif de Lettrage", "C", 30000, { solde: "?" }],
  [10, "260310000002", "Ajustement Négatif de Dilution", "D", 171.86, { lu: "17186116 1 066" }],
  [10, "260310000002", "Ajustement Négatif de Dilution", "D", 500, { virgule: true }],
  [10, "260310000002", "Regularisation de Balance", "D", 20000],
  [10, "260310000002", "Regularisation de Lettrage", "D", 29328.14],
  [10, "260310000002", "Achat factures", "C", 10000],
  [10, "260310000002", "Virement Réserve URSSAF sur Achat", "D", 800],
  [10, "260310000002", "Commission d'aff - Export", "D", 18],
  [10, "260310000002", "TVA sur Achat", "D", 3.6],
  [10, "260310000002", "Ajustement Positif de Balance", "C", 500],
  [10, "260310000002", "Regularisation de Balance", "D", 500],
  [10, "260310000002", "Regularisation de Lettrage", "D", 9827.4],
  [31, "260331000003", "Forfait comptes acheteurs", "D", 15],
  [31, "260331000003", "Opération diverse", "D", 30],
  [31, "260331000003", "TVA sur Comm. Prestation de Service", "D", 9],
  [31, "260401000004", "C.D.F. Débitrice France HT", "D", 92, { lu: "82,00" }],
  [31, "260401000004", "TVA sur C.D.F. Débitrice", "D", 18.4]
];
var solde = -10000, texte = [
  "RELEVES COMPTE COURANT Pays : FRANCE Devise: EUR ccv",
  "Relevé numéro 12 du 31/03/26 Domestique",
  "Date Référence Libellé Opérations Valeur Débit Crédit Solde",
  "28/02/26 SOLDE DU PRECEDENT RELEVE " + fmt(solde)
];
MOUV.forEach(function (m) {
  var c = Math.round(m[4] * 100), b = m[5] || {}, j = ("0" + m[0]).slice(-2);
  solde += m[3] === "C" ? c : -c;
  var s = fmt(solde);
  if (b.virgule) s = s.replace(".", ",");
  texte.push((b.prefixe || "") + j + "/03/26 " + m[1] + " " + m[2] + " " + (b.avant ? b.avant + " " : "") + j + "/03/26 " +
             (b.lu || fmt(c)) + " " + (b.apres ? b.apres + " " : "") + (b.solde || "") + s);
});
texte.push("31/03/26 SOLDE DU RELEVE " + fmt(solde));
texte.push("COMPTE COMPENSATION/AJUSTEMENT");
texte.push("01/03/26 260301000009 Compte dédié viré 02/03/26 1.000,00 1.000,00");
var FINAL = solde;

var lu = A.lire(texte);
verifie("relevé reconnu", lu.reconnu);
verifie("numéro et date du relevé", lu.numero === 12 && lu.dateReleve && lu.dateReleve.m === 3 && lu.dateReleve.a === 2026, [lu.numero, lu.dateReleve]);
verifie("solde précédent débiteur", lu.precedent === -10000, lu.precedent);
verifie("solde final débiteur", lu.final === FINAL && FINAL === -16440, [lu.final, FINAL]);
verifie("28 lignes du CCV, pas celles du CCA", lu.lignes.length === 28, lu.lignes.length);

function ligne(n) { return lu.lignes[n - 1]; }
verifie("achat au crédit", ligne(3).credit === 5000000 && ligne(3).code === "caf");
verifie("annotation collée au montant : montant des soldes (171,86)", ligne(13).debit === 17186 && ligne(13).code === "cca", ligne(13));
verifie("virgule de milliers lue (500,00)", ligne(14).debit === 50000, ligne(14));
verifie("virement en votre faveur au débit, compte 517100", ligne(9).debit === 4000000 && ligne(9).code === "fin");
verifie("C.D.F. : montant des soldes (92,00), montant lu 82,00 signalé", ligne(27).debit === 9200 && ligne(27).corrige === 8200 && ligne(27).code === "cdf", ligne(27));
verifie("TVA sur C.D.F. au 445666", ligne(28).code === "tva");
verifie("ligne inconnue au compte d'attente", ligne(25).code === "attente" && lu.alertes.length === 1, [ligne(25), lu.alertes]);
verifie("bloc export repéré", ligne(17)["export"] && ligne(23)["export"] && !ligne(16)["export"], [ligne(16)["export"], ligne(17)["export"]]);
verifie("réserve sur achat au 511500", ligne(10).code === "res");
verifie("lettrage au 467066, régularisation de lettrage au 467063", ligne(12).code === "cca" && ligne(16).code === "caf");

// Contrôles.
var ctl = A.controles(lu, lu.lignes), parCle = {};
ctl.forEach(function (c) { parCle[c.cle] = c; });
verifie("solde du relevé conforme", parCle.solde && parCle.solde.ok === true, parCle.solde);
verifie("ajustements de balance annulés", parCle.balance && parCle.balance.ok === true, parCle.balance);
// TVA : 20 % de (40 + 92,50 + 18 + 15 + 92) = 51,50 ; le relevé porte 8 + 18,50 + 3,60 + 9 + 18,40 = 57,50
// (la TVA de l'opération diverse, passée en attente, n'a pas de base) : écart signalé.
verifie("TVA des frais en écart (frais en attente)", parCle.tva && parCle.tva.ok === false, parCle.tva);
var l25 = ligne(25); l25.code = "frais";
verifie("TVA conforme une fois la ligne classée en frais", A.controles(lu, lu.lignes).filter(function (c) { return c.cle === "tva"; })[0].ok === true);
verifie("467062 : dette en fin de mois", /créditeur de 164,40/.test(parCle.ccv.texte), parCle.ccv.texte);

// Écritures : une par remise, équilibrées, 467062 au solde net.
var ecr = A.ecritures(lu.lignes, {}), d = 0, c = 0;
ecr.forEach(function (e) { d += e.debit || 0; c += e.credit || 0; });
verifie("écritures équilibrées", d === c && d > 0, [d, c]);
var ccv = ecr.filter(function (e) { return e.compte === "467062"; });
verifie("trois lignes 467062 (03/03, 10/03, 31/03)", ccv.length === 3, ccv);
verifie("remise du 10/03 : 467062 débité de 148,00", ccv[1].debit === 14800 && /^Remise 260310000002 du 10\/03\/26$/.test(ccv[1].libelle), ccv[1]);
verifie("frais du 31/03 : 467062 crédité de 164,40", ccv[2].credit === 16440, ccv[2]);
verifie("libellé export", ecr.some(function (e) { return e.libelle === "Achat factures (export)"; }));
verifie("pièce : référence de la remise", ecr.filter(function (e) { return e.date === "10/03/2026"; }).every(function (e) { return e.piece === "260310000002"; }));
var mois = A.ecritures(lu.lignes, { regroupement: "mois", piece: "FACTOR0326" });
var ccvMois = mois.filter(function (e) { return e.compte === "467062"; });
verifie("écriture du mois : une seule ligne 467062, crédit 64,40", ccvMois.length === 1 && ccvMois[0].credit === 6440 && mois[0].piece === "FACTOR0326", ccvMois);
verifie("comptes modifiables", A.ecritures(lu.lignes, { comptes: { ccv: "467000" } }).some(function (e) { return e.compte === "467000"; }));

// Mouvements par compte.
var mv = {}; A.mouvements(lu.lignes).forEach(function (m) { mv[m.code] = m; });
verifie("517100 : financement de 40 000", mv.fin.debit === 4000000);
verifie("467062 : contrepartie de toutes les lignes", mv.ccv.debit - mv.ccv.credit === lu.final - lu.precedent, mv.ccv);

// Export Sage X3 (modèle GAS) : une ligne G par pièce, une ligne D par ligne d'écriture.
var x3 = A.exportX3(ecr, { site: "SITE1", tiers: "FACTOR" }), lx = x3.texte.split("\r\n").filter(Boolean);
verifie("X3 : trois pièces", x3.pieces === 3 && lx.filter(function (l) { return l.charAt(0) === "G"; }).length === 3, x3.pieces);
verifie("X3 : une ligne D par ligne d'écriture", lx.filter(function (l) { return l.charAt(0) === "D"; }).length === ecr.length);
verifie("X3 : en-tête G", lx[0] === "G;ODG;;SITE1;OD;030326;EUR;Relevé CCV du 03/03/2026;260303000001", lx[0]);
var sx = 0; lx.forEach(function (l) { var f = l.split(";"); if (f[0] === "D") sx += Math.round(parseFloat(f[5]) * 100) * +f[4]; });
verifie("X3 : sens et montants équilibrés", sx === 0 && !x3.erreurs.length, [sx, x3.erreurs]);
verifie("X3 : code tiers sur les 467 seulement", lx.every(function (l) { var f = l.split(";"); return f[0] !== "D" || (f[3] === "FACTOR") === /^467/.test(f[2]); }));
var x3b = A.exportX3(ecr, { site: "SITE1", decimal: ",", date: "AAAAMMJJ", champsD: "LIN;ACC;SNS;AMTCUR" });
verifie("X3 : virgule décimale, date AAAAMMJJ, champs réglables", /^G;ODG;;SITE1;OD;20260303;/.test(x3b.texte) && /\r\nD;1;627820;1;40,00\r\n/.test(x3b.texte), x3b.texte.slice(0, 120));
verifie("X3 : site manquant signalé", A.exportX3(ecr, {}).erreurs.length === 1);

// Relevé absent.
verifie("texte sans relevé CCV : non reconnu", !A.lire(["COMPTE COMPENSATION/AJUSTEMENT", "01/03/26 260301000009 Compte dédié viré 02/03/26 1.000,00 1.000,00"]).reconnu);
verifie("libellés reconnus", A.compteDe("Ajustement Réserve BIS(Complément)") === "reb" && A.compteDe("Réajustement FDG (Retrait)") === "fdg" && A.compteDe("Minimum de commission") === "frais");

console.log(ok + " contrôles réussis, " + ko + " en échec.");
process.exit(ko ? 1 : 0);
