import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { Locale } from '../types/cms';

interface ContactPageProps {
  locale: Locale;
  onSubmissionCreated: () => void;
}

export function ContactPage({ locale, onSubmissionCreated }: ContactPageProps) {
  const isFr = locale === 'fr';
  const [department, setDepartment] = useState<'export' | 'procurement' | 'hr' | 'general'>('export');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [ack, setAck] = useState<{ referenceCode: string; routedEmail: string } | null>(null);

  const routingTarget: Record<string, string> = {
    export: 'export@coic-sa.ci',
    procurement: 'achats@coic-sa.ci',
    hr: 'rh@coic-sa.ci',
    general: 'info@coic-sa.ci',
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          department,
          senderName: name,
          senderEmail: email,
          organization,
          subject,
          details: { message },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error');
      setAck(data.acknowledgment);
      onSubmissionCreated();
      setName('');
      setEmail('');
      setOrganization('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section className="bg-[#F5F7F6] border-b border-[#E2E7E4] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#BC6C25]">
            {isFr ? 'CONTACT & ROUTAGE INTELLIGENT' : 'CONTACT & SMART ROUTING'}
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#1D2D44]">
            {isFr
              ? 'Échanger avec les directions de la COIC SA'
              : 'Connect with COIC SA Departments'}
          </h1>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 border border-[#E2E7E4] bg-[#F5F7F6]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#BC6C25]">
                <MapPin className="w-4 h-4" />
                <span>{isFr ? 'SIÈGE INDUSTRIEL & AGRONOMIE' : 'INDUSTRIAL & AGRONOMY HQ'}</span>
              </div>
              <h2 className="mt-2 font-display text-lg font-bold text-[#1D2D44]">Korhogo — Zone Industrielle</h2>
              <p className="mt-1 text-sm text-[#1D2D44]/80">BP 421 Korhogo, Région du Poro, Côte d’Ivoire</p>
              <p className="mt-2 flex items-center gap-2 text-xs font-mono text-[#1B4332]">
                <Phone className="w-3.5 h-3.5" /> +225 27 36 86 00 00
              </p>
            </div>

            <div className="p-6 border border-[#E2E7E4] bg-[#F5F7F6]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#BC6C25]">
                <MapPin className="w-4 h-4" />
                <span>{isFr ? 'DIRECTION GÉNÉRALE & EXPORT' : 'EXECUTIVE OFFICE & EXPORT DESK'}</span>
              </div>
              <h2 className="mt-2 font-display text-lg font-bold text-[#1D2D44]">Abidjan — Plateau</h2>
              <p className="mt-1 text-sm text-[#1D2D44]/80">Avenue Franchet d’Esperey, 01 BP 3180 Abidjan 01</p>
              <p className="mt-2 flex items-center gap-2 text-xs font-mono text-[#1B4332]">
                <Phone className="w-3.5 h-3.5" /> +225 27 20 21 00 00
              </p>
            </div>

            <div className="p-6 border border-[#E2E7E4] space-y-2 text-sm">
              <p className="font-display font-bold text-[#1D2D44]">
                {isFr ? 'Adresses directes par service' : 'Direct Departmental Emails'}
              </p>
              <p className="flex items-center justify-between text-xs">
                <span>Commercial & Export</span>
                <span className="font-mono text-[#1B4332]">export@coic-sa.ci</span>
              </p>
              <p className="flex items-center justify-between text-xs">
                <span>Achats & Appels d’offres</span>
                <span className="font-mono text-[#1B4332]">achats@coic-sa.ci</span>
              </p>
              <p className="flex items-center justify-between text-xs">
                <span>Ressources Humaines</span>
                <span className="font-mono text-[#1B4332]">rh@coic-sa.ci</span>
              </p>
              <p className="flex items-center justify-between text-xs">
                <span>Direction & Presse</span>
                <span className="font-mono text-[#1B4332]">info@coic-sa.ci</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#E2E7E4] p-7">
            <h2 className="font-display text-xl font-bold text-[#1D2D44]">
              {isFr ? 'Formulaire à routage automatique' : 'Smart Department-Routed Inquiry'}
            </h2>
            <p className="mt-1 text-xs font-mono text-[#1B4332] flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" />
              <span>
                {isFr ? 'Destinataire actif :' : 'Active destination:'} {routingTarget[department]}
              </span>
            </p>

            {ack && (
              <div className="mt-5 p-4 bg-[#F5F7F6] border border-[#1B4332] text-sm">
                <div className="flex items-center gap-2 font-semibold text-[#1B4332]">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>{isFr ? 'Message transmis avec accusé de réception' : 'Message routed with confirmation'}</span>
                </div>
                <p className="mt-1 text-xs text-[#1D2D44]/80">
                  {isFr ? 'Référence :' : 'Reference:'} <strong className="font-mono">{ack.referenceCode}</strong> ·{' '}
                  <strong className="font-mono">{ack.routedEmail}</strong>
                </p>
              </div>
            )}
            {error && <p className="mt-4 text-sm font-semibold text-red-700">{error}</p>}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  {isFr ? 'Service destinataire *' : 'Target Department *'}
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value as typeof department)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E2E7E4] bg-white"
                >
                  <option value="export">{isFr ? 'Commercial & Export B2B (export@coic-sa.ci)' : 'Commercial & B2B Export (export@coic-sa.ci)'}</option>
                  <option value="procurement">{isFr ? 'Achats & Fournisseurs (achats@coic-sa.ci)' : 'Procurement & Suppliers (achats@coic-sa.ci)'}</option>
                  <option value="hr">{isFr ? 'Ressources Humaines (rh@coic-sa.ci)' : 'Human Resources (rh@coic-sa.ci)'}</option>
                  <option value="general">{isFr ? 'Direction Générale & Presse (info@coic-sa.ci)' : 'Executive & Press (info@coic-sa.ci)'}</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{isFr ? 'Nom complet *' : 'Full Name *'}</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E7E4]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E7E4]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{isFr ? 'Organisation / Média' : 'Organization'}</label>
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E7E4]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{isFr ? 'Objet *' : 'Subject *'}</label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E7E4]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">{isFr ? 'Message *' : 'Message *'}</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E2E7E4]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 text-sm font-display font-semibold text-white bg-[#1B4332] hover:bg-[#122E22] transition-colors cursor-pointer"
              >
                {loading ? '...' : isFr ? 'Envoyer le message' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
