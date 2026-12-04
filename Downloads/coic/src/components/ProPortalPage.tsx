import { useEffect, useState } from 'react';
import { CheckCircle2, Download, FileUp } from 'lucide-react';
import { JobOffer, Locale, TenderItem } from '../types/cms';

interface ProPortalPageProps {
  locale: Locale;
  tenders: TenderItem[];
  jobs: JobOffer[];
  onSubmissionCreated: () => void;
}

type ProTab = 'export' | 'tenders' | 'recruitment';

interface AckReceipt {
  referenceCode: string;
  routedEmail: string;
  timestamp: string;
}

export function ProPortalPage({
  locale,
  tenders,
  jobs,
  onSubmissionCreated,
}: ProPortalPageProps) {
  const isFr = locale === 'fr';
  const [activeTab, setActiveTab] = useState<ProTab>('export');
  const [tenderStatusFilter, setTenderStatusFilter] = useState<'all' | 'open' | 'closed'>('all');

  // Export B2B form state
  const [expName, setExpName] = useState('');
  const [expEmail, setExpEmail] = useState('');
  const [expCompany, setExpCompany] = useState('');
  const [expProduct, setExpProduct] = useState('Fibre de coton — BEMA / KABA');
  const [expVolume, setExpVolume] = useState('500');
  const [expIncoterm, setExpIncoterm] = useState('FOB Abidjan');
  const [expNotes, setExpNotes] = useState('');
  const [expLoading, setExpLoading] = useState(false);
  const [expError, setExpError] = useState('');
  const [expAck, setExpAck] = useState<AckReceipt | null>(null);

  // Tender supplier inquiry state
  const [selectedTender, setSelectedTender] = useState<TenderItem | null>(null);
  const [supName, setSupName] = useState('');
  const [supEmail, setSupEmail] = useState('');
  const [supCompany, setSupCompany] = useState('');
  const [supMessage, setSupMessage] = useState('');
  const [supLoading, setSupLoading] = useState(false);
  const [supError, setSupError] = useState('');
  const [supAck, setSupAck] = useState<AckReceipt | null>(null);

  // Recruitment application state
  const [selectedJob, setSelectedJob] = useState<JobOffer | null>(null);
  const [candName, setCandName] = useState('');
  const [candEmail, setCandEmail] = useState('');
  const [candPhone, setCandPhone] = useState('');
  const [cvFileName, setCvFileName] = useState('');
  const [lmFileName, setLmFileName] = useState('');
  const [candNotes, setCandNotes] = useState('');
  const [candLoading, setCandLoading] = useState(false);
  const [candError, setCandError] = useState('');
  const [candAck, setCandAck] = useState<AckReceipt | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab');
    if (tabParam === 'tenders' || tabParam === 'export' || tabParam === 'recruitment') {
      setActiveTab(tabParam);
    }
  }, []);

  const filteredTenders = tenders.filter((t) =>
    tenderStatusFilter === 'all' ? true : t.status === tenderStatusFilter
  );

  async function submitForm(payload: Record<string, unknown>) {
    const res = await fetch('/api/submissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Submission failed');
    }
    onSubmissionCreated();
    return data.acknowledgment as AckReceipt;
  }

  const handleExportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setExpError('');
    setExpLoading(true);
    try {
      const ack = await submitForm({
        type: 'export',
        senderName: expName,
        senderEmail: expEmail,
        organization: expCompany,
        subject: `Demande cotation ${expProduct} (${expVolume} MT - ${expIncoterm})`,
        details: {
          product: expProduct,
          volumeMT: expVolume,
          incoterm: expIncoterm,
          notes: expNotes,
        },
      });
      setExpAck(ack);
      setExpName('');
      setExpEmail('');
      setExpCompany('');
      setExpNotes('');
    } catch (err) {
      setExpError(err instanceof Error ? err.message : 'Erreur');
    } finally {
      setExpLoading(false);
    }
  };

  const handleTenderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTender) return;
    setSupError('');
    setSupLoading(true);
    try {
      const ack = await submitForm({
        type: 'tender',
        senderName: supName,
        senderEmail: supEmail,
        organization: supCompany,
        subject: `Soumission / Renseignement ${selectedTender.reference}`,
        details: {
          tenderReference: selectedTender.reference,
          message: supMessage,
        },
      });
      setSupAck(ack);
      setSupName('');
      setSupEmail('');
      setSupCompany('');
      setSupMessage('');
    } catch (err) {
      setSupError(err instanceof Error ? err.message : 'Erreur');
    } finally {
      setSupLoading(false);
    }
  };

  const handleCandidateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) return;
    if (!cvFileName) {
      setCandError(isFr ? 'Veuillez joindre votre CV (PDF ou DOCX).' : 'Please attach your CV (PDF or DOCX).');
      return;
    }
    setCandError('');
    setCandLoading(true);
    try {
      const ack = await submitForm({
        type: 'recruitment',
        senderName: candName,
        senderEmail: candEmail,
        organization: candPhone,
        subject: `Candidature ${selectedJob.reference} — ${isFr ? selectedJob.titleFr : selectedJob.titleEn}`,
        details: {
          jobReference: selectedJob.reference,
          phone: candPhone,
          cvAttachment: cvFileName,
          coverLetterAttachment: lmFileName || 'Non jointe',
          motivation: candNotes,
        },
      });
      setCandAck(ack);
      setCandName('');
      setCandEmail('');
      setCandPhone('');
      setCvFileName('');
      setLmFileName('');
      setCandNotes('');
    } catch (err) {
      setCandError(err instanceof Error ? err.message : 'Erreur');
    } finally {
      setCandLoading(false);
    }
  };

  return (
    <div>
      <section className="bg-[#F5F7F6] border-b border-[#E2E7E4] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#BC6C25]">
            {isFr ? 'ESPACE PRO & CARRIÈRES' : 'PRO PORTAL & CAREERS'}
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#1D2D44] max-w-3xl">
            {isFr
              ? 'Export B2B, Appels d’Offres Fournisseurs & Recrutement'
              : 'B2B Cotton Export, Supplier Tenders & Careers'}
          </h1>

          {/* Segmented Functional Workspace Tabs */}
          <div className="mt-8 inline-flex flex-wrap gap-1 p-1 bg-white border border-[#E2E7E4]">
            <button
              type="button"
              onClick={() => setActiveTab('export')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-display font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'export'
                  ? 'bg-[#1B4332] text-white'
                  : 'text-[#1D2D44] hover:bg-[#F5F7F6]'
              }`}
            >
              {isFr ? 'Espace Export B2B' : 'B2B Export Desk'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tenders')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-display font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'tenders'
                  ? 'bg-[#1B4332] text-white'
                  : 'text-[#1D2D44] hover:bg-[#F5F7F6]'
              }`}
            >
              {isFr ? `Appels d’Offres (${tenders.filter((t) => t.status === 'open').length})` : `Open Tenders (${tenders.filter((t) => t.status === 'open').length})`}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('recruitment')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-display font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'recruitment'
                  ? 'bg-[#1B4332] text-white'
                  : 'text-[#1D2D44] hover:bg-[#F5F7F6]'
              }`}
            >
              {isFr ? `Recrutement (${jobs.filter((j) => j.status === 'open').length})` : `Careers (${jobs.filter((j) => j.status === 'open').length})`}
            </button>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* TAB 1: EXPORT B2B */}
          {activeTab === 'export' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5 space-y-6">
                <h2 className="font-display text-2xl font-bold text-[#1D2D44]">
                  {isFr ? 'Négoce international de fibre & graines' : 'International Lint & Cottonseed Trading'}
                </h2>
                <p className="text-sm sm:text-base text-[#1D2D44]/80 leading-relaxed">
                  {isFr
                    ? 'Notre direction commerciale traite directement avec les négociants internationaux et filatures sous Incoterms FOB Abidjan/San-Pédro ou CIF port de destination. Toutes les demandes sont routées vers export@coic-sa.ci.'
                    : 'Our export desk contracts directly with global cotton merchants and spinning mills on FOB Abidjan/San-Pédro or CIF terms. All inquiries route directly to export@coic-sa.ci.'}
                </p>

                <div className="p-6 bg-[#F5F7F6] border border-[#E2E7E4] space-y-3 text-sm">
                  <p className="font-display font-bold text-[#1B4332]">
                    {isFr ? 'Spécifications standards disponibles' : 'Available Standard Grades'}
                  </p>
                  <ul className="space-y-2 text-[#1D2D44]/85 font-mono text-xs">
                    <li>· BEMA (Strict Middling · 1-5/32" · Mic 3.8–4.3)</li>
                    <li>· KABA (Middling · 1-1/8" · Mic 3.8–4.4)</li>
                    <li>· LAMA (Strict Low Middling · 1-1/8")</li>
                    <li>· Graine de coton industrielle (Huile 18,5 %)</li>
                  </ul>
                  <div className="pt-3">
                    <a
                      href={`/api/documents/doc-fiche-fibre-hvi/download?lang=${locale}`}
                      className="inline-flex items-center gap-2 text-xs font-display font-semibold text-[#BC6C25] hover:underline"
                    >
                      <Download className="w-4 h-4" />
                      <span>{isFr ? 'Télécharger la Fiche Technique HVI (PDF)' : 'Download HVI Technical Datasheet (PDF)'}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 border border-[#E2E7E4] p-7 bg-white">
                <h3 className="font-display text-xl font-bold text-[#1D2D44]">
                  {isFr ? 'Demande de cotation Export B2B' : 'B2B Export Quotation Request'}
                </h3>

                {expAck && (
                  <div className="mt-5 p-5 bg-[#F5F7F6] border border-[#1B4332] text-sm">
                    <div className="flex items-center gap-2 font-semibold text-[#1B4332]">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>
                        {isFr ? 'Accusé de réception automatique' : 'Automated Receipt Confirmation'}
                      </span>
                    </div>
                    <p className="mt-2 text-[#1D2D44]/85">
                      {isFr ? 'Référence dossier :' : 'Reference:'}{' '}
                      <strong className="font-mono">{expAck.referenceCode}</strong> ·{' '}
                      {isFr ? 'Routé vers' : 'Routed to'} <strong className="font-mono">{expAck.routedEmail}</strong>
                    </p>
                  </div>
                )}

                {expError && (
                  <p className="mt-4 text-sm font-semibold text-red-700">{expError}</p>
                )}

                <form onSubmit={handleExportSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#1D2D44] mb-1.5">
                        {isFr ? 'Nom & Prénom *' : 'Full Name *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={expName}
                        onChange={(e) => setExpName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#E2E7E4] focus:border-[#1B4332] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1D2D44] mb-1.5">
                        {isFr ? 'Email professionnel *' : 'Corporate Email *'}
                      </label>
                      <input
                        type="email"
                        required
                        value={expEmail}
                        onChange={(e) => setExpEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#E2E7E4] focus:border-[#1B4332] outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#1D2D44] mb-1.5">
                        {isFr ? 'Société / Maison de négoce *' : 'Company / Trading House *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={expCompany}
                        onChange={(e) => setExpCompany(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#E2E7E4] focus:border-[#1B4332] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1D2D44] mb-1.5">
                        {isFr ? 'Produit & Grade' : 'Product & Grade'}
                      </label>
                      <select
                        value={expProduct}
                        onChange={(e) => setExpProduct(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#E2E7E4] bg-white focus:border-[#1B4332] outline-none"
                      >
                        <option value="Fibre de coton — BEMA / KABA">Fibre — BEMA / KABA (1-1/8" - 1-5/32")</option>
                        <option value="Fibre de coton — LAMA">Fibre — LAMA (Strict Low Middling)</option>
                        <option value="Graines de coton industrielles">Graines de coton (Cottonseed)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#1D2D44] mb-1.5">
                        {isFr ? 'Volume estimé (Tonnes métriques)' : 'Estimated Volume (Metric Tons)'}
                      </label>
                      <input
                        type="number"
                        min={20}
                        value={expVolume}
                        onChange={(e) => setExpVolume(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm font-mono border border-[#E2E7E4] focus:border-[#1B4332] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1D2D44] mb-1.5">
                        Incoterm
                      </label>
                      <select
                        value={expIncoterm}
                        onChange={(e) => setExpIncoterm(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#E2E7E4] bg-white focus:border-[#1B4332] outline-none"
                      >
                        <option value="FOB Abidjan">FOB Abidjan</option>
                        <option value="FOB San-Pédro">FOB San-Pédro</option>
                        <option value="CIF Port Destination">CIF Port Destination</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1D2D44] mb-1.5">
                      {isFr ? 'Fenêtre d’embarquement & spécifications HVI souhaitées' : 'Shipment window & HVI requirements'}
                    </label>
                    <textarea
                      rows={3}
                      value={expNotes}
                      onChange={(e) => setExpNotes(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#E2E7E4] focus:border-[#1B4332] outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={expLoading}
                    className="px-6 py-3 text-sm font-display font-semibold text-white bg-[#BC6C25] hover:bg-[#9B551A] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {expLoading
                      ? isFr ? 'Envoi en cours...' : 'Sending...'
                      : isFr ? 'Transmettre la demande à export@coic-sa.ci' : 'Send Request to export@coic-sa.ci'}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 2: TENDERS (APPELS D'OFFRES) */}
          {activeTab === 'tenders' && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#1D2D44]">
                    {isFr ? 'Portail des Appels d’Offres Fournisseurs' : 'Supplier Tenders & Procurement Portal'}
                  </h2>
                  <p className="mt-1 text-sm text-[#1D2D44]/75">
                    {isFr
                      ? 'Téléchargez les dossiers techniques (PDF) et soumettez vos questions à achats@coic-sa.ci.'
                      : 'Download official tender dossiers (PDF) and submit clarifications to achats@coic-sa.ci.'}
                  </p>
                </div>

                <div className="inline-flex p-1 bg-[#F5F7F6] border border-[#E2E7E4] self-start">
                  {(['all', 'open', 'closed'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setTenderStatusFilter(status)}
                      className={`px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        tenderStatusFilter === status
                          ? 'bg-white text-[#1B4332] shadow-xs'
                          : 'text-[#1D2D44]/70 hover:text-[#1D2D44]'
                      }`}
                    >
                      {status === 'all'
                        ? isFr ? 'Tous' : 'All'
                        : status === 'open'
                        ? isFr ? 'Ouverts' : 'Open'
                        : isFr ? 'Clôturés' : 'Closed'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-[#E2E7E4] border border-[#E2E7E4]">
                {filteredTenders.map((tender) => (
                  <div key={tender.id} className="p-6 bg-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="space-y-2 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums text-[#1D2D44]/65">
                        <span className="font-semibold text-[#1B4332]">{tender.reference}</span>
                        <span aria-hidden="true">·</span>
                        <span className={tender.status === 'open' ? 'text-[#BC6C25] font-semibold' : ''}>
                          {tender.status === 'open'
                            ? isFr ? 'OUVERT' : 'OPEN'
                            : isFr ? 'CLÔTURÉ' : 'CLOSED'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {isFr ? 'Date limite :' : 'Deadline:'} {tender.deadline}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{tender.location}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#1D2D44]">
                        {isFr ? tender.titleFr : tender.titleEn}
                      </h3>
                      <p className="text-sm text-[#1D2D44]/75 leading-relaxed">
                        {isFr ? tender.descriptionFr : tender.descriptionEn}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <a
                        href={`/api/tenders/${tender.id}/download?lang=${locale}`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-display font-semibold text-[#1B4332] border border-[#1B4332] hover:bg-[#1B4332] hover:text-white transition-colors whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{isFr ? 'Télécharger DAO (PDF)' : 'Download Tender PDF'}</span>
                      </a>
                      {tender.status === 'open' && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedTender(tender);
                            setSupAck(null);
                          }}
                          className="px-4 py-2.5 text-xs font-display font-semibold text-white bg-[#BC6C25] hover:bg-[#9B551A] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          {isFr ? 'Manifestation d’intérêt' : 'Submit Bid / Inquiry'}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {selectedTender && (
                <div className="p-7 border border-[#1B4332] bg-[#F5F7F6]">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono text-[#BC6C25]">{selectedTender.reference}</p>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#1D2D44]">
                        {isFr ? 'Déposer une manifestation d’intérêt fournisseur' : 'Submit Supplier Bid Inquiry'}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedTender(null)}
                      className="text-xs font-semibold text-[#1D2D44]/70 hover:text-[#1D2D44] cursor-pointer"
                    >
                      {isFr ? 'Fermer' : 'Close'}
                    </button>
                  </div>

                  {supAck && (
                    <div className="mt-4 p-4 bg-white border border-[#1B4332] text-sm">
                      <strong>{supAck.referenceCode}</strong> — {isFr ? 'Dossier routé vers' : 'Routed to'}{' '}
                      <span className="font-mono">{supAck.routedEmail}</span>
                    </div>
                  )}
                  {supError && <p className="mt-3 text-sm text-red-700 font-semibold">{supError}</p>}

                  <form onSubmit={handleTenderSubmit} className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      type="text"
                      required
                      placeholder={isFr ? 'Nom du responsable *' : 'Contact Name *'}
                      value={supName}
                      onChange={(e) => setSupName(e.target.value)}
                      className="px-3.5 py-2.5 text-sm bg-white border border-[#E2E7E4]"
                    />
                    <input
                      type="email"
                      required
                      placeholder={isFr ? 'Email entreprise *' : 'Company Email *'}
                      value={supEmail}
                      onChange={(e) => setSupEmail(e.target.value)}
                      className="px-3.5 py-2.5 text-sm bg-white border border-[#E2E7E4]"
                    />
                    <input
                      type="text"
                      required
                      placeholder={isFr ? 'Raison sociale / RCCM *' : 'Company Name *'}
                      value={supCompany}
                      onChange={(e) => setSupCompany(e.target.value)}
                      className="px-3.5 py-2.5 text-sm bg-white border border-[#E2E7E4]"
                    />
                    <textarea
                      rows={2}
                      required
                      placeholder={isFr ? 'Précisions techniques ou demande de visite de site...' : 'Technical clarifications or bid note...'}
                      value={supMessage}
                      onChange={(e) => setSupMessage(e.target.value)}
                      className="sm:col-span-3 px-3.5 py-2.5 text-sm bg-white border border-[#E2E7E4]"
                    />
                    <div className="sm:col-span-3">
                      <button
                        type="submit"
                        disabled={supLoading}
                        className="px-5 py-2.5 text-sm font-display font-semibold text-white bg-[#1B4332] hover:bg-[#122E22] cursor-pointer"
                      >
                        {supLoading ? '...' : isFr ? 'Envoyer à achats@coic-sa.ci' : 'Send to achats@coic-sa.ci'}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: RECRUITMENT */}
          {activeTab === 'recruitment' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-5">
                <h2 className="font-display text-2xl font-bold text-[#1D2D44]">
                  {isFr ? 'Postes ouverts & Talents industriels' : 'Open Positions & Industrial Careers'}
                </h2>

                <div className="divide-y divide-[#E2E7E4] border border-[#E2E7E4]">
                  {jobs.map((job) => {
                    const selected = selectedJob?.id === job.id;
                    return (
                      <div key={job.id} className={`p-6 ${selected ? 'bg-[#F5F7F6]' : 'bg-white'}`}>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#1D2D44]/65">
                          <span className="font-semibold text-[#BC6C25]">{job.reference}</span>
                          <span aria-hidden="true">·</span>
                          <span>{job.contractType}</span>
                          <span aria-hidden="true">·</span>
                          <span>{job.location}</span>
                          <span aria-hidden="true">·</span>
                          <span>{job.department}</span>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-bold text-[#1D2D44]">
                          {isFr ? job.titleFr : job.titleEn}
                        </h3>
                        <p className="mt-2 text-sm text-[#1D2D44]/80 leading-relaxed">
                          {isFr ? job.descriptionFr : job.descriptionEn}
                        </p>
                        <ul className="mt-3 space-y-1 text-xs text-[#1D2D44]/75 list-disc pl-4">
                          {(isFr ? job.requirementsFr : job.requirementsEn).map((req) => (
                            <li key={req}>{req}</li>
                          ))}
                        </ul>
                        <div className="mt-4">
                          <button
                            type="button"
                            disabled={job.status === 'closed'}
                            onClick={() => {
                              setSelectedJob(job);
                              setCandAck(null);
                            }}
                            className="px-4 py-2 text-xs font-display font-semibold text-white bg-[#1B4332] hover:bg-[#122E22] disabled:bg-neutral-400 transition-colors cursor-pointer"
                          >
                            {job.status === 'closed'
                              ? isFr ? 'Poste pourvu' : 'Closed'
                              : isFr ? 'Postuler à cette offre' : 'Apply for Position'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 border border-[#E2E7E4] p-7 bg-[#F5F7F6]">
                <h3 className="font-display text-xl font-bold text-[#1D2D44]">
                  {selectedJob
                    ? `${isFr ? 'Candidature :' : 'Application:'} ${selectedJob.reference}`
                    : isFr ? 'Sélectionnez une offre pour postuler' : 'Select a role to apply'}
                </h3>
                <p className="mt-1 text-xs text-[#1D2D44]/70">
                  {isFr
                    ? 'Transmission directe et confidentielle vers rh@coic-sa.ci.'
                    : 'Direct confidential routing to rh@coic-sa.ci.'}
                </p>

                {candAck && (
                  <div className="mt-4 p-4 bg-white border border-[#1B4332] text-sm">
                    <p className="font-semibold text-[#1B4332]">
                      {isFr ? 'Candidature enregistrée' : 'Application received'} ({candAck.referenceCode})
                    </p>
                    <p className="text-xs text-[#1D2D44]/75 mt-1">
                      {isFr ? 'Routée vers' : 'Routed to'} {candAck.routedEmail}
                    </p>
                  </div>
                )}

                {candError && <p className="mt-3 text-sm font-semibold text-red-700">{candError}</p>}

                <form onSubmit={handleCandidateSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      {isFr ? 'Nom & Prénom *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      disabled={!selectedJob}
                      value={candName}
                      onChange={(e) => setCandName(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#E2E7E4] disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      disabled={!selectedJob}
                      value={candEmail}
                      onChange={(e) => setCandEmail(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#E2E7E4] disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      {isFr ? 'Téléphone *' : 'Phone *'}
                    </label>
                    <input
                      type="tel"
                      required
                      disabled={!selectedJob}
                      value={candPhone}
                      onChange={(e) => setCandPhone(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#E2E7E4] disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      CV (PDF / DOCX) *
                    </label>
                    <label className="flex items-center gap-2 px-3 py-2.5 text-xs bg-white border border-dashed border-[#1B4332] cursor-pointer">
                      <FileUp className="w-4 h-4 text-[#1B4332]" />
                      <span className="truncate">
                        {cvFileName || (isFr ? 'Joindre votre CV...' : 'Attach your CV...')}
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        disabled={!selectedJob}
                        onChange={(e) => setCvFileName(e.target.files?.[0]?.name ?? '')}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      {isFr ? 'Lettre de motivation (PDF / DOCX)' : 'Cover Letter (PDF / DOCX)'}
                    </label>
                    <label className="flex items-center gap-2 px-3 py-2.5 text-xs bg-white border border-dashed border-[#E2E7E4] cursor-pointer">
                      <FileUp className="w-4 h-4 text-[#1D2D44]/60" />
                      <span className="truncate">
                        {lmFileName || (isFr ? 'Joindre votre lettre...' : 'Attach cover letter...')}
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        disabled={!selectedJob}
                        onChange={(e) => setLmFileName(e.target.files?.[0]?.name ?? '')}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      {isFr ? 'Message complémentaire' : 'Summary note'}
                    </label>
                    <textarea
                      rows={2}
                      disabled={!selectedJob}
                      value={candNotes}
                      onChange={(e) => setCandNotes(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#E2E7E4] disabled:opacity-60"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={!selectedJob || candLoading}
                    className="w-full px-5 py-3 text-sm font-display font-semibold text-white bg-[#BC6C25] hover:bg-[#9B551A] disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {candLoading
                      ? '...'
                      : isFr ? 'Soumettre ma candidature' : 'Submit Application'}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
