/* Le jeu de plateau en ligne */
/* ne s'exécute que si la page contient le jeu (#jeu) */
const jeuZone = document.getElementById('jeu');

if (jeuZone) {

  /* ============ RÉGLAGES DU JEU (à adapter à ton vrai plateau) ============ */

  /* numéro de la dernière case (la case 0 est le départ) */
  const DERNIERE = 28;

  /* nombre de cases par ligne du plateau */
  const COLONNES = 7;

  /* les cases spéciales : numéro de case → ce qui se passe
     type : bonus, malus, rejoue ou passe (sert à la couleur et au symbole)
     deplace : nombre de cases à avancer (+) ou reculer (-)
     rejoue : true = le joueur relance le dé
     passe : true = le joueur passe son prochain tour */
  const EVENEMENTS = {
    4:  { type: 'bonus',  texte: 'Coup de cœur du jury : avance de 2 cases.',            deplace: 2 },
    7:  { type: 'malus',  texte: 'Couture qui craque : recule de 2 cases.',              deplace: -2 },
    10: { type: 'rejoue', texte: 'Séance photo : rejoue !',                              rejoue: true },
    13: { type: 'passe',  texte: 'Retard au défilé : passe ton prochain tour.',          passe: true },
    16: { type: 'bonus',  texte: 'Une rédactrice en chef te remarque : avance de 3 cases.', deplace: 3 },
    19: { type: 'malus',  texte: 'Tissu introuvable : recule de 3 cases.',               deplace: -3 },
    22: { type: 'rejoue', texte: 'Essayage réussi : rejoue !',                           rejoue: true },
    24: { type: 'passe',  texte: 'Retouche de dernière minute : passe ton prochain tour.', passe: true },
    26: { type: 'malus',  texte: 'Look critiqué : recule de 4 cases.',                   deplace: -4 }
  };

  /* le petit signe affiché sur chaque type de case */
  const SYMBOLES = { bonus: '+', malus: '–', rejoue: '↻', passe: '✕' };

  /* la couleur des pions (jusqu'à 4 joueurs) */
  const COULEURS = ['#111111', '#c9bfae', '#8a8577', '#ffffff'];

  /* ============ LES ZONES DE LA PAGE ============ */
  const plateau = document.getElementById('jeu-plateau');
  const tour = document.getElementById('jeu-tour');
  const de = document.getElementById('jeu-de');
  const boutonLancer = document.getElementById('jeu-lancer');
  const boutonDemarrer = document.getElementById('jeu-demarrer');
  const choixNombre = document.getElementById('jeu-nb');
  const message = document.getElementById('jeu-message');

  /* ============ L'ÉTAT DE LA PARTIE ============ */
  let joueurs = [];      /* chaque joueur : nom, position, couleur, passe */
  let courant = 0;       /* numéro du joueur dont c'est le tour */
  let fini = false;      /* true quand quelqu'un a gagné */

  /* ============ DESSINER LE PLATEAU ============ */
  /* le parcours est en serpentin : une ligne vers la droite, la suivante vers la gauche */
  function dessiner() {
    plateau.style.gridTemplateColumns = `repeat(${COLONNES}, 1fr)`;
    plateau.innerHTML = '';

    for (let i = 0; i <= DERNIERE; i++) {
      const ligne = Math.floor(i / COLONNES);
      let colonne = i % COLONNES;
      if (ligne % 2 === 1) { colonne = COLONNES - 1 - colonne; }

      const ev = EVENEMENTS[i];
      const caseEl = document.createElement('div');
      caseEl.className = 'case';
      if (ev) { caseEl.classList.add('case-' + ev.type); caseEl.title = ev.texte; }
      if (i === 0) { caseEl.classList.add('case-bord'); }
      if (i === DERNIERE) { caseEl.classList.add('case-bord'); }
      caseEl.style.gridRow = ligne + 1;
      caseEl.style.gridColumn = colonne + 1;

      /* le texte de la case : Départ, Arrivée, ou son numéro (+ symbole) */
      let etiquette = i;
      if (i === 0) { etiquette = 'Départ'; }
      if (i === DERNIERE) { etiquette = 'Fashion Week'; }

      /* les pions des joueurs qui sont sur cette case */
      const pions = joueurs
        .filter(function (j) { return j.pos === i; })
        .map(function (j) {
          return `<span class="pion" style="background:${j.couleur}" title="${j.nom}"></span>`;
        }).join('');

      caseEl.innerHTML = `
        <span class="case-haut">
          <span class="case-num">${etiquette}</span>
          <span class="case-symbole">${ev ? SYMBOLES[ev.type] : ''}</span>
        </span>
        <span class="case-pions">${pions}</span>`;

      plateau.appendChild(caseEl);
    }

    /* texte « Au tour de... » */
    if (joueurs.length > 0) {
      const j = joueurs[courant];
      tour.innerHTML = fini
        ? `<span class="pion" style="background:${j.couleur}"></span> ${j.nom} a gagné !`
        : `<span class="pion" style="background:${j.couleur}"></span> Au tour de ${j.nom}`;
    }

    boutonLancer.disabled = fini;
    boutonLancer.textContent = fini ? 'Partie terminée' : 'Lancer le dé';
  }

  /* ============ PASSER AU JOUEUR SUIVANT ============ */
  function joueurSuivant() {
    courant = (courant + 1) % joueurs.length;
    /* si le joueur doit passer son tour, on le saute (une seule fois) */
    let texte = '';
    while (joueurs[courant].passe) {
      joueurs[courant].passe = false;
      texte += ` ${joueurs[courant].nom} passe son tour.`;
      courant = (courant + 1) % joueurs.length;
    }
    return texte;
  }

  /* ============ UN TOUR DE JEU ============ */
  function lancer() {
    if (fini || joueurs.length === 0) { return; }

    const j = joueurs[courant];
    const valeur = Math.floor(Math.random() * 6) + 1;

    /* petite animation du dé */
    de.textContent = valeur;
    de.classList.remove('lance');
    void de.offsetWidth;            /* relance l'animation */
    de.classList.add('lance');

    let texte = `${j.nom} fait ${valeur}.`;
    let rejoue = false;

    /* le joueur avance (sans dépasser la dernière case) */
    j.pos = Math.min(j.pos + valeur, DERNIERE);

    /* effet de la case d'arrivée (un seul effet par tour) */
    const ev = EVENEMENTS[j.pos];
    if (ev && j.pos !== DERNIERE) {
      texte += ' ' + ev.texte;
      if (ev.deplace) { j.pos = Math.max(0, Math.min(j.pos + ev.deplace, DERNIERE)); }
      if (ev.rejoue) { rejoue = true; }
      if (ev.passe) { j.passe = true; }
    }

    /* victoire ? */
    if (j.pos === DERNIERE) {
      fini = true;
      texte += ` ${j.nom} arrive à la Fashion Week : victoire !`;
    } else if (!rejoue) {
      texte += joueurSuivant();
    }

    message.textContent = texte;
    dessiner();
  }

  /* ============ NOUVELLE PARTIE ============ */
  function demarrer() {
    const nombre = parseInt(choixNombre.value, 10);
    joueurs = [];
    for (let i = 0; i < nombre; i++) {
      joueurs.push({ nom: 'Joueur ' + (i + 1), pos: 0, couleur: COULEURS[i], passe: false });
    }
    courant = 0;
    fini = false;
    de.textContent = '–';
    message.textContent = 'Lance le dé pour commencer !';
    dessiner();
  }

  /* ============ LES BOUTONS ============ */
  boutonLancer.addEventListener('click', lancer);
  boutonDemarrer.addEventListener('click', demarrer);

  /* la partie démarre toute seule à l'ouverture de la page */
  demarrer();
}