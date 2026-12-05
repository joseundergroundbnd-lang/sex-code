import {useEffect, useMemo, useRef, useState} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Circle,
  Search,
  Upload,
  Trash2,
  Maximize2,
  Minimize2,
  Type,
  FileText,
  Headphones,
} from 'lucide-react';
import {useAppState} from '../context/AppStateContext';
import {BOOK_BLOCKS, CHAPTERS} from '../data/chapters';
import {
  deletePersonalBook,
  getPersonalBook,
  savePersonalBook,
  type StoredPersonalBook,
} from '../lib/audioCache';
import {KeyholeBookIcon, LipsIcon, PassionHeartIcon, SilkFeatherIcon} from './SeductionIcons';

const BOOK_COVER_URL = '/src/assets/images/sex_code_cover_1796476364135.jpg';
const PERSONAL_PAGE_KEY = 'sexcode_personal_book_page_v1';
const CHARS_PER_PAGE = 2600;

function splitIntoPages(text: string): string[] {
  const cleaned = text.replace(/\r\n/g, '\n').trim();
  if (!cleaned) return [];
  const paragraphs = cleaned.split(/\n{2,}/);
  const pages: string[] = [];
  let buffer = '';
  for (const para of paragraphs) {
    if ((buffer.length + para.length) > CHARS_PER_PAGE && buffer.length > 400) {
      pages.push(buffer.trim());
      buffer = para;
    } else {
      buffer = buffer ? `${buffer}\n\n${para}` : para;
    }
  }
  if (buffer.trim()) pages.push(buffer.trim());
  return pages;
}

export function BookView() {
  const {
    progress,
    markChapterCompleted,
    toggleFavoriteChapter,
    playChapter,
    setActiveTab,
    setRadioSubTab,
  } = useAppState();

  const [readerTab, setReaderTab] = useState<'edition' | 'personal'>('edition');
  const [activeChapterId, setActiveChapterId] = useState<string>(() => {
    const nextUnread = CHAPTERS.find((c) => !progress.completedChapters.includes(c.id));
    return nextUnread?.id || CHAPTERS[0].id;
  });
  const [chapterSearch, setChapterSearch] = useState('');
  const [fontScale, setFontScale] = useState<number>(1); // 0=sm, 1=base, 2=lg, 3=xl
  const [velvetWarmth, setVelvetWarmth] = useState<'obsidian' | 'burgundy'>('obsidian');
  const [focusMode, setFocusMode] = useState(false);

  // Personal book copy state (stored privately in user's browser IndexedDB)
  const [personalBook, setPersonalBook] = useState<StoredPersonalBook | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [personalPage, setPersonalPage] = useState<number>(() => {
    const saved = Number(localStorage.getItem(PERSONAL_PAGE_KEY) || '0');
    return Number.isFinite(saved) && saved >= 0 ? saved : 0;
  });
  const [personalSearch, setPersonalSearch] = useState('');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [loadingBook, setLoadingBook] = useState(true);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const readerTopRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let mounted = true;
    void getPersonalBook().then((stored) => {
      if (!mounted) return;
      setPersonalBook(stored);
      if (stored?.blob && stored.mimeType === 'application/pdf') {
        setPdfUrl(URL.createObjectURL(stored.blob));
      }
      setLoadingBook(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, [pdfUrl]);

  useEffect(() => {
    try {
      localStorage.setItem(PERSONAL_PAGE_KEY, String(personalPage));
    } catch {
      // Ignore storage errors
    }
  }, [personalPage]);

  const personalPages = useMemo(() => {
    if (!personalBook?.textContent) return [];
    return splitIntoPages(personalBook.textContent);
  }, [personalBook]);

  const personalSearchMatches = useMemo(() => {
    const q = personalSearch.trim().toLowerCase();
    if (!q || personalPages.length === 0) return [];
    const hits: {pageIndex: number; snippet: string}[] = [];
    for (let i = 0; i < personalPages.length; i++) {
      const idx = personalPages[i].toLowerCase().indexOf(q);
      if (idx >= 0) {
        const start = Math.max(0, idx - 45);
        const end = Math.min(personalPages[i].length, idx + 90);
        hits.push({
          pageIndex: i,
          snippet: personalPages[i].slice(start, end).replace(/\s+/g, ' '),
        });
        if (hits.length >= 12) break;
      }
    }
    return hits;
  }, [personalSearch, personalPages]);

  const activeChapter = useMemo(
    () => CHAPTERS.find((c) => c.id === activeChapterId) || CHAPTERS[0],
    [activeChapterId],
  );
  const activeIdx = CHAPTERS.findIndex((c) => c.id === activeChapter.id);

  const filteredChapters = useMemo(() => {
    const q = chapterSearch.trim().toLowerCase();
    if (!q) return CHAPTERS;
    return CHAPTERS.filter((ch) =>
      `${ch.number} ${ch.title} ${ch.block} ${ch.bookSections} ${ch.summary}`
        .toLowerCase()
        .includes(q),
    );
  }, [chapterSearch]);

  const handleSelectChapter = (id: string) => {
    setActiveChapterId(id);
    readerTopRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  const handleListenChapter = () => {
    setRadioSubTab('library');
    setActiveTab('radio');
    void playChapter(activeChapter.id, 'coach');
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);

    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    const isPdf = file.type === 'application/pdf' || ext === 'pdf';
    const isText = ext === 'md' || ext === 'txt' || file.type.startsWith('text/');

    if (!isPdf && !isText) {
      setUploadError('Formato no compatible. Sube tu copia personal en formato PDF, Markdown (.md) o texto (.txt).');
      return;
    }

    try {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
        setPdfUrl(null);
      }

      if (isPdf) {
        const stored: StoredPersonalBook = {
          fileName: file.name,
          mimeType: 'application/pdf',
          sizeBytes: file.size,
          uploadedAt: Date.now(),
          blob: file,
        };
        await savePersonalBook(stored);
        setPersonalBook(stored);
        setPdfUrl(URL.createObjectURL(file));
      } else {
        const text = await file.text();
        const stored: StoredPersonalBook = {
          fileName: file.name,
          mimeType: file.type || 'text/markdown',
          sizeBytes: file.size,
          uploadedAt: Date.now(),
          textContent: text,
        };
        await savePersonalBook(stored);
        setPersonalBook(stored);
        setPersonalPage(0);
      }
      setReaderTab('personal');
    } catch {
      setUploadError('No se pudo guardar el archivo localmente en tu navegador.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRemovePersonalBook = async () => {
    await deletePersonalBook();
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    setPdfUrl(null);
    setPersonalBook(null);
    setPersonalPage(0);
    setPersonalSearch('');
  };

  const proseSizeClass =
    fontScale === 0
      ? 'text-sm leading-7'
      : fontScale === 1
        ? 'text-[15.5px] leading-8'
        : fontScale === 2
          ? 'text-lg leading-9'
          : 'text-xl leading-10';

  const isCompleted = progress.completedChapters.includes(activeChapter.id);
  const isFav = progress.favoriteChapters.includes(activeChapter.id);
  const readPct = Math.round((progress.completedChapters.length / CHAPTERS.length) * 100);

  return (
    <div className="space-y-6">
      {/* Book Showcase Hero with Re-imagined Corporate Cover */}
      <section className="studio-card rounded-3xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Cover Showcase */}
          <div className="lg:col-span-4 p-6 sm:p-8 flex items-center justify-center bg-gradient-to-br from-[#1B0712] via-[#0E0510] to-[#13081C]">
            <div className="relative w-48 sm:w-56 lg:w-60 aspect-[3/4] rounded-2xl overflow-hidden shadow-[0_24px_60px_-14px_rgba(225,29,72,0.55)] ring-1 ring-[#E11D48]/45">
              <img
                src={BOOK_COVER_URL}
                alt="SEX CODE — The Bible of Seduction"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Book Info & Mode Switch */}
          <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#FF3B6B] mb-2">
                THE BIBLE OF SEDUCTION · Sala de Lectura Nocturna
              </p>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-white leading-tight mb-3">
                SEX CODE <span className="text-[#C084FC]">— Edición Interactiva</span>
              </h1>
              <p className="text-sm sm:text-base text-[#D9C9D6] leading-relaxed max-w-2xl">
                Lee la obra capítulo a capítulo siguiendo su estructura original de 6 bloques y 24 episodios con los comentarios íntimos de Valeria, o carga tu propia copia personal del libro (PDF, Markdown o TXT) para leerla en modo oscuro privado dentro de la app.
              </p>
            </div>

            {/* Reading progress bar */}
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center justify-between text-xs font-mono-num text-[#D5C3D2]">
                <span>Progreso de lectura ({progress.completedChapters.length}/{CHAPTERS.length} capítulos)</span>
                <span className="text-[#FF3B6B]">{readPct}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/[0.08] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#E11D48] via-[#FF1E4D] to-[#A855F7]"
                  style={{width: `${readPct}%`}}
                />
              </div>
            </div>

            {/* Mode Switch & Quick Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex rounded-2xl bg-[#0B060E] p-1 border border-[#E11D48]/25">
                <button
                  type="button"
                  onClick={() => setReaderTab('edition')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    readerTab === 'edition'
                      ? 'bg-gradient-to-r from-[#E11D48] to-[#9333EA] text-white'
                      : 'text-[#C6B3C4] hover:text-white'
                  }`}
                >
                  <KeyholeBookIcon className="w-4 h-4" />
                  <span>Libro interactivo (24)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReaderTab('personal')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    readerTab === 'personal'
                      ? 'bg-gradient-to-r from-[#E11D48] to-[#9333EA] text-white'
                      : 'text-[#C6B3C4] hover:text-white'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>Mi copia personal</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleListenChapter}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-[#C084FC]/30 text-xs sm:text-sm font-medium text-[#F5E9F8] transition-colors cursor-pointer whitespace-nowrap"
              >
                <LipsIcon className="w-4 h-4 text-[#FF3B6B]" />
                <span>Escuchar Cap. {activeChapter.number}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* MODE A: 24-CHAPTER INTERACTIVE BOOK READER */}
      {readerTab === 'edition' ? (
        <section ref={readerTopRef} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Index Sidebar (hidden in Focus Mode) */}
          {!focusMode && (
            <aside className="lg:col-span-4 studio-card rounded-2xl p-4 space-y-4 lg:sticky lg:top-20">
              <div className="relative">
                <Search className="w-4 h-4 text-[#A98FA6] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={chapterSearch}
                  onChange={(e) => setChapterSearch(e.target.value)}
                  placeholder="Buscar en el índice..."
                  className="w-full rounded-xl bg-[#09050B] border border-white/10 pl-9 pr-3 py-2 text-xs text-white placeholder:text-[#8E768C] focus:outline-none focus:border-[#E11D48]"
                />
              </div>

              <div className="space-y-4 max-h-[540px] overflow-y-auto pr-1">
                {BOOK_BLOCKS.map((blk) => {
                  const blkChapters = filteredChapters.filter((c) => c.block === blk.id);
                  if (blkChapters.length === 0) return null;
                  return (
                    <div key={blk.id} className="space-y-1.5">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#C084FC] px-2 pt-1">
                        {blk.id} · {blk.title}
                      </p>
                      {blkChapters.map((ch) => {
                        const selected = ch.id === activeChapter.id;
                        const done = progress.completedChapters.includes(ch.id);
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => handleSelectChapter(ch.id)}
                            className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition-colors cursor-pointer flex items-start gap-2.5 ${
                              selected
                                ? 'bg-[#E11D48]/20 text-white border border-[#E11D48]/45'
                                : 'text-[#CBB8CA] hover:bg-white/[0.05] hover:text-white border border-transparent'
                            }`}
                          >
                            <span className="font-mono-num text-[11px] text-[#FF3B6B] mt-0.5 shrink-0">
                              {String(ch.number).padStart(2, '0')}
                            </span>
                            <span className="flex-1 leading-snug">{ch.title}</span>
                            {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />}
                          </button>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </aside>
          )}

          {/* Reading Canvas */}
          <article
            className={`${focusMode ? 'lg:col-span-12 max-w-4xl mx-auto w-full' : 'lg:col-span-8'} rounded-3xl border border-[#E11D48]/25 overflow-hidden transition-colors ${
              velvetWarmth === 'burgundy'
                ? 'bg-gradient-to-b from-[#1A0812] via-[#12060E] to-[#0B0409]'
                : 'bg-gradient-to-b from-[#100813] via-[#0A050C] to-[#070409]'
            }`}
          >
            {/* Reader Toolbar */}
            <div className="px-5 sm:px-8 py-4 border-b border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-mono-num text-[#C084FC]">
                {activeChapter.block} · Capítulo {activeChapter.number} de {CHAPTERS.length}
              </p>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setFontScale((s) => Math.max(0, s - 1))}
                  aria-label="Reducir tamaño de letra"
                  className="px-2.5 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono-num text-[#E4D4E3] cursor-pointer"
                >
                  A-
                </button>
                <button
                  type="button"
                  onClick={() => setFontScale((s) => Math.min(3, s + 1))}
                  aria-label="Aumentar tamaño de letra"
                  className="px-2.5 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono-num text-[#E4D4E3] cursor-pointer"
                >
                  A+
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setVelvetWarmth((w) => (w === 'obsidian' ? 'burgundy' : 'obsidian'))
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs text-[#E4D4E3] cursor-pointer"
                  title="Cambiar tono de papel nocturno"
                >
                  <Type className="w-3.5 h-3.5 text-[#FF3B6B]" />
                  <span>{velvetWarmth === 'obsidian' ? 'Burdeos' : 'Obsidiana'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleFavoriteChapter(activeChapter.id)}
                  aria-label="Favorito"
                  className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                    isFav ? 'text-[#FF1E4D]' : 'text-[#A98FA6] hover:text-white'
                  }`}
                >
                  <PassionHeartIcon className="w-4 h-4" filled={isFav} />
                </button>
                <button
                  type="button"
                  onClick={() => setFocusMode((f) => !f)}
                  aria-label="Alternar lectura enfocada"
                  className="hidden lg:inline-flex p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-[#E4D4E3] cursor-pointer"
                >
                  {focusMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Chapter Reading Body */}
            <div className="px-6 sm:px-10 py-8 sm:py-10 space-y-8 max-w-3xl mx-auto">
              <header className="space-y-3 pb-6 border-b border-white/[0.07]">
                <p className="text-xs uppercase tracking-[0.2em] text-[#FF3B6B]">
                  {activeChapter.blockTitle} · {activeChapter.durationMinutes} min lectura/audio
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white leading-tight">
                  {activeChapter.number}. {activeChapter.title}
                </h2>
                <p className="text-xs text-[#BFA6BC] leading-relaxed">
                  Secciones de la obra: {activeChapter.bookSections}
                </p>
              </header>

              {/* Section 1: Core Idea */}
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.18em] text-[#C084FC]">
                  I. Esencia del capítulo
                </p>
                <p className={`text-[#F6EAF2] font-medium ${proseSizeClass}`}>
                  {activeChapter.summary}
                </p>
                <p className={`text-[#DFCEDC] ${proseSizeClass}`}>
                  {activeChapter.mode1Script}
                </p>
              </div>

              {/* Section 2: Valeria's Midnight Commentary */}
              <div className="rounded-2xl bg-gradient-to-br from-[#E11D48]/12 via-[#1A0814] to-[#9333EA]/12 border border-[#E11D48]/30 p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#FF3B6B]">
                  <LipsIcon className="w-4 h-4" />
                  <span>II. Al oído con Valeria (Perspectiva femenina)</span>
                </div>
                <p className={`text-[#FBF2F7] italic ${proseSizeClass}`}>
                  «{activeChapter.mode2Script}»
                </p>
              </div>

              {/* Section 3: Key Takeaways */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C084FC]">
                  <SilkFeatherIcon className="w-4 h-4" />
                  <span>III. Claves para aplicar esta noche</span>
                </div>
                <ol className="space-y-3">
                  {activeChapter.keyTakeaways.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 text-sm text-[#EFE3EC] leading-relaxed"
                    >
                      <span className="font-mono-num text-xs font-semibold text-[#FF3B6B] mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Epistemic transparency note */}
              <p className="text-xs text-[#A58CA3] pt-4 border-t border-white/[0.07]">
                Nota editorial: {activeChapter.epistemicNote}. Adaptación original respetando el orden de capítulos de la obra y promoviendo siempre respeto, reciprocidad y consentimiento.
              </p>

              {/* Reader Footer Navigation */}
              <footer className="pt-4 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={activeIdx <= 0}
                  onClick={() => activeIdx > 0 && handleSelectChapter(CHAPTERS[activeIdx - 1].id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-medium text-[#E9DAE7] cursor-pointer disabled:opacity-35"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Anterior</span>
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => markChapterCompleted(activeChapter.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                      isCompleted
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/35'
                        : 'bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/10'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                    <span>{isCompleted ? 'Capítulo leído' : 'Marcar como leído'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleListenChapter}
                    className="btn-passion inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white cursor-pointer"
                  >
                    <Headphones className="w-4 h-4" />
                    <span>Escuchar en Radio</span>
                  </button>
                </div>

                <button
                  type="button"
                  disabled={activeIdx >= CHAPTERS.length - 1}
                  onClick={() =>
                    activeIdx < CHAPTERS.length - 1 &&
                    handleSelectChapter(CHAPTERS[activeIdx + 1].id)
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-medium text-[#E9DAE7] cursor-pointer disabled:opacity-35"
                >
                  <span>Siguiente</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </footer>
            </div>
          </article>
        </section>
      ) : (
        /* MODE B: PRIVATE LOCAL PERSONAL BOOK READER (PDF / MD / TXT) */
        <section className="studio-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#FF3B6B]">
                Biblioteca Privada Local · 100% en tu dispositivo
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-white mt-1">
                {personalBook ? personalBook.fileName : 'Carga tu copia personal de Sex Code'}
              </h2>
              <p className="text-xs text-[#C2AEC0] mt-1">
                El archivo se guarda exclusivamente en la memoria local de tu navegador para que puedas leer tu propio ejemplar sin salir de SEX CODE.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.md,.txt,application/pdf,text/plain,text/markdown"
                onChange={(e) => void handleFileUpload(e)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn-passion inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
              >
                <Upload className="w-4 h-4" />
                <span>{personalBook ? 'Cambiar archivo' : 'Subir PDF / MD / TXT'}</span>
              </button>
              {personalBook && (
                <button
                  type="button"
                  onClick={() => void handleRemovePersonalBook()}
                  aria-label="Eliminar archivo local"
                  className="p-2.5 rounded-xl bg-white/[0.06] hover:bg-[#E11D48]/25 text-[#D8C4D6] hover:text-white cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {uploadError && (
            <p className="text-xs text-[#FFD0DC] bg-[#E11D48]/15 border border-[#E11D48]/35 rounded-xl px-4 py-3">
              {uploadError}
            </p>
          )}

          {loadingBook ? (
            <p className="text-sm text-[#C2AEC0] py-10 text-center">Cargando tu biblioteca local...</p>
          ) : !personalBook ? (
            <div className="rounded-2xl border border-dashed border-[#E11D48]/35 bg-[#0B050D] py-14 px-6 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#E11D48]/15 border border-[#E11D48]/35 flex items-center justify-center">
                <KeyholeBookIcon className="w-7 h-7 text-[#FF3B6B]" />
              </div>
              <div className="max-w-md mx-auto space-y-2">
                <h3 className="font-display text-lg font-semibold text-white">
                  Abre tu ejemplar personal aquí
                </h3>
                <p className="text-xs text-[#C4B0C2] leading-relaxed">
                  Selecciona tu archivo <strong>Sex Code</strong> (.pdf, .md o .txt) desde tu móvil u ordenador. Podrás buscar palabras clave, ajustar el tamaño de fuente y retomar exactamente la página donde lo dejaste, incluso offline.
                </p>
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn-passion inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold text-white cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>Seleccionar archivo del libro</span>
              </button>
            </div>
          ) : pdfUrl ? (
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-black h-[75vh]">
              <iframe
                src={pdfUrl}
                title={personalBook.fileName}
                className="w-full h-full"
              />
            </div>
          ) : (
            <div className="space-y-5">
              {/* Search & Page Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#A98FA6] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={personalSearch}
                    onChange={(e) => setPersonalSearch(e.target.value)}
                    placeholder="Buscar dentro de tu libro..."
                    className="w-full rounded-xl bg-[#09050B] border border-white/12 pl-9 pr-3 py-2 text-xs text-white placeholder:text-[#8E768C] focus:outline-none focus:border-[#E11D48]"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setFontScale((s) => Math.max(0, s - 1))}
                    className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] text-xs font-mono-num text-white cursor-pointer"
                  >
                    A-
                  </button>
                  <button
                    type="button"
                    onClick={() => setFontScale((s) => Math.min(3, s + 1))}
                    className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] text-xs font-mono-num text-white cursor-pointer"
                  >
                    A+
                  </button>
                  <span className="text-xs font-mono-num text-[#C084FC] px-2">
                    Pág. {Math.min(personalPage + 1, personalPages.length)} / {personalPages.length}
                  </span>
                </div>
              </div>

              {personalSearchMatches.length > 0 && (
                <div className="rounded-2xl bg-[#0D0610] border border-[#C084FC]/25 p-3 space-y-1.5 max-h-48 overflow-y-auto">
                  <p className="text-[11px] uppercase tracking-wider text-[#C084FC] px-1">
                    Coincidencias encontradas ({personalSearchMatches.length})
                  </p>
                  {personalSearchMatches.map((hit) => (
                    <button
                      key={hit.pageIndex}
                      type="button"
                      onClick={() => {
                        setPersonalPage(hit.pageIndex);
                        setPersonalSearch('');
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/[0.06] text-xs text-[#E8D8E6] cursor-pointer"
                    >
                      <span className="font-mono-num text-[#FF3B6B] mr-2">Pág. {hit.pageIndex + 1}</span>
                      <span>…{hit.snippet}…</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Page Prose */}
              <div className="rounded-2xl bg-[#0A050D] border border-white/[0.08] px-6 sm:px-10 py-8 max-w-3xl mx-auto">
                <div className={`text-[#F0E3EC] whitespace-pre-wrap ${proseSizeClass}`}>
                  {personalPages[personalPage] || ''}
                </div>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between gap-3 max-w-3xl mx-auto">
                <button
                  type="button"
                  disabled={personalPage <= 0}
                  onClick={() => setPersonalPage((p) => Math.max(0, p - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-medium text-white cursor-pointer disabled:opacity-35"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Página anterior</span>
                </button>
                <input
                  type="range"
                  aria-label="Ir a página"
                  min={0}
                  max={Math.max(0, personalPages.length - 1)}
                  value={personalPage}
                  onChange={(e) => setPersonalPage(Number(e.target.value))}
                  className="flex-1 max-w-xs accent-[#E11D48] cursor-pointer"
                />
                <button
                  type="button"
                  disabled={personalPage >= personalPages.length - 1}
                  onClick={() => setPersonalPage((p) => Math.min(personalPages.length - 1, p + 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-medium text-white cursor-pointer disabled:opacity-35"
                >
                  <span>Página siguiente</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
