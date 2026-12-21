"use client";

import { useSearchParams } from "next/navigation";
import type { FormEvent, ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { emailUrl, inquiryTypes, whatsappUrl, type InquiryType } from "@/data/site";
import type { Messages } from "@/i18n/messages/en";

interface ContactFormProps {
  labels: Messages["form"];
  scents: { slug: string; name: string }[];
}

/** Reads ?scent= and ?inquiry= so links elsewhere on the site can prefill the form. */
export function ContactForm(props: ContactFormProps) {
  const params = useSearchParams();
  const scent = props.scents.find(({ slug }) => slug === params.get("scent"))?.slug ?? "";
  const requested = inquiryTypes.find((type) => type === params.get("inquiry"));
  const inquiry = requested ?? (scent ? "scent" : "general");

  return <ContactFields {...props} key={`${scent}-${inquiry}`} scent={scent} inquiry={inquiry} />;
}

export function ContactFields({
  labels,
  scents,
  scent = "",
  inquiry = "general",
}: ContactFormProps & {
  scent?: string;
  inquiry?: InquiryType;
}) {
  // There is no server: the message opens in the visitor's own WhatsApp or email app.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { submitter } = event.nativeEvent as SubmitEvent;
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();

    const subject = labels.topics[value("inquiry") as InquiryType];
    const product = scents.find(({ slug }) => slug === value("scent"));
    const details = [
      `${labels.lines.topic}: ${subject}`,
      product && `${labels.lines.scent}: ${product.name}`,
      `${labels.lines.name}: ${value("name")}`,
      value("company") && `${labels.lines.company}: ${value("company")}`,
    ].filter(Boolean);
    const message = `${details.join("\n")}\n\n${value("message")}`;

    if (submitter?.getAttribute("value") === "email") {
      window.location.href = emailUrl(`Adore: ${subject}`, message);
    } else {
      window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
      <Field id="name" label={labels.name}>
        <Input id="name" name="name" autoComplete="name" required />
      </Field>
      <Field id="company" label={labels.company}>
        <Input id="company" name="company" autoComplete="organization" />
      </Field>
      <Field id="inquiry" label={labels.topic}>
        <NativeSelect id="inquiry" name="inquiry" defaultValue={inquiry}>
          {inquiryTypes.map((type) => (
            <NativeSelectOption key={type} value={type}>
              {labels.topics[type]}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </Field>
      <Field id="scent" label={labels.scent}>
        <NativeSelect id="scent" name="scent" defaultValue={scent}>
          <NativeSelectOption value="">{labels.noScent}</NativeSelectOption>
          {scents.map((product) => (
            <NativeSelectOption key={product.slug} value={product.slug}>
              {product.name}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </Field>
      <Field id="text" label={labels.message} className="sm:col-span-2">
        <Textarea id="text" name="message" required />
      </Field>
      <div className="sm:col-span-2">
        <div className="flex flex-wrap gap-3">
          <Button type="submit" value="whatsapp" className="max-sm:w-full">
            {labels.whatsapp}
          </Button>
          <Button type="submit" value="email" variant="outline" className="max-sm:w-full">
            {labels.email}
          </Button>
        </div>
        <p className="mt-4 text-[0.9375rem] text-resin">
          {labels.note}
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  className,
  children,
}: {
  id: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="mb-2.5 text-base font-normal">
        {label}
      </Label>
      {children}
    </div>
  );
}
