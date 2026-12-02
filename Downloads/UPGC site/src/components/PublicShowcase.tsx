import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  FileText,
  FlaskConical,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Users,
  Video,
  X,
} from 'lucide-react';
import {
  ACADEMIC_UNITS,
  COOPERATION_PARTNERS,
  DIGITAL_SERVICES,
  GOVERNANCE_DATA,
  KARITE_LAB_SPOTLIGHT,
  OFFICIAL_COMMUNIQUES,
  OFFICIAL_CONTACTS,
  OFFICIAL_STATS,
  OfficialCommunique,
  RESEARCH_CENTERS,
  UPGC_ASSETS,
  VideoStoryItem,
} from '../data/upgcCatalog';
import {
  CourseResource,
  LibraryBook,
  NewsEventItem,
  PortalTab,
} from '../types/upgc';
import {
  AnimatedStatCounter,
  CinematicScrollHero,
  ClipLineReveal,
  EditorialReveal,
  HorizontalVideothequeRail,
  ScrollProgressRule,
  SplitFlapAcademicBoard,
  TiltShowcaseCard,
} from './MotionPrimitives';
import { UfrIsometricStage } from './UfrIsometricStage';

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface PublicShowcaseProps {
  courseResources: CourseResource[];
  libraryBooks: LibraryBook[];
  newsEvents: NewsEventItem[];
  onOpenPortal: (tab?: PortalTab) => void;
}

export const PublicShowcase: React.FC<PublicShowcaseProps> = ({
  courseResources,
  libraryBooks,
  newsEvents,
  onOpenPortal,
}) => {
  const shouldReduce = useReducedMotion();
  const [selectedUnitId, setSelectedUnitId] = useState<string>(ACADEMIC_UNITS[0].id);
  const [selectedDept, setSelectedDept] = useState<string>(
    ACADEMIC_UNITS[0].departments[0] || ''
  );
  const [showOrientationModal, setShowOrientationModal] = useState(false);
  const [communiqueFilter, setCommuniqueFilter] = useState<
    'all' | 'scolarite' | 'these' | 'administration'
  >('all');
  const [activeCommunique, setActiveCommunique] = useState<OfficialCommunique | null>(null);
  const [activeThesisForm, setActiveThesisForm] = useState<'fiche' | 'projet' | null>(null);
  const [newsFilter, setNewsFilter] = useState<'all' | 'actualite' | 'evenement'>('all');
  const [libraryQuery, setLibraryQuery] = useState('');
  const [activeBookModal, setActiveBookModal] = useState<LibraryBook | null>(null);
  const [activeVideoModal, setActiveVideoModal] = useState<VideoStoryItem | null>(null);
  const [activeInfoModal, setActiveInfoModal] = useState<{
    title: string;
    subtitle: string;
    body: string[];
  } | null>(null);

  const selectUnit = (unitId: string) => {
    setSelectedUnitId(unitId);
    const nextUnit = ACADEMIC_UNITS.find((u) => u.id === unitId);
    if (nextUnit && nextUnit.departments.length > 0) {
      setSelectedDept(nextUnit.departments[0]);
    } else {
      setSelectedDept('');
    }
  };

  const selectedUnit =
    ACADEMIC_UNITS.find((u) => u.id === selectedUnitId) || ACADEMIC_UNITS[0];

  const activeDept = selectedUnit.departments.includes(selectedDept)
    ? selectedDept
    : selectedUnit.departments[0] || '';

  const unitResources = courseResources
    .filter((r) => r.ufr === selectedUnit.fullName || r.ufr === selectedUnit.shortName)
    .sort((a, b) => {
      const aMatch = a.department.toLowerCase().includes(activeDept.toLowerCase()) ? 0 : 1;
      const bMatch = b.department.toLowerCase().includes(activeDept.toLowerCase()) ? 0 : 1;
      return aMatch - bMatch;
    });

  const filteredCommuniques = OFFICIAL_COMMUNIQUES.filter((c) =>
    communiqueFilter === 'all' ? true : c.category === communiqueFilter
  );

  const filteredNews = newsEvents.filter((item) =>
    newsFilter === 'all' ? true : item.kind === newsFilter
  );

  const filteredBooks = libraryBooks.filter((b) => {
    const q = libraryQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.ufr.toLowerCase().includes(q)
    );
  });

  const handleServiceClick = (serviceId: string, portalTab: PortalTab | null) => {
    if (portalTab) {
      onOpenPortal(portalTab);
      return;
    }
    if (serviceId === 'actualite') {
      document.getElementById('communiques')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (serviceId === 'american-space') {
      setActiveInfoModal({
        title: 'American Space Korhogo — UPGC',
        subtitle: 'Coopération culturelle, numérique et linguistique',
        body: [
          'Situé au cœur de la Bibliothèque Universitaire de Korhogo, l’American Space UPGC offre gratuitement aux étudiants un accès aux bases documentaires anglophones, aux ateliers de préparation TOEFL/GRE et aux clubs de leadership.',
          'Horaires d’accueil : Lundi au Vendredi de 08h30 à 17h00 · Accès libre sur présentation de la carte étudiant UPGC.',
        ],
      });
    } else if (serviceId === 'espace-genre') {
      setActiveInfoModal({
        title: 'Espace Genre & Équité — UPGC',
        subtitle: 'Promotion du leadership féminin et mentorat scientifique',
        body: [
          'Rattaché à la Vice-présidence P.V.U., l’Espace Genre accompagne les étudiantes dans les filières scientifiques, techniques et agropastorales (STEM) et anime la cellule de veille et d’écoute du campus.',
          'Permanence d’écoute et bourses de mentorat : Campus de Dohkaha, Bâtiment Pédagogique Central.',
        ],
      });
    } else if (serviceId === 'alumni') {
      setActiveInfoModal({
        title: 'Réseau Alumni UPGC',
        subtitle: 'Anciens diplômés de l’URES (1996-2012) et de l’UPGC',
        body: [
          'Le réseau Alumni fédère les diplômés en sciences biologiques, droit, économie, lettres et arts, médecine et ingénierie agropastorale insérés dans l’administration publique, la recherche et le secteur privé.',
          'Déposez vos offres de stage et actualisez votre parcours depuis le Portail Étudiant & Diplômés.',
        ],
      });
    }
  };

  return (
    <main className="bg-[#FAF8F4]">
      <ScrollProgressRule />

      {/* 1. CINEMATIC SCROLL-CHOREOGRAPHED STICKY HERO */}
      <CinematicScrollHero onOpenPortal={onOpenPortal} />

      {/* 1B. CHIFFRES CLÉS OFFICIELS ANIMÉS (808 / 347 / 11 551) */}
      <section className="bg-[#FAF8F4] border-b border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {OFFICIAL_STATS.map((stat) => (
              <AnimatedStatCounter
                key={stat.id}
                target={stat.target}
                label={stat.label}
                detail={stat.detail}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. SERVICES NUMÉRIQUES UNIVERSITAIRES (3D PERSPECTIVE TILT CARDS) */}
      <section id="services" className="bg-white border-b border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <ClipLineReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#B35300] font-semibold">
                Environnement Numérique de Travail
              </p>
              <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917] mt-1">
                Services et ressources en ligne
              </h2>
            </div>
            <p className="text-sm text-[#57534E] max-w-md">
              Accès centralisé aux notes, emplois du temps, bibliothèque numérique, communiqués et
              messagerie institutionnelle.
            </p>
          </ClipLineReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DIGITAL_SERVICES.map((service) => (
              <TiltShowcaseCard
                key={service.id}
                onClick={() => handleServiceClick(service.id, service.portalTab)}
                className="group text-left bg-[#FAF8F4] hover:bg-white border border-[#E5E0D5] hover:border-[#00703C] rounded-xl p-5 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#78716C]">
                    <span>{service.subtitle}</span>
                    <span>{service.requiresAuth ? 'Accès membre' : 'Accès libre'}</span>
                  </div>
                  <h3 className="text-lg font-serif font-semibold text-[#1C1917] group-hover:text-[#00703C] mt-2">
                    {service.name}
                  </h3>
                  <p className="text-sm text-[#57534E] mt-1.5 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#00703C]">
                  <span>Ouvrir le service</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                </span>
              </TiltShowcaseCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SPLIT-FLAP & GLOBE TELEMETRY PANEL */}
      <SplitFlapAcademicBoard onSelectUnit={selectUnit} />

      {/* 4. COMPOSANTES, OFFRES DE FORMATION LMD, CFC & CRITÈRES D'ORIENTATION */}
      <section id="formation" className="bg-white border-b border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <ClipLineReveal className="max-w-2xl">
              <p className="text-xs uppercase tracking-widest text-[#B35300] font-semibold">
                Nos Offres de Formation
              </p>
              <h2 className="text-3xl font-serif font-semibold text-[#1C1917] mt-1 text-balance">
                UFR, Institut Agropastoral (IGA) et Formation Continue (CFC)
              </h2>
              <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
                Découvrez toutes nos offres de formation LMD, les départements et les ressources
                pédagogiques diffusées en temps réel.
              </p>
            </ClipLineReveal>
            <button
              type="button"
              onClick={() => setShowOrientationModal(true)}
              className="shrink-0 px-4 py-2.5 border border-[#00703C] text-[#00703C] hover:bg-[#00703C] hover:text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
            >
              Critères d’orientation
            </button>
          </div>

          {/* Animated Faculty Tabs with shared layoutId indicator */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 border-b border-[#E5E0D5]"
            role="tablist"
            aria-label="Unités de Formation et de Recherche"
          >
            {ACADEMIC_UNITS.map((unit) => {
              const active = unit.id === selectedUnit.id;
              return (
                <button
                  key={unit.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectUnit(unit.id)}
                  className={`relative px-4 py-2.5 text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-white' : 'text-[#44403C] hover:text-[#1C1917] bg-[#FAF8F4]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="ufr-active-tab"
                      transition={{ duration: 0.22, ease: EASE_OUT }}
                      className="absolute inset-0 bg-[#00703C] rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{unit.shortName}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedUnit.id}
              initial={shouldReduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5 space-y-5">
                {selectedUnit.image && (
                  <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#E5E0D5] bg-[#EBE6DF]">
                    <img
                      src={selectedUnit.image}
                      alt={selectedUnit.fullName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="bg-[#FAF8F4] border border-[#E5E0D5] rounded-xl p-6 space-y-4">
                  <div>
                    <p className="text-xs text-[#78716C]">
                      {selectedUnit.director} · {selectedUnit.cycle}
                    </p>
                    <h3 className="text-2xl font-serif font-semibold text-[#1C1917] mt-1">
                      {selectedUnit.fullName}
                    </h3>
                    <p className="text-sm text-[#44403C] mt-3 leading-relaxed">
                      {selectedUnit.description}
                    </p>
                  </div>

                  {selectedUnit.targetAudiences && (
                    <div className="pt-4 border-t border-[#E5E0D5]">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B35300] mb-2">
                        Publics éligibles (CFC)
                      </p>
                      <ul className="space-y-1.5 text-sm text-[#44403C]">
                        {selectedUnit.targetAudiences.map((aud) => (
                          <li key={aud} className="flex items-start gap-2">
                            <span className="text-[#00703C] font-bold" aria-hidden="true">
                              ·
                            </span>
                            <span>{aud}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-4 border-t border-[#E5E0D5]">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                        {selectedUnit.id === 'iga' ? 'Filières' : 'Départements'} (
                        {selectedUnit.departments.length})
                      </p>
                      <span className="text-[11px] text-[#78716C]">
                        Sélectionnez pour animer la scène
                      </span>
                    </div>
                    <div className="space-y-1.5" role="listbox" aria-label="Filières et départements">
                      {selectedUnit.departments.map((dept, index) => {
                        const isDeptActive = dept === activeDept;
                        return (
                          <button
                            key={dept}
                            type="button"
                            role="option"
                            aria-selected={isDeptActive}
                            onClick={() => setSelectedDept(dept)}
                            className={`relative w-full flex items-center justify-between text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                              isDeptActive
                                ? 'bg-[#00703C] text-white font-medium'
                                : 'text-[#1C1917] hover:bg-white border border-transparent hover:border-[#E5E0D5]'
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <span
                                className={`font-mono text-xs tabular-nums shrink-0 ${
                                  isDeptActive ? 'text-amber-300' : 'text-[#78716C]'
                                }`}
                              >
                                0{index + 1}.
                              </span>
                              <span className="truncate">{dept}</span>
                            </span>
                            <span
                              className={`text-[11px] font-medium shrink-0 ml-2 ${
                                isDeptActive ? 'text-amber-200' : 'text-[#00703C]'
                              }`}
                            >
                              {isDeptActive ? 'Actif' : 'LMD'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E5E0D5] text-xs text-[#57534E]">
                    <span className="font-semibold text-[#1C1917]">Critère d’orientation : </span>
                    {selectedUnit.orientationCriteria}
                  </div>
                </div>
              </div>

              {/* Dynamic Isometric World + Live Syllabi & Pedagogical Resources */}
              <div className="lg:col-span-7 space-y-6">
                <UfrIsometricStage
                  unitId={selectedUnit.id}
                  unitName={selectedUnit.fullName}
                  departments={selectedUnit.departments}
                  selectedDept={activeDept}
                  onSelectDept={setSelectedDept}
                />

                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h4 className="text-lg font-serif font-semibold text-[#1C1917]">
                        Programmes de cours & Ressources pédagogiques
                      </h4>
                      <p className="text-xs text-[#78716C]">
                        Diffusion en temps réel · Filière ciblée :{' '}
                        <span className="font-semibold text-[#00703C]">{activeDept}</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenPortal('genie')}
                      className="text-xs font-semibold text-[#00703C] hover:underline whitespace-nowrap"
                    >
                      Publier ou télécharger via Génie →
                    </button>
                  </div>

                  {unitResources.length === 0 ? (
                    <div className="border border-[#E5E0D5] rounded-xl p-8 text-center bg-[#FAF8F4]">
                      <p className="text-sm text-[#57534E]">
                        Aucune ressource publiée pour cette unité pour le moment.
                      </p>
                    </div>
                  ) : (
                    <div className="divide-y divide-[#E5E0D5] border border-[#E5E0D5] rounded-xl bg-[#FAF8F4]">
                      {unitResources.map((res) => {
                        const isMatchingDept = res.department
                          .toLowerCase()
                          .includes(activeDept.toLowerCase());
                        return (
                          <div
                            key={res.id}
                            className={`p-5 first:rounded-t-xl last:rounded-b-xl transition-colors ${
                              isMatchingDept ? 'bg-[#FAF8F4]' : 'bg-white'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#78716C]">
                              <span>
                                {res.department} · {res.level} ·{' '}
                                <span className="uppercase font-medium text-[#B35300]">
                                  {res.resourceType}
                                </span>
                                {isMatchingDept && (
                                  <span className="ml-2 text-[#00703C] font-semibold">
                                    · Filière sélectionnée
                                  </span>
                                )}
                              </span>
                              <span className="font-medium text-[#44403C]">
                                {res.instructorName}
                              </span>
                            </div>
                            <h5 className="text-base font-semibold text-[#1C1917] mt-1.5">
                              {res.title}
                            </h5>
                            <p className="text-sm text-[#57534E] mt-1.5 leading-relaxed">
                              {res.summary}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 5. COMMUNIQUÉS OFFICIELS, INSCRIPTIONS 2026-2027 & APPEL À THÈSE */}
      <section id="communiques" className="border-b border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <ClipLineReveal>
              <p className="text-xs uppercase tracking-widest text-[#B35300] font-semibold">
                Affichage Officiel & Scolarité
              </p>
              <h2 className="text-3xl font-serif font-semibold text-[#1C1917] mt-1">
                Communiqués et notes d’information
              </h2>
            </ClipLineReveal>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E5E0D5] rounded-lg">
              {(
                [
                  { id: 'all', label: 'Tous' },
                  { id: 'scolarite', label: 'Rentrée & Inscriptions' },
                  { id: 'these', label: 'Doctorat & Thèses' },
                  { id: 'administration', label: 'MESRS & Conventions' },
                ] as const
              ).map((f) => {
                const active = communiqueFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setCommuniqueFilter(f.id)}
                    className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      active ? 'text-white' : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="communique-filter-pill"
                        transition={{ duration: 0.2, ease: EASE_OUT }}
                        className="absolute inset-0 bg-[#00703C] rounded-md"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={communiqueFilter}
              initial={shouldReduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {filteredCommuniques.map((comm) => (
                <motion.div
                  key={comm.id}
                  whileHover={shouldReduce ? undefined : { y: -3 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className="bg-white border border-[#E5E0D5] rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#B35300]">{comm.tag}</p>
                    <h3 className="text-base font-serif font-semibold text-[#1C1917] mt-2 leading-snug">
                      {comm.title}
                    </h3>
                    <p className="text-sm text-[#57534E] mt-2 leading-relaxed">{comm.summary}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E5E0D5] flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveCommunique(comm)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00703C] hover:underline"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Consulter le communiqué</span>
                    </button>
                    {comm.category === 'these' && (
                      <button
                        type="button"
                        onClick={() => setActiveThesisForm('fiche')}
                        className="text-xs font-medium text-[#B35300] hover:underline"
                      >
                        Dossier de thèse →
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 6. RECHERCHE, LABORATOIRE AMADOU GON COULIBALY (KARITÉ) & COOPÉRATION */}
      <section id="recherche" className="bg-white border-b border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
          {/* Spotlight: Laboratoire Amadou GON COULIBALY */}
          <EditorialReveal>
            <div className="bg-[#FAF8F4] border border-[#E5E0D5] rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#00703C] font-semibold">
                  <FlaskConical className="w-4 h-4" />
                  <span>Présentation du laboratoire karité · Inauguré le 09 novembre 2024</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917] leading-snug text-balance">
                  {KARITE_LAB_SPOTLIGHT.title}
                </h2>
                <p className="text-sm text-[#44403C] leading-relaxed">
                  {KARITE_LAB_SPOTLIGHT.summary}
                </p>
                <p className="text-xs text-[#78716C] pt-1">
                  Inauguration officielle : {KARITE_LAB_SPOTLIGHT.inaugurationDate} par{' '}
                  {KARITE_LAB_SPOTLIGHT.inaugurator}.
                </p>
              </div>
              <div className="lg:col-span-5 aspect-[4/3] rounded-xl overflow-hidden border border-[#E5E0D5] bg-[#EBE6DF]">
                <img
                  src={UPGC_ASSETS.igaField}
                  alt="Recherches sur le karité et agroforesterie à l'UPGC"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </EditorialReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <ClipLineReveal>
                <p className="text-xs uppercase tracking-widest text-[#B35300] font-semibold">
                  Recherche Scientifique & Innovation
                </p>
                <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917] mt-1">
                  Laboratoires et Centres d’Excellence
                </h3>
              </ClipLineReveal>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {RESEARCH_CENTERS.map((center, idx) => (
                  <motion.div
                    key={center.id}
                    initial={shouldReduce ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE_OUT }}
                    whileHover={shouldReduce ? undefined : { y: -3 }}
                    className="bg-[#FAF8F4] border border-[#E5E0D5] rounded-xl p-5"
                  >
                    <p className="font-mono text-xs font-semibold text-[#00703C]">{center.code}</p>
                    <h4 className="text-base font-serif font-semibold text-[#1C1917] mt-1">
                      {center.title}
                    </h4>
                    <p className="text-sm text-[#57534E] mt-2 leading-relaxed">{center.focus}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <EditorialReveal delay={0.1} className="lg:col-span-5">
              <div id="cooperation" className="bg-[#FAF8F4] border border-[#E5E0D5] rounded-xl p-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#00703C] font-semibold">
                  <Globe className="w-4 h-4" />
                  <span>Coopération & Partenaires</span>
                </div>
                <h3 className="text-2xl font-serif font-semibold text-[#1C1917] mt-2">
                  Partenariats académiques et internationaux
                </h3>
                <div className="mt-5 divide-y divide-[#E5E0D5]">
                  {COOPERATION_PARTNERS.map((partner) => (
                    <div key={partner.name} className="py-3.5 first:pt-0 last:pb-0">
                      <p className="text-sm font-semibold text-[#1C1917]">{partner.name}</p>
                      <p className="text-xs text-[#57534E] mt-0.5">{partner.scope}</p>
                    </div>
                  ))}
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 7. VIDÉOTHÈQUE & CAMPAGNES "À LA UNE" (SCROLL-LINKED HORIZONTAL RAIL) */}
      <section id="videotheque" className="border-b border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <ClipLineReveal>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B35300] font-semibold">
                <Video className="w-4 h-4" />
                <span>Vidéothèque · À la une · Novembre Bleu 2026</span>
              </div>
              <h2 className="text-3xl font-serif font-semibold text-[#1C1917] mt-1">
                Suivez l’UPGC en images et en reportages
              </h2>
            </ClipLineReveal>
            <p className="text-sm text-[#57534E] max-w-md">
              Découvrez toutes les activités de nos UFR : campagnes Novembre Bleu 2026, dépistage
              précoce et sensibilisation contre le cancer du sein.
            </p>
          </div>

          <HorizontalVideothequeRail onSelectVideo={(vid) => setActiveVideoModal(vid)} />
        </div>
      </section>

      {/* 8. UPGC : HISTORIQUE, PATRIARCHE & GOUVERNANCE */}
      <section id="upgc" className="bg-white border-b border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <EditorialReveal className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#B35300] font-semibold">
                  Institution & Mémoire
                </p>
                <h2 className="text-3xl font-serif font-semibold text-[#1C1917] mt-1 text-balance">
                  De l’URES de Korhogo à l’UPGC
                </h2>
              </div>

              <div className="bg-[#FAF8F4] border border-[#E5E0D5] rounded-xl p-6 space-y-4">
                <h3 className="text-lg font-serif font-semibold text-[#1C1917]">
                  {GOVERNANCE_DATA.patriarch.name}
                </h3>
                <p className="text-sm text-[#44403C] leading-relaxed">
                  {GOVERNANCE_DATA.patriarch.summary}
                </p>
                <div className="pt-4 border-t border-[#E5E0D5] flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveInfoModal({
                        title: 'Décret portant création de l’UPGC',
                        subtitle: 'Texte fondateur du 10 octobre 2012',
                        body: [
                          'Par décret présidentiel du 10 octobre 2012, l’ancienne Unité Régionale d’Enseignement Supérieur (URES) de Korhogo, ouverte en 1996, a été érigée en université publique autonome dénommée Université Peleforo Gon Coulibaly (UPGC).',
                          'Missions statutaires : formation supérieure scientifique, technique et agropastorale selon le système LMD ; recherche fondamentale et appliquée ; appui au développement économique, social et culturel.',
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00703C] hover:underline"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Consulter le Décret - UPGC</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveInfoModal({
                        title: 'Règlement intérieur de l’UPGC',
                        subtitle: 'Charte des droits, devoirs et éthique académique',
                        body: [
                          'Le règlement intérieur régit les conditions d’accès au campus, l’assiduité aux enseignements (CM, TD, TP), la discipline des examens LMD, le respect des infrastructures de recherche et la confidentialité des données sur les services numériques.',
                          'Toute connexion au Portail Étudiant vaut acceptation de la charte informatique de l’établissement.',
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#57534E] hover:text-[#1C1917] hover:underline"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Règlement intérieur</span>
                  </button>
                </div>
              </div>
            </EditorialReveal>

            <div id="administration" className="lg:col-span-7 space-y-8">
              <EditorialReveal delay={0.08}>
                <h3 className="text-xl font-serif font-semibold text-[#1C1917] mb-4">
                  Repères historiques
                </h3>
                <div className="divide-y divide-[#E5E0D5] bg-[#FAF8F4] border border-[#E5E0D5] rounded-xl">
                  {GOVERNANCE_DATA.history.map((step) => (
                    <div key={step.year} className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <span className="sm:col-span-3 font-mono text-sm font-semibold text-[#00703C] tabular-nums">
                        {step.year}
                      </span>
                      <div className="sm:col-span-9">
                        <p className="text-sm font-semibold text-[#1C1917]">{step.title}</p>
                        <p className="text-sm text-[#57534E] mt-1 leading-relaxed">{step.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </EditorialReveal>

              <EditorialReveal delay={0.14}>
                <h3 className="text-xl font-serif font-semibold text-[#1C1917] mb-4">
                  Administration & Gouvernance
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {GOVERNANCE_DATA.presidency.map((item) => (
                    <motion.div
                      key={item.role}
                      whileHover={shouldReduce ? undefined : { y: -2 }}
                      transition={{ duration: 0.18, ease: EASE_OUT }}
                      className="bg-[#FAF8F4] border border-[#E5E0D5] rounded-xl p-5"
                    >
                      <p className="text-xs text-[#B35300] font-semibold">{item.role}</p>
                      <p className="text-sm font-semibold text-[#1C1917] mt-1">{item.holder}</p>
                      <p className="text-xs text-[#57534E] mt-1.5 leading-relaxed">{item.detail}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-4 bg-[#FAF8F4] border border-[#E5E0D5] rounded-xl p-5">
                  <p className="text-xs uppercase tracking-wider text-[#78716C] font-semibold mb-3">
                    Directions Centrales rattachées au Secrétariat Général
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#44403C]">
                    {GOVERNANCE_DATA.directions.map((dir) => (
                      <div key={dir} className="py-1 flex items-center gap-2">
                        <span className="text-[#00703C]" aria-hidden="true">
                          ·
                        </span>
                        <span>{dir}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 9. BIBLIOTHÈQUE NUMÉRIQUE (APERÇU) & ACTUALITÉS / CALENDRIER */}
      <section id="actualites" className="border-b border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
          <EditorialReveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-[#E5E0D5] bg-[#EBE6DF]">
                <img
                  src={UPGC_ASSETS.libraryRoom}
                  alt="Salle de lecture de la Bibliothèque Universitaire UPGC"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#B35300] font-semibold">
                      Bibliothèque Numérique
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917] mt-1">
                      Consultation à distance et réservation
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenPortal('bibliotheque')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00703C] hover:underline"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Réserver un ouvrage</span>
                  </button>
                </div>

                <div className="mt-4 relative">
                  <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={libraryQuery}
                    onChange={(e) => setLibraryQuery(e.target.value)}
                    placeholder="Rechercher un ouvrage, un auteur ou une UFR..."
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#E5E0D5] rounded-lg focus:outline-none focus:border-[#00703C]"
                  />
                </div>

                <div className="mt-4 divide-y divide-[#E5E0D5] border border-[#E5E0D5] rounded-xl bg-white">
                  {filteredBooks.slice(0, 3).map((book) => (
                    <div
                      key={book.id}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#1C1917]">{book.title}</p>
                        <p className="text-xs text-[#78716C] mt-0.5">
                          {book.author} · {book.ufr} ·{' '}
                          <span className="font-mono tabular-nums">
                            {book.availableCopies}/{book.totalCopies} disp.
                          </span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setActiveBookModal(book)}
                          className="px-3 py-1.5 text-xs font-medium border border-[#D6CEBE] rounded-lg text-[#1C1917] hover:bg-[#FAF8F4]"
                        >
                          Lire l’extrait
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenPortal('bibliotheque')}
                          className="px-3 py-1.5 text-xs font-medium bg-[#00703C] text-white rounded-lg hover:bg-[#009E60]"
                        >
                          Réserver
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </EditorialReveal>

          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#B35300] font-semibold">
                  Agenda Campus
                </p>
                <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917] mt-1">
                  Actualités et calendrier des événements
                </h2>
              </div>
              <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#E5E0D5] rounded-lg">
                {(
                  [
                    { id: 'all', label: 'Tout' },
                    { id: 'actualite', label: 'Actualités' },
                    { id: 'evenement', label: 'Événements' },
                  ] as const
                ).map((tab) => {
                  const active = newsFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setNewsFilter(tab.id)}
                      className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                        active ? 'text-white' : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="news-filter-pill"
                          transition={{ duration: 0.2, ease: EASE_OUT }}
                          className="absolute inset-0 bg-[#00703C] rounded-md"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={newsFilter}
                initial={shouldReduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {filteredNews.map((item) => (
                  <motion.article
                    key={item.id}
                    whileHover={shouldReduce ? undefined : { y: -3 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                    className="bg-white border border-[#E5E0D5] rounded-xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs text-[#78716C]">
                        <span className="font-semibold text-[#00703C]">{item.category}</span>
                        <span className="mx-2" aria-hidden="true">
                          ·
                        </span>
                        <span>{item.eventDate}</span>
                      </p>
                      <h3 className="text-lg font-serif font-semibold text-[#1C1917] mt-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#44403C] mt-2 leading-relaxed">{item.summary}</p>
                    </div>
                    <p className="text-xs text-[#78716C] mt-4 pt-3 border-t border-[#E5E0D5] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.location}</span>
                    </p>
                  </motion.article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 10. SCOLARITÉ & CONTACTS OFFICIELS EXACTS */}
      <section id="scolarite" className="bg-white border-b border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <EditorialReveal className="lg:col-span-5 bg-[#FAF8F4] border border-[#E5E0D5] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#00703C] font-semibold">
                  <GraduationCap className="w-4 h-4" />
                  <span>Scolarité Centrale</span>
                </div>
                <h2 className="text-2xl font-serif font-semibold text-[#1C1917] mt-2">
                  Inscriptions, réinscriptions et diplômes
                </h2>
                <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
                  Effectuez vos démarches 2026-2027 en ligne via le tableau de bord étudiant
                  sécurisé par authentification unique Google (SSO) : dépôt de dossier, suivi des
                  paiements et relevés de notes.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenPortal('scolarite')}
                  className="px-4 py-2.5 bg-[#00703C] text-white text-sm font-medium rounded-lg hover:bg-[#009E60] transition-colors"
                >
                  Inscriptions & Réinscriptions
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPortal('genie')}
                  className="px-4 py-2.5 border border-[#D6CEBE] bg-white text-[#1C1917] text-sm font-medium rounded-lg hover:bg-[#F3EFE6] transition-colors"
                >
                  Mes diplômes & Notes
                </button>
              </div>
            </EditorialReveal>

            <EditorialReveal
              delay={0.08}
              className="lg:col-span-7 bg-[#FAF8F4] border border-[#E5E0D5] rounded-xl p-6 sm:p-8"
            >
              <div id="contacts">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B35300] font-semibold">
                  <Users className="w-4 h-4" />
                  <span>Contacts · UPGC</span>
                </div>
                <h2 className="text-2xl font-serif font-semibold text-[#1C1917] mt-2">
                  Retrouvez ici tous nos contacts
                </h2>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#00703C] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-[#1C1917]">Adresse officielle</p>
                      <p className="text-[#57534E]">{OFFICIAL_CONTACTS.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#00703C] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-[#1C1917]">E-mail</p>
                      <p className="text-[#57534E] font-mono text-xs mt-0.5">
                        {OFFICIAL_CONTACTS.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#00703C] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-[#1C1917]">Standard & Accueil</p>
                      <p className="text-[#57534E] font-mono text-xs tabular-nums mt-0.5">
                        {OFFICIAL_CONTACTS.phonesGeneral.join(' · ')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#00703C] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-[#1C1917]">Scolarité Centrale</p>
                      <p className="text-[#57534E] font-mono text-xs tabular-nums mt-0.5">
                        {OFFICIAL_CONTACTS.phoneScolarite}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#00703C] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-[#1C1917]">Formation Continue (CFC)</p>
                      <p className="text-[#57534E] font-mono text-xs tabular-nums mt-0.5">
                        {OFFICIAL_CONTACTS.phoneCfc}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#00703C] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-[#1C1917]">Antenne Abidjan</p>
                      <p className="text-[#57534E] font-mono text-xs tabular-nums mt-0.5">
                        {OFFICIAL_CONTACTS.phoneAbidjan}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* QUIET INSTITUTIONAL FOOTER WITH USEFUL LINKS */}
      <footer className="bg-[#06301F] text-stone-300 border-t-4 border-[#F77F00]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-stone-800">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-4">
                <img
                  src={UPGC_ASSETS.logo}
                  alt="Logo de l'Université Peleforo Gon Coulibaly"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-contain p-0.5 bg-white"
                />
                <div>
                  <p className="font-serif text-lg font-semibold text-white">
                    Université Peleforo Gon Coulibaly
                  </p>
                  <p className="text-xs text-stone-400">Dohkaha, route Abidjan · BP 1328 Korhogo</p>
                </div>
              </div>
              <p className="text-xs text-stone-400 font-mono tabular-nums">
                Tél : +225 01 71 51 58 59 · E-mail : info@upgc.edu.ci
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 text-xs">
              <p className="font-semibold text-white uppercase tracking-wider">Liens utiles</p>
              <div className="flex flex-col items-start gap-1.5 text-stone-400">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('accueil')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="hover:text-white"
                >
                  Accueil
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('upgc')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="hover:text-white"
                >
                  UPGC
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('recherche')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="hover:text-white"
                >
                  Recherche
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('formation')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="hover:text-white"
                >
                  Nos offres de formation
                </button>
              </div>
            </div>

            <div className="md:col-span-4 space-y-2 text-xs">
              <p className="font-semibold text-white uppercase tracking-wider">
                UFR & Instituts
              </p>
              <div className="flex flex-col items-start gap-1.5 text-stone-400">
                {ACADEMIC_UNITS.slice(0, 5).map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      selectUnit(u.id);
                      document.getElementById('formation')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-white text-left"
                  >
                    {u.fullName}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
            <p>© Copyright UPGC {new Date().getFullYear()}. Tous droits réservés.</p>
            <p>Confidentialité et protection des données académiques · Système LMD</p>
          </div>
        </div>
      </footer>

      {/* Animated Communiqué Detail Modal */}
      <AnimatePresence>
        {activeCommunique && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduce ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="bg-white border border-[#E5E0D5] rounded-xl max-w-xl w-full p-6 sm:p-8 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#B35300] font-semibold">
                    {activeCommunique.tag}
                  </p>
                  <h3 className="text-xl font-serif font-semibold text-[#1C1917] mt-1">
                    {activeCommunique.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCommunique(null)}
                  aria-label="Fermer"
                  className="p-2 rounded-lg text-[#57534E] hover:bg-[#FAF8F4]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="mt-3 text-sm text-[#44403C] leading-relaxed">
                {activeCommunique.summary}
              </p>
              <ul className="mt-4 space-y-2 p-4 bg-[#FAF8F4] border border-[#E5E0D5] rounded-lg text-sm text-[#1C1917]">
                {activeCommunique.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                {activeCommunique.actionLabel && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCommunique(null);
                      setActiveThesisForm('fiche');
                    }}
                    className="px-3.5 py-2 border border-[#00703C] text-[#00703C] text-xs font-semibold rounded-lg hover:bg-[#FAF8F4]"
                  >
                    {activeCommunique.actionLabel}
                  </button>
                )}
                {activeCommunique.secondaryActionLabel && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCommunique(null);
                      setActiveThesisForm('projet');
                    }}
                    className="px-3.5 py-2 border border-[#B35300] text-[#B35300] text-xs font-semibold rounded-lg hover:bg-[#FAF8F4]"
                  >
                    {activeCommunique.secondaryActionLabel}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setActiveCommunique(null);
                    onOpenPortal('scolarite');
                  }}
                  className="px-4 py-2 bg-[#00703C] text-white text-xs font-semibold rounded-lg hover:bg-[#009E60]"
                >
                  Accéder au Portail Scolarité
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Thesis Printable Application / Research Project Form Modal */}
      <AnimatePresence>
        {activeThesisForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduce ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="bg-white border border-[#E5E0D5] rounded-xl max-w-xl w-full p-6 sm:p-8 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#00703C] font-semibold">
                    École Doctorale UPGC · Inscription 1ère année de thèse
                  </p>
                  <h3 className="text-xl font-serif font-semibold text-[#1C1917] mt-1">
                    {activeThesisForm === 'fiche'
                      ? 'Fiche individuelle de candidature'
                      : 'Formulaire de projet de recherche'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveThesisForm(null)}
                  aria-label="Fermer"
                  className="p-2 rounded-lg text-[#57534E] hover:bg-[#FAF8F4]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-4 p-4 bg-[#FAF8F4] border border-[#E5E0D5] rounded-lg space-y-2 text-sm text-[#44403C]">
                {activeThesisForm === 'fiche' ? (
                  <>
                    <p className="font-semibold text-[#1C1917]">
                      Rubriques officielles à compléter :
                    </p>
                    <p>· État civil, matricule antérieur et coordonnées complètes</p>
                    <p>· Diplôme de Master Recherche obtenu (mention, année, établissement)</p>
                    <p>· UFR / Laboratoire d’accueil (Sciences Biologiques, Sociales, Lettres, IGA)</p>
                    <p>· Accord motivé et signature du Directeur de Thèse pressenti</p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-[#1C1917]">
                      Structure réglementaire du projet de recherche :
                    </p>
                    <p>· Titre provisoire de la thèse et problématique scientifique</p>
                    <p>· État de l’art, méthodologie et terrain d’étude (OREN, CRAK, UFR)</p>
                    <p>· Chronogramme prévisionnel sur 36 mois et bibliographie sélective</p>
                  </>
                )}
              </div>
              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 border border-[#D6CEBE] text-[#1C1917] text-xs font-semibold rounded-lg hover:bg-[#FAF8F4]"
                >
                  Imprimer / Enregistrer en PDF
                </button>
                <button
                  type="button"
                  onClick={() => setActiveThesisForm(null)}
                  className="px-4 py-2 bg-[#00703C] text-white text-xs font-semibold rounded-lg hover:bg-[#009E60]"
                >
                  Fermer
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Orientation Criteria Modal */}
      <AnimatePresence>
        {showOrientationModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduce ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="bg-white border border-[#E5E0D5] rounded-xl max-w-2xl w-full p-6 sm:p-8 shadow-xl max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#00703C] font-semibold">
                    Orientation & Admissions UPGC
                  </p>
                  <h3 className="text-xl font-serif font-semibold text-[#1C1917] mt-1">
                    Critères d’orientation par composante
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowOrientationModal(false)}
                  aria-label="Fermer"
                  className="p-2 rounded-lg text-[#57534E] hover:bg-[#FAF8F4]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-4 divide-y divide-[#E5E0D5]">
                {ACADEMIC_UNITS.map((u) => (
                  <div key={u.id} className="py-3.5">
                    <p className="text-sm font-semibold text-[#1C1917]">{u.fullName}</p>
                    <p className="text-xs text-[#57534E] mt-1 leading-relaxed">
                      {u.orientationCriteria}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowOrientationModal(false)}
                  className="px-4 py-2 bg-[#00703C] text-white text-xs font-semibold rounded-lg"
                >
                  Fermer
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Story Preview Modal */}
      <AnimatePresence>
        {activeVideoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          >
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduce ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="bg-white border border-[#E5E0D5] rounded-xl max-w-xl w-full overflow-hidden shadow-xl"
            >
              <div className="relative aspect-video bg-stone-900">
                <img
                  src={activeVideoModal.image}
                  alt={activeVideoModal.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-85"
                />
                <button
                  type="button"
                  onClick={() => setActiveVideoModal(null)}
                  aria-label="Fermer la vidéo"
                  className="absolute top-3 right-3 p-2 rounded-lg bg-black/60 text-white hover:bg-black"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 to-transparent text-white">
                  <p className="text-xs font-semibold text-amber-300">{activeVideoModal.badge}</p>
                  <p className="text-sm font-serif font-semibold mt-0.5">
                    {activeVideoModal.title}
                  </p>
                </div>
              </div>
              <div className="p-6 space-y-3">
                <p className="text-xs text-[#78716C]">
                  {activeVideoModal.ufr} · Durée {activeVideoModal.duration}
                </p>
                <p className="text-sm text-[#44403C] leading-relaxed">{activeVideoModal.summary}</p>
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveVideoModal(null)}
                    className="px-4 py-2 bg-[#00703C] text-white text-xs font-semibold rounded-lg"
                  >
                    Fermer l’aperçu
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Remote Digital Library Excerpt Modal */}
      <AnimatePresence>
        {activeBookModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduce ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="bg-white border border-[#E5E0D5] rounded-xl max-w-xl w-full p-6 sm:p-8 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#00703C] font-semibold">
                    Consultation à distance · {activeBookModal.ufr}
                  </p>
                  <h3 className="text-xl font-serif font-semibold text-[#1C1917] mt-1">
                    {activeBookModal.title}
                  </h3>
                  <p className="text-xs text-[#78716C] mt-1 font-mono">
                    {activeBookModal.author} · ISBN {activeBookModal.isbn} ·{' '}
                    {activeBookModal.publishedYear}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveBookModal(null)}
                  aria-label="Fermer l'extrait"
                  className="p-2 rounded-lg text-[#57534E] hover:bg-[#FAF8F4]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-5 p-4 bg-[#FAF8F4] border border-[#E5E0D5] rounded-lg text-sm text-[#292524] leading-relaxed">
                {activeBookModal.digitalExcerpt}
              </div>
              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveBookModal(null)}
                  className="px-4 py-2 text-sm font-medium text-[#57534E] hover:text-[#1C1917]"
                >
                  Fermer
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveBookModal(null);
                    onOpenPortal('bibliotheque');
                  }}
                  className="px-4 py-2 bg-[#00703C] text-white text-sm font-medium rounded-lg hover:bg-[#009E60]"
                >
                  Réserver cet ouvrage
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Institutional Info Modal */}
      <AnimatePresence>
        {activeInfoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduce ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="bg-white border border-[#E5E0D5] rounded-xl max-w-lg w-full p-6 sm:p-8 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#B35300] font-semibold">
                    {activeInfoModal.subtitle}
                  </p>
                  <h3 className="text-xl font-serif font-semibold text-[#1C1917] mt-1">
                    {activeInfoModal.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveInfoModal(null)}
                  aria-label="Fermer"
                  className="p-2 rounded-lg text-[#57534E] hover:bg-[#FAF8F4]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-4 space-y-3 text-sm text-[#44403C] leading-relaxed">
                {activeInfoModal.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveInfoModal(null)}
                  className="px-4 py-2 bg-[#00703C] text-white text-sm font-medium rounded-lg hover:bg-[#009E60]"
                >
                  Compris
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};
