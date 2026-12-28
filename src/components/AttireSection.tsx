import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';

export const AttireSection: React.FC = () => {
  return (
    <section
      id="what-to-wear"
      aria-label="What to Wear"
      style={{
        padding: '3rem 1.35rem 3.5rem',
        background: 'linear-gradient(180deg, #f6ecf2 0%, #fcf8f4 100%)',
        textAlign: 'center',
      }}
    >
      <motion.div
        initial={{ y: 12 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        style={{
          maxWidth: '370px',
          margin: '0 auto',
        }}
      >
        <h2
          className="font-serif-luxury"
          style={{
            margin: '0 0 1.4rem',
            fontSize: '2.05rem',
            fontWeight: 500,
            color: 'var(--plum-ink)',
          }}
        >
          What to{' '}
          <span className="font-script-luxury" style={{ fontSize: '2.45rem', color: 'var(--rose-deep)' }}>
            wear
          </span>
        </h2>

        {/* Ornamental Floral & Silk Wreath Motif (matching reference 00:24) */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.35rem' }}
        >
          <svg width="110" height="110" viewBox="0 0 120 120" fill="none" aria-hidden="true">
            <circle cx="60" cy="60" r="44" stroke="rgba(201,164,103,0.45)" strokeWidth="1.2" strokeDasharray="3 4" />
            <circle cx="60" cy="60" r="34" stroke="rgba(185,117,141,0.5)" strokeWidth="1.5" />
            <circle cx="60" cy="60" r="24" fill="rgba(234,212,166,0.18)" stroke="rgba(201,164,103,0.55)" strokeWidth="1" />
            <circle cx="38" cy="24" r="9" fill="#f0c2d0" />
            <circle cx="82" cy="96" r="9" fill="#d9a5b3" />
            <circle cx="94" cy="36" r="6" fill="#ead4a6" />
            <circle cx="26" cy="84" r="6" fill="#d8cde6" />
          </svg>
        </motion.div>

        <p
          className="font-serif-luxury"
          style={{
            margin: '0 auto 1.4rem',
            fontSize: '1.04rem',
            lineHeight: 1.65,
            color: 'var(--plum-ink)',
            maxWidth: '330px',
          }}
        >
          {weddingConfig.attire.note}
        </p>

        {/* Soft Palette Swatches */}
        <div
          aria-label="Suggested soft pastel color palette"
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.65rem',
            flexWrap: 'wrap',
          }}
        >
          {weddingConfig.attire.swatches.map((swatch) => (
            <div
              key={swatch.name}
              title={swatch.name}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.3rem',
              }}
            >
              <span
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: swatch.hex,
                  border: '1.5px solid rgba(201, 164, 103, 0.55)',
                  boxShadow: '0 4px 10px rgba(71, 36, 56, 0.08)',
                }}
              />
              <span style={{ fontSize: '0.66rem', color: 'var(--plum-muted)' }}>{swatch.name}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
