# Transfert Dia Client

- Rubrique : ACD GRC/GED & GI > Aide aux menus > Menu Administration > Imports
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/20470266603154-Transfert-Dia-Client
- Mis à jour : 2025-01-22

---

Ce module permet de récupérer les données de **Dia Client Hyper File** vers **Dia Client SQL**. Pour accéder à ce module, il est nécessaire de se connecter avec le code **ADMIN.**

Plusieurs imports sont possibles :

  * Import complet de la base **Dia Client Hyper File**
  * Import partiel, avec ou sans l'import des modèles de documents
  * Import des modèles de documents uniquement



Dans le menu **Administration** - **Imports ,** cliquer sur **Transfert Dia Client**.

Le message ci-dessous apparaît :  
  


![Menu Transfert DiaClient](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/transfert_diaclient_avertissement.png)  
  


Écrire **OUI** dans le champ concerné et valider avec **Ok.**

La fenêtre suivante s'ouvre :  
  


![Menu Transfert DiaClient](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/transfert_diaclient_fenetre.png)

**Base à traiter :** Affichage de la base par défaut.

  * **Changer de base :** Si plusieurs bases sont installées, changer de base en cliquant sur ![Flèche bas](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_fleche_bas.png) pour afficher les bases mémorisées, ou sur le bouton de sélection pour ouvrir l'explorateur et sélectionner le dossier **AzClient** correspondant.
  * **Connexion :** Affiche la base dans laquelle l'import va être effectué.
  * Le bouton **Initialisation** permet d'effectuer l'import complet en **initialisant** la base SQL de destination (avec les paramétrages de reprise par défaut). Si la base est déjà existante, celle-ci sera écrasée.
  * **Mise à jour** : Ce bouton lance la mise à jour de la base SQL.
  * **Modèles de documents** : Ce bouton lance l'import des modèles de documents uniquement et les convertit pour qu’ils soient exploitables sous SQL. En effet, les formules ne sont pas les mêmes.
  * **Messagerie** : Ce bouton lance l'import de la messagerie uniquement.
