import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ExternalLink } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export const VenueSection: React.FC = () => {
  const [showNotice, setShowNotice] = useState(false);

  const handleDirections = () => {
    if (weddingConfig.venue.googleMapsUrl) {
      window.open(weddingConfig.venue.googleMapsUrl, '_blank', 'noopener,noreferrer');
    } else {
      setShowNotice(true);
      window.setTimeout(() => setShowNotice(false), 4500);
    }
  };

  return (
    <section
      id="venue"
      aria-label="Location"
      style={{
        padding: '3.25rem 1.35rem 3.5rem',
        background: 'var(--bg-ivory)',
        textAlign: 'center',
      }}
    >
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
            fontSize: '2.05rem',
            fontWeight: 500,
            color: 'var(--plum-ink)',
          }}
        >
          Location
        </h2>
      </motion.div>

      {/* Simple framed venue illustration */}
      <motion.div
        initial={{ y: 14 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        style={{
          maxWidth: '350px',
          margin: '0 auto',
        }}
      >
        <div
          style={{
            position: 'relative',
            borderRadius: '5px',
            overflow: 'hidden',
            border: '1px solid rgba(168, 139, 106, 0.42)',
            boxShadow: '0 10px 28px rgba(66, 50, 44, 0.09)',
            aspectRatio: '4 / 3',
            background: '#efe3ec',
          }}
        >
          <img
            src="images/venue-hall.jpg"
            alt={`${weddingConfig.venue.name} illustration`}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />

          {/* Floating Rose-Gold Map Pin */}
          <motion.div
            initial={{ y: -14, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.35 }}
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '34%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'rgba(135, 91, 88, 0.9)',
              border: '2px solid #fffdfa',
              boxShadow: '0 4px 12px rgba(66, 50, 44, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff7f2',
            }}
          >
            <MapPin size={19} />
          </motion.div>
        </div>

        <h3
          className="font-serif-luxury"
          style={{
            margin: '1.15rem 0 0.35rem',
            fontSize: '1.45rem',
            fontWeight: 500,
            color: 'var(--plum-ink)',
            lineHeight: 1.15,
          }}
        >
          {weddingConfig.venue.name}
        </h3>

        <p
          className="font-serif-luxury"
          style={{
            margin: '0 0 0.35rem',
            fontSize: '1.05rem',
            color: 'var(--plum-muted)',
          }}
        >
          {weddingConfig.venue.location}
        </p>

        <p
          className="font-serif-luxury"
          style={{
            margin: '0 0 1.35rem',
            fontSize: '0.98rem',
            fontStyle: 'italic',
            color: 'var(--rose-deep)',
          }}
        >
          Date: {weddingConfig.date.display}
        </p>

        <motion.button
          type="button"
          onClick={handleDirections}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.62rem 1.35rem',
          borderRadius: '3px',
          border: '1px solid rgba(168, 139, 106, 0.48)',
            background: 'rgba(255, 250, 246, 0.92)',
            color: 'var(--plum-ink)',
            fontFamily: 'var(--font-serif)',
            fontSize: '0.95rem',
            cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(66, 50, 44, 0.06)',
          }}
        >
          <span>Get directions</span>
          <ExternalLink size={14} color="#7b3756" />
        </motion.button>

        {showNotice && (
          <p
            role="status"
            style={{
              margin: '0.85rem auto 0',
              maxWidth: '300px',
              fontSize: '0.8rem',
              color: 'var(--plum-muted)',
              background: 'rgba(255, 250, 246, 0.92)',
              border: '1px solid rgba(201, 164, 103, 0.45)',
              borderRadius: '10px',
              padding: '0.55rem 0.8rem',
            }}
          >
            Directions link is configurable in <code>src/config/weddingConfig.ts</code> once a verified Google Maps link is added.
          </p>
        )}
      </motion.div>
    </section>
  );
};
