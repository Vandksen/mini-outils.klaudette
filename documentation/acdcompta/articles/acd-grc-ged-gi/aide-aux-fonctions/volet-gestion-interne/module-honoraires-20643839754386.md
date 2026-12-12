# Module Honoraires

- Rubrique : ACD GRC/GED & GI > Aide aux fonctions > Volet Gestion Interne
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/20643839754386-Module-Honoraires
- Mis à jour : 2026-11-06

---

La mise en place des honoraires permet de définir les échéanciers de facturation et de règlement du client. La facturation automatique se base sur les honoraires définis ici. L’ordre des lignes détermine l’ordre d’impression sur la facture. Accéder au module **Honoraires** depuis le volet **GI.  
  
**

Quelles que soient les méthodes de facturation, il est possible d'automatiser et combiner :

  * une facturation provisionnelle, une fois par an, périodique ou suivant un modèle d’échéancier,
  * une facturation forfaitaire, ponctuelle ou périodique,
  * une facturation sur réalisé, sur la base des temps (heures ou quantités) ou des travaux saisis,
  * une facturation des bulletins et/ou écritures au réel (en cas d’import d’un fichier externe provenant d’un autre logiciel),
  * et inclure automatiquement les frais de chancellerie,
  * et associer chaque honoraire à un échéancier de règlement spécifique.



![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Volet_Gestion_Interne/honoraires.png)  
  


##  Mise en place des honoraires

Pour mettre en place les honoraires, deux possibilités :

###  Via l'icône Nouveau ![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Gestion_interne/ic_nouveau.png)

![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Volet_Gestion_Interne/honoraires_manuel.png)

  * **Ordre** : Permet de modifier l'ordre de la prestation dans la liste.
  * **Prestation** : Choisir la prestation à facturer.
  * **Mission** : Mission associée.
  * **Libellé** : Propose par défaut le libellé de la prestation. Il est modifiable.
  * **Type** : Selon si la facturation s'effectue en provisionnel, forfaitaire, au réalisé, des frais de chancellerie ou aux bulletins et écritures importés : 
    * **Forfait** : Montant forfaitaire périodique ne générant pas de régularisations en fin d’année.
    * **Réalisé** : Il s'agit du réalisé de la période de facturation : les temps et les quantités saisis en fonction de la nature de la tâche (hors prestations incluses dans la demande d’acomptes).
    * **Provisionnel** : (= acomptes) Identique au type **Forfait** avec possibilité de régularisations automatiques des compléments d’honoraires.
    * **Frais de chancellerie** : Permet de calculer en automatique des frais de dossier par exemple.



> **Attention** : L'honoraire **Frais de chancellerie** doit être défini de la même manière que l'honoraire de la mission à laquelle il est rattaché : même date de début (date déclenchement du premier honoraire) - même périodicité. Cependant, aucun montant d'échéance n'est à définir car les **Frais de chancellerie** se calculent par un pourcentage du total de la facture. C'est pourquoi, si les périodicités ne sont pas identiques, les **Frais de chancellerie** peuvent être à zéro. Dans le cas où il y a plusieurs honoraires pour un dossier sur des missions différentes (ex : acompte tenue et acompte social), les **Frais de chancellerie** ne sont à affecter que sur l’une des missions, mais lors de la pré-facturation, ils s’imputeront sur l’intégralité des honoraires déclenchés : ils seront cumulés. Ce cumul ne pourra être ventilé par mission, il sera imputé en intégralité sur la mission de l’honoraire.

  * **Bulletin / écritures** : Permet de facturer des nombres d’écritures ou de bulletins de paie provenant d'autres logiciels. Pour plus de renseignements, se référer à l'article [Import des bulletins et écritures](<https://assistance.suiteexpert.fr/hc/fr/articles/20658983006610>).
  * **Début** : Mois et année de la première facturation
  * **Périodicité** : Mensuelle, trimestrielle, annuelle...

  * **Nb Ech **: Nombre d'échéances proposé par défaut en fonction de la périodicité.
  * **Échéance** : Montant d'une échéance, si le type est provisionnel ou forfait.



> **Remarque** : Renseigner l'échéance et en fonction du nombre, le montant sera calculé automatiquement et réciproquement.

###  Via l'icône Génération automatique des honoraires ![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Gestion_interne/ic_assistant.png)

![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Volet_Gestion_Interne/honoraires_assistant.png)

  
Préciser si la génération des honoraires doit s'effectuer depuis les **Missions ,** les **Budgets** ou depuis un **Modèle de facturation d'honoraires**.  
  


![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Volet_Gestion_Interne/honoraires_assistant_generation.png)  
  


La fenêtre suivante apparaît :  
  


![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Volet_Gestion_Interne/honoraires_assistant_generation2.png)  
  


Modifier éventuellement les éléments proposés puis cliquer sur **Générer.**

> **À noter** : Les honoraires déjà présents apparaissent en rouge sur fond bleu et ne peuvent être générés une nouvelle fois.

### Gestion de l'échéancier de facturation (Plan de facturation)

![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Volet_Gestion_Interne/honoraires_planfacturation.png)  
  
  
![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Gestion_interne/ic_valider.png) | Valider  
---|---  
![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Gestion_interne/ic_nouveau.png) | Nouvelle échéance  
![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Gestion_interne/ic_supprimer.png) |  Supprimer l'échéance sélectionnée  
![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Volet_Gestion_Interne/ic_forcer.png) |  Débloquer/Rebloquer le forçage de l'échéancier  
![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Volet_Gestion_Interne/ic_repercuter.png) |  Répercuter le montant de l'échéance sélectionnée sur les suivantes  
  
  
L’échéancier est généré automatiquement selon les paramètres de l’honoraire saisis précédemment. Il précise les dates auxquelles seront établies les factures et le montant prévu de l’échéance. Dans la colonne de droite d’une échéance, on peut suivre le montant réellement facturé (possibilité de le forcer dans la pré-facturation ou en cliquant sur l'icône ![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Volet_Gestion_Interne/ic_forcer.png)). Il est possible de supprimer une échéance de l’honoraire. Le rajout d’une échéance se fait selon le principe de l’insertion, avec attribution automatique de la date.

**Attention** : Lors de la pré-facturation sur le dossier, une coche est visible sur l'échéance en cours de facturation pour signifier son blocage (zone **Montant Facturé** vierge).

###  Gestion de l'échéancier de règlement

L'échéancier de règlement est déterminé par deux points :

  * Volet **GRC** \- Module **Dossier** \- onglet [Facturation](<https://assistance.suiteexpert.fr/hc/fr/articles/20386912441362>)**,** préciser le nombre de règlements par facture :



![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Volet_Dossier_GRC/onglet_facturation_bis.png)

  * Par rapport à la périodicité de la facturation :



![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Volet_Dossier_GRC/onglet_facturation_bis2.png)

###  Gestion des tarifs

Cliquer sur **Prix de vente théoriques prestations spécifiques S10 pour** accéder à la gestion des tarifs. Ceux-ci peuvent être spécifiques à un dossier ou à une famille de dossiers, pour une prestation ou une famille de prestations. Les tarifs sont gérés par date de validité, ce qui signifie qu'un historique est conservé.

**Exemple de la valorisation d'un bulletin de salaire :**

Accéder à la valorisation de la prestation depuis le menu **Administration** - **Gestion interne** - **Prestations** \- onglet **Valorisation**.

![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/prestation_onglet_valorisation.png)

**  
Prix de vente standard :** Indiquer le prix ainsi que la date d'application puis enregistrer.

Le lien **Prix de vente définis** permet de connaître le nombre de prix mémorisés et d'accéder à la modification ou à l'ajout d'un nouveau prix.  
  


![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/prestation_liste_prix_vente.png)  
  


Cliquer sur ![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_nouveau.png) pour ajouter un nouveau tarif :

  
![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/prestation_liste_prix_vente_nouveau.png)  
  


  * **Dossier** : Sélectionner le dossier concerné via le bouton de sélection.
  * **Famille dossiers** : Indiquer la famille de dossiers.
  * **Code exercice** : Préciser l'exercice.
  * **Code mission** : Sélectionner la mission.
  * **Date de valeur** : Renseigner la date à partir de laquelle le tarif doit s'appliquer.
  * **Montant** : Indiquer le prix unitaire.
  * **Formule de calcul prix de vente** : Indiquer la formule de calcul ainsi que la date d'application puis enregistrer.



Le lien **Formules de calcul prix de vente définis** permet de connaître le nombre de formules mémorisées et d'accéder à la modification ou l'ajout d'un nouveau mode de calcul.  
  


![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/prestation_formule_calcul_prix_vente.png)  
  


Cliquer sur ![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_nouveau.png) pour ajouter un nouveau tarif :

  
![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/prestation_formule_calcul_prix_vente_nouveau.png)

  
Renseigner les différents champs.  
  


**Dans le cas où la formule de calcul fait référence aux prix de vente ou au prix de revient du collaborateur :  
  
**

Aller dans le menu **Généralités** - [Collaborateurs](<https://assistance.suiteexpert.fr/hc/fr/articles/17945858310034>) et double-cliquer sur le collaborateur concerné - onglet **Valorisation.**  
  


![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Generalites/collaborateurs_onglet_valorisation.png)  
  


Préciser les prix ainsi que la date d'application.
