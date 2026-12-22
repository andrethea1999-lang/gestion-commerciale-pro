GESTION COMMERCIALE PRO — VERSION 9

Base : Version 8 fournie par l’utilisateur.

Modifications :
- Chargement de toutes les lignes des tables principales par pagination, avec comptage exact et pages de 400 lignes afin de franchir les plafonds de réponse PostgREST (notamment 500).
- Le tableau de bord affiche une synthèse sans mention de limite de 500 lignes et conserve le filtre annuel.
- Historique des ventes, achats et paiements : recherche texte, dates de début/fin et filtre par année. Les recherches de ventes et achats prennent aussi en compte les désignations des articles.
- Recherche ajoutée automatiquement dans les tableaux des autres rubriques, ainsi qu’à la liste des employés.
- Factures et documents : colonnes Quantité, Prix unitaire (PU), Total.
- Rapports de ventes journaliers, mensuels et annuels : détail des articles, quantité, PU et total de ligne ; le rapport mensuel indique aussi le mois.
- Les soldes des clients et fournisseurs ainsi que le journal des paiements suivent l’année sélectionnée.
- Cache du service worker renommé pour forcer le chargement des nouveaux fichiers.

Aucune migration SQL n’est ajoutée : les structures de base et fonctions Supabase existantes sont conservées.
