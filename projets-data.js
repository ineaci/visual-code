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
 
  /* Projet 1 : Heritage */
  {
    id: 'heritage',                       /* identifiant unique, utilisé dans l'adresse */
    titre: 'Heritage',
    origine: 'fac',
    type: 'Web design',
    annee: '2026',                        /* à corriger si besoin */
    image: 'images/projets/heritage/couverture.jpg',
    resume: "Projet tutoré : un site web consacré au vêtement provençal.",
 
    /* Texte d'introduction : le premier paragraphe est l'accroche */
    intro: [
      "Un site web pour raconter le vêtement provençal.",
      "Heritage est un projet tutoré réalisé à la fac : la création d'un site web dédié au vêtement provençal, de la recherche à la maquette. (À remplacer par ton texte : le contexte, ton rôle, l'équipe.)",
      "Ici, tu retrouves les visuels, les maquettes de recherche, les liens du projet et les dossiers à télécharger."
    ],
 
    titrePhotos: 'Visuels',
    photos: [
      { src: 'images/projets/heritage/visuel1.jpg', legende: "Page d'accueil" },
      { src: 'images/projets/heritage/visuel2.jpg', legende: '' },
      { src: 'images/projets/heritage/visuel3.jpg', legende: '' }
    ],
 
    /* Deuxième galerie, facultative : maquettes de recherche. Mets [] pour la retirer */
    maquettes: [
      { src: 'images/projets/heritage/maquette1.jpg', legende: 'Recherches' },
      { src: 'images/projets/heritage/maquette2.jpg', legende: '' }
    ],
 
    /* Liens externes : remplace les adresses par les vraies. Mets [] pour retirer */
    liens: [
      { nom: 'Voir le site Heritage', url: 'https://exemple.com',    format: 'Site web' },
      { nom: 'Maquettes sur Figma',   url: 'https://www.figma.com/', format: 'Figma' }
    ],
 
    dossiers: [
      { nom: 'Dossier de recherche', fichier: 'dossiers/heritage-recherche.pdf', format: 'PDF' }
    ]
  },
 
  /* Projet 2 : Catwalk, le jeu de société */
  {
    id: 'catwalk',
    titre: 'Catwalk',
    origine: 'fac',
    type: 'Jeu de société',
    annee: '2026',
    image: 'images/projets/jeu/couverture.jpg',
    resume: "Un jeu de plateau de parcours : achète, découvre la culture mode et élis l'icône de la partie.",
 
    intro: [
      "Parcours le plateau, compose ta garde-robe et défile.",
      "Catwalk est un jeu de société sur le thème de la mode, créé à la fac : un jeu de plateau de parcours pour 2 à 6 joueurs, dès 12 ans, qui dure 30 à 40 minutes. On y achète des vêtements et des accessoires, on découvre des anecdotes sur la culture de la mode, puis chacun compose un look complet. Les autres joueurs votent pour élire l'icône de la partie.",
      "Découvre les cartes en images, puis joue directement ici."
    ],
 
    titrePhotos: 'Le plateau et les cartes',
    photos: [
      { src: 'images/projets/jeu/plateau.jpg',       legende: 'Le plateau' },
      { src: 'images/projets/jeu/cartes/haut01.jpg', legende: 'Carte Haut' },
      { src: 'images/projets/jeu/cartes/bas01.jpg',  legende: 'Carte Bas' },
      { src: 'images/projets/jeu/cartes/acc07.jpg',  legende: 'Carte Accessoire' },
      { src: 'images/projets/jeu/cartes/haut08.jpg', legende: '' },
      { src: 'images/projets/jeu/cartes/bas06.jpg',  legende: '' },
      { src: 'images/projets/jeu/cartes/acc11.jpg',  legende: '' }
    ],
 
    /* Active le jeu en ligne. "regles" : résumé affiché sous le jeu */
    jeu: {
      regles: [
        "Chaque joueur reçoit 100 Fashion Coins (FC) et place son pion sur la case Départ.",
        "À son tour, on lance le dé, on avance, et on réalise l'action de la case : achat de vêtement, achat d'accessoire, Culture Mode, Frip ou Flop, ou Argent.",
        "Chaque passage par la case Départ rapporte 20 FC.",
        "La partie s'arrête quand tous les joueurs ont fait deux tours de plateau.",
        "Fashion Show : chacun compose son look avec ses achats (une dernière pièce peut être achetée), puis on vote pour son look préféré. On ne peut pas voter pour soi-même."
      ]
    },
 
    dossiers: [
      { nom: 'Règle du jeu', fichier: 'dossiers/catwalk-regle.pdf', format: 'PDF' }
    ]
  }
 
];