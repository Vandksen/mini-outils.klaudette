# Installation et utilisation des plugins Outlook et Office

- Rubrique : ACD GRC/GED & GI > Aide aux menus > Menu Centre de communication
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/20495705070354-Installation-et-utilisation-des-plugins-Outlook-et-Office
- Mis à jour : 2025-01-22

---

Les plugins **Outlook** et **Office** sont des connecteurs permettant de stocker dans la GED, les e-mails, leurs pièces jointes, ainsi que les documents Word.

Avant de procéder à l'installation, le poste doit disposer de la licence **Email Outlook**.

**Attention** : Le plugin **Outlook** n'est pas compatible avec **Office 64 bits**.

##  Installation des plugins

Aller dans le menu **Utilisateur** - **Installer les plugins office et composants**.

La fenêtre suivante apparaît :  
  


![Etat des composants - onglet Composant](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/etat_composants_onglet_composant.png)  
  


Les composants listés sont obligatoires. Il est possible de consulter la version installée ainsi que leur état.

L'onglet Plugin permet d'installer les connecteurs Outlook et Office :  
  


![Etat des composants - onglet Plugin](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/etat_composants_onglet_plugin.png)  
  


**Note :** L'installation est à réaliser poste par poste.  
  


Fermer l'ensemble des programmes ouverts sur le poste afin d'éviter d'éventuels conflits.

Sélectionner la ligne du plugin souhaité, puis cliquer sur l'icône ![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/ic_installer.png).

L'installation est terminée :  
  


![Etat des composants - onglet Plugin](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/etat_composants_onglet_plugin_ok.png)  
  


###  Connecteur Outlook

Une fois l'installation effectuée, une nouvelle barre d'outils **ACDAddinGedExpert** apparaît en bas de la fenêtre **Outlook.** Si **AwMonitor** ![AwMonitor](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/ic_awmonitor.png) est actif, alors la connexion à la base est automatique.  
  


![Plugin AddinGedExpert](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/addin_outlook_barre.png)  
  


![Archivage des messages](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/ic_archivage.png) | Archiver les messages sélectionnés (appuyer sur la touche **Ctrl** du clavier pour archiver dans un dossier différent de celui détecté). L'email est stocké automatiquement dans la GED, rubriques **Emails reçus / Emails envoyés**.  
  
---|---  
  
  
![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/archiver_doc_ged.png)  
  


![Classement des messages](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/ic_classement.png) | Classer les messages sélectionnés : Indiquer la rubrique dans laquelle le message doit être sauvegardé.  
---|---  
![Classement des pièces jointes](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/addin_outlook_classer_pj.png) | Classer les pièces jointes des messages sélectionnés : Indiquer la rubrique dans laquelle les pièces jointes doivent être sauvegardées.  
![Générer des évènements](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/addin_outlook_generer_evt.png) | Générer des événements sans liaison à partir des emails sélectionnés.  
![Placer DiaClient sur la fiche client](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/addin_outlook_placer_dc.png) | Placer **Dia Client** sur la fiche client détectée.  
![Changer la connexion](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/addin_outlook_changer_co.png) | Modifier la connexion sur le AwMonitor ![AwMonitor](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/ic_awmonitor.png).  
  
  


###  Connecteur Office

Une fois l'installation du plugin **Office** effectuée, deux icônes sont à présent accessibles depuis le menu **Accueil** :

_Exemple d'utilisation dans Microsoft Word 2019 :_

![Exemple Word](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/exemple_word_addin.png)

Ils permettent :

  * De stocker dans **GED Expert** le document **Office.**
  * D'insérer un lien Web vers un document déjà présent dans **GED Expert**.



##  Paramétrage

Des paramétrages peuvent être définis sur le mode de classement manuel (![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/ic_classement.png)) ou le mode d'archivage ( ![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/ic_archivage.png) ) de l'email. Pour cela, aller dans le menu **Centre de communication** - **Configuration** - Configurer la messagerie - **Paramétrage classement / archivage / événements**.

La fenêtre de paramétrage comporte trois onglets :

### L'onglet Classement

Cet onglet permet de définir les actions de classement. Pour rappel, un clic sur cet icône ![Classement des messages](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/ic_classement.png)permet d'enregistrer l'email dans le répertoire souhaité.  
  


![Fenêtre paramétrage - onglet Classement](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/fenetre_parametrage_onglet_classement.png)  
  


### L'onglet Archivage

Cet onglet permet de définir les actions d'archivage. Pour rappel, un clic sur cet icône ![Classement des messages](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/ic_archivage.png)permet de stocker les emails directement dans les rubriques Emails reçus / Emails envoyés.  
  


![Fenêtre paramétrage - onglet Archivage](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/fenetre_parametrage_onglet_archivage.png)

###    
L'onglet Archivage automatique

Cet onglet permet de définir les actions d'archivage automatique. Sans action de votre part, les emails sont automatiquement stockés dans les rubriques **Emails reçus / Emails envoyés**.  
  


![Fenêtre paramétrage - onglet Archivage automatique](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/fenetre_parametrage_onglet_archivage_auto.png)

La zone **Compte** permet d'indiquer si un email entrant et/ou sortant doit être automatiquement archivé dans **GED Expert** (classement emails entrants ou emails sortants).  
  


![Compte](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/fenetre_parametrage_onglet_archivage_auto_compte.png)  
  


Les trois onglets disposent du bouton **Type des événements générés**. Celui-ci permet de créer un événement lors du classement de l'email :  
  


![Type d'événement généré](https://www.suiteexpert.fr/AideProd/DiaClient/images/Centre_de_communication/type_evenement_genere.png)
