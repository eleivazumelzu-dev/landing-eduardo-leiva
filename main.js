/* =========================================================
   Eduardo Leiva Zumelzu — Consultoría
   Interacción de la landing page
   ========================================================= */

/* ---------------------------------------------------------
   CONFIGURACIÓN  (edita solo este bloque)
   --------------------------------------------------------- */
const CONFIG = {
  // Correo de contacto. Se arma en dos partes para dificultar el spam automatizado.
  emailUser: 'e.leivazumelzu',
  emailDomain: 'gmail.com',

  // Enlace de agendamiento (Calendly, Google Calendar, Reservio, etc.).
  // Si lo dejas vacío, el enlace "Agendar una reunión" apunta al formulario.
  schedulingUrl: '',

  // Número de WhatsApp en formato internacional, solo dígitos (sin +, espacios ni guiones).
  whatsappNumber: '56985768891',
  whatsappMessage: 'Hola Eduardo, quiero conversar sobre un proyecto.',

  // Endpoint del formulario (Formspree). Las solicitudes llegan al correo de arriba.
  // Si se deja vacío, el formulario abre el cliente de correo con todo prellenado.
  formEndpoint: 'https://formspree.io/f/moeqjqev'
};

const EMAIL = CONFIG.emailUser + '@' + CONFIG.emailDomain;

/* ---------------------------------------------------------
   Utilidades
   --------------------------------------------------------- */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/* ---------------------------------------------------------
   Datos de contacto
   --------------------------------------------------------- */
const emailLink = $('#contactEmailLink');
if (emailLink) {
  emailLink.textContent = EMAIL;
  emailLink.href = 'mailto:' + EMAIL;
}

const whatsappLink = $('#whatsappLink');
if (whatsappLink && CONFIG.whatsappNumber) {
  whatsappLink.href = 'https://wa.me/' + CONFIG.whatsappNumber +
    '?text=' + encodeURIComponent(CONFIG.whatsappMessage);
  whatsappLink.target = '_blank';
  whatsappLink.rel = 'noopener';
}

const schedLink = $('#schedulingLink');
if (schedLink) {
  if (CONFIG.schedulingUrl) {
    schedLink.href = CONFIG.schedulingUrl;
    schedLink.target = '_blank';
    schedLink.rel = 'noopener';
  } else {
    schedLink.href = '#contactForm';
    schedLink.textContent = 'Agendar a través del formulario';
  }
}

const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------------------------------------------------------
   Navegación móvil
   --------------------------------------------------------- */
const nav = $('#nav');
const navToggle = $('#navToggle');

function closeNav() {
  nav.classList.remove('is-open');
  navToggle.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Abrir menú');
}

if (nav && navToggle) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });

  $$('a', nav).forEach(a => a.addEventListener('click', closeNav));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      closeNav();
      navToggle.focus();
    }
  });
}

/* ---------------------------------------------------------
   Header al hacer scroll + CTA flotante en móvil
   --------------------------------------------------------- */
const header = $('.site-header');
const floating = $('.floating-cta');
const contactSection = $('#contacto');

function onScroll() {
  const y = window.scrollY;
  header.classList.toggle('is-scrolled', y > 8);

  if (floating) {
    const contactTop = contactSection ? contactSection.getBoundingClientRect().top : Infinity;
    const show = y > 620 && contactTop > window.innerHeight * 0.7;
    floating.classList.toggle('is-visible', show);
  }
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------------------------------------------------------
   Aparición progresiva de secciones
   --------------------------------------------------------- */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion && 'IntersectionObserver' in window) {
  const all = $$('.section-head, .prose, .need, .service, .method li, .register li, .client-card, .form, .contact-intro, .hero-card');

  // Lo que ya está en la primera pantalla se muestra de inmediato:
  // la animación nunca puede dejar contenido invisible.
  const targets = all.filter(el => el.getBoundingClientRect().top > window.innerHeight * 0.9);
  targets.forEach(el => el.classList.add('reveal'));

  // Red de seguridad: si algo no llega a observarse, se muestra igualmente.
  window.addEventListener('load', () => {
    setTimeout(() => {
      $$('.reveal:not(.is-in)').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
      });
    }, 1200);
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
      const idx = Math.min(siblings.indexOf(el), 7);
      el.style.transitionDelay = (idx > 0 ? idx * 55 : 0) + 'ms';
      el.classList.add('is-in');
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  targets.forEach(el => io.observe(el));
}

/* ---------------------------------------------------------
   Preselección del servicio desde "¿Qué necesitas resolver?"
   --------------------------------------------------------- */
const NEED_TO_SERVICE = {
  'servicio-1': 'Planificación estratégica y gestión institucional',
  'servicio-2': 'Políticas públicas y desarrollo territorial',
  'servicio-3': 'Formulación y gestión de proyectos',
  'servicio-4': 'Gestión de personas y desarrollo organizacional',
  'servicio-5': 'Capacitación y formación',
  'servicio-6': 'Gestión cultural',
  'servicio-7': 'Relaciones institucionales y alianzas estratégicas',
  'servicio-8': 'Estudios, análisis e inteligencia para la gestión'
};

const servicioSelect = $('#servicio');

$$('.need').forEach(need => {
  need.addEventListener('click', () => {
    const id = need.getAttribute('href').replace('#', '');
    const label = NEED_TO_SERVICE[id];
    if (label && servicioSelect) servicioSelect.value = label;
  });
});

$$('.service .link-arrow').forEach(link => {
  link.addEventListener('click', () => {
    const card = link.closest('.service');
    const label = card ? NEED_TO_SERVICE[card.id] : null;
    if (label && servicioSelect) servicioSelect.value = label;
  });
});

/* ---------------------------------------------------------
   Formulario de contacto
   --------------------------------------------------------- */
const form = $('#contactForm');
const status = $('#formStatus');

const REQUIRED = ['nombre', 'organizacion', 'correo', 'desafio'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setError(name, message) {
  const input = form.elements[name];
  const holder = $(`.error[data-for="${name}"]`, form);
  if (input) input.classList.toggle('invalid', Boolean(message));
  if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
  if (holder) holder.textContent = message || '';
}

function validate() {
  let ok = true;

  REQUIRED.forEach(name => {
    const value = (form.elements[name].value || '').trim();
    if (!value) {
      setError(name, 'Este campo es obligatorio.');
      ok = false;
    } else {
      setError(name, '');
    }
  });

  const correo = (form.elements.correo.value || '').trim();
  if (correo && !EMAIL_RE.test(correo)) {
    setError('correo', 'Ingresa un correo válido.');
    ok = false;
  }

  if (!ok) {
    const firstInvalid = $('.invalid', form);
    if (firstInvalid) firstInvalid.focus();
  }
  return ok;
}

REQUIRED.forEach(name => {
  const input = form && form.elements[name];
  if (input) input.addEventListener('input', () => setError(name, ''));
});

function buildPayload() {
  return {
    nombre: form.elements.nombre.value.trim(),
    organizacion: form.elements.organizacion.value.trim(),
    cargo: form.elements.cargo.value.trim(),
    correo: form.elements.correo.value.trim(),
    telefono: form.elements.telefono.value.trim(),
    tipoOrganizacion: form.elements.tipoOrganizacion.value,
    servicio: form.elements.servicio.value,
    desafio: form.elements.desafio.value.trim()
  };
}

function buildMessage(data) {
  return [
    `Nombre: ${data.nombre}`,
    `Organización: ${data.organizacion}`,
    `Cargo: ${data.cargo || '—'}`,
    `Correo: ${data.correo}`,
    `Teléfono: ${data.telefono || '—'}`,
    `Tipo de organización: ${data.tipoOrganizacion || '—'}`,
    `Servicio de interés: ${data.servicio || '—'}`,
    '',
    'Descripción del desafío:',
    data.desafio
  ].join('\n');
}

// Si el programa de correo no se abre (o el navegador lo bloquea), el texto
// queda visible para copiarlo. La solicitud nunca se pierde.
function showFallback(data, abrirCorreo = true) {
  const subject = `Solicitud de asesoría — ${data.organizacion || data.nombre}`;
  const message = buildMessage(data);

  let panel = $('#formFallback');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'formFallback';
    panel.className = 'fallback';
    form.appendChild(panel);
  }

  panel.innerHTML =
    '<p>Si tu programa de correo no se abrió, copia este texto y envíalo a ' +
    '<a href="mailto:' + EMAIL + '">' + EMAIL + '</a>:</p>' +
    '<textarea readonly rows="10"></textarea>';

  const area = $('textarea', panel);
  area.value = 'Asunto: ' + subject + '\n\n' + message;
  area.addEventListener('focus', () => area.select());

  if (abrirCorreo) {
    window.location.href =
      `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  }
}

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    status.className = 'form-status';

    // Trampa antispam: si está completa, se ignora silenciosamente.
    if (form.elements.website && form.elements.website.value) return;

    if (!validate()) {
      status.textContent = 'Revisa los campos marcados antes de enviar.';
      status.classList.add('err');
      return;
    }

    const data = buildPayload();
    const button = $('button[type="submit"]', form);

    if (!CONFIG.formEndpoint) {
      status.textContent = 'Abriendo tu programa de correo con la solicitud lista para enviar…';
      status.classList.add('ok');
      showFallback(data);
      return;
    }

    button.disabled = true;
    const originalLabel = button.textContent;
    button.textContent = 'Enviando…';

    // `email` hace que al responder el correo la respuesta llegue a quien escribió;
    // `_subject` define el asunto que se ve en la bandeja de entrada.
    const envio = Object.assign({}, data, {
      email: data.correo,
      _subject: `Solicitud de asesoría — ${data.organizacion || data.nombre}`
    });

    try {
      const res = await fetch(CONFIG.formEndpoint, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(envio)
      });

      if (res.status === 429) throw new Error('limite');
      if (!res.ok) throw new Error('Respuesta ' + res.status);

      form.reset();
      const panelPrevio = $('#formFallback');
      if (panelPrevio) panelPrevio.remove();
      status.textContent = 'Solicitud enviada. Te responderé a la brevedad al correo indicado.';
      status.classList.add('ok');
    } catch (err) {
      status.textContent = err.message === 'limite'
        ? 'El formulario recibió muchos envíos en poco tiempo. Espera unos minutos o escríbeme directamente a ' + EMAIL + '.'
        : 'No fue posible enviar el formulario. Copia el texto de abajo y envíamelo a ' + EMAIL + '.';
      status.classList.add('err');
      showFallback(data, false);
    } finally {
      button.disabled = false;
      button.textContent = originalLabel;
    }
  });
}
