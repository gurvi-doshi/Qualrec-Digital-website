# Qualrec Digital website

Next.js 15 (App Router) + Tailwind CSS + Framer Motion. Contact and audit forms are emailed to your inbox through SMTP (Nodemailer).

## Folder structure

```
├── public/
│   └── logo/                     ← put the official logo SVGs here
├── src/
│   ├── app/                      ← every folder here is a page (URL)
│   │   ├── layout.js             ← fonts, header, footer, SEO defaults
│   │   ├── page.js               ← Home  (/)
│   │   ├── globals.css
│   │   ├── services/page.js      ← /services
│   │   ├── services/[slug]/      ← /services/strategy-consulting etc. (one template, 5 pages)
│   │   ├── about/                ← /about
│   │   ├── free-website-audit/   ← /free-website-audit (audit form)
│   │   ├── contact/              ← /contact (contact form)
│   │   ├── privacy-policy/ cookie-policy/ terms-of-use/
│   │   ├── api/contact/route.js  ← receives contact form → sends email
│   │   └── api/audit/route.js    ← receives audit form → sends email
│   ├── components/
│   │   ├── layout/               ← Header, Footer, Logo
│   │   ├── sections/             ← Hero, ServicesGrid, Process, CTAs…
│   │   ├── forms/                ← ContactForm, AuditForm, fields
│   │   └── ui/                   ← Button, Reveal (scroll animation), icons
│   ├── data/                     ← ALL website text lives here (edit copy here)
│   ├── hooks/useFormSubmit.js
│   └── lib/                      ← validation, mailer, rate limit, form definitions
├── .env.example                  ← template for your email settings
└── tailwind.config.js            ← brand colours and fonts
```

## Run it on your computer

1. Install **Node.js LTS** from https://nodejs.org (accept the defaults), then close and reopen VS Code.
2. Open a terminal in this folder (VS Code: *Terminal → New Terminal*) and check: `node -v`
3. Install packages: `npm install`
4. Create your email settings: `copy .env.example .env.local` and fill in `.env.local` (see below).
5. Start the site: `npm run dev`, then open http://localhost:3000
6. Production check: `npm run build` then `npm start`

## Email setup (.env.local)

**Google Workspace / Gmail:** turn on 2-Step Verification for the mailbox, create an *App Password*
(Google Account → Security → App passwords) and use it as `SMTP_PASS`. Host `smtp.gmail.com`, port `465`.

**Zoho Mail:** host `smtp.zoho.in` (or `smtp.zoho.com`), port `465`, your Zoho password or app password.

`MAIL_TO` is the inbox that receives submissions. Restart `npm run dev` after editing `.env.local`.

## Deploy to Vercel

1. Push this folder to a GitHub repository (`.env.local` is ignored, so your password is not uploaded).
2. On https://vercel.com, *Add New → Project* and import the repository.
3. In *Settings → Environment Variables*, add every variable from `.env.local`.
4. Deploy, then in *Settings → Domains* connect `qualrecdigital.com`.

## Before launch

- Demo content (homepage numbers, testimonials, team cards, `/work` page) is controlled by
  `showDemoContent` in `src/data/site.js`. Replace it with real, approved content or set it to `false`.
- Replace text shown in dashed [placeholder] boxes: `src/data/services.js` (FAQs), `src/data/content.js`
  (About story, team) and `src/data/legal.js` (company name, address, dates).
- Replace the stock photos in `public/images/` with your own or licensed photos (keep the same file names).
- Add real social media links in `src/data/site.js` (`socials`).
- Add a cookie banner and analytics before launch, then link "Cookie Settings" in the footer to it.
