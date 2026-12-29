# Promopact Marketing website

Next.js (App Router) + TypeScript port of the original PHP site.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

Copy `.env.example` to `.env.local` and fill it in. The contact form needs the
reCAPTCHA keys and an SMTP mailbox allowed to send as info@promopact.in.

- `src/app/(site)` – main website pages
- `src/app/(cards)` – digital business cards; people are listed in `src/lib/people.ts`
- `src/app/(invoice)` – proforma invoice generator
- `src/app/api/contact` – contact form handler
- `src/styles/pages` – page-specific CSS, inlined by `PageStyle`
- `next.config.ts` – redirects from the old `.php` / `.html` addresses
