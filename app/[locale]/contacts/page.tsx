import type { Metadata } from "next";
import { Phone, MapPin, Mail, Clock } from "lucide-react";

import { PageHero, SectionTitle } from "@/components/shared/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { Placeholder } from "@/components/shared/placeholder";
import { cn } from "@/lib/utils";
import { getContacts } from "@/lib/api/content";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { alternates } from "@/lib/i18n/routing";

import { ContactForm } from "./contact-form";

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale };
}): Promise<Metadata> {
  const dict = getDictionary(params.locale);
  return {
    title: dict.pages.contacts.metaTitle,
    description: dict.pages.contacts.metaDesc,
    alternates: alternates(params.locale, "contacts"),
  };
}

export default async function Page({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const dict = getDictionary(locale);
  const { hotlines, headOffice, offices } = await getContacts(locale);

  return (
    <>
      <PageHero
        locale={locale}
        homeLabel={dict.common.home}
        eyebrow={dict.pages.contacts.eyebrow}
        title={dict.pages.contacts.title}
        subtitle={dict.pages.contacts.subtitle}
        breadcrumb={[{ label: dict.nav.contacts }]}
      />

      <div className="container py-8">
        {/* 1) Экстренные линии */}
        <section className="pb-8">
          <SectionTitle title="Хатҳои фаврӣ" />
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {hotlines.map((line) => (
              <div
                key={line.number}
                className={cn(
                  "flex items-start gap-3 rounded-2xl border p-4 transition",
                  line.primary
                    ? "border-alert bg-alert text-white shadow-[0_8px_20px_rgba(215,38,61,0.25)]"
                    : "border-line bg-white hover:shadow-card"
                )}
              >
                <span
                  className={cn(
                    "grid size-[34px] flex-none place-items-center rounded-[10px]",
                    line.primary ? "bg-white/20" : "bg-brand-50"
                  )}
                >
                  <Phone
                    className={cn("size-4", line.primary ? "text-white" : "text-brand")}
                  />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-lg font-extrabold leading-tight">
                    {line.number}
                  </span>
                  <span
                    className={cn(
                      "mt-0.5 block text-[13px] font-semibold",
                      line.primary ? "text-white" : "text-ink"
                    )}
                  >
                    {line.label}
                  </span>
                  <span
                    className={cn(
                      "mt-1 block text-[11.5px] leading-snug",
                      line.primary ? "text-white/85" : "text-ink2"
                    )}
                  >
                    {line.note}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 2) Форма + центральный аппарат */}
        <section className="grid gap-6 lg:grid-cols-2">
          <Card className="border-line">
            <CardContent className="p-5">
              <SectionTitle title="Ба мо нависед" />
              <p className="mb-5 text-[13px] leading-relaxed text-ink2">
                Заполните форму, и мы рассмотрим ваше обращение в рабочее время.
              </p>
              <ContactForm />
            </CardContent>
          </Card>

          <div className="flex flex-col gap-4">
            <Card className="border-line">
              <CardContent className="p-5">
                <SectionTitle title={headOffice.region} />
                <ul className="flex flex-col gap-3.5 text-[14px] text-ink">
                  <li className="flex items-start gap-3">
                    <span className="grid size-9 flex-none place-items-center rounded-[10px] bg-brand-50">
                      <MapPin className="size-4 text-brand" />
                    </span>
                    <span className="pt-1.5">{headOffice.address}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="grid size-9 flex-none place-items-center rounded-[10px] bg-brand-50">
                      <Phone className="size-4 text-brand" />
                    </span>
                    <a
                      href={`tel:${headOffice.phone.replace(/[^0-9+]/g, "")}`}
                      className="pt-1.5 font-semibold transition-colors hover:text-brand"
                    >
                      {headOffice.phone}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="grid size-9 flex-none place-items-center rounded-[10px] bg-brand-50">
                      <Mail className="size-4 text-brand" />
                    </span>
                    <a
                      href={`mailto:${headOffice.email}`}
                      className="pt-1.5 font-semibold transition-colors hover:text-brand"
                    >
                      {headOffice.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="grid size-9 flex-none place-items-center rounded-[10px] bg-brand-50">
                      <Clock className="size-4 text-brand" />
                    </span>
                    <span className="pt-1.5 text-ink2">{headOffice.hours}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Placeholder
              label="[ харитаи ҷойгиршавӣ ]"
              className="h-[220px] rounded-2xl"
            />
          </div>
        </section>

        {/* 3) Региональные представительства */}
        <section className="pt-10">
          <SectionTitle title="Намояндагиҳои минтақавӣ" />
          <div className="grid gap-3.5 sm:grid-cols-2">
            {offices.map((office) => (
              <Card
                key={office.region}
                className="border-line transition hover:-translate-y-0.5 hover:shadow-card"
              >
                <CardContent className="p-5">
                  <h3 className="font-display text-[15px] font-extrabold text-ink">
                    {office.region}
                  </h3>
                  <ul className="mt-3.5 flex flex-col gap-2.5 text-[13px] text-ink2">
                    <li className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 size-4 flex-none text-brand" />
                      <span>{office.address}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Phone className="mt-0.5 size-4 flex-none text-brand" />
                      <a
                        href={`tel:${office.phone.replace(/[^0-9+]/g, "")}`}
                        className="font-semibold text-ink transition-colors hover:text-brand"
                      >
                        {office.phone}
                      </a>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Mail className="mt-0.5 size-4 flex-none text-brand" />
                      <a
                        href={`mailto:${office.email}`}
                        className="font-semibold text-ink transition-colors hover:text-brand"
                      >
                        {office.email}
                      </a>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Clock className="mt-0.5 size-4 flex-none text-brand" />
                      <span>{office.hours}</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
