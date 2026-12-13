/* Mini-outils — bibliothèque de l'outil « Points en suspens » (points-suspens.html).

   Base : la page Notion « Liste des Points en Suspens » et son modèle Word (onglet Générale et
   bloc « Pour les BNC »), repris le 13/12/2026. Les points des profils BIC et SCI, et des cycles
   Personnel et État, vides dans le modèle, sont une première proposition à valider.

   Chaque point : { id, cycle, profils, texte, sous, liste, pourquoi }.
     id       : identifiant stable, gardé dans les dossiers enregistrés : ne jamais le réutiliser
                pour un autre point (un point retiré garde son id hors de la liste).
     cycle    : clé d'un cycle de « cycles ».
     profils  : profils où le point apparaît ; absent = tous (base commune).
     texte    : la phrase envoyée au client. Deux sortes de trous :
                  {cloture}, {exercice}, {exercice_precedent} : remplis depuis la date de clôture ;
                  {periode} : « l'année 2026 », ou « l'exercice clos le 30/06/2026 » (exercice décalé) ;
                  {pendant} : « en 2026 », ou « au cours de l'exercice clos le 30/06/2026 » ;
                  [[Nom]] : un blanc que le collaborateur remplit dans la liste (montant, adresse…).
     sous     : sous-points facultatifs [[id, texte]] ; le point parent se termine alors par « : ».
     liste    : nom d'une liste libre, une ligne par élément (fournisseurs, pièces…).
     pourquoi : en une phrase, pourquoi on le demande (bulle d'aide dans la bibliothèque, jamais envoyée
                au client) ; source : référence (article, BOFiP, PCG) ; relu : date de relecture par le
                cabinet. Sans « relu », la bulle porte la mention « à relire ». */
window.POINTS_SUSPENS = {
  maj: "13/12/2026",
  profils: [["generale", "Générale"], ["bic", "BIC"], ["bnc", "BNC"], ["sci", "SCI"]],
  cycles: [
    ["tresorerie", "Trésorerie"],
    ["achats", "Achats & fournisseurs"],
    ["charges", "Charges externes"],
    ["ventes", "Ventes & clients"],
    ["stocks", "Stocks & travaux en cours"],
    ["immobilisations", "Immobilisations"],
    ["personnel", "Personnel"],
    ["direction", "Direction"],
    ["etat", "État"],
    ["capitaux", "Capitaux & provisions"],
    ["autres", "Autres comptes"],
    ["annexes", "Annexes"]
  ],
  points: [
    // ---------- Trésorerie ----------
    { id: "tre-transmettre", cycle: "tresorerie", texte: "Merci de me transmettre :",
      sous: [["tre-emprunt", "le contrat ET l'échéancier de votre emprunt de [[Montant en k€]] k Euros"],
             ["tre-extrait", "l'extrait bancaire présentant le solde de votre compte au {cloture}"],
             ["tre-terme", "le contrat de votre compte à terme"]],
      pourquoi: "Le tableau d'emprunt sépare capital et intérêts ; l'extrait au jour de la clôture justifie le solde de banque du bilan." },
    { id: "tre-compte-courant", cycle: "tresorerie", texte: "Merci de valider les mouvements de votre compte courant d'associé et son solde au {cloture} en y apposant votre signature (édition jointe)",
      pourquoi: "Le compte courant d'associé doit être confirmé par l'associé : c'est sa créance sur la société." },
    { id: "tre-caisses", cycle: "tresorerie", texte: "Merci de m'indiquer le montant des soldes de vos caisses au {cloture} (espèces, chèques, tickets restaurant, ANCV, etc.)",
      pourquoi: "La caisse ne se rapproche d'aucun relevé : seul votre comptage justifie son solde." },

    // ---------- Achats & fournisseurs ----------
    { id: "ach-questions", cycle: "achats", texte: "Merci de répondre aux questions formulées sur les éditions des comptes fournisseurs ouverts (édition jointe)",
      pourquoi: "Une facture ou un paiement resté ouvert peut cacher une pièce manquante ou un doublon." },
    { id: "ach-extraits", cycle: "achats", texte: "Merci de demander un extrait de compte de {periode} aux fournisseurs ci-dessous :", liste: "Fournisseurs",
      pourquoi: "Le relevé du fournisseur permet de retrouver les factures qui ne nous sont pas parvenues." },
    { id: "ach-apres-cloture", cycle: "achats", profils: ["bic"], texte: "Merci de me transmettre les factures reçues après le {cloture} qui concernent des achats ou des prestations de {periode}",
      pourquoi: "Une charge de l'exercice facturée après la clôture doit être rattachée à l'exercice (facture non parvenue)." },

    { id: "ach-remises", cycle: "achats", profils: ["bic"], texte: "Merci de m'indiquer les remises de fin d'année et les avoirs à recevoir de vos fournisseurs au titre de {periode}",
      pourquoi: "Une remise acquise sur les achats de l'exercice diminue les charges de l'exercice, même si l'avoir arrive après la clôture." },

    // ---------- Charges externes ----------
    { id: "chg-pieces", cycle: "charges", texte: "Merci de me transmettre copie des pièces suivantes :", liste: "Pièces",
      pourquoi: "Sans facture, la dépense ne peut pas être déduite, et la TVA ne peut pas être récupérée." },
    { id: "chg-copie", cycle: "charges", texte: "Merci de me transmettre copie :",
      sous: [["chg-bail", "de votre bail de location du bien sis [[Adresse]]"],
             ["chg-revalorisation", "de la revalorisation annuelle du montant de votre loyer"],
             ["chg-regularisation", "de la régularisation annuelle de vos charges"],
             ["chg-credit-bail", "de votre contrat de crédit-bail pour [[Désignation]]"],
             ["chg-attestation-loyers", "de l'attestation annuelle de déductibilité des loyers de votre (vos) véhicule(s)"],
             ["chg-lld", "de votre contrat de location longue durée pour [[Désignation]]"],
             ["chg-cg-perso", "de la carte grise de votre véhicule personnel utilisé dans le cadre de votre activité"],
             ["chg-cg", "de la carte grise du véhicule immatriculé [[Immatriculation]]"],
             ["chg-ik", "de votre suivi des kilomètres réalisés avec votre véhicule personnel pour le calcul des indemnités kilométriques (ainsi que la carte grise du véhicule utilisé)"]],
      pourquoi: "Ces contrats justifient des charges récurrentes et leur part non déductible (véhicules, loyers)." },
    { id: "chg-jours-bnc", cycle: "charges", profils: ["bnc"], texte: "Merci de m'indiquer le nombre de jours travaillés {pendant} pour le calcul des frais de blanchissage (entretien de vos blouses à la maison) et des indemnités kilométriques domicile-travail qui viendront en déduction de votre résultat (et de votre imposition)",
      pourquoi: "Ces frais se calculent au forfait, à partir du nombre de jours travaillés." },
    { id: "chg-sci-foncier", cycle: "charges", profils: ["sci"], texte: "Merci de me transmettre copie de vos avis de taxe foncière {exercice}",
      pourquoi: "La taxe foncière est une charge de la société, refacturée en partie au locataire selon le bail." },
    { id: "chg-sci-syndic", cycle: "charges", profils: ["sci"], texte: "Merci de me transmettre les appels de fonds et le décompte annuel des charges de copropriété de l'exercice {exercice}",
      pourquoi: "Le décompte du syndic sépare les charges de l'exercice et les avances, et signale les travaux votés." },
    { id: "chg-sci-travaux", cycle: "charges", profils: ["sci"], texte: "Merci de me transmettre les factures des travaux réalisés {pendant}, en précisant le bien concerné",
      pourquoi: "Un travail d'entretien est une charge ; un agrandissement ou une rénovation lourde s'immobilise." },
    { id: "chg-sci-assurance", cycle: "charges", profils: ["sci"], texte: "Merci de me transmettre l'attestation d'assurance (propriétaire non occupant) de chaque bien",
      pourquoi: "Elle justifie la prime de l'exercice et la période couverte." },

    // ---------- Ventes & clients ----------
    { id: "ven-questions", cycle: "ventes", texte: "Merci de répondre aux questions formulées sur les éditions des comptes clients ouverts (édition jointe)",
      pourquoi: "Une facture non réglée ou un paiement sans facture fausse le chiffre d'affaires et les créances." },
    { id: "ven-en-cours", cycle: "ventes", texte: "Merci de m'indiquer si des prestations en cours n'auraient pas encore été facturées au {cloture}",
      pourquoi: "Une prestation faite avant la clôture se rattache à l'exercice, même facturée après." },
    { id: "ven-recapitulatif", cycle: "ventes", texte: "Merci de me transmettre un récapitulatif des ventes de l'année écoulée (avec la ventilation par moyen de paiement et par taux de TVA, en présence d'une caisse)",
      pourquoi: "Il permet de rapprocher le chiffre d'affaires déclaré des encaissements et de la TVA collectée." },
    { id: "ven-bnc-copie", cycle: "ventes", profils: ["bnc"], texte: "Merci de me transmettre copie :",
      sous: [["ven-snir", "de votre relevé SNIR {exercice}"], ["ven-collaboration", "de votre contrat de collaboration"]],
      pourquoi: "Le relevé SNIR de l'Assurance maladie recoupe vos recettes de l'année." },
    { id: "ven-tickets-z", cycle: "ventes", profils: ["bic"], texte: "Merci de me transmettre les tickets Z (ou le journal de caisse) du mois de [[Mois]]",
      pourquoi: "Le ticket Z est la pièce de recette d'un commerce : il justifie les ventes du jour." },
    { id: "ven-clients-difficulte", cycle: "ventes", profils: ["bic"], texte: "Merci de m'indiquer les clients en difficulté ou en litige au {cloture} (retards importants, procédure collective, contestation)",
      pourquoi: "Une créance dont le paiement est incertain peut justifier une dépréciation à la clôture." },
    { id: "ven-sci-gerance", cycle: "ventes", profils: ["sci"], texte: "Merci de me transmettre les comptes rendus de gérance de l'agence pour {periode}",
      pourquoi: "Ils détaillent les loyers encaissés, les charges réglées et les honoraires prélevés par l'agence." },
    { id: "ven-sci-etat-locatif", cycle: "ventes", profils: ["sci"], texte: "Merci de me transmettre l'état locatif au {cloture} : locataires, loyers annuels et charges refacturées",
      pourquoi: "Il permet de contrôler que tous les loyers de l'exercice ont été comptabilisés." },
    { id: "ven-sci-baux", cycle: "ventes", profils: ["sci"], texte: "Merci de me transmettre copie des baux signés ou renouvelés {pendant}",
      pourquoi: "Le bail fixe le loyer, sa révision et les charges refacturables au locataire." },
    { id: "ven-sci-impayes", cycle: "ventes", profils: ["sci"], texte: "Merci de m'indiquer les loyers impayés au {cloture} et les démarches engagées pour les recouvrer",
      pourquoi: "Un loyer impayé depuis longtemps peut justifier une provision." },

    // ---------- Stocks & travaux en cours ----------
    { id: "sto-etat", cycle: "stocks", texte: "Merci de me transmettre l'état de vos stocks au {cloture} avec la valorisation en euros (merci d'apposer votre signature sur le document)",
      pourquoi: "Le stock final entre dans le résultat : seul votre inventaire signé le justifie." },
    { id: "sto-methode", cycle: "stocks", profils: ["bic"], texte: "Merci de m'indiquer les articles abîmés, périmés ou difficiles à vendre au {cloture}, avec leur valeur de vente estimée",
      pourquoi: "Un article qui ne se vendra pas à son prix d'achat doit être déprécié." },

    { id: "sto-en-cours", cycle: "stocks", profils: ["bic"], texte: "Merci de me transmettre l'état des commandes et chantiers en cours au {cloture}, avec leur avancement et le montant déjà facturé",
      pourquoi: "Un travail commencé et non terminé à la clôture entre dans les en-cours ; un montant facturé d'avance se rattache à l'exercice suivant." },
    { id: "sto-tiers", cycle: "stocks", profils: ["bic"], texte: "Merci de m'indiquer si des marchandises vous appartenant sont détenues par des tiers au {cloture} (dépôt, consignation, entrepôt)",
      pourquoi: "Un stock détenu ailleurs reste à vous : il doit figurer dans l'inventaire." },

    // ---------- Immobilisations ----------
    { id: "imm-inventaire", cycle: "immobilisations", texte: "Merci d'imprimer l'inventaire des immobilisations ci-joint et d'indiquer si certaines immobilisations ont été mises au rebut ou vendues afin de pouvoir effectuer les retraitements nécessaires à l'actif de votre bilan (merci d'apposer votre signature sur le document)",
      pourquoi: "Un bien vendu ou jeté doit sortir de l'actif ; sinon il continue d'être amorti à tort." },
    { id: "imm-titres", cycle: "immobilisations", texte: "Merci de me transmettre le dernier bilan en date de la société [[Nom de la société]] dont vous détenez les titres",
      pourquoi: "Il permet de vérifier que la valeur des titres détenus n'a pas baissé." },
    { id: "imm-factures", cycle: "immobilisations", texte: "Merci de me transmettre les factures des investissements réalisés {pendant} (matériel, travaux, véhicules, logiciels)",
      pourquoi: "Chaque investissement s'amortit sur sa durée d'utilisation, à partir de sa date de mise en service." },

    { id: "imm-sci-acquisition", cycle: "immobilisations", profils: ["sci"], texte: "Merci de me transmettre l'acte d'acquisition et le décompte du notaire de tout bien acheté {pendant}",
      pourquoi: "Le décompte sépare le prix, les frais d'acquisition et les sommes réparties entre l'acheteur et le vendeur (taxe foncière, charges)." },

    // ---------- Personnel ----------
    { id: "per-journal", cycle: "personnel", texte: "Merci de me transmettre le journal de paie de {periode} (si la paie n'est pas établie par le cabinet)",
      pourquoi: "Il permet de rapprocher salaires et charges sociales de la comptabilité et des déclarations." },
    { id: "per-conges", cycle: "personnel", texte: "Merci de me transmettre l'état des congés payés acquis et non pris au {cloture}, par salarié",
      pourquoi: "Les congés non pris à la clôture sont une dette envers les salariés, à provisionner." },
    { id: "per-primes", cycle: "personnel", texte: "Merci de m'indiquer les primes et rémunérations de {periode} versées après la clôture (prime de fin d'année, heures supplémentaires, intéressement)",
      pourquoi: "Une rémunération due pour l'exercice se rattache à l'exercice, même payée plus tard." },
    { id: "per-mouvements", cycle: "personnel", texte: "Merci de me transmettre les contrats des salariés entrés et les soldes de tout compte des salariés sortis en {exercice}",
      pourquoi: "Ils justifient les indemnités versées et les éventuelles aides à l'embauche." },
    { id: "per-aides", cycle: "personnel", texte: "Merci de me transmettre les notifications d'aides perçues {pendant} (apprentissage, embauche)",
      pourquoi: "Une aide se comptabilise sur l'exercice auquel elle se rapporte." },

    { id: "per-arrets", cycle: "personnel", texte: "Merci de m'indiquer les arrêts maladie de vos salariés {pendant}, avec leurs dates",
      pourquoi: "Ils jouent sur les congés payés acquis et sur les indemnités journalières à rapprocher des salaires." },
    { id: "per-effectif", cycle: "personnel", texte: "Merci de m'indiquer l'effectif de vos salariés au {cloture}",
      pourquoi: "L'effectif figure dans l'annexe et conditionne plusieurs obligations et taux de cotisation." },

    // ---------- Direction ----------
    { id: "dir-copie", cycle: "direction", profils: ["bnc", "bic"], texte: "Merci de me transmettre copie :",
      sous: [["dir-retraite", "de vos appels de cotisations sociales personnelles {exercice} (SSI ou caisse de retraite : CARCDSF, CARPIMKO, CAVAMAC, CIPAV, CNBF, CARMF…)"],
             ["dir-madelin", "de vos attestations de cotisations facultatives {exercice} (Madelin, PER individuel, prévoyance) dès réception"]],
      pourquoi: "Les cotisations obligatoires et facultatives ne se déduisent pas dans les mêmes limites : l'attestation fait le partage." },

    // ---------- État ----------
    { id: "eta-avis", cycle: "etat", texte: "Merci de me transmettre votre avis de CFE {exercice} (à télécharger dans votre espace professionnel impots.gouv.fr)",
      pourquoi: "L'avis de CFE n'est plus envoyé par courrier : il justifie l'impôt de l'exercice et le solde restant à payer." },
    { id: "eta-courriers", cycle: "etat", texte: "Merci de me transmettre les courriers reçus {pendant} de l'administration fiscale ou de l'Urssaf (relances, contrôles, échéanciers, remises de pénalités)",
      pourquoi: "Un contrôle ou une relance en cours peut appeler une provision ou une mention dans les comptes." },
    { id: "eta-credits", cycle: "etat", texte: "Merci de me transmettre les attestations de crédits d'impôt et de subventions obtenus {pendant}",
      pourquoi: "Un crédit d'impôt ou une subvention se comptabilise selon l'exercice qu'il concerne." },

    { id: "eta-tva", cycle: "etat", texte: "Merci de me transmettre les déclarations de TVA que vous avez déposées vous-même {pendant}",
      pourquoi: "Elles permettent de rapprocher la TVA déclarée de la TVA comptabilisée." },
    { id: "eta-acomptes-is", cycle: "etat", texte: "Merci de m'indiquer les acomptes d'impôt sur les sociétés que vous avez payés directement {pendant}",
      pourquoi: "Les acomptes payés s'imputent sur l'impôt de l'exercice : ils doivent tous être comptabilisés." },

    // ---------- Capitaux & provisions ----------
    { id: "cap-approbation", cycle: "capitaux", texte: "Merci de me transmettre les documents juridiques annuels d'approbation des comptes {exercice_precedent} signés",
      pourquoi: "L'affectation du résultat de l'an dernier, votée en assemblée, doit être reprise dans les comptes." },
    { id: "cap-sci-cessions", cycle: "capitaux", profils: ["sci"], texte: "Merci de me transmettre les actes de cession de parts sociales intervenues {pendant}",
      pourquoi: "La répartition du résultat entre associés dépend des parts détenues à la clôture et des options prises lors de la cession." },
    { id: "cap-litiges", cycle: "capitaux", texte: "Merci de m'indiquer les litiges en cours au {cloture} (salarié, client, fournisseur, administration)",
      pourquoi: "Un litige dont l'issue est probable doit être provisionné à la clôture." },

    // ---------- Autres comptes ----------
    { id: "aut-attente", cycle: "autres", texte: "Merci de me transmettre les pièces relatives aux mouvements listés sur l'édition du compte d'attente (mouvements bancaires pour lesquels il n'a pas été trouvé de pièce correspondante)",
      pourquoi: "Un mouvement sans pièce ne peut pas être classé : il reste en attente jusqu'à votre réponse." },

    // ---------- Annexes ----------
    { id: "ann-adresses", cycle: "annexes", texte: "Merci de m'indiquer les dernières adresses postales en date des associés",
      pourquoi: "Elles figurent sur les déclarations annuelles de la société." },
    { id: "ann-sci-associes", cycle: "annexes", profils: ["sci"], texte: "Merci de m'indiquer, pour chaque associé, s'il est une personne physique ou une société soumise à l'impôt sur les sociétés",
      pourquoi: "La quote-part de résultat de chaque associé ne se déclare pas de la même façon selon sa nature." },
    { id: "ann-sci-interets", cycle: "annexes", profils: ["sci"], texte: "Merci de m'indiquer, pour chaque associé, les intérêts des emprunts personnels contractés pour acquérir ses parts",
      pourquoi: "Pour une SCI à l'impôt sur le revenu, ces intérêts viennent en déduction de la quote-part de chaque associé." }
  ]
};
