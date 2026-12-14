// Toate textele site-ului în 3 limbi. Editează aici textele statice.
// Cazurile și articolele pot veni și din Sanity (vezi src/lib/sanity.js).

export const LANGS = ['ro', 'en', 'ru'];
export const DEFAULT_LANG = 'ro';
export const path = (lang, p = '') => (lang === DEFAULT_LANG ? '/' : `/${lang}/`) + p.replace(/^\//, '');

const ro = {
  meta: {
    title: 'ELEVATE — Agenție de marketing 360° în Chișinău',
    description: 'Strategie, branding, conținut, producție video și publicitate — o singură echipă care îți duce brandul mai sus.',
  },
  nav: { services: 'Servicii', work: 'Proiecte', pricing: 'Pachete', blog: 'Insights', cta: 'Hai să discutăm ↗', menu: 'Meniu' },
  hero: {
    label: 'AGENȚIE DE MARKETING 360° / MOLDOVA',
    titleA: 'RIDICĂM\nBRANDURILE.', titleB: 'ȘI VÂNZĂRILE.',
    text: 'Idei curajoase, rezultate reale. Strategie, branding, conținut, video și publicitate — o singură echipă care îți duce brandul mai sus.',
    cta: 'Solicită o ofertă ↗', link: 'Vezi proiectele',
    tags: ['Strategie', 'Branding', 'Social media', 'Producție video', 'Meta & Google Ads', 'Site-uri'],
    steps: ['Strategie', 'Branding', 'Conținut & video', 'Publicitate', 'Creștere'],
    pill: '↗ ELEVATE = creștere',
  },
  // TODO: verifică cifrele (1M+ etc.) înainte de lansare
  stats: [
    ['20+', 'clienți de top din Moldova'],
    ['1M+', 'vizualizări generate pentru clienți'],
    ['360°', 'strategie, conținut, video și ads'],
    ['24h', 'răspundem la orice cerere'],
  ],
  services: {
    label: '01 / CE FACEM', title: 'De la prima impresie\nla un impact de durată.',
    text: 'O singură echipă pentru ideile, conținutul și campaniile care îți duc afacerea mai departe.',
    more: 'Descoperă serviciul ↗',
    items: [
      ['01 / STRATEGIE', 'Strategie de brand', 'Poziționare, mesaje și identitate vizuală pentru un brand ușor de recunoscut.'],
      ['02 / CONȚINUT', 'Conținut cu sens', 'Povești pentru rețele sociale, direcție creativă și conținut pe care vrei să-l distribui.'],
      ['03 / PUBLICITATE', 'Publicitate digitală', 'Campanii cu obiective clare, testare inteligentă și rezultate pe care le poți măsura.'],
      ['04 / EXPERIENȚE', 'Site-uri care conving', 'Site-uri și pagini de campanie care transformă vizitatorii în clienți.'],
      ['05 / VIDEO', 'Producție video', 'Reclame, Reels și filme de brand, filmate și montate de echipa noastră.'],
      ['06 / CĂUTARE', 'Google Ads & SEO', 'Apari în Google exact când clienții te caută.'],
      ['07 / FORMATE', 'YouTube & Reels', 'Formate video regulate care construiesc audiență fidelă.'],
      ['08 / CREATORI', 'Influenceri & UGC', 'Colaborări cu creatori locali și conținut autentic pentru reclame.'],
    ],
  },
  brands: { label: '02 / ÎNCREDERE CONSTRUITĂ ÎMPREUNĂ', title: 'BRANDURI CARE AU ALES ELEVATE', text: 'Construim parteneriate creative și strategii care ajută brandurile să crească.' },
  work: { label: '03 / PROIECTE SELECTATE', title: 'Idei care au prins\nviață pe ecran.', text: 'Câteva dintre campaniile, identitățile și producțiile video pe care le-am construit alături de clienții noștri.' },
  industries: {
    label: '04 / INDUSTRII', title: 'Știm piața ta.\nIndiferent de domeniu.',
    text: 'Am lucrat cu branduri din HoReCa până la medicină. Adaptăm marketingul la specificul fiecărei piețe.',
    items: ['HoReCa', 'Retail', 'Auto', 'Imobiliare', 'Fashion', 'Beauty', 'Medicină', 'Educație', 'Electronice', 'FMCG'],
  },
  pricing: {
    label: '05 / INVESTIȚIE TRANSPARENTĂ', title: 'Ambiții diferite.\nAceeași implicare.',
    text: 'Alege pachetul potrivit etapei în care se află brandul tău. Noi punem planul în mișcare.',
    month: '/ lună', choose: 'Alege pachetul ↗',
    plans: [
      { name: 'LANSARE', price: '13 900 MDL', desc: 'Pentru o prezență constantă și relevantă a brandului tău.', features: ['Strategie de comunicare', 'Plan de conținut', '8 videoclipuri: filmare și montaj', 'Adaptarea postărilor pentru Instagram și Facebook', 'Identitate vizuală de bază', 'Publicarea conținutului', 'Raport lunar'], note: 'Nu include publicitate targetată.' },
      { name: 'DEZVOLTARE', price: '17 900 MDL', desc: 'Pentru creștere constantă și atragerea unui public nou.', features: ['Strategie de comunicare', 'Plan de conținut', '12 videoclipuri: filmare și montaj', 'Instagram + Facebook + TikTok', 'Identitate vizuală', 'Configurare și administrare Meta Ads', 'Analiză lunară'], note: 'Bugetul de publicitate se achită separat.', featured: true },
      { name: 'COMPLET', price: '21 900 MDL', desc: 'Promovare integrată pentru brandul tău personal.', features: ['Strategie de promovare', 'Plan de conținut', '17 videoclipuri creative: filmare și montaj', 'TikTok + Instagram + Facebook', 'Identitate vizuală completă', 'Configurare și administrare Meta Ads', '3 materiale publicitare suplimentare', 'Analiză și optimizare', 'Raport lunar'], note: 'Bugetul de publicitate se achită separat.' },
    ],
    ads: { label: 'PUBLICITATE / SERVICII SUPLIMENTARE', title: 'Administrare Google Ads', price: '4 000–6 000 MDL / lună', note: '+ bugetul de publicitate', meta: 'Configurare și administrare lunară a publicității targetate', metaPrice: '100 €' },
    prod: { label: 'PRODUCȚIE / LA CERERE', title: 'Ideea ta. Execuția noastră.', rows: [['Banner publicitar / 1 bucată', '', '200 MDL'], ['Video filmat cu telefonul', 'Concept, filmare și montaj', '500 MDL'], ['Video filmat cu camera', 'Concept, filmare și montaj', '1 200 MDL']] },
  },
  process: {
    label: '06 / CUM LUCRĂM', title: 'Claritate în fiecare pas.\nRezultate în aceeași direcție.',
    steps: [
      ['01 / DESCOPERIM', 'Înțelegem afacerea.', 'Pornim de la afacerea ta, publicul tău și obiectivele pe care vrei să le atingi.'],
      ['02 / PLANIFICĂM', 'Găsim direcția.', 'Definim mesajul, direcția creativă și un plan de marketing cu priorități clare.'],
      ['03 / CREĂM', 'Dăm viață ideilor.', 'Transformăm strategia în conținut, campanii și experiențe digitale relevante.'],
      ['04 / OPTIMIZĂM', 'Creștem împreună.', 'Măsurăm ce contează, învățăm din rezultate și îmbunătățim constant.'],
    ],
  },
  team: {
    label: '07 / ECHIPA', title: 'Oamenii din\nspatele creșterii.',
    text: 'Strategi, creatori video, designeri și specialiști în publicitate — într-o singură echipă. Pornim de la obiectivul afacerii și alegem instrumentele potrivite.',
    roles: ['Strategie', 'Producție video', 'Design & branding', 'Meta & Google Ads', 'SMM'],
    photo: 'Foto echipă — în curând',
  },
  quote: { label: '08 / CONVINGEREA NOASTRĂ', text: '„Fără șabloane. Fără presupuneri. Doar strategie clară, creație care atrage atenția și marketing orientat spre rezultate.”', by: 'ECHIPA ELEVATE / CREATIVITATE CU DIRECȚIE' },
  blog: { label: '09 / INSIGHTS', title: 'Ce învățăm din\npiața din Moldova.', all: 'Toate articolele ↗', read: 'Citește articolul ↗', min: 'min', back: '← Înapoi la articole', pageTitle: 'Insights — ELEVATE' },
  cta: { label: '10 / HAI SĂ CONSTRUIM CEVA RELEVANT', title: 'Următorul nivel\nîncepe cu o discuție.', text: 'Spune-ne unde vrei să ajungi. Găsim împreună drumul potrivit.', button: 'Hai să discutăm ↗' },
  form: {
    label: '11 / SCRIE-NE', title: 'Spune-ne despre\nproiectul tău.',
    text: 'Lasă numele și telefonul — revenim în 24 de ore pe canalul preferat. Prima discuție este gratuită.',
    name: 'Nume', namePh: 'Ex: Ion Popescu', phone: 'Telefon', phonePh: '+373 __ ___ ___',
    service: 'Ce serviciu te interesează?', servicePh: 'Alege din listă',
    serviceOptions: ['Strategie & branding', 'Social media (SMM)', 'Producție video', 'Meta / Google Ads', 'Site web', 'Pachet complet'],
    channel: 'Cum preferi să te contactăm?', channels: ['Telefon', 'Telegram', 'WhatsApp', 'Viber'],
    consent: 'Sunt de acord cu prelucrarea datelor pentru a fi contactat.', privacy: 'Politica de confidențialitate',
    submit: 'Trimite mesajul ↗', sending: 'Se trimite…', ok: 'Mulțumim! Revenim în curând.', err: 'Ceva n-a mers. Sună-ne sau scrie pe e-mail.',
    contacts: [['E-MAIL', 'hello@elevate.md'], ['TELEFON', '+373 60 000 000'], ['BIROU', 'Chișinău, Moldova'], ['PROGRAM', 'Luni – Vineri, 09:00 – 18:00']],
  },
  footer: { tagline: 'Strategie. Creație. Rezultate.', rights: '© 2026 ELEVATE. TOATE DREPTURILE REZERVATE.', made: 'CREAT ÎN MOLDOVA. CU AMBIȚIE.', privacy: 'Confidențialitate' },
  cookies: { text: 'Folosim cookie-uri pentru statistici anonime. Poți refuza.', accept: 'Accept', decline: 'Doar necesare' },
};

const en = {
  meta: { title: 'ELEVATE — 360° marketing agency in Chișinău', description: 'Strategy, branding, content, video production and advertising — one team that takes your brand higher.' },
  nav: { services: 'Services', work: 'Work', pricing: 'Pricing', blog: 'Insights', cta: 'Let’s talk ↗', menu: 'Menu' },
  hero: {
    label: '360° MARKETING AGENCY / MOLDOVA', titleA: 'WE ELEVATE\nBRANDS.', titleB: 'AND SALES.',
    text: 'Bold ideas, real results. Strategy, branding, content, video and advertising — one team that takes your brand higher.',
    cta: 'Request a quote ↗', link: 'See our work',
    tags: ['Strategy', 'Branding', 'Social media', 'Video production', 'Meta & Google Ads', 'Websites'],
    steps: ['Strategy', 'Branding', 'Content & video', 'Advertising', 'Growth'], pill: '↗ ELEVATE = growth',
  },
  stats: [['20+', 'top clients in Moldova'], ['1M+', 'views generated for clients'], ['360°', 'strategy, content, video and ads'], ['24h', 'reply to every request']],
  services: {
    label: '01 / WHAT WE DO', title: 'From first impression\nto lasting impact.', text: 'One team for the ideas, content and campaigns that move your business forward.', more: 'Explore the service ↗',
    items: [
      ['01 / STRATEGY', 'Brand strategy', 'Positioning, messaging and visual identity for a brand people recognise.'],
      ['02 / CONTENT', 'Content with purpose', 'Social stories, creative direction and content people want to share.'],
      ['03 / ADVERTISING', 'Digital advertising', 'Campaigns with clear goals, smart testing and results you can measure.'],
      ['04 / EXPERIENCES', 'Websites that convert', 'Websites and campaign pages that turn visitors into customers.'],
      ['05 / VIDEO', 'Video production', 'Ads, Reels and brand films, shot and edited by our own team.'],
      ['06 / SEARCH', 'Google Ads & SEO', 'Show up on Google exactly when customers search for you.'],
      ['07 / FORMATS', 'YouTube & Reels', 'Regular video formats that build a loyal audience.'],
      ['08 / CREATORS', 'Influencers & UGC', 'Partnerships with local creators and authentic content for ads.'],
    ],
  },
  brands: { label: '02 / TRUST BUILT TOGETHER', title: 'BRANDS THAT CHOSE ELEVATE', text: 'We build creative partnerships and strategies that help brands grow.' },
  work: { label: '03 / SELECTED WORK', title: 'Ideas that came\nto life on screen.', text: 'A few of the campaigns, identities and video productions we’ve built with our clients.' },
  industries: { label: '04 / INDUSTRIES', title: 'We know your market.\nWhatever the industry.', text: 'We’ve worked with brands from hospitality to healthcare. We adapt marketing to each market’s specifics.', items: ['Hospitality', 'Retail', 'Automotive', 'Real estate', 'Fashion', 'Beauty', 'Healthcare', 'Education', 'Electronics', 'FMCG'] },
  pricing: {
    label: '05 / TRANSPARENT PRICING', title: 'Different ambitions.\nSame commitment.', text: 'Pick the plan that fits your brand’s stage. We’ll put the plan in motion.', month: '/ month', choose: 'Choose plan ↗',
    plans: [
      { name: 'LAUNCH', price: '13 900 MDL', desc: 'For a steady, relevant presence for your brand.', features: ['Communication strategy', 'Content plan', '8 videos: shooting and editing', 'Posts adapted for Instagram and Facebook', 'Basic visual identity', 'Content publishing', 'Monthly report'], note: 'Targeted ads not included.' },
      { name: 'GROWTH', price: '17 900 MDL', desc: 'For steady growth and reaching new audiences.', features: ['Communication strategy', 'Content plan', '12 videos: shooting and editing', 'Instagram + Facebook + TikTok', 'Visual identity', 'Meta Ads setup and management', 'Monthly analysis'], note: 'Ad budget is paid separately.', featured: true },
      { name: 'COMPLETE', price: '21 900 MDL', desc: 'Integrated promotion for your personal brand.', features: ['Promotion strategy', 'Content plan', '17 creative videos: shooting and editing', 'TikTok + Instagram + Facebook', 'Complete visual identity', 'Meta Ads setup and management', '3 extra ad creatives', 'Analysis and optimisation', 'Monthly report'], note: 'Ad budget is paid separately.' },
    ],
    ads: { label: 'ADVERTISING / ADD-ON SERVICES', title: 'Google Ads management', price: '4 000–6 000 MDL / month', note: '+ ad budget', meta: 'Monthly setup and management of targeted ads', metaPrice: '100 €' },
    prod: { label: 'PRODUCTION / ON DEMAND', title: 'Your idea. Our execution.', rows: [['Ad banner / 1 piece', '', '200 MDL'], ['Video shot on phone', 'Concept, shooting and editing', '500 MDL'], ['Video shot on camera', 'Concept, shooting and editing', '1 200 MDL']] },
  },
  process: {
    label: '06 / HOW WE WORK', title: 'Clarity at every step.\nResults in the same direction.',
    steps: [
      ['01 / DISCOVER', 'We learn the business.', 'We start with your business, your audience and the goals you want to reach.'],
      ['02 / PLAN', 'We find the direction.', 'We define the message, creative direction and a marketing plan with clear priorities.'],
      ['03 / CREATE', 'We bring ideas to life.', 'We turn strategy into relevant content, campaigns and digital experiences.'],
      ['04 / OPTIMISE', 'We grow together.', 'We measure what matters, learn from results and keep improving.'],
    ],
  },
  team: { label: '07 / THE TEAM', title: 'The people\nbehind the growth.', text: 'Strategists, video creators, designers and ad specialists — in one team. We start from the business goal and pick the right tools.', roles: ['Strategy', 'Video production', 'Design & branding', 'Meta & Google Ads', 'SMM'], photo: 'Team photo — coming soon' },
  quote: { label: '08 / WHAT WE BELIEVE', text: '“No templates. No guesswork. Just clear strategy, attention-grabbing creative and results-driven marketing.”', by: 'THE ELEVATE TEAM / CREATIVITY WITH DIRECTION' },
  blog: { label: '09 / INSIGHTS', title: 'What we learn from\nthe Moldovan market.', all: 'All articles ↗', read: 'Read article ↗', min: 'min', back: '← Back to articles', pageTitle: 'Insights — ELEVATE' },
  cta: { label: '10 / LET’S BUILD SOMETHING THAT MATTERS', title: 'The next level\nstarts with a conversation.', text: 'Tell us where you want to go. We’ll find the right road together.', button: 'Let’s talk ↗' },
  form: {
    label: '11 / WRITE TO US', title: 'Tell us about\nyour project.', text: 'Leave your name and phone — we’ll get back within 24 hours on your preferred channel. The first call is free.',
    name: 'Name', namePh: 'E.g. John Smith', phone: 'Phone', phonePh: '+373 __ ___ ___', service: 'Which service do you need?', servicePh: 'Choose from list',
    serviceOptions: ['Strategy & branding', 'Social media (SMM)', 'Video production', 'Meta / Google Ads', 'Website', 'Complete package'],
    channel: 'How should we contact you?', channels: ['Phone', 'Telegram', 'WhatsApp', 'Viber'],
    consent: 'I agree to my data being processed so you can contact me.', privacy: 'Privacy policy',
    submit: 'Send message ↗', sending: 'Sending…', ok: 'Thank you! We’ll be in touch soon.', err: 'Something went wrong. Call us or send an email.',
    contacts: [['EMAIL', 'hello@elevate.md'], ['PHONE', '+373 60 000 000'], ['OFFICE', 'Chișinău, Moldova'], ['HOURS', 'Monday – Friday, 09:00 – 18:00']],
  },
  footer: { tagline: 'Strategy. Creative. Results.', rights: '© 2026 ELEVATE. ALL RIGHTS RESERVED.', made: 'MADE IN MOLDOVA. WITH AMBITION.', privacy: 'Privacy' },
  cookies: { text: 'We use cookies for anonymous statistics. You can decline.', accept: 'Accept', decline: 'Essential only' },
};

const ru = {
  meta: { title: 'ELEVATE — маркетинговое агентство 360° в Кишинёве', description: 'Стратегия, брендинг, контент, видеопродакшн и реклама — одна команда, которая поднимает ваш бренд выше.' },
  nav: { services: 'Услуги', work: 'Проекты', pricing: 'Пакеты', blog: 'Статьи', cta: 'Обсудить проект ↗', menu: 'Меню' },
  hero: {
    label: 'МАРКЕТИНГОВОЕ АГЕНТСТВО 360° / МОЛДОВА', titleA: 'ПОДНИМАЕМ\nБРЕНДЫ.', titleB: 'И ПРОДАЖИ.',
    text: 'Смелые идеи, реальные результаты. Стратегия, брендинг, контент, видео и реклама — одна команда, которая поднимает ваш бренд выше.',
    cta: 'Получить предложение ↗', link: 'Смотреть проекты',
    tags: ['Стратегия', 'Брендинг', 'Соцсети', 'Видеопродакшн', 'Meta и Google Ads', 'Сайты'],
    steps: ['Стратегия', 'Брендинг', 'Контент и видео', 'Реклама', 'Рост'], pill: '↗ ELEVATE = рост',
  },
  stats: [['20+', 'топ-клиентов в Молдове'], ['1M+', 'просмотров для клиентов'], ['360°', 'стратегия, контент, видео и реклама'], ['24ч', 'отвечаем на каждую заявку']],
  services: {
    label: '01 / ЧТО МЫ ДЕЛАЕМ', title: 'От первого впечатления\nк долгому эффекту.', text: 'Одна команда для идей, контента и кампаний, которые двигают ваш бизнес вперёд.', more: 'Подробнее ↗',
    items: [
      ['01 / СТРАТЕГИЯ', 'Стратегия бренда', 'Позиционирование, сообщения и визуальный стиль, по которым бренд узнают.'],
      ['02 / КОНТЕНТ', 'Контент со смыслом', 'Истории для соцсетей, креативное направление и контент, которым хочется делиться.'],
      ['03 / РЕКЛАМА', 'Digital-реклама', 'Кампании с понятными целями, умным тестированием и измеримым результатом.'],
      ['04 / САЙТЫ', 'Сайты, которые продают', 'Сайты и лендинги, которые превращают посетителей в клиентов.'],
      ['05 / ВИДЕО', 'Видеопродакшн', 'Реклама, Reels и имиджевые ролики — снимаем и монтируем сами.'],
      ['06 / ПОИСК', 'Google Ads и SEO', 'Вас находят в Google именно тогда, когда ищут.'],
      ['07 / ФОРМАТЫ', 'YouTube и Reels', 'Регулярные видеоформаты, которые собирают лояльную аудиторию.'],
      ['08 / АВТОРЫ', 'Блогеры и UGC', 'Работа с местными авторами и живой контент для рекламы.'],
    ],
  },
  brands: { label: '02 / ДОВЕРИЕ, ПОСТРОЕННОЕ ВМЕСТЕ', title: 'БРЕНДЫ, КОТОРЫЕ ВЫБРАЛИ ELEVATE', text: 'Строим креативные партнёрства и стратегии, которые помогают брендам расти.' },
  work: { label: '03 / ИЗБРАННЫЕ ПРОЕКТЫ', title: 'Идеи, которые\nожили на экране.', text: 'Несколько кампаний, айдентик и видеопроектов, которые мы сделали вместе с клиентами.' },
  industries: { label: '04 / ИНДУСТРИИ', title: 'Знаем ваш рынок.\nВ любой сфере.', text: 'Работали с брендами от HoReCa до медицины. Адаптируем маркетинг под специфику каждого рынка.', items: ['HoReCa', 'Ритейл', 'Авто', 'Недвижимость', 'Fashion', 'Beauty', 'Медицина', 'Образование', 'Электроника', 'FMCG'] },
  pricing: {
    label: '05 / ПРОЗРАЧНЫЕ ЦЕНЫ', title: 'Разные амбиции.\nОдинаковая вовлечённость.', text: 'Выберите пакет под этап, на котором сейчас ваш бренд. План в движение запустим мы.', month: '/ месяц', choose: 'Выбрать пакет ↗',
    plans: [
      { name: 'СТАРТ', price: '13 900 MDL', desc: 'Для постоянного и заметного присутствия бренда.', features: ['Стратегия коммуникации', 'Контент-план', '8 видео: съёмка и монтаж', 'Адаптация постов для Instagram и Facebook', 'Базовый визуальный стиль', 'Публикация контента', 'Ежемесячный отчёт'], note: 'Таргетированная реклама не входит.' },
      { name: 'РАЗВИТИЕ', price: '17 900 MDL', desc: 'Для стабильного роста и новой аудитории.', features: ['Стратегия коммуникации', 'Контент-план', '12 видео: съёмка и монтаж', 'Instagram + Facebook + TikTok', 'Визуальный стиль', 'Настройка и ведение Meta Ads', 'Ежемесячная аналитика'], note: 'Рекламный бюджет оплачивается отдельно.', featured: true },
      { name: 'ПОЛНЫЙ', price: '21 900 MDL', desc: 'Комплексное продвижение личного бренда.', features: ['Стратегия продвижения', 'Контент-план', '17 креативных видео: съёмка и монтаж', 'TikTok + Instagram + Facebook', 'Полный визуальный стиль', 'Настройка и ведение Meta Ads', '3 дополнительных рекламных креатива', 'Аналитика и оптимизация', 'Ежемесячный отчёт'], note: 'Рекламный бюджет оплачивается отдельно.' },
    ],
    ads: { label: 'РЕКЛАМА / ДОП. УСЛУГИ', title: 'Ведение Google Ads', price: '4 000–6 000 MDL / месяц', note: '+ рекламный бюджет', meta: 'Ежемесячная настройка и ведение таргетированной рекламы', metaPrice: '100 €' },
    prod: { label: 'ПРОДАКШН / ПО ЗАПРОСУ', title: 'Ваша идея. Наше исполнение.', rows: [['Рекламный баннер / 1 шт.', '', '200 MDL'], ['Видео на телефон', 'Идея, съёмка и монтаж', '500 MDL'], ['Видео на камеру', 'Идея, съёмка и монтаж', '1 200 MDL']] },
  },
  process: {
    label: '06 / КАК МЫ РАБОТАЕМ', title: 'Ясность на каждом шаге.\nРезультат в одном направлении.',
    steps: [
      ['01 / ИЗУЧАЕМ', 'Разбираемся в бизнесе.', 'Начинаем с вашего бизнеса, аудитории и целей, которых вы хотите достичь.'],
      ['02 / ПЛАНИРУЕМ', 'Находим направление.', 'Формулируем сообщение, креативное направление и план с понятными приоритетами.'],
      ['03 / СОЗДАЁМ', 'Воплощаем идеи.', 'Превращаем стратегию в контент, кампании и цифровые продукты.'],
      ['04 / УЛУЧШАЕМ', 'Растём вместе.', 'Измеряем важное, учимся на результатах и постоянно улучшаем.'],
    ],
  },
  team: { label: '07 / КОМАНДА', title: 'Люди, которые\nстоят за ростом.', text: 'Стратеги, видеографы, дизайнеры и специалисты по рекламе — в одной команде. Начинаем с цели бизнеса и подбираем нужные инструменты.', roles: ['Стратегия', 'Видеопродакшн', 'Дизайн и брендинг', 'Meta и Google Ads', 'SMM'], photo: 'Фото команды — скоро' },
  quote: { label: '08 / ВО ЧТО МЫ ВЕРИМ', text: '«Без шаблонов. Без догадок. Только ясная стратегия, креатив, который цепляет, и маркетинг, нацеленный на результат.»', by: 'КОМАНДА ELEVATE / КРЕАТИВ С НАПРАВЛЕНИЕМ' },
  blog: { label: '09 / СТАТЬИ', title: 'Чему нас учит\nрынок Молдовы.', all: 'Все статьи ↗', read: 'Читать статью ↗', min: 'мин', back: '← Ко всем статьям', pageTitle: 'Статьи — ELEVATE' },
  cta: { label: '10 / ДАВАЙТЕ СОЗДАДИМ ЧТО-ТО ЗНАЧИМОЕ', title: 'Следующий уровень\nначинается с разговора.', text: 'Расскажите, куда хотите прийти. Вместе найдём правильный путь.', button: 'Обсудить проект ↗' },
  form: {
    label: '11 / НАПИШИТЕ НАМ', title: 'Расскажите\nо проекте.', text: 'Оставьте имя и телефон — ответим в течение 24 часов в удобном канале. Первая консультация бесплатная.',
    name: 'Имя', namePh: 'Например: Иван Попеску', phone: 'Телефон', phonePh: '+373 __ ___ ___', service: 'Какая услуга нужна?', servicePh: 'Выберите из списка',
    serviceOptions: ['Стратегия и брендинг', 'Соцсети (SMM)', 'Видеопродакшн', 'Meta / Google Ads', 'Сайт', 'Полный пакет'],
    channel: 'Как с вами связаться?', channels: ['Телефон', 'Telegram', 'WhatsApp', 'Viber'],
    consent: 'Согласен на обработку данных для обратной связи.', privacy: 'Политика конфиденциальности',
    submit: 'Отправить ↗', sending: 'Отправляем…', ok: 'Спасибо! Скоро свяжемся.', err: 'Что-то пошло не так. Позвоните или напишите нам на почту.',
    contacts: [['E-MAIL', 'hello@elevate.md'], ['ТЕЛЕФОН', '+373 60 000 000'], ['ОФИС', 'Кишинёв, Молдова'], ['ГРАФИК', 'Пн – Пт, 09:00 – 18:00']],
  },
  footer: { tagline: 'Стратегия. Креатив. Результат.', rights: '© 2026 ELEVATE. ВСЕ ПРАВА ЗАЩИЩЕНЫ.', made: 'СДЕЛАНО В МОЛДОВЕ. С АМБИЦИЕЙ.', privacy: 'Конфиденциальность' },
  cookies: { text: 'Мы используем cookies для анонимной статистики. Можно отказаться.', accept: 'Принять', decline: 'Только необходимые' },
};

export const T = { ro, en, ru };
