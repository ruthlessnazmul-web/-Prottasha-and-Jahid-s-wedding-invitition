import React, { useEffect, useRef, useState } from 'react';
import { motion, PanInfo, useReducedMotion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';

interface OpeningCardProps {
  onOpen: () => void;
}

type CoverStage = 'sealed' | 'releasing' | 'opening';

export const OpeningCard: React.FC<OpeningCardProps> = ({ onOpen }) => {
  const [stage, setStage] = useState<CoverStage>('sealed');
  const started = useRef(false);
  const timers = useRef<number[]>([]);
  const reducedMotion = useReducedMotion();
  const isOpening = stage === 'opening';

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const releaseRibbon = () => {
    if (started.current) return;
    started.current = true;
    setStage('releasing');
    timers.current.push(window.setTimeout(() => setStage('opening'), reducedMotion ? 40 : 680));
    timers.current.push(window.setTimeout(onOpen, reducedMotion ? 260 : 2300));
  };

  const handleRibbonDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 10 || info.velocity.y > 90) releaseRibbon();
  };

  const brideInitial = weddingConfig.bride.shortName.charAt(0);
  const groomInitial = weddingConfig.groom.shortName.charAt(0);

  return (
    <section className="opening-screen" aria-label="Wedding invitation cover">
      <motion.div
        aria-hidden="true"
        className="opening-screen-glow"
        animate={{ opacity: isOpening ? 1 : 0.45, scale: isOpening ? 1 : 1.035 }}
        transition={{ duration: reducedMotion ? 0.1 : 1.2 }}
      />

      <div className={`opening-envelope-scene${isOpening ? ' opening-envelope-scene--opening' : ''}`}>
        <motion.article
          className="opening-invitation-sheet paper-texture"
          animate={isOpening ? { y: '-2%', scale: 1, opacity: 1 } : { y: 0, scale: 0.98, opacity: 0.96 }}
          transition={{ duration: reducedMotion ? 0.12 : 1.35, delay: isOpening && !reducedMotion ? 0.2 : 0, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="opening-paper-frame" aria-hidden="true" />
          <div className="opening-paper-header">
            <span className="opening-gold-diamond" aria-hidden="true">✧</span>
            <p className="font-serif-luxury">Wedding invitation</p>
          </div>
          <div className="opening-paper-names">
            <p className="font-serif-luxury opening-together">Together with their families</p>
            <h1 className="font-script-luxury">{weddingConfig.bride.fullName}</h1>
            <span className="font-script-luxury opening-paper-amp">&amp;</span>
            <h2 className="font-script-luxury">{weddingConfig.groom.fullName}</h2>
          </div>
          <div className="opening-paper-footer">
            <span aria-hidden="true" />
            <p className="font-serif-luxury">{weddingConfig.date.display}</p>
            <p className="font-serif-luxury">{weddingConfig.venue.shortLocation}</p>
          </div>
        </motion.article>

        <motion.div
          className="opening-envelope"
          aria-hidden="true"
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.48, delay: isOpening && !reducedMotion ? 0.72 : 0 }}
        >
          <div className="opening-envelope-back" />
          <motion.div
            className="opening-envelope-pocket"
            animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? 18 : 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.78, delay: isOpening && !reducedMotion ? 0.42 : 0 }}
          />
          <motion.div
            className="opening-envelope-flap"
            animate={{ rotateX: isOpening ? -179 : 0, opacity: isOpening ? 0.05 : 1 }}
            transition={{ duration: reducedMotion ? 0.1 : 1.15, ease: [0.32, 0.02, 0.16, 1] }}
          />
          <span className="opening-envelope-edge opening-envelope-edge--left" />
          <span className="opening-envelope-edge opening-envelope-edge--right" />
        </motion.div>

        <motion.div
          className="opening-ribbon-wrap"
          aria-hidden="true"
          animate={stage === 'releasing' || isOpening ? 'away' : 'tied'}
          variants={{ tied: {}, away: {} }}
        >
          <motion.span className="opening-ribbon-band opening-ribbon-band--vertical" variants={{ tied: { y: 0, opacity: 1 }, away: { y: '120%', opacity: 0 } }} transition={{ duration: 0.75, ease: [0.3, 0.05, 0.2, 1] }} />
          <motion.span className="opening-ribbon-band opening-ribbon-band--left" variants={{ tied: { x: 0, opacity: 1 }, away: { x: '-110%', opacity: 0 } }} transition={{ duration: 0.68, ease: [0.3, 0.05, 0.2, 1] }} />
          <motion.span className="opening-ribbon-band opening-ribbon-band--right" variants={{ tied: { x: 0, opacity: 1 }, away: { x: '110%', opacity: 0 } }} transition={{ duration: 0.68, ease: [0.3, 0.05, 0.2, 1] }} />
          <motion.svg className="opening-ribbon-bow" viewBox="0 0 220 140" fill="none">
            <defs>
              <linearGradient id="opening-satin" x1="23" y1="12" x2="190" y2="130" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fff" /><stop offset=".28" stopColor="#f1ede8" /><stop offset=".56" stopColor="#fff" /><stop offset="1" stopColor="#d8d0c8" />
              </linearGradient>
              <linearGradient id="opening-satin-highlight" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#fff" stopOpacity=".98" /><stop offset="1" stopColor="#d6cec6" stopOpacity=".28" />
              </linearGradient>
            </defs>
            <motion.g variants={{ tied: { x: 0, y: 0, rotate: 0, opacity: 1 }, away: { x: 84, y: -55, rotate: 22, opacity: 0 } }} transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}>
              <path d="M91 67C83 82 65 103 48 130l25-9 13 12 20-59M129 67c8 15 26 36 43 63l-25-9-13 12-20-59" fill="url(#opening-satin)" stroke="#d2c8be" strokeWidth="1.3" strokeLinejoin="round" />
              <path d="M96 55C78 31 50 10 30 19 12 27 19 52 43 65c16 9 36 11 53 4M124 55c18-24 46-45 66-36 18 8 11 33-13 46-16 9-36 11-53 4" fill="url(#opening-satin)" stroke="#d2c8be" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M89 57C69 42 48 32 36 34c-8 2-4 12 9 20 13 8 29 12 44 13M131 57c20-15 41-25 53-23 8 2 4 12-9 20-13 8-29 12-44 13" fill="url(#opening-satin-highlight)" stroke="#fff" strokeWidth="1.2" />
              <path d="M90 48c-10-11-24-20-36-22M130 48c10-11 24-20 36-22" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
            </motion.g>
            <motion.rect x="91" y="49" width="38" height="35" rx="8" fill="url(#opening-satin)" stroke="#d0c5bb" strokeWidth="1.5" variants={{ tied: { scale: 1, opacity: 1 }, away: { scale: 0.35, opacity: 0 } }} transition={{ duration: 0.3 }} />
          </motion.svg>
        </motion.div>

        <motion.button
          type="button"
          className="opening-ribbon-trigger"
          drag={stage === 'sealed' ? 'y' : false}
          dragConstraints={{ top: 0, bottom: 58 }}
          dragElastic={0.15}
          onDragEnd={handleRibbonDragEnd}
          onClick={releaseRibbon}
          disabled={stage !== 'sealed'}
          aria-label="Pull or tap the satin ribbon to open the wedding invitation"
          animate={stage === 'releasing' || isOpening ? { y: 82, opacity: 0, scale: 0.8 } : { y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.56, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="opening-ribbon-knot"><span className="font-serif-luxury">{brideInitial} <i>&amp;</i> {groomInitial}</span></span>
        </motion.button>

        <motion.p
          className="opening-ribbon-hint font-serif-luxury"
          animate={{ opacity: stage === 'sealed' ? 1 : 0, y: stage === 'sealed' ? 0 : 8 }}
          transition={{ duration: 0.25 }}
        >
          Pull the satin ribbon to unveil
        </motion.p>
      </div>
    </section>
  );
};
