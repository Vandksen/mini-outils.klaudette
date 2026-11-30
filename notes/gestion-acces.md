# Gestion des accès — choix retenus

Journal des décisions prises pour les comptes et les outils PRO de Mini-outils, pour pouvoir y revenir et améliorer dans un second temps.
Première version : 29 novembre 2026 (version 1.36.0 du site).

## Choix retenus

| Sujet | Choix du 29/11/2026 | Autre option écartée pour l'instant |
|---|---|---|
| Hébergement des comptes | Supabase (Auth + base Postgres) | — |
| Mode de connexion | Lien magique par mail, sans mot de passe | Jeton à saisir, du type « SIM007 » |
| Inscription | Libre : toute adresse peut se créer un compte, sans aucun accès PRO au départ | Sur invitation : seules les adresses ajoutées par l'admin |
| Protection de Ventes immobilières | Verrou d'écran : la page reste floutée sans le bon accès | Données protégées : fichiers DVF servis par Supabase aux seuls comptes autorisés |
| Premier outil PRO | Ventes immobilières (l'ancien code d'accès est supprimé) | — |
| Administration | Page `admin.html` : un toggle par compte et par outil PRO | — |
| Logo de connexion | Phosphor « User Circle », graisse Fill | — |

## Pourquoi ces choix

- **Lien magique plutôt que jeton** : fonction native de Supabase, donc peu de code et rien à inventer pour la sécurité. Un jeton aurait demandé une table, une fonction de vérification et une session faites à la main, et il se prête ou se devine plus facilement.
- **Inscription libre** : personne n'a à être saisi à l'avance ; un compte neuf n'ouvre rien tant qu'un toggle n'est pas activé.
- **Verrou d'écran** : même niveau de protection que l'ancien code, sans toucher au script mensuel des DVF.

## Comment ça marche

- `compte.js` : parle à Supabase sans bibliothèque (envoi du lien, session, lecture des accès). L'URL du projet et la clé publique sont à renseigner en tête de ce fichier.
- `connexion.html` : demande du lien, retour du lien, compte et accès, déconnexion.
- `admin.html` : liste des comptes, un toggle par outil PRO. Réservée au compte administrateur.
- `scripts/supabase.sql` : tables `comptes` et `acces`, règles d'accès de la base, déclencheur qui crée le compte à la première connexion.
- Un outil devient PRO en ajoutant `pro: true` à sa ligne dans `commun.js` (pastille PRO automatique dans le menu, sur l'accueil et sur la page), puis en entourant son contenu du verrou (`MiniCompte.verrouPro`), comme dans `ventes-immobilieres.html`.
- L'administrateur est nommé à la main dans la base (`update public.comptes set admin = true where email = '…'`). Il a d'office accès à tous les outils PRO.

## Limites connues

- **Verrou d'écran seulement** : les fichiers `dvf/` restent publics, et le verrou se contourne avec les outils du navigateur. Ce n'est pas une protection des données.
- **Mails** : envoyés depuis le 29/11/2026 par la boîte IONOS `connexion@mini-outils.fr` (`smtp.ionos.fr`, port 465), choisie plutôt que Resend ou Brevo parce qu'elle ne demande ni nouveau compte ni réglage DNS. Limite Supabase : 30 mails par heure, réglable. Le mail est en français et aux couleurs du site (modèle : `scripts/supabase-mail-connexion.html`, collé dans les modèles « Confirm sign up » et « Magic link or OTP » de Supabase).
- **Inscription libre** : n'importe qui peut créer un compte, donc déclencher l'envoi d'un mail. Pas de garde-fou autre que les limites de Supabase.
- **Accès retiré** : il prend effet à la prochaine ouverture de la page par l'utilisateur, pas à la seconde.
- **Un seul rôle admin**, nommé en base ; pas de page pour nommer un autre administrateur ni pour supprimer un compte.

## Pistes pour le second temps

- Protéger réellement les données DVF (stockage privé Supabase, dépôt par la tâche mensuelle).
- Passer en inscription sur invitation, ou ajouter une validation des nouveaux comptes.
- Ajouter le jeton « SIM007 » comme second mode de connexion, pour les personnes sans accès facile à leur mail.
- Dans l'admin : supprimer un compte, noter un nom ou un cabinet, date de dernière connexion, date de fin d'accès.
- Prévenir l'utilisateur par mail quand un accès lui est ouvert.
- Offre payante : relier un paiement à l'ouverture des accès.
