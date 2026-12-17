---
heroTag: OTF · TTF · Type 1 · LWFN · dfont · Suitcase · TTC · WOFF2 · WOFF
heroTitle: |-
  *Convertir* des polices.
  En local sur Mac.
heroSub: |-
  DropGlyph convertit les polices localement — en WOFF2, OTF ou TTF, y compris polices variables, CSS de famille et subsetting des glyphes.
  Une fenêtre, déposer, terminé. Pas d’upload. Pas de compte.
audiences:
  - label: Web & agences
    title: Générer des webfonts
    body: Déposez OTF ou TTF, obtenez un paquet WOFF2 avec CSS — y compris polices variables et, en option, un seul CSS pour toutes les coupes, sans envoyer de polices sous licence. Par lots, prêt pour la prod.
  - label: Studios graphiques
    title: Sauver les archives
    body: Type 1 et formats Mac classiques deviennent de l’OTF ou TTF moderne — pour les workflows desktop et Creative Cloud actuels.
  - label: Impression & prépresse
    title: Sauver les polices client
    body: Suitcases, LWFN et dfont des livraisons en formats utilisables — hors ligne, sans cloud tiers.
whyHeading: Pourquoi DropGlyph.
features:
  - num: '01'
    title: Hors ligne & privé
    body: Pas besoin d’internet. Les polices ne quittent pas le Mac — DropGlyph ne les envoie jamais.
  - num: '02'
    title: Webfonts et OTF ↔ TTF
    body: Créez WOFF2 et WOFF avec CSS, en option un seul CSS pour toutes les coupes — plus des sorties desktop OTF ou TTF. Un drop et c’est fait.
  - num: '03'
    title: Polices variables
    body: Choisissez les coupes au drop — named instances, graisses CSS, positions d’axes personnalisées. Au besoin, appliquez la même sélection à toutes les polices variables en file.
  - num: '04'
    title: Subsetting — seulement les caractères dont vous avez besoin
    body: Enlevez les caractères inutiles — fichiers plus légers, webfonts plus rapides. Vous choisissez ce qui reste.
  - num: '05'
    title: Aperçu
    body: 'Vérifiez le résultat généré : votre texte, la taille et les coupes, la vue des glyphes, thèmes clair et sombre.'
  - num: '06'
    title: Sauvetage Type 1
    body: PFA/PFB et LWFN sont normalisés en interne, puis suivent le même pipeline de sortie.
  - num: '07'
    title: Formats Mac classiques
    body: dfont, suitcases, AppleDouble et TTC/OTC — faces plates, plus paquet web si webfonts est activé.
  - num: '08'
    title: Glyphes & spécimen
    body: Pangramme, cascade et fonctions OpenType. Vue des glyphes avec sélection — au besoin, ne générez que ceux choisis.
howEyebrow: Comment tu travailles
howTitle: Réglages et workflow.
howRows:
  - tag: Fenêtre principale
    title: Drop, aperçu et jobs dans une fenêtre
    body: >-
      Choisissez le format de sortie — webfonts, OTF ou TTF — et déposez les polices. L’aperçu couvre pangramme, simple
      ou cascade, ainsi que le corps et les fonctions OpenType. Les jobs listent les fichiers avec fsType, nombre de
      styles et accès Finder ; le premier affiche WOFF2, WOFF et CSS. Le dossier par défaut reste visible — en local,
      sans upload.
    visual: after-convert
  - tag: Aperçu
    title: Chaque glyphe avec son Unicode
    body: >-
      Ouvrez la vue depuis le nombre de glyphes : nom de famille, recherche par caractère ou code point, filtre de bloc
      et zoom. Chaque cellule montre le glyphe et l’Unicode — pour vérifier le jeu avant subsetting ou export, sans
      quitter l’aperçu.
    visual: glyph-preview
  - tag: Sortie
    title: Webfonts, bureau et rapport
    body: >-
      Générer les webfonts, WOFF (WOFF2 reste actif), CSS (@font-face), optionnellement un CSS pour toutes les coupes,
      et copier l’original. OTF ou TTF bureau selon le besoin. Dossier par défaut avec choix de chemin ; en option un
      rapport de job (report.txt) avec formats, hinting, cu2qu et fsType.
    visual: settings-output
  - tag: CSS
    title: font-family, display et URL
    body: >-
      Nom font-family personnalisé (sinon celui du fichier), font-display et préfixe d’URL optionnel — confirmés avec
      Appliquer ou Entrée. Aperçu live du bloc @font-face, avec unicode-range si le subsetting est actif. Disponible
      dès que webfonts et CSS sont générés.
    visual: settings-css
  - tag: Subsetting
    title: Seulement les caractères nécessaires
    body: >-
      Blocs Unicode de la police d’aperçu en listes, plages comme U+0000-007F, ou caractères à conserver. unicode-range
      dans le CSS en option. Listes/plages ou caractères — pas les deux. Vide = aucune restriction. Si la police
      interdit le subsetting, confirmation ; fsType inchangé.
    visual: settings-subsetting
  - tag: Variable
    title: Des instances seulement si tu veux
    body: >-
      Avec sélection des styles, le dépôt d’une police variable ouvre le choix d’instances. Sans, la VF reste variable
      — changement de format seulement, pas de coupes statiques. Construisez une famille d’instances nommées, ou
      laissez passer le fichier tel quel.
    visual: settings-variable
  - tag: Presets
    title: Jeux nommés
    body: >-
      Appliquez des jeux de bascules enregistrés ou créez-en : enregistrer, mettre à jour, renommer, supprimer. Le
      dernier état reste aussi — passez de webfont-only à OTF bureau et pipelines mixtes sans tout régler à la main.
    visual: settings-presets
  - tag: Choisir les coupes
    title: Instances nommées, graisses, axes
    body: >-
      Sélection des styles avec pangramme, corps et aperçu en direct. Instances nommées une à une ou Tous/Aucun ;
      graisses CSS et axes personnalisés en option. Le pied de page indique le nombre d’exports ; Annuler ou Convertir
      termine le dépôt.
    visual: variable-instance
  - tag: Pro
    title: Positions d’axes personnalisées
    body: >-
      Pour les cas particuliers : régler les axes librement, ajouter une coupe et gérer la liste. L’aperçu suit les
      curseurs. Les instances nommées suffisent le plus souvent — les axes perso sont le cran Pro au-dessus.
    visual: variable-custom-axes
---

## Pour tous ceux qui ont besoin de polices en formats utiles.

Au lieu d’envoyer des polices pour les convertir, DropGlyph reste local : choisissez les formats, déposez, terminé — webfonts avec CSS de famille, OTF/TTF desktop, polices variables et archives dans une seule fenêtre.
