# ACD PAIE - Version du 22 décembre 2025

- Rubrique : ACD PAIE > Lisez-moi > Version 25
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/32159865404690-ACD-PAIE-Version-du-22-d%C3%A9cembre-2025
- Mis à jour : 2025-12-29

---

![](https://assistance.suiteexpert.fr/hc/article_attachments/32159865403538)

Cette page informe des dernières évolutions d'**ACD PAIE**. Cette mise à jour fait suite à la [version du 26 novembre 2025](<https://assistance.suiteexpert.fr/hc/fr/articles/31379853022866>).

Les numéros de version pour chaque module sont les suivants :

  * **Tableau de bord** : 25.0.1.8
  * **i-Paie** : 25.12.33.16
  * **ACDPaieService** : 25.0.0.39



## Informations à ne pas manquer

### DSN

Nos programmes ont été mis à jour afin de tenir compte de l’actualisation de la nomenclature du **28 octobre 2025**.

## Évolutions apportées au programme

La liste déroulante ci-dessous présente les nouvelles évolutions **ACD PAIE** réparties selon ces 3 thèmes distincts : **Évolutions légales et conventionnelles** , **Tableau de bord** et**i-Paie**.

## Évolutions légales et conventionnelles

### Nouveautés

#### Grilles de salaires

Les grilles de salaires de la **CCN 1979** \- **Hôtels, cafés, restaurants (HCR)** ont été mises à jour.

### Corrections

#### Majoration Heures de nuit

La majoration **Heures de nuit exceptionnelles taux 10 %** est maintenant prise en compte dans le calcul des provisions de congés payés.

## Tableau de bord

### Corrections

#### DSN Annule et remplace

Dans le cas où une **DSN Arrêt de travail** était annulée et remplacée à plusieurs reprises, avec des modifications de date et de statut, la **DSN Annule et remplace** ne pouvait plus s'ouvrir.

#### Édition du bulletin de salaire

Le code de l'établissement n'apparaît plus sur le bulletin de paie du salarié.

#### Édition du Tableau des charges

Une correction a été apportée pour que la **retraite supplémentaire** présente sur le bulletin apparaisse dans l'édition du **Tableau des charges**.

#### Édition de la Fiche individuelle

L'édition de la **Fiche individuelle** comporte désormais uniquement les informations relatives à la période sélectionnée.

## i-Paie

### Nouveautés

#### Gestion des heures

La gestion des heures a été repensée pour rendre son utilisation plus fluide, simplifier le paramétrage et offrir une expérience plus intuitive. Elle s’effectue désormais depuis le menu **Entreprise** \- **Paramétrages** \- **Heures** et s’applique par défaut au niveau de l’entreprise, tout en permettant une personnalisation pour chaque établissement.  
  
Le paramétrage est structuré en deux parties principales : **Heures** et **Majorations** , avec une troisième catégorie **Public fragile** disponible en fonction de la **Convention collective**.

Le paramétrage des taux est unifié pour les **heures supplémentaires structurelles** et **exceptionnelles** , facilitant ainsi leur gestion.  
Il est également possible d’activer les **Repos compensateurs** pour les **heures supplémentaires** , afin de choisir le type de compensation applicable.  
Les majorations conventionnelles sont maintenant visibles dans la section **Majorations** , avec la possibilité de créer des majorations personnalisées pour la **nuit** , le **dimanche** ou les **jours fériés** selon les besoins.  
  
Le tableau des **Variables à saisir** , disponible dans les**Variables de paie** a également été revu pour proposer l'ensemble des colonnes sans activation préalable depuis les **Paramètres**.

### Corrections

#### Entreprise

**Création/Modification d'un avantage en nature logement**  
Le bouton **Enregistrer** est de nouveau fonctionnel.

#### Contrat du salarié

**Horaires**  
Le **Total** des **Heures théoriques** ne se calculait pas toujours correctement en cas d'horaires personnalisés.  
De même, les colonnes **Chômé hebdo** et **Repos hebdo** ne permettaient plus de cocher un autre jour que le **lundi**.  
Une correction a également été apportée pour qu'il soit possible de saisir une heure de fin de matinée différente de**12h** lorsqu'aucun horaire n'est défini l'après-midi.

**Organismes**  
À la création d'un **avenant** , le salarié n'était pas automatiquement affecté à l'organisme complémentaire alors que l'adhésion était bien indiquée sur le contrat initial.

**Salaire de base**  
Dans le cas d'un apprenti, lorsque le **Nombre de décimales** était modifié, celui-ci impactait le taux indiqué dans le champ **% du SMIC** au lieu d'affecter uniquement le **Taux horaire contractuel** , pouvant entraîner des erreurs de calcul.  
De même, lors de la saisie du **% du SMIC** , le **Montant du salaire mensuel** ainsi que le **Taux horaire contractuel** se complétaient automatiquement, générant le message "**Le taux et le montant ne peuvent être tous deux renseignés** " à l'enregistrement des données.

#### Variables

**Création d'un évènement**  
Lorsque le**Libellé sur le bulletin** était modifié, celui-ci n'était pas toujours conservé.

**Variables à saisir**  
À la création d'une **Prime** ou d'une **Règle d'usage** , les libellés personnalisés des éléments**À saisir dans les variables** sont désormais correctement repris dans les**Variables à saisir**.

#### Affectation des salariés/contrats

Le **NIC** et le **Nom de l'établissement** sont maintenant indiqués dans la fenêtre d'**Affectation des salariés/contrats**.
