# Sauvegarde sur le poste et dossiers — choix retenus

Journal des décisions prises pour l'enregistrement du contenu des outils, pour pouvoir y revenir.
Première version : 29 novembre 2026 (version 1.37.0 du site). Le plan validé est dans `plan-sauvegarde-dossiers.md`.

## Choix retenus

| Sujet | Choix du 29/11/2026 | Option écartée pour l'instant |
|---|---|---|
| Où sont les données | Dans le navigateur de l'utilisateur (IndexedDB), rien n'est envoyé | Sauvegarde en ligne par compte (Supabase) |
| Qui y a droit | Tout le monde, sans compte | Réservé aux comptes PRO |
| Quand on enregistre | Sur clic du bouton « Enregistrer » | Enregistrement automatique à chaque saisie |
| D'un poste à l'autre | Export et import d'un fichier JSON depuis « Mes dossiers » | Synchronisation |

## Pourquoi

- **Sur le poste** : la promesse « rien n'est envoyé » reste vraie, et aucune donnée de client n'est hébergée (RGPD, secret professionnel).
- **Par bouton** : sur un poste partagé en cabinet, rien n'est gardé à l'insu de l'utilisateur.
- **IndexedDB plutôt que localStorage** : un grand livre collé peut peser plusieurs centaines de Ko.

## Comment ça marche

- `dossiers.js` : stockage, relevé et restauration génériques des champs, boutons « Ouvrir » et « Enregistrer » posés à côté de « Réinitialiser ». Demandé par `commun.js` sur les pages d'outils.
- Une « fiche » = un enregistrement d'un outil : `{ id, dossier, outil, nomOutil, libelle, champs, etat, creeLe, modifieLe }`. Un dossier est le nom que partagent plusieurs fiches.
- La restauration pose les valeurs, envoie les évènements de saisie, puis repose les champs qu'un automatisme de la page a réécrits (par exemple le multiple du taux légal dans Pénalités de retard).
- Une page qui garde un choix hors de ses champs le déclare avec `M.etatDossier({ lit, ecrit })` : TVA de l'année (journaux cochés), Revalorisation de loyer (ligne cochée), Chercheur de combinaisons (combinaison retenue).
- `dossiers.html` : page « Mes dossiers ». `dossiers.css` : styles, à part de `commun.css`.
- Un nouvel outil en profite sans rien faire, tant que ses champs ont un `id`.

## Limites connues

- Les dossiers sont liés à un navigateur et à un poste : effacer les données de navigation les supprime. L'export est la seule sauvegarde.
- Le Mini-scanner n'a pas de bouton (un document déposé, pas de champs).
- Pas d'historique : mettre à jour une fiche remplace son contenu.
- Une fiche enregistrée avec une ancienne version d'un outil se rouvre avec les champs qui existent encore ; un champ ajouté depuis garde sa valeur d'exemple.

## Pistes pour le second temps

- Sauvegarde en ligne par compte, comme fonction PRO, pour retrouver ses dossiers d'un poste à l'autre.
- Ouvrir un dossier entier (tous ses outils) depuis « Mes dossiers ».
- Rappel d'export périodique, historique des versions d'une fiche.
