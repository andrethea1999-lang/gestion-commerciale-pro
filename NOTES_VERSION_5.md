# GESTION COMMERCIALE PRO — Version 5

## Correctifs inclus
- Correction de la virgule manquante entre `employees()` et `settings()` dans `app.js`.
- Service worker corrigé : chaque réponse réseau est clonée avant toute mise en cache, avec un nouveau nom de cache pour invalider l'ancien cache v4.
- Interface plus lisible sur téléphone Android : tailles de texte augmentées, champs et boutons plus grands, formulaires en une colonne, navigation horizontale et tableaux défilants.
- Nouveau rapport « Bilan annuel complet » dans Rapports : chiffre d'affaires, achats, dépenses, résultat de gestion, encaissements, règlements fournisseurs et solde net des flux encaissés. Le rapport peut être imprimé ou enregistré en PDF.

## Déploiement
Remplacer les fichiers du dépôt GitHub par ceux de cette archive, conserver les paramètres Cloudflare Pages existants et pousser sur `main`. Cloudflare Pages redéploie automatiquement. Aucun SQL ni changement Supabase n'est requis pour ces améliorations d'interface et de rapport.

## Note de lecture financière
Le « résultat de gestion » est calculé comme ventes enregistrées moins achats enregistrés moins dépenses enregistrées. Il s'agit d'un indicateur de gestion simplifié, pas d'un résultat comptable certifié : le coût des marchandises réellement vendues, les variations de stock, amortissements, taxes et écritures de clôture ne sont pas calculés séparément.
