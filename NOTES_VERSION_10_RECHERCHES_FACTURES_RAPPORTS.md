# Version 10 — recherches, factures et rapports détaillés

- Base : version 9.3 dont la connexion a été confirmée par l’utilisateur.
- Conservation de l’authentification Supabase, des rôles, des migrations et des fonctions RPC.
- Texte obsolète de limite 500 retiré du tableau de bord. Les tables principales sont paginées par lots de 1000.
- Chargement paginé des lignes de ventes et achats par identifiants de documents.
- Les impressions de factures affichent déjà Désignation, Quantité, Prix unitaire et Montant ; cette présentation est conservée.
- Rapports ventes journalières, mensuelles et annuelles : détail des lignes (désignation, quantité, prix unitaire, total) et référence facture/client.
- Recherche textuelle ajoutée dans chaque panneau de rubrique.
- Filtres de dates Du/Au ajoutés aux historiques de ventes, achats et paiements.
- Aucune migration SQL.
