/* Page de détail d'un projet : projet.html?id=... */

/* 1. On lit quel projet est demandé dans l'adresse */
const parametres = new URLSearchParams(window.location.search);
const idDemande = parametres.get('id');
const position = PROJETS.findIndex(function (p) { return p.id === idDemande; });
const zoneDetail = document.getElementById('projet-detail');

/* 2. Si le projet n'existe pas : message + retour */
if (position === -1) {
  zoneDetail.innerHTML = `
    <p class="projets-intro">Ce projet est introuvable.</p>
    <p><a class="detail-retour" href="projets.html">← Tous les projets</a></p>`;
} else {

  /* le projet existe : toutes ses infos sont dans "p" */
  const p = PROJETS[position];
  document.title = `${p.titre} — Inea Civaux`;

  /* 3. Texte d'introduction : un <p> par paragraphe */
  const intro = p.intro.map(function (texte) { return `<p>${texte}</p>`; }).join('');

  /* 4. Fabrique un titre de section numéroté (01, 02...) */
  let compteur = 0;
  function titreSection(texte) {
    compteur++;
    return `
      <div class="section-titre detail-bloc">
        <span class="numero">0${compteur}</span>
        <h2>${texte}</h2>
      </div>`;
  }

  /* 5. Fabrique une galerie de photos (renvoie du vide s'il n'y a aucune photo) */
  function creerGalerie(titre, liste) {
    if (!liste || liste.length === 0) { return ''; }
    return titreSection(titre) + `
      <div class="galerie-projet">
        ${liste.map(function (ph) {
          return `<figure>
                    <img src="${ph.src}" alt="${ph.legende || p.titre}">
                    <figcaption>${ph.legende || ''}</figcaption>
                  </figure>`;
        }).join('')}
      </div>`;
  }

  /* 6. Fabrique une liste de liens ou de fichiers (même style pour les deux) */
  /* cle : "url" pour les liens externes, "fichier" pour les dossiers à télécharger */
  function creerListe(titre, liste, cle) {
    if (!liste || liste.length === 0) { return ''; }
    return titreSection(titre) + `
      <ul class="dossiers-liste detail-bloc">
        ${liste.map(function (d) {
          return `<li>
                    <a href="${d[cle]}" target="_blank" rel="noopener">
                      <span>${d.nom}</span>
                      <span class="dossier-format">${d.format} ↗</span>
                    </a>
                  </li>`;
        }).join('')}
      </ul>`;
  }

  /* 7. Les sections, dans l'ordre d'affichage */
  const galerie   = creerGalerie(p.titrePhotos || 'Galerie', p.photos);
  const maquettes = creerGalerie('Maquettes', p.maquettes);

  /* le jeu en ligne : seulement si le projet a un bloc "jeu" */
  let jeu = '';
  if (p.jeu) {
    const regles = (p.jeu.regles || []).map(function (r) { return `<li>${r}</li>`; }).join('');
    jeu = titreSection('Jouer en ligne') + `
      <div class="jeu detail-bloc" id="jeu">
        <div class="jeu-reglage">
          <label for="jeu-nb">Joueurs</label>
          <select id="jeu-nb">
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
          <button type="button" class="jeu-bouton" id="jeu-demarrer">Nouvelle partie</button>
        </div>

        <div class="jeu-plateau" id="jeu-plateau"></div>

        <div class="jeu-panneau">
          <p class="jeu-tour" id="jeu-tour"></p>
          <div class="jeu-de" id="jeu-de">–</div>
          <button type="button" class="jeu-bouton" id="jeu-lancer">Lancer le dé</button>
          <p class="jeu-message" id="jeu-message" aria-live="polite"></p>
        </div>

        <details class="jeu-regles">
          <summary>Règles du jeu</summary>
          <ol>${regles}</ol>
        </details>
      </div>`;
  }

  const liens    = creerListe('Liens', p.liens, 'url');
  const dossiers = creerListe('Dossiers', p.dossiers, 'fichier');

  /* 8. Projet précédent / suivant (on boucle) */
  const precedent = PROJETS[(position - 1 + PROJETS.length) % PROJETS.length];
  const suivant = PROJETS[(position + 1) % PROJETS.length];
  let navigation = '';
  if (PROJETS.length > 1) {
    navigation = `
      <nav class="detail-nav detail-bloc">
        <a href="projet.html?id=${precedent.id}">← ${precedent.titre}</a>
        <a href="projet.html?id=${suivant.id}">${suivant.titre} →</a>
      </nav>`;
  }

  /* 9. On assemble toute la page */
  zoneDetail.innerHTML = `
    <a class="detail-retour" href="projets.html">← Tous les projets</a>

    <header class="detail-entete detail-bloc">
      <div class="projet-meta">
        <span class="badge badge-${p.origine}">${ORIGINES[p.origine]}</span>
        <span class="projet-type">${p.type} · ${p.annee}</span>
      </div>
      <h1>${p.titre}</h1>
    </header>

    <img class="detail-couverture detail-bloc" src="${p.image}" alt="${p.titre}">

    <div class="detail-intro detail-bloc">${intro}</div>

    ${galerie}
    ${maquettes}
    ${jeu}
    ${liens}
    ${dossiers}
    ${navigation}`;
}