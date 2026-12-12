# Export des éléments de paie

- Rubrique : ACD GRC/GED & GI > Aide aux menus > Menu Planning
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/20378498175634-Export-des-%C3%A9l%C3%A9ments-de-paie
- Mis à jour : 2025-01-22

---

**Dia Client** permet d'exporter les éléments de paie générés à partir de la saisie du planning groupware. Une tâche du planning peut donc être associée à un motif de paie : congés payés, maladie… Ces données prépaie sont ensuite envoyées sur **i-Paie.**

**Principe de fonctionnement et prérequis** :

  * L’installation et la configuration d’i-Paie doivent avoir été faites au préalable.
  * Le dossier paie du cabinet doit avoir été publié sur **i-Paie.**
  * La fiche cabinet doit obligatoirement être rattachée à son dossier **Dia Client** (le créer s’il est inexistant).
  * Les collaborateurs de **Dia Client **doivent être associés aux employés du dossier de paie.
  * Alimenter le planning groupware pour chaque collaborateur.



##  Paramétrages

Aller dans le menu **Généralités** - [Cabinets](<https://assistance.suiteexpert.fr/hc/fr/articles/20610375356434>). La fenêtre **Liste des cabinets** s’ouvre, positionner la souris sur le cabinet à paramétrer, puis cliquer sur le bouton **Nouveau **![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Gestion_interne/ic_nouveau.png).

### Définir le dossier Dia Client du cabinet : onglet Paie

Sélectionner le dossier **Dia Client** du cabinet ou le créer si nécessaire :

![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Planning/export_paie_liste_cabinets_onglet_paie.png)  
  


Un contrôle de configuration est effectué.  
  


![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Planning/export_paie_liste_cabinets_onglet_paie_2.png)

  
Cliquer sur **Établir une licence i-Paie pour gérer les congés du Cabinet** si le contrôle le demande.

Dans le cas présent, le dossier **Dia Client** du cabinet n’a pas été associé à son dossier de paie correspondant. Cliquer sur la disquette pour enregistrer.

Appeler le dossier du cabinet par la touche **[F2]**.

Ensuite, aller dans le menu **Production** - **Configuration** et indiquer le code du dossier de paie correspondant :

![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Planning/export_paie_configuration_liens_suiteexpert.png)  
  


Retourner dans la gestion du cabinet pour continuer le paramétrage :  
  


![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Planning/export_paie_liste_cabinets_onglet_paie_3.png)

  
Contrôler que toutes les coches soient vertes.  
  


> **À noter** : Si la coche **Dossier de paie publié** est **rouge** , ouvrir alors le programme de **Paie **et publier le dossier du cabinet dans **i-Paie**.

  
Cliquer ensuite sur **Configurer la liaison Collaborateur/Employé paie**.  
  


### Configurer la liaison Collaborateur / Employé paie

  
![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Planning/export_paie_config_liaison_collab_employe.png)

  
Le programme tente de lier les collaborateurs de **Dia Client **et les salariés **Paie **en fonction du **Nom **et du **Prénom**. Ici, les 3 salariés ont été liés automatiquement. Pour les autres salariés, l’association peut être effectuée manuellement en sélectionnant le collaborateur non lié et en cliquant sur le bouton + :  
  


![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Planning/export_paie_config_liaison_collab_plus.png)

  
Sélectionner l’employé **Paie** correspondant au collaborateur **Dia Client.**

Enfin, cliquer sur **Enregistrer** pour valider l'affectation.  
  


### Configurer la liaison tâche planning / Motifs absences paie

Cliquer sur **Configurer la liaison tâche planning/Motifs absences** :

![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Planning/export_paie_liste_cabinets_onglet_paie_4.png)

  
Sélectionner dans la **Liste des types de tâches** celle qui correspond à un motif d’absence de la paie :  
  


![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Planning/export_paie_liste_types_taches.png)  
  


> **À noter** : les tâches du planning se paramètrent dans le menu **Administration** \- **Planning** \- **Types de tâches**.

Double-cliquer sur une tâche pour voir apparaître son détail.  
  


![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Planning/export_paie_liste_types_taches_detail.png)

  
Cliquer sur **Aucun motif absence paie defini** pour attribuer un motif d'absence **Paie** à la tâche **Dia Client**.

![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Planning/export_paie_liste_types_taches_detail_motif_absence.png)

  
Choisir le cabinet concerné et le motif **Paie** correspondant. Cliquer sur **Enregistrer.  
  
**

![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Planning/export_paie_liste_types_taches_2.png)

  
La colonne **Code motif d'absence** permet d'identifier les tâches paramétrées.

Répéter les opérations pour toutes les autres tâches à lier.

##  Utilisation

Dans le volet **Mon bureau** , cliquer sur le module **Mes Plannings** et créer une tâche liée à un motif d’absence.

![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Planning/export_paie_mon_bureau_mes_plannings_nouveau.png)

  
La tâche **Congés** est liée à un motif d’absence paie et cette absence est signalée comme **à envoyer dans la paie**.  
  


![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Planning/export_paie_mon_bureau_mes_plannings_envoi_vers_paie.png)  
  


> **À noter** : Cliquer sur le lien **Absence à envoyer dans la paie** permet de forcer le statut de l’absence.

  
Aller dans le menu **Planning** - **Export des éléments de paie** :  
  


![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Planning/export_paie_export_elements_paie.png)  
  


> **À noter** : Il est possible de décocher certaines tâches ne devant pas être exportées.

  1. Comme il s’agit du premier export pour ce cabinet, saisir la date de début du planning à prendre en compte.
  2. Cliquer sur **Rechercher** pour remonter les tâches types d’absence de planning.
  3. Enfin, cliquer sur **Exporter** pour mettre à jour **i-Paie.**



![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Planning/export_paie_export_taches.png)  
  


Cliquer sur **Oui** pour confirmer.  
  


![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Planning/export_paie_export_taches_confirm.png)  
  


Le traitement est terminé. Ce message d'erreur peut apparaître en cas de mauvais paramétrage :  
  


![](https://www.suiteexpert.fr/AideProd/DiaClient/images/Planning/export_paie_export_taches_erreur.png)
