# Documentation technique des API

- Rubrique : Autres > API
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/23189851623186-Documentation-technique-des-API
- Mis à jour : 2026-11-20

---

## Introduction

### Gestion décentralisée des systèmes d’information et hébergement des API

Chaque **client ACD** est **pleinement décisionnaire de l’organisation et de l’hébergement de son système d’information**.

En conséquence, **chaque client dispose de son propre serveur web** , installé **sur l’infrastructure de son choix** (hébergement interne, hébergeur tiers ou autre).

Ce **serveur web constitue la porte d’entrée des API ACD** , utilisées pour les échanges entre les applications internes du client, les solutions partenaires et la suite logicielle ACD.

> Chaque serveur dispose également de **son propre Swagger** , permettant d’accéder à la documentation et de tester les routes API disponibles **pour le périmètre du client concerné**.  
> Ainsi, le **Swagger** reflète **l’état réel des services et des données accessibles** sur le serveur du client, conformément à son environnement et à ses paramétrages internes.

Pour accompagner les clients dans la mise en place et la sécurisation de leur environnement, ACD met à disposition une documentation détaillant les [**prérequis techniques à respecter pour l’utilisation des API**](<https://assistance.suiteexpert.fr/hc/fr/articles/21175075290258-Utilisation-des-API>).

## Accès au Swagger

L’API d’ACD se compose de plusieurs services web, documentés directement sur la plateforme**i-Suite Expert** du cabinet. Le **swagger** comportant tous les appels possibles est accessible depuis votre plateforme**i-Suite Expert** :

**https://{Adresse URL iSuite du cabinet}/{CNX du cabinet}/api/swagger**

![](https://assistance.suiteexpert.fr/hc/article_attachments/30655628680210)

Différentes versions de l'API sont accessibles depuis cette liste déroulante :

**![](https://assistance.suiteexpert.fr/hc/article_attachments/23191984845074)**

**En choisissant la V2, seuls les endpoints disponibles en version 2 apparaissent.**

## Version du serveur i-Suite Expert

Il est possible de connaître la **version d’i-Suite installée sur le serveur du cabinet** , ainsi que la **version disponible** , en interrogeant la route suivante :

**GET**  
**https://{Adresse URL iSuite du cabinet}/{CNX du cabinet}/api/informations**

Cette route ne nécessite pas d’authentification.

Dans la réponse, les propriétés suivantes permettent d’identifier les versions :

  * `**VersioniSuiteInstallee**` : version actuellement installée sur le serveur du cabinet ;
  * `**VersioniSuiteDisponible**` : version disponible pour mise à jour.



Cette information peut notamment être utilisée pour vérifier si une fonctionnalité ou une évolution d’API est disponible sur l’environnement du cabinet.

## Informations sur les corrections et améliorations

Les **corrections, améliorations et évolutions des API ACD** sont publiées dans la rubrique **Lisez-moi** du Centre d’aide ACD :

[**Consulter les mises à jour des API ACD**](<https://assistance.suiteexpert.fr/hc/fr/sections/22908462835218-Lisez-moi>)

Cette rubrique permet de consulter les évolutions apportées aux différentes versions des API.

## S’abonner aux informations API

Pour être informé des **incidents, anomalies, évolutions impactantes, nouvelles versions et bonnes pratiques d’utilisation des API** , il est possible de s’inscrire à la **liste de diffusion API i-Suite Expert** :

[**S’inscrire aux informations API**](<https://assistance.suiteexpert.fr/hc/fr/p/newsletter-api>)

## Configuration des webhooks

En cas d’ajouts, modifications et suppressions de dossiers, de documents GED et de correspondants, des alertes peuvent être générées via des webhooks.

Référez-vous à la fiche [Gestion des Webhooks sortants](<https://assistance.suiteexpert.fr/hc/fr/articles/22017085464850>) pour plus d’explications.

## Liste des routes API

## Connexion

### Authentification

#### POST /v1/authentification

Premier endpoint à utiliser pour récupérer un jeton d’authentification (**UUID**) à partir du login et mot de passe.

Ce jeton d'identification **UUID** (**apiKey**) doit être enregistré pour pouvoir l’utiliser sur les différents endpoints dans le swagger.

![](https://assistance.suiteexpert.fr/hc/article_attachments/23195941337490)

#### POST /v1/authentification/uuid

Authentification par UUID

#### POST /v1/authentification/token

Authentification par Access Token

#### POST /v1/authentification/cle-api

Authentification par UUID

#### POST /v1/authentification/cles-api

Génération d'une clé API pour un dossier

#### DELETE /v1/authentification/cles-api

Suppression d’une clé API pour un dossier

#### POST /v1/authentification/cles-api/rafraichir

Rafraîchissement d'une clé API pour un dossier

### Sessions

#### GET /v1/sessions/dossier

Récupérer le dossier courant lié à la session

#### POST /v2/sessions/dossier

Changer le dossier courant

## GRC

### Collaborateurs

#### GET /v1/collaborateurs

Récupérer tous les collaborateurs

#### GET /v1/collaborateurs/{code}

Récupérer un collaborateur par son code

#### GET /v1/ collaborateurs/{code}/iCalendar

Récupérer l’URL iCalendar d’un collaborateur par son code

### Plannings

#### POST /v1/plannings/filtrer

Récupérer une liste de planning à partir du filtre envoyé

#### GET /v1/plannings/feries/cabinet/{code}

Récupérer des jours fériés pour un cabinet.

### Cabinets

#### GET /v1/cabinets

Récupérer tous les cabinets autorisés

### Utilisateurs

#### POST /v1/utilisateurs

Ajouter un utilisateur au dossier

#### GET /v1/utilisateurs

Récupère les utilisateurs du dossier en cours

### Activités

#### GET /v1/activites

Récupération de la liste de l'ensemble des activités

### Formes juridiques

#### GET /v1/formes_juridiques

Récupération de la liste des formes juridiques

### Genres

#### GET /v1/genres

Récupération de la liste des genres

### Titres

#### GET /v1/titres

Récupération de la liste des titres

### Correspondants

#### GET /v1/correspondants/{id}

Récupérer un correspondant et toutes ses liaisons à partir de son identifiant

#### PATCH /v1/correspondants/{id}

Mettre à jour les informations d’un correspondant à partir de son code

#### DELETE /v1/correspondants/{id}

Permet de supprimer un correspondant à partir de son identifiant

#### GET /v1/correspondants/{code}

Récupérer les informations d’un correspondant et ses liaisons à partir de son code

#### PATCH /v1/correspondants/{code}

Supprimer les informations de facturation du dossier

#### DELETE /v1/correspondants/{code}

Permet de supprimer un correspondant à partir de son code

#### POST /V1/correspondants/filtrer

Récupérer un correspondant et toutes ses liaisons à partir de son code

### Dossiers

#### GET /v2/dossiers

Récupérer tous les dossiers autorisés

#### POST /v1/dossiers

Créer un dossier

#### GET /v1/dossiers/{code}

Récupérer un dossier par son code

#### PATCH /v1/dossiers/{code}

Mettre à jour les informations du dossier

#### PUT /v1/dossiers/{code}/facturation/{codeDossier}

Renseigner un dossier en tant qu’adresse de facturation

#### PUT /v1/dossiers/{code}/facturation

Mettre à jour les informations de facturation du dossier

#### DELETE /v1/dossiers/{code}/facturation

Supprimer les informations de facturation du dossier

#### GET /v1/dossiers/{code}/infosplus

Récupérer les champs paramétrables d’un dossier

#### PATCH /v1/dossiers/{code}/infosplus

Modifie les champs paramétrables d’un dossier

#### GET /v1/dossiers/{code}/chiffres-cles

Récupérer les chiffres clefs d'un dossier

#### POST /v2/dossiers/filtrer

Récupérer une liste de dossiers à partir du filtre envoyé

### Dossiers - Collaborateurs

#### GET /v1/dossiers/{code}/collaborateurs

Récupérer la liste des collaborateurs affectés à un dossier par niveau

#### PATCH /v1/dossiers/{code}/collaborateurs

Affecter des collaborateurs à un dossier par niveau

### Dossiers - Correspondants

#### GET /v1/dossiers/{code}/correspondants

Récupérer la liste des collaborateurs affectés à un dossier par niveau

#### POST /v1/dossiers/{code}/correspondants

Créer un correspondant

#### POST /v1/dossiers/{code}/correspondants/{idCorrespondant}

Lier un correspondant existant au dossier par l’identifiant du correspondant

#### DELETE /v1/dossiers/{code}/correspondants/{idCorrespondant}

Supprimer une liaison entre un correspondant et un dossier

#### POST /v1/dossiers/{code}/correspondants/{codeCorrespondant}

Lier un correspondant existant au dossier par le code du correspondant

#### DELETE /v1/dossiers/{code}/correspondants/{codeCorrespondant}

Supprimer une liaison entre un correspondant et un dossier

### Dossiers - Relations

#### GET /v1/dossiers/{code}/relations

Récupérer toutes les relations d’un dossier à partir de son code

#### POST /v1/dossiers/{code}/relations/dossiers/{codeDossier}

Créer une relation vers un dossier

#### POST /v1/dossiers/{code}/relations/associe/dossiers/{codeDossier}

Créer une relation de type associé vers un dossier

#### POST /v1/dossiers/{code}/relations/correspondants/{idCorrespondant}

Créer une relation de type associé via son identifiant

#### POST /v1/dossiers/{code}/relations/associe/correspondants/{idCorrespondant}

Créer une relation de type associé vers un correspondant via son identifiant

#### POST /v1/dossiers/{code}/relations/correspondants/{codeCorrespondant}

Créer une relation vers un correspondant via son code

#### POST /v1/dossiers/{code}/relations/associe/correspondants/{codeCorrespondant}

Créer une relation de type associé vers un correspondant via son code

#### POST /v1/dossiers/{code}/relations/banque/dossiers/{codeDossier}

Créer une relation de type banque vers un dossier de genre banque

#### POST /v1/dossiers/{code}/relations/banque/propre-au-dossier

Créer une relation de type banque vers une banque propre au dossier

### Relations

#### GET /v1/relations/types

Récupérer tous les types de relations existants

#### DELETE /v1/relations/{id}

Récupérer tous les types de relations existants

### Exercices

#### GET /v1/exercices

Récupérer la liste des exercices du dossier courant

#### POST /v1/exercices

Ajouter un exercice au dossier courant

#### PUT /v1/exercices

Mettre à jour un exercice

#### GET /v1/exercices/{code}

Récupérer un exercice par son code

#### PATCH /v1/exercices/{code}

Mettre à jour de façon partielle un exercice

## GED

### GED

#### GET /v1/ged/ arborescence

Récupérer le plan de classement de la GED

#### GET /v1/ged/documents/{id}

Récupérer un document par son identifiant

#### GET /v1/ged/documents/{id}/fichier

Télécharger un fichier par son identifiant

#### PUT /v1/ged/documents/{id}/fichier

Remplacer un document de la GED

#### GET /v1/ged/documents/{id}/apercu

visualiser un fichier par son identifiant

#### GET /v1/ged/documents/public/{cle}/fichier

Télécharger un fichier par son nom public

#### GET /v1/ged/documents/public/{cle}/apercu

Visualiser un fichier par son nom public

#### POST /v1/ged/documents/filtrer

Récupérer tous les documents en fonction du filtre envoyé

#### POST /v1/ged/documents

Ajouter un document dans la GED

#### DELETE /v1/ged/documents

Supprimer des documents par leurs identifiants

#### POST /v1/ged/documents/emails

Ajouter un email dans la GED

#### PATCH /v1/ged/documents/{id}/liberer

Libérer un document réservé dans la GED

#### GET /v1/ged/criteres

Récupérer les critères de la GED

#### GET /v1/ged/documents/criteres/{code}

Récupérer les valeurs d'un critère sur les documents d'un dossier

### Panières

#### POST /v1/panieres/documents

Ajouter un document dans un type panière

#### DELETE /v1/panieres/documents

Supprimer des documents par leur identifiant sur le dossier courant

#### GET /v1/panieres/documents

Récupérer tous les documents

#### GET /v1/panieres/documents/{id}

Récupérer un document par son identifiant

#### GET /v1/panieres/documents/{id}/fichier

Télécharger un document par son identifiant

#### PATCH /v1/panieres/documents/{id}/reserver

Réserver un document de la panière

#### PATCH /v1/panieres/documents/{id}/liberer

Libérer un document réservé de la panière

#### POST /v1/panieres/documents/{id}/transferer

Transférer un document de la panière vers la Ged

#### GET /v2/panieres/documents/{id}/lad/facture

Récupérer les informations de la facture

### Panières types

#### GET /v1/panieres/types

Récupérer les types de panière

#### GET /v1/panieres/types/{id}

Récupérer les documents de la panière spécifiée

#### GET /v1/panieres/types/nombre

Récupérer le nombre de documents

## Gestion interne

### Prestations

#### GET /v1/prestations

Récupérer la liste des prestations

### Missions

#### GET /v1/missions

Récupérer la liste des missions pour le dossier courant

#### POST /v1/missions

Ajouter une mission

#### PUT /v1/missions

Mettre à jour une mission

#### POST /v1/missions/modele

Ajouter une mission depuis un modèle

#### GET /v1/missions/{id}

Récupérer une mission spécifique

#### PATCH /v1/missions/{id}

Mettre à jour de façon partielle une mission

#### POST /v1/missions/filtrer

Récupérer plusieurs missions par filtrage

### Missions - Prestations

#### GET /v1/missions/{id}/prestations

Récupérer la liste des prestations pour une mission

### Factures

#### POST /v1/factures

Récupérer la liste des factures en fonction des filtres envoyés

## Comptabilité

### Grand livre

#### POST /v2/compta/grandlivre

Récupérer le grand livre

#### POST /v2/compta/grandlivre/clients

Récupérer le grand livre de comptes clients

#### POST /v2/compta/grandlivre/fournisseurs

Récupérer le grand livre des comptes fournisseurs

#### POST /v2/compta/grandlivre/generaux

Récupérer le grand livre des comptes généraux

### Balance

#### POST /v1/compta/balance/clients

Récupérer les balances de comptes clients

#### POST /v1/compta/balance/fournisseurs

Récupérer les balances des comptes fournisseurs

#### POST /v1/compta/balance/generaux

Récupérer les balances des comptes généraux

### Journaux

#### GET /v1/compta/journal

Récupérer les journaux

#### POST /v1/compta/journal

Créer un journal

### Paramètres

#### GET V1/compta/dossier

Récupérer les informations du dossier

#### GET /v2/compta/parametres/codesTVA

Récupérer tous les codes TVA

#### GET /v2/compta/parametres/comptesperiodiques

Récupérer tous les comptes actifs en charge périodiques et produits périodiques

#### GET /v2/compta/parametres/analytique

Récupérer la liste des sections analytiques par niveau

#### POST /v2/compta/parametres/analytique

Créer une section analytique

#### GET /v2/compta/paramètres/quantite

Récupérer les quantités

### Écritures

#### POST /v2/compta/ecriture

Créer une écriture

#### POST /v1/compta/ecritures

Créer des écritures en lot

#### POST /v1/compta/ecriture/lettrage

Lettrer une écriture de banque avec une écriture d'achat ou de vente

#### GET /v1/compta/ecriture/supprimees

Récupérer les informations de toutes les écritures supprimées sur un dossier

#### POST /v1/compta/fec

Récupérer les fichiers des écritures comptables

#### GET /v1/compta/planClassementEcriture/{codeJournal}

Récupérer le plan de classement en fonction du journal

### TVA

#### POST /v1/compta/cerfatva

Récupérer les cerfa de TVA

### Exercices comptables

#### GET /v1/compta/exercices

Récupérer la liste des dates d’exercices

### Comptes

#### GET /v1/compta/comptes/generaux

Récupérer la liste des comptes généraux

#### GET /v1/compta/comptes/clients

Récupérer la liste des comptes clients

#### GET /v1/compta/comptes/fournisseurs

Récupérer la liste des comptes fournisseurs

#### GET /v1/compta/comptes/collectifs

Récupérer la liste des comptes collectifs

#### POST /v1/compta/comptes/generaux

Créer un compte général

#### POST /v1/compta/comptes/client

Créer un compte client

#### POST /v1/compta/comptes/fournisseur

Créer un compte fournisseur

#### POST /v1/compta/comptes/tiers

Créer un compte tiers

### Tiers

#### GET/v2/compta/tiers

Récupérer les tiers

#### POST /v2/compta/tiers

Crée un tiers dans le dossier courant (et synchronise la base publiée).

### Encours

#### POST /v1/compta/encours/clients

Récupère les encours clients

#### POST /v1/compta/encours/fournisseurs

Récupère les encours fournisseurs

## Paie

#### GET /v1/Paie/Etablissements

Récupérer la liste des établissements

#### POST /v1/Paie/FichiersDSN

Récupérer la liste des identifiants de fichier DSN correspondant au filtre envoyé

#### GET /v1/Paie/FichiersDSN/{id}

Télécharger un fichier par son identifiant

## Les types de connexion API

Deux méthodes de connexion aux API sont disponibles :

### Connexion cabinet

Le cabinet paramètre un compte API pour établir la connexion via la route **POST /v1/authentification**. Cette connexion permet de travailler sur un portefeuille de dossiers, dans le respect des restrictions d’accès définies par le cabinet. Elle donne accès aux dossiers en comptabilité ainsi qu’à l’ensemble des documents de la **GED**.

**L’éditeur doit conserver de son côté, de manière sécurisée, l’identifiant et le mot de passe du compte API.**

> Une documentation explique au cabinet comment créer un compte API : [Gestion des accès API](<https://assistance.suiteexpert.fr/hc/fr/articles/30849528305298-Gestion-des-acc%C3%A8s-API>).

### Connexion entreprise

L’entreprise ou le cabinet crée une clé API pour établir la connexion via la route **POST /v1/authentification/cle-api**. Cette connexion est limitée à un seul dossier ouvert par le cabinet sur **i-Suite Expert**. Elle donne accès aux documents diffusables via la **GED**.

**L’éditeur doit conserver de son côté, de manière sécurisée, la clé API associée au dossier.**

> Une documentation explique à l’entreprise comment créer une clé API depuis son portail : [Créer et gérer une clé API depuis le portail i-Suite Expert](<https://assistance.suiteexpert.fr/hc/fr/articles/39134148797714-Cr%C3%A9er-et-g%C3%A9rer-une-cl%C3%A9-API-depuis-le-portail-i-Suite-Expert>).

## URL de connexion aux API

ACD communique à l’utilisateur son **URL de base** , au format suivant :

`https://{Adresse URL iSuite du cabinet}/{CNX du cabinet}`

![](https://assistance.suiteexpert.fr/hc/article_attachments/39184729856530)

L’utilisateur peut **copier cette information et la coller dans le champ de connexion proposé par l’éditeur**.

> Une documentation à destination de nos clients est disponible : [Utilisation des API Suite Expert](<https://assistance.suiteexpert.fr/hc/fr/articles/21175075290258-Utilisation-des-API-Suite-Expert>).

Le CNX du cabinet commence toujours par `cnx`, par exemple `cnx` ou `cnx1`. L’URL des API correspond à cette URL de base suivie de `/api`.

**Pour faciliter l’onboarding** , nous recommandons aux éditeurs d’accepter également l’adresse du **portail i-Suite Expert** , en ignorant tout ce qui est saisi après le segment commençant par `cnx`, puis en ajoutant `/api`. Ce segment doit être conservé dans son intégralité : `cnx1` reste `cnx1`.

URL saisie | URL des API à utiliser  
---|---  
`https://moncabinet.fr/cnx` | `https://moncabinet.fr/cnx/api`  
`https://moncabinet.fr/cnx1/isuiteexpert` | `https://moncabinet.fr/cnx1/api`  
  
Ainsi, le client peut renseigner son URL de base ou copier l’adresse de son portail sans que cela bloque la connexion.

## Exemple d'utilisation de l'API

### Connexion et contrôler des dossiers autorisés

  1. Connexion à l’API Suite Expert ([voir fiche technique](<https://assistance.suiteexpert.fr/hc/fr/articles/28008504960402-Connexion-aux-API>)) :  
POST /v1/authentification

  2. Vérifier les dossiers autorisés ([voir fiche technique](<https://assistance.suiteexpert.fr/hc/fr/articles/28614774928018-API-Filtrer-des-dossiers>)) :  
POST /v1/dossiers/filtrer




### Récupérer le paramétrage comptable d'un dossier :

  1. **Se positionner sur le dossier :**  
POST /v2/sessions/dossier

  2. **Récupération du paramétrage du dossier (**[**voir fiches techniques**](<https://assistance.suiteexpert.fr/hc/fr/sections/25208298226706-Comptabilit%C3%A9>)**) :**  
GET /v1/compta/dossier  
GET /v1/paramètres/codesTVA  
GET /v1/paramètres/comptesperiodiques  
GET v1/paramètres/analytique  
GET v1/paramètres/quantite

  3. **Récupération des exercices et journaux :**  
GET /v1/compta/journal  
GET /v1/compta/exercices

  4. **Récupération du plan comptable :**  
GET /v1/compta/comptes/fournisseur  
GET /v1/compta/comptes/generaux  
GET /v1/compta/comptes/client

  5. **Création des comptes et journaux :**  
POST /v1/compta/comptes/fournisseur  
POST /v1/compta/comptes/generaux  
POST /v1/compta/comptes/client  
POST /v1/compta/journal




### Lier un document à une écriture

  1. Se positionner sur le dossier :  
POST /v2/sessions/dossier

  2. Récupération de l’arborescence de la GED :  
GET /v1/compta/planClassementEcriture/{codeJournal}

  3. Ajout d’un document dans la GED :  
POST /v1/ged/documents

  4. Création d’écriture avec document lié :  
POST /v1/compta/ecriture en renseignant l’information « referenceGed »
