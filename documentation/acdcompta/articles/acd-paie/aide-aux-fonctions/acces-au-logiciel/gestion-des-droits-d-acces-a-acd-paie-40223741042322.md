# Gestion des droits d'accès à ACD PAIE

- Rubrique : ACD PAIE > Aide aux fonctions > Accès au logiciel
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/40223741042322-Gestion-des-droits-d-acc%C3%A8s-%C3%A0-ACD-PAIE
- Mis à jour : 2026-11-02

---

L'utilisation d'**ACD PAIE** nécessite la mise en place de droits d'accès spécifiques. Le périmètre des fonctionnalités disponibles dépend de la licence attribuée : **BASIQUE** , **PERFORMANCE** ou **EXPERT** , de la plus restreinte à la plus complète.

> **Important : Par défaut, tout nouveau dossier ACD PAIE est associé à une licence NON PARTAGÉE, qui ne permet pas au client d'accéder au dossier. Par ailleurs, un client ne peut pas disposer simultanément d'une licence sur l'ancien i-Paie et d'un accès partagé à ACD PAIE. Il est donc nécessaire de désactiver l'ancien i-Paie avant de paramétrer l'accès partagé à ACD PAIE.**

## Création d'un utilisateur client

L'utilisateur doit préalablement avoir été créé dans **i-Admin**.  
Depuis l'**Accueil ACD** , accéder à la gestion**i-Admin** du dossier en cours :

![](https://assistance.suiteexpert.fr/hc/article_attachments/40268160746002)

Créer un nouvel utilisateur :

![](https://assistance.suiteexpert.fr/hc/article_attachments/40268396766738)

Dans l'écran qui apparaît, renseigner l'**Email (login)** , le **Nom** et le **Prénom** comme attendu :

![](https://assistance.suiteexpert.fr/hc/article_attachments/40263556656402)

Activer le profil **Administrateur** uniquement pour les utilisateurs chargés de gérer les autres comptes de leur entreprise.

Une fois l'utilisateur créé, celui-ci reçoit un email l'informant de l'activation de son**Espace client** :  
  
![](https://assistance.suiteexpert.fr/hc/article_attachments/40263556656914)

Il est invité à définir son mot de passe à l'aide du lien disponible dans l'email 

![](https://assistance.suiteexpert.fr/hc/article_attachments/40263595634578)

**À noter** : Le client ne peut se connecter que si l'accès à**i-Suite Expert** est autorisé pour le dossier.

## Autorisation de connexion au dossier

Depuis l'**Accueil ACD** , accéder à la **Gestion des accès i-Suite Expert** du dossier :  
  
![](https://assistance.suiteexpert.fr/hc/article_attachments/40284866288402)

La **Gestion des accès** est également accessible depuis le logiciel de **Gestion** \- volet **Dossier GRC** \- module **Dossier** \- onglet **Divers** :

![](https://assistance.suiteexpert.fr/hc/article_attachments/40284866292242)

Dans l'onglet **Connexion i-Suite Expert** , activer la connexion à l'aide du switch**Autoriser la connexion à i-Suite Expert** :

![](https://assistance.suiteexpert.fr/hc/article_attachments/40285010456850)

**À noter** : Tant que cette option n'est pas activée, les utilisateurs sont bien enregistrés, mais ne peuvent pas se connecter au dossier.

Une fois la connexion autorisée, il est nécessaire d'attribuer une licence au client pour définir les fonctionnalités auxquelles il pourra accéder.

## Attribution de la licence

Cliquer sur le bouton**Modifier les accès** , disponible dans l'onglet**Gestion des accès via i-Suite Expert** puis sélectionner la licence à activer dans le module de **Paie** :

![](https://assistance.suiteexpert.fr/hc/article_attachments/40285561319826)

Une fois la licence validée, l'information apparaît dans l'écran de résumé des accès activés pour le dossier.

> Afin de vous guider dans le choix de la licence à activer pour le client, se reporter à la partie sur les **Droits d'accès selon la licence**.

## Activation des modules

Les modules auxquels l'utilisateur peut accéder doivent également être activés depuis sa fiche **i-Admin**. Cliquer sur l'icône de modification, puis cocher les modules souhaités.

![](https://assistance.suiteexpert.fr/hc/article_attachments/40287465270290)

**À noter** : La couleur des pastilles permet d’identifier les modules activés (vert) et ceux qui ne sont pas autorisés (gris).

## Accès côté client

Pour vérifier que le paramétrage a bien été pris en compte, il est possible de visualiser les accès côté client en cliquant sur **Portail Client** , disponible depuis l'**Accueil ACD**.

![](https://assistance.suiteexpert.fr/hc/article_attachments/40288459342738)

Un message de confirmation apparaît, cliquer sur **Continuer** :

![](https://assistance.suiteexpert.fr/hc/article_attachments/40289925489170)

L’utilisateur dispose bien d’un accès au module de paie :

![](https://assistance.suiteexpert.fr/hc/article_attachments/40290100569618)

## Droits d'accès selon la licence

Le tableau ci-dessous présente les fonctionnalités accessibles selon la licence attribuée.

**Fonctionnalité** | **BASIQUE** | **PERFORMANCE** | **EXPERT**  
---|---|---|---  
Consulter et télécharger les documents | Oui | Oui | Oui  
Diffuser les documents | Oui | Oui | Oui  
Lire et modifier les notes | Oui | Oui | Oui  
Saisir les variables de paie | Non | Oui (hors arrêt de travail, rappel et régularisation) | Oui, sans restriction  
Saisir les entrées et sorties | Non | Oui (sans avenant ni scénario de fin de contrat) | Oui, sans restriction  
Paramétrages | Non | Non | Oui  
Avenant et scénario de fin de contrat | Non | Non | Oui  
Accès à l'ensemble des fonctionnalités | Non | Non | Oui  
  
### Licence BASIQUE

Cette licence s’adresse aux clients qui souhaitent principalement consulter et télécharger leurs documents, diffuser des bulletins et gérer les notes.

  * **Documents** : consultation et téléchargement des documents au niveau de l’entreprise ou de l’établissement.

  * **Documents à diffuser** : possibilité de diffuser les documents directement depuis la liste.

  * **Fonctionnalités non disponibles** : saisie des variables de paie, gestion des entrées et sorties et accès aux paramétrages.


![](https://assistance.suiteexpert.fr/hc/article_attachments/40290844712850)

### Licence PERFORMANCE

Cette licence permet de saisir les **variables de paie** ainsi que les **entrées** et **sorties** des salariés, avec certaines fonctionnalités limitées.

  * **Variables de paie** : saisie des variables, à l’exception des **arrêts de travail** , **rappels** et **régularisations**.

  * **Entrées et sorties** : saisie des entrées et des dates de sortie, sans accès aux fonctionnalités **Avenant** et **Scénario de fin de contrat**.

  * **Fonctionnalités non disponibles** : accès aux paramétrages et validation des sorties.

  * **Documents et notes** : mêmes fonctionnalités que celles proposées avec la licence **BASIQUE**.


![](https://assistance.suiteexpert.fr/hc/article_attachments/40291020529170)

### Licence EXPERT

Cette licence donne accès à l’ensemble des fonctionnalités d’**ACD PAIE** , sans restriction. Le client peut ainsi gérer les **variables de paie** , les **entrées** et **sorties** , les **paramétrages** , ainsi que consulter, télécharger et diffuser les documents.

![](https://assistance.suiteexpert.fr/hc/article_attachments/40291082480658)

## Points d'attention

**Ancien accès i-Paie :** Avant de paramétrer l'accès à **ACD PAIE** , penser à désactiver la licence de l'ancien **i-Paie**. Un client ne peut pas disposer simultanément d'une licence sur l'ancien**i-Paie** et d'un accès partagé à **ACD PAIE**.

**Consommation des jetons i-Suite Expert :** Chaque licence **ACD PAIE** consomme des jetons**i-Suite Expert**. Le nombre de jetons disponibles peut être consulté dans la **Gestion des accès**.

**Accès client incorrect :** Si le client ne dispose pas des accès attendus, vérifier les éléments suivants :

  * L'autorisation de connexion.

  * L'enregistrement de la licence.

  * L'activation des modules dans **i-Admin**.
