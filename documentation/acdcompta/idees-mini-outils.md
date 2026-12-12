# Idées de mini-outils : ce qu'ACD Compta ne fait pas, ou mal

Rapport de l'agent « idées hors cadre », 12/12/2026, à partir de la copie de l'aide ACD (954 articles).

## 10. Méthode

11. Lu : `INDEX.md` ; dans `articles/acd-compta/`, les menus Outils (export, import, contrôles, utilitaires), Gestion, ACD Banque, les ORI cycle par cycle, la révision, la facturation électronique et les notes de version v25. Survolé : i-Suite Expert (FAQ TS Facture), API, GRC/GI. Côté site : `index.html`, le menu de `commun.js`, `versions.html`, `logiciels-compatibles.html` et l'en-tête des outils qui lisent un fichier.
12. Signaux cherchés : « il n'est pas possible », « ne permet pas », « manuellement », « à noter », « attention ». Comptage de mots-clés dans les 954 articles : un sujet à 0 occurrence alors qu'il est obligatoire ou courant en cabinet est un manque probable.
13. Recherche web pour situer deux idées : le D441-6 et le tableau des flux de trésorerie (ANC 2022-06).
14. Chaque idée dit si le manque est **cité** (texte ACD explicite) ou **déduit** (absence dans le corpus, ou raisonnement).

## 20. Ce qu'ACD Compta couvre déjà bien (à ne pas refaire)

21. Révision : des ORI par cycle pour CCA/PCA, charges à payer, produits à recevoir, FNP/FAE, agios, emprunts, ICC, VMP, stocks, travaux en cours, créances douteuses, analyse des marges, provision congés payés, rapprochement DSN, TVS, CET/CVAE, taxe sur les salaires, acomptes IS, DAS2, TVVI, TIC, subventions, affectation du résultat, capital. S'y ajoutent un tableau de bord de révision et un guide de révision.
22. Contrôles : plus de 200 contrôles de cohérence de balance, paramétrables (« Contrôle de cohérence de balance »). Doublons de numéros de pièce (« Contrôle des pièces »). Comptes hors plan de référence (« Contrôle des comptes »). Contrôle de TVA (ORI).
23. Tiers : lettrage automatique par pièce, par solde à zéro, par somme de 2 à 9 lignes. Balances âgées, relances, règlements et prélèvements.
24. Banque : ACD Banque lit SEPA/CFONB, OFX, QIF, TXT, CSV, TSV et le WebService. Règles de ventilation automatique. Rapprochement.
25. Pilotage : CA quotidien, tableau de trésorerie, SIG et chiffres-clés sur une période au choix (« Outils de gestion »). Budgets saisis. Réciprocité entre dossiers. Cumul de balances.
26. Production : EDI TVA et TDFC, plaquette, IFU 2561, feuille de saisie Excel pour le client, tableau d'avancement des obligations.
27. Point d'attention : l'« Assistant IA comptable » (25.0.8.13) annonce des vérifications de cohérence, l'analyse des évolutions significatives et le découpage des factures. La différence de Mini-outils doit rester ailleurs : calcul local (rien n'est envoyé), piste de calcul vérifiable, et lecture d'un fichier venant de n'importe quel logiciel.

## 30. Les idées, par valeur pour un cabinet

### 31. Grand livre ACD au lieu du FEC (Lecteur de FEC)
- **Besoin** : analyser un dossier en cours d'année (situation, revue de mi-exercice) sans passer par la validation des écritures.
- **Preuve (citée)** : « Le fichier d'écritures comptables (FEC) - Format A47 », https://assistance.suiteexpert.fr/hc/fr/articles/21279705380242-Le-fichier-d-%C3%A9critures-comptables-FEC-Format-A47 : « Pour pouvoir être exportées dans le fichier FEC A47, les écritures doivent être au préalable validées sur la période demandée. »
- **Entrée** : « Export Grand livre ASCII » en .csv à point-virgule, sur N, N+1 ou les exercices antérieurs, avec ou sans les écritures lettrées (https://assistance.suiteexpert.fr/hc/fr/articles/21274039204626-Export-Grand-livre-ASCII). La doc ne donne pas l'ordre des colonnes : il faut un vrai fichier d'exemple.
- **Ce que fait l'outil** : reconnaît ce format et le convertit en interne au modèle FEC. Toute la chaîne existante suit : balance, grand livre, envois vers TVA de l'année, Combinaisons, Contrôle de cohérence, Analyse des achats.
- **Sortie** : les mêmes vues que pour un FEC, avec la mention « grand livre non validé ».
- **Prolonge** : lecteur-fec.html (fec-moteur.js).
- **Effort / modèle** : S. Gratuit.
- **Risque** : export partiel (un seul journal, une plage de comptes) pris pour le dossier complet. L'outil affiche les filtres qu'il détecte.

### 32. Tableau des délais de paiement (D441-6)
- **Besoin** : le rapport de gestion des sociétés auditées doit présenter les factures reçues et émises non réglées et échues à la clôture, par tranche de retard (1-30, 31-60, 61-90, 91 jours et plus). Ce tableau est attesté par le CAC et monté aujourd'hui sous Excel.
- **Preuve (déduite)** : 0 occurrence de « D441 » ou « délais de paiement » dans les 954 articles. La balance âgée d'ACD existe (« Balances âgées », https://assistance.suiteexpert.fr/hc/fr/articles/21139692386578-Balances-%C3%A2g%C3%A9es), mais pas au modèle de l'arrêté du 6 avril 2016. Limite d'entrée citée dans « Importation de fichier FEC » (https://assistance.suiteexpert.fr/hc/fr/articles/22157394780306-Importation-de-fichier-FEC) : « Il ne contient ni données analytiques, ni dates d'échéances ou modes de règlements ».
- **Ce que fait l'outil** : part des lignes 401/411 non lettrées à la clôture. L'échéance est calculée à partir de la date de pièce et d'un délai réglé par défaut et par tiers (60 jours, 45 jours fin de mois, conventionnel). En option, le tableau II : factures payées en retard sur l'exercice, retrouvées grâce à la date de lettrage.
- **Sortie** : les deux tableaux au modèle légal (nombre de factures, montant TTC, % des achats ou du CA), une piste de calcul sur chaque case et une note d'hypothèses pour le CAC.
- **Prolonge** : revue-tiers.html (qui lit déjà le lettrage et les à-nouveaux).
- **Effort / modèle** : M. PRO.
- **Risque** : l'échéance est supposée et non lue. L'outil le dit en toutes lettres dans la note.

### 33. Relevé bancaire PDF vers CSV
- **Besoin** : les clients envoient leurs relevés en PDF (banques en ligne, comptes secondaires sans flux). Le collaborateur les ressaisit ou les recopie dans Excel.
- **Preuve (déduite)** : « Modes de récupération des relevés » (https://assistance.suiteexpert.fr/hc/fr/articles/28453101134226-Modes-de-r%C3%A9cup%C3%A9ration-des-relev%C3%A9s) liste SEPA, OFX, QIF, « Fichiers textes (au format CSV, TXT et TSV) » et le WebService. Le PDF n'y figure pas.
- **Ce que fait l'outil** : lit le PDF avec pdf.js (déjà dans `vendor/pdfjs`), ou avec tesseract si c'est un scan. Il repère les colonnes date, libellé, débit, crédit. Il contrôle chaque page : solde de début + mouvements = solde de fin.
- **Sortie** : (a) un collage à 4 colonnes pour Import banque ; (b) un CSV stable, réglé une fois pour toutes dans le « Paramétrage des fichiers textes » d'ACD Banque.
- **Prolonge** : import-banque.html.
- **Effort / modèle** : M. Gratuit pour le PDF texte, PRO pour l'OCR.
- **Risque** : erreurs d'OCR. Le contrôle des soldes page par page bloque la copie tant qu'il y a un écart.

### 34. Tableau d'emprunt de la banque vers les écritures
- **Besoin** : prêts à taux variable, différés, échéanciers atypiques. Le tableau de la banque (PDF ou Excel) doit être ressaisi ligne à ligne.
- **Preuve (citée)** : « Emprunts » (ORI), https://assistance.suiteexpert.fr/hc/fr/articles/22880409067922-Emprunts : « si le mode de calcul, défini dans la grille de saisie de l'emprunt, est libre, il faut saisir le tableau d'amortissement ». Le simulateur, lui, « ne permet pas de remplir les informations sur la fiche de saisie de l'emprunt […] il faut saisir manuellement ».
- **Ce que fait l'outil** : lit le tableau (collage Excel ou PDF via pdf.js) et retient les échéances de l'exercice.
- **Sortie** : les écritures de l'exercice (capital en 164, intérêts en 6611, assurance en 616) et les ICNE à la clôture. Le capital restant dû à moins d'un an, d'un à cinq ans et au-delà, pour l'annexe. Un collage colonne par colonne pour le tableau libre de l'ORI.
- **Prolonge** : interets-courus.html.
- **Effort / modèle** : M. PRO.
- **Risque** : présentations très différentes d'une banque à l'autre. On commence par le collage Excel, le PDF vient ensuite.

### 35. Détective d'écart de rapprochement
- **Besoin** : le rapprochement affiche un écart de 1 234,50 € et le collaborateur le cherche à la main.
- **Preuve (contrainte citée, manque déduit)** : « Rapprochement de banque », https://assistance.suiteexpert.fr/hc/fr/articles/21154863316114-Rapprochement-de-banque : « il n'est pas possible de procéder à la validation tant que les corrections nécessaires n'ont pas été effectuées afin d'annuler l'écart constaté ». La doc ne décrit aucune aide pour trouver l'écart.
- **Ce que fait l'outil** : à partir du relevé (CSV) et du grand livre 512 collé, il classe les hypothèses : ligne égale à l'écart ; écart égal au double d'une ligne (sens inversé) ; écart divisible par 9 (deux chiffres permutés) ; doublon ; combinaison de lignes (moteur de Combinaisons).
- **Sortie** : liste d'hypothèses, chacune avec sa piste de calcul et la ligne à corriger.
- **Prolonge** : combinaisons.html et import-banque.html.
- **Effort / modèle** : S à M. Gratuit.
- **Risque** : faible (aucune écriture produite).

### 36. Diff de FEC (hors cadre : le « git diff » des développeurs)
- **Besoin** : savoir ce qui a changé entre deux remises d'un même exercice. Exemples : FEC envoyé à la banque ou au CAC puis FEC définitif ; FEC du logiciel du client avant et après reprise ; réimport partiel.
- **Preuve (contrainte citée, manque déduit)** : « Import format FEC (A47) », https://assistance.suiteexpert.fr/hc/fr/articles/21259580830738-Import-format-FEC-A47 : « le fait de conserver les écritures déjà présentes dans le dossier peut entraîner des risques de doublons d'écritures. » Aucune fonction de comparaison de deux FEC n'est documentée.
- **Ce que fait l'outil** : compare deux FEC, écriture par écriture (empreinte sur journal, date, pièce, comptes, montants).
- **Sortie** : écritures ajoutées, supprimées et modifiées (avant/après en vert et rouge) ; écart de balance par compte ; doublons probables en cas de fusion.
- **Prolonge** : lecteur-fec.html.
- **Effort / modèle** : M. PRO.
- **Risque** : la numérotation change d'un logiciel à l'autre. On compare sur le contenu, pas sur EcritureNum.

### 37. Contrôle avant import d'un FEC dans ACD
- **Besoin** : reprise d'un dossier venant de Pennylane, Tiime ou autre. L'import bute sur des comptes refusés et des auxiliaires qui se télescopent.
- **Preuve (citée)** : « Création et suppression d'un compte », https://assistance.suiteexpert.fr/hc/fr/articles/25779934374930-Cr%C3%A9ation-et-suppression-d-un-compte : « Il n'est pas possible de créer un compte s'il n'est pas présent dans le plan de référence du dossier. Un message bloquant empêche sa création ». Le contrôle d'ACD intervient seulement après coup : « Contrôle des comptes », https://assistance.suiteexpert.fr/hc/fr/articles/21251194681618-Contr%C3%B4le-des-comptes (« très utile lors de l'import d'un dossier issu d'un autre logiciel »). L'interface générique demande de déclarer à la main les « caractères indésirables comme par exemple des guillemets ».
- **Ce que fait l'outil** : à partir du FEC d'origine, du plan de référence choisi (pcg-donnees.js) et des options d'ACD (suppression du radical, préfixe C/F), il liste ce qui posera problème.
- **Sortie** : comptes hors plan avec le compte de remplacement proposé ; auxiliaires qui deviennent identiques une fois raccourcis ; caractères gênants ; codes journaux trop longs ; FEC « provisoire » sans numéro d'écriture.
- **Prolonge** : lecteur-fec.html et pcg.html.
- **Effort / modèle** : S à M. Gratuit.
- **Risque** : la longueur des comptes et les règles de raccourcissement d'ACD sont à confirmer sur un vrai dossier.

### 38. Mois manquants : carte de chaleur des charges récurrentes (hors cadre)
- **Besoin** : à la clôture, repérer le loyer de mars absent, le téléphone d'août absent, un mois de salaire ou d'URSSAF oublié. Ce sont autant de FNP à passer ou de pièces à réclamer.
- **Preuve (déduite)** : l'ORI « Charges périodiques » (https://assistance.suiteexpert.fr/hc/fr/articles/25454775246738-Charges-p%C3%A9riodiques) permet de « saisir et de gérer les charges dites périodiques ». C'est un module de saisie, pas de détection des trous.
- **Entrée** : « Exportation de balance ASCII », onglet Mensuelle (https://assistance.suiteexpert.fr/hc/fr/articles/21271880408978-Exportation-de-balance-ASCII) : « exporter plusieurs balances mensuelles en même temps, avec un détail des soldes mois par mois ». Ou bien le FEC.
- **Ce que fait l'outil** : une grille comptes (ou fournisseurs) × 12 mois, couleur selon le montant. Un compte « récurrent » qui a un mois vide est signalé.
- **Sortie** : la grille, avec sur chaque trou un bouton « Calculer la FNP » qui ouvre fnp.html prérempli.
- **Prolonge** : controle-coherence.html et fnp.html.
- **Effort / modèle** : S à M. Gratuit.
- **Risque** : faux positifs (factures trimestrielles). Il faut pouvoir régler la périodicité par compte.

### 39. Échéancier libre du portefeuille
- **Besoin** : suivre les obligations qu'ACD ne propose pas, dossier par dossier : approbation des comptes dans les six mois, dépôt au greffe, révision des taux d'ICC, options CFE, préparation à la facturation électronique, rendez-vous de conseil.
- **Preuve (citée)** : « Tableau d'avancement », https://assistance.suiteexpert.fr/hc/fr/articles/21137893103122-Tableau-d-avancement : « Les obligations présentées dans le tableau d'avancement sont déterminées par ACD ; il n'est pas possible de les modifier ni d'en ajouter. »
- **Ce que fait l'outil** : modèles d'obligations calculés depuis la date de clôture de chaque dossier enregistré, et décalés au premier jour ouvré (règle déjà présente dans Recommandations).
- **Sortie** : un tableau du portefeuille, un export .ics et un export CSV.
- **Prolonge** : dossiers.html et le rappel .ics de recommandations.html.
- **Effort / modèle** : S à M. PRO.
- **Risque** : faible. Les données restent dans le navigateur.

### 40. Coefficient de déduction TVA et régularisation annuelle
- **Besoin** : assujettis partiels (holdings animatrices, activités exonérées). Coefficient définitif à calculer, régularisation sur la déclaration d'avril ou la CA12, suivi des immobilisations.
- **Preuve (déduite)** : « Paramètres comptables du dossier », https://assistance.suiteexpert.fr/hc/fr/articles/21042985865490-Param%C3%A8tres-comptables-du-dossier : « Le champ Coefficient de déduction n'est à renseigner que dans le cas d'une situation de type 4 - Recette soumises partiellement à la TVA. » C'est un champ à saisir, sans calcul derrière.
- **Ce que fait l'outil** : à partir de la balance (70x, produits exonérés ou hors champ), de la TVA déduite au coefficient provisoire (via TVA de l'année) et de la liste des immobilisations, il calcule les coefficients d'assujettissement, de taxation et d'admission.
- **Sortie** : coefficient définitif, montant à reverser ou à déduire, écriture, et alerte de régularisation sur les immobilisations si l'écart dépasse 10 points. Piste de calcul complète.
- **Prolonge** : tva-annee.html et recap-ca3.html.
- **Effort / modèle** : M. PRO.
- **Risque** : réglementaire (règles d'arrondi, durées de régularisation). À vérifier au BOFiP avant publication.

### 41. Atterrissage de l'exercice (hors cadre : changer de moment)
- **Besoin** : en novembre, estimer le résultat et l'IS de l'année pour arbitrer salaire, dividendes ou investissements avant la clôture.
- **Preuve (déduite)** : ACD propose des budgets saisis à la main (« saisir le budget global à répartir », Édition des budgets) et des SIG arrêtés à une date (« Outils de gestion »). Rien ne projette la fin d'année à partir de la saisonnalité.
- **Entrée** : balance mensuelle ASCII de N à date et de N-1.
- **Ce que fait l'outil** : complète les mois restants selon le profil de N-1 (ou au prorata), corrigé de quelques hypothèses saisies.
- **Sortie** : résultat projeté avec une fourchette, IS estimé, et envoi vers Rémunération du dirigeant.
- **Prolonge** : remuneration-dirigeant.html.
- **Effort / modèle** : M. PRO.
- **Risque** : c'est une estimation. Le libellé doit le dire, et chaque projection a sa piste de calcul.

### 42. Tableau des flux de trésorerie (ANC 2022-06)
- **Besoin** : le règlement ANC 2022-06 préconise un tableau des flux de trésorerie en annexe (facultatif d'après les sources web consultées, statut exact à vérifier dans le PCG). Il sert aussi au banquier.
- **Preuve (déduite)** : 0 occurrence de « flux de trésorerie » dans tout le corpus, qui compte pourtant 8 fiches « Modernisation des états financiers ANC 2022-06 ».
- **Ce que fait l'outil** : méthode indirecte à partir des balances N et N-1, avec quelques questions pour ce que la balance ne montre pas (cessions, augmentation de capital par compensation).
- **Sortie** : le tableau, une piste par ligne et une annexe imprimable.
- **Prolonge** : controle-coherence.html (qui lit déjà une balance sur deux exercices).
- **Effort / modèle** : M à L. PRO.
- **Risque** : erreurs de classement des flux. Contrôle bloquant : variation de trésorerie calculée = variation des comptes 5.

### 43. Découpeur de PDF de factures (hors cadre : l'utilisateur est le client)
- **Besoin** : le client scanne vingt factures dans un seul PDF.
- **Preuve (citée)** : « FAQ - TS Facture », https://assistance.suiteexpert.fr/hc/fr/articles/37468632844178-FAQ-TS-Facture : « Non, l'interface ne permet pas de découper un fichier PDF global contenant plusieurs pièces. » ACD Fact sait découper dans son visualiseur (note de version 25.0.8.13), mais côté cabinet, après dépôt.
- **Ce que fait l'outil** : vignettes des pages, coupe proposée là où pdf.js lit « Facture n° » ou une page blanche, nom de fichier proposé (date, fournisseur, montant).
- **Sortie** : un fichier par facture, dans un zip.
- **Prolonge** : rien ; page à lien public pour les clients.
- **Effort / modèle** : M (il faut une petite brique d'écriture PDF par copie de pages). Gratuit.
- **Risque** : faible. Le PDF ne quitte pas le poste.

### 44. OD de paie depuis un journal de paie tiers
- **Besoin** : paie faite chez le client ou dans un autre logiciel. Le journal de paie est ressaisi en OD chaque mois.
- **Preuve (déduite)** : aucune mention de reprise de paie depuis un autre logiciel. Seule l'interface générique existe, à régler une fois par format (position et longueur des champs).
- **Ce que fait l'outil** : lit un journal de paie (collage Excel ou CSV), avec une correspondance rubrique → compte enregistrée par dossier.
- **Sortie** : OD de paie (641, 645, 421, 431, 437, 4421…), contrôle « net à payer = virements », écritures prêtes à coller.
- **Prolonge** : le format d'écritures commun (pile ACD/Sage).
- **Effort / modèle** : M. PRO.
- **Risque** : formats très divers. On commence par les deux ou trois logiciels de paie les plus courants chez les clients.

### 45. Pré-diagnostic facturation électronique et e-reporting
- **Besoin** : dire à chaque client ce qui change pour lui : quelle part de ses ventes passe en facture électronique, quelle part relève de l'e-reporting (B2C, international), et les paiements à déclarer pour les prestations de services.
- **Preuve (déduite)** : 0 occurrence de « e-reporting » dans le corpus, alors que la facturation électronique y a sa section (4 articles côté compta).
- **Entrée** : FEC (journal des ventes, comptes 411 et 706/707, comptes de TVA).
- **Sortie** : trois parts chiffrées, une checklist, et un message au client à copier (dans le style de Recommandations).
- **Prolonge** : recommandations.html et lecteur-fec.html.
- **Effort / modèle** : S à M. Gratuit.
- **Risque** : calendrier réglementaire mouvant. Les dates doivent être tenues dans un seul fichier de données.

### 46. Triage du portefeuille (hors cadre : les urgences)
- **Besoin** : l'associé veut savoir lundi quels dossiers regarder d'abord.
- **Preuve (déduite)** : le tableau de bord de révision d'ACD est propre à un dossier ; le tableau d'avancement suit des obligations, pas des signaux comptables.
- **Entrée** : plusieurs FEC ou balances déposés d'un coup.
- **Sortie** : une ligne par dossier, colorée (rouge, orange, vert), selon : date de la dernière écriture de banque, solde du 471, caisse créditrice, écart entre TVA collectée et CA, fournisseurs débiteurs. Un clic ouvre le dossier dans les outils.
- **Prolonge** : lecteur-fec.html et controle-coherence.html.
- **Effort / modèle** : M. PRO.
- **Risque** : mémoire du navigateur sur de gros fichiers. Lecture en flux et calcul des seuls indicateurs.

### 47. « Mode contrôleur fiscal » sur le FEC (hors cadre : changer d'utilisateur)
- **Besoin** : avant une vérification, voir le FEC comme le verra le vérificateur.
- **Preuve (déduite)** : ACD fournit une attestation de conformité de son FEC (« A47 - Conformité du FEC », https://assistance.suiteexpert.fr/hc/fr/articles/24135854359954-A47-Conformit%C3%A9-du-FEC), pas une analyse du contenu.
- **Ce que fait l'outil** : rassemble sur une page ce qui est aujourd'hui dispersé (Lecteur de FEC, Benford dans Analyse des achats, Dates de week-end). Il ajoute : date de validation antérieure à la date d'écriture, numérotation interrompue par journal, caisse créditrice jour par jour, montants ronds, écritures passées après la clôture.
- **Sortie** : un rapport en trois niveaux de gravité, en PDF.
- **Prolonge** : lecteur-fec.html, analyse-achats.html, dates-week-end.html.
- **Effort / modèle** : M. PRO.
- **Risque** : le rapport ne doit pas passer pour l'avis de l'administration. Prévoir une mention claire.

## 90. Top 5 et conclusion

91. **31, Grand livre ACD dans le Lecteur de FEC** (S) : c'est le socle. Une fois ce format lu, 32, 35, 38 et 46 fonctionnent en cours d'année sans validation.
92. **33, Relevé PDF vers CSV** (M) : douleur de tous les jours, briques déjà présentes (pdf.js, tesseract), manque net dans ACD Banque.
93. **32, Délais de paiement D441-6** (M, PRO) : obligation légale absente du corpus ACD, et une suite naturelle de la Revue des tiers.
94. **38, Mois manquants vers FNP** (S à M) : petit effort, gain à chaque clôture, et un vrai flux entre deux outils existants.
95. **34, Tableau d'emprunt vers écritures** (M, PRO) : ressaisie manuelle écrite noir sur blanc dans la doc d'ACD.
96. **Prochaine action** : demander à Simon un « Export Grand livre ASCII » .csv et une « balance ASCII mensuelle » à point-virgule, venant d'un dossier fictif (MIRABELLE ENTREPRISE). La doc ACD donne les colonnes de la balance mais pas celles du grand livre. Avec ces deux fichiers, l'idée 31 se fait en une session, et 38 suit aussitôt.

Sources web (situer 32 et 42) :
- DGCCRF, délais de paiement : https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/delais-de-paiement-les-regles-connaitre
- CMS, délais de paiement dans le rapport de gestion : https://cms.law/en/fra/legal-updates/precision-des-informations-relatives-aux-delais-de-paiement-dans-le-rapport-de-gestion
- Lefebvre Dalloz, tableau des flux de trésorerie : https://formation.lefebvre-dalloz.fr/actualite/pourquoi-le-tableau-des-flux-de-tresorerie-devient-incontournable-dans-les-comptes-sociaux
- ANC, recueil des normes janvier 2025 : https://www.anc.gouv.fr/files/anc/files/1_Normes_fran%C3%A7aises/Reglements/Recueils/PCG_Janvier2025/Recueil-NF-Janvier-2025.pdf
