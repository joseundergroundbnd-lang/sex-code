import {useMemo, useState} from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Download,
  Trash2,
  CheckCircle2,
  Moon,
  Bell,
  CalendarPlus,
  Plus,
  Minus,
  Loader2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {useAppState} from '../context/AppStateContext';
import {BOOK_BLOCKS, CHAPTERS} from '../data/chapters';
import {audioCacheKey} from '../lib/audioCache';
import {
  KeyholeBookIcon,
  LipsIcon,
  PassionHeartIcon,
  StilettoIcon,
} from './SeductionIcons';

const SPEEDS = [0.75, 1, 1.25, 1.5, 2];
const SLEEP_OPTIONS: (number | null)[] = [null, 15, 30, 45, 60];
const WALK_DURATIONS = [20, 30, 45, 60, 90];
const WEEKDAYS = [
  {id: 1, label: 'L'},
  {id: 2, label: 'M'},
  {id: 3, label: 'X'},
  {id: 4, label: 'J'},
  {id: 5, label: 'V'},
  {id: 6, label: 'S'},
  {id: 0, label: 'D'},
];

function formatClock(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function RadioView() {
  const {
    radioSubTab,
    setRadioSubTab,
    setActiveTab,
    audio,
    currentChapter,
    progress,
    playChapter,
    togglePlayPause,
    seekBy,
    seekTo,
    setPlaybackRate,
    setNarrationMode,
    setSleepTimer,
    playNextChapter,
    playPrevChapter,
    toggleFavoriteChapter,
    markChapterCompleted,
    downloadChapterOffline,
    removeChapterOffline,
    startWalkSession,
    stopWalkSession,
    toggleWalkPlaylistChapter,
    updateWalkReminder,
  } = useAppState();

  const [selectedBlock, setSelectedBlock] = useState<string>('ALL');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [showScriptDrawer, setShowScriptDrawer] = useState(false);
  const [selectedWalkDuration, setSelectedWalkDuration] = useState<number>(
    progress.walkReminder.durationMinutes || 30,
  );
  const [reminderStatus, setReminderStatus] = useState<string | null>(null);

  const filteredChapters = useMemo(() => {
    return CHAPTERS.filter((ch) => {
      if (selectedBlock !== 'ALL' && ch.block !== selectedBlock) return false;
      if (showFavoritesOnly && !progress.favoriteChapters.includes(ch.id)) return false;
      return true;
    });
  }, [selectedBlock, showFavoritesOnly, progress.favoriteChapters]);

  const currentCacheKey = audioCacheKey(currentChapter.id, audio.narrationMode);
  const isCurrentCached = audio.cachedKeys.includes(currentCacheKey);
  const isCurrentFav = progress.favoriteChapters.includes(currentChapter.id);

  const walkPlaylistChapters = useMemo(
    () =>
      progress.walkPlaylist
        .map((id) => CHAPTERS.find((c) => c.id === id))
        .filter((c): c is (typeof CHAPTERS)[number] => Boolean(c)),
    [progress.walkPlaylist],
  );

  const totalWalkPlaylistMinutes = walkPlaylistChapters.reduce((sum, ch) => sum + ch.durationMinutes, 0);

  const handleEnableNotifications = async () => {
    const nextEnabled = !progress.walkReminder.enabled;
    if (nextEnabled) {
      if (typeof Notification === 'undefined') {
        setReminderStatus('Tu navegador no admite notificaciones locales; usa el botón de calendario (.ics) para iPhone o Android.');
        updateWalkReminder({...progress.walkReminder, enabled: true});
        return;
      }
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        updateWalkReminder({...progress.walkReminder, enabled: true});
        setReminderStatus('Recordatorio activado en el navegador para los días seleccionados.');
      } else {
        updateWalkReminder({...progress.walkReminder, enabled: false});
        setReminderStatus('Permiso de notificaciones bloqueado. Puedes exportar el recordatorio a tu calendario (.ics).');
      }
    } else {
      updateWalkReminder({...progress.walkReminder, enabled: false});
      setReminderStatus('Recordatorio desactivado.');
    }
  };

  const handleToggleDay = (dayId: number) => {
    const exists = progress.walkReminder.days.includes(dayId);
    const nextDays = exists
      ? progress.walkReminder.days.filter((d) => d !== dayId)
      : [...progress.walkReminder.days, dayId];
    updateWalkReminder({...progress.walkReminder, days: nextDays});
  };

  const handleDownloadIcsReminder = () => {
    const [hh, mm] = progress.walkReminder.time.split(':').map((v) => Number(v) || 0);
    const dayMap: Record<number, string> = {0: 'SU', 1: 'MO', 2: 'TU', 3: 'WE', 4: 'TH', 5: 'FR', 6: 'SA'};
    const byDay = (progress.walkReminder.days.length > 0 ? progress.walkReminder.days : [1, 3, 5])
      .map((d) => dayMap[d])
      .join(',');
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh, mm, 0);
    const end = new Date(start.getTime() + selectedWalkDuration * 60000);
    const fmt = (d: Date) =>
      `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//SEX CODE Love Coach//Modo Paseo//ES',
      'BEGIN:VEVENT',
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `RRULE:FREQ=WEEKLY;BYDAY=${byDay}`,
      `SUMMARY:SEX CODE · Modo Paseo (${selectedWalkDuration} min)`,
      'DESCRIPTION:Tu sesión de caminata y audio sensual con Valeria en SEX CODE – The Bible of Seduction.',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], {type: 'text/calendar;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sex-code-modo-paseo.ics';
    a.click();
    URL.revokeObjectURL(url);
    setReminderStatus('Archivo de calendario (.ics) descargado. Ábrelo para añadir tu alarma semanal.');
  };

  return (
    <div className="space-y-6">
      {/* Section Header + Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#FF3B6B]">
            The Bible of Seduction · Emisión Nocturna 00:00
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-1">
            Radio del Amor & Modo Paseo
          </h1>
        </div>

        <div className="inline-flex rounded-2xl bg-[#100712] p-1 border border-[#E11D48]/25 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setRadioSubTab('library')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              radioSubTab === 'library'
                ? 'btn-passion text-white'
                : 'text-[#C6B1C4] hover:text-white'
            }`}
          >
            <PassionHeartIcon className="w-4 h-4" filled={radioSubTab === 'library'} />
            <span>Audiolibro (24)</span>
          </button>
          <button
            type="button"
            onClick={() => setRadioSubTab('walk')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              radioSubTab === 'walk'
                ? 'btn-passion text-white'
                : 'text-[#C6B1C4] hover:text-white'
            }`}
          >
            <StilettoIcon className="w-4 h-4" />
            <span>Modo Paseo</span>
          </button>
        </div>
      </div>

      {/* Professional Midnight Radio Audio Player */}
      <section className="studio-card rounded-3xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Side of Player: Valeria Live Radio Broadcast Protagonist with Book in Hand */}
          <div className="lg:col-span-5 relative aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto lg:min-h-[430px] bg-[#120610] overflow-hidden">
            {/* Valeria Broadcasting on Radio Holding SEX CODE */}
            <img
              src="/src/assets/images/valeria_radio_book_1796479072646.jpg"
              alt="Valeria haciendo locución en Radio del Amor con el libro SEX CODE en la mano"
              referrerPolicy="no-referrer"
              className={`relative z-10 w-full h-full object-cover object-[50%_20%] transition-all duration-500 ${
                audio.isPlaying ? 'scale-[1.03] brightness-105' : 'brightness-95'
              }`}
            />
            {/* Measured bottom contrast scrim preserving full visibility of the book & microphone */}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0B040C]/90 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#120713]/85" />

            {/* Top-left Official Book Cover Logo Presence */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
              <img
                src="/pwa-192x192.png"
                alt="SEX CODE"
                className="w-10 h-10 rounded-xl object-cover ring-1 ring-[#E11D48]/65 shadow-lg shadow-black/70"
              />
            </div>

            {/* Bottom Live Speaking Banner + Waveform */}
            <div className="absolute bottom-4 left-4 right-4 z-20 flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#FF3B6B] font-semibold drop-shadow">
                  {audio.isPlaying
                    ? 'Valeria hablando · En directo'
                    : audio.isLoadingAudio
                      ? 'Preparando voz de Valeria...'
                      : 'Valeria en cabina'}
                </p>
                <p className="text-xs text-[#F2E3F0] mt-0.5 truncate drop-shadow">
                  {currentChapter.block} · Cap. {currentChapter.number} · Voz España
                </p>
              </div>
              {/* Animated Crimson-Lilac Speaking Equalizer */}
              <div className="flex items-end gap-1 h-8 shrink-0" aria-hidden="true">
                {[0, 1, 2, 3, 4, 5].map((bar) => (
                  <span
                    key={bar}
                    className={`w-1.5 rounded-full bg-gradient-to-t from-[#E11D48] via-[#FF1E4D] to-[#C084FC] ${
                      audio.isPlaying ? 'wave-bar' : 'wave-bar-paused'
                    }`}
                    style={{
                      height: `${16 + (bar % 3) * 7}px`,
                      animationDelay: `${bar * 0.13}s`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Subtle luminous speaking rim border when Valeria is talking */}
            {audio.isPlaying && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 ring-2 ring-inset ring-[#FF1E4D]/65 shadow-[inset_0_0_40px_rgba(225,29,72,0.35)]"
              />
            )}
          </div>

          {/* Right Player Controls */}
          <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-5">
            {/* Chapter title + narration mode switch */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="min-w-0">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug">
                  {currentChapter.number}. {currentChapter.title}
                </h2>
                <p className="text-xs text-[#BFA6BC] mt-1">{currentChapter.bookSections}</p>
              </div>

              <div className="inline-flex rounded-xl bg-white/[0.05] p-1 border border-[#E11D48]/25 shrink-0 self-start">
                <button
                  type="button"
                  onClick={() => setNarrationMode('original')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    audio.narrationMode === 'original'
                      ? 'bg-[#9333EA] text-white'
                      : 'text-[#C6B1C4] hover:text-white'
                  }`}
                >
                  Modo 1 · Original
                </button>
                <button
                  type="button"
                  onClick={() => setNarrationMode('coach')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    audio.narrationMode === 'coach'
                      ? 'bg-[#E11D48] text-white'
                      : 'text-[#C6B1C4] hover:text-white'
                  }`}
                >
                  Modo 2 · Valeria Sensual
                </button>
              </div>
            </div>

            {/* Scrubber & Timers */}
            <div className="space-y-2">
              <input
                type="range"
                aria-label="Progreso del episodio"
                min={0}
                max={Math.max(1, Math.floor(audio.duration || currentChapter.durationMinutes * 60))}
                value={Math.floor(audio.currentTime)}
                onChange={(e) => seekTo(Number(e.target.value))}
                className="w-full accent-[#E11D48] cursor-pointer h-1.5 bg-white/15 rounded-lg"
              />
              <div className="flex items-center justify-between text-xs font-mono-num text-[#BFA6BC]">
                <span>{formatClock(audio.currentTime)}</span>
                <span>
                  {audio.sleepSecondsLeft !== null
                    ? `Apagado en ${formatClock(audio.sleepSecondsLeft)}`
                    : `Est. ${currentChapter.durationMinutes} min`}
                </span>
                <span>
                  {audio.duration > 0 ? formatClock(audio.duration) : `${currentChapter.durationMinutes}:00`}
                </span>
              </div>
            </div>

            {/* Transport Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={playPrevChapter}
                  aria-label="Capítulo anterior"
                  className="p-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-[#E4D1E2] transition-colors cursor-pointer"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => seekBy(-15)}
                  aria-label="Retroceder 15 segundos"
                  className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono-num text-[#E4D1E2] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>15</span>
                </button>

                <button
                  type="button"
                  onClick={() => void togglePlayPause()}
                  disabled={audio.isLoadingAudio}
                  aria-label={audio.isPlaying ? 'Pausar' : 'Reproducir'}
                  className="btn-passion w-13 h-13 rounded-full text-white flex items-center justify-center cursor-pointer disabled:opacity-60"
                >
                  {audio.isLoadingAudio ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : audio.isPlaying ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5 ml-0.5 fill-white" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => seekBy(15)}
                  aria-label="Avanzar 15 segundos"
                  className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono-num text-[#E4D1E2] transition-colors cursor-pointer"
                >
                  <span>15</span>
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={playNextChapter}
                  aria-label="Siguiente capítulo"
                  className="p-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-[#E4D1E2] transition-colors cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              {/* Speed, Sleep Timer, Favorite, Offline Download */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const idx = SPEEDS.indexOf(audio.playbackRate);
                    setPlaybackRate(SPEEDS[(idx + 1) % SPEEDS.length]);
                  }}
                  className="px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono-num text-[#F4E6F9] cursor-pointer"
                  title="Cambiar velocidad de reproducción"
                >
                  {audio.playbackRate}x
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const idx = SLEEP_OPTIONS.indexOf(audio.sleepTimerMinutes);
                    setSleepTimer(SLEEP_OPTIONS[(idx + 1) % SLEEP_OPTIONS.length]);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono-num cursor-pointer transition-colors ${
                    audio.sleepTimerMinutes
                      ? 'bg-[#9333EA]/25 text-[#F4E6F9] border border-[#C084FC]/45'
                      : 'bg-white/[0.05] hover:bg-white/[0.1] text-[#D1BDD0]'
                  }`}
                  title="Temporizador de apagado"
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>{audio.sleepTimerMinutes ? `${audio.sleepTimerMinutes}m` : 'Timer'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleFavoriteChapter(currentChapter.id)}
                  aria-label="Guardar capítulo en favoritos"
                  className={`p-2 rounded-xl transition-colors cursor-pointer ${
                    isCurrentFav
                      ? 'bg-[#E11D48]/22 text-[#FF1E4D] border border-[#E11D48]/45'
                      : 'bg-white/[0.05] hover:bg-white/[0.1] text-[#D1BDD0]'
                  }`}
                >
                  <PassionHeartIcon className="w-4 h-4" filled={isCurrentFav} />
                </button>

                <button
                  type="button"
                  disabled={audio.downloadingKey === currentCacheKey}
                  onClick={() =>
                    isCurrentCached
                      ? void removeChapterOffline(currentChapter.id, audio.narrationMode)
                      : void downloadChapterOffline(currentChapter.id, audio.narrationMode)
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                    isCurrentCached
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                      : 'bg-white/[0.05] hover:bg-white/[0.1] text-[#E4D1E2]'
                  }`}
                >
                  {audio.downloadingKey === currentCacheKey ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : isCurrentCached ? (
                    <Trash2 className="w-3.5 h-3.5" />
                  ) : (
                    <Download className="w-3.5 h-3.5" />
                  )}
                  <span>{isCurrentCached ? 'Offline listo' : 'Guardar offline'}</span>
                </button>
              </div>
            </div>

            {audio.audioNotice && (
              <p className="text-xs text-[#FFD1DD] bg-[#E11D48]/14 border border-[#E11D48]/35 rounded-xl px-3.5 py-2">
                {audio.audioNotice}
              </p>
            )}

            {/* Collapsible Episode Script & Open in Book Reader */}
            <div className="pt-3 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowScriptDrawer((s) => !s)}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#C084FC] hover:text-white transition-colors cursor-pointer"
              >
                <LipsIcon className="w-3.5 h-3.5 text-[#FF3B6B]" />
                <span>{showScriptDrawer ? 'Ocultar guion narrado' : 'Leer guion y claves del capítulo'}</span>
                {showScriptDrawer ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('book')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF3B6B] hover:text-white transition-colors cursor-pointer"
              >
                <KeyholeBookIcon className="w-3.5 h-3.5" />
                <span>Abrir en el Libro</span>
              </button>
            </div>

            {showScriptDrawer && (
              <div className="space-y-3 text-sm text-[#E0CEDD]">
                <p className="leading-relaxed">
                  {audio.narrationMode === 'coach'
                    ? currentChapter.mode2Script
                    : currentChapter.mode1Script}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                  {currentChapter.keyTakeaways.map((point, idx) => (
                    <div key={idx} className="rounded-xl bg-white/[0.04] p-3 text-xs text-[#F2E5F0]">
                      {point}
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-[#A98FA6]">{currentChapter.epistemicNote}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SUBTAB 1: Complete 24-Chapter Library */}
      {radioSubTab === 'library' ? (
        <section className="space-y-5">
          {/* Block Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedBlock('ALL');
                setShowFavoritesOnly(false);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedBlock === 'ALL' && !showFavoritesOnly
                  ? 'bg-[#E11D48] text-white'
                  : 'bg-white/[0.05] text-[#CBB7C9] hover:text-white'
              }`}
            >
              Todos ({CHAPTERS.length})
            </button>

            <button
              type="button"
              onClick={() => setShowFavoritesOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                showFavoritesOnly
                  ? 'bg-[#FF1E4D] text-white'
                  : 'bg-white/[0.05] text-[#CBB7C9] hover:text-white'
              }`}
            >
              <PassionHeartIcon className="w-3.5 h-3.5" filled={showFavoritesOnly} />
              <span>Favoritos ({progress.favoriteChapters.length})</span>
            </button>

            {BOOK_BLOCKS.map((blk) => (
              <button
                key={blk.id}
                type="button"
                onClick={() => {
                  setSelectedBlock(blk.id);
                  setShowFavoritesOnly(false);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selectedBlock === blk.id
                    ? 'bg-[#9333EA]/30 text-white border border-[#C084FC]/50'
                    : 'bg-white/[0.04] text-[#B69CB4] hover:text-white'
                }`}
              >
                {blk.id}
              </button>
            ))}
          </div>

          {/* Ordered Chapters Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredChapters.map((ch) => {
              const isActive = audio.currentChapterId === ch.id;
              const isDone = progress.completedChapters.includes(ch.id);
              const isFav = progress.favoriteChapters.includes(ch.id);
              const savedSec = progress.chapterPositions[ch.id] || 0;
              const cached =
                audio.cachedKeys.includes(audioCacheKey(ch.id, 'coach')) ||
                audio.cachedKeys.includes(audioCacheKey(ch.id, 'original'));

              return (
                <article
                  key={ch.id}
                  className={`studio-card studio-card-hover rounded-2xl p-5 flex flex-col justify-between gap-4 ${
                    isActive ? 'ring-1 ring-[#E11D48]/65' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#C084FC]">
                        {ch.block} · Cap. {ch.number} · {ch.durationMinutes} min
                        {cached ? ' · Offline' : ''}
                      </p>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => markChapterCompleted(ch.id)}
                          title={isDone ? 'Marcar como pendiente' : 'Marcar como completado'}
                          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                            isDone ? 'text-emerald-400' : 'text-[#8F778D] hover:text-white'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleFavoriteChapter(ch.id)}
                          title="Favorito"
                          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                            isFav ? 'text-[#FF1E4D]' : 'text-[#8F778D] hover:text-white'
                          }`}
                        >
                          <PassionHeartIcon className="w-4 h-4" filled={isFav} />
                        </button>
                      </div>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-white mb-1.5">
                      {ch.title}
                    </h3>
                    <p className="text-xs text-[#CBB7C9] leading-relaxed mb-2">{ch.summary}</p>
                    <p className="text-[11px] text-[#9E859C]">{ch.epistemicNote}</p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/[0.06]">
                    <div className="text-xs font-mono-num text-[#BFA6BC]">
                      {savedSec > 5 ? `Continuar en ${formatClock(savedSec)}` : isDone ? 'Completado' : 'Sin empezar'}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void playChapter(ch.id, 'original')}
                        className="px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-medium text-[#EFE1ED] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Modo 1
                      </button>
                      <button
                        type="button"
                        onClick={() => void playChapter(ch.id, 'coach')}
                        className="btn-passion inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium text-white cursor-pointer whitespace-nowrap"
                      >
                        <LipsIcon className="w-3.5 h-3.5" />
                        <span>{isActive && audio.isPlaying ? 'Sonando' : 'Valeria'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : (
        /* SUBTAB 2: MODO PASEO */
        <section className="space-y-6">
          <div className="studio-card rounded-3xl overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative min-h-[210px]">
                <img
                  src="/src/assets/images/walk_mode_night_1796473293823.jpg"
                  alt="Paseo nocturno con auriculares"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D050D] via-[#0D050D]/35 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#120713]" />
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#FF3B6B]">
                    Modo Paseo · Seducción en movimiento
                  </p>
                  <p className="text-sm text-[#E4D1E2] mt-1">
                    Camina de noche y deja que la voz de Valeria te acompañe paso a paso.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#C084FC] mb-3">
                    1. Elige la duración de tu caminata
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {WALK_DURATIONS.map((mins) => (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => {
                          setSelectedWalkDuration(mins);
                          updateWalkReminder({...progress.walkReminder, durationMinutes: mins});
                        }}
                        className={`px-4 py-2.5 rounded-xl text-sm font-mono-num font-medium transition-colors cursor-pointer ${
                          selectedWalkDuration === mins
                            ? 'bg-[#E11D48] text-white'
                            : 'bg-white/[0.06] text-[#D8C5D6] hover:bg-white/[0.12]'
                        }`}
                      >
                        {mins} min
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
                  <div>
                    <p className="text-xs text-[#B69CB4]">
                      {audio.walkModeActive ? 'Tiempo restante de caminata' : 'Lista de paseo preparada'}
                    </p>
                    <p className="text-2xl font-mono-num font-semibold text-white mt-0.5">
                      {audio.walkModeActive
                        ? formatClock(audio.walkRemainingSeconds)
                        : `${walkPlaylistChapters.length} cap. · ${totalWalkPlaylistMinutes} min`}
                    </p>
                  </div>

                  {audio.walkModeActive ? (
                    <button
                      type="button"
                      onClick={stopWalkSession}
                      className="px-6 py-3 rounded-2xl bg-[#E11D48] hover:bg-[#BE123C] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Finalizar paseo
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => void startWalkSession(selectedWalkDuration)}
                      className="btn-passion inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-white text-sm font-semibold cursor-pointer"
                    >
                      <StilettoIcon className="w-4 h-4" />
                      <span>Iniciar Modo Paseo ({selectedWalkDuration} min)</span>
                    </button>
                  )}
                </div>

                <p className="text-[11px] text-[#AD93AA] leading-relaxed">
                  Controles de pantalla bloqueada compatibles mediante Media Session API. En iPhone (iOS Safari) inicia la reproducción con un toque y guarda los capítulos offline antes de salir.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Walk Playlist Builder */}
            <div className="lg:col-span-7 studio-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Tu lista de reproducción de paseo
                  </h3>
                  <p className="text-xs text-[#BFA6BC]">
                    Al terminar un capítulo, el reproductor pasa automáticamente al siguiente.
                  </p>
                </div>
                <span className="text-xs font-mono-num text-[#C084FC]">
                  {walkPlaylistChapters.length} en cola
                </span>
              </div>

              <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                {CHAPTERS.map((ch) => {
                  const inQueue = progress.walkPlaylist.includes(ch.id);
                  return (
                    <div
                      key={ch.id}
                      className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border transition-colors ${
                        inQueue
                          ? 'bg-[#E11D48]/16 border-[#E11D48]/40'
                          : 'bg-white/[0.03] border-white/[0.06]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white truncate">
                          {ch.number}. {ch.title}
                        </p>
                        <p className="text-[11px] text-[#B69CB4] font-mono-num">
                          {ch.block} · {ch.durationMinutes} min
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleWalkPlaylistChapter(ch.id)}
                        className={`p-2 rounded-lg shrink-0 transition-colors cursor-pointer ${
                          inQueue
                            ? 'bg-[#E11D48]/25 text-[#FF3B6B] hover:bg-[#E11D48]/40'
                            : 'bg-white/[0.07] text-[#F0E2EE] hover:bg-white/[0.14]'
                        }`}
                        aria-label={inQueue ? 'Quitar de la lista' : 'Añadir a la lista'}
                      >
                        {inQueue ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Walk Reminder Scheduler */}
            <div className="lg:col-span-5 studio-card rounded-2xl p-6 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#FF3B6B] mb-1">
                  Hábito semanal
                </p>
                <h3 className="font-display text-lg font-semibold text-white">
                  Recordatorio de caminata
                </h3>
                <p className="text-xs text-[#BFA6BC] mt-1">
                  Programa tu hora habitual y los días de la semana para recibir aviso.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="walk-time" className="block text-xs text-[#D8C5D6] mb-1.5">
                    Hora habitual de paseo
                  </label>
                  <input
                    id="walk-time"
                    type="time"
                    value={progress.walkReminder.time}
                    onChange={(e) =>
                      updateWalkReminder({...progress.walkReminder, time: e.target.value})
                    }
                    className="w-full rounded-xl bg-[#0A050D] border border-white/15 px-3.5 py-2.5 text-sm font-mono-num text-white focus:outline-none focus:border-[#E11D48]"
                  />
                </div>

                <div>
                  <p className="text-xs text-[#D8C5D6] mb-2">Días de la semana</p>
                  <div className="grid grid-cols-7 gap-1.5">
                    {WEEKDAYS.map((day) => {
                      const active = progress.walkReminder.days.includes(day.id);
                      return (
                        <button
                          key={day.id}
                          type="button"
                          onClick={() => handleToggleDay(day.id)}
                          className={`py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#E11D48] text-white'
                              : 'bg-white/[0.05] text-[#B69CB4] hover:text-white'
                          }`}
                        >
                          {day.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => void handleEnableNotifications()}
                    className={`w-full py-2.5 px-4 rounded-xl text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      progress.walkReminder.enabled
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                        : 'btn-passion text-white'
                    }`}
                  >
                    <Bell className="w-4 h-4" />
                    <span>
                      {progress.walkReminder.enabled
                        ? 'Aviso del navegador activo (desactivar)'
                        : 'Activar aviso del navegador'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadIcsReminder}
                    className="w-full py-2.5 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-[#C084FC]/25 text-sm font-medium text-[#F4E6F9] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <CalendarPlus className="w-4 h-4 text-[#C084FC]" />
                    <span>Añadir a mi calendario (.ics · iPhone/Android)</span>
                  </button>
                </div>

                {reminderStatus && (
                  <p className="text-xs text-[#E4D1E2] bg-white/[0.04] rounded-xl px-3.5 py-2.5 leading-relaxed">
                    {reminderStatus}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
