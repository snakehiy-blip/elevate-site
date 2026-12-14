# ELEVATE — сайт агентства

Статический сайт на **Astro**, 3 языка (RO / EN / RU), форма заявок → **Telegram**, кейсы и статьи через **Sanity CMS** (необязательно). Хостинг — **Cloudflare Pages** (бесплатно, коммерческое использование разрешено).

```
src/content/i18n.js      ← все тексты сайта на 3 языках (правь здесь)
src/content/data.js      ← кейсы и статьи по умолчанию (если Sanity не подключён)
src/components/          ← секции страницы (Hero, Sections, LeadForm, Header, Footer)
functions/api/lead.js    ← «бэкенд» формы: Cloudflare Pages Function → Telegram
studio/schemaTypes/      ← схемы для Sanity Studio (кейсы и статьи)
public/logos/            ← логотипы клиентов
```

## 1. Запустить у себя (по желанию)
```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # готовый сайт в папке dist/
```

## 2. Залить на GitHub
1. Создай пустой репозиторий на github.com (например, `elevate-site`).
2. Загрузи туда содержимое этой папки (кнопка **Add file → Upload files** или через git).

## 3. Опубликовать на Cloudflare Pages (бесплатно)
1. dash.cloudflare.com → **Workers & Pages → Create → Pages → Connect to Git** → выбери репозиторий.
2. Настройки сборки:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
3. **Environment variables** (Settings → Variables and Secrets):
   - `SITE_URL` = `https://<твой-проект>.pages.dev` (позже — `https://elevate.md`)
   - `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` — см. шаг 4
   - (необязательно) `SANITY_PROJECT_ID`, `SANITY_DATASET`, `PUBLIC_GA_ID`
4. **Save and Deploy**. Через 1–2 минуты сайт доступен по адресу `*.pages.dev`.

Папка `functions/` подхватывается автоматически — форма начнёт работать на `/api/lead`.

## 4. Telegram-бот для заявок (бесплатно)
1. В Telegram напиши **@BotFather** → `/newbot` → получишь **токен** → это `TELEGRAM_BOT_TOKEN`.
2. Создай группу «ELEVATE заявки», добавь туда бота, напиши в группе любое сообщение.
3. Открой в браузере `https://api.telegram.org/bot<ТОКЕН>/getUpdates` и найди `"chat":{"id":-100...}` → это `TELEGRAM_CHAT_ID`.
4. Вставь оба значения в Cloudflare и нажми **Retry deployment**.

## 5. Sanity CMS — кейсы и статьи без программиста (необязательно, бесплатно)
1. `npm create sanity@latest` (в отдельной папке) → выбери «Clean project», dataset `production`.
2. Скопируй файлы из `studio/schemaTypes/` в `schemaTypes/` студии.
3. `npm run deploy` в студии → получишь адрес редактора `*.sanity.studio`.
4. Project ID (manage.sanity.io) → в Cloudflare как `SANITY_PROJECT_ID`.
5. Чтобы сайт обновлялся после публикации в Sanity: Cloudflare → Settings → **Deploy hooks** → создай хук → вставь его URL в Sanity (manage.sanity.io → API → **Webhooks**).

Пока Sanity пуст или не подключён, сайт показывает встроенные кейсы и статьи из `src/content/data.js`.

## 6. Свой домен (когда будешь готов)
1. Купи домен на **nic.md** (≈450 лей/год).
2. Cloudflare → **Add a domain** → бесплатный план → Cloudflare даст 2 nameserver → впиши их в кабинете nic.md.
3. Pages → проект → **Custom domains → Set up a domain** → `elevate.md`.
4. Поменяй `SITE_URL` на `https://elevate.md` и пересобери.
5. Почта `hello@elevate.md`: Zoho Mail (бесплатный план) → добавь в Cloudflare DNS записи MX/SPF/DKIM, которые даст Zoho.

## Что заменить перед запуском
- Цифры в кейсах (`40+`, `1M+`, `500K+`) и в полосе цифр — помечены `TODO` в `data.js` / `i18n.js`.
- Телефон `+373 60 000 000` и ссылки на Instagram/LinkedIn (`i18n.js`, `Footer.astro`).
- Фото команды (секция «Echipa») и фото кейсов — сейчас фото с Unsplash.
- Текст политики конфиденциальности (`src/views/Privacy.astro`) — показать юристу.

## Лицензии
Шрифты Space Grotesk, DM Sans, Manrope — SIL Open Font License. Иконки Phosphor — MIT. Фото — Unsplash License.
