# Relecture de la bibliothèque : cliente en profession libérale (médecin généraliste, BNC)

Agent du 13/12/2026. Lecture des seuls champs « texte » et « sous » de points-suspens-donnees.js.

## 10. Ressenti général
11. Ton poli et neutre (« Merci de… »), pas culpabilisant ; mais ton d'administration : jamais de « où le trouver ».
12. Vocabulaire bloquant : « édition jointe », « comptes … ouverts », « compte d'attente », « immobilisations », « retraitements », « régularisation », « sis ».
13. Les points « pour tous » parlent souvent d'une société (compte courant d'associé, associés, approbation des comptes, IS, titres, stocks) : confusion et perte de confiance pour un BNC individuel.
14. Phrases trop longues (imm-inventaire, chg-jours-bnc, aut-attente), consigne parfois à la fin entre parenthèses.
15. Aiderait : un exemple de pièce, où la trouver (Ameli Pro, impots.gouv, banque, CARMF), la forme (photo, PDF, mail), et « si rien, répondez rien ».

## 20. Points qui la concernent (communs et BNC)

| id | Blocage | Réécriture proposée | Aide |
|---|---|---|---|
| tre-emprunt | « k Euros », « ET » en majuscules | le contrat de votre prêt de [[Montant]] € et son tableau de remboursement (la liste des échéances mois par mois) | Tableau dans l'espace bancaire, rubrique Crédits |
| tre-extrait | Si deux comptes ? | le relevé bancaire de chacun de vos comptes professionnels qui montre le solde au {cloture} | Relevé de décembre en PDF |
| tre-terme | Ne sait pas si elle en a un | si vous avez placé de l'argent sur un compte bloqué (compte à terme), le contrat de ce placement | « si vous n'en avez pas, ignorez ce point » |
| tre-compte-courant | Pas d'associé ni de société ; « édition », « apposer » | À masquer en BNC. Société : « Vous trouverez ci-joint la liste des sommes que vous avez prêtées à votre société ou retirées de celle-ci en {exercice}, et le total au {cloture}. Merci de vérifier, de signer et de nous la renvoyer. » | |
| tre-caisses | Pas de caisse ; « ANCV » | Merci de m'indiquer combien vous aviez au cabinet le {cloture} en espèces et en chèques pas encore déposés à la banque (si rien, répondez « rien ») | |
| ach-questions | « éditions des comptes fournisseurs ouverts » | Vous trouverez ci-joint la liste des factures de fournisseurs qui semblent encore non payées, ou des paiements dont nous n'avons pas la facture. Merci de répondre aux questions notées en face de chaque ligne. | |
| ach-extraits | « extrait de compte » chez un fournisseur | Merci de demander aux fournisseurs ci-dessous la liste de leurs factures et de vos paiements pour {periode} (on l'appelle « relevé de compte » ou « extrait de compte ») : | Modèle de mail |
| chg-pieces | Clair | Merci de m'envoyer une copie des factures suivantes (photo ou PDF) : | |
| chg-copie | « copie : » puis fragments | Merci de m'envoyer une copie des documents suivants : | |
| chg-bail | « sis » | du bail de votre cabinet situé [[Adresse]] | |
| chg-revalorisation | Quel papier ? | du courrier de votre propriétaire annonçant la hausse de loyer de l'année | |
| chg-regularisation | jargon | du décompte annuel des charges envoyé par votre propriétaire ou par le syndic (le rattrapage « trop payé / reste à payer ») | |
| chg-credit-bail | ne sait pas si c'est son cas | du contrat de location avec option d'achat (crédit-bail, LOA) de [[Désignation]] | |
| chg-attestation-loyers | incompréhensible | de l'attestation annuelle que le loueur de votre voiture vous envoie, qui indique la part du loyer déductible (on l'appelle parfois « attestation fiscale ») | |
| chg-lld | compréhensible | de votre contrat de location longue durée (LLD) pour [[Désignation]] | |
| chg-cg-perso | long mais clair | de la carte grise de votre voiture personnelle, si vous l'utilisez pour vos visites ou vos trajets professionnels | |
| chg-ik | trop long ; carte grise demandée deux fois | de votre relevé des kilomètres professionnels faits avec votre voiture personnelle (dates, trajets, kilomètres) | |
| chg-jours-bnc | trop long ; gardes, demi-journées ? | Combien de jours avez-vous travaillé {pendant} ? Ce chiffre nous sert à déduire forfaitairement l'entretien de vos blouses et vos trajets domicile-cabinet, ce qui baisse votre impôt. | « hors congés ; une demi-journée compte pour un demi-jour » |
| ven-questions | jargon ; clients = patients | Vous trouverez ci-joint la liste des recettes qui semblent encore non encaissées, ou des encaissements que nous ne savons pas rattacher. Merci de répondre aux questions notées en face de chaque ligne. | |
| ven-en-cours | pas pour un BNC (recettes encaissées) | À masquer en BNC. Sinon : Merci de m'indiquer le travail fait avant le {cloture} qui n'avait pas encore été facturé à cette date. | |
| ven-recapitulatif | pas pour elle | À masquer en BNC. Sinon : Merci de m'envoyer le total de vos ventes de {periode}, détaillé par mode de paiement (espèces, carte, chèque) et, si vous avez une caisse enregistreuse, par taux de TVA. | |
| ven-snir | où le trouver | de votre relevé d'activité {exercice} de l'Assurance maladie (relevé SNIR), à télécharger sur Ameli Pro | |
| ven-collaboration | et s'il n'y en a pas ? | de votre contrat de collaboration ou de remplacement, si vous en avez signé un (ou un avenant) {pendant} | |
| sto-etat | pas de stock | À masquer en BNC | |
| imm-inventaire | trop long, jargon | Vous trouverez ci-joint la liste de votre matériel professionnel (ordinateur, table d'examen, échographe, voiture…). Merci de barrer ce que vous avez vendu, jeté ou donné {pendant}, puis de signer la liste et de nous la renvoyer. | |
| imm-titres | jargon | À masquer en BNC. Sinon : Vous détenez des parts de la société [[Nom de la société]] : merci de m'envoyer son dernier bilan. | |
| imm-factures | clair | ajouter un seuil (« au-delà de 500 € HT ») | |
| per-journal | « journal de paie » | Si vous avez un salarié et que ses fiches de paie ne sont pas faites par le cabinet : merci de m'envoyer le récapitulatif annuel des salaires de {periode} (le « journal de paie »…) | |
| per-conges | clair | Merci de m'indiquer, pour chaque salarié, le nombre de jours de congés qui lui restaient au {cloture} | |
| per-effectif | clair | Merci de m'indiquer combien de salariés vous aviez au {cloture} (0 si aucun) | |
| dir-retraite | sigles | de vos appels de cotisations personnelles {exercice} : Urssaf et caisse de retraite (pour un médecin : CARMF) | |
| dir-madelin | flou | des attestations annuelles de vos contrats personnels de retraite complémentaire (PER, « Madelin »), de prévoyance ou de mutuelle souscrits comme professionnelle, dès que vous les recevez | |
| eta-avis | parfait ; développer CFE | Merci de m'envoyer votre avis de CFE {exercice} (la taxe annuelle des professionnels), à télécharger dans votre espace professionnel sur impots.gouv.fr | |
| eta-credits | flou | Merci de m'envoyer les courriers d'aides, de subventions ou de crédits d'impôt reçus {pendant} | |
| eta-tva, eta-acomptes-is, cap-approbation, ann-adresses | pas pour un BNC | À masquer en BNC | |
| cap-litiges | exemple inquiétant | … si vous aviez un litige en cours au {cloture} (avec un salarié, un patient, un fournisseur ou l'administration). Si aucun, répondez « aucun ». | |
| aut-attente | jargon | Vous trouverez ci-joint la liste des mouvements de votre compte bancaire pour lesquels nous n'avons pas de justificatif. Merci de nous envoyer la facture ou de nous dire à quoi correspond chaque ligne. | |

BIC et SCI, avis rapide : « procédure collective » → « redressement ou liquidation » ; « état locatif » → « la liste de vos locataires au {cloture} avec le loyer et les charges de chacun » ; ven-sci-gerance : ajouter « si une agence gère le bien ».

## 30. Phrases parfaites
eta-avis (modèle à suivre), eta-courriers, imm-factures, chg-pieces, per-aides, per-arrets, per-conges, chg-lld, chg-cg.

## 90. Priorités
91. Masquer en BNC les points de société (tre-compte-courant, cap-approbation, ann-adresses, eta-acomptes-is, imm-titres, sto-etat, ven-en-cours, ven-recapitulatif, eta-tva).
92. imm-inventaire réécrit. 93. aut-attente, ach-questions, ven-questions : « la liste ci-jointe ». 94. ven-snir avec Ameli Pro. 95. dir-retraite et dir-madelin réécrits.
Remarque générale : ajouter en tête « Si un point ne vous concerne pas, répondez simplement "non concerné". Une photo ou un PDF par mail suffit. »
