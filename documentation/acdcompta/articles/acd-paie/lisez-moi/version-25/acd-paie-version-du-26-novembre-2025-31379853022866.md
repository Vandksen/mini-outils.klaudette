# ACD PAIE - Version du 26 novembre 2025

- Rubrique : ACD PAIE > Lisez-moi > Version 25
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/31379853022866-ACD-PAIE-Version-du-26-novembre-2025
- Mis à jour : 2025-12-29

---

![](https://assistance.suiteexpert.fr/hc/article_attachments/31379853019154)

Cette page informe des dernières évolutions d'**ACD PAIE**. Cette mise à jour fait suite à la [version de la mise à jour annuelle 2025](<https://assistance.suiteexpert.fr/hc/fr/articles/30677622039314>).

Les numéros de version pour chaque module sont les suivants :

  * **Tableau de bord** : 25.0.1.6
  * **i-Paie** : 25.11.25.6
  * **ACDPaieService** : 25.0.0.36



## Évolutions apportées au programme

La liste déroulante ci-dessous présente les nouvelles évolutions **ACD PAIE** réparties selon ces 3 thèmes distincts : **Évolutions légales et conventionnelles** , **Tableau de bord** et**i-Paie**.

## Évolutions légales et conventionnelles

### Nouveautés

#### Grilles de salaires

Les grilles de salaires des **CCN** suivantes ont été mises à jour :

![](https://assistance.suiteexpert.fr/hc/article_attachments/31379853019922)

### Corrections

#### Calcul du bulletin

Le calcul de la masse salariale reprenait les données de la période **M-2** plutôt que **M-1** , impactant le déclenchement de la**taxe d'apprentissage**.

#### Avantage en nature Nourriture

Lorsqu'un avantage en nature **Nourriture** était paramétré en **Nombre mensuel** (1 ou 2 par jour), les**jours fériés** étaient intégrés à tort dans le calcul du nombre total d'avantages en nature **Nourriture**.

## Tableau de bord

### Corrections

#### DSN

**Heures d'avenant**  
La gestion des **heures d'avenant** a été revue pour que ces dernières soient correctement renseignées en **DSN**. Elles sont à présent intégrées au **Salaire de base** (**Versements du salarié** \- onglet **Rémunération**), et alimentent désormais le segment **S21.G00.40.013** -**Quotité de travail du contrat**(**Contrat du salarié** \- onglet **Signalétique**).

**Contact émetteur**  
Le **Contact émetteur** est maintenant bien repris en **DSN**.

## i-Paie

### Améliorations

#### Entreprise

**Organismes**  
Le **NIC** a été ajouté devant le nom des établissements afin de pouvoir identifier rapidement chaque site et éviter toute confusion entre les différents établissements.

### Corrections

#### Entreprise

**Épargne salariale**  
À l'ajout d'une **Prime de participation** ou d'une **Prime de Partage de la Valeur** , le bouton **Enregistrer** n'était plus actif, bloquant la création de la prime.

**Règles d'usage**  
Lors de la modification d'une **règle d'usage** , la fenêtre de modification d'une condition restait bloquée.

#### Contrat du salarié

**Emplois multiples**  
Lorsqu'un nouveau contrat est renseigné, le champ **Emplois multiples** s'enregistre désormais correctement dans le **Contrat du salarié**.

**Horaires**  
Dans le cas où de nouveaux **Horaires théoriques** étaient affectés à un salarié, la fiche horaire se réinitialisait automatiquement au modèle par défaut de **35 heures** dès qu’un élément du contrat était modifié.

#### Sortie des salariés

Les compteurs indiquant les salariés sortants sont maintenant fonctionnels.
