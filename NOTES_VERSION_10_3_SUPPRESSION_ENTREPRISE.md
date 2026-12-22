# Version 10.3 — suppression entreprise

- Le bouton affiche maintenant « Suppression en cours… ».
- La fonction RPC est protégée par try/catch et affiche les erreurs Supabase au lieu de rester silencieuse.
- Après RPC, l’application vérifie dans `companies` que l’entreprise n’existe réellement plus avant d’annoncer le succès.
- Aucun changement SQL inclus : la version conserve la fonction `gcp_delete_company` déjà prévue dans la migration 006.

Si une erreur SQL apparaît, transmettre son texte exact : elle permettra d’identifier la contrainte ou le droit qui bloque la suppression.
