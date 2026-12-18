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
| `logo.png` | En-tête : version couleur (rose `#D4165A` et fleur orange) sur le fond `#faf8f5` |
| `logo-light.png` | En-tête de l'accueil posé sur la vidéo : version claire (lettres crème, fleur orange) |
| `logo-footer.png` | Pied de page : version bordeaux `#7F1D0E` (fleur orange) sur le fond rose `#c98f8a`, où le rose du logo ne ressortirait pas |

Pour mettre à jour le logo, remplacez ces fichiers **en gardant les mêmes noms** (PNG transparent, environ 470 × 290 px ou plus).
Si vous obtenez une version **SVG** (plus nette sur tous les écrans), enregistrez ses variantes sous `logo.svg`, `logo-light.svg` et `logo-footer.svg`, puis faites un « rechercher / remplacer » des extensions `.png` → `.svg` correspondantes dans les 8 pages.
Si un fichier manque, le nom « Ju&Jum's » s'affiche automatiquement en texte à sa place.

La hauteur d'affichage se règle dans `style.css` : `.brand__logo` (en-tête) et `.brand--footer .brand__logo` (pied de page).

Le favicon (le « J » sur fond framboise) est décliné en trois fichiers dans `assets/images/` : `favicon-32.png` (onglet du navigateur), `favicon.png` (192 px, Android et favoris) et `apple-touch-icon.png` (180 px, sans transparence, pour l'écran d'accueil iPhone). Pour le changer, remplacez ces trois fichiers en gardant les mêmes noms.

## Remplacer les images

Chaque zone d'image attend déjà un fichier précis. **Déposez une photo portant exactement ce nom, elle s'affiche toute seule.**
En attendant, la zone affiche un dégradé doux et le chemin du fichier attendu.

| Fichier à déposer dans `assets/images/` | Page | Format | Taille conseillée |
|---|---|---|---|
| `accueil/video-accueil.mp4` | Accueil, section 1 (vidéo pleine largeur) — **vidéo provisoire en place** | 16:9 | 1920 × 1080 px (voir ci-dessous) |
| `accueil/video-accueil-poster.jpg` | Accueil : image d'attente de la vidéo (facultative) | 16:9 | 1920 × 1080 px |
| `accueil/galerie-1.jpg` à `accueil/galerie-6.jpg` | Accueil, section 2 (galerie de gâteaux en mosaïque) — **en place** : 6 gâteaux de @juandjums.patisserie | 4:5 portrait | 800 × 1000 px |
| `accueil/coupe-1-entier.jpg` | Mes créations, fiche « Caramel, banane et spéculoos » — **en place** : carrousel Instagram DfNUvoSkf4F. La vue à la coupe (`coupe-1-tranche.jpg`) n'est plus affichée ; elle est gardée en réserve | 1:1 carré | 1200 × 1200 px |
| `accueil/coupe-2-entier.jpg` | Mes créations, fiche « Poire, caramel et noix de pécan » — **en place** : carrousel Instagram DfUzT_uiOqR. La vue à la coupe (`coupe-2-tranche.jpg`) n'est plus affichée ; elle est gardée en réserve | 1:1 carré | 1200 × 1200 px |
| `accueil/coupe-3-entier.jpg` et `accueil/coupe-3-tranche.jpg` | Accueil, section 3, bande claire (comparateur : la noisette entière / à la coupe) — **en place** : photos fournies par Weblx | 1:1 carré, même cadrage | 1080 × 1080 px |
| `accueil/coupe-4-entier.jpg` et `accueil/coupe-4-tranche.jpg` | Accueil, section 3, bande crème (comparateur : le citron entier / à la coupe) — **en place** : photos fournies par Weblx | 1:1 carré, même cadrage | 1080 × 1080 px |
| `accueil/coupe-5-entier.jpg` et `accueil/coupe-5-tranche.jpg` | Accueil, section 3, 2e bande crème (comparateur : la framboise entière / à la coupe) — **en place** : photos fournies par Weblx | 1:1 carré, même cadrage | 1080 × 1080 px |
| `accueil/coupe-5-portrait.jpg` | Mes créations, fiche de la framboise — **en place** | 4:5 portrait | 800 × 1000 px |
| `accueil/banniere.jpg` | Accueil, section 4 (bannière pleine largeur) — **en place** : gâteau aux framboises et fleurs de Laurie (@juandjums.patisserie), 1290 × 538 px ; le logo est posé au centre (`banner__logo`) | 18:5 (recadrée en 9:4 sur mobile) | 2400 × 1000 px |
| `accueil/portrait.jpg` | Accueil, section 5 « Qui suis-je ? » (photo à droite) | 4:5 portrait | 1000 × 1250 px |
| `accueil/atelier.jpg` | Accueil, section 6 « Pâtissez avec moi » — **photo provisoire en place** : cours de pâtisserie d'ANTONI SHKRABA production (Pexels 8902169, crédit dans les mentions légales) ; à remplacer par une photo d'un atelier de Laurie, avec l'accord des personnes visibles | 1:1 carré | 1100 × 1100 px |
| `instagram/insta-1.jpg` à `instagram/insta-8.jpg` | Accueil, section 8 (grille Instagram, 4 × 2 ; les 6 premières sur mobile) | 1:1 carré | 800 × 800 px |
| *(aucun fichier à ajouter)* | Mes créations : les 46 cartes (3 trompe-l'œil, 5 individuels, 7 layer cakes, 6 number cakes, 25 autres créations) réutilisent, sauf les trente-deux photos ci-dessous, les photos de l'accueil (galerie, gâteaux « à la coupe », grille Instagram) avec leurs descriptions. Pour ajouter une création, dupliquez un bloc `<article class="creation">` dans `creations.html` | 4:5 portrait | 800 × 1000 px |
| `creations/individuel-tartelette-chocolat.jpg`, `individuel-framboise-pistache.jpg`, `individuel-pop-tart.jpg` | Mes créations, section « Les individuels » — **en place** : photos fournies par Weblx ; compositions reprises des publications Instagram de Laurie | 1:1 carré | 1080 × 1080 px |
| `creations/layer-ourson-rose.jpg`, `layer-jouets.jpg`, `layer-ile-tropicale.jpg`, `layer-flocons.jpg`, `layer-chateau.jpg`, `layer-super-heros.jpg`, `layer-foret-enneigee.jpg` | Mes créations, section « Les layer cakes » — **en place** : photos fournies par Weblx. Plusieurs montrent des personnages protégés (films, bandes dessinées) : droits à vérifier avant la mise en ligne | 4:5 portrait | 1000 × 1250 px |
| `creations/number-5.jpg`, `number-6.jpg`, `number-18.jpg`, `number-50.jpg`, `number-8.jpg`, `number-30.jpg` | Mes créations, section « Les number cakes » — **en place** : photos fournies par Weblx. Le 5 montre un personnage de jeu vidéo protégé et le 18 un logo de marque : droits à vérifier avant la mise en ligne | 9:10 | 1080 × 1200 px |
| `creations/autre-fraisier.jpg`, `autre-tarte-citron.jpg`, `autre-tarte-fruits.jpg`, `autre-saint-honore.jpg`, `autre-chocolat-noisettes.jpg`, `autre-coeur-vingtaine.jpg` | Mes créations, section « Les autres créations » — **en place** : photos fournies par Weblx ; textes à faire valider par Laurie. La tarte aux fruits ne fait que 590 × 738 px : à remplacer par une photo plus grande si possible | 4:5 portrait | 1000 × 1250 px |
| `creations/autre-framboises-fleurs.jpg`, `autre-caramel-noisettes.jpg`, `autre-saint-honore-framboise.jpg`, `autre-charlotte-fruits.jpg`, `autre-poire-pecan.jpg`, `autre-citron-flambe.jpg`, `autre-caramel-fleuri.jpg`, `autre-grand-saint-honore.jpg`, `autre-gateau-photo.jpg`, `autre-mignardises.jpg` | Mes créations, section « Les autres créations » — **en place** : photos fournies par Weblx ; textes à faire valider par Laurie (la composition de l'entremets poire & pécan vient de son Instagram) | 4:5 portrait | 1000 × 1250 px |
| `a-propos/portrait.jpg` | À propos, haut de page — **en place** : Laurie et son gâteau aux framboises (Instagram, publication du 16 novembre 2026) | 4:5 portrait | 1000 × 1250 px |
| `a-propos/diplome-cap.jpg` | À propos, sous « Tout a commencé dans une petite cuisine » — **en place** : Laurie et son diplôme de CAP (Instagram, publication du 10 novembre 2026), recadrée pour masquer le nom complet et la date de naissance | 4:5 portrait | 664 × 830 px (original Instagram 856 px de large) |
| `a-propos/atelier-laboratoire.jpg` | À propos, « Là où tout se prépare » — **photo provisoire en place** : tartelettes meringuées de Vladyslav Tobolenko (Unsplash, crédit dans les mentions légales) | 3:4 | 900 × 1200 px |
| `a-propos/atelier-geste.jpg` | À propos, « Là où tout se prépare » — **photo provisoire en place** : garnissage à la poche de Leonardo Cirimbelli (Unsplash, crédit dans les mentions légales) | 1:1 | 1100 × 1100 px |
| `a-propos/atelier-ingredients.jpg` | À propos, « Là où tout se prépare » — **photo provisoire en place** : farine, œufs et fraises de Lauren Gray (Unsplash, crédit dans les mentions légales) | 3:4 | 900 × 1200 px |
| `og/og-image.jpg` | Aperçu lors d'un partage (réseaux sociaux) | 1,91:1 | 1200 × 630 px |

Conseils :
- Une photo qui n'a pas le bon ratio est recadrée automatiquement au centre. Gardez le sujet bien centré.
- Visez **moins de 300 Ko par image** (export JPG qualité 75–80 %, ou WebP). Si vous passez en `.webp`, modifiez l'extension dans le HTML.
- **Textes alternatifs** : chaque image a un attribut `alt` qui commence par `[ALT À COMPLÉTER]`. Recherchez ce texte dans les fichiers et remplacez-le par une description fidèle de la photo, par exemple `alt="Entremets griotte et pistache, glaçage rouge brillant, sur un plat en céramique"`.
- Pour ajouter une création : dupliquez un bloc `<article class="creation">` dans `creations.html`, puis changez son `id`, ses textes et son image.
- Le **menu des catégories**, en haut de Mes créations, renvoie vers chaque partie de la page. Pour une nouvelle catégorie : dupliquez une `<section>`, donnez-lui un nouvel `id`, puis ajoutez un lien `#cet-id` dans `<nav class="categories">`.

## Vidéo de l'accueil (section 1)

La première section de l'accueil est une vidéo qui occupe toute la largeur de la page, au format 16:9, sans dépasser la hauteur de l'écran sous l'en-tête. Elle démarre dès l'arrivée sur la page, sans son, et tourne en continu, sans bouton de pause. Seule exception : les visiteurs qui ont réduit les animations sur leur appareil voient une image fixe.

**Vidéo en place (provisoire)** : « Glaçage à la poche » de **Los Muertos Crew**, issue de [Pexels](https://www.pexels.com/fr-fr/video/nourriture-mains-chef-dessert-8478021/) (vidéo n° 8478021, Full HD 1920 × 1080, 59 s, 6 Mo). La [licence Pexels](https://www.pexels.com/fr-fr/license/) autorise l'usage commercial gratuit, sans mention obligatoire ; le crédit figure tout de même dans les mentions légales. Comme elle montre des gâteaux qui ne sont pas les vôtres, il est conseillé de la remplacer à terme par une vidéo de vos propres créations.

Pour la remplacer :
1. Exportez la vidéo en **MP4 (H.264)**, 1920 × 1080 px, **sans piste audio**, idéalement 10 à 20 secondes conçues pour boucler, et **moins de 8 Mo** (débit d'environ 3 à 4 Mbit/s).
2. Enregistrez-la sous **`assets/images/accueil/video-accueil.mp4`**, en écrasant le fichier actuel.
3. Facultatif : exportez une image fixe tirée de la vidéo (la première image, idéalement) sous **`assets/images/accueil/video-accueil-poster.jpg`**, puis ajoutez `poster="assets/images/accueil/video-accueil-poster.jpg"` sur la balise `<video>` de `index.html`. Elle s'affiche pendant le chargement. Sans elle, c'est la première image de la vidéo qui s'affiche, y compris pour les visiteurs qui ont demandé à réduire les animations.
4. Mettez à jour le crédit dans `mentions-legales.html` (section « Conception du site »).

Si le fichier vidéo est absent, un emplacement rosé s'affiche avec le chemin attendu.
Pour un autre format que le 16:9, modifiez `aspect-ratio` dans la règle `.video-hero` de `style.css`. Une vidéo d'un autre format est recadrée au centre : gardez le sujet bien centré.

## Galerie de gâteaux de l'accueil (section 2)

Sur ordinateur, six gâteaux forment une mosaïque asymétrique, avec le titre « L'atelier de Ju&Jum's » en haut à gauche. Au survol d'un gâteau, ou au clavier, la photo remonte et découvre son nom et un bouton « Demander un devis » qui mène au formulaire, avec le nom du gâteau déjà rempli. Sur mobile et tablette, le nom et le bouton restent visibles sous chaque photo.
- **Noms à adapter** : la catégorie (`gallery-card__tag`) et le nom (`gallery-card__name`) de chaque gâteau décrivent la photo. Remplacez-les dans `index.html` par les vrais noms de vos créations, ainsi que la mention cachée qui suit « Demander un devis » (`visually-hidden`), lue par les lecteurs d'écran.
- **Photos** : `assets/images/accueil/galerie-1.jpg` … `galerie-6.jpg`, en portrait 4:5 (800 × 1000 px). La mosaïque recadre chaque photo selon la taille de sa case, alors gardez le gâteau bien au centre.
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

La page `atelier.html` annonce le programme 2027, puis présente les informations pratiques, le déroulé en quatre étapes et l'atelier privé sur devis. Quand le programme sera prêt, chaque atelier aura sa carte : photo carrée, public (adultes ou parent-enfant), thème, date et tarif.
- **Résumé sur l'accueil** : la section 6 « Pâtissez avec moi » reprend l'essentiel de cette page (public, 6 personnes maximum, atelier privé). Modifiez les deux en même temps.
- **Programme 2027** : Laurie doit envoyer les dates, les thèmes et les prix. Un modèle de carte est déjà dans la page, invisible, dans la balise `<template id="modele-atelier">` : les étapes à suivre sont écrites juste au-dessus. Remplacez aussi « Programme 2027 à venir » par l'horaire et la durée.
- **Ajouter un atelier ensuite** : copiez un bloc `<article class="creation atelier-card …">`, puis changez la photo, le public, la recette, la date, le tarif et la fin du lien « Réserver ». **Retirez le bloc quand l'atelier est passé.**
- **Réservation** : les boutons ouvrent la page Contact avec « Réserver un atelier » déjà choisi et le nom de l'atelier rempli. Il n'y a pas de paiement en ligne.
- **Photos** : utilisez de préférence des photos de vos ateliers. Demandez l'accord écrit des personnes visibles, et celui des parents pour les enfants.

## Section Instagram de l'accueil (section 8)

Huit photos carrées occupent toute la largeur de la page : 4 × 2 sur ordinateur, 2 × 3 sur mobile (les photos 7 et 8 sont alors masquées). Un encart centré invite à suivre le compte.
- **Compte relié** : [@juandjums.patisserie](https://www.instagram.com/juandjums.patisserie/). Le bouton « @juandjums.patisserie » de l'encart et le lien Instagram du pied de page des 8 pages y renvoient.
- **Photos en place** : 8 photos de pâtisseries du compte (aucune vidéo), dans `assets/images/instagram/insta-1.jpg` … `insta-8.jpg`. Elles ont été récupérées en pleine résolution puis recadrées en carré de 800 × 800 px, centré sur la pâtisserie. Chaque photo est cliquable et ouvre sa publication dans un nouvel onglet.
- Pour en changer, préparez un carré d'au moins 800 × 800 px centré sur la pâtisserie, gardez le même nom de fichier, puis mettez à jour le lien (`href`) et le texte alternatif (`alt`) du bloc `insta__tile` correspondant dans `index.html`.
- Le texte de l'encart se modifie directement dans `index.html` (bloc `insta__card`).

## Formulaire de contact (Web3Forms)

Le formulaire est validé côté navigateur, puis **envoyé par [Web3Forms](https://web3forms.com/)** : chaque demande arrive par e-mail dans la boîte liée à la clé d'accès.

- **Où est la clé** : dans `contact.html`, champ caché `<input type="hidden" name="access_key" value="…">`, juste après la balise `<form>`. Pour changer de clé, remplacez seulement cette valeur.
- **Changer l'adresse de réception** : cela se fait dans le compte Web3Forms (ou en créant une nouvelle clé avec la nouvelle adresse), pas dans le code.
- **E-mail reçu** : objet « Nouvelle demande depuis le site Ju&Jum's », expéditeur « Site Ju&Jum's » (champs cachés `subject` et `from_name`, modifiables). Le bouton « Répondre » de la messagerie répond directement au client, car Web3Forms utilise son adresse e-mail.
- **Mode démonstration** : si l'attribut `data-endpoint` du formulaire est vidé, plus rien n'est envoyé et le message de confirmation le dit clairement.
- **Test** : un message envoyé le 15 décembre 2026 depuis la version locale du site est bien arrivé, mais dans les spams. Refaites un test une fois le site en ligne, et après tout changement de clé.
- **Si les demandes arrivent dans les spams (Gmail)** : c'est courant avec Web3Forms, qui envoie depuis une adresse variable du type `notify+…@web3forms.com`. Méthode conseillée par Web3Forms :
  1. Créez un filtre : icône de réglage à droite de la barre de recherche, écrivez seulement `web3forms.com` dans « De » (cela couvre toutes ses adresses), « Créer un filtre », cochez « Ne jamais envoyer dans le spam », puis « Créer un filtre ».
  2. Le filtre ne sort pas les messages déjà dans « Spam » : ouvrez-les et cliquez sur « Signaler comme non-spam ».
  3. Ajoutez `notify@web3forms.com` à vos contacts, et si une demande arrive dans l'onglet « Promotions » ou « Notifications », glissez-la dans « Principale ».

Les données sont envoyées en `POST` (format `FormData`). Les champs s'appellent : `nom`, `email`, `telephone`, `type`, `creation`, `date`, `parts`, `message`, `allergies`, `consentement`.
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

## Informations à compléter

Tout ce qui reste à fournir est balisé. Faites une recherche sur :
- `[À CONFIRMER]` dans les CGV (article 16) : médiateur de la consommation. CM2C est proposé ; Laurie doit y adhérer avant la mise en ligne (https://www.cm2c.net/inscription-professionnel.php), puis il faut retirer la mention surlignée ;
- `[ALT À COMPLÉTER]` : descriptions des images restantes ;
- `https://www.votre-domaine.fr` : votre nom de domaine (balises canonical et Open Graph, `robots.txt`, `sitemap.xml`).

Déjà renseignés : le téléphone (06 71 60 67 07), l'e-mail `juandjums@gmail.com`, l'adresse de l'atelier (175 rue du Pujoou, 09160 Betchat) et les horaires (blocs `hours`), dans le pied de page, la page Contact et les pages légales ; le SIRET (811 217 959 00030) et la forme juridique (entreprise individuelle) dans les mentions légales et les CGV, le SIREN dans la politique de confidentialité ; la TVA (« TVA non applicable, article 293 B du CGI », franchise en base) dans les mentions légales et les CGV (début de page et article 5). Si Laurie devient un jour redevable de la TVA, remplacez ces trois mentions par son numéro de TVA et indiquez des prix taxes comprises.

Livraison : gratuite dans un rayon de 40 km autour de Betchat, sinon retrait à l'atelier. Pour changer cette distance, cherchez `40&nbsp;km` dans les pages (menu mobile, pied de page, Contact, Mes créations, CGV article 7) et `geoRadius` dans `index.html` (en mètres).

Conditions de vente à faire valider par Laurie (proposées d'après les usages de pâtisseries sur commande) : devis valable 15 jours, acompte de 30 %, modification jusqu'à 7 jours avant, acompte remboursé jusqu'à 14 jours avant un grand événement et 7 jours avant les autres commandes, indemnité égale à l'acompte si l'atelier annule sans empêchement majeur, supports à rendre sous 14 jours. Pour les ateliers : acompte de 30 %, remboursé ou reporté jusqu'à 7 jours avant (14 jours pour un atelier privé). Elles se trouvent dans `cgv.html` (articles 4, 5, 6, 7, 10 et 11) ; l'acompte est rappelé dans les pages Contact et Atelier.

Dans les pages, les informations à compléter apparaissent **surlignées en rose** (classe `.todo`). Une fois l'information saisie, retirez la balise `<span class="todo">`.

> L'histoire de la page À propos est le texte écrit par Laurie. Les autres textes sont des propositions rédigées pour le site : n'affichez que des engagements vérifiables.
> Les pages légales sont une base conforme aux exigences françaises courantes ; faites-les relire avant la mise en ligne.

## Personnaliser le design

Toutes les couleurs, polices et tailles sont des variables en tête de `assets/css/style.css` (section 1). Exemple : `--accent: #9a2c2f;` pour la couleur griotte.
