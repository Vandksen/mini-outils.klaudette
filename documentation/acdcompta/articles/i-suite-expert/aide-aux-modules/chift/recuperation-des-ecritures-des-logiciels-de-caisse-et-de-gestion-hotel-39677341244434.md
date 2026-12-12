# Récupération des écritures des logiciels de caisse et de gestion hôtelière avec CHIFT

- Rubrique : i-Suite Expert > Aide aux modules > Chift
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/39677341244434-R%C3%A9cup%C3%A9ration-des-%C3%A9critures-des-logiciels-de-caisse-et-de-gestion-h%C3%B4teli%C3%A8re-avec-CHIFT
- Mis à jour : 2026-12-09

---

Le connecteur**CHIFT** est en phase de pitotage et **sera donc disponible ultérieurement**. Vous serez informé de sa livraison à travers le **Lisez-moi** habituel. 

**Le connecteur CHIFT** récupère automatiquement les écritures issues du **logiciel de caisse (POS)** ou du **système de gestion d’établissement hôtelier (PMS)** de votre client, puis les intègre chaque jour dans son dossier de production comptable ACD COMPTA.

**L’activation et le paramétrage du connecteur sont à l’initiative du cabinet.**

> La liste des logiciels compatibles est disponible sur la [marketplace CHIFT dédiée à ACD](<https://marketplaces.chift.app/fr/acd>). Cette liste est susceptible d’évoluer au fil des nouvelles intégrations.

## Étape 1 - Activer le connecteur CHIFT

Depuis l'**Accueil ACD** , sélectionnez le dossier client concerné par l'activation du connecteur CHIFT. Dans la gestion des accès **i-Suite Expert** , cliquez sur **Modifier les accès**. Positionnez-vous ensuite sur la section **Autres accès ACD** , puis sélectionnez le module CHIFT

![](https://assistance.suiteexpert.fr/hc/article_attachments/40920585563922)

Cliquer ensuite sur le bouton **CHIFT** devenu disponible pour le dossier afin de se connecter :

![](https://assistance.suiteexpert.fr/hc/article_attachments/40920585567250)

## Étape 2 - Sélectionner l’éditeur

La marketplace propose l'installation de logiciels connectables, caisses (POS) et PMS compris. Rechercher l’éditeur utilisé par votre client, puis cliquez sur **Sélectionner**.

![](https://assistance.suiteexpert.fr/hc/article_attachments/39677354591378)

> Pour connaître la procédure de connexion propre à chaque logiciel, consultez le [centre d’aide CHIFT](<https://docs.chift.eu/fr/help/overview>).

## Étape 3 - Connexion au logiciel de caisse

Une fois le logiciel sélectionné dans la marketplace, vous devez renseigner les informations nécessaires à sa connexion avec ACD.

Chaque logiciel de caisse dispose de son propre mode de connexion (clé API, identifiants de connexion, autorisation d’accès, etc.).

> Pour connaître la procédure de connexion spécifique au logiciel sélectionné, cliquez sur le bouton **Comment se connecter ?**. Vous accéderez à la documentation **CHIFT** détaillant les étapes à suivre pour obtenir les informations requises.

Une fois les informations renseignées, cliquez sur **Connecter** pour établir la liaison entre le logiciel de caisse et ACD.

![](https://assistance.suiteexpert.fr/hc/article_attachments/41567511661970)_Exemple de connexion au logiciel de caisse Popina à l’aide d’une clé API._

## Étape 4 - Paramétrage et activation de la connexion

Une fois le logiciel connecté à ACD, vous devez procéder au paramétrage des correspondances comptables (mapping).

Le paramétrage détaillé des flux dépend du type de logiciel utilisé :

  * **Logiciels de caisse (POS)** : consultez la [documentation de synchronisation du Z de caisse dans ACD](<https://chift.notion.site/Synchronisation-du-Z-de-caisse-dans-ACD-Documentation-346ea3e082ff8001a10ffb2df7858da9>).
  * **Systèmes de gestion d’établissement hôtelier (PMS)** : consultez la [documentation de synchronisation des ventes et paiements dans ACD](<https://chift.notion.site/Synchronisation-des-ventes-et-paiements-syst-me-de-gestion-d-tablissement-dans-ACD-Documentatio-346ea3e082ff801d8dc1f9bb07720a65>).



L’assistant de configuration vous guide à travers les différentes étapes de paramétrage, qui peuvent varier selon le logiciel sélectionné. 

![](https://assistance.suiteexpert.fr/hc/article_attachments/41567502217362)_Exemple ici avec le logiciel Popina_

Complétez et enregistrez chacune des étapes de mapping jusqu’à atteindre la dernière étape, intitulée **Configuration**.

> Lorsque le bouton **Mapping IA** est disponible, vous pouvez solliciter l’intelligence artificielle pour obtenir automatiquement des propositions de correspondances comptables. Veillez à vérifier et, si nécessaire, à ajuster les correspondances proposées avant d’enregistrer votre paramétrage.

### Prévisualisation des écritures et activation de la connexion

![](https://assistance.suiteexpert.fr/hc/article_attachments/41567502220306)

Une fois arrivé à la dernière étape, intitulée **Configuration** , vous devez définir les paramètres de synchronisation des données :

  * **Date de début de synchronisation** : sélectionnez la date à partir de laquelle vous souhaitez récupérer les écritures comptables dans ACD.
  * **Montant d’écart maximum autorisé** : définissez le montant de tolérance accepté entre la somme des paiements et le total d’une commande, ainsi qu’entre la somme des produits et le total de la commande.



Deux actions sont ensuite disponibles :

  * **Aperçu des écritures comptables** : permet de prévisualiser les écritures comptables sur une période antérieure, sans les intégrer dans ACD. Cette action vous permet de vérifier la cohérence des écritures générées et de valider votre paramétrage avant l’activation de l’intégration.
  * **Activer l’intégration** : permet de finaliser le paramétrage et d’activer la synchronisation automatique des écritures comptables dans ACD.



> **À noter :** une fois l’intégration activée, les écritures comptables sont automatiquement récupérées dans ACD tous les jours à **01h00 du matin** , sans intervention manuelle.
