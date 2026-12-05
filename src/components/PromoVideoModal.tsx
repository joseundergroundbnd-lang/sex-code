import {useEffect} from 'react';
import {Download, X, Volume2} from 'lucide-react';
import {LipsIcon} from './SeductionIcons';

export const PROMO_VIDEO_URL = '/assets/valeria-promo-sexcode.mp4';
export const PROMO_POSTER_URL = '/assets/valeria-promo-poster.jpg';

interface PromoVideoModalProps {
  open: boolean;
  onClose: () => void;
}

export function PromoVideoModal({open, onClose}: PromoVideoModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/88 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Vídeo oficial de presentación de Valeria — SEX CODE"
    >
      <div
        className="studio-card relative w-full max-w-4xl rounded-3xl overflow-hidden border border-[#E11D48]/45 shadow-[0_32px_100px_-15px_rgba(225,29,72,0.55)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar vídeo"
          className="absolute top-3.5 right-3.5 z-20 p-2 rounded-xl bg-black/60 hover:bg-black/85 text-[#F4E6F9] hover:text-white border border-white/15 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 items-center">
          {/* Vertical 9:16 HD Video Cinema Frame */}
          <div className="md:col-span-6 bg-[#050307] flex items-center justify-center p-3 sm:p-4">
            <video
              src={PROMO_VIDEO_URL}
              poster={PROMO_POSTER_URL}
              controls
              autoPlay
              playsInline
              className="w-full max-w-[360px] max-h-[74dvh] aspect-[9/16] rounded-2xl object-cover bg-black ring-1 ring-[#E11D48]/50 shadow-[0_20px_60px_-12px_rgba(225,29,72,0.5)]"
            />
          </div>

          {/* Editorial Description + Direct Download for Social Media / Sharing */}
          <div className="md:col-span-6 p-5 sm:p-7 space-y-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#FF3B6B] font-semibold">
                Presentación Oficial · Radio del Amor
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-1 leading-tight">
                Valeria presenta SEX CODE
              </h2>
              <p className="text-sm text-[#D8C5D6] leading-relaxed mt-3">
                Vídeo promocional en formato vertical HD (9:16) narrado con la voz sensual oficial de Valeria y música nocturna envolvente: qué es la app, cuál es su objetivo y cómo utilizarla cada noche.
              </p>
            </div>

            <div className="space-y-2 text-xs text-[#E8D7E6] bg-white/[0.03] border border-white/[0.08] rounded-2xl p-4">
              <p className="flex items-center gap-2 text-[#FF3B6B] font-medium">
                <Volume2 className="w-4 h-4 shrink-0" />
                <span>Activa el sonido para escuchar la voz de Valeria y la música lounge</span>
              </p>
              <p className="text-[#C6B1C4]">
                Formato listo para compartir directamente en Instagram Reels, TikTok, WhatsApp o YouTube Shorts (720×1280 · H.264 · AAC Estéreo).
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={PROMO_VIDEO_URL}
                download="SEX-CODE-Valeria-Presentacion.mp4"
                className="btn-passion flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-white text-sm font-semibold cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Descargar vídeo (.MP4)</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-sm font-medium text-[#EFE1ED] transition-colors cursor-pointer"
              >
                <LipsIcon className="w-4 h-4 text-[#C084FC]" />
                <span>Volver a la app</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
