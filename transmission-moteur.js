/* Mini-outils — moteur de « Valorisation et transmission » (transmission.html).
   Fonctions de calcul pures, sans lien avec la page : elles se testent seules (scripts/controle-transmission.js).
   Montants en euros (nombres décimaux), pourcentages en fraction (0,75 pour 75 %).
   Une valeur absente vaut null : elle n'est pas comptée comme un zéro dans les moyennes. */
(function (racine) {
  "use strict";

  // ---------- Barèmes ----------
  // Droits de donation en ligne directe (CGI, art. 777, tableau I) et abattement par enfant (art. 779, I).
  var BAREME_LIGNE_DIRECTE = [
    { jusqua: 8072, taux: 0.05 },
    { jusqua: 12109, taux: 0.10 },
    { jusqua: 15932, taux: 0.15 },
    { jusqua: 552324, taux: 0.20 },
    { jusqua: 902838, taux: 0.30 },
    { jusqua: 1805677, taux: 0.40 },
    { jusqua: Infinity, taux: 0.45 }
  ];
  var ABATTEMENT_ENFANT = 100000;
  var RAPPEL_FISCAL_ANS = 15;
  // Émoluments proportionnels de l'acte de donation (code de commerce, art. A444-67 et tableau
  // annexé), hors taxes. Ce sont les taux de la vente multipliés par 1,25. À vérifier sur l'arrêté
  // tarifaire en vigueur : l'outil les affiche et les laisse modifier.
  var BAREME_EMOLUMENTS_DONATION = [
    { jusqua: 6500, taux: 0.04837 },
    { jusqua: 17000, taux: 0.01995 },
    { jusqua: 60000, taux: 0.01330 },
    { jusqua: Infinity, taux: 0.00998 }
  ];
  var TVA = 0.20;
  // Valeur de la nue-propriété selon l'âge de l'usufruitier (CGI, art. 669, I).
  var NUE_PROPRIETE = [
    { moinsDe: 21, np: 0.10 }, { moinsDe: 31, np: 0.20 }, { moinsDe: 41, np: 0.30 }, { moinsDe: 51, np: 0.40 },
    { moinsDe: 61, np: 0.50 }, { moinsDe: 71, np: 0.60 }, { moinsDe: 81, np: 0.70 }, { moinsDe: 91, np: 0.80 },
    { moinsDe: Infinity, np: 0.90 }
  ];
  var TAUX_DUTREIL = 0.75;       // exonération partielle (CGI, art. 787 B)
  var AGE_REDUCTION_790 = 70;    // réduction de 50 % des droits (CGI, art. 790)

  // ---------- Outils ----------
  function nombre(x) { return typeof x === "number" && isFinite(x); }
  // Texte saisi (« 1 234,56 », « 20 % ») -> nombre, ou null si vide ou illisible.
  function lit(txt) {
    if (nombre(txt)) return txt;
    var s = String(txt === undefined || txt === null ? "" : txt).replace(/[\s  €%]/g, "").replace(",", ".");
    if (s === "" || !/^-?\d*\.?\d*$/.test(s) || s === "." || s === "-") return null;
    return parseFloat(s);
  }
  function arrondi(x) { return Math.round(x); }

  // Moyenne pondérée des seules valeurs renseignées : le diviseur est la somme des pondérations
  // des exercices qui ont une valeur. Un exercice vide ne compte donc ni au numérateur ni au
  // dénominateur (correction du classeur d'origine : moyenne sur trois ans avec un exercice vide,
  // diviseur 10 écrit en dur).
  // valeurs : tableau de nombres ou null ; poids : tableau de pondérations (null ou 0 : exercice écarté).
  function moyennePonderee(valeurs, poids) {
    var somme = 0, total = 0, n = 0;
    for (var i = 0; i < valeurs.length; i++) {
      var v = valeurs[i], p = poids[i];
      if (!nombre(v) || !nombre(p) || p <= 0) continue;
      somme += v * p; total += p; n++;
    }
    return total > 0 ? { valeur: somme / total, exercices: n, diviseur: total } : { valeur: null, exercices: 0, diviseur: 0 };
  }

  // Barème progressif : montant imposé par tranches.
  function parTranches(base, bareme) {
    var reste = Math.max(0, base), bas = 0, du = 0, detail = [];
    for (var i = 0; i < bareme.length && reste > 0; i++) {
      var largeur = bareme[i].jusqua - bas, dans = Math.min(reste, largeur);
      if (dans > 0) { du += dans * bareme[i].taux; detail.push({ de: bas, a: bas + dans, taux: bareme[i].taux, montant: dans * bareme[i].taux }); }
      reste -= dans; bas = bareme[i].jusqua;
    }
    return { montant: du, detail: detail };
  }

  function tauxNuePropriete(age) {
    if (!nombre(age)) return null;
    for (var i = 0; i < NUE_PROPRIETE.length; i++) if (age < NUE_PROPRIETE[i].moinsDe) return NUE_PROPRIETE[i].np;
    return 0.9;
  }

  // ---------- Société d'exploitation ----------
  // s : { exercices: [{ poids, ca, ebe, rex, cp, remReel, remNorm, … }], coefReel, coefNorm, mEbe, mRex, mCa, methode, decote }
  // Le retraitement de la rémunération ajoute à l'EBE et au REX l'écart entre la rémunération réelle
  // chargée et la rémunération normative chargée, exercice par exercice, avant la moyenne.
  function valoriseExploitation(s) {
    var ex = s.exercices || [], poids = ex.map(function (e) { return e.poids; });
    var coefR = nombre(s.coefReel) ? s.coefReel : 1, coefN = nombre(s.coefNorm) ? s.coefNorm : 1;
    var ecarts = ex.map(function (e) {
      if (!nombre(e.remReel) && !nombre(e.remNorm)) return 0;
      return (nombre(e.remReel) ? e.remReel * coefR : 0) - (nombre(e.remNorm) ? e.remNorm * coefN : 0);
    });
    var ebeN = ex.map(function (e, i) { return nombre(e.ebe) ? e.ebe + ecarts[i] : null; });
    var rexN = ex.map(function (e, i) { return nombre(e.rex) ? e.rex + ecarts[i] : null; });
    var ca = moyennePonderee(ex.map(function (e) { return e.ca; }), poids);
    var ebe = moyennePonderee(ebeN, poids), rex = moyennePonderee(rexN, poids);
    var cp = derniere(ex, "cp");
    var m = {};
    m.ebe = nombre(ebe.valeur) && nombre(cp.valeur) ? cp.valeur + s.mEbe * ebe.valeur : null;
    m.rex = nombre(rex.valeur) && nombre(cp.valeur) ? cp.valeur + s.mRex * rex.valeur : null;
    m.ca = nombre(ca.valeur) ? s.mCa * ca.valeur : null;
    m.moyenne = nombre(m.ebe) && nombre(m.rex) ? (m.ebe + m.rex) / 2 : null;
    var avant = m[s.methode], decote = nombre(s.decote) ? s.decote : 0;
    return {
      moyennes: { ca: ca, ebeNormatif: ebe, rexNormatif: rex }, ebeNormatifs: ebeN, rexNormatifs: rexN, ecarts: ecarts,
      capitauxPropres: cp, methodes: m, avantDecote: nombre(avant) ? avant : null,
      decote: nombre(avant) ? -avant * decote : null, valeur: nombre(avant) ? avant * (1 - decote) : null,
      coefsDifferents: nombre(s.coefReel) && nombre(s.coefNorm) && s.coefReel !== s.coefNorm
    };
  }
  // Dernier exercice renseigné pour une rubrique (le plus à droite).
  function derniere(ex, cle) {
    for (var i = ex.length - 1; i >= 0; i--) if (nombre(ex[i][cle])) return { valeur: ex[i][cle], index: i };
    return { valeur: null, index: -1 };
  }

  // ---------- Société immobilière ----------
  // La valeur comptable brute du bien est affichée pour mémoire : elle n'entre pas dans la moyenne,
  // qui ne réunit que des valeurs de marché (rendement, expertise).
  // s : { exercices, valeurBrute, loyer, taux, expertise, methode: rendement|expertise|moyenne, plancher, decote }
  function valoriseImmobiliere(s) {
    var ex = s.exercices || [];
    var loyer = nombre(s.loyer) ? s.loyer : derniere(ex, "ca").valeur;
    var rendement = nombre(loyer) && nombre(s.taux) && s.taux > 0 ? loyer / s.taux : null;
    var expertise = nombre(s.expertise) && s.expertise > 0 ? s.expertise : null;
    var bien = null;
    if (s.methode === "rendement") bien = rendement;
    else if (s.methode === "expertise") bien = expertise;
    else {
      var l = [rendement, expertise].filter(nombre);
      bien = l.length ? l.reduce(function (a, b) { return a + b; }, 0) / l.length : null;
    }
    var ac = derniere(ex, "ac"), dettes = derniere(ex, "dettes");
    var anr = nombre(bien) ? bien + (ac.valeur || 0) - (dettes.valeur || 0) : null;
    var avant = nombre(anr) ? (s.plancher && anr < 0 ? 0 : anr) : null, decote = nombre(s.decote) ? s.decote : 0;
    return {
      loyer: loyer, loyerDuCA: !nombre(s.loyer) && nombre(loyer), rendement: rendement, expertise: expertise,
      valeurBrute: nombre(s.valeurBrute) ? s.valeurBrute : derniere(ex, "aib").valeur, bien: bien,
      actifCirculant: ac, dettes: dettes, anr: anr, plancherApplique: !!(s.plancher && nombre(anr) && anr < 0),
      avantDecote: avant, decote: nombre(avant) ? -avant * decote : null, valeur: nombre(avant) ? avant * (1 - decote) : null
    };
  }

  // ---------- Holding transmise et Dutreil ----------
  // actifs : [{ libelle, montant, eligible, participation }] — participations (valeur retenue × détention)
  // et autres actifs ; dettes ; decote ; pctTransmis.
  // Le ratio Dutreil rapporte les actifs cochés « éligibles » au total des actifs (bruts de dettes).
  // Le choix des actifs éligibles reste celui du collaborateur : il est affiché ligne par ligne.
  function valoriseHolding(h) {
    var actifs = h.actifs || [], total = 0, eligibles = 0;
    actifs.forEach(function (a) { if (nombre(a.montant)) { total += a.montant; if (a.eligible) eligibles += a.montant; } });
    var dettes = nombre(h.dettes) ? h.dettes : 0, decote = nombre(h.decote) ? h.decote : 0;
    var avant = total - dettes, valeur = avant * (1 - decote), pct = nombre(h.pctTransmis) ? h.pctTransmis : 1;
    return {
      totalActifs: total, actifsEligibles: eligibles, dettes: dettes, avantDecote: avant, decote: -avant * decote, valeur: valeur,
      quotePart: valeur * pct, ratioDutreil: total > 0 ? Math.max(0, Math.min(1, eligibles / total)) : 0
    };
  }

  // ---------- Donation ----------
  // d : { quotePart (valeur en pleine propriété transmise), dutreil (bool), ratio, tauxDutreil, age, enfants,
  //       anterieur (donations du même donateur depuis moins de 15 ans, par enfant), mode: "np"|"pp",
  //       baremeEmoluments, remise (fraction, sur la part d'assiette au-delà de 100 000 €), tva }
  function donation(d) {
    var enfants = Math.max(1, Math.round(d.enfants || 1));
    var abattementDutreil = d.dutreil ? (nombre(d.ratio) ? d.ratio : 0) * (nombre(d.tauxDutreil) ? d.tauxDutreil : TAUX_DUTREIL) : 0;
    var apresDutreil = d.quotePart * (1 - abattementDutreil);
    var np = tauxNuePropriete(d.age);
    var fraction = d.mode === "np" ? (np === null ? 1 : np) : 1;
    var imposable = apresDutreil * fraction, parEnfant = imposable / enfants;
    // Rappel fiscal : les donations des quinze dernières années consomment d'abord l'abattement,
    // puis les premières tranches du barème. Les droits dus sont la différence entre le barème
    // appliqué au cumul et le barème appliqué aux donations antérieures.
    var anterieur = nombre(d.anterieur) && d.anterieur > 0 ? d.anterieur : 0;
    var abattementDispo = Math.max(0, ABATTEMENT_ENFANT - anterieur);
    var taxableAnterieur = Math.max(0, anterieur - ABATTEMENT_ENFANT);
    var taxable = Math.max(0, parEnfant - abattementDispo);
    var droitsBruts = parTranches(taxableAnterieur + taxable, BAREME_LIGNE_DIRECTE).montant - parTranches(taxableAnterieur, BAREME_LIGNE_DIRECTE).montant;
    // Réduction de 50 % (CGI, art. 790) : donation en pleine propriété de titres sous Dutreil, donateur de moins de 70 ans.
    // Exclue dès qu'il y a démembrement.
    var conditions790 = { pleinePropriete: d.mode === "pp", dutreil: !!d.dutreil, age: nombre(d.age) && d.age < AGE_REDUCTION_790 };
    var reduction790 = conditions790.pleinePropriete && conditions790.dutreil && conditions790.age ? droitsBruts * 0.5 : 0;
    var droitsParEnfant = droitsBruts - reduction790;
    var emol = emoluments(d.quotePart, d.baremeEmoluments || BAREME_EMOLUMENTS_DONATION, d.remise, nombre(d.tva) ? d.tva : TVA);
    return {
      mode: d.mode, tauxNP: np, fraction: fraction, abattementDutreil: abattementDutreil, exonereDutreil: d.quotePart * abattementDutreil,
      apresDutreil: apresDutreil, imposable: imposable, parEnfant: parEnfant, enfants: enfants,
      abattementDispo: abattementDispo, abattementUtilise: Math.min(parEnfant, abattementDispo), taxableParEnfant: taxable, taxableAnterieur: taxableAnterieur,
      droitsBrutsParEnfant: droitsBruts, conditions790: conditions790, reduction790ParEnfant: reduction790,
      droitsParEnfant: droitsParEnfant, droits: droitsParEnfant * enfants, emoluments: emol, total: droitsParEnfant * enfants + emol.ttc
    };
  }

  // Émoluments proportionnels de l'acte, calculés sur la valeur en pleine propriété des biens
  // donnés, même en cas de démembrement. remise : fraction accordée sur la part d'émoluments qui
  // correspond à l'assiette au-delà de 100 000 € (code de commerce, art. L444-2), 0 par défaut.
  function emoluments(assiette, bareme, remise, tva) {
    var b = parTranches(assiette, bareme), r = nombre(remise) && remise > 0 ? remise : 0;
    var auDela = r ? parTranches(assiette, bareme).montant - parTranches(Math.min(assiette, 100000), bareme).montant : 0;
    var ht = b.montant - auDela * r;
    return { assiette: assiette, bruts: b.montant, detail: b.detail, remise: auDela * r, ht: ht, tva: ht * tva, ttc: ht * (1 + tva) };
  }

  // ---------- Lecture d'une balance collée ----------
  // Une ligne par compte : le numéro de compte est la première cellule faite de chiffres, les
  // montants sont en fin de ligne. format : "comparative" (solde N, solde N-1), "solde" (un solde),
  // "debitcredit" (débit, crédit). Soldes signés : débit positif, crédit négatif ; une balance
  // dont les produits sont positifs et les charges négatives est retournée.
  function montant(t) {
    var s = String(t).replace(/[\s  €]/g, "");
    if (/^\(.*\)$/.test(s)) s = "-" + s.slice(1, -1);
    if (/^-?[\d.]*,\d+$/.test(s)) s = s.replace(/\./g, "").replace(",", ".");
    else s = s.replace(/,/g, "");
    if (/-$/.test(s)) s = "-" + s.slice(0, -1);
    return s !== "" && /^-?\d*\.?\d+$/.test(s) ? parseFloat(s) : NaN;
  }
  function lireBalance(texte, format) {
    var comptes = [], rejets = 0, dates = [];
    String(texte || "").split(/\r?\n/).forEach(function (ligne) {
      if (!ligne.trim()) return;
      var c = ligne.split(ligne.indexOf("\t") !== -1 ? "\t" : ";").map(function (x) { return x.trim(); });
      var iCompte = -1;
      for (var i = 0; i < c.length && iCompte < 0; i++) if (/^\d{2,12}$/.test(c[i])) iCompte = i;
      if (iCompte < 0) {
        var trouve = ligne.match(/\d{2}\/\d{2}\/\d{4}/g);
        if (trouve && !dates.length) dates = trouve;
        else if (!/compte|intitul|total/i.test(ligne)) rejets++;
        return;
      }
      var fin = c.length;
      while (fin > iCompte + 1 && c[fin - 1] === "") fin--;
      var debut = fin;
      while (debut > iCompte + 1 && !isNaN(montant(c[debut - 1]))) debut--;
      var m = c.slice(debut, fin).map(montant);
      if (!m.length) { rejets++; return; }
      var intitule = c.slice(iCompte + 1, debut).filter(Boolean)[0] || "";
      var n, p = null;
      if (format === "debitcredit") { if (m.length < 2) { rejets++; return; } n = m[0] - m[1]; }
      else if (format === "solde") n = m[0];
      else { n = m[0]; p = m.length > 1 ? m[1] : null; }
      comptes.push({ compte: c[iCompte], intitule: intitule, n: n, p: p });
    });
    // Sous-totaux de classe (« 6 », « 60 ») collés avec les comptes : écartés, ils compteraient deux fois.
    var longueurs = comptes.map(function (l) { return l.compte.length; });
    var maxi = Math.max.apply(null, longueurs.concat([0]));
    if (maxi >= 6) comptes = comptes.filter(function (l) { return l.compte.length >= 4; });
    var retourne = false, sens = "inconnu";
    var s6 = 0, s7 = 0;
    comptes.forEach(function (l) { if (l.compte[0] === "6") s6 += l.n; if (l.compte[0] === "7") s7 += l.n; });
    if (s6 >= 0 && s7 <= 0) sens = "debit";
    else if (s6 <= 0 && s7 >= 0) { sens = "credit"; retourne = true; }
    if (retourne) comptes.forEach(function (l) { l.n = -l.n; if (l.p !== null) l.p = -l.p; });
    return { comptes: comptes, rejets: rejets, dates: dates, sens: sens, retourne: retourne, comparative: comptes.some(function (l) { return l.p !== null; }) };
  }

  // Rubriques d'un exercice tirées des soldes (débit positif) : cle "n" ou "p".
  function agregats(comptes, cle) {
    var S = function () {
      var prefixes = Array.prototype.slice.call(arguments), t = 0;
      comptes.forEach(function (l) {
        var v = l[cle];
        if (!nombre(v)) return;
        for (var i = 0; i < prefixes.length; i++) if (l.compte.indexOf(prefixes[i]) === 0) { t += v; return; }
      });
      return t;
    };
    var present = comptes.some(function (l) { return nombre(l[cle]); });
    if (!present) return null;
    var r = {};
    r.ca = -S("70");
    r.personnel = S("64");
    r.ebe = -S("70", "71", "72", "74") - S("60", "61", "62", "63", "64");
    r.rex = -S("70", "71", "72", "73", "74", "75", "781", "791") - S("60", "61", "62", "63", "64", "65", "681");
    r.rf = -S("76", "786", "796") - S("66", "686");
    r.rcai = r.rex + r.rf;
    r.rexc = -S("77", "787", "797") - S("67", "687");
    r.is = S("69");
    r.resultat = -S("6", "7");
    r.cp = -S("10", "11", "12", "13", "14") + (S("6", "7") !== 0 ? r.resultat : 0);
    r.aib = S("20", "21", "22", "23", "25", "26", "27");
    r.ain = r.aib + S("28", "29");
    r.treso = S("50", "51", "52", "53", "54");
    var ac = S("3"), dettes = -S("16", "17"), soldes45 = [], tresoActif = 0;
    comptes.forEach(function (l) {
      var v = l[cle], k = l.compte;
      if (!nombre(v) || v === 0) return;
      if ((k[0] === "4" && k.indexOf("49") !== 0) || (k[0] === "5" && k.indexOf("59") !== 0)) {
        if (v > 0) ac += v; else dettes -= v;
        if (k[0] === "5" && v > 0) tresoActif += v;
        if (k.indexOf("45") === 0 && v > 0) soldes45.push({ compte: k, intitule: l.intitule, montant: v });
      }
      if (/^(49|59)/.test(k)) ac += v;   // dépréciations (créditrices) : en moins de l'actif circulant
    });
    r.ac = ac;
    r.tresoActif = tresoActif;
    r.dettes = dettes;
    r.bilan = r.ain + ac;
    r.participations = S("26") + S("296");
    r.autresImmo = r.ain - r.participations;
    r.comptesCourants = soldes45;
    return r;
  }

  var api = {
    BAREME_LIGNE_DIRECTE: BAREME_LIGNE_DIRECTE, ABATTEMENT_ENFANT: ABATTEMENT_ENFANT, RAPPEL_FISCAL_ANS: RAPPEL_FISCAL_ANS,
    BAREME_EMOLUMENTS_DONATION: BAREME_EMOLUMENTS_DONATION, TVA: TVA, NUE_PROPRIETE: NUE_PROPRIETE, TAUX_DUTREIL: TAUX_DUTREIL,
    AGE_REDUCTION_790: AGE_REDUCTION_790,
    lit: lit, arrondi: arrondi, moyennePonderee: moyennePonderee, parTranches: parTranches, tauxNuePropriete: tauxNuePropriete,
    valoriseExploitation: valoriseExploitation, valoriseImmobiliere: valoriseImmobiliere, valoriseHolding: valoriseHolding,
    donation: donation, emoluments: emoluments, lireBalance: lireBalance, agregats: agregats, montant: montant
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.MoteurTransmission = api;
})(this);
