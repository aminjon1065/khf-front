// Сидеры для раздела «Харита» (оперативная карта регионов).

export type RiskLevel = "low" | "medium" | "high";

export type Region = {
  id: string;
  name: string;
  center: string;
  risk: RiskLevel;
  activeIncidents: number;
  stations: number;
  note: string;
};

export const RISK_LABEL: Record<RiskLevel, string> = {
  low: "Хатари паст",
  medium: "Хатари миёна",
  high: "Хатари баланд",
};

/** tailwind-классы для уровня риска (текст/фон/точка). */
export const RISK_STYLE: Record<RiskLevel, { dot: string; chip: string }> = {
  low: { dot: "bg-success", chip: "bg-success/12 text-success" },
  medium: { dot: "bg-warn", chip: "bg-warn/15 text-warn" },
  high: { dot: "bg-alert", chip: "bg-alert/12 text-alert" },
};

export const REGIONS: Region[] = [
  {
    id: "dushanbe",
    name: "ш. Душанбе",
    center: "Душанбе",
    risk: "low",
    activeIncidents: 1,
    stations: 6,
    note: "Обстановка стабильная, подразделения в режиме повседневной готовности.",
  },
  {
    id: "khatlon",
    name: "вилояти Хатлон",
    center: "Бохтар",
    risk: "high",
    activeIncidents: 4,
    stations: 14,
    note: "Повышенный риск паводков и селей у горных рек, силы в готовности.",
  },
  {
    id: "sugd",
    name: "вилояти Суғд",
    center: "Хуҷанд",
    risk: "medium",
    activeIncidents: 2,
    stations: 12,
    note: "Местами возможны подъёмы воды в реках, ведётся мониторинг.",
  },
  {
    id: "gbao",
    name: "ВМКБ",
    center: "Хоруғ",
    risk: "medium",
    activeIncidents: 2,
    stations: 9,
    note: "Риск схода лавин и камнепадов на горных дорогах.",
  },
  {
    id: "ntj",
    name: "ноҳияҳои тобеи ҷумҳурӣ",
    center: "Ваҳдат",
    risk: "high",
    activeIncidents: 3,
    stations: 11,
    note: "Селевая опасность на трассе Душанбе–Хорог, движение под контролем.",
  },
];

export const MAP_STATS = { regions: 5, stations: 52, activeIncidents: 12, monitoring: "320+" };
