import {useEffect, useRef, useState} from 'react';
import {
  Send,
  RotateCcw,
  Award,
  Loader2,
  BookmarkCheck,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {useAppState} from '../context/AppStateContext';
import {SIMULATOR_SCENARIOS, type SimulatorScenario} from '../data/challenges';
import {BlindfoldIcon, LipsIcon, SilkFeatherIcon} from './SeductionIcons';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

interface EvaluationReport {
  score: number;
  summary: string;
  strengths: string[];
  improvements: string[];
  betterReplies: {original: string; improved: string; why: string}[];
  nextTip: string;
}

const STARTER_PROMPTS = [
  '¿Qué hago si me pongo nervioso al hablar con una mujer?',
  'Ayúdame a mejorar mi seguridad sin parecer arrogante',
  'Explícame la fórmula Valor + Romance con ejemplos reales',
  '¿Cómo empezar una conversación natural en un café o fiesta?',
  '¿Qué errores suelo cometer en las primeras citas?',
];

const INITIAL_VALERIA_MSG: ChatMessage = {
  role: 'model',
  text: 'A ver, cariño, siéntate cómodo. Aquí estamos a solas y sin filtros: cuéntame qué situación tienes entre manos o qué te está frenando últimamente. Te voy a escuchar de verdad, no te daré la razón por compromiso y vamos a encontrar una forma elegante, picante y auténtica de mejorar tu juego.',
};

export function CoachView() {
  const {currentChapter, recordCoachSession} = useAppState();
  const [mode, setMode] = useState<'coach' | 'simulator'>('coach');

  const [coachMessages, setCoachMessages] = useState<ChatMessage[]>([INITIAL_VALERIA_MSG]);
  const [coachInput, setCoachInput] = useState('');
  const [coachLoading, setCoachLoading] = useState(false);
  const [coachError, setCoachError] = useState<string | null>(null);
  const [coachSavedNotice, setCoachSavedNotice] = useState(false);

  const [selectedScenario, setSelectedScenario] = useState<SimulatorScenario>(SIMULATOR_SCENARIOS[0]);
  const [simMessages, setSimMessages] = useState<ChatMessage[]>([
    {role: 'model', text: SIMULATOR_SCENARIOS[0].openingLine},
  ]);
  const [simInput, setSimInput] = useState('');
  const [simLoading, setSimLoading] = useState(false);
  const [simError, setSimError] = useState<string | null>(null);
  const [evaluating, setEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<EvaluationReport | null>(null);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({behavior: 'smooth', block: 'nearest'});
  }, [coachMessages, simMessages, evaluation]);

  const sendCoachMessage = async (textToSend?: string) => {
    const content = (textToSend ?? coachInput).trim();
    if (!content || coachLoading) return;

    const historySnapshot = coachMessages;
    setCoachMessages((prev) => [...prev, {role: 'user', text: content}]);
    setCoachInput('');
    setCoachError(null);
    setCoachSavedNotice(false);
    setCoachLoading(true);

    try {
      const resp = await fetch('/api/coach/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          mode: 'coach',
          message: `${content}\n\n[Contexto actual del usuario: escuchando Cap. ${currentChapter.number} — ${currentChapter.title}]`,
          history: historySnapshot,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Error conectando con Valeria.');
      }
      setCoachMessages((prev) => [...prev, {role: 'model', text: data.reply}]);
    } catch (err) {
      setCoachError(
        err instanceof Error ? err.message : 'No pudimos conectar con el estudio en este momento.',
      );
    } finally {
      setCoachLoading(false);
    }
  };

  const handleSaveCoachSummary = async () => {
    const userCount = coachMessages.filter((m) => m.role === 'user').length;
    if (userCount === 0) return;
    const lastModel = [...coachMessages].reverse().find((m) => m.role === 'model');
    await recordCoachSession({
      mode: 'coach',
      title: coachMessages.find((m) => m.role === 'user')?.text.slice(0, 64) || 'Consulta con Valeria',
      messageCount: coachMessages.length,
      summary: lastModel?.text.slice(0, 360) || '',
    });
    setCoachSavedNotice(true);
  };

  const handleSelectScenario = (scenario: SimulatorScenario) => {
    setSelectedScenario(scenario);
    setSimMessages([{role: 'model', text: scenario.openingLine}]);
    setEvaluation(null);
    setSimError(null);
  };

  const sendSimMessage = async () => {
    const content = simInput.trim();
    if (!content || simLoading) return;

    const historySnapshot = simMessages;
    setSimMessages((prev) => [...prev, {role: 'user', text: content}]);
    setSimInput('');
    setSimError(null);
    setSimLoading(true);

    try {
      const resp = await fetch('/api/coach/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          mode: 'simulator',
          message: content,
          history: historySnapshot,
          scenario: {
            title: selectedScenario.title,
            setting: selectedScenario.setting,
            personaName: selectedScenario.personaName,
            personaTraits: selectedScenario.personaTraits,
            goal: selectedScenario.goal,
          },
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'No se pudo continuar la simulación.');
      }
      setSimMessages((prev) => [...prev, {role: 'model', text: data.reply}]);
    } catch (err) {
      setSimError(err instanceof Error ? err.message : 'Error en el simulador.');
    } finally {
      setSimLoading(false);
    }
  };

  const handleEvaluateSimulation = async () => {
    if (evaluating) return;
    setEvaluating(true);
    setSimError(null);

    try {
      const resp = await fetch('/api/coach/evaluate', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          history: simMessages,
          scenarioTitle: selectedScenario.title,
          personaName: selectedScenario.personaName,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'No pudimos evaluar la conversación.');
      }
      const report = data.evaluation as EvaluationReport;
      setEvaluation(report);
      await recordCoachSession({
        mode: 'simulator',
        title: `Simulador: ${selectedScenario.title}`,
        scenarioId: selectedScenario.id,
        messageCount: simMessages.length,
        evaluationScore: report.score,
        summary: report.summary,
      });
    } catch (err) {
      setSimError(err instanceof Error ? err.message : 'Error al evaluar la práctica.');
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header + Mode Switch */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#FF3B6B]">
            Sesión Privada · Respeto, Calibraje y Química
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-1">
            Habla con Valeria & Simulador de Citas
          </h1>
        </div>

        <div className="inline-flex rounded-2xl bg-[#100712] p-1 border border-[#E11D48]/25 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMode('coach')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'coach' ? 'btn-passion text-white' : 'text-[#C6B1C4] hover:text-white'
            }`}
          >
            <LipsIcon className="w-4 h-4" />
            <span>Coach Valeria</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('simulator')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'simulator' ? 'btn-passion text-white' : 'text-[#C6B1C4] hover:text-white'
            }`}
          >
            <BlindfoldIcon className="w-4 h-4" />
            <span>Simulador de Citas</span>
          </button>
        </div>
      </div>

      {/* MODE 1: HABLA CON TU COACH (VALERIA) */}
      {mode === 'coach' ? (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <aside className="lg:col-span-4 space-y-4">
            <div className="studio-card rounded-2xl p-5 flex items-center gap-4">
              <img
                src="/src/assets/images/valeria_radio_book_1796479072646.jpg"
                alt="Valeria Coach en cabina con SEX CODE"
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-2xl object-cover object-[50%_18%] ring-1 ring-[#E11D48]/50 shrink-0"
              />
              <div>
                <h2 className="font-display text-lg font-semibold text-white">Valeria</h2>
                <p className="text-xs text-[#FF3B6B]">Love Coach · Directa y seductora</p>
                <p className="text-[11px] text-[#B69CB4] mt-1">
                  Te corrige con humor afilado y te enseña a leer señales con respeto y reciprocidad.
                </p>
              </div>
            </div>

            <div className="studio-card rounded-2xl p-5 space-y-3">
              <p className="text-xs uppercase tracking-[0.16em] text-[#C084FC]">
                Consultas rápidas
              </p>
              <div className="space-y-2">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendCoachMessage(prompt)}
                    disabled={coachLoading}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-[#E11D48]/14 border border-white/[0.06] hover:border-[#E11D48]/35 text-xs text-[#EFE1ED] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 studio-card rounded-3xl flex flex-col min-h-[520px] max-h-[680px]">
            <div className="px-5 py-4 border-b border-white/[0.07] flex items-center justify-between gap-3">
              <p className="text-xs text-[#D5C3D2]">
                Conversación privada · Episodio activo: Cap. {currentChapter.number}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleSaveCoachSummary()}
                  disabled={coachMessages.length < 3}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs text-[#F2E5F0] transition-colors cursor-pointer disabled:opacity-40"
                >
                  <BookmarkCheck className="w-3.5 h-3.5 text-[#C084FC]" />
                  <span>{coachSavedNotice ? 'Guardado' : 'Guardar sesión'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCoachMessages([INITIAL_VALERIA_MSG]);
                    setCoachError(null);
                    setCoachSavedNotice(false);
                  }}
                  aria-label="Reiniciar conversación"
                  className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-[#C6B1C4] hover:text-white cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {coachMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-br from-[#E11D48] to-[#BE123C] text-white'
                        : 'bg-[#180C18] border border-[#C084FC]/20 text-[#F4E8F2]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {coachLoading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl px-4 py-3 bg-[#180C18] border border-[#C084FC]/20 text-xs text-[#FF3B6B] inline-flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Valeria está preparando su respuesta...</span>
                  </div>
                </div>
              )}
              {coachError && (
                <div className="rounded-xl bg-[#E11D48]/14 border border-[#E11D48]/35 px-4 py-3 text-xs text-[#FFD1DD] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-[#FF1E4D]" />
                  <span>{coachError}</span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendCoachMessage();
              }}
              className="p-4 border-t border-white/[0.07] flex items-center gap-2.5"
            >
              <input
                type="text"
                value={coachInput}
                onChange={(e) => setCoachInput(e.target.value)}
                placeholder="Cuéntale a Valeria qué pasó o pregúntale cómo mejorar..."
                className="flex-1 rounded-xl bg-[#0A050D] border border-white/12 px-4 py-3 text-sm text-white placeholder:text-[#8E768C] focus:outline-none focus:border-[#E11D48]"
              />
              <button
                type="submit"
                disabled={coachLoading || !coachInput.trim()}
                aria-label="Enviar mensaje"
                className="btn-passion px-4 py-3 rounded-xl text-white cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </section>
      ) : (
        /* MODE 2: SIMULADOR DE CITAS */
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <aside className="lg:col-span-4 space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[#C084FC]">
              Elige un escenario de seducción
            </p>
            {SIMULATOR_SCENARIOS.map((sc) => {
              const active = sc.id === selectedScenario.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleSelectScenario(sc)}
                  className={`w-full text-left rounded-2xl p-4 transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#E11D48]/18 border-[#E11D48]/50'
                      : 'studio-card border-white/[0.07] hover:border-[#C084FC]/30'
                  }`}
                >
                  <p className="text-[11px] uppercase tracking-wider text-[#FF3B6B]">
                    {sc.personaName} · {sc.difficulty}
                  </p>
                  <h2 className="font-display text-base font-semibold text-white mt-0.5">
                    {sc.title}
                  </h2>
                  <p className="text-xs text-[#CBB7C9] mt-1 leading-relaxed">{sc.setting}</p>
                  <p className="text-[11px] text-[#C084FC] mt-2">Objetivo: {sc.goal}</p>
                </button>
              );
            })}
          </aside>

          <div className="lg:col-span-8 space-y-5">
            <div className="studio-card rounded-3xl flex flex-col min-h-[430px] max-h-[560px]">
              <div className="px-5 py-4 border-b border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-white">
                    Escena activa: {selectedScenario.title} ({selectedScenario.personaName})
                  </p>
                  <p className="text-[11px] text-[#B69CB4]">{selectedScenario.goal}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleEvaluateSimulation()}
                    disabled={evaluating || simMessages.length < 3}
                    className="btn-passion inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer disabled:opacity-40 whitespace-nowrap"
                  >
                    {evaluating ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Award className="w-3.5 h-3.5" />
                    )}
                    <span>Evaluar con Valeria</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectScenario(selectedScenario)}
                    aria-label="Reiniciar escena"
                    className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-[#C6B1C4] hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {simMessages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-br from-[#E11D48] to-[#BE123C] text-white'
                          : 'bg-[#180C18] border border-[#C084FC]/20 text-[#F4E8F2]'
                      }`}
                    >
                      <p className="text-[10px] uppercase tracking-wider opacity-70 mb-1">
                        {msg.role === 'user' ? 'Tú' : selectedScenario.personaName}
                      </p>
                      <p>{msg.text}</p>
                    </div>
                  </div>
                ))}
                {simLoading && (
                  <div className="flex justify-start">
                    <div className="rounded-2xl px-4 py-3 bg-[#180C18] border border-[#C084FC]/20 text-xs text-[#C084FC] inline-flex items-center gap-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{selectedScenario.personaName} está escribiendo...</span>
                    </div>
                  </div>
                )}
                {simError && (
                  <div className="rounded-xl bg-[#E11D48]/14 border border-[#E11D48]/35 px-4 py-3 text-xs text-[#FFD1DD]">
                    {simError}
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void sendSimMessage();
                }}
                className="p-4 border-t border-white/[0.07] flex items-center gap-2.5"
              >
                <input
                  type="text"
                  value={simInput}
                  onChange={(e) => setSimInput(e.target.value)}
                  placeholder={`Responde a ${selectedScenario.personaName} con tu propio estilo...`}
                  className="flex-1 rounded-xl bg-[#0A050D] border border-white/12 px-4 py-3 text-sm text-white placeholder:text-[#8E768C] focus:outline-none focus:border-[#E11D48]"
                />
                <button
                  type="submit"
                  disabled={simLoading || !simInput.trim()}
                  aria-label="Enviar respuesta"
                  className="btn-passion px-4 py-3 rounded-xl text-white cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

            {evaluation && (
              <div className="studio-card rounded-3xl p-6 space-y-5 border border-[#E11D48]/40">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#FF3B6B]">
                      Informe de Valeria · Habilidades de comunicación
                    </p>
                    <h3 className="font-display text-xl font-semibold text-white mt-1">
                      Evaluación de tu conversación
                    </h3>
                    <p className="text-[11px] text-[#B69CB4] mt-0.5">
                      Puntuación orientativa sobre escucha, naturalidad, humor y respeto (no mide «conseguir un sí»).
                    </p>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <p className="text-3xl font-mono-num font-bold text-white">
                      {evaluation.score}
                      <span className="text-base text-[#C084FC]">/100</span>
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#F2E5F0] leading-relaxed italic">«{evaluation.summary}»</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-emerald-500/[0.07] border border-emerald-400/20 p-4 space-y-2">
                    <p className="text-xs font-semibold text-emerald-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Qué hiciste bien</span>
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#EFE1ED]">
                      {evaluation.strengths.map((s, idx) => (
                        <li key={idx}>• {s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-[#E11D48]/[0.09] border border-[#E11D48]/25 p-4 space-y-2">
                    <p className="text-xs font-semibold text-[#FF3B6B] flex items-center gap-1.5">
                      <SilkFeatherIcon className="w-4 h-4" />
                      <span>Qué puedes pulir</span>
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#EFE1ED]">
                      {evaluation.improvements.map((imp, idx) => (
                        <li key={idx}>• {imp}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {evaluation.betterReplies.length > 0 && (
                  <div className="space-y-3">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#C084FC]">
                      Alternativas con más chispa y naturalidad
                    </p>
                    {evaluation.betterReplies.map((item, idx) => (
                      <div key={idx} className="rounded-2xl bg-white/[0.04] p-4 space-y-1.5 text-xs">
                        <p className="text-[#B69CB4]">Dijiste: «{item.original}»</p>
                        <p className="text-white font-medium">Mejor prueba: «{item.improved}»</p>
                        <p className="text-[#D5C3D2]">{item.why}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="rounded-2xl bg-[#9333EA]/16 border border-[#C084FC]/30 p-4 text-xs text-[#F4E8F2]">
                  <strong className="text-[#FF3B6B]">Próximo consejo práctico: </strong>
                  {evaluation.nextTip}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
