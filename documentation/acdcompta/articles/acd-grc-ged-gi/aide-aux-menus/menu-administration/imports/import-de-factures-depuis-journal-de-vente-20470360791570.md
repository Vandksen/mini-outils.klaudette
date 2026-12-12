# Import de factures depuis journal de vente

- Rubrique : ACD GRC/GED & GI > Aide aux menus > Menu Administration > Imports
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/20470360791570-Import-de-factures-depuis-journal-de-vente
- Mis à jour : 2025-01-22

---

Ce module est accessible depuis le menu **Administration** - **Imports** - **Import factures depuis journal de ventes**.

**Dia Client** permet de générer les factures à partir d'un fichier de journal de ventes, par exemple celui généré par **DiaFact Windows**.

Principe de fonctionnement :

  * Une ligne de facture sera générée pour chaque ligne de ventilation.
  * Le code prestation affecté à la ligne de facture sera celui identifié à partir du compte comptable de la ventilation comptable appartenant à la prestation.
  * Le code de TVA sera déterminé en fonction du même principe.
  * Les factures générées seront considérées comme éditées par défaut.
  * Le numéro de facture généré sera celui de **Dia Client** et non celui du fichier d'import de factures.
  * Le code dossier sera déterminé à partir du compte comptable client.
  * Le fichier d'import doit avoir l'extension "**.TRS** " et respecter la structure telle que définie dans le guide utilisateur F1 disponible depuis le menu **M - Fiches techniques - Format écritures de facturation Dia Client**.



> **Note :** L'import d'une facture multi-échéances n'est pas actuellement géré.

##  Importation de factures depuis un journal de vente

Un message d'avertissement apparait à l'ouverture du module. Saisir **OUI** afin d'accéder à la fenêtre d'import.

![Message d'avertissement](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/arborescence_disque_avertissement.png)  
  


La fenêtre se présente comme ci-dessous :  
  


![Fenêtre d'import de factures](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/import_factures_fenetre.png)  
  


Cliquer sur Menu pour sélectionner le Répertoire par défaut dans lequel est situé le fichier à importer.

Une fois le répertoire sélectionné, cliquer sur le bouton ![Lancer l'import](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_actualiser.png) pour démarrer l'import.

La fenêtre ci-dessous apparait :

![Fichier à importer](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/import_factures_fichier.png)
