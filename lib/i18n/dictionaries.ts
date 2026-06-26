import type { Locale } from "./config";

export type PageMeta = {
  metaTitle: string;
  metaDesc: string;
  eyebrow: string;
  title: string;
  subtitle: string;
};

export type Dictionary = {
  nav: {
    home: string;
    structure: string;
    activities: string;
    news: string;
    documents: string;
    forum: string;
    map: string;
    contacts: string;
    sos: string;
  };
  chrome: {
    textSize: string;
    listen: string;
    contrast: string;
    searchPlaceholder: string;
    searchAria: string;
    emergencyAria: string;
    orgName: string;
    orgSub: string;
    nav: string;
  };
  footer: {
    addr: string;
    contactsLine: string;
    sections: string;
    usefulLinks: string;
    statsTitle: string;
    statsToday: string;
    statsMonth: string;
    rights: string;
    privacy: string;
    terms: string;
  };
  common: {
    latestNews: string;
    allNews: string;
    relatedNews: string;
    filterAll: string;
    readMore: string;
    home: string;
  };
  pages: {
    home: { metaTitle: string; metaDesc: string };
    news: PageMeta;
    structure: PageMeta;
    activities: PageMeta;
    documents: PageMeta;
    forum: PageMeta;
    map: PageMeta;
    contacts: PageMeta;
    report: PageMeta;
    safety: PageMeta;
    subscribe: PageMeta;
    strategy: PageMeta;
    sos: PageMeta;
  };
};

const tj: Dictionary = {
  nav: {
    home: "Асосӣ",
    structure: "Сохтор",
    activities: "Фаъолият",
    news: "Ахбор",
    documents: "Ҳуҷҷатҳо",
    forum: "Форум",
    map: "Харита",
    contacts: "Тамос",
    sos: "SOS",
  },
  chrome: {
    textSize: "Андозаи матн",
    listen: "Шунидан",
    contrast: "Контраст",
    searchPlaceholder: "Ҷустуҷӯ…",
    searchAria: "Ҷустуҷӯ дар сомона",
    emergencyAria: "Занги изтирорӣ 112",
    orgName: "Кумитаи ҳолатҳои фавқулодда ва мудофиаи гражданӣ",
    orgSub: "назди Ҳукумати Ҷумҳурии Тоҷикистон",
    nav: "Менюи асосӣ",
  },
  footer: {
    addr: "734013, ш. Душанбе, кӯчаи Лоҳутӣ 26",
    contactsLine: "Тел: (992 37) 223-13-11 · info@khf.tj",
    sections: "Бахшҳо",
    usefulLinks: "Истиноди фоиданок",
    statsTitle: "Омори сомона",
    statsToday: "Имрӯз",
    statsMonth: "дар як моҳ",
    rights: "© 2026, КҲФ Ҷумҳурии Тоҷикистон",
    privacy: "Ҳифзи маълумоти шахсӣ",
    terms: "Шартҳои истифода",
  },
  common: {
    latestNews: "Ахбори охирин",
    allNews: "Ҳамаи ахбор",
    relatedNews: "Ахбори монанд",
    filterAll: "Ҳама",
    readMore: "Муфассал",
    home: "Асосӣ",
  },
  pages: {
    home: {
      metaTitle: "КҲФ Тоҷикистон — Кумитаи ҳолатҳои фавқулодда ва мудофиаи гражданӣ",
      metaDesc:
        "Расмии портали Кумитаи ҳолатҳои фавқулодда ва мудофиаи граждании назди Ҳукумати Ҷумҳурии Тоҷикистон.",
    },
    news: {
      metaTitle: "Ахбор — КҲФ Тоҷикистон",
      metaDesc: "Ахбори охирин дар бораи фаъолияти Кумита ва вазъи оперативӣ.",
      eyebrow: "Маркази матбуот",
      title: "Ахбори охирин",
      subtitle: "Ахбор дар бораи кори Кумита, вазъи оперативӣ ва чораҳои бехатарӣ.",
    },
    structure: {
      metaTitle: "Сохтор — КҲФ Тоҷикистон",
      metaDesc: "Сохтори Кумита: роҳбарият, раёсатҳо ва намояндагиҳои минтақавӣ.",
      eyebrow: "Кумита",
      title: "Сохтори Кумита",
      subtitle: "Роҳбарият, раёсату хадамотҳо ва намояндагиҳои минтақавии Кумита.",
    },
    activities: {
      metaTitle: "Фаъолият — КҲФ Тоҷикистон",
      metaDesc: "Самтҳои асосии фаъолияти Кумита ва барномаҳои давлатӣ.",
      eyebrow: "Кумита",
      title: "Самтҳои фаъолият",
      subtitle: "Самтҳои асосии корӣ ва барномаҳои стратегии Кумита.",
    },
    documents: {
      metaTitle: "Ҳуҷҷатҳо — КҲФ Тоҷикистон",
      metaDesc: "Махзани ҳуҷҷатҳо: қонунҳо, қарорҳо, фармонҳо ва дастурамалҳо.",
      eyebrow: "Махзани ҳуҷҷатҳо",
      title: "Ҳуҷҷатҳо",
      subtitle: "Қонунҳо, қарорҳо, фармонҳо, дастурамалҳо ва ҳисоботҳо.",
    },
    forum: {
      metaTitle: "Форум — КҲФ Тоҷикистон",
      metaDesc: "Анҷумани ҷамъиятӣ оид ба бехатарӣ ва пешгирии ҳолатҳои фавқулодда.",
      eyebrow: "Ҷомеа",
      title: "Форум",
      subtitle: "Муҳокимаи масъалаҳои бехатарӣ ва кӯмаки тарафайни шаҳрвандон.",
    },
    map: {
      metaTitle: "Харита — КҲФ Тоҷикистон",
      metaDesc: "Харитаи оперативии хатарҳо аз рӯи минтақаҳои ҷумҳурӣ.",
      eyebrow: "Вазъияти оперативӣ",
      title: "Харитаи оперативӣ",
      subtitle: "Вазъи хатар ва омодагии қувваҳо аз рӯи минтақаҳо.",
    },
    contacts: {
      metaTitle: "Тамос — КҲФ Тоҷикистон",
      metaDesc: "Хатҳои фаврӣ, суроғаҳо ва намояндагиҳои минтақавии Кумита.",
      eyebrow: "Бо мо дар тамос",
      title: "Тамос",
      subtitle: "Хатҳои фаврӣ, суроға ва намояндагиҳои минтақавӣ.",
    },
    report: {
      metaTitle: "Хабар додан дар бораи ҲФ — КҲФ Тоҷикистон",
      metaDesc: "Дар бораи ҳодиса хабар диҳед. Ҳангоми хатар ба ҳаёт фавран ба 112 занг занед.",
      eyebrow: "Дархости онлайн",
      title: "Хабар додан дар бораи ҲФ",
      subtitle: "Дар бораи ҳодиса хабар диҳед. Ҳангоми хатар ба ҳаёт фавран ба 112 занг занед.",
    },
    safety: {
      metaTitle: "Ҳангоми ҲФ чӣ бояд кард — КҲФ Тоҷикистон",
      metaDesc: "Дастурамалҳо оид ба рафтор ҳангоми ҳолатҳои фавқулодда.",
      eyebrow: "Бехатарӣ",
      title: "Ҳангоми ҲФ чӣ бояд кард",
      subtitle: "Ёддоштҳо ва дастурамалҳо оид ба амал ҳангоми ҳолатҳои фавқулодда.",
    },
    subscribe: {
      metaTitle: "Обуна ба огоҳиҳо — КҲФ Тоҷикистон",
      metaDesc: "Огоҳиҳо дар бораи ҳолатҳои фавқулоддаро аз рӯи минтақаи худ гиред.",
      eyebrow: "Огоҳии барвақт",
      title: "Обуна ба огоҳиҳо",
      subtitle: "Огоҳиҳоро дар бораи ҳолатҳои фавқулодда аз рӯи минтақаи худ гиред.",
    },
    strategy: {
      metaTitle: "Стратегияи миллии рушд то соли 2030 — КҲФ Тоҷикистон",
      metaDesc: "Самтҳо ва ҳадафҳои паст кардани хатари офатҳо то соли 2030.",
      eyebrow: "СМР-2030",
      title: "Стратегияи миллии рушд то соли 2030",
      subtitle: "Паст кардани хатари офатҳо ва баланд бардоштани устуворӣ.",
    },
    sos: {
      metaTitle: "Замимаи КҲФ SOS — КҲФ Тоҷикистон",
      metaDesc: "Замимаи мобилии SOS барои занги фаврӣ ва огоҳии минтақавӣ.",
      eyebrow: "Замимаи мобилӣ",
      title: "КҲФ SOS",
      subtitle: "Замимаи мобилии занги фаврӣ: як зер — ва кӯмак дар роҳ аст.",
    },
  },
};

const ru: Dictionary = {
  nav: {
    home: "Главная",
    structure: "Структура",
    activities: "Деятельность",
    news: "Новости",
    documents: "Документы",
    forum: "Форум",
    map: "Карта",
    contacts: "Контакты",
    sos: "SOS",
  },
  chrome: {
    textSize: "Размер текста",
    listen: "Озвучить",
    contrast: "Контраст",
    searchPlaceholder: "Поиск…",
    searchAria: "Поиск по сайту",
    emergencyAria: "Экстренный вызов 112",
    orgName: "Комитет по чрезвычайным ситуациям и гражданской обороне",
    orgSub: "при Правительстве Республики Таджикистан",
    nav: "Главное меню",
  },
  footer: {
    addr: "734013, г. Душанбе, ул. Лохути 26",
    contactsLine: "Тел: (992 37) 223-13-11 · info@khf.tj",
    sections: "Разделы",
    usefulLinks: "Полезные ссылки",
    statsTitle: "Статистика сайта",
    statsToday: "Сегодня",
    statsMonth: "за месяц",
    rights: "© 2026, КЧС Республики Таджикистан",
    privacy: "Защита персональных данных",
    terms: "Условия использования",
  },
  common: {
    latestNews: "Последние новости",
    allNews: "Все новости",
    relatedNews: "Похожие новости",
    filterAll: "Все",
    readMore: "Подробнее",
    home: "Главная",
  },
  pages: {
    home: {
      metaTitle: "КЧС Таджикистан — Комитет по чрезвычайным ситуациям и гражданской обороне",
      metaDesc:
        "Официальный портал Комитета по чрезвычайным ситуациям и гражданской обороне при Правительстве Республики Таджикистан.",
    },
    news: {
      metaTitle: "Новости — КЧС Таджикистан",
      metaDesc: "Последние новости о работе Комитета и оперативной обстановке.",
      eyebrow: "Пресс-центр",
      title: "Последние новости",
      subtitle: "Новости о работе Комитета, оперативной обстановке и мерах безопасности.",
    },
    structure: {
      metaTitle: "Структура — КЧС Таджикистан",
      metaDesc: "Структура Комитета: руководство, управления и региональные представительства.",
      eyebrow: "Комитет",
      title: "Структура Комитета",
      subtitle: "Руководство, управления и службы, региональные представительства.",
    },
    activities: {
      metaTitle: "Деятельность — КЧС Таджикистан",
      metaDesc: "Основные направления деятельности Комитета и государственные программы.",
      eyebrow: "Комитет",
      title: "Направления деятельности",
      subtitle: "Ключевые направления работы и стратегические программы Комитета.",
    },
    documents: {
      metaTitle: "Документы — КЧС Таджикистан",
      metaDesc: "Архив документов: законы, постановления, приказы и инструкции.",
      eyebrow: "Архив документов",
      title: "Документы",
      subtitle: "Законы, постановления, приказы, инструкции и отчёты.",
    },
    forum: {
      metaTitle: "Форум — КЧС Таджикистан",
      metaDesc: "Общественный форум по вопросам безопасности и предупреждения ЧС.",
      eyebrow: "Сообщество",
      title: "Форум",
      subtitle: "Обсуждение вопросов безопасности и взаимопомощь граждан.",
    },
    map: {
      metaTitle: "Карта — КЧС Таджикистан",
      metaDesc: "Оперативная карта рисков по регионам республики.",
      eyebrow: "Оперативная обстановка",
      title: "Оперативная карта",
      subtitle: "Уровень риска и готовность сил по регионам.",
    },
    contacts: {
      metaTitle: "Контакты — КЧС Таджикистан",
      metaDesc: "Горячие линии, адреса и региональные представительства Комитета.",
      eyebrow: "Свяжитесь с нами",
      title: "Контакты",
      subtitle: "Горячие линии, адреса и региональные представительства.",
    },
    report: {
      metaTitle: "Сообщить о ЧС — КЧС Таджикистан",
      metaDesc: "Сообщите о происшествии. При угрозе жизни немедленно звоните 112.",
      eyebrow: "Онлайн-заявка",
      title: "Сообщить о ЧС",
      subtitle: "Сообщите о происшествии. При угрозе жизни немедленно звоните 112.",
    },
    safety: {
      metaTitle: "Что делать при ЧС — КЧС Таджикистан",
      metaDesc: "Памятки и инструкции по действиям при чрезвычайных ситуациях.",
      eyebrow: "Безопасность",
      title: "Что делать при ЧС",
      subtitle: "Памятки и инструкции по действиям при чрезвычайных ситуациях.",
    },
    subscribe: {
      metaTitle: "Подписка на оповещения — КЧС Таджикистан",
      metaDesc: "Получайте оповещения о чрезвычайных ситуациях по вашему региону.",
      eyebrow: "Раннее оповещение",
      title: "Подписка на оповещения",
      subtitle: "Получайте оповещения о чрезвычайных ситуациях по вашему региону.",
    },
    strategy: {
      metaTitle: "Национальная стратегия развития до 2030 — КЧС Таджикистан",
      metaDesc: "Направления и цели снижения риска бедствий до 2030 года.",
      eyebrow: "НСР-2030",
      title: "Национальная стратегия развития до 2030 года",
      subtitle: "Снижение риска бедствий и повышение устойчивости.",
    },
    sos: {
      metaTitle: "Приложение КЧС SOS — КЧС Таджикистан",
      metaDesc: "Мобильное приложение SOS для экстренного вызова и оповещений по региону.",
      eyebrow: "Мобильное приложение",
      title: "КЧС SOS",
      subtitle: "Мобильное приложение экстренного вызова: одно нажатие — и помощь уже в пути.",
    },
  },
};

const en: Dictionary = {
  nav: {
    home: "Home",
    structure: "Structure",
    activities: "Activities",
    news: "News",
    documents: "Documents",
    forum: "Forum",
    map: "Map",
    contacts: "Contacts",
    sos: "SOS",
  },
  chrome: {
    textSize: "Text size",
    listen: "Listen",
    contrast: "Contrast",
    searchPlaceholder: "Search…",
    searchAria: "Search the site",
    emergencyAria: "Emergency call 112",
    orgName: "Committee for Emergency Situations and Civil Defense",
    orgSub: "under the Government of the Republic of Tajikistan",
    nav: "Main menu",
  },
  footer: {
    addr: "734013, Dushanbe, Lohuti St. 26",
    contactsLine: "Tel: (992 37) 223-13-11 · info@khf.tj",
    sections: "Sections",
    usefulLinks: "Useful links",
    statsTitle: "Site statistics",
    statsToday: "Today",
    statsMonth: "this month",
    rights: "© 2026, CoES of the Republic of Tajikistan",
    privacy: "Personal data protection",
    terms: "Terms of use",
  },
  common: {
    latestNews: "Latest news",
    allNews: "All news",
    relatedNews: "Related news",
    filterAll: "All",
    readMore: "Read more",
    home: "Home",
  },
  pages: {
    home: {
      metaTitle: "CoES Tajikistan — Committee for Emergency Situations and Civil Defense",
      metaDesc:
        "Official portal of the Committee for Emergency Situations and Civil Defense under the Government of the Republic of Tajikistan.",
    },
    news: {
      metaTitle: "News — CoES Tajikistan",
      metaDesc: "Latest news about the Committee's work and the operational situation.",
      eyebrow: "Press center",
      title: "Latest news",
      subtitle: "News about the Committee's work, the operational situation and safety measures.",
    },
    structure: {
      metaTitle: "Structure — CoES Tajikistan",
      metaDesc: "The Committee's structure: leadership, departments and regional offices.",
      eyebrow: "The Committee",
      title: "Structure of the Committee",
      subtitle: "Leadership, departments and services, regional offices.",
    },
    activities: {
      metaTitle: "Activities — CoES Tajikistan",
      metaDesc: "Key areas of the Committee's activity and state programs.",
      eyebrow: "The Committee",
      title: "Areas of activity",
      subtitle: "Key areas of work and the Committee's strategic programs.",
    },
    documents: {
      metaTitle: "Documents — CoES Tajikistan",
      metaDesc: "Document archive: laws, resolutions, orders and guidelines.",
      eyebrow: "Document archive",
      title: "Documents",
      subtitle: "Laws, resolutions, orders, guidelines and reports.",
    },
    forum: {
      metaTitle: "Forum — CoES Tajikistan",
      metaDesc: "Public forum on safety and emergency prevention.",
      eyebrow: "Community",
      title: "Forum",
      subtitle: "Discussion of safety matters and mutual assistance among citizens.",
    },
    map: {
      metaTitle: "Map — CoES Tajikistan",
      metaDesc: "Operational risk map by region of the republic.",
      eyebrow: "Operational situation",
      title: "Operational map",
      subtitle: "Risk level and readiness of forces by region.",
    },
    contacts: {
      metaTitle: "Contacts — CoES Tajikistan",
      metaDesc: "Hotlines, addresses and regional offices of the Committee.",
      eyebrow: "Get in touch",
      title: "Contacts",
      subtitle: "Hotlines, addresses and regional offices.",
    },
    report: {
      metaTitle: "Report an emergency — CoES Tajikistan",
      metaDesc: "Report an incident. In case of danger to life, call 112 immediately.",
      eyebrow: "Online request",
      title: "Report an emergency",
      subtitle: "Report an incident. In case of danger to life, call 112 immediately.",
    },
    safety: {
      metaTitle: "What to do in an emergency — CoES Tajikistan",
      metaDesc: "Guides and instructions on what to do during emergencies.",
      eyebrow: "Safety",
      title: "What to do in an emergency",
      subtitle: "Memos and instructions on how to act during emergencies.",
    },
    subscribe: {
      metaTitle: "Alert subscription — CoES Tajikistan",
      metaDesc: "Receive emergency alerts for your region.",
      eyebrow: "Early warning",
      title: "Alert subscription",
      subtitle: "Receive emergency alerts for your region.",
    },
    strategy: {
      metaTitle: "National Development Strategy to 2030 — CoES Tajikistan",
      metaDesc: "Directions and goals of disaster risk reduction up to 2030.",
      eyebrow: "NDS-2030",
      title: "National Development Strategy to 2030",
      subtitle: "Disaster risk reduction and building resilience.",
    },
    sos: {
      metaTitle: "CoES SOS app — CoES Tajikistan",
      metaDesc: "The SOS mobile app for emergency calls and regional alerts.",
      eyebrow: "Mobile app",
      title: "CoES SOS",
      subtitle: "Emergency-call mobile app: one tap and help is on the way.",
    },
  },
};

const DICTIONARIES: Record<Locale, Dictionary> = { tj, ru, en };

/** Возвращает словарь для локали. */
export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? tj;
}
