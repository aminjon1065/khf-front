import { env } from "@/lib/env";
import { apiFetch } from "./client";
import type { Resource } from "./types";
import type { Locale } from "@/lib/i18n/config";

import {
  LEADERSHIP,
  DEPARTMENTS,
  REGIONAL_OFFICES,
  type Leader,
  type Department,
  type RegionalOffice,
} from "@/lib/content/structure";
import { DIRECTIONS, PROGRAMS, type Direction, type ProgramItem } from "@/lib/content/activity";
import { DOC_CATEGORIES, DOCUMENTS, type DocCategory, type DocItem } from "@/lib/content/documents";
import {
  FORUM_CATEGORIES,
  FORUM_TOPICS,
  FORUM_STATS,
  type ForumCategory,
  type ForumTopic,
} from "@/lib/content/forum";
import { REGIONS, MAP_STATS, type Region } from "@/lib/content/regions";
import { HOTLINES, HEAD_OFFICE, OFFICES, type Hotline, type Office } from "@/lib/content/contacts";
import { SERVICES, PRESIDENT, SITE_STATS, type Service } from "@/lib/data";

// ——— Структура (GET /structure) ———
export type StructureData = {
  leadership: Leader[];
  departments: Department[];
  offices: RegionalOffice[];
};
export async function getStructure(locale: Locale): Promise<StructureData> {
  if (env.useMocks) {
    return { leadership: LEADERSHIP, departments: DEPARTMENTS, offices: REGIONAL_OFFICES };
  }
  const res = await apiFetch<Resource<StructureData>>("/structure", { locale, tags: ["structure"] });
  return res.data;
}

// ——— Деятельность (GET /activities) ———
export type ActivitiesData = { directions: Direction[]; programs: ProgramItem[] };
export async function getActivities(locale: Locale): Promise<ActivitiesData> {
  if (env.useMocks) return { directions: DIRECTIONS, programs: PROGRAMS };
  const res = await apiFetch<Resource<ActivitiesData>>("/activities", {
    locale,
    tags: ["activities"],
  });
  return res.data;
}

// ——— Документы (GET /documents) ———
export type DocumentsData = { categories: DocCategory[]; items: DocItem[] };
export async function getDocuments(locale: Locale, category?: string): Promise<DocumentsData> {
  if (env.useMocks) return { categories: DOC_CATEGORIES, items: DOCUMENTS };
  const res = await apiFetch<Resource<DocumentsData>>("/documents", {
    locale,
    params: { category },
    tags: ["documents"],
  });
  return res.data;
}

// ——— Форум (GET /forum) ———
export type ForumData = {
  categories: ForumCategory[];
  topics: ForumTopic[];
  stats: typeof FORUM_STATS;
};
export async function getForum(locale: Locale): Promise<ForumData> {
  if (env.useMocks) return { categories: FORUM_CATEGORIES, topics: FORUM_TOPICS, stats: FORUM_STATS };
  const res = await apiFetch<Resource<ForumData>>("/forum", { locale, tags: ["forum"] });
  return res.data;
}

// ——— Карта/регионы (GET /regions) ———
export type MapData = { regions: Region[]; stats: typeof MAP_STATS };
export async function getMap(locale: Locale): Promise<MapData> {
  if (env.useMocks) return { regions: REGIONS, stats: MAP_STATS };
  const res = await apiFetch<Resource<MapData>>("/regions", { locale, tags: ["regions"] });
  return res.data;
}

// ——— Контакты (GET /contacts) ———
export type ContactsData = { hotlines: Hotline[]; headOffice: Office; offices: Office[] };
export async function getContacts(locale: Locale): Promise<ContactsData> {
  if (env.useMocks) return { hotlines: HOTLINES, headOffice: HEAD_OFFICE, offices: OFFICES };
  const res = await apiFetch<Resource<ContactsData>>("/contacts", { locale, tags: ["contacts"] });
  return res.data;
}

// ——— Главная: сервисы, цитата президента, статистика (GET /home) ———
export type HomeExtras = {
  services: Service[];
  president: typeof PRESIDENT;
  stats: typeof SITE_STATS;
};
export async function getHomeExtras(locale: Locale): Promise<HomeExtras> {
  if (env.useMocks) return { services: SERVICES, president: PRESIDENT, stats: SITE_STATS };
  const res = await apiFetch<Resource<HomeExtras>>("/home", { locale, tags: ["home"] });
  return res.data;
}
