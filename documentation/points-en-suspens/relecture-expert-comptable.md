# Relecture de la bibliothèque : expert-comptable (20 ans de cabinet, TPE, BNC, BIC, SCI)

Agent du 13/12/2026. Remarque technique : le profil « Générale » n'affiche que les points sans `profils`, et ces points s'affichent aussi dans tous les autres profils ; un point sans profil part donc chez un BNC en entreprise individuelle comme chez une SCI.

## 10. Avis général
11. Base solide, ton homogène (« Merci de… », vouvoiement), « pourquoi » globalement justes.
12. Défaut principal : profils. Cinq points communs (compte courant d'associé, approbation des comptes, acomptes d'IS, adresses des associés, état des stocks) ne conviennent pas au BNC en EI ni, pour certains, à la SCI à l'IR.
13. Vocabulaire : une créance se « déprécie » (pas « provisionne ») ; un stock se valorise au coût d'achat HT.
14. Précision inégale : dates figées (« année écoulée », « en {exercice} » au lieu de {pendant}), formes de pièce absentes, jargon de cabinet (« éditions », « retraitements », « sis », « k Euros »).
15. Aucun point ne porte `relu`.

## 20. Corrections proposées (texte prêt à coller)

| id | Proposition | Raison | Priorité |
|---|---|---|---|
| tre-compte-courant | Texte inchangé ; profils ["bic","sci"] ; pourquoi : « Le compte courant d'associé est une dette de la société envers l'associé : son solde doit être confirmé par lui. Un solde débiteur est interdit à l'associé personne physique d'une SARL ou d'une SA (C. com. L223-21 et L225-43). » | Un BNC en EI n'a pas d'associé | haute |
| cap-approbation | Merci de me transmettre le procès-verbal signé de l'assemblée générale (ou la décision de l'associé unique) qui a approuvé les comptes {exercice_precedent} et décidé de l'affectation du résultat. Profils ["bic","sci"]. | Pas d'assemblée en EI ; pièce précise | haute |
| eta-acomptes-is | Merci de m'indiquer les acomptes d'impôt sur les sociétés que vous avez payés vous-même {pendant}, avec leur date et leur montant. Profils ["bic","sci"]. | Sans objet BNC et SCI à l'IR | haute |
| sto-etat | Merci de me transmettre l'état de vos stocks au {cloture}, article par article, valorisé au prix d'achat hors taxes (et non au prix de vente), daté et signé. Profils ["bic"]. | Coût d'acquisition (PCG 213-1) ; deux « merci » | haute |
| ven-sci-impayes | pourquoi : « SCI à l'IS : une créance douteuse se déprécie à la clôture. SCI à l'IR : un loyer non encaissé n'est pas imposable, il faut seulement le suivre. » | Terme PCG ; régime IR | haute |
| ven-en-cours | Merci de m'indiquer les prestations réalisées (en tout ou en partie) avant le {cloture} et qui n'étaient pas encore facturées à cette date, avec leur montant. Profils ["bic"]. | « si… n'auraient » fautif ; BNC en recettes | haute |
| ann-adresses | Merci de m'indiquer l'adresse actuelle de chaque associé et la répartition du capital (nombre de parts ou d'actions) au {cloture}. Profils ["bic","sci"]. | Pas d'associés en EI ; 2065 / 2072 | haute |
| chg-pieces | pourquoi : « Sans facture, la TVA ne peut pas être récupérée (CGI art. 271) et la charge reste à justifier en cas de contrôle. » | Faux tel quel | haute |
| tre-emprunt | le tableau d'amortissement de votre emprunt de [[Montant]] € (et le contrat de prêt s'il a été signé {pendant}) | « ET », « k Euros » | moyenne |
| tre-extrait | le relevé de chacun de vos comptes bancaires (y compris les livrets et comptes épargne professionnels) faisant apparaître le solde au {cloture} | Comptes secondaires oubliés | moyenne |
| tre-terme | l'attestation de votre banque indiquant, au {cloture}, le solde de vos placements (compte à terme, valeurs mobilières de placement) et les intérêts courus | Solde et intérêts courus, pas le contrat | moyenne |
| ach-extraits | Merci de demander aux fournisseurs ci-dessous un relevé de votre compte chez eux arrêté au {cloture}, et de me le transmettre dès réception : | Date d'arrêté | moyenne |
| ach-apres-cloture | Texte inchangé ; profils ["bic","sci"] | SCI à l'IS en engagements | moyenne |
| chg-attestation-loyers | de l'attestation fiscale annuelle de votre loueur indiquant la part non déductible des loyers de votre (vos) véhicule(s) | CGI art. 39-4 | moyenne |
| chg-ik | de votre relevé des kilomètres professionnels parcourus {pendant} avec votre véhicule personnel (date, trajet, kilomètres), pour le calcul des indemnités kilométriques | Doublon carte grise avec chg-cg-perso | moyenne |
| chg-jours-bnc | Merci de m'indiquer le nombre de jours travaillés {pendant} et la distance aller-retour entre votre domicile et votre lieu d'exercice, pour le calcul des frais de trajet et, si vous portez une tenue professionnelle, des frais de blanchissage à domicile ; ces frais réduiront votre bénéfice imposable | Distance manquante ; blouses pas pour tous | moyenne |
| chg-sci-syndic | Merci de me transmettre les appels de fonds et le relevé annuel des charges de copropriété (décompte de répartition du syndic) se rapportant à {periode} | Exercice décalé ; terme du syndic | moyenne |
| chg-sci-travaux | pourquoi : « SCI à l'IS : l'entretien est une charge, l'agrandissement ou le gros œuvre s'immobilise. SCI à l'IR : réparation, entretien et amélioration se déduisent, sauf pour un local d'habitation, où les travaux d'agrandissement ou de construction ne se déduisent pas (CGI art. 31). » | IS / IR | moyenne |
| chg-sci-assurance | Merci de me transmettre l'avis d'échéance {exercice} de l'assurance propriétaire non occupant (PNO) de chaque bien | Pièce qui donne la prime | basse |
| ven-recapitulatif | Merci de me transmettre le récapitulatif de vos ventes de {periode}, mois par mois, ventilé par taux de TVA et, si vous avez une caisse, par moyen de paiement (espèces, carte, chèque) | « année écoulée » faux en exercice décalé | moyenne |
| ven-collaboration | de votre contrat de collaboration (s'il a été signé ou modifié {pendant}) et du relevé des redevances ou rétrocessions versées ou reçues | Rétrocessions | moyenne |
| ven-snir (pourquoi) | « Le relevé SNIR de l'Assurance maladie recense les honoraires remboursables de l'année : il permet de contrôler l'exhaustivité des recettes (attention, il compte en dates de soins, pas d'encaissement). » | | basse |
| sto-en-cours (pourquoi) | « … en-cours, évalués au coût engagé ; un montant facturé d'avance est un produit constaté d'avance. » | | basse |
| sto-tiers | Merci de m'indiquer les marchandises vous appartenant détenues par des tiers au {cloture} (dépôt, consignation, entrepôt) et, à l'inverse, les marchandises de tiers présentes chez vous, qui ne doivent pas figurer dans votre inventaire | Cas inverse fréquent | basse |
| imm-inventaire | Merci de vérifier la liste des immobilisations ci-jointe, d'y noter les biens vendus, mis au rebut ou disparus {pendant} (avec la date et, en cas de vente, le prix), puis de me la retourner datée et signée | « retraitements » jargon ; date et prix de cession | moyenne |
| imm-factures | … en précisant pour chacun la date de mise en service | Départ de l'amortissement | basse |
| imm-titres | Merci de me transmettre les derniers comptes annuels (bilan et compte de résultat) de la société [[Nom de la société]] dont vous détenez des titres | | basse |
| imm-sci-acquisition (pourquoi) | ajouter : « …et, pour une SCI à l'IS, permet de séparer terrain et construction (seule la construction s'amortit). » | | basse |
| per-journal | Merci de me transmettre le journal de paie récapitulatif de {periode} établi par votre prestataire de paie | Parenthèse = consigne du collaborateur | moyenne |
| per-conges (pourquoi) | « Les congés acquis et non pris sont une charge à payer à la clôture, charges sociales comprises ; depuis la loi du 22/04/2024, les arrêts maladie en ouvrent aussi. » | | basse |
| per-mouvements | Merci de me transmettre les contrats de travail des salariés entrés et les soldes de tout compte des salariés sortis {pendant} | Exercice décalé | moyenne |
| per-effectif | … en distinguant contrats à durée indéterminée, contrats à durée déterminée et apprentis ; pourquoi : effectif moyen annuel | | basse |
| dir-retraite | de vos avis de cotisations sociales personnelles {exercice} et du décompte de régularisation de l'Urssaf (SSI ou caisse de retraite : CARMF, CARPIMKO, CARCDSF, CIPAV, CNBF, CAVEC, CAVP…) | Régularisation ; CSG non déductible | moyenne |
| eta-credits | Merci de me transmettre les justificatifs des crédits d'impôt et les conventions ou notifications de subventions obtenus {pendant} | | basse |
| cap-litiges (pourquoi) | « Un litige qui entraînera probablement une sortie d'argent estimable doit être provisionné à la clôture (PCG 322-1). » | | basse |
| cap-sci-cessions | Merci de me transmettre les actes de cession de parts sociales signés {pendant} | | basse |
| ann-sci-interets | Merci de m'indiquer, pour chaque associé, les intérêts payés {pendant} sur les emprunts personnels contractés pour acquérir ses parts (attestation ou tableau d'amortissement de la banque) | | moyenne |

## 30. Supprimer ou fusionner
31. Retirer chg-cg-perso de chg-copie (carte grise dans chg-ik) ; garder l'id réservé.
32. ven-tickets-z et ven-recapitulatif : garder les deux.
33. ann-adresses et ann-sci-associes : ann-adresses réservé BIC et SCI.
34. per-aides (aides liées aux salariés) / eta-credits (crédits d'impôt et subventions).
35. SCI : chg-sci-travaux et imm-factures demandent les mêmes factures ; préciser ou accepter.
36. ven-en-cours (services) et sto-en-cours (chantiers) : garder, profils corrigés.

## 40. Oublis (texte prêt à coller)
- tresorerie, commun : Merci de me transmettre l'attestation de votre banque indiquant le capital restant dû de chacun de vos emprunts au {cloture}
- tresorerie, bic : Merci de me transmettre les relevés {pendant} de vos plateformes d'encaissement (SumUp, Stripe, PayPal, places de marché…) avec leur solde au {cloture}
- charges, bnc+bic : Merci de m'indiquer les dépenses professionnelles réglées {pendant} avec vos moyens de paiement personnels, avec les justificatifs
- charges, bnc+bic : Merci de m'indiquer la surface de votre bureau à domicile et la surface totale du logement, ainsi que le loyer (ou les intérêts d'emprunt) et les charges du logement {pendant}
- charges, bnc+bic : Merci de m'indiquer le pourcentage d'utilisation professionnelle de votre (vos) véhicule(s) {pendant}
- charges, bnc : Merci de me transmettre le relevé de votre quote-part de frais {pendant} dans la SCM ou le cabinet de groupe auquel vous appartenez
- ventes, bnc : Merci de me transmettre les attestations de rétrocessions d'honoraires versées ou reçues {pendant} (remplaçants, collaborateurs)
- ventes, bic+sci : Merci de m'indiquer les acomptes et avances reçus de vos clients (ou de vos locataires) au {cloture} pour des prestations ou des loyers de l'exercice suivant
- ventes, sci : Merci de me transmettre le décompte de régularisation des charges locatives de {periode} adressé à chaque locataire
- direction, bic : Merci de me transmettre la décision fixant la rémunération du gérant (ou du président) pour {periode} et le détail des avantages en nature (véhicule, logement)
- direction, bnc+bic : Merci de m'indiquer les dépenses personnelles réglées {pendant} avec le compte professionnel, afin de les sortir de vos charges
- etat, commun : Merci de m'indiquer les honoraires, commissions et vacations de plus de 1 200 € par bénéficiaire versés {pendant} (nom, adresse, montant), pour la déclaration DAS2
- etat, bic : Merci de me transmettre la liste des véhicules de tourisme utilisés par la société {pendant} (carte grise, date de mise en circulation), pour les taxes annuelles sur les véhicules
- capitaux, bic+sci : Merci de m'indiquer les cautions, nantissements et hypothèques donnés ou reçus au {cloture}
- annexes, commun : Merci de m'indiquer les événements importants survenus depuis le {cloture} (perte d'un client important, sinistre, litige, cession, nouvel emprunt)
- annexes, bic+sci : Merci de m'indiquer toute décision prise {pendant} sur le capital ou les statuts (augmentation ou réduction de capital, transfert de siège, changement de dirigeant)

## 90. Priorités
91. Profils des points communs inadaptés (tre-compte-courant, cap-approbation, eta-acomptes-is, ann-adresses → bic+sci ; sto-etat, ven-en-cours → bic).
92. sto-etat valorisé au prix d'achat HT, daté et signé.
93. Pourquoi faux : chg-pieces, ven-sci-impayes.
94. {periode} / {pendant} partout ; syntaxe de ven-en-cours.
95. Oublis à fort enjeu : dépenses réglées avec les moyens personnels, DAS2, événements postérieurs à la clôture.
