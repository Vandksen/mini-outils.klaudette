/* Relevé de carte à débit différé : lecture du relevé mensuel des paiements par carte
   et écriture de solde du compte d'attente.

   Les paiements par carte à débit différé sont regroupés par la banque et débités en une fois
   (fin de mois). Chaque achat est passé, avec sa pièce, au crédit du compte d'attente des
   paiements par carte (467CB) ; le débit de la banque est imputé, depuis le relevé de compte, au
   débit du compte du relevé (467RelCB). Le relevé de carte solde l'un par l'autre :
   débit 467CB, une ligne par paiement (lettrage avec la pièce d'achat) ;
   crédit 467RelCB du total débité (lettrage avec la ligne de banque).

   lire(lignes) -> { reconnu, banque, dateReleve, debit: { date, montant }, cartes: [{ numero, porteur }],
                     paiements: [{ date, commercant, lieu, montant, carte, devise }], alertes }
   Montants en centimes ; un remboursement (avoir du commerçant) est un montant négatif.
   ecritures(donnees, options) -> lignes au format de M.rendre. */
(function () {
  "use strict";

  function deux(n) { return (n < 10 ? "0" : "") + n; }
  function simple(t) { return String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function centimes(t) {
    var s = String(t).replace(/[\s  €]/g, "").replace(/EUR$/i, "");
    var neg = /^-/.test(s) || /-$/.test(s);
    s = s.replace(/^-|-$/g, "");
    if (/^\d{1,3}(\.\d{3})+,\d{2}$/.test(s)) s = s.replace(/\./g, "");
    if (!/^\d+[,.]\d{2}$/.test(s)) return null;
    var c = Math.round(parseFloat(s.replace(",", ".")) * 100);
    return neg ? -c : c;
  }
  function annee(a) { a = parseInt(a, 10); return a < 100 ? 2000 + a : a; }
  function date(j, m, a) {
    var d = { a: annee(a), m: parseInt(m, 10), j: parseInt(j, 10) };
    return d.m >= 1 && d.m <= 12 && d.j >= 1 && d.j <= 31 ? d : null;
  }
  function memeDate(a, b) { return a && b && a.a === b.a && a.m === b.m && a.j === b.j; }

  var MONTANT = "(-\\s?)?(\\d{1,3}(?:[ \\u00a0\\u202f.]\\d{3})*,\\d{2})\\s*(?:€|EUR)?\\s*(-|CR|CREDIT|CRÉDIT)?";
  var RE_PAIEMENT = new RegExp("^\\s*(\\d{2})[/.](\\d{2})(?:[/.](\\d{2,4}))?\\s+(.+?)\\s+" + MONTANT + "\\s*$", "i");
  var RE_CARTE = /\bCB\s*\*\s*(\d{4})\b\s*(.*)$/i;
  var RE_CARTE2 = /\bcarte\s*(?:n°|no|numero|numéro)?\s*[x*\s]*(\d{4})\b\s*(.*)$/i;

  function lire(lignes) {
    var r = { reconnu: false, banque: "", dateReleve: null, debit: null, cartes: [], paiements: [], alertes: [], totalLu: null };
    var carte = null, dernier = null, annonce = false;
    (lignes || []).forEach(function (brute) {
      var l = String(brute).replace(/ /g, " ").trim();
      if (!l) return;
      var s = simple(l);
      if (/releve .*(carte|cb)|operations par carte|debit differe/.test(s)) annonce = true;
      if (!r.banque) {
        if (/banque populaire|\bbpalc\b/.test(s)) r.banque = "Banque Populaire";
        else if (/credit agricole/.test(s)) r.banque = "Crédit Agricole";
        else if (/credit mutuel/.test(s)) r.banque = "Crédit Mutuel";
        else if (/\bcic\b/.test(s)) r.banque = "CIC";
        else if (/societe generale/.test(s)) r.banque = "Société Générale";
        else if (/\bbnp\b/.test(s)) r.banque = "BNP Paribas";
        else if (/caisse d.epargne/.test(s)) r.banque = "Caisse d'Epargne";
        else if (/\blcl\b/.test(s)) r.banque = "LCL";
      }
      var m;
      // Date du relevé : « relevé mensuel d'opérations par carte bancaire au 30/10/2026 ».
      if (!r.dateReleve && /releve/.test(s) && (m = l.match(/\bau\s+(\d{2})\/(\d{2})\/(\d{4})/i))) r.dateReleve = date(m[1], m[2], m[3]);
      // Débit en compte : « débit passé à votre compte le 30/10/2026 pour un total de 4 858,07 € ».
      if (/debit .*compte|preleve .*compte|sera debite|montant debite|total debite/.test(s)) {
        var md = l.match(/(\d{2})\/(\d{2})\/(\d{2,4})/), mm = l.match(new RegExp(MONTANT + "\\s*$", "i"));
        if (mm) {
          r.debit = { date: md ? date(md[1], md[2], md[3]) : null, montant: centimes(mm[2]) };
          annonce = true;
          return;
        }
      }
      // Total du relevé (ligne « TOTAL » seule) : gardé pour le contrôle.
      if (/^total\b/.test(s)) {
        var mt = l.match(new RegExp(MONTANT + "\\s*$", "i"));
        if (mt) r.totalLu = centimes(mt[2]) * (mt[1] || /^(CR|CREDIT|CRÉDIT|-)$/i.test(mt[3] || "") ? -1 : 1);
        return;
      }
      if (/^sous-total\b/.test(s)) return;
      // Carte et porteur : « CB*3670 S.RIVALAIN ».
      if ((m = l.match(RE_CARTE)) && !RE_PAIEMENT.test(l)) {
        carte = { numero: m[1], porteur: m[2].trim() };
        if (!r.cartes.some(function (c) { return c.numero === carte.numero; })) r.cartes.push(carte);
        return;
      }
      if ((m = l.match(RE_CARTE2)) && !RE_PAIEMENT.test(l) && /carte/.test(s)) {
        carte = { numero: m[1], porteur: m[2].replace(/^[-:\s]+/, "").trim() };
        if (!r.cartes.some(function (c) { return c.numero === carte.numero; })) r.cartes.push(carte);
        return;
      }
      // Montant d'origine en devise, sous le paiement : « ORIGINE:19,35 EUR » ou « ORIGINE:25,00 USD ».
      if ((m = l.match(/^origine\s*:?\s*([\d\s.,]+)\s*([A-Z]{3})/i))) {
        if (dernier && m[2].toUpperCase() !== "EUR") dernier.devise = m[1].trim() + " " + m[2].toUpperCase();
        return;
      }
      if (/^1\s*euro\s*=/i.test(l) || /^commission/i.test(s) && !RE_PAIEMENT.test(l)) return;
      // Paiement : « 02/10/26  AMAZON EU SARL  FR PAYLI2090401  19,35 € ».
      if ((m = l.match(RE_PAIEMENT))) {
        var montant = centimes(m[6]);
        if (montant === null) return;
        if (m[5] || /^(CR|CREDIT|CRÉDIT|-)$/i.test(m[7] || "")) montant = -montant;
        var a = m[3] || (r.dateReleve ? r.dateReleve.a : (r.debit && r.debit.date ? r.debit.date.a : new Date().getFullYear()));
        var dt = date(m[1], m[2], a);
        if (!dt) return;
        var texte = m[4].trim(), morceaux = texte.split(/\s{2,}/);
        if (/^(total|solde|report)/i.test(texte)) return;
        var p = { date: dt, commercant: morceaux[0].trim(), lieu: morceaux.slice(1).join(" ").trim(), montant: montant, carte: carte ? carte.numero : "", devise: "" };
        if (/avoir|rembours/i.test(texte) && montant > 0) p.montant = -montant;
        r.paiements.push(p);
        dernier = p;
      }
    });
    r.reconnu = r.paiements.length > 0 && (annonce || !!r.debit);
    if (!r.debit && r.totalLu !== null) r.debit = { date: r.dateReleve, montant: r.totalLu };
    if (r.debit && !r.debit.date) r.debit.date = r.dateReleve;
    if (!r.dateReleve && r.debit) r.dateReleve = r.debit.date;
    if (r.totalLu !== null && r.debit && r.totalLu !== r.debit.montant) r.alertes.push("Le total du relevé (" + affiche(r.totalLu) + " €) diffère du montant débité (" + affiche(r.debit.montant) + " €).");
    return r;
  }

  function somme(paiements) { return paiements.reduce(function (t, p) { return t + (p.montant || 0); }, 0); }
  // Sous-totaux par carte, dans l'ordre du relevé.
  function parCarte(paiements) {
    var ordre = [], t = {};
    paiements.forEach(function (p) {
      var k = p.carte || "";
      if (!(k in t)) { t[k] = { carte: k, paiements: [], total: 0 }; ordre.push(k); }
      t[k].paiements.push(p);
      t[k].total += p.montant || 0;
    });
    return ordre.map(function (k) { return t[k]; });
  }

  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  function dateTexte(d) { return d ? deux(d.j) + "/" + deux(d.m) + "/" + d.a : ""; }

  /* options : { date (date du débit), piece, compteCB, compteReleve, prefixe, dateAchat (true : chaque
     ligne à la date de l'achat), detail ("paiement" | "carte") } */
  function ecritures(d, o) {
    o = o || {};
    var cb = o.compteCB || "467CB", rel = o.compteReleve || "467RelCB", prefixe = o.prefixe == null ? "CB " : o.prefixe;
    var dDebit = dateTexte(o.date), r = [];
    var ligne = function (dt, compte, libelle, montant, sens) {
      // sens : "D" ou "C" pour un montant positif ; un montant négatif passe de l'autre côté.
      var debit = sens === "D" ? montant : -montant;
      r.push({ date: dt, piece: o.piece || "", compte: compte, libelle: libelle.slice(0, 60),
               debit: debit > 0 ? debit : null, credit: debit < 0 ? -debit : null, debut: !r.length });
    };
    var total = somme(d.paiements);
    if (o.detail === "carte") {
      parCarte(d.paiements).forEach(function (g) {
        if (!g.total) return;
        ligne(dDebit, cb, prefixe + (g.carte ? "carte *" + g.carte + " " : "") + (o.date ? MOIS[o.date.m - 1] + " " + o.date.a : ""), g.total, "D");
      });
    } else {
      d.paiements.forEach(function (p) {
        if (!p.montant) return;
        ligne(o.dateAchat ? dateTexte(p.date) : dDebit, cb, prefixe + deux(p.date.j) + "/" + deux(p.date.m) + " " + p.commercant, p.montant, "D");
      });
    }
    if (total) ligne(dDebit, rel, "Relevé CB " + (o.date ? MOIS[o.date.m - 1] + " " + o.date.a : ""), total, "C");
    return r;
  }

  function affiche(c) {
    var s = c < 0 ? "-" : "", a = Math.abs(c), e = Math.floor(a / 100), ct = a % 100;
    return s + String(e).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + "," + deux(ct);
  }

  var api = { lire: lire, ecritures: ecritures, somme: somme, parCarte: parCarte, centimes: centimes, memeDate: memeDate, MOIS: MOIS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.MoteurReleveCB = api;
})();
