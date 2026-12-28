import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, RotateCcw, CheckCircle2 } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

interface RsvpSectionProps {
  onReplay: () => void;
}

export const RsvpSection: React.FC<RsvpSectionProps> = ({ onReplay }) => {
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const isLiveEndpoint = Boolean(weddingConfig.rsvp.endpointUrl);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setError('Please enter your name.');
      return;
    }
    setError('');
    setSubmitting(true);

    try {
      if (isLiveEndpoint) {
        const res = await fetch(weddingConfig.rsvp.endpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            guestName: guestName.trim(),
            attending,
            guestCount: attending === 'yes' ? guestCount : 0,
            message: message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
      }
      setSubmitted(true);
    } catch {
      setError('Could not send your reply right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      aria-label="RSVP"
      style={{
        background: 'linear-gradient(180deg, #f7f1ee 0%, #fcfaf7 100%)',
        padding: '3.25rem 1.25rem 1.5rem',
        textAlign: 'center',
        position: 'relative',
      }}
    >
      <motion.div
        initial={{ y: 12 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        style={{ marginBottom: '1.5rem' }}
      >
        <h2
          className="font-serif-luxury"
          style={{
            margin: 0,
            fontSize: '2.15rem',
            fontWeight: 500,
            color: 'var(--plum-ink)',
          }}
        >
          Your{' '}
          <span className="font-script-luxury" style={{ fontSize: '2.6rem', color: 'var(--rose-deep)' }}>
            reply
          </span>
        </h2>
        <p
          className="font-serif-luxury"
          style={{
            margin: '0.35rem 0 0',
            fontSize: '0.94rem',
            fontStyle: 'italic',
            color: 'var(--plum-muted)',
          }}
        >
          Your presence would mean the world to us
        </p>
      </motion.div>

      {/* Ivory RSVP Card (matches video 00:27 - 00:28) */}
      <motion.div
        initial={{ y: 16 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="paper-texture"
        style={{
          maxWidth: '380px',
          margin: '0 auto',
          borderRadius: '5px',
          border: '1px solid rgba(168, 139, 106, 0.4)',
          boxShadow: '0 12px 32px rgba(66, 50, 44, 0.08)',
          padding: '2rem 1.4rem',
          textAlign: 'left',
        }}
      >
        {!submitted ? (
          <form onSubmit={handleSubmit} noValidate>
            {/* Simple invitation note */}
            <div
              style={{
                color: 'var(--plum-ink)',
                borderBottom: '1px solid rgba(168, 139, 106, 0.28)',
                padding: '0 0 0.8rem',
                textAlign: 'center',
                marginBottom: '1.35rem',
              }}
            >
              <span className="font-serif-luxury" style={{ fontSize: '1.2rem', fontWeight: 500 }}>
                Join Our Celebration
              </span>
            </div>

            {/* Guest Name */}
            <label
              htmlFor="rsvp-name"
              style={{
                display: 'block',
                fontSize: '0.76rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--plum-muted)',
                marginBottom: '0.4rem',
              }}
            >
              Your Name
            </label>
            <input
              id="rsvp-name"
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Enter your full name"
              required
              style={{
                width: '100%',
                padding: '0.72rem 0.9rem',
                borderRadius: '4px',
                border: '1px solid rgba(168, 139, 106, 0.3)',
                background: 'rgba(255, 255, 255, 0.88)',
                color: 'var(--plum-ink)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.92rem',
                marginBottom: '1.1rem',
                outline: 'none',
              }}
            />

            {/* Attendance Toggle */}
            <p
              style={{
                margin: '0 0 0.5rem',
                fontSize: '0.76rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--plum-muted)',
                textAlign: 'center',
              }}
            >
              Will you join us?
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.6rem',
                marginBottom: '1.2rem',
              }}
            >
              {[
                { value: 'yes' as const, label: 'Yes, gladly' },
                { value: 'no' as const, label: 'No, with love' },
              ].map((opt) => {
                const active = attending === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setAttending(opt.value)}
                    style={{
                      padding: '0.65rem 0.5rem',
                      borderRadius: '4px',
                      border: active
                        ? '1.5px solid #88265c'
                        : '1px solid rgba(185, 117, 141, 0.35)',
                      background: active ? 'rgba(136, 38, 92, 0.1)' : 'rgba(255,255,255,0.8)',
                      color: active ? '#6a1d48' : 'var(--plum-muted)',
                      fontFamily: 'var(--font-serif)',
                      fontSize: '0.95rem',
                      fontWeight: active ? 600 : 400,
                      cursor: 'pointer',
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Number of Guests Stepper */}
            {attending === 'yes' && (
              <div style={{ textAlign: 'center', marginBottom: '1.2rem' }}>
                <p
                  style={{
                    margin: '0 0 0.45rem',
                    fontSize: '0.76rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--plum-muted)',
                  }}
                >
                  Guests (including you)
                </p>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '1.1rem',
                    padding: '0.35rem 0.75rem',
                    borderRadius: '4px',
                    border: '1px solid rgba(201, 164, 103, 0.5)',
                    background: 'rgba(255, 255, 255, 0.85)',
                  }}
                >
                  <button
                    type="button"
                    aria-label="Decrease guests"
                    onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      border: 'none',
                      background: 'rgba(185, 117, 141, 0.15)',
                      color: 'var(--plum-ink)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <Minus size={14} />
                  </button>
                  <span
                    className="font-serif-luxury"
                    style={{ fontSize: '1.15rem', fontWeight: 600, minWidth: '20px', textAlign: 'center' }}
                  >
                    {guestCount}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase guests"
                    onClick={() => setGuestCount((c) => Math.min(10, c + 1))}
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      border: 'none',
                      background: 'rgba(185, 117, 141, 0.15)',
                      color: 'var(--plum-ink)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* Optional Wish */}
            <label
              htmlFor="rsvp-message"
              style={{
                display: 'block',
                fontSize: '0.76rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--plum-muted)',
                marginBottom: '0.4rem',
              }}
            >
              A wish for the couple (optional)
            </label>
            <textarea
              id="rsvp-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your blessings or warm wishes..."
              style={{
                width: '100%',
                padding: '0.7rem 0.9rem',
                borderRadius: '4px',
                border: '1px solid rgba(168, 139, 106, 0.3)',
                background: 'rgba(255, 255, 255, 0.88)',
                color: 'var(--plum-ink)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.9rem',
                resize: 'vertical',
                marginBottom: '1rem',
                outline: 'none',
              }}
            />

            {error && (
              <p role="alert" style={{ margin: '0 0 0.75rem', fontSize: '0.82rem', color: '#9c234d' }}>
                {error}
              </p>
            )}

            <motion.button
              type="submit"
              disabled={submitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                width: '100%',
                padding: '0.82rem 1rem',
                borderRadius: '4px',
                border: '1px solid #80615a',
                background: '#80615a',
                color: '#fffdfa',
                fontFamily: 'var(--font-serif)',
                fontSize: '1.05rem',
                letterSpacing: '0.04em',
                cursor: 'pointer',
                boxShadow: '0 4px 10px rgba(66, 50, 44, 0.12)',
              }}
            >
              {submitting ? 'Preparing...' : isLiveEndpoint ? 'Send reply' : 'Preview reply'}
            </motion.button>

            {!isLiveEndpoint && (
              <p
                style={{
                  margin: '0.65rem 0 0',
                  fontSize: '0.73rem',
                  textAlign: 'center',
                  color: 'var(--plum-muted)',
                }}
              >
                Preview only — replies are not sent until an endpoint is configured.
              </p>
            )}
          </form>
        ) : (
          <div style={{ textAlign: 'center', padding: '1rem 0.4rem' }}>
            <CheckCircle2 size={38} color="#7b3756" style={{ marginBottom: '0.65rem' }} />
            <h3
              className="font-serif-luxury"
              style={{ margin: '0 0 0.45rem', fontSize: '1.45rem', color: 'var(--plum-ink)' }}
            >
              Thank you, {guestName}!
            </h3>
            <p
              className="font-serif-luxury"
              style={{ margin: '0 0 0.85rem', fontSize: '0.98rem', color: 'var(--plum-muted)' }}
            >
              {attending === 'yes'
                ? `Your previewed response confirms ${guestCount} guest${guestCount > 1 ? 's' : ''} for ${weddingConfig.date.display}.`
                : 'Your warm wishes have been noted in this preview.'}
            </p>
            {!isLiveEndpoint && (
              <p style={{ margin: '0 0 1rem', fontSize: '0.74rem', color: 'var(--plum-muted)' }}>
                Preview only — no external server submission was made.
              </p>
            )}
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              style={{
                padding: '0.5rem 1.15rem',
                borderRadius: '999px',
                border: '1px solid rgba(201, 164, 103, 0.6)',
                background: 'rgba(255,255,255,0.85)',
                color: 'var(--plum-ink)',
                fontFamily: 'var(--font-serif)',
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              Edit reply
            </button>
          </div>
        )}
      </motion.div>

      <div style={{ padding: '2rem 1rem 1.5rem' }}>
        <button
          type="button"
          onClick={onReplay}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.52rem 1.2rem',
            borderRadius: '4px',
            border: '1px solid rgba(168, 139, 106, 0.48)',
            background: 'rgba(255, 250, 246, 0.9)',
            color: 'var(--plum-ink)',
            fontFamily: 'var(--font-serif)',
            fontSize: '0.9rem',
            cursor: 'pointer',
          }}
        >
          <RotateCcw size={14} />
          <span>Replay invitation</span>
        </button>
      </div>

    </section>
  );
};
