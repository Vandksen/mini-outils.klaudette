# Prompt – Mini-outil : export des écritures en copier-coller vers plusieurs logiciels comptables

## Contexte

Le mini-outil génère des écritures comptables (par exemple les charges d'abonnements) que le collaborateur copie depuis l'outil (ou depuis Excel) puis colle directement dans le logiciel de production comptable.
Aujourd'hui, la sortie est au format ACD Compta (ComptabilitéExpert – CADOR). Je veux que l'outil puisse produire le même jeu d'écritures au format copier-coller d'autres logiciels du marché, sans rien changer au calcul des écritures.

**Logiciel et format par défaut : ACD Compta (CADOR).** Les autres formats sont des options.

## Ce que tu dois faire

1. Isoler la génération des écritures dans un modèle interne neutre (une ligne par mouvement) :
   `date` (date), `journal` (texte), `piece` (texte), `compte` (texte), `libelle` (texte), `debit` (nombre ≥ 0), `credit` (nombre ≥ 0).
2. Ajouter un sélecteur « Logiciel cible » avec ces valeurs, dans cet ordre, **ACD Compta présélectionné** et mémorisé si l'outil sait déjà garder un réglage :
   - ACD Compta (CADOR) – par défaut
   - CEGID LOOP
   - SAGE Génération Experts (ex-COALA)
   - AGIRIS ISACOMPTA
3. Écrire un « formateur » par logiciel qui transforme le modèle interne en texte prêt à coller, selon les spécifications ci-dessous.
4. Afficher sous le résultat un encadré « Comment coller dans [logiciel] » avec les étapes propres au logiciel choisi.
5. Garder un bouton « Copier » qui met le texte dans le presse-papier.

## Règles communes à tous les formats

- Séparateur de colonnes : **tabulation** ; une ligne par mouvement ; fin de ligne Windows (CRLF).
- Dates au format **JJ/MM/AAAA**.
- Montants : virgule décimale, sans séparateur de milliers ni symbole €, jamais de montant négatif (un montant négatif passe dans l'autre colonne). Jamais un débit et un crédit non nuls sur la même ligne.
- Libellés et n° de pièce en texte simple : pas de tabulation, pas de retour à la ligne, pas d'espace en fin de champ.
- Aucune formule : on colle des valeurs.
- Contrôle bloquant avant affichage : chaque pièce est équilibrée (total débit = total crédit au centime près, calculé, pas arrondi à l'œil). Si une pièce est déséquilibrée, l'afficher en erreur et ne pas proposer la copie.

## Spécifications par logiciel

### 1. ACD Compta / ComptabilitéExpert – CADOR (défaut)

Format actuel de l'outil, à conserver à l'identique : 8 colonnes, **avec** la ligne d'en-tête.

| # | En-tête | Contenu |
|---|---|---|
| 1 | Date | JJ/MM/AAAA |
| 2 | Numéro de pièce | identique sur toutes les lignes de la pièce |
| 3 | Comptes | compte général sur 6 chiffres ou code tiers existant (ex. FEDENREDFRAN) |
| 4 | Libellé | en principe identique sur toutes les lignes (nom du tiers) |
| 5 | *(vide)* | toujours vide |
| 6 | *(FAUX)* | toujours `FAUX` |
| 7 | Débit | `0` si la ligne est au crédit (jamais vide) |
| 8 | Crédit | `0` si la ligne est au débit (jamais vide) |

- Montants sans zéro inutile (`15,2` et non `15,20`).
- Ligne du compte de tiers en premier, puis charges / produits / TVA / trésorerie.
- Le journal ne figure pas dans le texte : il est choisi dans ACD avant de coller.

Exemple :
```
Date	Numéro de pièce	Comptes	Libellé		FAUX	Débit	Crédit
19/10/2026	Z26MA05413155	FEDENREDFRAN	Edenred France		FAUX	0	19,35
19/10/2026	Z26MA05413155	627600	Edenred France		FAUX	3,46	0
19/10/2026	Z26MA05413155	511400	Edenred France		FAUX	15,2	0
19/10/2026	Z26MA05413155	445660	Edenred France		FAUX	0,69	0
```

### 2. CEGID LOOP

Collage par Ctrl+V dans l'écran de saisie. LOOP rapproche les colonnes **par leur titre**, qui doit être identique au titre de la colonne dans l'écran de saisie (l'ordre des colonnes est libre).

- **Avec** ligne d'en-tête : `Date`, `Compte`, `Libellé`, `Débit`, `Crédit` (orthographe et accents exacts).
- Ne pas ajouter d'autre colonne tant que son titre exact dans l'écran de saisie LOOP n'a pas été vérifié (la colonne pièce/référence est à confirmer sur un vrai dossier avant de l'activer, derrière une option).
- Colonne vide quand il n'y a pas de montant (pas de `0`), comme dans l'exemple de l'éditeur.
- Le journal et le mois sont choisis dans LOOP avant de coller : **générer un bloc par couple journal + mois** si les écritures en couvrent plusieurs, avec un titre « Journal X – mois MM/AAAA » au-dessus de chaque bloc.

Exemple :
```
Date	Compte	Libellé	Débit	Crédit
30/06/2026	64110000	Journal de paie	11834,61	
30/06/2026	42100000	Journal de paie		9236,5
```

Étapes à afficher : vérifier que les dates sont dans la période ouverte et que les comptes existent dans LOOP (sinon LOOP propose de les créer : répondre Oui) ; Comptabilité > Saisie ; choisir le journal (ex. OD) et le mois ; Ctrl+V ; compléter si besoin puis sauvegarder (Ctrl+S).

### 3. SAGE Génération Experts (ex-COALA)

Menu **Utilitaires > Coller les lignes du presse-papier**. Ordre des colonnes **imposé**, **sans** ligne d'en-tête (l'éditeur précise de ne pas copier les titres).

| Col. | Contenu | Format |
|---|---|---|
| A | Date | JJ/MM/AAAA |
| B | Code journal | texte |
| C | Compte | texte |
| D | N° de pièce | **aucun caractère spécial** (supprimer `/ - _ . #` etc.) |
| E | Libellé | texte |
| F | Débit | numérique |
| G | Crédit | numérique |
| H | Monnaie | toujours `E` (euro) |

- Ne pas générer les colonnes I, J, K (échéances, analytique, lettrage) : l'éditeur ne précise pas leur contenu exact.
- **Trier les lignes par date puis par journal.**
- Contrôle supplémentaire : équilibre **par journal et par mois** (en plus de l'équilibre par pièce).
- Colonne Débit ou Crédit sans montant : `0`.
- Le code journal est obligatoire : s'il manque dans le modèle interne, demander à l'utilisateur de le saisir avant de générer.

Exemple :
```
19/10/2026	OD	627600	Z26MA05413155	Edenred France	3,46	0	E
```

Étapes à afficher : ouvrir la production comptable du dossier et l'exercice concerné ; copier les lignes (sans titres) ; Utilitaires > Coller les lignes du presse-papier ; répondre Oui à l'import du lettrage seulement si le fichier en contient.

### 4. AGIRIS ISACOMPTA

Assistant d'import (« Import tableur universel ») : on colle les données dans le champ **Presse-papier**, puis on associe chaque colonne à un champ ISACOMPTA. L'ordre est donc libre, mais on fixe un ordre stable pour que le paramétrage de l'assistant puisse être réutilisé.

- **Avec** ligne d'en-tête : `Journal`, `Date`, `Pièce`, `Compte`, `Libellé`, `Débit`, `Crédit`.
- Champs obligatoires pour ISACOMPTA : code journal, date, compte, débit/crédit. Libellé recommandé.
- Séparateur tabulation obligatoire (le collage presse-papier ISACOMPTA l'exige).
- Colonne sans montant : `0`.
- Code journal obligatoire (même règle que SAGE).

Étapes à afficher : ouvrir l'import (Import autre logiciel / tableur universel) ; coller dans le champ Presse-papier ; Suivant ; vérifier ou attribuer l'intitulé de chaque colonne ; Suivant ; contrôler l'import.

## Logiciels volontairement exclus

CEGID QUADRA, MYUNISOFT, PENNYLANE et EBP n'ont pas de collage documenté depuis Excel vers la saisie : ils passent par un import de fichier (ASCII, CSV ou Excel). Ne pas les ajouter au sélecteur. Prévoir seulement un emplacement pour un futur « export fichier ».

## Tests attendus

Avec le jeu d'exemple Edenred ci-dessus (4 lignes, une pièce), produire la sortie dans les 4 formats et vérifier :
1. ACD : la sortie est identique, octet pour octet, à la sortie actuelle de l'outil (non-régression).
2. LOOP : en-têtes exacts et cellules vides à la place des `0`.
3. SAGE : pas d'en-tête, 8 colonnes, `E` en colonne H, n° de pièce sans caractère spécial, lignes triées.
4. ISACOMPTA : 7 colonnes avec en-têtes, journal renseigné.
5. Une pièce volontairement déséquilibrée d'un centime est bloquée dans les 4 formats.
6. Un montant négatif passe dans l'autre colonne.

## À la fin

Résume-moi ce qui a changé dans l'outil, puis liste les points à valider sur un vrai dossier de chaque logiciel. En particulier : le titre exact de la colonne pièce dans LOOP, et le libellé exact du menu d'import presse-papier dans la version ISACOMPTA du cabinet.
