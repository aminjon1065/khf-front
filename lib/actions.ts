"use server";

import { submitReport, submitContact, subscribeAlerts } from "@/lib/api/forms";
import type {
  ReportPayload,
  ContactPayload,
  SubscribePayload,
  SubmitResult,
} from "@/lib/api/types";

// Server Actions — клиентские формы вызывают их напрямую.
// Здесь же уместна серверная валидация payload перед отправкой в Laravel.

export async function reportAction(payload: ReportPayload): Promise<SubmitResult> {
  return submitReport(payload);
}

export async function contactAction(payload: ContactPayload): Promise<SubmitResult> {
  return submitContact(payload);
}

export async function subscribeAction(payload: SubscribePayload): Promise<SubmitResult> {
  return subscribeAlerts(payload);
}
