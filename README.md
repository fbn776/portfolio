# Febin Nelson P

Personal portfolio and project archive. The site uses the Next.js App Router, Turbopack, TypeScript, and Bun.

## Run locally

```sh
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000).

```sh
bun run lint
bun run typecheck
bun run build
bun run start
```

The sitemap and robots file default to `https://fbn776.vercel.app`. Set `URL` at build time if deploying to another domain.

## Content and assets

- Biography, experience, projects, social links, and résumé references come from the existing portfolio. Edit the source content in `src/app/data` and `src/app/page.tsx`.
- The smoked-glass hero is original generated artwork, saved as `public/art/structure.webp`. The portrait and project imagery come from the existing portfolio.
- Interface icons are from [Solar by 480 Design](https://iconify.design/icon-sets/solar/), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Manrope and IBM Plex Mono are self-hosted via Fontsource.
- GSAP and ScrollTrigger load after the first render. Lenis runs on fine-pointer devices. Touch and reduced-motion visitors use native scrolling.
- The contact form uses the site's existing public EmailJS integration. Email and phone links are also available.

## License

See [LICENSE](LICENSE).
