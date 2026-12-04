import { useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { CmsStore, Locale } from '../types/cms';

interface CmsBackOfficePageProps {
  locale: Locale;
  store: CmsStore;
  onRefresh: () => Promise<void>;
}

type CmsTab = 'metrics' | 'news' | 'tenders' | 'jobs' | 'inbox';

export function CmsBackOfficePage({ locale, store, onRefresh }: CmsBackOfficePageProps) {
  const isFr = locale === 'fr';
  const [tab, setTab] = useState<CmsTab>('metrics');
  const [feedback, setFeedback] = useState('');

  // Metrics state
  const [season, setSeason] = useState(store.metrics.season);
  const [producersCount, setProducersCount] = useState(String(store.metrics.producersCount));
  const [seedCottonTons, setSeedCottonTons] = useState(String(store.metrics.seedCottonTons));
  const [ginningOutturn, setGinningOutturn] = useState(store.metrics.ginningOutturn);
  const [ruralTracksKm, setRuralTracksKm] = useState(String(store.metrics.ruralTracksKm));
  const [uniwaxOwnership, setUniwaxOwnership] = useState(store.metrics.uniwaxOwnership);

  // News creation state
  const [newsTitleFr, setNewsTitleFr] = useState('');
  const [newsTitleEn, setNewsTitleEn] = useState('');
  const [newsSummaryFr, setNewsSummaryFr] = useState('');
  const [newsCategory, setNewsCategory] = useState<'institutional' | 'industrial' | 'rse' | 'press'>('press');

  // Tender creation state
  const [tenderRef, setTenderRef] = useState('');
  const [tenderTitleFr, setTenderTitleFr] = useState('');
  const [tenderTitleEn, setTenderTitleEn] = useState('');
  const [tenderDeadline, setTenderDeadline] = useState('2027-02-20');
  const [tenderLocation, setTenderLocation] = useState('Korhogo');

  // Job creation state
  const [jobTitleFr, setJobTitleFr] = useState('');
  const [jobTitleEn, setJobTitleEn] = useState('');
  const [jobDept, setJobDept] = useState('Direction Industrielle');
  const [jobLocation, setJobLocation] = useState('Korhogo');
  const [jobType, setJobType] = useState<'CDI' | 'CDD' | 'Stage'>('CDI');

  const notify = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 3500);
  };

  const handleSaveMetrics = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/cms/metrics', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        season,
        producersCount: Number(producersCount),
        ginningPlants: store.metrics.ginningPlants,
        seedCottonTons: Number(seedCottonTons),
        ginningOutturn,
        ruralTracksKm: Number(ruralTracksKm),
        uniwaxOwnership,
        yieldKgPerHa: store.metrics.yieldKgPerHa,
      }),
    });
    if (res.ok) {
      await onRefresh();
      notify(isFr ? 'Chiffres de campagne mis à jour.' : 'Campaign metrics updated.');
    }
  };

  const handleAddNews = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/cms/news', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        titleFr: newsTitleFr,
        titleEn: newsTitleEn || newsTitleFr,
        summaryFr: newsSummaryFr,
        category: newsCategory,
      }),
    });
    if (res.ok) {
      setNewsTitleFr('');
      setNewsTitleEn('');
      setNewsSummaryFr('');
      await onRefresh();
      notify(isFr ? 'Communiqué publié sur le site.' : 'Press release published.');
    }
  };

  const handleDeleteNews = async (id: string) => {
    const res = await fetch(`/api/cms/news/${id}`, { method: 'DELETE' });
    if (res.ok) {
      await onRefresh();
      notify(isFr ? 'Article supprimé.' : 'Article deleted.');
    }
  };

  const handleAddTender = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/cms/tenders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        reference: tenderRef,
        titleFr: tenderTitleFr,
        titleEn: tenderTitleEn || tenderTitleFr,
        deadline: tenderDeadline,
        location: tenderLocation,
      }),
    });
    if (res.ok) {
      setTenderRef('');
      setTenderTitleFr('');
      setTenderTitleEn('');
      await onRefresh();
      notify(isFr ? 'Appel d’offres publié.' : 'Tender published.');
    }
  };

  const handleToggleTender = async (id: string, current: 'open' | 'closed') => {
    const next = current === 'open' ? 'closed' : 'open';
    const res = await fetch(`/api/cms/tenders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: next }),
    });
    if (res.ok) await onRefresh();
  };

  const handleAddJob = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/cms/jobs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        titleFr: jobTitleFr,
        titleEn: jobTitleEn || jobTitleFr,
        department: jobDept,
        location: jobLocation,
        contractType: jobType,
      }),
    });
    if (res.ok) {
      setJobTitleFr('');
      setJobTitleEn('');
      await onRefresh();
      notify(isFr ? 'Offre d’emploi publiée.' : 'Job offer published.');
    }
  };

  const handleToggleJob = async (id: string, current: 'open' | 'closed') => {
    const next = current === 'open' ? 'closed' : 'open';
    const res = await fetch(`/api/cms/jobs/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: next }),
    });
    if (res.ok) await onRefresh();
  };

  return (
    <div>
      <section className="bg-[#1D2D44] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#BC6C25]">
              {isFr ? 'BACK-OFFICE CMS COIC SA' : 'COIC SA CMS WORKSPACE'}
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold">
              {isFr
                ? 'Administration éditoriale, campagnes & portails métiers'
                : 'Editorial, Campaign Metrics & Portal Management'}
            </h1>
          </div>
          {feedback && (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1B4332] text-white text-xs font-semibold border border-white/20">
              <Check className="w-4 h-4" />
              <span>{feedback}</span>
            </div>
          )}
        </div>
      </section>

      <section className="py-10 bg-[#F5F7F6] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="inline-flex flex-wrap gap-1 p-1 bg-white border border-[#E2E7E4]">
            {(
              [
                ['metrics', isFr ? 'Chiffres Campagne' : 'Campaign Metrics'],
                ['news', isFr ? `Actualités (${store.news.length})` : `News (${store.news.length})`],
                ['tenders', isFr ? `Appels d’Offres (${store.tenders.length})` : `Tenders (${store.tenders.length})`],
                ['jobs', isFr ? `Recrutement (${store.jobs.length})` : `Jobs (${store.jobs.length})`],
                ['inbox', isFr ? `Messages Routés (${store.submissions.length})` : `Routed Inbox (${store.submissions.length})`],
              ] as [CmsTab, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`px-4 py-2 text-xs font-display font-semibold cursor-pointer ${
                  tab === key ? 'bg-[#1B4332] text-white' : 'text-[#1D2D44] hover:bg-[#F5F7F6]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === 'metrics' && (
            <form onSubmit={handleSaveMetrics} className="bg-white border border-[#E2E7E4] p-7 max-w-3xl space-y-5">
              <h2 className="font-display text-lg font-bold text-[#1D2D44]">
                {isFr ? 'Mettre à jour les chiffres de la campagne cotonnière' : 'Update Cotton Campaign Metrics'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">{isFr ? 'Campagne' : 'Season'}</label>
                  <input
                    type="text"
                    value={season}
                    onChange={(e) => setSeason(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono border border-[#E2E7E4]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{isFr ? 'Producteurs partenaires' : 'Partner Farmers'}</label>
                  <input
                    type="number"
                    value={producersCount}
                    onChange={(e) => setProducersCount(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono border border-[#E2E7E4]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{isFr ? 'Volume coton-graine (MT)' : 'Seed Cotton (MT)'}</label>
                  <input
                    type="number"
                    value={seedCottonTons}
                    onChange={(e) => setSeedCottonTons(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono border border-[#E2E7E4]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{isFr ? 'Taux d’égrenage' : 'Ginning Outturn'}</label>
                  <input
                    type="text"
                    value={ginningOutturn}
                    onChange={(e) => setGinningOutturn(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono border border-[#E2E7E4]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{isFr ? 'Pistes rurales (km)' : 'Rural Tracks (km)'}</label>
                  <input
                    type="number"
                    value={ruralTracksKm}
                    onChange={(e) => setRuralTracksKm(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono border border-[#E2E7E4]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{isFr ? 'Participation Uniwax' : 'Uniwax Stake'}</label>
                  <input
                    type="text"
                    value={uniwaxOwnership}
                    onChange={(e) => setUniwaxOwnership(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono border border-[#E2E7E4]"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-display font-semibold text-white bg-[#1B4332] hover:bg-[#122E22] cursor-pointer"
              >
                {isFr ? 'Enregistrer les chiffres' : 'Save Metrics'}
              </button>
            </form>
          )}

          {tab === 'news' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form onSubmit={handleAddNews} className="lg:col-span-5 bg-white border border-[#E2E7E4] p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#1D2D44] flex items-center gap-2">
                  <Plus className="w-4 h-4 text-[#BC6C25]" />
                  <span>{isFr ? 'Publier un communiqué' : 'Publish Press Release'}</span>
                </h2>
                <input
                  type="text"
                  required
                  placeholder={isFr ? 'Titre (Français) *' : 'Title (French) *'}
                  value={newsTitleFr}
                  onChange={(e) => setNewsTitleFr(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E2E7E4]"
                />
                <input
                  type="text"
                  placeholder={isFr ? 'Titre (Anglais)' : 'Title (English)'}
                  value={newsTitleEn}
                  onChange={(e) => setNewsTitleEn(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E2E7E4]"
                />
                <select
                  value={newsCategory}
                  onChange={(e) => setNewsCategory(e.target.value as typeof newsCategory)}
                  className="w-full px-3 py-2 text-sm border border-[#E2E7E4] bg-white"
                >
                  <option value="institutional">Institutionnel</option>
                  <option value="industrial">Industriel</option>
                  <option value="rse">RSE</option>
                  <option value="press">Presse & Export</option>
                </select>
                <textarea
                  rows={3}
                  required
                  placeholder={isFr ? 'Résumé du communiqué *' : 'Release summary *'}
                  value={newsSummaryFr}
                  onChange={(e) => setNewsSummaryFr(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E2E7E4]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-display font-semibold text-white bg-[#BC6C25] hover:bg-[#9B551A] cursor-pointer"
                >
                  {isFr ? 'Publier' : 'Publish'}
                </button>
              </form>

              <div className="lg:col-span-7 bg-white border border-[#E2E7E4] divide-y divide-[#E2E7E4]">
                {store.news.map((item) => (
                  <div key={item.id} className="p-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono text-[#1D2D44]/60">{item.date} · {item.category}</p>
                      <p className="mt-1 font-display text-sm font-bold text-[#1D2D44]">
                        {isFr ? item.titleFr : item.titleEn}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteNews(item.id)}
                      aria-label="Delete"
                      className="p-2 text-[#1D2D44]/50 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'tenders' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form onSubmit={handleAddTender} className="lg:col-span-5 bg-white border border-[#E2E7E4] p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#1D2D44]">
                  {isFr ? 'Nouvel Appel d’Offres' : 'New Tender'}
                </h2>
                <input
                  type="text"
                  placeholder="Réf. (ex: AO-COIC-2026-018)"
                  value={tenderRef}
                  onChange={(e) => setTenderRef(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono border border-[#E2E7E4]"
                />
                <input
                  type="text"
                  required
                  placeholder={isFr ? 'Intitulé FR *' : 'Title FR *'}
                  value={tenderTitleFr}
                  onChange={(e) => setTenderTitleFr(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E2E7E4]"
                />
                <input
                  type="text"
                  placeholder={isFr ? 'Intitulé EN' : 'Title EN'}
                  value={tenderTitleEn}
                  onChange={(e) => setTenderTitleEn(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E2E7E4]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="date"
                    value={tenderDeadline}
                    onChange={(e) => setTenderDeadline(e.target.value)}
                    className="px-3 py-2 text-sm border border-[#E2E7E4]"
                  />
                  <input
                    type="text"
                    value={tenderLocation}
                    onChange={(e) => setTenderLocation(e.target.value)}
                    className="px-3 py-2 text-sm border border-[#E2E7E4]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-display font-semibold text-white bg-[#BC6C25] cursor-pointer"
                >
                  {isFr ? 'Publier l’appel d’offres' : 'Publish Tender'}
                </button>
              </form>

              <div className="lg:col-span-7 bg-white border border-[#E2E7E4] divide-y divide-[#E2E7E4]">
                {store.tenders.map((t) => (
                  <div key={t.id} className="p-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono text-[#BC6C25]">{t.reference} · {t.deadline}</p>
                      <p className="mt-1 font-display text-sm font-bold text-[#1D2D44]">
                        {isFr ? t.titleFr : t.titleEn}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleToggleTender(t.id, t.status)}
                      className={`px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                        t.status === 'open'
                          ? 'border-[#1B4332] text-[#1B4332]'
                          : 'border-[#E2E7E4] text-[#1D2D44]/60'
                      }`}
                    >
                      {t.status === 'open' ? (isFr ? 'Ouvert (Clôturer)' : 'Open (Close)') : isFr ? 'Clôturé (Rouvrir)' : 'Closed (Reopen)'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'jobs' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form onSubmit={handleAddJob} className="lg:col-span-5 bg-white border border-[#E2E7E4] p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#1D2D44]">
                  {isFr ? 'Publier une offre d’emploi' : 'Publish Job Offer'}
                </h2>
                <input
                  type="text"
                  required
                  placeholder={isFr ? 'Intitulé du poste FR *' : 'Job Title FR *'}
                  value={jobTitleFr}
                  onChange={(e) => setJobTitleFr(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E2E7E4]"
                />
                <input
                  type="text"
                  placeholder={isFr ? 'Intitulé du poste EN' : 'Job Title EN'}
                  value={jobTitleEn}
                  onChange={(e) => setJobTitleEn(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E2E7E4]"
                />
                <input
                  type="text"
                  value={jobDept}
                  onChange={(e) => setJobDept(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E2E7E4]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={jobLocation}
                    onChange={(e) => setJobLocation(e.target.value)}
                    className="px-3 py-2 text-sm border border-[#E2E7E4]"
                  />
                  <select
                    value={jobType}
                    onChange={(e) => setJobType(e.target.value as typeof jobType)}
                    className="px-3 py-2 text-sm border border-[#E2E7E4] bg-white"
                  >
                    <option value="CDI">CDI</option>
                    <option value="CDD">CDD</option>
                    <option value="Stage">Stage</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-display font-semibold text-white bg-[#1B4332] cursor-pointer"
                >
                  {isFr ? 'Publier l’offre' : 'Publish Job'}
                </button>
              </form>

              <div className="lg:col-span-7 bg-white border border-[#E2E7E4] divide-y divide-[#E2E7E4]">
                {store.jobs.map((j) => (
                  <div key={j.id} className="p-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono text-[#1D2D44]/60">
                        {j.reference} · {j.contractType} · {j.location}
                      </p>
                      <p className="mt-1 font-display text-sm font-bold text-[#1D2D44]">
                        {isFr ? j.titleFr : j.titleEn}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleToggleJob(j.id, j.status)}
                      className="px-3 py-1.5 text-xs font-semibold border border-[#E2E7E4] cursor-pointer"
                    >
                      {j.status === 'open' ? (isFr ? 'Actif (Clôturer)' : 'Open (Close)') : isFr ? 'Pourvu' : 'Closed'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'inbox' && (
            <div className="bg-white border border-[#E2E7E4] divide-y divide-[#E2E7E4]">
              {store.submissions.map((sub) => (
                <div key={sub.id} className="p-6 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#1D2D44]/65">
                    <span className="font-semibold text-[#BC6C25]">{sub.referenceCode}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#1B4332] font-semibold">{sub.routedEmail}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sub.createdAt.slice(0, 16).replace('T', ' ')}</span>
                  </div>
                  <p className="font-display text-base font-bold text-[#1D2D44]">{sub.subject}</p>
                  <p className="text-sm text-[#1D2D44]/80">
                    {sub.senderName} ({sub.organization}) — {sub.senderEmail}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
