# Version 9.3 — connexion et affichage stabilisés

Cette version repart du code de la version 8, dont la syntaxe JavaScript a été contrôlée, au lieu de conserver les fichiers JavaScript défectueux introduits dans les versions 9.1 et 9.2.

Corrections :
- suppression de la condition qui annulait le démarrage après une connexion réussie ;
- gestion explicite des erreurs pendant le chargement de l’entreprise ;
- affichage de l’application uniquement après chargement de l’entreprise ;
- masquage prioritaire des éléments `hidden` sur mobile ;
- renouvellement des références des fichiers et du cache du service worker.

Aucune migration SQL ni modification des données Supabase. Les fonctionnalités ajoutées dans les versions 9.x non validées ne sont pas incluses dans cette version de stabilisation ; elles devront être réintégrées et vérifiées séparément après validation de la connexion.
