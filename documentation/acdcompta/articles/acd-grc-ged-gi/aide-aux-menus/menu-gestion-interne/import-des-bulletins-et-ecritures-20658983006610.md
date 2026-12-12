# Import des bulletins et écritures

- Rubrique : ACD GRC/GED & GI > Aide aux menus > Menu Gestion Interne
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/20658983006610-Import-des-bulletins-et-%C3%A9critures
- Mis à jour : 2026-11-17

---

Le module d'import permet d'importer un nombre de bulletins et/ou un nombre d'écritures provenant d'un logiciel autre que **Dia Client**. Il est nécessaire de paramétrer aussi cette gestion dans le module [Honoraires](<https://assistance.suiteexpert.fr/hc/fr/articles/20643839754386>) de chaque client concerné.

Ce module est accessible depuis le menu **Gestion Interne** - **Outils** - **Import bulletins et écritures**.

##  Principe

Le fichier importé doit être un fichier texte, avec n'importe quelle extension et doit absolument respecter la syntaxe ci-dessous. Si ce n'est pas le cas, le message d'erreur ci-après s'affichera :

![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Gestion_interne/import_bulletins_structure_de_fichiers.png)

##  Syntaxe du fichier

Le fichier doit comporter les quatre éléments suivants, séparés par des points virgules :

  * **Code du dossier**
  * **Date Début d'exercice**
  * **Date Fin d'exercice**
  * **Nombre d'écritures ou de bulletins**



Il est également préférable que le fichier soit de base trié par **Code dossier**.

#### Exemple

AGRODIS;01/01/2018;31/12/2018;378;  
LOCHET;01/01/2018;31/12/2018;18;  
OUEST;01/01/2018;31/12/2018;65;  
  


##  Fonctionnement

Menu **Gestion interne** - **Outils** - **Import Bulletins** - **Écritures.**

Choisir le type d'import à faire en cliquant :

  * soit sur le bouton **Importation des bulletins**
  * soit sur le bouton **Importation d'écritures** (cf. ci-dessous) :



![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Gestion_interne/import_bulletins_fonctionnement_du_menu.png)  
  


L'option **Avec création des lignes de temps** permet de générer une ligne de temps avec le nombre de bulletins. Il est possible d'indiquer si les quantités sont facturées ou pas, la date de la ligne de temps, la prestation, le collaborateur concerné et la mission.

L'explorateur de fichier de Windows s'ouvre et demande de sélectionner le fichier texte puis de cliquer sur le bouton **Ouvrir. **Si le fichier a une structure correcte (cf. partie Syntaxe du fichier), une deuxième fenêtre s'ouvre et affiche le fichier texte dans un tableau :  
  


![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Gestion_interne/import_bulletins_etape2.png)  
  


Le tableau peut être imprimé en cliquant sur le bouton **Imprimer** en haut à gauche. Un total des éléments figure également en bas du tableau à titre indicatif.

###  Erreurs

Si certains enregistrements sont incorrects, une fenêtre d'erreur s'affiche immédiatement avec les lignes en erreur. Les trois erreurs possibles sont les suivantes :

![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Gestion_interne/import_bulletins_listes_dossiers_erreur.png)

  * _Erreur n°1_ : **Nombre de lignes importées inférieur au nombre de lignes existantes** : lors du précédent import, le nombre de lignes était supérieur au nombre de lignes importées actuellement. Il faut voir dans le logiciel source pourquoi le nombre d'éléments de l'exercice a diminué.
  * _Erreur n°2_ : **Pas de code exercice trouvé pour les dates indiquées** : il faut créer l'exercice sous **Dia Client** car il n'existe pas.
  * _Erreur n°3_ : **Pas de droits d'accès sur ce dossier** : en raison des profils d'accès définis, vous n'avez pas les autorisations nécessaires pour accéder à ce fichier. Contactez votre administrateur.



Il est possible à tout moment de réafficher les erreurs en cliquant sur le bouton **Affichage des erreurs** , bouton invisible si aucune erreur n'a été détectée. La liste des anomalies peut également être imprimée.

##  Validation

Pour valider l'import, cliquer sur le bouton **Importer. ****_Attention_ ! Cette opération est irréversible !**

##  Paramétrage honoraires

![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Gestion_interne/import_bulletins_etablissement.png)

Lors de l'ajout de la prestation permettant de facturer les bulletins ou les écritures, précisez dans le type **Bulletin (facturé selon le nombre importé)** ou **Ecriture….**
