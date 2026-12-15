/* Mini-outils — moteur de l'outil « Relevé du factor » (espace client Tarifold).

   Lit le relevé du compte courant vendeur (CCV) d'un contrat d'affacturage CIC Factoring
   Solutions et prépare l'écriture d'OD qui le reprend : chaque ligne du relevé passe au compte
   qui reflète, chez le vendeur, le compte tenu par le factor (achats et encours, compensation,
   fonds de garantie, réserves, financement, frais, TVA), et le compte courant du factor (467062)
   reçoit le solde net de chaque remise.

   Le relevé se lit à l'envers tel un relevé bancaire : une ligne au crédit du relevé est passée
   au crédit de son compte et au débit du 467062, et inversement.

   Lecture : le relevé peut être un scan, lu par reconnaissance de caractères, où des annotations
   à la main brouillent souvent les montants. Le montant de chaque ligne est donc déduit de l'écart
   entre deux soldes successifs du relevé (colonne « Solde », bien lue en général), et comparé au
   montant lu quand il y en a un. Tous les montants sont en centimes.

   Fonctions :
     lire(lignes)                → { reconnu, precedent, final, numero, dateReleve, lignes, alertes }
     compteDe(libelle)           → code de compte (clé de COMPTES)
     mouvements(lignes, comptes) → débits et crédits par compte, avec la piste de calcul
     controles(lu, lignes)       → contrôles du relevé (solde, balance, TVA)
     ecritures(lignes, options)  → lignes d'écriture (une écriture par remise ou une pour le mois)
     exportX3(ecritures, options) → fichier d'import Sage X3 au modèle GAS (lignes G et D) */
(function (racine) {
  "use strict";

  // Comptes du vendeur, d'après la note sur le contrat (méthode applicable à compter du 01/01/2027).
  var COMPTES = [
    { code: "ccv", compte: "467062", nom: "CIC Factor – compte courant (CCV)" },
    { code: "caf", compte: "467063", nom: "CIC Factor – compte d'affacturage (CAF)" },
    { code: "fdg", compte: "467064", nom: "CIC Factor – fonds de garantie 10 %" },
    { code: "reu", compte: "467065", nom: "CIC Factor – réserve 8 % RFA" },
    { code: "cca", compte: "467066", nom: "CIC Factor – compensation et ajustement (CCA)" },
    { code: "reb", compte: "467067", nom: "CIC Factor – réserve bis" },
    { code: "res", compte: "511500", nom: "Réserve disponible CIC Factor" },
    { code: "fin", compte: "517100", nom: "Compte courant CICL (financement)" },
    { code: "frais", compte: "627820", nom: "Frais d'affacturage" },
    { code: "cdf", compte: "668100", nom: "Charges financières CIC Factor" },
    { code: "tva", compte: "445666", nom: "TVA déductible sur services" },
    { code: "attente", compte: "471000", nom: "Compte d'attente (ligne non reconnue)" }
  ];

  // Libellés du relevé : forme canonique, compte et sens habituel (C : crédit du relevé, D : débit).
  // L'ordre compte : « TVA sur C.D.F. » est de la TVA, « Virement Réserve URSSAF sur Achat » n'est
  // pas la réserve disponible.
  var LIBELLES = [
    [/tva\s*sur\s*c\.?\s*d\.?\s*f/i, "TVA sur C.D.F. Débitrice", "tva", "D"],
    [/tva\s*sur\s*comm/i, "TVA sur Comm. Prestation de Service", "tva", "D"],
    [/tva\s*sur\s*achat/i, "TVA sur Achat", "tva", "D"],
    [/\btva\b/i, "TVA", "tva", "D"],
    [/achat\s*factures?/i, "Achat factures", "caf", "C"],
    [/^\W*avoirs?\b/i, "Avoirs", "caf", "D"],
    [/ajustement\s*positif\s*de\s*balance/i, "Ajustement Positif de Balance", "caf", "C"],
    [/ajustement\s*n.gatif\s*de\s*balance/i, "Ajustement Négatif de Balance", "caf", "D"],
    [/r.gularisation\s*de\s*balance/i, "Regularisation de Balance", "caf", null],
    [/r.gularisation\s*de\s*lettrage/i, "Regularisation de Lettrage", "caf", "D"],
    [/ajustement\s*positif\s*de\s*lettrage/i, "Ajustement Positif de Lettrage", "cca", "C"],
    [/ajustement\s*n.gatif\s*de\s*lettrage/i, "Ajustement Négatif de Lettrage", "cca", "D"],
    [/ajustement\s*positif\s*de\s*dilution/i, "Ajustement Positif de Dilution", "cca", "C"],
    [/ajustement\s*n.gatif\s*de\s*dilution/i, "Ajustement Négatif de Dilution", "cca", "D"],
    [/r.ajustement\s*fdg/i, "Réajustement FDG (Retrait)", "fdg", "C"],
    [/fonds?\s*de\s*garantie|\bfdg\b/i, "Virement Fonds De Garantie S/Achat", "fdg", "D"],
    [/r.serve\s*u\.?\s*r\.?\s*s\.?\s*s\.?\s*a\.?\s*f|r.serve\s*rfa/i, "Virement Réserve URSSAF sur Achat", "reu", "D"],
    [/r.serve\s*bis/i, "Ajustement Réserve BIS", "reb", "D"],
    [/r.serve\s*sur\s*achat|r.serve\s*disponible/i, "Virement Réserve sur Achat", "res", "D"],
    [/virement\s*en\s*votre\s*faveur/i, "Virement en votre faveur", "fin", "D"],
    [/c\.?\s*d\.?\s*f\.?\s*d.bitrice|commission\s*de\s*financement/i, "C.D.F. Débitrice France HT", "cdf", "D"],
    [/commission\s*d.?\s*aff\w*\s*-?\s*sur\s*avoir/i, "Commission d'aff - sur Avoir", "frais", "D"],
    [/commission\s*d.?\s*aff\w*\s*-?\s*export/i, "Commission d'aff - Export", "frais", "D"],
    [/minimum\s*de\s*commission/i, "Minimum de commission", "frais", "D"],
    [/commission/i, "Commission d'affacturage", "frais", "D"],
    [/acc.s\s*internet/i, "Accès Internet transactionnel", "frais", "D"],
    [/forfait/i, "Forfait comptes acheteurs", "frais", "D"],
    [/frais|audit|revue\s*annuelle/i, null, "frais", "D"]
  ];
  // Libellé reconnu : { libelle, code, sens } ; null si la ligne ne ressemble à aucun libellé connu.
  function reconnait(texte) {
    for (var i = 0; i < LIBELLES.length; i++) {
      var l = LIBELLES[i];
      if (l[0].test(texte)) {
        // « Ajustement Réserve BIS (Complément) » ou « (Retrait) » : le complément est retenu.
        var lib = l[1];
        if (l[2] === "reb") lib = /retrait/i.test(texte) ? "Ajustement Réserve BIS (Retrait)" : "Ajustement Réserve BIS (Complément)";
        return { libelle: lib || propre(texte), code: l[2], sens: l[3] };
      }
    }
    return null;
  }
  function compteDe(libelle) { var r = reconnait(libelle || ""); return r ? r.code : "attente"; }
  function propre(t) { return String(t).replace(/[|_~«»“”"‘’*]+/g, " ").replace(/\s+/g, " ").trim(); }

  // ---------- Montants ----------
  // « 116.068,17 », « 101,743,38 » (point lu comme virgule), « 245,74DB », « ,84 ».
  // Séparateur de milliers : point (ou virgule mal lue), jamais l'espace, qui collerait au montant
  // les chiffres d'une annotation voisine.
  var RE_MONTANT = /(?:^|[^\d.,])(-?\d{1,3}(?:[.,]\d{3})*[.,]\d{2}|,\d{2})\s?(DB|D8|0B|DE)?(?=$|[^\d])/gi;
  function montantDe(txt) {
    var s = String(txt).replace(/\s/g, ""), neg = s.charAt(0) === "-";
    s = s.replace(/^-/, "");
    var ent = s.slice(0, -3).replace(/[.,]/g, ""), dec = s.slice(-2);
    var c = (parseInt(ent || "0", 10) * 100) + parseInt(dec, 10);
    return neg ? -c : c;
  }
  // Montants d'une ligne, dans l'ordre : { centimes, db (solde débiteur), texte, pos }.
  function montants(txt) {
    var r = [], m;
    RE_MONTANT.lastIndex = 0;
    while ((m = RE_MONTANT.exec(txt))) r.push({ centimes: montantDe(m[1]), db: !!m[2], texte: m[0].trim(), pos: m.index });
    return r;
  }
  // Solde signé, vu du factor : positif au crédit du relevé (dû au vendeur), négatif au débit (DB).
  function signe(m) { return m.db ? -m.centimes : m.centimes; }

  // ---------- Lecture du relevé ----------
  var RE_LIGNE = /(\d{2})[\/.](\d{2})[\/.](\d{2})\s+(\d{10,13})\s+(.+)$/;
  var RE_DATE = /\b\d{2}[\/.]\d{2}[\/.]\d{2}\b/;

  function lire(lignesTexte) {
    var L = (lignesTexte || []).map(function (l) { return String(l); });
    var r = { reconnu: false, precedent: null, final: null, numero: null, dateReleve: null, lignes: [], alertes: [] };
    // Le relevé du compte courant (CCV) commence à « RELEVES COMPTE COURANT » et finit à
    // « SOLDE DU RELEVE » ; les autres comptes (CCA, CAF, réserves) ont leurs propres relevés.
    var debut = -1;
    for (var i = 0; i < L.length; i++) if (/compte\s*courant/i.test(L[i]) && /relev/i.test(L[i])) { debut = i; break; }
    if (debut < 0) return r;
    var precedent = null, fin = -1;
    for (i = debut; i < L.length; i++) {
      var t = L[i];
      if (r.numero === null) {
        var n = /relev.\s*num.ro\s*(\S+)\s*du\s*(\d{2})[\/.](\d{2})[\/.](\d{2})/i.exec(t);
        if (n) { r.numero = /^\d+$/.test(n[1]) ? parseInt(n[1], 10) : null; r.dateReleve = { j: +n[2], m: +n[3], a: 2000 + +n[4] }; }
      }
      if (/solde\s*du\s*pr.c.dent/i.test(t)) {
        var mp = montants(t); if (mp.length) precedent = signe(mp[mp.length - 1]);
        continue;
      }
      if (/solde\s*du\s*relev/i.test(t) && !/pr.c.dent/i.test(t)) {
        var mf = montants(t); if (mf.length) r.final = signe(mf[mf.length - 1]);
        fin = i; break;
      }
      var m = RE_LIGNE.exec(t);
      if (!m) continue;
      var reste = m[5];
      // Libellé : jusqu'à la date de valeur, ou au premier montant.
      var coupe = reste.search(RE_DATE), ms = montants(reste);
      var finLib = coupe >= 0 ? coupe : (ms.length ? ms[0].pos : reste.length);
      var brut = reste.slice(0, finLib);
      var rec = reconnait(brut) || reconnait(reste);
      var apres = coupe >= 0 ? reste.slice(coupe + 8) : reste.slice(finLib);
      var am = montants(apres);
      r.lignes.push({
        date: { j: +m[1], m: +m[2], a: 2000 + +m[3] }, piece: m[4],
        libelle: rec ? rec.libelle : propre(brut), code: rec ? rec.code : "attente", sensHabituel: rec ? rec.sens : null,
        soldeLu: am.length ? signe(am[am.length - 1]) : null, montantLu: am.length > 1 ? am[0].centimes : null,
        texte: t.trim()
      });
    }
    r.precedent = precedent;
    if (!r.lignes.length) return r;
    r.reconnu = true;

    // Montants : écart entre deux soldes successifs. Sans solde lu, le montant lu et le sens
    // habituel du libellé ; le solde est alors recalculé pour la ligne suivante.
    var avant = precedent;
    r.lignes.forEach(function (l, k) {
      var montant = null, sens = null;
      if (avant !== null && l.soldeLu !== null) {
        var ecart = l.soldeLu - avant;
        montant = Math.abs(ecart); sens = ecart >= 0 ? "C" : "D";
      }
      if (montant === null && l.montantLu !== null) {
        montant = l.montantLu; sens = l.sensHabituel || "D";
        l.aVerifier = "solde illisible : montant lu et sens habituel du libellé";
      }
      if (montant === null) { montant = 0; sens = l.sensHabituel || "D"; l.aVerifier = "montant illisible"; }
      l.debit = sens === "D" ? montant : 0;
      l.credit = sens === "C" ? montant : 0;
      if (l.montantLu !== null && l.montantLu !== montant && !l.aVerifier) l.corrige = l.montantLu;
      avant = (avant === null ? 0 : avant) + l.credit - l.debit;
      if (l.code === "attente") r.alertes.push("Ligne non reconnue, passée au compte d'attente : « " + l.libelle + " » du " + jjmm(l.date) + ". Choisissez son compte dans le tableau 02.");
      delete l.sensHabituel; delete l.soldeLu; delete l.montantLu;
      l.n = k + 1;
    });
    marqueExport(r.lignes);
    if (fin < 0) r.alertes.push("Fin du relevé (« SOLDE DU RELEVE ») non trouvée : vérifiez que toutes les lignes ont été lues.");
    return r;
  }

  // Une remise traite les factures France, puis les factures export : le bloc qui commence par un
  // second « Achat factures » de la même date, après la régularisation de lettrage, est l'export.
  function marqueExport(lignes) {
    var parDate = {};
    lignes.forEach(function (l) {
      var k = jjmm(l.date), e = parDate[k] = parDate[k] || { lettrage: false, achat: 0, exp: false };
      if (/^Achat factures/.test(l.libelle)) { e.achat++; if (e.achat > 1 && e.lettrage) e.exp = true; }
      if (/^Regularisation de Lettrage/.test(l.libelle)) e.lettrage = true;
      if (e.exp || /Export/.test(l.libelle)) l["export"] = true;
    });
  }

  // ---------- Mouvements par compte ----------
  function mouvements(lignes, comptes) {
    var par = {};
    lignes.forEach(function (l) {
      var c = l.code || "attente", x = par[c] = par[c] || { code: c, debit: 0, credit: 0, piste: [], n: 0 };
      x.debit += l.debit || 0; x.credit += l.credit || 0; x.n++;
    });
    var ccv = { code: "ccv", debit: 0, credit: 0, n: 0 };
    lignes.forEach(function (l) { ccv.debit += l.credit || 0; ccv.credit += l.debit || 0; });
    return COMPTES.map(function (c) {
      if (c.code === "ccv") return ccv.debit || ccv.credit ? { code: "ccv", compte: (comptes && comptes.ccv) || c.compte, nom: c.nom, debit: ccv.debit, credit: ccv.credit } : null;
      var x = par[c.code];
      if (!x) return null;
      return { code: c.code, compte: (comptes && comptes[c.code]) || c.compte, nom: c.nom, debit: x.debit, credit: x.credit, n: x.n };
    }).filter(Boolean);
  }

  // ---------- Contrôles ----------
  // Chaque contrôle : { cle, titre, ok (true, false ou null si non applicable), texte, piste }.
  function controles(lu, lignes) {
    var r = [], tc = 0, td = 0;
    lignes.forEach(function (l) { tc += l.credit || 0; td += l.debit || 0; });
    // 1. Solde du relevé.
    if (lu && lu.precedent !== null && lu.final !== null) {
      var calc = lu.precedent + tc - td;
      r.push({ cle: "solde", titre: "Solde du relevé", ok: calc === lu.final,
        texte: calc === lu.final ? "Le solde précédent plus les lignes redonne le solde du relevé." : "Écart de " + euros(Math.abs(calc - lu.final)) + " € entre le solde calculé et le solde du relevé : une ligne manque ou est mal lue.",
        piste: [["", "Solde du précédent relevé", lu.precedent], ["+", "Crédits du relevé", tc], ["−", "Débits du relevé", td], ["=", "Solde calculé", calc], ["", "Solde du relevé (lu)", lu.final]] });
    }
    // 2. Ajustements de balance et régularisations : ils s'annulent dans chaque remise.
    var bal = {};
    lignes.forEach(function (l) {
      if (!/Balance/.test(l.libelle)) return;
      var k = jjmm(l.date) + (l["export"] ? " export" : ""), b = bal[k] = bal[k] || { aj: 0, reg: 0 };
      var v = (l.credit || 0) - (l.debit || 0);
      if (/^Ajustement/.test(l.libelle)) b.aj += v; else b.reg += v;
    });
    var ecartsBal = Object.keys(bal).filter(function (k) { return bal[k].aj + bal[k].reg !== 0; });
    if (Object.keys(bal).length) r.push({ cle: "balance", titre: "Ajustements de balance", ok: !ecartsBal.length,
      texte: ecartsBal.length ? "L'ajustement et sa régularisation ne s'annulent pas pour : " + ecartsBal.join(", ") + "." : "Chaque ajustement de balance est annulé par sa régularisation dans la même remise." });
    // 3. TVA : 20 % des frais et de la commission de financement (facture mensuelle du factor, FOA).
    var ht = 0, tva = 0;
    lignes.forEach(function (l) {
      var v = (l.debit || 0) - (l.credit || 0);
      if (l.code === "frais" || l.code === "cdf") ht += v;
      if (l.code === "tva") tva += v;
    });
    if (ht || tva) {
      var attendu = Math.round(ht * 0.2), ecart = tva - attendu, tolere = Math.max(5, lignes.filter(function (l) { return l.code === "tva"; }).length);
      r.push({ cle: "tva", titre: "TVA des frais", ok: Math.abs(ecart) <= tolere,
        texte: "Frais HT " + euros(ht) + " €, TVA " + euros(tva) + " €, TTC " + euros(ht + tva) + " € : à rapprocher de la facture mensuelle du factor (FOA)." + (Math.abs(ecart) > tolere ? " La TVA s'écarte de " + euros(Math.abs(ecart)) + " € de 20 % des frais." : ""),
        piste: [["", "Frais d'affacturage et commission de financement HT", ht], ["×", "Taux de TVA", null, "20 %"], ["=", "TVA attendue", attendu], ["", "TVA du relevé", tva]] });
    }
    // 4. Compte courant du factor en fin de mois.
    if (lu && lu.final !== null) r.push({ cle: "ccv", titre: "Compte courant du factor (467062)", ok: null,
      texte: lu.final < 0 ? "Après saisie, le 467062 doit être créditeur de " + euros(-lu.final) + " € (dû au factor, solde débiteur du relevé)." : lu.final > 0 ? "Après saisie, le 467062 doit être débiteur de " + euros(lu.final) + " € (dû par le factor)." : "Après saisie, le 467062 doit être soldé." });
    return r;
  }

  // ---------- Écritures ----------
  // options : { comptes, regroupement ("remise" ou "mois"), journal } ; date d'une remise : sa date ;
  // pièce : la référence de remise la plus fréquente du groupe.
  function ecritures(lignes, options) {
    var o = options || {}, comptes = o.comptes || {};
    function cpt(code) { return comptes[code] || compteDefaut(code); }
    var groupes = [], index = {};
    lignes.forEach(function (l) {
      var k = o.regroupement === "mois" ? "mois" : jjmm(l.date);
      if (!index[k]) { index[k] = { lignes: [], date: l.date }; groupes.push(index[k]); }
      index[k].lignes.push(l);
      if (o.regroupement === "mois" && cle(l.date) > cle(index[k].date)) index[k].date = l.date;
    });
    var r = [];
    groupes.forEach(function (g) {
      var date = jjmmaaaa(g.date), freq = {}, piece = "", net = 0;
      g.lignes.forEach(function (l) { freq[l.piece] = (freq[l.piece] || 0) + 1; });
      Object.keys(freq).forEach(function (p) { if (!piece || freq[p] > freq[piece]) piece = p; });
      if (o.regroupement === "mois") piece = o.piece || piece;
      var premier = true;
      g.lignes.forEach(function (l) {
        if (!l.debit && !l.credit) return;
        net += (l.credit || 0) - (l.debit || 0);
        r.push({ date: date, piece: piece, compte: cpt(l.code), libelle: l.libelle + (l["export"] && !/Export/.test(l.libelle) ? " (export)" : ""),
                 debit: l.debit ? l.debit : null, credit: l.credit ? l.credit : null, debut: premier });
        premier = false;
      });
      if (net) r.push({ date: date, piece: piece, compte: cpt("ccv"),
        libelle: o.regroupement === "mois" ? "Relevé CCV du " + date : (/^\d{12}$/.test(piece) && g.lignes.some(function (l) { return l.code === "caf"; }) ? "Remise " + piece + " du " + jjmm(g.date) + "/" + deux(g.date.a % 100) : "Relevé CCV du " + date),
        debit: net > 0 ? net : null, credit: net < 0 ? -net : null, debut: premier });
    });
    return r;
  }

  // ---------- Export Sage X3 (modèle d'import GAS) ----------
  // Une pièce par écriture : une ligne G (en-tête GACCENTRY), puis une ligne D par compte
  // (GACCENTRYD). Les champs de chaque ligne suivent l'ordre du modèle, réglable pour suivre une
  // copie du modèle standard (ZGAS…). Un champ inconnu reste vide. Le sens se donne par SNS
  // (1 débit, -1 crédit) et le montant AMTCUR est toujours positif.
  var X3_DEFAUT = { modele: "GAS", site: "", journal: "OD", type: "ODG", devise: "EUR", tiers: "",
                    champsG: "TYP;NUM;FCY;JOU;ACCDAT;CUR;DESVCR;REF", champsD: "LIN;ACC;BPR;SNS;AMTCUR;DES",
                    separateur: ";", decimal: ".", date: "JJMMAA" };
  function dateX3(t, format) {
    var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(t || "");
    if (!m) return t || "";
    if (format === "AAAAMMJJ") return m[3] + m[2] + m[1];
    if (format === "JJ/MM/AAAA") return t;
    return m[1] + m[2] + m[3].slice(2);
  }
  function exportX3(liste, options) {
    var o = {}, k;
    for (k in X3_DEFAUT) o[k] = X3_DEFAUT[k];
    for (k in (options || {})) if (options[k] !== undefined && options[k] !== null && String(options[k]).trim() !== "") o[k] = String(options[k]).trim();
    var sep = o.separateur === "tab" ? "\t" : o.separateur;
    function champs(t) { return String(t).toUpperCase().split(/[;,\s]+/).filter(Boolean); }
    var cg = champs(o.champsG), cd = champs(o.champsD);
    // Le séparateur de champs ne doit pas apparaître dans un texte.
    function txt(v) { return String(v === undefined || v === null ? "" : v).split(sep).join(" ").replace(/[\r\n]+/g, " "); }
    function mnt(c) { var e = Math.floor(c / 100), ct = c % 100; return e + o.decimal + (ct < 10 ? "0" : "") + ct; }
    var pieces = [];
    (liste || []).forEach(function (e) {
      if (!e.debit && !e.credit) return;
      if (e.debut || !pieces.length) pieces.push([]);
      pieces[pieces.length - 1].push(e);
    });
    var sortie = [], erreurs = [];
    if (!o.site && (cg.indexOf("FCY") !== -1 || cd.indexOf("FCY") !== -1)) erreurs.push("Indiquez le code du site Sage X3.");
    pieces.forEach(function (p) {
      var d = 0, c = 0;
      p.forEach(function (e) { d += e.debit || 0; c += e.credit || 0; });
      if (d !== c) erreurs.push("Pièce " + p[0].piece + " du " + p[0].date + " déséquilibrée.");
      var bilan = p.filter(function (e) { return /^(Remise|Relevé)/.test(e.libelle); })[0] || p[p.length - 1];
      var date = dateX3(p[0].date, o.date);
      var vg = { TYP: o.type, NUM: "", FCY: o.site, JOU: o.journal, ACCDAT: date, CUR: o.devise, DESVCR: bilan.libelle, REF: p[0].piece };
      sortie.push(["G"].concat(cg.map(function (f) { return txt(vg[f]); })).join(sep));
      p.forEach(function (e, i) {
        var tiers = /^467/.test(e.compte) ? o.tiers : "";
        var vd = { LIN: i + 1, ACC: e.compte, BPR: tiers, SNS: e.debit ? 1 : -1, AMTCUR: mnt(e.debit || e.credit), DES: e.libelle,
                   CUR: o.devise, FCY: o.site, ACCDAT: date, TYP: o.type, JOU: o.journal };
        sortie.push(["D"].concat(cd.map(function (f) { return f === "AMTCUR" ? vd[f] : txt(vd[f]); })).join(sep));
      });
    });
    return { texte: sortie.length ? sortie.join("\r\n") + "\r\n" : "", pieces: pieces.length, lignes: sortie.length, erreurs: erreurs, options: o };
  }

  function compteDefaut(code) { for (var i = 0; i < COMPTES.length; i++) if (COMPTES[i].code === code) return COMPTES[i].compte; return "471000"; }
  function deux(n) { return (n < 10 ? "0" : "") + n; }
  function jjmm(d) { return deux(d.j) + "/" + deux(d.m); }
  function jjmmaaaa(d) { return deux(d.j) + "/" + deux(d.m) + "/" + d.a; }
  function cle(d) { return d.a * 10000 + d.m * 100 + d.j; }
  function euros(c) {
    var s = c < 0 ? "-" : "", a = Math.abs(c), e = Math.floor(a / 100), ct = a % 100;
    // Espace insécable : un montant ne se coupe pas en fin de ligne.
    return s + String(e).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + "," + deux(ct);
  }

  var api = { COMPTES: COMPTES, lire: lire, compteDe: compteDe, reconnait: reconnait, montants: montants, mouvements: mouvements,
              controles: controles, ecritures: ecritures, compteDefaut: compteDefaut, exportX3: exportX3, X3_DEFAUT: X3_DEFAUT };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.MoteurAffacturage = api;
})(typeof window !== "undefined" ? window : this);
