# TeraRobots India — Next.js website

The TeraRobots India site is built with Next.js App Router and managed with `pnpm`. Run locally with `pnpm install` then `pnpm dev`; create a production build with `pnpm build` and serve it with `pnpm start`.

## Meta domain verification

The Facebook/Meta domain verification tag is set in `app/layout.tsx` metadata and renders in the document head:

```html
<meta name="facebook-domain-verification" content="2elpj2e9mm1nv83d6ixbzzrau2j64o" />
```

The original verification file is also available at `/t8sfxu88fx73cxg516u23a0mj17bsc.html`. Keep both the tag and file at the domain root when deploying, and preserve the custom domain DNS configuration from `CNAME` if applicable.

## Project structure

- `app/`: Next.js App Router page, metadata, and global styles
- `public/assets/`: Existing stylesheets, scripts, and site images
- `public/t8sfxu88fx73cxg516u23a0mj17bsc.html`: Original Meta verification file
