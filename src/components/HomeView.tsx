import {useMemo, useState} from 'react';
import {CheckCircle2, Circle, ArrowRight, Clock, Headphones, Play, Download} from 'lucide-react';
import {useAppState} from '../context/AppStateContext';
import {CHAPTERS} from '../data/chapters';
import {FLASHCARDS} from '../data/flashcards';
import {DAILY_CHALLENGES, getLevelForXp, VALERIA_DAILY_MESSAGES} from '../data/challenges';
import {
  BlindfoldIcon,
  KeyholeBookIcon,
  LipsIcon,
  PassionHeartIcon,
  SilkFeatherIcon,
  StilettoIcon,
} from './SeductionIcons';
import {PROMO_POSTER_URL, PROMO_VIDEO_URL, PromoVideoModal} from './PromoVideoModal';

const BOOK_COVER_URL = '/src/assets/images/sex_code_cover_1796476364135.jpg';

function getGreetingByHour(): string {
  const h = new Date().getHours();
  if (h >= 6 && h < 13) return 'Buenos días';
  if (h >= 13 && h < 20) return 'Buenas tardes';
  return 'Buenas noches';
}

export function HomeView() {
  const {
    user,
    progress,
    currentChapter,
    audio,
    playChapter,
    setActiveTab,
    setRadioSubTab,
    setCardsSubTab,
    toggleChallengeCompleted,
  } = useAppState();
  const [showPromoVideo, setShowPromoVideo] = useState(false);

  const dayOfYear = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now.getTime() - start.getTime()) / 86400000);
  }, []);

  const dailyMessage = VALERIA_DAILY_MESSAGES[dayOfYear % VALERIA_DAILY_MESSAGES.length];
  const dailyChallenge = DAILY_CHALLENGES[dayOfYear % DAILY_CHALLENGES.length];
  const challengeDone = progress.completedChallenges.includes(dailyChallenge.id);

  const recommendedChapter = useMemo(() => {
    const nextUnfinished = CHAPTERS.find((c) => !progress.completedChapters.includes(c.id));
    return nextUnfinished || CHAPTERS[0];
  }, [progress.completedChapters]);

  const cardsOfDay = useMemo(() => {
    const first = FLASHCARDS[dayOfYear % FLASHCARDS.length];
    const second = FLASHCARDS[(dayOfYear + 7) % FLASHCARDS.length];
    return [first, second];
  }, [dayOfYear]);

  const {current: levelInfo, progressPct} = getLevelForXp(progress.xp);
  const overallProgressPct = Math.round(
    ((progress.completedChapters.length / CHAPTERS.length) * 0.5 +
      (progress.learnedCards.length / FLASHCARDS.length) * 0.3 +
      (Math.min(progress.completedChallenges.length, 8) / 8) * 0.2) *
      100,
  );

  const firstName = user?.displayName?.split(' ')[0] || 'cariño';

  const handleContinueListening = () => {
    setRadioSubTab('library');
    setActiveTab('radio');
    void playChapter(currentChapter.id, audio.narrationMode);
  };

  const handleOpenWalkMode = () => {
    setRadioSubTab('walk');
    setActiveTab('radio');
  };

  const handleOpenAcademy = () => {
    setCardsSubTab('academy');
    setActiveTab('cards');
  };

  return (
    <div className="space-y-8">
      {/* Hero: Coach Valeria Centerpiece */}
      <section className="studio-card rounded-3xl overflow-hidden relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Coach Valeria Protagonist Portrait (Radio Broadcast + Book in Hand) */}
          <div className="lg:col-span-5 relative aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto lg:min-h-[450px] bg-[#140710] overflow-hidden">
            <img
              src="/src/assets/images/valeria_radio_book_1796479072646.jpg"
              alt="Valeria locutando en la radio con el libro SEX CODE en la mano"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[50%_20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D050D]/90 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#120813]/85" />
            <div className="absolute bottom-4 left-5 right-5 lg:bottom-5 lg:left-6">
              <p className="text-xs uppercase tracking-[0.22em] text-[#FF3B6B] font-semibold drop-shadow">
                Valeria · En el aire
              </p>
              <p className="text-sm text-[#F3E4F1] mt-0.5 drop-shadow">
                Locución nocturna · The Bible of Seduction
              </p>
            </div>
          </div>

          {/* Greeting, Daily Motivational Quote & Seductive Symbol Buttons */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#C084FC] mb-2">
                {getGreetingByHour()}, {firstName} · Nivel {levelInfo.level} · {levelInfo.title}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-white leading-tight mb-4">
                Ella te enseña. <span className="text-[#FF1E4D]">Tú evolucionas.</span>
              </h1>
              <blockquote className="text-base sm:text-lg text-[#F0E2EE] leading-relaxed font-normal">
                «{dailyMessage}»
              </blockquote>
            </div>

            {/* Primary Actions with Custom Seductive Icons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handleContinueListening}
                className="btn-passion inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-white font-semibold text-sm tracking-wide cursor-pointer whitespace-nowrap"
              >
                <LipsIcon className="w-5 h-5" />
                <span>CONTINUAR ESCUCHANDO</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('book')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#E11D48]/14 hover:bg-[#E11D48]/24 border border-[#E11D48]/40 text-sm font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <KeyholeBookIcon className="w-4 h-4 text-[#FF3B6B]" />
                <span>Leer el libro</span>
              </button>

              <button
                type="button"
                onClick={handleOpenWalkMode}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-[#C084FC]/30 text-sm font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <StilettoIcon className="w-4 h-4 text-[#C084FC]" />
                <span>Modo Paseo</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('coach')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-sm font-medium text-[#EFE1ED] transition-colors cursor-pointer whitespace-nowrap"
              >
                <BlindfoldIcon className="w-4 h-4 text-[#FF3B6B]" />
                <span>Coach Valeria</span>
              </button>

              <button
                type="button"
                onClick={() => setShowPromoVideo(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#9333EA]/18 hover:bg-[#9333EA]/30 border border-[#C084FC]/40 text-sm font-medium text-[#F5E8FA] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4 text-[#FF3B6B] fill-[#FF3B6B]" />
                <span>Vídeo oficial</span>
              </button>
            </div>

            {/* Compact Progress Strip */}
            <div className="pt-4 border-t border-white/[0.07] grid grid-cols-3 gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#B69CB4]">Progreso global</p>
                <p className="text-xl sm:text-2xl font-semibold text-white font-mono-num mt-0.5">
                  {overallProgressPct}%
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#B69CB4]">Audio escuchado</p>
                <p className="text-xl sm:text-2xl font-semibold text-white font-mono-num mt-0.5">
                  {progress.listeningMinutes} min
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#B69CB4]">Racha activa</p>
                <p className="text-xl sm:text-2xl font-semibold text-[#FF1E4D] font-mono-num mt-0.5">
                  {progress.streakDays} {progress.streakDays === 1 ? 'día' : 'días'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Book Cover Edition Spotlight + Recommended Chapter + Daily Challenge */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Re-imagined Book Cover Card — The Bible of Seduction */}
        <div className="lg:col-span-4 studio-card studio-card-hover rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-24 sm:w-28 aspect-[3/4] rounded-xl overflow-hidden shrink-0 ring-1 ring-[#E11D48]/50 shadow-[0_14px_34px_-10px_rgba(225,29,72,0.55)]">
              <img
                src={BOOK_COVER_URL}
                alt="Portada SEX CODE — The Bible of Seduction"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0 space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#FF3B6B]">
                The Bible of Seduction
              </p>
              <h2 className="font-display text-lg sm:text-xl font-semibold text-white leading-snug">
                Lee el libro desde la app
              </h2>
              <p className="text-xs text-[#CBB7C9] leading-relaxed">
                Los 24 capítulos en lector nocturno interactivo y soporte para abrir tu propia copia en PDF, MD o TXT.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab('book')}
            className="w-full py-2.5 px-4 rounded-xl bg-[#E11D48]/18 hover:bg-[#E11D48]/30 border border-[#E11D48]/45 text-sm font-medium text-white inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <KeyholeBookIcon className="w-4 h-4 text-[#FF3B6B]" />
            <span>Abrir sala de lectura</span>
          </button>
        </div>

        {/* Recommended Chapter */}
        <div className="lg:col-span-4 studio-card studio-card-hover rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#C084FC] mb-1.5">
              Capítulo recomendado · {recommendedChapter.block}
            </p>
            <h2 className="font-display text-lg sm:text-xl font-semibold text-white mb-2 leading-snug">
              {recommendedChapter.number}. {recommendedChapter.title}
            </h2>
            <p className="text-xs text-[#CBB7C9] leading-relaxed mb-3">
              {recommendedChapter.summary}
            </p>
            <div className="flex items-center gap-3 text-[11px] text-[#B69CB4] font-mono-num">
              <span className="inline-flex items-center gap-1">
                <Headphones className="w-3.5 h-3.5 text-[#C084FC]" />
                {progress.completedChapters.length}/{CHAPTERS.length} cap.
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#FF3B6B]" />
                {recommendedChapter.durationMinutes} min
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setRadioSubTab('library');
              setActiveTab('radio');
              void playChapter(recommendedChapter.id, 'coach');
            }}
            className="btn-passion w-full py-2.5 px-4 rounded-xl text-white text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <PassionHeartIcon className="w-4 h-4" filled />
            <span>Escuchar con Valeria</span>
          </button>
        </div>

        {/* Daily Challenge */}
        <div className="lg:col-span-4 studio-card studio-card-hover rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#FF3B6B]">
                Reto diario · {dailyChallenge.category}
              </p>
              <span className="text-xs font-mono-num text-[#C084FC]">+{dailyChallenge.xp} XP</span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-semibold text-white mb-1.5 leading-snug">
              {dailyChallenge.title}
            </h2>
            <p className="text-xs text-[#CBB7C9] leading-relaxed mb-2.5">
              {dailyChallenge.description}
            </p>
            <p className="text-xs text-[#E8D5E6] italic">
              Valeria: «{dailyChallenge.coachTip}»
            </p>
          </div>

          <button
            type="button"
            onClick={() => toggleChallengeCompleted(dailyChallenge.id, dailyChallenge.xp)}
            className={`w-full py-2.5 px-4 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer ${
              challengeDone
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/35'
                : 'bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/10'
            }`}
          >
            {challengeDone ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Reto cumplido hoy</span>
              </>
            ) : (
              <>
                <Circle className="w-4 h-4 text-[#FF3B6B]" />
                <span>Marcar reto cumplido</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* Fichas del día + Escuela de Seducción */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#C084FC]">
                El Código · Píldoras de seducción
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-white mt-1">
                Fichas del día
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setCardsSubTab('cards');
                setActiveTab('cards');
              }}
              className="inline-flex items-center gap-1.5 text-sm text-[#FF3B6B] hover:text-white transition-colors cursor-pointer"
            >
              <span>Ver las {FLASHCARDS.length} fichas</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cardsOfDay.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  setCardsSubTab('cards');
                  setActiveTab('cards');
                }}
                className="studio-card studio-card-hover rounded-2xl overflow-hidden text-left group cursor-pointer flex flex-col"
              >
                <div className="h-36 w-full relative overflow-hidden bg-[#150812]">
                  <img
                    src={card.imageUrl}
                    alt={card.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#110610] via-[#110610]/40 to-transparent" />
                  <p className="absolute bottom-2.5 left-4 right-4 text-[11px] uppercase tracking-wider text-[#F4DCEF]">
                    {card.category} · {card.chapterRef}
                  </p>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white mb-1">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#CBB7C9] leading-relaxed">{card.concept}</p>
                  </div>
                  <p className="text-xs text-[#FF3B6B] font-medium pt-2 border-t border-white/[0.06]">
                    «{card.memoryPhrase}»
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Escuela de Seducción Quick Launch */}
        <div className="lg:col-span-4 studio-card studio-card-hover rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="w-10 h-10 rounded-xl bg-[#E11D48]/18 border border-[#E11D48]/40 flex items-center justify-center mb-4">
              <SilkFeatherIcon className="w-5 h-5 text-[#FF3B6B]" />
            </div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#C084FC] mb-1">
              Programa en 7 niveles
            </p>
            <h2 className="font-display text-xl font-semibold text-white mb-2">
              Escuela de Seducción
            </h2>
            <p className="text-sm text-[#CBB7C9] leading-relaxed mb-4">
              De «Conócete» a «Domina tu Evolución» con lecciones vinculadas a cada capítulo, ejercicios reales y test interactivos.
            </p>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-[#DFCDE0]">
                <span>Nivel {levelInfo.level} · {levelInfo.title}</span>
                <span className="font-mono-num">{progressPct}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/[0.08] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#E11D48] to-[#A855F7]"
                  style={{width: `${progressPct}%`}}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleOpenAcademy}
            className="w-full py-3 px-4 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-[#C084FC]/30 text-sm font-medium text-white inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <SilkFeatherIcon className="w-4 h-4 text-[#C084FC]" />
            <span>Entrar en la Escuela</span>
          </button>
        </div>
      </section>

      {/* Official Valeria Presentation Video Banner (Watch & Download MP4) */}
      <section className="studio-card rounded-3xl overflow-hidden border border-[#E11D48]/35">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6 p-5 sm:p-7">
          <button
            type="button"
            onClick={() => setShowPromoVideo(true)}
            className="md:col-span-4 lg:col-span-3 relative aspect-[9/16] max-w-[200px] mx-auto md:mx-0 w-full rounded-2xl overflow-hidden ring-1 ring-[#E11D48]/55 shadow-[0_18px_50px_-12px_rgba(225,29,72,0.55)] group cursor-pointer"
            aria-label="Reproducir vídeo oficial de Valeria"
          >
            <img
              src={PROMO_POSTER_URL}
              alt="Valeria presenta Radio del Amor y SEX CODE"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors flex items-center justify-center">
              <span className="btn-passion w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl">
                <Play className="w-6 h-6 ml-0.5 fill-white" />
              </span>
            </div>
          </button>

          <div className="md:col-span-8 lg:col-span-9 space-y-4 text-center md:text-left">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#FF3B6B] font-semibold">
                Spot Oficial · Radio del Amor · 1:26 HD
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-1">
                Valeria presenta su programa y SEX CODE
              </h2>
              <p className="text-sm text-[#D5C3D2] leading-relaxed mt-2 max-w-2xl mx-auto md:mx-0">
                Mira o descarga el vídeo oficial con la misma voz sensual de Valeria y música nocturna envolvente: qué es la academia, cuál es su objetivo y cómo usar la radio, el libro, las fichas y el simulador de citas.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3">
              <button
                type="button"
                onClick={() => setShowPromoVideo(true)}
                className="btn-passion inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Reproducir vídeo con sonido</span>
              </button>

              <a
                href={PROMO_VIDEO_URL}
                download="SEX-CODE-Valeria-Presentacion.mp4"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-[#C084FC]/35 text-sm font-medium text-[#F4E6F9] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4 text-[#C084FC]" />
                <span>Descargar MP4 (Reels / TikTok)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <PromoVideoModal open={showPromoVideo} onClose={() => setShowPromoVideo(false)} />
    </div>
  );
}
