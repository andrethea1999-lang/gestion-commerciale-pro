GESTION COMMERCIALE PRO — VERSION 8

Correction : chargement paginé de toutes les lignes des tables de l'entreprise.
- Suppression des plafonds fixes de 150, 200 et 500 lignes dans le chargement des tables principales.
- Chargement par lots de 1 000 lignes jusqu'à récupération de toutes les lignes disponibles.
- Le filtre annuel existant du tableau de bord continue de sélectionner l'année choisie, mais sur l'ensemble des données chargées.
- Aucun changement SQL ou migration Supabase nécessaire.

Les tables enfants (sale_items, purchase_items, quote_items, payment_allocations, inventory_items) restent chargées par leurs écrans/fonctions dédiés, car elles ne sont pas interrogées avec le filtre company_id dans ce chargeur.
