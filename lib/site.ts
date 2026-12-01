import siteConfig from '../site.config.json' with { type: 'json' };

// Public values resolved by lib/config.mjs and substituted by Next.js at build time.
// No runtime configuration API is needed to render the website.
export const site = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || siteConfig.name,
  description: process.env.NEXT_PUBLIC_SITE_DESCRIPTION || siteConfig.description,
  domain: process.env.NEXT_PUBLIC_SITE_DOMAIN || siteConfig.domain,
  /** IANA time zone for opening hours and same-day cutoffs (site.config.json `timeZone`), or '' when not set. */
  timeZone: process.env.NEXT_PUBLIC_SITE_TIME_ZONE ?? siteConfig.timeZone ?? '',
  /** Absolute deployed URL including any base path, or '' when unknown at build time. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? '',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  /** Public Jamstacks website ID, or '' to use the static contact fallback. */
  jamstacksSite: process.env.JAMSTACKS_SITE ?? '',
  /** The one site bootstrap script, or '' when no site ID is configured. */
  jamstacksEmbedUrl: process.env.NEXT_PUBLIC_JAMSTACKS_EMBED_URL ?? '',
} as const;
