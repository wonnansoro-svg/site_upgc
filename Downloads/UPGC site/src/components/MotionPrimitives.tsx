import React, { useEffect, useRef, useState } from 'react';
import {
  animate,
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDown, ArrowRight, Play } from 'lucide-react';
import { ACADEMIC_UNITS, UPGC_ASSETS, VIDEOTHEQUE_ITEMS, VideoStoryItem } from '../data/upgcCatalog';
import { PortalTab } from '../types/upgc';

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const ScrollProgressRule: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-16 left-0 right-0 h-[2px] bg-[#00703C] z-40 pointer-events-none"
    />
  );
};

export const EditorialReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.52, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Clip-mask editorial headline reveal
export const ClipLineReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  const shouldReduce = useReducedMotion();
  if (shouldReduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0, y: 18 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Smooth numeric counter triggered on viewport entry (808, 347, 11 551)
export const AnimatedStatCounter: React.FC<{
  target: number;
  label: string;
  detail: string;
}> = ({ target, label, detail }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduce = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(shouldReduce ? target : 0);

  useEffect(() => {
    if (shouldReduce) {
      setDisplayValue(target);
      return;
    }
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: EASE_OUT,
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target, shouldReduce]);

  return (
    <motion.div
      ref={ref}
      whileHover={shouldReduce ? undefined : { y: -3 }}
      transition={{ duration: 0.18, ease: EASE_OUT }}
      className="bg-white border border-[#E5E0D5] rounded-xl p-6 flex flex-col justify-between"
    >
      <p className="font-mono text-4xl sm:text-5xl font-semibold text-[#00703C] tabular-nums tracking-tight">
        {displayValue.toLocaleString('fr-FR')}
      </p>
      <div className="mt-3">
        <p className="text-sm font-semibold text-[#1C1917] uppercase tracking-wide">{label}</p>
        <p className="text-xs text-[#78716C] mt-1">{detail}</p>
      </div>
    </motion.div>
  );
};

// Pointer-tracked 3D perspective tilt card for creative tactile interaction
export const TiltShowcaseCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}> = ({ children, className = '', onClick }) => {
  const shouldReduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), {
    stiffness: 260,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), {
    stiffness: 260,
    damping: 24,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (shouldReduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        shouldReduce
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
            }
      }
      whileTap={shouldReduce ? undefined : { scale: 0.98 }}
      className={className}
    >
      {children}
    </motion.button>
  );
};

interface CinematicScrollHeroProps {
  onOpenPortal: (tab?: PortalTab) => void;
}

export const CinematicScrollHero: React.FC<CinematicScrollHeroProps> = ({
  onOpenPortal,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  });

  // Scene 1: Campus Korhogo
  const scene1Opacity = useTransform(smoothProgress, [0, 0.28, 0.44], [1, 1, 0]);
  const scene1Scale = useTransform(smoothProgress, [0, 0.44], [1, 1.09]);
  const title1Y = useTransform(smoothProgress, [0, 0.35], [0, -45]);

  // Scene 2: Sciences Laboratory
  const scene2Opacity = useTransform(
    smoothProgress,
    [0.26, 0.44, 0.68, 0.82],
    [0, 1, 1, 0]
  );
  const scene2Scale = useTransform(smoothProgress, [0.26, 0.82], [1.07, 1]);
  const text2Y = useTransform(smoothProgress, [0.26, 0.48, 0.78], [44, 0, -34]);

  // Scene 3: IGA Field & Heritage
  const scene3Opacity = useTransform(smoothProgress, [0.68, 0.84, 1], [0, 1, 1]);
  const scene3Scale = useTransform(smoothProgress, [0.68, 1], [1.06, 1]);
  const text3Y = useTransform(smoothProgress, [0.68, 0.86, 1], [38, 0, 0]);

  // Flying Calao crest glide across the top-right sky as you scroll (like the Red Wing jet motion)
  const calaoX = useTransform(smoothProgress, [0, 0.5, 1], [0, -140, -280]);
  const calaoY = useTransform(smoothProgress, [0, 0.5, 1], [0, -22, 12]);
  const calaoRotate = useTransform(smoothProgress, [0, 0.5, 1], [0, -6, 4]);

  // Dynamic progress track bar inside hero
  const chapterProgress = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  if (shouldReduce) {
    return (
      <section id="accueil" className="border-b border-[#E5E0D5] bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <h1 className="text-4xl sm:text-5xl font-serif font-semibold text-[#1C1917] leading-tight">
                  Université Peleforo Gon Coulibaly
                </h1>
                <p className="mt-4 text-base text-[#44403C] leading-relaxed max-w-2xl">
                  Issue de l’URES de Korhogo ouverte en 1996 et instituée par décret le 10 octobre
                  2012, l’UPGC forme selon le système LMD des cadres scientifiques, médicaux,
                  juridiques et agropastoraux.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenPortal('overview')}
                  className="px-6 py-3 bg-[#00703C] text-white text-sm font-medium rounded-lg"
                >
                  Accéder au Portail Étudiant
                </button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <img
                src={UPGC_ASSETS.heroCampus}
                alt="Campus principal UPGC Korhogo"
                referrerPolicy="no-referrer"
                className="w-full h-80 object-cover rounded-xl border border-[#E5E0D5]"
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="accueil"
      ref={containerRef}
      className="relative h-[220vh] bg-[#1C1917] text-white border-b border-[#E5E0D5]"
    >
      <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-hidden">
        {/* Scene 1 Visual: Campus Korhogo */}
        <motion.div
          style={{ opacity: scene1Opacity, scale: scene1Scale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={UPGC_ASSETS.heroCampus}
            alt="Campus principal de l'Université Peleforo Gon Coulibaly à Korhogo"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12100E]/92 via-[#12100E]/45 to-[#12100E]/30" />
        </motion.div>

        {/* Scene 2 Visual: Sciences Laboratory */}
        <motion.div
          style={{ opacity: scene2Opacity, scale: scene2Scale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={UPGC_ASSETS.sciencesLab}
            alt="Laboratoires des Sciences Biologiques UPGC"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12100E]/92 via-[#12100E]/55 to-[#12100E]/35" />
        </motion.div>

        {/* Scene 3 Visual: Agropastoral & Savanes Field */}
        <motion.div
          style={{ opacity: scene3Opacity, scale: scene3Scale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={UPGC_ASSETS.igaField}
            alt="Institut de Gestion Agropastorale de Korhogo"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12100E]/92 via-[#12100E]/55 to-[#12100E]/35" />
        </motion.div>

        {/* Foreground Editorial Layers */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between py-8 sm:py-12">
          {/* Top Institutional Header Lockup + Gliding Calao Crest */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <motion.div
                style={{ x: calaoX, y: calaoY, rotate: calaoRotate }}
                className="w-12 h-12 rounded-full overflow-hidden bg-white border border-white/25 shrink-0 shadow-lg hidden md:block"
              >
                <img
                  src={UPGC_ASSETS.logo}
                  alt="Logo de l'Université Peleforo Gon Coulibaly"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain p-0.5"
                />
              </motion.div>
              <div className="w-11 h-11 rounded-full overflow-hidden bg-white border border-white/25 shrink-0 md:hidden">
                <img
                  src={UPGC_ASSETS.logo}
                  alt="Logo de l'Université Peleforo Gon Coulibaly"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain p-0.5"
                />
              </div>
              <div className="text-xs uppercase tracking-widest text-stone-200">
                <span>Dohkaha · BP 1328 Korhogo</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>Système LMD</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-stone-200 hover:text-white transition-colors"
            >
              <span>Accès direct aux services</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Center-Bottom Scroll-Synchronized Editorial Narratives */}
          <div className="relative min-h-[240px] sm:min-h-[260px] flex items-end">
            {/* Chapter 1 */}
            <motion.div
              style={{ opacity: scene1Opacity, y: title1Y }}
              className="w-full max-w-4xl pb-2"
            >
              <p className="text-xs uppercase tracking-widest text-amber-300 font-semibold mb-3">
                Gouvernance · Professeure Aoua Sougo Coulibaly
              </p>
              <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-serif font-semibold tracking-tight leading-[1.06] text-white text-balance">
                Université Peleforo Gon Coulibaly
              </h1>
              <p className="mt-4 text-sm sm:text-lg text-stone-200 max-w-2xl leading-relaxed">
                Issue de l’URES de Korhogo ouverte en 1996 et créée par décret le 10 octobre 2012,
                l’institution porte le Calao comme emblème d’excellence académique.
              </p>
            </motion.div>

            {/* Chapter 2 */}
            <motion.div
              style={{ opacity: scene2Opacity, y: text2Y }}
              className="absolute inset-x-0 bottom-0 w-full max-w-4xl pb-2 pointer-events-none"
            >
              <p className="text-xs uppercase tracking-widest text-emerald-300 font-semibold mb-3">
                02 · Recherche & Innovation Scientifique
              </p>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-semibold tracking-tight leading-[1.08] text-white text-balance">
                808 chercheurs et enseignants-chercheurs engagés.
              </h2>
              <p className="mt-4 text-sm sm:text-lg text-stone-200 max-w-2xl leading-relaxed">
                Sciences Biologiques, Médecine, Sciences Sociales, Lettres et des Arts, IGA et CFC :
                des parcours LMD reliés en temps réel à nos laboratoires.
              </p>
            </motion.div>

            {/* Chapter 3 */}
            <motion.div
              style={{ opacity: scene3Opacity, y: text3Y }}
              className="absolute inset-x-0 bottom-0 w-full max-w-4xl pb-2 pointer-events-none"
            >
              <p className="text-xs uppercase tracking-widest text-amber-300 font-semibold mb-3">
                03 · Laboratoire Amadou Gon Coulibaly · OREN · CRAK
              </p>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-semibold tracking-tight leading-[1.08] text-white text-balance">
                11 551 étudiants au cœur du district des Savanes.
              </h2>
              <p className="mt-4 text-sm sm:text-lg text-stone-200 max-w-2xl leading-relaxed">
                Micropropagation in vitro du karité, ingénierie agropastorale et portail numérique
                unifié accessible sur tous vos appareils.
              </p>
            </motion.div>
          </div>

          {/* Bottom Persistent Action Bar + Scroll Choreographed Progress Track */}
          <div className="pt-5 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenPortal('overview')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#00703C] hover:bg-[#009E60] text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Accéder au Portail Étudiant</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  document.getElementById('formation')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/25 text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Nos offres de formation</span>
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs text-stone-300">
              <span>Défiler pour explorer</span>
              <div className="w-28 h-1 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  style={{ width: chapterProgress }}
                  className="h-full bg-amber-400"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Scroll-driven Horizontal Vidéothèque Strip inspired by Abhi Café & Red Wing scroll rails
export const HorizontalVideothequeRail: React.FC<{
  onSelectVideo: (video: VideoStoryItem) => void;
}> = ({ onSelectVideo }) => {
  const railRef = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start end', 'end start'],
  });
  const smoothX = useSpring(
    useTransform(scrollYProgress, [0, 1], shouldReduce ? ['0%', '0%'] : ['2%', '-10%']),
    { stiffness: 120, damping: 24 }
  );

  return (
    <div ref={railRef} className="overflow-hidden">
      <motion.div
        style={{ x: smoothX }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 will-change-transform"
      >
        {VIDEOTHEQUE_ITEMS.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            initial={shouldReduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
            whileHover={shouldReduce ? undefined : { y: -4 }}
            onClick={() => onSelectVideo(item)}
            className="group text-left bg-[#FAF8F4] border border-[#E5E0D5] hover:border-[#00703C] rounded-xl overflow-hidden flex flex-col justify-between transition-colors"
          >
            <div className="relative aspect-[16/10] bg-stone-200 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-end justify-between p-3 text-white">
                <span className="text-[11px] font-mono tabular-nums">{item.duration}</span>
                <span className="w-8 h-8 rounded-full bg-white/90 text-[#00703C] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#B35300]">{item.badge}</p>
                <h4 className="text-sm font-serif font-semibold text-[#1C1917] mt-1.5 leading-snug line-clamp-3">
                  {item.title}
                </h4>
              </div>
              <p className="text-xs text-[#78716C] mt-3">{item.ufr}</p>
            </div>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
};

// Inspired by the dark interactive Split-Flap & Globe Telemetry panel in Video 1
const UNIT_CODES: Record<string, { code: string; campusArea: string; founded: string }> = {
  'sciences-biologiques': { code: 'UPGC · BIO', campusArea: 'Pôle Sciences Vie', founded: '1996 / 2012' },
  'sciences-sociales': { code: 'UPGC · SOC', campusArea: 'Pôle Droit & Éco', founded: '2012' },
  'lettres-arts': { code: 'UPGC · LET', campusArea: 'Pôle Humanités', founded: '2012' },
  medecine: { code: 'UPGC · MED', campusArea: 'Pôle Santé Nord', founded: '2022' },
  iga: { code: 'UPGC · IGA', campusArea: 'Station Savanes', founded: '2012' },
  cfc: { code: 'UPGC · CFC', campusArea: 'Campus Numérique', founded: '2015' },
};

export const SplitFlapAcademicBoard: React.FC<{
  onSelectUnit: (unitId: string) => void;
}> = ({ onSelectUnit }) => {
  const [activeId, setActiveId] = useState(ACADEMIC_UNITS[0].id);
  const boardRef = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: boardRef,
    offset: ['start end', 'end start'],
  });
  const orbitRotate = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const activeUnit = ACADEMIC_UNITS.find((u) => u.id === activeId) || ACADEMIC_UNITS[0];
  const meta = UNIT_CODES[activeUnit.id];

  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || shouldReduce) return;
    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = ACADEMIC_UNITS.findIndex((u) => u.id === prev);
        return ACADEMIC_UNITS[(idx + 1) % ACADEMIC_UNITS.length].id;
      });
    }, 4800);
    return () => clearInterval(timer);
  }, [paused, shouldReduce]);

  return (
    <section
      ref={boardRef}
      className="bg-[#141311] text-white border-b border-stone-800 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <ClipLineReveal>
              <p className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
                Cartographie Académique LMD
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif font-semibold mt-2 text-balance">
                Six pôles de formation rayonnant depuis Korhogo
              </h2>
            </ClipLineReveal>

            <div className="flex flex-wrap gap-2">
              {ACADEMIC_UNITS.map((u) => {
                const active = u.id === activeId;
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setActiveId(u.id);
                    }}
                    className={`relative px-3 py-2 rounded-lg font-mono text-xs tracking-wider transition-colors border ${
                      active
                        ? 'border-emerald-500 text-white'
                        : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="splitflap-active"
                        transition={{ duration: 0.2, ease: EASE_OUT }}
                        className="absolute inset-0 bg-[#00703C] rounded-lg"
                      />
                    )}
                    <span className="relative z-10">{UNIT_CODES[u.id].code}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeUnit.id}
                initial={shouldReduce ? false : { opacity: 0, rotateX: -14, y: 10 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={shouldReduce ? undefined : { opacity: 0, rotateX: 14, y: -10 }}
                transition={{ duration: 0.28, ease: EASE_OUT }}
                style={{ transformPerspective: 800 }}
                className="bg-stone-900/90 border border-stone-800 rounded-xl p-6 space-y-5"
              >
                <div className="flex items-center justify-between gap-4 border-b border-stone-800 pb-4">
                  <div>
                    <p className="font-mono text-xs text-emerald-400">{meta.code}</p>
                    <h3 className="text-xl sm:text-2xl font-serif font-semibold text-white mt-0.5">
                      {activeUnit.fullName}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectUnit(activeUnit.id);
                      document.getElementById('formation')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="shrink-0 px-3.5 py-2 bg-white text-[#1C1917] text-xs font-semibold rounded-lg hover:bg-stone-200 transition-colors"
                  >
                    Voir le cursus
                  </button>
                </div>

                <p className="text-sm text-stone-300 leading-relaxed">{activeUnit.description}</p>

                <div className="grid grid-cols-3 gap-4 pt-2">
                  <div>
                    <p className="text-xs text-stone-500">Filières / Dép.</p>
                    <p className="font-mono text-2xl font-semibold text-white tabular-nums mt-0.5">
                      0{activeUnit.departments.length}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-stone-500">Ancrage</p>
                    <p className="text-sm font-semibold text-stone-200 mt-1.5">
                      {meta.campusArea}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-stone-500">Repère</p>
                    <p className="font-mono text-sm font-semibold text-amber-400 tabular-nums mt-1.5">
                      {meta.founded}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">
              <motion.svg
                style={{ rotate: shouldReduce ? 0 : orbitRotate }}
                viewBox="0 0 320 320"
                className="w-full h-full text-stone-700"
                aria-hidden="true"
              >
                <circle
                  cx="160"
                  cy="160"
                  r="146"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="160"
                  cy="160"
                  r="112"
                  fill="none"
                  stroke="#00703C"
                  strokeWidth="1.5"
                />
                <ellipse
                  cx="160"
                  cy="160"
                  rx="146"
                  ry="54"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <ellipse
                  cx="160"
                  cy="160"
                  rx="54"
                  ry="146"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <circle cx="160" cy="14" r="4" fill="#F77F00" />
                <circle cx="272" cy="160" r="4" fill="#009E60" />
                <circle cx="160" cy="306" r="4" fill="#F77F00" />
              </motion.svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-6">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-amber-500/70 bg-white mb-3">
                  <img
                    src={UPGC_ASSETS.logo}
                    alt="Logo de l'Université Peleforo Gon Coulibaly"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain p-0.5"
                  />
                </div>
                <p className="font-mono text-xs text-stone-400 tabular-nums">
                  9.4580° N · 5.6296° O
                </p>
                <p className="font-serif text-base font-semibold text-white mt-0.5">
                  Dohkaha · Korhogo
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
