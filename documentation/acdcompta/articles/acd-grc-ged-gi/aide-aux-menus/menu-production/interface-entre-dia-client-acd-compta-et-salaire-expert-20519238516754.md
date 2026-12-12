# Interface entre Dia Client, ACD COMPTA et Salaire Expert

- Rubrique : ACD GRC/GED & GI > Aide aux menus > Menu Production
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/20519238516754-Interface-entre-Dia-Client-ACD-COMPTA-et-Salaire-Expert
- Mis à jour : 2025-11-18

---

Les points d'interface entre **ACD COMPTA** , **Salaire Expert** , et la gestion interne **Dia Client** sont les suivants :

  * Création et mise à jour des collaborateurs dans **Suite Expert**.

  * Création et mise à jour des dossiers **ACD COMPTA** et **Salaire Expert** en temps réel lors d'une création ou modification de **Dia Client**.

  * Création et mise à jour des destinataires de **ACD COMPTA** : SIE, conseil et OGA.

  * Lancement des dossiers **ACD COMPTA** et **Salaire Expert**.

  * Appel de l'extrait de compte **ACD COMPTA** depuis **Dia Client**.

  * Mise à jour du solde comptable du client sur demande.

  * Mise à jour de tous les soldes clients par le module d'importation.

  * Transfert du journal des ventes de **Dia Client** vers **ACD COMPTA**.

  * Harmonisation des codes Dossiers.

  * Harmonisation des comptes avec **ACD COMPTA**.




##  Paramétrage fiche Cabinet dans Dia Client

### Menu Généralités - [Cabinets](<https://assistance.suiteexpert.fr/hc/fr/articles/20610375356434>)

#### Onglet Compta / Fact

![Onglet Compta / Fact](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/suiteexpert_generalites_comptafact.png)

  1. **Type :** Indiquer **ACD COMPTA**.

  2. **Code cabinet pour la liaison avec la GI :****** Renseigner le code du cabinet de Comptabilité Expert.

  3. **Environnement GI :****** Indiquer l'environnement défini dans Comptabilité Expert.

  4. **Dossier :****** Sélectionner dans la liste le dossier de **ACD COMPTA** du cabinet.

  5. **Chemin Export :** Le chemin de l'export du fichier des écritures est automatiquement renseigné.




> **À noter :** La zone **Code cabinet pour la liaison avec la GI** permet de définir le code cabinet à rajouter devant les codes dossiers lors de la création ou de la mise à jour des dossiers (il n'est donc plus nécessaire de définir le code cabinet avec la valeur 1).

#### Onglet Production

![Onglet Production](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/suiteexpert_generalites_production.png)

  1. Indiquer **ACD COMPTA**.

  2. Renseigner le code du cabinet présent dans **ACD COMPTA**.

  3. Choisir l'environnement où seront créés les dossiers de production.




> **À noter :** Reproduire ce paramétrage pour activer le lien avec **Salaire Expert**.

##  Gestion des collaborateurs

### Menu Généralités - [Collaborateurs](<https://assistance.suiteexpert.fr/hc/fr/articles/17945858310034>)

Les collaborateurs sont créés dans **Dia Client**. Un bouton permet de créer / modifier les collaborateurs dans la production **Suite Expert**.

> **Attention :** Il est nécessaire d'appartenir au groupe **ADMIN** pour avoir accès à cette fonctionnalité. Le code **Collaborateur** doit être **obligatoirement** composé de quatre caractères.  
> Si le code groupe utilisateur, affecté au collaborateur, est supérieur à quatre caractères, il est alors automatiquement tronqué. La production **Suite Expert** se charge de la reconnaissance du code groupe.

  
![Liste des collaborateurs](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/suiteexpert_collaborateurs.png)

Une fois les collaborateurs créés dans **Dia Client** , cliquer sur le bouton **Maj des collaborateurs dans la production** pour créer / mettre à jour les collaborateurs dans **Comptabilité Expert**.

##  Création et mise à jour des destinataires d'ACD COMPTA

### Onglet Fiscal

L'onglet [**Fiscal**](<https://assistance.suiteexpert.fr/hc/fr/articles/20382198116754>) du module [**Dossier**](<https://assistance.suiteexpert.fr/hc/fr/articles/20383125340434>) appartenant au volet **GRC** est interfacé avec **ACD COMPTA** et **Salaire Expert**. Les destinataires (SIE, Conseil, OGA) seront automatiquement créés dans **ACD COMPTA** ainsi que tous les autres éléments de cet onglet.

![Dossier - onglet Fiscal](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/suiteexpert_dossier_fiscal.png)

Les listes******Forme juridique** , **Imposition** , **Régime TVA** , **Type Dossier** et **Régime fiscal** sont prédéfinies et non modifiables.

Trois types de genres peuvent être gérés : SIE, CONSEIL et OGA. Dans un premier temps, les genres SIE, OGA et CONSEIL doivent être créés. Ensuite, les affecter aux tiers concernés.

Menu **Généralités** \- [**Divers** ](<https://assistance.suiteexpert.fr/hc/fr/articles/20622451711762>)\- [**Genres** ](<https://assistance.suiteexpert.fr/hc/fr/articles/20618333769234>):

![Liste des genres](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/suiteexpert_genres_OGA.png)

##  Création d'un dossier dans ACD COMPTA et/ou Salaire Expert

### Création de l'exercice (gestion interne)

La création de l'exercice s'effectue depuis le bandeau gris, en cliquant sur le bouton de sélection pour accéder à la fenêtre d'**Exercices**. Cliquer ensuite sur le bouton ![Nouveau](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_nouveau.png) pour créer un nouvel exercice.

![Dossier - onglet Fiscal](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/suiteexpert_dossier_exercice.png)

**Attention :** Cette étape est obligatoire. En cas de non-respect, il est impossible de créer le dossier de production. Un message d'alerte vous invite alors à le faire.

### Configuration Suite Expert

Dans le menu **Production** , cliquer sur le module **Configuration liens Suite Expert**.

![Configuration liens Prod](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/suiteexpert_configuration_liens_prod.png)

Par défaut, le code dossier proposé pour **ACD COMPTA** et **Salaire Expert** est le code du dossier gestion. Toutefois, il est possible de modifier ce code pour l'un ou l'autre, ou bien pour les deux.

Ce code est limité à **10 caractères**.

##  Accès aux dossiers de production

### Menu Accueil - ACD COMPTA

Un simple clic sur le bouton **ACD COMPTA** permet de lancer le dossier comptable du client.

![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/suiteexpert_compta.png)

**Modification des coordonnées des dossiers de production :**

La modification des éléments dans le module GRC est automatiquement répercutée dans la production lors de l'enregistrement de la fiche, dès lors que le lien a été mis en place.

> **Attention :** Il est possible uniquement de modifier les coordonnées des dossiers de **Dia Client** vers **ACD COMPTA** ou **Salaire Expert** , et non l'inverse.

##  Appel de l'extrait de compte ACD COMPTA depuis Dia Client

Afin de pouvoir utiliser cette fonctionnalité, il est nécessaire de renseigner au préalable le compte comptable du tiers de la comptabilité du cabinet.

### Volet GRC - Module [Dossier ](<https://assistance.suiteexpert.fr/hc/fr/articles/20383125340434>)\- Onglet [Facturation](<https://assistance.suiteexpert.fr/hc/fr/articles/20386912441362>)

![Dossier - onglet Facturation - Compte](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/suiteexpert_dossier_facturation_compte.png)

Pour paramétrer le compte client, cliquer sur le bouton de sélection de la zone **Compte**.

> **Attention :** Le compte client doit toujours commencer par la lettre **C**.

### Appel de l'extrait de compte

Accéder aux soldes en cliquant sur le lien **Solde du compte dans les cabinets**.

![Dossier - onglet Facturation - Solde](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/suiteexpert_dossier_facturation_solde.png)

### Mise à jour du solde comptable du client sur demande (tous cabinets confondus)

Depuis la **Liste des soldes** , cliquer sur le lien **Mise à jour des soldes des comptes du dossier**.

![Soldes](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/suiteexpert_soldes.png)

### Mise à jour des soldes des comptes de tous les clients

Depuis la **Liste des soldes** , cliquer sur l'icône ci-dessous pour mettre à jour le solde des comptes de tous les clients.

![MAJ des soldes dossier](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/suiteexpert_soldes_maj_dossier.png)

### Transfert du journal des ventes et import dans ACD COMPTA

#### Exportation des écritures depuis le logiciel de gestion

L'exportation des écritures s'effectue depuis le volet **Cabinets** \- **Transfert en compta**.

![Transfert en comptabilité](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/suiteexpert_transfert_compta.png)

#### ACD COMPTA

Dans **ACD COMPTA** , aller dans le menu **Outils** \- **Importation** \- **Gamme Dia** \- **DiaFact****.**

![Import DiaClient](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/suiteexpert_importation_dc.png)

  * **Nom du fichier :** Indiquer le même chemin que celui référencé dans la fiche **Cabinet** ; ensuite sélectionner le fichier à importer.  
Le nom du fichier sera toujours : FAAAAMM.TRS - « F » étant un caractère fixe pour « Facturation » ; AAAA étant l’année ; MM le mois de transfert.

  * **Effacer le fichier d’interface :** Il est conseillé de cocher cette option de façon à ne pas importer de nouveau les écritures.

  * **Par rupture automatique des écritures par compte de tiers :** Permet, en mode pièce, d'effectuer une rupture pour chaque client et fournisseur.




##  Harmonisation des codes Dossier

L'harmonisation des codes dossier met à jour les codes dossier de **ACD COMPTA** et **Salaire Expert**. Elle s'effectue depuis **Dia Client** via le menu **Administration** \- **Outils** \- **ACD COMPTA** \- **Harmonisation des codes dossier**.

![Harmonisation des codes dossier](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/suiteexpert_harmonisation_codes_dossier.png)

##  Harmonisation des comptes avec ACD COMPTA

Cet utilitaire doit être uniquement utilisé si les comptes comptables ne commencent pas par la lettre "C". L'accès à cet utilitaire s'effectue depuis **Dia Client** via le menu **Administration** \- **Outils** \- **ACD COMPTA** \- **Harmonisation des comptes avec ACD COMPTA**.

![Harmonisation des comptes](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/suiteexpert_harmonisation_comptes.png)

Ce module modifie le numéro de compte client dans le dossier du cabinet. Ce numéro figure actuellement sur le volet **GRC** \- module [**Dossier**](<https://assistance.suiteexpert.fr/hc/fr/articles/20383125340434>) \- onglet [**Facturation**](<https://assistance.suiteexpert.fr/hc/fr/articles/20386912441362>)**.**
