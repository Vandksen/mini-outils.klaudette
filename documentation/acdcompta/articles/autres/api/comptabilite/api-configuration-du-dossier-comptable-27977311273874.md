# API -  Configuration du dossier comptable

- Rubrique : Autres > API > Comptabilité
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/27977311273874-API-Configuration-du-dossier-comptable
- Mis à jour : 2026-11-06

---

Le endpoint `GET /compta/dossier` permet de récupérer la configuration comptable du dossier en cours.

## Informations issues de la réponse API

**Clé API** | **Description**  
---|---  
PublieSurISuite |  **true** : Le dossier est bien publié sur iSuite.  
LongueurComptes | Indique la longueur des numéros de compte configurée pour le dossier.  
GestionNumeroFacture | "**O** " : La gestion des numéros de facture est activée sur le dossier.  
GestionQuantites |  **true** : La gestion des quantités est activée sur le dossier.  
GestionEcheancier | "**O** " : La gestion des échéances est activée sur le dossier.  
Analytique.Active |  **true** : La gestion analytique est activée sur le dossier.  
Analytique.Parametrage.NonHierarchise |  **true** : Le paramétrage analytique est non hiérarchisé.  
Analytique.Parametrage.NombreNiveaux | Nombre de niveaux analytiques configurés (**1** , **2** ou **3**).  
Analytique.Parametrage.CompteCharges |  **true** : L’analytique est activé sur les comptes de charges.  
Analytique.Parametrage.CompteProduits |  **true** : L’analytique est activé sur les comptes de produits.  
Analytique.Parametrage.CompteBilan |  **true** : L’analytique est activé sur les comptes de bilan.
