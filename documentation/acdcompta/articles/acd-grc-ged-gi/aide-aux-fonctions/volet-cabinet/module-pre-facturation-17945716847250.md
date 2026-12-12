# Module Pré-facturation

- Rubrique : ACD GRC/GED & GI > Aide aux fonctions > Volet Cabinet
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/17945716847250-Module-Pr%C3%A9-facturation
- Mis à jour : 2026-10-09

---

Ce module permet de générer et de « réviser » la pré-facturation à l’écran ou sur une édition préparatoire, tous honoraires confondus ou par type (forfait, provisionnel, réalisé, exceptionnel, débours, sous-traitance, régularisation, écritures, bulletins). Il est possible de mémoriser les paramètres de sélection.

**Il s’agit d’une proposition de facturation.**

Accéder au module **Pré-Facturation** depuis le volet **Cabinets****.**  


![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation.png)

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Gestion_interne/ic_nouveau.png) | Démarrer une pré-facturation  
---|---  
![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Gestion_interne/ic_loupe.png) | Ouvrir le détail d'une pré-facturation  
![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Gestion_interne/ic_supprimer.png) | Supprimer la pré-facturation en cours  
![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/ic_liberer_brouillard.png) | Libérer le brouillard (outil de maintenance uniquement)  
  
À chaque lancement de pré-facturation, une fenêtre apparaît proposant l'utilisation d'un modèle :

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_message.png)  


Pour la première fois, répondre **Non**. Pour les fois suivantes, répondre **Oui****** si des modèles ont été au préalable enregistrés et choisir le modèle dans la liste proposée. Quatre pages de sélection se présentent :

  * Choix d'un cabinet si multi-cabinets, d'un dossier, d'un portefeuille, …
  * Choix d'un exercice et/ou de dates d'exercice
  * Choix d'un collaborateur traitant, d'un service, …
  * Choix d'une mission, d'une famille de prestations, d'une prestation, …



Pour compléter les différents champs, utiliser le bouton de sélection (choix unique) ou l'icôle ![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/ic_selection_avancee.png) (pour un choix multiple).

Il est possible de se déplacer de page en page et d'accéder à la première ou à la dernière page via les boutons suivants :

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/ic_page_suivante.png) | Page suivante  
---|---  
![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/ic_page_precedente.png) | Page précédente  
![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/ic_premiere_page.png) | Première page  
![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/ic_derniere_page.png) | Dernière page  
  
## Préparation de la pré-facturation

Les paramètres à prendre en compte pour la pré-facturation sont à préciser en dernière page (4/4).

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_derniere_page.png)

**Préfacturation :**

  * **Date** : Mois et année de la pré-facturation. Il est également possible de renseigner la date en cliquant sur le calendrier.
  * **Libellé** : Il s'affiche automatiquement mais il reste modifiable par l'utilisateur et permet d’identifier le brouillard. Un brouillard est une pré-facturation qui n’a pas été validée (non génération des factures définitives). Plusieurs brouillards peuvent être créés (un par chef de mission par exemple), ils sont listés et sont accessibles en entrant dans le module de pré-facturation.
  * **Facturation des temps pour la période du** : Dates permettant de sélectionner les temps saisis. Par défaut, la date de début est renseignée au 1er jour du mois de facturation de l'année précédente, ceci afin que soient proposés les temps passés en reliquat. Seul le chapitre **Forfait et Provisionnel** n'est pas influencé par la modification des dates.



**Chapitres à calculer****:**

  * **Forfait et Provisionnel** : A cocher pour facturer les honoraires définis de type forfait ou provisionnel.
    * **Récupérer les échéances non facturées des périodes précédentes** : Facturer les échéances précédentes qui n'ont pas encore été facturées.
    * Regrouper sur la même facture : Cocher cette case pour regrouper sur une même facture.
  * **Réalisé****** : Facturer le réalisé prévu dans les honoraires des clients. Les lignes de temps seront typées au fur et à mesure en « facturé » et ne ressortiront pas dans la facturation du mois suivant.
    * Détailler les prestations par : Cocher cette case pour détailler les lignes de temps par famille de collaborateur, par collaborateur ou par lignes de temps.
  * **Exceptionnel****** : Facturer le réalisé non prévu dans les honoraires des clients.
  * **Régul. des provisions** : Etablir une facture de régularisation. Une régularisation des temps saisis par rapport aux honoraires déjà facturés sera effectuée.
    * **Générer des régularisations négatives :** À cocher si un avoir doit être généré dans le cas d'une régularisation négative.
    * **Générer sur la dernière période uniquement :** Générer cette facture sur la dernière période uniquement et non sur la totalité des honoraires prévus.
    * **Ne pas tenir compte de la facturation de la période en cours :** À cocher si vous ne souhaitez pas tenir compte de la facturation des provisions pour la période en cours.
  * **Débours / Frais Collaborateurs****** : Facturer les prestations de type débours.
  * **Sous-traitance****** : Facturer les prestations de type sous-traitance.
  * **Bulletin (facturé selon le nombre importé) et Ecriture (facturé selon le nombre importé)****** : Facturer les écritures et les bulletins issus d'un import texte.
  * **Frais de chancellerie** : Facturer les prestations de type chancellerie, c'est-à-dire des débours automatiques calculés selon un pourcentage défini (3 % par exemple) à partir du montant HT des factures. Attention, ils ne se calculent pas sur les chapitres **Débours** / **Frais Collaborateurs** et **Sous-traitance**.



### Paramètres avancés

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_param_avances.png)  
  
**Paramètres complémentaires****:**

  * **Une facture par exercice** : A cocher pour avoir une facture par exercice, sinon il est possible de gérer plusieurs exercices sur une même facture.
  * **Une facture par mission** : A cocher pour avoir une facture par mission, sinon il est possible de gérer plusieurs missions sur une même facture.



**Options de Génération****:**

  * **Cocher les lignes générées** : Pour que les lignes à facturer soient sélectionnées.
  * **Créer les lignes à zéro** : Pour générer les lignes sans quantité ni montant.
  * **Validation par chapitre obligatoire** : Pour valider chapitre par chapitre.



**Type de Temps à prendre en compte** : Sélectionner l'option permettant de choisir les lignes de temps à traiter dans la facturation : les temps validés, non validés ou tous les temps.

**Cabinet de facturation** : Sélectionner l'option permettant soit de facturer le client sur son cabinet ou celui défini dans les honoraires, soit de choisir un autre cabinet fixe pour l’ensemble des clients.

**Référence****** : Par défaut, aucune référence n’est précisée. Il est possible d'en définir une ou d'indiquer que le libellé de la 1ère ligne de la facture fait office de référence.

**Commentaire****** : Par défaut, aucun commentaire n’est précisé. Il est possible d'en définir un ou d'indiquer que le libellé de la 1ère ligne de la facture fait office de commentaire.

**A noter** : Les modèles de factures livrés ne prévoient pas de zone de commentaire. Il est donc nécessaire d'établir un modèle de facture spécifique.

**Modalités de règlement** : Par défaut, les modalités de règlement appliquées le seront en fonction du paramétrage de chaque client. Toutefois, une nouvelle règle de calcul de la date d’échéance peut être spécifiée pour l’ensemble des clients. Le mode de règlement peut lui aussi être modifié pour l’ensemble des clients.

Cliquer sur ![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Gestion_interne/ic_quitter.png) pour sortir et revenir sur la fenêtre précédente.

Une fois les différentes options sélectionnées, cliquer sur **Go****** pour lancer le traitement. Un message apparaît, proposant d'enregistrer la requête pour pouvoir l'utiliser ultérieurement :  


![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_message_enregistrer.png)  


En cliquant sur **Oui** , procéder à l'enregistrement :  


![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation__enregistrer.png)  


Indiquer un libellé puis renseigner si la pré-facturation doit être de type **Privée******(vous seul(e) la verrez) ou **Publique******(elle sera visible par tous). Cliquer ensuite sur ![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Gestion_interne/ic_enregistrer.png) pour l'enregistrer.

> **Attention** : A partir du moment où la génération de la pré-facturation a été lancée (bouton **GO**), les lignes de saisie (en rouge dans la saisie des temps) et les honoraires concernés par cette facturation sont inaccessibles en modification et en suppression. Une fois les données contrôlées, procéder à la validation du brouillard et à la génération des factures, ou supprimer le brouillard.

## Révision de la pré-facturation

Réviser entièrement le brouillard de pré-facturation à l'écran :

  * Modifier les montants.
  * In)valider des lignes, avec abandon ou conservation du reliquat pour la prochaine facturation.
  * Saisir des lignes complémentaires...



Ou, imprimer le brouillard de pré-facturation pour le (faire) contrôler avant de le reprendre pour lui donner sa forme définitive :

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_brouillard.png)

Les chapitres cochés sont ceux qui contiennent des éléments à facturer. Le nombre de futures factures ainsi que le nombre de dossiers concernés s’affiche. Il est possible d’accéder aux lignes de temps non prises en compte dans la pré-facturation en cliquant sur le lien **X lignes de temps ignorées**.

Cliquer sur ![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Gestion_interne/ic_imprimer.png) pour imprimer la pré-facturation :

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_imprimer.png)

  
Choisir le type d'impression puis cliquer sur **Valider****** :

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_imprimer2.png)

Cliquer sur **Aperçu****** pour prévisualiser la pré-facturation avant impression :

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_apercu.png)

  
Une fois la pré-facturation générée, cliquer sur ![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Gestion_interne/ic_loupe.png) pour visualiser le chapitre sélectionné, ou sur ![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/ic_chapitres.png) pour afficher tous les chapitres (recommandé).

L'écran suivant se présente en deux parties horizontales, la partie supérieure montrant les clients à facturer et la partie inférieure, le détail à facturer :

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_affichage_chapitres.png)

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Gestion_interne/ic_quitter.png) | Quitter le module  
---|---  
![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Gestion_interne/ic_imprimer.png) | Imprimer la pré-facturation.  
![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/ic_actualiser.png) | Actualiser le montant des frais de chancellerie (si des lignes ont été ajoutées).  
![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/ic_cocher_decocher.png) | Cocher ou décocher toutes les lignes.  
  
La partie inférieure de la fenêtre indique le détail à facturer.

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Gestion_interne/ic_nouveau.png) | Ajout d'une ligne à facturer  
---|---  
![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/ic_lignedetemps.png) | Détail de la ligne de temps.  
![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Gestion_interne/ic_loupe.png) | Détail de la ligne de la facture.  
![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/ic_deplacer_ligne.png) | Déplacer la ligne sélectionnée de haut en bas ou de bas en haut.  
  
> **À noter :** Pour modifier le montant d'une ligne, la sélectionner puis cliquer sur la case **Montant****** et modifier la valeur.

### Ajout d'une ligne à facturer : 

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_nouvelle_ligne.png)

  * **Chapitre****** : Indiquer le chapitre concerné.
  * **Exercice****** : Sélectionner l'exercice.
  * **Mission****** : Associer la ligne à une mission.
  * **Prestation****** : Choisir la prestation à facturer (le mode de calcul est affiché pour rappel).
  * **Collaborateur****** : Préciser le collaborateur traitant.
  * **Libellé****** : Repris automatiquement mais modifiable.
  * **Qte****** : Quantité réalisée.
  * **Durée****** : Durée réalisée.
  * **P.V.P** : Prix de vente de la prestation affiché automatiquement et modifiable.
  * **P.V.** : Prix de vente égal à P.V.P et modifiable.
  * **P.V.C.** : Prix de vente du collaborateur.



Cliquer sur ![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Gestion_interne/ic_loupe.png) pour visualiser les éléments réalisés à facturer :

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_visualiser.png)

  * **Mettre en reliquat** : Mettre en reliquat les lignes de temps sélectionnées afin de les facturer ultérieurement (équivaut à décocher la première case).
  * **Prendre en compte** : Annuler le passage en reliquat ou en non facturable pour les lignes de temps sélectionnées.
  * **Rendre non facturable** : Rendre les lignes de temps sélectionnées non facturables (équivaut à décocher la deuxième case).



Quitter la pré-facturation via l'icône ![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Gestion_interne/ic_quitter.png). Cette pré-facturation est mémorisée, il est ainsi possible de revenir pour la contrôler si besoin. Celle-ci est proposée de la manière suivante :  


![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_memorisee.png)

  
Double-cliquer sur la pré-facturation concernée pour poursuivre la vérification.

**Important** : Ne pas cliquer sur **GO** car votre pré-facturation serait perdue.

Chaque processus de pré-facturation est indépendant, automatiquement mémorisé avec les éléments pris en compte (échéances, temps passés, …), bloqués jusqu’à aboutissement ou abandon du processus. De ce fait :

  * Plusieurs pré-facturations peuvent coexister simultanément sur plusieurs postes.
  * Elles peuvent être interrompues et reprises dans l'état à tout moment.
  * Elles peuvent également être fusionnées entre elles en les sélectionnant puis en effectuant un clic-droit - option **Fusion****.**



## Validation de la pré-facturation

Si l'option **Validation par chapitre obligatoire** a été cochée au niveau des **Paramètres complémentaires** , les chapitres à facturer doivent être validés en double-cliquant sur la coche de validation.

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_validation_par_chap.png)  


La validation peut s'effectuer partiellement ou globalement. Pour valider un chapitre, double-cliquer sur la coche de validation correspondant au chapitre.

Après la génération des projets, les honoraires ont été actualisés et les lignes des temps sont typées comme facturées.

> **À noter** : La génération des projets est une étape irréversible.

Une fois la vérification terminée et les chapitres validés, cliquer sur **Générer projet** pour générer les projets. Le message suivant apparaît :

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_generation.png)

> Cliquer sur **Paramètres avancés** pour modifier certains paramètres. Pour plus d'explications, se référer à la partie **Paramètres avancés**.

Cliquer sur ![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/ic_valider.png) pour lancer la génération des projets. Après un temps de traitement, l'écran suivant apparaît :

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_message_validation.png)  
  


Cliquer sur **OK****** pour accéder à la liste des factures/projets générés :

#### Onglet Liste des Projets / Factures

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_liste_projetsfactures.png)

  * **Critère de tri** : Choisir un critère de tri.



Il est également possible de trier les colonnes en ordre croissant ou décroissant en cliquant sur le nom de la colonne.

Pour modifier un projet, faire un double-clic sur celui-ci. Tant que le projet n'est pas transféré en comptabilité ou édité, il reste entièrement modifiable.

Via l'icône ![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/ic_impression_liste.png), il est possible d'imprimer les projets sélectionnés, ou d'imprimer la liste des projets ou la liste détaillée des projets. L'édition définitive d'un projet permet de valider la création d'une facture. C'est à ce moment que le numéro de facture définitif est attribué.

> **Attention** : l'édition devient définitive lors de l'impression papier, de l'envoi par email ou de l'archivage dans la GED sans l'option **Edition : Projet**.

Une fois cette option désactivée, un message d'avertissement indique à l'utilisateur qu'il va générer une édition définitive et que les factures ainsi générées deviendront non modifiables et non supprimables :

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_edition.png)

Cliquer sur **Générer**.

#### Onglet Récapitulatif des Ventilations

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_onglet_recap_des_ventilations.png)  
Cliquer sur ![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Gestion_interne/ic_quitter.png) pour terminer.

> **À noter** : Si vous n'avez pas imprimé vos factures, la liste est disponible depuis le volet **Cabinets** \- module **Etat**.

Dans la section **Facturation** , double-cliquer sur **Liste des Projets / Factures** :

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_etat_liste.png)  


Renseigner les quatre pages de sélection (notamment la période à traiter en page 2/4) puis cliquer sur **Go****** pour afficher les factures concernées.

![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_etat_2.png)

  
Avec le module **GED Expert** , il est possible d'imprimer les factures papier et de les classer dans la **GED** en cochant l'option **Classer le document dans la GED** , puis en cliquant sur **Générer**.  


![](https://www.suiteexpert.fr/AideAlpha/DiaClient/images/Volet_Cabinet/prefacturation_classer_doc_ged.png)

  
Via le bouton de sélection, accepter ou modifier le plan de classement proposé.
