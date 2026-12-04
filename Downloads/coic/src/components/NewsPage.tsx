import { useState } from 'react';
import { ArrowLeft, ArrowRight, Download } from 'lucide-react';
import { DocumentItem, Locale, NewsArticle, NewsCategory } from '../types/cms';
import { getRoutePath } from '../lib/routes';
import { MediaFrame } from './MediaFrame';

interface NewsPageProps {
  locale: Locale;
  news: NewsArticle[];
  documents: DocumentItem[];
  activeSlug?: string;
  onNavigate: (path: string) => void;
}

export function NewsPage({
  locale,
  news,
  documents,
  activeSlug,
  onNavigate,
}: NewsPageProps) {
  const isFr = locale === 'fr';
  const [catFilter, setCatFilter] = useState<'all' | NewsCategory>('all');

  const categoryLabels: Record<'all' | NewsCategory, { fr: string; en: string }> = {
    all: { fr: 'Toutes', en: 'All' },
    institutional: { fr: 'Institutionnel', en: 'Corporate' },
    industrial: { fr: 'Industriel', en: 'Industrial' },
    rse: { fr: 'RSE', en: 'ESG' },
    press: { fr: 'Presse & Export', en: 'Press & Export' },
  };

  if (activeSlug) {
    const article = news.find((n) => n.slug === activeSlug);
    if (article) {
      const title = isFr ? article.titleFr : article.titleEn;
      const body = isFr ? article.bodyFr : article.bodyEn;
      const cat = categoryLabels[article.category][locale];
      return (
        <article className="py-14 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => onNavigate(getRoutePath('news', locale))}
              className="inline-flex items-center gap-2 text-xs font-display font-semibold text-[#1B4332] hover:text-[#BC6C25] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isFr ? 'Retour aux actualités' : 'Back to newsroom'}</span>
            </button>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-[#1D2D44]/65 font-mono tabular-nums">
              <span className="font-sans font-semibold text-[#BC6C25]">{cat}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.date}>{article.date}</time>
              <span aria-hidden="true">·</span>
              <span>{article.author}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTimeMin} min</span>
            </div>

            <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-[#1D2D44] leading-tight">
              {title}
            </h1>

            <div className="mt-8 aspect-[16/9] border border-[#E2E7E4] overflow-hidden">
              <MediaFrame imageKey={article.imageKey} alt={title} className="w-full h-full object-cover" />
            </div>

            <div className="mt-8 space-y-5 text-base text-[#1D2D44]/85 leading-[1.8]">
              {body.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </article>
      );
    }
  }

  const filtered = news.filter((n) => (catFilter === 'all' ? true : n.category === catFilter));
  const lead = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div>
      <section className="bg-[#F5F7F6] border-b border-[#E2E7E4] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#BC6C25]">
            {isFr ? 'ACTUALITÉS, PRESSE & DOCUMENTATION' : 'NEWSROOM, PRESS & LIBRARY'}
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#1D2D44]">
            {isFr ? 'Communiqués officiels & ressources média' : 'Official Press Releases & Media Resources'}
          </h1>

          <div className="mt-7 inline-flex flex-wrap gap-1 p-1 bg-white border border-[#E2E7E4]">
            {(['all', 'institutional', 'industrial', 'rse', 'press'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                  catFilter === cat
                    ? 'bg-[#1B4332] text-white'
                    : 'text-[#1D2D44]/75 hover:bg-[#F5F7F6]'
                }`}
              >
                {categoryLabels[cat][locale]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Story + Articles */}
      <section className="py-14 bg-white border-b border-[#E2E7E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {lead && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border border-[#E2E7E4] bg-white items-stretch">
              <div className="lg:col-span-6 min-h-[260px]">
                <MediaFrame
                  imageKey={lead.imageKey}
                  alt={isFr ? lead.titleFr : lead.titleEn}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-7 lg:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs font-mono text-[#1D2D44]/60 tabular-nums">
                  <span className="font-sans font-semibold text-[#BC6C25]">
                    {categoryLabels[lead.category][locale]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={lead.date}>{lead.date}</time>
                </div>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#1D2D44]">
                  {isFr ? lead.titleFr : lead.titleEn}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#1D2D44]/75 leading-relaxed">
                  {isFr ? lead.summaryFr : lead.summaryEn}
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate(getRoutePath('news', locale, lead.slug))}
                    className="inline-flex items-center gap-2 text-sm font-display font-semibold text-[#1B4332] hover:text-[#BC6C25] cursor-pointer"
                  >
                    <span>{isFr ? 'Lire le communiqué complet' : 'Read full press release'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {rest.map((item) => {
              const title = isFr ? item.titleFr : item.titleEn;
              return (
                <article key={item.id} className="border border-[#E2E7E4] flex flex-col justify-between">
                  <div>
                    <div className="aspect-[4/3] border-b border-[#E2E7E4] overflow-hidden">
                      <MediaFrame imageKey={item.imageKey} alt={title} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#1D2D44]/60 tabular-nums">
                        <span className="font-sans font-semibold text-[#BC6C25]">
                          {categoryLabels[item.category][locale]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={item.date}>{item.date}</time>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold text-[#1D2D44] leading-snug">
                        {title}
                      </h3>
                      <p className="mt-2 text-sm text-[#1D2D44]/75 line-clamp-3">
                        {isFr ? item.summaryFr : item.summaryEn}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => onNavigate(getRoutePath('news', locale, item.slug))}
                      className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-[#1B4332] hover:text-[#BC6C25] cursor-pointer"
                    >
                      <span>{isFr ? 'Lire l’article' : 'Read article'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Media & Documentation Download Center */}
      <section className="py-14 bg-[#F5F7F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#1D2D44]">
            {isFr ? 'Espace Média & Documentation Officielle' : 'Media & Corporate Documentation Library'}
          </h2>
          <div className="mt-6 bg-white border border-[#E2E7E4] divide-y divide-[#E2E7E4]">
            {documents.map((doc) => (
              <div key={doc.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#1D2D44]/60 tabular-nums">
                    <span>{doc.fileSizeLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{doc.pages} pages</span>
                    <span aria-hidden="true">·</span>
                    <span>{doc.updatedAt}</span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-[#1D2D44]">
                    {isFr ? doc.titleFr : doc.titleEn}
                  </h3>
                  <p className="mt-1 text-sm text-[#1D2D44]/75">
                    {isFr ? doc.descriptionFr : doc.descriptionEn}
                  </p>
                </div>
                <a
                  href={`/api/documents/${doc.id}/download?lang=${locale}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-display font-semibold text-white bg-[#1B4332] hover:bg-[#122E22] transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>{isFr ? 'Télécharger PDF' : 'Download PDF'}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
