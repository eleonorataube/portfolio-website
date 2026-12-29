// LV / EN language switch. The Latvian text is what's written in index.html;
// the English versions live here, matched by the element's data-i18n key
// (text), data-i18n-alt (image alt text) or data-i18n-aria (aria-label).
// On a first visit the language follows the browser's settings; after that
// the visitor's choice is remembered. ?lang=en / ?lang=lv in the URL wins.
var I18N_EN = {
  'meta.title': 'Eleonora Taube - Portfolio',
  'meta.description': 'Eleonora Taube - PR specialist, graphic designer and social media specialist. There is beauty in simplicity.',

  'nav.about': 'About',
  'nav.experience': 'Experience',
  'nav.projects': 'Projects',
  'nav.contact': 'Contact',

  'hero.hello': 'Hey, I\'m...',
  'role.pr': 'PR specialist',
  'role.design': 'Graphic designer',
  'role.social': 'Social media specialist',

  'about.title': 'About me',
  'about.lead': 'I\'m Eleonora - a communication and design specialist with a passion for turning ideas into visual stories.',
  'about.p1': 'I love creating solutions where aesthetics, meaning and functionality meet. I\'m interested in visual identity, digital communication and social media content, with a particular focus on how a visual message can speak to people, evoke emotion and stay in their memory.',
  'about.p2': 'Good design isn\'t just visually appealing - it\'s thoughtful, clear and has a story of its own. It\'s in this balance between creativity and strategy that I find the most inspiration.',
  'about.note': 'that\'s me',

  'skills.title': 'Skills',
  'skills.comm.title': 'Communication &amp; digital',
  'skills.comm.1': 'Brand communication',
  'skills.comm.2': 'Communication planning',
  'skills.comm.3': 'Social media strategy',
  'skills.comm.4': 'Social media management',
  'skills.comm.5': 'Content creation &amp; copywriting',
  'skills.comm.6': 'Press releases',
  'skills.comm.7': 'Website administration',
  'skills.comm.8': 'Presenting &amp; public speaking',
  'skills.comm.9': 'Integrating AI tools into workflows',
  'skills.design.title': 'Design',
  'skills.design.1': 'Visual identity',
  'skills.design.2': 'Infographics',
  'skills.design.3': 'Digital presence building',
  'skills.design.4': 'UI/UX design',
  'skills.design.5': 'Prototyping',
  'skills.design.6': 'Photography &amp; photo editing',
  'skills.design.7': 'Video editing',
  'skills.people.title': 'Working with people',
  'skills.people.1': 'Project coordination',
  'skills.people.2': 'Client collaboration',
  'skills.people.3': 'Event organisation',
  'skills.people.4': 'Patient and client coordination',
  'skills.tools.title': 'Tools',
  'skills.tools.8': 'Content management systems (WordPress, Mozello, TVP)',
  'skills.tools.13': 'Claude &amp; MCP integrations',

  'exp.title': 'Experience',
  'job1.title': 'PR specialist',
  'job1.text': 'Website administration and management, social media management and communication planning, creating visual materials and infographics, press releases, event organisation.',
  'job2.title': 'Freelance graphic designer',
  'job2.text': 'Visual identity and graphic design solutions for brands and companies: thoughtful, aesthetic and tailored to their audience. An individual approach to every project and close collaboration with clients - from idea to final result.',
  'job3.title': 'Patient coordinator',
  'job3.text': 'Coordinating oncology patients in outpatient surgery - keeping the treatment process and the flow of information between patients, doctors and hospital departments running smoothly.',
  'exp.also': 'Also',
  'also.1': '<strong>Digital content creation</strong> student company "Trīsreizējs" · US company "Lift" · company "Milzu!" · Physical activity clinic "4x4"',
  'also.2': '<strong>Dance teacher</strong> Pre-professional dance school "Benefice"',
  'also.3': '<strong>Executive assistant</strong> Physical activity clinic "4x4"',

  'proj.title': 'Projects',
  'case1.title': 'Infographics',
  'case1.text': 'Informative visuals that make complex information clear and easy to take in.',
  'case2.title': 'Social media visuals',
  'case2.text': 'Visuals and templates for social media that work for both the brand and its audience.',
  'case3.title': 'Photography',
  'case3.text': 'Moments, details and perspectives that catch the eye.',

  'contact.city': 'Riga, Latvia',

  'alt.hero-doorway': 'Black and white shot - Eleonora in a leather jacket standing in a doorway in a concrete room',
  'alt.par-mani-portrait': 'Portrait against a red studio background, in a black dress',
  'alt.infografika-2': 'Infographic "Lymphostasis is a chronic condition": stages, factors and a strategy for easing it',
  'alt.infografika-bereal': 'Infographic about the BeReal app: usability, engagement and significance',
  'alt.linkedin-content-fire': 'LinkedIn visual: Content is fire, social media is gasoline',
  'alt.linkedin-roles': 'LinkedIn visual: Some roles don\'t just teach you skills. They shape how you see people.',
  'alt.soc-fb': 'Social media visual: specialist consultations and dental health in numbers',
  'alt.soc-vecmates-vizites': 'Social media visual about the pilot project "Midwife home visit"',
  'alt.soc-web-mockups': 'Social media visual "Take a look!" with a website mockup on a phone',
  'alt.coming-soon': 'Event speaker announcement: Elizabete Tauriņa and Egija Troščenko',
  'alt.atplauksti-atsauksmes': 'Reviews of the event "Blossom into Femininity" ("Atplauksti sievišķībā")',
  'alt.atplauksti-jolanta': 'Speaker announcement for the event "Blossom into Femininity": Jolanta',
  'alt.fotografija-4': 'Dancers at the barre with raised arms',
  'alt.fotografija-2': 'Close-up of leg lines in a studio',
  'alt.fotografija-3': 'Neck and shoulder line, close-up',
  'alt.fotografija-6': 'Dancers in motion in a dance hall',
  'alt.fotografija-5': 'Blurred legs in a dance hall',
  'alt.fotografija-1': 'Amsterdam street with passing cars, black and white shot',

  'aria.down': 'Scroll down',
  'aria.close': 'Close',
  'aria.prev': 'Previous image',
  'aria.next': 'Next image',
  'aria.stripPrev': 'Previous images',
  'aria.stripNext': 'Next images'
};

(function () {
  var html = document.documentElement;
  var desc = document.querySelector('meta[name="description"]');
  // Latvian strings for things script.js creates, plus the page title
  var lv = {
    'meta.title': document.title,
    'meta.description': desc ? desc.content : '',
    'aria.stripPrev': 'Iepriekšējie attēli',
    'aria.stripNext': 'Nākamie attēli'
  };
  var targets = [
    ['[data-i18n]', 'data-i18n', 'innerHTML'],
    ['[data-i18n-alt]', 'data-i18n-alt', 'alt'],
    ['[data-i18n-aria]', 'data-i18n-aria', 'aria-label']
  ];
  // Remember the Latvian originals before anything is swapped
  targets.forEach(function (t) {
    document.querySelectorAll(t[0]).forEach(function (el) {
      lv[el.getAttribute(t[1])] = t[2] === 'innerHTML' ? el.innerHTML : el.getAttribute(t[2]);
    });
  });

  window.t = function (key) {
    var dict = html.lang === 'en' ? I18N_EN : lv;
    return dict[key] != null ? dict[key] : lv[key];
  };

  function apply(lang) {
    html.lang = lang;
    targets.forEach(function (t) {
      document.querySelectorAll(t[0]).forEach(function (el) {
        var v = window.t(el.getAttribute(t[1]));
        if (v == null) return;
        if (t[2] === 'innerHTML') el.innerHTML = v;
        else el.setAttribute(t[2], v);
      });
    });
    document.title = window.t('meta.title');
    if (desc) desc.content = window.t('meta.description');
    document.querySelectorAll('.lang-switch [data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    document.dispatchEvent(new CustomEvent('langchange'));
  }

  var param = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  // First visit: Latvian if the browser lists Latvian among its languages,
  // English for everyone else
  var browser = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''])
    .some(function (l) { return /^lv\b/i.test(l); }) ? 'lv' : 'en';
  var start = param === 'en' || param === 'lv' ? param
    : saved === 'en' || saved === 'lv' ? saved
    : browser;
  if (start === 'en') apply('en');

  document.querySelectorAll('.lang-switch [data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      var lang = b.dataset.lang;
      if (lang === html.lang) return;
      apply(lang);
      try { localStorage.setItem('lang', lang); } catch (e) {}
    });
  });
})();
