import { ArrowRight } from 'lucide-react';
import { CampaignMetrics, Locale, NewsArticle } from '../types/cms';
import { UI_COPY } from '../lib/i18n';
import { getRoutePath } from '../lib/routes';
import { MediaFrame } from './MediaFrame';

interface HomePageProps {
  locale: Locale;
  metrics: CampaignMetrics;
  news: NewsArticle[];
  onNavigate: (path: string) => void;
}

export function HomePage({ locale, metrics, news, onNavigate }: HomePageProps) {
  const t = UI_COPY[locale].home;
  const recentNews = news.slice(0, 3);

  const formattedProducers = new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : 'en-US').format(
    metrics.producersCount
  );
  const formattedTons = new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : 'en-US').format(
    metrics.seedCottonTons
  );

  const categoryLabels: Record<string, { fr: string; en: string }> = {
    institutional: { fr: 'Institutionnel', en: 'Corporate' },
    industrial: { fr: 'Industriel', en: 'Industrial' },
    rse: { fr: 'Impact RSE', en: 'ESG Impact' },
    press: { fr: 'Presse & Export', en: 'Press & Export' },
  };

  return (
    <div>
      {/* Hero Section: Balanced 2-Column Split + Full-Width KPI Strip below */}
      <section className="bg-white border-b border-[#E2E7E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wider text-[#BC6C25]">
                {t.kicker}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.15rem,4vw,3.4rem)] font-bold leading-[1.12] tracking-tight text-[#1D2D44]">
                {t.heroTitle}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#1D2D44]/80 leading-relaxed max-w-xl">
                {t.heroSubtitle}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate(getRoutePath('pro', locale))}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-display font-semibold text-white bg-[#BC6C25] hover:bg-[#9B551A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(getRoutePath('group', locale))}
                  className="inline-flex items-center px-5 py-3 text-sm font-display font-semibold text-[#1B4332] border border-[#1B4332] hover:bg-[#1B4332] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.heroSecondaryCta}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 min-h-[280px] lg:min-h-[420px]">
              <MediaFrame
                imageKey="hero"
                eager
                alt={t.heroFigureCaption}
                className="w-full h-full lg:h-full object-cover border border-[#E2E7E4]"
                caption={t.heroFigureCaption}
              />
            </div>
          </div>

          {/* 4-Column Key Indicators Strip */}
          <div className="mt-14 pt-10 border-t border-[#E2E7E4]" aria-label={t.kpiTitle}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 bg-[#F5F7F6] border border-[#E2E7E4]">
                <p className="text-xs font-semibold text-[#1D2D44]/65">{t.kpiLabels.producers}</p>
                <p className="mt-2 font-mono text-3xl font-medium text-[#1B4332] tabular-nums">
                  {formattedProducers}
                </p>
                <p className="mt-2 text-xs text-[#1D2D44]/75">{t.kpiLabels.producersSub}</p>
              </div>
              <div className="p-6 bg-[#F5F7F6] border border-[#E2E7E4]">
                <p className="text-xs font-semibold text-[#1D2D44]/65">{t.kpiLabels.plants}</p>
                <p className="mt-2 font-mono text-3xl font-medium text-[#1B4332] tabular-nums">
                  0{metrics.ginningPlants}
                </p>
                <p className="mt-2 text-xs text-[#1D2D44]/75">{t.kpiLabels.plantsSub}</p>
              </div>
              <div className="p-6 bg-[#F5F7F6] border border-[#E2E7E4]">
                <p className="text-xs font-semibold text-[#1D2D44]/65">{t.kpiLabels.uniwax}</p>
                <p className="mt-2 font-mono text-3xl font-medium text-[#BC6C25] tabular-nums">
                  {metrics.uniwaxOwnership}
                </p>
                <p className="mt-2 text-xs text-[#1D2D44]/75">{t.kpiLabels.uniwaxSub}</p>
              </div>
              <div className="p-6 bg-[#F5F7F6] border border-[#E2E7E4]">
                <p className="text-xs font-semibold text-[#1D2D44]/65">{t.kpiLabels.volume}</p>
                <p className="mt-2 font-mono text-3xl font-medium text-[#1B4332] tabular-nums">
                  {formattedTons}
                </p>
                <p className="mt-2 text-xs text-[#1D2D44]/75">{t.kpiLabels.volumeSub}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Stage Integrated Value Chain */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E2E7E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#BC6C25]">{t.chainKicker}</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#1D2D44]">
                {t.chainTitle}
              </h2>
              <p className="mt-3 text-base text-[#1D2D44]/75 leading-relaxed">{t.chainDesc}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(getRoutePath('valueChain', locale))}
              className="inline-flex items-center gap-2 text-sm font-display font-semibold text-[#1B4332] hover:text-[#BC6C25] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.chainCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E7E4]">
            {t.chainSteps.map((step) => (
              <div
                key={step.num}
                className="p-7 border-r border-b border-[#E2E7E4] flex flex-col justify-between bg-white hover:bg-[#F5F7F6]/60 transition-colors"
              >
                <div>
                  <span className="font-mono text-sm font-medium text-[#BC6C25] tabular-nums">
                    {step.num}.
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#1D2D44]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-[#1B4332]">{step.summary}</p>
                  <p className="mt-3 text-sm text-[#1D2D44]/75 leading-relaxed">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Uniwax Vertical Integration Spotlight (Forest Green Structural Band) */}
      <section className="py-16 lg:py-24 bg-[#1B4332] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 min-h-[280px] lg:min-h-[380px]">
              <MediaFrame
                imageKey="uniwax"
                alt={
                  locale === 'fr'
                    ? 'Impression textile Uniwax à partir de coton ivoirien COIC SA'
                    : 'Uniwax textile printing using COIC SA Ivorian cotton'
                }
                className="w-full h-full lg:h-full object-cover border border-white/20"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wider text-[#BC6C25] bg-white/10 self-start px-3 py-1">
                {t.uniwaxKicker}
              </p>
              <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-white">
                {t.uniwaxTitle}
              </h2>
              <p className="mt-4 text-base text-white/85 leading-relaxed">{t.uniwaxBody}</p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-b border-white/20 py-5">
                {t.uniwaxHighlights.map((item) => (
                  <div key={item.label}>
                    <p className="font-mono text-xl sm:text-2xl font-medium text-white tabular-nums">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-white/70">{item.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate(getRoutePath('textile', locale))}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-display font-semibold bg-[#BC6C25] hover:bg-[#9B551A] text-white transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>{t.uniwaxCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent News & Press Releases */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E2E7E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#BC6C25]">{t.newsKicker}</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#1D2D44]">
                {t.newsTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(getRoutePath('news', locale))}
              className="inline-flex items-center gap-2 text-sm font-display font-semibold text-[#1B4332] hover:text-[#BC6C25] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>{t.newsViewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentNews.map((article) => {
              const cat = categoryLabels[article.category]?.[locale] ?? article.category;
              const title = locale === 'fr' ? article.titleFr : article.titleEn;
              const summary = locale === 'fr' ? article.summaryFr : article.summaryEn;
              return (
                <article
                  key={article.id}
                  className="border border-[#E2E7E4] bg-white flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden border-b border-[#E2E7E4]">
                      <MediaFrame
                        imageKey={article.imageKey}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      {/* Unboxed clean metadata per Zero-Pill Discipline */}
                      <div className="flex items-center gap-2 text-xs text-[#1D2D44]/60 font-mono tabular-nums">
                        <span className="font-sans font-semibold text-[#BC6C25]">{cat}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={article.date}>{article.date}</time>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTimeMin} min</span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold text-[#1D2D44] leading-snug">
                        {title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#1D2D44]/75 leading-relaxed line-clamp-3">
                        {summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(getRoutePath('news', locale, article.slug))}
                      className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-[#1B4332] hover:text-[#BC6C25] transition-colors cursor-pointer"
                    >
                      <span>{locale === 'fr' ? 'Lire le communiqué' : 'Read release'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* B2B Export & Supplier Portal CTA Band */}
      <section className="py-14 bg-[#F5F7F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#1D2D44]">{t.b2bBannerTitle}</h2>
            <p className="mt-2 text-sm sm:text-base text-[#1D2D44]/75 leading-relaxed">
              {t.b2bBannerDesc}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate(getRoutePath('pro', locale))}
              className="px-6 py-3 text-sm font-display font-semibold text-white bg-[#1B4332] hover:bg-[#122E22] transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.b2bBannerPrimary}
            </button>
            <button
              type="button"
              onClick={() => onNavigate(`${getRoutePath('pro', locale)}?tab=tenders`)}
              className="px-5 py-3 text-sm font-display font-semibold text-[#1D2D44] bg-white border border-[#E2E7E4] hover:border-[#1B4332] transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.b2bBannerSecondary}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
