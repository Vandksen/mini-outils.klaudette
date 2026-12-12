# Configuration de la publication Web

- Rubrique : ACD GRC/GED & GI > Aide aux menus > Menu Administration > GED Expert
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/20574027322002-Configuration-de-la-publication-Web
- Mis à jour : 2026-09-08

---

Aller dans le menu **Administration** - **GED Expert** - **Configuration publication Web** :  
  


![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/param_publication_web.png)  
  


Les paramètres **FTP** sont donnés par le fournisseur d'accès internet.

  * **Utilisateur** : Entrer un code utilisateur
  * **Mot de passe** : Entrer le mot de passe
  * **Serveur FTP **: Adresse du site FTP (exemple : www.societe.fr)
  * **Racine FTP du Site** : Dossier contenant la publication du site Ged Expert  
**Attention** : Le champ **Racine du Site** ne doit jamais être vide sinon le site est supprimé.  
Exemple : www ou htdocs



Paramètres HTTP :

  * **Racine du Site HTTP** : Nom du dossier ou répertoire créé sur le **Site FTP** (Exemple : **GED**)
  * **Type** : Apache ou IIS  

    * Si **Apache ,** ACD Groupe gère la sécurité.
    * Si **IIS ,** c'est le client qui gère la sécurité avec son serveur **IIS**
  * **Site Web** : Nom du site web du client
  * **Racine locale** : Chemin complet de la racine du site web. ![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_aide.png) : Permet de récupérer la racine locale
  * **Tester les paramètres** : Permet de tester les paramètres renseignés ci-dessus.



Cliquer sur **Valider** pour enregistrer le paramétrage ou sur **Annuler** pour ne pas enregistrer.  
  


L'onglet **Planification** permet de publier l'ensemble des dossiers ou des dossiers à la demande :  
  


![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/param_publication_web_planification.png)
