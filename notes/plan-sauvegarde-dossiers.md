# Plan — Sauvegarde sur le poste et gestion de dossiers

## Contexte

Aujourd'hui, tout ce qu'on saisit dans un outil disparaît à la fermeture ou au rechargement de la page. Simon veut que l'utilisateur puisse **enregistrer le contenu d'un outil dans un dossier (client), le rouvrir plus tard et gérer ses dossiers**.

Décisions prises :
- **Sur le poste uniquement** : les données restent dans le navigateur, rien n'est envoyé. La promesse « Calcul effectué dans votre navigateur, rien n'est envoyé » reste vraie. La sauvegarde en ligne (Supabase) viendra plus tard, comme fonction PRO.
- **Ouverte à tous**, sans compte.
- **Enregistrement par bouton**, jamais automatique (poste partagé en cabinet).

Résultat attendu : sur chaque outil, deux boutons « Enregistrer » et « Ouvrir » ; une page « Mes dossiers » pour retrouver, renommer, supprimer, exporter et importer.

## Ce qui existe déjà et qu'on réutilise

- `reinitialisation()` — [commun.js:1076](commun.js) : relève et remet les valeurs de tous les champs (`#contenu input, select, textarea`), envoie `mini-outils-reinitialise` puis `input`/`change`. C'est le modèle du moteur de sauvegarde, et sa barre (`.barre` du premier panneau, bouton `#reinit`) accueillera les nouveaux boutons.
- `remplitChamp()` / `recoitScanner()` — [commun.js:1599-1632](commun.js) : remplissage d'un champ par son `id` puis évènements, appliqué au `DOMContentLoaded` **après** le relevé des valeurs de départ. Même ordre à respecter pour ouvrir une fiche depuis « Mes dossiers ».
- `segments()` — [commun.js:1521](commun.js) : suit le `select` dès qu'on lui envoie `input`/`change`. Rien à faire de plus.
- `confirmer()` — [commun.js:716](commun.js) et les fenêtres de la pile (`listePile`, [commun.js:758](commun.js)) : boîtes de dialogue maison à reprendre pour « Enregistrer », « Ouvrir » et les suppressions.
- Les tableaux `PRODUCTION`, `REVISION`, `ANALYSE`, `DASHBOARD` — [commun.js:33-82](commun.js) : donnent le nom de l'outil d'une page.
- 16 outils sur 24 ont déjà un champ `#dossier` : il sert de nom de dossier proposé.

Constats qui cadrent le travail : aucun outil n'a de lignes ajoutées dynamiquement (tous les champs sont fixes dans le HTML) ; aucune sérialisation des champs n'existe encore ; aucun usage d'IndexedDB.

## Conception

### 1. Stockage : IndexedDB

Nouveau fichier **`dossiers.js`** (module `window.MiniDossiers`), chargé par `commun.js` sur les pages d'outils et sur `dossiers.html` (injection d'une balise `script`, pour ne pas retoucher les 24 pages).

IndexedDB plutôt que `localStorage` : un grand livre ou un relevé collé peut peser plusieurs centaines de Ko, et `localStorage` plafonne à environ 5 Mo au total.

Base `mini-outils`, magasin `fiches`, une fiche par enregistrement :

```
{ id, dossier, outil ("penalites-retard.html"), nomOutil, libelle (facultatif),
  champs: { idDuChamp: valeur | true/false }, etat: { … }, creeLe, modifieLe }
```

Un « dossier » est simplement le nom partagé par plusieurs fiches (index sur `dossier` et sur `outil`) : pas de table à part, donc renommer un dossier = réécrire ce nom sur ses fiches.

API : `enregistre(fiche)`, `lit(id)`, `liste({ outil, dossier })`, `supprime(id)`, `renommeDossier(ancien, nouveau)`, `exporte(dossier?)`, `importe(json)`.

Si IndexedDB est indisponible (navigation privée de certains navigateurs), les boutons ne s'affichent pas.

### 2. Moteur générique de relevé et de restauration (dans `dossiers.js`)

**Relevé** : tous les champs de `#contenu` qui ont un `id`, sauf `type=file` et `type=password` ; `checked` pour les cases, `value` sinon (les dates telles qu'affichées, `JJ/MM/AAAA`).

**Restauration**, en trois temps, pour neutraliser les automatismes des pages :
1. poser toutes les valeurs sans évènement ;
2. envoyer `input` (et `change` pour les listes et cases), comme `reinitialisation()` ;
3. comparer chaque champ à la valeur enregistrée : s'il a été réécrit par un automatisme, le reposer et n'envoyer que `input`.

Le temps 3 règle les cas repérés : `proposeMultiple` de [penalites-retard.html](penalites-retard.html) qui écrase « Multiple du taux légal » au changement de client, et les changements de nature de [interets-courus.html](interets-courus.html) et [analyse-achats.html](analyse-achats.html) qui remplacent l'exemple collé.

**État hors des champs** : trois pages gardent un choix dans une variable, pas dans un champ. Elles déclarent un petit crochet `M.etatDossier({ lit, ecrit })`, appelé après la restauration des champs :
- [tva-annee.html](tva-annee.html) : `choix` (journaux cochés) ;
- [revalorisation-loyer.html](revalorisation-loyer.html) : `coche` (ligne retenue) ;
- [combinaisons.html](combinaisons.html) : `choisie` (combinaison retenue).

Exclu : [mini-scanner.html](mini-scanner.html) (un document déposé, aucun champ à garder).

### 3. Sur chaque outil : « Enregistrer » et « Ouvrir »

Deux boutons ajoutés dans la barre du premier panneau, à côté de « Réinitialiser » (créés par `dossiers.js`, pas dans le HTML des pages).

- **Enregistrer** : fenêtre avec le nom du dossier (prérempli par `#dossier`, liste des dossiers existants proposée) et un libellé facultatif (« Clôture 2026 »). Si la fiche ouverte vient d'un enregistrement : choix « Mettre à jour » ou « Enregistrer une copie ».
- **Ouvrir** : fenêtre listant les fiches de cet outil, les plus récentes d'abord, avec recherche par dossier ; un clic restaure. Lien « Tous mes dossiers ».
- Un rappel discret du dossier ouvert (« Dossier : Restaurant MIRABELLE · enregistré le 29/11/2026 ») près des boutons ; « Réinitialiser » revient toujours aux données d'exemple et efface ce rappel.

### 4. Page « Mes dossiers » — nouveau `dossiers.html`

- Entrée « Mes dossiers » dans le menu, sous « Connexion » ([commun.js](commun.js), fonction `menu()`).
- Liste des dossiers, chacun dépliable sur ses fiches (outil, libellé, date de modification).
- Actions : ouvrir une fiche (va sur l'outil avec `?fiche=<id>`, restaurée au chargement comme le fait `recoitScanner`), renommer un dossier, supprimer une fiche ou un dossier (avec `confirmer()`).
- **Exporter** un dossier ou tout, en un fichier `mini-outils-dossiers-AAAA-MM-JJ.json` ; **Importer** un tel fichier (fusion par `id`, la fiche la plus récente l'emporte). C'est le moyen de passer d'un poste à l'autre et de se protéger d'un effacement.
- Encart d'avertissement : les dossiers sont gardés dans ce navigateur, sur ce poste ; effacer les données de navigation les supprime ; pensez à exporter. Demande de stockage durable (`navigator.storage.persist()`) au premier enregistrement.

### 5. Raccords

- [sw.js](sw.js) : ajouter `dossiers.js` et `dossiers.html` à `FICHIERS`, augmenter `VERSION`.
- [commun.js](commun.js) / [version.json](version.json) / [versions.html](versions.html) : version **1.37.0** et bloc de version.
- [commun.css](commun.css) : styles des deux fenêtres et de la page (en reprenant ceux de la pile).
- [mentions-legales.html](mentions-legales.html) : paragraphe « Dossiers enregistrés » — gardés dans le navigateur, jamais transmis ; le paragraphe actuel dit que les saisies « disparaissent à la fermeture », à nuancer.
- `dossiers.html` en `noindex`, hors [sitemap.xml](sitemap.xml).
- `notes/` : une note des choix (sur le poste, ouvert à tous, bouton), comme pour la gestion des accès.

## Ordre de réalisation

1. `dossiers.js` : stockage IndexedDB + relevé/restauration générique.
2. Boutons et fenêtres « Enregistrer » / « Ouvrir » sur les outils.
3. Crochets `etatDossier` dans les trois pages à état hors champs.
4. `dossiers.html` et entrée de menu ; export et import.
5. Raccords (cache, version, mentions légales, notes).

## Vérification

Site lancé en local (`python3 -m http.server 8765`, voir la mémoire « Aperçu local »), dans le navigateur :

- **Aller-retour simple** : sur [indemnites-km.html](indemnites-km.html), modifier les champs, enregistrer, recharger la page, ouvrir : mêmes champs, même résultat, mêmes écritures.
- **Automatismes** : sur [penalites-retard.html](penalites-retard.html), client professionnel avec un multiple de 4 ; après réouverture, le multiple vaut toujours 4. Sur [interets-courus.html](interets-courus.html) et [analyse-achats.html](analyse-achats.html), le contenu collé et la nature reviennent tels quels.
- **État hors champs** : journaux cochés de [tva-annee.html](tva-annee.html), ligne retenue de [revalorisation-loyer.html](revalorisation-loyer.html), combinaison de [combinaisons.html](combinaisons.html).
- **Gros contenu** : un collage de plusieurs centaines de Ko s'enregistre et se rouvre.
- **Mes dossiers** : ouvrir depuis la page, renommer, supprimer, exporter puis importer dans une autre fenêtre de navigation (profil vide) et retrouver les fiches.
- **Réinitialiser** ramène bien les données d'exemple après une ouverture.
- **Sans IndexedDB** : les boutons n'apparaissent pas et l'outil fonctionne comme avant.
- Aucune erreur dans la console sur les 24 pages d'outils ; aucune requête réseau lors d'un enregistrement.

## Hors périmètre (second temps)

Sauvegarde en ligne par compte (fonction PRO), partage d'une fiche par lien, enregistrement automatique, historique des versions d'une fiche.
