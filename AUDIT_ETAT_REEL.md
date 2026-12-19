# GESTION COMMERCIALE PRO — état du pack 3.0

## Modifications intégrées dans le code

- Remplacement du frontend de démonstration partiel par une interface organisée en rubriques métier.
- Formulaires multi-lignes pour ventes, achats, devis, commandes fournisseurs et bons de livraison.
- Connexion des ventes à `create_sale_atomic` et des achats à `create_purchase_atomic`.
- Connexion des paiements de vente à `record_sale_payment` et ajout de `record_purchase_payment`.
- Ajout des fonctions SQL de création/conversion de devis, ouverture/validation d'inventaire, retours clients/fournisseurs, réception de commande, livraison, remboursements et règlement des soldes d'ouverture.
- Calcul consolidé des soldes de stock via `get_company_stock_balances` plutôt que de dépendre uniquement des 500 derniers mouvements affichés.
- Permissions par rubrique pour les employés et protection de la hiérarchie administrateur/propriétaire.
- Politiques RLS restrictives : les documents financiers, affectations de paiements, lignes de documents et mouvements de stock ne sont plus modifiables directement depuis le navigateur ; les fonctions serveur SECURITY DEFINER effectuent ces écritures.
- Désactivation des suppressions directes des fiches métier ; archivage des fiches au moyen de `is_active`.
- Cache PWA, file locale pour les fiches de base et maintien des opérations en échec de synchronisation.

## Migration nouvelle

`supabase/migrations/004_commercial_operations.sql` est la seule migration nouvelle de ce pack. Elle contient plusieurs blocs transactionnels successifs. Elle doit être exécutée une seule fois après sauvegarde et après confirmation que 001, 002 et 003 sont déjà appliquées.

`supabase/VERIFY_004.sql` vérifie la présence des fonctions et l'état RLS après application.

## Points non vérifiés sur la base réelle

Aucun accès administrateur à la base Supabase n'a été utilisé pour exécuter cette migration dans cette session. Les fonctions SQL ont été construites à partir des schémas et fonctions fournis dans le projet, mais elles doivent être exécutées et vérifiées sur la base réelle avant déploiement.

Aucun test d'intégration authentifié multi-entreprise/rôle n'a pu être exécuté ici. Le frontend JavaScript a passé la vérification syntaxique Node.js ; cela ne remplace pas un test navigateur connecté à Supabase.

## Limites fonctionnelles restantes

- Pas de ventilation du stock par entrepôt : le stock est global à l'entreprise.
- Pas de réception partielle des commandes fournisseurs.
- Retours à un produit par opération ; les remboursements sont saisis séparément.
- Pas d'invitation Auth automatique des employés ; création préalable du compte puis rattachement par UUID.
- Les nouveaux moyens de paiement sont limités aux codes déjà représentés par l'énumération PostgreSQL existante ; les libellés de ces moyens sont personnalisables.
- Les rapports restent des synthèses de gestion et ne constituent pas une comptabilité certifiée.
- Pas de sauvegarde/restauration automatisée fournie par l'application.

## Contrôles obligatoires avant production

Tester les politiques RLS et les fonctions avec au moins deux entreprises, les différents rôles, les cas de paiement partiel, retour, remboursement, stock négatif, double soumission, coupure réseau et reprise. Vérifier les sauvegardes et restaurations. Ne pas annoncer le logiciel comme certifié production avant ces contrôles.
