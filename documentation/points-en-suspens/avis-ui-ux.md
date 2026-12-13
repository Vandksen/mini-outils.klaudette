# Points en suspens : ergonomie et parcours (avis UI/UX, ancien de l'équipe du site d'Apple)

Avis du 13/12/2026. Lecture seule.

Deux faits relevés dans le code changent le projet :
- **Le PDF à remplir existe déjà.** `pdf.js` sait poser des champs texte et des cases à cocher (AcroForm), et Revue des tiers s'en sert. Il est inutile d'ajouter pdf-lib (projet.md, point 42).
- **Pour le Word, il manque l'écriture du zip.** `tableur.js` sait lire un zip, pas en écrire. Il faut un petit écrivain de zip sans compression (crc32 et en-têtes, environ 80 lignes).

## 10. Parti pris

11. **Principe.** On coche ce qui manque, l'outil écrit la lettre. À droite, la liste se lit déjà comme le client la recevra.
12. **Les trois gestes à faire sans réfléchir :**
    - poser le dossier en une ligne : dénomination, bilan ou tenue, profil, date de retour ;
    - cocher les points, compléter les blancs à l'endroit où ils sont ;
    - envoyer : copier le mail, puis télécharger le PDF ou le Word.
13. **Règle de retenue.** Un seul écran, sans assistant en plusieurs étapes. Ce qui n'est pas coché reste à gauche. Ce qui est coché se lit à droite. Rien d'autre ne bouge.

## 20. Disposition

21. **Ordre des zones,** numérotées comme dans Recommandations et Revue des tiers :
    - 01 — Le dossier ;
    - 02 — Les points (bibliothèque et liste côte à côte) ;
    - 03 — L'envoi.

22. **Bureau (820 px et plus).**

```
┌─ 01 — Le dossier ─────────────────────────── [Mes dossiers ▾] ─┐
│ Dénomination [SELARL Dr Martin      ]  Dirigeant [M.|Mme] [Martin ]│
│ Clôture [31/12/2026]   (Tenue|Bilan)   (Générale|BIC|BNC|SCI)      │
│ Retour le [15/01/2027]  (+8 j|+15 j|+1 mois)                       │
│ ▸ Plus : exercice précédent, collaborateur, texte de pied          │
└────────────────────────────────────────────────────────────────────┘
┌─ 02 — Les points ──────────────────────────────────────────────────┐
│ [ Chercher un point : bail, emprunt, véhicule…  ⌫ ]  8 cochés       │
│ ┌ Bibliothèque (≈ 45 %) ─────┐ ┌ La liste (≈ 55 %, figée) ───────┐ │
│ │ ▾ Trésorerie          2/4  │ │ (Document | Mail)                │ │
│ │  ☑ Relevés bancaires…      │ │ SELARL Dr Martin — bilan 2026    │ │
│ │  ☐ Attestation d'emprunt…  │ │ Je vous prie de trouver…         │ │
│ │ ▸ Achats & fournisseurs 0/3│ │ TRÉSORERIE                       │ │
│ │ ▾ Immobilisations     1/5  │ │ 1. Relevés bancaires au 31/12…   │ │
│ │  ☑ Merci de me transmettre │ │ 2. Tableau d'emprunt { … }       │ │
│ │    copie :                 │ │ IMMOBILISATIONS                  │ │
│ │    ☑ bail  ☐ crédit-bail   │ │ 3. Carte grise du véhicule       │ │
│ │ ▸ Direction           0/2  │ │    [IMMATRICULATION____]         │ │
│ │ …                          │ │ + Ajouter un point libre         │ │
│ └────────────────────────────┘ └──────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────┘
┌─ 03 — L'envoi ─────────────────────────────────────────────────────┐
│ ⚠ 2 champs à remplir  [Aller au premier]                           │
│ Objet  SELARL Dr Martin - Préparation de votre bilan 2026 [Copier] │
│ (Liste dans le mail | Liste en pièce jointe)                       │
│ [Copier le mail]  [PDF à remplir]  [Word]  [Rappel agenda (.ics)]  │
└────────────────────────────────────────────────────────────────────┘
```

23. **Visible au premier coup d'œil :**
    - la ligne du dossier ;
    - la recherche ;
    - les cycles qui ont des points pour le profil choisi : ouverts s'ils ont des points cochés ou s'ils viennent de la dernière liste, repliés sinon ;
    - la liste ;
    - la pastille « champs à remplir ».

24. **Visible sur demande :**
    - les variables secondaires, sous « Plus » ;
    - le texte de pied ;
    - l'aperçu du mail ;
    - le suivi (section 30).

    Les cycles vides pour le profil sont masqués, pas affichés vides. C'est le cas aujourd'hui de BIC, SCI, Personnel et État.

25. **La liste est figée** (`position: sticky`) avec sa propre barre de défilement. Sa hauteur suit la fenêtre visible, en tenant compte du zoom 0,855 de `#contenu` : il faut la mesurer, pas la supposer.

26. **Téléphone (moins de 820 px).** Une seule colonne et des onglets à segments en tête de 02 : « Bibliothèque | Liste (8) ».

```
┌ 01 Dossier (résumé replié) ─────┐
│ SELARL Dr Martin · Bilan · BNC  │
│ retour 15/01            [Modif.]│
├ (Bibliothèque | Liste 8) ───────┤
│ [Chercher un point…         ⌫] │
│ ▾ Trésorerie 2/4                │
│  ☑ Relevés bancaires…   (52 px) │
│ …                               │
├─────────────────────────────────┤
│ 8 points · 2 à remplir [Envoyer]│  barre fixe (modèle barreResultat)
└─────────────────────────────────┘
```

27. **Comportement sur téléphone :**
    - « Envoyer » fait défiler jusqu'à 03 ;
    - la barre fixe reprend le compteur et l'alerte des champs vides ;
    - une fois le dossier rempli, il se replie en résumé d'une ligne.

## 30. Parcours

31. **Cas principal : bilan, médecin en BNC, 8 points, envoi par mail et PDF.**

    | Étape | Geste | Clics |
    |---|---|---|
    | 1 | Ouvrir le dossier depuis Mes dossiers. Le dossier se remplit, et la dernière liste revient décochée en mémoire (« Reprendre la liste du 12/06 ? »). Pour un dossier nouveau : saisie de la dénomination et du nom. | 1 |
    | 2 | Bilan | 1 |
    | 3 | BNC (le profil est retenu pour ce dossier) | 1 |
    | 4 | +15 j (reporté au premier jour ouvré, comme le rappel de Recommandations) | 1 |
    | 5 | Cocher 8 points, dont 2 sous-points | 10 |
    | 6 | Remplir 3 champs (Tab de l'un à l'autre, saisie) | 0 |
    | 7 | Copier l'objet, copier le mail, PDF à remplir | 3 |
    | 8 | Rappel agenda (.ics), facultatif | 1 |

    Objectif : 18 clics au plus, moins de 2 minutes, aucune suppression à la main. À la deuxième utilisation sur le même dossier, les étapes 2 à 4 disparaissent : il reste 14 clics.

32. **Cas de la relance : seuls les points en attente.**
    - Ouvrir le dossier depuis Mes dossiers (1 clic). L'outil affiche : « Liste envoyée le 13/12/2026 — 8 points ».
    - Un segment en tête de 02 passe de « Composer » à « Suivre ».
    - En mode Suivre, chaque point de la liste porte deux boutons « Reçu | En attente » (« En attente » par défaut). Les points reçus sont barrés en gris, avec le texte « Reçu le 20/12 » : jamais la couleur seule.
    - Le client a répondu à 5 points : 5 clics.
    - « Relancer (3) » produit un nouvel objet (« … - Relance des points en suspens »), un corps de relance et un PDF des 3 points restants : 3 clics pour copier et télécharger.
    - Total : 9 clics.
    - Décision proposée : garder les numéros d'origine, avec la mention « numéros de la liste du 13/12 ». Le client retrouve ainsi ses annotations.

## 40. Micro-interactions

41. **Cocher un point.**
    - Toute la ligne est un bouton `aria-pressed`, d'au moins 52 px CSS (44 px affichés).
    - Le point apparaît dans la liste, à sa place dans le cycle, et la ligne s'éclaire 600 ms (fond `--voile-bleu`).
    - Pas de carte qui vole, pas de brume : c'est une liste de contrôle.
    - Avec `prefers-reduced-motion`, l'éclairage se fait sans fondu.
    - La liste défile pour montrer l'ajout seulement s'il est hors de vue.

42. **Sous-points.**
    - Cocher le parent ouvre ses sous-points, cases en retrait juste dessous.
    - Cocher un sous-point coche aussi son parent.
    - Décocher le parent replie les sous-points, mais l'outil se souvient de ceux qui étaient cochés jusqu'au rechargement.
    - Un parent coché sans aucun sous-point est signalé, comme un champ vide : « Merci de me transmettre copie : » ne peut pas partir seul.

43. **Les blancs { … } à remplir sur place.**
    - Ce sont de vrais `<input>` dans le texte de la liste, pas du `contenteditable`. Leur largeur suit le contenu (attribut `size`).
    - Le texte d'exemple reprend le nom du blanc (« immatriculation »).
    - Vide : soulignement en pointillé `--attention` sur `--voile-attention`, plus le mot « à remplir » lu par les lecteurs d'écran. Rempli : texte normal, soulignement fin.
    - Tab passe au blanc suivant.
    - La liste libre (fournisseurs, pièces) est une zone d'une ligne par élément. Un collage depuis Excel donne une puce par ligne.

44. **Blancs vides au moment d'exporter.**
    - La pastille « 2 champs à remplir » reste dans 03, et dans la barre fixe sur téléphone. Elle a un bouton « Aller au premier ».
    - Au clic sur un export, une seule confirmation (`M.confirmer`) : « 2 champs vides. Remplir | Exporter quand même ».
    - En Word et dans le mail, un blanc vide devient « … ».
    - Dans le PDF, un blanc vide devient un champ que le client remplit. Ce choix est à valider : décision 96.

45. **Réordonner.**
    - L'ordre des cycles est figé : c'est l'ordre du modèle.
    - Dans un cycle : poignée à glisser sur ordinateur, appui long sur téléphone, et Maj+flèches au clavier, comme la main de conseil.
    - Toujours aussi un menu « ⋯ » : Monter, Descendre, Retirer. Le geste n'est jamais le seul accès.

46. **Point libre.**
    - « + Ajouter un point » en bas de chaque cycle de la liste. Le champ s'ouvre sur place ; Entrée valide, Échap annule.
    - Quand une recherche ne donne rien, l'état vide devient une action : « Ajouter « attestation URSSAF » comme point libre dans… [cycle] ».
    - Un point libre est marqué discrètement « libre ». Il se garde avec le dossier.

47. **Recherche.**
    - Elle filtre tous les cycles, ouvre ceux qui ont un résultat, surligne les mots et compte les résultats (« 3 points »).
    - Elle ignore les accents (la fonction `simplifie` existe déjà).
    - Échap vide la recherche ; une croix « Annuler la recherche » fait de même.
    - Les points cochés restent visibles même hors du filtre, sinon on croit les avoir perdus.

48. **Annuler.**
    - Retirer un point ou vider un cycle ouvre un bandeau « Point retiré. Annuler » pendant 8 s. Ctrl+Z (⌘Z sur Mac) fait la même chose, hors des champs de saisie.
    - « Vider la liste » passe par `M.confirmer`.
    - Changer de profil ne décoche rien : les points hors profil restent dans la liste, avec la mention « hors profil BNC » et un bouton pour les retirer.

49. **Clavier, états vides, retours d'export.**
    - **Raccourcis :**
      - / : recherche ;
      - Entrée ou Espace : cocher ;
      - flèches haut et bas : passer d'un point à l'autre, avec un seul arrêt de tabulation par cycle (`M.navigationFleches`) ;
      - flèche droite ou gauche sur un titre de cycle : déplier ou replier ;
      - Ctrl+Entrée : copier le mail (convention `#copier` déjà en place) ;
      - ? : la liste des raccourcis, avec des lignes propres à la page.
    - **États vides :**
      - Liste vide : « Cochez un point à gauche. La liste s'écrit ici, comme le client la lira. »
      - Aucun point pour un profil : on n'affiche que la base commune, avec une ligne neutre « Pas encore de points propres aux SCI ».
    - **Retour après export :**
      - le bouton passe à « Téléchargé » avec `M.fete`, et `#etat` annonce le nom du fichier : « SELARL Dr Martin - Points en suspens 2026.pdf » ;
      - l'outil retient la date d'envoi pour le suivi, et propose une seule fois « Enregistrer dans Mes dossiers ».

## 50. Aperçus de sortie

51. **La liste de 02 est l'aperçu.** Mêmes textes, même ordre, mêmes numéros, mêmes titres de cycle que le Word et le PDF. Pas de bouton « Aperçu » à part.

52. **Segment « Document | Mail » au-dessus de la liste.**
    - « Mail » montre l'objet et le corps rédigé : civilité, exercice, date de retour.
    - La liste y apparaît en texte simple, ou est remplacée par « Vous trouverez ci-joint… », selon le choix fait en 03.

53. **Avant de télécharger,** une ligne grise sous chaque bouton dit ce qu'on obtient :
    - « PDF A4, 2 pages, un cadre de réponse par point » ;
    - « Word, à retoucher avant envoi ».

    Le nombre de pages est estimé à partir de la mise en page de `pdf.js`.

54. **Le PDF vu par le client.**
    - En tête : dénomination, clôture, date de retour en gras. Puis une consigne en deux lignes : « Répondez dans les cadres, cochez « Joint » pour chaque pièce, enregistrez, renvoyez ce fichier. »
    - Sous chaque point : un cadre de réponse sur plusieurs lignes, d'au moins 3 lignes, et une case « Joint ».
    - Les cadres sont dessinés, donc le document reste utilisable une fois imprimé.
    - L'ordre de tabulation suit les numéros.
    - Chaque champ a un nom et une info-bulle lisibles (« 4 - Réponse », « 4 - Joint »).
    - En bas : la consigne d'annotation, la date de mise à jour, le contact du collaborateur et le texte de pied du cabinet.
    - Option « Marque blanche » reprise de Revue des tiers.

55. **Le Word.**
    - Titres de cycle en style Titre 2. Numéros écrits en texte plutôt qu'en numérotation automatique de Word, qui se casse dès qu'on retouche. Puces pour les sous-points.
    - Pas de cadre de réponse : le Word sert à retoucher.

## 60. Ce que l'on reprend de Recommandations, ce qui change

61. **À reprendre tel quel :**
    - les surtitres numérotés 01, 02, 03 et la barre Mes dossiers posée sur le premier surtitre ;
    - les segments : Civilité, délais +8 j / +15 j / +1 mois avec le report au premier jour ouvré ;
    - le .ics à 10 h ;
    - « Copier l'objet » et « Copier le mail » ;
    - la recherche avec sa croix, le compteur `role=status`, la région `#annonce` (aria-live) ;
    - Maj+flèches pour réordonner ;
    - `M.confirmer` ;
    - `M.etatDossier` pour sauvegarder la liste et le suivi.

62. **À reprendre de Revue des tiers :**
    - `pdf.js` et ses champs ;
    - la marque blanche ;
    - le bloc « texte du mail » ;
    - les champs « Retour souhaité » et « Collaborateur » ;
    - les boutons flottants d'export, si la page devient longue.

63. **Ce qui doit changer :**
    - des lignes et non des cartes ;
    - pas de fenêtre de détail : le texte d'un point tient sur sa ligne ;
    - pas d'animation de « mise en main » ;
    - une densité plus forte, avec environ 30 points visibles en deux écrans ;
    - trois sorties au lieu d'une ;
    - un mode Suivre.

    La famille se reconnaît aux gestes, aux mots et aux sections. Elle n'a pas besoin du même décor.

## 70. Risques et accessibilité

71. **Anti-patterns à éviter :**
    - un assistant en étapes ;
    - le glisser comme seul moyen de réordonner ;
    - `contenteditable` pour les blancs ;
    - un changement de profil qui efface des points ;
    - une liste figée plus haute que la fenêtre ;
    - un lien `mailto:` avec la liste dans le corps : il est tronqué au-delà de quelques milliers de caractères (admin.html le note déjà), donc on copie d'abord et `mailto:` reste facultatif ;
    - le texte Dext ou le téléphone du cabinet écrits en dur ;
    - un `<select>` natif ;
    - un trait coloré de 3 px à gauche des messages ;
    - une couleur hors variables de thème ;
    - un état « reçu » signalé par la seule couleur ;
    - une confusion entre la sauvegarde automatique et Mes dossiers. Règle : une seule source, Mes dossiers, avec l'indication « non enregistré » de Revue des tiers.

72. **Contrôles d'accessibilité :**
    - **Structure et clavier :**
      - chaque cycle est un titre et un bouton avec `aria-expanded` ;
      - les points ont `aria-pressed` ;
      - les sous-points sont de vraies cases ;
      - après un retrait, le focus va au point suivant, sinon au titre du cycle.
    - **Annonces (aria-live) :**
      - au cochage : « 8 points, 2 champs à remplir » ;
      - au déplacement : « en position 2 sur 3 ».
    - **Cibles et contrastes :**
      - les cibles mesurent 52 px CSS ;
      - à vérifier dans les trois thèmes, orange compris : contraste du pointillé « à remplir » (`--attention-texte`), du gris des points reçus et du surlignage de la recherche.
    - **Mouvement :** `prefers-reduced-motion` respecté.
    - **PDF :** une info-bulle (`/TU`) sur chaque champ, et l'ordre de tabulation vérifié dans Acrobat, Aperçu, Chrome et Edge.

## 90. Les 10 décisions, par ordre d'importance

91. **(S) La liste à droite sert d'aperçu unique.** Elle est identique au document, sans bouton Aperçu.
92. **(M) Écrire la bibliothèque** `points-suspens-donnees.js` avec, pour chaque point : profil, cycle, texte, sous-points et blancs typés.
93. **(S) Garder les points en changeant de profil.** Ils sont marqués « hors profil » au lieu d'être effacés.
94. **(M) Blancs en vrais champs dans le texte,** avec un contrôle non bloquant avant export et « Aller au premier ».
95. **(S) Réutiliser `pdf.js`** pour le PDF à remplir, sans pdf-lib. Le PDF passe donc avant le Word : décision 55 du projet.
96. **(S) Dans le PDF, un blanc vide devient un champ à remplir par le client.** À valider par Simon.
97. **(M) Écrire le zip** dans le tronc commun pour le Word, avec des numéros en texte et des titres stylés.
98. **(S) Téléphone :** onglets « Bibliothèque | Liste (n) » et barre fixe « Envoyer ».
99. **(M) Mode Suivre et « Relancer »,** en gardant les numéros d'origine.
100. **(S) Pied de liste réglable** et marque blanche, sans texte de cabinet en dur.

Conclusion : il faut d'abord que Simon valide les points 91, 93, 95 et 96. Ensuite, construire la page avec la liste vivante et le mail (91 à 94 et 98), contrôler en local, puis ajouter le PDF (95), le Word (97) et enfin le suivi (99). Les données BIC, SCI, Personnel et État restent à fournir par Simon avant la mise en ligne. Sinon, ces profils et ces cycles n'apparaîtront pas du tout.
