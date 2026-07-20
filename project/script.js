const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));

function showMessage(element, message, isError = false) {
  element.textContent = message;
  element.style.color = isError ? '#d9534f' : '#ff8a00';
}

const admissionForm = document.getElementById('admissionForm');
const contactForm = document.getElementById('contactForm');

if (admissionForm) {
  admissionForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const course = document.getElementById('course').value;
    const message = document.getElementById('formMessage');

    if (!name || !email || !phone || !course) {
      showMessage(message, 'Veuillez remplir tous les champs.', true);
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showMessage(message, 'Veuillez entrer une adresse email valide.', true);
      return;
    }

    if (phone.length < 8) {
      showMessage(message, 'Veuillez entrer un numéro de téléphone valide.', true);
      return;
    }

    showMessage(message, 'Votre demande a bien été enregistrée. Nous vous contacterons bientôt.');
    admissionForm.reset();
  });
}

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();
    const result = document.getElementById('contactFormMessage');

    if (!name || !email || !message) {
      showMessage(result, 'Veuillez remplir tous les champs du formulaire.', true);
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showMessage(result, 'Veuillez entrer une adresse email valide.', true);
      return;
    }

    showMessage(result, 'Merci pour votre message. Nous vous répondrons rapidement.');
    contactForm.reset();
  });
}
