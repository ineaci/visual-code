/* ============================================ */
/* CATWALK : le jeu de plateau en ligne         */
/* ne s'exécute que si la page contient #jeu   */
/* ============================================ */
const jeuZone = document.getElementById('jeu');

if (jeuZone) { (function () {

  /* ================================================ */
  /* RÉGLAGES (tout ce que tu peux modifier est ici)  */
  /* ================================================ */

  /* dossier où sont rangées les images des cartes */
  const DOSSIER_CARTES = 'images/catwalk-';
  /* images des billets : billet-50.jpg, billet-20.jpg, billet-5.jpg dans ce dossier */
  const DOSSIER_BILLETS = 'images/catwalk-billet-';

  const ARGENT_DEPART = 100;   /* Fashion Coins (FC) reçus au début */
  const BONUS_DEPART = 20;     /* FC reçus à chaque passage par la case Départ */
  const TOURS_TOTAL = 2;       /* nombre de tours de plateau avant le Fashion Show */

  /* image du vrai plateau */
  const IMAGE_PLATEAU = 'images/catwalk-plateau.jpg';

  /* les 24 cases du plateau, dans l'ordre du parcours (sens inverse des aiguilles d'une montre),
     en partant de la case Départ en bas à gauche. Format : "type|nom de la case"
     types :
       depart        = case Départ
       achat         = case « achat » (verte) : on peut acheter un haut, un bas ou un accessoire
       culture       = on pioche une carte Culture Mode
       frip          = on pioche une carte Frip ou Flop
       gratuit-haut  = on pioche un haut gratuit
       gratuit-bas   = on pioche un bas gratuit
       gratuit-acc   = on pioche un accessoire gratuit
       rien          = case sans effet (les rues)
       "+50" ou "-50" = case Argent : on reçoit / on donne ce montant à la banque */
  const PLATEAU = [
    /* côté bas, vers la droite */
    'depart|À vos dressing', 'achat|Achat', 'rien|Boulevard Chanel', 'culture|Culture', 'rien|Place Wintour', 'rien|Avenue Vinted',
    /* coin bas droite */
    'frip|Frip ou Flop',
    /* côté droit, vers le haut */
    'rien|Rue Coco', 'gratuit-acc|Avenue Birkin', 'culture|Culture', 'rien|Place Schiaparelli', '-50|Tu as acheté de la fast fashion',
    /* coin haut droite */
    'frip|Frip ou Flop',
    /* côté haut, vers la gauche */
    'gratuit-haut|Avenue Emmaüs', 'achat|Achat', 'culture|Culture', 'rien|Rue Christian', 'rien|Rue Blazy',
    /* coin haut gauche */
    'frip|Frip ou Flop',
    /* côté gauche, vers le bas */
    "rien|Rue de l'Escarpin", 'achat|Achat', 'culture|Culture', 'gratuit-bas|Place Levis', '+50|Tu as gagné un concours de mode'
  ];

  /* couleur des 6 pions */
  const COULEURS = ['#c75454', '#111111', '#e6a15c', '#6f8f78', '#7d6aa8', '#4f7fa8'];

  /* prix de chaque carte, dans l'ordre des images haut01.jpg, haut02.jpg... */
  const PRIX = {
    haut: [25, 25, 20, 25, 20, 25, 25, 25, 20, 20, 20, 20, 20],
    bas:  [15, 25, 25, 15, 15, 25, 20, 25, 20, 15, 20],
    acc:  [10, 20, 15, 25, 10, 15, 40, 20, 15, 15, 30, 20, 25, 20, 30, 25, 20, 25]
  };

  const NOMS_CAT = { haut: 'Haut', bas: 'Bas', acc: 'Accessoire' };

  /* les 20 cartes Culture Mode */
  const CULTURE = [
    ['La petite robe noire', "En 1926, Coco Chanel popularise la petite robe noire grâce à une création publiée dans le magazine Vogue. À l'époque, le noir est encore fortement associé au deuil. Elle en fait une pièce élégante et intemporelle."],
    ['Birkin', "Le sac Birkin d'Hermès est né d'une rencontre entre Jane Birkin et Jean-Louis Dumas, alors dirigeant de la maison, dans un avion en 1984. Jane Birkin lui aurait expliqué qu'elle ne trouvait pas de sac suffisamment pratique."],
    ['Minijupe', "Dans les années 1960, Mary Quant popularise la minijupe. Elle devient rapidement un symbole de jeunesse, de liberté et d'émancipation féminine."],
    ['Le jean', "Le jean était à l'origine un vêtement de travail conçu pour être résistant. Breveté en 1873 par Levi Strauss et Jacob Davis, il est ensuite devenu un incontournable de la mode mondiale."],
    ['Le saviez-vous ?', "La haute couture est une appellation protégée en France. Une maison ne peut pas simplement se déclarer maison de haute couture : elle doit répondre à des critères précis et être reconnue par une commission officielle."],
    ['Christian Dior', "En 1947, Christian Dior présente sa première collection, surnommée le « New Look ». Taille marquée, épaules douces et jupes volumineuses : cette silhouette révolutionne la mode de l'après-guerre."],
    ['Yves Saint Laurent', "En 1966, Yves Saint Laurent lance le smoking pour femme. Il détourne une pièce traditionnellement masculine pour proposer une nouvelle vision de l'élégance féminine."],
    ['Le défilé', "Les défilés ne servent pas uniquement à présenter des vêtements. Ils permettent aux créateurs de raconter une histoire, de transmettre une vision artistique et de mettre en scène leur univers."],
    ['Le style punk', "Dans les années 1970, le mouvement punk utilise la mode comme moyen de rébellion. Vêtements déchirés, épingles à nourrice, cuir et slogans provocateurs deviennent des symboles de contestation."],
    ['Le hip-hop', "Dans les années 1980 et 1990, la culture hip-hop influence profondément la mode : vêtements amples, baskets, survêtements, bijoux imposants et marques sportswear deviennent des éléments identitaires."],
    ['Style Y2K', "Le style Y2K s'inspire de l'esthétique de la fin des années 1990 et du début des années 2000. Strass, lunettes colorées, tailles basses, mini-sacs et matières brillantes caractérisent cette tendance."],
    ['Drame du Rana Plaza', "Le 24 avril 2013, un immeuble abritant plusieurs ateliers textiles s'effondre au Bangladesh. La catastrophe fait 1 134 morts et met en lumière les conditions de travail dangereuses de nombreux ouvriers du textile."],
    ['Upcycling', "L'upcycling, ou surcyclage, consiste à transformer des vêtements ou matériaux existants pour créer de nouvelles pièces, souvent avec une valeur esthétique ajoutée. Une vieille chemise peut ainsi devenir un sac ou une jupe !"],
    ['Le talon haut', "Les talons hauts ont longtemps été portés par les hommes, notamment dans les milieux aristocratiques européens. Leur association à la féminité s'est construite progressivement au fil de l'histoire."],
    ['Invendus', "Certaines grandes maisons de luxe ont détruit leurs invendus pour éviter qu'ils soient vendus à prix réduit et préserver leur image d'exclusivité. En France, une loi entrée en vigueur en 2022 interdit notamment la destruction des invendus non alimentaires."],
    ['Vintage', "Autrefois associée aux petits budgets, la seconde main est devenue un marché très convoité. Certaines pièces de créateurs anciennes sont aujourd'hui collectionnées et revendues à des prix considérables."],
    ['Le sac Balenciaga', "En 2017, Balenciaga présente un sac ressemblant fortement au sac bleu de courses IKEA, vendu quelques centimes. Cette version coûte plusieurs centaines d'euros. Cette création joue volontairement avec les frontières entre objet banal, provocation et désir de luxe."],
    ['Logos', "Dans les années 1990 et 2000, les logos deviennent des signes de richesse et d'appartenance sociale. Aujourd'hui, le « quiet luxury » privilégie au contraire un luxe discret, sans logos apparents."],
    ['Rihanna', "En 2015, Rihanna apparaît au Met Gala dans une immense robe jaune créée par le styliste chinois Guo Pei. Sa traîne spectaculaire devient virale sur Internet et transforme cette apparition en moment emblématique de l'histoire récente du tapis rouge."],
    ['Smoking', "En 1966, Yves Saint Laurent présente son célèbre smoking pour femme. À une époque où le costume masculin symbolise le pouvoir et l'autorité, il propose aux femmes de s'approprier cette silhouette. Le vêtement devient un symbole d'émancipation."]
  ].map(function (c) { return { titre: c[0], texte: c[1] }; });

  /* les 15 cartes Frip ou Flop
     frip : achat = on pioche une carte de cette catégorie et on la paie "prix" ; gratuit = on la prend gratuitement
     flop : on paie "paie" à la banque */
  const FRIP_FLOP = [
    { type: 'frip', titre: 'Pépite vintage',   texte: 'Tu déniches une veste vintage en parfait état.',            cat: 'haut', prix: 5 },
    { type: 'frip', titre: 'Seconde main',     texte: 'Tu déniches une pièce unique à prix mini.',                 cat: 'bas',  prix: 5 },
    { type: 'frip', titre: 'Vide dressing',    texte: "Une amie te donne un vêtement qu'elle ne porte plus.",      cat: 'acc',  prix: 0 },
    { type: 'frip', titre: 'Chiné',            texte: 'Tu trouves un accessoire rétro à prix cassé.',              cat: 'acc',  prix: 5 },
    { type: 'frip', titre: 'Trouvaille',       texte: 'Tu récupères une pièce tendance à petit prix.',             cat: 'bas',  prix: 5 },
    { type: 'frip', titre: 'Upcycling',        texte: 'Tu transformes un vieux vêtement en pièce originale.',      cat: 'haut', prix: 0 },
    { type: 'frip', titre: 'Upcycling',        texte: 'Tu transformes un vieux vêtement en pièce originale.',      cat: 'haut', prix: 0 },
    { type: 'flop', titre: 'Achat compulsif',  texte: "Tu as craqué pour un vêtement dont tu n'avais pas besoin.", paie: 15 },
    { type: 'flop', titre: 'Achat compulsif',  texte: "Tu as craqué pour un vêtement dont tu n'avais pas besoin.", paie: 15 },
    { type: 'flop', titre: 'Panier rempli',    texte: 'Tu as acheté trop de vêtements pendant les soldes.',        paie: 20 },
    { type: 'flop', titre: 'Passé de mode',    texte: 'Ta nouvelle pièce est déjà passée de mode.',                paie: 10 },
    { type: 'flop', titre: 'Livraison Xpress', texte: 'Tu as payé un supplément pour recevoir ton colis plus vite.', paie: 5 },
    { type: 'flop', titre: 'Arnaque en ligne', texte: 'Ton vêtement ne ressemble pas du tout à la photo.',         paie: 15 },
    { type: 'flop', titre: 'Fast fashion',     texte: 'Tu as acheté plusieurs vêtements à bas prix, mais ils se sont abîmés rapidement.', paie: 20 },
    { type: 'flop', titre: 'Greenwashing',     texte: 'Tu as payé plus cher pour un vêtement présenté comme écologique, sans réelle garantie.', paie: 15 }
  ];

  /* ================================================ */
  /* OUTILS                                           */
  /* ================================================ */

  /* mélange une liste au hasard */
  function melanger(liste) {
    const l = liste.slice();
    for (let i = l.length - 1; i > 0; i--) {
      const k = Math.floor(Math.random() * (i + 1));
      const tmp = l[i]; l[i] = l[k]; l[k] = tmp;
    }
    return l;
  }

  /* évite qu'un nom tapé par un joueur casse la page */
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* fabrique la liste des cartes d'une catégorie (haut, bas, acc) */
  function creerCartes(cat) {
    return PRIX[cat].map(function (prix, i) {
      const id = cat + String(i + 1).padStart(2, '0');
      return { id: id, cat: cat, prix: prix, img: DOSSIER_CARTES + id + '.jpg' };
    });
  }

  /* lit une case du plateau : renvoie { type, montant } */
  function lireCase(c) {
    const morceaux = c.split('|');
    const t = morceaux[0];
    const nom = morceaux[1] || '';
    if (t[0] === '+' || t[0] === '-') { return { type: 'argent', montant: parseInt(t, 10), nom: nom }; }
    return { type: t, montant: 0, nom: nom };
  }

  const NOM_CASE = {
    depart: 'Départ', vetement: 'Achat vêtement', haut: 'Achat haut', bas: 'Achat bas', accessoire: 'Achat accessoire',
    culture: 'Culture mode', frip: 'Frip ou Flop', argent: 'Argent'
  };
  const COURT_CASE = {
    depart: 'Départ', vetement: 'Vêtement', accessoire: 'Access.',
    culture: 'Culture', frip: 'Frip ou Flop'
  };

  /* position (ligne, colonne) d'une case sur le plateau 7 x 7 :
     départ en bas à gauche, puis vers la droite, remontée à droite, haut vers la gauche, descente à gauche */
  function coord(i) {
    if (i <= 6) { return [6, i]; }
    if (i <= 12) { return [12 - i, 6]; }
    if (i <= 18) { return [0, 18 - i]; }
    return [i - 18, 0];
  }

  /* ================================================ */
  /* L'ÉTAT DE LA PARTIE                              */
  /* ================================================ */
  let joueurs = [];        /* nom, couleur, pos, tours, argent, haut[], bas[], acc[], fini, look[] */
  let courant = 0;         /* numéro du joueur dont c'est le tour */
  let piles = {};          /* les pioches : haut, bas, acc, culture, frip */
  let phase = 'reglage';   /* reglage, jeu, show */
  let attente = null;      /* ce que le joueur doit faire (acheter, lire une carte...) */
  let de = null;           /* dernier résultat du dé */
  let message = '';        /* phrase affichée sous le plateau */
  let show = null;         /* l'état du Fashion Show */

  /* pioche la première carte ; renvoie null si la pioche est vide */
  function piocher(nom) { return piles[nom].length ? piles[nom].shift() : null; }
  /* remet une carte sous la pioche */
  function remettre(nom, carte) { piles[nom].push(carte); }

  /* ================================================ */
  /* DÉROULEMENT D'UN TOUR                            */
  /* ================================================ */

  function demarrer() {
    const nb = parseInt(jeuZone.querySelector('#jeu-nb').value, 10);
    joueurs = [];
    for (let i = 0; i < nb; i++) {
      const saisi = jeuZone.querySelector('#jeu-nom-' + i).value.trim();
      joueurs.push({
        nom: saisi || 'Joueur ' + (i + 1), couleur: COULEURS[i],
        pos: 0, tours: 0, argent: ARGENT_DEPART,
        haut: [], bas: [], acc: [], fini: false, look: []
      });
    }
    piles = {
      haut: melanger(creerCartes('haut')),
      bas: melanger(creerCartes('bas')),
      acc: melanger(creerCartes('acc')),
      culture: melanger(CULTURE),
      frip: melanger(FRIP_FLOP)
    };
    courant = 0; phase = 'jeu'; attente = null; de = null; show = null;
    message = 'Lance le dé pour commencer !';
  }

  function lancer() {
    const j = joueurs[courant];
    de = 1 + Math.floor(Math.random() * 6);
    let texte = `${j.nom} fait ${de}.`;

    let nouvelle = j.pos + de;
    if (nouvelle >= PLATEAU.length) {
      nouvelle -= PLATEAU.length;
      j.tours++;
      j.argent += BONUS_DEPART;
      texte += ` Passage par la case Départ : +${BONUS_DEPART} FC.`;
    }
    j.pos = nouvelle;
    if (j.tours >= TOURS_TOTAL) {
      j.fini = true;
      texte += ` ${j.nom} a terminé ses ${TOURS_TOTAL} tours !`;
    }
    const arrivee = lireCase(PLATEAU[j.pos]);
    message = texte + (arrivee.nom && arrivee.type !== 'argent' ? ` Case « ${arrivee.nom} ».` : '');
    resoudreCase(j, arrivee);
  }

  /* ce qui se passe quand on arrive sur une case */
  function resoudreCase(j, c) {
    if (c.type === 'depart') {
      attente = { genre: 'info', texte: 'Tu es sur la case Départ.' };

    } else if (c.type === 'argent') {
      const avant = j.argent;
      j.argent = Math.max(0, j.argent + c.montant);
      const reel = j.argent - avant;
      attente = { genre: 'info', texte: reel >= 0 ? `${c.nom || 'Case Argent'} : tu gagnes ${reel} FC.` : `${c.nom || 'Case Argent'} : tu perds ${-reel} FC.` };

    } else if (c.type === 'culture') {
      const carte = piocher('culture');
      remettre('culture', carte);        /* les cartes Culture se rejouent en boucle */
      attente = { genre: 'culture', carte: carte };

    } else if (c.type === 'achat') {
      attente = { genre: 'choix' };      /* le joueur choisit : haut, bas ou accessoire */

    } else if (c.type === 'gratuit-haut') {
      proposerAchat('haut', 0, 'case');

    } else if (c.type === 'gratuit-bas') {
      proposerAchat('bas', 0, 'case');

    } else if (c.type === 'gratuit-acc') {
      proposerAchat('acc', 0, 'case');

    } else if (c.type === 'rien') {
      /* case sans achat ni action : on passe directement au joueur suivant */
      const avant = message;
      finTour();
      message = avant + ' Aucune action sur cette case.';

    } else if (c.type === 'frip') {
      const carte = piocher('frip');
      remettre('frip', carte);
      if (carte.type === 'flop') {
        const paye = Math.min(j.argent, carte.paie);
        j.argent -= paye;
        attente = { genre: 'flop', carte: carte, paye: paye };
      } else {
        attente = { genre: 'frip', carte: carte };
      }
    }
  }

  /* pioche une carte d'une catégorie et propose de l'acheter
     prix : null = prix de la carte ; sinon prix réduit (0 = gratuit) */
  function proposerAchat(cat, prix, source) {
    const carte = piocher(cat);
    if (!carte) {
      attente = { genre: 'info', texte: `Il n'y a plus de carte ${NOMS_CAT[cat].toLowerCase()} dans la pioche.` };
      return;
    }
    attente = { genre: 'achat', carte: carte, prix: prix === null ? carte.prix : prix, source: source };
  }

  function acheter() {
    const j = joueurs[courant];
    if (!attente || attente.genre !== 'achat' || j.argent < attente.prix) { return; }
    j.argent -= attente.prix;
    j[attente.carte.cat].push(attente.carte);
    message = `${j.nom} ajoute une carte à sa garde-robe.`;
    finTour();
  }

  function refuser() {
    if (!attente || attente.genre !== 'achat') { return; }
    remettre(attente.carte.cat, attente.carte);    /* la carte retourne sous la pioche */
    message = `${joueurs[courant].nom} garde son argent.`;
    finTour();
  }

  /* fin du tour : joueur suivant, ou début du Fashion Show */
  function finTour() {
    attente = null;
    if (joueurs.every(function (j) { return j.fini; })) {
      commencerShow();
      return;
    }
    do { courant = (courant + 1) % joueurs.length; } while (joueurs[courant].fini);
    message = '';
  }

  /* ================================================ */
  /* LE FASHION SHOW                                  */
  /* étapes : intro > dernier (achat) > look > defile > vote > resultat */
  /* ================================================ */
  function commencerShow() {
    phase = 'show';
    show = { etape: 'intro', i: 0, carte: null, votes: [], candidats: joueurs.map(function (j, k) { return k; }), gagnants: [] };
  }

  function nouvelleEtape(etape) { show.etape = etape; show.i = 0; show.carte = null; }

  function suivantShow() {
    show.i++;
    show.carte = null;
    if (show.i < joueurs.length) { return; }
    if (show.etape === 'dernier') { nouvelleEtape('look'); }
    else if (show.etape === 'look') { nouvelleEtape('defile'); }
  }

  /* compte les votes une fois que tout le monde a voté */
  function compterVotes() {
    const total = joueurs.map(function () { return 0; });
    show.votes.forEach(function (v) { total[v]++; });
    const max = Math.max.apply(null, show.candidats.map(function (k) { return total[k]; }));
    show.total = total;
    show.gagnants = show.candidats.filter(function (k) { return total[k] === max; });
    show.etape = 'resultat';
  }

  /* ================================================ */
  /* AFFICHAGE                                        */
  /* ================================================ */

  function htmlCarte(c, classe) {
    return `<img class="jeu-carte ${classe || ''}" src="${c.img}" alt="Carte ${NOMS_CAT[c.cat]} à ${c.prix} FC">`;
  }

  function htmlCarteTexte(carte, genre) {
    return `<div class="jeu-carte-texte jeu-carte-${genre}">
              <h4>${esc(carte.titre)}</h4>
              <p>${esc(carte.texte)}</p>
            </div>`;
  }

  /* le plateau : l'image de ton vrai plateau, avec une grille invisible par-dessus pour poser les pions */
  function htmlPlateau() {
    let cases = '';
    PLATEAU.forEach(function (brut, i) {
      const c = lireCase(brut);
      const rc = coord(i);
      const pions = joueurs.filter(function (j) { return j.pos === i; }).map(function (j) {
        return `<span class="jeu-pion" style="background:${j.couleur}" title="${esc(j.nom)}"></span>`;
      }).join('');
      const actif = (phase === 'jeu' && joueurs[courant].pos === i) ? ' jeu-case-actif' : '';
      cases += `<div class="jeu-case${actif}" style="grid-row:${rc[0] + 1};grid-column:${rc[1] + 1}" title="${esc(c.nom || NOM_CASE[c.type])}">
                  <span class="jeu-pions">${pions}</span>
                </div>`;
    });
    return `<div class="jeu-plateau" style="background-image:url('${IMAGE_PLATEAU}')">${cases}</div>`;
  }

  /* le portefeuille d'un joueur, dessiné avec les images des billets (50, 20 et 5 FC) */
  function htmlBillets(montant) {
    let reste = montant;
    let h = '';
    [50, 20, 5].forEach(function (valeur) {
      const n = Math.floor(reste / valeur);
      reste -= n * valeur;
      if (n > 0) {
        h += `<span style="display:inline-flex;align-items:center;gap:4px;margin:6px 10px 0 0">
                <img src="${DOSSIER_BILLETS}${valeur}.jpg" alt="Billet de ${valeur} FC" style="width:46px;height:auto;border:1px solid #6b665e">
                <strong>×${n}</strong>
              </span>`;
      }
    });
    if (reste > 0) { h += `<span style="margin-top:6px">+ ${reste} FC</span>`; }
    return h || '<em>Plus un seul billet</em>';
  }

  /* la liste des joueurs : argent, tours, garde-robe */
  function htmlJoueurs() {
    return `<div class="jeu-joueurs">${joueurs.map(function (j, k) {
      const mini = j.haut.concat(j.bas, j.acc).map(function (c) {
        return `<img src="${c.img}" alt="">`;
      }).join('');
      const actif = (phase === 'jeu' && k === courant) ? ' actif' : '';
      return `<div class="jeu-joueur${actif}">
                <div class="jeu-joueur-tete">
                  <span class="jeu-pion" style="background:${j.couleur}"></span>
                  <strong>${esc(j.nom)}</strong>
                  <span class="jeu-argent">${j.argent} FC</span>
                </div>
                <div class="jeu-billets" style="display:flex;flex-wrap:wrap;align-items:center">${htmlBillets(j.argent)}</div>
                <small>${j.fini ? 'Plateau terminé' : 'Tour ' + Math.min(j.tours + 1, TOURS_TOTAL) + ' / ' + TOURS_TOTAL} · ${j.haut.length + j.bas.length + j.acc.length} carte(s)</small>
                <div class="jeu-mini">${mini || '<em>Garde-robe vide</em>'}</div>
              </div>`;
    }).join('')}</div>`;
  }

  /* le panneau d'action pendant les tours de plateau */
  function htmlControle() {
    const j = joueurs[courant];
    let haut = '';

    if (!attente) {
      haut = `<div class="jeu-de ${de ? 'lance' : ''}">${de || '–'}</div>
              <button type="button" class="jeu-bouton" data-act="lancer">Lancer le dé</button>`;

    } else if (attente.genre === 'info') {
      haut = `<p class="jeu-texte">${attente.texte}</p>
              <button type="button" class="jeu-bouton" data-act="ok">Continuer</button>`;

    } else if (attente.genre === 'culture') {
      haut = `<p class="jeu-texte">Case Culture Mode</p>
              ${htmlCarteTexte(attente.carte, 'culture')}
              <button type="button" class="jeu-bouton" data-act="ok">Compris</button>`;

    } else if (attente.genre === 'choix') {
      haut = `<p class="jeu-texte">Case Achat : que veux-tu acheter ?</p>
              <div class="jeu-boutons">
                <button type="button" class="jeu-bouton" data-act="choisir" data-cat="haut">Un haut</button>
                <button type="button" class="jeu-bouton" data-act="choisir" data-cat="bas">Un bas</button>
                <button type="button" class="jeu-bouton" data-act="choisir" data-cat="acc">Un accessoire</button>
              </div>
              <button type="button" class="jeu-bouton jeu-bouton-clair" data-act="ok">Je n'achète rien</button>`;

    } else if (attente.genre === 'frip') {
      const c = attente.carte;
      const offre = c.prix === 0 ? `Pioche un ${NOMS_CAT[c.cat].toLowerCase()} gratuit.` : `Achète un ${NOMS_CAT[c.cat].toLowerCase()} pour ${c.prix} FC.`;
      haut = `<p class="jeu-texte"><strong>FRIP</strong> : une bonne affaire !</p>
              ${htmlCarteTexte(c, 'frip')}
              <p class="jeu-texte">${offre}</p>
              <button type="button" class="jeu-bouton" data-act="frip-piocher">Piocher la carte</button>`;

    } else if (attente.genre === 'flop') {
      const c = attente.carte;
      haut = `<p class="jeu-texte"><strong>FLOP</strong> : une mauvaise surprise !</p>
              ${htmlCarteTexte(c, 'flop')}
              <p class="jeu-texte">Tu paies ${attente.paye} FC à la banque${attente.paye < c.paie ? ' (tout ce qu\'il te reste)' : ''}.</p>
              <button type="button" class="jeu-bouton" data-act="ok">Continuer</button>`;

    } else if (attente.genre === 'achat') {
      const ok = j.argent >= attente.prix;
      const lib = attente.prix === 0 ? 'Prendre (gratuit)' : `Acheter · ${attente.prix} FC`;
      haut = `<div class="jeu-achat">
                ${htmlCarte(attente.carte)}
                <div>
                  <p class="jeu-texte">${NOMS_CAT[attente.carte.cat]} à ${attente.prix} FC${attente.prix !== attente.carte.prix ? ` <small>(prix normal ${attente.carte.prix} FC)</small>` : ''}</p>
                  <p class="jeu-texte">Tu as ${j.argent} FC.</p>
                  <div class="jeu-boutons">
                    <button type="button" class="jeu-bouton" data-act="acheter" ${ok ? '' : 'disabled'}>${ok ? lib : 'Pas assez de FC'}</button>
                    <button type="button" class="jeu-bouton jeu-bouton-clair" data-act="refuser">Passer</button>
                  </div>
                </div>
              </div>`;
    }
    return `<div class="jeu-controle">
              <p class="jeu-tour"><span class="jeu-pion" style="background:${j.couleur}"></span> Au tour de ${esc(j.nom)}</p>
              ${haut}
              <p class="jeu-message" aria-live="polite">${esc(message)}</p>
              <button type="button" class="jeu-lien" data-act="fin-anticipee">Passer directement au Fashion Show</button>
            </div>`;
  }

  /* le panneau du Fashion Show */
  function htmlShow() {
    const j = joueurs[show.i];
    let corps = '';

    if (show.etape === 'intro') {
      corps = `<p class="jeu-tour">Fin de la partie !</p>
               <p class="jeu-texte">Les ${TOURS_TOTAL} tours de plateau sont terminés. Place au <strong>Fashion Show</strong> :</p>
               <ol class="jeu-texte">
                 <li>chacun peut acheter une dernière pièce,</li>
                 <li>chacun compose son look avec ses achats,</li>
                 <li>on défile, puis on vote pour son look préféré.</li>
               </ol>
               <button type="button" class="jeu-bouton" data-act="show-commencer">Commencer le Fashion Show</button>`;

    } else if (show.etape === 'dernier') {
      let achat = '';
      if (show.carte) {
        const ok = j.argent >= show.carte.prix;
        achat = `<div class="jeu-achat">
                   ${htmlCarte(show.carte)}
                   <div class="jeu-boutons">
                     <button type="button" class="jeu-bouton" data-act="show-acheter" ${ok ? '' : 'disabled'}>${ok ? 'Acheter · ' + show.carte.prix + ' FC' : 'Pas assez de FC'}</button>
                     <button type="button" class="jeu-bouton jeu-bouton-clair" data-act="show-refuser">Reposer</button>
                   </div>
                 </div>`;
      } else {
        achat = `<div class="jeu-boutons">
                   <button type="button" class="jeu-bouton" data-act="show-piocher" data-cat="haut">Piocher un haut</button>
                   <button type="button" class="jeu-bouton" data-act="show-piocher" data-cat="bas">Piocher un bas</button>
                   <button type="button" class="jeu-bouton" data-act="show-piocher" data-cat="acc">Piocher un accessoire</button>
                 </div>
                 <button type="button" class="jeu-bouton jeu-bouton-clair" data-act="show-suivant">Je n'achète rien de plus</button>`;
      }
      corps = `<p class="jeu-tour">${esc(j.nom)} : une dernière pièce avant le défilé ?</p>
               <p class="jeu-texte">Tu as ${j.argent} FC. Une seule pièce, dans la limite de ton argent.</p>${achat}`;

    } else if (show.etape === 'look') {
      const toutes = j.haut.concat(j.bas, j.acc);
      const cartes = toutes.length
        ? toutes.map(function (c) {
            const choisi = j.look.indexOf(c.id) !== -1;
            return `<button type="button" class="jeu-choix ${choisi ? 'choisi' : ''}" data-act="look-toggle" data-id="${c.id}">${htmlCarte(c)}</button>`;
          }).join('')
        : '<p class="jeu-texte">Ta garde-robe est vide : tu défileras sans pièce !</p>';
      corps = `<p class="jeu-tour">${esc(j.nom)} : compose ton look</p>
               <p class="jeu-texte">Clique sur les cartes à porter (un haut, un bas et des accessoires).</p>
               <div class="jeu-garderobe">${cartes}</div>
               <button type="button" class="jeu-bouton" data-act="show-suivant">Valider mon look</button>`;

    } else if (show.etape === 'defile') {
      corps = `<p class="jeu-tour">Place au défilé !</p>
               <div class="jeu-defile">${joueurs.map(function (p) {
                 const cartes = p.haut.concat(p.bas, p.acc).filter(function (c) { return p.look.indexOf(c.id) !== -1; });
                 return `<div class="jeu-look">
                           <strong><span class="jeu-pion" style="background:${p.couleur}"></span> ${esc(p.nom)}</strong>
                           <div class="jeu-look-cartes">${cartes.map(function (c) { return htmlCarte(c); }).join('') || '<em>Look vide</em>'}</div>
                         </div>`;
               }).join('')}</div>
               <button type="button" class="jeu-bouton" data-act="vote-debut">Passer au vote</button>`;

    } else if (show.etape === 'vote') {
      const choix = show.candidats.filter(function (k) { return k !== show.i; }).map(function (k) {
        return `<button type="button" class="jeu-bouton" data-act="voter" data-k="${k}"><span class="jeu-pion" style="background:${joueurs[k].couleur}"></span> ${esc(joueurs[k].nom)}</button>`;
      }).join('');
      corps = `<p class="jeu-tour">${esc(j.nom)}, pour quel look votes-tu ?</p>
               <p class="jeu-texte">Il est interdit de voter pour soi-même.</p>
               <div class="jeu-boutons">${choix}</div>`;

    } else if (show.etape === 'resultat') {
      const lignes = show.candidats.map(function (k) {
        return `<li>${esc(joueurs[k].nom)} : ${show.total[k]} vote(s)</li>`;
      }).join('');
      let verdict;
      if (show.gagnants.length === 1) {
        verdict = `<p class="jeu-gagnant">${esc(joueurs[show.gagnants[0]].nom)} est l'icône de la partie !</p>`;
      } else {
        verdict = `<p class="jeu-gagnant">Égalité ! ${show.gagnants.map(function (k) { return esc(joueurs[k].nom); }).join(', ')} présentent une dernière fois leur look.</p>
                   <div class="jeu-boutons">
                     ${joueurs.length > 2 ? '<button type="button" class="jeu-bouton" data-act="departager">Départager par un nouveau vote</button>' : ''}
                     ${show.gagnants.map(function (k) { return `<button type="button" class="jeu-bouton jeu-bouton-clair" data-act="trancher" data-k="${k}">${esc(joueurs[k].nom)} est l'icône</button>`; }).join('')}
                   </div>`;
      }
      corps = `<ul class="jeu-scores">${lignes}</ul>${verdict}
               <button type="button" class="jeu-bouton jeu-bouton-clair" data-act="nouvelle">Nouvelle partie</button>`;
    }
    return `<div class="jeu-controle jeu-show">${corps}<p class="jeu-message" aria-live="polite">${esc(message)}</p></div>`;
  }

  /* l'écran de départ : nombre de joueurs et prénoms */
  function htmlReglage() {
    const champs = COULEURS.map(function (couleur, i) {
      return `<label class="jeu-nom ${i >= 2 ? 'cache' : ''}" id="jeu-ligne-${i}">
                <span class="jeu-pion" style="background:${couleur}"></span>
                <input type="text" id="jeu-nom-${i}" placeholder="Joueur ${i + 1}" maxlength="16">
              </label>`;
    }).join('');
    return `<div class="jeu-reglage">
              <p class="jeu-texte">2 à 6 joueurs sur le même écran. Chacun reçoit ${ARGENT_DEPART} Fashion Coins.</p>
              <div class="jeu-boutons">
                <label for="jeu-nb">Joueurs</label>
                <select id="jeu-nb">
                  <option value="2">2</option><option value="3">3</option><option value="4">4</option>
                  <option value="5">5</option><option value="6">6</option>
                </select>
              </div>
              <div class="jeu-noms">${champs}</div>
              <button type="button" class="jeu-bouton" data-act="demarrer">Commencer la partie</button>
            </div>`;
  }

  /* dessine tout */
  function afficher() {
    if (phase === 'reglage') {
      jeuZone.innerHTML = htmlReglage();
      return;
    }
    jeuZone.innerHTML = `<div class="jeu-table">
        ${htmlPlateau()}
        <div class="jeu-cote">
          ${phase === 'jeu' ? htmlControle() : htmlShow()}
        </div>
      </div>
      ${htmlJoueurs()}
      <p class="jeu-recommencer"><button type="button" class="jeu-lien" data-act="nouvelle">Recommencer une partie</button></p>`;
  }

  /* ================================================ */
  /* LES CLICS                                        */
  /* un seul écouteur pour tout le jeu : on regarde   */
  /* le data-act du bouton cliqué                     */
  /* ================================================ */
  jeuZone.addEventListener('click', function (e) {
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) { return; }
    const act = b.dataset.act;
    const j = joueurs[courant];

    if (act === 'demarrer') { demarrer(); }
    else if (act === 'nouvelle') { phase = 'reglage'; }
    else if (act === 'lancer') { lancer(); }
    else if (act === 'ok') { finTour(); }
    else if (act === 'acheter') { acheter(); return afficher(); }
    else if (act === 'refuser') { refuser(); }
    else if (act === 'choisir') { proposerAchat(b.dataset.cat, null, 'case'); }
    else if (act === 'frip-piocher') {
      const c = attente.carte;
      proposerAchat(c.cat, c.prix, 'frip');
    }

    /* Fashion Show */
    else if (act === 'show-piocher') {
      show.carte = piocher(b.dataset.cat);
      if (!show.carte) { message = 'Cette pioche est vide.'; } else { message = ''; }
    }
    else if (act === 'show-acheter') {
      const p = joueurs[show.i];
      if (p.argent >= show.carte.prix) {
        p.argent -= show.carte.prix;
        p[show.carte.cat].push(show.carte);
        suivantShow();     /* une seule pièce : on passe au joueur suivant */
        message = '';
      }
    }
    else if (act === 'show-refuser') { remettre(show.carte.cat, show.carte); show.carte = null; }
    else if (act === 'show-commencer') { nouvelleEtape('dernier'); message = ''; }
    else if (act === 'fin-anticipee') { commencerShow(); }
    else if (act === 'show-suivant') { suivantShow(); message = ''; }
    else if (act === 'look-toggle') {
      const p = joueurs[show.i];
      const pos = p.look.indexOf(b.dataset.id);
      if (pos === -1) { p.look.push(b.dataset.id); } else { p.look.splice(pos, 1); }
    }
    else if (act === 'vote-debut') {
      nouvelleEtape('vote');
      show.votes = [];
      show.candidats = joueurs.map(function (p, k) { return k; });
    }
    else if (act === 'voter') {
      show.votes.push(parseInt(b.dataset.k, 10));
      show.i++;
      if (show.i >= joueurs.length) { compterVotes(); }
    }
    else if (act === 'trancher') { show.gagnants = [parseInt(b.dataset.k, 10)]; }
    else if (act === 'departager') {
      show.candidats = show.gagnants.slice();
      nouvelleEtape('vote');
      show.votes = [];
    }

    afficher();
  });

  /* quand on change le nombre de joueurs : on montre les bons champs de prénom */
  jeuZone.addEventListener('change', function (e) {
    if (e.target.id !== 'jeu-nb') { return; }
    const nb = parseInt(e.target.value, 10);
    for (let i = 0; i < COULEURS.length; i++) {
      jeuZone.querySelector('#jeu-ligne-' + i).classList.toggle('cache', i >= nb);
    }
  });

  afficher();

})(); }