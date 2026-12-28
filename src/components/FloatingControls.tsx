import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, VolumeX, Menu, X, RotateCcw } from 'lucide-react';

interface FloatingControlsProps {
  onReplay: () => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Wedding Invitation' },
  { id: 'our-invitation', label: 'Our Invitation' },
  { id: 'save-the-date', label: 'Save the Date' },
  { id: 'celebrations', label: 'The Celebration' },
  { id: 'blessing', label: 'A Blessing' },
  { id: 'venue', label: 'Location' },
  { id: 'closing-blessing', label: 'With Love & Blessings' },
];

/**
 * Generates a gentle, original ambient harp-like arpeggio using the Web Audio API
 * so there is zero reliance on unverified external audio files, and stays muted by default.
 */
export const FloatingControls: React.FC<FloatingControlsProps> = ({ onReplay }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggleMusic = () => {
    if (isPlaying) {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      intervalRef.current = null;
      setIsPlaying(false);
      return;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const notes = [261.63, 329.63, 392.0, 493.88, 523.25, 392.0, 329.63, 293.66];
    let step = 0;

    const playSoftNote = () => {
      if (!audioCtxRef.current) return;
      const now = audioCtxRef.current.currentTime;
      const osc = audioCtxRef.current.createOscillator();
      const gain = audioCtxRef.current.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(notes[step % notes.length], now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.035, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.5);
      osc.connect(gain);
      gain.connect(audioCtxRef.current.destination);
      osc.start(now);
      osc.stop(now + 1.55);
      step += 1;
    };

    playSoftNote();
    intervalRef.current = window.setInterval(playSoftNote, 900);
    setIsPlaying(true);
  };

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Bottom-left Music Toggle (muted by default) */}
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Mute ambient music' : 'Play ambient music'}
        title={isPlaying ? 'Mute music' : 'Play soft ambient music'}
        style={{
          position: 'fixed',
          left: 'max(16px, calc(50% - 214px))',
          bottom: '16px',
          zIndex: 40,
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          border: '1px solid rgba(201, 164, 103, 0.55)',
          background: 'rgba(255, 250, 246, 0.9)',
          backdropFilter: 'blur(8px)',
          color: 'var(--plum-ink)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 6px 16px rgba(71, 36, 56, 0.14)',
        }}
      >
        {isPlaying ? <Music size={17} color="#7b3756" /> : <VolumeX size={17} color="#6f4a5f" />}
      </button>

      {/* Bottom-right Navigation Menu Toggle */}
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        style={{
          position: 'fixed',
          right: 'max(16px, calc(50% - 214px))',
          bottom: '16px',
          zIndex: 40,
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          border: '1px solid rgba(201, 164, 103, 0.55)',
          background: 'rgba(255, 250, 246, 0.9)',
          backdropFilter: 'blur(8px)',
          color: 'var(--plum-ink)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 6px 16px rgba(71, 36, 56, 0.14)',
        }}
      >
        {menuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Floating Section Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Invitation sections"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="paper-texture"
            style={{
              position: 'fixed',
              right: 'max(16px, calc(50% - 214px))',
              bottom: '66px',
              zIndex: 45,
              width: '220px',
              borderRadius: '16px',
              border: '1px solid rgba(201, 164, 103, 0.6)',
              boxShadow: '0 16px 40px rgba(71, 36, 56, 0.22)',
              padding: '0.65rem',
            }}
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                style={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'left',
                  padding: '0.5rem 0.75rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--plum-ink)',
                  fontFamily: 'var(--font-serif)',
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                }}
              >
                {item.label}
              </button>
            ))}
            <div
              style={{
                height: '1px',
                background: 'rgba(201, 164, 103, 0.35)',
                margin: '0.35rem 0.5rem',
              }}
            />
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onReplay();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                width: '100%',
                textAlign: 'left',
                padding: '0.5rem 0.75rem',
                borderRadius: '8px',
                border: 'none',
                background: 'transparent',
                color: 'var(--rose-deep)',
                fontFamily: 'var(--font-serif)',
                fontSize: '0.92rem',
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={13} />
              <span>Replay opening</span>
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};
