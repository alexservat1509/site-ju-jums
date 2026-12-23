# Ju&Jum's — site vitrine

Site statique (HTML, CSS, JavaScript natif), sans framework ni étape de compilation.
**Pour le voir : double-cliquez sur `index.html`.** Il s'ouvre directement dans le navigateur.

## Structure

```
├── index.html               Accueil
├── creations.html           Mes créations (exemples pour inspirer, sur devis)
├── atelier.html             Atelier (cours de pâtisserie)
├── a-propos.html            À propos
├── contact.html             Contact + formulaire de commande
├── mentions-legales.html    Mentions légales
├── confidentialite.html     Politique de confidentialité
├── cgv.html                 Conditions générales de vente
├── robots.txt / sitemap.xml Référencement
├── .htaccess                Réglages de vitesse du serveur (compression, mise en cache)
├── outils/                  Script du tableau des réservations (Google Sheets) et script qui allège les photos
└── assets/
    ├── css/style.css        Toute la mise en forme (couleurs et polices en tête de fichier)
    ├── fonts/               Polices du site (Bagel Fat One, Lora, Poppins)
    ├── js/main.js           Menu, formulaire, animations, bandeau cookies
    └── images/              TOUS les médias du site (voir ci-dessous)
```

## Le logo

Le logo Ju&Jum's est en place, en deux versions sur fond transparent, dans `assets/images/logo/` :

| Fichier | Utilisation |
|---|---|
| `logo.png` et `logo.webp` | En-tête : version couleur (rose `#D4165A` et fleur orange) sur le fond `#faf8f5` |
| `logo-light.png` et `logo-light.webp` | En-tête de l'accueil posé sur la vidéo : version claire (lettres crème, fleur orange) |
| `logo-footer.png` et `logo-footer.webp` | Pied de page : version bordeaux `#7F1D0E` (fleur orange) sur le fond rose `#c98f8a`, où le rose du logo ne ressortirait pas |

Le site affiche les fichiers `.webp` (même image, sans perte, presque deux fois plus légère). Pour mettre à jour le logo, remplacez les fichiers `.png` **en gardant les mêmes noms** (fond transparent, environ 470 × 290 px ou plus), puis lancez `outils\alleger-images.ps1` (voir « Remplacer les images ») pour refaire les `.webp`.
Si vous obtenez une version **SVG** (plus nette sur tous les écrans), enregistrez ses variantes sous `logo.svg`, `logo-light.svg` et `logo-footer.svg`, puis faites un « rechercher / remplacer » des extensions `.webp` → `.svg` correspondantes dans les 8 pages.
Si un fichier manque, le nom « Ju&Jum's » s'affiche automatiquement en texte à sa place.

La hauteur d'affichage se règle dans `style.css` : `.brand__logo` (en-tête) et `.brand--footer .brand__logo` (pied de page).

Le favicon (le « J » sur fond framboise) est décliné en trois fichiers dans `assets/images/` : `favicon-32.png` (onglet du navigateur), `favicon.png` (192 px, Android et favoris) et `apple-touch-icon.png` (180 px, sans transparence, pour l'écran d'accueil iPhone). Pour le changer, remplacez ces trois fichiers en gardant les mêmes noms.

## Remplacer les images

Chaque zone d'image attend déjà un fichier `.jpg` précis, rangé dans `assets/images/`. Si le fichier manque, la zone affiche un dégradé doux et le chemin du fichier attendu.

**Important : chaque photo a aussi des versions légères**, dans `assets/images/web/` (format AVIF, en plusieurs tailles). Ce sont elles que la plupart des visiteurs voient : le navigateur choisit la taille adaptée à l'écran, et la page se charge bien plus vite. La photo `.jpg` sert aux navigateurs anciens.

Pour **remplacer une photo** :
1. Enregistrez la nouvelle photo sous le même nom, en écrasant l'ancienne.
2. Mettez à jour ses versions légères : ouvrez PowerShell dans le dossier du site et lancez
   `powershell -ExecutionPolicy Bypass -File outils\alleger-images.ps1`
   (il faut [ffmpeg](https://ffmpeg.org), gratuit). Le script ne refait que ce qui a changé et ne modifie jamais vos `.jpg`.
   **Sans le script** : supprimez de `assets/images/web/` les fichiers qui portent le nom de la photo. Le site affiche alors directement le `.jpg`.

Si vous oubliez l'étape 2, l'ancienne photo reste affichée.

Pour **ajouter une photo**, copiez le bloc `<picture>` d'une photo de la même section et changez les noms de fichiers. Les nombres `500w`, `800w` et le dernier indiquent la largeur de chaque version en pixels. Une simple balise `<img>`, sans `<picture>`, fonctionne aussi.

| Fichier à déposer dans `assets/images/` | Page | Format | Taille conseillée |
|---|---|---|---|
| `accueil/video-accueil.mp4` | Accueil, section 1 (vidéo pleine largeur) — **vidéo provisoire en place** | 16:9 | 1920 × 1080 px (voir ci-dessous) |
| `accueil/video-accueil-poster.jpg` | Accueil : image affichée pendant le chargement de la vidéo — **en place** (première image de la vidéo) | 16:9 | 1280 × 720 px |
| `accueil/galerie-1.jpg` à `accueil/galerie-6.jpg` | **En place** : 6 gâteaux de @juandjums.patisserie. La 4 (tartelette chocolat) sert à la galerie de l'accueil (section 2) ; les 1, 2, 3, 5 et 6 servent à la page Mes créations, « Les autres créations » | 4:5 portrait | 800 × 1000 px |
| `accueil/coupe-1-entier.jpg` | Mes créations, fiche « Caramel, banane et spéculoos » — **en place** : carrousel Instagram DfNUvoSkf4F. La vue à la coupe (`coupe-1-tranche.jpg`) n'est plus affichée ; elle est gardée en réserve | 1:1 carré | 1200 × 1200 px |
| `accueil/coupe-2-entier.jpg` | Mes créations, fiche « Poire, caramel et noix de pécan » — **en place** : carrousel Instagram DfUzT_uiOqR. La vue à la coupe (`coupe-2-tranche.jpg`) n'est plus affichée ; elle est gardée en réserve | 1:1 carré | 1200 × 1200 px |
| `accueil/coupe-3-entier.jpg` et `accueil/coupe-3-tranche.jpg` | Accueil, section 3, bande claire (comparateur : la noisette entière / à la coupe) — **en place** : photos fournies par Weblx | 1:1 carré, même cadrage | 1080 × 1080 px |
| `accueil/coupe-4-entier.jpg` et `accueil/coupe-4-tranche.jpg` | Accueil, section 3, bande crème (comparateur : le citron entier / à la coupe) — **en place** : photos fournies par Weblx | 1:1 carré, même cadrage | 1080 × 1080 px |
| `accueil/coupe-5-entier.jpg` et `accueil/coupe-5-tranche.jpg` | Accueil, section 3, 2e bande crème (comparateur : la framboise entière / à la coupe) — **en place** : photos fournies par Weblx | 1:1 carré, même cadrage | 1080 × 1080 px |
| `accueil/coupe-5-portrait.jpg` | Mes créations, fiche de la framboise — **en place** | 4:5 portrait | 800 × 1000 px |
| `accueil/banniere.jpg` | Accueil, section 4 (bannière pleine largeur) — **en place** : gâteau aux framboises et fleurs de Laurie (@juandjums.patisserie), 1290 × 538 px ; le logo est posé au centre (`banner__logo`) | 18:5 (recadrée en 9:4 sur mobile) | 2400 × 1000 px |
| `accueil/portrait.jpg` | Accueil, section 5 « Qui suis-je ? » (photo à droite) | 4:5 portrait | 1000 × 1250 px |
| `accueil/atelier.jpg` | Accueil, section 6 « Pâtissez avec moi » — **photo provisoire en place** : cours de pâtisserie d'ANTONI SHKRABA production (Pexels 8902169, crédit dans les mentions légales) ; à remplacer par une photo d'un atelier de Laurie, avec l'accord des personnes visibles | 1:1 carré | 1100 × 1100 px |
| `ateliers/tarte-citron-meringuee.jpg` et `ateliers/tarte-chocolat-vanille.jpg` | Atelier, cartes des ateliers de janvier 2027 — **en place** : photos fournies par Weblx | 1:1 carré (affiché en 8:5) | 1080 × 1080 px |
| `instagram/insta-1.jpg` à `instagram/insta-8.jpg` | Accueil, section 8 (grille Instagram, 4 × 2 ; les 6 premières sur mobile) | 1:1 carré | 800 × 800 px |
| *(aucun fichier à ajouter)* | Mes créations : les 46 cartes (3 trompe-l'œil, 5 individuels, 7 layer cakes, 6 number cakes, 25 autres créations) réutilisent, sauf les trente-deux photos ci-dessous, les photos des dossiers `accueil/` (galerie, gâteaux « à la coupe ») et `instagram/`. Pour ajouter une création, dupliquez un bloc `<article class="creation">` dans `creations.html` | 4:5 portrait | 800 × 1000 px |
| `creations/individuel-tartelette-chocolat.jpg`, `individuel-framboise-pistache.jpg`, `individuel-pop-tart.jpg` | Mes créations, section « Les individuels » — **en place** : photos fournies par Weblx ; compositions reprises des publications Instagram de Laurie | 1:1 carré | 1080 × 1080 px |
| `creations/layer-ourson-rose.jpg`, `layer-jouets.jpg`, `layer-ile-tropicale.jpg`, `layer-flocons.jpg`, `layer-chateau.jpg`, `layer-super-heros.jpg`, `layer-foret-enneigee.jpg` | Mes créations, section « Les layer cakes » — **en place** : photos fournies par Weblx. Plusieurs montrent des personnages protégés (films, bandes dessinées) : droits à vérifier avant la mise en ligne | 4:5 portrait | 1000 × 1250 px |
| `creations/number-5.jpg`, `number-6.jpg`, `number-18.jpg`, `number-50.jpg`, `number-8.jpg`, `number-30.jpg` | Mes créations, section « Les number cakes » — **en place** : photos fournies par Weblx. Le 5 montre un personnage de jeu vidéo protégé et le 18 un logo de marque : droits à vérifier avant la mise en ligne | 9:10 | 1080 × 1200 px |
| `creations/autre-fraisier.jpg`, `autre-tarte-citron.jpg`, `autre-tarte-fruits.jpg`, `autre-saint-honore.jpg`, `autre-chocolat-noisettes.jpg`, `autre-coeur-vingtaine.jpg` | Mes créations, section « Les autres créations » — **en place** : photos fournies par Weblx ; textes à faire valider par Laurie. La tarte aux fruits ne fait que 590 × 738 px : à remplacer par une photo plus grande si possible | 4:5 portrait | 1000 × 1250 px |
| `creations/autre-framboises-fleurs.jpg`, `autre-caramel-noisettes.jpg`, `autre-saint-honore-framboise.jpg`, `autre-charlotte-fruits.jpg`, `autre-poire-pecan.jpg`, `autre-citron-flambe.jpg`, `autre-caramel-fleuri.jpg`, `autre-grand-saint-honore.jpg`, `autre-gateau-photo.jpg`, `autre-mignardises.jpg` | Mes créations, section « Les autres créations » — **en place** : photos fournies par Weblx ; textes à faire valider par Laurie (la composition de l'entremets poire & pécan vient de son Instagram) | 4:5 portrait | 1000 × 1250 px |
| `a-propos/portrait.jpg` | À propos, haut de page — **en place** : Laurie et son gâteau aux framboises (Instagram, publication du 16 novembre 2026) | 4:5 portrait | 1000 × 1250 px |
| `a-propos/diplome-cap.jpg` | À propos, sous « Tout a commencé en 2014 » (sur téléphone et tablette : après le texte, avant « Trois étapes ») — **en place** : Laurie et son diplôme de CAP (Instagram, publication du 10 novembre 2026), recadrée pour masquer le nom complet et la date de naissance | 4:5 portrait | 664 × 830 px (original Instagram 856 px de large) |
| `a-propos/atelier-laboratoire.jpg` | À propos, « Là où tout se prépare » — **photo provisoire en place** : tartelettes meringuées de Vladyslav Tobolenko (Unsplash, crédit dans les mentions légales) | 3:4 | 900 × 1200 px |
| `a-propos/atelier-geste.jpg` | À propos, « Là où tout se prépare » — **photo provisoire en place** : garnissage à la poche de Leonardo Cirimbelli (Unsplash, crédit dans les mentions légales) | 1:1 | 1100 × 1100 px |
| `a-propos/atelier-ingredients.jpg` | À propos, « Là où tout se prépare » — **photo provisoire en place** : farine, œufs et fraises de Lauren Gray (Unsplash, crédit dans les mentions légales) | 3:4 | 900 × 1200 px |
| `og/og-image.jpg` | Aperçu lors d'un partage (réseaux sociaux) | 1,91:1 | 1200 × 630 px |

Conseils :
- Une photo qui n'a pas le bon ratio est recadrée automatiquement au centre. Gardez le sujet bien centré.
- Exportez vos photos en JPG, qualité 80 à 85 %, sans dépasser environ 300 Ko. Le script s'occupe du reste.
- **Textes alternatifs** : chaque image a un attribut `alt` qui la décrit. Si vous changez une photo, changez aussi ce texte, par exemple `alt="Entremets griotte et pistache, glaçage rouge brillant, sur un plat en céramique"`.
- Pour ajouter une création : dupliquez un bloc `<article class="creation">` dans `creations.html`, puis changez son `id`, ses textes et son image.
- **Sur téléphone**, Mes créations montre 3 gâteaux par ligne, avec la photo et le nom. Toucher un gâteau ouvre sa fiche complète (texte, composition, « Demander un devis »). Tout vient de la carte dans `creations.html` : une nouvelle création suit toute seule. Gardez des noms courts, la place est petite. Plus bas, la liste des allergènes est repliée : un bouton « + » la déroule.
- Le **menu des catégories**, en haut de Mes créations, renvoie vers chaque partie de la page. Pour une nouvelle catégorie : dupliquez une `<section>`, donnez-lui un nouvel `id`, puis ajoutez un lien `#cet-id` dans `<nav class="categories">`.

## Vidéo de l'accueil (section 1)

La première section de l'accueil est une vidéo qui occupe toute la largeur de la page, au format 16:9, sans dépasser la hauteur de l'écran sous l'en-tête. Elle démarre dès l'arrivée sur la page, sans son, et tourne en continu, sans bouton de pause. Seule exception : les visiteurs qui ont réduit les animations sur leur appareil voient une image fixe.

**Vidéo en place (provisoire)** : « Glaçage à la poche » de **Los Muertos Crew**, issue de [Pexels](https://www.pexels.com/fr-fr/video/nourriture-mains-chef-dessert-8478021/) (vidéo n° 8478021, 59 s). Le site en a deux versions en 1280 × 720 : `video-accueil-legere.mp4` (1,5 Mo, pour les navigateurs récents) et `video-accueil.mp4` (6,3 Mo, pour les autres). La [licence Pexels](https://www.pexels.com/fr-fr/license/) autorise l'usage commercial gratuit, sans mention obligatoire ; le crédit figure tout de même dans les mentions légales. Comme elle montre des gâteaux qui ne sont pas les vôtres, il est conseillé de la remplacer à terme par une vidéo de vos propres créations.

Pour la remplacer :
1. Exportez la vidéo en **MP4 (H.264)**, 1920 × 1080 px, **sans piste audio**, idéalement 10 à 20 secondes conçues pour boucler, et **moins de 8 Mo** (débit d'environ 3 à 4 Mbit/s).
2. Enregistrez-la sous **`assets/images/accueil/video-accueil.mp4`**, en écrasant le fichier actuel.
3. Refaites la **version légère** (format AV1, lue par Chrome, Edge, Firefox et les Apple récents). Dans PowerShell, depuis le dossier du site :
   `ffmpeg -i assets/images/accueil/video-accueil.mp4 -an -c:v libsvtav1 -preset 4 -crf 26 -g 240 -pix_fmt yuv420p10le -movflags +faststart assets/images/accueil/video-accueil-legere.mp4`
   Ou, plus simple, supprimez la ligne `video-accueil-legere.mp4` dans `index.html` : tout le monde verra alors `video-accueil.mp4`. **Sans cette étape, l'ancienne vidéo reste affichée.**
4. Remplacez l'image d'attente **`assets/images/accueil/video-accueil-poster.jpg`** par la première image de la nouvelle vidéo.
5. Mettez à jour le crédit dans `mentions-legales.html` (section « Conception du site »).

Si la vidéo ne peut pas être lue, l'image d'attente reste affichée.
Pour un autre format que le 16:9, modifiez `aspect-ratio` dans la règle `.video-hero` de `style.css`. Une vidéo d'un autre format est recadrée au centre : gardez le sujet bien centré.

## Galerie de gâteaux de l'accueil (section 2)

Sur ordinateur, six gâteaux forment une mosaïque asymétrique, avec le titre « L'atelier de Ju&Jum's » en haut à gauche. Au survol d'un gâteau, ou au clavier, la photo remonte et découvre son nom et un bouton « Demander un devis » qui mène au formulaire, avec le nom du gâteau déjà rempli. Sur mobile et tablette, le nom et le bouton restent visibles sous chaque photo.
- **Gâteaux choisis** : six créations de la page Mes créations, dans cet ordre : tartelette chocolat, framboise et pistache, La Pop'Tart, la forêt enneigée, rouge framboise, tarte citron meringue dorée. Pour changer un gâteau, modifiez dans `index.html` la photo, sa description (`alt`), la catégorie (`gallery-card__tag`), le nom (`gallery-card__name`), le lien (`?creation=…`) et la mention cachée qui suit « Demander un devis » (`visually-hidden`), lue par les lecteurs d'écran.
- **Photos** : ce sont les mêmes fichiers que sur la page Mes créations : si vous en remplacez un, il change aux deux endroits. Seule la tartelette a un fichier à part ici (`accueil/galerie-4.jpg`, la même photo recadrée en portrait). La mosaïque recadre chaque photo selon la taille de sa case, alors gardez le gâteau bien au centre.
- **Disposition** : la place de chaque case se règle dans `style.css`, avec les règles `.gallery-card:nth-of-type(…)` (grille de 14 colonnes sur 14 lignes).

## Créations « à la coupe » de l'accueil (section 3)

Trois bandes pleine largeur (citron, noisette, framboise) qui alternent : photo à gauche sur fond crème `#fbf3ea`, puis photo à droite sur fond clair `#faf8f5`, avec un titre, une phrase et un bouton « Je découvre ». Chaque photo est un **comparateur** : en faisant glisser la poignée (souris, doigt ou flèches du clavier), on passe du gâteau entier à sa coupe. À la première apparition, la poignée fait un petit aller-retour pour montrer qu'on peut la déplacer.
- **Photos** : pour chaque bande, deux photos carrées du même gâteau, l'une entière (`coupe-4-entier.jpg`), l'autre à la coupe (`coupe-4-tranche.jpg`). Prenez-les du même endroit, avec le même cadrage, pour que le passage de l'une à l'autre soit fluide (un trépied aide beaucoup).
- **Composition** : les listes de couches ont été déduites des photos : faites-les valider par Laurie. Elles figurent aussi sur les fiches `le-citron`, `la-noisette` et `la-framboise` de `creations.html` : corrigez les deux pages. Si le citron façon mojito contient du rhum, indiquez-le.
- **Position de départ de la poignée** : `value="50"` sur le curseur `<input>` (50 = au milieu). La framboise démarre à 35 pour montrer son insert.
- **Une seule photo ?** Dans `index.html`, gardez la première `<figure>` du bloc `compare` et supprimez la seconde, le curseur `<input>` et la poignée `compare__handle`.
- **Textes** : le titre, la phrase, le lien du bouton (vers la fiche du gâteau sur la page Mes créations) et les descriptions des photos (`alt`) se modifient dans `index.html`.

## Fonds en quinconce de l'accueil

Les fonds alternent d'une partie à l'autre : galerie claire, citron crème, noisette clair, framboise crème, bannière photo, « Qui suis-je ? » clair, « Pâtissez avec moi » crème, avis clair, puis les photos Instagram. Si vous ajoutez ou déplacez une section, gardez cette alternance : fond crème = `background: var(--creme)`, fond clair = rien à écrire.

## Avis clients de l'accueil (section 7)

Trois avis présentés en vignettes : une photo ronde, le prénom, la date, l'avis et une note en macarons. Au survol (ou au clavier), la vignette grossit et passe au rose ; celle du milieu est mise en avant par défaut. Sur mobile et tablette, les vignettes se font glisser, avec des repères en dessous.
- **Les trois avis en place sont de vrais avis Google**, recopiés sans modification. Pour en changer, n'utilisez que de vrais avis : publier des avis inventés est interdit, car c'est une pratique commerciale trompeuse. Un avis de plus de 6 lignes (8 sur mobile) est coupé, avec un bouton « Lire la suite ».
- Pour chaque avis, modifiez dans `index.html` (bloc `review`) :
  - le texte (`review__quote`) ;
  - le prénom et l'initiale du nom (`review__name`) ;
  - la date et la provenance (`review__order`, par exemple « Octobre 2026 · Avis Google »).
- **Photos rondes** : `assets/images/avis/avis-1.jpg` à `avis-3.jpg`, carrées (240 × 240 px). Photos provisoires en place, recadrées dans des photos déjà présentes sur le site ; remplacez-les par la photo du gâteau commandé ou du client (avec son accord).
- La note est de 5 macarons. Pour une autre note, retirez des `<svg class="review__macaron">` et mettez à jour `aria-label="Note : 5 sur 5"`.
- La petite mention sous les vignettes indique comment les avis sont recueillis, ce que la loi impose. Adaptez-la si votre façon de faire est différente.
- Le bouton « Voir tous les avis sur Google » ouvre la fiche Google de l'entreprise (« Ju and Jum's »). Pour afficher un avis Google dans une vignette, recopiez son texte sans le modifier, avec sa note et le prénom de l'auteur, et demandez-lui son accord.

## Page Atelier (cours de pâtisserie)

La page `atelier.html` présente les prochains ateliers, les informations pratiques, les ateliers privés pour un événement (anniversaire, entre amis, entre collègues…), le déroulé en quatre étapes et un appel final pour les questions.
- **Ateliers en place** : tarte citron meringuée le samedi 16 janvier 2027 (60 € par personne) et tarte chocolat vanille le samedi 30 janvier 2027 (65 € par personne), de 9h à 12h, 6 personnes maximum.
- **Ajouter un atelier** : copiez un bloc `<article class="creation atelier-card …">`, puis changez la photo, les textes et les réglages de la première ligne (`data-atelier`, `data-date`, `data-debut`, `data-fin`, `data-prix`, `data-places`), expliqués juste au-dessus des cartes. **Retirez le bloc quand l'atelier est passé** ; en attendant, il affiche « Atelier terminé » et ne se réserve plus.
- **Réservation** : le bouton « Réserver » d'une carte ouvre une fenêtre avec le formulaire. Il n'y a ni paiement en ligne ni acompte : on règle sur place, le jour de l'atelier. Voir « Recevoir les réservations » ci-dessous.
- **Photos** : `assets/images/ateliers/`, en carré de 1080 × 1080 px, avec le gâteau dans le bas de la photo (la carte garde surtout cette partie). Demandez l'accord écrit des personnes visibles, et celui des parents pour les enfants.
- **Ateliers pour un événement** : la section « Un atelier rien que pour vous » (`id="atelier-prive"`) a quatre cartes cliquables. Chacune ouvre le formulaire de la page Contact avec « Organiser un atelier privé » et l'événement déjà remplis. Pour en ajouter une, copiez un bloc `<li>` et changez la fin du lien (`creation=…`).
- **Résumé sur l'accueil** : la section 6 « Pâtissez avec moi » reprend l'essentiel de cette page (public, 6 personnes maximum) et met les événements en avant dans un encadré rose. Modifiez les deux en même temps.

### Recevoir les réservations

Le bouton « Réserver » ouvre une fenêtre (nom, prénom, nombre de places avec les boutons − et +, e-mail, téléphone). Tous ces champs sont obligatoires : la réservation ne part pas s'il en manque un. Une fois la réservation validée, une petite fenêtre affiche « Merci d'avoir réservé » et le nombre de places baisse sur la carte. À 0, la carte s'assombrit, affiche « Plus de place disponible » et le bouton ne fonctionne plus. Les deux fenêtres sont en bas de `atelier.html`.

Le site est fait de simples pages : seul, il ne peut pas retenir combien de personnes ont déjà réservé. **C'est un tableau Google Sheets qui le fait, en service depuis le 23/12/2026.** Son adresse est dans `reservationsUrl`, en haut de `assets/js/main.js`.

| | Avec le tableau Google Sheets (**en place aujourd'hui**) | Par e-mail (secours, si `reservationsUrl` est vide) |
|---|---|---|
| Ce qui arrive | Une ligne par réservation dans le tableau, et un e-mail d'alerte à son propriétaire | Un e-mail par réservation, envoyé par Web3Forms |
| Places restantes | Elles baissent toutes seules, pour tous les visiteurs, et ne remontent pas au rechargement de la page | Elles baissent seulement dans la page du visiteur qui vient de réserver : il faut baisser `data-places` sur la carte et remettre la page en ligne |
| Plus de 6 réservations | Impossible : la réservation est refusée | Possible, si deux personnes réservent avant la mise à jour |

Pendant le chargement, ou si le tableau ne répond pas, la carte affiche « 6 places maximum » au lieu d'un nombre faux.

#### Mettre en service le tableau des réservations

C'est déjà fait. À refaire seulement pour changer de compte Google (environ 10 minutes) :
1. Créez un tableau Google Sheets et nommez-le « Réservations ateliers ».
2. Ouvrez « Extensions » > « Apps Script », effacez ce qui s'y trouve, collez tout le contenu de `outils/reservations-ateliers.gs`, puis enregistrez.
3. Cliquez sur « Déployer » > « Nouveau déploiement », choisissez le type « Application Web », « Exécuter en tant que : Moi », « Qui a accès : Tout le monde », puis « Déployer ».
4. Google demande une autorisation (lire le tableau et envoyer l'e-mail d'alerte). Comme le script est personnel, il affiche un avertissement : « Paramètres avancés », puis « Accéder à… », puis « Autoriser ».
5. Copiez l'adresse de l'application Web (elle finit par `/exec`) entre les guillemets de `reservationsUrl`, en haut de `assets/js/main.js`.
6. Remettez `data-places="6"` sur les cartes. Si des réservations sont déjà arrivées par e-mail, ajoutez-les dans le tableau.
7. Dans `confidentialite.html` (section 5), corrigez au besoin qui gère le tableau.
8. Faites une réservation d'essai, vérifiez la ligne et l'e-mail d'alerte, puis supprimez la ligne.

Au quotidien, dans le tableau :
- **Annulation** : supprimez la ligne, les places se libèrent aussitôt. Faites de même pour une réservation jamais confirmée, car chaque réservation reçue occupe ses places.
- **Réservation par téléphone** : ajoutez une ligne avec le nom exact de l'atelier (copiez la valeur de `data-atelier`, par exemple `16 janvier 2027 – Tarte citron meringuée`) et le nombre de places.
- **Places limitées autrement que 6** : changez `PLACES_MAX` en haut du script, puis « Déployer » > « Gérer les déploiements » > modifier > « Nouvelle version ». Changez aussi `data-places`.

L'adresse du script est visible dans la page, c'est normal : elle ne donne que le nombre de places prises, jamais les noms.

## Section Instagram de l'accueil (section 8)

Huit photos carrées occupent toute la largeur de la page : 4 × 2 sur ordinateur, 2 × 3 sur mobile (les photos 7 et 8 sont alors masquées). Un encart centré invite à suivre le compte.
- **Compte relié** : [@juandjums.patisserie](https://www.instagram.com/juandjums.patisserie/). Le bouton « @juandjums.patisserie » de l'encart et le lien Instagram du pied de page des 8 pages y renvoient.
- **Photos en place** : 8 photos de pâtisseries du compte (aucune vidéo), dans `assets/images/instagram/insta-1.jpg` … `insta-8.jpg`. Elles ont été récupérées en pleine résolution puis recadrées en carré de 800 × 800 px, centré sur la pâtisserie. Chaque photo est cliquable et ouvre sa publication dans un nouvel onglet.
- Pour en changer, préparez un carré d'au moins 800 × 800 px centré sur la pâtisserie, gardez le même nom de fichier, puis mettez à jour le lien (`href`) et le texte alternatif (`alt`) du bloc `insta__tile` correspondant dans `index.html`.
- Le texte de l'encart se modifie directement dans `index.html` (bloc `insta__card`).

## Formulaire de contact (Web3Forms)

Le formulaire est validé côté navigateur, puis **envoyé par [Web3Forms](https://web3forms.com/)** : chaque demande arrive par e-mail dans la boîte liée à la clé d'accès.

- **Où est la clé** : dans `contact.html` et dans `atelier.html` (fenêtre de réservation), champ caché `<input type="hidden" name="access_key" value="…">`, juste après la balise `<form>`. Pour changer de clé, remplacez cette valeur dans les deux pages.
- **Changer l'adresse de réception** : cela se fait dans le compte Web3Forms (ou en créant une nouvelle clé avec la nouvelle adresse), pas dans le code.
- **E-mail reçu** : objet « Nouvelle demande depuis le site Ju&Jum's », expéditeur « Site Ju&Jum's » (champs cachés `subject` et `from_name`, modifiables). Le bouton « Répondre » de la messagerie répond directement au client, car Web3Forms utilise son adresse e-mail.
- **Mode démonstration** : si l'attribut `data-endpoint` du formulaire est vidé, plus rien n'est envoyé et le message de confirmation le dit clairement.
- **Test** : un message envoyé le 15 décembre 2026 depuis la version locale du site est bien arrivé, mais dans les spams. Refaites un test une fois le site en ligne, et après tout changement de clé.
- **Si les demandes arrivent dans les spams (Gmail)** : c'est courant avec Web3Forms, qui envoie depuis une adresse variable du type `notify+…@web3forms.com`. Méthode conseillée par Web3Forms :
  1. Créez un filtre : icône de réglage à droite de la barre de recherche, écrivez seulement `web3forms.com` dans « De » (cela couvre toutes ses adresses), « Créer un filtre », cochez « Ne jamais envoyer dans le spam », puis « Créer un filtre ».
  2. Le filtre ne sort pas les messages déjà dans « Spam » : ouvrez-les et cliquez sur « Signaler comme non-spam ».
  3. Ajoutez `notify@web3forms.com` à vos contacts, et si une demande arrive dans l'onglet « Promotions » ou « Notifications », glissez-la dans « Principale ».

Les données sont envoyées en `POST` (format `FormData`). Les champs s'appellent : `nom`, `email`, `telephone`, `type`, `creation`, `date`, `parts`, `message`, `allergies`, `consentement`. Pour une réservation d'atelier : `nom`, `prenom`, `places`, `email`, `telephone`, `atelier`, avec l'objet « Réservation d'atelier depuis le site Ju&Jum's ».
Un champ invisible anti-spam (`website`) bloque les robots simples ; il n'est jamais transmis.
La clé Web3Forms est faite pour être visible dans la page : ce n'est pas un mot de passe, et elle peut être publiée sur GitHub. Web3Forms est déjà cité dans la politique de confidentialité (sections 4, 5 et 6) : à modifier si vous changez de service.

Les boutons « Demander un devis » des gâteaux pré-remplissent le formulaire, par exemple `contact.html?creation=Framboise%20et%20pistache`.

## Cookies

Le site ne dépose **aucun cookie** : aucun bandeau n'est donc nécessaire, et aucun n'est affiché.
Un bandeau conforme aux recommandations de la CNIL est toutefois prêt. Si vous ajoutez un jour un outil de mesure d'audience :
1. Dans `assets/js/main.js`, passez `cookieBanner: false` à `true`.
2. Chargez votre outil uniquement après consentement :
   `document.addEventListener('cookies:accepted', () => { /* chargement de l'outil */ });`
3. Mettez à jour la section 9 de la politique de confidentialité.

## Polices

Le site utilise trois polices : **Bagel Fat One**, proche du lettrage du logo, pour les titres de toutes les pages, pages légales comprises (partie accentuée dans le rose du logo `#D4165A`), et pour le menu mobile, **Lora** pour quelques détails (prénoms des avis, par exemple) et **Poppins** pour les textes et accroches (variables `--font-display`, `--font-logo` et `--font-body` en tête de `style.css`). Elles sont **hébergées sur le site**, dans `assets/fonts/`, et déclarées avec `@font-face` en tête de `style.css` : aucune adresse IP de visiteur n'est transmise à Google. Leur licence (SIL OFL 1.1) est rappelée dans `assets/fonts/LICENCE.txt`.

## Référencement (Google)

Le site vise en priorité les **gâteaux d'anniversaire**, les **entremets et desserts sur commande** et les **ateliers de pâtisserie**, autour de Betchat : Salies-du-Salat, Saint-Girons, Cazères, Martres-Tolosane et Saint-Gaudens.

**Dans chaque page**, en haut du fichier :
- `<title>` : le titre affiché dans Google, 60 caractères au maximum. Chaque page a le sien ;
- `<meta name="description">` : le petit texte sous le titre, 160 caractères au maximum ;
- les balises `og:` : la même chose pour les partages Facebook et WhatsApp.

**Données structurées** (bloc `application/ld+json`) : la fiche de la pâtisserie est dans `index.html` (coordonnées, horaires, zone, services). Si un horaire, un numéro ou une adresse change sur le site, changez-le aussi dans ce bloc. Les autres pages ont un simple fil d'Ariane. N'y ajoutez pas les notes des avis Google : Google l'interdit.

**Dates des ateliers** : chaque atelier à venir est décrit à Google (date, heures, lieu, prix, places ou complet). `main.js` le fait tout seul à partir des cartes de `atelier.html` ; renseignez seulement `data-date`, `data-debut`, `data-fin`, `data-prix` et `data-places`. Un atelier passé disparaît de lui-même. Google décide ensuite de montrer ou non ces dates.

**Pages légales** : elles portent `noindex`. Elles restent accessibles depuis le site, mais n'apparaissent pas dans Google et ne sont pas dans `sitemap.xml`.

**Nouvelle page** : donnez-lui un titre, une description et une balise `canonical` à elle, ajoutez un lien vers elle depuis une autre page, puis une ligne dans `sitemap.xml`.

**À la mise en ligne** :
1. Réservez `juandjums.fr` (le 18 décembre 2026, le registre des .fr ne le connaissait pas encore) et installez le certificat SSL (https).
2. N'envoyez pas sur le serveur `README.md`, `outils/`, `.claude/` ni `.git/`.
3. Activez la redirection à la fin de `.htaccess`, puis vérifiez que `http://` et `www.` mènent bien à `https://juandjums.fr`.
4. Dans [Google Search Console](https://search.google.com/search-console), ajoutez le site, puis envoyez `https://juandjums.fr/sitemap.xml`.
5. Testez l'accueil avec l'[outil de Google sur les données structurées](https://search.google.com/test/rich-results).

**La fiche Google de Laurie** compte autant que le site pour les recherches locales. Depuis son compte : ajoutez l'adresse du site, choisissez « Pâtisserie » comme catégorie principale et ajoutez une catégorie du type « Cours de cuisine » pour les ateliers, publiez chaque date d'atelier dans la fiche, vérifiez que le nom, le téléphone et les horaires sont les mêmes que sur le site, ajoutez des photos régulièrement, demandez un avis après chaque commande et répondez-y.

## Informations à compléter

Il reste un point à régler :
- **Médiateur de la consommation**, avant la mise en ligne : une fois l'adhésion faite, remettez l'article correspondant dans `cgv.html` avec les coordonnées du médiateur (articles L612-1 et L616-1 du Code de la consommation). Un texte prêt à reprendre est dans l'historique Git, version `d8d9d4e`, article 16 des CGV.

Déjà renseignés : le nom de domaine (`https://juandjums.fr`, dans les balises canonical et Open Graph, les données structurées, `robots.txt` et `sitemap.xml`), le téléphone (06 71 60 67 07), l'e-mail `juandjums@gmail.com`, l'adresse de l'atelier (175 rue du Pujoou, 09160 Betchat) et les horaires (blocs `hours`), dans le pied de page, la page Contact et les pages légales ; le SIRET (811 217 959 00030) et la forme juridique (entreprise individuelle) dans les mentions légales et les CGV, le SIREN dans la politique de confidentialité ; la TVA (« TVA non applicable, article 293 B du CGI », franchise en base) dans les mentions légales et les CGV (début de page et article 5). Si Laurie devient un jour redevable de la TVA, remplacez ces trois mentions par son numéro de TVA et indiquez des prix taxes comprises.

Livraison : gratuite dans un rayon de 40 km autour de Betchat, sinon retrait à l'atelier. Les villes citées (Saint-Girons, Salies-du-Salat…) sont dans Accueil, Mes créations et Contact. Pour changer la distance, cherchez `40&nbsp;km` dans les pages (menu mobile, pied de page, Contact, Mes créations, CGV article 7) et `geoRadius` dans `index.html` (en mètres).

Conditions de vente à faire valider par Laurie (proposées d'après les usages de pâtisseries sur commande) : devis valable 15 jours, acompte de 30 % (pâtisseries seulement), ateliers réglés sur place et annulables sans frais, modification jusqu'à 7 jours avant, acompte remboursé jusqu'à 14 jours avant un grand événement et 7 jours avant les autres commandes, indemnité égale à l'acompte si l'atelier annule sans empêchement majeur, supports à rendre sous 14 jours. Elles se trouvent dans `cgv.html` (articles 4, 5, 6, 7, 10 et 11) ; l'acompte est rappelé dans la page Contact.

Dans les pages, les informations à compléter apparaissent **surlignées en rose** (classe `.todo`). Une fois l'information saisie, retirez la balise `<span class="todo">`.

> L'histoire de la page À propos est le texte écrit par Laurie. Les autres textes sont des propositions rédigées pour le site : n'affichez que des engagements vérifiables.
> Les pages légales sont une base conforme aux exigences françaises courantes ; faites-les relire avant la mise en ligne.

## Personnaliser le design

Toutes les couleurs, polices et tailles sont des variables en tête de `assets/css/style.css` (section 1). Exemple : `--accent: #9a2c2f;` pour la couleur griotte.
