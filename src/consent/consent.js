// Banner de consentimiento de cookies (estándar PR.DEV, fase 5).
// Solo se usa si el proyecto tiene almacenamiento NO necesario (analítica con
// cookies, publicidad, videos o mapas de terceros que ponen cookies). Si todo es
// necesario, va un aviso informativo y este módulo no se carga.
//
// Uso:
//   import { initConsent, onConsent } from './consent/consent.js';
//   initConsent();
//   onConsent('analytics', () => loadScript('https://…'));   // solo corre si aceptó
//   <a href="#" data-consent-open>Preferencias de cookies</a>   // en el pie, siempre visible
//
// Por qué así:
// - Nada no necesario se carga antes del sí: los scripts de terceros se insertan
//   desde onConsent, nunca en el HTML.
// - Aceptar y Rechazar tienen el mismo tamaño y estilo; nada viene premarcado.
// - La elección se guarda con fecha y versión: si cambia lo que se usa, se sube
//   VERSION y se vuelve a preguntar.
import './consent.css';

const STORAGE_KEY = 'consent';
const VERSION = 1;
const MAX_AGE_DAYS = 180;

// Categorías opcionales. Las necesarias no se preguntan: siempre están.
const CATEGORIES = [
  { id: 'analytics', label: 'Analítica', help: 'Saber qué páginas se visitan, sin publicidad.' },
];

const listeners = {};
let banner;

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || saved.version !== VERSION) return null;
    const ageDays = (Date.now() - saved.date) / 864e5;
    return ageDays > MAX_AGE_DAYS ? null : saved;
  } catch {
    // Navegador sin almacenamiento disponible: se pregunta en cada visita.
    return null;
  }
}

function save(choices) {
  const value = { version: VERSION, date: Date.now(), choices };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Sin almacenamiento: la elección vale solo para esta visita.
  }
  apply(choices);
}

function apply(choices) {
  for (const [id, fns] of Object.entries(listeners)) {
    if (choices[id]) fns.splice(0).forEach((fn) => fn());
  }
}

export function onConsent(category, fn) {
  const saved = read();
  if (saved?.choices[category]) return fn();
  (listeners[category] ??= []).push(fn);
}

function all(value) {
  return Object.fromEntries(CATEGORIES.map((c) => [c.id, value]));
}

function close() {
  banner?.remove();
  banner = null;
}

function el(tag, attrs = {}, text) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  if (text) node.textContent = text;
  return node;
}

function open() {
  if (banner) return;
  const current = read()?.choices ?? all(false);

  banner = el('section', {
    class: 'consent',
    role: 'region',
    'aria-label': 'Preferencias de cookies',
  });
  banner.append(
    el('p', { class: 'consent__text' }, 'Usamos cookies opcionales solo si usted las acepta.'),
  );
  const policy = el(
    'a',
    { href: '[ruta]/privacidad.html', class: 'consent__link' },
    'Política de privacidad',
  );
  banner.querySelector('p').append(' ', policy);

  // Detalle por categoría (oculto hasta tocar "Configurar").
  const details = el('fieldset', { class: 'consent__details', hidden: '' });
  details.append(el('legend', {}, 'Elija qué permite'));
  for (const c of CATEGORIES) {
    const label = el('label', { class: 'consent__option' });
    const box = el('input', { type: 'checkbox', name: c.id });
    box.checked = Boolean(current[c.id]);
    label.append(box, ` ${c.label}: ${c.help}`);
    details.append(label);
  }
  banner.append(details);

  const actions = el('div', { class: 'consent__actions' });
  const reject = el('button', { type: 'button', class: 'consent__btn' }, 'Rechazar');
  const accept = el('button', { type: 'button', class: 'consent__btn' }, 'Aceptar');
  const config = el(
    'button',
    { type: 'button', class: 'consent__btn consent__btn--text' },
    'Configurar',
  );

  reject.addEventListener('click', () => (save(all(false)), close()));
  accept.addEventListener('click', () => (save(all(true)), close()));
  config.addEventListener('click', () => {
    if (details.hidden) {
      details.hidden = false;
      config.textContent = 'Guardar selección';
      return;
    }
    const choices = Object.fromEntries(
      CATEGORIES.map((c) => [c.id, details.querySelector(`[name="${c.id}"]`).checked]),
    );
    save(choices);
    close();
  });

  actions.append(reject, accept, config);
  banner.append(actions);
  document.body.append(banner);
  accept.focus();
}

export function initConsent() {
  const saved = read();
  if (saved) apply(saved.choices);
  else open();

  // Enlace fijo del pie para cambiar la elección en cualquier momento.
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-consent-open]');
    if (!trigger) return;
    event.preventDefault();
    open();
  });
}

// Ayudante para cargar un script de terceros solo después del consentimiento.
export function loadScript(src, attrs = {}) {
  const script = el('script', { src, async: '', ...attrs });
  document.head.append(script);
  return script;
}
