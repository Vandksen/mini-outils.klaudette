# ACD PAIE - Version du 6 juillet

- Rubrique : ACD PAIE > Lisez-moi > Version 25
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/36983841211026-ACD-PAIE-Version-du-6-juillet
- Mis à jour : 2026-07-21

---

![](https://assistance.suiteexpert.fr/hc/article_attachments/36983841203858)

Cette page informe des dernières évolutions d'**ACD PAIE**. Cette mise à jour fait suite à la [version du 16 juin 2026](<https://assistance.suiteexpert.fr/hc/fr/articles/36330632784530>).

Les numéros de version pour chaque module sont les suivants :

  * **Tableau de bord** : 25.0.5.8
  * **i-Suite Expert** : 25.25.66.5
  * **ACDPaieService** : 25.0.5.10



## Informations à ne pas manquer

### Fin de maintenance Windows server 2016 et Office 2021

À compter de **janvier 2027** , **Microsoft** ne fournira plus de mises à jour logiciels à partir de **Windows Update** , d'assistance technique ou de correctifs de sécurité pour**Windows Server 2016**.  
De même, la fin du support **Office 2021** est prévue pour **octobre 2026**.

Par conséquent, nous ne pouvons plus maintenir sur le long terme la compatibilité de nos produits avec ces systèmes.

Si vous êtes concernés, nous vous invitons à envisager rapidement l'évolution système de vos postes encore sous **Windows server 2016** vers **Windows Server 2022** (ou version supérieure) et d'effectuer une mise à niveau d'**Office 2021** vers **Microsoft 365**.

Pour rappel : le support **Windows 10** a pris fin en **octobre 2025** et celui de **Windows Server 2012** est arrêté depuis **octobre 2023**.

**Information - Clients des Cabinets sous i-Suite Expert**  
Les clients pour lesquels des modules **i-Suite Expert** ont été activés sont également concernés par la fin de ces supports. Aussi, leurs environnements doivent évoluer pour garantir un bon fonctionnement.

Pour plus d’informations, [cliquez sur ce lien >>>](<https://support.microsoft.com/fr-fr/topic/le-support-de-windows-server-2016-prendra-fin-en-janvier-2027-ffd9e92c-5027-4201-b6e1-ed46f8486b43#:~:text=Le%20support%20de%20Windows%20Server,en%20janvier%202027%20-%20Support%20Microsoft>)

## Liste des évolutions

La liste déroulante ci-dessous présente les nouvelles évolutions **ACD PAIE** réparties selon ces 3 thèmes distincts : **Évolutions légales et conventionnelles** , **Tableau de bord** et**i-Paie**.

## Évolutions légales et conventionnelles

### Nouveautés

#### Grilles de salaires

Les grilles de salaires des **CCN** suivantes ont été mises à jour :

![](https://assistance.suiteexpert.fr/hc/article_attachments/36983867798546)

### Corrections

#### Épargne salariale

**Intéressement / Versements volontaires des salariés / Versements unilatéraux de l'employeur**  
Dans le cas d’un **abondement** vers l’**épargne retraite** (**PERCO** , **PERCOI** , **PERE-CO**) avec un effectif de **50** à **250** salariés, le **forfait social à** **20 %** ne se déclenchait pas sur le bulletin lorsque l’utilisateur activait uniquement l’option **Titres PEA/PME** (menu **Variables** \- **Épargne salariale**).

**Versements volontaires des salariés**

  * **Épargne retraite**




Les montants saisis sur les dispositifs d'épargne **PERCO** , **PERCOI** et **PERE-CO** sont désormais correctement déduits du **net à payer**.

  * **Plans d'épargne PEI et PEG**




Les lignes relatives aux montants saisis pour les épargnes **PEI** et **PEG** n'apparaissaient pas sur le bulletin de salaire, alors que les montants étaient bien pris en compte dans le **net à payer** avant et après impôt.

  * **Prélèvements sociaux sur abondements**




La totalité de l'**abondement** est maintenant soumise à la **CSG** / **CRDS** sur les **revenus non imposables** pour le **PEI** , le **PEG** , le **PERCOI** et le **PERE-CO**.

#### Avantages en nature Nourriture

Lorsque la contribution du salarié est supérieure au montant de l'**avantage en nature** , la part excédentaire est désormais indiquée en bas de bulletin.

#### Primes

En cas d'absence du salarié, la proratisation d'une prime s'applique à présent uniquement lorsque la case correspondante a été préalablement activée (**Absences** ou **Entrées/Sorties** en cours de période) au niveau du**Paramétrage des règles d'usage**(menu **Entreprise** \- **Règles et primes**). De même, si le salarié a été absent et qu'il dispose d'un **Temps partiel thérapeutique** , la proratisation de la prime n'est plus doublée à tort.

#### Compteur de congés payés

Lorsque le dossier était paramétré en **jours ouvrés** , les demi-journées **Matin****** prises par le salarié étaient décomptées sur la ligne **En cours****** plutôt que sur la ligne **N**.

#### Calcul de l'absence

Suite à la migration d'un dossier, les absences saisies en **M-1** pour un **apprenti****** sont à présent calculées sur le **Taux effectif****** du******salaire de base** et non plus sur le **SMIC**.

## Tableau de bord

### Corrections

#### Génération des virements des salaires

Dans le cas où un virement est à **0** , la ligne de génération est désormais grisée afin d'éviter tout rejet du fichier de virement par la banque.

#### DSN Arrêt de travail

Lorsqu'un arrêt maladie était saisi sur la période **M+1** , le message "**index de liste hors limite. TListeEntitreAcdPaie********est vide.** " se produisait à l'ouverture de la **DSN Arrêt de travail**.

## i-Paie

### Corrections

#### Migration dossier Salaire Expert vers ACD PAIE

Les données du dirigeant sont désormais correctement reprises dans **ACD PAIE**.  
Une correction a également été apportée afin que le programme tienne compte des plannings personnalisés existants lors de la migration et respecte les paramétrages horaires d'origine des salariés.

#### Contrat du salarié

**Organismes**  
À la création d'un nouveau contrat, celui-ci est maintenant automatiquement affecté à la caisse de retraite du dossier.
