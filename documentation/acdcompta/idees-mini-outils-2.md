# Idées de mini-outils, deuxième série : paie, cabinet, portail client

Deuxième passage dans la copie de l'aide ACD (954 articles), le 12/12/2026. La numérotation part de 51 pour ne pas croiser la première liste (31 à 47, dans `idees-mini-outils.md`).

15 idées : 11 citées (preuve textuelle dans le corpus), 4 déduites. 5 idées « hors cadre ».

## 10. Méthode

11. **Ce qui a été lu** :
    - Côté ACD : `INDEX.md` ; les signaux (« il n'est pas possible », « ne permet pas », « manuellement », « à venir », « ultérieurement », « non géré ») dans `acd-paie`, `acd-grc-ged-gi`, `i-suite-expert` et `autres` ; les ORI du cycle H Personnel et quelques ORI d'inventaire laissés de côté la première fois ; les fiches de synthèse compta (TVA, liasses, interfaces) ; les Lisez-moi récents (compta 25.1.11 à 25.1.13, paie 2025-2026, GRC 25.0.x).
    - Côté site : la liste d'`index.html`, le menu de `commun.js`, `versions.html`, et les en-têtes de `revue-tiers.html`, `tva-annee.html` et `tableur.js` (qui lit le .xlsx mais n'en écrit pas).
12. **Comptages de mots-clés** sur les 954 articles : 0 occurrence pour « rupture conventionnelle », « indemnité de licenciement », « coût employeur » et « rentabilité ». « 2067 » n'apparaît que dans l'ORI « Personnes les mieux rémunérées ».
13. **Trois recherches web** pour situer les idées :
    - lecteurs de DSN : rien de grand public, hors les services MSA, DSN-Val et le tableau de bord net-entreprises ;
    - Z de caisse : connecteurs de caisse chez Pennylane ;
    - simulateurs de rupture : nombreux, gratuits et officiels.
14. Une idée est **citée** quand une phrase d'ACD montre le manque. Elle est **déduite** quand le manque vient d'une absence ou d'un raisonnement. Les citations sont copiées du corpus. Quand un mot ou du gras est retiré, c'est signalé par […] ou en clair.

## 20. Ce qui change par rapport à la première liste

21. La première liste portait sur la compta pure : FEC, banque, TVA, révision. Celle-ci explore trois zones presque vides sur Mini-outils :
    - **la paie vue par le comptable** : aucun outil de paie sur le site aujourd'hui ;
    - **la gestion interne du cabinet** : temps, facturation, lettres de mission, plan de charge ;
    - **les pièces du client** : tickets Z, tableau des immobilisations, PDF à classer.
22. **Constat transversal (cité)** : les ORI du cycle H (provision CP, rémunérations à payer, rapprochement DSN, charges sociales, 2067) sont fluides seulement si la paie est faite dans ACD PAIE, sur le même code dossier. Sinon, tout se saisit à la main. C'est le cas de tous les dossiers dont la paie est faite ailleurs (client, autre cabinet, autre logiciel).

## 50. Les idées, par valeur pour un cabinet

### Paie vue du cabinet

#### 51. Lecteur de DSN : le « FEC de la paie » (hors cadre : changer de fichier source)
- **Besoin** : à la clôture d'un dossier dont la paie est faite hors d'ACD PAIE, le collaborateur ressaisit à la main dans les ORI le total de la DSN, les bordereaux de charges, la liste des salariés et leurs droits à congés.
- **Preuve (citée)** :
  - « Rapprochement DSN », https://assistance.suiteexpert.fr/hc/fr/articles/22775394258066-Rapprochement-DSN : « Total DADS : Ce champ doit être saisi pour que le rapprochement avec la comptabilité soit possible. » (gras retiré)
  - « Provision Congés Payés », https://assistance.suiteexpert.fr/hc/fr/articles/22843483112850-Provision-Cong%C3%A9s-Pay%C3%A9s : « ce bouton est disponible uniquement si vous possédez le logiciel de paie et que vous utilisez un seul et même dossier pour la tenue de votre comptabilité et la gestion de vos paies. »
  - « Contrôle des charges sociales », https://assistance.suiteexpert.fr/hc/fr/articles/22773784138130-Contr%C3%B4le-des-charges-sociales : « À l'aide du bordereau récapitulatif des charges, renseigner les lignes du bordereau à prendre en compte ».
- **Ce que fait l'outil** :
  - Il lit les 12 fichiers DSN mensuels de l'exercice, au format texte de la norme NEODeS (une rubrique par ligne, `S21.G00.xx.yyy,'valeur'`).
  - Il agrège trois blocs : les rémunérations (bloc 51), les cotisations agrégées par CTP (bloc 23) et les versements aux organismes (bloc 20).
  - Il reprend aussi, par salarié, le net fiscal et le prélèvement à la source (bloc 50), ainsi que l'individu et le contrat (blocs 30 et 40).
  - Il traite le décalage de paie (mois de rattachement) et les DSN « annule et remplace ».
- **Entrée** : les fichiers .dsn. ACD PAIE les enregistre avec « Enregistrer Fichier DSN sous » (« Gestion des DSN », https://assistance.suiteexpert.fr/hc/fr/articles/21961864736274-Gestion-des-DSN). Tout logiciel de paie produit le même format. Facultatif : la balance ou le FEC, pour le rapprochement.
- **Sortie** :
  - le rapprochement 641 / brut DSN, et 645 / cotisations patronales par organisme, chacun avec sa piste de calcul ;
  - le tableau des cotisations par CTP, à recopier dans l'ORI ;
  - les 5 ou 10 personnes les mieux rémunérées (2067) ;
  - la liste des salariés avec brut annuel, pour l'ORI CP et les rémunérations à payer ;
  - l'effectif mois par mois, qui sert l'idée 56.
- **Prolonge** : lecteur-fec.html (rapprochement) et la pile d'écritures (écart à régulariser).
- **Effort / modèle** : L, mais par paliers : d'abord brut et cotisations, ensuite le reste. PRO.
- **Risque** : la norme évolue chaque année. Le cahier technique 2026.1 doit être la référence, et les rubriques lues doivent tenir dans un seul fichier de données. Les données sont nominatives, donc la lecture reste locale et le message doit le rappeler.
- **Pourquoi hors cadre** : les éditeurs rapprochent la paie avec leur propre logiciel de paie. Ici, le pivot est le fichier légal, commun à tous, comme le FEC l'est pour la compta.

#### 56. Effectif moyen annuel et franchissement des seuils
- **Besoin** : déterminer l'effectif moyen (taux FNAL, versement mobilité, participation, PEEC) et appliquer la règle des 5 années consécutives. ACD demande de saisir ces effectifs.
- **Preuve (citée)** :
  - « Le niveau Entreprise » (ACD PAIE), https://assistance.suiteexpert.fr/hc/fr/articles/25130504390802-Le-niveau-Entreprise : « Dans le cas d'une entreprise comportant plus de 11 salariés , il est nécessaire de renseigner l'effectif des 5 dernières années. »
  - Mise à jour annuelle 2025 : « L'effectif de l'entreprise n'est désormais plus repris en DSN ».
- **Entrée** : le registre du personnel en CSV. « Éditions », https://assistance.suiteexpert.fr/hc/fr/articles/22493031405842-%C3%89ditions : « Pour le Registre du personnel , seul l'export au format CSV est possible. » À défaut, les blocs 30 et 40 de l'idée 51.
- **Ce que fait l'outil** :
  - Il calcule l'effectif moyen mensuel, au prorata du temps de présence et du temps partiel.
  - Il exclut les catégories non décomptées (apprentis, CDD de remplacement…), selon une liste tenue dans un seul fichier.
  - Il fait la moyenne annuelle.
  - Il applique la règle des 5 ans sur l'historique saisi ou importé.
- **Sortie** : un tableau sur 12 mois, une frise des seuils (11, 20, 50, 250) sur 5 ans et la date d'effet de chaque seuil, avec la piste de chaque moyenne. Le résultat se copie dans la fiche Entreprise d'ACD PAIE.
- **Prolonge** : rien. C'est le premier outil social du site.
- **Effort / modèle** : S à M. Gratuit.
- **Risque** : les règles de décompte ont des exceptions. Il faut les vérifier sur le Code de la sécurité sociale et le BOSS, et afficher la règle appliquée sur chaque ligne exclue.

#### 62. Coût d'une sortie de salarié, avec écritures
- **Besoin** : le client demande « combien me coûte de me séparer de X ? ». Le collaborateur compare rupture conventionnelle et licenciement : indemnité, préavis, indemnité compensatrice de congés payés (ICCP), contribution patronale. Il prévoit ensuite la charge à la clôture.
- **Preuve (citée)** : « Scénario fin de contrat », https://assistance.suiteexpert.fr/hc/fr/articles/22128512353810-Sc%C3%A9nario-fin-de-contrat : « Renseigner dans cette étape le montant de l'indemnité relatif à la fin de contrat. » Le montant est saisi, pas calculé. « Rupture conventionnelle » : 0 occurrence dans le corpus.
- **Ce que fait l'outil** :
  - Il calcule l'indemnité légale à partir de l'ancienneté et du salaire de référence (le plus favorable entre 12 et 3 mois), puis le préavis et l'ICCP.
  - Il calcule la contribution patronale sur la rupture conventionnelle et le régime social de la part exonérée.
  - Il compare deux ou trois scénarios côte à côte, et prévoit une case « minimum conventionnel » à saisir.
- **Sortie** : un tableau comparatif avec la piste de chaque montant, un message au client à copier et l'écriture de charge à payer si la rupture est engagée avant la clôture (pile d'écritures).
- **Prolonge** : recommandations.html (carte « départ »), et la pile.
- **Effort / modèle** : M. Gratuit.
- **Risque** : il existe déjà beaucoup de simulateurs gratuits, dont ceux de code.travail.gouv.fr et de service-public. La différence doit tenir à trois choses : le comparatif du coût employeur, l'écriture et la piste de calcul. Le taux de la contribution patronale ne fait pas consensus dans les sources web consultées (30 % ou 40 % depuis la LFSS 2026). Il faut le vérifier sur l'Urssaf ou Légifrance avant publication.

### Cabinet : temps, facturation, charge

#### 53. Compteur de volumes pour la facturation au réel
- **Besoin** : facturer « à l'écriture » ou « au bulletin » les dossiers tenus hors d'ACD (Pennylane, Tiime, logiciel du client). Aujourd'hui, on compte à la main.
- **Preuve (citée)** : « Import des bulletins et écritures », https://assistance.suiteexpert.fr/hc/fr/articles/20658983006610-Import-des-bulletins-et-%C3%A9critures : « Le module d'import permet d'importer un nombre de bulletins et/ou un nombre d'écritures provenant d'un logiciel autre que Dia Client. » Format exigé : « Le fichier doit comporter les quatre éléments suivants, séparés par des points virgules » (code dossier, début, fin, nombre).
- **Ce que fait l'outil** : on dépose plusieurs FEC d'un coup. Pour chacun, l'outil compte les écritures (EcritureNum distincts) et les lignes, sans les à-nouveaux. Le code dossier vient de « Mes dossiers » ou se saisit une fois.
- **Sortie** :
  - le fichier .txt prêt à importer (`MIRABELLE;01/01/2026;31/12/2026;1842;`) ;
  - un tableau N / N-1 par dossier, avec la variation en %. Il prévient l'« Erreur n°1 » d'ACD (« Nombre de lignes importées inférieur au nombre de lignes existantes ») en signalant les baisses ;
  - une suggestion de révision des honoraires pour les dossiers dont le volume a augmenté de plus de X %.
- **Prolonge** : lecteur-fec.html et dossiers.html.
- **Effort / modèle** : S. Gratuit.
- **Risque** : faible. Un FEC partiel fausse le compte, donc la période lue est affichée.

#### 60. Agenda vers temps : fichier Import_Temps (hors cadre : le « git log » des développeurs)
- **Besoin** : les collaborateurs ne saisissent pas leurs temps, ou les saisissent en fin de mois de mémoire. Leur agenda Outlook contient pourtant déjà la journée.
- **Preuve (citée)** : « Générer un fichier des temps importable dans la base de gestion », https://assistance.suiteexpert.fr/hc/fr/articles/39454122994706-G%C3%A9n%C3%A9rer-un-fichier-des-temps-importable-dans-la-base-de-gestion. Le format est publié : « `ADRESSE.ADR_CODE`, `COL_CODE`, `TEMPS_DATE`, `PREST_CODE` et `TEMPS_DUREE` doivent être renseignées sur chaque ligne », la durée « En centièmes ». L'article vise les éditeurs : « Cette partie s'adresse aux éditeurs qui souhaitent générer, pour un cabinet comptable, un fichier des temps ».
- **Ce que fait l'outil** :
  - Il lit l'export .ics de l'agenda, sur une semaine ou un mois.
  - Il reconnaît le dossier dans le titre (« [MIRABELLE] révision TVA ») et la prestation par mot-clé, selon une table de correspondance gardée sur le poste.
  - Il convertit les durées en centièmes.
  - Il signale les trous (journée à 5 h) et les événements sans dossier.
- **Sortie** : Import_Temps.xlsx, et un récapitulatif par dossier à valider avant export.
- **Prolonge** : le rappel .ics de recommandations.html (le site sait déjà écrire de l'ics) et `tableur.js` (qui lit le .xlsx mais n'en écrit pas encore).
- **Effort / modèle** : M. Il faut un petit écrivain .xlsx (archive zip non compressée). PRO.
- **Risque** : les codes doivent exister dans la base de gestion. Le menu d'import côté cabinet reste à confirmer sur un vrai poste ; c'est probablement « Import générique ».
- **Pourquoi hors cadre** : on ne demande pas de saisir les temps, on les retrouve dans une trace qui existe déjà.

#### 59. Lettre de mission contre réalité du FEC (hors cadre : le « diff » contrat / réel)
- **Besoin** : le cabinet fait des travaux non prévus dans la lettre de mission (paie arrivée en cours d'année, TVA passée au réel mensuel, immobilisations nombreuses, SCI ajoutée) et ne les facture pas.
- **Preuve (déduite)** : « Module Missions », https://assistance.suiteexpert.fr/hc/fr/articles/18716262009106-Module-Missions : « La mise en place des missions permet de connaître les travaux à effectuer et d'imprimer la lettre de mission. » Aucun article ne confronte la mission aux données comptables observées. « Rentabilité » : 0 occurrence.
- **Ce que fait l'outil** : on coche les missions prévues (tenue, révision, TVA trimestrielle, paie, juridique). L'outil lit le FEC et détecte ce qui a réellement eu lieu :
  - présence de 641 et 421 (paie) ;
  - nombre de déclarations de TVA, déduit des 44551 ;
  - mouvements de 2x ;
  - variations de capital (101) ;
  - comptes courants d'associés multiples ;
  - volume d'écritures.
- **Sortie** : un tableau à trois colonnes (prévu, constaté, écart), avec pour chaque écart une phrase prête pour l'avenant à la lettre de mission.
- **Prolonge** : lecteur-fec.html et l'idée 53.
- **Effort / modèle** : M. PRO.
- **Risque** : faux positifs (paie faite par un autre cabinet). Chaque écart doit pouvoir être marqué « hors mission, normal ».

#### 61. Plan de charge de la saison fiscale (hors cadre : la gestion de capacité en logistique)
- **Besoin** : en mars, l'associé veut voir quelles semaines et quels collaborateurs vont saturer.
- **Preuve (déduite, entrée citée)** : « Tableau d'avancement », https://assistance.suiteexpert.fr/hc/fr/articles/20346261792658-Tableau-d-avancement. Le tableau suit l'état des obligations (vert, rouge, gris) et propose « Exporter le tableau dans un fichier Excel. » Il ne traduit pas les obligations en heures de travail.
- **Ce que fait l'outil** : il lit l'export Excel du tableau d'avancement. Il affecte à chaque type d'obligation une durée type, réglable (liasse IS 6 h, CA12 1 h…), et à chaque dossier son collaborateur.
- **Sortie** : une carte de chaleur collaborateurs × semaines, et les semaines au-dessus de la capacité. Un glisser d'un dossier d'une ligne à l'autre simule une réaffectation.
- **Prolonge** : dossiers.html. Complète l'idée 39 (échéancier libre), sans la recouvrir : 39 dit *quoi* et *quand*, 61 dit *qui* et *combien d'heures*.
- **Effort / modèle** : M. PRO.
- **Risque** : les colonnes exactes de l'export Excel ne sont pas documentées. Il faut un fichier réel.

### Client et pièces

#### 52. Tickets Z vers écritures, avec contrôle de continuité (hors cadre : la « boîte noire » des avions)
- **Besoin** : commerçants et restaurateurs remettent leurs Z en PDF, en photo ou sur papier. Le collaborateur ressaisit les ventes par taux de TVA et par mode d'encaissement.
- **Preuve (citée)** :
  - « FAQ - TS Facture », https://assistance.suiteexpert.fr/hc/fr/articles/37468632844178-FAQ-TS-Facture : « l'utilisateur renseigne manuellement le mois , l'année , ainsi que les montants du ticket dans les champs dédiés par taux de TVA et par mode d'encaissement » (gras retiré).
  - Connecteur caisse, « Récupération des écritures des logiciels de caisse et de gestion hôtelière avec CHIFT », https://assistance.suiteexpert.fr/hc/fr/articles/39677341244434 : « Le connecteur CHIFT est en phase de pitotage et sera donc disponible ultérieurement. » (gras retiré)
- **Ce que fait l'outil** : il lit les Z (pdf.js, ou tesseract pour les photos) ou un collage d'un mois de Z. Il contrôle chaque ticket :
  - HT + TVA = TTC, par taux ;
  - total des ventes = total des encaissements ;
  - numéros de Z sans trou ;
  - grand total perpétuel qui se suit d'un Z au suivant.
- **Sortie** : écritures de recettes par jour ou par mois (53, 5112 titres-restaurant, 5115 cartes bancaires, 70x, 4457x) dans la pile d'écritures, et une liste des anomalies (Z manquant, rupture du grand total).
- **Prolonge** : la pile d'écritures, et dates-week-end.html (jours d'ouverture).
- **Effort / modèle** : M. Gratuit pour le PDF texte et le collage, PRO pour l'OCR.
- **Risque** : formats de Z très variés. On commence par le collage, puis deux ou trois caisses courantes.
- **Pourquoi hors cadre** : le contrôle de continuité (numéros, grand total) est celui d'un enregistreur de vol. Il repère un Z manquant avant le contrôleur. Pennylane passe par des connecteurs de caisse : ici, il ne faut ni connecteur ni compte chez le client.

#### 57. Reprise du tableau des immobilisations d'un autre logiciel
- **Besoin** : à la reprise d'un dossier, le tableau des immobilisations arrive en PDF ou en Excel d'un autre logiciel. Dans ACD, il faut paramétrer colonne par colonne et contrôler à la main que le cumul des amortissements colle à la balance.
- **Preuve (citée)** : « Importation Immobilisations paramétrables », https://assistance.suiteexpert.fr/hc/fr/articles/21342511654674-Importation-Immobilisations-param%C3%A9trables : « Elle se compose d'une grille de paramétrage dans laquelle la Position de chaque Information demandée doit être indiquée. » (gras retiré) Et : « la reprise des immobilisations ne peut s'effectuer et un tableau récapitulatif des immobilisations non remontées à imprimer apparaît » quand le code manque.
- **Ce que fait l'outil** : il lit le tableau (collage, .xlsx, ou PDF avec pdf.js) et reconnaît les colonnes (date, compte, valeur d'origine, durée, mode, cumul). Il normalise les durées en mois et les modes en L, D ou N. Il génère des codes uniques.
- **Contrôles bloquants** :
  - somme des valeurs d'origine par compte 2x = balance ;
  - cumul des amortissements par compte 28x = balance ;
  - écart signalé ligne par ligne.
- **Sortie** : un CSV à point-virgule d'ordre fixe, toujours le même, et le paramétrage d'ACD à régler une fois. On pourrait aussi proposer le fichier `.int` d'interface, si son format se confirme.
- **Prolonge** : decomposition-immeuble.html (composants) et controle-coherence.html (balance).
- **Effort / modèle** : M. PRO.
- **Risque** : le format `.int` n'est pas documenté dans le corpus. Livrer d'abord le CSV, avec la grille de positions à recopier.

#### 64. Renommer et fusionner les pièces au masque de la GED (prolonge l'idée 43)
- **Besoin** : avant le dépôt en GED, les pièces doivent être nommées selon le plan de classement (date, tiers, nature). Certaines doivent être fusionnées, par exemple une facture et son bon de livraison.
- **Preuve (citée)** : « ACD COMPTA 25.0.8.13 », https://assistance.suiteexpert.fr/hc/fr/articles/33640635423506-ACD-COMPTA-25-0-8-13 : « Les fonctionnalités de fusion , renommage et classement GED seront disponibles dans une prochaine version. » (gras retiré) Et « Plan de classement GED » (ACD PAIE), https://assistance.suiteexpert.fr/hc/fr/articles/21892750347282-Plan-de-classement-GED : « Il n'est pas possible de le personnaliser dossier par dossier. »
- **Ce que fait l'outil** : on dépose des PDF par lot. pdf.js lit la première page (date, fournisseur, n° de facture, montant). L'outil propose un nom selon un masque choisi (`{AAAA-MM-JJ}_{TIERS}_{N°}_{TTC}`), enregistrable par dossier. On peut fusionner par glisser-déposer.
- **Sortie** : un zip des fichiers renommés ou fusionnés, et une liste CSV (nom, date, montant) qui peut servir au pointage.
- **Prolonge** : la brique d'écriture PDF prévue pour l'idée 43 : un seul chantier pour les deux.
- **Effort / modèle** : S à M une fois l'idée 43 faite. Gratuit.
- **Risque** : ACD a annoncé la fonction. L'intérêt durable tient au masque par dossier et à l'usage hors ACD.

#### 65. Questionnaire client sur le compte d'attente (prolonge la Revue des tiers)
- **Besoin** : les lignes de banque non affectées en 471 attendent une réponse du client. i-Banque oblige le client à se connecter au portail pour répondre.
- **Preuve (déduite)** : « Présentation d'i-Banque », https://assistance.suiteexpert.fr/hc/fr/articles/21398181096082-Pr%C3%A9sentation-d-i-Banque : « i-Banque est le module de saisie des relevés bancaires à l'usage des clients du Cabinet. » (gras retiré) Il faut que le module soit activé et que le client ait un accès. Côté site, revue-tiers-moteur.js ne traite pas le 471 (0 occurrence). questions-clients.html n'a que des questions types.
- **Ce que fait l'outil** : il prend le grand livre du 471, ou du 512 non lettré, et regroupe les lignes par libellé proche. Il pose pour chaque groupe une question type tirée de questions-clients.html.
- **Sortie** : le même PDF à remplir que la Revue des tiers (cases : facture jointe, privé, emprunt…).
- **Prolonge** : revue-tiers.html et questions-clients.html.
- **Effort / modèle** : S. Gratuit.
- **Risque** : faible.

### Compta : inventaire et fiscalité

#### 54. Provision des créances douteuses proposée
- **Besoin** : à la clôture, fixer pour chaque client douteux un taux de provision justifiable. Aujourd'hui, c'est une estimation tapée ligne par ligne.
- **Preuve (citée)** : « Créances douteuses », https://assistance.suiteexpert.fr/hc/fr/articles/26188965226770-Cr%C3%A9ances-douteuses : « Ces colonnes doivent être renseignées à l'estimation du comptable. Saisir manuellement le taux de provision en N-1 si la créance était déjà douteuse l'année précédente ».
- **Ce que fait l'outil** : il part du classement de la Revue des tiers (factures non lettrées, ancienneté, relances). Il propose un taux selon une grille réglable par le cabinet (0 % à moins de 6 mois, 50 % au-delà d'un an, 100 % en liquidation…). Il calcule la provision sur le HT. Il signale la TVA récupérable si la créance devient irrécouvrable.
- **Sortie** : un tableau par client (TTC, HT, taux N-1, taux N, dotation ou reprise, avec la piste de chaque montant). En sortent aussi les écritures 416, 491 et 6817/7817 dans la pile, et une note de justification pour le dossier.
- **Prolonge** : revue-tiers.html.
- **Effort / modèle** : S à M. Gratuit.
- **Risque** : la grille n'a qu'une valeur indicative. Le taux reste modifiable, et la note le dit.

#### 55. TVA sur encaissements avec lettrage partiel
- **Besoin** : prestataires de services, factures réglées en plusieurs fois. La TVA exigible doit suivre les acomptes, au prorata.
- **Preuve (citée)** : « TVA à l'encaissement selon le lettrage », https://assistance.suiteexpert.fr/hc/fr/articles/24165562831634-TVA-%C3%A0-l-encaissement-selon-le-lettrage : « L'affectation des encaissements ne peut être réalisée dans le cas d'un lettrage partiel. » (gras retiré)
- **Ce que fait l'outil** : à partir du FEC, il suit les comptes 411 avec leurs lettrages, partiels compris, ou la date de règlement. Il répartit chaque encaissement entre les taux de TVA de la facture, au prorata du TTC. Il en déduit, période par période, la TVA devenue exigible.
- **Sortie** :
  - la TVA exigible par mois ou trimestre, comparée aux 44571 déclarés ;
  - l'écriture de transfert 44574 → 44571 ;
  - le solde de TVA en attente à la clôture, justifié facture par facture, avec piste.
- **Prolonge** : tva-annee.html et recap-ca3.html.
- **Effort / modèle** : M. PRO.
- **Risque** : les avoirs et les encaissements non lettrés doivent être traités. Un encaissement sans facture rattachée est listé à part.

#### 58. Faut-il déposer le 2067 ? Seuils lus dans le FEC
- **Besoin** : savoir vite si le relevé des frais généraux est dû, puis le préparer au-delà de la seule liste des salariés les mieux payés.
- **Preuve (déduite, appui cité)** : « Personnes les mieux rémunérées », https://assistance.suiteexpert.fr/hc/fr/articles/22774354803858-Personnes-les-mieux-r%C3%A9mun%C3%A9r%C3%A9es : l'ORI sert « à remplir les formulaires du Cerfa 2067 » pour les rémunérations seulement. Aucun autre article ne traite des cadeaux, des réceptions, des voyages ou des véhicules : « 2067 » n'apparaît que dans cet ORI.
- **Ce que fait l'outil** : il lit le FEC et fait la somme par catégorie :
  - cadeaux (6234) ;
  - réceptions (6257) ;
  - voyages et déplacements (6251) ;
  - véhicules (locations, entretien, carburant, dotations des 2182).

  Il compare ces sommes aux seuils de dépôt : par mémoire 3 000, 30 000, 15 000 et 30 000 €, et 300 000 € ou 150 000 € pour les rémunérations, avec l'idée 51.
- **Sortie** : un feu « dû / non dû » par catégorie, avec la piste de chaque somme, et la liste des écritures retenues.
- **Prolonge** : lecteur-fec.html et analyse-achats.html.
- **Effort / modèle** : S. Gratuit.
- **Risque** : les seuils et le classement des comptes doivent être vérifiés au BOFiP avant publication. Les comptes utilisés varient d'un dossier à l'autre, donc le classement reste réglable.

#### 63. Travaux en cours à l'avancement
- **Besoin** : entreprises du bâtiment, bureaux d'études. Le montant des en-cours à la clôture se calcule hors logiciel (coûts engagés, avancement, marge attendue), puis se tape dans l'ORI.
- **Preuve (citée)** : « Travaux en cours », https://assistance.suiteexpert.fr/hc/fr/articles/22845901971986-Travaux-en-cours : « Dans cet écran, le montant total des travaux doit être saisi manuellement. »
- **Ce que fait l'outil** : chantier par chantier, il prend :
  - le prix du marché ;
  - les coûts engagés (saisis, ou par code analytique dans le FEC) ;
  - les coûts restants estimés ;
  - les situations facturées.

  Il calcule l'avancement par les coûts, le chiffre d'affaires à l'avancement, puis les en-cours ou les produits constatés d'avance (PCA). Il signale le chantier déficitaire, qui appelle une provision pour perte à terminaison.
- **Sortie** : un tableau par chantier avec la piste de chaque montant, les écritures 335/7133 ou 4181/487 dans la pile, et le montant à recopier dans l'ORI.
- **Prolonge** : extournes.html (contre-passation en N+1).
- **Effort / modèle** : M. PRO.
- **Risque** : la méthode (avancement ou achèvement) dépend du choix comptable de l'entreprise. L'outil demande ce choix au départ et le mentionne dans la note.

## 90. Top 5 et conclusion

91. **51, Lecteur de DSN** (L par paliers, PRO) : la plus forte valeur. Il ouvre au site tout le volet social, et il nourrit 56, 58 et les ORI personnel pour les dossiers dont la paie est faite ailleurs. Premier palier en une session : brut et cotisations par organisme, comparés aux 641/645 du FEC.
92. **52, Tickets Z** (M) : ressaisie mensuelle écrite noir sur blanc dans la doc ACD, connecteur annoncé « ultérieurement », briques déjà présentes (pdf.js, tesseract, pile d'écritures).
93. **54, Créances douteuses** (S à M) : suite naturelle de la Revue des tiers, gain à chaque clôture, peu de risque.
94. **53, Compteur de volumes** (S) : une demi-journée de travail, format d'ACD publié, utile au cabinet dès janvier pour facturer et réviser les honoraires.
95. **55, TVA sur encaissements partiels** (M, PRO) : le seul cas qu'ACD exclut explicitement dans sa fiche TVA, et une extension directe de TVA de l'année.
96. **Prochaines actions** :
    - Demander à Simon deux fichiers fictifs au nom de MIRABELLE ENTREPRISE : une DSN mensuelle (« Enregistrer Fichier DSN sous ») et un registre du personnel en CSV. Avec la DSN, le palier 1 de l'idée 51 se fait en une session, et l'idée 56 suit.
    - En parallèle, l'idée 53 peut se faire tout de suite. Elle ne demande que des FEC, que le site lit déjà.
    - Un point d'architecture à trancher : écrire du .xlsx (idée 60) et du PDF (idées 43 et 64) demande deux petites briques communes. Mieux vaut les faire une fois dans le tronc commun, comme `tableur.js` pour la lecture.

Sources web (pour situer 51, 52 et 62) :
- MSA, visualiser et vérifier mes DSN : https://iledefrance.msa.fr/lfp/documents/98865/100537129/VISUALISER+ET+VERIFIER+MES+DSN.pdf
- net-entreprises, DSN le tableau de bord : https://net-entreprises.fr/media/documentation/DSN-le-tableau-de-bord.pdf
- net-entreprises, cahier technique DSN 2026.1 : https://www.net-entreprises.fr/media/documentation/dsn-cahier-technique-2026.1.pdf
- Pennylane, intégrations logiciels de caisse : https://www.pennylane.com/fr/integrations/categorie/logiciel-de-caisse
- Pennylane, fiche ticket Z : https://www.pennylane.com/fr/fiches-pratiques/comptabilite/ticket-z
- Code du travail numérique, indemnité de rupture conventionnelle : https://code.travail.gouv.fr/outils/indemnite-rupture-conventionnelle
- Service-public entreprendre, simulateur rupture conventionnelle : https://entreprendre.service-public.gouv.fr/vosdroits/R32720?profil=tout
- Swim Legal, coût employeur d'une rupture conventionnelle : https://www.swim.legal/blog/simulateur-rupture-conventionnelle
- Juritravail, régime social de la rupture conventionnelle depuis 2023 : https://www.juritravail.com/Actualite/rupture-conventionnelle-ce-qui-change-le-1er-septembre-2023/Id/376530
