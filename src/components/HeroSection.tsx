import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

interface HeroSectionProps {
  onScrollToInvitation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onScrollToInvitation }) => {
  return (
    <section
      id="hero"
      aria-label="Wedding Invitation Hero"
      style={{
        position: 'relative',
        minHeight: '100dvh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden',
        padding: '1.8rem 1.4rem 1.5rem',
        background: 'radial-gradient(ellipse at 50% 25%, #fffdfa 0%, #faf4ef 72%, #f4eae4 100%)',
        textAlign: 'center',
      }}
    >
      <div aria-hidden="true" style={{ position: 'absolute', inset: '14px', border: '1px solid rgba(201,164,103,0.55)', borderRadius: '3px', pointerEvents: 'none' }} />
      <div aria-hidden="true" style={{ position: 'absolute', inset: '21px 22px', border: '1px dashed rgba(169,91,99,0.35)', borderRadius: '2px', pointerEvents: 'none' }} />
      <div aria-hidden="true" style={{ position: 'absolute', top: '15px', bottom: '15px', left: '15px', width: '11px', background: 'repeating-linear-gradient(180deg, rgba(164,76,91,0.13) 0 9px, transparent 9px 16px)', borderRight: '1px solid rgba(201,164,103,0.45)', pointerEvents: 'none' }} />
      <div aria-hidden="true" style={{ position: 'absolute', top: '15px', bottom: '15px', right: '15px', width: '11px', background: 'repeating-linear-gradient(180deg, rgba(164,76,91,0.13) 0 9px, transparent 9px 16px)', borderLeft: '1px solid rgba(201,164,103,0.45)', pointerEvents: 'none' }} />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '390px', padding: '0.55rem 0.4rem 0' }}
      >
        <p className="font-serif-luxury" style={{ margin: '0 0 0.65rem', color: 'var(--rose-deep)', fontSize: '1.05rem', fontStyle: 'italic' }}>
          Together with Their Families
        </p>
        <h1 className="font-script-luxury" style={{ margin: 0, color: '#7f263d', fontSize: 'clamp(2.1rem, 8vw, 2.8rem)', fontWeight: 400, lineHeight: 1.12 }}>
          {weddingConfig.bride.fullName}
        </h1>
        <p className="font-script-luxury" style={{ margin: '0.15rem 0', color: 'var(--gold-champagne)', fontSize: '2rem', lineHeight: 1 }}>&amp;</p>
        <h2 className="font-script-luxury" style={{ margin: 0, color: '#7f263d', fontSize: 'clamp(2.05rem, 7.4vw, 2.65rem)', fontWeight: 400, lineHeight: 1.1 }}>
          {weddingConfig.groom.fullName}
        </h2>
        <div aria-hidden="true" style={{ height: '1px', maxWidth: '250px', margin: '1rem auto 0.45rem', background: 'linear-gradient(90deg, transparent, #c8a66d, transparent)' }} />
        <p className="font-serif-luxury" style={{ margin: 0, color: '#8b3048', fontSize: '0.84rem', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
          {weddingConfig.date.display}
        </p>
        <p className="font-serif-luxury" style={{ margin: '0.42rem 0 0', color: 'var(--plum-muted)', fontSize: '0.94rem', fontStyle: 'italic' }}>
          {weddingConfig.date.dayOfWeek} · {weddingConfig.venue.shortLocation}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: 'relative', zIndex: 1, margin: '0.1rem 0 0.3rem', width: '100%' }}
      >
        <img
          src="images/hero-couple-reference.png"
          alt="An elegant illustration of a bride and groom beneath a wedding arch"
          style={{ width: 'min(72vw, 300px)', height: 'auto', display: 'block', margin: '0 auto', filter: 'drop-shadow(0 10px 18px rgba(88, 43, 48, 0.08))' }}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.45 }}
        style={{ position: 'relative', zIndex: 1, marginTop: 'auto', paddingBottom: '0.2rem' }}
      >
        <p className="font-serif-luxury" style={{ margin: '0 0 0.28rem', color: 'var(--gold-champagne)', fontSize: '0.78rem', letterSpacing: '0.24em', textTransform: 'uppercase' }}>
          Wedding Venue
        </p>
        <p className="font-serif-luxury" style={{ margin: 0, maxWidth: '320px', color: 'var(--plum-ink)', fontSize: '1.02rem', lineHeight: 1.45 }}>
          {weddingConfig.venue.name}<br />{weddingConfig.venue.location}
        </p>
        <button
          type="button"
          onClick={onScrollToInvitation}
          style={{ marginTop: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '0.38rem', padding: '0.4rem 0.85rem', border: 0, background: 'transparent', color: '#8b3048', fontFamily: 'var(--font-serif)', fontSize: '0.78rem', letterSpacing: '0.2em', textTransform: 'uppercase', cursor: 'pointer' }}
        >
          <span>Scroll to explore</span><ChevronDown size={14} />
        </button>
      </motion.div>
    </section>
  );
};
