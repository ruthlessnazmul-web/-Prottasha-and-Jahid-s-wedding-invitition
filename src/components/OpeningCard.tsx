import React, { useEffect, useRef, useState } from 'react';
import { motion, PanInfo } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';

interface OpeningCardProps {
  onOpen: () => void;
}

export const OpeningCard: React.FC<OpeningCardProps> = ({ onOpen }) => {
  const [stage, setStage] = useState<'sealed' | 'pulling' | 'opening'>('sealed');
  const hasStarted = useRef(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const openInvitation = () => {
    if (hasStarted.current) return;
    hasStarted.current = true;
    setStage('pulling');
    timers.current.push(window.setTimeout(() => setStage('opening'), 280));
    timers.current.push(window.setTimeout(onOpen, 1250));
  };

  const handleSealDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 14 || info.velocity.y > 100) openInvitation();
  };

  return (
    <section
      aria-label="Wedding invitation cover"
      style={{
        position: 'relative',
        minHeight: '100dvh',
        width: '100%',
        padding: '24px 18px',
        display: 'grid',
        placeItems: 'center',
        overflow: 'hidden',
        perspective: '1500px',
        background: 'radial-gradient(ellipse at 50% 20%, #fffdfa 0%, #fbf7f2 70%, #f4ede7 100%)',
        userSelect: 'none',
      }}
    >
      <motion.div
        aria-hidden="true"
        initial={false}
          animate={{ opacity: stage === 'opening' ? 1 : 0, scale: stage === 'opening' ? 1 : 1.035 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 50% 30%, #fffdfa 0%, #f9f3ee 58%, #efe5de 100%)',
          pointerEvents: 'none',
        }}
      />

      <motion.div
        initial={false}
        animate={
              stage === 'opening'
            ? { opacity: 0, rotateY: -112, x: -28, scale: 0.97 }
            : { opacity: 1, rotateY: 0, x: 0, scale: 1 }
        }
        transition={
          stage === 'opening'
            ? { duration: 1.05, ease: [0.35, 0.02, 0.2, 1] }
            : { duration: stage === 'pulling' ? 0.22 : 0.35, ease: 'easeOut' }
        }
        style={{
          position: 'relative',
          width: 'min(100%, 340px)',
          height: 'min(700px, calc(100dvh - 48px))',
          minHeight: 'min(520px, calc(100dvh - 48px))',
          padding: 'clamp(28px, 6vh, 52px) 22px 26px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          textAlign: 'center',
          overflow: 'hidden',
          transformOrigin: 'left center',
          transformStyle: 'preserve-3d',
          backfaceVisibility: 'hidden',
          border: '1px solid rgba(168, 139, 106, 0.42)',
          borderRadius: '8px',
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.8), transparent 58%), linear-gradient(145deg, #fffdfa 0%, #fcf7f3 52%, #f8f0ec 100%)',
          boxShadow: '0 22px 60px rgba(73, 51, 44, 0.09), inset 0 0 0 5px rgba(255,255,255,0.45)',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '11px',
            border: '1px solid rgba(168, 139, 106, 0.24)',
            borderRadius: '4px',
            pointerEvents: 'none',
          }}
        />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <p
            className="font-serif-luxury"
            style={{
              margin: 0,
              color: '#806b5c',
              fontSize: '0.7rem',
              fontWeight: 500,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
            }}
          >
            Wedding invitation
          </p>
          <div
            aria-hidden="true"
            style={{
              width: '44px',
              height: '1px',
              margin: '18px auto 0',
              background: 'linear-gradient(90deg, transparent, #b79a75, transparent)',
            }}
          />
        </div>

        <div style={{ position: 'relative', zIndex: 1, width: '100%' }}>
          <p
            className="font-serif-luxury"
            style={{
              margin: '0 0 1.15rem',
              color: '#887467',
              fontSize: '0.74rem',
              letterSpacing: '0.11em',
              textTransform: 'uppercase',
            }}
          >
            Together with their families
          </p>
          <h1
            className="font-script-luxury"
            style={{
              margin: '0.05rem 0',
              color: '#493637',
              fontSize: 'clamp(1.75rem, 6.5vw, 2.2rem)',
              fontWeight: 400,
              lineHeight: 1.12,
            }}
          >
            {weddingConfig.bride.fullName}
          </h1>
          <p
            className="font-script-luxury"
            style={{ margin: '0.05rem 0', color: '#a47b6b', fontSize: '2rem', lineHeight: 1.1 }}
          >
            &amp;
          </p>
          <h2
            className="font-script-luxury"
            style={{
              margin: '0.05rem 0 1.25rem',
              color: '#493637',
              fontSize: 'clamp(1.75rem, 6.5vw, 2.2rem)',
              fontWeight: 400,
              lineHeight: 1.12,
            }}
          >
            {weddingConfig.groom.fullName}
          </h2>
        </div>

        <div style={{ position: 'relative', zIndex: 1, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6rem' }}>
          <motion.button
            type="button"
            drag={stage === 'sealed' ? 'y' : false}
            dragConstraints={{ top: 0, bottom: 44 }}
            dragElastic={0.18}
            onDragEnd={handleSealDragEnd}
            onClick={openInvitation}
            aria-label="Pull the ribbon to open the invitation"
            animate={
              stage === 'pulling'
                ? { y: 19, scaleX: 0.92, scaleY: 0.84, rotate: 1.4 }
                : stage === 'opening'
                  ? { y: 42, scaleX: 1.12, scaleY: 0.86, opacity: 0 }
                  : { y: 0, scaleX: 1, scaleY: 1, rotate: 0, opacity: 1 }
            }
            transition={{ duration: stage === 'pulling' ? 0.24 : 0.38, ease: [0.22, 1, 0.36, 1] }}
            whileHover={stage === 'sealed' ? { scale: 1.035 } : undefined}
            whileTap={stage === 'sealed' ? { scale: 0.97 } : undefined}
            style={{
              position: 'relative',
              width: 'calc(100% + 44px)',
              marginInline: '-22px',
              height: '126px',
              display: 'grid',
              placeItems: 'center',
              padding: 0,
              border: 'none',
              background: 'transparent',
              cursor: 'grab',
              touchAction: 'none',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: '50%',
                height: '36px',
                transform: 'translateY(-50%)',
                borderTop: '1px solid rgba(255,231,226,0.82)',
                borderBottom: '2px solid rgba(54, 15, 29, 0.56)',
                background: 'linear-gradient(180deg, #a84b61 0%, #84263f 35%, #641b34 72%, #92334d 100%)',
                boxShadow: '0 6px 14px rgba(62, 21, 34, 0.26)',
              }}
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 220 140"
              width="224"
              height="142"
              fill="none"
              style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }}
            >
              <defs>
                <linearGradient id="opening-ribbon" x1="25" y1="8" x2="186" y2="128" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#d58a98" />
                  <stop offset="0.26" stopColor="#a84b61" />
                  <stop offset="0.58" stopColor="#78253f" />
                  <stop offset="1" stopColor="#4f1429" />
                </linearGradient>
                <linearGradient id="opening-ribbon-highlight" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#fff8f4" stopOpacity="0.86" />
                  <stop offset="1" stopColor="#f4d8d3" stopOpacity="0.08" />
                </linearGradient>
              </defs>
              {/* Two soft, notched tails fall from the horizontal bow. */}
              <path d="M91 67C83 82 65 103 48 130l25-9 13 12 20-59M129 67c8 15 26 36 43 63l-25-9-13 12-20-59" fill="url(#opening-ribbon)" stroke="#7b3042" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M89 72c-7 15-21 31-34 47M131 72c7 15 21 31 34 47" stroke="url(#opening-ribbon-highlight)" strokeWidth="3" strokeLinecap="round" />
              {/* Broad satin loops with a folded inner crease. */}
              <path d="M96 55C78 31 50 10 30 19 12 27 19 52 43 65c16 9 36 11 53 4M124 55c18-24 46-45 66-36 18 8 11 33-13 46-16 9-36 11-53 4" fill="url(#opening-ribbon)" stroke="#7b3042" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M89 57C69 42 48 32 36 34c-8 2-4 12 9 20 13 8 29 12 44 13M131 57c20-15 41-25 53-23 8 2 4 12-9 20-13 8-29 12-44 13" fill="url(#opening-ribbon-highlight)" stroke="#f4d8d3" strokeOpacity="0.72" strokeWidth="1.3" />
              <path d="M90 48c-10-11-24-20-36-22M130 48c10-11 24-20 36-22" stroke="#fff5f0" strokeOpacity="0.68" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
            <span
              style={{
                position: 'relative',
                zIndex: 1,
                width: '62px',
                height: '54px',
                display: 'grid',
                placeItems: 'center',
                border: '2px solid rgba(163, 122, 95, 0.82)',
                borderRadius: '18px',
                outline: '4px solid rgba(255,255,255,0.72)',
                background: 'linear-gradient(145deg, #fffdfa, #f0e3dc)',
                color: '#6d293d',
                boxShadow: '0 4px 14px rgba(62, 21, 34, 0.2), inset 0 1px 2px rgba(255,255,255,0.9)',
                fontFamily: 'var(--font-serif)',
                fontSize: '0.82rem',
                letterSpacing: '0.04em',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.16rem' }}>
                P <span style={{ color: '#9b6d63' }}>&amp;</span> J
              </span>
            </span>
          </motion.button>
          <p
            className="font-serif-luxury"
            style={{ margin: 0, color: '#84766d', fontSize: '0.72rem', fontStyle: 'italic', letterSpacing: '0.03em' }}
          >
            Pull the ribbon to open
          </p>
        </div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div
            aria-hidden="true"
            style={{ width: '30px', height: '1px', margin: '0 auto 0.85rem', background: '#b79a75' }}
          />
          <p
            className="font-serif-luxury"
            style={{ margin: 0, color: '#77685e', fontSize: '0.88rem', letterSpacing: '0.04em' }}
          >
            {weddingConfig.date.display}
          </p>
          <p
            className="font-serif-luxury"
            style={{ margin: '0.4rem 0 0', color: '#8b7a70', fontSize: '0.78rem' }}
          >
            {weddingConfig.venue.shortLocation}
          </p>
        </div>
      </motion.div>
    </section>
  );
};
