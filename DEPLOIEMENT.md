# Déploiement de GESTION COMMERCIALE PRO

## 1. Préparer Supabase

1. Ouvrir le projet Supabase `zaaazbgyersfqsgyxybj`.
2. Vérifier que les migrations 001, 002 et 003 sont déjà appliquées.
3. Faire une sauvegarde avant toute nouvelle migration.
4. Exécuter une seule fois `supabase/migrations/004_commercial_operations.sql` dans SQL Editor.
5. Exécuter `supabase/VERIFY_004.sql` et conserver les résultats.
6. Dans Authentication → URL Configuration, définir l'URL publique du site comme Site URL et ajouter cette URL dans Redirect URLs.

Ne pas copier la clé `service_role` dans le site. La clé utilisée par l'écran de configuration est la clé publique anon/publishable.

## 2. Publier les fichiers

### Cloudflare Pages

- Créer un projet Pages et connecter le dépôt GitHub `andrethea1999-lang/gestion-commerciale-pro` ou téléverser le contenu du dossier.
- Framework preset : None.
- Build command : laisser vide.
- Build output directory : `.` (dossier racine du projet).
- Déployer en HTTPS.

### GitHub Pages

- Copier le contenu du dossier à la racine du dépôt.
- Dans Settings → Pages, choisir la branche et le dossier racine.
- Attendre la publication HTTPS.

## 3. Première connexion

1. Ouvrir l'adresse HTTPS du site.
2. Dans Configuration Supabase, entrer l'URL du projet et la clé publique.
3. Créer un compte ou se connecter.
4. Le premier compte peut créer son entreprise et devient propriétaire.
5. Créer les produits, clients et fournisseurs, puis vérifier les moyens de paiement.

## 4. Installation comme application

Sur Android, ouvrir le site dans Chrome, puis utiliser le menu ⋮ → Installer l'application / Ajouter à l'écran d'accueil. Ouvrir une première fois en ligne pour mettre en cache l'application et les données nécessaires au mode hors connexion.

## 5. Tests avant utilisation commerciale

Créer deux comptes et deux entreprises de test. Vérifier les ventes, achats, paiements, retours, inventaires, commandes, livraison, caisse et rôles. Ne pas utiliser immédiatement des données comptables réelles avant validation des résultats de `VERIFY_004.sql` et des tests métier.
