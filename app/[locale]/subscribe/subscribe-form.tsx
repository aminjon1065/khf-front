"use client";

import * as React from "react";
import { Mail, MessageSquare, Send, CheckCircle2, BellRing } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { subscribeAction } from "@/lib/actions";

type Channel = "email" | "sms" | "telegram";

const CHANNELS: { value: Channel; label: string; icon: React.ReactNode; hint: string }[] = [
  { value: "email", label: "Email", icon: <Mail className="size-4" />, hint: "Почта" },
  { value: "sms", label: "SMS", icon: <MessageSquare className="size-4" />, hint: "Телефон" },
  { value: "telegram", label: "Telegram", icon: <Send className="size-4" />, hint: "@username" },
];

const REGIONS = ["Душанбе", "Хатлон", "Суғд", "ВМКБ", "НТҶ"] as const;

const CATEGORIES = [
  "Заминҷунбӣ",
  "Сел/обхезӣ",
  "Обу ҳаво",
  "Сӯхтор",
  "Мудофиаи гражданӣ",
] as const;

const inputClass =
  "h-11 w-full rounded-[11px] border border-line bg-surface px-3.5 text-[14px] text-ink outline-none transition placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/15";

const labelClass = "mb-1.5 block text-[13px] font-semibold text-ink";

export function SubscribeForm() {
  const [channel, setChannel] = React.useState<Channel>("email");
  const [region, setRegion] = React.useState<string>(REGIONS[0]);
  const [categories, setCategories] = React.useState<string[]>([CATEGORIES[0]]);
  const [contact, setContact] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState("");

  const activeChannel = CHANNELS.find((c) => c.value === channel)!;
  const contactPlaceholder =
    channel === "email"
      ? "name@example.tj"
      : channel === "sms"
        ? "+992 00 000 00 00"
        : "@username";

  function toggleCategory(value: string) {
    setCategories((prev) =>
      prev.includes(value) ? prev.filter((c) => c !== value) : [...prev, value],
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    try {
      const res = await subscribeAction({ channel, region, categories, contact });
      if (res.ok) setSubmitted(true);
      else setError(res.message ?? "Не удалось оформить подписку. Попробуйте ещё раз.");
    } catch {
      setError("Сервис временно недоступен. Попробуйте позже.");
    } finally {
      setPending(false);
    }
  }

  if (submitted) {
    return (
      <Card className="border-success/30 bg-success-50">
        <CardContent className="flex flex-col items-start gap-4 p-6 md:p-8">
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-success/12 text-success">
            <CheckCircle2 className="size-7" />
          </span>
          <div>
            <h3 className="font-display text-xl font-extrabold text-ink">Обуна қабул шуд</h3>
            <p className="mt-2 max-w-md text-[14px] leading-relaxed text-ink2">
              Вы подписаны на оповещения по региону{" "}
              <span className="font-semibold text-ink">{region}</span> через{" "}
              <span className="font-semibold text-ink">{activeChannel.label}</span>. Уведомления
              будут приходить на <span className="font-semibold text-ink">{contact || activeChannel.hint}</span>.
            </p>
          </div>
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center rounded-md border border-success/30 bg-white px-2.5 py-1 text-[12px] font-semibold text-success"
                >
                  {c}
                </span>
              ))}
            </div>
          )}
          <Button variant="outline" type="button" onClick={() => setSubmitted(false)}>
            Тағйир додани обуна
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <BellRing className="size-5 text-brand" />
          Сабти обуна
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Канал */}
          <div>
            <span className={labelClass}>Канали огоҳӣ</span>
            <div className="grid grid-cols-3 gap-2.5">
              {CHANNELS.map((c) => {
                const active = c.value === channel;
                return (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => setChannel(c.value)}
                    aria-pressed={active}
                    className={cn(
                      "flex flex-col items-center gap-1.5 rounded-[11px] border px-3 py-3 text-[13px] font-semibold transition",
                      active
                        ? "border-brand bg-brand-50 text-brand"
                        : "border-line bg-surface text-ink2 hover:border-brand/40 hover:text-ink",
                    )}
                  >
                    {c.icon}
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Регион */}
          <div>
            <label htmlFor="region" className={labelClass}>
              Минтақа
            </label>
            <select
              id="region"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className={cn(inputClass, "appearance-none")}
            >
              {REGIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          {/* Категории */}
          <div>
            <span className={labelClass}>Намудҳои огоҳӣ</span>
            <div className="grid gap-2 sm:grid-cols-2">
              {CATEGORIES.map((cat) => {
                const checked = categories.includes(cat);
                return (
                  <label
                    key={cat}
                    className={cn(
                      "flex cursor-pointer items-center gap-2.5 rounded-[11px] border px-3.5 py-2.5 text-[13px] font-medium transition",
                      checked
                        ? "border-brand bg-brand-50 text-ink"
                        : "border-line bg-surface text-ink2 hover:border-brand/40",
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCategory(cat)}
                      className="size-4 accent-brand"
                    />
                    {cat}
                  </label>
                );
              })}
            </div>
          </div>

          {/* Контакт */}
          <div>
            <label htmlFor="contact" className={labelClass}>
              {channel === "email" ? "Почтаи электронӣ" : channel === "sms" ? "Рақами телефон" : "Telegram"}
            </label>
            <input
              id="contact"
              type={channel === "email" ? "email" : channel === "sms" ? "tel" : "text"}
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder={contactPlaceholder}
              className={inputClass}
            />
          </div>

          {error && (
            <p className="rounded-[11px] border border-alert/30 bg-alert-50 px-3.5 py-2.5 text-[13px] text-alert">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" disabled={pending} className="w-full">
            <BellRing className="size-4" />
            {pending ? "Сабт шуда истодааст…" : "Обуна шудан"}
          </Button>

          <p className="text-[12px] leading-relaxed text-ink2">
            Подписываясь, вы соглашаетесь получать служебные оповещения КҲФ Тоҷикистон. Отписаться
            можно в любой момент.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
