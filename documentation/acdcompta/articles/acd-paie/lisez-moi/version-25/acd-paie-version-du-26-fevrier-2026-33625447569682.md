# ACD PAIE - Version du 26 février 2026

- Rubrique : ACD PAIE > Lisez-moi > Version 25
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/33625447569682-ACD-PAIE-Version-du-26-f%C3%A9vrier-2026
- Mis à jour : 2026-03-05

---

![](https://assistance.suiteexpert.fr/hc/article_attachments/33763020560018)

Cette page informe des dernières évolutions d'**ACD PAIE**. Cette mise à jour fait suite à la [version du 16 février 2026](<https://assistance.suiteexpert.fr/hc/fr/articles/33418618004242>).

Les numéros de version pour chaque module sont les suivants :

  * **Tableau de bord** : 25.0.3.3
  * **i-Suite Expert** : 25.16.41.21
  * **ACDPaieService** : 25.0.0.51



## Informations à ne pas manquer

### OD de salaires

La gestion des **OD de salaires** est à présent intégrée dans **ACD PAIE** , permettant leur gestion sur vos dossiers.

## Liste des évolutions

La liste déroulante ci-dessous présente les nouvelles évolutions **ACD PAIE** réparties selon ces 3 thèmes distincts : **Évolutions légales et conventionnelles** , **Tableau de bord** et**i-Paie**.

## Évolutions légales et conventionnelles

### Nouveautés

#### Grilles de salaires

Les grilles de salaires des **CCN** suivantes ont été mises à jour :

![](https://assistance.suiteexpert.fr/hc/article_attachments/33763020562194)

### Corrections

#### Déclaration des cotisations conventionnelles - Dialogue social et formation continue

Le taux des cotisations collectées par l'**URSSAF** correspondant aux **CTP 844** \- **Conventionnelle Dialogue social** et **845** \- **Conventionnelle Formation professionnelle** est à présent correctement pris en compte dans le fichier **DSN**.

#### Indemnité Congés payés

En présence d'une **prime d'habillement** , le calcul de l'**Indemnité CP** ne s'effectuait pas correctement, se basant uniquement sur la prime au lieu du **Salaire brut**.

## Tableau de bord

### Corrections

#### DSN mensuelle

Le code **002 - Salaire brut servant aux calculs des droits de l'Assurance chômage** n'était pas correctement déclaré en **DSN**(**Versements du salarié** \- onglet **Rémunération**), lorsqu'une indemnité de rupture était versée.

#### DSN Signalement reprise suite à un arrêt de travail

**Contacts chez le déclaré**  
Seuls les contacts de types **01 - Contact chez le déclaré pour les IJ** et **09 - Contact chez l'établissement centralisateur pour les IJ** sont maintenant repris dans les **DSN Signalement reprise suite à un arrêt de travail**.

## i-Paie

### Améliorations

#### Entreprise

**Organisme complémentaire**

  * **Détail des cotisations**  
Afin de permettre l'application du taux réduit du **forfait social** à **16 %** , une nouvelle option **Forfait social 16 %** est désormais disponible pour les cotisations de type **Retraite supplémentaire**.  
L'option apparaît une fois la case **Forfait social** activée.




### Corrections

#### Salariés

**Liste des salariés**  
Le filtre **Sans contrat actif** , permettant de visualiser la liste des salariés sortis, est désormais fonctionnel.

#### Variables

**Planning**  
Si un salarié sortait sur la période en cours, il n'était plus possible d'accéder à son planning, et le message suivant se produisait : "**Erreur lors de la récupération des informations du planning de l'établissement. La référence d'objet n'est pas définie à une instance d'un objet.** ".
