import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Check } from 'lucide-react';
import { weddingConfig, CelebrationEvent } from '../config/weddingConfig';
import { downloadWeddingIcs } from './SaveTheDateSection';

const CelebrationCard: React.FC<{ event: CelebrationEvent }> = ({ event }) => {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    downloadWeddingIcs();
    setAdded(true);
    window.setTimeout(() => setAdded(false), 3000);
  };

  return (
    <motion.article
      initial={{ y: 12, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{
        maxWidth: '350px',
        margin: '0 auto',
        padding: '1.8rem 1.4rem 1.65rem',
        border: '1px solid rgba(168, 139, 106, 0.38)',
        borderRadius: '5px',
        background: 'linear-gradient(145deg, #fffdfa, #faf6f2)',
        boxShadow: '0 12px 32px rgba(66, 50, 44, 0.07)',
      }}
    >
      <div
        aria-hidden="true"
        style={{ width: '34px', height: '1px', margin: '0 auto 1rem', background: 'var(--gold-champagne)' }}
      />
      <h3
        className="font-serif-luxury"
        style={{ margin: '0 0 0.5rem', color: 'var(--plum-ink)', fontSize: '1.65rem', fontWeight: 500 }}
      >
        {event.title}
      </h3>
      <p
        className="font-serif-luxury"
        style={{ margin: '0 0 1.2rem', color: 'var(--rose-deep)', fontSize: '0.86rem', letterSpacing: '0.04em' }}
      >
        {event.dateLabel}{event.timeLabel ? ` · ${event.timeLabel}` : ''}
      </p>
      <div aria-hidden="true" style={{ height: '1px', background: 'rgba(168, 139, 106, 0.24)' }} />
      <p
        className="font-serif-luxury"
        style={{ margin: '1.15rem 0 0.35rem', color: 'var(--plum-ink)', fontSize: '1rem', fontWeight: 600 }}
      >
        {event.venue}
      </p>
      <p
        className="font-serif-luxury"
        style={{ margin: '0 auto 1.2rem', maxWidth: '280px', color: 'var(--plum-muted)', fontSize: '0.92rem', lineHeight: 1.55 }}
      >
        {event.description}
      </p>
      <motion.button
        type="button"
        onClick={handleAdd}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.45rem',
          padding: '0.55rem 1rem',
          border: '1px solid rgba(168, 139, 106, 0.48)',
          borderRadius: '3px',
          background: 'rgba(255, 253, 250, 0.86)',
          color: 'var(--plum-ink)',
          fontFamily: 'var(--font-serif)',
          fontSize: '0.88rem',
          cursor: 'pointer',
        }}
      >
        {added ? <Check size={14} color="var(--rose-deep)" /> : <CalendarPlus size={14} color="var(--rose-deep)" />}
        <span>{added ? 'Saved to calendar' : 'Add to calendar'}</span>
      </motion.button>
    </motion.article>
  );
};

export const CelebrationsSection: React.FC = () => {
  const activeCelebrations = weddingConfig.celebrations.filter((celebration) => celebration.enabled);

  return (
    <section
      id="celebrations"
      aria-label="The Celebration"
      style={{
        padding: '3.25rem 1.35rem 3.5rem',
        background: 'var(--bg-ivory)',
        textAlign: 'center',
      }}
    >
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: '1.4rem' }}
      >
        <h2
          className="font-serif-luxury"
          style={{ margin: 0, fontSize: '2rem', fontWeight: 500, color: 'var(--plum-ink)' }}
        >
          The Celebration
        </h2>
      </motion.div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {activeCelebrations.map((event) => <CelebrationCard key={event.id} event={event} />)}
      </div>
    </section>
  );
};
