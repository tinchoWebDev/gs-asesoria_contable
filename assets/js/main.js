/** WhatsApp en formato wa.me (solo dígitos, sin +). */
const GS_WHATSAPP_E164 = '59891630306';
const GS_FORM_COOLDOWN_MS = 90 * 1000;
const GS_FORM_COOLDOWN_KEY = 'gs_contact_last_submit';

const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    menuToggle.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('is-open');
      menuToggle.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  reveals.forEach((el) => revealObserver.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-visible'));
}

const counters = document.querySelectorAll('.counter');
let countersStarted = false;

function animateCounters() {
  if (countersStarted) return;
  countersStarted = true;

  counters.forEach((counter) => {
    const target = Number(counter.dataset.target || 0);
    const duration = 1150;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.round(target * eased).toLocaleString('es-UY');
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  });
}

const metrics = document.querySelector('.metrics');
if (metrics && counters.length) {
  if ('IntersectionObserver' in window) {
    const metricsObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        animateCounters();
        metricsObserver.disconnect();
      }
    }, { threshold: 0.18 });
    metricsObserver.observe(metrics);
  } else {
    animateCounters();
  }
}

const contactForm = document.querySelector('#contactForm');
if (contactForm && !contactForm.dataset.emailForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const nombre = data.get('Nombre') || data.get('nombre') || '';
    const email = data.get('Email') || data.get('email') || '';
    const telefono = data.get('Telefono') || data.get('telefono') || '';
    const mensaje = data.get('Mensaje') || data.get('mensaje') || '';

    const text =
      `Hola GS Asesoría, quiero agendar una reunión.%0A%0A` +
      `Nombre: ${encodeURIComponent(nombre)}%0A` +
      `Email: ${encodeURIComponent(email)}%0A` +
      `Teléfono: ${encodeURIComponent(telefono)}%0A` +
      `Mensaje: ${encodeURIComponent(mensaje)}`;

    window.open(`https://wa.me/${GS_WHATSAPP_E164}?text=${text}`, '_blank', 'noopener');
  });
}

document.querySelectorAll('form[data-email-form="formsubmit"]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    const honey = form.querySelector('input[name="_honey"]');
    if (honey && String(honey.value || '').trim() !== '') {
      event.preventDefault();
      return;
    }
    const last = Number(sessionStorage.getItem(GS_FORM_COOLDOWN_KEY) || '0');
    const now = Date.now();
    if (now - last < GS_FORM_COOLDOWN_MS) {
      event.preventDefault();
      const waitSec = Math.ceil((GS_FORM_COOLDOWN_MS - (now - last)) / 1000);
      window.alert(
        `Ya enviaste una consulta hace un momento. Esperá unos segundos antes de intentar de nuevo (${waitSec}s).`,
      );
      return;
    }
    sessionStorage.setItem(GS_FORM_COOLDOWN_KEY, String(now));
  });
});

const contactWhatsAppButton = document.querySelector('#contactWhatsapp');
const contactFormForWhatsApp = contactWhatsAppButton?.closest('form') || contactForm;
if (contactFormForWhatsApp && contactWhatsAppButton) {
  const buildContactWhatsApp = () => {
    const data = new FormData(contactFormForWhatsApp);
    const nombre = data.get('Nombre') || '';
    const email = data.get('Email') || '';
    const telefono = data.get('Telefono') || '';
    const servicio = data.get('Servicio') || '';
    const mensaje = data.get('Mensaje') || '';
    const text =
      `Hola GS Asesoría, quiero consultar por sus servicios.

` +
      `Nombre: ${nombre}
` +
      `Email: ${email}
` +
      `Teléfono: ${telefono}
` +
      `Servicio: ${servicio}
` +
      `Mensaje: ${mensaje}`;
    contactWhatsAppButton.href = `https://wa.me/${GS_WHATSAPP_E164}?text=${encodeURIComponent(text)}`;
  };
  contactFormForWhatsApp.addEventListener('input', buildContactWhatsApp);
  contactFormForWhatsApp.addEventListener('change', buildContactWhatsApp);
  contactWhatsAppButton.addEventListener('mouseenter', buildContactWhatsApp);
  contactWhatsAppButton.addEventListener('focus', buildContactWhatsApp);
  contactWhatsAppButton.addEventListener('click', buildContactWhatsApp);
  buildContactWhatsApp();
}
