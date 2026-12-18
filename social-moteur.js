// Moteur du « Contrôle du cycle social » : lecture d'une balance collée et des éditions de paie
// de SILAE (Récapitulatif de paie, dit journal des salaires ; Détails des cotisations, dit tableau
// des charges ; Soldes des repos), puis points de validation du cycle.
//
// Lecture des éditions : les lignes et les positions rendues par lecteur.js (MiniLecteur). Chaque
// montant est rangé dans la colonne de l'en-tête (« salariés », puis Base, Taux, Montant salariaux,
// puis Base, Taux, Montant patronaux) dont le bord droit est le plus proche du sien : les chiffres
// sont alignés à droite, et une ligne qui n'a qu'une part, salariale ou patronale, ne se confond
// pas avec l'autre.
//
// Montants en centimes, taux en pour cent. Soldes de balance : débiteur positif, créditeur
// négatif. Le fichier ne touche pas à la page : il sert au navigateur (window.MoteurSocial) comme
// aux contrôles lancés avec node (scripts/controle-social.js).
(function (racine) {
  "use strict";

  // ---------- Outils ----------
  function simple(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function fmt(c) {
    var n = Math.round(c), neg = n < 0;
    n = Math.abs(n);
    var e = String(Math.floor(n / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return (neg ? "-" : "") + e + "," + String(n % 100).padStart(2, "0");
  }
  function fmtTaux(t) { return String(Math.round(t * 1000) / 1000).replace(".", ",") + " %"; }
  // Nombre d'une édition SILAE : point décimal, espaces des milliers, signe séparé (« - 5 416.87 »).
  function nombre(t) {
    var s = String(t).replace(/[\s\u00a0\u202f]/g, "");
    if (!/^-?\d+(\.\d+)?$/.test(s)) return null;
    return parseFloat(s);
  }
  function cts(x) { return Math.round(x * 100); }
  var MOIS = ["janvier", "fevrier", "mars", "avril", "mai", "juin", "juillet", "aout", "septembre", "octobre", "novembre", "decembre"];
  var MOIS_AFF = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  function numMois(m) { return MOIS.indexOf(simple(m)) + 1; }
  function libMois(p) { return p ? MOIS_AFF[p.m - 1] + " " + p.a : ""; }

  // ---------- Balance collée ----------
  // Même lecture que le Contrôle de cohérence : une ligne par compte ou sous-total, le compte est
  // la première cellule faite de chiffres, les montants sont pris en fin de ligne (solde N, solde
  // N-1, puis variation et pourcentage s'ils sont collés).
  function montantBalance(t) {
    var s = String(t).replace(/[\s\u00a0\u202f€]/g, "");
    if (s === "") return NaN;
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, "");
    s = s.replace(",", ".");
    if (!/^-?\d*\.?\d+$/.test(s)) return NaN;
    return Math.round(parseFloat(s) * 100);
  }
  function lireBalance(texte) {
    var comptes = [], rejets = 0, date = "";
    String(texte || "").split(/\r?\n/).forEach(function (ligne) {
      if (!ligne.trim()) return;
      var c = ligne.split(ligne.indexOf("\t") !== -1 ? "\t" : ";").map(function (x) { return x.trim(); });
      var iCompte = -1;
      for (var i = 0; i < c.length && iCompte < 0; i++) if (/^\d{1,12}$/.test(c[i])) iCompte = i;
      if (iCompte < 0) {
        var d = /(\d{2})\/(\d{2})\/(\d{4})/.exec(ligne);
        if (d && !date) date = d[0];
        else if (!/compte|intitul/i.test(ligne)) rejets++;
        return;
      }
      var fin = c.length;
      while (fin > iCompte + 1 && c[fin - 1] === "") fin--;
      var debut = fin;
      while (debut > iCompte + 1 && !isNaN(montantBalance(c[debut - 1]))) debut--;
      if (fin - debut < 1) { rejets++; return; }
      var intitule = c.slice(iCompte + 1, debut).filter(Boolean)[0] || "";
      var cycle = iCompte > 0 ? c[iCompte - 1] : "";
      // Sous-total : sans intitulé ni cycle, ou numéro de trois chiffres au plus.
      if ((!intitule && !cycle) || c[iCompte].length <= 3) return;
      var n = montantBalance(c[debut]), p = fin - debut > 1 ? montantBalance(c[debut + 1]) : 0;
      comptes.push({ compte: c[iCompte], intitule: intitule, n: n, p: p });
    });
    var m = /(\d{2})\/(\d{2})\/(\d{4})/.exec(date);
    return { comptes: comptes, rejets: rejets, cloture: m ? { j: +m[1], m: +m[2], a: +m[3] } : null };
  }

  // ---------- Lecture des éditions de paie ----------
  // Le lecteur ne suppose ni position de colonne, ni libellé exact : il s'adapte au document.
  //   1. Format des nombres : décimale « . » (SILAE) ou « , », d'après la majorité des montants.
  //   2. Colonnes : les montants sont alignés à droite ; leurs bords droits, regroupés à quelques
  //      points près sur tout le document, donnent les colonnes. L'en-tête (Salarial, Patronal, Base,
  //      Taux, Montant…) dit quelle colonne est quoi ; sans en-tête lisible, l'ordre et la forme des
  //      valeurs suffisent (un taux a trois ou quatre décimales, le montant est à droite).
  //   3. Lignes : reconnues par leur sens (synonymes, accents et majuscules ignorés), avec ou sans
  //      code de rubrique. Chaque valeur clé garde la ligne où elle a été lue, pour être vérifiée.
  //   4. PDF scanné (reconnaissance de caractères, sans positions) : lecture par l'ordre des montants
  //      sur la ligne, signalée comme à vérifier.
  var MOTIF = { ".": /^\d{1,3}(?:[ ,]\d{3})*(?:\.\d+)?$|^\d+(?:\.\d+)?$/, ",": /^\d{1,3}(?:[ .]\d{3})*(?:,\d+)?$|^\d+(?:,\d+)?$/ };
  function formatDecimal(texte) {
    var p = (texte.match(/\d\.\d{2}(?!\d)/g) || []).length, v = (texte.match(/\d,\d{2}(?!\d)/g) || []).length;
    return v > p ? "," : ".";
  }
  // Nombre d'une cellule : { v, dec (nombre de décimales), pct } ou null. Signe en tête ou en
  // queue, séparé ou non (« - 5 416.87 », « 5 416,87- »), parenthèses comptables.
  function lireNombre(t, dec) {
    var s = String(t).replace(/[\u00a0\u202f]/g, " ").trim().replace(/\s*€$/, "");
    var pct = /%$/.test(s);
    s = s.replace(/\s*%$/, "");
    var neg = /^-|-$|^\(.*\)$/.test(s);
    s = s.replace(/^-\s*|\s*-$|^\(|\)$/g, "").trim();
    if (!MOTIF[dec].test(s)) return null;
    var partie = s.split(dec), decimales = partie.length > 1 ? partie[1].length : 0;
    var v = parseFloat(partie[0].replace(/[ .,]/g, "") + (decimales ? "." + partie[1] : ""));
    return { v: neg ? -v : v, dec: decimales, pct: pct };
  }
  var CODE = /^([A-Z]{1,3}\d{2,4}(?:\.[A-Z0-9]+)?)(?:\s+(.*))?$/;
  // Lignes d'en-tête et de pied de page : jamais lues comme des données.
  function estEntete(lib) {
    return /##|dossier\s*:|edite le|edition du|^page\b|^page\s*:|\bpage \d+ ?(\/|sur) ?\d+|^nb\b|^code\b|^salaries$|^matricule|^salarie\b|^rubrique|^libelle|^base\s+taux|^(base|taux|montant)$/.test(lib);
  }
  var MOTS_ENTETE = /^(nb|effectif|salaries?|base|taux|montant|salarial(e)?|part salariale|patronal(e)?|part patronale|employeur|provision|charges|patronales|totale?|acquis|pris|solde)$/;

  // Morceaux d'une ligne : texte et nombres, chacun avec sa position (x, fin) quand elle est connue.
  function morceaux(texte, pos, dec) {
    var sortie = [];
    if (pos && pos.length) {
      pos.forEach(function (m) {
        var t = m.t.replace(/[\u00a0\u202f]/g, " ");
        var parts = t.split(/\s{2,}/), debut = 0, larg = (m.fin - m.x) / Math.max(1, t.length);
        parts.forEach(function (p) {
          var i = t.indexOf(p, debut);
          debut = i + p.length;
          if (p.trim()) sortie.push({ t: p.trim(), x: m.x + i * larg, fin: m.x + debut * larg });
        });
      });
    } else {
      // Sans positions : les cellules sont séparées par deux espaces ; dans une cellule, les
      // nombres collés (« 47 166.39 47 166.39 ») sont séparés par leur forme.
      var re = dec === "," ? /-?\s?\d{1,3}(?:[ .]\d{3})*(?:,\d+)?\s?%?|-?\d+(?:,\d+)?/g : /-?\s?\d{1,3}(?:[ ,]\d{3})*(?:\.\d+)?\s?%?|-?\d+(?:\.\d+)?/g;
      String(texte).split(/\s{2,}/).forEach(function (cel) {
        cel = cel.trim();
        if (!cel) return;
        if (/^[-\d\s.,%()]+$/.test(cel)) (cel.match(re) || []).forEach(function (n) { sortie.push({ t: n.trim(), x: null, fin: null }); });
        else sortie.push({ t: cel, x: null, fin: null });
      });
    }
    return sortie.map(function (m) { var n = lireNombre(m.t, dec); m.n = n; return m; });
  }

  // Colonnes du document : bords droits des nombres regroupés, puis rôle de chaque colonne.
  function colonnes(lignes, entetes) {
    var fins = [];
    lignes.forEach(function (l) { l.m.forEach(function (m) { if (m.n && m.fin !== null) fins.push(m); }); });
    if (!fins.length) return null;
    fins.sort(function (a, b) { return a.fin - b.fin; });
    var groupes = [], g = null;
    fins.forEach(function (m) {
      if (!g || m.fin - g.dernier > 4) { g = { m: [], dernier: m.fin }; groupes.push(g); }
      g.m.push(m); g.dernier = m.fin;
    });
    var seuil = Math.max(1, Math.round(lignes.length * 0.02));
    var cols = groupes.filter(function (x) { return x.m.length >= seuil; }).map(function (x) {
      var centres = x.m.map(function (m) { return (m.x + m.fin) / 2; }).sort(function (a, b) { return a - b; });
      var entiers = x.m.every(function (m) { return m.n.dec === 0 && Math.abs(m.n.v) < 10000; });
      var taux = x.m.filter(function (m) { return m.n.pct || m.n.dec >= 3; }).length >= x.m.length * 0.6;
      return { fin: x.m.reduce(function (t, m) { return t + m.fin; }, 0) / x.m.length, centre: centres[Math.floor(centres.length / 2)], entiers: entiers, taux: taux, n: x.m.length };
    });
    if (!cols.length) return null;
    // Côtés salarial et patronal : d'après l'en-tête, sinon d'après les colonnes de taux.
    var hs = entetes.filter(function (h) { return /^(salarial|salariale|part salariale)$/.test(h.mot); })[0];
    var hp = entetes.filter(function (h) { return /^(patronal|patronale|part patronale|employeur)$/.test(h.mot); })[0];
    var limite = null;
    if (hs && hp && hp.centre > hs.centre) limite = (hs.centre + hp.centre) / 2;
    var cTaux = cols.filter(function (c) { return c.taux; });
    var debut = cols[0].entiers && cols.length > 1 ? 1 : 0;
    if (debut) cols[0].role = "nb";
    if (limite === null) {
      if (cTaux.length >= 2) {
        var i2 = cols.indexOf(cTaux[1]);
        limite = (cols[i2 - 2] ? (cols[i2 - 2].fin + cols[i2 - 1].centre) / 2 : cols[i2 - 1].centre - 1);
      } else if (cols.length - debut >= 6) limite = (cols[debut + 2].fin + cols[debut + 3].centre) / 2;
    }
    var cote = function (c) { return limite === null ? (hp && !hs ? "pat" : "sal") : (c.centre < limite ? "sal" : "pat"); };
    ["sal", "pat"].forEach(function (s) {
      var liste = cols.filter(function (c) { return !c.role && cote(c) === s; });
      if (!liste.length) return;
      liste[liste.length - 1].role = s + ".montant";
      liste.slice(0, -1).forEach(function (c) { c.role = s + (c.taux ? ".taux" : ".base"); });
      // Deux colonnes de base d'un même côté : la plus proche du montant est le taux.
      var bases = liste.filter(function (c) { return c.role === s + ".base"; });
      if (bases.length > 1) bases[bases.length - 1].role = s + ".taux";
    });
    return cols;
  }
  function role(cols, m) {
    var c = null, e = Infinity;
    cols.forEach(function (x) { var d = Math.abs(m.fin - x.fin); if (d < e) { e = d; c = x; } });
    return e <= 8 ? c.role : null;
  }

  // Lignes d'un document : libellé, code, nombre de salariés et parts salariale et patronale.
  function lignesDoc(doc) {
    var dec = formatDecimal(doc.texte), avecPos = doc.positions.some(function (p) { return p && p.length; });
    var lignes = [], entetes = [];
    doc.lignes.forEach(function (texte, i) {
      var pos = doc.positions[i], lib0 = simple(texte).trim();
      var m = morceaux(texte, pos, dec);
      var mots = m.filter(function (x) { return !x.n; }).map(function (x) { return simple(x.t); });
      // Ligne d'en-tête de colonnes : faite de mots d'en-tête seulement.
      if (mots.length >= 2 && mots.every(function (w) { return w.split(/\s+/).every(function (y) { return MOTS_ENTETE.test(y) || /^(n-1|n|cp|\+|de|du|des)$/.test(y); }) || MOTS_ENTETE.test(w); })) {
        m.forEach(function (x) { if (!x.n && x.x !== null) entetes.push({ mot: simple(x.t), centre: (x.x + x.fin) / 2, fin: x.fin }); });
        return;
      }
      if (estEntete(lib0)) return;
      lignes.push({ texte: texte, m: m, i: i });
    });
    var cols = avecPos ? colonnes(lignes.filter(function (l) { return l.m.filter(function (x) { return x.n; }).length >= 1; }), entetes) : null;
    var sortie = lignes.map(function (l) {
      var r = { code: "", libelle: "", nb: null, sal: {}, pat: {}, nombres: [], texte: l.texte.replace(/\s+/g, " ").trim(), i: l.i };
      var textes = [];
      l.m.forEach(function (x, k) {
        // Un nombre à gauche, avant tout autre nombre et collé au texte, fait partie du libellé (« PST 66 »).
        if (x.n && cols && !role(cols, x)) { textes.push(x.t); return; }
        if (x.n) { r.nombres.push({ v: x.n, role: cols ? role(cols, x) : null }); return; }
        if (!r.code && !textes.length) {
          var c = CODE.exec(x.t);
          if (c) { r.code = c[1]; if (c[2]) textes.push(c[2]); return; }
        }
        var colle = /^(.*[A-Za-zÀ-ÿ.)])(\d{1,3})$/.exec(x.t);
        if (colle && cols && cols[0].role === "nb" && Math.abs(x.fin - cols[0].fin) < 8) { textes.push(colle[1]); r.nb = +colle[2]; return; }
        textes.push(x.t);
      });
      r.libelle = textes.join(" ").replace(/\s+/g, " ").trim();
      if (cols) {
        r.nombres.forEach(function (n) {
          if (n.role === "nb") { r.nb = n.v.v; return; }
          var p = n.role.split(".");
          r[p[0]][p[1]] = p[1] === "taux" ? n.v.v : cts(n.v.v);
        });
      } else ordre(r);
      r.nb = r.nb === null ? null : r.nb;
      r.aMontant = r.sal.montant !== undefined || r.pat.montant !== undefined;
      return r;
    });
    sortie.ocr = !avecPos;
    sortie.colonnes = cols;
    return sortie;
  }
  // Sans positions : rôle des nombres d'après leur ordre et leur forme.
  function ordre(r) {
    var v = r.nombres.map(function (n) { return n.v; });
    if (v.length > 1 && v[0].dec === 0 && Math.abs(v[0].v) < 1000 && !v[0].pct) { r.nb = v[0].v; v = v.slice(1); }
    var estTaux = function (n) { return n && (n.pct || n.dec >= 3); };
    function pose(cote, b, t, m) { if (b) r[cote].base = cts(b.v); if (t) r[cote].taux = t.v; if (m) r[cote].montant = cts(m.v); }
    var salarial = /csg|crds|salari|net|brut|retenue|impot|preleve/.test(simple(r.libelle)) && !/patronal/.test(simple(r.libelle));
    if (v.length >= 6) { pose("sal", v[0], v[1], v[2]); pose("pat", v[3], v[4], v[5]); }
    else if (v.length === 5) { if (estTaux(v[1])) { pose("sal", v[0], v[1], v[2]); pose("pat", v[3], null, v[4]); } else { pose("sal", v[0], null, null); pose("pat", v[1], v[2], v[3]); } }
    else if (v.length === 4) { if (estTaux(v[2])) pose("pat", v[1], v[2], v[3]); else { pose("sal", v[0], v[1], null); pose("pat", null, null, v[3]); } }
    else if (v.length === 3) pose(salarial ? "sal" : "pat", v[0], estTaux(v[1]) ? v[1] : null, v[2]);
    else if (v.length === 2 && /impot|preleve|csg|crds/.test(simple(r.libelle)) && !/^total/.test(simple(r.libelle)) && !estTaux(v[0])) pose("sal", v[0], null, v[1]);
    // Deux montants égaux (réduction générale : base et montant) : une seule part, patronale sauf libellé salarial.
    else if (v.length === 2 && v[0].v === v[1].v && !/^total/.test(simple(r.libelle))) pose(salarial ? "sal" : "pat", v[0], null, v[1]);
    else if (v.length === 2) { if (estTaux(v[0])) pose(salarial ? "sal" : "pat", null, v[0], v[1]); else { pose("sal", null, null, v[0]); pose("pat", null, null, v[1]); } }
    else if (v.length === 1) pose(salarial ? "sal" : "pat", null, null, v[0]);
  }

  function identite(texte) {
    var s = simple(texte), r = { dossier: "", siret: "", edition: "", periode: null };
    var d = /dossier\s*:?\s*(\S+)/.exec(s);
    r.dossier = d ? d[1].toUpperCase() : "";
    var si = /siret\s*:?\s*(\d[\d ]{13,16})/.exec(s) || /##(\d{14})\b/.exec(s) || /\b(\d{14})\b/.exec(s);
    r.siret = si ? si[1].replace(/\s/g, "").slice(0, 14) : "";
    var e = /edit(?:e|ion)(?: le| du)?\s*:?\s*(\d{2}\/\d{2}\/\d{4})/.exec(s);
    r.edition = e ? e[1] : "";
    var mo = MOIS.join("|");
    var p = new RegExp("(?:de|du)\\s+(" + mo + ")\\s+(\\d{4})\\s+(?:a|au)\\s+(" + mo + ")\\s+(\\d{4})").exec(s);
    if (p) r.periode = { du: { m: numMois(p[1]), a: +p[2] }, au: { m: numMois(p[3]), a: +p[4] } };
    var q = /(?:du|periode\s*:?)\s*(\d{2})\/(\d{2})\/(\d{4})\s*(?:au|a|-)\s*(\d{2})\/(\d{2})\/(\d{4})/.exec(s);
    if (!r.periode && q) r.periode = { du: { m: +q[2], a: +q[3] }, au: { m: +q[5], a: +q[6] } };
    var an = /(?:annee|exercice)\s*:?\s*(\d{4})\b/.exec(s);
    if (!r.periode && an) r.periode = { du: { m: 1, a: +an[1] }, au: { m: 12, a: +an[1] } };
    return r;
  }
  function typePiece(texte) {
    var s = simple(texte);
    if (/soldes? des (repos|conges)|etat des (repos|conges)|provisions? (pour|des|de) conges|compteurs? (de|des) conges/.test(s)) return "repos";
    if (/details? des cotisations|tableau des charges|etat des charges|recapitulatif des (cotisations|charges)|charges sociales par organisme|bordereau/.test(s)) return "charges";
    if (/recapitulatif de (la )?paie|journal (de la |des )?(paie|salaires)|livre de paie|cumuls? (de )?paie|etat recapitulatif/.test(s)) return "journal";
    return "";
  }

  // Famille d'une cotisation : par son code de rubrique SILAE, sinon par son libellé.
  function famille(c) {
    var lib = simple(c.libelle), code = c.code || "";
    if (/\.T$/.test(code) || /^tva\b/.test(lib)) return "tva";
    if (/^K\d/.test(code)) return "";
    if (/formation prof|apprentissage|contribution unique|\bcufpa\b|\bcpf.?cdd\b/.test(lib)) return "taxes";
    if (/medecine|sante au travail/.test(lib) || /^DI/.test(code)) return "medecine";
    if (/^SS/.test(code)) return "urssaf";
    if (/^CH/.test(code)) return "chomage";
    if (/^AA/.test(code)) return "retraite";
    if (/^P[RS]/.test(code)) return "prevoyance";
    if (/^TC/.test(code)) return "autres";
    if (/retraite|agirc|arrco|equilibre (general|technique)|\bceg\b|\bcet\b|\bapec\b|\bt[ur]?[12]\b/.test(lib)) return "retraite";
    if (/chomage|\bags\b|garantie des salaires|france travail|pole emploi/.test(lib)) return "chomage";
    if (/maladie|vieillesse|allocations? familiales|accident du travail|\bat\b|\bcsg\b|\bcrds\b|fnal|solidarite autonomie|\bcsa\b|dialogue social|reduction generale|versement mobilite|transport|forfait social|urssaf/.test(lib)) return "urssaf";
    if (/prevoyance|mutuelle|frais de sante|complementaire sante|\bsante\b|deces|incapacite/.test(lib)) return "prevoyance";
    return "autres";
  }
  // Ligne de cotisation : un code de rubrique, ou une part patronale (ou un taux salarial) sur un
  // libellé de cotisation, hors lignes de salaire, d'absence et de totaux.
  var PAS_COTISATION = /absence|conges|indemnit|heures|salaire de base|sous-total|^total|plafond|tranche [ab]$|^brut|^net|base csg|abattement|reintegration|cout global|avantage|acompte|^remuneration|montant net/;
  // avecCodes : le document code ses rubriques, une ligne sans code n'est donc pas une cotisation.
  function estCotisation(l, avecCodes) {
    var lib = simple(l.libelle);
    if (l.code && CODE.test(l.code) && !/^K\d/.test(l.code)) return l.aMontant;
    if (avecCodes || !l.aMontant || PAS_COTISATION.test(lib) || /^K\d/.test(l.code)) return false;
    // Une cotisation a une base ou un taux ; une ligne d'organisme n'a que des montants.
    if (l.sal.base === undefined && l.sal.taux === undefined && l.pat.base === undefined && l.pat.taux === undefined) return false;
    var f = famille(l);
    // Part salariale seule : seulement une cotisation salariale connue (une absence a aussi un taux).
    if (l.pat.montant === undefined && !/csg|crds|vieillesse|retraite|chomage|prevoyance|mutuelle|apec|equilibre|ceg|\bcet\b|sante/.test(lib)) return false;
    return f !== "autres" ? (l.pat.montant !== undefined || l.sal.taux !== undefined) : l.pat.taux !== undefined;
  }
  function codes(lignes) { return lignes.filter(function (l) { return l.code && !/^K\d/.test(l.code); }).length >= 3; }
  // Ligne de l'impôt prélevé à la source : son code (K07 dans SILAE), ou son libellé avec une base
  // (la ligne de l'organisme DGFIP n'a qu'un montant).
  function estPAS(l) {
    var lib = simple(l.libelle);
    if (/^K\d/.test(l.code)) return /source/.test(lib);
    return /(impot|ir)\b.*(source|preleve)|prelevement a la source|^pas\b/.test(lib) && !/^net|base|^total|nette/.test(lib) && (l.sal.base !== undefined || l.sal.taux !== undefined);
  }
  function montantDe(l) { return l.sal.montant !== undefined ? l.sal.montant : l.pat.montant; }
  // Garde la valeur et sa ligne source (la première trouvée).
  function retient(r, cle, v, l) {
    if (v === undefined || r[cle] !== undefined) return;
    r[cle] = v;
    r.sources[cle] = l.texte;
    if (l.i !== undefined) (r._i || (r._i = {}))[cle] = l.i;   // rang de la ligne, pour son repère
  }

  function lireJournal(doc) {
    var r = identite(doc.texte), lignes = lignesDoc(doc), avecCodes = codes(lignes);
    r.type = "journal"; r.cotisations = []; r.sources = {}; r.ocr = lignes.ocr; r._lignes = lignes.map(function (l) { return l.i; });
    lignes.forEach(function (l) {
      var lib = simple(l.libelle);
      if (estPAS(l)) { if (montantDe(l) !== undefined) retient(r, "pas", Math.abs(montantDe(l)), l); return; }
      if (/^net (a payer )?avant (impot|ir|pas|prelevement)/.test(lib)) { retient(r, "netAvantIR", montantDe(l), l); return; }
      if (estCotisation(l, avecCodes)) { l.famille = famille(l); r.cotisations.push(l); return; }
      if (/^(total )?(salaire )?brut( total| soumis)?$/.test(lib)) retient(r, "brut", montantDe(l), l);
      else if (/^total (des )?(retenues|cotisations)( salariales et patronales)?$/.test(lib)) {
        retient(r, "retenuesSal", l.sal.montant || 0, l);
        retient(r, "retenuesPat", l.pat.montant || 0, l);
      } else if (/^total (des )?(retenues|cotisations|charges) salariales?$/.test(lib)) retient(r, "retenuesSal", montantDe(l), l);
      else if (/^total (des )?(retenues|cotisations|charges) patronales?$/.test(lib)) retient(r, "retenuesPat", montantDe(l), l);
      else if (/^net (a payer|paye|verse)( au salarie)?$/.test(lib)) retient(r, "netAPayer", montantDe(l), l);
      else if (/^cout (global|total|employeur)/.test(lib)) retient(r, "coutGlobal", montantDe(l), l);
      if (/maladie/.test(lib) && !l.code && !estCotisation(l, avecCodes)) r.maladie = true;
    });
    r.apprentis = r.cotisations.some(function (c) { return /apprenti/.test(simple(c.libelle)); });
    return r;
  }

  function lireCharges(doc) {
    var r = identite(doc.texte), lignes = lignesDoc(doc), avecCodes = codes(lignes);
    r.type = "charges"; r.cotisations = []; r.organismes = []; r.sources = {}; r.ocr = lignes.ocr; r._lignes = lignes.map(function (l) { return l.i; });
    var courantes = [], dernier = null;
    lignes.forEach(function (l) {
      var lib = simple(l.libelle);
      var per = /\b(mensuel|trimestriel|semestriel|annuel)(le)?\b/.exec(lib);
      if (per && (/paiement|periodicite|exigib|echeance|versement/.test(lib) || !l.aMontant)) {
        if (dernier && !dernier.periodicite) { dernier.periodicite = per[1]; dernier.iPer = l.i; var j = /le\s+(\d{1,2})\b/.exec(lib); dernier.jour = j ? +j[1] : null; }
        return;
      }
      if (estPAS(l)) { l.famille = ""; courantes.push(l); return; }
      if (estCotisation(l, avecCodes)) { l.famille = famille(l); courantes.push(l); r.cotisations.push(l); return; }
      if (/^salarial \+ patronal|^total salarial (et|\+) patronal|^sal\.? ?\+ ?pat/.test(lib)) {
        var t = l.pat.montant !== undefined ? l.pat.montant : l.sal.montant;
        if (dernier && dernier.total === undefined) dernier.total = t;
        else if (r.totalSal !== undefined && r.total === undefined) r.total = t;
        return;
      }
      if (/^total (des charges|general|des cotisations)$|^total$/.test(lib)) {
        retient(r, "totalSal", l.sal.montant || 0, l); retient(r, "totalPat", l.pat.montant || 0, l); dernier = null; return;
      }
      if (!l.aMontant || !l.libelle || !courantes.length) return;
      dernier = { nom: l.libelle.replace(/^total\s+(organisme\s+)?/i, ""), sal: l.sal.montant || 0, pat: l.pat.montant || 0, cotisations: courantes, periodicite: "", jour: null, i: l.i };
      courantes = [];
      r.organismes.push(dernier);
    });
    return r;
  }

  function lireRepos(doc) {
    var r = identite(doc.texte), s = simple(doc.texte), dec = formatDecimal(doc.texte);
    r.type = "repos"; r.sources = {};
    var mo = MOIS.join("|");
    var m = new RegExp("(?:repos|conges)[^\\n]*?\\b(" + mo + ")\\s+(\\d{4})").exec(s) || new RegExp("\\b(" + mo + ")\\s+(\\d{4})").exec(s);
    var d = /(?:arrete|au|situation)\s*(?:au|du)?\s*:?\s*(\d{2})\/(\d{2})\/(\d{4})/.exec(s);
    r.arrete = m ? { m: numMois(m[1]), a: +m[2] } : d ? { m: +d[2], a: +d[3] } : null;
    // Colonnes d'en-tête utiles : provision, charges, total ; repérées par leur centre.
    var reperes = [];
    doc.lignes.forEach(function (texte, i) {
      (doc.positions[i] || []).forEach(function (x) {
        var w = simple(x.t).trim(), c = (x.x + x.fin) / 2;
        if (/^charges|^patronales?$/.test(w)) reperes.push({ role: "charges", c: c });
        else if (/^totale?$|^total provision/.test(w)) reperes.push({ role: "totale", c: c });
        else if (/^provision|^cp n-1/.test(w)) reperes.push({ role: "provision", c: c });
      });
    });
    // Deux « Provision » sans « Totale » : la plus à droite est la provision totale.
    var prov = reperes.filter(function (x) { return x.role === "provision"; }).sort(function (a, b) { return a.c - b.c; });
    if (prov.length > 1 && !reperes.some(function (x) { return x.role === "totale"; })) prov[prov.length - 1].role = "totale";
    doc.lignes.forEach(function (texte, i) {
      var lib = simple(texte).trim();
      if (!/^total( general)?\b/.test(lib) || r.provision !== undefined) return;
      var ms = morceaux(texte, doc.positions[i], dec).filter(function (x) { return x.n && !x.n.pct; });
      if (ms.length < 2) return;
      var lu = {};
      if (reperes.length && ms[0].x !== null) {
        ms.slice(-3).forEach(function (x) {
          var c = (x.x + x.fin) / 2, best = null, e = Infinity;
          reperes.forEach(function (p) { if (Math.abs(p.c - c) < e) { e = Math.abs(p.c - c); best = p.role; } });
          if (best && e < 30) lu[best] = cts(x.n.v);
        });
      }
      if (lu.provision === undefined || lu.charges === undefined) {
        var v = ms.map(function (x) { return cts(x.n.v); });
        if (v.length >= 3) lu = { provision: v[v.length - 3], charges: v[v.length - 2], totale: v[v.length - 1] };
        // Une provision et des charges qui ne font pas le total : les deux derniers montants sont provision et charges.
        if (v.length >= 3 && lu.provision + lu.charges !== lu.totale) lu = { provision: v[v.length - 2], charges: v[v.length - 1] };
      }
      if (lu.totale === undefined && lu.provision !== undefined && lu.charges !== undefined) lu.totale = lu.provision + lu.charges;
      var l = { texte: texte.replace(/\s+/g, " ").trim(), i: i };
      retient(r, "provision", lu.provision, l); retient(r, "charges", lu.charges, l); retient(r, "totale", lu.totale, l);
    });
    r.ocr = !doc.positions.some(function (p) { return p && p.length; });
    return r;
  }

  // Valeurs clés de chaque pièce, à vérifier ou corriger par l'utilisateur. [clé, libellé, nature]
  var CLES = {
    journal: [["brut", "Salaire brut"], ["retenuesSal", "Total des retenues salariales"], ["retenuesPat", "Total des cotisations patronales"],
              ["pas", "Impôt prélevé à la source"], ["netAPayer", "Net à payer"]],
    charges: [["totalSal", "Total des charges salariales"], ["totalPat", "Total des charges patronales"]],
    repos: [["arrete", "Mois de l'état", "mois"], ["provision", "Provision pour congés payés"], ["charges", "Charges patronales sur congés payés"]]
  };
  // Lit un document déposé ({ lignes, positions, texte }) : rend la pièce reconnue, ou null.
  // Chaque pièce porte manquants : les valeurs clés non lues, à saisir.
  function lirePiece(doc, typeForce) {
    var texte = doc.texte || doc.lignes.join("\n");
    doc = { lignes: doc.lignes, positions: doc.positions || [], texte: texte, pages: doc.pages || [], formats: doc.formats || {} };
    var t = typeForce || typePiece(texte), r = null;
    if (t === "journal") r = lireJournal(doc);
    else if (t === "charges") r = lireCharges(doc);
    else if (t === "repos") r = lireRepos(doc);
    if (!r) return null;
    numerote(r, doc, t);
    r.manquants = CLES[t].filter(function (c) { return r[c[0]] === undefined || r[c[0]] === null; }).map(function (c) { return c[1]; });
    return r;
  }
  // ---------- Repères des lignes (vue de vérification, depuis 1.150.0) ----------
  // Chaque ligne lue reçoit un repère : J-n (journal des salaires), C-n (tableau des charges),
  // R-n (soldes de repos), n étant son rang dans le document. La pièce porte :
  //   reperes { clé: repère } pour ses valeurs clés ; ref sur chaque cotisation, ref et refPer
  //   (ligne de périodicité) sur chaque organisme ; lignes [{ ref, page, boite, texte }].
  // boite : { x, y, l, h } en fractions de la page affichée (0 à 1, depuis le coin haut gauche),
  // null pour un PDF scanné. Des soldes de repos, seules les lignes retenues sont gardées :
  // l'état liste les salariés un par un.
  var PREFIXES = { journal: "J", charges: "C", repos: "R" };
  function repere(t, i) { return PREFIXES[t] + "-" + (i + 1); }
  function arrondi4(x) { return Math.round(x * 10000) / 10000; }
  function boite(doc, i) {
    var pos = doc.positions[i], f = doc.formats && doc.formats[doc.pages[i] || 1];
    if (!pos || !pos.length || !f || !f.cadre || pos.some(function (m) { return m.y === undefined || m.y === null; })) return null;
    var c = f.cadre, W = c[2] - c[0], H = c[3] - c[1];
    if (!(W > 0 && H > 0)) return null;
    var x0 = Math.min.apply(null, pos.map(function (m) { return m.x; })), x1 = Math.max.apply(null, pos.map(function (m) { return m.fin; }));
    var haut = Math.max.apply(null, pos.map(function (m) { return m.y + (m.h || 10) * 0.85; }));
    var bas = Math.min.apply(null, pos.map(function (m) { return m.y - (m.h || 10) * 0.25; }));
    // Coins en fractions de la page non tournée (u vers la droite, v vers le bas), puis rotation d'affichage.
    var coins = [[(x0 - c[0]) / W, (c[3] - haut) / H], [(x1 - c[0]) / W, (c[3] - bas) / H]];
    var rot = ((f.rotation || 0) % 360 + 360) % 360;
    coins = coins.map(function (p) {
      var u = p[0], v = p[1];
      return rot === 90 ? [1 - v, u] : rot === 180 ? [1 - u, 1 - v] : rot === 270 ? [v, 1 - u] : [u, v];
    });
    var xa = Math.min(coins[0][0], coins[1][0]), xb = Math.max(coins[0][0], coins[1][0]);
    var ya = Math.min(coins[0][1], coins[1][1]), yb = Math.max(coins[0][1], coins[1][1]);
    xa = Math.max(0, xa); ya = Math.max(0, ya); xb = Math.min(1, xb); yb = Math.min(1, yb);
    return { x: arrondi4(xa), y: arrondi4(ya), l: arrondi4(xb - xa), h: arrondi4(yb - ya) };
  }
  function numerote(r, doc, t) {
    var ref = function (i) { return i === undefined || i === null ? undefined : repere(t, i); };
    r.reperes = {};
    Object.keys(r._i || {}).forEach(function (k) { r.reperes[k] = ref(r._i[k]); });
    (r.cotisations || []).forEach(function (c) { c.ref = ref(c.i); });
    (r.organismes || []).forEach(function (o) {
      o.ref = ref(o.i); if (o.iPer !== undefined) o.refPer = ref(o.iPer);
      o.cotisations.forEach(function (c) { c.ref = ref(c.i); });
    });
    var indices = t === "repos" ? Object.keys(r._i || {}).map(function (k) { return r._i[k]; }) : (r._lignes || []);
    indices = indices.filter(function (i, k) { return indices.indexOf(i) === k; }).sort(function (a, b) { return a - b; });
    r.lignes = indices.map(function (i) {
      return { ref: repere(t, i), page: doc.pages[i] || 1, boite: boite(doc, i), texte: String(doc.lignes[i]).replace(/\s+/g, " ").trim() };
    });
    delete r._i; delete r._lignes;
  }

  // Pièce avec les corrections de l'utilisateur ({ clé: valeur }) appliquées.
  function corrigee(piece, corrections) {
    if (!corrections || !Object.keys(corrections).length) return piece;
    var c = {};
    Object.keys(piece).forEach(function (k) { c[k] = piece[k]; });
    Object.keys(corrections).forEach(function (k) { if (corrections[k] !== null && corrections[k] !== undefined) c[k] = corrections[k]; });
    return c;
  }

  // ---------- Contrôles ----------
  var FAMILLES = [
    { cle: "urssaf", nom: "Sécurité sociale (URSSAF)", codes: "SS", comptes: ["6451"] },
    { cle: "chomage", nom: "Assurance chômage et AGS", codes: "CH", comptes: ["6454"] },
    { cle: "retraite", nom: "Retraite complémentaire", codes: "AA", comptes: ["6453"] },
    { cle: "prevoyance", nom: "Prévoyance et mutuelle", codes: "PR, PS", comptes: ["6452"] },
    { cle: "autres", nom: "Autres organismes", codes: "autres", comptes: ["6455", "6456", "6457", "6458", "6459"] },
    { cle: "medecine", nom: "Médecine du travail (HT)", codes: "DI", comptes: ["6475"] }
  ];
  // Taux usuels des cotisations nationales (2024 à 2026). Un taux absent de la liste n'est pas
  // une erreur : il est seulement signalé, à vérifier. [libellé simplifié, part, taux admis].
  var TAUX = [
    [/maladie.*complement/, "pat", [6]],
    [/allocations familiales.*complement/, "pat", [1.8]],
    [/^maladie/, "pat", [7, 13]],
    [/^allocations familiales/, "pat", [3.45, 5.25]],
    [/vieillesse plafonnee/, "sal", [6.9]], [/vieillesse plafonnee/, "pat", [8.55]],
    [/vieillesse deplafonnee/, "sal", [0.4]], [/vieillesse deplafonnee/, "pat", [2.02]],
    [/solidarite autonomie/, "pat", [0.3]],
    [/fnal/, "pat", [0.1, 0.5]],
    [/csg deductible/, "sal", [6.8]],
    [/csg non deductible/, "sal", [2.9]],
    [/dialogue social/, "pat", [0.016]],
    [/assurance chomage/, "pat", [4, 4.05]],
    [/apec/, "sal", [0.024]], [/apec/, "pat", [0.036]],
    [/equilibre general t[ur]?1/, "sal", [0.86]], [/equilibre general t[ur]?1/, "pat", [1.29]],
    [/equilibre general t[ur]?2/, "sal", [1.08]], [/equilibre general t[ur]?2/, "pat", [1.62]],
    [/equilibre technique/, "sal", [0.14]], [/equilibre technique/, "pat", [0.21]],
    [/^retraite t[ur]?1/, "sal", [3.15]], [/^retraite t[ur]?1/, "pat", [4.72]],
    [/^retraite t[ur]?2/, "sal", [8.64]], [/^retraite t[ur]?2/, "pat", [12.95]],
    [/formation prof/, "pat", [0.55, 1]],
    [/apprentissage.*liberatoire|solde.*apprentissage/, "pat", [0.09]],
    [/taxe d.apprentissage/, "pat", [0.59, 0.44]]
  ];
  var PERIODES = { mensuel: 1, mensuelle: 1, trimestriel: 3, trimestrielle: 3, semestriel: 6, semestrielle: 6 };

  function solde(comptes, prefixes, exclure) {
    var l = comptes.filter(function (c) {
      return prefixes.some(function (p) { return c.compte.indexOf(p) === 0; }) && !(exclure && exclure(c));
    });
    return { liste: l, n: l.reduce(function (t, c) { return t + c.n; }, 0), p: l.reduce(function (t, c) { return t + c.p; }, 0) };
  }
  function estCP(c) { return /cong/i.test(simple(c.intitule)) || c.compte.indexOf("6412") === 0; }
  function nomCompte(c) { return c.compte + " " + c.intitule; }
  // Lignes de piste pour une somme de comptes ; sens -1 pour lire un solde créditeur en positif.
  function lignesComptes(liste, sens, cle) {
    if (!liste.length) return [["", "Aucun compte de la balance", 0]];
    return liste.map(function (c, i) { return [i ? (sens * c[cle] < 0 ? "−" : "+") : "", nomCompte(c) + (cle === "p" ? ", solde N-1" : ""), i ? Math.abs(sens * c[cle]) : sens * c[cle]]; });
  }
  function uniques(l) { return l.filter(function (x, k) { return x && l.indexOf(x) === k; }); }
  function refs(lignes) { return uniques(lignes.map(function (c) { return c.ref; })); }
  function rp(piece, cle) { return piece && piece.reperes ? piece.reperes[cle] : undefined; }
  function somme(liste, f) { return liste.reduce(function (t, x) { return t + (f(x) || 0); }, 0); }

  function controler(o) {
    var b = o.balance || { comptes: [] }, J = o.journal, C = o.charges, R = o.repos;
    var tol = o.tolerance === undefined ? 1000 : o.tolerance;
    var comptes = b.comptes || [], aBalance = comptes.length > 0;
    var points = [], familles = [];
    function point(num, titre, p) { p.num = num; p.titre = titre; points.push(p); return p; }
    // Point chiffré : attendu et relevé, chacun avec sa piste ; l'écart décide du statut.
    function compare(num, titre, attendu, releve, o2) {
      o2 = o2 || {};
      var e = releve.v - attendu.v, ok = Math.abs(e) <= (o2.tol === undefined ? tol : o2.tol);
      return point(num, titre, { statut: ok ? "ok" : (o2.siEcart || "ecart"), attendu: attendu, releve: releve, ecart: e,
        constat: ok ? (o2.ok || "Concordant.") : o2.ko });
    }
    function manque(num, titre, quoi) { return point(num, titre, { statut: "manque", constat: quoi }); }
    var cotis = (J && J.cotisations.length) ? J.cotisations : (C ? C.cotisations : []);
    var sourceCotis = (J && J.cotisations.length) ? "journal des salaires" : "tableau des charges";
    var fin = (J && J.periode && J.periode.au) || (C && C.periode && C.periode.au) || null;
    var annee = fin ? fin.a : (b.cloture ? b.cloture.a : null);

    // ---- 10. Pièces ----
    var pieces = [[J, "journal des salaires"], [C, "tableau des charges"], [R, "soldes de repos"]];
    var manquantes = pieces.filter(function (x) { return !x[0]; }).map(function (x) { return x[1]; });
    if (!aBalance) manquantes.unshift("balance");
    point("11", "Pièces du contrôle", manquantes.length
      ? { statut: "manque", constat: "Manque : " + manquantes.join(", ") + ". Les points qui en dépendent ne sont pas contrôlés." }
      : { statut: "ok", constat: "Balance, journal des salaires, tableau des charges et soldes de repos." });
    var ids = pieces.filter(function (x) { return x[0]; });
    if (ids.length < 2) manque("12", "Même dossier et même établissement", "Au moins deux éditions de paie sont nécessaires.");
    else {
      var dossiers = ids.map(function (x) { return x[0].dossier; }).filter(Boolean);
      var sirets = ids.map(function (x) { return x[0].siret; }).filter(Boolean);
      var difD = dossiers.some(function (d) { return d !== dossiers[0]; }), difS = sirets.some(function (s) { return s !== sirets[0]; });
      point("12", "Même dossier et même établissement", difD || difS
        ? { statut: "ecart", constat: "Les éditions ne sont pas du même " + (difD ? "dossier de paie (" + dossiers.join(", ") + ")" : "établissement (SIRET " + sirets.join(", ") + ")") + " : vérifier qu'il s'agit bien de la même société." }
        : { statut: "ok", constat: "Dossier de paie " + (dossiers[0] || "non lu") + (sirets.length ? ", SIRET " + sirets[0] : "") + "." });
    }
    if (J && C && J.periode && C.periode) {
      var memeP = J.periode.du.m === C.periode.du.m && J.periode.du.a === C.periode.du.a && J.periode.au.m === C.periode.au.m && J.periode.au.a === C.periode.au.a;
      var nbMois = (J.periode.au.a - J.periode.du.a) * 12 + J.periode.au.m - J.periode.du.m + 1;
      var dateBal = b.cloture && (b.cloture.m !== J.periode.au.m || b.cloture.a !== J.periode.au.a);
      point("13", "Même période de paie", !memeP
        ? { statut: "ecart", constat: "Journal de " + libMois(J.periode.du) + " à " + libMois(J.periode.au) + ", tableau des charges de " + libMois(C.periode.du) + " à " + libMois(C.periode.au) + " : les deux éditions doivent couvrir la même période." }
        : dateBal ? { statut: "ecart", constat: "La paie court jusqu'à " + libMois(J.periode.au) + ", la balance est arrêtée au " + [b.cloture.j, b.cloture.m, b.cloture.a].map(function (x) { return String(x).padStart(2, "0"); }).join("/") + " : éditer la paie de l'exercice." }
        : { statut: nbMois === 12 ? "ok" : "verifier", constat: "De " + libMois(J.periode.du) + " à " + libMois(J.periode.au) + " (" + nbMois + " mois)" + (nbMois === 12 ? "." : " : vérifier que la période correspond à l'exercice.") });
    } else manque("13", "Même période de paie", "Le journal des salaires et le tableau des charges sont nécessaires.");
    if (R && R.arrete && fin) {
      var memeMois = R.arrete.m === fin.m && R.arrete.a === fin.a;
      point("14", "Soldes de repos arrêtés à la clôture", memeMois
        ? { statut: "ok", constat: "État des soldes de repos de " + libMois(R.arrete) + ", dernier mois de paie." }
        : { statut: "ecart", constat: "État arrêté à " + libMois(R.arrete) + " alors que la paie court jusqu'à " + libMois(fin) + " : demander l'état de " + libMois(fin) + ". La provision pour congés payés n'est pas justifiée à la clôture." });
    } else manque("14", "Soldes de repos arrêtés à la clôture", R ? "Mois de l'état ou fin de la période de paie non lus." : "Déposer les soldes de repos du dernier mois de l'exercice.");

    // ---- 20. Concordance des éditions de paie ----
    if (J && C && J.retenuesPat !== undefined && C.totalPat !== undefined) {
      compare("21", "Cotisations patronales : journal = tableau des charges",
        { v: J.retenuesPat, source: "Journal des salaires", piste: [["", "Total des retenues patronales du journal", J.retenuesPat]] },
        { v: C.totalPat, source: "Tableau des charges", piste: [["", "Total des charges patronales du tableau", C.totalPat]] },
        { tol: 100, ko: "Les deux éditions ne donnent pas le même total : l'une est incomplète ou n'a pas été éditée sur la même période." });
    } else manque("21", "Cotisations patronales : journal = tableau des charges", "Le journal des salaires et le tableau des charges sont nécessaires.");
    if (J && C && J.retenuesSal !== undefined && C.totalSal !== undefined) {
      var att22 = J.retenuesSal + (J.pas || 0);
      compare("22", "Retenues salariales et prélèvement à la source",
        { v: att22, source: "Journal des salaires", piste: [["", "Total des retenues salariales du journal", J.retenuesSal], ["+", "Impôt prélevé à la source", J.pas || 0], ["=", "Retenues et prélèvement à la source", att22]] },
        { v: C.totalSal, source: "Tableau des charges", piste: [["", "Total des charges salariales du tableau", C.totalSal]] },
        { tol: 100, ko: "Le tableau des charges ne reprend pas toutes les retenues salariales du journal." });
    } else manque("22", "Retenues salariales et prélèvement à la source", "Le journal des salaires et le tableau des charges sont nécessaires.");
    if (C && C.organismes.length && C.totalSal !== undefined) {
      var totOrg = somme(C.organismes, function (x) { return x.sal + x.pat; });
      var incoh = C.organismes.filter(function (x) {
        var s = somme(x.cotisations, function (c) { return c.sal.montant; }), p = somme(x.cotisations, function (c) { return c.pat.montant; });
        // Ligne de l'impôt prélevé à la source : montant négatif dans le journal, positif ici.
        return Math.abs(Math.abs(s) - Math.abs(x.sal)) > 100 || Math.abs(p - x.pat) > 100;
      });
      var p23 = compare("23", "Organismes : somme = total du tableau des charges",
        { v: totOrg, source: "Tableau des charges, organismes", piste: C.organismes.map(function (x, i) { return [i ? "+" : "", x.nom, x.sal + x.pat]; }).concat([["=", "Total des organismes", totOrg]]) },
        { v: C.totalSal + C.totalPat, source: "Tableau des charges, total", piste: [["", "Total des charges salariales", C.totalSal], ["+", "Total des charges patronales", C.totalPat], ["=", "Total des charges", C.totalSal + C.totalPat]] },
        { tol: 100, ko: "La somme des organismes ne retrouve pas le total du tableau : une page manque peut-être." });
      if (incoh.length) { p23.constat = (p23.statut === "ok" ? "" : p23.constat + " ") + "Cotisations non retrouvées dans le total de : " + incoh.map(function (x) { return x.nom; }).join(", ") + "."; p23.statut = "ecart"; }
    } else manque("23", "Organismes : somme = total du tableau des charges", "Le tableau des charges est nécessaire.");
    if (J && J.brut !== undefined && J.netAPayer !== undefined && J.retenuesSal !== undefined) {
      var net = J.brut - J.retenuesSal - (J.pas || 0);
      compare("24", "Net à payer recalculé",
        { v: net, source: "Journal des salaires", piste: [["", "Salaire brut", J.brut], ["−", "Total des retenues salariales", J.retenuesSal], ["−", "Impôt prélevé à la source", J.pas || 0], ["=", "Net à payer recalculé", net]] },
        { v: J.netAPayer, source: "Journal des salaires", piste: [["", "Net à payer du journal", J.netAPayer]] },
        { tol: 100, siEcart: "verifier", ko: "Écart entre le net recalculé et le net à payer : acomptes, avantages en nature, indemnités non soumises ou saisies sur salaire à expliquer." });
    } else manque("24", "Net à payer recalculé", "Le journal des salaires est nécessaire.");
    if (cotis.length) {
      var faux = [], vus = 0, fauxL = [];
      cotis.forEach(function (c) {
        ["sal", "pat"].forEach(function (cote) {
          var x = c[cote];
          if (x.base === undefined || x.taux === undefined || x.montant === undefined) return;
          vus++;
          var calc = Math.round(x.base * x.taux / 100);
          if (Math.abs(calc - x.montant) > 100 + Math.abs(x.montant) * 0.002) fauxL.push(c), faux.push(c.code + " " + c.libelle + " (" + (cote === "sal" ? "salarial" : "patronal") + ") : " + fmt(x.base) + " × " + fmtTaux(x.taux) + " = " + fmt(calc) + ", édité " + fmt(x.montant));
        });
      });
      point("25", "Base × taux = montant", faux.length
        ? { statut: "ecart", constat: faux.length + " ligne" + (faux.length > 1 ? "s" : "") + " sur " + vus + " ne se recalcule" + (faux.length > 1 ? "nt" : "") + " pas : " + faux.join(" ; ") + ".", liste: faux }
        : { statut: "ok", constat: vus + " montants recalculés depuis la base et le taux du " + sourceCotis + ", à l'arrondi mensuel près." });
      var inhab = [], vusT = 0, inhabL = [];
      cotis.forEach(function (c) {
        var lib = simple(c.libelle);
        ["sal", "pat"].forEach(function (cote) {
          var t = c[cote].taux;
          if (t === undefined) return;
          var regle = TAUX.filter(function (r) { return r[1] === cote && r[0].test(lib); })[0];
          if (!regle) return;
          vusT++;
          if (!regle[2].some(function (x) { return Math.abs(x - t) < 0.0005; }))
            inhabL.push(c), inhab.push(c.code + " " + c.libelle + " (" + (cote === "sal" ? "salarial" : "patronal") + ") : " + fmtTaux(t) + ", taux usuel " + regle[2].map(fmtTaux).join(" ou "));
        });
      });
      // Prévoyance des cadres : au moins 1,50 % de la tranche A à la charge de l'employeur.
      var cadre = cotis.filter(function (c) { return /prevoyance/.test(simple(c.libelle)) && /cadre/.test(simple(c.libelle)) && !/non cadre/.test(simple(c.libelle)); });
      var tauxCadre = cadre.reduce(function (t, c) { return t + (c.pat.taux || 0); }, 0);
      if (cadre.length && tauxCadre < 1.5 - 0.0005) inhabL = inhabL.concat(cadre), inhab.push("Prévoyance des cadres : " + fmtTaux(tauxCadre) + " de la tranche A à la charge de l'employeur, sous le minimum de 1,50 %");
      point("26", "Taux des cotisations nationales", inhab.length
        ? { statut: "verifier", constat: inhab.join(" ; ") + ".", liste: inhab }
        : { statut: vusT ? "ok" : "verifier", constat: vusT ? vusT + " taux conformes aux taux usuels (sécurité sociale, CSG, chômage, retraite complémentaire, taxes)" + (cadre.length ? ", prévoyance des cadres d'au moins 1,50 % de la tranche A" : "") + "." : "Aucun taux reconnu." });
    } else {
      manque("25", "Base × taux = montant", "Le journal des salaires ou le tableau des charges est nécessaire.");
      manque("26", "Taux des cotisations nationales", "Le journal des salaires ou le tableau des charges est nécessaire.");
    }

    // ---- 30. Salaires et congés payés ----
    var s641 = solde(comptes, ["641"], estCP);
    if (J && J.brut !== undefined && aBalance) {
      compare("31", "Salaire brut : journal = comptes 641",
        { v: J.brut, source: "Journal des salaires", piste: [["", "Salaire brut du journal", J.brut]] },
        { v: s641.n, source: "Balance", piste: lignesComptes(s641.liste, 1, "n").concat(s641.liste.length > 1 ? [["=", "Comptes 641, hors congés payés", s641.n]] : []) },
        { ko: "Le brut comptabilisé ne retrouve pas le journal : écriture de paie manquante ou en double, ou brut ventilé ailleurs qu'en 641." });
    } else manque("31", "Salaire brut : journal = comptes 641", aBalance ? "Le journal des salaires est nécessaire." : "La balance est nécessaire.");
    var s4282 = solde(comptes, ["4282"]);
    if (R && R.provision !== undefined && aBalance && s4282.liste.length) {
      compare("32", "Provision pour congés payés : état = compte 4282",
        { v: R.provision, source: "Soldes de repos", piste: [["", "Provision CP N-1 + N de l'état", R.provision]] },
        { v: -s4282.n, source: "Balance", piste: lignesComptes(s4282.liste, -1, "n").concat(s4282.liste.length > 1 ? [["=", "Solde créditeur des comptes 4282", -s4282.n]] : []) },
        { ko: "La provision comptabilisée diffère de l'état des soldes de repos." });
    } else manque("32", "Provision pour congés payés : état = compte 4282", !R ? "Les soldes de repos sont nécessaires." : !aBalance ? "La balance est nécessaire." : "Aucun compte 4282 dans la balance.");
    var cpCharge = solde(comptes, ["641"], function (c) { return !estCP(c); });
    if (aBalance && s4282.liste.length && cpCharge.liste.length) {
      var var4282 = -s4282.n + s4282.p;
      compare("33", "Dotation aux congés payés = variation du compte 4282",
        { v: var4282, source: "Balance", piste: [["", "Solde créditeur 4282 en N", -s4282.n], ["−", "Solde créditeur 4282 en N-1", -s4282.p], ["=", "Variation de la provision", var4282]] },
        { v: cpCharge.n, source: "Balance", piste: lignesComptes(cpCharge.liste, 1, "n").concat(cpCharge.liste.length > 1 ? [["=", "Comptes de congés payés en 641", cpCharge.n]] : []) },
        { ko: "Le compte de charge des congés payés ne reprend pas la variation de la provision : écriture d'ouverture non extournée ou dotation à corriger." });
    } else manque("33", "Dotation aux congés payés = variation du compte 4282", aBalance ? "Compte 4282 ou compte de congés payés en 641 absent de la balance." : "La balance est nécessaire.");

    // ---- 40. Charges sociales ----
    var s645 = solde(comptes, ["645"], estCP), s6475 = solde(comptes, ["6475"]);
    if (cotis.length && J && J.retenuesPat !== undefined || (cotis.length && C)) {
      var pat = J && J.retenuesPat !== undefined ? J.retenuesPat : C.totalPat;
      var taxes = somme(cotis.filter(function (c) { return c.famille === "taxes"; }), function (c) { return c.pat.montant; });
      var tva = somme(cotis.filter(function (c) { return c.famille === "tva"; }), function (c) { return c.pat.montant; });
      var att41 = pat - taxes - tva, rel41 = s645.n + s6475.n;
      if (aBalance) {
        compare("41", "Charges patronales : paie = comptes 645 et 6475",
          { v: att41, source: J ? "Journal des salaires" : "Tableau des charges", piste: [["", "Total des cotisations patronales", pat], ["−", "Taxes sur les salaires (formation, apprentissage)", taxes], ["−", "TVA sur médecine du travail", tva], ["=", "Charges patronales attendues", att41]] },
          { v: rel41, source: "Balance", piste: lignesComptes(s645.liste.concat(s6475.liste), 1, "n").concat([["=", "Comptes 645 et 6475, hors congés payés", rel41]]) },
          { ko: "Les charges patronales comptabilisées ne retrouvent pas la paie : voir le détail par nature ci-dessous." });
      } else manque("41", "Charges patronales : paie = comptes 645 et 6475", "La balance est nécessaire.");
      FAMILLES.forEach(function (f) {
        var lignes = cotis.filter(function (c) { return c.famille === f.cle; });
        var att = somme(lignes, function (c) { return c.pat.montant; });
        var cpt = solde(comptes, f.comptes, estCP);
        if (!lignes.length && !cpt.liste.length) return;
        familles.push({ cle: f.cle, nom: f.nom, codes: f.codes, comptes: f.comptes.length > 2 ? f.comptes[0] + " à " + f.comptes[f.comptes.length - 1] : f.comptes.join(", "),
          attendu: { v: att, piste: lignes.length ? lignes.map(function (c, i) { return [i ? (c.pat.montant < 0 ? "−" : "+") : "", c.code + " " + c.libelle, i ? Math.abs(c.pat.montant || 0) : (c.pat.montant || 0)]; }).concat(lignes.length > 1 ? [["=", "Part patronale, " + f.nom, att]] : []) : [["", "Aucune cotisation de cette nature", 0]] },
          releve: { v: cpt.n, piste: lignesComptes(cpt.liste, 1, "n").concat(cpt.liste.length > 1 ? [["=", "Comptes " + f.comptes.join(", "), cpt.n]] : []) },
          ecart: cpt.n - att, ok: Math.abs(cpt.n - att) <= tol, balance: aBalance,
          lien: { type: "somme", comptes: cpt.liste.map(function (c) { return c.compte; }), reperes: refs(lignes) } });
      });
      var s63 = solde(comptes, ["631", "633"]);
      if (!taxes) point("42", "Taxes assises sur les salaires (comptes 63)", { statut: "ok", constat: "Aucune taxe sur les salaires dans la paie." });
      else if (aBalance && s63.liste.length) {
        compare("42", "Taxes assises sur les salaires (comptes 63)",
          { v: taxes, source: J ? "Journal des salaires" : "Tableau des charges", piste: cotis.filter(function (c) { return c.famille === "taxes"; }).map(function (c, i) { return [i ? "+" : "", c.code + " " + c.libelle, c.pat.montant]; }).concat([["=", "Taxes sur les salaires", taxes]]) },
          { v: s63.n, source: "Balance", piste: lignesComptes(s63.liste, 1, "n") },
          { ko: "Formation professionnelle et taxe d'apprentissage à rapprocher des comptes 631 et 633 (la contribution unique peut être réglée en partie en N+1)." });
      } else point("42", "Taxes assises sur les salaires (comptes 63)", { statut: "manque", attendu: { v: taxes, source: J ? "Journal des salaires" : "Tableau des charges", piste: [["", "Formation professionnelle et taxe d'apprentissage de la paie", taxes]] },
        constat: "Comptes 631 et 633 absents de la balance collée : la formation professionnelle et la taxe d'apprentissage (" + fmt(taxes) + " €) ne sont pas rapprochées. Coller aussi ces comptes." });
      var med = somme(cotis.filter(function (c) { return c.famille === "medecine"; }), function (c) { return c.pat.montant; });
      if (tva) {
        var p43 = aBalance ? compare("43", "Médecine du travail : charge hors TVA",
          { v: med, source: J ? "Journal des salaires" : "Tableau des charges", piste: [["", "Médecine du travail hors TVA", med]] },
          { v: s6475.n, source: "Balance", piste: lignesComptes(s6475.liste, 1, "n") },
          { ko: "Le compte 6475 ne retrouve pas la médecine du travail hors taxe." }) : point("43", "Médecine du travail : charge hors TVA", { statut: "manque", constat: "" });
        p43.constat = (p43.constat ? p43.constat + " " : "") + "La paie porte " + fmt(tva) + " € de TVA sur la médecine du travail : elle se déduit en 44566 quand l'entreprise récupère la TVA, elle ne reste pas en charge.";
        if (p43.statut === "ok") p43.statut = "verifier";
      }
    } else {
      manque("41", "Charges patronales : paie = comptes 645 et 6475", "Le journal des salaires ou le tableau des charges est nécessaire.");
    }
    var s4382 = solde(comptes, ["4382"]);
    if (R && R.charges !== undefined && aBalance && s4382.liste.length) {
      compare("44", "Charges sur congés payés : état = compte 4382",
        { v: R.charges, source: "Soldes de repos", piste: [["", "Charges patronales de l'état", R.charges]] },
        { v: -s4382.n, source: "Balance", piste: lignesComptes(s4382.liste, -1, "n") },
        { ko: "Les charges sur congés payés comptabilisées diffèrent de l'état des soldes de repos." });
    } else manque("44", "Charges sur congés payés : état = compte 4382", !R ? "Les soldes de repos sont nécessaires." : !aBalance ? "La balance est nécessaire." : "Aucun compte 4382 dans la balance.");
    var cpCh = solde(comptes, ["645"], function (c) { return !estCP(c); });
    if (aBalance && s4382.liste.length && cpCh.liste.length) {
      var var4382 = -s4382.n + s4382.p;
      compare("45", "Charges sur congés payés = variation du compte 4382",
        { v: var4382, source: "Balance", piste: [["", "Solde créditeur 4382 en N", -s4382.n], ["−", "Solde créditeur 4382 en N-1", -s4382.p], ["=", "Variation des charges sur congés payés", var4382]] },
        { v: cpCh.n, source: "Balance", piste: lignesComptes(cpCh.liste, 1, "n") },
        { ko: "Le compte de charges sur congés payés ne reprend pas la variation du compte 4382." });
    } else manque("45", "Charges sur congés payés = variation du compte 4382", aBalance ? "Compte 4382 ou compte de charges sur congés payés (645, intitulé « congés ») absent de la balance." : "La balance est nécessaire.");
    if (R && R.provision && R.charges !== undefined && J && J.brut && J.retenuesPat !== undefined) {
      var tEtat = R.charges / R.provision * 100, tPaie = J.retenuesPat / J.brut * 100;
      point("46", "Taux de charges sur congés payés", {
        statut: Math.abs(tEtat - tPaie) > 10 ? "verifier" : "ok",
        taux: true,
        attendu: { v: Math.round(tPaie * 100), source: "Journal des salaires", piste: [["", "Total des retenues patronales", J.retenuesPat], ["÷", "Salaire brut", J.brut], ["=", "Taux moyen de charges patronales (en %)", Math.round(tPaie * 100)]] },
        releve: { v: Math.round(tEtat * 100), source: "Soldes de repos", piste: [["", "Charges patronales de l'état", R.charges], ["÷", "Provision CP N-1 + N", R.provision], ["=", "Taux appliqué par l'état (en %)", Math.round(tEtat * 100)]] },
        ecart: Math.round((tEtat - tPaie) * 100),
        constat: Math.abs(tEtat - tPaie) > 10
          ? "Écart de plus de 10 points entre le taux de l'état et le taux moyen de la paie : vérifier les taux par salarié (réduction générale, apprentis, cadres)."
          : "Taux de l'état proche du taux moyen de la paie." });
    } else manque("46", "Taux de charges sur congés payés", "Le journal des salaires et les soldes de repos sont nécessaires.");

    // ---- 50. Dettes sociales ----
    var s421 = solde(comptes, ["421"]);
    if (aBalance && s421.liste.length && J && J.netAPayer) {
      var mensuel = Math.round(J.netAPayer / 12), du421 = -s421.n, ratio = du421 / mensuel;
      point("51", "Rémunérations dues (421)", {
        statut: du421 < 0 ? "ecart" : (ratio < 0.5 || ratio > 1.5 ? "verifier" : "ok"),
        attendu: { v: mensuel, source: "Journal des salaires", piste: [["", "Net à payer de l'année", J.netAPayer], ["÷", "12 mois"], ["=", "Net à payer mensuel moyen", mensuel]] },
        releve: { v: du421, source: "Balance", piste: lignesComptes(s421.liste, -1, "n") },
        ecart: du421 - mensuel,
        constat: du421 < 0 ? "Compte 421 débiteur : salaire payé deux fois ou acompte à reclasser en 425."
          : ratio < 0.5 || ratio > 1.5 ? "Solde éloigné d'un mois de net à payer : rapprocher du net de " + (fin ? libMois(fin) : "décembre") + ", payé après la clôture."
          : "Solde de l'ordre d'un mois de net à payer, payé après la clôture : à pointer sur le net de " + (fin ? libMois(fin) : "décembre") + "." });
    } else manque("51", "Rémunérations dues (421)", aBalance ? (s421.liste.length ? "Le journal des salaires est nécessaire." : "Aucun compte 421 dans la balance.") : "La balance est nécessaire.");
    var s425 = solde(comptes, ["425"]);
    if (aBalance && s425.liste.length) {
      point("52", "Avances et acomptes au personnel (425)", !s425.n
        ? { statut: "ok", constat: "Compte soldé." }
        : { statut: s425.n === s425.p ? "ecart" : "verifier", releve: { v: s425.n, source: "Balance", piste: lignesComptes(s425.liste, 1, "n") },
            constat: s425.n === s425.p ? "Solde inchangé depuis l'exercice précédent (" + fmt(s425.n) + " €) : acompte non récupéré sur la paie, à régulariser ou à justifier."
              : "Solde de " + fmt(s425.n) + " € : vérifier qu'il est retenu sur la paie de " + (fin ? MOIS_AFF[fin.m % 12] : "janvier") + "." });
    }
    // Dette attendue d'un organisme : cotisations de l'année ÷ 12 × mois d'une échéance.
    // Défaut : périodicité retenue quand l'édition n'en donne pas (prélèvement à la source, mensuel).
    function attendueOrg(orgs, defaut) {
      var lignes = [], total = 0, sans = [];
      orgs.forEach(function (x) {
        var per = x.periodicite || defaut || "", mois = PERIODES[simple(per)];
        if (!mois) { sans.push(x.nom + (x.periodicite ? " (paiement " + x.periodicite + ")" : "")); return; }
        var v = Math.round((x.sal + x.pat) * mois / 12);
        total += v;
        lignes.push([lignes.length ? "+" : "", x.nom + " : " + fmt(x.sal + x.pat) + " ÷ 12 × " + mois + " (paiement " + simple(per) + ")", v]);
      });
      if (lignes.length > 1) lignes.push(["=", "Dette attendue à la clôture", total]);
      return { v: total, lignes: lignes, sans: sans };
    }
    function nature(x) {
      var n = simple(x.nom);
      if (/dgfip|prelevement a la source|impot/.test(n) || x.cotisations.some(function (c) { return /^K\d/.test(c.code); })) return "pas";
      if (/urssaf|msa\b/.test(n)) return "urssaf";
      if (/medecine|sante au travail|\bpst\b|\bsist\b|\bast\b/.test(n) || x.cotisations.every(function (c) { return /^DI/.test(c.code); })) return "medecine";
      return "autres";
    }
    function dette(num, titre, prefixes, cle, nomComptes) {
      var orgs = C ? C.organismes.filter(function (x) { return nature(x) === cle; }) : [];
      var s = solde(comptes, prefixes);
      dettes[num] = { s: s, reperes: orgs.reduce(function (t, x) { return t.concat([x.ref, x.refPer]); }, []) };
      if (!C) return manque(num, titre, "Le tableau des charges est nécessaire.");
      if (!aBalance) return manque(num, titre, "La balance est nécessaire.");
      if (!orgs.length && !s.n) return null;
      var a = attendueOrg(orgs, cle === "pas" ? "mensuel" : "");
      if (!s.liste.length) return point(num, titre, { statut: "manque", attendu: { v: a.v, source: "Tableau des charges", piste: a.lignes }, constat: "Aucun compte " + nomComptes + " dans la balance collée : environ " + fmt(a.v) + " € à reverser après la clôture." });
      var rel = -s.n, ecartRel = a.v ? Math.abs(rel - a.v) / a.v : (rel ? 1 : 0);
      return point(num, titre, {
        statut: rel < 0 ? "ecart" : (ecartRel > 0.25 ? "verifier" : "ok"),
        attendu: { v: a.v, source: "Tableau des charges", piste: a.lignes.length ? a.lignes : [["", "Aucun organisme à paiement périodique", 0]] },
        releve: { v: rel, source: "Balance", piste: lignesComptes(s.liste, -1, "n").concat(s.liste.length > 1 ? [["=", "Solde créditeur des comptes " + nomComptes, rel]] : []) },
        ecart: rel - a.v,
        constat: (rel < 0 ? "Solde débiteur : cotisations payées en trop ou écriture de paie manquante."
          : ecartRel > 0.25 ? "Solde éloigné de la dernière échéance estimée (plus de 25 %) : rapprocher de l'avis d'échéance ou du relevé de l'organisme."
          : "Solde proche de la dernière échéance estimée.") + (a.sans.length ? " Non estimés : " + a.sans.join(", ") + "." : "") +
          " Estimation : cotisations de l'année ÷ 12 × mois d'une échéance." });
    }
    var dettes = {};
    dette("53", "URSSAF (431)", ["431"], "urssaf", "431");
    dette("54", "Autres organismes sociaux (437)", ["437"], "autres", "437");
    dette("55", "Prélèvement à la source (442)", ["442"], "pas", "442");
    if (aBalance) {
      var debiteurs = comptes.filter(function (c) { return /^(421|422|424|427|4282|4286|431|437|4382|4386|442)/.test(c.compte) && c.n > 0; });
      point("56", "Dettes sociales de sens inversé", debiteurs.length
        ? { statut: "ecart", constat: debiteurs.map(function (c) { return nomCompte(c) + " débiteur de " + fmt(c.n) + " €"; }).join(" ; ") + " : à lettrer ou à reclasser." }
        : { statut: "ok", constat: "Aucun compte de dettes sociales débiteur." });
    }

    // ---- 60. Autres points ----
    var s79 = solde(comptes, ["79"]);
    if (aBalance && s79.n && (!annee || annee >= 2025)) {
      point("61", "Transferts de charges (79)", { statut: "ecart", releve: { v: -s79.n, source: "Balance", piste: lignesComptes(s79.liste, -1, "n") },
        constat: "Les comptes 79 sont supprimés par le règlement ANC 2022-06, pour les exercices ouverts à compter du 1er janvier 2025 : reclasser selon la nature de l'opération (aide à l'embauche en subvention d'exploitation, remboursement en diminution de la charge)." });
    }
    if (J && J.apprentis) {
      var s74 = solde(comptes, ["74"]);
      point("62", "Aide à l'embauche d'apprentis", { statut: "verifier",
        constat: "Le journal comporte des apprentis : vérifier que l'aide à l'embauche a été demandée et qu'elle est comptabilisée en subvention d'exploitation (74)" + (aBalance ? (s74.n ? ", " + fmt(-s74.n) + " € en 74." : " ; aucun compte 74 dans la balance collée.") : ".") });
    }
    if (J && J.maladie) {
      point("63", "Absences pour maladie", { statut: "verifier",
        constat: "Le journal comporte des absences pour maladie : vérifier la subrogation, l'encaissement des indemnités journalières et leur comptabilisation." });
    }

    // ---- Liens de chaque point : comptes de la balance et repères des lignes des pièces ----
    // lien.type : egal, somme, variation (N / N-1), estimation, aucun (vue de vérification, depuis 1.150.0).
    var parNum = {};
    points.forEach(function (p) { parNum[p.num] = p; });
    function lie(num, type, listes, reps) {
      var p = parNum[num];
      if (!p) return;
      var cs = [];
      (listes || []).forEach(function (l) { if (l) (l.liste || l).forEach(function (c) { if (cs.indexOf(c.compte) < 0) cs.push(c.compte); }); });
      p.lien = { type: type, comptes: cs, reperes: uniques(reps || []) };
    }
    var deFamille = function (f) { return cotis.filter(function (c) { return c.famille === f; }); };
    var patJ = J && J.retenuesPat !== undefined ? rp(J, "retenuesPat") : rp(C, "totalPat");
    lie("21", "egal", [], [rp(J, "retenuesPat"), rp(C, "totalPat")]);
    lie("22", "somme", [], [rp(J, "retenuesSal"), rp(J, "pas"), rp(C, "totalSal")]);
    lie("23", "somme", [], (C ? C.organismes.map(function (x) { return x.ref; }) : []).concat([rp(C, "totalSal"), rp(C, "totalPat")]));
    lie("24", "somme", [], [rp(J, "brut"), rp(J, "retenuesSal"), rp(J, "pas"), rp(J, "netAPayer")]);
    lie("25", "aucun", [], refs(fauxL || []));
    lie("26", "aucun", [], refs(inhabL || []));
    lie("31", "egal", [s641], [rp(J, "brut")]);
    lie("32", "egal", [s4282], [rp(R, "provision")]);
    lie("33", "variation", [s4282, cpCharge], []);
    lie("41", "somme", [s645, s6475], [patJ].concat(refs(deFamille("taxes")), refs(deFamille("tva"))));
    lie("42", "somme", [s63], refs(deFamille("taxes")));
    lie("43", "egal", [s6475], refs(deFamille("medecine").concat(deFamille("tva"))));
    lie("44", "egal", [s4382], [rp(R, "charges")]);
    lie("45", "variation", [s4382, cpCh], []);
    lie("46", "aucun", [], [rp(J, "retenuesPat"), rp(J, "brut"), rp(R, "charges"), rp(R, "provision")]);
    lie("51", "estimation", [s421], [rp(J, "netAPayer")]);
    lie("52", "aucun", [s425], []);
    Object.keys(dettes).forEach(function (n) { lie(n, "estimation", [dettes[n].s], dettes[n].reperes); });
    lie("56", "aucun", [aBalance ? debiteurs : []], []);
    lie("61", "aucun", [s79], []);
    lie("62", "aucun", [s74], []);
    lie("63", "aucun", [], []);

    points.sort(function (a, b) { return a.num.localeCompare(b.num); });
    var bilan = { ok: 0, ecart: 0, verifier: 0, manque: 0 };
    points.forEach(function (p) { bilan[p.statut]++; });
    return { points: points, familles: familles, bilan: bilan, annee: annee, fin: fin };
  }


  // ---------- Correspondances comptabilité ↔ pièces (vue de vérification, depuis 1.150.0) ----------
  // Colonne comptabilité : comptes de la balance groupés par racine, chacun avec ses points, son
  // type de lien et les repères des lignes qui le justifient ; index inverse repère → comptes, points.
  var GROUPES = [
    { cle: "641", nom: "641 Rémunérations du personnel", test: function (c) { return /^641/.test(c.compte) && !estCP(c); } },
    { cle: "641cp", nom: "Congés payés (641)", test: function (c) { return /^641/.test(c.compte) && estCP(c); } },
    { cle: "645", nom: "645 Charges de sécurité sociale et de prévoyance", test: function (c) { return /^645/.test(c.compte) && !estCP(c); } },
    { cle: "645cp", nom: "Charges sur congés payés (645)", test: function (c) { return /^645/.test(c.compte) && estCP(c); } },
    { cle: "647", nom: "647 Autres charges sociales", test: function (c) { return /^647/.test(c.compte); } },
    { cle: "648", nom: "648 Autres charges de personnel", test: function (c) { return /^648/.test(c.compte); } },
    { cle: "63", nom: "631 et 633 Taxes sur les rémunérations", test: function (c) { return /^63[13]/.test(c.compte); } },
    { cle: "dettes", nom: "Dettes sociales", test: function (c) { return /^(42|43|442)/.test(c.compte); } },
    { cle: "autres", nom: "Autres comptes rapprochés", test: function () { return true; } }
  ];
  var GRAVITE = { ecart: 3, verifier: 2, manque: 1, ok: 0 };
  function correspondances(resultat, balance) {
    var comptes = (balance && balance.comptes) || [], points = resultat.points || [], familles = resultat.familles || [];
    var parRepere = {};
    function note(ref, champ, v) {
      var x = parRepere[ref] || (parRepere[ref] = { comptes: [], points: [], familles: [] });
      if (x[champ].indexOf(v) < 0) x[champ].push(v);
    }
    var lies = function (c) { return function (x) { return x.lien && x.lien.comptes.indexOf(c.compte) >= 0; }; };
    var groupes = GROUPES.map(function (g) { return { cle: g.cle, nom: g.nom, n: 0, p: 0, comptes: [], points: [], statut: null }; });
    comptes.forEach(function (c) {
      var ps = points.filter(lies(c)), fs = familles.filter(lies(c));
      var k = -1;
      GROUPES.some(function (g, i) { if (g.cle !== "autres" && g.test(c)) { k = i; return true; } return false; });
      if (k < 0 && !ps.length) return;
      if (k < 0) k = GROUPES.length - 1;
      var avecRef = ps.filter(function (p) { return p.lien.type !== "aucun"; });
      var type = fs.length ? "somme" : avecRef.length ? avecRef[0].lien.type : "aucun";
      var reperes = fs.length ? uniques([].concat.apply([], fs.map(function (f) { return f.lien.reperes; })))
        : uniques([].concat.apply([], ps.map(function (p) { return p.lien.reperes; })));
      var statut = ps.reduce(function (s, p) { return s === null || GRAVITE[p.statut] > GRAVITE[s] ? p.statut : s; }, null);
      var ligne = { compte: c.compte, intitule: c.intitule, n: c.n, p: c.p, type: type, statut: statut,
                    points: ps.map(function (p) { return p.num; }), familles: fs.map(function (f) { return f.cle; }), reperes: reperes };
      var g = groupes[k];
      g.comptes.push(ligne); g.n += c.n; g.p += c.p;
      ligne.points.forEach(function (n) { if (g.points.indexOf(n) < 0) g.points.push(n); });
      if (statut && (g.statut === null || GRAVITE[statut] > GRAVITE[g.statut])) g.statut = statut;
      reperes.forEach(function (r) { note(r, "comptes", c.compte); });
    });
    points.forEach(function (p) { if (p.lien) p.lien.reperes.forEach(function (r) { note(r, "points", p.num); }); });
    familles.forEach(function (f) { if (f.lien) f.lien.reperes.forEach(function (r) { note(r, "familles", f.cle); }); });
    groupes.forEach(function (g) { g.points.sort(); });
    return { groupes: groupes.filter(function (g) { return g.comptes.length; }), parRepere: parRepere };
  }

  // ---------- Exemple fictif ----------
  // MIRABELLE ENTREPRISE, paie 2025 : pièces déjà lues, au format de lirePiece, et balance à coller.
  function exemple() {
    function cot(code, lib, s, p) {
      var c = { code: code, libelle: lib, nb: 4, sal: s ? { base: s[0], taux: s[1], montant: s[2] } : {}, pat: p ? { base: p[0], taux: p[1], montant: p[2] } : {} };
      if (p && p[1] === null) c.pat = { base: p[0], montant: p[2] };
      if (s && s[1] === null) c.sal = { base: s[0], montant: s[2] };
      c.famille = famille(c);
      return c;
    }
    var B = 12000000, CSG = 11790000;
    var urssaf = [
      cot("SS001", "Maladie - maternité - invalidité - décès", null, [B, 7, 840000]),
      cot("SS003", "Vieillesse déplafonnée", [B, 0.4, 48000], [B, 2.02, 242400]),
      cot("SS004", "Vieillesse plafonnée", [B, 6.9, 828000], [B, 8.55, 1026000]),
      cot("SS005", "Allocations familiales", null, [B, 3.45, 414000]),
      cot("SS007", "FNAL plafonné", null, [B, 0.1, 12000]),
      cot("SS011.4", "Réduction générale des cotisations patronales", null, [-600000, null, -600000]),
      cot("SS021", "CSG déductible", [CSG, 6.8, 801720], null),
      cot("SS022", "CSG non déductible et CRDS", [CSG, 2.9, 341910], null),
      cot("CH001", "Assurance chômage TrA+TrB", null, [B, 4, 480000]),
      cot("CH002", "AGS", null, [B, 0.25, 30000]),
      cot("TC001.L", "Contribution formation prof. (légal)", null, [B, 0.55, 66000]),
      cot("TC004", "Taxe d'apprentissage", null, [B, 0.59, 70800])
    ];
    var retraite = [cot("AA201", "Retraite TU1", [B, 3.15, 378000], [B, 4.72, 566400]),
                    cot("AA211", "Contribution d'Equilibre Général TU1", [B, 0.86, 103200], [B, 1.29, 154800])];
    var prev = [cot("PR001", "Prévoyance décès cadre", null, [4000000, 1.5, 60000])];
    var mut = [cot("PS079", "Mutuelle", null, [180000, null, 180000])];
    var med = [cot("DI003", "Médecine du travail", null, [B, 0.5, 60000]), cot("DI003.T", "TVA sur Médecine du travail", null, [60000, 20, 12000])];
    var aut = [cot("TC004.L", "Taxe d'apprentissage (Libératoire)", null, [B, 0.09, 10800])];
    var toutes = urssaf.concat(retraite, prev, mut, med, aut);
    function org(nom, liste, per, jour) {
      return { nom: nom, sal: liste.reduce(function (t, c) { return t + (c.sal.montant || 0); }, 0), pat: liste.reduce(function (t, c) { return t + (c.pat.montant || 0); }, 0),
               cotisations: liste, periodicite: per, jour: jour };
    }
    var pas = { code: "K07", libelle: "Impôt sur le revenu prélevé à la source - PAS", sal: { montant: 240000 }, pat: {}, famille: "" };
    var organismes = [org("URSSAF", urssaf, "mensuel", 15), org("Caisse de retraite complémentaire", retraite, "trimestriel", 25),
                      org("Prévoyance", prev, "trimestriel", 30), org("Mutuelle", mut, "trimestriel", 30), org("Service de santé au travail", med, "annuel", 15),
                      org("Autre(s) cotisation(s)", aut, "mensuel", 0), { nom: "DGFIP Prélèvement à la source", sal: 240000, pat: 0, cotisations: [pas], periodicite: "", jour: null }];
    organismes.forEach(function (x) { x.total = x.sal + x.pat; });
    var sal = toutes.reduce(function (t, c) { return t + (c.sal.montant || 0); }, 0), pat = toutes.reduce(function (t, c) { return t + (c.pat.montant || 0); }, 0);
    var id = { dossier: "0001", siret: "12345678900012", edition: "15/01/2026", periode: { du: { m: 1, a: 2025 }, au: { m: 12, a: 2025 } } };
    function avec(o) { Object.keys(id).forEach(function (k) { o[k] = id[k]; }); return o; }
    var ex = {
      journal: avec({ type: "journal", cotisations: toutes, brut: B, retenuesSal: sal, retenuesPat: pat, pas: 240000, netAvantIR: B - sal, netAPayer: B - sal - 240000, coutGlobal: B + pat }),
      charges: avec({ type: "charges", cotisations: toutes, organismes: organismes, totalSal: sal + 240000, totalPat: pat, total: sal + 240000 + pat }),
      repos: { type: "repos", dossier: "0001", siret: "", edition: "05/01/2026", periode: null, arrete: { m: 12, a: 2025 }, provision: 980000, charges: 392000, totale: 1372000 },
      balance: ["Cyc\tN° de compte\tIntitulé\tCollab.\tSuperv.\tSld. 31/12/2025\tSolde N-1\tVariation N/N-1\t% var. N/N-1",
        "H\t421000\tRémunérations dues\t\t\t-7 650,00\t-7 200,00\t450,00\t-6,25",
        "H\t425000\tPersonnel - avances et acomptes\t\t\t0,00\t0,00\t0,00\t0,00",
        "H\t428200\tDettes provisionnées pour congés à payer\t\t\t-9 800,00\t-8 900,00\t900,00\t-10,11",
        " \t42\t \t \t \t-17 450,00\t-16 100,00\t1 350,00\t-8,39",
        "H\t431000\tURSSAF\t\t\t-3 900,00\t-3 750,00\t150,00\t-4,00",
        "H\t437200\tPrévoyance et mutuelle\t\t\t-600,00\t-580,00\t20,00\t-3,45",
        "H\t437300\tCaisses de retraite\t\t\t-3 000,00\t-2 900,00\t100,00\t-3,45",
        "H\t438200\tCharges sur congés à payer\t\t\t-3 920,00\t-3 560,00\t360,00\t-10,11",
        " \t43\t \t \t \t-11 420,00\t-10 790,00\t630,00\t-5,84",
        "H\t442100\tPrélèvement à la source\t\t\t-200,00\t-190,00\t10,00\t-5,26",
        "H\t631200\tTaxe d'apprentissage\t\t\t816,00\t780,00\t36,00\t4,62",
        "H\t633300\tFormation professionnelle continue\t\t\t660,00\t630,00\t30,00\t4,76",
        "H\t641100\tSalaires bruts\t\t\t118 800,00\t112 000,00\t6 800,00\t6,07",
        "H\t641200\tCongés payés\t\t\t850,00\t620,00\t230,00\t37,10",
        "H\t641400\tIndemnités et avantages divers\t\t\t1 200,00\t0,00\t1 200,00\t0,00",
        "H\t645100\tCotisations URSSAF\t\t\t19 344,00\t18 400,00\t944,00\t5,13",
        "H\t645200\tCotisations prévoyance et mutuelle\t\t\t2 400,00\t2 350,00\t50,00\t2,13",
        "H\t645300\tCotisations retraite\t\t\t7 212,00\t6 800,00\t412,00\t6,06",
        "H\t645400\tCotisations chômage\t\t\t5 100,00\t4 800,00\t300,00\t6,25",
        "H\t645800\tCharges sociales sur congés payés\t\t\t360,00\t250,00\t110,00\t44,00",
        "H\t647500\tMédecine du travail\t\t\t720,00\t690,00\t30,00\t4,35"].join("\n")
    };
    // Le tableau des charges a ses propres lignes (copie), chacune avec son repère.
    ex.charges = JSON.parse(JSON.stringify(ex.charges));
    reperesExemple(ex);
    return ex;
  }
  // Repères fictifs de l'exemple, dans l'ordre où les éditions présentent leurs lignes (sans page à afficher).
  function reperesExemple(ex) {
    function montants(c) {
      return ["sal", "pat"].map(function (k) {
        var x = c[k];
        return [x.base !== undefined ? fmt(x.base) : "", x.taux !== undefined ? fmtTaux(x.taux).replace(" %", "") : "", x.montant !== undefined ? fmt(x.montant) : ""].filter(Boolean).join("  ");
      }).filter(Boolean).join("  ");
    }
    function pose(piece, t) {
      var n = 2;   // deux lignes d'en-tête
      piece.lignes = []; piece.reperes = {};
      return function (texte, cles, objet, champ) {
        n++;
        var ref = PREFIXES[t] + "-" + n;
        piece.lignes.push({ ref: ref, page: 1, boite: null, texte: texte.replace(/\s+/g, " ") });
        (cles || []).forEach(function (k) { piece.reperes[k] = ref; });
        if (objet) objet[champ || "ref"] = ref;
        return ref;
      };
    }
    var J = ex.journal, lj = pose(J, "journal");
    lj("Salaire brut  " + fmt(J.brut), ["brut"]);
    J.cotisations.forEach(function (c) { lj((c.code + " " + c.libelle + "  " + montants(c)).trim(), null, c); });
    lj("Total des retenues  " + fmt(J.retenuesSal) + "  " + fmt(J.retenuesPat), ["retenuesSal", "retenuesPat"]);
    lj("Net à payer avant impôt sur le revenu  " + fmt(J.netAvantIR), ["netAvantIR"]);
    lj("K07 Impôt sur le revenu prélevé à la source - PAS  " + fmt(J.pas), ["pas"]);
    lj("Net payé  " + fmt(J.netAPayer), ["netAPayer"]);
    var C = ex.charges, lc = pose(C, "charges"), parCode = {};
    C.organismes.forEach(function (o) {
      o.cotisations.forEach(function (c) { parCode[c.code] = lc((c.code + " " + c.libelle + "  " + montants(c)).trim(), null, c); });
      lc(o.nom + "  " + fmt(o.sal) + "  " + fmt(o.pat), null, o);
      if (o.periodicite) lc("Paiement " + o.periodicite + (o.jour ? " le " + o.jour : ""), null, o, "refPer");
    });
    C.cotisations.forEach(function (c) { c.ref = parCode[c.code]; });
    lc("Total des charges  " + fmt(C.totalSal) + "  " + fmt(C.totalPat), ["totalSal", "totalPat"]);
    var R = ex.repos, lr = pose(R, "repos");
    lr("Total général  " + fmt(R.provision) + "  " + fmt(R.charges) + "  " + fmt(R.totale), ["provision", "charges", "totale"]);
  }

  var SECTIONS = { "1": "Pièces de paie", "2": "Concordance des éditions de paie", "3": "Salaires et congés payés",
                   "4": "Charges sociales", "5": "Dettes sociales", "6": "Autres points" };
  var STATUTS = { ok: "Validé", ecart: "À justifier", verifier: "À vérifier", manque: "Non contrôlé" };

  var api = { lireBalance: lireBalance, lirePiece: lirePiece, typePiece: typePiece, corrigee: corrigee, CLES: CLES, controler: controler, correspondances: correspondances, exemple: exemple, fmt: fmt, libMois: libMois,
              SECTIONS: SECTIONS, STATUTS: STATUTS, FAMILLES: FAMILLES, TAUX: TAUX };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.MoteurSocial = api;
})(typeof window !== "undefined" ? window : this);
