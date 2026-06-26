"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { contactAction } from "@/lib/actions";

const inputClass =
  "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink2/60 outline-none focus:border-brand focus:ring-2 focus:ring-brand/15";

/** Форма обратной связи раздела «Тамос». Без реального запроса на сервер. */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    try {
      const res = await contactAction({ name, email, subject, message });
      if (res.ok) setSubmitted(true);
      else setError(res.message ?? "Не удалось отправить обращение. Попробуйте ещё раз.");
    } catch {
      setError("Сервис временно недоступен. Попробуйте позже.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {submitted && (
        <div className="flex items-start gap-2.5 rounded-xl border border-success/25 bg-success-50 px-4 py-3 text-[13px] leading-relaxed text-success">
          <CheckCircle2 className="mt-0.5 size-4 flex-none" />
          <span>
            Спасибо! Ваше обращение принято. Мы свяжемся с вами в рабочее время.
          </span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cf-name" className="text-[13px] font-semibold text-ink">
            Ном
          </label>
          <input
            id="cf-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Номи пурра"
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cf-email" className="text-[13px] font-semibold text-ink">
            Email
          </label>
          <input
            id="cf-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="cf-subject" className="text-[13px] font-semibold text-ink">
          Мавзӯъ
        </label>
        <input
          id="cf-subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Тема обращения"
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="cf-message" className="text-[13px] font-semibold text-ink">
          Паём
        </label>
        <textarea
          id="cf-message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Текст вашего обращения…"
          className={`${inputClass} resize-y`}
        />
      </div>

      {error && (
        <p className="rounded-xl border border-alert/30 bg-alert-50 px-3.5 py-2.5 text-[13px] text-alert">
          {error}
        </p>
      )}

      <div>
        <Button type="submit" variant="default" disabled={pending}>
          <Send className="size-4" />
          {pending ? "Фиристода истодааст…" : "Фиристодан"}
        </Button>
      </div>
    </form>
  );
}
