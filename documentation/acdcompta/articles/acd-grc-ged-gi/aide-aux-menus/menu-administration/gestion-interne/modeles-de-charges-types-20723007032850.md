# Modèles de charges - Types

- Rubrique : ACD GRC/GED & GI > Aide aux menus > Menu Administration > Gestion interne
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/20723007032850-Mod%C3%A8les-de-charges-Types
- Mis à jour : 2025-01-23

---

La mise en place de modèles de charges types permet de créer de façon automatique les charges sur un ou plusieurs clients, en utilisant un assistant. Ce module est accessible depuis le menu **Administration** - **Gestion interne** - **Modèles** - **Modèles de Charges-Types**. La fenêtre se présente comme suit :

![Liste des modèles](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/modeles_charges_fenetre.png)

  
![Quitter](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_quitter.png) | Quitter  
---|---  
![Nouveau](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_nouveau.png) | Créer un modèle de charges  
![Supprimer](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_supprimer.png) | Supprimer un modèle  
![Imprimer](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_imprimer.png) | Imprimer la liste des modèles  
  
**Type :**  
![Charge avec obligation](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_charge_avec_obli.png) | Charge avec obligation  
---|---  
![Renumérotation](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_obligation.png) | Obligation  
![Charge sans obligation](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_charge_sans_obli.png) | Charge sans obligation  
  
  
Se positionner d'abord sur le répertoire **Modèles de Charges-Types** et cliquer sur le bouton ![Nouveau](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_nouveau.png) pour créer un nouveau modèle de charge type.  
  


![Création de mission](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/modeles_charges_crea_mission.png)  
  


Renseigner le **Code** ainsi que le **Libellé ,** puis cliquer sur ![Enregistrer](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_enregistrer.png). Le modèle qui vient d'être créé (**PRESENT** dans cet exemple) apparait dans la liste à gauche.  
  


![Répertoire modèle](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/modeles_charges_present.png)  
  


Sélectionner le modèle et cliquer sur ![Nouveau](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_nouveau.png) pour créer la charge.

  
![Création de charge](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/modeles_charges_crea_charge.png)  
  


  * **Code Mission :** Sélectionner le code de la charge type ou cliquer sur le bouton ![Nouveau](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_nouveau.png) pour en créer une.
  * **Code Prestation :** Sélectionner le code de la prestation à utiliser par le bouton de sélection.
  * Libellé : Il s'agit du libellé de la prestation à associer à cette charge. Il est possible de le modifier.
  * **Code collaborateur : **Renseigner le collaborateur associé dans le cas où c'est lui qui s'occupe de la charge, quel que soit le dossier en général.
  * **Niveau collaborateur :** Indiquer le niveau du collaborateur défini par rapport à la fiche client.
  * **Durée :** Durée de la charge par rapport à la périodicité.
  * **Quantité :** Quantité de la charge par rapport à la périodicité.
  * **Périodicité :** Périodicité de la charge (mensuelle, trimestrielle, ...).
  * **Nb Ech. : **Nombre de mois par rapport à la périodicité.
  * **Détermination de la date de première échéance :** Date à partir de laquelle la première date d'échéance de la charge doit être générée.
  * **Ecart en jours :** Sert à définir pour la charge l'écart en nombre de jours.  _Exemple : TVA au 19, si 5 jours = entre le 14 et le 19._
  * **Relative à la date de début d'exercice :** Si la charge est relative à la date de début d'exercice, préciser le nième mois et le jour.  _Exemple :_ pour une TVA au 19, cela donne : 2ème mois le 19).
  * **Relative à la date de fin d'exercice : **Si la charge est relative à la date de fin d'exercice (par conséquent, sur N+1) préciser le nième mois et le jour.
  * **Fixe par rapport à une année de référence :** Si la charge est relative à une date fixe.  _Exemple :_ la liasse fiscale doit être réalisée au 30/04 de l'année N+1. Si la clôture est en décembre, alors cela donne : JJ/MM = 30/04, Année = N+1.
  * **Par rapport à la table de correspondance : **Cocher cette option pour choisir une table de correspondance, préalablement créée depuis le menu **Administration** - **Gestion interne** - **Modèles** - **Table correspondance**.



Cliquer ensuite sur ![Enregistrer](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_enregistrer.png) pour enregistrer. Répéter l'opération autant de fois que nécessaire pour les charges et/ou d'obligations.

Pour créer une obligation liée à une charge, sélectionner la charge et cliquer sur ![Nouveau](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_nouveau.png).

![Création de prestation](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/modeles_charges_crea_obligation.png)

  * **Code Prestation : **Sélectionner le code de la prestation à utiliser par le bouton de sélection.
  * **Libellé :** Il s'agit du libellé de la prestation à associer à cette obligation. Il est possible de le modifier.
  * **Code collaborateur :** Renseigner le collaborateur associé dans le cas où c'est lui qui s'occupe de la charge, quel que soit le dossier en général.
  * **Niveau collaborateur :** Indiquer le niveau du collaborateur défini par rapport à la fiche client.
  * **Génération d'obligations à chaque échéance de la charge :** Générer automatiquement une ou plusieurs obligation(s) à chaque échéance programmée dans la charge.
  * **Détermination de la date de première échéance :** Date à partir de laquelle la première date d'échéance de la charge doit être générée.
  * **Périodicité : **Périodicité de la charge (mensuelle, trimestrielle, ...).
  * **Nb Ech. :** Nombre de mois par rapport à la périodicité.
  * **Détermination de la date de première échéance : **Date à partir de laquelle la première date d'échéance de la charge doit être générée. Plusieurs options sont disponibles.
  * **Par rapport à la table de correspondance : **Cocher cette option pour choisir une table de correspondance, préalablement créée depuis le menu **Administration** - **Gestion Interne** \- **Modèles** - **Table correspondance**.
  * **Alarme : **Mettre en place un rappel se déclenchant un nb de jour(s) avant l'obligation.



Cliquer ensuite sur le bouton ![Enregistrer](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_enregistrer.png) pour enregistrer l'obligation. Répéter l'opération autant de fois que nécessaire.
