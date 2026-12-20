/* MITFAHRT landing page behaviour.
 * ------------------------------------------------------------------
 * CONFIG:
 * - whatsappNumber: put the WhatsApp Business number in international
 *   format without "+" or spaces, e.g. '41791234567'.
 *   While it is empty, every WhatsApp button falls back to email.
 * - showPackageFigures: set to false if the client has not yet approved
 *   publishing exact salary/bonus numbers (switches to qualitative copy).
 * ------------------------------------------------------------------ */
const CONFIG = {
  whatsappNumber: '',
  email: 'jobs@mitfahrt.ch',
  showPackageFigures: true,
};

const EN = {
  skip: 'Skip to content',
  nav_package: 'Package',
  nav_role: 'Role',
  nav_process: 'Process',
  nav_faq: 'FAQ',
  nav_cta: 'Get in touch',
  hero_kicker: 'Field sales · Lucerne &amp; Central Switzerland',
  hero_title: 'Join the<span class="hero-line2"><span class="bar" aria-hidden="true"></span><em>sales team.</em></span>',
  hero_lead: 'A permanent job with a fixed salary and an electric car. You visit business customers in the automotive trade. No door-to-door, no pyramid selling.',
  cta_whatsapp: 'Message us on WhatsApp',
  cta_email: 'Send an email',
  hero_note: 'No CV needed. Reply within 24 hours.',
  hero_plate_kicker: 'Personal first contact',
  pkg_no: '01 · The package',
  pkg_title: 'A package that rewards performance and gives security.',
  pkg_fig_val: "CHF 4'000",
  pkg_fig_label: 'Fixed base salary per month',
  pkg_r1_t: 'Expenses',
  pkg_r1_d: 'CHF 500 per month, on top of salary',
  pkg_r2_t: 'Commission',
  pkg_r2_d: '7 % of your contribution margin, paid quarterly',
  pkg_r3_t: 'Quarterly bonus',
  pkg_r3_d: 'An extra 7 % from 96 deals per quarter',
  pkg_r4_t: 'Mobility',
  pkg_r4_d: 'Electric car, private use included',
  pkg_r5_t: 'Communication',
  pkg_r5_d: 'Smartphone included',
  pkg_foot: 'We discuss workload, territory and contract openly in the first conversation.',
  role_no: '02 · The role',
  role_title: 'You sell to businesses, not door to door.',
  role_lead: 'You look after your own territory, plan your own appointments and talk to people who make decisions.',
  role_r1_t: 'Garages &amp; dealerships',
  role_r1_d: 'In-person visits with owners and workshop managers.',
  role_r2_t: 'Dealers &amp; fleets',
  role_r2_d: 'A clear B2B offer with simple price tiers and repeat orders.',
  role_r3_t: 'Support from day one',
  role_r3_d: 'Joint customer visits and weekly coaching.',
  prof_no: '03 · Your profile',
  prof_title: 'You find it easy to talk to people.',
  prof_1: 'You speak fluent German, ideally Swiss German.',
  prof_2: 'You hold a category B driving licence.',
  prof_3: 'You like working independently and being on the road.',
  prof_4: 'Sales experience is a plus. Career changers are welcome.',
  prof_5: 'You like clear targets and seeing what you achieve.',
  proc_no: '04 · How it works',
  proc_title: 'Three steps to your first conversation.',
  proc_1_t: 'Send a short note',
  proc_1_d: 'Via WhatsApp or email. A few sentences are enough.',
  proc_2_t: '10-minute call',
  proc_2_d: 'We get to know each other and answer your questions, including about the product.',
  proc_3_t: 'Meet in person',
  proc_3_d: 'In Lucerne at Hertensteinstrasse 58 or in your region.',
  form_no: '05 · Quick enquiry',
  form_title: 'Enquire in one minute.',
  form_lead: 'We turn your answers into a message. You send it via WhatsApp or email.',
  form_privacy: 'Your details go only to us and are used solely for this position.',
  f_name: 'First name',
  f_region: 'Town or region',
  f_licence: 'Category B driving licence',
  f_yes: 'Yes',
  f_no: 'No / in progress',
  f_lang: 'Language',
  f_lang_ch: 'Swiss German',
  f_lang_de: 'German (fluent)',
  f_start: 'Available to start',
  f_start_0: 'Immediately',
  f_start_1: '1–2 months',
  f_start_2: 'By agreement',
  f_exp: 'Sales experience',
  f_exp_0: 'None yet',
  f_exp_1: 'Under 2 years',
  f_exp_2: '2 to 5 years',
  f_exp_3: 'Over 5 years',
  f_note: 'A bit about you',
  f_optional: '(optional)',
  f_error: 'Please fill in your first name and region.',
  f_send_wa: 'Send via WhatsApp',
  f_send_mail: 'Send via email',
  f_ready_head: 'Message prepared. If no app opened automatically, copy the text and send it to jobs@mitfahrt.ch:',
  f_copy: 'Copy message',
  f_copied: 'Copied',
  faq_no: '06 · Questions',
  faq_title: 'What applicants often ask us.',
  faq_1_q: 'Is this pyramid selling or commission only?',
  faq_1_a: 'No. It is a permanent job with a fixed salary, expenses and a company car. Commission comes on top.',
  faq_2_q: 'What exactly will I sell?',
  faq_2_a: 'A Swiss product for business customers in the automotive trade. We show you every detail openly in the first conversation.',
  faq_3_q: 'Do I need sales experience?',
  faq_3_a: 'It helps but is not required. Enjoying conversations, independence and persistence matter more. We join you on customer visits at the start.',
  faq_4_q: 'Do I have to send a CV?',
  faq_4_a: 'Not for the first contact. A short message is enough. We only need documents later.',
  faq_5_q: 'Where will I work?',
  faq_5_a: 'On the road with customers in your territory. We are based in Lucerne. We agree on exact territories in the conversation.',
  faq_6_q: 'How quickly will I hear back?',
  faq_6_a: 'Usually within 24 hours, personally and never automated.',
  foot_claim: 'Field sales in Switzerland.',
  foot_privacy: 'If you contact us via WhatsApp, email or the quick enquiry, we use your details solely to process your application. This page sets no tracking cookies; all fonts are self-hosted.',
  foot_imprint: 'Imprint',
  foot_privacy_link: 'Privacy',
};

const state = { lang: 'de', utm: null };

function getUtm() {
  const params = new URLSearchParams(window.location.search);
  const src = params.get('utm_source');
  const med = params.get('utm_medium');
  const cmp = params.get('utm_campaign');
  if (src || med || cmp) {
    const info = [src, cmp].filter(Boolean).join(' / ');
    try { sessionStorage.setItem('mitfahrt-utm', info); } catch (e) { /* ignore */ }
    return info;
  }
  try { return sessionStorage.getItem('mitfahrt-utm') || ''; } catch (e) { return ''; }
}

function trackEvent(name, props) {
  try {
    if (typeof window.plausible === 'function') window.plausible(name, { props });
    if (window.umami && typeof window.umami.track === 'function') window.umami.track(name, props);
  } catch (e) { /* analytics optional */ }
}

const MESSAGES = {
  de: {
    subject: 'Kurzanfrage Aussendienst MITFAHRT',
    simple: (utm) => {
      const base = 'Grüezi MITFAHRT-Team, ich interessiere mich für die Stelle im Aussendienst. Können wir kurz telefonieren?';
      return utm ? `${base}\n(Quelle: ${utm})` : base;
    },
    build: (d) => [
      'Grüezi MITFAHRT-Team,',
      'ich interessiere mich für die Stelle im Aussendienst.',
      '',
      `Vorname: ${d.name}`,
      `Region: ${d.region}`,
      d.licence ? `Führerausweis Kat. B: ${d.licence}` : '',
      d.language ? `Sprache: ${d.language}` : '',
      d.start ? `Start: ${d.start}` : '',
      `Verkaufserfahrung: ${d.exp}`,
      d.note ? `\nKurz zu mir: ${d.note}` : '',
      d.utm ? `\nQuelle: ${d.utm}` : '',
      '',
      'Ich freue mich auf ein kurzes Telefonat.',
    ].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n'),
  },
  en: {
    subject: 'Field sales enquiry MITFAHRT',
    simple: (utm) => {
      const base = 'Hello MITFAHRT team, I am interested in the field sales position. Could we have a short call?';
      return utm ? `${base}\n(Source: ${utm})` : base;
    },
    build: (d) => [
      'Hello MITFAHRT team,',
      'I am interested in the field sales position.',
      '',
      `First name: ${d.name}`,
      `Region: ${d.region}`,
      d.licence ? `Driving licence (Cat. B): ${d.licence}` : '',
      d.language ? `Language: ${d.language}` : '',
      d.start ? `Start: ${d.start}` : '',
      `Sales experience: ${d.exp}`,
      d.note ? `\nAbout me: ${d.note}` : '',
      d.utm ? `\nSource: ${d.utm}` : '',
      '',
      'I look forward to a short call.',
    ].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n'),
  },
};

function waLink(text) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
function mailLink(subject, body) {
  return `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function updateContactLinks() {
  const m = MESSAGES[state.lang];
  const simpleText = m.simple(state.utm);
  document.querySelectorAll('.js-whatsapp').forEach((a) => {
    a.href = CONFIG.whatsappNumber ? waLink(simpleText) : mailLink(m.subject, simpleText);
    if (CONFIG.whatsappNumber) { a.target = '_blank'; a.rel = 'noopener'; }
  });
  document.querySelectorAll('.js-email').forEach((a) => {
    a.href = mailLink(m.subject, simpleText);
  });
}

function applyPackageMode() {
  if (CONFIG.showPackageFigures) return;
  const fig = document.querySelector('[data-pkg-figure]');
  if (fig) fig.hidden = true;
  document.querySelectorAll('[data-qual-de]').forEach((el) => {
    el.innerHTML = state.lang === 'en' ? el.dataset.qualEn : el.dataset.qualDe;
  });
}

function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang === 'en' ? 'en' : 'de-CH';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    if (!el.dataset.de) el.dataset.de = el.innerHTML;
    const key = el.dataset.i18n;
    el.innerHTML = lang === 'en' && EN[key] ? EN[key] : el.dataset.de;
  });
  applyPackageMode();
  updateContactLinks();
  try { localStorage.setItem('mitfahrt-lang', lang); } catch (e) { /* storage blocked */ }
}

function initLanguage() {
  let saved = 'de';
  try { saved = localStorage.getItem('mitfahrt-lang') || 'de'; } catch (e) { /* ignore */ }
  if (saved === 'en') applyLanguage('en');
  else {
    applyPackageMode();
    updateContactLinks();
  }
  document.querySelector('.lang-toggle')?.addEventListener('click', () => {
    const next = state.lang === 'en' ? 'de' : 'en';
    applyLanguage(next);
    trackEvent('lang_switch', { lang: next });
  });
}

function initForm() {
  const form = document.getElementById('enquiry-form');
  if (!form) return;
  const error = document.getElementById('form-error');
  const ready = document.getElementById('form-ready');
  const preview = document.getElementById('form-ready-preview');
  const copyBtn = document.getElementById('copy-msg-btn');
  const name = form.querySelector('#f-name');
  const region = form.querySelector('#f-region');
  const exp = form.querySelector('#f-exp');
  const note = form.querySelector('#f-note');

  [name, region].forEach((input) => {
    input.addEventListener('input', () => {
      if (input.value.trim()) input.removeAttribute('aria-invalid');
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const channel = event.submitter?.value || 'email';
    const missing = [name, region].filter((i) => !i.value.trim());
    missing.forEach((i) => i.setAttribute('aria-invalid', 'true'));
    if (missing.length) {
      error.hidden = false;
      missing[0].focus();
      return;
    }
    error.hidden = true;

    const getChipLabel = (fieldName) => {
      const checked = form.querySelector(`input[name="${fieldName}"]:checked`);
      return checked?.nextElementSibling?.textContent?.trim() || '';
    };

    const m = MESSAGES[state.lang];
    const text = m.build({
      name: name.value.trim(),
      region: region.value.trim(),
      licence: getChipLabel('Ausweis'),
      language: getChipLabel('Sprache'),
      start: getChipLabel('Start'),
      exp: exp.options[exp.selectedIndex].text,
      note: note.value.trim(),
      utm: state.utm,
    });

    if (preview && ready) {
      preview.textContent = text;
      ready.hidden = false;
    }

    const usedChannel = (channel === 'whatsapp' && CONFIG.whatsappNumber) ? 'whatsapp' : 'email';
    trackEvent('form_submit', { channel: usedChannel, utm: state.utm || 'direct' });

    if (usedChannel === 'whatsapp') {
      window.open(waLink(text), '_blank', 'noopener');
    } else {
      window.location.href = mailLink(m.subject, text);
    }
  });

  copyBtn?.addEventListener('click', async () => {
    if (!preview?.textContent) return;
    try {
      await navigator.clipboard.writeText(preview.textContent);
      copyBtn.textContent = state.lang === 'en' ? EN.f_copied : 'Kopiert';
      trackEvent('copy_message');
      setTimeout(() => {
        copyBtn.textContent = state.lang === 'en' ? EN.f_copy : 'Nachricht kopieren';
      }, 2200);
    } catch (e) { /* clipboard unavailable */ }
  });
}

function initTracking() {
  document.querySelectorAll('[data-track]').forEach((el) => {
    el.addEventListener('click', () => {
      trackEvent(el.dataset.track, { utm: state.utm || 'direct' });
    });
  });
  document.querySelectorAll('.faq-list details').forEach((d, idx) => {
    d.addEventListener('toggle', () => {
      if (d.open) trackEvent('faq_open', { index: idx + 1 });
    });
  });
}

function initMobileBar() {
  const bar = document.getElementById('mobile-bar');
  const heroCta = document.getElementById('hero-cta');
  const formActions = document.getElementById('form-actions');
  if (!bar || !('IntersectionObserver' in window)) return;

  let heroVisible = true;
  let formVisible = false;

  const sync = () => {
    bar.classList.toggle('is-hidden', heroVisible || formVisible);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.target === heroCta) heroVisible = entry.isIntersecting;
      if (entry.target === formActions) formVisible = entry.isIntersecting;
    });
    sync();
  }, { threshold: 0.1 });

  if (heroCta) io.observe(heroCta);
  if (formActions) io.observe(formActions);
}

state.utm = getUtm();
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
initLanguage();
initForm();
initTracking();
initMobileBar();
