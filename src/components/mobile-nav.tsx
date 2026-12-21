"use client";

import { MenuIcon, XIcon } from "lucide-react";
import { useState } from "react";

import { NavLink } from "@/components/nav-link";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { site, whatsappUrl } from "@/data/site";

export function MobileNav({
  links,
  labels,
}: {
  links: { href: string; label: string }[];
  labels: { open: string; close: string; navigation: string };
}) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            className="-mr-2.5 hover:bg-current/10 hover:text-current md:hidden"
          />
        }
      >
        <MenuIcon className="size-6" strokeWidth={1.4} />
        <span className="sr-only">{labels.open}</span>
      </SheetTrigger>
      <SheetContent
        showCloseButton={false}
        className="gap-0 border-none bg-wood text-ivory data-[side=right]:w-full data-[side=right]:sm:max-w-md"
      >
        <div className="flex h-20 items-center justify-between px-5">
          <SheetTitle className="text-4xl leading-none text-ivory">Adore</SheetTitle>
          <SheetClose
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                className="-mr-2.5 hover:bg-ivory/10 hover:text-ivory"
              />
            }
          >
            <XIcon className="size-6" strokeWidth={1.4} />
            <span className="sr-only">{labels.close}</span>
          </SheetClose>
        </div>
        <SheetDescription className="sr-only">{labels.navigation}</SheetDescription>
        <nav aria-label={labels.navigation} className="flex flex-1 flex-col justify-center px-5">
          <ul className="space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <NavLink
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 font-heading text-5xl leading-tight"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col px-5 pb-8 text-base text-sand">
          <a href={whatsappUrl()} className="py-2.5">
            WhatsApp {site.whatsapp.display}
          </a>
          <a href={`mailto:${site.email}`} className="py-2.5">
            {site.email}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
