# Version 9 — Factures, rapports détaillés et historiques

- Factures de vente et d'achat : désignation, quantité, prix unitaire (PU) et total par ligne.
- Rapports imprimables des ventes journalières, mensuelles et annuelles : détail de chaque article, date, facture, désignation, quantité, PU et total.
- Historique des ventes, achats et paiements : recherche textuelle et filtre de dates (du/au).
- Les rapports de ventes récupèrent les lignes `sale_items` par lots de 100 documents pour éviter une requête trop volumineuse.
- Aucune migration SQL n'est requise.

Installation : remplacer les fichiers du dépôt GitHub par le contenu de ce dossier, pousser sur `main`, puis attendre le déploiement Cloudflare Pages.
