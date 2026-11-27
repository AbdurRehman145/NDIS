# Archived pages

The site is a single page for now (Nov 2026). These were separate pages before that:
Services and the four provider pages, Pricing, Security, About, FAQ, Contact and the style guide.

Their best content now lives on the homepage. To bring a page back, move its folder from
`archive/pages/` into `src/app/`, then check it against the current components, since
some props have changed since it was archived.

This folder is excluded from type-checking in `tsconfig.json` and isn't built.
