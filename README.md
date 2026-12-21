# Adore

Portfolio site for Adore, a premium incense (Etan) and perfume brand.
Next.js App Router, TypeScript, Tailwind CSS and shadcn/ui.

```bash
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Where things live

| What | Where |
| --- | --- |
| All product information | `src/data/products.ts` |
| WhatsApp, email, Instagram, navigation | `src/data/site.ts` |
| Translations (interface text) | `src/i18n/messages/*.ts` |
| Languages and URL helpers | `src/i18n/config.ts` |
| Language detection | `src/proxy.ts` |
| Images | `src/assets` |
| Colors and type scale | `src/app/globals.css` |
| Smoke animation | `src/components/hero-smoke.tsx` |

## Languages

English, Amharic, Tigrinya, Afaan Oromo, Somali and French, at `/en`, `/am`, `/ti`, `/om`,
`/so` and `/fr`. An address without a language redirects to the visitor's saved choice, then
their browser language, then English. Every language file is typed against `en.ts`, so a
missing translation fails the build.

## Before launch

- Have a native speaker review each translation, Tigrinya, Afaan Oromo and Somali first.
- Products are proposed concepts. Replace names, text, notes and `size` in `products.ts`.
- Images are computer-generated stand-ins, not photographs of real products. Replace the files
  in `src/assets`, then set `placeholder: false` on each image to remove its label. If the hero
  image changes, adjust `--burner-x` and `--burner-y` in `globals.css` so the smoke lines up.
- `src/i18n/messages/*.ts` (`story.made`) has a "sourced and made" section awaiting confirmed facts.
- Check the contact details in `site.ts`.
- The contact form has no server. It opens a prepared message in WhatsApp or the visitor's
  email app.
