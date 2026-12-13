# Projet d'outil : Points en suspens

Version de travail du 13/12/2026. Source : page Notion « Liste des Points en Suspens » (Le Fil d'Ariane) et son modèle Word « Points_en_suspens_202X.docx » (DiaClient, onglet Régularité formelle \ A1).

## 10. Le besoin

11. Pendant la tenue ou à la préparation du bilan, le collaborateur liste ce qui manque pour finir le dossier : pièces, contrats, confirmations, soldes. C'est la « liste des points en suspens » (LPS).
12. Aujourd'hui, la LPS est un modèle Word unique, généré depuis DiaClient. On y supprime à la main les lignes inutiles, on remplit les « { … } » et on bascule entre les variantes « tenue » et « bilan » et le bloc « Pour les BNC ».
13. La LPS part par mail, avec un objet et un corps types. Le client doit l'annoter et la renvoyer avec ses réponses.
14. Le but de l'outil : composer la LPS en une ou deux minutes, sans rien supprimer à la main, et l'envoyer au format voulu : Word, PDF à remplir ou mail.

## 20. Le contenu de départ (bibliothèque)

21. **Deux contextes**, qui changent la phrase d'introduction :
    - tenue : « Je vous prie de trouver ci-dessous les points en suspens à la suite de la tenue de votre comptabilité : » ;
    - bilan : « Je vous prie de trouver ci-dessous les points en suspens pour la préparation de votre bilan : ».
22. **Quatre profils de dossier** : Générale (tous), BIC, BNC, SCI. Les onglets BIC et SCI sont vides dans Notion : à compléter.
23. **Treize cycles**, dans l'ordre du modèle : Trésorerie, Achats & fournisseurs, Charges externes, Ventes & clients, Stocks & travaux en cours, Immobilisations, Personnel, Direction, État, Capitaux & provisions, Autres comptes, Annexes, Général. Personnel et État sont vides : à compléter.
24. **Une trentaine de points.** Certains ont des sous-points : « Merci de me transmettre copie : » suivi du bail, de la revalorisation du loyer, du crédit-bail… On coche le point parent, puis les sous-points utiles.
25. **Champs à remplir** dans le texte : { MONTANT EN K }, { ADRESSE }, { DESIGNATION }, { IMMATRICULATION }, NOM SOCIETE, et une liste libre (fournisseurs à qui demander un extrait de compte, pièces manquantes).
26. **Variables du dossier**, remplies une fois en tête : dénomination, civilité et nom du dirigeant, date de clôture, exercice, exercice précédent, collaborateur (nom, mail), date de retour souhaitée.
27. **Pied de liste** : la consigne « Merci d'annoter la présente liste et ses annexes… », la date de mise à jour et le contact du collaborateur. Le texte sur Dext et le numéro de téléphone du cabinet sont propres au cabinet : ils deviennent un texte de pied réglable, pas un texte en dur.
28. Le site a déjà les « Questions aux clients » (questions-donnees.js, par cycle) pour les comptes de tiers. Les deux bibliothèques restent distinctes : la LPS demande des pièces, les questions portent sur des écritures. Un pont est prévu (point 54).

## 30. Le parcours proposé

31. **En tête : le dossier.** Dénomination, dirigeant (civilité, nom), clôture, contexte (tenue ou bilan), profil (BIC, BNC, SCI), date de retour (boutons +8 j, +15 j, +1 mois, au premier jour ouvré, comme le rappel de Recommandations).
32. **Au centre : la bibliothèque par cycle.** Chaque cycle est un bloc repliable avec ses points. Un clic coche un point. Les points du profil choisi s'affichent, les autres sont masqués. Un champ de recherche filtre tous les cycles.
33. **À côté : la liste en cours d'écriture.** Elle se lit comme le document final, cycle par cycle, numérotée. Les champs { … } sont des zones à remplir sur place, surlignées tant qu'elles sont vides. On peut réordonner, retirer, ou ajouter un point libre dans un cycle.
34. **En bas : l'envoi.** Trois boutons : Word (.docx), PDF à remplir, Mail (objet et corps à copier, ou ouverture de la messagerie). Un .ics de relance à la date de retour, comme dans Recommandations.
35. **Mes dossiers.** La LPS se sauvegarde avec le dossier (`M.etatDossier`). À la prochaine visite, on retrouve les points envoyés.
36. **Le suivi** (deuxième temps) : chaque point passe à « reçu » ou « en attente ». « Relancer » produit une nouvelle LPS avec les seuls points en attente, et un mail de relance.

## 40. Les formats de sortie

41. **Word (.docx)** : un document propre, avec titre, dénomination, date de clôture, introduction, cycles en titres, points numérotés et puces, pied. Il n'y a pas de brique d'écriture .docx sur le site : il faut écrire un petit générateur (zip + document.xml), à mettre dans le tronc commun pour d'autres outils. Pas de modèle de cabinet en dur : le modèle Notion appartient au cabinet.
42. **PDF à remplir** : un PDF avec, sous chaque point, un champ de réponse que le client remplit dans Acrobat ou Aperçu, et une case « joint ». Le client renvoie le PDF rempli. Il faut une brique d'écriture PDF avec formulaires (bibliothèque libre de type pdf-lib, mise dans vendor/), à vérifier.
43. **Mail** : objet « DÉNOMINATION - Préparation de votre bilan AAAA » (ou « - Points en suspens au JJ/MM/AAAA » en tenue), corps type de la page Notion avec civilité, exercice et date de retour remplis. Liste incluse dans le corps en texte simple, ou jointe (Word ou PDF). Boutons « Copier l'objet », « Copier le mail », comme dans Recommandations.

## 50. Questions ouvertes pour Simon

51. Nom de l'outil et adresse : « Points en suspens » (points-suspens.html) ?
52. Gratuit ou PRO ? Recommandations est PRO.
53. Les onglets BIC, SCI, et les cycles Personnel et État sont vides : à compléter par Simon, ou par une proposition à valider ?
54. Pont avec la Revue des tiers : les points « Merci de répondre aux questions formulées sur les éditions des comptes fournisseurs / clients ouverts » pourraient joindre directement le PDF de la Revue des tiers.
55. Le PDF à remplir est-il prioritaire sur le Word, ou l'inverse ?

## 60. Étapes proposées

61. Données : `points-suspens-donnees.js`, la bibliothèque (contexte, profil, cycle, texte, sous-points, champs).
62. Page : composition, liste en direct, mail. Mes dossiers.
63. Sorties : Word, puis PDF à remplir.
64. Suivi et relance.
65. Avant chaque étape : avis des deux agents (ergonomie et fluidité), puis validation de Simon en local.
