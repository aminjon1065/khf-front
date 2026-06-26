# КҲФ Тоҷикистон — фронтенд

Главная страница официального портала Комитета по чрезвычайным ситуациям и
гражданской обороне РТ. Реализация дизайн-концепции «Сигнал» на **Next.js 14
(App Router, TypeScript) + Tailwind CSS + shadcn/ui**.

Бэкенд (Laravel) подключается позже — фронтенд готов к замене статических данных
вызовами API.

---

## Запуск

Требуется Node.js 18.17+.

```bash
npm install
npm run dev      # http://localhost:3000
```

Сборка прод-версии:

```bash
npm run build && npm start
```

---

## Структура

```
app/
  layout.tsx          # шрифты (Manrope + Golos Text), метаданные, <html lang="tg">
  page.tsx            # главная: шапка → слайдер+Президент → новости → сервисы → НСР-2030 → подвал
  globals.css         # дизайн-токены «Сигнал» (CSS-переменные shadcn + светлая/тёмная темы)
components/
  ui/                 # shadcn-примитивы: button, card, badge
  layout/             # utility-bar, site-header, main-nav, site-footer
  home/               # hero-slider, president-card, news-section, services-strip, strategy-banner
  shared/             # state-symbols (флаг/герб), placeholder
lib/
  data.ts             # ⬅ ЕДИНАЯ точка данных (сейчас заглушки, потом — API)
  utils.ts            # cn()
tailwind.config.ts    # палитра «Сигнал», шрифты, радиусы, тени
```

## Дизайн-система «Сигнал»

Токены заданы в `tailwind.config.ts` и `app/globals.css`:

| Назначение | Класс / переменная | Значение |
|---|---|---|
| Бренд | `brand` / `--primary` | `#11489E` |
| Тревога | `alert` / `--destructive` | `#D7263D` |
| Внимание | `warn` | `#E6A100` |
| Норма | `success` | `#0E8A5F` |
| Тёмный | `ink` | `#0C1A2E` |
| Поверхность | `surface` | `#F4F6F9` |
| Линии | `line` | `#E9EDF3` |

Шрифты: **Manrope** (`font-display`, заголовки) + **Golos Text** (`font-sans`, текст),
подключены через `next/font/google` с кириллическим и таджикским субсетами.

## Добавление shadcn-компонентов

Конфиг `components.json` готов. Новые компоненты:

```bash
npx shadcn@latest add dialog dropdown-menu tabs
```

---

## Подключение бэкенда (Laravel)

1. Создайте `.env.local`:
   ```
   NEXT_PUBLIC_API_URL=https://api.khf.tj
   ```
2. Добавьте `lib/api.ts` с обёрткой `fetch` и типами из `lib/data.ts`
   (`Slide`, `NewsItem`, …).
3. В серверных компонентах замените импорт статических данных на загрузку:
   ```ts
   // было:  import { NEWS } from "@/lib/data";
   // стало:
   const news = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/news?limit=3`, {
     next: { revalidate: 300 },
   }).then((r) => r.json());
   ```

Рекомендуемые эндпоинты Laravel:

| Метод | Путь | Назначение |
|---|---|---|
| GET | `/api/slider` | слайды героя |
| GET | `/api/news` | лента новостей (фильтры, пагинация) |
| GET | `/api/news/{id}` | материал (дата, источник — п.18 №344) |
| GET | `/api/documents` | НПА (п.20ж) |
| POST | `/api/reports` | «Сообщить о ЧС» |
| POST | `/api/subscribe` | подписка на оповещения (п.13) |
| GET | `/api/stats` | счётчик посещаемости (п.64) |

---

## Что заменить плейсхолдерами

- `components/shared/state-symbols.tsx` — официальные SVG Флага и Герба РТ.
- `components/shared/placeholder.tsx` → `next/image` с реальными фото службы.
- Цитата Президента в `lib/data.ts` — выверенная цитата.

## Многоязычность (п.6, п.37 №344)

Заложены три языка (`lib/data.ts → LANGS`: tg / ru / en). Для полноценной
локализации добавьте `next-intl` и сегмент `app/[locale]/…`; переключатель уже
есть в `UtilityBar`.

## Соответствие Единым правилам №344

Трёхчастная главная (шапка / новости / подвал), госсимволика и цитата Президента
в шапке, единое меню, блок новостей по центру, НСР-2030 на главной, подписка,
инструменты доступности, подвал со статистикой и защитой данных — реализованы по
постановлению Правительства РТ №344.
