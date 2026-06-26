# Интеграция с Laravel (backend/CMS)

Фронтенд (Next.js 14 App Router) спроектирован так, чтобы переключение с сидеров на
реальный Laravel API было **изменением окружения, а не кода**.

- Все данные идут через сервисный слой `lib/api/*`.
- Каждый сервис ветвится по `env.useMocks`: нет `NEXT_PUBLIC_API_URL` → отдаёт сидеры
  (`lib/data.ts`, `lib/content/*`); URL задан → ходит в Laravel.
- Страницы (`app/[locale]/**`) уже `async` и зовут сервисы — менять их не нужно.

## 1. Включение API

```bash
# .env.local
NEXT_PUBLIC_API_URL=https://api.khf.tj/api/v1
NEXT_PUBLIC_MEDIA_URL=https://media.khf.tj
REVALIDATE_SECRET=<длинная-случайная-строка>
```

Полный список переменных — в [`.env.example`](../.env.example).

## 2. Соглашения

- **База:** все пути относительны `NEXT_PUBLIC_API_URL`.
- **Локаль:** фронтенд шлёт заголовок `Accept-Language: tg | ru | en` (значения из
  `LANG_TAG`, где сегмент URL `tj` → язык `tg`). Backend отдаёт контент на этом языке.
- **Формат ответа (Laravel API Resources):**
  - одиночный ресурс — `{ "data": { ... } }` (тип `Resource<T>`);
  - список — пагинация Laravel `{ "data": [...], "meta": { current_page, last_page, per_page, total }, "links": {...} }` (тип `Paginated<T>`).
- **Кеш/ISR:** GET-запросы кешируются с тегами (`next: { tags, revalidate }`). CMS
  сбрасывает кеш через вебхук (раздел 5).
- **Ошибки:** не-2xx → фронтенд бросает `ApiError`; 404 на статье → страница 404.
- **Доступ (обязательно):** API закрыт — отдаёт данные **только фронтенду**. Next
  серверно шлёт `Authorization: Bearer <API_TOKEN>` (env `API_TOKEN`, не NEXT_PUBLIC);
  на бэкенде проверяется middleware по `FRONTEND_API_TOKEN`. Без токена — `401`.

Канонические типы контракта — в [`lib/api/types.ts`](../lib/api/types.ts); доменные
модели — в [`lib/data.ts`](../lib/data.ts) и [`lib/content/*`](../lib/content).

## 3. Эндпоинты (GET)

| Сервис (`lib/api`) | Метод/путь | Ответ |
|---|---|---|
| `getNewsList` | `GET /news?page&per_page&category&search` | `Paginated<NewsItem>` |
| `getNewsArticle` | `GET /news/{idOrSlug}` | `Resource<NewsItem>` (404 → not found) |
| `getRelatedNews` | `GET /news/{idOrSlug}/related?limit` | `Paginated<NewsItem>` |
| `getHeroSlides` | `GET /home/slides` | `Resource<Slide[]>` |
| `getHomeExtras` | `GET /home` | `Resource<{ services, president, stats }>` |
| `getStructure` | `GET /structure` | `Resource<{ leadership, departments, offices }>` |
| `getActivities` | `GET /activities` | `Resource<{ directions, programs }>` |
| `getDocuments` | `GET /documents?category` | `Resource<{ categories, items }>` |
| `getForum` | `GET /forum` | `Resource<{ categories, topics, stats }>` |
| `getMap` | `GET /regions` | `Resource<{ regions, stats }>` |
| `getContacts` | `GET /contacts` | `Resource<{ hotlines, headOffice, offices }>` |

### Ключевые формы объектов

`NewsItem` — `id`, `slug`, `category`, `title`, `date` (`dd.mm.yyyy`), `excerpt`,
`body: string` (**rich-text HTML** из CMS/Tiptap; фронтенд рендерит как `dangerouslySetInnerHTML`),
`author`, `views: number`, `region?`, `categoryColor`, `tone`, и
`image?: { thumb, card, hero, original } | null` — набор размеров от media-library
(`thumb` ≈ 64×42 для быстрых превью, `card`, `hero`). Фронтенд берёт нужный размер через
`next/image` (`MediaImage`), при `null` — плейсхолдер. `categoryColor` — презентационный
класс (`text-alert|brand|success|warn`); рядом отдаётся семантический `tone`.

Иконочные поля — это **имена иконок lucide-react** (строки), а не разметка:
`DIRECTIONS[].icon` (`LifeBuoy`,`ShieldAlert`,…), `FORUM_CATEGORIES[].icon`
(`MessagesSquare`,…). Фронтенд маппит имя → компонент. Аналогично `Region.risk`
(`low|medium|high`) маппится в цвета через `RISK_STYLE` (остаётся на фронте).

Точные поля каждого объекта см. в соответствующем файле `lib/content/*` (там же `type`).

## 4. Формы (POST)

Клиентские формы вызывают Server Actions (`lib/actions.ts`), которые шлют POST в Laravel.

| Действие | Метод/путь | Payload | Ответ |
|---|---|---|---|
| `submitReport` | `POST /reports` | `ReportPayload` | `SubmitResult` (`{ ok, reference? }`) |
| `submitContact` | `POST /contact` | `ContactPayload` | `SubmitResult` |
| `subscribeAlerts` | `POST /subscriptions` | `SubscribePayload` | `SubmitResult` |

Payload-типы — в `lib/api/types.ts`. Валидацию дублируйте на стороне Laravel.

## 5. Ре-валидация ISR (вебхук CMS)

При публикации/правке контента CMS дёргает:

```
POST /api/revalidate
Header: x-revalidate-secret: <REVALIDATE_SECRET>
Body:   { "tags": ["news"], "paths": ["/tj/news"] }
```

Теги по разделам: `news`, `home`, `structure`, `activities`, `documents`, `forum`,
`regions`, `contacts`; точечно — `news:{idOrSlug}`. Ответ `200 { ok: true }` или
`401` при неверном секрете. Реализация — `app/api/revalidate/route.ts`.

## 6. Медиа / изображения

Хосты из `NEXT_PUBLIC_MEDIA_URL` / `NEXT_PUBLIC_API_URL` автоматически добавляются в
`next.config.mjs → images.remotePatterns`. Поля `image?` в моделях — абсолютные URL
картинок; при их наличии фронтенд подставляет `next/image` вместо плейсхолдера.
