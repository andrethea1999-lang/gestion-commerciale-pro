# Version 5.1 — correction du service worker

- Suppression du clonage des réponses dans le gestionnaire fetch.
- Cache limité aux fichiers essentiels installés au démarrage.
- Requêtes Supabase et externes laissées au réseau.
- Nouveau nom de cache pour remplacer l'ancien cache.
- Aucune migration SQL nécessaire.
