import {useMemo, useState} from 'react';
import {
  Search,
  Shuffle,
  CheckCircle2,
  Circle,
  BookMarked,
  ChevronRight,
  ChevronLeft,
  X,
  Check,
  AlertTriangle,
} from 'lucide-react';
import {useAppState} from '../context/AppStateContext';
import {FLASHCARDS, FLASHCARD_CATEGORIES, type Flashcard} from '../data/flashcards';
import {ACADEMY_LEVELS} from '../data/academy';
import {GLOSSARY_ITEMS} from '../data/glossary';
import {
  CorsetIcon,
  LipsIcon,
  PassionHeartIcon,
  SilkFeatherIcon,
} from './SeductionIcons';

export function CardsView() {
  const {
    cardsSubTab,
    setCardsSubTab,
    progress,
    toggleLearnedCard,
    toggleFavoriteCard,
    toggleLessonCompleted,
    saveQuizScore,
  } = useAppState();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [activeCardModal, setActiveCardModal] = useState<Flashcard | null>(null);
  const [studyModeOpen, setStudyModeOpen] = useState(false);
  const [studyIndex, setStudyIndex] = useState(0);
  const [studyRevealed, setStudyRevealed] = useState(false);

  const [selectedLevelId, setSelectedLevelId] = useState<string>(ACADEMY_LEVELS[0].id);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({});
  const [glossarySearch, setGlossarySearch] = useState('');

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FLASHCARDS.filter((card) => {
      if (selectedCategory !== 'ALL' && card.category !== selectedCategory) return false;
      if (favoritesOnly && !progress.favoriteCards.includes(card.id)) return false;
      if (q) {
        const hay = `${card.title} ${card.concept} ${card.category} ${card.memoryPhrase} ${card.explanation}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, selectedCategory, favoritesOnly, progress.favoriteCards]);

  const studyDeck = useMemo(() => {
    const unlearned = FLASHCARDS.filter((c) => !progress.learnedCards.includes(c.id));
    const learned = FLASHCARDS.filter((c) => progress.learnedCards.includes(c.id));
    return [...unlearned, ...learned];
  }, [progress.learnedCards]);

  const currentStudyCard = studyDeck[studyIndex % studyDeck.length] || FLASHCARDS[0];

  const handleRandomCard = () => {
    const pool = filteredCards.length > 0 ? filteredCards : FLASHCARDS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setActiveCardModal(pick);
  };

  const selectedLevel =
    ACADEMY_LEVELS.find((lvl) => lvl.id === selectedLevelId) || ACADEMY_LEVELS[0];

  const handleSubmitQuiz = () => {
    let correct = 0;
    selectedLevel.quiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) correct += 1;
    });
    const pct = Math.round((correct / selectedLevel.quiz.length) * 100);
    setQuizSubmitted((prev) => ({...prev, [selectedLevel.id]: true}));
    saveQuizScore(selectedLevel.id, pct);
  };

  const filteredGlossary = useMemo(() => {
    const q = glossarySearch.trim().toLowerCase();
    if (!q) return GLOSSARY_ITEMS;
    return GLOSSARY_ITEMS.filter((item) =>
      `${item.term} ${item.bookDefinition} ${item.coachNote}`.toLowerCase().includes(q),
    );
  }, [glossarySearch]);

  return (
    <div className="space-y-6">
      {/* Header + Sub-tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#FF3B6B]">
            The Bible of Seduction · 14 Categorías · 7 Niveles
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-1">
            El Código & Escuela de Seducción
          </h1>
        </div>

        <div className="inline-flex rounded-2xl bg-[#100712] p-1 border border-[#E11D48]/25 self-start md:self-auto overflow-x-auto max-w-full">
          <button
            type="button"
            onClick={() => setCardsSubTab('cards')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              cardsSubTab === 'cards' ? 'btn-passion text-white' : 'text-[#C6B1C4] hover:text-white'
            }`}
          >
            <CorsetIcon className="w-4 h-4" />
            <span>Fichas ({FLASHCARDS.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setCardsSubTab('academy')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              cardsSubTab === 'academy' ? 'btn-passion text-white' : 'text-[#C6B1C4] hover:text-white'
            }`}
          >
            <SilkFeatherIcon className="w-4 h-4" />
            <span>Escuela (7)</span>
          </button>
          <button
            type="button"
            onClick={() => setCardsSubTab('glossary')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              cardsSubTab === 'glossary' ? 'btn-passion text-white' : 'text-[#C6B1C4] hover:text-white'
            }`}
          >
            <BookMarked className="w-4 h-4" />
            <span>Glosario</span>
          </button>
        </div>
      </div>

      {/* TAB 1: EL CÓDIGO — FICHAS VISUALES */}
      {cardsSubTab === 'cards' && (
        <section className="space-y-5">
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#A98FA6] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por concepto, emoción o categoría..."
                className="w-full rounded-xl bg-[#100712] border border-white/12 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-[#8E768C] focus:outline-none focus:border-[#E11D48]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFavoritesOnly((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  favoritesOnly
                    ? 'bg-[#E11D48] text-white'
                    : 'bg-white/[0.05] hover:bg-white/[0.1] text-[#E4D1E2]'
                }`}
              >
                <PassionHeartIcon className="w-3.5 h-3.5" filled={favoritesOnly} />
                <span>Favoritas ({progress.favoriteCards.length})</span>
              </button>

              <button
                type="button"
                onClick={handleRandomCard}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-[#C084FC]/25 text-xs font-medium text-[#F4E6F9] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Shuffle className="w-3.5 h-3.5 text-[#C084FC]" />
                <span>Carta al azar</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setStudyIndex(0);
                  setStudyRevealed(false);
                  setStudyModeOpen(true);
                }}
                className="btn-passion inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
              >
                <LipsIcon className="w-3.5 h-3.5" />
                <span>Modo memorización</span>
              </button>
            </div>
          </div>

          {/* 14 Categories Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCategory === 'ALL'
                  ? 'bg-[#E11D48] text-white'
                  : 'bg-white/[0.04] text-[#C6B1C4] hover:text-white'
              }`}
            >
              Todas (14)
            </button>
            {FLASHCARD_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#9333EA]/30 text-white border border-[#C084FC]/50'
                    : 'bg-white/[0.04] text-[#B69CB4] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredCards.length === 0 ? (
            <div className="studio-card rounded-2xl p-10 text-center">
              <p className="text-sm text-[#CBB7C9]">
                No encontramos fichas con ese filtro. Prueba otra categoría o limpia la búsqueda.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredCards.map((card) => {
                const isLearned = progress.learnedCards.includes(card.id);
                const isFav = progress.favoriteCards.includes(card.id);
                return (
                  <article
                    key={card.id}
                    className="studio-card studio-card-hover rounded-2xl overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-36 relative overflow-hidden bg-[#150812]">
                        <img
                          src={card.imageUrl}
                          alt={card.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#110610] via-[#110610]/45 to-transparent" />
                        <div className="absolute top-3 right-3">
                          <button
                            type="button"
                            onClick={() => toggleFavoriteCard(card.id)}
                            aria-label="Favorita"
                            className="p-2 rounded-full bg-black/55 backdrop-blur-md text-white hover:bg-black/75 cursor-pointer"
                          >
                            <PassionHeartIcon
                              className={`w-3.5 h-3.5 ${isFav ? 'text-[#FF1E4D]' : 'text-white'}`}
                              filled={isFav}
                            />
                          </button>
                        </div>
                        <p className="absolute bottom-2.5 left-4 right-4 text-[11px] uppercase tracking-wider text-[#F4DCEF]">
                          {card.category} · {card.chapterRef}
                        </p>
                      </div>

                      <div className="p-5 space-y-3">
                        <h2 className="font-display text-lg font-semibold text-white leading-snug">
                          {card.title}
                        </h2>
                        <p className="text-xs text-[#F4E6F0] font-medium leading-relaxed">
                          {card.concept}
                        </p>
                        <p className="text-xs text-[#CBB7C9] leading-relaxed">{card.explanation}</p>

                        <div className="pt-2 space-y-2 text-xs">
                          <p className="text-[#E4D1E2]">
                            <span className="text-[#C084FC] font-semibold">Ejemplo: </span>
                            {card.practicalExample}
                          </p>
                          <p className="text-emerald-300/90">
                            <span className="font-semibold">Qué hacer: </span>
                            {card.doAction}
                          </p>
                          <p className="text-rose-300/90">
                            <span className="font-semibold">Qué evitar: </span>
                            {card.avoidAction}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-3 border-t border-white/[0.06] space-y-3">
                      <p className="text-xs italic text-[#FF3B6B]">«{card.memoryPhrase}»</p>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] text-[#9E859C] truncate">{card.sourceType}</span>
                        <button
                          type="button"
                          onClick={() => toggleLearnedCard(card.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                            isLearned
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/35'
                              : 'bg-white/[0.06] hover:bg-white/[0.12] text-white'
                          }`}
                        >
                          {isLearned ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                          <span>{isLearned ? 'Aprendida' : 'Marcar aprendida'}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 2: ESCUELA DE SEDUCCIÓN (7 NIVELES) */}
      {cardsSubTab === 'academy' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-2.5">
            {ACADEMY_LEVELS.map((lvl) => {
              const completedCount = lvl.lessons.filter((l) =>
                progress.completedLessons.includes(l.id),
              ).length;
              const quizScore = progress.quizScores[lvl.id];
              const active = lvl.id === selectedLevel.id;

              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setSelectedLevelId(lvl.id)}
                  className={`w-full text-left rounded-2xl p-4 transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#E11D48]/18 border-[#E11D48]/50'
                      : 'studio-card border-white/[0.07] hover:border-[#C084FC]/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#FF3B6B] font-mono-num">
                      Nivel {lvl.number}
                    </span>
                    <span className="text-[11px] font-mono-num text-[#D5C3D2]">
                      {completedCount}/{lvl.lessons.length}
                      {typeof quizScore === 'number' ? ` · Test ${quizScore}%` : ''}
                    </span>
                  </div>
                  <h2 className="font-display text-lg font-semibold text-white">{lvl.title}</h2>
                  <p className="text-xs text-[#BFA6BC] mt-0.5">{lvl.subtitle}</p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="studio-card rounded-2xl p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#FF3B6B] mb-1">
                Escuela de Seducción · Nivel {selectedLevel.number}
              </p>
              <h2 className="font-display text-2xl font-semibold text-white mb-2">
                {selectedLevel.title}
              </h2>
              <p className="text-sm text-[#E8D5E6] italic">
                Valeria: «{selectedLevel.coachIntro}»
              </p>
            </div>

            <div className="space-y-4">
              {selectedLevel.lessons.map((lesson, idx) => {
                const done = progress.completedLessons.includes(lesson.id);
                return (
                  <div key={lesson.id} className="studio-card rounded-2xl p-5 space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[#C084FC]">
                          Lección {idx + 1} · Origen: {lesson.chapterOrigin}
                        </p>
                        <h3 className="font-display text-lg font-semibold text-white mt-0.5">
                          {lesson.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleLessonCompleted(lesson.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium shrink-0 cursor-pointer transition-colors ${
                          done
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/35'
                            : 'bg-white/[0.06] hover:bg-white/[0.12] text-white'
                        }`}
                      >
                        {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                        <span>{done ? 'Completada' : 'Completar'}</span>
                      </button>
                    </div>

                    <p className="text-sm text-[#D8C5D6] leading-relaxed">{lesson.summary}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3.5">
                        <p className="text-[11px] uppercase tracking-wider text-[#C084FC] mb-1">
                          Ejemplo práctico
                        </p>
                        <p className="text-xs text-[#EFE1ED] leading-relaxed">{lesson.example}</p>
                      </div>
                      <div className="rounded-xl bg-[#E11D48]/12 border border-[#E11D48]/30 p-3.5">
                        <p className="text-[11px] uppercase tracking-wider text-[#FF3B6B] mb-1">
                          Ejercicio de campo
                        </p>
                        <p className="text-xs text-[#FBF2F7] leading-relaxed">{lesson.exercise}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="studio-card rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#C084FC]">
                    Comprobación de nivel
                  </p>
                  <h3 className="font-display text-xl font-semibold text-white mt-0.5">
                    Test de conocimientos · Nivel {selectedLevel.number}
                  </h3>
                </div>
                {typeof progress.quizScores[selectedLevel.id] === 'number' && (
                  <span className="text-xs font-mono-num text-emerald-300">
                    Mejor marca: {progress.quizScores[selectedLevel.id]}%
                  </span>
                )}
              </div>

              <div className="space-y-5">
                {selectedLevel.quiz.map((q, qIdx) => {
                  const chosen = quizAnswers[q.id];
                  const isSubmitted = Boolean(quizSubmitted[selectedLevel.id]);
                  return (
                    <div key={q.id} className="space-y-2.5">
                      <p className="text-sm font-medium text-white">
                        {qIdx + 1}. {q.question}
                      </p>
                      <div className="space-y-2">
                        {q.options.map((opt, oIdx) => {
                          const selected = chosen === oIdx;
                          const isCorrect = oIdx === q.correctIndex;
                          let cls =
                            'bg-white/[0.04] border-white/[0.08] text-[#E4D1E2] hover:bg-white/[0.09]';
                          if (isSubmitted) {
                            if (isCorrect) {
                              cls = 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200';
                            } else if (selected && !isCorrect) {
                              cls = 'bg-rose-500/15 border-rose-400/40 text-rose-200';
                            }
                          } else if (selected) {
                            cls = 'bg-[#E11D48]/22 border-[#E11D48]/55 text-white';
                          }

                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() =>
                                setQuizAnswers((prev) => ({...prev, [q.id]: oIdx}))
                              }
                              className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-center justify-between gap-2 ${cls}`}
                            >
                              <span>{opt}</span>
                              {isSubmitted && isCorrect && <Check className="w-4 h-4 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                      {isSubmitted && (
                        <p className="text-xs text-[#D8C5D6] bg-white/[0.04] rounded-xl px-3.5 py-2">
                          {q.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleSubmitQuiz}
                className="btn-passion px-5 py-3 rounded-xl text-white text-sm font-semibold cursor-pointer"
              >
                Corregir test y guardar puntuación
              </button>
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: GLOSARIO AVEN */}
      {cardsSubTab === 'glossary' && (
        <section className="space-y-5">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#A98FA6] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={glossarySearch}
              onChange={(e) => setGlossarySearch(e.target.value)}
              placeholder="Buscar término del glosario..."
              className="w-full rounded-xl bg-[#100712] border border-white/12 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-[#8E768C] focus:outline-none focus:border-[#E11D48]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGlossary.map((item) => (
              <div key={item.term} className="studio-card rounded-2xl p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-white">{item.term}</h3>
                  <span className="text-xs font-mono-num text-[#C084FC]">{item.chapterRef}</span>
                </div>
                <p className="text-xs text-[#D1BDD0] leading-relaxed">{item.bookDefinition}</p>
                <p className="text-xs text-[#FF3B6B] pt-2 border-t border-white/[0.06] italic">
                  Valeria: «{item.coachNote}»
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Random Card Focus Modal */}
      {activeCardModal && (
        <div className="fixed inset-0 z-50 bg-black/82 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="studio-card max-w-lg w-full rounded-3xl overflow-hidden relative">
            <button
              type="button"
              onClick={() => setActiveCardModal(null)}
              aria-label="Cerrar tarjeta"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/55 text-white hover:bg-black/80 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="h-44 relative">
              <img
                src={activeCardModal.imageUrl}
                alt={activeCardModal.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#110610] via-[#110610]/40 to-transparent" />
              <p className="absolute bottom-3 left-6 text-xs uppercase tracking-wider text-[#FF3B6B]">
                Carta al azar · {activeCardModal.category}
              </p>
            </div>
            <div className="p-6 space-y-3">
              <h3 className="font-display text-2xl font-semibold text-white">
                {activeCardModal.title}
              </h3>
              <p className="text-sm text-[#F4E6F0] font-medium">{activeCardModal.concept}</p>
              <p className="text-xs text-[#CBB7C9] leading-relaxed">{activeCardModal.explanation}</p>
              <p className="text-xs text-emerald-300">
                <strong>Qué hacer:</strong> {activeCardModal.doAction}
              </p>
              <p className="text-xs text-rose-300">
                <strong>Qué evitar:</strong> {activeCardModal.avoidAction}
              </p>
              <p className="text-sm italic text-[#FF3B6B] pt-2">«{activeCardModal.memoryPhrase}»</p>
              <div className="flex items-center justify-between pt-3 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={handleRandomCard}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C084FC] hover:text-white cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Sacar otra carta</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleLearnedCard(activeCardModal.id)}
                  className="btn-passion px-4 py-2 rounded-xl text-white text-xs font-medium cursor-pointer"
                >
                  {progress.learnedCards.includes(activeCardModal.id)
                    ? 'Ya aprendida'
                    : 'Marcar como aprendida'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Spaced-Repetition Study Mode Modal */}
      {studyModeOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="studio-card max-w-xl w-full rounded-3xl p-6 sm:p-8 space-y-5 relative">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.18em] text-[#C084FC] font-mono-num">
                Modo memorización · {studyIndex + 1} / {studyDeck.length}
              </p>
              <button
                type="button"
                onClick={() => setStudyModeOpen(false)}
                aria-label="Salir del modo estudio"
                className="p-2 rounded-lg text-[#C6B1C4] hover:text-white hover:bg-white/[0.06] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-[#FF3B6B]">
                {currentStudyCard.category} · {currentStudyCard.chapterRef}
              </p>
              <h3 className="font-display text-2xl font-semibold text-white">
                {currentStudyCard.title}
              </h3>
              <p className="text-sm text-[#EFE1ED] leading-relaxed">{currentStudyCard.concept}</p>
            </div>

            {!studyRevealed ? (
              <div className="py-8 text-center rounded-2xl bg-white/[0.03] border border-dashed border-[#E11D48]/35">
                <p className="text-xs text-[#C6B1C4] mb-4">
                  Intenta recordar el ejemplo práctico, qué hacer y qué evitar antes de revelar.
                </p>
                <button
                  type="button"
                  onClick={() => setStudyRevealed(true)}
                  className="btn-passion inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-medium cursor-pointer"
                >
                  <SilkFeatherIcon className="w-4 h-4" />
                  <span>Revelar respuesta</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3 rounded-2xl bg-white/[0.04] border border-white/[0.08] p-4 text-xs">
                <p className="text-[#E4D1E2] leading-relaxed">
                  <strong className="text-[#C084FC]">Explicación: </strong>
                  {currentStudyCard.explanation}
                </p>
                <p className="text-[#F4E6F0]">
                  <strong className="text-[#C084FC]">Ejemplo: </strong>
                  {currentStudyCard.practicalExample}
                </p>
                <p className="text-emerald-300 flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                  <span>{currentStudyCard.doAction}</span>
                </p>
                <p className="text-rose-300 flex items-start gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                  <span>{currentStudyCard.avoidAction}</span>
                </p>
                <p className="text-sm italic text-[#FF3B6B] pt-2 border-t border-white/[0.07]">
                  «{currentStudyCard.memoryPhrase}»
                </p>
              </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setStudyIndex((i) => (i - 1 + studyDeck.length) % studyDeck.length);
                  setStudyRevealed(false);
                }}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-medium text-[#E4D1E2] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>

              <div className="flex items-center gap-2">
                {studyRevealed && !progress.learnedCards.includes(currentStudyCard.id) && (
                  <button
                    type="button"
                    onClick={() => {
                      toggleLearnedCard(currentStudyCard.id);
                      setStudyIndex((i) => (i + 1) % studyDeck.length);
                      setStudyRevealed(false);
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-xs font-medium text-emerald-200 cursor-pointer"
                  >
                    ¡Dominada! Siguiente
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setStudyIndex((i) => (i + 1) % studyDeck.length);
                    setStudyRevealed(false);
                  }}
                  className="btn-passion inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-medium text-white cursor-pointer"
                >
                  <span>Siguiente</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
