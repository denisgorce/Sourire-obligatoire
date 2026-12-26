# Le Sourire obligatoire | Mandatory Smile | Обязательная улыбка

Jeu de plateforme 2D solo, horreur de mascottes, 5 chapitres, 2 fins. Une fête foraine abandonnée, un hôpital des jouets, des néons qui se rallument.
Android 7+ (smartphone et tablette), hors ligne. Français, anglais, russe.

![Gotchi court dans la fête foraine](docs/gotchi.gif)

**Gotchi : personnage créé et dessiné par Polina.**

## Obtenir l'APK

1. Déposer tout le contenu de ce dossier à la racine d'un dépôt GitHub, branche `main`.
2. Vérifier que `.github/workflows/build.yml` est bien présent (dossier parfois masqué).
3. Onglet **Actions** : la compilation démarre seule. L'APK est ensuite dans **Releases**.

## Où modifier quoi

Tout est dans `app/src/main/assets/www` :

| Fichier | Contenu |
| --- | --- |
| `js/textes.js` | Dialogues et menus FR / EN / RU |
| `js/niveaux.js` | Plans des 5 chapitres (en tuiles) |
| `js/moteur.js` | Physique, ennemis, épreuve finale (`PHY` = réglages du saut, de la course, etc.) |
| `js/dessin.js`, `js/scene.js`, `js/vignettes.js` | Personnages, décors, scènes |
| `js/son.js` | Musiques et bruitages |
| `js/jeu.js` | Menus, commandes tactiles, sauvegarde |
| `img/` | Dessins de Gotchi : une image par pose, `anim.png` pour la course, le saut et la joie |
| `music/` | Les 8 bandes-son |

Test sur ordinateur : ouvrir `index.html` dans Chrome.

Polices : Oi et Andika, licence SIL Open Font License 1.1.
