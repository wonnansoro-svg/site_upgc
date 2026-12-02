import React, { Suspense, lazy, useRef } from 'react';
import { SceneBoundary, SceneFallback, SceneLoader, loadBuildingScene } from '../three/preload';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocale } from '../../i18n/LocaleProvider';
import { BUILDING } from '../../content/site';
import { useLiteMode, useNearViewport } from '../../hooks/useLiteMode';
import { DraftBadge } from '../ui/DraftBadge';
import { LineReveal } from '../ui/LineReveal';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const BuildingScene = lazy(loadBuildingScene);

export const Building: React.FC = () => {
  const { t } = useLocale();
  const lite = useLiteMode();
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const [nearRef, near] = useNearViewport<HTMLDivElement>('150% 0px');

  useGSAP(
    () => {
      if (lite || !sectionRef.current) return;
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
      });
      // Les mots géants glissent derrière et devant le bâtiment
      gsap.fromTo('[data-word-top]', { xPercent: -15 }, { xPercent: 10, ease: 'none', scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom bottom', scrub: true } });
      gsap.fromTo('[data-word-bottom]', { xPercent: 15 }, { xPercent: -10, ease: 'none', scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom bottom', scrub: true } });
      // Pendant la vue éclatée, les mots géants s'estompent pour laisser lire les étiquettes des étages
      gsap.fromTo(
        '[data-word-top], [data-word-bottom]',
        { opacity: 1 },
        { opacity: 0.12, ease: 'none', scrollTrigger: { trigger: sectionRef.current, start: '52% bottom', end: '72% bottom', scrub: true } }
      );
    },
    { scope: sectionRef, dependencies: [lite] }
  );

  const floorsList = (
    <ol className="space-y-3">
      {BUILDING.floors.map((f) => (
        <li key={f.id} className="flex gap-4 border-t border-[#E9E9E9] pt-3">
          <span className="font-mono text-xs text-[#F77F00] font-semibold pt-1">{f.number}</span>
          <span>
            <span className="block text-sm font-semibold">{t(f.label)}</span>
            <span className="block text-xs text-[#78716C]">{t(f.detail)}</span>
          </span>
        </li>
      ))}
    </ol>
  );

  if (lite) {
    return (
      <section data-theme="light" className="bg-white text-[#0A0A0A] py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#00703C]">
            {t(BUILDING.eyebrow)} <DraftBadge show={BUILDING.draft} />
          </p>
          <LineReveal text={t(BUILDING.title)} className="font-grotesk font-light text-5xl mt-4 mb-10" />
          {floorsList}
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} data-theme="light" className="relative h-[320vh] bg-white text-[#0A0A0A]">
      <div ref={nearRef} className="sticky top-0 h-screen overflow-hidden">
        {/* « Apprendre » derrière le bâtiment */}
        <p data-word-top aria-hidden="true" className="absolute left-[3vw] top-[14vh] font-grotesk font-extralight tracking-tight text-[clamp(4rem,15vw,15rem)] leading-none text-[#0A0A0A]/90 z-0 select-none">
          {t(BUILDING.wordTop)}
        </p>

        <div className="absolute inset-0 z-10">
          {near && (
            <SceneBoundary fallback={<SceneFallback image="/images/library_upgc_reading_1796172028816.webp" message={t({ fr: "Maquette 3D indisponible sur cet appareil", en: "3D model unavailable on this device" })} />}>
            <Suspense fallback={<SceneLoader label={t({ fr: 'Chargement de la maquette 3D…', en: 'Loading 3D model…' })} />}>
              <BuildingScene progressRef={progressRef} floors={BUILDING.floors.map((f) => ({ number: f.number, label: t(f.label), detail: t(f.detail) }))} />
            </Suspense>
            </SceneBoundary>
          )}
        </div>

        {/* « autrement » devant le bâtiment */}
        <p data-word-bottom aria-hidden="true" className="absolute right-[3vw] bottom-[10vh] font-grotesk font-extralight italic tracking-tight text-[clamp(4rem,15vw,15rem)] leading-none text-[#00703C] z-20 select-none mix-blend-multiply">
          {t(BUILDING.wordBottom)}
        </p>

        <div className="absolute left-4 sm:left-8 bottom-8 z-30 max-w-xs">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#00703C]">
            {t(BUILDING.eyebrow)} <DraftBadge show={BUILDING.draft} />
          </p>
          <p className="font-grotesk font-light text-3xl sm:text-4xl leading-tight mt-2 whitespace-pre-line">{t(BUILDING.title)}</p>
        </div>
        {/* Liste accessible des étages (masquée visuellement, lue par les lecteurs d'écran) */}
        <div className="sr-only">{floorsList}</div>
      </div>
    </section>
  );
};
