# Journal SEO et GEO, restopickup.com

Une entrée par exécution, la plus récente en haut. Chiffres relevés, actions publiées, décisions en attente.

> RÈGLE DE BUILD : Netlify construit avec Python 3.11. Avant chaque push, lancer `python3.11 src/build.py` : pas de barre oblique inverse ni de guillemets identiques imbriqués dans les expressions de f-string. Le 06/12, deux pushs ont bloqué le déploiement pour cette raison. Vérifier aussi qu'aucun `{E(` ou `{icon(` ne reste dans les pages générées.

## 2027-01-01 (vendredi, à la demande de Maxime, hors tâche planifiée)
- Bing Webmaster Tools : https://restopickup.com/sitemap.xml soumis, accepté, statut « Processing » (1 sitemap connu, URL pas encore comptées). À relire au prochain passage : nombre d'URL découvertes, Site Explorer.
- SE Ranking : audit de site relancé à 15 h 40 (le précédent datait du 14/11/2026). À lire au prochain passage : score, pages indexables, erreurs.
- Tâche quotidienne en attente depuis le 31/12 à 9 h 37 (ordinateur non connecté) : aucun passage le 31/12 ni le 01/01. Non faits : le guide du vendredi (sortie d'hôpital), le relevé du 1er du mois (20 requêtes IA, liens entrants), l'action Le Mans. Le calendrier des guides glisse encore d'un cran.
- Rien n'a été modifié sur le site ce jour.

## 2026-12-30 (mercredi, tâche planifiée)
- Publication automatique rétablie : push sur main accepté, Netlify a déployé, pages en ligne identiques au build (18 fichiers comparés). Le passage du 29/12 (ancienne tâche, sans accès au dépôt, désactivée depuis) n'a rien publié : pas de guide le mardi, le calendrier glisse d'un cran (sortie d'hôpital le vendredi 01/01).
- Correctifs permanents contrôlés : tous présents dans le dépôt. restopickup.fr/commander.html : 301 vers restopickup.com, correct.
- Google France, ordinateur (SE Ranking, 30/12, écart sur 24 h) : Mayenne 3 (+9), Loué 5, Évron 5, Alençon 12 (−1), Sablé 13 (+1), Orne 14 (+1), Laval 20, Le Mans 22, Château-Gontier 50 (était 7 le 28/12), Sarthe 65 (+9), Allonnes 33 (−15), carte cadeau 1, resto pickup 2 (−1). 6 mots-clés sur 40 en top 10. Sur 7 jours : Mayenne 15 à 3, Orne 67 à 14, parent âgé 76 à 21, Alençon 17 à 12 ; Le Mans 14 à 22, Château-Gontier 23 à 50.
- Google mobile Le Mans : Loué 4, Évron 5, Sablé 7 (+5), Alençon 7 (+6), Orne 13, Le Mans 14 (+8), Mayenne 14 (−3), Laval 22 (−15), Château-Gontier 47 (−40). 7 mots-clés en top 10. Local Pack présent sur Loué, Sablé, Le Mans, Mayenne, Évron, Château-Gontier : Resto Pickup absent partout.
- Bing France : instable, la plupart des mots-clés hors top 100 ; aujourd'hui seuls la marque (1), carte cadeau (1) et « livraison repas personnes âgées Le Mans » (35) sortent.
- Concurrents (position moyenne, Google France) : les-menus-services.com 25, admr.org 46, saveursetvie.fr 47, laposte.fr 54, Resto Pickup 62. Audit SE Ranking : date du 14/11 (1 000 pages, avant le noindex des pages communes), périmé, à relancer.
- Search Console, 28 jours au 28/12 : 19 clics, 3 560 impressions, CTR 0,5 %, position 27. Index (au 25/12) : 18 pages indexées, 2 exclues (les variantes http de l'accueil, normal). Un rapport « IA générative » est apparu dans la Search Console, à lire au prochain passage.
- Bing Webmaster Tools : le site y est (données depuis le 27/12 : 0 clic, 2 impressions). AI Performance : 1 citation Copilot le 28/12 (1 page), la première. Aucun sitemap soumis dans Bing, aucune URL encore listée dans Site Explorer.
- Cannibalisations mesurées (Search Console, requêtes contenant le mot) : « laval » servi par 4 URL (page Laval 123 impressions, page ville de Mayenne 114, Évron 76, zone 38) ; « sarthe » servi par Sablé 95, communes livrées 62, Loué 47, guide CCAS 42, Le Mans 24, accueil 5. Pour « portage de repas Le Mans », Google affiche encore le guide du CCAS (22) ; « livraison repas personnes âgées Le Mans » a basculé sur la page zone le 30/12 (26, +15).
- Action 1, cannibalisations : title de l'accueil « Portage de repas en Sarthe, Mayenne et Orne | Resto Pickup » (les villes ont leur page) ; communes livrées sans « portage de repas en Sarthe » dans le title ; page Loué retitrée sans Sablé (title et H1 « à Loué et alentour ») ; H1 de la zone « en Mayenne et dans l'Orne » ; libellés de zones courts dans le pied de page de tout le site, le fil d'Ariane et l'accueil (« Loué et alentour », « Mayenne et Orne »), le nom complet reste dans le tunnel de commande.
- Action 2, réponse directe citable : en tête des 6 pages villes et des 3 pages zones (qui, où, quel jour, prix, livraison 2,14 € par repas et 15 € au plus, téléphone), ligne « Page mise à jour le 30 décembre 2026 » (clé maj de villes.json, ZMAJ dans build.py, à changer à la main quand le contenu change), nœud WebPage avec dateModified. Metas ramenées sous 155 caractères, avec « plus livraison ». Page Château-Gontier : comparatif complété d'après la page de la Ville.
- Action 3, maillage : guide prix, nouveau bloc « Ville par ville : jour de livraison et portage public », un lien d'ancre « Portage de repas à X » vers les 8 pages, 7 sources ajoutées, maj au 30/12.
- Corrigé au passage sur demande du relecteur : carte cadeau, meta et données structurées à 14,13 € le repas livraison comprise (elles disaient 11,99 €, la page affiche 70,65 € les 5 repas) ; llms.txt, ouverture du restaurant en décembre 2022 (il disait 2021).
- Sources officielles relues le 30/12 : Ville de Château-Gontier (CCAS, contact, aucun tarif ni jour sur la page) et Ville de Mayenne (10,73 € confirmé, sans date d'effet). Non relues : Le Mans, Alençon, Sablé, Coëvrons, Laval, la lecture web demandait une autorisation restée sans réponse ; leurs données restent celles vérifiées le 06/12.
- Relectures : juriste, diététicien et vérificateur de faits (10 corrections obligatoires, toutes appliquées, seconde passe « publiable ») ; consultant SEO local et GEO (« publiable », aucune correction obligatoire).
- Vérifications : build Python 3.11, aucun « {E( » ni « {icon( », 30 pages à 320 et 1280 px sans débordement ni erreur JavaScript, 510 liens internes valides, CGV inchangées.
- Indexation : IndexNow 200 sur les 19 URL du sitemap. Search Console, indexation demandée pour 10 URL : accueil, guide prix, guide dénutrition, Le Mans, Loué, Laval, Château-Gontier, Mayenne, zone Mayenne et Orne, Alençon.
- À surveiller à J+7 : URL affichée pour « portage de repas Mayenne » (page ville, 3e) et pour Laval, position de Loué après le changement de title, retour de Château-Gontier.
- Prochaines actions : Le Mans (bloc « CCAS ou Resto Pickup » sur la page zone, ancre « Portage de repas au Mans » depuis l'accueil, puis title du guide CCAS si rien ne bascule) ; liens « Portage de repas à Laval » depuis les pages Mayenne, Évron et Château-Gontier ; relire les 5 sources officielles non lues.
- Accord de Maxime le 30/12 (« ok tu le fais demain ») : soumission de https://restopickup.com/sitemap.xml dans Bing Webmaster Tools et relance de l'audit SE Ranking. La session du 30/12 devait s'en charger le 31/12 : Chrome était injoignable à 9 h 05 et à 11 h 30, rien n'a été fait, et Maxime a été prévenu. Faits le 01/01/2027 à la demande de Maxime, voir l'entrée du jour.
- Lecture web : la tâche est déjà en approbation automatique. Le blocage du 30/12 venait d'adresses tirées de villes.json, que l'outil de lecture n'accepte pas sans accord. Pour relire une source officielle, chercher d'abord la page avec WebSearch, puis lire l'adresse renvoyée par la recherche.
- Reste à Maxime : confirmer le prix affiché pour la carte cadeau (14,13 € le repas livraison comprise).

## 2026-12-28 (lundi, tâche planifiée)
- Push refusé : le dépôt MaximeLandini/resto-pickup n'est pas autorisé pour la tâche planifiée (à recréer dans un chat où le dépôt est ajouté). Lot déposé sur main depuis le Chrome de Maxime, avec son accord.
- Constat : les correctifs des lots de décembre n'étaient ni dans le dépôt ni en ligne. Le tarif du CCAS de Laval était encore affiché (page Laval, guide prix, llms.txt).
- Google France (SE Ranking, 28/12) : Loué 5, Évron 5, Château-Gontier 7, Alençon 11, Le Mans 14, Sablé 15, Orne 15, Mayenne 16, Laval 19, livraison repas sortie d'hospitalisation 15 ; 6 mots-clés sur 40 en top 10.
- Search Console, 28 jours au 26/12 : 19 clics, 3 280 impressions, CTR 0,6 %, position moyenne 27,1. Bing, Local Pack et couverture de l'index : non lus.
- Lot publié et testé (320 et 1280 px, liens internes) : tarifs du CCAS de Laval retirés ; page Le Mans retitrée, title et H1 ; guide CCAS du Mans recentré, avec lien d'ancre vers la page zone ; non habilitation dans le guide prix, fourchette « 7 à 20 € » sans source supprimée ; FAQ accueil sans « côté Sarthe » ; foundingDate 2022-12 ; site/LISEZMOI.txt supprimé ; src/indexnow.py créé (--test pour voir la liste sans envoyer).
- Publié : guide-denutrition-personne-agee-signes.html (HAS 2021, pour-les-personnes-agees.gouv.fr, mangerbouger.fr, ameli.fr), relu par juriste, diététicien et vérificateur de faits, puis par consultant SEO : corrections appliquées. Lien depuis le guide parent à distance ; quatre guides au lieu de trois sur les pages zones et communes.
- Les fichiers générés de site/ ne sont pas à jour dans le dépôt : Netlify les reconstruit. Lancer python3.11 src/build.py au prochain passage.
- IndexNow : 200 sur les 18 URL du sitemap. Search Console : quota de demandes d'indexation dépassé, à refaire le 29/12 (guide dénutrition, page Le Mans, guide CCAS du Mans, guide prix, Laval, accueil).
- restopickup.fr/commander.html : 301 vers restopickup.com, correct.
- « Notre histoire » : ouverture du restaurant en décembre 2022, à la demande de Maxime.

## 2026-12-06, soir
- Pages villes ajoutées : Sablé-sur-Sarthe, Évron, Mayenne, Château-Gontier (données et sources dans src/villes.json, relues par vérificateur de faits). Pages villes refaites en cartes aux couleurs du site.
- Incident corrigé : pied de page non rendu (variables visibles, mentions légales absentes) entre la mise en ligne des pages Laval et Alençon et le correctif.
- Favicon PNG 48 et 192 px, logo dans les données structurées (img/logo-512.png).

## 2026-12-06, pages villes
- Créées et indexables : portage-repas-laval.html et portage-repas-alencon.html (comparatif CCAS sourcé, aides Mayenne et Orne, FAQ, sources, vérification datée). Relues par juriste et vérificateur de faits, et par consultant SEO local : corrections appliquées.
- Page zone Laval-Évron-Alençon recentrée sur Évron, Mayenne, Château-Gontier (title « Portage de repas en Mayenne et dans l'Orne »). repas-domicile-alencon.html redirigée en 301.
- Liens vers les deux pages : accueil (zones), pied de page de tout le site, page zone, guide aidants, llms.txt.
- Corrigé : délai de commande dans les FAQ (« soit le lundi précédent » pour le jeudi).
- Important : Netlify construit avec Python 3.11 ; vérifier avant chaque push avec python3.11 src/build.py (pas de barre oblique inverse ni de guillemets imbriqués dans les expressions de f-string).
- À faire : contenu local propre par ville (quartiers, créneau du jeudi) quand Maxime le fournit ; même travail pour Sablé, Évron, Mayenne, Château-Gontier.

## 2026-12-06, pages communes
- Search Console (Indexation des pages, lue le 06/12) : 1 page indexée, 432 non indexées dont 430 « Détectée, actuellement non indexée » et 2 « Explorée, actuellement non indexée ».
- Mesure : 420 pages communes, 521 mots chacune, 92 % de mots identiques en moyenne entre deux pages (89 % au minimum).
- Décision : pages communes en noindex, follow et retirées du sitemap (12 URL restent : accueil, 3 pages de zone, parent, offrir, pros, communes livrées, guides). Elles restent en ligne et liées depuis communes-livrees.html.
- Réindexation commune par commune via la clé "communesIndexees" de data.json, seulement quand la page a un contenu local propre.

## 2026-12-06, suite
- Maxime confirme : il y a des clients ; phrases « beaucoup de nos clients » et « la plupart des familles qui nous appellent » rétablies. Il a accès à la fiche Google de Loué ; Loué reste la base des livraisons (adresse dans les données structurées), le siège social reste à Clamart.
- restopickup.fr : registraire KEY-SYSTEMS, DNS chez GoDaddy (ns81/ns82.domaincontrol.com), expire le 24/03/2027. Redirections 301 vers restopickup.com ajoutées dans netlify.toml ; à activer par Maxime (alias dans Netlify + DNS, ou transfert de domaine GoDaddy).
- Page communes livrées refaite. Blocs « Qui cuisine, qui livre » (clé equipe) et avis Google (clé avisGoogle) prêts dans build.py, affichés dès que src/data.json les contient.

## 2026-12-06 (session avec Maxime)
- Positions et Search Console : non lues (pas d'accès à Chrome depuis cette session).
- Constat : aucune modification publiée entre le 18/11 et le 06/12.
- Constat : fiche Google « Resto'Pickup » (ancien restaurant, 10 place Germain Pilon, 72540 Loué, 06 60 68 05 07, 49 avis 4,7) qui pointe vers restopickup.fr, domaine Wix en erreur (« ConnectYourDomain Error »).
- Constat : 420 pages communes, 68 % de phrases identiques mot pour mot, 92 % une fois le nom masqué. Décision suspendue aux données de couverture de la Search Console (règle dans le prompt de la tâche).
- Publié : H1 de l'accueil avec « Portage de repas à domicile », intro avec les zones ; LocalBusiness sans l'adresse du siège de Clamart (passée en parentOrganization), alternateName « Resto'Pickup » ; menu d'exemple sans date périmée ; guide https://restopickup.com/guide-portage-repas-le-mans-ccas-aides.html relu par un juriste, un vérificateur de faits et un consultant SEO local ; guides locaux affichés seulement dans leur département ; suppression de « beaucoup de nos clients » et « la plupart des familles qui nous appellent » ; carte cadeau : restopickup.com au lieu de .fr.
- À faire par Maxime : convertir la fiche Google (catégorie service de livraison de repas, site restopickup.com, zones desservies), rediriger restopickup.fr vers restopickup.com, activer « Require this computer » sur la tâche planifiée, démarcher les prescripteurs.
- Prochains guides : CCAS de Laval et aides en Mayenne (mardi), CCAS d'Alençon et aides dans l'Orne (vendredi).

## 2026-12-09, demandes d'indexation Search Console
- Quota dépassé les 06, 07 et 08/12 ; Chrome injoignable le 09 au matin. Relancé le 09 au soir.
- Indexation demandée : repas-domicile-parent-age.html, portage-repas-loue.html, portage-repas-laval-alencon.html, offrir-des-repas.html, professionnels-partenaires.html, communes-livrees.html, guides.html, guide-prix-portage-repas-domicile.html, guide-portage-repas-le-mans-ccas-aides.html.
- Non faite (erreur Google puis quota) : guide-organiser-repas-parent-age-a-distance.html.
- Déjà indexées : accueil, portage-repas-le-mans.html.
- Avant demande, la plupart des pages étaient « Google ne reconnaît pas cette URL » ou « Détectée, actuellement non indexée ».
