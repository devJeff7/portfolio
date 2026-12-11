const english = {
  "case.crm.image": "Enlarge the Capital Elite screenshot (new tab)",
  "case.warden.image": "Enlarge the N1 / Zentry dashboard image (new tab)",
  "case.read": "Read the case study",
  "case.role": "My contribution",
  "case.decision": "Technical decision",
  "case.crm.caption": "Recommendation screen with sample data",
  "case.crm.summary": "CRM for financial advisors to track leads and portfolios and review investment suggestions with explanations.",
  "case.crm.role": "I built the MVP with lead and portfolio management, a recommendation review workflow, multifactor authentication and automated tests.",
  "case.crm.decision": "I separated the recommendation engine from the CRM API. The API validates the result and records the context behind each suggestion so advisors can review it and the team can audit the decision.",
  "case.warden.caption": "Dashboard demo from the Warden Labs site",
  "case.warden.summary": "A portal for managing cases, documents and customer support, with an internal dashboard for operations and sales.",
  "case.warden.role": "I developed the portal at Warden Labs, including authentication, permissions, notifications and PDF generation.",
  "case.warden.decision": "I separated the staff workspace from the customer portal. Customers can see the status, documents and messages for their own case, while the team manages operations from an internal dashboard.",
  "skip": "Skip to content",
  "nav.about": "About",
  "nav.projects": "Projects",
  "nav.experience": "Experience",
  "nav.contact": "Contact",
  "cta.projects": "View projects",
  "cta.cv": "Download résumé",
  "about.title": "From code to product.",
  "about.p1": "I am a full stack developer and the founder of Warden Labs. I build customer portals, from the interface to the database, using React, Next.js, Node.js, TypeScript and PostgreSQL.",
  "about.p2": "I also have experience supporting TOTVS Protheus and build applied AI projects, including a CRM with explainable recommendations.",
  "skills.title": "Skills",
  "projects.title": "Selected projects.",
  "filter.all": "All",
  "badge.featured": "Featured",
  "badge.ml": "Machine Learning",
  "badge.backend": "Backend",
  "badge.fullstack": "Full-Stack",
  "badge.frontend": "Frontend",
  "badge.tools": "Productivity",
  "badge.private": "Private",
  "proj.crm": "CRM for managing leads and portfolios, with explainable AI recommendations, multifactor authentication and automated tests.",
  "proj.previsor.title": "Housing Price Predictor",
  "proj.previsor": "App that estimates property prices from real-estate features, combining a predictive model with a web interface.",
  "proj.monitor.title": "API Monitoring System",
  "proj.monitor": "Tool to track the health of external APIs: status, latency and availability, with dashboard and alerts.",
  "proj.loja.title": "Angular E-commerce",
  "proj.loja": "E-commerce with cart, login, banners and checkout. Angular frontend integrated with Node.js backend and PostgreSQL.",
  "proj.abarth.title": "Abarth Landing Page",
  "proj.abarth": "Commercial landing page inspired by Abarth's visual identity, focused on performance and responsiveness.",
  "proj.trello": "Kanban-style task board with drag-and-drop between columns, lists and cards to organize activities.",
  "proj.clinica.title": "CRM for Clinics",
  "proj.clinica": "In-progress system to manage private medical appointments: scheduling, history and patient records.",
  "proj.wip": "In development",
  "proj.privateNote": "Private repository",
  "proj.see": "View on GitHub →",
  "exp.title": "My journey.",
  "exp.swot.role": "Junior Full-Stack Developer — Swot Hub",
  "exp.swot.period": "Apr 2026 – Aug 2026",
  "exp.swot.b1": "Built TNT Fit with TypeScript, Angular and React.",
  "exp.swot.b2": "Developed the Node.js backend.",
  "exp.swot.b3": "Database modeling and maintenance on Supabase.",
  "exp.calc.role": "Support Analyst — Calcgraf",
  "exp.calc.period": "Apr 2025 – Oct 2025",
  "exp.calc.b1": "Supported and fixed issues in TOTVS Protheus/ADVPL.",
  "exp.calc.b2": "Reviewed data and documented patches using TCLOUD.",
  "exp.calc.b3": "Handling, reviewing and organizing databases to ensure information integrity.",
  "exp.minsait.role": "IT Apprentice — Minsait",
  "exp.minsait.period": "Oct 2024 – Apr 2025",
  "exp.minsait.b1": "Internal systems support and handling user tickets.",
  "exp.minsait.b2": "Data handling and support documenting processes and manuals.",
  "exp.minsait.b3": "Collaborative work in a structured corporate environment.",
  "edu.title": "Education",
  "edu.fatec.period": "Dec 2023 – Dec 2025 (completed)",
  "edu.etec.title": "ETEC — Systems Development (Technical degree)",
  "contact.title": "Let’s talk?",
  "nav.courses": "Courses",
  "hero.role": "Full Stack Developer",
  "hero.description": "I build web products that connect interfaces, APIs and data. Founder of Warden Labs.",
  "proj.warden": "Portals for managing workflows, documents, support and sales, with permissions, notifications and PDF generation.",
  "proj.live": "Visit site ↗",
  "story.label": "Experience by company",
  "exp.label": "Professional experience",
  "exp.warden.role": "Founder and Full Stack Developer · Warden Labs",
  "edu.fatec.title": "FATEC Ipiranga · Systems Analysis and Development",
  "skills.backend": "Back end and data",
  "skills.quality": "Quality and tools",
  "courses.title": "Courses and specializations",
  "courses.agile": "Agile Methodologies",
  "nav.toggle": "Navigation menu",
  "nav.label": "Main navigation",
  "lang.label": "Switch to Portuguese",
  "theme.label": "Dark mode",
  "filter.label": "Filter projects by technology"
};


const translatable = [...document.querySelectorAll('[data-i18n], [data-label]')].map(element => {
  const attribute = element.hasAttribute('data-label') ? 'aria-label' : null;
  const key = element.dataset.label || element.dataset.i18n;
  const original = attribute ? element.getAttribute(attribute) : element.textContent;
  return { element, attribute, key, original };
});
const root = document.documentElement;
const langToggle = document.querySelector('#lang-toggle');
const themeToggle = document.querySelector('#theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let chosenTheme;
try {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light' || savedTheme === 'dark') chosenTheme = savedTheme;
} catch {}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The controls still work when storage is unavailable.
  }
}

function applyLanguage(language) {
  root.lang = language;
  const isEnglish = language === 'en';
  translatable.forEach(({ element, attribute, key, original }) => {
    const text = isEnglish ? english[key] || original : original;
    if (attribute) {
      element.setAttribute(attribute, text);
    } else {
      element.textContent = text;
    }
  });
  document.querySelector('#lang-label').textContent = isEnglish ? 'PT' : 'EN';
  langToggle.title = langToggle.getAttribute('aria-label');
  updateThemeControl();
}

langToggle.addEventListener('click', () => {
  const language = root.lang === 'en' ? 'pt-br' : 'en';
  applyLanguage(language);
  savePreference('lang', language);
});

function updateThemeControl() {
  const dark = root.dataset.theme === 'dark';
  themeToggle.setAttribute('aria-pressed', String(dark));
  themeToggle.title = root.lang === 'en'
    ? (dark ? 'Switch to light mode' : 'Switch to dark mode')
    : (dark ? 'Ativar modo claro' : 'Ativar modo escuro');
  themeColor.content = getComputedStyle(root).getPropertyValue('--hero').trim();
}

function applyTheme() {
  root.dataset.theme = chosenTheme || (systemTheme.matches ? 'dark' : 'light');
  updateThemeControl();
}

let themeTransition;
let themeFadeTimer;

function switchTheme() {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  const commit = () => {
    chosenTheme = nextTheme;
    savePreference('theme', chosenTheme);
    applyTheme();
  };

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    commit();
    return;
  }

  if (typeof document.startViewTransition !== 'function') {
    root.classList.add('theme-fade');
    commit();
    clearTimeout(themeFadeTimer);
    themeFadeTimer = setTimeout(() => root.classList.remove('theme-fade'), 360);
    return;
  }

  if (themeTransition) return;
  const button = themeToggle.getBoundingClientRect();
  const x = button.left + button.width / 2;
  const y = button.top + button.height / 2;
  const radius = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)));
  root.style.setProperty('--theme-origin', `${x}px ${y}px`);
  root.style.setProperty('--theme-radius', `${radius}px`);
  root.classList.add('theme-reveal');

  themeTransition = document.startViewTransition(commit);
  themeTransition.finished.then(finishThemeTransition, finishThemeTransition);
}

function finishThemeTransition() {
  root.classList.remove('theme-reveal');
  root.style.removeProperty('--theme-origin');
  root.style.removeProperty('--theme-radius');
  themeTransition = undefined;
}

themeToggle.addEventListener('click', switchTheme);
systemTheme.addEventListener('change', applyTheme);

const filters = [...document.querySelectorAll('.filter-btn')];
const projects = [...document.querySelectorAll('.project')];

filters.forEach(filter => {
  filter.addEventListener('click', () => {
    const selected = filter.dataset.filter;
    filters.forEach(button => button.setAttribute('aria-pressed', String(button === filter)));
    projects.forEach(project => {
      project.hidden = selected !== 'all' && !project.dataset.tags.split(',').includes(selected);
    });
  });
});

applyTheme();
applyLanguage(root.lang);

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('.hero');
const portraitStage = document.querySelector('.portrait-stage');
const portraitArt = portraitStage.querySelector('.portrait-art');
const activeAnimations = new Set();
const revealed = new WeakSet();
const revealTargets = document.querySelectorAll('.section h2, .project, .timeline-item, .course-card');

function playEntrance(element, delay = 0) {
  const animation = element.animate(
    [{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }],
    { duration: 640, delay, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' }
  );
  activeAnimations.add(animation);
  animation.finished.then(
    () => activeAnimations.delete(animation),
    () => activeAnimations.delete(animation)
  );
}

const revealObserver = new IntersectionObserver(entries => {
  if (hero.dataset.motion !== 'on') return;
  entries.filter(entry => entry.isIntersecting).forEach((entry, index) => {
    revealObserver.unobserve(entry.target);
    revealed.add(entry.target);
    if (!entry.target.matches(':focus-within')) playEntrance(entry.target, Math.min(index, 3) * 75);
  });
}, { threshold: 0.12 });

function updateMotion() {
  const allowed = !reducedMotion.matches;
  root.toggleAttribute('data-motion-paused', !allowed);
  hero.dataset.motion = allowed ? 'on' : 'off';
  if (!allowed) {
    activeAnimations.forEach(animation => animation.cancel());
    revealObserver.disconnect();
    resetGaze();
  } else {
    revealTargets.forEach(element => {
      if (!revealed.has(element) && element.getClientRects().length && element.getBoundingClientRect().top >= innerHeight) {
        revealObserver.observe(element);
      }
    });
  }
}

reducedMotion.addEventListener('change', updateMotion);
updateMotion();

if (hero.dataset.motion === 'on') {
  document.querySelectorAll('.hero-content > *').forEach((element, index) => playEntrance(element, index * 90));
}

function resetGaze() {
  portraitStage.removeAttribute('data-tracking');
  portraitStage.style.removeProperty('--gaze-x');
  portraitStage.style.removeProperty('--gaze-y');
  portraitStage.style.removeProperty('--head-x');
  portraitStage.style.removeProperty('--head-y');
  portraitStage.style.removeProperty('--head-tilt');
}

if (matchMedia('(any-pointer: fine)').matches) {
  hero.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || hero.dataset.motion !== 'on') return;
    const matrix = portraitArt.getScreenCTM();
    if (!matrix) return;

    const pointer = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    const horizontal = Math.max(-1, Math.min(1, (pointer.x - 440) / 505));
    const vertical = Math.max(-1, Math.min(1, (pointer.y - 266) / 450));
    portraitStage.style.setProperty('--gaze-x', `${horizontal * 4.5}px`);
    portraitStage.style.setProperty('--gaze-y', `${vertical * 2.2}px`);
    portraitStage.style.setProperty('--head-x', `${horizontal * 6}px`);
    portraitStage.style.setProperty('--head-y', `${vertical * 3}px`);
    portraitStage.style.setProperty('--head-tilt', `${horizontal * 1.8}deg`);
    portraitStage.setAttribute('data-tracking', '');
  });
  hero.addEventListener('pointerleave', resetGaze);
  addEventListener('blur', resetGaze);
}

const storyHandoff = document.querySelector('.story-handoff');
root.dataset.handoffReady = '';
const story = document.querySelector('#experiencia');
const storySteps = [...story.querySelectorAll('.story-step')];
const storyLinks = [...story.querySelectorAll('.story-nav a')];
const storyPreview = story.querySelector('.story-preview');
const storyPreviewName = story.querySelector('.story-preview-name');
let currentStep;

function updateStory() {
  const readingLine = innerHeight * 0.5;
  const bounds = story.getBoundingClientRect();
  if (bounds.top > innerHeight || bounds.bottom < 0) return;
  const step = storySteps.findLast(item => item.getBoundingClientRect().top <= readingLine) || storySteps[0];
  if (step === currentStep) return;

  currentStep?.removeAttribute('data-active');
  step.setAttribute('data-active', '');
  currentStep = step;
  storyLinks.forEach(link => {
    if (link.hash === `#${step.id}`) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  storyPreview.dataset.company = step.id.replace('experiencia-', '');
  storyPreviewName.textContent = step.dataset.company;
  if (hero.dataset.motion === 'on' && storyPreview.getClientRects().length) {
    playEntrance(storyPreviewName);
  }
}
story.dataset.storyReady = '';

function updateHandoff() {
  if (reducedMotion.matches) return;
  const top = storyHandoff.getBoundingClientRect().top;
  const travel = storyHandoff.offsetHeight + innerHeight * 0.22;
  const progress = Math.max(0, Math.min(1, (innerHeight * 0.72 - top) / travel));
  root.style.setProperty('--handoff-progress', progress);
}

const topbar = document.querySelector('.topbar');
const menuToggle = topbar.querySelector('.menu-toggle');
const mobileMenu = matchMedia('(max-width: 800px)');
const navSections = [...topbar.querySelectorAll('.topbar-links a')].map(link => ({
  link,
  section: document.getElementById(link.hash.slice(1))
}));
let currentNavLink;

function setMenuOpen(open) {
  topbar.toggleAttribute('data-menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
}

function updateNavigation() {
  const readingLine = topbar.offsetHeight + innerHeight * .18;
  // Contato may be shorter than the viewport, so it cannot always reach the reading line.
  const atBottom = scrollY > 0 && Math.ceil(scrollY + innerHeight) >= root.scrollHeight;
  const active = atBottom ? navSections.at(-1) : navSections.findLast(({ section }) =>
    section.getBoundingClientRect().top <= readingLine
  );
  if (active?.link === currentNavLink) return;
  currentNavLink?.removeAttribute('aria-current');
  currentNavLink = active?.link;
  currentNavLink?.setAttribute('aria-current', 'location');
}

topbar.dataset.menuReady = '';
menuToggle.hidden = false;
menuToggle.addEventListener('click', () => {
  const open = !topbar.hasAttribute('data-menu-open');
  setMenuOpen(open);
  if (open) navSections[0].link.focus();
});
topbar.addEventListener('keydown', event => {
  if (event.key === 'Escape' && topbar.hasAttribute('data-menu-open')) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});
topbar.addEventListener('click', event => {
  if (event.target.closest('a')) setMenuOpen(false);
});
document.addEventListener('click', event => {
  if (!topbar.contains(event.target)) setMenuOpen(false);
});
mobileMenu.addEventListener('change', () => setMenuOpen(false));

let scrollFrame;
function updateScrollEffects() {
  const distance = root.scrollHeight - innerHeight;
  root.style.setProperty('--scroll-progress', distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0);
  updateHandoff();
  updateStory();
  updateNavigation();
  scrollFrame = undefined;
}

function scheduleScrollEffects() {
  scrollFrame ??= requestAnimationFrame(updateScrollEffects);
}

addEventListener('scroll', scheduleScrollEffects, { passive: true });
addEventListener('resize', scheduleScrollEffects);
reducedMotion.addEventListener('change', scheduleScrollEffects);
new ResizeObserver(scheduleScrollEffects).observe(document.body);
updateScrollEffects();

const badgeObserver = new IntersectionObserver(entries => {
  entries.forEach(({ target, isIntersecting }) => target.toggleAttribute('data-badge-visible', isIntersecting));
}, { rootMargin: '80px' });
document.querySelectorAll('.course-card').forEach(card => badgeObserver.observe(card));
