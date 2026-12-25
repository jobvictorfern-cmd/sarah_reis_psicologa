// A versão em português fica no HTML para funcionar também sem JavaScript.
const translations = {
  pt: {message:'Olá, Sarah! Gostaria de saber mais sobre os atendimentos e os horários disponíveis.'},
  en: {
    title:'Sarah Reis | Career guidance and psychotherapy',
    description:'Career guidance for young people and Jungian psychotherapy for adults navigating separation, a crisis of meaning or a life change. Sarah Reis, CRP 03/28385.',
    message:'Hello, Sarah! I’d like to know more about your services and availability.',
    skip:'Skip to content', role:'Clinical psychologist', nav:'Main navigation', services:'Services', about:'About me', office:'The practice', faq:'FAQs', contact:'Contact', menu:'Menu', language:'Language',
    portrait:'Sarah Reis, clinical psychologist, smiling in a wooden armchair',
    lead:'Look within yourself', accent:'from here?',
    intro:'Career guidance for young people and psychotherapy for adults facing separation, questions of meaning or a change in direction.',
    cta:'Talk to Sarah', how:'How it works',
    career:'Career choices', youngTitle:'“What if I choose the wrong degree?”',
    youngText:'You may have many interests, feel pressure to decide quickly or be having second thoughts about a degree you’ve already started. Career guidance can help you separate what interests you from what others expect of you.',
    youngExample:'We might start by looking at two careers you’re considering. Which parts of a typical working day in each would you like to try before deciding?',
    change:'Life transitions', adultTitle:'“Who am I after so many years together?”',
    adultText:'Separation can change your daily routine, your relationships and your plans for the future. Sometimes life looks much the same on the outside, yet what once felt meaningful no longer does.',
    adultExample:'In therapy, we can talk about what you’ve lost, the roles you’ve taken on over the years and what you’d like to keep or change at this stage in life.',
    sofa:'Sarah sitting on a sofa beside her books', hello:'Hello, I’m',
    bio1:'I’m a clinical psychologist and Jungian analyst. I work with young people making career choices and adults who, after years devoted to family, work or a relationship, are asking themselves what they want for their own lives.',
    bio2:'We can talk about practical decisions as well as the memories, dreams and feelings that come up as you speak about them.',
    talk:'Get in touch', start:'Our first', session:'conversation', read:'Sarah with a book about Eros and Psyche',
    ask:'Send a message', askText:'“Hello, I’d like to know more about your services” is enough. You can save personal details for your session.',
    arrange:'Discuss the details', arrangeText:'We’ll discuss availability, fees and session formats. You can then decide whether to book a first appointment.',
    meet:'Start with what brought you here', meetText:'A difficult choice, a recent conversation or something that keeps happening can be a starting point for exploring a way forward together.',
    see:'Inside the', place:'practice', prev:'Previous photo', next:'Next photo', couch:'Sofa and cushions by the window', chair:'Armchair and bookshelf', reception:'Art and reading table in the waiting room', room:'View of the consulting room',
    before:'Before you', book:'book',
    q1:'Can I get career guidance if I’ve already started a degree?', a1:'Yes. We can explore what’s changed since you made your choice, distinguish challenges with your course from doubts about the profession and consider alternatives.',
    q2:'Can I come to therapy if I’m unsure about separating?', a2:'Yes. That uncertainty can be the starting point for our first conversation. We can explore your feelings, what’s difficult in the relationship and your boundaries. The decision is yours.',
    q3:'How do I know which service to choose?', a3:'Career guidance focuses on education and work choices. Psychotherapy makes space for broader questions about your life. If they overlap, we can talk it through at our first meeting.',
    q4:'How can I ask about fees and availability?', a4:'Contact me on WhatsApp or by email for fees and available times. Appointments are confirmed directly with me.',
    final:'Shall we talk?', contactText:'If you’d like to know more or arrange an appointment, send me a message.', back:'Back to top'
  },
  es: {
    title:'Sarah Reis | Orientación profesional y psicoterapia',
    description:'Orientación profesional para jóvenes y psicoterapia junguiana para adultos ante una crisis, una separación o un cambio de vida. Sarah Reis, CRP 03/28385.',
    message:'¡Hola, Sarah! Me gustaría saber más sobre las consultas y los horarios disponibles.',
    skip:'Ir al contenido', role:'Psicóloga clínica', nav:'Menú principal', services:'Servicios', about:'Sobre mí', office:'Consultorio', faq:'Preguntas', contact:'Contacto', menu:'Menú', language:'Idioma',
    portrait:'Sarah Reis, psicóloga clínica, sonriendo en un sillón',
    lead:'Mira hacia ti', accent:'el siguiente paso?',
    intro:'Orientación profesional para jóvenes y psicoterapia para adultos que atraviesan una separación, una crisis existencial o un cambio de rumbo.',
    cta:'Hablar con Sarah', how:'Cómo funciona',
    career:'Elegir una carrera', youngTitle:'«¿Y si me equivoco de carrera?»',
    youngText:'Quizá te interesan varias áreas, sientes la presión de elegir pronto o ya empezaste una carrera y tienes dudas. En la orientación profesional podemos distinguir lo que te interesa de lo que los demás esperan de ti.',
    youngExample:'Podemos empezar por dos profesiones que estés considerando. ¿Qué aspectos de la rutina diaria de cada una te gustaría probar antes de decidir?',
    change:'Crisis y cambios', adultTitle:'«¿Quién soy después de tantos años en pareja?»',
    adultText:'Una separación puede cambiar tu rutina, tus vínculos y tus planes de futuro. A veces, por fuera la vida parece seguir igual, pero lo que antes tenía sentido ha dejado de tenerlo.',
    adultExample:'En psicoterapia podemos hablar de las pérdidas, de los papeles que has asumido a lo largo de los años y de lo que quieres conservar o cambiar en esta etapa de tu vida.',
    sofa:'Sarah sentada en el sofá junto a sus libros', hello:'Hola, soy',
    bio1:'Soy psicóloga clínica y analista junguiana. Acompaño a jóvenes en sus decisiones profesionales y a adultos que, tras años dedicados a la familia, el trabajo o una relación, vuelven a preguntarse qué quieren para sí mismos.',
    bio2:'En la consulta hay espacio para las decisiones prácticas y también para los recuerdos, los sueños y las emociones que surgen al hablar de ellas.',
    talk:'Contactar conmigo', start:'La primera', session:'conversación', read:'Sarah con un libro sobre Eros y Psique',
    ask:'Envíame un mensaje', askText:'Con un «Hola, me gustaría saber más sobre las consultas» es suficiente. Puedes dejar los detalles personales para la sesión.',
    arrange:'Acordamos los detalles', arrangeText:'Hablamos de horarios, tarifas y modalidades de atención. Tú decides si quieres concertar una primera cita.',
    meet:'Empieza por lo que te trajo aquí', meetText:'Una decisión difícil, una conversación reciente o una situación que se repite pueden ser el punto de partida para pensar juntos en cómo seguir.',
    see:'Conoce el', place:'espacio', prev:'Foto anterior', next:'Foto siguiente', couch:'Sofá con cojines junto a la ventana', chair:'Sillón y estantería con libros', reception:'Cuadros y mesa de lectura en la recepción', room:'Vista general del consultorio',
    before:'Antes de', book:'reservar',
    q1:'¿Puedo recibir orientación profesional si ya empecé una carrera?', a1:'Sí. Podemos explorar qué ha cambiado desde tu decisión inicial, distinguir las dificultades de los estudios de las dudas sobre la profesión y considerar otras posibilidades.',
    q2:'¿Puedo empezar terapia si no sé si quiero separarme?', a2:'Sí. Esa misma duda puede ser el motivo de la primera conversación. Podemos hablar de lo que sientes, de lo que te pesa en la relación y de tus límites. La decisión es tuya.',
    q3:'¿Cómo sé qué servicio elegir?', a3:'La orientación profesional se centra en las decisiones sobre estudios y trabajo. La psicoterapia da cabida a cuestiones más amplias de tu vida. Si ambas se mezclan, podemos hablar de ello en la primera sesión.',
    q4:'¿Cómo puedo consultar tarifas y horarios?', a4:'Escríbeme por WhatsApp o por correo electrónico para consultar tarifas y disponibilidad. La cita se confirma directamente conmigo.',
    final:'¿Hablamos?', contactText:'Si quieres saber más sobre las consultas o concertar una cita, puedes escribirme.', back:'Volver al inicio'
  },
  fr: {
    title:'Sarah Reis | Orientation professionnelle et psychothérapie',
    description:'Orientation professionnelle pour les jeunes et psychothérapie jungienne pour les adultes qui traversent une crise, une séparation ou un changement de vie. Sarah Reis, CRP 03/28385.',
    message:'Bonjour Sarah, j’aimerais en savoir plus sur les consultations et vos disponibilités.',
    skip:'Aller au contenu', role:'Psychologue clinicienne', nav:'Menu principal', services:'Consultations', about:'À propos', office:'Le cabinet', faq:'Questions', contact:'Contact', menu:'Menu', language:'Langue',
    portrait:'Sarah Reis, psychologue clinicienne, souriante dans un fauteuil',
    lead:'Regardez en vous', accent:'quelle voie suivre ?',
    intro:'Orientation professionnelle pour les jeunes et psychothérapie pour les adultes qui vivent une séparation, une crise existentielle ou un changement de cap.',
    cta:'Écrire à Sarah', how:'Comment ça marche',
    career:'Choix de carrière', youngTitle:'« Et si je me trompais de voie ? »',
    youngText:'Plusieurs domaines vous intéressent, vous ressentez la pression de choisir vite ou vous doutez de la filière que vous avez choisie. Le travail d’orientation permet de distinguer vos centres d’intérêt des attentes de votre entourage.',
    youngExample:'Nous pouvons commencer par deux métiers que vous envisagez. Quels aspects du quotidien de chacun aimeriez-vous découvrir avant de choisir ?',
    change:'Crises et transitions', adultTitle:'« Qui suis-je après tant d’années à deux ? »',
    adultText:'Une séparation peut bouleverser le quotidien, les liens et les projets d’avenir. Parfois, en apparence, rien n’a changé, mais ce qui avait du sens pour vous n’en a plus.',
    adultExample:'En psychothérapie, nous pouvons parler de ce que vous avez perdu, des rôles que vous avez assumés au fil des années et de ce que vous souhaitez garder ou changer à cette étape de votre vie.',
    sofa:'Sarah assise sur un canapé à côté de ses livres', hello:'Je suis',
    bio1:'Psychologue clinicienne et analyste jungienne, j’accompagne les jeunes dans leurs choix professionnels et les adultes qui, après des années consacrées à la famille, au travail ou à une relation, se demandent à nouveau ce qu’ils souhaitent pour eux-mêmes.',
    bio2:'Notre dialogue fait place aux décisions concrètes comme aux souvenirs, aux rêves et aux émotions qui surgissent quand vous en parlez.',
    talk:'Me contacter', start:'Le premier', session:'échange', read:'Sarah avec un livre sur Éros et Psyché',
    ask:'Envoyez-moi un message', askText:'Un simple « Bonjour, j’aimerais en savoir plus sur les consultations » suffit. Vous pouvez garder les détails personnels pour la séance.',
    arrange:'Précisons les modalités', arrangeText:'Nous parlons des disponibilités, des tarifs et du déroulement des séances. Vous décidez ensuite si vous souhaitez prendre un premier rendez-vous.',
    meet:'Partons de ce qui vous amène', meetText:'Un choix difficile, une conversation récente ou une situation qui se répète peuvent être le point de départ d’une réflexion commune sur la suite.',
    see:'Découvrir le', place:'cabinet', prev:'Photo précédente', next:'Photo suivante', couch:'Canapé et coussins près de la fenêtre', chair:'Fauteuil et bibliothèque', reception:'Tableaux et table de lecture à l’accueil', room:'Vue d’ensemble du cabinet',
    before:'Avant le', book:'rendez-vous',
    q1:'Puis-je faire un bilan d’orientation si j’ai déjà commencé mes études ?', a1:'Oui. Nous pouvons explorer ce qui a changé depuis votre choix initial, distinguer les difficultés liées aux études des doutes sur le métier et envisager d’autres pistes.',
    q2:'Puis-je consulter si je ne sais pas encore si je veux me séparer ?', a2:'Oui. Cette hésitation peut être le point de départ du premier échange. Nous pouvons parler de vos émotions, de ce qui vous pèse dans la relation et de vos limites. La décision vous appartient.',
    q3:'Comment choisir le type d’accompagnement ?', a3:'L’orientation porte sur les choix d’études et de métier. La psychothérapie permet d’aborder des questions plus larges. Si les deux se rejoignent, nous pouvons en parler lors de la première séance.',
    q4:'Comment connaître les tarifs et les disponibilités ?', a4:'Écrivez-moi sur WhatsApp ou par e-mail pour connaître les tarifs et les créneaux disponibles. Je vous confirme directement le rendez-vous.',
    final:'On en parle ?', contactText:'Pour en savoir plus sur les consultations ou prendre rendez-vous, vous pouvez m’écrire.', back:'Retour en haut'
  }
};

const pages = {
  "en": {
    "home": "Home",
    "care": "Career guidance",
    "therapy": "Therapy for adults",
    "careShort": "For young people choosing a career or reconsidering their course of study.",
    "therapyShort": "For anyone facing a separation, going through a crisis or questioning what still feels meaningful.",
    "careLink": "Explore career guidance",
    "therapyLink": "Explore therapy",
    "bioLink": "More about me",
    "profile": "Sarah Reis smiling with her chin resting on her hand",
    "glasses": "Sarah Reis wearing glasses beside a plant",
    "approach": "A Jungian approach",
    "approachText": "Sometimes a question about the future brings up an old memory. Talking about a career choice, for instance, you might remember the first time someone told you what you should become. How does that memory affect your decision today?",
    "officeText": "Take a look at the consulting room and waiting area. Contact me before visiting for the address and an appointment.",
    "faqTitle": "Frequently asked questions",
    "q5": "Do I need to share my story on WhatsApp?",
    "q6": "What can I talk about in the first session?",
    "other": "Still have questions?",
    "direct": "Phone and email",
    "pages": "Pages",
    "bookLink": "Getting started",
    "visit": "See the practice",
    "wa": "Chat on WhatsApp",
    "contactGuide": "You can ask about fees and availability by WhatsApp, phone or email. Save personal details for your session."
  },
  "es": {
    "home": "Inicio",
    "care": "Orientación profesional",
    "therapy": "Psicoterapia para adultos",
    "careShort": "Para jóvenes que están eligiendo una profesión o reconsiderando sus estudios.",
    "therapyShort": "Para quienes atraviesan una separación, viven una crisis o se preguntan qué sigue teniendo sentido.",
    "careLink": "Conocer la orientación",
    "therapyLink": "Conocer la psicoterapia",
    "bioLink": "Más sobre mí",
    "profile": "Sarah Reis sonriendo con la mano en la barbilla",
    "glasses": "Sarah Reis con gafas junto a una planta",
    "approach": "La escucha junguiana",
    "approachText": "A veces, una pregunta sobre el futuro trae un viejo recuerdo. Al hablar de una elección profesional, quizás recuerdes la primera vez que alguien te dijo qué debías ser. ¿Qué relación tiene ese recuerdo con tu decisión de hoy?",
    "officeText": "Conoce la sala de consulta y la recepción. Escríbeme antes de tu visita para saber la dirección y acordar una cita.",
    "faqTitle": "Preguntas frecuentes",
    "q5": "¿Tengo que contar mi historia por WhatsApp?",
    "q6": "¿De qué puedo hablar en la primera sesión?",
    "other": "¿Tienes más preguntas?",
    "direct": "Teléfono y correo",
    "pages": "Páginas",
    "bookLink": "Cómo empezar",
    "visit": "Ver el consultorio",
    "wa": "Hablar por WhatsApp",
    "contactGuide": "Puedes preguntar por horarios y tarifas por WhatsApp, teléfono o correo. Reserva los detalles personales para la sesión."
  },
  "fr": {
    "home": "Accueil",
    "care": "Orientation professionnelle",
    "therapy": "Psychothérapie pour adultes",
    "careShort": "Pour les jeunes qui choisissent un métier ou envisagent de changer de filière.",
    "therapyShort": "Pour les personnes qui traversent une séparation, une crise ou une perte de sens.",
    "careLink": "Découvrir l’orientation",
    "therapyLink": "Découvrir la psychothérapie",
    "bioLink": "En savoir plus sur moi",
    "profile": "Sarah Reis souriante, la main sous le menton",
    "glasses": "Sarah Reis, avec ses lunettes, près d’une plante",
    "approach": "L’écoute jungienne",
    "approachText": "Une question sur l’avenir fait parfois surgir un souvenir. En parlant d’un choix professionnel, vous vous rappelez peut-être la première fois où quelqu’un vous a dit quel métier faire. Quelle place ce souvenir a-t-il dans votre décision aujourd’hui ?",
    "officeText": "Découvrez le cabinet et la salle d’attente. Contactez-moi avant de venir pour obtenir l’adresse et convenir d’un rendez-vous.",
    "faqTitle": "Questions fréquentes",
    "q5": "Dois-je raconter mon histoire sur WhatsApp ?",
    "q6": "De quoi puis-je parler lors de la première séance ?",
    "other": "D’autres questions ?",
    "direct": "Téléphone et e-mail",
    "pages": "Pages",
    "bookLink": "Comment commencer",
    "visit": "Voir le cabinet",
    "wa": "Écrire sur WhatsApp",
    "contactGuide": "Vous pouvez demander les horaires et les tarifs par WhatsApp, téléphone ou e-mail. Gardez les détails personnels pour la séance."
  }
};
Object.assign(translations.en,{exploreKicker:'Keep exploring',exploreTitle:'Discover more about my work'});
Object.assign(translations.es,{exploreKicker:'Sigue explorando',exploreTitle:'Descubre más sobre mi trabajo'});
Object.assign(translations.fr,{exploreKicker:'Poursuivez votre découverte',exploreTitle:'Découvrez mon travail'});
Object.assign(translations.en,{homeIntro:'Jungian psychologist with a humanistic outlook. My work is centered on the person. I believe in the capacity to find meaning in one’s own life.',how:'More information',mapKicker:'Getting here',mapTitle:'Find it on the map',mapPreview:'Preview using Salvador Shopping. The practice address will be added here.',routeGoogle:'Get directions with Google Maps ↗',routeWaze:'Get directions with Waze ↗',mapDisclaimer:'Example location: this is not the address of the practice.'});
Object.assign(translations.es,{homeIntro:'Psicóloga junguiana con una visión humanista. Mi atención se centra en la persona. Creo en la capacidad de dar sentido a la propia vida.',how:'Más información',mapKicker:'Cómo llegar',mapTitle:'Encuentra el lugar en el mapa',mapPreview:'Vista previa con Salvador Shopping. La dirección del consultorio se añadirá aquí.',routeGoogle:'Cómo llegar con Google Maps ↗',routeWaze:'Cómo llegar con Waze ↗',mapDisclaimer:'Ubicación de ejemplo: no es la dirección del consultorio.'});
Object.assign(translations.fr,{homeIntro:'Psychologue jungienne à sensibilité humaniste. Mon accompagnement est centré sur la personne. Je crois en la capacité de donner un sens à sa propre vie.',how:'Plus d’informations',mapKicker:'Comment venir',mapTitle:'Retrouvez le lieu sur la carte',mapPreview:'Aperçu avec Salvador Shopping. L’adresse du cabinet sera ajoutée ici.',routeGoogle:'Itinéraire avec Google Maps ↗',routeWaze:'Itinéraire avec Waze ↗',mapDisclaimer:'Lieu donné en exemple : ce n’est pas l’adresse du cabinet.'});
Object.assign(translations.en,{homeIntro1:'Jungian psychologist with a humanistic outlook.',homeIntro2:'My work is centered on the person.',homeIntro3:'I believe in the capacity to find meaning in one’s own life.'});
Object.assign(translations.es,{homeIntro1:'Psicóloga junguiana con una visión humanista.',homeIntro2:'Mi atención se centra en la persona.',homeIntro3:'Creo en la capacidad de dar sentido a la propia vida.'});
Object.assign(translations.fr,{homeIntro1:'Psychologue jungienne à sensibilité humaniste.',homeIntro2:'Mon accompagnement est centré sur la personne.',homeIntro3:'Je crois en la capacité de donner un sens à sa propre vie.'});
Object.assign(translations.en,{freeConsult:'Free 30-minute first consultation',freeConsultText:'A short first conversation to ask questions and get to know the approach.',stepMessage:'Get in touch',stepMessageText:'Just say hello; you can save the personal details for later.',stepDetails:'Align the details',stepDetailsText:'We can talk about timing, fees and what sessions are like.',stepStart:'First conversation',stepStartText:'Share what brought you here and we’ll think through what comes next.'});
Object.assign(translations.es,{freeConsult:'Primera consulta gratuita de 30 minutos',freeConsultText:'Un primer encuentro para resolver dudas y conocer la atención.',stepMessage:'Escríbeme',stepMessageText:'Un hola basta; puedes dejar los detalles personales para después.',stepDetails:'Acordamos los detalles',stepDetailsText:'Hablamos de horarios, tarifas y cómo son las consultas.',stepStart:'Primer encuentro',stepStartText:'Cuéntame qué te trae y pensamos en los próximos pasos.'});
Object.assign(translations.fr,{freeConsult:'Première consultation gratuite de 30 minutes',freeConsultText:'Un premier échange pour poser vos questions et découvrir l’accompagnement.',stepMessage:'Écrivez-moi',stepMessageText:'Un bonjour suffit ; vous gardez les détails personnels pour plus tard.',stepDetails:'Définissons les détails',stepDetailsText:'Nous parlons des horaires, tarifs et du déroulement des séances.',stepStart:'Premier échange',stepStartText:'Partagez ce qui vous amène et réfléchissons à la suite.'});
for (const [language,strings] of Object.entries(pages)) Object.assign(translations[language],strings);

// Mantém os atalhos compartilhados antes da divisão do site.
const page = document.body.dataset.page;
const legacy = new Map([
  ['#atendimentos','atendimentos.html'], ['#carreira','atendimentos.html#carreira'],
  ['#recomecos','atendimentos.html#recomecos'], ['#como-funciona','atendimentos.html#como-funciona'],
  ['#sobre','sobre.html'], ['#consultorio','consultorio.html'], ['#duvidas','duvidas.html'], ['#contato','contato.html']
]);
function followOldLink() {
  if (page === 'home' && legacy.has(location.hash)) location.replace(legacy.get(location.hash));
}
window.addEventListener('hashchange',followOldLink);
followOldLink();

const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const langButton = $('#language');
const choices = $('#choices');
const menuButton = $('#menu');
const nav = $('#nav');
const description = $('meta[name="description"]');
const fields = [['t','textContent'],['alt','alt'],['label','aria-label']].flatMap(([attr,prop]) =>
  all('[data-' + attr + ']').map(element => ({element, prop, key:element.dataset[attr]}))
);
translations.pt.title = document.title;
translations.pt.description = description.content;
for (const {element, key, prop} of fields) {
  translations.pt[key] = prop === 'textContent' ? element.textContent : element.getAttribute(prop);
}

function translate(code) {
  if (!Object.keys(translations).includes(code)) code = 'pt';
  const content = translations[code];
  document.documentElement.lang = code === 'pt' ? 'pt-BR' : code;
  document.title = page === 'home' ? content.title : content[page] + ' | Sarah Reis';
  description.content = content[description.dataset.desc || 'description'];
  for (const {element, key, prop} of fields) {
    if (prop === 'textContent') element.textContent = content[key];
    else element.setAttribute(prop, content[key]);
  }
  if (page === 'office') showPhoto(photoIndex);
  $('#language span').textContent = code.toUpperCase();
  langButton.setAttribute('aria-label',content.language + ' · ' + code.toUpperCase());
  all('[data-lang]').forEach(btn => btn.setAttribute('aria-pressed',String(btn.dataset.lang === code)));
  try { localStorage.setItem('sarah-escolhas-language', code); } catch {}
}
const thumbs = all('.thumbs button');
let photoIndex = 0;
let photoChangeRequest = 0;
let thumbnailScrollFrame;
function scrollThumbnailIntoView(strip, selected, wrapped) {
  if (thumbnailScrollFrame) cancelAnimationFrame(thumbnailScrollFrame);
  const start = strip.scrollLeft;
  const desired = start + selected.getBoundingClientRect().left - strip.getBoundingClientRect().left;
  const target = Math.max(0, Math.min(desired, strip.scrollWidth - strip.clientWidth));
  const distance = target - start;
  if (Math.abs(distance) < 1) return;
  if (wrapped) { strip.scrollLeft = target; return; }
  const duration = 360;
  const started = performance.now();
  const move = (now) => {
    const progress = Math.min((now - started) / duration, 1);
    strip.scrollLeft = start + distance * (1 - Math.pow(1 - progress, 3));
    if (progress < 1) thumbnailScrollFrame = requestAnimationFrame(move);
    else thumbnailScrollFrame = 0;
  };
  thumbnailScrollFrame = requestAnimationFrame(move);
}
function showPhoto(index) {
  const wrapped = index < 0 || index >= thumbs.length;
  photoIndex = (index + thumbs.length) % thumbs.length;
  const selected = thumbs[photoIndex];
  const image = $('.gallery img');
  const source = selected.querySelector('img').src;
  const caption = selected.getAttribute('aria-label');
  const request = ++photoChangeRequest;
  const nextImage = new Image();
  nextImage.src = source;
  const applyPhoto = () => {
    if (request !== photoChangeRequest || image.src === source) return;
    const gallery = image.parentElement;
    gallery.querySelector('.gallery-previous')?.remove();
    const previous = image.cloneNode();
    previous.classList.add('gallery-previous');
    previous.removeAttribute('id');
    previous.alt = '';
    previous.setAttribute('aria-hidden', 'true');
    gallery.appendChild(previous);
    image.src = source;
    image.alt = caption;
    $('.gallery figcaption').textContent = caption;
    requestAnimationFrame(() => requestAnimationFrame(() => previous.classList.add('is-fading')));
    previous.addEventListener('transitionend', () => previous.remove(), {once:true});
    setTimeout(() => previous.remove(), 500);
  };
  if (nextImage.decode) nextImage.decode().then(applyPhoto, applyPhoto);
  else if (nextImage.complete) applyPhoto();
  else { nextImage.onload = applyPhoto; nextImage.onerror = applyPhoto; }
  const upcoming = thumbs[(photoIndex + 1) % thumbs.length].querySelector('img').src;
  const previous = thumbs[(photoIndex - 1 + thumbs.length) % thumbs.length].querySelector('img').src;
  [upcoming, previous].forEach(src => { const preload = new Image(); preload.src = src; });
  thumbs.forEach(btn => btn.setAttribute('aria-pressed',String(btn === selected)));
  const strip = selected.parentElement;
  scrollThumbnailIntoView(strip, selected, wrapped);
}
if (thumbs.length) {
  $('.selector').hidden = $('.gallery-controls').hidden = false;
  thumbs.forEach((btn,i) => btn.onclick = () => showPhoto(i));
  $('.prev').onclick = () => showPhoto(photoIndex - 1);
  $('.next').onclick = () => showPhoto(photoIndex + 1);
  $('.album').addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      showPhoto(photoIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  let startX;
  const gallery = $('.gallery');
  gallery.addEventListener('touchstart', e => startX = e.touches[0].clientX, {passive:true});
  gallery.addEventListener('touchend', e => {
    const delta = startX - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 50) showPhoto(photoIndex + Math.sign(delta));
  });
}
window.addEventListener('pageshow', e => {
  if (e.persisted) {
    showPanel(null);
    try { translate(localStorage.getItem('sarah-escolhas-language')); } catch {}
  }
});
let saved;
try { saved = localStorage.getItem('sarah-escolhas-language'); } catch {}
translate(saved || 'pt');
$('.language').hidden = false;
document.documentElement.classList.add('js');

function showPanel(panel) {
  choices.hidden = panel !== 'languages';
  nav.classList.toggle('open', panel === 'menu');
  langButton.setAttribute('aria-expanded',String(panel === 'languages'));
  menuButton.setAttribute('aria-expanded',String(panel === 'menu'));
}
langButton.onclick = () => showPanel(choices.hidden ? 'languages' : null);
menuButton.onclick = () => {
  showPanel(nav.classList.contains('open') ? null : 'menu');
  if (nav.classList.contains('open')) nav.querySelector('a').focus();
};
all('[data-lang]').forEach(button => {
  button.onclick = () => {
    translate(button.dataset.lang);
    showPanel(null);
    langButton.focus();
  };
});
document.addEventListener('click', event => {
  if (!event.target.closest('#menu,.language')) showPanel(null);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.language') && !choices.hidden) showPanel(null);
  if (!event.target.closest('#nav,#menu') && nav.classList.contains('open')) showPanel(null);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (!choices.hidden) langButton.focus();
  else if (nav.classList.contains('open')) menuButton.focus();
  showPanel(null);
});
matchMedia('(max-width:1020px)').addEventListener?.('change', () => showPanel(null));

// Ajusta o contraste do cabeçalho quando sai do hero.
if (page === 'home') {
  const header = document.querySelector('header.wrap');
  const hero = document.querySelector('.cover');
  const updateHeaderContrast = () => { header.classList.toggle('header-light', hero.getBoundingClientRect().bottom <= header.getBoundingClientRect().bottom); header.classList.toggle('header-scrolled', window.scrollY > 8); };
  updateHeaderContrast();
  window.addEventListener('scroll', updateHeaderContrast, {passive:true});
  window.addEventListener('resize', updateHeaderContrast);
}
