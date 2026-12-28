/* Textes FR / EN / RU. Préfixe des messages : T = aide, I = interphone, B = pensée de Gotchi. */
var TXT = {
  "fr": {
    "titre": "Le Sourire obligatoire",
    "slogan": "Ici, tout le monde sourit.",
    "slogan2": "Ici, on a le droit de pleurer.",
    "jouer": "Commencer",
    "continuer": "Continuer",
    "nouvelle": "Nouvelle partie",
    "chapitres": "Niveaux",
    "cassettes": "Souvenirs",
    "options": "Options",
    "retour": "Retour",
    "reprendre": "Reprendre",
    "quitter": "Menu principal",
    "recommencer": "Reprendre à la dernière veilleuse",
    "suite": "Continuer",
    "effacer": "Effacer la partie en cours ?",
    "oui": "Oui",
    "non": "Non",
    "pause": "Pause",
    "langue": "Langue",
    "volMus": "Musique",
    "volSon": "Effets",
    "piste": "Bande-son",
    "auto": "Selon le chapitre",
    "vibre": "Vibrations",
    "doux": "Mode doux (+2 points de vie)",
    "actif": "Oui",
    "inactif": "Non",
    "chapitre": "Chapitre",
    "ch": [
      "L'Atrium des Jouets",
      "La Galerie des Peintures",
      "Les Sous-Sols de Maintenance",
      "L'Aile des Archives",
      "Le Cœur de la Scène"
    ],
    "sauve": "Partie sauvegardée",
    "trouve": "Souvenir de Violette",
    "manque": "Pas encore trouvé",
    "vannes": "vannes",
    "b_saut": "Saut",
    "b_elan": "Élan",
    "b_lampe": "Lampe",
    "b_fil": "Fil",
    "b_act": "Tourner",
    "b_lire": "Agir",
    "tourner": "Tourne ton appareil pour une vue plus large.",
    "clavier": "Clavier : flèches, Espace saut, C élan, X lampe, V fil, E action, Maj marche",
    "bouge": "Ne bouge plus.",
    "choix": "La machine est arrêtée. À droite, la porte : rejoins Violette. Au milieu, le pupitre : rends-lui ses souvenirs.",
    "porte": "Passer la porte",
    "bande": "Passer les cassettes",
    "bandeNon": "Il manque des cassettes. Sans elles, Violette ne se souviendra pas.",
    "bandeSourire": "Avec son sourire peint, Gotchi a oublié comment faire.",
    "notes": {
      "a_bouger": "T|Glisse le pouce à gauche. Un peu : tu marches. À fond : tu cours, mais on t'entend.",
      "a_sauter": "T|Appuie sur Saut. En l'air, appuie encore : Gotchi rebondit sur un cœur, jusqu'à trois fois.",
      "a_soin": "T|Un jouet cassé ! Approche-toi et maintiens « Coudre ». Tu gagnes des boutons et de la vie.",
      "a_mur": "T|Contre un mur, appuie plusieurs fois sur Saut pour grimper.",
      "a_vanne": "T|Maintiens « Tourner » pour ouvrir la vanne. La grille d'à côté s'ouvrira.",
      "a_ressort": "T|Un trampoline : marche dessus, il te lance très haut.",
      "a_ballon": "T|Retombe sur un ballon : il éclate et te fait rebondir.",
      "a_roue": "T|Les nacelles tournent. Attends la bonne, puis saute dessus.",
      "a_pendule": "T|Laisse passer le marteau, puis avance.",
      "a_vapeur": "T|La vapeur souffle par à-coups. Passe quand elle s'arrête, ou traverse avec l'Élan.",
      "a_vent": "T|Entre dans le courant d'air : il te soulève.",
      "a_tapis": "T|Le tapis roulant t'emporte. Cours dans l'autre sens s'il va trop vite.",
      "a_presse": "T|La presse tremble, puis tombe. Passe juste après.",
      "a_train": "T|Monte dans un wagon. Saute par-dessus les obstacles sans tomber.",
      "n11_banc": "B|Vi ? Tu es où ? Je me suis endormie sur le banc…",
      "n11_manteaux": "B|Plein de petits manteaux. Les enfants sont partis sans les reprendre. Comme Vi est partie sans moi.",
      "n11_culbuto": "B|Un grelot ! C'est un culbuto fêlé. Il ne voit rien, mais il entend tout. Marchons doucement.",
      "n11_hp": "I|Bienvenue à l'Hôpital des jouets. Ici, tout le monde sourit.",
      "n12_debut": "B|Le vestiaire. Le manteau de Vi était violet. S'il est encore là, c'est un début.",
      "n12_dentier": "B|Des dentiers à ressort ! Ils mordent. Je saute par-dessus.",
      "n12_manteau": "B|Le voilà, le manteau de Vi ! Et là-haut, une cassette avec son nom.",
      "n12_fin": "B|La porte d'entrée est fermée à clé. De la grande roue, je verrai peut-être une autre sortie.",
      "n13_debut": "B|La grande roue ! De là-haut, je verrai toute la ville.",
      "n13_ville": "B|La ville ! Toutes ces lumières… Vi est quelque part là-bas. J'arrive, Vi.",
      "n21_debut": "B|Des dessins d'enfants. Il y a du soleil partout, même sur ceux qui ont l'air tristes.",
      "n21_pluie": "B|Sous la peinture, il pleut ! Quelqu'un a caché les vrais dessins.",
      "n21_ombre": "B|Un lustre. Il tombe sur ce qui est éclairé. Je passe quand c'est sombre.",
      "n21_hp": "I|Rappel aux peintres. D'abord la pluie, ensuite le nuage, enfin le soleil.",
      "n21_ordre": "B|Pour Vi, c'était l'inverse. D'abord le soleil, puis le nuage, puis la pluie.",
      "n22_debut": "B|Ces miroirs ont un sourire peint dessus. Même quand on pleure, on se voit sourire.",
      "n22_fin": "B|L'atelier de Maître Pampille est juste après. J'ai des questions à lui poser.",
      "n23_debut": "B|Ça sent la peinture. Il doit être tout en haut.",
      "n23_fin": "B|Une bougie allumée. Il est là.",
      "n31_debut": "B|Aïe ! La capsule est tombée au fond d'un puits. Il faut remonter.",
      "n31_chagrin": "B|Ce liquide noir, c'est le Chagrin. C'est ce que la machine a pris aux enfants.",
      "n31_noir": "B|Plus de lumière. Ça va. J'ai mon écran, et ma chanson pour Vi.",
      "n31_fin": "B|Enfin en haut. Les tuyaux continuent par là.",
      "n32_debut": "B|Les machines tournent. Pourtant, l'Hôpital est fermé. Qui les a rallumées ?",
      "n32_fin": "B|Tous les tuyaux vont au même endroit : la salle des cuves.",
      "n33_debut": "B|Une cuve par enfant. Vi, laquelle est la tienne ?",
      "n33_fin": "B|Sauvée ! Cette cuve est la plus vieille. H.V. : Hortense Valmorin ?",
      "n41_debut": "B|Un dossier par enfant. Dans celui de Vi, il y aura son adresse.",
      "n41_fin": "B|Le train fantôme traverse toute la fête. C'est le plus court chemin vers la scène.",
      "n42_debut": "B|Un train fantôme. Même pas peur. Enfin… un peu.",
      "n42_fin": "B|La scène est tout près. Il reste une grille à ouvrir.",
      "n43_debut": "B|C'est trop calme. Dix-sept heures : c'est l'heure de la Parade.",
      "n43_vanne": "B|Cette vanne ouvre la grille, mais elle va réveiller la Parade. Je me prépare à courir.",
      "n43_fin": "B|La grille est tombée. Ils ne passeront plus.",
      "n51_debut": "B|Les coulisses. J'entends la machine respirer.",
      "n51_fin": "B|Il faut passer au-dessus d'elle, par les cintres.",
      "n52_debut": "B|C'est haut. Ne regarde pas en bas, Gotchi.",
      "n52_fin": "B|Elle est juste en dessous. Elle sourit. Elle ne fait que ça.",
      "n53_debut": "B|Dernière ligne droite. Tiens bon, Vi.",
      "n53_loge": "B|Un miroir. C'est moi, sans sourire peint. Ça me va très bien.",
      "n53_logeS": "B|Un miroir. Je souris. Je ne sais plus très bien pourquoi."
    },
    "pouvoir": "Pouvoir obtenu",
    "pouvoirsT": "Pouvoirs",
    "ailes": "Cœurs",
    "pouvoirs": {
      "mur": [
        "Griffes",
        "Contre un mur, tape Saut plusieurs fois : Gotchi s'agrippe et grimpe, même sur un seul mur. Pousse à l'opposé pour bondir en face. Elle se hisse seule en haut."
      ],
      "lampe": [
        "Lampe à vernis",
        "Révèle les plateformes peintes pendant six secondes et fige les Fêlés proches."
      ],
      "elan": [
        "Élan",
        "Un trait horizontal, même en l'air : traverse les trous larges et la vapeur sans brûlure."
      ],
      "fil": [
        "Fil à coudre",
        "Lance l'aiguille dans l'anneau doré qui brille : le fil tire Gotchi jusqu'à lui."
      ]
    },
    "chasse": "La Parade ! Cours vers la droite !",
    "bossDit": [
      "Bonsoir, les enfants.",
      "Souriez.",
      "Plus grand."
    ],
    "cass": [
      {
        "d": "3 février 1987",
        "l": [
          "VIOLETTE : Mon chien s'appelait Biscuit. Il dormait sur mes pieds.",
          "MME VALMORIN : Et maintenant, tu es triste ?",
          "VIOLETTE : Oui. Il me manque."
        ]
      },
      {
        "d": "10 février 1987",
        "l": [
          "VIOLETTE : J'ai dessiné le jour où Biscuit est mort. Il pleuvait.",
          "MME VALMORIN : On va peindre un soleil à la place.",
          "VIOLETTE : Mais il pleuvait…"
        ]
      },
      {
        "d": "3 mars 1987",
        "l": [
          "MME VALMORIN : Alors, tu penses encore à Biscuit ?",
          "VIOLETTE : C'est qui, Biscuit ? C'était un chat ?",
          "MME VALMORIN : Tu vois. Ça va déjà mieux."
        ]
      },
      {
        "d": "14 avril 1987",
        "l": [
          "VIOLETTE : C'est qui, sur la photo, madame ?",
          "MME VALMORIN : Ma petite sœur. J'ai été la première à essayer la machine. Je n'ai plus mal.",
          "VIOLETTE : Elle s'appelait comment ?",
          "MME VALMORIN : … Je ne sais plus."
        ]
      },
      {
        "d": "14 mai 1987",
        "l": [
          "MME VALMORIN : C'est fini, Violette. Tu peux rentrer chez toi.",
          "VIOLETTE : Il est à qui, le jouet sur le banc ?",
          "MME VALMORIN : À personne, ma chérie."
        ]
      }
    ],
    "intro": [
      "1987. Au bout d'une fête foraine, Madame Valmorin tient l'Hôpital des jouets. On y répare les peluches. Et on promet qu'aucun enfant n'en sortira triste.",
      "Violette a sept ans. Son chien Biscuit vient de mourir. Elle pleure et serre contre elle son jouet préféré, Gotchi. Elle l'appelle « ma petite sœur ».",
      "À l'Hôpital, une machine enlève le chagrin des enfants. Violette ne pleure plus. Mais elle ne se souvient plus de Biscuit.",
      "Elle ne se souvient plus de Gotchi non plus. Elle rentre chez elle en souriant, et l'oublie sur un banc.",
      "Vingt ans plus tard, la fête est abandonnée. Cette nuit, les lumières se rallument toutes seules. Gotchi se réveille. Elle veut retrouver sa sœur."
    ],
    "dial": [
      [
        "P|Gotchi ! Tu es réveillée ! C'est moi, Pelote. C'est moi qui t'ai appris à coudre.",
        "G|Pelote ! Tu sais où est ma sœur ?",
        "P|Oublie-la, ma puce. Elle t'a oubliée, elle.",
        "G|Non. Je vais la retrouver.",
        "P|Alors rapporte-moi des boutons dorés. En échange, je te donnerai de quoi te protéger."
      ],
      [
        "G|Pelote, la machine ne soignait pas les enfants. Elle leur prenait leurs souvenirs.",
        "P|Elle leur évitait d'avoir mal. C'est ça, l'important.",
        "G|Vi a oublié son chien. Elle m'a oubliée, moi.",
        "P|Et elle sourit. Ne descends pas aux sous-sols, ma puce. Laisse tout ça tranquille.",
        "G|J'y vais quand même."
      ],
      [
        "P|Regarde-toi, tu es toute fêlée. Tu as mal ?",
        "G|Oui. Ma sœur me manque.",
        "P|Je peux arranger ça. Je te peins un sourire, comme le mien. Tu seras plus solide, et tu n'auras plus mal.",
        "P|Mais tu oublieras un peu, toi aussi."
      ],
      [
        "G|C'est toi qui as rallumé la machine. Et tu la répares avec mes boutons.",
        "P|Oui. Quand elle marchera, plus personne n'aura mal. Ni les enfants, ni toi, ni moi.",
        "P|Tu vois mes épingles ? Chaque fois que j'ai de la peine, j'en plante une, et je ne dis rien.",
        "G|Laisse-moi les enlever.",
        "P|Trop tard, ma puce. Le Grand Sourire se réveille."
      ]
    ],
    "sourireOui": "Accepter (+2 points de vie, mais Gotchi oubliera)",
    "sourireNon": "Refuser et garder son vrai visage",
    "sourireA": "P|Voilà. Tu vois ? Tout va bien.",
    "sourireR": "P|Tu préfères avoir mal ? Drôle de petite. Tu ressembles à Madame, avant.",
    "or": "boutons dorés",
    "achete": "Acheté",
    "boutique": [
      [
        "quiet",
        "Semelles de feutre",
        "Ton bruit porte 40 % moins loin.",
        50
      ],
      [
        "hp",
        "Coque renforcée",
        "Un point de vie de plus.",
        70
      ],
      [
        "hp2",
        "Double couture",
        "Encore un point de vie de plus.",
        110
      ],
      [
        "souffle",
        "Pile neuve",
        "Tu cours moitié plus longtemps.",
        50
      ],
      [
        "indice",
        "Plan de Pelote",
        "Montre le souvenir caché du chapitre suivant.",
        20
      ]
    ],
    "descendre": "Fermer la capsule",
    "finA": [
      "Gotchi passe la porte. Dehors, il neige. Elle marche toute la nuit, jusqu'au 12, rue des Tilleuls.",
      "Violette ouvre la fenêtre. Elle est grande, maintenant. « Oh, un vieux jouet ! Il est mignon. »",
      "Elle sourit gentiment. Elle ne reconnaît pas sa petite sœur.",
      "Elle pose Gotchi sur une étagère. Gotchi bipe tout doucement. Elle a retrouvé Vi. Mais Vi ne l'a pas retrouvée."
    ],
    "finB": [
      "Gotchi branche les cinq cassettes. Dans toute la fête, on entend la voix d'une petite fille qui parle de son chien.",
      "Le Grand Sourire écoute. Il tremble. Il se fend en deux.",
      "Le Chagrin devient clair comme de l'eau. Il pleut sur la fête, et chaque souvenir rentre chez lui.",
      "« Qu'est-ce que tu as fait ? » demande Pelote. « Je leur ai rendu ce qui était à eux. »",
      "Gotchi retire les épingles de Pelote, une par une. « Aïe », dit Pelote. Et pour la première fois, elle pleure. « Merci, ma puce. »",
      "En ville, Violette s'arrête sous la pluie. Elle revoit un petit chien qui dormait sur ses pieds. « Biscuit… »",
      "Elle pleure, et elle sourit pour de vrai. À ses pieds, quelque chose bipe. « Gotchi ! Ma petite sœur ! »"
    ],
    "finAt": "Fin : Un joli jouet",
    "finBt": "Vraie fin : Ma petite sœur",
    "finAide": "Violette n'a pas reconnu Gotchi, car il lui manque ses souvenirs. Pour la vraie fin : trouve les 5 cassettes, refuse le sourire de Pelote, puis utilise le pupitre. Tous les niveaux sont ouverts dans le menu.",
    "finMerci": "Merci d'avoir joué. Tous les niveaux restent ouverts dans le menu.",
    "heros": "Gotchi",
    "bonusT": "Bonus",
    "bonus": {
      "bouclier": [
        "Papier bulle",
        "absorbe le prochain coup."
      ],
      "ailes": [
        "Cœurs à volonté",
        "bonds illimités pendant 10 s."
      ],
      "aimant": [
        "Aimant à boutons",
        "attire les boutons proches."
      ],
      "ouate": [
        "Chaussons de ouate",
        "plus aucun bruit pendant 12 s."
      ],
      "temps": [
        "Montre en retard",
        "ennemis au ralenti pendant 8 s."
      ]
    },
    "babil": {
      "vanne": [
        "Et une vanne ! Désolée pour le bruit.",
        "Là. Ça va mieux comme ça ?",
        "Un tour, encore un tour. Comme une bobine."
      ],
      "reprise": [
        "Aïe. Rien de cassé. Presque.",
        "Un point, un nœud, et je repars.",
        "Ça va ! Ne vous inquiétez pas pour moi."
      ]
    },
    "lieu": "Hôpital des jouets",
    "pelote": "Pelote",
    "neons": [
      "Souriez !",
      "Zéro larme",
      "Plus grand !"
    ],
    "credits": "Crédits",
    "crePar": "Personnage créé et dessiné par Polina",
    "creTitre": "Gotchi, un personnage de Polina",
    "creMus": "Musiques",
    "crePol": "Polices : Oi et Andika (licence libre OFL)",
    "niveau": "Niveau",
    "but": "But",
    "histoire": "L'histoire jusqu'ici",
    "bilan": "Niveau terminé",
    "soignes": "Jouets soignés",
    "souvenir": "Souvenir de Violette",
    "suivant": "Ensuite",
    "b_coudre": "Coudre",
    "hp": "Haut-parleur",
    "oui2": "Trouvé",
    "niv": [
      "Le Banc",
      "Le Vestiaire",
      "La Grande Roue",
      "Les Tableaux",
      "Le Palais des Glaces",
      "L'Atelier",
      "Le Puits",
      "La Chaîne",
      "Les Cuves",
      "Les Dossiers",
      "Le Train fantôme",
      "La Parade",
      "Les Coulisses",
      "Les Cintres",
      "Le Grand Sourire"
    ],
    "buts": [
      "Découvre où est passée Violette.",
      "Cherche le manteau violet de ta sœur.",
      "Monte en haut de la roue pour voir la ville.",
      "Comprends pourquoi les enfants oubliaient.",
      "Traverse les miroirs pour rejoindre le peintre.",
      "Monte parler à Maître Pampille.",
      "Remonte du fond du puits.",
      "Suis les tuyaux jusqu'aux cuves.",
      "Trouve la cuve de Violette.",
      "Trouve l'adresse de Violette.",
      "Prends le train fantôme vers la scène.",
      "Ouvre la grille, puis cours.",
      "Passe par les coulisses.",
      "Monte au-dessus de la machine.",
      "Arrête le Grand Sourire."
    ],
    "soins": {
      "p_ours": [
        "Ourson",
        "Merci ! Violette, la petite au manteau violet ? Elle est rentrée chez elle. Il y a vingt ans.",
        "Vingt ans ! Alors elle est grande. Pourquoi elle n'est jamais revenue me chercher ?"
      ],
      "p_lapin": [
        "Lapin",
        "Ici, une machine enlevait le chagrin des enfants. Ils repartaient en souriant. Mais ils oubliaient des choses.",
        "Alors Vi ne m'a pas laissée exprès ?"
      ],
      "p_souris": [
        "Souris",
        "On enregistrait chaque enfant sur cassette. Garde bien celles de ta sœur : ce sont ses souvenirs."
      ],
      "p_chat": [
        "Chat",
        "Les enfants oubliaient même leur manteau. Et pourtant, il neigeait."
      ],
      "p_clown": [
        "Clown",
        "De là-haut, on voit toute la ville. Avant, les enfants criaient de joie."
      ],
      "p_pingouin": [
        "Pingouin",
        "Les grilles de la fête sont fermées. La seule sortie est derrière la grande scène.",
        "Alors j'irai jusqu'à la scène."
      ],
      "p_poupee": [
        "Poupée",
        "Quand un dessin était triste, Maître Pampille peignait un soleil dessus. C'était la règle."
      ],
      "p_clown2": [
        "Clown",
        "Ici, on montrait aux enfants leur beau sourire dans le miroir. Et hop, dehors."
      ],
      "p_renard": [
        "Renard",
        "Ta sœur est passée ici. Elle souriait. Elle ne savait plus pourquoi elle était venue.",
        "Pauvre Vi…"
      ],
      "p_pinceau": [
        "Pinceau",
        "Maître Pampille n'est pas méchant. Il croyait aider les enfants."
      ],
      "p_hibou": [
        "Hibou",
        "Un enfant triste, ça arrive. Un enfant qui oublie ceux qu'il aime, non."
      ],
      "p_robot": [
        "Robot",
        "Information : la machine prend le chagrin. Les souvenirs sont collés dedans. Elle prend les deux.",
        "C'est pour ça que Vi a oublié Biscuit. Et moi."
      ],
      "p_taupe": [
        "Taupe",
        "Rien n'est perdu, tu sais. Tout est gardé dans les cuves.",
        "Alors je peux lui rendre ses souvenirs !"
      ],
      "p_train": [
        "Petit train",
        "Qui a rallumé les machines ? C'est Pelote. Elle veut que la grande machine remarche.",
        "Pelote ? Mais pourquoi ?"
      ],
      "p_canard": [
        "Canard",
        "Tes boutons dorés, Pelote les coud sur la machine. Plus tu lui en donnes, plus la machine va vite."
      ],
      "p_pompier": [
        "Pompier",
        "La cuve 7, c'est celle de Violette. Elle est fendue. Tout est parti dans les tuyaux, vers la scène.",
        "Alors ses souvenirs sont dans la grande machine."
      ],
      "p_secretaire": [
        "Hibou",
        "Violette… Voilà son dossier. Elle habite toujours au 12, rue des Tilleuls.",
        "12, rue des Tilleuls. Je m'en souviendrai pour nous deux."
      ],
      "p_souris2": [
        "Souris",
        "Madame Valmorin a été la première à essayer la machine. Elle venait de perdre sa petite sœur."
      ],
      "p_fantome": [
        "Fantôme",
        "Avec moi, les enfants avaient peur, puis ils riaient. On a besoin des deux."
      ],
      "p_chauve": [
        "Petite souris",
        "Madame Valmorin n'était pas méchante. Elle ne sentait plus rien. Alors elle ne voyait pas le mal qu'elle faisait."
      ],
      "p_cheval": [
        "Petit cheval",
        "Mes frères sont collés ensemble : c'est la Parade. Au bruit de la vanne, ils vont foncer. Cours, et ne t'arrête pas !"
      ],
      "p_ballerine": [
        "Ballerine",
        "La machine s'appelle le Grand Sourire. Quand elle ouvre les yeux, ne bouge plus."
      ],
      "p_magicien": [
        "Magicien",
        "Pour l'arrêter, ferme ses trois vannes. Elles ne se débloquent que quand elle a fini d'attaquer."
      ],
      "p_ours2": [
        "Ourson",
        "Toute la fête parle de toi. On n'avait jamais vu quelqu'un nous soigner sans nous faire oublier."
      ],
      "p_etoile": [
        "Étoile",
        "Quand la machine sera arrêtée, branche les cassettes sur le pupitre. Les souvenirs rentreront chez eux."
      ],
      "p_tous": [
        "Lapin",
        "Tu nous as tous recousus. Maintenant, c'est nous qui sommes derrière toi."
      ]
    },
    "cassR": [
      "Biscuit… Il dormait sur ses pieds. Vi l'aimait tellement.",
      "Elle voulait se souvenir de ce jour-là, même s'il était triste.",
      "Un chat ? Non, Vi, c'était un chien. Elle commençait à oublier…",
      "Madame Valmorin aussi avait une petite sœur. Et elle a oublié son nom.",
      "Le jouet sur le banc, c'était moi. Vi ne m'a pas abandonnée. On m'a effacée de sa tête."
    ],
    "fins": [
      [
        "Au pied de la roue, Dame Culbute bloque le passage. Elle est immense, et fendue de haut en bas.",
        "« Pourquoi tu me suis ? » demande Gotchi. « J'entends quelqu'un pleurer. Je viens le consoler. C'est mon travail. »",
        "« C'est toi qui pleures, Dame Culbute. » Gotchi sort son aiguille et recoud la fente, point par point.",
        "« Merci, petite. Si tu veux savoir pourquoi les enfants oublient, va voir le peintre, dans la galerie. »"
      ],
      [
        "En haut de l'atelier, Maître Pampille peint dans le vide. « Encore un soleil… Il faut encore un soleil… »",
        "« Pourquoi vous cachez la pluie ? » demande Gotchi. « Madame disait qu'un enfant triste, c'est une erreur. Alors je corrigeais. »",
        "« Vi n'était pas une erreur. Elle avait perdu son chien, c'est tout. » Gotchi recoud ses fils et rallume ses bougies.",
        "« Moi, je cachais les dessins. Mais la machine, elle, prenait les souvenirs. Ils sont en bas, dans les cuves. »"
      ],
      [
        "Gotchi reprend son souffle devant la plus vieille cuve. Un nom est gravé dessus : Hortense Valmorin.",
        "Madame Valmorin s'est enlevé son propre chagrin, avant celui de tous les autres.",
        "De la cuve 7 part un long tuyau. Il va jusqu'à la grande scène, dans la machine qu'on appelle le Grand Sourire.",
        "« C'est là que sont tes souvenirs, Vi. Je vais te les rapporter. »"
      ],
      [
        "La Parade s'écrase contre la grille. Cinq chevaux de manège, collés les uns aux autres par le Chagrin.",
        "« On raccompagnait les enfants à la sortie. Ils souriaient tous. Et ils oubliaient tous quelqu'un. »",
        "Gotchi coupe les fils et recoud les blessures. Un par un, les chevaux se séparent.",
        "« Merci. La scène est juste derrière. Fais attention à Pelote. Elle ne veut pas que tu y arrives. »"
      ]
    ],
    "resume": [
      "Violette avait sept ans et pleurait son chien Biscuit. À l'Hôpital des jouets, une machine lui a enlevé son chagrin. Elle est repartie en souriant, et a oublié Gotchi sur un banc.",
      "Vingt ans ont passé. Violette vit en ville, de l'autre côté des grilles. La seule sortie est derrière la grande scène.",
      "La machine n'enlevait pas que le chagrin : elle prenait aussi les souvenirs. C'est pour ça que Violette a oublié Biscuit, puis Gotchi.",
      "Les souvenirs de Violette sont dans la grande machine, le Grand Sourire. C'est Pelote qui l'a rallumée cette nuit.",
      "Violette habite au 12, rue des Tilleuls. Il reste à arrêter le Grand Sourire, puis à lui rendre ses souvenirs."
    ],
    "mareeT": "Les cuves débordent ! Monte, vite !",
    "bossLibre": "Les vannes sont débloquées : ferme-en une !",
    "bossBut": "Évite les attaques. Quand la machine se fatigue, ferme une vanne."
  },
  "en": {
    "titre": "Mandatory Smile",
    "slogan": "Everyone smiles here.",
    "slogan2": "You are allowed to cry here.",
    "jouer": "Start",
    "continuer": "Continue",
    "nouvelle": "New game",
    "chapitres": "Levels",
    "cassettes": "Memories",
    "options": "Options",
    "retour": "Back",
    "reprendre": "Resume",
    "quitter": "Main menu",
    "recommencer": "Back to the last night light",
    "suite": "Continue",
    "effacer": "Erase the current game?",
    "oui": "Yes",
    "non": "No",
    "pause": "Paused",
    "langue": "Language",
    "volMus": "Music",
    "volSon": "Effects",
    "piste": "Soundtrack",
    "auto": "Follows the chapter",
    "vibre": "Vibration",
    "doux": "Gentle mode (+2 health)",
    "actif": "On",
    "inactif": "Off",
    "chapitre": "Chapter",
    "ch": [
      "The Toy Atrium",
      "The Painting Gallery",
      "The Maintenance Basements",
      "The Archive Wing",
      "The Heart of the Stage"
    ],
    "sauve": "Game saved",
    "trouve": "Violet's memory",
    "manque": "Not found yet",
    "vannes": "valves",
    "b_saut": "Jump",
    "b_elan": "Dash",
    "b_lampe": "Lamp",
    "b_fil": "Thread",
    "b_act": "Turn",
    "b_lire": "Use",
    "tourner": "Turn your device for a wider view.",
    "clavier": "Keyboard: arrows, Space jump, C dash, X lamp, V string, E action, Shift walk",
    "bouge": "Don't move.",
    "choix": "The machine has stopped. On the right, the door: go to Violet. In the middle, the desk: give her memories back.",
    "porte": "Take the door",
    "bande": "Play the tapes",
    "bandeNon": "Some tapes are missing. Without them, Violet won't remember.",
    "bandeSourire": "With her painted smile, Gotchi has forgotten how to do it.",
    "notes": {
      "a_bouger": "T|Slide your thumb on the left. A little: you walk. All the way: you run, but you can be heard.",
      "a_sauter": "T|Press Jump. In the air, press again: Gotchi bounces on a heart, up to three times.",
      "a_soin": "T|A broken toy! Go close and hold \"Sew\". You earn buttons and health.",
      "a_mur": "T|Against a wall, press Jump several times to climb.",
      "a_vanne": "T|Hold \"Turn\" to open the valve. The gate next to it will open.",
      "a_ressort": "T|A trampoline: walk on it and it throws you very high.",
      "a_ballon": "T|Land on a balloon: it pops and bounces you up.",
      "a_roue": "T|The cabins go round. Wait for the right one, then jump on.",
      "a_pendule": "T|Let the hammer swing past, then go.",
      "a_vapeur": "T|The steam comes in bursts. Go when it stops, or dash through it.",
      "a_vent": "T|Step into the air stream: it lifts you up.",
      "a_tapis": "T|The conveyor belt carries you along. Run the other way if it goes too fast.",
      "a_presse": "T|The press shakes, then drops. Go right after it.",
      "a_train": "T|Get into a wagon. Jump over the obstacles without falling.",
      "n11_banc": "B|Vi? Where are you? I fell asleep on the bench…",
      "n11_manteaux": "B|So many small coats. The children left without them. Like Vi left without me.",
      "n11_culbuto": "B|A bell! It's a cracked roly-poly. It sees nothing, but it hears everything. Let's walk softly.",
      "n11_hp": "I|Welcome to the Toy Hospital. Everyone smiles here.",
      "n12_debut": "B|The cloakroom. Vi's coat was violet. If it's still here, that's a start.",
      "n12_dentier": "B|Wind-up teeth! They bite. I'll jump over them.",
      "n12_manteau": "B|There it is, Vi's coat! And up there, a tape with her name on it.",
      "n12_fin": "B|The front door is locked. From the big wheel, I may see another way out.",
      "n13_debut": "B|The big wheel! From the top I'll see the whole city.",
      "n13_ville": "B|The city! All those lights… Vi is somewhere out there. I'm coming, Vi.",
      "n21_debut": "B|Children's drawings. The sun shines on all of them, even the sad ones.",
      "n21_pluie": "B|Under the paint, it's raining! Someone hid the real drawings.",
      "n21_ombre": "B|A chandelier. It drops on anything in the light. I'll go when it's dark.",
      "n21_hp": "I|Reminder to painters. First the rain, then the cloud, then the sun.",
      "n21_ordre": "B|For Vi, it was the other way round. First the sun, then the cloud, then the rain.",
      "n22_debut": "B|These mirrors have a smile painted on them. Even when you cry, you see yourself smile.",
      "n22_fin": "B|Master Prism's studio is right after this. I have questions for him.",
      "n23_debut": "B|It smells of paint. He must be at the very top.",
      "n23_fin": "B|A lit candle. He's here.",
      "n31_debut": "B|Ouch! The capsule fell to the bottom of a shaft. I have to climb out.",
      "n31_chagrin": "B|This black liquid is the Sorrow. It's what the machine took from the children.",
      "n31_noir": "B|No more light. It's all right. I have my screen, and my song for Vi.",
      "n31_fin": "B|The top at last. The pipes go that way.",
      "n32_debut": "B|The machines are running. But the Hospital is closed. Who switched them on?",
      "n32_fin": "B|All the pipes lead to the same place: the tank room.",
      "n33_debut": "B|One tank per child. Vi, which one is yours?",
      "n33_fin": "B|Safe! This tank is the oldest one. H.V.: Hortense Valmorin?",
      "n41_debut": "B|One file per child. Vi's file will have her address.",
      "n41_fin": "B|The ghost train crosses the whole fair. It's the shortest way to the stage.",
      "n42_debut": "B|A ghost train. I'm not scared. Well… a little.",
      "n42_fin": "B|The stage is very close. One last gate to open.",
      "n43_debut": "B|It's too quiet. Five o'clock: time for the Parade.",
      "n43_vanne": "B|This valve opens the gate, but it will wake the Parade. I'd better get ready to run.",
      "n43_fin": "B|The gate is down. They can't get through.",
      "n51_debut": "B|Backstage. I can hear the machine breathing.",
      "n51_fin": "B|I have to go over it, through the rigging.",
      "n52_debut": "B|It's high. Don't look down, Gotchi.",
      "n52_fin": "B|It's right below me. It's smiling. That's all it ever does.",
      "n53_debut": "B|Almost there. Hold on, Vi.",
      "n53_loge": "B|A mirror. That's me, with no painted smile. It suits me just fine.",
      "n53_logeS": "B|A mirror. I'm smiling. I'm not quite sure why any more."
    },
    "pouvoir": "Power gained",
    "pouvoirsT": "Powers",
    "ailes": "Hearts",
    "pouvoirs": {
      "mur": [
        "Claws",
        "Against a wall, tap Jump several times: Gotchi grips and climbs, even with a single wall. Push away to leap across. She pulls herself up at the top."
      ],
      "lampe": [
        "Varnish lamp",
        "Reveals painted platforms for six seconds and freezes nearby Cracked."
      ],
      "elan": [
        "Dash",
        "A straight burst, even in the air: cross wide gaps, and steam without a burn."
      ],
      "fil": [
        "Sewing thread",
        "Throws the needle through the glowing golden ring: the thread pulls Gotchi to it."
      ]
    },
    "chasse": "The Parade! Run to the right!",
    "bossDit": [
      "Good evening, children.",
      "Smile.",
      "Wider."
    ],
    "cass": [
      {
        "d": "3 February 1987",
        "l": [
          "VIOLET: My dog was called Biscuit. He slept on my feet.",
          "MRS VALMORIN: And now you are sad?",
          "VIOLET: Yes. I miss him."
        ]
      },
      {
        "d": "10 February 1987",
        "l": [
          "VIOLET: I drew the day Biscuit died. It was raining.",
          "MRS VALMORIN: We'll paint a sun instead.",
          "VIOLET: But it was raining…"
        ]
      },
      {
        "d": "3 March 1987",
        "l": [
          "MRS VALMORIN: So, do you still think about Biscuit?",
          "VIOLET: Who's Biscuit? Was he a cat?",
          "MRS VALMORIN: You see. You're better already."
        ]
      },
      {
        "d": "14 April 1987",
        "l": [
          "VIOLET: Who is that in the photo, ma'am?",
          "MRS VALMORIN: My little sister. I was the first to try the machine. It doesn't hurt any more.",
          "VIOLET: What was her name?",
          "MRS VALMORIN: … I don't know any more."
        ]
      },
      {
        "d": "14 May 1987",
        "l": [
          "MRS VALMORIN: All done, Violet. You can go home.",
          "VIOLET: Whose toy is that, on the bench?",
          "MRS VALMORIN: Nobody's, my dear."
        ]
      }
    ],
    "intro": [
      "1987. At the end of a funfair, Mrs Valmorin runs the Toy Hospital. Plush toys are mended there. And no child, she promises, will leave it sad.",
      "Violet is seven. Her dog Biscuit has just died. She cries, holding her favourite toy, Gotchi. She calls her \"my little sister\".",
      "At the Hospital, a machine takes away children's sorrow. Violet stops crying. But she no longer remembers Biscuit.",
      "She no longer remembers Gotchi either. She goes home smiling, and leaves her behind on a bench.",
      "Twenty years later, the funfair is abandoned. Tonight, the lights come back on by themselves. Gotchi wakes up. She wants to find her sister."
    ],
    "dial": [
      [
        "P|Gotchi! You're awake! It's me, Pincushion. I'm the one who taught you to sew.",
        "G|Pincushion! Do you know where my sister is?",
        "P|Forget her, my dear. She forgot you.",
        "G|No. I'm going to find her.",
        "P|Then bring me golden buttons. In return, I'll give you things to protect you."
      ],
      [
        "G|Pincushion, the machine didn't heal the children. It took their memories.",
        "P|It stopped them hurting. That's what matters.",
        "G|Vi forgot her dog. She forgot me.",
        "P|And she smiles. Don't go down to the basements, my dear. Leave all that alone.",
        "G|I'm going anyway."
      ],
      [
        "P|Look at you, you're covered in cracks. Does it hurt?",
        "G|Yes. I miss my sister.",
        "P|I can fix that. I'll paint you a smile, like mine. You'll be tougher, and it won't hurt any more.",
        "P|But you'll forget a little, too."
      ],
      [
        "G|You switched the machine back on. And you're repairing it with my buttons.",
        "P|Yes. When it works, nobody will hurt any more. Not the children, not you, not me.",
        "P|See my pins? Each time I'm sad, I stick one in, and I say nothing.",
        "G|Let me take them out.",
        "P|Too late, my dear. The Great Smile is waking up."
      ]
    ],
    "sourireOui": "Accept (+2 health, but Gotchi will forget)",
    "sourireNon": "Refuse and keep her real face",
    "sourireA": "P|There. You see? Everything is fine.",
    "sourireR": "P|You'd rather hurt? Funny little thing. You're like Madam, before.",
    "or": "golden buttons",
    "achete": "Bought",
    "boutique": [
      [
        "quiet",
        "Felt soles",
        "Your noise carries 40% less far.",
        50
      ],
      [
        "hp",
        "Tougher shell",
        "One more health point.",
        70
      ],
      [
        "hp2",
        "Double stitching",
        "One more health point.",
        110
      ],
      [
        "souffle",
        "Fresh battery",
        "You can run half as long again.",
        50
      ],
      [
        "indice",
        "Pincushion's map",
        "Shows the next chapter's tape.",
        20
      ]
    ],
    "descendre": "Close the capsule",
    "finA": [
      "Gotchi walks through the door. Outside, it is snowing. She walks all night, to 12 Linden Street.",
      "Violet opens the window. She's grown up now. \"Oh, an old toy! It's cute.\"",
      "She smiles kindly. She doesn't recognise her little sister.",
      "She puts Gotchi on a shelf. Gotchi beeps very softly. She has found Vi. But Vi hasn't found her."
    ],
    "finB": [
      "Gotchi plugs in the five tapes. All over the fair, a little girl's voice talks about her dog.",
      "The Great Smile listens. It shakes. It splits in two.",
      "The Sorrow turns as clear as water. It rains on the fair, and every memory goes home.",
      "\"What have you done?\" asks Pincushion. \"I gave them back what was theirs.\"",
      "Gotchi pulls out Pincushion's pins, one by one. \"Ow,\" says Pincushion. And for the first time, she cries. \"Thank you, my dear.\"",
      "In the city, Violet stops in the rain. She sees a little dog asleep on her feet. \"Biscuit…\"",
      "She cries, and she smiles for real. At her feet, something beeps. \"Gotchi! My little sister!\""
    ],
    "finAt": "Ending: A Cute Toy",
    "finBt": "True ending: My Little Sister",
    "finAide": "Violet didn't recognise Gotchi, because her memories are missing. For the true ending: find the 5 tapes, refuse Pincushion's smile, then use the desk. All levels are open in the menu.",
    "finMerci": "Thank you for playing. All levels stay open in the menu.",
    "heros": "Gotchi",
    "bonusT": "Bonus",
    "bonus": {
      "bouclier": [
        "Bubble wrap",
        "absorbs the next hit."
      ],
      "ailes": [
        "Endless hearts",
        "unlimited bounces for 10 s."
      ],
      "aimant": [
        "Button magnet",
        "draws in nearby buttons."
      ],
      "ouate": [
        "Cotton slippers",
        "no noise at all for 12 s."
      ],
      "temps": [
        "Late watch",
        "enemies slowed for 8 s."
      ]
    },
    "babil": {
      "vanne": [
        "One valve done! Sorry about the noise.",
        "There. Is that better?",
        "One turn, then another. Just like a bobbin."
      ],
      "reprise": [
        "Ow. Nothing broken. Almost.",
        "One stitch, one knot, and off I go.",
        "I'm fine! Don't worry about me."
      ]
    },
    "lieu": "Toy Hospital",
    "pelote": "Pincushion",
    "neons": [
      "Smile!",
      "No tears",
      "Wider!"
    ],
    "credits": "Credits",
    "crePar": "Character created and drawn by Polina",
    "creTitre": "Gotchi, a character by Polina",
    "creMus": "Music",
    "crePol": "Fonts: Oi and Andika (free OFL licence)",
    "niveau": "Level",
    "but": "Goal",
    "histoire": "The story so far",
    "bilan": "Level complete",
    "soignes": "Toys mended",
    "souvenir": "Violet's memory",
    "suivant": "Next",
    "b_coudre": "Sew",
    "hp": "Loudspeaker",
    "oui2": "Found",
    "niv": [
      "The Bench",
      "The Cloakroom",
      "The Big Wheel",
      "The Paintings",
      "The Hall of Mirrors",
      "The Studio",
      "The Shaft",
      "The Assembly Line",
      "The Tanks",
      "The Files",
      "The Ghost Train",
      "The Parade",
      "Backstage",
      "The Rigging",
      "The Great Smile"
    ],
    "buts": [
      "Find out where Violet went.",
      "Look for your sister's violet coat.",
      "Climb the big wheel to see the city.",
      "Understand why the children forgot.",
      "Cross the mirrors to reach the painter.",
      "Climb up and talk to Master Prism.",
      "Climb out of the shaft.",
      "Follow the pipes to the tanks.",
      "Find Violet's tank.",
      "Find Violet's address.",
      "Take the ghost train to the stage.",
      "Open the gate, then run.",
      "Go through backstage.",
      "Climb above the machine.",
      "Stop the Great Smile."
    ],
    "soins": {
      "p_ours": [
        "Teddy",
        "Thank you! Violet, the little girl in the violet coat? She went home. Twenty years ago.",
        "Twenty years! So she's grown up. Why did she never come back for me?"
      ],
      "p_lapin": [
        "Rabbit",
        "A machine here took away children's sorrow. They left smiling. But they forgot things.",
        "So Vi didn't leave me on purpose?"
      ],
      "p_souris": [
        "Mouse",
        "Every child was recorded on tape. Keep your sister's tapes safe: they are her memories."
      ],
      "p_chat": [
        "Cat",
        "The children even forgot their coats. And it was snowing."
      ],
      "p_clown": [
        "Clown",
        "From up there you can see the whole city. The children used to scream with joy."
      ],
      "p_pingouin": [
        "Penguin",
        "The gates of the fair are locked. The only way out is behind the big stage.",
        "Then I'll go to the stage."
      ],
      "p_poupee": [
        "Doll",
        "When a drawing was sad, Master Prism painted a sun over it. That was the rule."
      ],
      "p_clown2": [
        "Clown",
        "Here, we showed the children their lovely smile in the mirror. Then off they went."
      ],
      "p_renard": [
        "Fox",
        "Your sister came through here. She was smiling. She no longer knew why she had come.",
        "Poor Vi…"
      ],
      "p_pinceau": [
        "Paintbrush",
        "Master Prism isn't mean. He thought he was helping the children."
      ],
      "p_hibou": [
        "Owl",
        "A child can be sad. A child should not forget the ones she loves."
      ],
      "p_robot": [
        "Robot",
        "Information: the machine takes the sorrow. Memories are stuck to it. It takes both.",
        "That's why Vi forgot Biscuit. And me."
      ],
      "p_taupe": [
        "Mole",
        "Nothing is lost, you know. It's all kept in the tanks.",
        "Then I can give her memories back!"
      ],
      "p_train": [
        "Little train",
        "Who switched the machines on? Pincushion did. She wants the big machine to work again.",
        "Pincushion? But why?"
      ],
      "p_canard": [
        "Duck",
        "Pincushion sews your golden buttons onto the machine. The more you give her, the faster it gets."
      ],
      "p_pompier": [
        "Firefighter",
        "Tank 7 is Violet's. It's cracked. Everything went down the pipes, to the stage.",
        "So her memories are in the big machine."
      ],
      "p_secretaire": [
        "Owl",
        "Violet… Here is her file. She still lives at 12 Linden Street.",
        "12 Linden Street. I'll remember it for both of us."
      ],
      "p_souris2": [
        "Mouse",
        "Mrs Valmorin was the first to try the machine. She had just lost her little sister."
      ],
      "p_fantome": [
        "Ghost",
        "With me, children were scared, then they laughed. You need both."
      ],
      "p_chauve": [
        "Little mouse",
        "Mrs Valmorin wasn't mean. She couldn't feel anything any more. So she didn't see the harm she did."
      ],
      "p_cheval": [
        "Little horse",
        "My brothers are stuck together: they are the Parade. When they hear the valve, they'll charge. Run, and don't stop!"
      ],
      "p_ballerine": [
        "Ballerina",
        "The machine is called the Great Smile. When it opens its eyes, don't move."
      ],
      "p_magicien": [
        "Magician",
        "To stop it, shut its three valves. They only unlock when it has finished attacking."
      ],
      "p_ours2": [
        "Teddy",
        "The whole fair is talking about you. Nobody ever mended us without making us forget."
      ],
      "p_etoile": [
        "Star",
        "Once the machine has stopped, plug the tapes into the desk. The memories will go home."
      ],
      "p_tous": [
        "Rabbit",
        "You mended every one of us. Now we're the ones standing behind you."
      ]
    },
    "cassR": [
      "Biscuit… He slept on her feet. Vi loved him so much.",
      "She wanted to remember that day, even if it was sad.",
      "A cat? No, Vi, he was a dog. She was starting to forget…",
      "Mrs Valmorin had a little sister too. And she forgot her name.",
      "The toy on the bench was me. Vi didn't abandon me. I was erased from her mind."
    ],
    "fins": [
      [
        "At the foot of the wheel, Dame Tumble blocks the way. She is huge, and cracked from top to bottom.",
        "\"Why are you following me?\" asks Gotchi. \"I hear someone crying. I come to comfort them. It's my job.\"",
        "\"You're the one crying, Dame Tumble.\" Gotchi takes out her needle and sews up the crack, stitch by stitch.",
        "\"Thank you, little one. If you want to know why the children forget, go and see the painter, in the gallery.\""
      ],
      [
        "At the top of the studio, Master Prism is painting thin air. \"One more sun… We need one more sun…\"",
        "\"Why do you hide the rain?\" asks Gotchi. \"Madam said a sad child was a mistake. So I corrected it.\"",
        "\"Vi wasn't a mistake. She had lost her dog, that's all.\" Gotchi mends his threads and lights his candles.",
        "\"I only hid the drawings. But the machine took the memories. They are downstairs, in the tanks.\""
      ],
      [
        "Gotchi catches her breath by the oldest tank. A name is engraved on it: Hortense Valmorin.",
        "Mrs Valmorin had her own sorrow removed, before anyone else's.",
        "A long pipe runs from tank 7. It goes to the big stage, into the machine they call the Great Smile.",
        "\"That's where your memories are, Vi. I'll bring them back to you.\""
      ],
      [
        "The Parade crashes into the gate. Five carousel horses, stuck together by the Sorrow.",
        "\"We walked the children to the exit. They were all smiling. And they had all forgotten someone.\"",
        "Gotchi cuts the threads and sews up the wounds. One by one, the horses come apart.",
        "\"Thank you. The stage is right behind us. Watch out for Pincushion. She doesn't want you to get there.\""
      ]
    ],
    "resume": [
      "Violet was seven and crying for her dog Biscuit. At the Toy Hospital, a machine took away her sorrow. She left smiling, and forgot Gotchi on a bench.",
      "Twenty years have passed. Violet lives in the city, beyond the gates. The only way out is behind the big stage.",
      "The machine didn't just take the sorrow: it took the memories too. That's why Violet forgot Biscuit, then Gotchi.",
      "Violet's memories are inside the big machine, the Great Smile. Pincushion switched it back on tonight.",
      "Violet lives at 12 Linden Street. All that's left is to stop the Great Smile, then give her memories back."
    ],
    "mareeT": "The tanks are overflowing! Climb, quick!",
    "bossLibre": "The valves are unlocked: shut one!",
    "bossBut": "Dodge the attacks. When the machine tires, shut a valve."
  },
  "ru": {
    "titre": "Обязательная улыбка",
    "slogan": "Здесь все улыбаются.",
    "slogan2": "Здесь можно плакать.",
    "jouer": "Начать",
    "continuer": "Продолжить",
    "nouvelle": "Новая игра",
    "chapitres": "Уровни",
    "cassettes": "Воспоминания",
    "options": "Настройки",
    "retour": "Назад",
    "reprendre": "Продолжить",
    "quitter": "Главное меню",
    "recommencer": "К последнему ночнику",
    "suite": "Дальше",
    "effacer": "Стереть текущую игру?",
    "oui": "Да",
    "non": "Нет",
    "pause": "Пауза",
    "langue": "Язык",
    "volMus": "Музыка",
    "volSon": "Звуки",
    "piste": "Саундтрек",
    "auto": "По главам",
    "vibre": "Вибрация",
    "doux": "Мягкий режим (+2 здоровья)",
    "actif": "Вкл.",
    "inactif": "Выкл.",
    "chapitre": "Глава",
    "ch": [
      "Атриум игрушек",
      "Картинная галерея",
      "Технические подвалы",
      "Крыло архивов",
      "Сердце сцены"
    ],
    "sauve": "Игра сохранена",
    "trouve": "Воспоминание Виолетты",
    "manque": "Ещё не найдено",
    "vannes": "вентили",
    "b_saut": "Прыжок",
    "b_elan": "Рывок",
    "b_lampe": "Лампа",
    "b_fil": "Нить",
    "b_act": "Крутить",
    "b_lire": "Действие",
    "tourner": "Поверни устройство, чтобы видеть больше.",
    "clavier": "Клавиатура: стрелки, пробел прыжок, C рывок, X лампа, V нить, E действие, Shift шаг",
    "bouge": "Не двигайся.",
    "choix": "Машина остановлена. Справа дверь: иди к Виолетте. Посередине пульт: верни ей воспоминания.",
    "porte": "Выйти в дверь",
    "bande": "Включить кассеты",
    "bandeNon": "Не хватает кассет. Без них Виолетта не вспомнит.",
    "bandeSourire": "С нарисованной улыбкой Готчи забыла, как это делается.",
    "notes": {
      "a_bouger": "T|Веди большим пальцем слева. Чуть-чуть: идёшь. До упора: бежишь, но тебя слышно.",
      "a_sauter": "T|Нажми «Прыжок». В воздухе нажми ещё: Готчи оттолкнётся от сердечка, до трёх раз.",
      "a_soin": "T|Сломанная игрушка! Подойди и держи «Зашить». Получишь пуговицы и здоровье.",
      "a_mur": "T|У стены нажимай «Прыжок» несколько раз, чтобы взобраться.",
      "a_vanne": "T|Держи «Повернуть», чтобы открыть вентиль. Решётка рядом откроется.",
      "a_ressort": "T|Батут: наступи, и он подбросит тебя очень высоко.",
      "a_ballon": "T|Приземлись на шарик: он лопнет и подбросит тебя.",
      "a_roue": "T|Кабинки вращаются. Дождись нужной и прыгай.",
      "a_pendule": "T|Пропусти молот и иди.",
      "a_vapeur": "T|Пар бьёт толчками. Иди, когда он стихнет, или проскочи рывком.",
      "a_vent": "T|Войди в поток воздуха: он тебя поднимет.",
      "a_tapis": "T|Лента несёт тебя. Беги в другую сторону, если она слишком быстрая.",
      "a_presse": "T|Пресс дрожит, потом падает. Проходи сразу после.",
      "a_train": "T|Садись в вагон. Перепрыгивай препятствия и не упади.",
      "n11_banc": "B|Ви? Ты где? Я уснула на скамейке…",
      "n11_manteaux": "B|Столько маленьких пальто. Дети ушли без них. Как Ви ушла без меня.",
      "n11_culbuto": "B|Бубенчик! Это треснувшая неваляшка. Она ничего не видит, зато всё слышит. Пойдём тихонько.",
      "n11_hp": "I|Добро пожаловать в Больницу игрушек. Здесь все улыбаются.",
      "n12_debut": "B|Гардероб. Пальто Ви было фиолетовое. Если оно ещё здесь, это уже начало.",
      "n12_dentier": "B|Заводные челюсти! Они кусаются. Перепрыгну.",
      "n12_manteau": "B|Вот оно, пальто Ви! А там наверху кассета с её именем.",
      "n12_fin": "B|Входная дверь заперта. С колеса обозрения я, может быть, увижу другой выход.",
      "n13_debut": "B|Колесо обозрения! Сверху я увижу весь город.",
      "n13_ville": "B|Город! Столько огней… Ви где-то там. Я иду, Ви.",
      "n21_debut": "B|Детские рисунки. На всех светит солнце, даже на грустных.",
      "n21_pluie": "B|Под краской идёт дождь! Кто-то спрятал настоящие рисунки.",
      "n21_ombre": "B|Люстра. Она падает на всё, что освещено. Пройду, когда станет темно.",
      "n21_hp": "I|Напоминание художникам. Сначала дождь, потом туча, потом солнце.",
      "n21_ordre": "B|У Ви было наоборот. Сначала солнце, потом туча, потом дождь.",
      "n22_debut": "B|На этих зеркалах нарисована улыбка. Даже если плачешь, видишь, что улыбаешься.",
      "n22_fin": "B|Мастерская Мастера Хрусталя сразу за этим залом. У меня к нему есть вопросы.",
      "n23_debut": "B|Пахнет краской. Наверное, он на самом верху.",
      "n23_fin": "B|Горит свеча. Он здесь.",
      "n31_debut": "B|Ай! Капсула упала на дно шахты. Надо выбираться.",
      "n31_chagrin": "B|Эта чёрная жидкость называется Тоска. Её машина забрала у детей.",
      "n31_noir": "B|Света больше нет. Ничего. У меня есть экран и моя песня для Ви.",
      "n31_fin": "B|Наконец-то наверху. Трубы идут туда.",
      "n32_debut": "B|Машины работают. Но ведь Больница закрыта. Кто их включил?",
      "n32_fin": "B|Все трубы ведут в одно место: в зал с баками.",
      "n33_debut": "B|У каждого ребёнка свой бак. Ви, который твой?",
      "n33_fin": "B|Спаслась! Этот бак самый старый. H.V.: Гортензия Вальморен?",
      "n41_debut": "B|На каждого ребёнка своя папка. В папке Ви будет её адрес.",
      "n41_fin": "B|Поезд-призрак идёт через весь парк. Это самый короткий путь к сцене.",
      "n42_debut": "B|Поезд-призрак. Мне не страшно. Ну… чуть-чуть.",
      "n42_fin": "B|Сцена совсем рядом. Осталось открыть одну решётку.",
      "n43_debut": "B|Слишком тихо. Пять часов: время Парада.",
      "n43_vanne": "B|Этот вентиль откроет решётку, но разбудит Парад. Приготовлюсь бежать.",
      "n43_fin": "B|Решётка упала. Они не пройдут.",
      "n51_debut": "B|Кулисы. Я слышу, как дышит машина.",
      "n51_fin": "B|Надо пройти над ней, по колосникам.",
      "n52_debut": "B|Высоко. Не смотри вниз, Готчи.",
      "n52_fin": "B|Она прямо подо мной. Она улыбается. Только это она и делает.",
      "n53_debut": "B|Осталось совсем немного. Держись, Ви.",
      "n53_loge": "B|Зеркало. Это я, без нарисованной улыбки. Мне так хорошо.",
      "n53_logeS": "B|Зеркало. Я улыбаюсь. Уже не помню почему."
    },
    "pouvoir": "Новая способность",
    "pouvoirsT": "Способности",
    "ailes": "Сердечки",
    "pouvoirs": {
      "mur": [
        "Когти",
        "У стены нажимай «Прыжок» несколько раз: Готчи цепляется и лезет вверх, даже по одной стене. Веди в другую сторону, чтобы отскочить. Наверх она заберётся сама."
      ],
      "lampe": [
        "Лаковая лампа",
        "Проявляет закрашенные платформы на шесть секунд и замораживает Треснувших рядом."
      ],
      "elan": [
        "Рывок",
        "Бросок по прямой, даже в воздухе: через широкие ямы и сквозь пар без ожогов."
      ],
      "fil": [
        "Швейная нить",
        "Бросает иглу в светящееся золотое кольцо: нить подтягивает Готчи к нему."
      ]
    },
    "chasse": "Парад! Беги направо!",
    "bossDit": [
      "Добрый вечер, дети.",
      "Улыбайтесь.",
      "Шире."
    ],
    "cass": [
      {
        "d": "3 февраля 1987",
        "l": [
          "ВИОЛЕТТА: Мою собаку звали Бисквит. Он спал у меня в ногах.",
          "МАДАМ ВАЛЬМОРЕН: И теперь тебе грустно?",
          "ВИОЛЕТТА: Да. Я по нему скучаю."
        ]
      },
      {
        "d": "10 февраля 1987",
        "l": [
          "ВИОЛЕТТА: Я нарисовала день, когда Бисквит умер. Шёл дождь.",
          "МАДАМ ВАЛЬМОРЕН: Мы нарисуем вместо него солнце.",
          "ВИОЛЕТТА: Но ведь шёл дождь…"
        ]
      },
      {
        "d": "3 марта 1987",
        "l": [
          "МАДАМ ВАЛЬМОРЕН: Ну что, ты ещё думаешь о Бисквите?",
          "ВИОЛЕТТА: Кто такой Бисквит? Это был кот?",
          "МАДАМ ВАЛЬМОРЕН: Вот видишь. Тебе уже лучше."
        ]
      },
      {
        "d": "14 апреля 1987",
        "l": [
          "ВИОЛЕТТА: Кто это на фотографии, мадам?",
          "МАДАМ ВАЛЬМОРЕН: Моя младшая сестра. Я первой испытала машину. Мне больше не больно.",
          "ВИОЛЕТТА: А как её звали?",
          "МАДАМ ВАЛЬМОРЕН: … Уже не помню."
        ]
      },
      {
        "d": "14 мая 1987",
        "l": [
          "МАДАМ ВАЛЬМОРЕН: Всё готово, Виолетта. Можешь идти домой.",
          "ВИОЛЕТТА: А чья это игрушка на скамейке?",
          "МАДАМ ВАЛЬМОРЕН: Ничья, милая."
        ]
      }
    ],
    "intro": [
      "1987 год. На краю парка аттракционов мадам Вальморен открыла Больницу игрушек. Там чинят плюшевых зверей. И обещают, что ни один ребёнок не уйдёт грустным.",
      "Виолетте семь лет. Её собака Бисквит недавно умерла. Она плачет и прижимает к себе любимую игрушку, Готчи. Она зовёт её «моя сестрёнка».",
      "В Больнице есть машина, которая забирает у детей печаль. Виолетта больше не плачет. Но и Бисквита она больше не помнит.",
      "Готчи она тоже не помнит. Она уходит домой с улыбкой и забывает её на скамейке.",
      "Прошло двадцать лет. Парк заброшен. Этой ночью огни загораются сами собой. Готчи просыпается. Она хочет найти сестру."
    ],
    "dial": [
      [
        "P|Готчи! Ты проснулась! Это я, Игольница. Это я научила тебя шить.",
        "G|Игольница! Ты знаешь, где моя сестра?",
        "P|Забудь её, милая. Она-то тебя забыла.",
        "G|Нет. Я её найду.",
        "P|Тогда принеси мне золотых пуговиц. А я дам тебе то, что тебя защитит."
      ],
      [
        "G|Игольница, машина не лечила детей. Она забирала их воспоминания.",
        "P|Она избавляла их от боли. Это главное.",
        "G|Ви забыла свою собаку. Она забыла меня.",
        "P|И она улыбается. Не ходи в подвалы, милая. Оставь всё это в покое.",
        "G|Я всё равно пойду."
      ],
      [
        "P|Посмотри на себя, ты вся в трещинах. Больно?",
        "G|Да. Я скучаю по сестре.",
        "P|Это можно исправить. Я нарисую тебе улыбку, как у меня. Ты станешь крепче, и больно не будет.",
        "P|Но ты тоже кое-что забудешь."
      ],
      [
        "G|Это ты включила машину. И чинишь её моими пуговицами.",
        "P|Да. Когда она заработает, никому больше не будет больно. Ни детям, ни тебе, ни мне.",
        "P|Видишь мои булавки? Каждый раз, когда мне грустно, я втыкаю ещё одну и молчу.",
        "G|Дай я их вытащу.",
        "P|Поздно, милая. Большая Улыбка просыпается."
      ]
    ],
    "sourireOui": "Согласиться (+2 здоровья, но Готчи забудет)",
    "sourireNon": "Отказаться и сохранить своё лицо",
    "sourireA": "P|Вот так. Видишь? Всё хорошо.",
    "sourireR": "P|Хочешь, чтобы было больно? Странная малышка. Ты похожа на Мадам, какой она была раньше.",
    "or": "золотые пуговицы",
    "achete": "Куплено",
    "boutique": [
      [
        "quiet",
        "Войлочные подошвы",
        "Твой шум слышно на 40 % ближе.",
        50
      ],
      [
        "hp",
        "Прочный корпус",
        "Ещё одно очко здоровья.",
        70
      ],
      [
        "hp2",
        "Двойной шов",
        "Ещё одно очко здоровья.",
        110
      ],
      [
        "souffle",
        "Новая батарейка",
        "Бежишь в полтора раза дольше.",
        50
      ],
      [
        "indice",
        "План Игольницы",
        "Показывает кассету следующей главы.",
        20
      ]
    ],
    "descendre": "Закрыть капсулу",
    "finA": [
      "Готчи выходит в дверь. На улице снег. Она идёт всю ночь, до Липовой улицы, 12.",
      "Виолетта открывает окно. Она уже взрослая. «Ой, старая игрушка! Какая милая».",
      "Она ласково улыбается. Она не узнаёт свою сестрёнку.",
      "Она ставит Готчи на полку. Готчи тихонько пищит. Она нашла Ви. Но Ви её не нашла."
    ],
    "finB": [
      "Готчи вставляет пять кассет. По всему парку слышен голос девочки, которая говорит о своей собаке.",
      "Большая Улыбка слушает. Она дрожит. Она раскалывается надвое.",
      "Тоска становится прозрачной, как вода. Над парком идёт дождь, и каждое воспоминание возвращается домой.",
      "«Что ты наделала?» спрашивает Игольница. «Я вернула им то, что им принадлежит».",
      "Готчи вынимает булавки Игольницы, одну за другой. «Ой», говорит Игольница. И впервые плачет. «Спасибо, милая».",
      "В городе Виолетта останавливается под дождём. Она видит маленькую собаку, которая спит у неё в ногах. «Бисквит…»",
      "Она плачет и улыбается по-настоящему. У её ног что-то пищит. «Готчи! Моя сестрёнка!»"
    ],
    "finAt": "Финал: Милая игрушка",
    "finBt": "Настоящий финал: Моя сестрёнка",
    "finAide": "Виолетта не узнала Готчи, потому что ей не хватает воспоминаний. Для настоящего финала: найди 5 кассет, откажись от улыбки Игольницы и подойди к пульту. Все уровни открыты в меню.",
    "finMerci": "Спасибо за игру. Все уровни открыты в меню.",
    "heros": "Готчи",
    "bonusT": "Бонус",
    "bonus": {
      "bouclier": [
        "Пузырчатая плёнка",
        "поглотит следующий удар."
      ],
      "ailes": [
        "Сердечки без счёта",
        "прыжки без ограничений 10 с."
      ],
      "aimant": [
        "Магнит для пуговиц",
        "притягивает пуговицы рядом."
      ],
      "ouate": [
        "Ватные тапочки",
        "ни звука 12 с."
      ],
      "temps": [
        "Отстающие часы",
        "враги замедлены на 8 с."
      ]
    },
    "babil": {
      "vanne": [
        "Есть вентиль! Простите за шум.",
        "Вот так. Теперь полегче?",
        "Оборот, ещё оборот. Как катушка."
      ],
      "reprise": [
        "Ой. Ничего не сломано. Почти.",
        "Стежок, узелок, и снова в путь.",
        "Всё хорошо! Не волнуйтесь за меня."
      ]
    },
    "lieu": "Больница игрушек",
    "pelote": "Игольница",
    "neons": [
      "Улыбайтесь!",
      "Без слёз",
      "Шире!"
    ],
    "credits": "Авторы",
    "crePar": "Персонажа придумала и нарисовала Полина",
    "creTitre": "Готчи, персонаж Полины",
    "creMus": "Музыка",
    "crePol": "Шрифты: Oi и Andika (свободная лицензия OFL)",
    "niveau": "Уровень",
    "but": "Цель",
    "histoire": "История до этого места",
    "bilan": "Уровень пройден",
    "soignes": "Зашитые игрушки",
    "souvenir": "Воспоминание Виолетты",
    "suivant": "Дальше",
    "b_coudre": "Зашить",
    "hp": "Громкоговоритель",
    "oui2": "Найдено",
    "niv": [
      "Скамейка",
      "Гардероб",
      "Колесо обозрения",
      "Картины",
      "Зеркальный лабиринт",
      "Мастерская",
      "Шахта",
      "Конвейер",
      "Баки",
      "Личные дела",
      "Поезд-призрак",
      "Парад",
      "За кулисами",
      "Колосники",
      "Большая Улыбка"
    ],
    "buts": [
      "Узнай, куда пропала Виолетта.",
      "Найди фиолетовое пальто сестры.",
      "Поднимись на колесо и посмотри на город.",
      "Пойми, почему дети всё забывали.",
      "Пройди сквозь зеркала к художнику.",
      "Поднимись и поговори с Мастером Хрусталём.",
      "Выберись со дна шахты.",
      "Иди вдоль труб к бакам.",
      "Найди бак Виолетты.",
      "Найди адрес Виолетты.",
      "Доберись до сцены на поезде-призраке.",
      "Открой решётку и беги.",
      "Пройди за кулисами.",
      "Поднимись над машиной.",
      "Останови Большую Улыбку."
    ],
    "soins": {
      "p_ours": [
        "Мишка",
        "Спасибо! Виолетта, девочка в фиолетовом пальто? Она ушла домой. Двадцать лет назад.",
        "Двадцать лет! Значит, она выросла. Почему же она за мной не вернулась?"
      ],
      "p_lapin": [
        "Кролик",
        "Здесь машина забирала у детей печаль. Они уходили с улыбкой. Но кое-что забывали.",
        "Значит, Ви оставила меня не нарочно?"
      ],
      "p_souris": [
        "Мышка",
        "Каждого ребёнка записывали на кассету. Береги кассеты сестры: это её воспоминания."
      ],
      "p_chat": [
        "Кот",
        "Дети забывали даже пальто. А ведь шёл снег."
      ],
      "p_clown": [
        "Клоун",
        "Сверху видно весь город. Раньше дети визжали от радости."
      ],
      "p_pingouin": [
        "Пингвин",
        "Ворота парка закрыты. Единственный выход за большой сценой.",
        "Тогда я дойду до сцены."
      ],
      "p_poupee": [
        "Кукла",
        "Если рисунок был грустный, Мастер Хрусталь рисовал поверх солнце. Такое было правило."
      ],
      "p_clown2": [
        "Клоун",
        "Здесь детям показывали в зеркале их красивую улыбку. И отправляли домой."
      ],
      "p_renard": [
        "Лис",
        "Твоя сестра проходила здесь. Она улыбалась. И уже не помнила, зачем пришла.",
        "Бедная Ви…"
      ],
      "p_pinceau": [
        "Кисточка",
        "Мастер Хрусталь не злой. Он думал, что помогает детям."
      ],
      "p_hibou": [
        "Сова",
        "Ребёнок может грустить. Но забывать тех, кого любит, он не должен."
      ],
      "p_robot": [
        "Робот",
        "Информация: машина забирает печаль. К ней прилипли воспоминания. Она забирает и то и другое.",
        "Вот почему Ви забыла Бисквита. И меня."
      ],
      "p_taupe": [
        "Крот",
        "Ничего не пропало. Всё хранится в баках.",
        "Значит, я могу вернуть ей воспоминания!"
      ],
      "p_train": [
        "Паровозик",
        "Кто включил машины? Игольница. Она хочет, чтобы большая машина снова заработала.",
        "Игольница? Но зачем?"
      ],
      "p_canard": [
        "Утка",
        "Твои золотые пуговицы Игольница пришивает к машине. Чем больше ты даёшь, тем машина быстрее."
      ],
      "p_pompier": [
        "Пожарный",
        "Седьмой бак Виолеттин. Он треснул. Всё ушло по трубам к сцене.",
        "Значит, её воспоминания в большой машине."
      ],
      "p_secretaire": [
        "Сова",
        "Виолетта… Вот её папка. Она всё ещё живёт на Липовой улице, 12.",
        "Липовая улица, 12. Я запомню за нас обеих."
      ],
      "p_souris2": [
        "Мышка",
        "Мадам Вальморен первой испытала машину. Она только что потеряла младшую сестру."
      ],
      "p_fantome": [
        "Призрак",
        "Со мной дети сначала пугались, а потом смеялись. Нужно и то и другое."
      ],
      "p_chauve": [
        "Мышонок",
        "Мадам Вальморен не была злой. Она больше ничего не чувствовала. Поэтому не видела, какое зло причиняет."
      ],
      "p_cheval": [
        "Лошадка",
        "Мои братья склеились вместе: это и есть Парад. Услышат вентиль и помчатся. Беги и не останавливайся!"
      ],
      "p_ballerine": [
        "Балерина",
        "Машину зовут Большая Улыбка. Когда она откроет глаза, замри."
      ],
      "p_magicien": [
        "Фокусник",
        "Чтобы её остановить, закрой три вентиля. Они открываются только после её атаки."
      ],
      "p_ours2": [
        "Мишка",
        "О тебе говорит весь парк. Ещё никто не чинил нас так, чтобы мы ничего не забыли."
      ],
      "p_etoile": [
        "Звёздочка",
        "Когда машина остановится, вставь кассеты в пульт. Воспоминания вернутся домой."
      ],
      "p_tous": [
        "Кролик",
        "Ты зашила нас всех. Теперь мы все за тебя."
      ]
    },
    "cassR": [
      "Бисквит… Он спал у неё в ногах. Ви так его любила.",
      "Она хотела помнить тот день, даже если он был грустный.",
      "Кот? Нет, Ви, это была собака. Она уже начинала забывать…",
      "У мадам Вальморен тоже была младшая сестра. И она забыла, как её звали.",
      "Игрушка на скамейке была я. Ви меня не бросила. Меня стёрли из её памяти."
    ],
    "fins": [
      [
        "У подножия колеса дорогу загораживает Дама Неваляшка. Она огромная, и трещина идёт сверху донизу.",
        "«Почему ты идёшь за мной?» спрашивает Готчи. «Я слышу, как кто-то плачет. Я иду утешать. Это моя работа».",
        "«Это ты плачешь, Дама Неваляшка». Готчи достаёт иголку и зашивает трещину, стежок за стежком.",
        "«Спасибо, малышка. Хочешь знать, почему дети забывают? Иди к художнику, в галерею»."
      ],
      [
        "Наверху в мастерской Мастер Хрусталь рисует по воздуху. «Ещё одно солнце… Нужно ещё одно солнце…»",
        "«Зачем вы прячете дождь?» спрашивает Готчи. «Мадам говорила: грустный ребёнок, это ошибка. Вот я и исправлял».",
        "«Ви не была ошибкой. Она просто потеряла собаку». Готчи чинит его нити и зажигает свечи.",
        "«Я только прятал рисунки. А машина забирала воспоминания. Они внизу, в баках»."
      ],
      [
        "Готчи переводит дух у самого старого бака. На нём выбито имя: Гортензия Вальморен.",
        "Мадам Вальморен убрала собственную печаль раньше, чем чью-либо ещё.",
        "От седьмого бака идёт длинная труба. Она ведёт к большой сцене, в машину по имени Большая Улыбка.",
        "«Там твои воспоминания, Ви. Я тебе их принесу»."
      ],
      [
        "Парад врезается в решётку. Пять карусельных лошадей, которых склеила Тоска.",
        "«Мы провожали детей к выходу. Все они улыбались. И все кого-то забыли».",
        "Готчи перерезает нити и зашивает раны. Лошади отделяются одна за другой.",
        "«Спасибо. Сцена прямо за нами. Берегись Игольницы. Она не хочет, чтобы ты туда дошла»."
      ]
    ],
    "resume": [
      "Виолетте было семь лет, и она плакала по своей собаке Бисквиту. В Больнице игрушек машина забрала её печаль. Она ушла с улыбкой и забыла Готчи на скамейке.",
      "Прошло двадцать лет. Виолетта живёт в городе, за воротами парка. Единственный выход за большой сценой.",
      "Машина забирала не только печаль, но и воспоминания. Поэтому Виолетта забыла Бисквита, а потом и Готчи.",
      "Воспоминания Виолетты внутри большой машины, Большой Улыбки. Этой ночью её включила Игольница.",
      "Виолетта живёт на Липовой улице, 12. Осталось остановить Большую Улыбку и вернуть ей воспоминания."
    ],
    "mareeT": "Баки переполнились! Скорее наверх!",
    "bossLibre": "Вентили разблокированы: закрой один!",
    "bossBut": "Уклоняйся от атак. Когда машина устанет, закрой вентиль."
  }
};
if (typeof module !== 'undefined') module.exports = TXT;
