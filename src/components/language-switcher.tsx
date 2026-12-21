"use client";

import { ChevronDownIcon } from "lucide-react";
import { usePathname } from "next/navigation";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { localeCookie, localeNames, localePath, locales, type Locale } from "@/i18n/config";

function switchTo(locale: Locale, pathname: string) {
  document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
  // Same page in the new language. A full load also swaps <html lang> and the fonts.
  const page = pathname.replace(/^\/[^/]+/, "") || "/";
  window.location.assign(localePath(locale, page) + window.location.search);
}

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex h-11 cursor-pointer items-center gap-1.5 px-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/60">
        <span className="sr-only">{label}: </span>
        {localeNames[locale]}
        <ChevronDownIcon aria-hidden="true" className="size-4" strokeWidth={1.5} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={6} className="w-48 p-1.5">
        <DropdownMenuRadioGroup
          value={locale}
          onValueChange={(value: Locale) => switchTo(value, pathname)}
        >
          {locales.map((item) => (
            <DropdownMenuRadioItem
              key={item}
              value={item}
              lang={item}
              closeOnClick
              className="h-11 cursor-pointer pl-3 text-base"
            >
              {localeNames[item]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
