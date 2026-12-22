import type { Locale } from '@/i18n';
import type { ImageMetadata } from 'astro';

type TwitterCardType = 'summary' | 'summary_large_image' | 'app' | 'player';
type ExtendedLink = Partial<Omit<HTMLLinkElement, 'sizes'>> & {
  prefetch?: boolean;
  crossorigin?: string;
  sizes?: string;
};
type ExtendedMeta = Partial<HTMLMetaElement> & {
  property?: string;
};

export interface PageSeo {
  title?: string;
  pageType?:
    | 'WebPage'
    | 'AboutPage'
    | 'CollectionPage'
    | 'ContactPage'
    | 'ItemPage';
  titleTemplate?: string;
  titleDefault?: string;
  description?: string;
  canonical?: URL | string | null;
  nofollow?: boolean;
  noindex?: boolean;
  noarchive?: boolean;
  nocache?: boolean;
  robotsExtras?: string;
  charset?: string;
  languageAlternates?: { href: URL | string; hrefLang: string }[];
  openGraph?: {
    basic: {
      title: string;
      type: string;
      image: string;
      url?: URL | string;
    };
    optional?: {
      audio?: string;
      description?: string;
      determiner?: string;
      locale?: string;
      localeAlternate?: string[];
      siteName?: string;
      video?: string;
    };
    image?: {
      url?: URL | string;
      secureUrl?: URL | string;
      type?: string;
      width?: number;
      height?: number;
      alt?: string;
    };
    article?: {
      publishedTime?: string;
      modifiedTime?: string;
      expirationTime?: string;
      authors?: string[];
      section?: string;
      tags?: string[];
    };
  };
  twitter?: {
    card?: TwitterCardType;
    site?: string;
    creator?: string;
    title?: string;
    description?: string;
    image?: URL | string;
    imageAlt?: string;
  };
  extend?: {
    link?: ExtendedLink[];
    meta?: ExtendedMeta[];
  };
  removeTrailingSlashForRoot?: boolean;
  ogImage?: string | ImageMetadata;
  ogImageAlt?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  ogImageType?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: 'website' | 'article' | 'book' | 'profile';
  twitterCard?: 'summary' | 'summary_large_image';
}

/** astro-seo usa set:html per il titolo: i testi devono restare testo semplice. */
export function escapeTitle(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('$', '&#36;');
}

const openGraphLocales: Record<Locale, string> = {
  en: 'en_US',
  it: 'it_IT',
};

export function getOpenGraphLocale(locale: Locale): string {
  return openGraphLocales[locale];
}

function getNonEmptyText(value: string | undefined): string | undefined {
  const text = value?.trim();
  return text === '' ? undefined : text;
}

export function getSocialMetadata(
  props: PageSeo,
  canonical: URL,
  canonicalHref: string,
  siteName: string,
  locale: Locale,
  localeAlternates: Locale[],
): Pick<PageSeo, 'openGraph' | 'twitter'> {
  const image = props.ogImage;
  if (!image) return {};

  let imageUrl: URL;
  try {
    const src = typeof image === 'string' ? image.trim() : image.src;
    if (!src) return {};
    imageUrl = new URL(src, canonical.origin);
    if (imageUrl.protocol !== 'https:') throw new Error('protocollo non HTTPS');
  } catch {
    console.warn(
      `[SEO ${canonical.pathname}] Immagine social non valida: tag social omessi.`,
    );
    return {};
  }

  const title =
    getNonEmptyText(props.ogTitle) ?? getNonEmptyText(props.title) ?? siteName;
  const description =
    getNonEmptyText(props.ogDescription) ?? getNonEmptyText(props.description);
  const alt = props.ogImageAlt?.trim();
  const width = typeof image === 'string' ? props.ogImageWidth : image.width;
  const height = typeof image === 'string' ? props.ogImageHeight : image.height;
  const imageType =
    typeof image === 'string'
      ? props.ogImageType?.trim()
      : `image/${image.format === 'jpg' ? 'jpeg' : image.format === 'svg' ? 'svg+xml' : image.format}`;

  if (!alt) {
    console.warn(
      `[SEO ${canonical.pathname}] Manca ogImageAlt per l'immagine social.`,
    );
  }

  return {
    openGraph: {
      basic: {
        title,
        type: props.ogType ?? 'website',
        image: imageUrl.href,
        url: canonicalHref,
      },
      optional: {
        siteName,
        locale: getOpenGraphLocale(locale),
        ...(localeAlternates.length > 0
          ? {
              localeAlternate: localeAlternates.map(getOpenGraphLocale),
            }
          : {}),
        ...(description ? { description } : {}),
      },
      image: {
        ...(imageType ? { type: imageType } : {}),
        ...(alt ? { alt } : {}),
        ...(width && Number.isFinite(width) && width > 0 ? { width } : {}),
        ...(height && Number.isFinite(height) && height > 0 ? { height } : {}),
      },
    },
    twitter: {
      card: props.twitterCard ?? 'summary_large_image',
      title,
      image: imageUrl.href,
      ...(alt ? { imageAlt: alt } : {}),
      ...(description ? { description } : {}),
    },
  };
}
