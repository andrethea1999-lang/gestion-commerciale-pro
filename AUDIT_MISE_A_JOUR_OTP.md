# Audit de portée — mise à jour OTP

Cette archive est une mise à jour du client web existant, pas une certification de toute l'application.

Contrôles réalisés :
- JavaScript syntaxique vérifié avec `node --check app.js`.
- Configuration Supabase intégrée dans le code client avec l'URL du projet et la clé publique fournie.
- UI de configuration manuelle retirée de la page de connexion.
- Flux d'inscription : `signUp` puis `verifyOtp({ type: 'signup' })`.
- Renvoi : `resend({ type: 'signup' })`.
- Cache du service worker incrémenté pour forcer le rafraîchissement des fichiers.

Non vérifié depuis cet environnement : réception réelle des e-mails, configuration du template Supabase, SMTP, inscription/connexion réelle, déploiement Cloudflare et parcours complet en production. Ces tests doivent être faits après push et redéploiement.
