# GESTION COMMERCIALE PRO — livraison globale v2

Application web responsive/PWA pour commerces multi-activités, devise GNF, Supabase + stockage local.

## Contenu livré
- Interface complète : tableau de bord, produits, clients, fournisseurs, ventes, achats, devis/commandes/livraisons, paiements, dépenses/caisse, employés, rapports et paramètres.
- Connexion/inscription Supabase Auth et rattachement à une entreprise.
- Migration complémentaire SQL : modes de paiement configurables, commandes, bons de livraison, inventaires, retours, audit, idempotence, fonctions transactionnelles vente/paiement et garde-fous d'appartenance.
- PWA et cache de l'interface. File d'attente locale pour les fiches simples ; ventes non confirmées hors ligne afin de ne pas désynchroniser les stocks.

## Installation — ordre obligatoire
1. Ne réexécute PAS la migration initiale déjà installée.
2. Dans Supabase > SQL Editor, exécute une seule fois `supabase/migrations/002_commercial_complete.sql`.
3. Dans `index.html`, la bibliothèque Supabase est chargée depuis esm.sh. Ouvre l'application via un hébergement HTTPS (Cloudflare Pages ou serveur local), pas en double-cliquant le fichier.
4. Ouvre Paramètres de connexion en renseignant l'URL `https://zaaazbgyersfqsgyxybj.supabase.co` et la clé **anon/publishable** de Supabase (Project Settings > API). N'utilise jamais `service_role`. Recharge la page.
5. Crée un compte avec e-mail/mot de passe, vérifie l'e-mail si Supabase l'exige, puis connecte-toi. Le premier accès demande le nom de l'entreprise.
6. Déploie le contenu du dossier à la racine de GitHub puis connecte le dépôt à Cloudflare Pages. Build command vide ; output directory `/` (racine).

## Limites explicites à ce stade
Cette livraison est une base fonctionnelle avancée, mais **pas encore certifiée production**. Les formulaires produits/clients/fournisseurs/dépenses utilisent une file locale et une synchronisation générique ; les ventes utilisent la fonction SQL atomique et exigent Internet. Les achats transactionnels, retours, inventaires validés, impression PDF des documents, invitation Auth des employés, vues comptables complètes et tests multi-utilisateurs doivent être terminés et testés avant une exploitation réelle. Les opérations en attente locales ne sont pas partagées avec les autres appareils tant qu'elles ne sont pas synchronisées.

## Sécurité
- Clé navigateur = anon/publishable uniquement.
- RLS activé ; séparation par `company_id`.
- Ajout/modification des membres via RPC ; le propriétaire principal ne peut pas être remplacé par l'interface.
- Faire tester les politiques avec au moins deux entreprises et trois rôles avant production.

## Dépannage
- Si `create_sale_atomic` est introuvable, la migration 002 n'a pas été exécutée.
- Si une inscription n'ouvre pas de session, vérifier la confirmation e-mail dans Supabase Auth.
- Si une opération reste en attente, consulter la console navigateur et les politiques RLS.
