import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'mehendi',
    src: 'images/gallery-mehendi.jpg',
    alt: 'Bridal hands adorned with intricate mehendi and pearl rings',
    caption: 'The first lines of mehendi',
  },
  {
    id: 'bangles',
    src: 'images/gallery-bangles.jpg',
    alt: 'Gold and pearl bridal bangles on blush silk with rose petals',
    caption: 'Bridal bangles & timeless grace',
  },
  {
    id: 'veil',
    src: 'images/gallery-veil.jpg',
    alt: 'Embroidered blush-pink and champagne-gold bridal dupatta',
    caption: 'Woven in blessings & love',
  },
];

const GalleryRevealFrame: React.FC<{ item: GalleryItem; index: number }> = ({ item, index }) => {
  const [revealed, setRevealed] = useState(false);

  return (
    <motion.figure
      initial={{ y: 16 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      onViewportEnter={() => {
        window.setTimeout(() => setRevealed(true), 240 + index * 120);
      }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => setRevealed(true)}
      style={{
        margin: '0 auto',
        maxWidth: '330px',
        width: '100%',
        textAlign: 'center',
        cursor: 'pointer',
      }}
    >
      <div
        style={{
          position: 'relative',
          borderRadius: '7px',
          overflow: 'hidden',
          border: '1.5px solid rgba(201, 164, 103, 0.55)',
          boxShadow: '0 10px 24px rgba(66, 50, 44, 0.09)',
          aspectRatio: '1 / 1',
          background: '#f3e5ee',
        }}
      >
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            transition: 'transform 0.7s ease',
            transform: revealed ? 'scale(1)' : 'scale(1.06)',
          }}
        />

        {/* Scalloped Silk Veil Curtain with Gold Lace Trim (matching reference 00:21.5) */}
        <motion.div
          aria-hidden="true"
          animate={revealed ? { y: '-104%', opacity: 0.1 } : { y: 0, opacity: 0.96 }}
          transition={{ duration: 0.95, ease: [0.4, 0, 0.2, 1] }}
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, #e7d4ea 0%, #f1e3f2 68%, #e2cbe7 100%)',
            borderBottom: '4px solid #c9a467',
            borderBottomLeftRadius: '44px',
            borderBottomRightRadius: '44px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.45rem',
            boxShadow: 'inset 0 -10px 24px rgba(154, 102, 128, 0.16)',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 30%, #fff, #e8d3ca)',
              border: '1px solid #c9a467',
            }}
          />
          <span
            className="font-serif-luxury"
            style={{
              fontSize: '0.82rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--plum-muted)',
            }}
          >
            Tap to reveal
          </span>
        </motion.div>
      </div>

      <figcaption
        className="font-serif-luxury"
        style={{
          marginTop: '0.75rem',
          fontSize: '1.05rem',
          fontStyle: 'italic',
          color: 'var(--plum-muted)',
        }}
      >
        {item.caption}
      </figcaption>
    </motion.figure>
  );
};

export const GallerySection: React.FC = () => {
  return (
    <section
      id="gallery"
      aria-label="Wedding Gallery"
      style={{
        padding: '3.25rem 1.35rem 3.5rem',
        background: 'linear-gradient(180deg, #f6ebf1 0%, #fcf8f4 100%)',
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
          Little{' '}
          <span className="font-script-luxury" style={{ fontSize: '2.45rem', color: 'var(--rose-deep)' }}>
            moments
          </span>
        </h2>
      </motion.div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2.1rem' }}>
        {GALLERY_ITEMS.map((item, idx) => (
          <GalleryRevealFrame key={item.id} item={item} index={idx} />
        ))}
      </div>
    </section>
  );
};
