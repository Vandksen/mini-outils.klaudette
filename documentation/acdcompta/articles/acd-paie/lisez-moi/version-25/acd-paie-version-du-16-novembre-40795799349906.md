# ACD PAIE - Version du 16 novembre

- Rubrique : ACD PAIE > Lisez-moi > Version 25
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/40795799349906-ACD-PAIE-Version-du-16-novembre
- Mis à jour : 2026-11-19

---

![](https://assistance.suiteexpert.fr/hc/article_attachments/40795814197010)

Cette page informe des dernières évolutions d'**ACD PAIE**. Cette mise à jour fait suite à la [version du 21 octobre 2026](<https://assistance.suiteexpert.fr/hc/fr/articles/40018800421010>).

Les numéros de version pour chaque module sont les suivants :

  * **Tableau de bord** : 25.0.9.1
  * **i-Suite Expert** : 25.31.81.10
  * **ACDPaieService** : 25.0.9.3



## Informations à ne pas manquer

### Fin de maintenance Windows server 2016 et Office 2021

À compter de **janvier 2027** , **Microsoft** ne fournira plus de mises à jour logiciels à partir de **Windows Update** , d'assistance technique ou de correctifs de sécurité pour**Windows Server 2016**.  
De même, le support **Office 2021** a pris fin en **octobre 2026**.

Par conséquent, nous ne pouvons plus maintenir sur le long terme la compatibilité de nos produits avec ces systèmes.

Si vous êtes concernés, nous vous invitons à envisager rapidement l'évolution système de vos postes encore sous **Windows server 2016** vers **Windows Server 2022** (ou version supérieure) et d'effectuer une mise à niveau d'**Office 2021** vers **Microsoft 365**.

Pour rappel : le support **Windows 10** a pris fin en **octobre 2025** et celui de **Windows Server 2012** est arrêté depuis **octobre 2023**.

**Information - Clients des Cabinets sous i-Suite Expert**  
Les clients pour lesquels des modules **i-Suite Expert** ont été activés sont également concernés par la fin de ces supports. Aussi, leurs environnements doivent évoluer pour garantir un bon fonctionnement.

Pour plus d’informations, [cliquez sur ce lien >>>](<https://support.microsoft.com/fr-fr/topic/le-support-de-windows-server-2016-prendra-fin-en-janvier-2027-ffd9e92c-5027-4201-b6e1-ed46f8486b43#:~:text=Le%20support%20de%20Windows%20Server,en%20janvier%202027%20-%20Support%20Microsoft>)

## Liste des évolutions

La liste déroulante ci-dessous présente les nouvelles évolutions d'**ACD PAIE** réparties selon ces **4** thèmes distincts :**Évolutions légales et conventionnelles** ,**Tableau de bord** ,**i-Paie** et**Bulletins de paie**.

## Évolutions légales et conventionnelles

### Nouveautés

#### Évolution du calcul du montant net social au 1er janvier 2027

À compter des bulletins de **janvier 2027** , le calcul du **Montant net social** évolue avec l'intégration de nouvelles **contributions patronales** liées aux garanties collectives de **complémentaire santé** , de **prévoyance** et de**retraite supplémentaire** , ainsi que du **versement santé**.  
Cette évolution concerne également les dossiers en **décalage de paie** dont la date de versement entraîne un rattachement à l'année **2027** , dès les bulletins de **décembre 2026**.

#### Grilles de salaires

Les grilles de salaires des **CCN** suivantes ont été mises à jour :

![](https://assistance.suiteexpert.fr/hc/article_attachments/40795983041682)

### Corrections

#### Régularisation bulletin d'un apprenti

Lors de la régularisation du bulletin d'un **apprenti** , les assiettes d'exonération **URSSAF** / **MSA** et **retraite** tiennent compte à présent du plafond d'exonération applicable (**50 %** ou **79 %** du **SMIC**).

#### Calcul des congés payés en cas de rupture du contrat

Dans le cas où le paiement des congés payés était paramétré mensuellement (menu **Salariés** \- **Horaires** -**Temps de travail**), les **indemnités de rupture du contrat** étaient intégrées à tort dans le calcul de l'**indemnité de congés payés sur brut**.

#### Frais professionnels

Lorsqu’un salarié était affecté à plusieurs **frais professionnels** de type **Autres** , paramétrés avec le mode de calcul **Base × Valeur** (menu **Entreprise** \- **Frais professionnels**), seul le premier frais était pris en compte dans le calcul du bulletin.

#### Retraite supplémentaire

Les **retraites supplémentaires** paramétrées avec le code **21** \- **Montant prévoyance libre ou exceptionnel**(menu **Entreprise** \- **Organismes complémentaires** \- **Détail des cotisations**) n'étaient pas reprises dans le bulletin.

#### Bulletins oubliés

Les**bulletins oubliés** des mois suivant la période en cours ne sont désormais plus calculés automatiquement lorsqu'une**date de fin de contrat** est renseignée (menu **Salariés** \- **Contrat du salarié**).

#### Jours de fractionnement

Les jours de **congés payés** acquis au titre du **fractionnement** sont maintenant correctement calculés et reportés dans le **compteur**.

## Tableau de bord

### Améliorations

#### Édition des bulletins de paie

Une nouvelle édition **Bulletins de paie** permet de générer les bulletins de l'ensemble du dossier en un seul document **PDF**.

#### Application de la règle d'équivalence des congés payés

Lorsqu'un salarié entre en cours de mois et que sa période de présence atteint au moins **4 semaines** , il acquiert la totalité des congés payés du mois (**2,5** ou **2,08** jours), conformément à la **règle d'équivalence**. Une information est désormais affichée dans le **Tableau de bord** pour signaler l'application de cette règle et préciser le nombre de jours de présence effective.

### Corrections

#### Édition du Tableau des charges détaillé

Lors de l'édition du **Tableau des charges** sur plusieurs mois, le message "**TEditionTabCharges. AgregerEtSauverDonneesURSSAFDet : Echec de sélection du code CTP #** " se produisait si les bulletins concernés comportaient une exonération de cotisations applicable aux **apprentis**.

#### Transfert comptable

Les bulletins des salariés entrés en cours de mois n’étaient pas pris en compte dans le **transfert comptable** lorsque ce mois correspondait au dernier de la période sélectionnée.

#### Extraction des données de paie

L'affichage des données issues de l'**extraction de paie** a été corrigé pour être adapté aux formats **Excel** et **CSV**.

#### Import signalétique DSN

Dans le cas où le fichier **DSN** comportait le segment **Rémunération** (**S21.G00.51**), le message "**Champ 'Apprenti01' non trouvé** " apparaissait lors de l'import.

#### Validation du bulletin

À la sortie d'un salarié, les documents relatifs à son départ (**Certificat de travail** , **Solde de tout compte** , **Courrier de reprise**) sont désormais automatiquement classés dans la **GED** une fois le bulletin validé.

#### DSN

**Contrat du salarié**  
Lorsqu’un salarié a fait l’objet d’un ou plusieurs **avenants** , la **date de profondeur de recalcul de la paie** renseignée (segment **S21.G00.41** \- **Changements contrat**) est maintenant calculée à partir de la date de début de l’avenant précédent, et non plus à partir de la date initiale de début du contrat.

**Versements du salarié**

  * **SMIC corrigé**  
Lorsque le montant du **SMIC corrigé** pour mois incomplet est égal à **0** , le **Composant de base assujetti 01** \- **Montant du SMIC retenu pour le calcul de la Réduction générale des cotisations patronales de sécurité sociale, de retraite complémentaire et d'assurance chômage** (onglet **Base assujetti**) est à présent correctement repris en **DSN** avec une valeur à **0**.

  * **Déclaration des cotisations vieillesse**  
Pour les salariés à **temps partiel** cotisant à **temps plein** , les **cotisations vieillesse plafonnées** et **déplafonnées** sur l'ancien salaire sont désormais déclarées dans les **Cotisations individuelles** sous le code **076** \- **Cotisation Assurance vieillesse** , sous les bases assujetties **22** \- **Base brute spécifique** et **24** \- **Base plafonnée spécifique**.




## i-Paie

### Nouveautés

#### Formateurs occasionnels

Le programme intègre à présent la gestion des **Formateurs occasionnels**. Un nouveau champ **Modalité de l'activité** , disponible au niveau du **Contrat du salarié** , permet notamment d'indiquer le statut **Occasionnel**. Un paramétrage complémentaire permet de choisir entre l'application de l'**assiette forfaitaire** pour le calcul des cotisations de **Sécurité sociale** et l'application de l'assiette calculée sur la **base du salaire brut**.

### Améliorations

#### Accueil

La tuile **Variables de paie** a été améliorée pour faciliter la lecture des informations essentielles.

#### Salariés

**Fiche salarié**  
La présentation de l'arborescence de la**Fiche salarié** évolue avec l'ajout d'icônes spécifiques à chaque rubrique (**Horaires** , **Organismes** , **Salaire de base** , etc.), offrant une interface plus intuitive.

  * **Numéro de Sécurité sociale**  
Lors de l'enregistrement d'une **Fiche salarié** avec uniquement la racine du **NIR** renseignée, un message d'avertissement apparaît désormais : "**Un numéro technique temporaire (NTT) est créé lors du calcul de la DSN. Attention, la durée d'utilisation du NTT ne doit pas être prolongée au-delà de 3 mois.** ".

  * **Ayants droit**  
La fenêtre d'ajout d'un **ayant droit** a été revue pour optimiser la saisie des informations et améliorer la lisibilité des différents champs.




**Contrat du salarié**  
Afin de faciliter l'accès au bouton **Avenant** , celui-ci est maintenant disponible en haut du **Contrat du salarié**.

#### Variables

**Validation établissement**  
L'interface de validation des établissements a été améliorée, simplifiant notamment la sélection des établissements concernés.

**Planning**  
Pour les évènements à cheval sur plusieurs mois, le **décompte personnalisé** est désormais propre à chaque période. Au passage au mois suivant, le paramétrage initial de l'évènement est rétabli et un nouveau décompte peut être saisi si nécessaire.

### Corrections

#### Accueil

**Évènements à traiter**  
Le message "**L'index se trouve en dehors des limites du tableau** " se produisait lors de la validation/refus d'un évènement de type **Maladie**.

#### Entreprise

**Organismes complémentaires**  
À l'ouverture des**Organismes complémentaires** , le message "**Erreur lors de la récupération des contrats en cours** " pouvait apparaître, bloquant la saisie des données.

  * **Paiement**  
Les informations de paiement se réinitialisaient à l'ajout d'une première **adhésion**.




**Organismes URSSAF / MSA**  
Lors de la migration d'un dossier**Salaire Expert** vers**ACD PAIE** , le **Taux de modulation chômage** est maintenant automatiquement repris au niveau des organismes **URSSAF** et **MSA**.

**Paramétrage des horaires**  
L'affichage du nombre de contrats affectés aux plannings s'actualise désormais dès l'enregistrement des modifications.

  * **Planning Défaut 35h**  
Le planning **Défaut 35h** est de nouveau présent à la création d'un dossier.




**Paramétrage des évènements**  
Tous les évènements sont accessibles dans la fenêtre **Affichage du planning** , permettant de retrouver l'ensemble des motifs d'absence lors de la création d'un évènement (menu **Variables** \- **Planning**).

**Paramétrage des frais professionnels**  
Lors de la saisie d'un nombre décimal dans certains champs, le message "**Entrez une valeur valide. Les deux valeurs les plus proches sont [...]** " apparaissait à tort au survol de la saisie.

#### Salariés

**Saisie en lot**  
Une fois les colonnes sélectionnées, le choix ne restait pas en mémoire à l'ouverture suivante de la **Saisie en lot**.

**Fiche salarié**  
À la création d'un salarié, le **Matricule** proposé automatiquement tient compte à présent du dernier matricule attribué.

**Compteurs**

  * **Migration de dossier**  
En cas de migration de dossier **Dia Paie** vers **ACD PAIE** , il arrivait que le **Taux journalier** ne soit pas correctement repris.

  * **Règle d'équivalence**  
Lorsqu'un salarié entrait en cours de mois mais bénéficiait de la totalité de ses congés payés grâce à la **règle d'équivalence** , les jours acquis n'étaient pas repris dans le **compteur** le mois suivant.




**Ancienneté**  
Les **dates d'ancienneté** du salarié n'étaient pas correctement reprises après migration du dossier **Salaire Expert** vers **ACD PAIE**.

#### Variables

**Rappels et régularisations**

  * **Annuler une cotisation**  
Une fois le paramétrage de l'annulation de la cotisation effectué, les dates de **début** et de**fin de validité** n'étaient pas conservées (étape **Annuler une cotisation 2/2**).  
De même, dans le cas où le **Taux PAS** était indiqué à **0**(étape **Saisie des bases et taux PAS**), le message "**Veuillez renseigner toutes les valeurs** " apparaissait à l'enregistrement des données.




**Validation sortie CDD**  
Lorsqu'un salarié sortait sur le mois en cours avec le motif **031** \- **Fin de contrat à durée déterminée ou fin d'accueil occasionnel** , le message "**Le contrat n'a pas été validé car les modalités de sortie n'ont pas été saisies. Veuillez compléter les modalités de sortie** " survenait également lorsque l’ensemble des informations avait bien été renseigné, bloquant la validation de la sortie.

**Simulation de bulletin**  
Les évènements de type **Visite médicale** apparaissent à présent dans la **Simulation de bulletin**.

## Bulletins de paie

### Corrections

#### Prime d'ancienneté

Les **primes d'ancienneté** paramétrées avec un **Montant** sont désormais correctement reprises dans le**bulletin de paie** et en **visualisation**.
