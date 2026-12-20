# Mise à jour GESTION COMMERCIALE PRO — comptes employés, années et impression

## 1. Fichiers du site
1. Décompresser l'archive complète.
2. Remplacer les fichiers du dépôt GitHub par les fichiers de cette archive, en conservant l'arborescence.
3. Valider le commit sur la branche `main`.
4. Cloudflare Pages redéploie automatiquement le site.

## 2. Déployer la fonction sécurisée de création des employés
La création d'un utilisateur Supabase Auth exige la clé administrative côté serveur. Cette clé n'est jamais présente dans `app.js` et ne doit jamais être copiée dans GitHub ou dans le navigateur.

Depuis un terminal où Supabase CLI est installé, dans le dossier du projet extrait :

```bash
supabase login
supabase link --project-ref zaaazbgyersfqsgyxybj
supabase functions deploy employee-admin
```

La fonction utilise les variables serveur Supabase `SUPABASE_URL`, `SUPABASE_ANON_KEY` et `SUPABASE_SERVICE_ROLE_KEY` disponibles à l'environnement Edge Functions. Si `SUPABASE_SERVICE_ROLE_KEY` n'est pas déjà configurée dans les secrets Edge Functions, l'ajouter dans Supabase Dashboard > Edge Functions > Secrets, en copiant la clé `service_role` depuis Project Settings > API. Ne jamais transmettre cette clé dans une conversation, ne jamais l'ajouter au site et ne jamais la committer.

## 3. Base de données
Aucune nouvelle migration SQL n'est requise pour cette mise à jour : la table `company_members` et les fonctions de gestion des rôles existent déjà. Ne pas relancer les migrations 001 à 006 déjà appliquées.

Le fichier `supabase/migrations/006_deletions_reports_yearly.sql` est corrigé dans cette archive pour ne plus essayer de supprimer directement les fichiers dans `storage.objects` par SQL. Les suppressions de fichiers Storage doivent passer par l'API Storage.

## 4. Fonctionnement des employés
- Le propriétaire crée l'utilisateur, choisit son e-mail et son mot de passe (8 caractères minimum), puis choisit son rôle et ses permissions.
- Le compte est créé et rattaché à l'entreprise en une opération sécurisée côté serveur.
- L'employé se connecte avec l'e-mail et le mot de passe remis par le propriétaire.
- Le propriétaire peut modifier le rôle, les permissions, désactiver ou réactiver l'accès.
- Le propriétaire principal ne peut pas être retiré. Un administrateur ne peut pas se nommer administrateur lui-même.
- Désactiver un employé retire son accès à cette entreprise sans supprimer son compte Auth global, qui pourrait être utilisé dans une autre entreprise.

## 5. Années et impressions
- Les années proposées vont de 2026 à 2060 dans l'ordre croissant.
- L'année initiale est 2026.
- L'année peut aussi être saisie manuellement entre 2026 et 2060.
- Le filtre est partagé par le tableau de bord, ventes, achats, dépenses et rapports.
- L'impression des rapports rend le contenu du rapport visible dans la page imprimée, au lieu de ne rendre visible que les fenêtres de documents.
