import React from 'react';
import { motion, MotionStyle } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';

const panelStyle: MotionStyle = {
  width: 'min(100%, 370px)',
  margin: '0 auto',
  padding: '2.1rem 1.4rem',
  border: '1px solid rgba(193, 163, 119, 0.58)',
  borderRadius: '6px',
  background: 'linear-gradient(145deg, #fffdfa 0%, #f8f0e9 100%)',
  boxShadow: '0 12px 32px rgba(25, 8, 14, 0.14)',
  textAlign: 'center',
};

const sectionStyle: React.CSSProperties = {
  padding: '3.4rem 1.15rem',
  background: 'var(--bg-ivory)',
  textAlign: 'center',
};

const dividerStyle: React.CSSProperties = {
  width: '48px',
  height: '1px',
  margin: '1.15rem auto',
  background: 'linear-gradient(90deg, transparent, #b99b6b, transparent)',
};

const Reveal: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ y: 12, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    style={panelStyle}
  >
    {children}
  </motion.div>
);

export const CoupleBlessingSection: React.FC = () => (
  <section id="blessing" aria-label="A blessing for the couple" style={sectionStyle}>
    <Reveal>
      <div
        aria-hidden="true"
        style={{
          width: '42px',
          height: '42px',
          margin: '0 auto 1.2rem',
          display: 'grid',
          placeItems: 'center',
          border: '1px solid rgba(185, 155, 107, 0.72)',
          transform: 'rotate(45deg)',
          color: 'var(--gold-champagne)',
        }}
      >
        <span style={{ transform: 'rotate(-45deg)', fontSize: '0.8rem' }}>✦</span>
      </div>
      <h2
        className="font-serif-luxury"
        style={{ margin: 0, color: 'var(--rose-deep)', fontSize: '1.25rem', fontWeight: 500, letterSpacing: '0.11em', textTransform: 'uppercase' }}
      >
        A Blessing for the Couple
      </h2>
      <div aria-hidden="true" style={dividerStyle} />
      <p
        className="font-serif-luxury"
        style={{ margin: 0, color: '#a77e51', fontSize: '1.05rem', fontStyle: 'italic', lineHeight: 1.65 }}
      >
        Barakallahu lakuma, wa baraka &apos;alaykuma, wa jama&apos;a baynakuma fi khayr.
      </p>
      <p
        className="font-serif-luxury"
        style={{ margin: '1rem 0 0', color: 'var(--plum-muted)', fontSize: '0.98rem', lineHeight: 1.7 }}
      >
        “May Allah bless you both, shower you with His mercy, and unite you together in goodness.”
      </p>
    </Reveal>
  </section>
);

export const ClosingBlessingSection: React.FC = () => (
  <section id="closing-blessing" aria-label="With love and blessings" style={{ ...sectionStyle, paddingTop: '2rem' }}>
    <Reveal>
      <div
        aria-hidden="true"
        className="font-script-luxury"
        style={{ color: 'var(--rose-deep)', fontSize: '1.55rem', lineHeight: 1 }}
      >
        {weddingConfig.bride.shortName.charAt(0)} &amp; {weddingConfig.groom.shortName.charAt(0)}
      </div>
      <h2
        className="font-serif-luxury"
        style={{ margin: '0.8rem 0 0', color: 'var(--rose-deep)', fontSize: '1.25rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase' }}
      >
        With Love &amp; Blessings
      </h2>
      <div aria-hidden="true" style={dividerStyle} />
      <p
        className="font-serif-luxury"
        style={{ margin: 0, color: 'var(--plum-muted)', fontSize: '1rem', lineHeight: 1.75 }}
      >
        Thank you for sharing in our joy. We humbly ask for your prayers and good wishes as we begin our life together.
      </p>
      <p
        className="font-script-luxury"
        style={{ margin: '1.3rem 0 0', color: 'var(--plum-ink)', fontSize: '1.75rem', lineHeight: 1.35 }}
      >
        {weddingConfig.bride.shortName} &amp; {weddingConfig.groom.shortName}
      </p>
    </Reveal>
  </section>
);
