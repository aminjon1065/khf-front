import { env } from "@/lib/env";
import { apiFetch } from "./client";
import type { ReportPayload, ContactPayload, SubscribePayload, SubmitResult } from "./types";

/** Детерминированный «номер обращения» для мока (без Date/Math.random — SSR-safe). */
function pseudoRef(prefix: string, seed: string): string {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) % 1_000_000;
  return `${prefix}-${String(h).padStart(6, "0")}`;
}

/** Заявка о ЧС. POST /reports */
export async function submitReport(payload: ReportPayload): Promise<SubmitResult> {
  if (env.useMocks) {
    return { ok: true, reference: pseudoRef("ЧС", payload.phone + payload.location) };
  }
  return apiFetch<SubmitResult>("/reports", { method: "POST", body: payload });
}

/** Обращение через форму контактов. POST /contact */
export async function submitContact(payload: ContactPayload): Promise<SubmitResult> {
  if (env.useMocks) return { ok: true };
  return apiFetch<SubmitResult>("/contact", { method: "POST", body: payload });
}

/** Подписка на оповещения. POST /subscriptions */
export async function subscribeAlerts(payload: SubscribePayload): Promise<SubmitResult> {
  if (env.useMocks) {
    return { ok: true, reference: pseudoRef("SUB", payload.contact) };
  }
  return apiFetch<SubmitResult>("/subscriptions", { method: "POST", body: payload });
}
