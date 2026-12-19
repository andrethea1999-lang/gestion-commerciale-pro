# Import du logo depuis l'ordinateur ou le téléphone

La page Paramètres > Informations de l'entreprise permet maintenant de choisir une image directement sur l'appareil (PNG, JPG ou WebP, 3 Mo maximum). Le lien du logo est enregistré automatiquement après l'envoi dans Supabase Storage.

## Configuration unique de l'administrateur

1. Ouvrir le tableau de bord Supabase du projet `gestion-commerciale-pro`.
2. Ouvrir **SQL Editor** puis **New query**.
3. Copier-coller le contenu de `supabase/005_company_logos_storage.sql`.
4. Cliquer sur **Run** une seule fois.
5. Déployer ensuite les fichiers du projet sur GitHub (`main`), puis attendre Cloudflare Pages.

Ne pas réexécuter les migrations 001 à 004. Ne jamais utiliser la clé `service_role` dans le navigateur.
