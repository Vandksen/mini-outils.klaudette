# Migration d'un dossier Dia Paie vers ACD PAIE

- Rubrique : ACD PAIE > Aide aux fonctions > Intégration des dossiers sous ACD PAIE
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/21129796986642-Migration-d-un-dossier-Dia-Paie-vers-ACD-PAIE
- Mis à jour : 2026-01-28

---

Le processus de migration d'un dossier **Dia Paie** vers **ACD PAIE** permet de reprendre automatiquement l'ensemble des données de paie déjà existantes.

Une vidéo est disponible, permettant de visualiser les différentes étapes :

## Prérequis

  * **ACD PAIE** nécessite l'usage du logiciel de **Gestion**.

  * Le dossier à migrer doit être présent dans l'environnement **Dia Paie**.




Deux cas de figure peuvent se présenter :

  * _Vous ne disposez pas du logiciel de_ _**Gestion**_ _, vous devez :_

    * Acquérir le logiciel de **Gestion** ,

    * Créer le dossier dans le logiciel de **Gestion****** ou exporter la fiche dossier depuis **Dia Paie**.  
Pour cela, se référer au paragraphe Création du dossier dans le logiciel de Gestion.



  * _Vous disposez du logiciel de_ _**Gestion**_ _, deux cas sont possibles :_

    * Le dossier est déjà présent dans la liste des dossiers du logiciel de **Gestion** ➔ la migration des données du dossier peut être effectuée sans autre manipulation préalable.  
Pour cela, se référer au paragraphe Migration d'un dossier Dia Paie vers ACD PAIE.

    * Le dossier n'est pas présent dans la liste des dossiers du logiciel de **Gestion** , il doit être préalablement créé :

      * soit manuellement ;

      * soit par la procédure d'exportation.

Pour cela, se référer au paragraphe Création du dossier dans le logiciel de Gestion.




##  Création du dossier dans le logiciel de Gestion

La création d'un dossier dans le logiciel de **Gestion****** peut s'effectuer soit par exportation de données depuis **Dia Paie** , soit manuellement depuis le logiciel de **Gestion**.

### Création de la fiche dossier depuis Dia Paie vers le logiciel de Gestion

Aller dans le menu **Dossier****** \- **Entreprise et établissements** \- **Associer dossier GED** , puis cliquer sur le lien **Créer/Modifier le dossier courant dans la GED**.

![gif_diapaie.gif](https://assistance.suiteexpert.fr/hc/article_attachments/22566758193426)

Le dossier est maintenant créé et présent dans le logiciel de **Gestion**.

### Création manuelle du dossier dans le logiciel de Gestion

Se référer à l'aide dédiée à la création de **Dossier****** dans le logiciel de **Gestion** , [disponible sur ce lien](<https://assistance.suiteexpert.fr/hc/fr/articles/20383125340434>).

##  Migration d'un dossier Dia Paie vers ACD PAIE

La migration permet de transférer le maximum de données d'un dossier source **Dia Paie** vers un dossier cible **ACD PAIE**. Cette procédure s'opère dossier par dossier.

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

### Migration de données depuis Dia Paie vers ACD PAIE

Dans **Dia Paie** , aller dans le menu **Outils** \- **Export ACD PAIE** :

![](https://www.suiteexpert.fr/AideAlpha/ACDPaie/Images/Migration/export_dia.png)

Renseigner le mot de passe indiqué dans la fiche de synthèse [**Migration d'un dossier Dia Paie vers ACD PAIE**](<https://www.suiteexpert.fr/Com/Documents/ACDPaie/Migration_dossier_Dia_Paie_vers_ACD_Paie.pdf>) puis cliquer sur **Ok**.

![](https://www.suiteexpert.fr/AideAlpha/ACDPaie/Images/Migration/migration_mdp_dia.png)

Cliquer sur l'icône **Exporter****** pour lancer la migration.

![](https://www.suiteexpert.fr/AideAlpha/ACDPaie/Images/Migration/migration_export_dia_2.png)

> **À noter** : La coche **Test****** permet de réaliser les paies en mode fictif. Décocher l'option pour effectuer les paies directement sur **ACD PAIE**.

À l'issue du traitement, un message informe que la migration a été réalisée avec succès.

![](https://www.suiteexpert.fr/AideAlpha/ACDPaie/Images/Migration/migration_export_dia_fin.png)

## Contrôle des données migrées d'un dossier Dia Paie vers ACD PAIE

Accéder au dossier **ACD PAIE** depuis l'**Accueil ACD** :

![](https://assistance.suiteexpert.fr/hc/article_attachments/32888866550546)

Il est également possible d'accéder au dossier depuis le logiciel de **Gestion**. Pour cela, cliquer sur l'icône **ACD PAIE** du dossier pour accéder à son **Tableau de bord**.

![](https://assistance.suiteexpert.fr/hc/article_attachments/32888866552850)

Puis, cliquer sur **i-Paie** pour retrouver l'ensemble des données transférées :

![](https://assistance.suiteexpert.fr/hc/article_attachments/32888866555282)![](https://assistance.suiteexpert.fr/hc/article_attachments/32888888831122)

> **À noter** : Une fois la migration effectuée, les données relatives aux organismes et à la convention collective de l'établissement sont à compléter. Pour cela, se référer aux aides en ligne/fiches de synthèse correspondantes :
> 
>   * [Gestion des organismes](<https://assistance.suiteexpert.fr/hc/fr/sections/17795474982418-Gestion-des-organismes>)
> 
>   * [Les informations conventionnelles](<https://assistance.suiteexpert.fr/hc/fr/articles/21856561317394>)
> 
>
