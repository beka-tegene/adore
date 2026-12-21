import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { localePath } from "@/i18n/config";
import { getI18n } from "@/i18n/dictionary";

const audiences = ["boutique", "hospitality", "wholesale"] as const;

export async function TradeInquiries() {
  const { locale, t } = await getI18n();

  return (
    <ul className="border-t border-wood/25">
      {audiences.map((inquiry) => (
        <li key={inquiry} className="border-b border-wood/25">
          <Link
            href={localePath(locale, `/contact?inquiry=${inquiry}#message`)}
            className="group grid gap-x-8 gap-y-1 py-6 md:grid-cols-[1fr_1.4fr_auto] md:items-center md:py-8"
          >
            <span className="font-heading text-3xl leading-tight decoration-1 underline-offset-8 group-hover:underline md:text-4xl">
              {t.trade[inquiry].title}
            </span>
            <span className="text-wood/85">{t.trade[inquiry].text}</span>
            <ArrowRightIcon
              aria-hidden="true"
              strokeWidth={1.2}
              className="hidden size-7 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:translate-x-1.5 md:block"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
