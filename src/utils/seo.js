import { useEffect } from 'react';

const SITE_ORIGIN = 'https://rexonglobal.in';

function upsertMetaTag(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(id, payload) {
  let script = document.getElementById(id);
  if (!payload) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

export function buildAbsoluteUrl(pathname = '/') {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${SITE_ORIGIN}${normalized}`;
}

export function usePageSeo({
  enabled = true,
  title,
  description,
  canonicalPath = '/',
  ogType = 'website',
  structuredData = null,
}) {
  useEffect(() => {
    if (!enabled) return;

    if (title) {
      document.title = title;
      upsertMetaTag('property', 'og:title', title);
    }
    if (description) {
      upsertMetaTag('name', 'description', description);
      upsertMetaTag('property', 'og:description', description);
    }

    const canonicalUrl = buildAbsoluteUrl(canonicalPath);
    upsertCanonical(canonicalUrl);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:type', ogType);

    upsertJsonLd('rexon-structured-data', structuredData);
  }, [enabled, title, description, canonicalPath, ogType, structuredData]);
}
