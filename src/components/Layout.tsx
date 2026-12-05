import React, {useState} from 'react';
import {
  Play,
  Pause,
  Download,
  LogIn,
  LogOut,
  WifiOff,
  X,
  Share,
  PlusSquare,
  CloudCheck,
  Loader2,
} from 'lucide-react';
import {useAppState, type NavTab} from '../context/AppStateContext';
import {usePWAInstall} from '../hooks/usePWAInstall';
import {useOnlineStatus} from '../hooks/useOnlineStatus';
import {
  BlindfoldIcon,
  CorsetIcon,
  CuffsIcon,
  KeyholeBookIcon,
  LipsIcon,
  PassionHeartIcon,
} from './SeductionIcons';

const NAV_ITEMS: {id: NavTab; label: string; icon: React.ComponentType<{className?: string}>}[] = [
  {id: 'home', label: 'Inicio', icon: LipsIcon},
  {id: 'radio', label: 'Radio', icon: PassionHeartIcon},
  {id: 'book', label: 'Libro', icon: KeyholeBookIcon},
  {id: 'cards', label: 'Fichas', icon: CorsetIcon},
  {id: 'coach', label: 'Coach', icon: BlindfoldIcon},
  {id: 'progress', label: 'Progreso', icon: CuffsIcon},
];

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function Layout({children}: {children: React.ReactNode}) {
  const {
    activeTab,
    setActiveTab,
    user,
    syncStatus,
    loginWithGoogle,
    logout,
    audio,
    currentChapter,
    togglePlayPause,
  } = useAppState();
  const {canPromptInstall, isInstalled, isIOS, promptInstall} = usePWAInstall();
  const isOnline = useOnlineStatus();
  const [showIOSModal, setShowIOSModal] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);

  const handleInstallClick = async () => {
    const res = await promptInstall();
    if (res === 'ios-guide' || res === 'unavailable') {
      setShowIOSModal(true);
    }
  };

  const handleAuth = async () => {
    setAuthBusy(true);
    try {
      if (user) {
        await logout();
      } else {
        await loginWithGoogle();
      }
    } catch (err) {
      console.error('Auth error:', err);
    } finally {
      setAuthBusy(false);
    }
  };

  const showMiniPlayer = activeTab !== 'radio' && (audio.isPlaying || audio.currentTime > 0);

  return (
    <div className="min-h-dvh flex flex-col bg-[#060408] text-[#FAF5F8]">
      {/* Offline Banner */}
      {!isOnline && (
        <div className="bg-[#240914] border-b border-[#E11D48]/40 px-4 py-2 text-center text-xs text-[#FFD1DD] flex items-center justify-center gap-2">
          <WifiOff className="w-3.5 h-3.5 text-[#FF1E4D] shrink-0" />
          <span>Sin conexión · Puedes escuchar tus capítulos guardados y leer tu libro offline.</span>
        </div>
      )}

      {/* Top Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 h-14 md:h-16 bg-[#060408]/92 backdrop-blur-md border-b border-[#E11D48]/20">
        <div className="max-w-7xl mx-auto h-full px-4 md:px-6 flex items-center justify-between gap-6">
          {/* Zone 1: Official Cover Brand Mark */}
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 text-left cursor-pointer shrink-0 group"
          >
            <img
              src="/pwa-192x192.png"
              alt="SEX CODE — The Bible of Seduction"
              className="w-9 h-9 rounded-lg object-cover ring-1 ring-[#E11D48]/60 group-hover:ring-[#C084FC]/80 shadow-md shadow-[#E11D48]/25 transition-all"
            />
            <span className="font-display text-lg font-semibold tracking-wider text-white whitespace-nowrap">
              SEX CODE
            </span>
          </button>

          {/* Zone 2: Desktop Primary Navigation with Seductive Symbols */}
          <nav className="hidden md:flex items-center gap-1.5" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#E11D48]/18 text-white border border-[#E11D48]/45'
                      : 'text-[#C6B1C4] hover:text-white hover:bg-white/[0.04] border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-[#FF1E4D]' : 'text-[#C084FC]'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Install */}
          <div className="flex items-center gap-2 shrink-0">
            {!isInstalled && (canPromptInstall || isIOS) && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-[#C084FC]/25 text-xs font-medium text-[#F4E6F9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title="Instalar aplicación en tu dispositivo"
              >
                <Download className="w-3.5 h-3.5 text-[#C084FC]" />
                <span className="hidden sm:inline">Instalar</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleAuth}
              disabled={authBusy}
              className="btn-passion inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-white text-xs md:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              {authBusy ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : user ? (
                <>
                  {syncStatus === 'synced' ? (
                    <CloudCheck className="w-3.5 h-3.5 text-[#FFD5E0]" />
                  ) : (
                    <LogOut className="w-3.5 h-3.5" />
                  )}
                  <span className="max-w-[92px] truncate">
                    {user.displayName?.split(' ')[0] || 'Cuenta'}
                  </span>
                </>
              ) : (
                <>
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Sincronizar</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 pt-5 md:pt-8 ${
          showMiniPlayer ? 'pb-36 md:pb-24' : 'pb-24 md:pb-12'
        }`}
      >
        {children}
      </main>

      {/* Compact Floating Mini Player with Valeria Speaking Portrait */}
      {showMiniPlayer && (
        <div className="fixed bottom-16 md:bottom-4 left-3 right-3 md:left-auto md:right-6 md:w-[400px] z-40">
          <div className="studio-card rounded-2xl px-3 py-2 flex items-center gap-3 border border-[#E11D48]/50 backdrop-blur-xl">
            <div className="relative shrink-0">
              <img
                src="/src/assets/images/valeria_radio_book_1796479072646.jpg"
                alt="Valeria hablando en la radio"
                referrerPolicy="no-referrer"
                className={`w-10 h-10 rounded-full object-cover object-[50%_18%] transition-all ${
                  audio.isPlaying
                    ? 'ring-2 ring-[#FF1E4D] shadow-[0_0_16px_rgba(255,30,77,0.75)]'
                    : 'ring-1 ring-[#C084FC]/40'
                }`}
              />
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('radio')}
              className="flex-1 min-w-0 text-left cursor-pointer"
            >
              <p className="text-xs font-medium text-white truncate">
                Cap. {currentChapter.number}: {currentChapter.title}
              </p>
              <p className="text-[11px] text-[#FF3B6B] font-mono-num truncate">
                {audio.isPlaying ? 'Valeria hablando' : 'En pausa'} · {formatTime(audio.currentTime)}
                {audio.walkModeActive ? ` · Paseo ${formatTime(audio.walkRemainingSeconds)}` : ''}
              </p>
            </button>
            <button
              type="button"
              onClick={() => void togglePlayPause()}
              aria-label={audio.isPlaying ? 'Pausar audio' : 'Reproducir audio'}
              className="btn-passion w-9 h-9 rounded-full text-white flex items-center justify-center shrink-0 cursor-pointer"
            >
              {audio.isLoadingAudio ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : audio.isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" />
              )}
            </button>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar with Seductive Symbols */}
      <nav
        aria-label="Barra de navegación móvil"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#08040B]/95 backdrop-blur-xl border-t border-[#E11D48]/25 pb-safe"
      >
        <div className="grid grid-cols-6 h-16">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center gap-1 min-h-[44px] transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-[#9F889E]'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'text-[#FF1E4D]' : 'text-[#C084FC]/80'}`} />
                <span className="text-[10px] font-medium leading-none truncate max-w-full px-0.5">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* iOS / Manual PWA Install Instructions Modal */}
      {showIOSModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="studio-card max-w-md w-full rounded-2xl p-6 relative">
            <button
              type="button"
              onClick={() => setShowIOSModal(false)}
              aria-label="Cerrar guía de instalación"
              className="absolute top-4 right-4 p-2 rounded-lg text-[#C6B1C4] hover:text-white hover:bg-white/[0.06] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-3.5 mb-4">
              <img
                src="/pwa-192x192.png"
                alt="Icono de pantalla de inicio SEX CODE"
                className="w-14 h-14 rounded-2xl object-cover ring-1 ring-[#E11D48]/55 shadow-lg shadow-[#E11D48]/30 shrink-0"
              />
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#FF3B6B]">
                  THE BIBLE OF SEDUCTION · PWA
                </p>
                <h2 className="font-display text-xl font-semibold text-white">
                  Instala SEX CODE
                </h2>
              </div>
            </div>
            <p className="text-sm text-[#D6C4D4] leading-relaxed mb-4">
              Disfruta de pantalla completa, lectura nocturna del libro y tus episodios de Modo Paseo siempre a mano:
            </p>
            <ol className="space-y-3 text-sm text-[#EFE3EC] mb-6">
              <li className="flex items-start gap-3">
                <Share className="w-4 h-4 text-[#FF1E4D] mt-0.5 shrink-0" />
                <span>
                  En <strong>iPhone / Safari</strong>, pulsa el botón <strong>Compartir</strong> en la barra inferior.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <PlusSquare className="w-4 h-4 text-[#C084FC] mt-0.5 shrink-0" />
                <span>
                  Selecciona <strong>«Añadir a la pantalla de inicio»</strong> y confirma.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Download className="w-4 h-4 text-[#C084FC] mt-0.5 shrink-0" />
                <span>
                  En <strong>Android o Chrome/Edge</strong>, abre el menú del navegador y pulsa{' '}
                  <strong>«Instalar aplicación»</strong>.
                </span>
              </li>
            </ol>
            <button
              type="button"
              onClick={() => setShowIOSModal(false)}
              className="btn-passion w-full py-2.5 rounded-xl text-white text-sm font-medium cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
