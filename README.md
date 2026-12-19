# GESTION COMMERCIALE PRO — version de travail 3.0

Logiciel web/PWA de gestion commerciale multi-entreprise, conçu avec Supabase Auth + PostgreSQL/RLS. Devise configurée par défaut : GNF. Interface en français.

## Modules livrés dans cette version

- Connexion et création de compte par e-mail ; création de l'entreprise propriétaire.
- Sélection entre plusieurs entreprises auxquelles le compte appartient.
- Tableau de bord : ventes, achats, créances, dettes, alertes de stock et synthèse financière.
- Produits et services, catégories, prix d'achat/vente, SKU, code-barres, seuil minimum, archivage.
- Clients et fournisseurs : coordonnées, soldes d'ouverture, crédits et dettes documentaires.
- Ventes/factures multi-articles, remise/taxe, numérotation serveur, décrément de stock atomique.
- Achats multi-articles, numérotation serveur et entrée de stock atomique.
- Paiements partiels de ventes et achats ; plusieurs modes pour un même document ; références.
- Règlement des soldes d'ouverture clients/fournisseurs.
- Remboursements clients et remboursements/avoirs fournisseurs consignés dans le journal financier.
- Devis multi-articles et conversion en vente (uniquement si les lignes sont liées à des produits du catalogue).
- Commandes fournisseurs avec lignes et réception complète vers un achat/stock.
- Bons de livraison avec lignes, associés à un client et éventuellement à une vente.
- Ajustements de stock, inventaire physique global, retours clients et fournisseurs.
- Dépenses et catégories de dépenses.
- Sessions de caisse : ouverture, solde espèces théorique, fermeture et montant compté.
- Employés : rôles et permissions par rubrique ; désactivation d'un membre.
- Paramètres entreprise, préfixes documents, moyens de paiement standards personnalisables et entrepôts (référentiel).
- Détails imprimables via la boîte d'impression du navigateur (enregistrement PDF possible).
- Export CSV des rapports.
- PWA avec cache applicatif et file locale pour les fiches de base hors connexion.

## Base Supabase existante : attention

Selon les confirmations déjà données dans le projet, les migrations 001 (initiale), 002 et 003 ont déjà été exécutées sur le projet `zaaazbgyersfqsgyxybj`.

**Ne réexécutez pas 001, 002 ou 003.** Ne supprimez aucune table et ne réinitialisez pas le projet.

Avant toute modification, faites une sauvegarde Supabase. Ensuite, exécutez une seule fois :

`supabase/migrations/004_commercial_operations.sql`

Cette migration ajoute les fonctions métier manquantes, les opérations atomiques pour les devis, paiements fournisseurs, remboursements, inventaires, commandes, livraisons et retours, renforce les helpers d'autorisation et empêche les écritures directes sur les documents financiers/stock qui doivent passer par les RPC. Elle ne doit pas être considérée comme appliquée tant que Supabase n'a pas retourné le succès.

Après exécution, lancez `supabase/VERIFY_004.sql` et vérifiez les résultats. Si une erreur SQL apparaît, arrêtez-vous et conservez le message exact : ne lancez pas des morceaux au hasard.

## Configuration et déploiement du site

Voir `DEPLOIEMENT.md` pour les étapes détaillées de publication, configuration des URL Auth et installation PWA.


1. Publiez les fichiers de ce dossier sur un hébergement statique HTTPS (Cloudflare Pages ou autre hébergement statique).
2. Ouvrez le site et développez « Configuration Supabase ».
3. Renseignez l'URL `https://zaaazbgyersfqsgyxybj.supabase.co` et la clé publique `anon`/`publishable` du projet.
4. Connectez-vous avec un compte Supabase Auth existant ou créez un compte.
5. Le premier compte peut créer son entreprise ; le compte devient propriétaire.

**Ne mettez jamais la clé `service_role` dans le navigateur, GitHub, le ZIP ou `.env.example`.**

## Fonctionnement hors connexion

Après une première ouverture en ligne, le shell PWA et les données chargées sont mis en cache. La création hors connexion est limitée aux fiches de base (produits, clients, fournisseurs, catégories) et au mouvement de stock initial associé à un produit. Ces opérations restent dans la file locale jusqu'à la reconnexion.

Les ventes, achats, paiements, remboursements, retours, devis, inventaires, commandes, livraisons, dépenses et caisse exigent Internet pour être validés côté serveur. C'est volontaire : on ne confirme pas hors ligne une opération financière ou un mouvement de stock concurrent qui pourrait créer un solde ou un stock faux. Les opérations locales en attente restent sur l'appareil et ne sont pas visibles sur les autres appareils avant synchronisation. Une erreur de synchronisation n'efface pas la ligne en attente.

## Limites importantes à connaître

- Le stock est un registre global par entreprise. Les entrepôts sont conservés comme référentiel, mais les flux de vente/achat/inventaire ne répartissent pas encore le stock par entrepôt. Le plafond de crédit client est conservé et affiché, mais son blocage automatique à la vente n’est pas encore activé.
- La réception des commandes fournisseurs est complète en une seule fois ; la réception partielle n'est pas encore proposée.
- Un retour est saisi pour un produit à la fois. Le montant du retour réduit le total du document ; le remboursement d'argent est une opération distincte.
- La conversion d'un devis en facture exige que chaque ligne soit liée à un produit du catalogue.
- Les employés doivent d'abord créer leur propre compte Auth. L'invitation automatique par e-mail n'est pas intégrée dans cette version ; l'UUID du compte est ensuite rattaché par le propriétaire/administrateur.
- Les moyens de paiement restent compatibles avec les valeurs d'énumération actuelles (espèces, Orange Money, MTN MoMo, banque, chèque, virement, autre). Les libellés sont personnalisables, mais l'ajout d'un nouveau code arbitraire nécessite une évolution de schéma.
- Les rapports sont des synthèses de gestion sur les lignes chargées, pas une comptabilité certifiée, un bilan OHADA, un rapprochement bancaire ou une déclaration fiscale.
- Le site ne fournit pas encore une procédure automatisée de sauvegarde/restauration ; configurez les sauvegardes Supabase.

## Contrôles avant exploitation réelle

1. Exécuter la migration 004 sur une copie ou après sauvegarde, puis le script de vérification.
2. Tester deux entreprises distinctes et vérifier qu'aucune donnée ne traverse les entreprises.
3. Tester les rôles propriétaire, administrateur, gérant, caissier, vendeur, magasinier, comptable et observateur.
4. Tester une vente multi-lignes, un achat, les paiements partiels, un retour, un remboursement, un inventaire et la réception d'une commande.
5. Tester la coupure Internet, la file locale, la reprise de synchronisation et les doublons.
6. Vérifier les documents imprimés, les soldes et les sauvegardes.

Cette version apporte les flux principaux du logiciel, mais elle n'est pas déclarée certifiée pour la production tant que ces tests n'ont pas été exécutés sur le projet réel.
