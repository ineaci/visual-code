/* Mes projets */
/* Pour ajouter un projet : copie un bloc { ... }, colle-le à la suite */
/* (avec une virgule entre deux blocs) et change le texte */

/* Les deux origines possibles et leur nom affiché */
const ORIGINES = {
  perso: 'Projet perso',
  fac: 'Projet de fac'
};

/* la liste de tous mes projets */
const PROJETS = [

  /* ============ Projet 1 : Heritage ============ */
  {
    id: 'heritage',                       /* identifiant unique, utilisé dans l'adresse */
    titre: 'Heritage',
    origine: 'fac',
    type: 'Web design',
    annee: '2026',                        /* à corriger si besoin */
    image: 'images/heritage-couverture.jpg',     /* image de l'encart et du haut de la page */
    resume: "Projet tutoré : un site web consacré au vêtement provençal.",

    /* Texte d'introduction : le premier paragraphe est l'accroche */
    intro: [
      "Un site web pour raconter le vêtement provençal.",
      "Heritage est un projet tutoré réalisé à la fac : la création d'un site web dédié au vêtement provençal, de la recherche à la création des contenus. (À remplacer par ton texte : le contexte, ton rôle, l'équipe.)",
      "Retrouve ici le logo, les visuels, les posts, le site et le compte Instagram du projet."
    ],

    /* Les galeries : chacune a un titre et ses photos. Supprime un bloc { ... } pour retirer une galerie. */
    galeries: [
      {
        titre: 'Le logo',
        photos: [
          { src: 'images/heritage-logo.jpg', legende: 'Logo Heritage' }
        ]
      },
      {
        titre: 'Les visuels',
        photos: [
          { src: 'images/heritage-visuel1.jpg', legende: '' },
          { src: 'images/heritage-visuel2.jpg', legende: '' },
          { src: 'images/heritage-visuel3.jpg', legende: '' }
        ]
      },
      {
        titre: 'Les posts',
        photos: [
          { src: 'images/heritage-post1.jpg', legende: '' },
          { src: 'images/heritage-post2.jpg', legende: '' },
          { src: 'images/heritage-post3.jpg', legende: '' }
        ]
      }
    ],

    /* Liens : remplace les adresses par les vraies */
    liens: [
      { nom: 'Le site Heritage',      url: 'https://REMPLACE-PAR-LE-LIEN-DU-SITE',            format: 'Site web' },
      { nom: 'Instagram Heritage',    url: 'https://www.instagram.com/REMPLACE-PAR-LE-COMPTE', format: 'Instagram' }
    ],

    dossiers: []
  },

  /* ============ Projet 2 : Catwalk, le jeu de société ============ */
  {
    id: 'catwalk',
    titre: 'Catwalk',
    origine: 'fac',
    type: 'Jeu de société',
    annee: '2026',
    image: 'images/catwalk-couverture.jpg',            /* image de l'encart (page Projets) */
    imageDetail: 'images/catwalk-plateau.jpg',         /* image en haut de la page de présentation : le plateau */
    couvertureEntiere: true,                           /* true = le plateau est montré en entier, sans être coupé */
    resume: "Un jeu de plateau de parcours : achète, découvre la culture mode et élis l'icône de la partie.",

    intro: [
      "Parcours le plateau, compose ta garde-robe et défile.",
      "Catwalk est un jeu de société sur le thème de la mode, créé à la fac : un jeu de plateau de parcours pour 2 à 6 joueurs, dès 12 ans, qui dure 30 à 40 minutes. On y achète des vêtements et des accessoires, on découvre des anecdotes sur la culture de la mode, puis chacun compose un look complet. Les autres joueurs votent pour élire l'icône de la partie.",
      "Découvre le plateau, les cartes, les billets et la règle, puis joue directement ici."
    ],

    galeries: [
      {
        titre: 'Les cartes',
        largeur: 150,                     /* taille des cartes en pixels : 150 = petites */
        photos: [
          { src: 'images/catwalk-dos-haut.jpg', legende: 'Dos des cartes' },
          { src: 'images/catwalk-haut01.jpg',   legende: 'Haut' },
          { src: 'images/catwalk-haut08.jpg',   legende: 'Haut' },
          { src: 'images/catwalk-bas01.jpg',    legende: 'Bas' },
          { src: 'images/catwalk-bas06.jpg',    legende: 'Bas' },
          { src: 'images/catwalk-acc07.jpg',    legende: 'Accessoire' },
          { src: 'images/catwalk-acc11.jpg',    legende: 'Accessoire' },
          { src: 'images/catwalk-acc02.jpg',    legende: 'Accessoire' }
        ]
      },
      {
        titre: 'Les billets',
        largeur: 230,
        photos: [
          { src: 'images/catwalk-billet-50.jpg', legende: 'Billet de 50 FC' },
          { src: 'images/catwalk-billet-20.jpg', legende: 'Billet de 20 FC' },
          { src: 'images/catwalk-billet-5.jpg',  legende: 'Billet de 5 FC' }
        ]
      },
      {
        titre: 'La règle du jeu',
        photos: [
          { src: 'images/catwalk-notice1.jpg', legende: 'Règle, page 1' },
          { src: 'images/catwalk-notice2.jpg', legende: 'Règle, page 2' },
          { src: 'images/catwalk-notice3.jpg', legende: 'Règle, page 3' }
        ]
      }
    ],

    /* Active le jeu en ligne. "regles" : résumé affiché sous le jeu */
    jeu: {
      regles: [
        "Chaque joueur reçoit 100 Fashion Coins (FC) et place son pion sur la case Départ.",
        "À son tour, on lance le dé, on avance, et on réalise l'action de la case : achat, Culture Mode, Frip ou Flop, argent, ou pioche gratuite.",
        "Les rues sans indication n'ont aucun effet.",
        "Chaque passage par la case Départ rapporte 20 FC.",
        "La partie s'arrête quand tous les joueurs ont fait deux tours de plateau.",
        "Fashion Show : chacun compose son look avec ses achats (une dernière pièce peut être achetée), puis on vote pour son look préféré. On ne peut pas voter pour soi-même."
      ]
    },

    dossiers: [
      { nom: 'Règle du jeu', fichier: 'catwalk-regle.pdf', format: 'PDF' }
    ]
  }

];