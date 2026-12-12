# Assistant Virtuel

- Rubrique : ACD COMPTA > Aide aux menus > Acquisitions
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/21066082322578-Assistant-Virtuel
- Mis à jour : 2026-11-17

---

L’**Assistant Virtuel Comptable ACD** est un véritable service autonome conçu pour automatiser la génération des écritures en comptabilité des factures collectées, quelle que soit leur provenance.

L'assistant traite les factures de vos clients présentes dans les panières **i-Dépôt** du **Cabinet** , que les pièces soient au format **PDF** ou **Factur-X**.

## Activation de l'Assistant Virtuel

Dans un premier temps, l'installation du service **ACDVirtuelAssistCpta** est indispensable pour préparer le fonctionnement de l'**Assistant Virtuel**. Pour en savoir plus sur l'installation de ce service, se référer à la fiche de synthèse correspondante en cliquant sur [ce lien](<https://assistance.suiteexpert.fr/hc/fr/articles/21461840252690>).

Une fois le service installé, il est nécessaire d'activer l'**Assistant Virtuel **depuis le logiciel de **Gestion**. L'activation peut être réalisée à trois niveaux :

  * **Au niveau cabinet :** dans le menu **Généralités** - **Cabinets** , sélectionner le cabinet souhaité et aller dans l'onglet **Production** pour activer le collaborateur virtuel.



![2025-10-16_09h52_27.png](https://assistance.suiteexpert.fr/hc/article_attachments/30309018680338)

  * **Au niveau dossier :** dans le volet **Dossier GRC** - **Dossier** \- onglet **Fiscal** :



![2025-10-16_09h55_22.png](https://assistance.suiteexpert.fr/hc/article_attachments/30309058055314)

  * **Au niveau d'i-Dépôt :** dans le volet **Dossier GRC** - **Panière Scan** \- onglet **i-Dépôt**. Sélectionner le dossier souhaité et faire un clic droit - **Collaborateur virtuel **- **Oui**.



![2025-10-16_15h29_58.gif](https://assistance.suiteexpert.fr/hc/article_attachments/30309058056338)

Une fois activé, le robot procède au traitement des factures déposées dans la panière **i-Dépôt**.

## Présentation du tableau de bord

Dans **ACD COMPTA** , un icône apparaît sur la gauche de l'écran :

![assist_virtuel.png](https://assistance.suiteexpert.fr/hc/article_attachments/30309058060946)

### Onglet Ecritures générées

L'onglet **Ecritures générées **liste toutes les écritures qui ont été générées par le robot.

![](https://assistance.suiteexpert.fr/hc/article_attachments/30309058064274)

![Imprimer](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Acquisitions/assistant_virtuel_btn_imprimer.png) | Imprimer la facture  
---|---  
![Envoyer par mail](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Acquisitions/assistant_virtuel_btn_envoi-mail.png) | Ouvrir un nouveau mail avec la facture en pièce jointe  
![Ajuste largeur](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Acquisitions/assistant_virtuel_btn_ajuster-largeur.png) | Ajuster la facture à la largeur de la fenêtre  
![Ajuste taille](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Acquisitions/assistant_virtuel_btn_ajuster-taille.png) | Ajuster la facture à la taille de la fenêtre  
![Afficher deux pages](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Acquisitions/assistant_virtuel_btn_afficher-deux.png) | Afficher deux factures (d'un même document) à la fois  
![Zoomer](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Acquisitions/assistant_virtuel_btn_zoom.png) | Zoomer sur la facture  
![Dézoomer](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Acquisitions/assistant_virtuel_btn_dezoom.png) | Dézoomer sur la facture  
![Mise à 100 %](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Acquisitions/assistant_virtuel_btn_100.png) | Afficher la facture à 100 %  
![Navigation des factures](https://www.suiteexpert.fr/AideProd/ComptabiliteExpert/Images/Acquisitions/assistant_virtuel_btn_navigation-factures-2.png) | Naviguer d'une facture à l'autre au sein d'un même document  
  
La case **Vue détaillée** (cochée par défaut) permet d'afficher le détail des écritures ainsi que les factures qui y sont liées.

À gauche se trouvent les factures ayant été traitées par le robot. Les écritures comptabilisées sont présentées dans l'encadré supérieur, tandis qu'il est possible de consulter les factures correspondantes dans l'encadré inférieur.

Un filtre est disponible pour sélectionner la période de consultation des écritures.

Le bouton **Actualiser** permet de rafraîchir la liste de factures.

Après un contrôle de l'écriture générée, le bouton **Vérifier** permet d'effacer l'écriture de la liste et de l'intégrer dans le journal correspondant. Pour afficher les écritures vérifiées, cocher la case **Afficher les écritures vérifiées**.

Si la case** Vue détaillée** est décochée, alors l'affichage des écritures passe en mode liste :

![](https://assistance.suiteexpert.fr/hc/article_attachments/30309018694802)

Il est possible de vérifier l'intégralité des écritures en une fois en cliquant sur le bouton **Tout vérifier**.

La case **Afficher les écritures vérifiées** permet d'afficher l'ensemble des écritures ayant été manuellement vérifiées.

### Onglet Documents en attente

L'onglet **Documents en attente** liste les documents qui n'ont pu être traités par le robot.

![](https://assistance.suiteexpert.fr/hc/article_attachments/30309058069010)

Le bouton **Régénération des factures** permet de calculer de nouveau les factures présentes.

Le bouton **Valider** permet de générer l'écriture associée à la facture.

Le bouton **Actualiser** permet de rafraîchir la liste de factures.

En rouge est indiqué la raison pour laquelle la facture est considérée comme "non valide" pour le robot :

  * **Compte HT non reconnu **;
  * **Tiers non reconnu** ;
  * **Numéro de pièce non reconnu** ;
  * **Écriture déjà existante** ;
  * **Éléments manquants** , etc.



Une fois les corrections apportées, le robot sera capable de les traiter directement par lui-même lors de la génération des prochaines factures.

Pour une correction manuelle, un double clic sur l'écriture permet d'ouvrir **ACD Fact** afin d'interagir directement avec l'écriture.

![mceclip2.png](https://assistance.suiteexpert.fr/hc/article_attachments/30309058070034)

Pour plus d'informations concernant la saisie **ACD Fact** , veuillez consulter l'aide en ligne dédiée en cliquant sur [ce lien](<https://assistance.suiteexpert.fr/hc/fr/articles/26912479192338>).

### Onglet Immobilisations

L'ensemble des immobilisations créées sont disponibles depuis cet onglet.

![assistant_virtuel_immos.png](https://assistance.suiteexpert.fr/hc/article_attachments/30309018698386)

La colonne **Vérification** permet de contrôler les fiches créées.

Un double-clic sur le bouton de sélection permet d'accéder directement aux fiches concernées.

Activer l'option **Afficher les immobilisations vérifiées** pour visualiser les fiches immobilisations vérifiées.

> **À noter** : L'onglet **Immobilisations** est disponible uniquement dans le cas où l'option **Création automatique des fiches immobilisations** a été activée (**Paramètres comptables du dossier** \- onglet **Saisie** \- bouton **Paramétrage de l’Assistant virtuel**). Celle-ci est cochée à **Oui** par défaut.

Pour plus d'informations concernant la gestion des immobilisations via l'**Assistant virtuel** , une fiche de synthèse est disponible [en cliquant ici](<https://assistance.suiteexpert.fr/hc/fr/articles/22154366708626>).
