// Conținut implicit pentru cazuri și articole.
// Dacă Sanity e conectat (SANITY_PROJECT_ID), aceste date sunt înlocuite de cele din CMS.


// Foto: Unsplash (licență Unsplash) — înlocuiește cu lucrările voastre.
export const IMG = {
  studio: '/img/studio.webp',
  crew: '/img/crew.webp',
  operator: '/img/operator.webp',
  social: '/img/social.webp',
  strategy: '/img/strategy.webp',
};

// Cifrele marcate cu TODO trebuie verificate și înlocuite cu date reale.
export const CASES = {
  ro: [
    { image: IMG.studio, category: 'PRODUCȚIE FOTO-VIDEO / STUDIO', title: 'O zi de filmare. O lună de conținut.', result: 'Producție video · Fotografie · Conținut social', metric: '40+', metricLabel: 'materiale dintr-o zi de filmare' /* TODO */ },
    { image: IMG.crew, category: 'CAMPANIE VIDEO / COMERCIAL', title: 'Povești filmate cu ritm de cinema.', result: 'Concept · Regie · Filmare · Montaj', metric: '1M+', metricLabel: 'acoperire organică' /* TODO */ },
    { image: IMG.operator, category: 'CONȚINUT SOCIAL / REELS', title: 'Reels care opresc scroll-ul.', result: 'TikTok · Instagram · Meta Ads', metric: '500K+', metricLabel: 'vizualizări pe un singur Reel' /* TODO */ },
  ],
  en: [
    { image: IMG.studio, category: 'PHOTO & VIDEO PRODUCTION / STUDIO', title: 'One shoot day. A month of content.', result: 'Video production · Photography · Social content', metric: '40+', metricLabel: 'assets from one shoot day' },
    { image: IMG.crew, category: 'VIDEO CAMPAIGN / COMMERCIAL', title: 'Stories shot with cinematic rhythm.', result: 'Concept · Directing · Shooting · Editing', metric: '1M+', metricLabel: 'organic reach' },
    { image: IMG.operator, category: 'SOCIAL CONTENT / REELS', title: 'Reels that stop the scroll.', result: 'TikTok · Instagram · Meta Ads', metric: '500K+', metricLabel: 'views on a single Reel' },
  ],
  ru: [
    { image: IMG.studio, category: 'ФОТО И ВИДЕО / СТУДИЯ', title: 'Один съёмочный день. Месяц контента.', result: 'Видеопродакшн · Фото · Контент для соцсетей', metric: '40+', metricLabel: 'материалов за один съёмочный день' },
    { image: IMG.crew, category: 'ВИДЕОКАМПАНИЯ / РЕКЛАМА', title: 'Истории, снятые в ритме кино.', result: 'Идея · Режиссура · Съёмка · Монтаж', metric: '1M+', metricLabel: 'органического охвата' },
    { image: IMG.operator, category: 'КОНТЕНТ ДЛЯ СОЦСЕТЕЙ / REELS', title: 'Reels, которые останавливают ленту.', result: 'TikTok · Instagram · Meta Ads', metric: '500K+', metricLabel: 'просмотров одного Reels' },
  ],
};

export const POSTS = {
  ro: [
    {
      slug: 'cat-costa-un-reel-bun', image: IMG.operator, tag: 'GHID / VIDEO', minutes: 6, date: '2026-12-10',
      title: 'Cât costă un Reel bun în Moldova și de ce merită',
      excerpt: 'Ce intră în preț, ce poți filma singur și când merită o echipă de producție.',
      body: [
        'Un Reel „bun” nu înseamnă neapărat o cameră scumpă. Înseamnă o idee clară în primele 2 secunde, un ritm de montaj potrivit platformei și un mesaj care duce spre o acțiune.',
        'În preț intră trei lucruri: conceptul (scenariu, cadre, replici), filmarea (timp, echipament, locație) și montajul (ritm, subtitrări, muzică licențiată, adaptare pentru formatele 9:16).',
        'Poți filma singur cu telefonul conținutul zilnic: răspunsuri la întrebări, culise, prezentări rapide de produs. Merită o echipă de producție pentru reclame, lansări și video-uri care vor rula cu buget de promovare.',
        'Regula noastră: un video care primește buget de publicitate trebuie să arate la nivelul banilor investiți în el. Restul — autentic, rapid, frecvent.',
      ],
    },
    {
      slug: 'meta-ads-restaurante-greseli', image: IMG.social, tag: 'META ADS / HORECA', minutes: 5, date: '2026-12-03',
      title: 'Meta Ads pentru restaurante: 5 greșeli care ard bugetul',
      excerpt: 'Setări, creative și oferte care aduc oameni la masă, nu doar like-uri.',
      body: [
        '1. Obiectivul greșit. Campaniile de „interacțiune” aduc like-uri, nu rezervări. Alege obiective de trafic sau mesaje, legate de o acțiune concretă.',
        '2. Raza prea mare. Un restaurant trăiește din oamenii aflați la 15–20 de minute distanță. Restrânge geografia.',
        '3. Același creativ timp de o lună. Oboseala reclamei apare repede; schimbă video-ul la fiecare 7–10 zile.',
        '4. Fără ofertă. „Mâncare gustoasă” nu e o ofertă. Un meniu de prânz, un desert din partea casei sau o seară tematică — da.',
        '5. Nimeni nu răspunde la mesaje. Reclama funcționează doar dacă cineva preia rezervarea în primele minute.',
      ],
    },
    {
      slug: 'cum-alegi-un-influencer-moldova', image: IMG.strategy, tag: 'INFLUENCERI / MD', minutes: 7, date: '2026-11-26',
      title: 'Cum alegi un influencer din Moldova pentru brandul tău',
      excerpt: 'Numărul de abonați spune puțin. Ce verificăm noi înainte de o colaborare.',
      body: [
        'Numărul de abonați arată cât de mare e audiența, nu cât de implicată e. Ne uităm întâi la statistica reală: de unde sunt oamenii, ce vârstă au și câți văd povestirile.',
        'A doua verificare: potrivirea cu brandul. Un creator bun pentru o cafenea din centru nu e neapărat bun pentru un salon auto.',
        'A treia: oferta. Publicul trebuie să primească un motiv să vină — un cod, o ofertă limitată, o experiență.',
        'La final măsurăm: coduri promoționale, linkuri cu UTM și întrebarea simplă „de unde ați aflat de noi?”.',
      ],
    },
  ],
  en: [
    { slug: 'what-a-good-reel-costs', image: IMG.operator, tag: 'GUIDE / VIDEO', minutes: 6, date: '2026-12-10', title: 'What a good Reel costs in Moldova — and why it’s worth it', excerpt: 'What’s in the price, what you can shoot yourself and when a production team pays off.',
      body: ['A “good” Reel isn’t about an expensive camera. It’s a clear idea in the first two seconds, editing rhythm that fits the platform and a message that leads to action.', 'The price covers three things: concept (script, shots, lines), shooting (time, gear, location) and editing (pacing, subtitles, licensed music, 9:16 adaptation).', 'You can shoot everyday content on a phone yourself: Q&As, behind the scenes, quick product demos. A production team pays off for ads, launches and videos that will run with a paid budget.', 'Our rule: a video that gets ad spend should look worth the money behind it. Everything else — authentic, fast, frequent.'] },
    { slug: 'meta-ads-restaurants-mistakes', image: IMG.social, tag: 'META ADS / HOSPITALITY', minutes: 5, date: '2026-12-03', title: 'Meta Ads for restaurants: 5 mistakes that burn your budget', excerpt: 'Settings, creatives and offers that bring people to the table, not just likes.',
      body: ['1. The wrong objective. “Engagement” campaigns bring likes, not bookings. Choose traffic or messages objectives tied to a concrete action.', '2. Too wide a radius. A restaurant lives on people within 15–20 minutes. Narrow the geography.', '3. The same creative for a month. Ad fatigue sets in fast; refresh the video every 7–10 days.', '4. No offer. “Tasty food” isn’t an offer. A lunch menu, a dessert on the house or a themed night — is.', '5. Nobody answers messages. Ads only work if someone takes the booking within minutes.'] },
    { slug: 'choosing-a-moldovan-influencer', image: IMG.strategy, tag: 'INFLUENCERS / MD', minutes: 7, date: '2026-11-26', title: 'How to choose a Moldovan influencer for your brand', excerpt: 'Follower count says little. Here’s what we check before a collaboration.',
      body: ['Follower count shows audience size, not engagement. We first look at real stats: where people are, how old they are and how many watch the stories.', 'Second check: brand fit. A great creator for a downtown café isn’t necessarily right for a car dealership.', 'Third: the offer. The audience needs a reason to come — a code, a limited offer, an experience.', 'Finally we measure: promo codes, UTM links and the simple question “how did you hear about us?”.'] },
  ],
  ru: [
    { slug: 'skolko-stoit-horoshiy-reels', image: IMG.operator, tag: 'ГАЙД / ВИДЕО', minutes: 6, date: '2026-12-10', title: 'Сколько стоит хороший Reels в Молдове и почему это окупается', excerpt: 'Что входит в цену, что можно снять самому и когда нужна команда продакшна.',
      body: ['Хороший Reels — это не про дорогую камеру. Это ясная идея в первые 2 секунды, монтаж в ритме платформы и сообщение, которое ведёт к действию.', 'В цену входят три вещи: идея (сценарий, кадры, реплики), съёмка (время, техника, локация) и монтаж (ритм, субтитры, лицензионная музыка, формат 9:16).', 'Повседневный контент можно снимать на телефон самому: ответы на вопросы, закулисье, быстрые обзоры. Команда продакшна нужна для рекламы, запусков и роликов, которые пойдут с рекламным бюджетом.', 'Наше правило: видео, в которое вкладывают рекламный бюджет, должно выглядеть на эти деньги. Всё остальное — живо, быстро и часто.'] },
    { slug: 'meta-ads-dlya-restoranov-oshibki', image: IMG.social, tag: 'META ADS / HORECA', minutes: 5, date: '2026-12-03', title: 'Meta Ads для ресторанов: 5 ошибок, которые сжигают бюджет', excerpt: 'Настройки, креативы и офферы, которые приводят гостей, а не только лайки.',
      body: ['1. Не та цель. Кампании на «вовлечённость» приносят лайки, а не брони. Выбирайте трафик или сообщения с конкретным действием.', '2. Слишком большой радиус. Ресторан живёт людьми в 15–20 минутах от него. Сузьте географию.', '3. Один креатив на месяц. Реклама быстро приедается — меняйте видео каждые 7–10 дней.', '4. Нет оффера. «Вкусная еда» — не оффер. Бизнес-ланч, десерт в подарок или тематический вечер — да.', '5. Никто не отвечает на сообщения. Реклама работает, только если бронь принимают в первые минуты.'] },
    { slug: 'kak-vybrat-blogera-v-moldove', image: IMG.strategy, tag: 'БЛОГЕРЫ / MD', minutes: 7, date: '2026-11-26', title: 'Как выбрать блогера в Молдове для своего бренда', excerpt: 'Число подписчиков говорит мало. Что мы проверяем перед сотрудничеством.',
      body: ['Число подписчиков показывает размер аудитории, а не её вовлечённость. Сначала смотрим реальную статистику: откуда люди, сколько им лет и сколько смотрят сторис.', 'Вторая проверка — совпадение с брендом. Автор, идеальный для кофейни в центре, не обязательно подходит автосалону.', 'Третья — оффер. Аудитории нужен повод прийти: промокод, ограниченное предложение, впечатление.', 'В конце измеряем: промокоды, UTM-ссылки и простой вопрос «откуда вы о нас узнали?».'] },
  ],
};
