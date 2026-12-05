import {useState} from 'react';
import {Loader2, Download, ShieldCheck, Cloud, ArrowRight, Play} from 'lucide-react';
import {useAppState} from '../context/AppStateContext';
import {usePWAInstall} from '../hooks/usePWAInstall';
import {LipsIcon} from './SeductionIcons';
import {PromoVideoModal} from './PromoVideoModal';

const BOOK_COVER_URL = '/src/assets/images/sex_code_cover_1796476364135.jpg';

interface OpeningCoverGateProps {
  onContinueAsGuest: () => void;
}

export function OpeningCoverGate({onContinueAsGuest}: OpeningCoverGateProps) {
  const {loginWithGoogle} = useAppState();
  const {canPromptInstall, isInstalled, promptInstall} = usePWAInstall();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showPromoVideo, setShowPromoVideo] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      await loginWithGoogle();
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('unauthorized-domain')) {
        setErrorMsg(
          'Este dominio aún no está autorizado en Firebase Auth. Añádelo en Firebase Console > Authentication > Authorized domains.',
        );
      } else if (msg.includes('popup-closed-by-user')) {
        setErrorMsg('Has cerrado la ventana de Google antes de completar el acceso.');
      } else {
        setErrorMsg('No se pudo completar el inicio de sesión con Google. Inténtalo de nuevo.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh w-full flex items-center justify-center bg-[#060408] text-[#FAF5F8] px-5 py-10 relative overflow-hidden">
      {/* Subtle nocturnal crimson & electric lilac ambient halos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#E11D48]/22 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#A855F7]/22 blur-[120px]"
      />

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Large Hero Book Cover */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="relative w-64 sm:w-80 lg:w-[370px] aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_32px_90px_-14px_rgba(225,29,72,0.62),0_0_55px_-12px_rgba(168,85,247,0.45)] ring-1 ring-[#E11D48]/55">
            <img
              src={BOOK_COVER_URL}
              alt="SEX CODE — The Bible of Seduction"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Access & Google Registration Panel */}
        <div className="lg:col-span-6 text-center lg:text-left space-y-6">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.26em] text-[#FF3B6B] font-medium">
              THE BIBLE OF SEDUCTION · EDICIÓN INTERACTIVA
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight">
              SEX CODE
            </h1>
            <p className="font-display italic text-xl sm:text-2xl text-[#C084FC]">
              Ella te enseña. Tú evolucionas.
            </p>
            <p className="text-sm sm:text-base text-[#D8C5D6] leading-relaxed max-w-lg mx-auto lg:mx-0">
              Inicia sesión con tu cuenta de Google para sincronizar tu progreso de lectura, el minuto exacto de cada audio en Radio del Amor, tus fichas aprendidas y tus sesiones privadas con Valeria en todos tus dispositivos.
            </p>
          </div>

          <div className="space-y-3 max-w-md mx-auto lg:mx-0">
            <button
              type="button"
              onClick={() => void handleGoogleLogin()}
              disabled={loading}
              className="btn-passion w-full py-4 px-6 rounded-2xl text-white font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-3 cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#FFFFFF"
                    d="M21.35 11.1h-9.18v2.98h5.27c-.23 1.44-1.66 4.22-5.27 4.22-3.17 0-5.76-2.62-5.76-5.85s2.59-5.85 5.76-5.85c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.79 4.07 14.69 3.1 12.17 3.1 7.21 3.1 3.2 7.11 3.2 12.05S7.21 21 12.17 21c5.17 0 8.6-3.63 8.6-8.75 0-.59-.07-1.04-.17-1.15Z"
                  />
                </svg>
              )}
              <span>Continuar con Google y guardar progreso</span>
            </button>

            <button
              type="button"
              onClick={() => setShowPromoVideo(true)}
              className="w-full py-3 px-5 rounded-2xl bg-white/[0.05] hover:bg-[#E11D48]/18 border border-[#C084FC]/35 hover:border-[#E11D48]/55 text-sm font-medium text-[#F4E6F9] inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4 text-[#FF3B6B] fill-[#FF3B6B]" />
              <span>Ver vídeo de presentación de Valeria</span>
            </button>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                type="button"
                onClick={onContinueAsGuest}
                className="inline-flex items-center gap-1.5 text-xs text-[#C6B1C4] hover:text-white transition-colors cursor-pointer py-1.5"
              >
                <LipsIcon className="w-3.5 h-3.5 text-[#FF3B6B]" />
                <span>Entrar como invitado (solo local)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {!isInstalled && canPromptInstall && (
                <button
                  type="button"
                  onClick={() => void promptInstall()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-[#C084FC]/30 text-xs text-[#F4E6F9] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#C084FC]" />
                  <span>Instalar en inicio</span>
                </button>
              )}
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs text-[#FFD1DD] bg-[#E11D48]/15 border border-[#E11D48]/40 rounded-xl px-4 py-3 max-w-md mx-auto lg:mx-0">
              {errorMsg}
            </p>
          )}

          <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs text-[#B69CB4]">
            <span className="inline-flex items-center gap-1.5">
              <Cloud className="w-3.5 h-3.5 text-[#C084FC]" />
              Progreso sincronizado en la nube
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FF3B6B]" />
              Acceso privado y seguro
            </span>
          </div>
        </div>
      </div>

      <PromoVideoModal open={showPromoVideo} onClose={() => setShowPromoVideo(false)} />
    </div>
  );
}
