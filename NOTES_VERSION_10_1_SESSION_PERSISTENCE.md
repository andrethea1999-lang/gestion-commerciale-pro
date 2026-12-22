# Version 10.1 — conservation de session

- Conservation explicite de la session Supabase dans localStorage avec une clé stable.
- Le callback d'authentification ne renvoie plus à l'écran de connexion sur un événement sans session autre que SIGNED_OUT.
- Les événements avec session actualisent l'utilisateur sans interrompre le démarrage.
- Paramètres de cache/service worker versionnés 10.1.
- Aucune modification SQL ni migration Supabase.

Après déploiement, actualiser le site normalement. Ne pas supprimer les données du site, car cela supprimerait la session locale.
