// Сидеры для раздела «Тамос» (контакты).

export type Hotline = {
  number: string;
  label: string;
  note: string;
  primary?: boolean;
};

export type Office = {
  region: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
};

export const HOTLINES: Hotline[] = [
  {
    number: "112",
    label: "Хадамоти ягонаи наҷот",
    note: "Круглосуточно, бесплатно со всех операторов",
    primary: true,
  },
  {
    number: "(992 37) 221-12-12",
    label: "Дежурно-диспетчерская служба",
    note: "Оперативный дежурный Комитета",
  },
  {
    number: "(992 37) 223-13-11",
    label: "Хатти боварӣ",
    note: "Телефон доверия, приём обращений граждан",
  },
  {
    number: "(992 37) 224-18-00",
    label: "Пресс-центр",
    note: "Для СМИ и запросов о деятельности Комитета",
  },
];

export const HEAD_OFFICE: Office = {
  region: "Дастгоҳи марказӣ",
  address: "734013, ш. Душанбе, кӯчаи Лоҳутӣ 26",
  phone: "(992 37) 223-13-11",
  email: "info@khf.tj",
  hours: "Душанбе–Ҷумъа, 8:00–17:00",
};

export const OFFICES: Office[] = [
  {
    region: "вилояти Хатлон",
    address: "ш. Бохтар, кӯчаи Истиқлол 14",
    phone: "(992 3222) 2-22-12",
    email: "khatlon@khf.tj",
    hours: "Душанбе–Ҷумъа, 8:00–17:00",
  },
  {
    region: "вилояти Суғд",
    address: "ш. Хуҷанд, кӯчаи Ленин 180",
    phone: "(992 3422) 6-33-12",
    email: "sugd@khf.tj",
    hours: "Душанбе–Ҷумъа, 8:00–17:00",
  },
  {
    region: "ВМКБ",
    address: "ш. Хоруғ, кӯчаи Ленин 1",
    phone: "(992 3522) 2-12-12",
    email: "gbao@khf.tj",
    hours: "Душанбе–Ҷумъа, 8:00–17:00",
  },
  {
    region: "ноҳияҳои тобеи ҷумҳурӣ",
    address: "ш. Ваҳдат, кӯчаи Марказӣ 5",
    phone: "(992 37) 224-15-15",
    email: "ntj@khf.tj",
    hours: "Душанбе–Ҷумъа, 8:00–17:00",
  },
];
