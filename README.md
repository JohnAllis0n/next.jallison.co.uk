# jallison.co.uk

Source for [jallison.co.uk](https://jallison.co.uk), the personal portfolio of John Allison: software developer, MEng (Hons), MBCS.

It's a single-page site built with Next.js and exported as static HTML, so it can be hosted on any static file host.

## Tech stack

- [Next.js](https://nextjs.org/) 16 (App Router, static export) and React 19
- TypeScript
- [Tailwind CSS](https://tailwindcss.com/) v4 with [shadcn/ui](https://ui.shadcn.com/) components (Radix UI)
- [next-themes](https://github.com/pacocoursey/next-themes) for light and dark mode (dark by default)
- [react-hook-form](https://react-hook-form.com/) and [Zod](https://zod.dev/) for contact form validation
- [Web3Forms](https://web3forms.com/) to deliver contact form messages
- [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/) for the form CAPTCHA
- [Embla Carousel](https://www.embla-carousel.com/), [Lucide](https://lucide.dev/) icons and [Sonner](https://sonner.emilkowal.ski/) toasts

## Project structure

```
app/                 Root layout, page, global styles, manifest, robots.txt and sitemap
components/          Page sections: home, about, projects, contact, footer
components/ui/       shadcn/ui components
components/utilities ThemeProvider
data/                Site content: projects, skills and social links
lib/                 Shared helpers (the cn class-name utility)
public/images/       Project screenshots and other images
```

Most of the content lives in `data/`. To add a project, skill or social link, edit `Projects.ts`, `Skills.ts` or `SocialData.ts`. You don't need to touch any components.

## Getting started

### Prerequisites

- Node.js (a current LTS release)
- npm

### Install

```bash
npm install
```

### Environment variables

Create a `.env` file in the project root:

```env
NEXT_PUBLIC_FORM_API_KEY=your-web3forms-access-key
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your-turnstile-site-key
```

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_FORM_API_KEY` | Web3Forms access key the contact form uses |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key for the CAPTCHA |

These values are inlined into the client bundle at build time, so you need to set them before running `npm run build`.

### Development

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
```

Because `next.config.ts` sets `output: 'export'`, the build writes a fully static site to `out/`. To deploy, upload the contents of that folder to any static host.

## License

Released into the public domain under [The Unlicense](LICENSE).
