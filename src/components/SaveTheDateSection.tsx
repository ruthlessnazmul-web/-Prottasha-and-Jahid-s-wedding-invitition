import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Check } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
// January 2027 begins on Friday (5 leading empty slots)
const JANUARY_2027_CELLS: (number | null)[] = [
  null,
  null,
  null,
  null,
  null,
  ...Array.from({ length: 31 }, (_, i) => i + 1),
];

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const target = new Date('2027-01-08T00:00:00').getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function downloadWeddingIcs() {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Prottasha & Jahid Wedding//EN',
    'BEGIN:VEVENT',
    'UID:prottasha-jahid-20270108@wedding',
    'DTSTAMP:20261228T000000Z',
    'DTSTART;VALUE=DATE:20270108',
    'DTEND;VALUE=DATE:20270109',
    `SUMMARY:Wedding of ${weddingConfig.bride.fullName} & ${weddingConfig.groom.fullName}`,
    `LOCATION:${weddingConfig.venue.name}, ${weddingConfig.venue.location}`,
    `DESCRIPTION:${weddingConfig.invitation.message}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Prottasha-and-Jahid-Wedding-08-Jan-2027.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const SaveTheDateSection: React.FC = () => {
  const [added, setAdded] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleAddCalendar = () => {
    downloadWeddingIcs();
    setAdded(true);
    window.setTimeout(() => setAdded(false), 3000);
  };

  const countdownUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section
      id="save-the-date"
      aria-label="Save the Date"
      style={{
        padding: '3.25rem 1.35rem 3.75rem',
        background: 'var(--bg-ivory)',
        textAlign: 'center',
        position: 'relative',
      }}
    >
      <motion.div
        initial={{ y: 12 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        style={{ marginBottom: '2.1rem' }}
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
          Save the{' '}
          <span className="font-script-luxury" style={{ fontSize: '2.55rem', color: 'var(--rose-deep)' }}>
            date
          </span>
        </h2>
      </motion.div>

      {/* Arched Calendar Card with Wax Seal */}
      <motion.div
        initial={{ y: 16 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative',
          maxWidth: '350px',
          margin: '0 auto',
          paddingTop: '24px',
        }}
      >
        {/* Top Wax Seal Monogram */}
        <motion.div
          initial={{ scale: 0.85 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 35% 30%, #b48b7e 0%, #8f6c63 72%, #72584f 100%)',
            border: '1px solid rgba(223, 208, 183, 0.9)',
            boxShadow: '0 5px 14px rgba(66, 50, 44, 0.17)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 4,
            color: '#fffdfa',
            fontFamily: 'var(--font-script)',
            fontSize: '1.25rem',
          }}
        >
          {weddingConfig.bride.shortName.charAt(0)} &amp; {weddingConfig.groom.shortName.charAt(0)}
        </motion.div>

        {/* Arched Paper Card */}
        <div
          className="paper-texture"
          style={{
            borderTopLeftRadius: '175px',
            borderTopRightRadius: '175px',
            borderBottomLeftRadius: '22px',
            borderBottomRightRadius: '22px',
            border: '1px solid rgba(201, 164, 103, 0.5)',
            boxShadow: '0 16px 42px rgba(71, 36, 56, 0.12)',
            padding: '3rem 1.35rem 2rem',
          }}
        >
          <h3
            className="font-serif-luxury"
            style={{
              margin: '0 0 1.2rem',
              fontSize: '1.65rem',
              fontWeight: 500,
              color: 'var(--plum-ink)',
            }}
          >
            <span className="font-script-luxury" style={{ fontSize: '2.15rem', color: 'var(--rose-deep)' }}>
              January
            </span>{' '}
            2027
          </h3>

          {/* Weekday Headers */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: '4px',
              marginBottom: '0.55rem',
              fontSize: '0.72rem',
              fontWeight: 600,
              color: 'var(--plum-muted)',
              letterSpacing: '0.04em',
            }}
          >
            {WEEKDAYS.map((day) => (
              <div key={day} style={{ padding: '4px 0' }}>
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: '6px 4px',
              fontFamily: 'var(--font-serif)',
              fontSize: '1.02rem',
              color: 'var(--plum-ink)',
            }}
          >
            {JANUARY_2027_CELLS.map((day, idx) => {
              const isWeddingDay = day === weddingConfig.date.dayNumber;
              return (
                <div
                  key={idx}
                  style={{
                    position: 'relative',
                    height: '36px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: isWeddingDay ? 700 : 400,
                    color: isWeddingDay ? 'var(--rose-deep)' : 'var(--plum-ink)',
                  }}
                >
                  {day !== null && <span>{day}</span>}

                  {/* Animated Heart Marker on January 8, 2027 */}
                  {isWeddingDay && (
                    <motion.svg
                      viewBox="0 0 40 36"
                      fill="none"
                      aria-label="Wedding date: January 8, 2027"
                      initial={{ scale: 0.75, rotate: -10 }}
                      whileInView={{ scale: [0.9, 1.08, 1, 1, 1.06, 1], rotate: [0, 0, 0, 0, 0, 0] }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 2.2, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.35 }}
                      style={{
                        position: 'absolute',
                        inset: '-2px',
                        width: 'calc(100% + 4px)',
                        height: 'calc(100% + 4px)',
                        pointerEvents: 'none',
                      }}
                    >
                      <motion.path
                        d="M20 33 C20 33 4 23 4 12 C4 6.8 8.2 3 13 3 C16.3 3 18.8 4.8 20 7.2 C21.2 4.8 23.7 3 27 3 C31.8 3 36 6.8 36 12 C36 23 20 33 20 33 Z"
                        stroke="#9d4268"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="rgba(217, 130, 160, 0.16)"
                        strokeDasharray="120"
                        initial={{ strokeDashoffset: 120 }}
                        whileInView={{ strokeDashoffset: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.25 }}
                      />
                    </motion.svg>
                  )}
                </div>
              );
            })}
          </div>

          <p
            className="font-serif-luxury"
            style={{
              margin: '1.35rem 0 0',
              fontSize: '1.08rem',
              fontStyle: 'italic',
              color: 'var(--rose-deep)',
            }}
          >
            {weddingConfig.date.dayOfWeek}, {weddingConfig.date.display}
          </p>
        </div>

        {/* Live Countdown Timer */}
        <div
          aria-label="Countdown to the wedding day"
          style={{
            marginTop: '1.5rem',
            padding: '1.1rem 0.75rem',
            borderRadius: '18px',
            background: 'rgba(255, 251, 247, 0.92)',
            border: '1px solid rgba(201, 164, 103, 0.45)',
            boxShadow: '0 10px 26px rgba(71, 36, 56, 0.08)',
          }}
        >
          <p
            className="font-serif-luxury"
            style={{
              margin: '0 0 0.7rem',
              fontSize: '0.86rem',
              fontStyle: 'italic',
              letterSpacing: '0.06em',
              color: 'var(--plum-muted)',
            }}
          >
            Counting down to forever
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '0.4rem',
            }}
          >
            {countdownUnits.map((unit) => (
              <div
                key={unit.label}
                style={{
                  padding: '0.45rem 0.2rem',
                  borderRadius: '10px',
                  background: 'linear-gradient(180deg, #faf2f6 0%, #f3e6ef 100%)',
                  border: '1px solid rgba(201, 164, 103, 0.35)',
                }}
              >
                <div
                  className="font-serif-luxury"
                  style={{
                    fontSize: '1.45rem',
                    fontWeight: 600,
                    lineHeight: 1.1,
                    color: 'var(--plum-ink)',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div
                  style={{
                    fontSize: '0.62rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--rose-deep)',
                    marginTop: '0.18rem',
                    fontWeight: 500,
                  }}
                >
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add to Calendar Button */}
        <motion.button
          type="button"
          onClick={handleAddCalendar}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          style={{
            marginTop: '1.3rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.68rem 1.4rem',
            borderRadius: '999px',
            border: '1px solid rgba(201, 164, 103, 0.65)',
            background: 'rgba(255, 250, 246, 0.94)',
            color: 'var(--plum-ink)',
            fontFamily: 'var(--font-serif)',
            fontSize: '0.98rem',
            cursor: 'pointer',
            boxShadow: '0 6px 18px rgba(71, 36, 56, 0.08)',
          }}
        >
          {added ? <Check size={16} color="#7b3756" /> : <CalendarPlus size={16} color="#7b3756" />}
          <span>{added ? 'Calendar invite saved' : 'Add to calendar'}</span>
        </motion.button>
      </motion.div>
    </section>
  );
};
