import { useEffect, useState } from 'react';
import { OpeningCard } from './components/OpeningCard';
import { HeroSection } from './components/HeroSection';
import { InvitationMessageSection } from './components/InvitationMessageSection';
import { SaveTheDateSection } from './components/SaveTheDateSection';
import { CelebrationsSection } from './components/CelebrationsSection';
import { VenueSection } from './components/VenueSection';
import { FloatingControls } from './components/FloatingControls';
import { CoupleBlessingSection, ClosingBlessingSection } from './components/ClosingSections';

export function App() {
  const [isOpened, setIsOpened] = useState(false);

  useEffect(() => {
    document.body.dataset.invitationState = isOpened ? 'opened' : 'sealed';
  }, [isOpened]);

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setIsOpened(false);
  };

  const scrollToInvitation = () => {
    const el = document.getElementById('our-invitation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className={`invitation-shell${isOpened ? ' invitation-shell--opened' : ''}`}>
      {!isOpened ? (
        <OpeningCard onOpen={() => setIsOpened(true)} />
      ) : (
        <div>
          <HeroSection onScrollToInvitation={scrollToInvitation} />
          <InvitationMessageSection />
          <SaveTheDateSection />
          <CelebrationsSection />
          <CoupleBlessingSection />
          <VenueSection />
          <ClosingBlessingSection />
          <FloatingControls onReplay={handleReplay} />
        </div>
      )}
    </main>
  );
}

export default App;
