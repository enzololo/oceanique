// ---------- Menu mobile ----------
const toggle = document.querySelector('.menu-toggle');
const navbar = document.querySelector('.navbar');

function setMenu(open) {
  navbar.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Fermer' : 'Menu';
}

toggle.addEventListener('click', () => {
  setMenu(!navbar.classList.contains('open'));
});

navbar.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 860) setMenu(false);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});

// ---------- Formulaire de réservation ----------
const form = document.getElementById('reservation-form');
const message = document.getElementById('form-message');
const dateInput = document.getElementById('date');

// Empêche de choisir une date passée
dateInput.min = new Date().toISOString().split('T')[0];

form.addEventListener('submit', (e) => {
  e.preventDefault(); // évite le rechargement de la page

  let valid = true;
  form.querySelectorAll('input[required]').forEach((input) => {
    const ok = input.value.trim() !== '' && input.checkValidity();
    input.setAttribute('aria-invalid', String(!ok));
    if (!ok) valid = false;
  });

  message.classList.toggle('error', !valid);

  if (!valid) {
    message.textContent = 'Merci de renseigner tous les champs avec des valeurs valides.';
    return;
  }

  // À REMPLACER : ici, la demande n'est envoyée nulle part.
  // Branche un service (Formspree, Netlify Forms...) ou un back-end pour recevoir les demandes.
  message.textContent = 'Merci, votre demande est bien enregistrée.';
  form.reset();
  document.getElementById('personnes').value = 2;
});
