# React Router with i18next Example App

This repo is an example app using React Router with `remix-i18next`.

It showcases how to load translations from imported modules with support for English and Vietnamese, including localized paths.

## How to run

With pnpm:

```bash
pnpm install
pnpm dev
```

Or with npm:

```bash
npm install
npm run dev
```

Then open your browser and go to [http://localhost:3000](http://localhost:3000)

You can go to [/?lng=vi](http://localhost:3000/?lng=vi) to force Vietnamese or to [/?lng=en](http://localhost:3000/?lng=en) for English (default). The app stores the preferred locale in a cookie when switching languages.

## Project structure

```text
i18-remix-seo/
├── app/
│   ├── app.css
│   ├── components/
│   │   └── LanguageSwitcher.tsx
│   ├── entry.client.tsx
│   ├── entry.server.tsx
│   ├── hooks/
│   │   └── useLocalizedPath.ts
│   ├── locales/
│   │   ├── en/
│   │   │   ├── index.ts
│   │   │   └── translation.ts
│   │   ├── index.ts
│   │   └── vi/
│   │       ├── index.ts
│   │       └── translation.ts
│   ├── middleware/
│   │   └── i18next.ts
│   ├── root.tsx
│   ├── routes/
│   │   ├── about-us/
│   │   │   ├── gioi-thieu.tsx
│   │   │   ├── index.tsx
│   │   │   └── layout.tsx
│   │   ├── index.tsx
│   │   ├── locales.ts
│   │   └── not-found.tsx
│   └── routes.ts
├── public/
│   └── favicon.ico
├── react-router.config.ts
├── eslint.config.js
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── vite.config.ts
└── Dockerfile
```

## How it works

- Locale detection and cookie
    - **Middleware**: `app/root.tsx` enables `unstable_middleware` using `i18nextMiddleware` from `app/middleware/i18next.ts`.
    - **Detection**: `getLocale` reads from query/cookie/headers and sets a `lng` cookie (fallback `vi`).
- SSR provider
    - `app/entry.server.tsx` wraps the app with `I18nextProvider` using `getInstance(...)` tied to the request context.
- Translation loading endpoint
    - `app/routes.ts` registers `api/locales/:lng/:ns` handled by `app/routes/locales.ts`, serving JSON namespaces and adding cache headers in production.
- Language switching
    - `app/components/LanguageSwitcher.tsx` posts `lng` via a form, and the middleware persists it in a cookie.
- Localized paths
    - `app/hooks/useLocalizedPath.ts` translates paths using i18n keys (e.g. `"/about-us" -> "/gioi-thieu"` in Vietnamese), preserving the current query string by default.
- Routes
    - Defined in `app/routes.ts` using React Router file routes and a layout for About Us. Vietnamese path is exposed as `/gioi-thieu`.
- SEO
    - `app/routes/index.tsx` sets `meta` using localized strings from the loader and `useTranslation`.
