"use client";

import * as React from "react";
import { CheckCircle2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { reportAction } from "@/lib/actions";

const INCIDENT_TYPES = ["Сӯхтор", "Обхезӣ/сел", "Заминҷунбӣ", "Садама", "Дигар"];
const REGIONS = ["Душанбе", "Хатлон", "Суғд", "ВМКБ", "НТҶ"];

const fieldClass =
  "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[14px] text-ink outline-none transition placeholder:text-ink2/60 focus:border-brand focus:ring-2 focus:ring-brand/25";

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <span className="mb-1.5 block text-[13px] font-semibold text-ink">{children}</span>;
}

export function ReportForm() {
  const [type, setType] = React.useState("");
  const [region, setRegion] = React.useState("");
  const [location, setLocation] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [reference, setReference] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    try {
      const res = await reportAction({ type, region, location, description, phone });
      if (res.ok) {
        setReference(res.reference ?? "");
        setSubmitted(true);
      } else {
        setError(res.message ?? "Не удалось отправить заявку. Попробуйте ещё раз.");
      }
    } catch {
      setError("Сервис временно недоступен. Попробуйте позже или позвоните 112.");
    } finally {
      setPending(false);
    }
  }

  function handleReset() {
    setType("");
    setRegion("");
    setLocation("");
    setDescription("");
    setPhone("");
    setReference("");
    setError("");
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-success/30 bg-success-50 p-6 md:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 size-7 flex-none text-success" />
          <div>
            <h3 className="font-display text-xl font-extrabold text-ink">Заявка қабул шуд</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-ink2">
              Обращение зарегистрировано. Дежурный оператор рассмотрит его и при необходимости
              свяжется с вами по указанному номеру.
            </p>
            {reference && (
              <div className="mt-4 rounded-xl border border-success/25 bg-white px-4 py-3">
                <div className="text-[12px] font-semibold uppercase tracking-wide text-ink2">
                  Рақами муроҷиат
                </div>
                <div className="mt-1 font-mono text-lg font-bold text-success">{reference}</div>
              </div>
            )}
            <Button type="button" variant="outline" className="mt-5" onClick={handleReset}>
              Заявкаи нав
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-line bg-white p-6 shadow-card md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <FieldLabel>Намуди ҳодиса</FieldLabel>
          <select
            required
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={cn(fieldClass, !type && "text-ink2/60")}
          >
            <option value="" disabled>
              Интихоб кунед…
            </option>
            {INCIDENT_TYPES.map((t) => (
              <option key={t} value={t} className="text-ink">
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <FieldLabel>Минтақа</FieldLabel>
          <select
            required
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className={cn(fieldClass, !region && "text-ink2/60")}
          >
            <option value="" disabled>
              Интихоб кунед…
            </option>
            {REGIONS.map((r) => (
              <option key={r} value={r} className="text-ink">
                {r}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-5 block">
        <FieldLabel>Ҷойи ҳодиса</FieldLabel>
        <input
          type="text"
          required
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Шаҳр, ноҳия, кӯча ё нишонӣ"
          className={fieldClass}
        />
      </label>

      <label className="mt-5 block">
        <FieldLabel>Тавсифи ҳодиса</FieldLabel>
        <textarea
          required
          rows={5}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Опишите, что произошло: время, масштаб, есть ли пострадавшие."
          className={cn(fieldClass, "resize-y leading-relaxed")}
        />
      </label>

      <label className="mt-5 block">
        <FieldLabel>Телефони тамос</FieldLabel>
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+992 ___ __ __ __"
          className={fieldClass}
        />
      </label>

      <p className="mt-5 text-[12.5px] leading-relaxed text-ink2">
        Отправляя заявку, вы подтверждаете достоверность сведений. За заведомо ложное сообщение
        предусмотрена ответственность.
      </p>

      {error && (
        <p className="mt-4 rounded-xl border border-alert/30 bg-alert-50 px-3.5 py-2.5 text-[13px] text-alert">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" disabled={pending} className="mt-5 w-full sm:w-auto">
        <Send className="size-4" />
        {pending ? "Фиристода истодааст…" : "Фиристодани заявка"}
      </Button>
    </form>
  );
}
