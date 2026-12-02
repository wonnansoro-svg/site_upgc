import { useEffect } from 'react';

export interface PageMeta {
  title: string;
  description: string;
  /** Données structurées schema.org propres à la page. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

/** Met à jour titre, description, Open Graph et JSON-LD de la page affichée. */
export function usePageMeta({ title, description, jsonLd }: PageMeta): void {
  const ld = jsonLd ? JSON.stringify(jsonLd) : '';
  useEffect(() => {
    document.title = title;
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);

    const id = 'page-jsonld';
    document.getElementById(id)?.remove();
    if (ld) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = id;
      script.textContent = ld;
      document.head.appendChild(script);
    }
  }, [title, description, ld]);
}
