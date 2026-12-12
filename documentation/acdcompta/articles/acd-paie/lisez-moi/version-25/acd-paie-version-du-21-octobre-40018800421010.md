# ACD PAIE - Version du 21 octobre

- Rubrique : ACD PAIE > Lisez-moi > Version 25
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/40018800421010-ACD-PAIE-Version-du-21-octobre
- Mis à jour : 2026-10-26

---

![](https://assistance.suiteexpert.fr/hc/article_attachments/40018800418962)

Cette page informe des dernières évolutions d'**ACD PAIE**. Cette mise à jour fait suite à la [version du 1er octobre 2026](<https://assistance.suiteexpert.fr/hc/fr/articles/39387026252178>).

Les numéros de version pour chaque module sont les suivants :

  * **Tableau de bord** : 25.0.8.7
  * **i-Suite Expert** : 25.30.80.7
  * **ACDPaieService** : 25.0.8.7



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

![](https://assistance.suiteexpert.fr/hc/article_attachments/40018800419474)

### Améliorations

#### Contrats aidés

Le calcul de l’ancienneté des******contrats aidés****** reprend désormais le nombre réel de mois de formation acquis par le salarié, sans comptabiliser le mois en cours.

### Corrections

#### Bulletin de régularisation

**Cumul des trop-perçus**  
Dans le cas où plusieurs **bulletins de régularisation****** successifs comportent une ligne de trop-perçu, les montants à récupérer se cumulent à présent d’un bulletin à l’autre.

#### Congés payés

**Décompte des jours fériés chômés**  
Lors de la prise de **congés payés** , les jours fériés tombant sur un jour chômé hebdomadaire ne sont plus décomptés du nombre de jours de congés pris.

**Décompte des samedis**  
En cas de congés payés à cheval sur deux mois, les samedis sont maintenant décomptés sur le mois auquel ils sont rattachés.

#### Calcul des indemnités de congés payés et rappels

Diverses corrections ont été apportées au calcul des **indemnités de congés payés****** et des **rappels****** associés, notamment lors de la bascule de la **période de référence** ou de la sortie d'un salarié.

#### Règles d'usage

Lorsqu'une **règle d'usage** prévoyait un prorata pour les salariés à **temps partiel** , le calcul du **SMIC corrigé****** à la suite d'une absence reprenait à tort le montant de la prime temps plein.

## Tableau de bord

### Corrections

#### DSN

**Affiliation à un organisme complémentaire**  
Lorsqu'un salarié est affilié à un******organisme complémentaire** et que son bulletin est à **0** , les informations relatives à son affiliation sont désormais reprises en **DSN******(**Versements du salarié** \- onglet **Base assujettie**), sous les codes suivants :  
\- **31****** \- **Éléments de cotisation Prévoyance, Santé, retraite supplémentaire** avec un montant à **0******(segments **S21.G00.78.001** et **S21.G00.78.004**).  
\- **23****** \- **Sans composant de base assujettie en paie** \- Montant à **0******(segments **S21.G00.79.001** et **S21.G00.79.004**).  
\- **059****** \- **Cotisation individuelle Prévoyance Assurance Mutuelle** **pour la période de l'affiliation** \- Montant à **0******(segments******S21.G00.81.001****** et **S21.G00.81.004**).  
L'affiliation est également alimentée au niveau du **Contrat du salarié** \- onglet **Organisme****** sous le segment **S21.G00.70** \- **Affiliation Prévoyance**.

**Fin d'adhésion à un organisme complémentaire**  
Les adhésions à un **organisme complémentaire** dont la date de fin est atteinte ne sont maintenant plus transmises en **DSN**.

**Salariés Cadres / Agents de maîtrise**  
Dans le cas où un salarié était paramétré avec un **Code statut catégoriel 02** \- **Extension cadre pour retraite complémentaire** , le **Composant de base assujettie****** n'était pas alimenté en **DSN******(**Versements du salarié** \- onglet **Base assujettie**).

## i-Paie

### Améliorations

#### Enregistrement des données

Les messages de confirmation d'enregistrement ont été supprimés afin de fluidifier la navigation et de limiter les informations affichées à l’écran. Seuls les messages d’information et d’alerte nécessitant une attention particulière sont conservés.

#### Entreprise

**Règles d'usage**

  * **Mode de calcul**  
Une **prime d'ancienneté** peut désormais être paramétrée avec un **montant fixe**.




#### Salariés

**Horaires**  
Lorsque la **Modalité d'exercice du temps de travail****** est définie à **99****** \- **Salarié non concerné** , l'option **Ignorer le contrôle du SMIC** , disponible au niveau du******Salaire de base** , s'active maintenant automatiquement.

**Organismes**  
Les **Organismes complémentaires** dont les adhésions sont arrivées à échéance ne sont à présent plus proposées dans les **Organismes****** du **Salarié****** à compter de la période suivante.

#### Variables

**Scénario de fin de contrat**  
Dans le cas où un contrat d'apprentissage prend fin avec le motif **034****** \- **Fin de période d'essai à l'initiative de l'employeur** , le **Préavis****** est désormais automatiquement renseigné en **090****** \- **Pas de clause de préavis applicable**.

### Corrections

#### Entreprise

**Frais professionnels - Autres**  
Après enregistrement d'un **frais professionnel** paramétré au **réel** , le **Type de frais** \- **Réel****** n'était pas conservé.

#### Salariés

**Situation fiscale**  
Les taux de******prélèvement à la source** sont désormais affichés par ordre chronologique en fonction de la **Date de validité**.

**Saisie en lot**  
Le bouton **Valider****** est de nouveau fonctionnel.

**Horaires**  
Le **Nombre de jours annuels** peut maintenant être modifié pour les salariés à **temps plein** en******forfait jours** , en cas d'**horaires personnalisés**.

**Compteurs**  
Des corrections ont été apportées à l'affichage des **taux journaliers** et des **provisions pour congés payés** , notamment lors du changement de******période de référence**.

**Rémunération des apprentis**  
Les grilles de salaire des **apprentis****** ont été ajustées afin que les taux de rémunération soient également appliqués aux apprentis âgés de moins de **16 ans**.

#### Variables

**Simulation du bulletin**  
Lors du calcul du bulletin, le message "**Division par zéro** " se produisait pour les contrats paramétrés en **Formateur occasionnel**.  
Le message apparaissait également dans le **Tableau de bord** , sur la ligne du salarié concerné.
