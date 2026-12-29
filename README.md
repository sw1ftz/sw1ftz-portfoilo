# sw1ft_z — Portfolio

A personal portfolio for sw1ft_z, founder and developer. It showcases projects, the teams behind ByteFronts and Aftershot Film, a technology stack, and ways to get in touch.

Built with Next.js (App Router), React, TypeScript, and Tailwind CSS. The site includes an interactive ASCII background, scroll reveals, and an accessible contact dialog. Icons come from Lucide and Simple Icons.

## Run locally

Requires Node.js 20.9 or newer and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create a production build. |
| `npm start` | Run the production build locally. |
| `npm run lint` | Check the code with ESLint. |
| `npm test` | Run the existing utility tests. |

## Customize

- `src/app/page.tsx` — portfolio text, projects, founder section, tech stack, and footer links.
- `src/components/ContactCard.tsx` — contact dialog, email address, and Instagram link.
- `src/components/AsciiField.tsx` — interactive ASCII background.
- `src/components/ScrollReveal.tsx` — scroll reveal behavior.
- `src/app/globals.css` — colors, layout, and animation styles.
- `src/app/layout.tsx` — site-wide metadata.

The portfolio runs locally without environment variables. For production, set `NEXT_PUBLIC_SITE_URL` to the public site URL (for example, `https://example.com`) so metadata, the sitemap, and robots.txt use the correct address. If unset, they default to `http://localhost:3000`.

## Deploy

Connect the repository to a Next.js hosting provider, set `NEXT_PUBLIC_SITE_URL`, and deploy using the `npm run build` command. The previous `/portfolio/sw1ft_z` URL redirects to the homepage.
