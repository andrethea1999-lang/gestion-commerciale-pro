GESTION COMMERCIALE PRO — VERSION 9.1
Base : Version 9 complète, elle-même basée sur la version 8 fournie par l'utilisateur.

Correction ciblée :
- Le CSS mobile définissait .layout en display:block!important.
- Cette règle pouvait prendre le dessus sur .hidden et réafficher le tableau de bord pendant que l'écran de connexion était affiché.
- Ajout de sélecteurs plus spécifiques #app.hidden et #auth-screen.hidden avec display:none!important.
- Nom de cache du service worker renouvelé pour que les nouveaux fichiers soient servis.

Les fichiers JavaScript, les paramètres Supabase, les fonctions de connexion et les données ne sont pas modifiés par cette correction.
Aucune migration SQL n'est nécessaire.
