# Migration d'un dossier Salaire Expert vers ACD PAIE

- Rubrique : ACD PAIE > Aide aux fonctions > Intégration des dossiers sous ACD PAIE
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/21127975924370-Migration-d-un-dossier-Salaire-Expert-vers-ACD-PAIE
- Mis à jour : 2026-01-28

---

Le processus de migration d'un dossier **Salaire Expert** vers **ACD PAIE** permet de reprendre automatiquement l'ensemble des données de paie déjà existantes.

Une vidéo est disponible, permettant de visualiser les différentes étapes :

## Prérequis

  * **ACD PAIE** nécessite l'usage du logiciel de **Gestion**.
  * Le dossier à migrer doit être présent dans l'environnement **Salaire Expert**.



Deux cas de figure peuvent se présenter :

  * _Vous ne disposez pas du logiciel de_ _**Gestion**_ _, vous devez :_

    * Acquérir le logiciel de **Gestion** ,

    * Créer le dossier dans le logiciel de **Gestion****** ou exporter la fiche dossier depuis **Salaire Expert**.  
Pour cela, se référer au paragraphe Création du dossier dans le logiciel de Gestion.



  * _Vous disposez du logiciel de_ _**Gestion**_ _, deux cas sont possibles :_

    * Le dossier est déjà présent dans la liste des dossiers du logiciel de **Gestion****** ➔ la migration des données du dossier peut être effectuée sans autre manipulation préalable.  
Pour cela, se référer au paragraphe Migration d'un dossier Salaire Expert vers ACD PAIE.

    * Le dossier n'est pas présent dans la liste des dossiers du logiciel de **Gestion** , il doit être préalablement créé :

      * soit manuellement ;

      * soit par la procédure d'exportation.

Pour cela, se référer au paragraphe Création du dossier dans le logiciel de Gestion.




##  Création du dossier dans le logiciel de Gestion

La création d'un dossier dans le logiciel de **Gestion****** peut s'effectuer soit par exportation de données depuis **Salaire Expert** , soit manuellement depuis le logiciel de **Gestion**.

### Création de la fiche dossier depuis Salaire Expert vers le logiciel de Gestion

Dans **Salaire Expert** , aller dans le menu **Outils****** \- **Exportation****** \- **Création de la liste des dossiers dans Dia Client SQL** :

![](https://www.suiteexpert.fr/AideAlpha/ACDPaie/Images/Migration/creation_dossier.png)

Cocher l'option **Dossier en cours uniquement**.

![](https://www.suiteexpert.fr/AideAlpha/ACDPaie/Images/Migration/creation_un_dossier.png)

Le dossier est maintenant créé et présent dans le logiciel de **Gestion**.

### 

### Création manuelle du dossier dans le logiciel de Gestion

Se référer à l'aide dédiée à la création de **Dossier****** dans le logiciel de **Gestion** , [disponible sur ce lien](<https://assistance.suiteexpert.fr/hc/fr/articles/20383125340434>).

##  Migration d'un dossier Salaire Expert vers ACD PAIE

La migration permet de transférer le maximum de données d'un dossier source **Salaire Expert** vers un dossier cible **ACD PAIE**. Cette procédure s'opère dossier par dossier.

Les données transférables sont :

  * Les informations signalétiques :
    * Dossier
    * Établissements
    * Salariés
    * Contrats


  * Les informations sociales et les compteurs :
    * Cumuls financiers depuis le début de l'année civile issus des bulletins de salaires
    * Cumuls des compteurs d'heures (CP, RTT, RC...).



> **Rappel** : Avant de procéder à la migration, s'assurer que le dossier est bien présent dans le logiciel de **Gestion**.  
> Il est également recommandé d'avoir terminé une période de paie afin de pouvoir traiter la période suivante sous **ACD PAIE**.

### 

### Migration de données depuis Salaire Expert vers ACD PAIE

Dans **Salaire Expert** , aller dans le menu **Outils****** \- **Exportation****** \- **Exportation du dossier vers une base ACD PAIE** :

![](https://www.suiteexpert.fr/AideAlpha/ACDPaie/Images/Migration/migration_export.png)

Renseigner le mot de passe indiqué dans la fiche de synthèse [**Migration d'un dossier Salaire Expert vers ACD PAIE**](<https://www.suiteexpert.fr/Com/Documents/ACDPaie/Migration_dossier_Salaire_Expert_vers_ACD_Paie.pdf>) puis cliquer sur **Exporter**.

![](https://www.suiteexpert.fr/AideAlpha/ACDPaie/Images/Migration/migration_mdp.png)

À l'issue du traitement, un message informe que la migration a été réalisée avec succès.

![](https://www.suiteexpert.fr/AideAlpha/ACDPaie/Images/Migration/export_fin.png)

## Contrôle des données migrées d'un dossier Salaire Expert vers ACD PAIE

Accéder au dossier **ACD PAIE** depuis l'**Accueil ACD** :

![](https://assistance.suiteexpert.fr/hc/article_attachments/32888608886162)

Il est également possible d'accéder au dossier depuis le logiciel de **Gestion**. Pour cela, cliquer sur l'icône **ACD PAIE** du dossier pour accéder à son **Tableau de bord**.

![](https://assistance.suiteexpert.fr/hc/article_attachments/32888614805010)

Puis, cliquer sur **i-Paie** pour retrouver l'ensemble des données transférées :

![](https://assistance.suiteexpert.fr/hc/article_attachments/32888608894098)![](https://assistance.suiteexpert.fr/hc/article_attachments/32888608896402)
