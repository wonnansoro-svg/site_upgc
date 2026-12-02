import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { UserProfile } from '../types/upgc';
import { UPGC_ASSETS } from '../data/upgcCatalog';

interface NavSubItem {
  label: string;
  sectionId?: string;
  portalAction?: 'overview' | 'scolarite' | 'genie' | 'grr' | 'bibliotheque';
  detail?: string;
}

interface NavGroup {
  id: string;
  label: string;
  items: NavSubItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'upgc',
    label: 'UPGC',
    items: [
      { label: 'Le Patriarche Gbon Coulibaly', sectionId: 'upgc', detail: 'Histoire & Emblème du Calao' },
      { label: 'Présentation', sectionId: 'upgc', detail: 'URES 1996 · Système LMD' },
      { label: 'Décret - UPGC', sectionId: 'upgc', detail: 'Décret du 10 octobre 2012' },
      { label: 'Règlement intérieur', sectionId: 'upgc', detail: 'Charte de vie universitaire' },
      { label: 'Contacts & Secrétariat', sectionId: 'contacts', detail: 'Dohkaha · BP 1328 Korhogo' },
    ],
  },
  {
    id: 'administration',
    label: 'Administration',
    items: [
      { label: 'Présidence', sectionId: 'administration', detail: 'Pr Aoua Sougo Coulibaly' },
      { label: 'Vice-présidence (P.V.U. & R.I.T.R.E.)', sectionId: 'administration', detail: 'Pédagogie & Recherche' },
      { label: 'Secrétariat Général', sectionId: 'administration', detail: 'SG & SG Adjoint' },
      { label: 'Directions Centrales', sectionId: 'administration', detail: 'RH, Finances, Scolarité, Planification' },
      { label: 'UFR – IGA', sectionId: 'formation', detail: '5 facultés & instituts' },
    ],
  },
  {
    id: 'formation',
    label: 'Formation',
    items: [
      { label: 'UFR des Sciences Biologiques', sectionId: 'formation', detail: '5 départements' },
      { label: 'UFR des Sciences Sociales', sectionId: 'formation', detail: '6 départements' },
      { label: 'UFR des Lettres et des Arts', sectionId: 'formation', detail: '3 départements' },
      { label: 'UFR de Médecine', sectionId: 'formation', detail: '5 départements cliniques' },
      { label: 'Institut de Gestion Agropastorale (IGA)', sectionId: 'formation', detail: '3 filières spécialisées' },
      { label: 'Centre de Formation Continue (CFC)', sectionId: 'formation', detail: 'Adultes, enseignants & travailleurs' },
    ],
  },
  {
    id: 'recherche',
    label: 'Recherche',
    items: [
      { label: 'Laboratoires', sectionId: 'recherche', detail: 'Unités mixtes & équipes' },
      { label: 'OREN — Nambekaha', sectionId: 'recherche', detail: 'Observatoire Environnement' },
      { label: 'CRAK — Karité', sectionId: 'recherche', detail: 'Centre Africain sur le Karité' },
      { label: 'Projets & Publications', sectionId: 'recherche', detail: 'Travaux & thèses LMD' },
      { label: 'Coopération & Partenaires', sectionId: 'cooperation', detail: 'MESRS, CAMES, AUF, American Space' },
    ],
  },
  {
    id: 'scolarite',
    label: 'Scolarité',
    items: [
      { label: 'Inscriptions et réinscriptions', portalAction: 'scolarite', detail: 'Dépôt de dossier en ligne' },
      { label: 'Mes diplômes & Notes (Génie)', portalAction: 'genie', detail: 'Relevés LMD sécurisés' },
      { label: 'Emplois du temps (GRR)', portalAction: 'grr', detail: 'Calendriers par UFR' },
      { label: 'Bibliothèque numérique', portalAction: 'bibliotheque', detail: 'Réservation & consultation' },
      { label: 'Actualité & Contacts', sectionId: 'contacts', detail: 'Calendrier & Secrétariat' },
    ],
  },
];

interface NavbarProps {
  mode: 'public' | 'portal';
  userProfile: UserProfile | null;
  onNavigateSection: (sectionId: string) => void;
  onOpenPortal: (tab?: 'overview' | 'scolarite' | 'genie' | 'grr' | 'bibliotheque') => void;
  onBackToShowcase: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  mode,
  userProfile,
  onNavigateSection,
  onOpenPortal,
  onBackToShowcase,
}) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('upgc');
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleItemClick = (item: NavSubItem) => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (item.portalAction) {
      onOpenPortal(item.portalAction);
    } else if (item.sectionId) {
      if (mode === 'portal') {
        onBackToShowcase();
        setTimeout(() => onNavigateSection(item.sectionId!), 60);
      } else {
        onNavigateSection(item.sectionId);
      }
    }
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E5E0D5]"
    >
      {/* Bandeau tricolore — drapeau de la Côte d'Ivoire */}
      <div className="flex h-1" aria-hidden="true">
        <span className="flex-1 bg-[#F77F00]" />
        <span className="flex-1 bg-white" />
        <span className="flex-1 bg-[#009E60]" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <button
          type="button"
          onClick={() => {
            setOpenMenu(null);
            setMobileOpen(false);
            if (mode === 'portal') {
              onBackToShowcase();
            } else {
              onNavigateSection('accueil');
            }
          }}
          className="flex items-center gap-2.5 text-lg font-serif font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#00703C] rounded"
        >
          <img
            src={UPGC_ASSETS.logo}
            alt=""
            className="w-10 h-10 object-contain shrink-0"
          />
          <span>
            UPGC <span className="text-[#D96A00]">Korhogo</span>
          </span>
        </button>

        {/* Zone 2: 5 concise single-line nav links with organized sub-menus */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Navigation principale">
          {NAV_GROUPS.map((group) => {
            const isOpen = openMenu === group.id;
            return (
              <div key={group.id} className="relative">
                <button
                  type="button"
                  onClick={() => setOpenMenu(isOpen ? null : group.id)}
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#00703C] rounded ${
                    isOpen ? 'text-[#00703C]' : 'text-[#44403C] hover:text-[#00703C]'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full mt-2 w-80 bg-white border border-[#E5E0D5] rounded-xl shadow-lg py-2 z-50">
                    {group.items.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleItemClick(item)}
                        className="w-full text-left px-4 py-2.5 hover:bg-[#FAF8F4] transition-colors flex flex-col gap-0.5"
                      >
                        <span className="text-sm font-medium text-[#1C1917]">{item.label}</span>
                        {item.detail && (
                          <span className="text-xs text-[#78716C]">{item.detail}</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          {mode === 'public' ? (
            <button
              type="button"
              onClick={() => onOpenPortal('overview')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-[#00703C] text-white text-sm font-medium rounded-lg hover:bg-[#009E60] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00703C]"
            >
              <span>{userProfile ? 'Mon Portail' : 'Portail Étudiant'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onBackToShowcase}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 border border-[#D6CEBE] bg-white text-[#1C1917] text-sm font-medium rounded-lg hover:bg-[#FAF8F4] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Site Vitrine</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-[#E5E0D5] bg-white text-[#1C1917]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#E5E0D5] max-h-[82vh] overflow-y-auto px-4 py-4 space-y-2">
          <div className="pb-3 border-b border-[#E5E0D5] flex items-center justify-between gap-3">
            {mode === 'public' ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPortal('overview');
                }}
                className="w-full min-h-[44px] px-4 py-2.5 bg-[#00703C] text-white text-sm font-medium rounded-lg flex items-center justify-center gap-2"
              >
                <span>{userProfile ? 'Accéder à Mon Portail' : 'Connexion Portail Étudiant'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBackToShowcase();
                }}
                className="w-full min-h-[44px] px-4 py-2.5 border border-[#D6CEBE] text-[#1C1917] text-sm font-medium rounded-lg"
              >
                Retour au site vitrine UPGC
              </button>
            )}
          </div>

          {NAV_GROUPS.map((group) => {
            const expanded = mobileExpanded === group.id;
            return (
              <div key={group.id} className="border-b border-[#F1EDE4] last:border-none pb-1">
                <button
                  type="button"
                  onClick={() => setMobileExpanded(expanded ? null : group.id)}
                  className="w-full min-h-[44px] flex items-center justify-between py-2 text-left text-sm font-semibold text-[#1C1917]"
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#78716C] transition-transform ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <div className="pl-3 pb-2 space-y-1">
                    {group.items.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleItemClick(item)}
                        className="w-full min-h-[44px] text-left px-3 py-2 rounded-lg text-sm text-[#44403C] hover:bg-[#FAF8F4] flex flex-col"
                      >
                        <span className="font-medium text-[#1C1917]">{item.label}</span>
                        {item.detail && (
                          <span className="text-xs text-[#78716C]">{item.detail}</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </header>
  );
};
