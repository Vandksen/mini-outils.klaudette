# API - Exercices comptables

- Rubrique : Autres > API > Comptabilité
- Source : https://assistance.suiteexpert.fr/hc/fr/articles/24809088857746-API-Exercices-comptables
- Mis à jour : 2025-03-10

---

## 1\. Contexte général

L’**API Suite Expert** propose deux endpoints pour gérer les exercices :

  * **`/exercice`** (section **Exercices**) : permet de récupérer la liste des exercices du **dossier courant** dans la base de données **GRC**.
  * **`/compta/exercices`** (section **Comptabilité**) : permet de récupérer les **dates des exercices** en lien avec les données comptables.



**À noter** : Pour récupérer les périodes comptables, il faut utiliser le endpoint `/compta/exercices`.

## 2\. Conditions d’affichage des exercices

  * L'exercice courant ainsi que les exercices antérieurs sont visibles via le endpoint : `/compta/exercices`.
  * Un exercice**N+1** devient visible après la saisie d'une écriture sur celui-ci.



## 3\. Exemple d’utilisation

Exercice courant en comptabilité (N) : 01/01/2024 - 31/12/2024  
 _Il est alors possible de saisir une écriture sur la période N et N+1_

  * **Si aucune écriture n’est saisie sur l’exercice 2025 (`01/01/2025 - 31/12/2025`)**, l'API retourne : 
        
        {  
        "DateDebut": "2024-01-01",  
        "DateFin": "2024-12-31",  
        "Courant": 1   
        }

  * **Si une écriture est saisie sur l’exercice 2025** , l'API retourne : 
        
        {  
        "DateDebut": "2025-01-01",  
        "DateFin": "2025-12-31",  
        "Courant": 0   
        },  
          
        {  
        "DateDebut": "2024-01-01",  
        "DateFin": "2024-12-31",  
        "Courant": 1   
        }




## 4\. Remarque complémentaire

Dans tous les cas, il est possible d’envoyer une écriture sur la période N+1 de l'exercice défini comme **courant** (`"Courant": 1`).

**Exemple** : Une écriture peut être envoyée par API au **21/02/2025** , même si l'exercice 2025 n’apparaît pas encore sur le endpoint `/compta/exercices`.
