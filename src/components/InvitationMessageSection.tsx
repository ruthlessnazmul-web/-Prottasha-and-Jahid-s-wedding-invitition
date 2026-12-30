import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';

export const InvitationMessageSection: React.FC = () => {
  const [isBookOpen, setIsBookOpen] = useState(false);

  return (
    <section
      id="our-invitation"
      aria-label="Our Invitation"
      style={{
        padding: '4.25rem 1.25rem 3.5rem',
        background: 'var(--bg-ivory)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Section Heading */}
      <motion.div
        initial={{ y: 12 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        style={{ marginBottom: '2rem' }}
      >
        <h2
          className="font-serif-luxury"
          style={{
            margin: 0,
            fontSize: '2.1rem',
            fontWeight: 500,
            color: 'var(--plum-ink)',
          }}
        >
          Our{' '}
          <span className="font-script-luxury" style={{ fontSize: '2.55rem', color: 'var(--rose-deep)' }}>
            invitation
          </span>
        </h2>
      </motion.div>

      {/* 3D Book-Opening Container (matches video 00:06.0 -> 00:07.0) */}
      <motion.div
        initial={{ y: 14 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        onViewportEnter={() => {
          window.setTimeout(() => setIsBookOpen(true), 450);
        }}
        onClick={() => setIsBookOpen((prev) => !prev)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') setIsBookOpen((prev) => !prev);
        }}
        aria-label={isBookOpen ? 'Close invitation card' : 'Open invitation card'}
        style={{
          position: 'relative',
          maxWidth: '390px',
          margin: '0 auto',
          perspective: '1400px',
          cursor: 'pointer',
        }}
      >
        {/* Inner Ivory Invitation Page */}
        <div
          className="paper-texture"
          style={{
            borderRadius: '14px',
            border: '1.5px solid rgba(201, 164, 103, 0.55)',
            boxShadow: '0 18px 46px rgba(71, 36, 56, 0.16)',
            padding: '2.15rem 1.3rem 2rem',
            position: 'relative',
            overflow: 'hidden',
            minHeight: '360px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Decorative gold corner brackets */}
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              width: '28px',
              height: '28px',
              borderTop: '1.5px solid var(--gold-champagne)',
              borderLeft: '1.5px solid var(--gold-champagne)',
              borderTopLeftRadius: '6px',
            }}
          />
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              width: '28px',
              height: '28px',
              borderTop: '1.5px solid var(--gold-champagne)',
              borderRight: '1.5px solid var(--gold-champagne)',
              borderTopRightRadius: '6px',
            }}
          />
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '10px',
              left: '10px',
              width: '28px',
              height: '28px',
              borderBottom: '1.5px solid var(--gold-champagne)',
              borderLeft: '1.5px solid var(--gold-champagne)',
              borderBottomLeftRadius: '6px',
            }}
          />
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '10px',
              right: '10px',
              width: '28px',
              height: '28px',
              borderBottom: '1.5px solid var(--gold-champagne)',
              borderRight: '1.5px solid var(--gold-champagne)',
              borderBottomRightRadius: '6px',
            }}
          />

          <div>
            <p
              className="font-serif-luxury"
              style={{
                margin: '0 0 0.65rem',
                fontSize: '1.12rem',
                fontStyle: 'italic',
                color: 'var(--rose-deep)',
              }}
            >
              {weddingConfig.invitation.greeting}
            </p>

            <p
              className="font-serif-luxury"
              style={{
                margin: '0 0 1.35rem',
                fontSize: '1rem',
                lineHeight: 1.62,
                color: 'var(--plum-ink)',
              }}
            >
              {weddingConfig.invitation.message}
            </p>
          </div>

          {/* Side-by-Side Couple Presentation (matches video 00:07.0) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              alignItems: 'start',
              gap: '0.45rem',
              margin: '0.2rem 0 1.25rem',
            }}
          >
            <div>
              <h3
                className="font-serif-luxury"
                style={{
                  margin: 0,
                  fontSize: '1.15rem',
                  fontWeight: 600,
                  color: 'var(--plum-ink)',
                  lineHeight: 1.2,
                }}
              >
                {weddingConfig.bride.fullName}
              </h3>
              <p
                className="font-serif-luxury"
                style={{
                  margin: '0.35rem 0 0',
                  fontSize: '0.8rem',
                  fontStyle: 'italic',
                  color: 'var(--plum-muted)',
                  lineHeight: 1.35,
                }}
              >
                Daughter of {weddingConfig.bride.parents.father} &amp; {weddingConfig.bride.parents.mother}
              </p>
            </div>

            <span
              className="font-script-luxury"
              style={{
                fontSize: '2rem',
                color: 'var(--rose-deep)',
                lineHeight: 1,
                paddingTop: '0.35rem',
              }}
            >
              &amp;
            </span>

            <div>
              <h3
                className="font-serif-luxury"
                style={{
                  margin: 0,
                  fontSize: '1.15rem',
                  fontWeight: 600,
                  color: 'var(--plum-ink)',
                  lineHeight: 1.2,
                }}
              >
                {weddingConfig.groom.fullName}
              </h3>
              <p
                className="font-serif-luxury"
                style={{
                  margin: '0.35rem 0 0',
                  fontSize: '0.8rem',
                  fontStyle: 'italic',
                  color: 'var(--plum-muted)',
                  lineHeight: 1.35,
                }}
              >
                Son of {weddingConfig.groom.parents.father} &amp; {weddingConfig.groom.parents.mother}
              </p>
            </div>
          </div>

          {/* Closing */}
          <div>
            <div
              aria-hidden="true"
              style={{
                width: '76px',
                height: '1px',
                margin: '0 auto 0.75rem',
                background: 'linear-gradient(90deg, transparent, var(--gold-champagne), transparent)',
              }}
            />
            <p
              className="font-serif-luxury"
              style={{
                margin: 0,
                fontSize: '0.9rem',
                fontStyle: 'italic',
                color: 'var(--plum-muted)',
              }}
            >
              {weddingConfig.invitation.closingLead}
            </p>
            <p
              className="font-script-luxury"
              style={{
                margin: '0.15rem 0 0',
                fontSize: '1.55rem',
                color: 'var(--plum-ink)',
              }}
            >
              {weddingConfig.invitation.closingSignoff}
            </p>
          </div>
        </div>

        {/* Paper cover swings open from the spine like a book. */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ rotateY: isBookOpen ? -158 : 0, opacity: isBookOpen ? 0.16 : 1 }}
          transition={{ duration: 1.25, ease: [0.45, 0.02, 0.2, 1] }}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 5,
            display: 'grid',
            placeItems: 'center',
            overflow: 'hidden',
            borderRadius: '14px',
            border: '1px solid rgba(168, 139, 106, 0.48)',
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.84), transparent 60%), linear-gradient(145deg, #fffdfa 0%, #fbf5f1 100%)',
            boxShadow: '0 14px 34px rgba(71, 53, 45, 0.08)',
            pointerEvents: 'none',
            transformOrigin: 'left center',
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden',
            willChange: 'transform',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '11px',
              border: '1px solid rgba(168, 139, 106, 0.24)',
              borderRadius: '8px',
            }}
          />
          <div style={{ position: 'relative', display: 'grid', justifyItems: 'center', gap: '0.75rem' }}>
            <div
              className="font-serif-luxury"
              style={{
                width: '58px',
                height: '58px',
                display: 'grid',
                placeItems: 'center',
                border: '1px solid rgba(160, 126, 91, 0.62)',
                borderRadius: '50%',
                background: 'linear-gradient(145deg, #f5e9e2, #ead8cf)',
                color: '#715247',
                fontSize: '0.78rem',
                boxShadow: '0 4px 12px rgba(83, 59, 47, 0.1), inset 0 1px 2px rgba(255,255,255,0.85)',
              }}
            >
              P &amp; J
            </div>
            <p
              className="font-serif-luxury"
              style={{ margin: 0, color: '#82736a', fontSize: '0.75rem', fontStyle: 'italic', letterSpacing: '0.03em' }}
            >
              Tap to read the invitation
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
