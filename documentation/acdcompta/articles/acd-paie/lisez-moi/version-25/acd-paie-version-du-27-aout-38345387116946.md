# ACD PAIE - Version du 27 août

- Rubrique : ACD PAIE > Lisez-moi > Version 25
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/38345387116946-ACD-PAIE-Version-du-27-ao%C3%BBt
- Mis à jour : 2026-09-02

---

![](https://assistance.suiteexpert.fr/hc/article_attachments/38393032719122)

Cette page informe des dernières évolutions d'**ACD PAIE**. Cette mise à jour fait suite à la [version du 28 juillet 2026](<https://assistance.suiteexpert.fr/hc/fr/articles/37589943766418>).

Les numéros de version pour chaque module sont les suivants :

  * **Tableau de bord** : 25.0.6.4
  * **i-Suite Expert** : 25.27.72.11
  * **ACDPaieService** : 25.0.6.6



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

![](https://assistance.suiteexpert.fr/hc/article_attachments/38345416107410)

### Corrections

#### Bulletin de régularisation

Une correction a été apportée afin que le bulletin de régularisation généré lors de l'annulation d'une entrée reprenne l'ensemble des éléments de paie à régulariser, notamment les primes relatives aux **CCN** et la **Réduction Générale Dégressive Unique** (**RGDU**).

#### Règles d'usage

Le calcul à l'envers des primes utilisant le mode de calcul **Net à payer avant impôt** ou **Net à payer après impôt** tient compte à présent de l'ensemble des éléments composant le brut.

#### Majoration Heures

La ventilation des**majorations d’heures** est désormais correctement effectuée sur le bulletin ; seules les heures saisies en repos compensateur sont affectées au repos et les heures restantes sont rémunérées.

## Tableau de bord

### Améliorations

#### Éditions

**Tableau des charges**  
Le **Solde** de la **Taxe d'apprentissage** apparaît maintenant dans la partie **Divers** du **Tableau des charges** et non plus avec les cotisations **URSSAF**.

**Tableau des charges détaillé**  
Le **montant total patronal** et le **montant total salarial** sont à présent affichés pour chaque organisme ainsi qu'au niveau du **Total** de l'établissement, quelle que soit la période sélectionnée.

#### Génération des virements des salaires

Afin de faciliter la sélection des salariés lors de la génération des virements de salaire, un bouton **Tout sélectionner/désélectionner** est désormais disponible dans la fenêtre de génération.

#### Gestion des DSN

Le libellé du fichier **PDF** de la **DSN** reprend maintenant le **Code dossier** ainsi que le **NIC** de l'établissement.

### Corrections

#### Édition des bulletins

Lors de l'édition des bulletins d'une période précédente avec un classement dans la **GED** , les **critères de production** n'étaient pas affectés aux documents, bloquant leur diffusion dans l'espace **i-Salarié**.

#### DSN

**Fichier DSN**  
Les taux relatifs au **Versement Mobilité** sont désormais repris dans le **Fichier DSN** sur le segment **S21.G00.23.003** \- **Taux de cotisation**.

**Contrat du salarié**  
Lors de l'ajout d'un nouveau contrat, seuls les types d'ancienneté du contrat en cours sont à présent déclarés en **DSN**(segment**S21.G00.86** \- **Ancienneté**).

## i-Paie

### Améliorations

#### Généralités

**Diffusion des documents**  
Une nouvelle colonne **Diffusion** a été ajoutée, permettant de gérer la diffusion des documents dans**i-Salarié** directement depuis les **Documents**(niveaux **Entreprise** et **Salariés**).

#### Salariés

**Convention collective**  
Le **Paramétrage conventionnel** doit désormais obligatoirement être renseigné pour pouvoir enregistrer les données.

**Scénario de fin de contrat**

  * **Modalités de sortie**  
Afin d'harmoniser l'affichage des **Motifs de rupture du contrat** , le numéro du motif apparaît à présent dans le **Scénario de fin de contrat** , de la même manière qu'au niveau du **Contrat du salarié**.




**Horaires**  
De nouveaux contrôles sont maintenant effectués lors de la saisie des horaires (**Horaires théoriques**) afin de prévenir les erreurs et sécuriser l'enregistrement des données.

### Corrections

#### Entreprise

**Effectifs**  
Le champ **Masse salariale pour exonération de la taxe d'apprentissage** intègre bien à présent la rémunération brute des **apprentis**.

#### Salariés

**Rappel d'un salarié**  
Lors d'un rappel d'un salarié sorti sur une période antérieure, les contrats inactifs étaient doublés à tort dans la **Liste des salariés** , et les**Fiches contrat** étaient dupliquées au niveau du salarié rappelé.

**Contrat du salarié**  
À la création d'un contrat entré et sorti sur une période précédente avec l'option **Bulletin différé** activée, le bulletin ne se calculait pas une fois la validation des variables effectuée.

**Horaires**

  * **Horaires théoriques**  
Les **Heures (hors HS)** saisies avec un point ou une virgule sont maintenant correctement enregistrées.  
Les modifications apportées à l’**Horaire de référence** (menu **Entreprise** \- **Horaires**) s’appliquent désormais uniquement aux horaires de l’établissement (menu **Salariés** \- **Horaires**) et ne modifient plus la saisie des heures, cette dernière étant personnalisable.




**Organismes**

  * **Affectation des cotisations**  
Les **Dates de validité** apparaissent à présent sous le format **MM/AAAA**.  
Le nombre de cotisations affectées reprend désormais uniquement les cotisations en cours de validité auxquelles le salarié est rattaché.




**Compteurs**  
Lors du passage à une nouvelle période, le **Taux journalier** de la **Référence N** apparaissait à tort sur**N-1** dans les compteurs du salarié.

#### Variables

**Rappels ou régularisations**  
Des corrections ont été apportées afin d’améliorer la gestion des **rappels et régularisations** , notamment lors de saisies sur différentes périodes, et d’éviter certains contrôles bloquants.

**Planning**  
Le message "**Erreur lors de la récupération des données IJSS antérieures** " ne se produit plus à l'ajout d'un évènement **Deuil d'enfant**.

**Variables à saisir**  
En présence d'un **acompte** , les variables renseignées ne s'enregistraient pas correctement au niveau des **Variables** de l'**Établissement**.
