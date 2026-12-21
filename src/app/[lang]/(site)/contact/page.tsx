import type { Metadata } from "next";
import { Suspense } from "react";

import { ContactFields, ContactForm } from "@/components/contact-form";
import { TradeInquiries } from "@/components/trade-inquiries";
import { getProducts } from "@/data/products";
import { site, whatsappUrl } from "@/data/site";
import { alternates, getI18n } from "@/i18n/dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    title: t.nav.contact,
    description: t.contact.description,
    alternates: alternates("/contact"),
  };
}

export default async function ContactPage() {
  const { locale, t } = await getI18n();
  const channels = [
    { label: "WhatsApp", value: site.whatsapp.display, href: whatsappUrl() },
    { label: t.contact.email, value: site.email, href: `mailto:${site.email}` },
    { label: "Instagram", value: site.instagram.handle, href: site.instagram.url },
  ];
  const form = {
    labels: t.form,
    scents: getProducts(locale).map(({ slug, name }) => ({ slug, name })),
  };

  return (
    <>
      <div className="shell grid gap-16 pt-14 pb-24 md:pt-24 md:pb-36 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="text-display">{t.contact.title}</h1>
          <p className="mt-6 max-w-md text-lg text-resin">
            {t.contact.intro}
          </p>
          <dl className="mt-10 border-t border-border md:mt-14">
            {channels.map((channel) => (
              <div
                key={channel.label}
                className="group relative flex items-baseline justify-between gap-6 border-b border-border py-5"
              >
                <dt className="text-resin">{channel.label}</dt>
                <dd className="font-heading text-2xl leading-tight md:text-3xl">
                  <a
                    href={channel.href}
                    className="decoration-1 underline-offset-6 group-hover:underline after:absolute after:inset-0"
                  >
                    {channel.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <section
          id="message"
          aria-labelledby="message-title"
          className="scroll-mt-10 lg:col-span-6 lg:col-start-7"
        >
          <h2 id="message-title" className="text-title mb-8">
            {t.contact.formTitle}
          </h2>
          <Suspense fallback={<ContactFields {...form} />}>
            <ContactForm {...form} />
          </Suspense>
        </section>
      </div>
      <section className="bg-sand py-20 md:py-28">
        <div className="shell">
          <h2 className="text-title mb-10 md:mb-14">{t.contact.tradeTitle}</h2>
          <TradeInquiries />
        </div>
      </section>
    </>
  );
}
