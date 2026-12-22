/* MITFAHRT.CH landing page behaviour.
 * ------------------------------------------------------------------
 * CONFIG:
 * - whatsappNumber: WhatsApp Business number in international format
 *   without "+" or spaces, e.g. '41783222929'.
 * ------------------------------------------------------------------ */
const CONFIG = {
  whatsappNumber: '41783222929',
  email: 'jobs@mitfahrt.ch',
};

const EN = {
  skip: 'Skip to content',
  nav_benefits: 'Benefits',
  nav_focus: 'Focus',
  nav_services: 'What we do',
  nav_process: 'Process',
  nav_faq: 'FAQ',
  menu_label: 'Menu',
  nav_form: 'Quick enquiry',
  hero_kicker: 'Sales Recruiting · Putting sales careers in the fast lane',
  hero_title: 'No passengers.<span class="hero-line2"><span class="bar" aria-hidden="true"></span><em>Only drivers.</em></span>',
  hero_lead: 'Mitfahrt.ch connects sales talent and sales leaders with companies looking for high-performing sales professionals. Permanent roles with fixed income, company car, smartphone and individual benefits.',
  cta_whatsapp: 'Message us on WhatsApp',
  cta_email: 'Send an email',
  hero_note: 'No CV needed. Personal reply within 24 hours.',
  hero_plate_kicker: 'Talent · Drive · Opportunity',
  strip_1: 'Fixed income',
  strip_2: 'Company car',
  strip_3: 'Smartphone',
  strip_4: 'Expenses &amp; benefits',
  strip_5: 'Reply within 24h',
  pkg_no: '01 · Benefits &amp; package',
  pkg_title: 'Strong conditions — personal and individual.',
  pkg_callout_title: 'No one-size-fits-all.',
  pkg_callout_copy: 'Your package depends on your experience, role and potential. We discuss all details openly and directly in our first conversation.',
  cta_package_wa: 'Ask about your package',
  pkg_r1_t: 'Fixed income',
  pkg_r1_d: 'Secure fixed salary in a permanent role — no commission-only model, no pyramid selling.',
  pkg_r2_t: 'Company car',
  pkg_r2_d: 'Modern company car included — depending on the role, also for private use.',
  pkg_r3_t: 'Smartphone',
  pkg_r3_d: 'Business smartphone included so you stay flexible on the road.',
  pkg_r4_t: 'Expenses &amp; bonus',
  pkg_r4_d: 'Fair expense allowance plus attractive performance commission and bonuses on top.',
  pkg_r5_t: 'Development',
  pkg_r5_d: 'Personal onboarding, coaching and genuine career progression in sales.',
  pkg_foot: 'We discuss workload, territory and your individual package openly in the first conversation.',
  focus_no: '02 · Who we are &amp; focus',
  focus_title: 'We do more than match CVs to vacancies.',
  focus_lead: 'Mitfahrt.ch is a specialist recruiting brand connecting sales talent with companies looking for high-performing sales professionals. We recognise sales potential, understand people and connect the right talent with the right business.',
  focus_r1_t: 'Sales Talent',
  focus_r1_d: 'Sales professionals, hunters, field sales specialists, account managers and ambitious career changers.',
  focus_r2_t: 'Sales Leadership',
  focus_r2_d: 'Team leaders, heads of sales and leaders who know how to develop sales teams and deliver results.',
  focus_r3_t: 'For companies',
  focus_r3_d: 'We work with businesses that need more than a CV — they need people who can persuade and close.',
  srv_no: '03 · What we do',
  srv_title: 'Putting sales careers in the fast lane.',
  srv_lead: 'Because successful sales starts with people who can persuade, stay focused and make things happen. We bring people with drive together with the right opportunities.',
  srv_1_t: 'Sales Talent Recruiting',
  srv_1_d: 'Targeted search, direct outreach and placement of sales professionals who fit the role and the company.',
  srv_2_t: 'Corporate Recruiting',
  srv_2_d: 'Tailored recruiting mandates for businesses — from defining the hiring need to successful placement.',
  srv_3_t: 'Mitfahrt Talent Community',
  srv_3_d: 'A network where sales talent can showcase strengths, ambitions and career goals while discovering relevant opportunities.',
  srv_4_t: 'Active Sourcing',
  srv_4_d: 'Identifying and approaching qualified candidates, including professionals who are not actively looking for a new role.',
  proc_no: '04 · How it works',
  proc_title: 'Three steps to your first conversation.',
  proc_1_t: 'Send a short note',
  proc_1_d: 'Via WhatsApp or email. No CV needed — a few sentences are enough.',
  proc_2_t: '10-minute call',
  proc_2_d: 'We get to know your strengths and talk openly about which opportunities fit you.',
  proc_3_t: 'Meet in person',
  proc_3_d: 'In Lucerne at Hertensteinstrasse 58 or directly in your region.',
  man_no: 'What we believe · Talent. Drive. Opportunity.',
  man_title: 'No passengers.<span class="manifesto-accent"> Only drivers.</span>',
  man_lead: 'We believe in personality, ambition and the confidence to take opportunities. Ready to take the wheel? Message us in 60 seconds — we reply personally within 24 hours.',
  cta_manifesto_wa: 'Start on WhatsApp now',
  cta_manifesto_form: 'Fill out quick enquiry',
  form_no: '05 · Quick enquiry',
  form_title: 'Enquire in one minute.',
  form_lead: 'We turn your answers into a message. You send it directly via WhatsApp or email — no portals and no CV required.',
  form_privacy: 'Your details go only to us and are used solely to process your enquiry.',
  f_name: 'First name',
  f_region: 'Town or region',
  f_track: 'Your focus',
  f_track_talent: 'Sales Talent',
  f_track_lead: 'Sales Leadership',
  f_track_changer: 'Career changer',
  f_track_company: 'Company (hiring)',
  f_lang: 'Language',
  f_lang_ch: 'Swiss German',
  f_lang_de: 'German (fluent)',
  f_lang_en: 'English',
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
  f_ready_head: 'Message prepared. If no app opens, copy the text for WhatsApp (+41 78 322 29 29) or email (jobs@mitfahrt.ch).',
  f_copy: 'Copy message',
  f_copied: 'Copied',
  faq_no: '06 · Questions',
  faq_title: 'What candidates often ask us.',
  faq_1_q: 'Why are there no salary numbers on this page?',
  faq_1_a: 'Because compensation is personal and individual. Fixed income, expenses, company car, smartphone and performance benefits depend on your experience and the specific role — we discuss everything openly in our first conversation.',
  faq_2_q: 'Is this pyramid selling or commission only?',
  faq_2_a: 'No. We place candidates into serious permanent roles with a fixed salary, company car, smartphone and clear benefits. Performance commissions come on top.',
  faq_3_q: 'Do I need sales experience?',
  faq_3_a: 'Experience in field sales, account management or leadership helps, but is not required. Ambitious career changers with drive and persuasion skills are very welcome.',
  faq_4_q: 'Do I have to send a CV?',
  faq_4_a: 'Not for the first contact. A short message is completely enough. We only need documents later.',
  faq_5_q: 'Who does Mitfahrt.ch work with?',
  faq_5_a: 'We work with companies that need people who can truly sell — and we support sales talent and sales leaders across Switzerland.',
  faq_6_q: 'How quickly will I hear back?',
  faq_6_a: 'Usually within 24 hours, personally and never automated.',
  foot_claim: 'Putting sales careers in the fast lane. Talent. Drive. Opportunity.',
  foot_privacy: 'If you contact us via WhatsApp, email or the quick enquiry, we use your details solely to process your enquiry. This page sets no tracking cookies; all fonts are self-hosted.',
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
    subject: 'Kurzanfrage MITFAHRT.CH',
    simple: (utm) => {
      const base = 'Grüezi MITFAHRT-Team, ich interessiere mich für eine Sales-Karriere über Mitfahrt.ch. Können wir kurz sprechen?';
      return utm ? `${base}\n(Quelle: ${utm})` : base;
    },
    build: (d) => [
      'Grüezi MITFAHRT-Team,',
      'ich interessiere mich für eine Zusammenarbeit mit Mitfahrt.ch.',
      '',
      `Vorname: ${d.name}`,
      `Region: ${d.region}`,
      d.focus ? `Fokus: ${d.focus}` : '',
      d.language ? `Sprache: ${d.language}` : '',
      d.start ? `Start: ${d.start}` : '',
      `Verkaufserfahrung: ${d.exp}`,
      d.note ? `\nKurz zu mir: ${d.note}` : '',
      d.utm ? `\nQuelle: ${d.utm}` : '',
      '',
      'Ich freue mich auf ein kurzes Gespräch.',
    ].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n'),
  },
  en: {
    subject: 'Enquiry MITFAHRT.CH',
    simple: (utm) => {
      const base = 'Hello MITFAHRT team, I am interested in sales career opportunities via Mitfahrt.ch. Could we have a short call?';
      return utm ? `${base}\n(Source: ${utm})` : base;
    },
    build: (d) => [
      'Hello MITFAHRT team,',
      'I am interested in connecting with Mitfahrt.ch.',
      '',
      `First name: ${d.name}`,
      `Region: ${d.region}`,
      d.focus ? `Focus: ${d.focus}` : '',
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
  return `whatsapp://send?phone=${CONFIG.whatsappNumber}&text=${encodeURIComponent(text)}`;
}
function mailLink(subject, body) {
  return `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function updateContactLinks() {
  const m = MESSAGES[state.lang];
  const simpleText = m.simple(state.utm);
  document.querySelectorAll('.js-whatsapp').forEach((a) => {
    a.href = waLink(simpleText);
  });
  document.querySelectorAll('.js-email').forEach((a) => {
    a.href = mailLink(m.subject, simpleText);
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
  updateContactLinks();
  try { localStorage.setItem('mitfahrt-lang', lang); } catch (e) { /* storage blocked */ }
}

function initLanguage() {
  let saved = 'de';
  try { saved = localStorage.getItem('mitfahrt-lang') || 'de'; } catch (e) { /* ignore */ }
  if (saved === 'en') applyLanguage('en');
  else updateContactLinks();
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
    const channel = event.submitter?.value || 'whatsapp';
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
      focus: getChipLabel('Fokus'),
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

    trackEvent('form_submit', { channel, utm: state.utm || 'direct' });

    if (channel === 'whatsapp') {
      window.location.href = waLink(text);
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
