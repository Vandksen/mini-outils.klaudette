# Éditeur de logiciel : envoyer les factures de vente par API au cabinet comptable de votre client

- Rubrique : Autres > API > Authentification
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/40447622867730-%C3%89diteur-de-logiciel-envoyer-les-factures-de-vente-par-API-au-cabinet-comptable-de-votre-client
- Mis à jour : 2026-11-19

---

Vous éditez un logiciel et souhaitez transmettre les factures de vente de vos clients à leur cabinet comptable équipé d’ACD ? **Votre client doit disposer d’un accès i-Suite, ouvert par son cabinet comptable.**

Deux approches sont possibles, selon les éléments que votre logiciel transmet et le traitement confié au cabinet.

## L’approche documentaire : transmettre les factures PDF dans i-Dépôt

Votre logiciel dépose, par API, les **factures PDF dans une panière i-Dépôt du dossier de votre client**.

Le cabinet se charge ensuite de leur traitement avec les outils ACD, notamment l’Assistant virtuel, pour les intégrer en comptabilité.

**Le circuit :** votre logiciel → API → i-Dépôt → traitement par le cabinet avec les outils ACD → comptabilité et GED.

Cette approche est adaptée si vous souhaitez transmettre les factures et laisser au cabinet la prise en charge de leur traitement comptable.

## L’approche comptable : transmettre les écritures et leurs factures PDF

Votre logiciel transmet, par API, **les écritures comptables accompagnées des factures PDF correspondantes**.

Chaque écriture est intégrée dans la comptabilité du dossier de votre client. La facture PDF est **rattachée à l’écriture et stockée dans la GED i-Ged**.

**Le circuit :** votre logiciel → API → intégration en comptabilité → facture PDF rattachée à l’écriture et stockée dans i-GED.

Cette approche est adaptée si votre logiciel produit les écritures comptables.

## Quelle approche choisir ?

| Approche documentaire | Approche comptable  
---|---|---  
**Votre logiciel transmet** | La facture PDF. | L’écriture comptable et la facture PDF associée.  
**Destination** | Une panière i-Dépôt du dossier. | La comptabilité du dossier, avec stockage du PDF dans i-GED.  
**Traitement** | Le cabinet traite la facture avec les outils ACD. | L’écriture transmise est intégrée avec son justificatif rattaché.  
  
## Comment établir la connexion par API ?

Quelle que soit l’approche retenue, **l’entreprise cliente doit vous fournir deux informations** pour connecter votre logiciel :

  * **Une clé API** , permettant d’authentifier la connexion.
  * **L’URL du serveur i-Suite du cabinet comptable** , permettant d’identifier le serveur auquel votre logiciel doit se connecter.



Les modalités sont détaillées dans la fiche : [Créer et gérer une clé API depuis le portail i-Suite Expert](<https://assistance.suiteexpert.fr/hc/fr/articles/39134148797714-Cr%C3%A9er-et-g%C3%A9rer-une-cl%C3%A9-API-depuis-le-portail-i-Suite-Expert>).

## Où trouver la documentation technique et obtenir de l’aide ?

Pour développer votre connexion et préparer les premiers envois, consultez la [documentation technique de nos API](<https://assistance.suiteexpert.fr/hc/fr/articles/23189851623186-Documentation-technique-des-API>).

Pour plus d’informations, vous pouvez contacter [**l’équipe chargée des Partenariats Techniques**.](<https://assistance.suiteexpert.fr/hc/fr/p/contact-api>)
