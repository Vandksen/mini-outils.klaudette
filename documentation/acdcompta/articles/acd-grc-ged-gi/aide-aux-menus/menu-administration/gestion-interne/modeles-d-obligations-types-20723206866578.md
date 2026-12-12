# Modèles d'obligations - Types

- Rubrique : ACD GRC/GED & GI > Aide aux menus > Menu Administration > Gestion interne
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/20723206866578-Mod%C3%A8les-d-obligations-Types
- Mis à jour : 2025-01-23

---

La mise en place de modèles d'obligations types permet de créer de façon automatique les obligations sur un ou plusieurs clients, en utilisant un assistant. Ce module est accessible depuis le menu **Administration **- **Gestion interne** - **Modèles** - **Modèles d'Obligations-Types**. La fenêtre se présente comme ci-dessous :

![Liste des modèles](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/modeles_obligations_fenetre.png)

  
![Quitter](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_quitter.png) | Quitter  
---|---  
![Nouveau](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_nouveau.png) | Créer un modèle d'obligations  
![Supprimer](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_supprimer.png) | Supprimer un modèle  
![Imprimer](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_imprimer.png) | Imprimer la liste des modèles  
![Renumérotation](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_obligation.png) | Obligation  
  
Se positionner d'abord sur le répertoire **Modèles d'Obligations-Types** et cliquer sur le bouton ![Nouveau](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_nouveau.png) pour créer un nouveau modèle d'obligation type.  
  


![Création de modèle](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/modeles_obligations_crea_modele.png)  
  


Renseigner le **Code** ainsi que le **Libellé ,** puis cliquer sur ![Enregistrer](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_enregistrer.png). Le modèle qui vient d'être créé (**PRESENT** dans cet exemple) apparaît dans la liste à gauche. Le sélectionner et cliquer sur ![Nouveau](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_nouveau.png) pour créer la charge.  
  


![Création d'obligation'](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/modeles_obligations_crea_obligation.png)  
  


  * **Code Mission : **Sélectionner le code de l'obligation type ou cliquer sur le bouton ![Nouveau](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_nouveau.png) pour en créer une.
  * **Code Prestation :** Sélectionner le code de la prestation à utiliser par le bouton de sélection.
  * **Libellé :** Il s'agit du libellé de la prestation à associer à cette charge. Il est possible de le modifier.
  * **Code collaborateur :** Renseigner le collaborateur associé dans le cas où c'est lui qui s'occupe de la charge, quel que soit le dossier en général.
  * **Niveau collaborateur :** Indiquer le niveau du collaborateur défini par rapport à la fiche client.
  * **Périodicité : **Périodicité de l'obligation (mensuelle, trimestrielle, ...).
  * **Nb Ech. :** Nombre de mois par rapport à la périodicité.
  * **Détermination de la date de première échéance : **Date à partir de laquelle la première date d'échéance de la charge doit être générée.
  * **Ecart en jours : **Sert à définir pour la charge l'écart en nombre de jours.  _Exemple : TVA au 19, si 5 jours = entre le 14 et le 19._
  * **Relative à la date de début d'exercice :** Si la charge est relative à la date de début d'exercice, préciser le nième mois et le jour.  _Exemple :_ pour une TVA au 19, cela donne : 2ème mois le 19).
  * **Relative à la date de fin d'exercice : **Si la charge est relative à la date de fin d'exercice (par conséquent, sur N+1) préciser le nième mois et le jour.
  * **Fixe par rapport à une année de référence :** Si la charge est relative à une date fixe.  _Exemple :_ la liasse fiscale doit être réalisée au 30/04 de l'année N+1. Si la clôture est en décembre, alors cela donne : JJ/MM = 30/04, Année = N+1.
  * **Par rapport à la table de correspondance : **Cocher cette option pour choisir une table de correspondance, préalablement créée depuis le menu **Administration** - **Gestion interne** - **Modèles** - **Table correspondance**.
  * **Alarme : **Mettre en place un rappel se déclenchant un nb de jour(s) avant l'obligation.



Cliquer ensuite sur ![Enregistrer](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_enregistrer.png) pour enregistrer. Répéter l'opération autant de fois que nécessaire. Pour créer une obligation liée à une charge, sélectionner la charge et cliquer sur ![Nouveau](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_nouveau.png).  
  


![Création de prestation](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/modeles_charges_crea_obligation.png)

  * **Code Prestation : **Sélectionner le code de la prestation à utiliser avec le bouton de sélection.
  * **Libellé : **Il s'agit du libellé de la prestation à associer à cette obligation. Il est possible de le modifier.
  * **Code collaborateur :** Renseigner le collaborateur associé dans le cas où c'est lui qui s'occupe de la charge, quel que soit le dossier en général.
  * **Niveau collaborateur : **Indiquer le niveau du collaborateur défini par rapport à la fiche client.
  * **Génération d'obligations à chaque échéance de la charge : **Générer automatiquement une ou plusieurs obligation(s) à chaque échéance programmée dans la charge.
  * **Détermination de la date de première échéance :** Date à partir de laquelle la première date d'échéance de la charge doit être générée.
  * **Périodicité :** Périodicité de la charge (mensuelle, trimestrielle, ...).
  * **Nb Ech. : **Nombre de mois par rapport à la périodicité.
  * **Détermination de la date de première échéance : **Date à partir de laquelle la première date d'échéance de la charge doit être générée. Plusieurs options sont disponibles.
  * **Par rapport à la table de correspondance :** Cocher cette option pour choisir une table de correspondance, préalablement créée depuis le menu **Administration** - **Gestion interne** - **Modèles** -** Table correspondance**.
  * **Alarme : **Mettre en place un rappel se déclenchant un nb de jour(s) avant l'obligation.



Cliquer ensuite sur le bouton ![Enregistrer](https://www.suiteexpert.fr/AideProd/DiaClient/images/Administration/ic_enregistrer.png) pour enregistrer l'obligation. Répéter l'opération autant de fois que nécessaire.
