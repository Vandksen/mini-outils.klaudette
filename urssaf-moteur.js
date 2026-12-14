/* Mini-outils — moteur de l'outil « Cotisations Urssaf ».

   1. lire(lignes) : lit le courrier Urssaf « calendrier de paiement de vos cotisations définitives
      N-1 et provisionnelles N » (présentation artistes-auteurs) remis en lignes par lecteur.js :
      date du courrier, années, montants dus par nature (définitif N-1 et provisionnel N),
      provisionnels N-1 déjà appelés, calendrier des échéances.
   2. ventiler(donnees, options) : répartit la régularisation N-1 et le provisionnel N par compte,
      CSG séparée entre part déductible et part non déductible, avec le détail de chaque calcul.
   3. ecritures(ventilation, options) : écriture de constatation, charges au débit par nature et
      compte Urssaf au crédit échéance par échéance (pour le lettrage avec la banque).

   Montants en centimes. Le moteur tourne dans le navigateur (window.MoteurUrssaf) et sous Node
   (scripts/controle-urssaf.js). */
(function (racine) {
  "use strict";

  // ---------- Natures de cotisations ----------
  // Ordre d'affichage. « groupe » : ligne d'écriture qui reçoit la nature.
  var NATURES = [
    { code: "vieillesse", nom: "Vieillesse plafonnée", groupe: "retraite", motif: /vieillesse\s+plafonn|retraite\s+de\s+base|assurance\s+vieillesse(?!\s+d[ée]plafonn)/i },
    { code: "vieillesseDeplaf", nom: "Vieillesse déplafonnée", groupe: "retraite", motif: /vieillesse\s+d[ée]plafonn/i },
    { code: "complementaire", nom: "Retraite complémentaire", groupe: "retraite", motif: /retraite\s+compl[ée]mentaire/i },
    { code: "invalidite", nom: "Invalidité-décès", groupe: "retraite", motif: /invalidit[ée]/i },
    { code: "maladie", nom: "Maladie", groupe: "maladie", motif: /maladie|indemnit[ée]s\s+journali[èe]res/i },
    { code: "famille", nom: "Allocations familiales", groupe: "famille", motif: /allocations?\s+familiales/i },
    { code: "csg", nom: "CSG", groupe: "csg", motif: /contribution\s+sociale\s+g[ée]n[ée]ralis[ée]e|\bcsg\b/i },
    { code: "crds", nom: "CRDS", groupe: "csgNd", motif: /remboursement\s+de\s+la\s+dette|\bcrds\b/i },
    { code: "cfp", nom: "Formation professionnelle", groupe: "cfp", motif: /formation\s+professionnelle|\bcfp\b/i },
    { code: "curps", nom: "CURPS", groupe: "curps", motif: /c?urps|unions?\s+r[ée]gionales/i }
  ];
  // Lignes d'écriture, dans l'ordre. compte : compte proposé par défaut (plan de comptes du site).
  var GROUPES = [
    { code: "retraite", nom: "Retraite", compte: "646200" },
    { code: "maladie", nom: "Maladie", compte: "646100" },
    { code: "famille", nom: "Allocations familiales", compte: "646100" },
    { code: "csgDed", nom: "Csg déductible", compte: "637810" },
    { code: "csgNd", nom: "Csg-Crds non déductible", compte: "637830" },
    { code: "cfp", nom: "Cfp", compte: "633300" },
    { code: "curps", nom: "Curps", compte: "646100" }
  ];
  var MOIS = ["janvier", "fevrier", "mars", "avril", "mai", "juin", "juillet", "aout", "septembre", "octobre", "novembre", "decembre"];

  function sansAccent(t) { return String(t).normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function propre(t) { return String(t).replace(/[  ]/g, " "); }
  function deux(n) { return (n < 10 ? "0" : "") + n; }

  // « 71 141 € », « - 504 € », « 0€ », « 1 234,56 € » -> centimes.
  var RE_EUROS = /(-\s?)?(\d{1,3}(?:[ .]\d{3})*(?:,\d{1,2})?|\d+(?:,\d{1,2})?)\s?€/g;
  function euros(ligne) {
    var r = [], m;
    RE_EUROS.lastIndex = 0;
    while ((m = RE_EUROS.exec(ligne))) {
      var v = Math.round(parseFloat(m[2].replace(/[ .]/g, "").replace(",", ".")) * 100);
      r.push(m[1] ? -v : v);
    }
    return r;
  }
  // Taux « 9,20 % » -> 9.2 (premier de la ligne), ou null.
  function taux(ligne) {
    var m = /(\d{1,2},\d{1,3}|\d{1,2})\s?%/.exec(ligne);
    return m ? parseFloat(m[1].replace(",", ".")) : null;
  }
  function nature(ligne) {
    // « Cotisation vieillesse déplafonnée » avant « plafonnée » : l'ordre des motifs suffit
    // car le motif « plafonnée » exige « vieillesse plafonn » collés.
    for (var i = 0; i < NATURES.length; i++) if (NATURES[i].motif.test(ligne)) return NATURES[i];
    return null;
  }

  // ---------- Lecture du courrier ----------
  function lire(lignes) {
    var d = { dateCourrier: null, anneeDef: null, anneeProv: null, compte: "", def: {}, prov: {}, tauxCsg: {},
              appeleDef: null, appeleProv: null, totalDef: null, totalProv: null, echeances: [], alertes: [] };
    var section = null;
    lignes.forEach(function (brute) {
      var l = propre(brute), s = sansAccent(l).toLowerCase();
      var m;
      if (!d.dateCourrier && (m = /\ble\s+(\d{1,2})(?:er)?\s+([a-z]+)\s+(\d{4})/.exec(s)) && MOIS.indexOf(m[2]) >= 0) {
        d.dateCourrier = { a: +m[3], m: MOIS.indexOf(m[2]) + 1, j: +m[1] };
      }
      if (!d.compte && (m = /n°\s*compte\s*:?\s*([\d ]{6,})/i.exec(l))) d.compte = m[1].trim();
      // Années, d'après l'objet du courrier ou les titres.
      if ((m = /definitives?\s+(\d{4})/.exec(s)) && !d.anneeDef) d.anneeDef = +m[1];
      if ((m = /provisionnelles?\s+(\d{4})/.exec(s)) && !d.anneeProv) d.anneeProv = +m[1];
      // Titres des tableaux détaillés.
      if (/montant detaille/.test(s) && /definitives?/.test(s)) { section = "def"; return; }
      if (/montant detaille/.test(s) && /provisionnelles?/.test(s)) { section = "prov"; return; }
      if (/comment sont calculees/.test(s) || /calendrier de vos paiements/.test(s)) { section = /calendrier/.test(s) ? "cal" : null; return; }

      // Calendrier : « 15 juillet 2026  4 927 €  4 772 €  9 699 € ».
      if ((m = /^\s*(\d{1,2})(?:er)?\s+([a-z]+)\s+(\d{4})\b(.*)$/.exec(s)) && MOIS.indexOf(m[2]) >= 0 && section === "cal") {
        // Cellules : montants en euros ou tirets, dans l'ordre des colonnes.
        var reste = propre(brute).replace(/^\s*\S+\s+\S+\s+\d{4}/, ""), cellules = [], c;
        var re = /(-\s?)?(\d{1,3}(?:[ .]\d{3})*(?:,\d{1,2})?|\d+(?:,\d{1,2})?)\s?€|(?:^|\s)[-–—](?=\s|$)/g;
        while ((c = re.exec(reste))) cellules.push(c[2] ? Math.round(parseFloat(c[2].replace(/[ .]/g, "").replace(",", ".")) * 100) * (c[1] ? -1 : 1) : 0);
        if (cellules.length >= 2) d.echeances.push({ date: { a: +m[3], m: MOIS.indexOf(m[2]) + 1, j: +m[1] }, prov: cellules[0], regul: cellules[1] });
        return;
      }
      if (section === "cal" && /^\s*total\b/.test(s)) { section = null; return; }

      if (section !== "def" && section !== "prov") return;
      var e = euros(l);
      if (/total des montants dus/.test(s)) { if (e.length) d[section === "def" ? "totalDef" : "totalProv"] = e[e.length - 1]; return; }
      if (/deja appeles?/.test(s)) { if (e.length) d[section === "def" ? "appeleDef" : "appeleProv"] = Math.abs(e[e.length - 1]); return; }
      if (/solde a payer/.test(s)) { section = null; return; }
      var n = nature(l);
      // Ligne de cotisation : un libellé reconnu et au moins un montant (le « montant dû » est le dernier).
      if (!n || !e.length) return;
      var cible = section === "def" ? d.def : d.prov;
      cible[n.code] = (cible[n.code] || 0) + e[e.length - 1];
      if (n.code === "csg") {
        var t = taux(l);
        if (t) d.tauxCsg[section] = t;
        // Ligne unique « CSG-CRDS » : la CRDS est comprise dans le taux lu.
        if (/crds|remboursement/i.test(l)) d.tauxCsg[section + "Crds"] = true;
      }
    });
    // Contrôles de lecture.
    var somme = function (o) { return Object.keys(o).reduce(function (t, k) { return t + o[k]; }, 0); };
    if (d.totalDef !== null && somme(d.def) !== d.totalDef) d.alertes.push("Le total des cotisations définitives lu (" + affiche(d.totalDef) + " €) ne correspond pas à la somme des lignes (" + affiche(somme(d.def)) + " €) : vérifiez les montants.");
    if (d.totalProv !== null && somme(d.prov) !== d.totalProv) d.alertes.push("Le total des cotisations provisionnelles lu (" + affiche(d.totalProv) + " €) ne correspond pas à la somme des lignes (" + affiche(somme(d.prov)) + " €) : vérifiez les montants.");
    d.reconnu = Object.keys(d.def).length > 0 || Object.keys(d.prov).length > 0;
    return d;
  }

  // ---------- Ventilation ----------
  // Répartit total entre les clés de base au prorata, au plus fort reste, par pas de unite centimes.
  function prorata(total, base, unite) {
    var cles = Object.keys(base).filter(function (k) { return base[k] > 0; });
    var somme = cles.reduce(function (t, k) { return t + base[k]; }, 0), r = {};
    if (!somme || !total) { cles.forEach(function (k) { r[k] = 0; }); return r; }
    var signe = total < 0 ? -1 : 1, pas = Math.round(Math.abs(total) / unite), parts = [], distribue = 0;
    cles.forEach(function (k) {
      var exact = pas * base[k] / somme, ent = Math.floor(exact);
      parts.push({ k: k, ent: ent, reste: exact - ent });
      distribue += ent;
    });
    parts.slice().sort(function (a, b) { return b.reste - a.reste; }).slice(0, pas - distribue).forEach(function (p) { p.ent++; });
    parts.forEach(function (p) { r[p.k] = signe * p.ent * unite; });
    // Reliquat de centimes si total n'est pas un multiple de unite : sur la plus grosse part.
    var ecart = total - parts.reduce(function (t, p) { return t + r[p.k]; }, 0);
    if (ecart && cles.length) { var max = cles.reduce(function (a, b) { return base[b] > base[a] ? b : a; }); r[max] += ecart; }
    return r;
  }
  function arrondi(v, unite) { return Math.round(v / unite) * unite; }
  function nomNature(code) { for (var i = 0; i < NATURES.length; i++) if (NATURES[i].code === code) return NATURES[i].nom; return code; }

  // donnees : { anneeDef, anneeProv, def, prov, appeleDef, tauxCsg, echeances }
  // options : { tauxCsgDed (6,8), exclues: [indices d'échéances déjà comptabilisées en charges] }
  function ventiler(donnees, options) {
    options = options || {};
    var tauxDed = options.tauxCsgDed || 6.8;
    var ech = donnees.echeances || [], exclues = options.exclues || [];
    var tous = [];
    Object.keys(donnees.def).forEach(function (k) { tous.push(donnees.def[k]); });
    Object.keys(donnees.prov).forEach(function (k) { tous.push(donnees.prov[k]); });
    tous.push(donnees.appeleDef || 0);
    ech.forEach(function (e) { tous.push(e.prov, e.regul); });
    // Courrier en euros ronds : la répartition reste en euros ronds.
    var unite = tous.every(function (v) { return v % 100 === 0; }) ? 100 : 1;
    var aDef = donnees.anneeDef, aProv = donnees.anneeProv;

    // Régularisation N-1 par nature : définitif moins la part des provisionnels déjà appelés.
    var appele = donnees.appeleDef || 0, partAppelee = prorata(appele, donnees.def, unite);
    var totalDef = Object.keys(donnees.def).reduce(function (t, k) { return t + donnees.def[k]; }, 0);
    // Échéances déjà comptabilisées en charges : leur part de provisionnel et de régularisation
    // est retirée des charges, au prorata des natures.
    var exclProv = 0, exclRegul = 0;
    exclues.forEach(function (i) { if (ech[i]) { exclProv += ech[i].prov; exclRegul += ech[i].regul; } });
    var regulBrut = {};
    Object.keys(donnees.def).forEach(function (k) { regulBrut[k] = donnees.def[k] - (partAppelee[k] || 0); });
    var partExclRegul = prorata(exclRegul, regulBrut, unite), partExclProv = prorata(exclProv, donnees.prov, unite);

    var periodes = { regul: {}, prov: {} };   // nature -> { montant, lignes de piste }
    Object.keys(donnees.def).forEach(function (k) {
      var lignes = [["", nomNature(k) + " définitive " + aDef, donnees.def[k]]];
      if (appele) lignes.push(["−", "Part des provisionnels " + aDef + " déjà appelés", partAppelee[k] || 0,
        "dont " + affiche(appele) + " × " + affiche(donnees.def[k]) + " ÷ " + affiche(totalDef)]);
      var v = regulBrut[k];
      if (partExclRegul[k]) { lignes.push(["=", "Régularisation " + aDef, v]); lignes.push(["−", "Part des échéances déjà comptabilisées", partExclRegul[k]]); v -= partExclRegul[k]; }
      periodes.regul[k] = { montant: v, lignes: lignes };
    });
    Object.keys(donnees.prov).forEach(function (k) {
      var lignes = [["", nomNature(k) + " provisionnelle " + aProv, donnees.prov[k]]], v = donnees.prov[k];
      if (partExclProv[k]) { lignes.push(["−", "Part des échéances déjà comptabilisées", partExclProv[k]]); v -= partExclProv[k]; }
      periodes.prov[k] = { montant: v, lignes: lignes };
    });

    // Regroupement par ligne d'écriture ; la CSG est coupée en part déductible et non déductible.
    var lignesEcr = [];
    ["regul", "prov"].forEach(function (p) {
      var annee = p === "regul" ? aDef : aProv, suffixe = p === "regul" ? " régul " + aDef : " prov " + aProv;
      var tauxCsg = (donnees.tauxCsg && (donnees.tauxCsg[p === "regul" ? "def" : "prov"])) || 9.2;
      var acc = {};
      GROUPES.forEach(function (g) { acc[g.code] = { montant: 0, lignes: [] }; });
      NATURES.forEach(function (n) {
        var x = periodes[p][n.code];
        if (!x || !x.montant) return;
        if (n.code === "csg") {
          var ded = arrondi(x.montant * tauxDed / tauxCsg, unite), nd = x.montant - ded;
          var base = x.lignes.concat([["=", "CSG" + suffixe, x.montant]]);
          acc.csgDed.montant += ded;
          acc.csgDed.lignes = acc.csgDed.lignes.concat(base, [["×", "Part déductible " + virgule(tauxDed) + " ÷ " + virgule(tauxCsg)], ["=", "Csg déductible" + suffixe, ded]]);
          acc.csgNd.montant += nd;
          acc.csgNd.lignes.push(["", "CSG" + suffixe, x.montant]);
          acc.csgNd.lignes.push(["−", "Csg déductible" + suffixe, ded]);
          acc.csgNd.lignes.push(["=", "CSG non déductible" + suffixe, nd]);
          return;
        }
        var g = acc[n.groupe];
        g.lignes = g.lignes.concat(x.lignes);
        g.montant += x.montant;
      });
      GROUPES.forEach(function (g) {
        var a = acc[g.code];
        if (!a.montant) return;
        // Calcul posé : chaque nature qui s'ajoute commence par « + » ; la dernière ligne
        // « = » donne le montant de l'écriture (pas de doublon si elle y est déjà).
        var piste = a.lignes.map(function (l, i) { return [i > 0 && l[0] === "" ? "+" : l[0]].concat(l.slice(1)); });
        var fin = piste[piste.length - 1];
        if (fin[0] === "=" && fin[2] === a.montant) fin[1] = g.nom + suffixe;
        else piste.push(["=", g.nom + suffixe, a.montant]);
        lignesEcr.push({ groupe: g.code, nom: g.nom, periode: p, annee: annee, libelle: g.nom + suffixe, montant: a.montant, piste: piste });
      });
    });

    var credits = ech.map(function (e, i) {
      return { date: e.date, montant: e.prov + e.regul, prov: e.prov, regul: e.regul, exclue: exclues.indexOf(i) >= 0 };
    });
    var totalCharges = lignesEcr.reduce(function (t, l) { return t + l.montant; }, 0);
    var totalCredits = credits.reduce(function (t, c) { return t + (c.exclue ? 0 : c.montant); }, 0);
    return { lignes: lignesEcr, credits: credits, totalCharges: totalCharges, totalCredits: totalCredits, unite: unite,
             partAppelee: partAppelee, regul: periodes.regul, prov: periodes.prov };
  }
  function virgule(x) { return String(x).replace(".", ","); }

  // ---------- Écriture ----------
  // options : { date: {a,m,j}, piece, tiers, prefixe, comptes: { groupe: compte } }
  function ecritures(v, options) {
    var o = options || {}, comptes = o.comptes || {}, prefixe = o.prefixe || "Urssaf - ";
    var date = o.date ? deux(o.date.j) + "/" + deux(o.date.m) + "/" + o.date.a : "";
    var r = [];
    v.credits.forEach(function (c) {
      if (c.exclue || !c.montant) return;
      r.push({ date: date, piece: o.piece || "", compte: o.tiers || "431600",
               libelle: prefixe + "Echéance " + deux(c.date.j) + "/" + deux(c.date.m) + "/" + c.date.a,
               debit: c.montant < 0 ? -c.montant : null, credit: c.montant < 0 ? null : c.montant, debut: !r.length });
    });
    v.lignes.forEach(function (l) {
      var compte = comptes[l.groupe] || compteDefaut(l.groupe);
      r.push({ date: date, piece: o.piece || "", compte: compte, libelle: prefixe + l.libelle,
               debit: l.montant < 0 ? null : l.montant, credit: l.montant < 0 ? -l.montant : null, debut: !r.length });
    });
    return r;
  }
  function compteDefaut(g) { for (var i = 0; i < GROUPES.length; i++) if (GROUPES[i].code === g) return GROUPES[i].compte; return ""; }

  function affiche(c) {
    var s = c < 0 ? "-" : "", a = Math.abs(c), e = Math.floor(a / 100), ct = a % 100;
    return s + String(e).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (ct ? "," + deux(ct) : "");
  }

  var api = { NATURES: NATURES, GROUPES: GROUPES, lire: lire, ventiler: ventiler, ecritures: ecritures,
              prorata: prorata, euros: euros, affiche: affiche, nomNature: nomNature };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.MoteurUrssaf = api;
})(typeof window !== "undefined" ? window : this);
