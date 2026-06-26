// Сидеры для раздела «Ҳуҷҷатҳо» (документы).

export type DocCategory = { id: string; label: string; count: number };

export type DocItem = {
  id: string;
  title: string;
  category: string; // id категории
  number: string;
  date: string;
  type: "PDF" | "DOCX" | "XLSX";
  size: string;
};

export const DOC_CATEGORIES: DocCategory[] = [
  { id: "all", label: "Ҳама", count: 12 },
  { id: "laws", label: "Қонунҳо", count: 3 },
  { id: "decrees", label: "Қарорҳо", count: 3 },
  { id: "orders", label: "Фармонҳо", count: 2 },
  { id: "guides", label: "Дастурамалҳо", count: 2 },
  { id: "reports", label: "Ҳисоботҳо", count: 2 },
];

export const DOCUMENTS: DocItem[] = [
  {
    id: "d1",
    title: "Қонуни ҶТ «Дар бораи ҳифзи аҳолӣ ва ҳудудҳо аз ҳолатҳои фавқулодда»",
    category: "laws",
    number: "№ 53",
    date: "15.07.2004",
    type: "PDF",
    size: "420 КБ",
  },
  {
    id: "d2",
    title: "Қонуни ҶТ «Дар бораи мудофиаи гражданӣ»",
    category: "laws",
    number: "№ 391",
    date: "29.12.2010",
    type: "PDF",
    size: "356 КБ",
  },
  {
    id: "d3",
    title: "Қонуни ҶТ «Дар бораи бехатарии оташнишонӣ»",
    category: "laws",
    number: "№ 1018",
    date: "23.07.2016",
    type: "PDF",
    size: "298 КБ",
  },
  {
    id: "d4",
    title: "Қарори Ҳукумати ҶТ оид ба тадбирҳои пешгирии офатҳои табиӣ",
    category: "decrees",
    number: "№ 344",
    date: "01.08.2020",
    type: "PDF",
    size: "512 КБ",
  },
  {
    id: "d5",
    title: "Қарор дар бораи Стратегияи миллии паст кардани хатари офатҳо",
    category: "decrees",
    number: "№ 164",
    date: "29.03.2019",
    type: "PDF",
    size: "1,2 МБ",
  },
  {
    id: "d6",
    title: "Қарор оид ба тасдиқи Низомномаи системаи огоҳии барвақт",
    category: "decrees",
    number: "№ 89",
    date: "12.02.2023",
    type: "PDF",
    size: "640 КБ",
  },
  {
    id: "d7",
    title: "Фармони раиси Кумита дар бораи омодагии мавсими селоб",
    category: "orders",
    number: "№ 21-ф",
    date: "10.04.2026",
    type: "DOCX",
    size: "88 КБ",
  },
  {
    id: "d8",
    title: "Фармон оид ба гузаронидани машқҳои мудофиаи гражданӣ",
    category: "orders",
    number: "№ 17-ф",
    date: "03.03.2026",
    type: "DOCX",
    size: "76 КБ",
  },
  {
    id: "d9",
    title: "Дастурамал оид ба рафтори аҳолӣ ҳангоми заминҷунбӣ",
    category: "guides",
    number: "Д-04",
    date: "20.01.2026",
    type: "PDF",
    size: "210 КБ",
  },
  {
    id: "d10",
    title: "Дастурамал оид ба амалиёт ҳангоми селу обхезӣ",
    category: "guides",
    number: "Д-06",
    date: "20.01.2026",
    type: "PDF",
    size: "245 КБ",
  },
  {
    id: "d11",
    title: "Ҳисоботи солонаи Кумита барои соли 2025",
    category: "reports",
    number: "ҲС-2025",
    date: "28.02.2026",
    type: "PDF",
    size: "3,4 МБ",
  },
  {
    id: "d12",
    title: "Маълумоти оморӣ оид ба ҳолатҳои фавқулодда (нимсолаи I)",
    category: "reports",
    number: "ОМ-2026/1",
    date: "05.06.2026",
    type: "XLSX",
    size: "120 КБ",
  },
];
