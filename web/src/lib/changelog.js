// Historique des versions affiché dans la modale de patchnote (voir TopBar.jsx).
// Pense à ajouter une entrée en tête de liste à chaque nouvelle fonctionnalité livrée.
export const CHANGELOG = [
  {
    version: '0.15.0',
    date: '2026-12-07',
    changes: [
      "MJ : bouton « 👁 Jeton de vision » — dévoile le brouillard dans un cercle autour de lui, pour les joueurs",
      "Jetons de vision : autant que voulu, portée réglable en mètres, dupliquer (Ctrl/Cmd + D) ou supprimer",
      "Seul le MJ les déplace ; les joueurs voient la zone dévoilée, jamais le jeton, et elle suit le jeton en direct",
      "Nouvelle barre « Vision des joueurs » sous les outils : jeton de vision, pion MJ visible / caché, brouillard, Révéler, Masquer, Tout masquer / révéler",
      "Petits écrans : cette barre tient sur une ligne qui défile, et le chat ne recouvre plus les barres d'outils",
    ],
  },
  {
    version: '0.14.0',
    date: '2026-11-22',
    changes: [
      "Messages privés regroupés dans le chat du bas : plus de fenêtres séparées",
      "MP non lu : bandeau au-dessus du chat, son, compteur clignotant et titre d'onglet qui clignote",
      "Bouton « Répondre » sur le bandeau, ou clic sur un message privé pour répondre à son auteur",
      "Menus Son et Com. : case pour couper le son des notifications, mémorisée sur votre compte",
    ],
  },
  {
    version: '0.13.1',
    date: '2026-11-22',
    changes: [
      "Chat : boutons A− / A+ pour régler la taille du texte, mémorisée sur votre compte",
      "La fenêtre d'un pion s'arrête au-dessus du chat et défile au lieu de passer dessous",
    ],
  },
  {
    version: '0.13.0',
    date: '2026-11-22',
    changes: [
      "Le chat quitte la barre de droite et s'ancre en bas du plateau, sur un fond légèrement transparent",
      "Chat : dés, Normal / Avantage / Désavantage et jet secret directement dans sa barre",
      "Chat : champ « À : » — vide pour toute la table, un pseudo pour un message privé",
      "Chat : une ligne par message, jets de dés compacts",
      "Chat : hauteur réglable à la poignée (ou repliable), mémorisée sur votre compte",
      "Fiche : l'avantage, le désavantage et le jet secret s'appliquent enfin aux tests de caractéristiques",
      "Fiche réduite : nouvel onglet « Jets » (tests, sauvegardes, initiative, dés libres)",
      "Le cercle de déplacement d'un pion suit l'échelle de la carte",
    ],
  },
  {
    version: '0.12.1',
    date: '2026-11-15',
    changes: [
      "Onglet Com. : bouton « Tester mon micro », même hors d'un salon",
      "Onglet Com. : le curseur de sensibilité se pose sur la barre de niveau, pour voir en direct ce qui passe",
      "Barre d'outils de la carte sur deux lignes sur les petits écrans, sans barre de défilement",
    ],
  },
  {
    version: '0.12.0',
    date: '2026-11-15',
    changes: [
      "Onglet Com. : chacun règle la sensibilité de son micro, avec un indicateur de niveau",
      "Onglet Com. : suppresseur de bruit personnel, désactivé par défaut",
      "Fiche : barre de jets avec Normal / Avantage / Désavantage pour les compétences, attaques et sorts",
      "Fiche : case « Jet secret » pour lancer compétences, attaques et sorts en secret",
    ],
  },
  {
    version: '0.11.0',
    date: '2026-10-20',
    changes: [
      "La fiche du joueur s'affiche dans une barre à gauche du plateau, toujours à portée de main",
      "Une conversation privée clignote tant que son message n'est pas lu",
      "Fenêtres de conversation privée plus grandes et plus lisibles",
    ],
  },
  {
    version: '0.10.0',
    date: '2026-10-13',
    changes: [
      "Zone de glisser-déposer pour importer des images (bibliothèque, pions, portraits, avatar)",
      "Une image importée depuis le choix d'un pion ou d'un portrait est appliquée directement",
      "Import d'images réparé depuis la page Personnages et pour les pions des PNJ",
      "Le gommage des dessins par le MJ ne fait plus réapparaître d'anciens traits",
      "Un joueur n'ouvre plus que sa propre fiche ; le MJ les ouvre toutes",
      "Fiche réduite : un panneau sur le côté du plateau, à côté de la fiche complète",
      "Le MJ inflige dégâts et soins aux pions, avec un historique des PV",
      "Les PV des PNJ et créatures ne sont plus jamais envoyés aux joueurs",
      "Le MJ peut dupliquer un pion (bouton ou Ctrl/Cmd + D)",
    ],
  },
  {
    version: '0.9.0',
    date: '2026-10-06',
    changes: [
      "Gomme pour tous : chaque joueur peut effacer ses propres dessins, le MJ peut tout effacer",
      "« Effacer tout » réservé au MJ ; les joueurs ont « Effacer mes dessins »",
      "Le dessin d'un joueur n'efface plus les traits du calque MJ",
      "Dessiner ou modifier le brouillard ne réinitialise plus le zoom",
      "La règle de mesure ne disparaît plus en cours d'utilisation, fonctionne depuis un pion et hors de la carte",
    ],
  },
  {
    version: '0.8.0',
    date: '2026-10-01',
    changes: [
      "Le cercle de portée de déplacement respecte l'échelle de la scène et affiche la distance",
      "Le cercle reste sur la position de départ pendant qu'on déplace le pion",
      "Vitesse propre à chaque pion, pour que le MJ voie la portée des PNJ et monstres",
      "Champ d'initiative élargi dans le suivi de combat",
    ],
  },
  {
    version: '0.7.0',
    date: '2026-09-29',
    changes: [
      "Avertissement à la connexion pour les comptes utilisant encore une adresse de démonstration",
    ],
  },
  {
    version: '0.6.0',
    date: '2026-09-28',
    changes: [
      "Choix de la sous-race à la création du personnage, selon les règles de 2014",
      "Catalogue de sorts avec recherche par nom et description de l'effet à côté",
      "Rappel de l'effet d'un sort directement sur la fiche, au survol",
    ],
  },
  {
    version: '0.5.0',
    date: '2026-09-28',
    changes: [
      "Suppression de la grille : les pions se placent librement, une échelle de scène remplace le quadrillage",
      "La scène reprend les dimensions du fond de carte choisi",
      "Le Maître du Jeu voit la portée de déplacement des personnages joueurs",
      "Notes privées par personnage : chacun ne voit que les siennes, joueur comme MJ",
      "Fiche de personnage accessible et modifiable depuis « Mes personnages », et ouverte dès la création",
      "Fiche réorganisée : navigation par icônes, points de vie lisibles d'un coup d'œil, bulles d'aide sur les champs",
      "Conversations privées en fenêtres réductibles, avec rappel de l'historique",
      "Menu « Mes campagnes » dans l'en-tête, pour changer de table sans repasser par l'accueil",
      "Page d'accueil enrichie et inscription avec confirmation du mot de passe",
    ],
  },
  {
    version: '0.4.0',
    date: '2026-09-28',
    changes: [
      "Masquage des curseurs partagés des autres joueurs et du MJ sur le plateau",
      "Affichage d'un cercle de portée max autour du pion sélectionné",
      "Export PDF de la fiche de personnage et ajout de champs complémentaires",
      "Correction de la copie du code de campagne, email éditable et fiches privées assignées",
      "Affichage de la version déployée dans l'en-tête et fiabilisation du déploiement",
    ],
  },
  {
    version: '0.3.0',
    date: '2026-09-23',
    changes: [
      "Possibilité d'associer un personnage existant à une campagne rejointe",
    ],
  },
  {
    version: '0.2.0',
    date: '2026-09-22',
    changes: [
      "Accès à l'application sécurisé et non indexé par les moteurs de recherche",
      "Ajout de comptes de test (MJ + joueurs) pour faciliter les démonstrations",
      "Passage de l'unité de mesure par défaut des scènes en mètres",
      "Correction du placement des nouvelles ressources hors du plateau visible",
      "Protection contre les jointures de campagne invalides",
      "Interdiction pour les joueurs de déplacer les pions des autres ou les PNJ",
      "Agrandissement de l'emblème des pions PNJ sur la carte",
      "Raccourci « MP » pour chuchoter à un joueur depuis la liste du groupe",
      "Synchronisation des PV du tracker de combat avec le pion sur la carte",
      "Fin de la mise en cache du client pour éviter de rester bloqué sur une ancienne version",
      "Affichage de l'unité de la grille dans les réglages de scène",
      "Correction de la perte de modifications rapides sur les fiches de personnage",
      "Pions du joueur toujours visibles au-dessus du brouillard de guerre",
    ],
  },
  {
    version: '0.1.0',
    date: '2026-09-15',
    changes: [
      "Lancement de Table Ronde, la table de jeu virtuelle dockerisée",
      "Corrections d'affichage diverses",
    ],
  },
];

export const APP_VERSION = CHANGELOG[0].version;
