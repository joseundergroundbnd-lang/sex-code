import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ErrorBoundary} from './components/ErrorBoundary';
import {AppStateProvider, useAppState} from './context/AppStateContext';
import {OpeningCoverGate} from './components/OpeningCoverGate';
import {Layout} from './components/Layout';
import {HomeView} from './components/HomeView';
import {RadioView} from './components/RadioView';
import {BookView} from './components/BookView';
import {CardsView} from './components/CardsView';
import {CoachView} from './components/CoachView';
import {ProgressView} from './components/ProgressView';

const GUEST_SESSION_KEY = 'sexcode_guest_entered_v1';

function AppShell() {
  const {activeTab, user, authReady} = useAppState();
  const [guestEntered, setGuestEntered] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(GUEST_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  if (!authReady) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center bg-[#060408] text-white gap-4">
        <img
          src="/pwa-192x192.png"
          alt="SEX CODE"
          className="w-20 h-20 rounded-2xl ring-1 ring-[#E11D48]/50 shadow-lg shadow-[#E11D48]/30"
        />
        <p className="text-xs uppercase tracking-[0.24em] text-[#C084FC]">SEX CODE · Cargando estudio...</p>
      </div>
    );
  }

  if (!user && !guestEntered) {
    return (
      <OpeningCoverGate
        onContinueAsGuest={() => {
          try {
            sessionStorage.setItem(GUEST_SESSION_KEY, '1');
          } catch {
            // Ignore storage errors
          }
          setGuestEntered(true);
        }}
      />
    );
  }

  return (
    <Layout>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{opacity: 0, y: 8}}
          animate={{opacity: 1, y: 0}}
          exit={{opacity: 0, y: -6}}
          transition={{duration: 0.2, ease: 'easeOut'}}
        >
          {activeTab === 'home' && <HomeView />}
          {activeTab === 'radio' && <RadioView />}
          {activeTab === 'book' && <BookView />}
          {activeTab === 'cards' && <CardsView />}
          {activeTab === 'coach' && <CoachView />}
          {activeTab === 'progress' && <ProgressView />}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppStateProvider>
        <AppShell />
      </AppStateProvider>
    </ErrorBoundary>
  );
}
