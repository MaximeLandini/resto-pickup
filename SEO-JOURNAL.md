# Journal SEO et GEO, restopickup.com

Une entrée par exécution, la plus récente en haut. Chiffres relevés, actions publiées, décisions en attente.

> RÈGLE DE BUILD : Netlify construit avec Python 3.11. Avant chaque push, lancer `python3.11 src/build.py` : pas de barre oblique inverse ni de guillemets identiques imbriqués dans les expressions de f-string. Le 06/12, deux pushs ont bloqué le déploiement pour cette raison. Vérifier aussi qu'aucun `{E(` ou `{icon(` ne reste dans les pages générées.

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
