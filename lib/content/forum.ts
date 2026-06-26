// Сидеры для раздела «Форум».

export type ForumCategory = {
  id: string;
  title: string;
  description: string;
  topics: number;
  posts: number;
  icon: string; // lucide-react
};

export type ForumTopic = {
  id: string;
  title: string;
  category: string;
  author: string;
  replies: number;
  views: number;
  lastActivity: string;
  pinned?: boolean;
};

export const FORUM_CATEGORIES: ForumCategory[] = [
  {
    id: "general",
    title: "Умумӣ",
    description: "Общие вопросы безопасности и работы Комитета.",
    topics: 124,
    posts: 980,
    icon: "MessagesSquare",
  },
  {
    id: "alerts",
    title: "Огоҳӣ ва пешгирӣ",
    description: "Раннее оповещение, прогнозы, обсуждение рисков в регионах.",
    topics: 86,
    posts: 612,
    icon: "ShieldAlert",
  },
  {
    id: "help",
    title: "Кӯмаки тарафайн",
    description: "Взаимопомощь жителей при чрезвычайных ситуациях.",
    topics: 57,
    posts: 433,
    icon: "HeartHandshake",
  },
  {
    id: "qa",
    title: "Саволу ҷавоб",
    description: "Вопросы специалистам Комитета и ответы на них.",
    topics: 203,
    posts: 1487,
    icon: "HelpCircle",
  },
];

export const FORUM_TOPICS: ForumTopic[] = [
  {
    id: "t1",
    title: "Правила поведения при сходе селя — собираем памятку",
    category: "alerts",
    author: "Дилшод_77",
    replies: 42,
    views: 1820,
    lastActivity: "2 соат пеш",
    pinned: true,
  },
  {
    id: "t2",
    title: "Как подписаться на оповещения по Хатлонской области?",
    category: "qa",
    author: "Гулнора",
    replies: 11,
    views: 540,
    lastActivity: "5 соат пеш",
  },
  {
    id: "t3",
    title: "Куда сообщать о трещинах на склоне у дороги?",
    category: "help",
    author: "Фаррух",
    replies: 8,
    views: 312,
    lastActivity: "имрӯз, 09:14",
  },
  {
    id: "t4",
    title: "Сейсмостойкость домов — что важно знать жителям",
    category: "general",
    author: "инженер_Б",
    replies: 27,
    views: 1190,
    lastActivity: "дирӯз",
  },
  {
    id: "t5",
    title: "Готовимся к паводковому сезону: чек-лист для семьи",
    category: "alerts",
    author: "Мадина",
    replies: 19,
    views: 760,
    lastActivity: "дирӯз",
  },
  {
    id: "t6",
    title: "Где пройти курсы первой помощи в Душанбе?",
    category: "qa",
    author: "Шаҳзод",
    replies: 14,
    views: 489,
    lastActivity: "2 рӯз пеш",
  },
];

export const FORUM_STATS = { members: "8 420", topics: "470", posts: "3 512", online: "63" };
