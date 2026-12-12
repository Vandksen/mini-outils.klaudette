# Menu Complémentaire

- Rubrique : ACD COMPTA > Aide aux menus > Outils > Utilitaires
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/21245771602578-Menu-Compl%C3%A9mentaire
- Mis à jour : 2025-11-18

---

Il existe la possibilité d'ajouter un menu supplémentaire à la liste des menus déjà existants dans l'application. Une fois l'application ouverte il apparaîtra dans le menu principal juste à côté du menu **Aide****.** Ce menu personnalisable permet de configurer un accès rapide à vos outils de travail tels que **Excel** , **Word** , **WordPad** , **Access..**.

Pour mettre en place ce menu aller dans le menu **Outils** \- **Utilitaires** puis cliquer sur l'option**M****enu complémentaire**. Lorsqu'aucun menu n'a été créé, le message suivant apparaît :

![](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Outils/complements_information.png)

Cliquer sur **OK** pour pouvoir procéder à la mise en place du menu.

![](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Outils/complements_parametres.png)  
  


Indiquer l'intitulé dans le champ **Nom du menu**.

> **Attention** : Il s'agit de l'intitulé qui apparaîtra directement dans la barre de menu.

Cliquer ensuite sur le bouton **Ajouter** pour créer une ligne de saisie, puis indiquer le **Libellé** ainsi que la **Commande****.** Double-cliquer sur la ligne pour obtenir un bouton de sélection, afin de pouvoir préciser le chemin d'enregistrement du programme ou du document à utiliser.

Pour créer une nouvelle ligne entre deux lignes déjà existantes, cliquer sur le bouton **Insérer****.** Une ligne peut comporter des traits de séparation entre les différentes fonctions comme ci-dessous :

![](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Outils/complements_parametres2.png)

  
L'ordre de présentation des fonctions paramétrées peut être modifié grâce aux flèches de déplacement disponibles.

Faire **OK** pour valider la mise en place du menu, et refermer ensuite l'application pour que le menu apparaisse. Les fichiers suivants sont ainsi créés à l'endroit où sont enregistrés les programmes :

  * **ComplementCompta.acd** pour **ACD COMPTA**

  * **ComplementPaie.acd** pour **Salaire** **Expert.**




À l'ouverture des applications, le programme active le menu complémentaire si les fichiers **ComplementCompta.acd** et/ou **ComplementPaie.acd** sont trouvés, qui apparaît comme ci-dessous dans l'onglet **Accueil** :

![](https://assistance.suiteexpert.fr/hc/article_attachments/25377023050258)

En cliquant sur ce menu, la liste des applications paramétrées dans le fichier apparaît :

![](https://assistance.suiteexpert.fr/hc/article_attachments/25377023055890)

### Spécificité du lien vers un site internet

Le module **Complémentaire** peut également comporter l'appel des pages de sites que vous avez l'habitude de consulter, directement depuis **Comptabilité Expert** et **Salaire Expert******(par exemple le site Francis Lefebvre ou encore la Revue Fiduciaire...).

Pour cela, copier la commande qui se trouve dans le champ **Cible** des **Propriétés** de votre navigateur Web (accessible par un clic droit sur l'icône d'ouverture d'internet), puis coller l'information dans la ligne de **Commande** suivie d'une espace puis de l'adresse du site comme ci-dessous :

"C:\Program Files\Internet Explorer\iexplore.exe" http://www.acd-groupe.fr/accueil/

En cliquant sur la commande, la page internet s'ouvre instantanément.

### Astuces

Il est également possible de créer soi-même son menu complémentaire, sans pour autant passer par le module **Gestion du menu complémentaire**. Pour mettre en place ce menu, créer un fichier texte qui doit obligatoirement être nommé de la façon suivante :

  * **ComplementCompta.acd** pour **Comptabilité** **Expert**

  * **ComplementPaie.acd****** pour **Salaire** **Expert.**




Ces fichiers doivent être enregistrés dans le répertoire des exécutables, à l'endroit où sont enregistrés les programmes (par exemple **W:/CDWPrg/EXE**). De cette manière, les menus supplémentaires seront disponibles sur l'ensemble du réseau.

Les fichiers peuvent être créés manuellement et éventuellement modifiés par le biais du **Bloc-Notes** (notepad.exe).

La première ligne du fichier doit correspondre au titre du menu à faire apparaître : **"Mes outils"** dans notre exemple. Il est ainsi possible de personnaliser l'intitulé du menu au besoin.

Sur les lignes suivantes doit figurer le nom des sous-menus, suivi de la commande à exécuter. Le nom et le commande doivent être séparés par le signe** =**. Il est également possible mettre sur une ligne le signe - ce qui correspondra à une ligne de séparation entre les menus.

### Règles applicables aux différentes lignes du fichier :

Des lignes de commentaires peuvent être insérées. Elles doivent commencer par un **;** ou un **#** afin de ne pas ressortir dans le menu.

Pour qu'un sous-menu puisse exécuter une application ou ouvrir un fichier, commencer par indiquer son libellé suivi du signe =, puis indiquer le chemin de l'exécutable ou le chemin d'enregistrement du fichier (Libellé=Commande).

Les chemins comportant des espaces sont permis.

Il est également possible d'utiliser l'espace ou ' /' (espace + backslash) pour passer des paramètres.

> **Attention** : si il y a des paramètres à passer avec un séparateur espace et que le chemin de l'exécutable comporte des espaces, ce chemin doit être mis entre guillemets.

#### Exemples de lignes pouvant être paramétrées dans le fichier texte :

Tableau de bord=z:\monrepertoire\tb.xls  
Memento fiscal=z:\monrepertoire\memento.doc  
CDWMenu=C:\cdwprg\Exe\CDWMenu.exe  
CDWMenu=C:\cdwprg\Exe\CDWMenu.exe /tracer  
wordpad=c:\Program files\Windows NT\Accessories\wordpad.exe  
wordpad="c:\Program files\Windows NT\Accessories\wordpad.exe" c:\document.rtf

> **Attention :** wordpad=c:\Program files\Windows NT\Accessories\wordpad.exe c:\document.rtf **ne fonctionnera pas**.

_**Dans notre exemple, le fichier****ComplementCompta.acd****se compose ainsi :**_

![](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Outils/complements_contenu.png)
