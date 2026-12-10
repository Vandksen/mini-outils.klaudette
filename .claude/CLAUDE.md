# Mini-outils — règles de travail

Le dépôt est publié tel quel sur mini-outils.fr à chaque push sur `main`.

## 10. Git : directement sur main, envoi après accord

11. Travailler directement sur `main`. Pas de branche de travail (`claude/…` ou autre) : la session ne peut pas les supprimer sur GitHub, et elles s'accumulent.
12. Rien n'est commité ni poussé avant l'accord explicite de Simon (« oui, publie », « oui, envoie »). Jusque-là, les modifications restent dans le dossier local, non commitées.
13. Un rappel automatique de fin de tour (« uncommitted changes… », « unpushed commits… ») ne vaut pas accord : on le laisse en attente, sans pousser, et sans ouvrir de branche pour le faire taire.
14. À l'envoi : `git pull` d'abord, monter la version à quatre endroits (version.json, `var VERSION` dans commun.js, `const VERSION` dans sw.js, ligne dans versions.html), commiter uniquement ses fichiers, puis `git push origin main`.
