# Mise à jour GESTION COMMERCIALE PRO — connexion intégrée et code e-mail

## Ce que cette mise à jour change
- L'URL Supabase et la clé publique `sb_publishable_...` sont intégrées dans `app.js`.
- Le formulaire « Configuration Supabase » est supprimé de l'écran utilisateur.
- La création de compte affiche un formulaire de vérification OTP à 6 chiffres (`verifyOtp`, type `signup`).
- Le bouton de renvoi appelle `auth.resend`.
- Le cache du service worker est renouvelé (`gcp-shell-v3-1`).

## Déploiement
1. Remplacer les fichiers du dépôt GitHub par ceux de cette archive (au minimum `app.js`, `index.html`, `service-worker.js`; le plus simple est d'importer tous les fichiers à la racine en conservant le dossier `supabase`).
2. Commit/push sur la branche `main`. Cloudflare Pages doit redéployer automatiquement.
3. Ne pas réexécuter les migrations SQL 001 à 004 : elles ne sont pas modifiées par cette mise à jour.

## Configuration administrative Supabase — une seule fois
Dans Supabase > Authentication > Email Templates > Confirm signup, utiliser un modèle qui contient le jeton, par exemple :

```html
<h2>Bienvenue sur GESTION COMMERCIALE PRO</h2>
<p>Votre code de vérification est :</p>
<h1>{{ .Token }}</h1>
<p>Saisissez ce code dans l'application.</p>
```

Enregistrer le modèle. C'est une configuration administrateur du projet, pas une action demandée aux utilisateurs finaux. Vérifier que la longueur du OTP e-mail est réglée à 6 chiffres dans Authentication > Providers > Email (si ce réglage est présenté par le tableau de bord).

## Sécurité
La clé `sb_publishable_...` est une clé publique destinée au client. Ne jamais mettre `service_role` ou `sb_secret_...` dans ce dépôt ni dans le navigateur. La sécurité des données dépend toujours des politiques RLS et des contrôles côté base.

## Test après déploiement
Créer un compte avec une adresse e-mail de test, vérifier la réception du code, saisir les 6 chiffres, puis confirmer que l'utilisateur peut ouvrir son espace. Tester aussi la connexion avec le compte vérifié. Si aucun code n'arrive, vérifier le modèle Confirm signup et les limites/configurations SMTP de Supabase.
