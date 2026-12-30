import React, { useEffect, useRef, useState } from 'react';
import { motion, PanInfo, useReducedMotion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';

type InvitationStage = 'sealed' | 'releasing' | 'opening' | 'open';

export const InvitationMessageSection: React.FC = () => {
  const [stage, setStage] = useState<InvitationStage>('sealed');
  const timers = useRef<number[]>([]);
  const reducedMotion = useReducedMotion();
  const opened = stage === 'opening' || stage === 'open';

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const releaseRibbon = () => {
    if (stage !== 'sealed') return;
    setStage('releasing');
    timers.current.push(window.setTimeout(() => setStage('opening'), reducedMotion ? 30 : 640));
    timers.current.push(window.setTimeout(() => setStage('open'), reducedMotion ? 120 : 1900));
  };

  const handleRibbonDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 10 || info.velocity.y > 90) releaseRibbon();
  };

  const brideInitial = weddingConfig.bride.shortName.charAt(0);
  const groomInitial = weddingConfig.groom.shortName.charAt(0);

  return (
    <section
      id="our-invitation"
      aria-label="Our Invitation"
      style={{ padding: '4.25rem 1.1rem 3.5rem', background: 'var(--bg-ivory)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}
    >
      <motion.div
        initial={{ y: 12 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        style={{ marginBottom: '2rem' }}
      >
        <h2 className="font-serif-luxury" style={{ margin: 0, fontSize: '2.1rem', fontWeight: 500, color: 'var(--plum-ink)' }}>
          Our <span className="font-script-luxury" style={{ fontSize: '2.55rem', color: 'var(--rose-deep)' }}>invitation</span>
        </h2>
      </motion.div>

      <div className={`ribbon-invitation-stage${opened ? ' ribbon-invitation-stage--open' : ''}`}>
        <article className="ribbon-invitation-paper paper-texture" aria-live="polite">
          <span aria-hidden="true" className="invitation-corner invitation-corner--tl" />
          <span aria-hidden="true" className="invitation-corner invitation-corner--tr" />
          <span aria-hidden="true" className="invitation-corner invitation-corner--bl" />
          <span aria-hidden="true" className="invitation-corner invitation-corner--br" />

          <div className="invitation-paper-greeting">
            <p className="font-serif-luxury invitation-greeting">{weddingConfig.invitation.greeting}</p>
            <p className="font-serif-luxury invitation-message">{weddingConfig.invitation.message}</p>
          </div>

          <div className="invitation-couple-row">
            <div className="invitation-person">
              <h3 className="font-serif-luxury invitation-person-name">{weddingConfig.bride.fullName}</h3>
              <p className="font-serif-luxury invitation-parents">
                Daughter of {weddingConfig.bride.parents.father} &amp; {weddingConfig.bride.parents.mother}
              </p>
            </div>
            <span aria-hidden="true" className="font-script-luxury invitation-ampersand">&amp;</span>
            <div className="invitation-person">
              <h3 className="font-serif-luxury invitation-person-name">{weddingConfig.groom.fullName}</h3>
              <p className="font-serif-luxury invitation-parents">
                Son of {weddingConfig.groom.parents.father} &amp; {weddingConfig.groom.parents.mother}
              </p>
            </div>
          </div>

          <div className="invitation-paper-closing">
            <span aria-hidden="true" className="invitation-gold-rule" />
            <p className="font-serif-luxury invitation-closing-lead">{weddingConfig.invitation.closingLead}</p>
            <p className="font-script-luxury invitation-closing-signoff">{weddingConfig.invitation.closingSignoff}</p>
          </div>
        </article>

        <motion.div
          className="invitation-envelope"
          aria-hidden="true"
          animate={{ opacity: opened ? 0 : 1 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.48, delay: opened && !reducedMotion ? 0.72 : 0 }}
        >
          <div className="invitation-envelope-back" />
          <motion.div
            className="invitation-envelope-pocket"
            animate={{ opacity: opened ? 0 : 1, y: opened ? 20 : 0 }}
            transition={{ duration: reducedMotion ? 0.12 : 0.72, delay: opened && !reducedMotion ? 0.32 : 0 }}
          />
          <motion.div
            className="invitation-envelope-flap"
            animate={{ rotateX: opened ? -178 : 0, opacity: opened ? 0.05 : 1 }}
            transition={{ duration: reducedMotion ? 0.12 : 1.1, ease: [0.32, 0.02, 0.16, 1] }}
          />
          <span className="invitation-envelope-edge invitation-envelope-edge--left" />
          <span className="invitation-envelope-edge invitation-envelope-edge--right" />
        </motion.div>

        <motion.div
          className="invitation-ribbon-wrap"
          aria-hidden="true"
          animate={stage === 'releasing' || opened ? 'away' : 'tied'}
          variants={{ tied: {}, away: {} }}
        >
          <motion.span className="invitation-ribbon-band invitation-ribbon-band--vertical" variants={{ tied: { y: 0, opacity: 1 }, away: { y: '115%', opacity: 0 } }} transition={{ duration: 0.72, ease: [0.3, 0.05, 0.2, 1] }} />
          <motion.span className="invitation-ribbon-band invitation-ribbon-band--left" variants={{ tied: { x: 0, opacity: 1 }, away: { x: '-110%', opacity: 0 } }} transition={{ duration: 0.65, ease: [0.3, 0.05, 0.2, 1] }} />
          <motion.span className="invitation-ribbon-band invitation-ribbon-band--right" variants={{ tied: { x: 0, opacity: 1 }, away: { x: '110%', opacity: 0 } }} transition={{ duration: 0.65, ease: [0.3, 0.05, 0.2, 1] }} />
          <motion.svg className="invitation-ribbon-bow" viewBox="0 0 220 140" fill="none" variants={{ tied: {}, away: {} }}>
            <defs>
              <linearGradient id="invitation-satin" x1="23" y1="12" x2="190" y2="130" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fff" /><stop offset=".28" stopColor="#f1ede8" /><stop offset=".56" stopColor="#fff" /><stop offset="1" stopColor="#d8d0c8" />
              </linearGradient>
              <linearGradient id="invitation-satin-highlight" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#fff" stopOpacity=".98" /><stop offset="1" stopColor="#d6cec6" stopOpacity=".28" />
              </linearGradient>
            </defs>
            <motion.g variants={{ tied: { x: 0, y: 0, rotate: 0, opacity: 1 }, away: { x: -78, y: 48, rotate: -18, opacity: 0 } }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
              <path d="M91 67C83 82 65 103 48 130l25-9 13 12 20-59M129 67c8 15 26 36 43 63l-25-9-13 12-20-59" fill="url(#invitation-satin)" stroke="#d2c8be" strokeWidth="1.3" strokeLinejoin="round" />
              <path d="M96 55C78 31 50 10 30 19 12 27 19 52 43 65c16 9 36 11 53 4M124 55c18-24 46-45 66-36 18 8 11 33-13 46-16 9-36 11-53 4" fill="url(#invitation-satin)" stroke="#d2c8be" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M89 57C69 42 48 32 36 34c-8 2-4 12 9 20 13 8 29 12 44 13M131 57c20-15 41-25 53-23 8 2 4 12-9 20-13 8-29 12-44 13" fill="url(#invitation-satin-highlight)" stroke="#fff" strokeWidth="1.2" />
              <path d="M90 48c-10-11-24-20-36-22M130 48c10-11 24-20 36-22" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
            </motion.g>
            <motion.rect x="91" y="49" width="38" height="35" rx="8" fill="url(#invitation-satin)" stroke="#d0c5bb" strokeWidth="1.5" variants={{ tied: { scale: 1, opacity: 1 }, away: { scale: 0.35, opacity: 0 } }} transition={{ duration: 0.3 }} />
          </motion.svg>
        </motion.div>

        <motion.button
          type="button"
          className="invitation-ribbon-trigger"
          drag={stage === 'sealed' ? 'y' : false}
          dragConstraints={{ top: 0, bottom: 56 }}
          dragElastic={0.15}
          onDragEnd={handleRibbonDragEnd}
          onClick={releaseRibbon}
          disabled={stage !== 'sealed'}
          aria-label={opened ? 'Invitation opened' : 'Pull or tap the satin ribbon to open the invitation'}
          animate={stage === 'releasing' || opened ? { y: 78, opacity: 0, scale: 0.8 } : { y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="invitation-ribbon-knot">
            <span className="font-serif-luxury">{brideInitial} <i>&amp;</i> {groomInitial}</span>
          </span>
        </motion.button>

        <motion.div
          className="invitation-ribbon-hint font-serif-luxury"
          animate={{ opacity: stage === 'sealed' ? 1 : 0, y: stage === 'sealed' ? 0 : 8 }}
          transition={{ duration: 0.25 }}
        >
          Pull the satin ribbon to unveil
        </motion.div>
      </div>
    </section>
  );
};
