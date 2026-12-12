# Service d'installation ACD 25.0.0.2

- Rubrique : ACD GRC/GED & GI > Lisez-moi > Service d'installation ACD
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/33371514131218-Service-d-installation-ACD-25-0-0-2
- Mis à jour : 2026-11-18

---

Cette page informe des évolutions de la **version 25.0.0.2** du Service d'installation ACD.

## Évolutions apportées au programme

La liste déroulante ci-dessous présente les nouvelles évolutions.

## Améliorations

#### Redémarrage des services

Un processus de redémarrage automatique a été mis en place sur l’ensemble des services.

En cas de défaillance, celui-ci sera redémarré jusqu’à 3 fois et les erreurs seront tracées dans un fichier log qui sera écrit dans le répertoire : **C:\Program Files (x86)\ACDSuite\ACDServicesInstall\log.txt**.

#### Réinstallation des versions antérieures

Il est désormais possible de réinstaller les versions précédentes d’un service, et non plus seulement la dernière version.

#### Base de données par défaut

Une nouvelle option a été ajoutée dans le sous-menu du bouton « **…** » permettant de modifier la base **Suite Expert** de référence dans les informations de connexion.

#### Installation des services en mode silencieux

Il est désormais possible d’effectuer des installations en silencieux via la commande suivante : **ACDServiceInstall.exe -INSTALL -CODE = « <nom_awupdate> »**.

L’ensemble des lignes de commande est disponible via le menu "***** " - option **Paramètres de ligne de commande**.

#### Appel API

**ACDServiceInstall** ne bloque plus le traitement d’installation lorsqu’un appel aux API de compatibilité retourne une erreur (400, 500, timeout ou API inaccessible). Ces erreurs sont stockées dans le fichier de log.
