# Le Sourire obligatoire | Mandatory Smile | Обязательная улыбка

Jeu de plateforme 2D solo, horreur de mascottes, 15 niveaux en 5 chapitres, 2 fins.

Violette, sept ans, pleure son chien Biscuit. À l'Hôpital des jouets, une machine lui enlève son chagrin, mais emporte aussi ses souvenirs. Elle repart en souriant et oublie Gotchi, son jouet préféré, sur un banc. Vingt ans plus tard, Gotchi se réveille et part la retrouver. En chemin, elle recoud les jouets cassés et rassemble les cinq souvenirs de sa sœur.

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
| `js/niveaux.js` | Plans des 15 niveaux (3 par chapitre) |
| `js/moteur.js` | Physique, ennemis, épreuve finale (`PHY` = réglages du saut, de la course, etc.) |
| `js/dessin.js`, `js/scene.js`, `js/vignettes.js` | Personnages, décors, scènes |
| `js/son.js` | Musiques et bruitages |
| `js/jeu.js` | Menus, commandes tactiles, sauvegarde |
| `img/` | Dessins de Gotchi : une image par pose, `anim.png` pour la course, le saut et la joie |
| `music/` | Les 8 bandes-son |

Les parties commencées avec la version à 5 niveaux sont conservées : elles reprennent au début du chapitre atteint.

Test sur ordinateur : ouvrir `index.html` dans Chrome.

Polices : Oi et Andika, licence SIL Open Font License 1.1.
