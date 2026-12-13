# Points en suspens : avis du designer d'interfaces de MMORPG

Avis sur l'ergonomie et la fluidité, du 13/12/2026. Fichiers lus : projet.md, recommandations.html, commun.js, dossiers.js.

Ce qui est repris de l'existant :
- les boutons à segments, les boutons de date +8 j / +15 j / +1 mois et le rappel .ics ;
- « Copier l'objet » et « Copier le mail » (M.fete), et Mes dossiers (M.etatDossier) ;
- le glissement des lignes en place (FLIP) et le clavier de la main (flèches, Maj + flèches, Suppr) ;
- les annonces aria-live ;
- les durées --reco-d-appui 120 ms, --reco-d-survol 180 ms et --reco-d-deplacement 240 ms.

## 10. Ce qu'un journal de quêtes et un inventaire nous apprennent

11. **Un inventaire se lit d'un coup d'œil.** Une ligne par point, sans carte. Les cartes de 248 px conviennent à une dizaine de conseils, pas à 30 points × 13 cycles. Décision : bibliothèque en lignes compactes (hauteur d'environ 36 px). Les cycles sont repliables, avec un compteur « 3 / 8 » sur chaque titre.
12. **Le suivi de quête montre l'objectif, pas tout le journal.** La liste de droite est le document final, tel qu'il partira. Elle reste visible au défilement (position collante). Son en-tête affiche « 12 points · 2 champs à remplir ». Les { … } vides sont les « objectifs non remplis ».
13. **Un équipement se charge d'un coup, puis s'ajuste.** Les profils deviennent des sélections préparées. On charge « BNC médecin », puis on retire ou on ajoute 3 points. On ne supprime plus 20 lignes dans Word.
14. **L'infobulle d'un objet dit ce qu'il fait et pourquoi.** Au survol d'un point, après 350 ms comme pour la piste de calcul, l'infobulle montre trois choses : le texte exact envoyé au client, une phrase « Pourquoi on vous le demande » et un exemple de pièce acceptée.
15. **Un état se lit par la forme et le mot, pas par la couleur seule.** Chaque statut a une pastille avec une icône et un libellé (« En attente », « Reçu »…). Les couleurs passent toutes par les variables du thème, et rien ne dépend d'un « vert ou rouge ».
16. **Chaque action répond tout de suite, sans faire attendre.** Une coche répond en moins de 120 ms. La ligne glisse à sa place dans la liste en 180 à 240 ms. Le compteur du cycle change. Aucun effet ne bloque la saisie suivante.
17. **Rien n'est perdu.** Dans un jeu, on rachète au marchand un objet vendu par erreur. Ici, un retrait affiche « Point retiré · Annuler » pendant 6 s, et Ctrl+Z (Cmd+Z sur Mac) marche sur toute la composition.
18. **Les places ne bougent jamais.** Une barre d'action se mémorise parce que les objets restent au même endroit. L'ordre des cycles et des points est fixe : c'est celui du modèle. Pas de tri automatique « les plus utilisés en premier », qui casse l'habitude.

## 20. Les deux boucles

21. **Boucle d'un dossier, cible 90 s.**
    - Ouvrir le dossier.
    - Charger le profil et la liste N-1.
    - Ajuster 5 à 10 points.
    - Remplir les trous, en passant de l'un à l'autre avec Tab.
    - Envoyer.
    - Poser la relance.
22. **Pas d'assistant pas à pas.** Tout est sur un seul écran : dossier en haut, bibliothèque à gauche, liste à droite, envoi en bas. L'ordre de l'œil suit la boucle.
23. **Boucle de la saison.** Une vue « Saison » dans Mes dossiers, filtrée sur l'outil, liste une ligne par client avec son état :
    - Brouillon ;
    - Envoyée le 13/12 ;
    - Relance due (date de retour dépassée) ;
    - Soldée.

    Le tri par défaut met les relances dues en premier. C'est le journal de quêtes de la saison.
24. **Profils préparés et « Mes modèles ».** Les 4 profils du projet servent de base. Le bouton « Enregistrer comme modèle » garde la sélection en cours, sur le poste : par exemple « BNC médecin secteur 1 », « SCI à l'IR », « BIC commerce avec stock ». On peut exporter et importer un modèle en fichier, pour le partager dans le cabinet sans serveur.
25. **Mémoire du geste.**
    - Mêmes touches que Recommandations : flèches, Maj + flèches pour déplacer, Suppr pour retirer.
    - Mêmes boutons de date de retour.
    - « Copier le mail » au même endroit que dans Recommandations.
26. **Reprise N-1.** Le bouton « Partir de la liste 2025 » lit le dossier de l'an dernier. Il propose les points demandés alors, marqués « N-1 ». Les points de fond (relevés bancaires, emprunts, bail) sont cochés. Les points « Sans objet » en N-1 ne sont pas repris. Il faut pour cela un identifiant stable par point dans la bibliothèque, à fixer dès l'étape 61.

## 30. Idées d'interaction

31. **Raccourcis clavier.**
    - « / » met le curseur dans la recherche.
    - Dans la recherche, Entrée ajoute le premier résultat et vide le champ. On enchaîne « /relev Entrée /bail Entrée ».
    - Dans la bibliothèque, les flèches passent d'un point à l'autre et Espace coche.
    - Dans la liste, Tab va au prochain champ vide.
    - Ctrl+Z annule. Échap ferme ce qui est ouvert.
    - Une aide « ? » liste ces raccourcis.
32. **Glisser-déposer.** Il reste facultatif, car le clic suffit. On peut glisser un point de la bibliothèque vers la liste, sur le bon cycle. On peut réordonner dans un cycle, mais pas entre cycles : l'ordre des cycles est fixe. Repère d'insertion et cible en pointillés, comme dans la main de Recommandations.
33. **Sélection multiple.**
    - Maj + clic coche une plage dans un cycle.
    - Une case sur le titre du cycle coche tout le cycle.
    - Cocher un sous-point coche le point parent. Décocher le parent retire ses sous-points, avec « Annuler » proposé.
34. **Emplacements rapides.** Une rangée « Épinglés » en tête de bibliothèque garde au plus 8 points, choisis avec une épingle. Un point libre saisi dans la liste peut passer en bibliothèque avec « Garder dans ma bibliothèque ».
35. **Valeurs par défaut intelligentes.**
    - Le contexte est déduit de la date de clôture : clôture passée, donc bilan. On peut le changer d'un clic.
    - La date de retour vaut +15 j en bilan et +8 j en tenue, au premier jour ouvré.
    - L'exercice et l'exercice précédent sont calculés.
    - NOM SOCIETE est prérempli avec la dénomination.
    - { MONTANT EN K } est mis en forme : « 12 k€ ».
36. **Coller une colonne Excel.** Dans une liste libre (fournisseurs, pièces manquantes), un collage de plusieurs lignes donne une puce par ligne. Gain sûr : ces listes viennent toujours d'un tableur ou d'une édition.
37. **Le « pourquoi » côté client.** Un bouton « Joindre les explications » ajoute la phrase « Pourquoi on vous le demande » sous chaque point, dans le Word, le PDF et le mail. Il est éteint par défaut : il sert surtout aux clients nouveaux ou en création.
38. **Retour sur l'avancement.**
    - Un compteur par cycle.
    - Un compteur des champs vides dans l'en-tête de la liste.
    - Au moment d'envoyer, un contrôle doux : « 2 champs vides. Aller au premier / Envoyer quand même ». Il ne bloque jamais.
39. **Retour sobre à l'envoi.**
    - Le bouton passe à « Copié » ou « Téléchargé » (M.fete).
    - Un léger tampon « Envoyée le 13/12 » se pose sur la liste, en reprenant reco-tampon, et disparaît sous prefers-reduced-motion.
    - L'état du dossier passe à « Envoyée ».
    - L'action suivante est proposée : « Rappel agenda (.ics) », puis « Dossier suivant ». C'est ce dernier bouton qui fait tourner la boucle de la saison.

## 40. Le suivi comme un suivi de quête

41. **Quatre statuts.** En attente (par défaut), Reçu, Partiel, Sans objet.
    - Au clic, la pastille passe au statut suivant.
    - Au clavier : R pour Reçu, P pour Partiel, S pour Sans objet, A pour En attente, puis passage au point suivant.
    - Maj + clic applique un statut à une plage.
42. **Retour partiel.** Un point « Partiel » reçoit une courte note : « reçu janvier à juin ». La relance reprend le point avec « Reste à transmettre : juillet à décembre ». Pour un point avec sous-points, le parent devient « Partiel » tout seul quand une partie seulement des sous-points est reçue.
43. **Suivi compact.**
    - « 9 / 14 reçus », avec une barre découpée par cycle.
    - Un filtre « En attente seulement ».
    - Les points soldés se replient dans leur cycle, sans disparaître.
44. **Import du PDF rempli.** On dépose le PDF renvoyé par le client. L'outil lit les champs sur le poste, sans rien envoyer :
    - la case « joint » cochée propose « Reçu » ;
    - une réponse écrite s'affiche sous le point.

    Le collaborateur valide d'un clic, ou point par point.
45. **Relance.** Elle réutilise le même générateur, filtré sur « En attente » et « Partiel ».
    - Introduction propre à la relance, avec son numéro (n° 1, n° 2).
    - Une ligne de remerciement facultative pour ce qui est déjà reçu.
    - Nouvelle date de retour et nouveau .ics.
    - Objet « DÉNOMINATION - Relance points en suspens AAAA ».
46. **Historique.**
    - Chaque point garde son journal daté : envoyé le 13/12, relancé le 05/01, reçu le 12/01.
    - Chaque version envoyée (V1, relance 1, relance 2) se rouvre en lecture.
    - Tout est gardé dans l'état du dossier (Mes dossiers).
47. **Liste soldée.** Quand tout est « Reçu » ou « Sans objet », le dossier passe à « Soldée », sans effet. Il devient la base N-1 de l'année suivante.

## 50. Ce qu'il ne faut pas prendre aux jeux

51. Points d'expérience, niveaux, badges, séries de jours, classements entre collaborateurs. Ils créent une pression et ressemblent à de la surveillance.
52. Sons, confettis, particules, secousses, compte à rebours.
53. La rareté par couleur (vert, bleu, violet) et tout statut porté par la couleur seule.
54. Les effets longs sur un geste répété. Le retournement et la brume de Recommandations conviennent à 10 cartes. Pour 300 points retirés par saison, le retrait doit être instantané, avec « Annuler ».
55. Tout effet ludique côté client. Le Word, le PDF et le mail restent sobres et factuels. Pas de ton culpabilisant dans la relance : on peut écrire « 9 pièces sur 14 reçues, merci », mais sans pourcentage mis en scène.
56. L'outil qui décide seul : réordonnancement automatique, suggestions opaques, points ajoutés sans geste.
57. Les tutoriels imposés, les fenêtres « Nouveauté ! » et les badges rouges de notification.

## 60. Idées hors cadre (à étudier, pas à engager)

61. **[Hors cadre] Mode rafale.** On colle depuis Excel la liste des dossiers de la saison : dénomination, dirigeant, clôture, profil. L'outil les enchaîne : « Envoyer et dossier suivant ». Il prépare chaque liste avec le modèle et la liste N-1. Il ne reste qu'à ajuster et remplir les trous.
62. **[Hors cadre] Lien de réponse sans serveur.** La liste est codée dans la partie « # » d'une adresse mini-outils.fr. Le navigateur n'envoie jamais cette partie au serveur. Le client ouvre le lien, coche « joint » et répond. Il télécharge sa réponse ou la copie dans un mail. Point à valider : les données passent en clair dans le mail.
63. **[Hors cadre] Propositions depuis le FEC.** On dépose le FEC (fec-moteur.js existe déjà). L'outil propose des points, que le collaborateur coche lui-même :
    - un compte d'attente 471 non soldé propose le point « compte d'attente » ;
    - une hausse des immobilisations propose « factures d'acquisition » ;
    - un nouvel emprunt propose « tableau d'amortissement ».

## 90. Les 10 meilleures idées, classées par rapport valeur / effort

91. Recherche qui ajoute (« / » puis Entrée) — S.
92. Valeurs par défaut intelligentes : contexte, date de retour, exercice, NOM SOCIETE — S.
93. Retrait instantané, « Annuler » et Ctrl+Z — S.
94. Coller une colonne Excel dans une liste libre — S.
95. Liste vivante, telle qu'elle partira, avec Tab entre les trous et compteur de champs vides — M.
96. Profils préparés et « Mes modèles » exportables — M.
97. Reprise de la liste N-1 depuis Mes dossiers (suppose un identifiant stable par point) — M.
98. Suivi au clavier (R / P / S / A), statut Partiel avec note, relance filtrée — M.
99. Vue « Saison » des dossiers : envoyée, relance due, soldée — M à L.
100. Import du PDF rempli, avec statuts proposés — L, à faire après le générateur de PDF.

Conclusion actionnable :
- **Étape 61 (données).** Donner à chaque point un identifiant stable, une étiquette de profil, un champ « pourquoi » et un exemple de pièce. Sans cela, la reprise N-1, les modèles et le suivi seront à reprendre plus tard.
- **Étape 62 (page).** Livrer 91 à 95 ensemble. C'est le cœur de la boucle en 90 s, presque sans risque.
- **Après le Word et le PDF.** Ajouter 96 et 97, puis 98 à l'étape 64. Garder 99 et 100 pour une seconde version.
- **Décisions pour Simon :**
  - 13 : charger le profil coche-t-il ses points d'office, ou les propose-t-il seulement ?
  - 37 : les explications au client sont-elles éteintes par défaut ?
  - 62 : le lien de réponse sans serveur vaut-il une étude ?
