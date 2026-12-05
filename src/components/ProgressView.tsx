import {useState} from 'react';
import {
  Clock,
  CheckCircle2,
  Circle,
  Cloud,
  CloudOff,
  LogIn,
  LogOut,
  Target,
  Award,
  Save,
  Smartphone,
} from 'lucide-react';
import {useAppState} from '../context/AppStateContext';
import {CHAPTERS} from '../data/chapters';
import {FLASHCARDS} from '../data/flashcards';
import {DAILY_CHALLENGES, getLevelForXp} from '../data/challenges';
import {ACADEMY_LEVELS} from '../data/academy';
import {usePWAInstall} from '../hooks/usePWAInstall';
import {CorsetIcon, CuffsIcon, PassionHeartIcon, SilkFeatherIcon} from './SeductionIcons';

const DAY_LABELS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

export function ProgressView() {
  const {
    user,
    syncStatus,
    loginWithGoogle,
    logout,
    progress,
    savedSessions,
    toggleChallengeCompleted,
    updatePersonalGoal,
  } = useAppState();
  const {canPromptInstall, isInstalled, promptInstall} = usePWAInstall();

  const [goalDraft, setGoalDraft] = useState(progress.personalGoal);
  const [goalSaved, setGoalSaved] = useState(false);

  const {current: levelInfo, next: nextLevel, progressPct} = getLevelForXp(progress.xp);
  const totalAcademyLessons = ACADEMY_LEVELS.reduce((sum, l) => sum + l.lessons.length, 0);
  const maxWeekly = Math.max(20, ...progress.weeklyMinutes);

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    updatePersonalGoal(goalDraft.trim());
    setGoalSaved(true);
    window.setTimeout(() => setGoalSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#FF3B6B]">
            Panel de Evolución · Dominio Personal
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-1">
            Mi progreso
          </h1>
        </div>
        <p className="text-xs text-[#D5C3D2] font-mono-num">
          Nivel {levelInfo.level} · {levelInfo.title} · {progress.xp} XP
        </p>
      </div>

      {/* Level Banner + 4 Core Metrics */}
      <section className="studio-card rounded-3xl p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <img
                src="/pwa-192x192.png"
                alt="SEX CODE — The Bible of Seduction"
                className="w-16 h-16 rounded-2xl object-cover ring-1 ring-[#E11D48]/60 shadow-lg shadow-[#E11D48]/35"
              />
              <span className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-lg bg-gradient-to-br from-[#E11D48] to-[#9333EA] text-white font-mono-num text-xs font-bold flex items-center justify-center ring-2 ring-[#0D050D]">
                {levelInfo.level}
              </span>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#C084FC]">Tu rango actual</p>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                {levelInfo.title}
              </h2>
              <p className="text-xs text-[#CBB7C9]">
                {nextLevel
                  ? `Te faltan ${Math.max(0, nextLevel.minXp - progress.xp)} XP para alcanzar «${nextLevel.title}»`
                  : 'Has alcanzado el rango máximo de evolución consciente.'}
              </p>
            </div>
          </div>

          <div className="w-full md:w-72 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono-num text-[#E4D1E2]">
              <span>{progress.xp} XP</span>
              <span>{progressPct}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/[0.08] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#E11D48] via-[#FF1E4D] to-[#A855F7] transition-all duration-500"
                style={{width: `${progressPct}%`}}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-white/[0.07]">
          <div className="rounded-2xl bg-white/[0.03] p-4">
            <PassionHeartIcon className="w-4 h-4 text-[#FF3B6B] mb-2" filled />
            <p className="text-2xl font-mono-num font-semibold text-white">
              {progress.completedChapters.length}/{CHAPTERS.length}
            </p>
            <p className="text-xs text-[#BFA6BC] mt-0.5">Capítulos completados</p>
          </div>

          <div className="rounded-2xl bg-white/[0.03] p-4">
            <Clock className="w-4 h-4 text-[#C084FC] mb-2" />
            <p className="text-2xl font-mono-num font-semibold text-white">
              {progress.listeningMinutes} min
            </p>
            <p className="text-xs text-[#BFA6BC] mt-0.5">Audio acumulado</p>
          </div>

          <div className="rounded-2xl bg-white/[0.03] p-4">
            <CorsetIcon className="w-4 h-4 text-[#FF3B6B] mb-2" />
            <p className="text-2xl font-mono-num font-semibold text-white">
              {progress.learnedCards.length}/{FLASHCARDS.length}
            </p>
            <p className="text-xs text-[#BFA6BC] mt-0.5">Fichas aprendidas</p>
          </div>

          <div className="rounded-2xl bg-white/[0.03] p-4">
            <CuffsIcon className="w-4 h-4 text-[#C084FC] mb-2" />
            <p className="text-2xl font-mono-num font-semibold text-white">
              {progress.completedLessons.length}/{totalAcademyLessons}
            </p>
            <p className="text-xs text-[#BFA6BC] mt-0.5">
              Lecciones · Racha {progress.streakDays}d
            </p>
          </div>
        </div>
      </section>

      {/* Weekly Chart + Personal Goal & Sync */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 studio-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#C084FC]">
                Evolución semanal
              </p>
              <h3 className="font-display text-lg font-semibold text-white mt-0.5">
                Minutos de escucha y lectura (Lun – Dom)
              </h3>
            </div>
            <span className="text-xs font-mono-num text-[#D5C3D2]">
              Total semana: {progress.weeklyMinutes.reduce((a, b) => a + b, 0)} min
            </span>
          </div>

          <div className="w-full pt-2">
            <svg
              viewBox="0 0 420 175"
              className="w-full h-44 overflow-visible"
              role="img"
              aria-label="Gráfico semanal de minutos de escucha"
            >
              <defs>
                <linearGradient id="crimsonLilacBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF1E4D" />
                  <stop offset="100%" stopColor="#9333EA" />
                </linearGradient>
              </defs>
              {[0.25, 0.5, 0.75, 1].map((line, i) => (
                <line
                  key={i}
                  x1="0"
                  x2="420"
                  y1={140 - line * 115}
                  y2={140 - line * 115}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="3 4"
                />
              ))}
              {progress.weeklyMinutes.map((mins, idx) => {
                const barW = 34;
                const gap = 26;
                const x = 14 + idx * (barW + gap);
                const h = Math.max(6, Math.round((mins / maxWeekly) * 115));
                const y = 140 - h;
                return (
                  <g key={DAY_LABELS[idx]}>
                    <rect
                      x={x}
                      y={y}
                      width={barW}
                      height={h}
                      rx="8"
                      fill={mins > 0 ? 'url(#crimsonLilacBar)' : 'rgba(225,29,72,0.18)'}
                    />
                    <text
                      x={x + barW / 2}
                      y={y - 7}
                      textAnchor="middle"
                      fill="#E4D1E2"
                      fontSize="11"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {mins}m
                    </text>
                    <text
                      x={x + barW / 2}
                      y="162"
                      textAnchor="middle"
                      fill="#B69CB4"
                      fontSize="11"
                    >
                      {DAY_LABELS[idx]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Personal Goal + Cloud Account */}
        <div className="lg:col-span-5 space-y-5">
          <form onSubmit={handleSaveGoal} className="studio-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-[#FF3B6B]" />
              <h3 className="font-display text-lg font-semibold text-white">Objetivo personal</h3>
            </div>
            <textarea
              rows={3}
              maxLength={240}
              value={goalDraft}
              onChange={(e) => setGoalDraft(e.target.value)}
              className="w-full rounded-xl bg-[#0A050D] border border-white/12 p-3 text-xs sm:text-sm text-white placeholder:text-[#8E768C] focus:outline-none focus:border-[#E11D48] resize-none"
              placeholder="Define tu meta para los próximos 30 días..."
            />
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] text-[#B69CB4] font-mono-num">
                {goalDraft.length}/240
              </span>
              <button
                type="submit"
                className="btn-passion inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-xs font-medium cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{goalSaved ? 'Meta guardada' : 'Guardar objetivo'}</span>
              </button>
            </div>
          </form>

          <div className="studio-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {user ? (
                  <Cloud className="w-4 h-4 text-emerald-400" />
                ) : (
                  <CloudOff className="w-4 h-4 text-[#C084FC]" />
                )}
                <h3 className="font-display text-base font-semibold text-white">
                  Sincronización en la nube
                </h3>
              </div>
              <span className="text-[11px] font-mono-num text-[#C084FC]">
                {user ? (syncStatus === 'synced' ? 'Sincronizado' : syncStatus) : 'Solo local'}
              </span>
            </div>

            <p className="text-xs text-[#CBB7C9] leading-relaxed">
              {user
                ? `Conectado como ${user.displayName || user.email}. Tu progreso, favoritos, retos y evaluaciones se sincronizan en todos tus dispositivos.`
                : 'Inicia sesión con Google para guardar tu avance, favoritos y sesiones de coach en la nube.'}
            </p>

            <div className="flex flex-wrap gap-2">
              {user ? (
                <button
                  type="button"
                  onClick={() => void logout()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-medium text-white cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Cerrar sesión</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void loginWithGoogle()}
                  className="btn-passion inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-white cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Iniciar sesión con Google</span>
                </button>
              )}

              {!isInstalled && canPromptInstall && (
                <button
                  type="button"
                  onClick={() => void promptInstall()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-[#C084FC]/25 text-xs font-medium text-[#F4E6F9] cursor-pointer"
                >
                  <Smartphone className="w-3.5 h-3.5 text-[#C084FC]" />
                  <span>Instalar PWA</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Daily Challenges Board + Recent Coach/Simulator Evaluations */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 studio-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#FF3B6B]">
                Acción real fuera de la pantalla
              </p>
              <h3 className="font-display text-lg font-semibold text-white mt-0.5">
                Retos diarios y hábitos
              </h3>
            </div>
            <span className="text-xs font-mono-num text-[#C084FC]">
              {progress.completedChallenges.length}/{DAILY_CHALLENGES.length}
            </span>
          </div>

          <div className="space-y-2.5">
            {DAILY_CHALLENGES.map((chlg) => {
              const done = progress.completedChallenges.includes(chlg.id);
              return (
                <button
                  key={chlg.id}
                  type="button"
                  onClick={() => toggleChallengeCompleted(chlg.id, chlg.xp)}
                  className={`w-full text-left p-4 rounded-2xl border transition-colors cursor-pointer flex items-start gap-3 ${
                    done
                      ? 'bg-emerald-500/[0.08] border-emerald-400/25'
                      : 'bg-white/[0.03] border-white/[0.06] hover:border-[#E11D48]/35'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#A98FA6] shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-white">{chlg.title}</p>
                      <span className="text-[11px] font-mono-num text-[#C084FC] shrink-0">
                        +{chlg.xp} XP
                      </span>
                    </div>
                    <p className="text-xs text-[#CBB7C9] mt-1 leading-relaxed">{chlg.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 studio-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <SilkFeatherIcon className="w-4 h-4 text-[#FF3B6B]" />
            <h3 className="font-display text-lg font-semibold text-white">
              Sesiones con Valeria y Simulador
            </h3>
          </div>

          {savedSessions.length === 0 ? (
            <p className="text-xs text-[#BFA6BC] leading-relaxed">
              Cuando evalúes una práctica en el Simulador de Citas o guardes una consulta con Valeria, aparecerán aquí para seguir tu evolución.
            </p>
          ) : (
            <div className="space-y-3">
              {savedSessions.map((sess) => (
                <div
                  key={sess.id}
                  className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs uppercase tracking-wider text-[#C084FC]">
                      {sess.mode === 'simulator' ? 'Simulador de Citas' : 'Consulta Coach'}
                    </p>
                    {typeof sess.evaluationScore === 'number' && (
                      <span className="text-xs font-mono-num font-semibold text-[#FF3B6B] inline-flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" />
                        {sess.evaluationScore}/100
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-white">{sess.title}</p>
                  {sess.summary && (
                    <p className="text-xs text-[#CBB7C9] line-clamp-3 leading-relaxed">
                      {sess.summary}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
