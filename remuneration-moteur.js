// Moteur de comparaison de la rémunération du dirigeant : rémunération de gérant majoritaire
// (travailleur non salarié), salaire de président de SAS (assimilé salarié) et dividendes.
//
// Principe repris de la présentation « Dirigeants : les clés pour optimiser sa rémunération »
// (Maison Herez, 20/09/2023) : on raisonne à coût constant pour la société. Une même somme, le
// résultat avant rémunération du dirigeant et avant impôt sur les sociétés, est répartie entre
// rémunération et dividendes ; on compare ce qu'il reste au dirigeant après cotisations, impôt
// sur les sociétés, prélèvements sociaux et impôt sur le revenu, et ce qui part en cotisations
// de retraite (les droits acquis ne sont pas les mêmes d'un mode à l'autre).
//
// Les cotisations sont calculées au barème, tranche par tranche, et non avec un taux moyen.
// Montants en centimes, taux en centièmes de pour cent (17,87 % -> 1787).
// Le fichier ne touche pas à la page : il sert au navigateur (window.MoteurRemuneration) comme
// aux contrôles lancés avec node (scripts/controle-remuneration.js).
(function (racine) {
  "use strict";

  // ---------- Barèmes 2026. Quand une année change : tout est ici. ----------
  var B = {
    annee: 2026,
    pass: 4806000,                         // plafond annuel de la sécurité sociale 2026 : 48 060 €

    // Impôt sur le revenu 2026 sur les revenus 2025, par part (loi de finances pour 2026). Ni décote,
    // ni plafonnement du quotient familial.
    ir: [[1160000, 0], [2957900, 1100], [8457700, 3000], [18191700, 4100], [Infinity, 4500]],
    // Déduction forfaitaire de 10 % sur les salaires et sur la rémunération de l'article 62.
    frais: { taux: 1000, min: 50900, max: 1455500 },
    // Contribution exceptionnelle sur les hauts revenus (CGI, art. 223 sexies) : 3 % puis 4 %.
    cehr: { seul: [25000000, 50000000], couple: [50000000, 100000000], taux: [300, 400] },

    // Impôt sur les sociétés (CGI, art. 219) : 15 % jusqu'à 42 500 € pour les PME qui y ont droit, puis 25 %.
    is: { reduit: 1500, plafondReduit: 4250000, normal: 2500 },

    // Dividendes : prélèvement forfaitaire de 12,8 %, prélèvements sociaux de 18,6 % depuis le
    // 1er janvier 2026. Au barème : abattement de 40 % et CSG déductible de 6,8 %.
    dividendes: { pfu: 1280, ps: 1860, abattement: 4000, csgDeductible: 680 },

    // Travailleur non salarié, artisan ou commerçant (Urssaf, barème 2026 ; décret 2024-688).
    // Assiette unique : revenu avant cotisations, moins un abattement de 26 % compris entre
    // 1,76 % et 130 % du PASS. Les taux « progressifs » montent en ligne droite entre deux bornes
    // et s'appliquent à toute l'assiette.
    tns: {
      abattement: 2600, abattementMin: 176, abattementMax: 13000,       // min et max en centièmes de % du PASS
      // Maladie-maternité : [borne en % du PASS, taux atteint à cette borne].
      maladie: [[20, 0], [40, 150], [60, 400], [110, 650], [200, 770], [300, 850]],
      maladieAuDela: 650,                  // sur la part au-delà de 3 PASS
      ij: { taux: 50, plafondPass: 5, assietteMinPass: 40 },            // indemnités journalières
      retraiteBase: { taux: 1787, tauxAuDela: 72, assietteMin: 540900 }, // 450 heures de Smic
      retraiteCompl: { taux1: 810, taux2: 910, plafondPass: 4 },
      invalidite: { taux: 130, assietteMinPass: 1150 },                 // 11,5 % du PASS, en centièmes de %
      af: [[110, 0], [140, 310]],          // allocations familiales
      csg: 970, csgNonDeductible: 290,     // CSG-CRDS 9,70 %, dont 2,90 % non déductibles
      cfp: 25,                             // formation : 0,25 % du PASS (commerçant ; 0,29 % artisan)
      seuilDividendes: 1000                // dividendes au-delà de 10 % du capital, des primes et du compte courant
    },

    // Assimilé salarié, cadre, entreprise de moins de 11 salariés (régime général au 1er janvier 2026).
    // Pas d'assurance chômage pour un mandataire social, ni de réduction de cotisations patronales.
    // Chaque ligne : [nom, tranche, taux patronal, taux salarial, retraite ?].
    // Tranches : "tout", "t1" (jusqu'au PASS), "t2" (de 1 à 8 PASS), "t12" (jusqu'à 8 PASS), "apec" (jusqu'à 4 PASS).
    salarie: {
      lignes: [
        ["Maladie, maternité, invalidité, décès", "tout", 1300, 0, false],
        ["Contribution solidarité autonomie", "tout", 30, 0, false],
        ["Vieillesse plafonnée", "t1", 855, 690, true],
        ["Vieillesse déplafonnée", "tout", 211, 40, true],
        ["Allocations familiales", "tout", 525, 0, false],
        ["FNAL", "t1", 10, 0, false],
        ["Retraite complémentaire tranche 1", "t1", 472, 315, true],
        ["Retraite complémentaire tranche 2", "t2", 1295, 864, true],
        ["Contribution d'équilibre général tranche 1", "t1", 129, 86, true],
        ["Contribution d'équilibre général tranche 2", "t2", 162, 108, true],
        ["Contribution d'équilibre technique", "cet", 21, 14, true],
        ["APEC", "apec", 3.6, 2.4, false],
        ["Prévoyance décès des cadres", "t1", 150, 0, false],
        ["Formation professionnelle", "tout", 55, 0, false],
        ["Taxe d'apprentissage", "tout", 68, 0, false]
      ],
      accidents: 100,                      // accidents du travail : taux propre à l'entreprise, 1 % par défaut
      csg: 970, csgNonDeductible: 290,     // sur 98,25 % du brut jusqu'à 4 PASS, 100 % au-delà
      csgAssiette: 9825, csgPlafondPass: 4
    }
  };

  function taux(montant, t) { return Math.round(montant * t / 10000); }
  function borne(x, min, max) { return Math.max(min, Math.min(max, x)); }

  // Taux progressif : nul sous la première borne, puis en ligne droite d'une borne à la suivante.
  function tauxProgressif(assiette, paliers, pass) {
    var r = assiette * 100 / pass, bas = paliers[0];
    if (r <= bas[0]) return bas[1];
    for (var i = 1; i < paliers.length; i++) {
      var haut = paliers[i];
      if (r <= haut[0]) return bas[1] + (haut[1] - bas[1]) * (r - bas[0]) / (haut[0] - bas[0]);
      bas = haut;
    }
    return bas[1];
  }

  // ---------- Impôts ----------
  // Impôt sur le revenu du foyer : revenu net imposable en centimes, parts en centièmes.
  function impotRevenu(revenu, parts) {
    var q = Math.max(0, revenu) * 100 / parts, total = 0, bas = 0;
    B.ir.forEach(function (t) {
      if (q > bas) total += (Math.min(q, t[0]) - bas) * t[1] / 10000;
      bas = t[0];
    });
    return Math.round(total * parts / 100);
  }
  function hautsRevenus(revenuReference, couple) {
    var s = couple ? B.cehr.couple : B.cehr.seul, r = Math.max(0, revenuReference);
    return taux(borne(r - s[0], 0, s[1] - s[0]), B.cehr.taux[0]) + taux(Math.max(0, r - s[1]), B.cehr.taux[1]);
  }
  function impotSocietes(benefice, reduit) {
    if (benefice <= 0) return 0;
    var tranche = reduit ? Math.min(benefice, B.is.plafondReduit) : 0;
    return taux(tranche, B.is.reduit) + taux(benefice - tranche, B.is.normal);
  }
  function deductionFrais(remuneration) {
    if (remuneration <= 0) return 0;
    return Math.min(remuneration, borne(taux(remuneration, B.frais.taux), B.frais.min, B.frais.max));
  }

  // ---------- Travailleur non salarié ----------
  // Assiette des cotisations pour un revenu avant cotisations (rémunération, cotisations comprises,
  // plus la part des dividendes au-delà du seuil de 10 %).
  function assietteTNS(revenuBrut) {
    if (revenuBrut <= 0) return 0;
    var t = B.tns, a = borne(taux(revenuBrut, t.abattement), taux(B.pass, t.abattementMin), taux(B.pass, t.abattementMax));
    return Math.max(0, revenuBrut - a);
  }
  // Cotisations de l'année pour une assiette, minimales comprises (le gérant majoritaire reste
  // affilié même sans rémunération).
  function cotisationsTNS(assiette) {
    var t = B.tns, P = B.pass, a = Math.max(0, assiette), c = { lignes: [] };
    // Un poste : somme de « base × taux », chaque produit arrondi au centime. Les lignes gardent
    // les bases et les taux pour que la page puisse écrire le calcul.
    function poste(cle, nom, parts, retraite) {
      var montant = 0;
      parts.forEach(function (x) { montant += Math.round(x[0] * x[1] / 10000); });
      c[cle] = montant;
      c.lignes.push({ cle: cle, nom: nom, parts: parts.filter(function (x) { return x[0] && x[1]; }), montant: montant, retraite: !!retraite });
    }
    var triplePass = 3 * P, baseRetraite = Math.max(a, t.retraiteBase.assietteMin);
    poste("maladie", "Maladie et maternité", [[Math.min(a, triplePass), tauxProgressif(Math.min(a, triplePass), t.maladie, P)],
                                              [Math.max(0, a - triplePass), t.maladieAuDela]]);
    poste("ij", "Indemnités journalières", [[borne(a, Math.round(P * t.ij.assietteMinPass / 100), P * t.ij.plafondPass), t.ij.taux]]);
    poste("retraiteBase", "Retraite de base", [[Math.min(baseRetraite, P), t.retraiteBase.taux], [Math.max(0, baseRetraite - P), t.retraiteBase.tauxAuDela]], true);
    poste("retraiteCompl", "Retraite complémentaire", [[Math.min(a, P), t.retraiteCompl.taux1],
                                                        [borne(a - P, 0, (t.retraiteCompl.plafondPass - 1) * P), t.retraiteCompl.taux2]], true);
    poste("invalidite", "Invalidité et décès", [[borne(a, taux(P, t.invalidite.assietteMinPass), P), t.invalidite.taux]]);
    poste("af", "Allocations familiales", [[a, tauxProgressif(a, t.af, P)]]);
    poste("csg", "CSG et CRDS", [[a, t.csg]]);
    poste("cfp", "Formation professionnelle", [[P, t.cfp]]);
    c.csgNonDeductible = taux(a, t.csgNonDeductible);
    c.retraite = c.retraiteBase + c.retraiteCompl;
    c.total = c.maladie + c.ij + c.retraite + c.invalidite + c.af + c.csg + c.cfp;
    return c;
  }

  // ---------- Assimilé salarié ----------
  function tranche(brut, nom) {
    var P = B.pass;
    if (nom === "t1") return Math.min(brut, P);
    if (nom === "t2") return borne(brut - P, 0, 7 * P);
    if (nom === "t12") return Math.min(brut, 8 * P);
    if (nom === "cet") return brut > P ? Math.min(brut, 8 * P) : 0;
    if (nom === "apec") return Math.min(brut, 4 * P);
    return brut;
  }
  // Bulletin annuel pour un salaire brut. tauxAccidents facultatif (centièmes de %).
  function bulletin(brut, tauxAccidents) {
    var s = B.salarie, r = { brut: brut, patronales: 0, salariales: 0, retraite: 0, lignes: [] };
    s.lignes.forEach(function (l) {
      var base = tranche(brut, l[1]), pat = taux(base, l[2]), sal = taux(base, l[3]);
      r.patronales += pat;
      r.salariales += sal;
      if (l[4]) r.retraite += pat + sal;
      r.lignes.push({ nom: l[0], base: base, tauxPatronal: l[2], tauxSalarial: l[3], patronale: pat, salariale: sal, retraite: l[4] });
    });
    var at = taux(brut, tauxAccidents === undefined ? s.accidents : tauxAccidents);
    r.patronales += at;
    r.lignes.push({ nom: "Accidents du travail", base: brut, tauxPatronal: tauxAccidents === undefined ? s.accidents : tauxAccidents, tauxSalarial: 0, patronale: at, salariale: 0 });
    var plafond = s.csgPlafondPass * B.pass;
    var assietteCsg = taux(Math.min(brut, plafond), s.csgAssiette) + Math.max(0, brut - plafond);
    r.csg = taux(assietteCsg, s.csg);
    r.csgNonDeductible = taux(assietteCsg, s.csgNonDeductible);
    r.lignes.push({ nom: "CSG et CRDS", base: assietteCsg, tauxPatronal: 0, tauxSalarial: s.csg, patronale: 0, salariale: r.csg });
    r.salariales += r.csg;
    r.cout = brut + r.patronales;
    r.net = brut - r.salariales;
    r.imposable = r.net + r.csgNonDeductible;
    return r;
  }
  // Salaire brut qui coûte exactement « cout » à la société, charges patronales comprises.
  function bulletinPourCout(cout, tauxAccidents) {
    if (cout <= 0) return bulletin(0, tauxAccidents);
    var bas = 0, haut = cout;
    while (haut - bas > 1) {
      var milieu = Math.floor((bas + haut) / 2);
      if (bulletin(milieu, tauxAccidents).cout <= cout) bas = milieu; else haut = milieu;
    }
    return bulletin(bas, tauxAccidents);
  }

  // ---------- Une répartition ----------
  // p : { enveloppe, base, parts, couple, autres, imposition, isReduit, tauxAccidents }
  //   enveloppe : résultat avant rémunération du dirigeant et avant impôt sur les sociétés ;
  //   base      : capital, primes d'émission et compte courant détenus par le gérant (seuil de 10 %) ;
  //   parts     : parts de quotient familial, en centièmes ; couple : imposition commune ;
  //   autres    : autres revenus nets imposables du foyer ;
  //   imposition : des dividendes, "pfu", "bareme" ou "mieux" (le moins élevé des deux).
  // forme : "sarl" (gérant majoritaire, travailleur non salarié) ou "sas" (président, assimilé salarié).
  // part  : part de l'enveloppe consacrée à la rémunération, cotisations comprises, en %.
  //         Le reste supporte l'impôt sur les sociétés puis est distribué en totalité.
  function scenario(forme, part, p) {
    var d = B.dividendes, s = { forme: forme, part: part };
    s.cout = Math.round(p.enveloppe * part / 100);
    s.is = impotSocietes(p.enveloppe - s.cout, p.isReduit);
    s.dividende = p.enveloppe - s.cout - s.is;
    var imposableRemuneration;
    if (forme === "sarl") {
      // Dividendes au-delà du seuil : cotisations sociales au lieu des prélèvements sociaux
      // (code de la sécurité sociale, art. L. 131-6). Ces cotisations sont déductibles de la
      // rémunération imposable, comme celles de la rémunération.
      s.soumis = Math.max(0, s.dividende - taux(p.base || 0, B.tns.seuilDividendes));
      s.revenuBrut = s.cout + s.soumis;                       // avant l'abattement de 26 %
      s.assiette = assietteTNS(s.revenuBrut);
      s.detail = cotisationsTNS(s.assiette);
      s.cotisations = s.detail.total;
      s.retraite = s.detail.retraite;
      // Ce que la rémunération ne couvre pas est payé par le gérant sur ses deniers.
      var surRemuneration = cotisationsTNS(assietteTNS(s.cout)).total;      // ce que la rémunération seule aurait coûté
      s.cotisationsDividendes = s.cotisations - surRemuneration;            // supplément dû aux dividendes au-delà du seuil
      s.cotisationsPersonnelles = Math.max(0, s.cotisations - Math.min(s.cout, surRemuneration));
      s.remuneration = s.cout - (s.cotisations - s.cotisationsPersonnelles);
      imposableRemuneration = s.cout - s.cotisations + s.detail.csgNonDeductible;
    } else {
      s.soumis = 0;
      s.detail = bulletinPourCout(s.cout, p.tauxAccidents);
      // Le brut est trouvé au centime : le centime de coût qui peut manquer est un arrondi de charges patronales.
      s.detail.patronales += s.cout - s.detail.cout;
      s.detail.cout = s.cout;
      s.brut = s.detail.brut;
      s.cotisations = s.detail.patronales + s.detail.salariales;
      s.retraite = s.detail.retraite;
      s.cotisationsPersonnelles = 0;
      s.cotisationsDividendes = 0;                             // pas de cotisations sur les dividendes d'une SAS
      s.remuneration = s.detail.net;
      imposableRemuneration = s.detail.imposable;
    }
    var basePS = s.dividende - s.soumis;
    s.ps = taux(basePS, d.ps);
    // Impôt sur le revenu : prélèvement forfaitaire ou barème pour les dividendes ; « mieux » retient
    // le moins élevé des deux (l'option pour le barème vaut pour tous les revenus de capitaux du foyer).
    var autres = p.autres || 0;
    var imposable = autres + imposableRemuneration - deductionFrais(imposableRemuneration);
    s.cehr = hautsRevenus(imposable + s.dividende, p.couple) - hautsRevenus(autres, p.couple);
    var socle = s.cehr - impotRevenu(autres, p.parts);
    var auForfait = impotRevenu(imposable, p.parts) + taux(s.dividende, d.pfu) + socle;
    var dividendeImposable = Math.max(0, s.dividende - taux(s.dividende, d.abattement) - taux(basePS, d.csgDeductible));
    var auBareme = impotRevenu(imposable + dividendeImposable, p.parts) + socle;
    s.bareme = p.imposition === "bareme" || (p.imposition === "mieux" && auBareme < auForfait);
    s.ir = s.bareme ? auBareme : auForfait;
    // Éléments du calcul, pour l'affichage : base des prélèvements sociaux, revenu soumis au barème
    // (autres revenus du foyer compris) et impôt dans chacune des deux options.
    s.basePS = basePS;
    s.imposableRemuneration = imposableRemuneration;
    s.deduction = deductionFrais(imposableRemuneration);
    s.dividendeImposable = s.bareme ? dividendeImposable : 0;
    s.irAutres = impotRevenu(autres, p.parts);
    s.imposable = Math.max(0, imposable + (s.bareme ? dividendeImposable : 0));
    s.irForfait = auForfait;
    s.irBareme = auBareme;
    s.net = s.remuneration + s.dividende - s.cotisationsPersonnelles - s.ps - s.ir;
    s.preleve = p.enveloppe ? (p.enveloppe - s.net) * 10000 / p.enveloppe : 0;
    return s;
  }

  // Les quatre modes de la présentation, puis la meilleure répartition de chaque forme (au pas de 1 %).
  function etude(p) {
    var r = { modes: [
      { nom: "Président de SAS", court: "Salaire SAS", s: scenario("sas", 100, p) },
      { nom: "Dividendes de SAS", court: "Dividendes SAS", s: scenario("sas", 0, p) },
      { nom: "Gérant majoritaire de SARL", court: "Rémunération SARL", s: scenario("sarl", 100, p) },
      { nom: "Dividendes de SARL", court: "Dividendes SARL", s: scenario("sarl", 0, p) }
    ] };
    ["sas", "sarl"].forEach(function (forme) {
      var meilleur = null;
      for (var part = 0; part <= 100; part++) {
        var s = scenario(forme, part, p);
        if (!meilleur || s.net > meilleur.net) meilleur = s;
      }
      r[forme] = meilleur;
    });
    r.meilleur = r.sas.net > r.sarl.net ? r.sas : r.sarl;
    return r;
  }

  var api = { BAREMES: B, taux: taux, tauxProgressif: tauxProgressif, impotRevenu: impotRevenu, hautsRevenus: hautsRevenus, impotSocietes: impotSocietes,
              assietteTNS: assietteTNS, cotisationsTNS: cotisationsTNS, bulletin: bulletin, bulletinPourCout: bulletinPourCout,
              scenario: scenario, etude: etude };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.MoteurRemuneration = api;
})(typeof window !== "undefined" ? window : this);
