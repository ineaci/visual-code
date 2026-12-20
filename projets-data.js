js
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

    /* Galerie principale (le titre de la section est personnalisable) */
    titrePhotos: 'Visuels',
    photos: [
      { src: 'images/projets/heritage/visuel1.jpg', legende: 'Page d\'accueil' },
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
      { nom: 'Voir le site Heritage', url: 'https://exemple.com',        format: 'Site web' },
      { nom: 'Maquettes sur Figma',   url: 'https://www.figma.com/',     format: 'Figma' }
    ],

    /* Fichiers à télécharger */
    dossiers: [
      { nom: 'Dossier de recherche', fichier: 'dossiers/heritage-recherche.pdf', format: 'PDF' }
    ]
  },

  /* Projet 2 : le jeu de société */
  {
    id: 'jeu-de-societe',
    titre: 'Titre de ton jeu',            /* à remplacer par le vrai nom du jeu */
    origine: 'fac',
    type: 'Jeu de société',
    annee: '2026',
    image: 'images/projets/jeu/couverture.jpg',
    resume: "Un jeu de plateau de parcours autour du monde de la mode.",

    intro: [
      "Un jeu de plateau où la mode devient un parcours.",
      "Création d'un jeu de société sur le thème de la mode, réalisé à la fac : un jeu de plateau de parcours. (À remplacer par ton texte : le concept, le public visé, ta démarche.)",
      "Tu peux découvrir le matériel en images, puis jouer directement ici."
    ],

    titrePhotos: 'Le jeu en images',
    photos: [
      { src: 'images/projets/jeu/plateau.jpg', legende: 'Le plateau' },
      { src: 'images/projets/jeu/cartes.jpg',  legende: 'Les cartes' },
      { src: 'images/projets/jeu/pions.jpg',   legende: 'Les pions' }
    ],

    /* Active le jeu en ligne. "regles" : les phrases affichées sous le plateau */
    jeu: {
      regles: [
        "Chaque joueur lance le dé à son tour et avance du nombre de cases obtenu.",
        "Les cases + te font avancer, les cases – te font reculer.",
        "La case ↻ te permet de rejouer, la case ✕ te fait passer ton prochain tour.",
        "Le premier arrivé à la Fashion Week a gagné."
      ]
    },

    dossiers: [
      { nom: 'Règle du jeu', fichier: 'dossiers/jeu-regle.pdf', format: 'PDF' }
    ]
  }

];