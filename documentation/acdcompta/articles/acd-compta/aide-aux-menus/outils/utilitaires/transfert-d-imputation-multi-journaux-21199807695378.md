# Transfert d'imputation multi-journaux

- Rubrique : ACD COMPTA > Aide aux menus > Outils > Utilitaires
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/21199807695378-Transfert-d-imputation-multi-journaux
- Mis à jour : 2026-11-27

---

Le module **Transfert d'imputation multi-journaux** permet de transférer les écritures de N et N+1, d'un journal vers un autre journal jusqu'à une date limite. Les écritures enregistrées au-delà de cette date ne seront pas prises en compte dans la procédure.

Ce module est accessible depuis le menu **Outils** - **Utilitaires** :  
  


![](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Outils/trfimput_jnl.png)

  
La fenêtre qui apparaît permet de paramétrer plusieurs types de transferts à effectuer en une seule manipulation.

Préciser tout d'abord le journal dans lequel sont contenues les écritures à transférer, en double-cliquant dans la colonne **Journal d'origine**.  
À l'aide du bouton de sélection ![](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Outils/btn_trfimput-select.png) devenu disponible, sélectionner le journal parmi la liste qui apparaît :  
  


![](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Outils/trfimputation_listejnx.png)

  
La liste proposée comporte les journaux créés au préalable dans le menu **Fichier** - **Journaux.** Une fois le journal sélectionné, cliquer sur **OK** pour valider.

De même, indiquer dans la colonne **Journal destination** le journal dans lequel les écritures doivent être transférées.

Dans la colonne **Transferts jusqu'au** , préciser la date limite des écritures concernées par le transfert, au format **JJ/MM/AAAA**. Comme indiqué en rouge sur la fenêtre, la date renseignée doit être au dernier jour du mois. Si un jour différent est saisi, au moment de la validation c'est le dernier jour du mois qui est repris par défaut.

La création d'une nouvelle ligne de paramétrage des journaux se fait par la touche de fonction + ou sur le bouton **Ajouter.** Par défaut, la ligne créée reprend la date limite en fonction de la date "système" et correspond au mois en cours.

Les lignes ainsi paramétrées sont enregistrées en prévision d'un prochain traitement. De retour dans cet écran, les dates limite de transfert sont mises à jour en fonction du mois en cours.  
Des lignes peuvent également être supprimées au besoin, en positionnant la souris sur la ligne à effacer pour la sélectionner puis en cliquant sur le bouton **Supprimer.**

Avant de procéder à la suppression, un message d'information apparaît :  
  


![](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Outils/trfimputation_info2.png)

## Les conditions du traitement

Le programme s'appuie sur les dates de saisie des écritures dans la saisie comptable.

Si un des journaux sélectionné est bloqué sur la période demandée, seules les écritures qui n'entrent pas dans la période de blocage seront transférées. Dans ce cas, un message d'information apparaît lors de la sélection du journal :  
  


![](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Outils/trfimputation_info.png)

  
De même, les écritures ayant fait l'objet d'une validation par le biais de la **Validation d'écritures** (menu **Fin d'année/Validation**) ne peuvent pas être transférées et sont ainsi ignorées.

Un contrôle s'effectue sur la sélection des journaux. Si par erreur le **Journal destinataire** sélectionné est identique au **Journal d'origine** , un message d'avertissement apparaît aussitôt :  
  


![](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Outils/trfimputation_avert.png)  
  


## Le transfert des écritures

Une fois les paramètres enregistrés, cliquer sur le bouton **Valider** faire apparaitre la fenêtre suivante :  
  


![](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Outils/trfimputation_validation.png)

  
Valider en cliquant sur **Oui** pour lancer la procédure. Le programme effectue tout d'abord un contrôle sur les écritures éventuellement bloquées et/ou validées, ainsi que les éventuelles erreurs d'écritures.

Un écran comportant le résultat des contrôles effectués apparaît :  
  


![](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Outils/trfimputation_controle.png)

  
La liste des erreurs relevées peut être éditée à l'aide du bouton **Imprimer.** Pour que le transfert s'effectue, cliquer sur le bouton **Fermer.**

À l'issue du traitement, un message confirmant la fin du transfert apparaît :  
  


![](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Outils/supprecrituresimp_valide.png)

  
Si aucune anomalie ou blocage n'est relevé, le message de fin de traitement apparaît directement.
