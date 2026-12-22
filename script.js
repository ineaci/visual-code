/* Visionneuse de photos (accueil et pages de détail des projets) */
const lightbox = document.getElementById('lightbox');

/* On n'exécute ce code que si la visionneuse existe dans la page */
if (lightbox) {
  const lightboxImg = lightbox.querySelector('img');
  const lightboxLegende = lightbox.querySelector('.lightbox-legende');

  /* Au clic sur une photo : on l'affiche en grand */
  document.querySelectorAll('.galerie figure, .galerie-projet figure').forEach(function (figure) {
    figure.addEventListener('click', function () {
      const photo = figure.querySelector('img');
      const legende = figure.querySelector('figcaption');
      lightboxImg.src = photo.src;
      lightboxImg.alt = photo.alt;
      lightboxLegende.textContent = legende ? legende.textContent : '';
      lightbox.classList.add('ouverte');
    });
  });

  /* Fermer : clic n'importe où */
  lightbox.addEventListener('click', function () {
    lightbox.classList.remove('ouverte');
  });

  /* Fermer : touche Échap */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      lightbox.classList.remove('ouverte');
    }
  });
}

/* Apparition au scroll : les éléments se dévoilent quand on descend */
/* (le jeu n'est pas dans la liste : il doit rester toujours visible) */
const elementsReveal = document.querySelectorAll(
  '.galerie figure, .galerie-projet figure, .section-titre, .accroche, .texte p, .portrait, ' +
  '.contact > *:not(.bouton), .projet, .projets-intro, .detail-bloc:not(.jeu)'
);

elementsReveal.forEach(function (el) {
  el.classList.add('reveal');
});

const observateur = new IntersectionObserver(function (entrees) {
  entrees.forEach(function (entree) {
    if (entree.isIntersecting) {
      entree.target.classList.add('visible');
      observateur.unobserve(entree.target);
    }
  });
}, { threshold: 0.15 });

elementsReveal.forEach(function (el) {
  observateur.observe(el);
});