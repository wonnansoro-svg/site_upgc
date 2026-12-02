import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface UfrIsometricStageProps {
  unitId: string;
  unitName: string;
  departments: string[];
  selectedDept: string;
  onSelectDept: (dept: string) => void;
}

// Camera focus coordinates (pan x, pan y, zoom scale) per department index
const CAMERA_PRESETS = [
  { x: 26, y: 14, scale: 1.14, pinX: 118, pinY: 95 },
  { x: -24, y: 14, scale: 1.16, pinX: 245, pinY: 88 },
  { x: 18, y: -18, scale: 1.15, pinX: 145, pinY: 168 },
  { x: -24, y: -16, scale: 1.16, pinX: 255, pinY: 162 },
  { x: 0, y: 8, scale: 1.18, pinX: 190, pinY: 126 },
  { x: -12, y: -8, scale: 1.14, pinX: 215, pinY: 142 },
];

const UNIT_THEME: Record<
  string,
  { bg: string; grid: string; accent: string; secondary: string; label: string }
> = {
  'sciences-biologiques': {
    bg: 'from-[#0E2419] via-[#133324] to-[#0A1912]',
    grid: '#23533A',
    accent: '#2FD08A',
    secondary: '#FFD42A',
    label: 'Complexe Biomoléculaire & Géosciences',
  },
  'sciences-sociales': {
    bg: 'from-[#1C1917] via-[#292524] to-[#141210]',
    grid: '#44403C',
    accent: '#F77F00',
    secondary: '#5BB8E8',
    label: 'Agora Juridique, Économique & Humaine',
  },
  'lettres-arts': {
    bg: 'from-[#2A1810] via-[#3B2115] to-[#1A0E09]',
    grid: '#5C3422',
    accent: '#FF9A3C',
    secondary: '#FFEB80',
    label: 'Studio Médias, Lettres & Langues',
  },
  medecine: {
    bg: 'from-[#0F1E2E] via-[#152C44] to-[#0A1520]',
    grid: '#26496E',
    accent: '#3AA8DC',
    secondary: '#2FD08A',
    label: 'Centre Hospitalo-Universitaire & Simulation',
  },
  iga: {
    bg: 'from-[#182612] via-[#22361A] to-[#101A0C]',
    grid: '#38572A',
    accent: '#5DBB2F',
    secondary: '#F77F00',
    label: 'Station Agropastorale & Micropropagation Karité',
  },
  cfc: {
    bg: 'from-[#181826] via-[#222238] to-[#10101A]',
    grid: '#3B3B63',
    accent: '#FFD42A',
    secondary: '#2FD08A',
    label: 'Hub Numérique, Gestion & Management',
  },
};

export const UfrIsometricStage: React.FC<UfrIsometricStageProps> = ({
  unitId,
  unitName,
  departments,
  selectedDept,
  onSelectDept,
}) => {
  const shouldReduce = useReducedMotion();
  const activeIdx = Math.max(0, departments.indexOf(selectedDept));
  const camera = CAMERA_PRESETS[activeIdx % CAMERA_PRESETS.length];
  const theme = UNIT_THEME[unitId] || UNIT_THEME['sciences-biologiques'];

  return (
    <div
      className={`relative rounded-xl overflow-hidden border border-[#E5E0D5] bg-gradient-to-br ${theme.bg} text-white select-none`}
    >
      {/* Top HUD bar (Clean editorial caption + animated active filière indicator) */}
      <div className="relative z-20 px-4 pt-4 pb-2 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-wider text-white/70">
            {theme.label}
          </p>
          <AnimatePresence mode="wait">
            <motion.p
              key={`${unitId}-${selectedDept}`}
              initial={shouldReduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="text-sm font-serif font-semibold text-white truncate max-w-[260px] sm:max-w-md"
            >
              {selectedDept || unitName}
            </motion.p>
          </AnimatePresence>
        </div>
        <span className="font-mono text-[11px] px-2.5 py-1 rounded bg-white/10 border border-white/15 text-white/90 tabular-nums shrink-0">
          0{activeIdx + 1} / 0{departments.length}
        </span>
      </div>

      {/* Isometric 3D Camera Diorama Viewport */}
      <div className="relative h-64 sm:h-72 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={unitId}
            initial={shouldReduce ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduce ? undefined : { opacity: 0, scale: 1.06 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="w-full h-full flex items-center justify-center"
          >
            {/* Camera Pan + Zoom driven smoothly by selected filière */}
            <motion.svg
              viewBox="0 0 380 230"
              className="w-full h-full max-w-[460px]"
              animate={
                shouldReduce
                  ? undefined
                  : {
                      x: camera.x,
                      y: camera.y,
                      scale: camera.scale,
                    }
              }
              transition={{ type: 'spring', stiffness: 95, damping: 18 }}
            >
              {/* Isometric Ground Diamond Base */}
              <polygon
                points="190,26 352,114 190,202 28,114"
                fill="rgba(255,255,255,0.04)"
                stroke={theme.grid}
                strokeWidth="1.5"
              />
              {/* Isometric Grid Lines */}
              <g stroke={theme.grid} strokeWidth="0.7" opacity="0.65">
                <line x1="82" y1="84" x2="244" y2="172" />
                <line x1="136" y1="55" x2="298" y2="143" />
                <line x1="298" y1="84" x2="136" y2="172" />
                <line x1="244" y1="55" x2="82" y2="143" />
              </g>

              {/* Animated Isometric Spotlight & Beam linking Campus Core to Active Filière */}
              <motion.line
                x1="190"
                y1="114"
                animate={{ x2: camera.pinX, y2: camera.pinY }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                stroke={theme.secondary}
                strokeWidth="1.4"
                strokeDasharray="4 4"
                strokeOpacity="0.75"
              />
              <motion.ellipse
                animate={{ cx: camera.pinX, cy: camera.pinY }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                rx="28"
                ry="15"
                fill={theme.accent}
                fillOpacity="0.14"
                stroke={theme.secondary}
                strokeWidth="0.9"
                strokeOpacity="0.65"
              />

              {/* Moving ambient transit track along isometric perimeter */}
              {!shouldReduce && (
                <motion.circle
                  r="3.2"
                  fill={theme.secondary}
                  animate={{
                    cx: [70, 190, 310, 190, 70],
                    cy: [114, 52, 114, 176, 114],
                  }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                />
              )}

              {/* SCENE 1: UFR SCIENCES BIOLOGIQUES */}
              {unitId === 'sciences-biologiques' && (
                <g>
                  {/* Main Bio Lab Isometric Building */}
                  <polygon points="150,110 210,78 260,105 200,137" fill="#1E4D36" stroke="#2FD08A" strokeWidth="1" />
                  <polygon points="150,110 200,137 200,170 150,143" fill="#143826" stroke="#2FD08A" strokeWidth="0.8" />
                  <polygon points="200,137 260,105 260,138 200,170" fill="#0F291C" stroke="#2FD08A" strokeWidth="0.8" />

                  {/* Géosciences Rotating Core Column (Dept 0) */}
                  <motion.g
                    animate={
                      shouldReduce
                        ? undefined
                        : {
                            y: activeIdx === 0 ? [-6, 4, -6] : [0, -2, 0],
                            scale: activeIdx === 0 ? 1.08 : 1,
                          }
                    }
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformOrigin: '118px 96px' }}
                  >
                    <ellipse cx="118" cy="108" rx="22" ry="12" fill="#284B39" stroke="#FFD42A" strokeWidth="1.2" />
                    <ellipse cx="118" cy="96" rx="18" ry="10" fill="#1C3A2B" stroke="#2FD08A" strokeWidth="1" />
                    <ellipse cx="118" cy="84" rx="14" ry="8" fill="#2FD08A" fillOpacity="0.45" stroke="#FFD42A" strokeWidth="1" />
                  </motion.g>

                  {/* Biochimie Bubbling Flasks & Helix (Dept 1 & 4) */}
                  <motion.g
                    animate={
                      shouldReduce
                        ? undefined
                        : {
                            scale: activeIdx === 1 || activeIdx === 4 ? [1, 1.15, 1] : 1,
                            rotate: activeIdx === 4 ? [0, 360] : 0,
                          }
                    }
                    transition={{ duration: activeIdx === 4 ? 6 : 1.8, repeat: Infinity, ease: 'linear' }}
                    style={{ transformOrigin: '245px 82px' }}
                  >
                    <circle cx="245" cy="82" r="14" fill="none" stroke="#2FD08A" strokeWidth="1.2" strokeDasharray="3 3" />
                    <circle cx="245" cy="82" r="6" fill="#FFD42A" />
                    {!shouldReduce && (
                      <motion.circle
                        cx="245"
                        cy="72"
                        r="2.5"
                        fill="#2FD08A"
                        animate={{ cy: [76, 54, 76], opacity: [1, 0.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                  </motion.g>

                  {/* Botanical Greenhouse Dome (Dept 2 & 3) */}
                  <motion.g
                    animate={
                      shouldReduce
                        ? undefined
                        : {
                            y: activeIdx === 2 || activeIdx === 3 ? [-4, 1, -4] : 0,
                            scale: activeIdx === 2 || activeIdx === 3 ? 1.07 : 1,
                          }
                    }
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformOrigin: '145px 158px' }}
                  >
                    <path
                      d="M118,166 Q145,134 172,166 Z"
                      fill="#2FD08A"
                      fillOpacity={activeIdx === 2 || activeIdx === 3 ? '0.45' : '0.28'}
                      stroke="#2FD08A"
                      strokeWidth="1.2"
                    />
                    <ellipse cx="145" cy="166" rx="27" ry="10" fill="#00703C" stroke="#2FD08A" strokeWidth="1" />
                  </motion.g>
                </g>
              )}

              {/* SCENE 2: UFR SCIENCES SOCIALES */}
              {unitId === 'sciences-sociales' && (
                <g>
                  {/* Civic Agora Courthouse & Amphitheater */}
                  <polygon points="135,108 195,76 255,108 195,140" fill="#3A332D" stroke="#F77F00" strokeWidth="1.1" />
                  <polygon points="135,108 195,140 195,170 135,138" fill="#292420" stroke="#F77F00" strokeWidth="0.8" />
                  <polygon points="195,140 255,108 255,138 195,170" fill="#1E1A17" stroke="#F77F00" strokeWidth="0.8" />

                  {/* Économie Animated Rising Bars (Dept 2 & 1 Histoire) */}
                  <g>
                    {[0, 1, 2].map((b) => (
                      <motion.rect
                        key={b}
                        x={236 + b * 11}
                        y={66 - b * 6}
                        width="7"
                        height={24 + b * 6}
                        rx="1.5"
                        fill={activeIdx === 2 || activeIdx === 1 ? '#F77F00' : '#5BB8E8'}
                        animate={
                          shouldReduce
                            ? undefined
                            : { scaleY: activeIdx === 2 ? [0.75, 1.2, 0.75] : [0.85, 1.08, 0.85] }
                        }
                        transition={{ duration: 1.5, delay: b * 0.2, repeat: Infinity }}
                        style={{ transformOrigin: 'bottom' }}
                      />
                    ))}
                  </g>

                  {/* Géographie Spinning Meridian Globe (Dept 0) */}
                  <motion.g
                    animate={
                      shouldReduce
                        ? undefined
                        : {
                            rotate: 360,
                            scale: activeIdx === 0 ? 1.18 : 1,
                          }
                    }
                    transition={{
                      rotate: { duration: activeIdx === 0 ? 9 : 18, repeat: Infinity, ease: 'linear' },
                      scale: { duration: 0.3 },
                    }}
                    style={{ transformOrigin: '118px 94px' }}
                  >
                    <circle cx="118" cy="94" r="16" fill="none" stroke="#5BB8E8" strokeWidth="1.2" />
                    <ellipse cx="118" cy="94" rx="7" ry="16" fill="none" stroke="#F77F00" strokeWidth="1" />
                  </motion.g>

                  {/* Droit / Sociologie / Philosophie Balanced Scales (Dept 3, 4, 5) */}
                  <motion.g
                    animate={
                      shouldReduce
                        ? undefined
                        : {
                            rotate: activeIdx >= 3 ? [-9, 9, -9] : [-2, 2, -2],
                            scale: activeIdx >= 3 ? 1.12 : 1,
                          }
                    }
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformOrigin: '148px 160px' }}
                  >
                    <line x1="130" y1="158" x2="166" y2="158" stroke="#F77F00" strokeWidth="1.8" />
                    <line x1="148" y1="158" x2="148" y2="178" stroke="#F77F00" strokeWidth="1.8" />
                    <circle cx="130" cy="166" r="5" fill="#F77F00" fillOpacity="0.6" />
                    <circle cx="166" cy="166" r="5" fill="#F77F00" fillOpacity="0.6" />
                  </motion.g>
                </g>
              )}

              {/* SCENE 3: UFR LETTRES ET DES ARTS */}
              {unitId === 'lettres-arts' && (
                <g>
                  {/* Media Broadcast & Cultural Pavilion */}
                  <polygon points="142,110 202,78 262,110 202,142" fill="#522E1E" stroke="#FF9A3C" strokeWidth="1.1" />
                  <polygon points="142,110 202,142 202,174 142,142" fill="#3B2014" stroke="#FF9A3C" strokeWidth="0.8" />
                  <polygon points="202,142 262,110 262,142 202,174" fill="#28150D" stroke="#FF9A3C" strokeWidth="0.8" />

                  {/* Communication Broadcast Tower Waves (Dept 0) */}
                  <line x1="118" y1="122" x2="118" y2="72" stroke="#FFEB80" strokeWidth="2" />
                  {[1, 2, 3].map((ring) => (
                    <motion.circle
                      key={ring}
                      cx="118"
                      cy="72"
                      r={ring * 8}
                      fill="none"
                      stroke={activeIdx === 0 ? '#FFEB80' : '#FF9A3C'}
                      strokeWidth="1.2"
                      animate={
                        shouldReduce
                          ? undefined
                          : { scale: activeIdx === 0 ? [0.6, 1.55] : [0.7, 1.3], opacity: [0.95, 0] }
                      }
                      transition={{ duration: activeIdx === 0 ? 1.5 : 2.1, delay: ring * 0.4, repeat: Infinity }}
                      style={{ transformOrigin: '118px 72px' }}
                    />
                  ))}

                  {/* Floating Open Book / Lettres Modernes & Anglais (Dept 1 & 2) */}
                  <motion.g
                    animate={
                      shouldReduce
                        ? undefined
                        : {
                            y: activeIdx >= 1 ? [-7, 5, -7] : [-3, 3, -3],
                            scale: activeIdx >= 1 ? 1.12 : 1,
                          }
                    }
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformOrigin: '245px 92px' }}
                  >
                    <path
                      d="M225,84 Q245,76 265,84 L265,104 Q245,96 225,104 Z"
                      fill="#FFEB80"
                      fillOpacity={activeIdx >= 1 ? '0.45' : '0.25'}
                      stroke="#FFEB80"
                      strokeWidth="1.2"
                    />
                    <line x1="245" y1="80" x2="245" y2="100" stroke="#FF9A3C" strokeWidth="1.2" />
                  </motion.g>
                </g>
              )}

              {/* SCENE 4: UFR DE MÉDECINE */}
              {unitId === 'medecine' && (
                <g>
                  {/* University Hospital Complex */}
                  <polygon points="138,108 198,74 260,108 200,142" fill="#1B3C5E" stroke="#3AA8DC" strokeWidth="1.1" />
                  <polygon points="138,108 200,142 200,174 138,140" fill="#132B44" stroke="#3AA8DC" strokeWidth="0.8" />
                  <polygon points="200,142 260,108 260,140 200,174" fill="#0E2033" stroke="#3AA8DC" strokeWidth="0.8" />
                  {/* Pulsing Medical Cross */}
                  <motion.g
                    animate={
                      shouldReduce
                        ? undefined
                        : { scale: activeIdx === 0 || activeIdx === 1 ? [1, 1.16, 1] : 1 }
                    }
                    transition={{ duration: 1.6, repeat: Infinity }}
                    style={{ transformOrigin: '200px 108px' }}
                  >
                    <rect x="195" y="96" width="10" height="24" rx="1.5" fill="#2FD08A" />
                    <rect x="188" y="103" width="24" height="10" rx="1.5" fill="#2FD08A" />
                  </motion.g>

                  {/* Animated ECG Heartbeat Pulse Waveform */}
                  <motion.path
                    d="M95,95 L112,95 L118,80 L126,110 L134,88 L140,95 L156,95"
                    fill="none"
                    stroke={activeIdx === 0 || activeIdx === 3 ? '#FFD42A' : '#2FD08A'}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    animate={shouldReduce ? undefined : { pathLength: [0.15, 1, 0.15], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: activeIdx === 0 ? 1.4 : 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  {/* Public Health & Maternal Care Radar Beacon (Dept 2 & 4) */}
                  <motion.circle
                    cx="252"
                    cy="82"
                    r="15"
                    fill="none"
                    stroke={activeIdx === 2 || activeIdx === 4 ? '#2FD08A' : '#3AA8DC'}
                    strokeWidth="1.4"
                    animate={
                      shouldReduce
                        ? undefined
                        : { scale: activeIdx === 2 || activeIdx === 4 ? [0.5, 1.5] : [0.6, 1.25], opacity: [0.95, 0.1] }
                    }
                    transition={{ duration: 1.9, repeat: Infinity }}
                    style={{ transformOrigin: '252px 82px' }}
                  />
                </g>
              )}

              {/* SCENE 5: INSTITUT DE GESTION AGROPASTORALE (IGA) */}
              {unitId === 'iga' && (
                <g>
                  {/* Experimental Crop Plots (Dept 0: Agriculture) */}
                  <motion.g
                    animate={shouldReduce ? undefined : { scale: activeIdx === 0 ? [1, 1.05, 1] : 1 }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ transformOrigin: '155px 108px' }}
                  >
                    <polygon points="105,112 165,80 210,104 150,136" fill="#2D4F1E" stroke="#5DBB2F" strokeWidth="1.1" />
                    {[0, 1, 2].map((row) => (
                      <motion.line
                        key={row}
                        x1={118 + row * 12}
                        y1={110 + row * 6}
                        x2={166 + row * 12}
                        y2={84 + row * 6}
                        stroke="#5DBB2F"
                        strokeWidth="2.5"
                        strokeDasharray="4 4"
                        animate={shouldReduce ? undefined : { opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: activeIdx === 0 ? 1.2 : 2, delay: row * 0.25, repeat: Infinity }}
                      />
                    ))}
                  </motion.g>

                  {/* Silo & Agro-Logistics Hub (Dept 1: Économie Agropastorale) */}
                  <motion.g
                    animate={shouldReduce ? undefined : { y: activeIdx === 1 ? [-5, 2, -5] : 0 }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                  >
                    <rect x="228" y="72" width="22" height="36" rx="6" fill="#3F4F24" stroke="#F77F00" strokeWidth="1.2" />
                    <ellipse cx="239" cy="72" rx="11" ry="5" fill="#F77F00" fillOpacity="0.65" />
                  </motion.g>

                  {/* Rotating Solar Windmill (Dept 2: Zootechnie) */}
                  <line x1="152" y1="176" x2="152" y2="144" stroke="#E5E7EB" strokeWidth="1.8" />
                  <motion.g
                    animate={shouldReduce ? undefined : { rotate: 360 }}
                    transition={{ duration: activeIdx === 2 ? 2.4 : 5, repeat: Infinity, ease: 'linear' }}
                    style={{ transformOrigin: '152px 144px' }}
                  >
                    <line x1="152" y1="130" x2="152" y2="158" stroke="#5DBB2F" strokeWidth="1.8" />
                    <line x1="138" y1="144" x2="166" y2="144" stroke="#5DBB2F" strokeWidth="1.8" />
                  </motion.g>
                </g>
              )}

              {/* SCENE 6: CENTRE DE FORMATION CONTINUE (CFC) */}
              {unitId === 'cfc' && (
                <g>
                  {/* Cloud & Executive Training Towers */}
                  {[0, 1, 2].map((tower) => (
                    <motion.g
                      key={tower}
                      animate={
                        shouldReduce
                          ? undefined
                          : {
                              y: activeIdx === tower ? [-8, 3, -8] : [0, -2, 0],
                              scale: activeIdx === tower ? 1.07 : 1,
                            }
                      }
                      transition={{ duration: 2, delay: tower * 0.2, repeat: Infinity }}
                      style={{ transformOrigin: `${150 + tower * 52}px 132px` }}
                    >
                      <polygon
                        points={`${122 + tower * 52},${116 - tower * 8} ${150 + tower * 52},${100 - tower * 8} ${178 + tower * 52},${116 - tower * 8} ${150 + tower * 52},${132 - tower * 8}`}
                        fill={activeIdx === tower ? '#4C468A' : '#363263'}
                        stroke="#FFD42A"
                        strokeWidth="1.1"
                      />
                      <polygon
                        points={`${122 + tower * 52},${116 - tower * 8} ${150 + tower * 52},${132 - tower * 8} ${150 + tower * 52},${166} ${122 + tower * 52},${150}`}
                        fill="#232045"
                        stroke="#FFD42A"
                        strokeWidth="0.8"
                      />
                      <polygon
                        points={`${150 + tower * 52},${132 - tower * 8} ${178 + tower * 52},${116 - tower * 8} ${178 + tower * 52},${150} ${150 + tower * 52},${166}`}
                        fill="#191733"
                        stroke="#FFD42A"
                        strokeWidth="0.8"
                      />
                    </motion.g>
                  ))}
                </g>
              )}

              {/* Interactive Glowing Hotspot Pins for EVERY Department/Filière */}
              {departments.map((dept, idx) => {
                const preset = CAMERA_PRESETS[idx % CAMERA_PRESETS.length];
                const isActive = idx === activeIdx;
                return (
                  <g
                    key={dept}
                    onClick={() => onSelectDept(dept)}
                    className="cursor-pointer"
                    role="button"
                    aria-label={`Focaliser sur ${dept}`}
                  >
                    {isActive && !shouldReduce && (
                      <motion.circle
                        cx={preset.pinX}
                        cy={preset.pinY}
                        r="14"
                        fill={theme.accent}
                        fillOpacity="0.28"
                        animate={{ scale: [0.8, 1.55, 0.8], opacity: [0.85, 0.15, 0.85] }}
                        transition={{ duration: 1.7, repeat: Infinity }}
                        style={{ transformOrigin: `${preset.pinX}px ${preset.pinY}px` }}
                      />
                    )}
                    <circle
                      cx={preset.pinX}
                      cy={preset.pinY}
                      r={isActive ? 7 : 5}
                      fill={isActive ? theme.secondary : theme.accent}
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}
            </motion.svg>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive Bottom Filière Quick-Jump Strip */}
      <div className="relative z-20 px-4 py-3 bg-black/30 border-t border-white/10 flex items-center gap-2 overflow-x-auto">
        {departments.map((dept, idx) => {
          const active = dept === selectedDept;
          return (
            <button
              key={dept}
              type="button"
              onClick={() => onSelectDept(dept)}
              className={`px-2.5 py-1 rounded text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-white text-[#1C1917]'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              0{idx + 1}. {dept}
            </button>
          );
        })}
      </div>
    </div>
  );
};
