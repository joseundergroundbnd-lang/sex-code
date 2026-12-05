import React, {createContext, useCallback, useContext, useEffect, useMemo, useRef, useState} from 'react';
import {onAuthStateChanged, type User} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  type Timestamp,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  serverTimestamp,
  signInWithGoogle,
  signOutUser,
  testConnection,
} from '../lib/firebase';
import {CHAPTERS, type Chapter} from '../data/chapters';
import {
  audioCacheKey,
  base64ToBlob,
  deleteChapterAudioBlob,
  getChapterAudioBlob,
  listCachedAudioKeys,
  saveChapterAudioBlob,
} from '../lib/audioCache';

export type NavTab = 'home' | 'radio' | 'book' | 'cards' | 'coach' | 'progress';
export type NarrationMode = 'original' | 'coach';

export interface WalkReminderConfig {
  enabled: boolean;
  time: string; // HH:MM
  days: number[]; // 0=Dom .. 6=Sab
  durationMinutes: number;
}

export interface UserProgress {
  listeningMinutes: number;
  streakDays: number;
  xp: number;
  lastActiveDate: string;
  personalGoal: string;
  completedChapters: string[];
  favoriteChapters: string[];
  chapterPositions: Record<string, number>;
  learnedCards: string[];
  favoriteCards: string[];
  completedLessons: string[];
  completedChallenges: string[];
  quizScores: Record<string, number>;
  weeklyMinutes: number[]; // 7 slots Lun..Dom
  walkPlaylist: string[];
  walkReminder: WalkReminderConfig;
}

export interface SavedCoachSession {
  id: string;
  mode: 'coach' | 'simulator';
  title: string;
  scenarioId?: string;
  messageCount: number;
  evaluationScore?: number;
  summary?: string;
}

const LOCAL_STORAGE_KEY = 'sexcode_user_progress_v1';

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function getMondayIndex(): number {
  const day = new Date().getDay(); // 0=Sun..6=Sat
  return day === 0 ? 6 : day - 1;
}

const DEFAULT_PROGRESS: UserProgress = {
  listeningMinutes: 0,
  streakDays: 1,
  xp: 25,
  lastActiveDate: todayIso(),
  personalGoal: 'Escuchar 20 minutos diarios en Modo Paseo y mejorar mi naturalidad al conversar.',
  completedChapters: [],
  favoriteChapters: ['ch-01', 'ch-05'],
  chapterPositions: {},
  learnedCards: [],
  favoriteCards: ['fc-01'],
  completedLessons: [],
  completedChallenges: [],
  quizScores: {},
  weeklyMinutes: [0, 0, 0, 0, 0, 0, 0],
  walkPlaylist: ['ch-01', 'ch-05', 'ch-14'],
  walkReminder: {
    enabled: false,
    time: '20:30',
    days: [1, 3, 5],
    durationMinutes: 30,
  },
};

function loadLocalProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      walkReminder: {
        ...DEFAULT_PROGRESS.walkReminder,
        ...(parsed.walkReminder || {}),
      },
      weeklyMinutes:
        Array.isArray(parsed.weeklyMinutes) && parsed.weeklyMinutes.length === 7
          ? parsed.weeklyMinutes
          : DEFAULT_PROGRESS.weeklyMinutes,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function mergeProgress(local: UserProgress, remote: Partial<UserProgress>): UserProgress {
  const uniq = (a: string[] = [], b: string[] = []) => Array.from(new Set([...a, ...b]));
  const mergedWeekly = [0, 1, 2, 3, 4, 5, 6].map((i) =>
    Math.max(local.weeklyMinutes[i] || 0, remote.weeklyMinutes?.[i] || 0),
  );
  return {
    listeningMinutes: Math.max(local.listeningMinutes, remote.listeningMinutes || 0),
    streakDays: Math.max(local.streakDays, remote.streakDays || 1),
    xp: Math.max(local.xp, remote.xp || 0),
    lastActiveDate:
      (remote.lastActiveDate || '') > local.lastActiveDate
        ? remote.lastActiveDate || local.lastActiveDate
        : local.lastActiveDate,
    personalGoal: remote.personalGoal || local.personalGoal,
    completedChapters: uniq(local.completedChapters, remote.completedChapters),
    favoriteChapters: uniq(local.favoriteChapters, remote.favoriteChapters),
    chapterPositions: {...local.chapterPositions, ...(remote.chapterPositions || {})},
    learnedCards: uniq(local.learnedCards, remote.learnedCards),
    favoriteCards: uniq(local.favoriteCards, remote.favoriteCards),
    completedLessons: uniq(local.completedLessons, remote.completedLessons),
    completedChallenges: uniq(local.completedChallenges, remote.completedChallenges),
    quizScores: {...local.quizScores, ...(remote.quizScores || {})},
    weeklyMinutes: mergedWeekly,
    walkPlaylist:
      remote.walkPlaylist && remote.walkPlaylist.length > 0 ? remote.walkPlaylist : local.walkPlaylist,
    walkReminder: {
      ...DEFAULT_PROGRESS.walkReminder,
      ...(remote.walkReminder || local.walkReminder),
    },
  };
}

interface AudioState {
  currentChapterId: string;
  narrationMode: NarrationMode;
  isPlaying: boolean;
  isLoadingAudio: boolean;
  audioEngine: 'studio' | 'speech-fallback';
  audioNotice: string | null;
  currentTime: number;
  duration: number;
  playbackRate: number;
  sleepTimerMinutes: number | null;
  sleepSecondsLeft: number | null;
  walkModeActive: boolean;
  walkDurationMinutes: number;
  walkRemainingSeconds: number;
  cachedKeys: string[];
  downloadingKey: string | null;
}

interface AppContextValue {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  radioSubTab: 'library' | 'walk';
  setRadioSubTab: (sub: 'library' | 'walk') => void;
  cardsSubTab: 'cards' | 'academy' | 'glossary';
  setCardsSubTab: (sub: 'cards' | 'academy' | 'glossary') => void;

  user: User | null;
  authReady: boolean;
  syncStatus: 'local' | 'syncing' | 'synced' | 'error';
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;

  progress: UserProgress;
  savedSessions: SavedCoachSession[];
  toggleFavoriteChapter: (chapterId: string) => void;
  markChapterCompleted: (chapterId: string) => void;
  toggleLearnedCard: (cardId: string) => void;
  toggleFavoriteCard: (cardId: string) => void;
  toggleLessonCompleted: (lessonId: string) => void;
  saveQuizScore: (levelId: string, scorePct: number) => void;
  toggleChallengeCompleted: (challengeId: string, xpReward: number) => void;
  updatePersonalGoal: (goal: string) => void;
  setWalkPlaylist: (chapterIds: string[]) => void;
  toggleWalkPlaylistChapter: (chapterId: string) => void;
  updateWalkReminder: (config: WalkReminderConfig) => void;
  recordCoachSession: (session: Omit<SavedCoachSession, 'id'>) => Promise<void>;

  audio: AudioState;
  currentChapter: Chapter;
  playChapter: (chapterId: string, mode?: NarrationMode, options?: {walkMode?: boolean}) => Promise<void>;
  togglePlayPause: () => Promise<void>;
  seekBy: (deltaSeconds: number) => void;
  seekTo: (seconds: number) => void;
  setPlaybackRate: (rate: number) => void;
  setNarrationMode: (mode: NarrationMode) => void;
  setSleepTimer: (minutes: number | null) => void;
  playNextChapter: () => void;
  playPrevChapter: () => void;
  startWalkSession: (durationMinutes: number) => Promise<void>;
  stopWalkSession: () => void;
  downloadChapterOffline: (chapterId: string, mode: NarrationMode) => Promise<void>;
  removeChapterOffline: (chapterId: string, mode: NarrationMode) => Promise<void>;
}

const AppStateContext = createContext<AppContextValue | null>(null);

export function AppStateProvider({children}: {children: React.ReactNode}) {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [radioSubTab, setRadioSubTab] = useState<'library' | 'walk'>('library');
  const [cardsSubTab, setCardsSubTab] = useState<'cards' | 'academy' | 'glossary'>('cards');

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'local' | 'syncing' | 'synced' | 'error'>('local');
  const [progress, setProgress] = useState<UserProgress>(() => loadLocalProgress());
  const [savedSessions, setSavedSessions] = useState<SavedCoachSession[]>([]);
  const remoteCreatedAtRef = useRef<Timestamp | null>(null);
  const hasRemoteDocRef = useRef(false);
  const saveTimerRef = useRef<number | null>(null);

  const [audio, setAudio] = useState<AudioState>({
    currentChapterId: 'ch-01',
    narrationMode: 'coach',
    isPlaying: false,
    isLoadingAudio: false,
    audioEngine: 'studio',
    audioNotice: null,
    currentTime: 0,
    duration: 0,
    playbackRate: 1,
    sleepTimerMinutes: null,
    sleepSecondsLeft: null,
    walkModeActive: false,
    walkDurationMinutes: 30,
    walkRemainingSeconds: 30 * 60,
    cachedKeys: [],
    downloadingKey: null,
  });

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const listeningAccumulatorRef = useRef(0);
  const speechIntervalRef = useRef<number | null>(null);
  const progressRef = useRef(progress);
  progressRef.current = progress;
  const audioStateRef = useRef(audio);
  audioStateRef.current = audio;

  // Startup Firestore connectivity check & cached audio listing
  useEffect(() => {
    void testConnection();
    void listCachedAudioKeys().then((keys) => {
      setAudio((prev) => ({...prev, cachedKeys: keys}));
    });
  }, []);

  // Create persistent HTMLAudioElement
  useEffect(() => {
    const el = new Audio();
    el.preload = 'metadata';
    audioElRef.current = el;

    const onTimeUpdate = () => {
      const currentTime = el.currentTime || 0;
      const duration = Number.isFinite(el.duration) ? el.duration : 0;
      setAudio((prev) => ({...prev, currentTime, duration}));

      // Save resume position roughly every 4 seconds
      const chId = audioStateRef.current.currentChapterId;
      if (Math.floor(currentTime) % 4 === 0 && currentTime > 1) {
        setProgress((prev) => {
          if (Math.abs((prev.chapterPositions[chId] || 0) - currentTime) < 3) return prev;
          return {
            ...prev,
            chapterPositions: {
              ...prev.chapterPositions,
              [chId]: Math.floor(currentTime),
            },
          };
        });
      }
    };

    const onLoadedMetadata = () => {
      const duration = Number.isFinite(el.duration) ? el.duration : 0;
      setAudio((prev) => ({...prev, duration}));
    };

    const onEnded = () => {
      const chId = audioStateRef.current.currentChapterId;
      const mode = audioStateRef.current.narrationMode;
      setProgress((prev) => {
        const alreadyDone = prev.completedChapters.includes(chId);
        return {
          ...prev,
          completedChapters: alreadyDone ? prev.completedChapters : [...prev.completedChapters, chId],
          xp: alreadyDone ? prev.xp : prev.xp + 50,
          chapterPositions: {...prev.chapterPositions, [chId]: 0},
        };
      });

      // Determine next chapter continuously (Walk Playlist if in Walk Mode, otherwise sequential Radio order)
      let nextId: string | null = null;
      if (audioStateRef.current.walkModeActive) {
        const list = progressRef.current.walkPlaylist;
        const idx = list.indexOf(chId);
        if (idx >= 0 && idx + 1 < list.length) {
          nextId = list[idx + 1];
        } else {
          const allIdx = CHAPTERS.findIndex((c) => c.id === chId);
          if (allIdx >= 0 && allIdx + 1 < CHAPTERS.length) {
            nextId = CHAPTERS[allIdx + 1].id;
          }
        }
      } else {
        const allIdx = CHAPTERS.findIndex((c) => c.id === chId);
        if (allIdx >= 0 && allIdx + 1 < CHAPTERS.length) {
          nextId = CHAPTERS[allIdx + 1].id;
        }
      }

      if (nextId) {
        void playChapterRef.current(nextId, mode, {
          walkMode: audioStateRef.current.walkModeActive,
          fromStart: true,
        });
      } else {
        setAudio((prev) => ({
          ...prev,
          isPlaying: false,
          currentTime: 0,
          audioNotice: 'Has completado los 24 capítulos de SEX CODE. ¡Enhorabuena!',
        }));
      }
    };

    const onPlay = () => setAudio((prev) => ({...prev, isPlaying: true}));
    const onPause = () => setAudio((prev) => ({...prev, isPlaying: false}));

    el.addEventListener('timeupdate', onTimeUpdate);
    el.addEventListener('loadedmetadata', onLoadedMetadata);
    el.addEventListener('ended', onEnded);
    el.addEventListener('play', onPlay);
    el.addEventListener('pause', onPause);

    return () => {
      el.pause();
      el.removeEventListener('timeupdate', onTimeUpdate);
      el.removeEventListener('loadedmetadata', onLoadedMetadata);
      el.removeEventListener('ended', onEnded);
      el.removeEventListener('play', onPlay);
      el.removeEventListener('pause', onPause);
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Listening time & sleep/walk countdown ticker
  useEffect(() => {
    const interval = window.setInterval(() => {
      const st = audioStateRef.current;
      if (!st.isPlaying) return;

      listeningAccumulatorRef.current += 1;
      if (listeningAccumulatorRef.current >= 60) {
        listeningAccumulatorRef.current -= 60;
        const dayIdx = getMondayIndex();
        setProgress((prev) => {
          const nextWeekly = [...prev.weeklyMinutes];
          nextWeekly[dayIdx] = (nextWeekly[dayIdx] || 0) + 1;
          return {
            ...prev,
            listeningMinutes: prev.listeningMinutes + 1,
            weeklyMinutes: nextWeekly,
            xp: prev.xp + 2,
          };
        });
      }

      if (st.sleepSecondsLeft !== null) {
        if (st.sleepSecondsLeft <= 1) {
          audioElRef.current?.pause();
          if ('speechSynthesis' in window) window.speechSynthesis.cancel();
          setAudio((prev) => ({
            ...prev,
            isPlaying: false,
            sleepTimerMinutes: null,
            sleepSecondsLeft: null,
            audioNotice: 'Temporizador de apagado completado. Dulces sueños.',
          }));
        } else {
          setAudio((prev) => ({
            ...prev,
            sleepSecondsLeft: prev.sleepSecondsLeft !== null ? prev.sleepSecondsLeft - 1 : null,
          }));
        }
      }

      if (st.walkModeActive) {
        setAudio((prev) => {
          const nextRem = Math.max(0, prev.walkRemainingSeconds - 1);
          if (nextRem === 0 && prev.walkRemainingSeconds > 0) {
            audioElRef.current?.pause();
            if ('speechSynthesis' in window) window.speechSynthesis.cancel();
            return {
              ...prev,
              isPlaying: false,
              walkModeActive: false,
              walkRemainingSeconds: 0,
              audioNotice: '¡Caminata completada! Gran sesión de Modo Paseo.',
            };
          }
          return {...prev, walkRemainingSeconds: nextRem};
        });
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  // Walk reminder browser notification check (runs every 60s when enabled)
  const lastNotifiedRef = useRef<string>('');
  useEffect(() => {
    const checkReminder = () => {
      const rem = progressRef.current.walkReminder;
      if (!rem.enabled) return;
      if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
      const now = new Date();
      const day = now.getDay();
      if (!rem.days.includes(day)) return;
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const stamp = `${todayIso()}_${hhmm}`;
      if (hhmm === rem.time && lastNotifiedRef.current !== stamp) {
        lastNotifiedRef.current = stamp;
        new Notification('SEX CODE · Hora de tu Modo Paseo', {
          body: `Valeria te espera para tu caminata de ${rem.durationMinutes} min. Ponte los auriculares.`,
          icon: '/pwa-192x192.png',
        });
      }
    };
    const id = window.setInterval(checkReminder, 30000);
    return () => window.clearInterval(id);
  }, []);

  // Persist locally on every progress change
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors
    }
  }, [progress]);

  // Auth listener & Firestore hydration
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        hasRemoteDocRef.current = false;
        remoteCreatedAtRef.current = null;
        setSyncStatus('local');
        setSavedSessions([]);
        setAuthReady(true);
        return;
      }

      setSyncStatus('syncing');
      const userDocRef = doc(db, 'users', firebaseUser.uid);
      try {
        const snap = await getDoc(userDocRef);
        if (snap.exists()) {
          hasRemoteDocRef.current = true;
          const data = snap.data();
          remoteCreatedAtRef.current = (data.createdAt as Timestamp) || null;
          const merged = mergeProgress(progressRef.current, data as Partial<UserProgress>);
          // Update streak if new day
          const today = todayIso();
          if (merged.lastActiveDate !== today) {
            const last = new Date(merged.lastActiveDate);
            const diffDays = Math.round((new Date(today).getTime() - last.getTime()) / 86400000);
            merged.streakDays = diffDays === 1 ? merged.streakDays + 1 : 1;
            merged.lastActiveDate = today;
          }
          setProgress(merged);
        } else {
          hasRemoteDocRef.current = false;
          // Create initial cloud profile on first login
          const base = progressRef.current;
          await setDoc(userDocRef, {
            uid: firebaseUser.uid,
            displayName: (firebaseUser.displayName || 'Estudiante').slice(0, 80),
            email: (firebaseUser.email || '').slice(0, 140),
            role: 'member',
            ...base,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          const createdSnap = await getDoc(userDocRef);
          if (createdSnap.exists()) {
            hasRemoteDocRef.current = true;
            remoteCreatedAtRef.current = (createdSnap.data().createdAt as Timestamp) || null;
          }
        }

        // Load recent saved coach sessions
        const sessionsQ = query(
          collection(db, 'users', firebaseUser.uid, 'coachSessions'),
          orderBy('createdAt', 'desc'),
          limit(10),
        );
        const sessSnaps = await getDocs(sessionsQ);
        setSavedSessions(
          sessSnaps.docs.map((d) => {
            const dt = d.data();
            return {
              id: d.id,
              mode: dt.mode === 'simulator' ? 'simulator' : 'coach',
              title: String(dt.title || 'Sesión'),
              scenarioId: dt.scenarioId ? String(dt.scenarioId) : undefined,
              messageCount: Number(dt.messageCount || 0),
              evaluationScore: typeof dt.evaluationScore === 'number' ? dt.evaluationScore : undefined,
              summary: dt.summary ? String(dt.summary) : undefined,
            };
          }),
        );

        setSyncStatus('synced');
      } catch (err) {
        console.error('Firestore hydration warning:', err);
        setSyncStatus('error');
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsub();
  }, []);

  // Debounced Firestore save when authenticated
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) return;
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);

    saveTimerRef.current = window.setTimeout(async () => {
      setSyncStatus('syncing');
      const userDocRef = doc(db, 'users', user.uid);
      try {
        if (!hasRemoteDocRef.current || !remoteCreatedAtRef.current) {
          await setDoc(userDocRef, {
            uid: user.uid,
            displayName: (user.displayName || 'Estudiante').slice(0, 80),
            email: (user.email || '').slice(0, 140),
            role: 'member',
            ...progressRef.current,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          const fresh = await getDoc(userDocRef);
          if (fresh.exists()) {
            hasRemoteDocRef.current = true;
            remoteCreatedAtRef.current = (fresh.data().createdAt as Timestamp) || null;
          }
        } else {
          await setDoc(userDocRef, {
            uid: user.uid,
            displayName: (user.displayName || 'Estudiante').slice(0, 80),
            email: (user.email || '').slice(0, 140),
            role: 'member',
            ...progressRef.current,
            createdAt: remoteCreatedAtRef.current,
            updatedAt: serverTimestamp(),
          });
        }
        setSyncStatus('synced');
      } catch (err) {
        setSyncStatus('error');
        handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}`);
      }
    }, 1400);

    return () => {
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    };
  }, [progress, user, authReady]);

  const currentChapter = useMemo(
    () => CHAPTERS.find((c) => c.id === audio.currentChapterId) || CHAPTERS[0],
    [audio.currentChapterId],
  );

  // Stop speech synthesis helper
  const stopSpeechFallback = useCallback(() => {
    if (speechIntervalRef.current) {
      window.clearInterval(speechIntervalRef.current);
      speechIntervalRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  // Fetch or load cached studio TTS audio blob
  const fetchOrGetChapterAudio = useCallback(
    async (chapter: Chapter, mode: NarrationMode): Promise<Blob> => {
      const key = audioCacheKey(chapter.id, mode);
      const cachedBlob = await getChapterAudioBlob(key);
      if (cachedBlob) return cachedBlob;

      const script = mode === 'coach' ? chapter.mode2Script : chapter.mode1Script;
      const resp = await fetch('/api/tts/chapter', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          chapterId: chapter.id,
          mode,
          text: script,
        }),
      });
      if (!resp.ok) {
        const errBody = await resp.json().catch(() => ({}));
        throw new Error(errBody.error || 'Error generando audio de estudio');
      }
      const data = (await resp.json()) as {audioBase64: string; mimeType?: string};
      const blob = base64ToBlob(data.audioBase64, data.mimeType || 'audio/wav');
      await saveChapterAudioBlob(key, blob);
      const keys = await listCachedAudioKeys();
      setAudio((prev) => ({...prev, cachedKeys: keys}));
      return blob;
    },
    [],
  );

  // Transparent Web Speech API fallback (es-ES)
  const playWithSpeechFallback = useCallback(
    (chapter: Chapter, mode: NarrationMode, reason: string) => {
      stopSpeechFallback();
      audioElRef.current?.pause();

      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setAudio((prev) => ({
          ...prev,
          isLoadingAudio: false,
          isPlaying: false,
          audioNotice: 'Audio no disponible en este navegador sin conexión.',
        }));
        return;
      }

      const script = mode === 'coach' ? chapter.mode2Script : chapter.mode1Script;
      const sentences = script
        .split(/(?<=[.!?])\s+/)
        .map((s) => s.trim())
        .filter(Boolean);

      const voices = window.speechSynthesis.getVoices();
      const esFemale =
        voices.find((v) => v.lang.toLowerCase().startsWith('es-es') && /monica|helena|lucia|laura|female|google/i.test(v.name)) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('es-es')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('es'));

      const approxDuration = Math.max(35, Math.round(script.split(/\s+/).length / 2.3));
      let elapsed = 0;
      let cancelled = false;
      let chunkIdx = 0;

      const speakNext = () => {
        if (cancelled) return;
        if (chunkIdx >= sentences.length) {
          stopSpeechFallback();
          const allIdx = CHAPTERS.findIndex((c) => c.id === chapter.id);
          const nextCh = allIdx >= 0 && allIdx + 1 < CHAPTERS.length ? CHAPTERS[allIdx + 1] : null;
          if (nextCh) {
            void playChapterRef.current(nextCh.id, mode, {
              walkMode: audioStateRef.current.walkModeActive,
              fromStart: true,
            });
          } else {
            setAudio((prev) => ({...prev, isPlaying: false, currentTime: approxDuration}));
          }
          return;
        }
        const utter = new SpeechSynthesisUtterance(sentences[chunkIdx]);
        utter.lang = 'es-ES';
        utter.rate = Math.min(2, Math.max(0.75, audioStateRef.current.playbackRate * 0.92));
        utter.pitch = 0.92;
        if (esFemale) utter.voice = esFemale;

        if (chunkIdx === 0) {
          utter.onstart = () => {
            setAudio((prev) => ({
              ...prev,
              isLoadingAudio: false,
              isPlaying: true,
              audioEngine: 'speech-fallback',
              audioNotice: reason,
              currentTime: 0,
              duration: approxDuration,
            }));
            speechIntervalRef.current = window.setInterval(() => {
              elapsed += 1;
              setAudio((prev) => ({
                ...prev,
                currentTime: Math.min(approxDuration, elapsed),
              }));
            }, 1000);
          };
        }

        utter.onend = () => {
          chunkIdx += 1;
          speakNext();
        };

        utter.onerror = (ev) => {
          if (ev.error === 'canceled' || ev.error === 'interrupted') return;
          cancelled = true;
          stopSpeechFallback();
          setAudio((prev) => ({
            ...prev,
            isLoadingAudio: false,
            isPlaying: false,
            audioNotice: reason || 'No se pudo iniciar la lectura por voz en este dispositivo.',
          }));
        };

        window.speechSynthesis.speak(utter);
      };

      speakNext();
    },
    [stopSpeechFallback],
  );

  // Sync Media Session lockscreen metadata & controls
  const syncMediaSession = useCallback((chapter: Chapter, mode: NarrationMode) => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: `Cap. ${chapter.number}: ${chapter.title}`,
      artist: mode === 'coach' ? 'Valeria · Radio Coach SEX CODE' : 'SEX CODE · Audio Original Adaptado',
      album: `${chapter.block} — ${chapter.blockTitle}`,
      artwork: [
        {src: '/src/assets/images/valeria_radio_book_1796479072646.jpg', sizes: '512x512', type: 'image/jpeg'},
        {src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png'},
      ],
    });
  }, []);

  const playChapter = useCallback(
    async (
      chapterId: string,
      mode?: NarrationMode,
      options?: {walkMode?: boolean; fromStart?: boolean},
    ) => {
      const targetMode = mode || audioStateRef.current.narrationMode;
      const chapter = CHAPTERS.find((c) => c.id === chapterId) || CHAPTERS[0];

      stopSpeechFallback();
      setAudio((prev) => ({
        ...prev,
        currentChapterId: chapter.id,
        narrationMode: targetMode,
        isLoadingAudio: true,
        audioNotice: null,
        walkModeActive: options?.walkMode !== undefined ? options.walkMode : prev.walkModeActive,
      }));
      syncMediaSession(chapter, targetMode);

      try {
        const blob = await fetchOrGetChapterAudio(chapter, targetMode);
        const el = audioElRef.current;
        if (!el) return;

        if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
        const url = URL.createObjectURL(blob);
        objectUrlRef.current = url;

        el.src = url;
        el.playbackRate = audioStateRef.current.playbackRate;
        const savedPos = options?.fromStart ? 0 : progressRef.current.chapterPositions[chapter.id] || 0;
        if (savedPos > 3) {
          el.currentTime = savedPos;
        } else {
          el.currentTime = 0;
        }

        await el.play();
        setAudio((prev) => ({
          ...prev,
          isLoadingAudio: false,
          isPlaying: true,
          audioEngine: 'studio',
          audioNotice: null,
        }));

        // Silently prefetch the next chapter in background so transitions are instant with zero pause
        const idx = CHAPTERS.findIndex((c) => c.id === chapter.id);
        const upcoming = idx >= 0 && idx + 1 < CHAPTERS.length ? CHAPTERS[idx + 1] : null;
        if (upcoming) {
          void fetchOrGetChapterAudio(upcoming, targetMode).catch(() => {
            // Non-blocking background prefetch
          });
        }
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : 'Narración neuronal no disponible; usando voz es-ES del dispositivo.';
        playWithSpeechFallback(chapter, targetMode, `Voz local es-ES activa (${msg})`);
      }
    },
    [fetchOrGetChapterAudio, playWithSpeechFallback, stopSpeechFallback, syncMediaSession],
  );

  const playChapterRef = useRef(playChapter);
  playChapterRef.current = playChapter;

  const togglePlayPause = useCallback(async () => {
    const st = audioStateRef.current;
    if (st.audioEngine === 'speech-fallback') {
      if (st.isPlaying) {
        stopSpeechFallback();
        setAudio((prev) => ({...prev, isPlaying: false}));
      } else {
        await playChapter(st.currentChapterId, st.narrationMode);
      }
      return;
    }

    const el = audioElRef.current;
    if (!el || !el.src) {
      await playChapter(st.currentChapterId, st.narrationMode);
      return;
    }
    if (el.paused) {
      await el.play();
    } else {
      el.pause();
    }
  }, [playChapter, stopSpeechFallback]);

  const seekBy = useCallback((deltaSeconds: number) => {
    const el = audioElRef.current;
    if (!el || !el.src || audioStateRef.current.audioEngine !== 'studio') return;
    const next = Math.max(0, Math.min(el.duration || 0, (el.currentTime || 0) + deltaSeconds));
    el.currentTime = next;
    setAudio((prev) => ({...prev, currentTime: next}));
  }, []);

  const seekTo = useCallback((seconds: number) => {
    const el = audioElRef.current;
    if (!el || !el.src || audioStateRef.current.audioEngine !== 'studio') return;
    const clamped = Math.max(0, Math.min(el.duration || 0, seconds));
    el.currentTime = clamped;
    setAudio((prev) => ({...prev, currentTime: clamped}));
  }, []);

  const setPlaybackRate = useCallback((rate: number) => {
    if (audioElRef.current) audioElRef.current.playbackRate = rate;
    setAudio((prev) => ({...prev, playbackRate: rate}));
  }, []);

  const setNarrationMode = useCallback(
    (mode: NarrationMode) => {
      setAudio((prev) => ({...prev, narrationMode: mode}));
      if (audioStateRef.current.isPlaying) {
        void playChapter(audioStateRef.current.currentChapterId, mode);
      }
    },
    [playChapter],
  );

  const setSleepTimer = useCallback((minutes: number | null) => {
    setAudio((prev) => ({
      ...prev,
      sleepTimerMinutes: minutes,
      sleepSecondsLeft: minutes ? minutes * 60 : null,
    }));
  }, []);

  const playNextChapter = useCallback(() => {
    const idx = CHAPTERS.findIndex((c) => c.id === audioStateRef.current.currentChapterId);
    const next = CHAPTERS[(idx + 1) % CHAPTERS.length];
    void playChapter(next.id, audioStateRef.current.narrationMode);
  }, [playChapter]);

  const playPrevChapter = useCallback(() => {
    const idx = CHAPTERS.findIndex((c) => c.id === audioStateRef.current.currentChapterId);
    const prev = CHAPTERS[(idx - 1 + CHAPTERS.length) % CHAPTERS.length];
    void playChapter(prev.id, audioStateRef.current.narrationMode);
  }, [playChapter]);

  // Register MediaSession hardware/lockscreen buttons
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.setActionHandler('play', () => void togglePlayPause());
      navigator.mediaSession.setActionHandler('pause', () => void togglePlayPause());
      navigator.mediaSession.setActionHandler('seekbackward', () => seekBy(-15));
      navigator.mediaSession.setActionHandler('seekforward', () => seekBy(15));
      navigator.mediaSession.setActionHandler('previoustrack', () => playPrevChapter());
      navigator.mediaSession.setActionHandler('nexttrack', () => playNextChapter());
    } catch {
      // Some browsers omit specific handlers
    }
  }, [togglePlayPause, seekBy, playPrevChapter, playNextChapter]);

  const startWalkSession = useCallback(
    async (durationMinutes: number) => {
      const playlist =
        progressRef.current.walkPlaylist.length > 0
          ? progressRef.current.walkPlaylist
          : [audioStateRef.current.currentChapterId];
      setAudio((prev) => ({
        ...prev,
        walkModeActive: true,
        walkDurationMinutes: durationMinutes,
        walkRemainingSeconds: durationMinutes * 60,
      }));
      await playChapter(playlist[0], audioStateRef.current.narrationMode, {walkMode: true});
    },
    [playChapter],
  );

  const stopWalkSession = useCallback(() => {
    audioElRef.current?.pause();
    stopSpeechFallback();
    setAudio((prev) => ({...prev, walkModeActive: false, isPlaying: false}));
  }, [stopSpeechFallback]);

  const downloadChapterOffline = useCallback(
    async (chapterId: string, mode: NarrationMode) => {
      const chapter = CHAPTERS.find((c) => c.id === chapterId);
      if (!chapter) return;
      const key = audioCacheKey(chapterId, mode);
      setAudio((prev) => ({...prev, downloadingKey: key, audioNotice: null}));
      try {
        await fetchOrGetChapterAudio(chapter, mode);
        setAudio((prev) => ({
          ...prev,
          downloadingKey: null,
          audioNotice: `Cap. ${chapter.number} guardado en tu dispositivo para escucha offline.`,
        }));
      } catch (err) {
        setAudio((prev) => ({
          ...prev,
          downloadingKey: null,
          audioNotice:
            err instanceof Error ? err.message : 'No se pudo descargar el audio offline ahora mismo.',
        }));
      }
    },
    [fetchOrGetChapterAudio],
  );

  const removeChapterOffline = useCallback(async (chapterId: string, mode: NarrationMode) => {
    const key = audioCacheKey(chapterId, mode);
    await deleteChapterAudioBlob(key);
    const keys = await listCachedAudioKeys();
    setAudio((prev) => ({...prev, cachedKeys: keys}));
  }, []);

  // Progress mutators
  const toggleFavoriteChapter = useCallback((chapterId: string) => {
    setProgress((prev) => ({
      ...prev,
      favoriteChapters: prev.favoriteChapters.includes(chapterId)
        ? prev.favoriteChapters.filter((id) => id !== chapterId)
        : [...prev.favoriteChapters, chapterId],
    }));
  }, []);

  const markChapterCompleted = useCallback((chapterId: string) => {
    setProgress((prev) => {
      const done = prev.completedChapters.includes(chapterId);
      return {
        ...prev,
        completedChapters: done
          ? prev.completedChapters.filter((id) => id !== chapterId)
          : [...prev.completedChapters, chapterId],
        xp: done ? prev.xp : prev.xp + 50,
      };
    });
  }, []);

  const toggleLearnedCard = useCallback((cardId: string) => {
    setProgress((prev) => {
      const learned = prev.learnedCards.includes(cardId);
      return {
        ...prev,
        learnedCards: learned
          ? prev.learnedCards.filter((id) => id !== cardId)
          : [...prev.learnedCards, cardId],
        xp: learned ? prev.xp : prev.xp + 20,
      };
    });
  }, []);

  const toggleFavoriteCard = useCallback((cardId: string) => {
    setProgress((prev) => ({
      ...prev,
      favoriteCards: prev.favoriteCards.includes(cardId)
        ? prev.favoriteCards.filter((id) => id !== cardId)
        : [...prev.favoriteCards, cardId],
    }));
  }, []);

  const toggleLessonCompleted = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const done = prev.completedLessons.includes(lessonId);
      return {
        ...prev,
        completedLessons: done
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId],
        xp: done ? prev.xp : prev.xp + 30,
      };
    });
  }, []);

  const saveQuizScore = useCallback((levelId: string, scorePct: number) => {
    setProgress((prev) => {
      const prevBest = prev.quizScores[levelId] || 0;
      return {
        ...prev,
        quizScores: {...prev.quizScores, [levelId]: Math.max(prevBest, scorePct)},
        xp: prev.xp + (prevBest === 0 ? 45 : 15),
      };
    });
  }, []);

  const toggleChallengeCompleted = useCallback((challengeId: string, xpReward: number) => {
    setProgress((prev) => {
      const done = prev.completedChallenges.includes(challengeId);
      return {
        ...prev,
        completedChallenges: done
          ? prev.completedChallenges.filter((id) => id !== challengeId)
          : [...prev.completedChallenges, challengeId],
        xp: done ? Math.max(0, prev.xp - xpReward) : prev.xp + xpReward,
      };
    });
  }, []);

  const updatePersonalGoal = useCallback((goal: string) => {
    setProgress((prev) => ({...prev, personalGoal: goal.slice(0, 240)}));
  }, []);

  const setWalkPlaylist = useCallback((chapterIds: string[]) => {
    setProgress((prev) => ({...prev, walkPlaylist: chapterIds.slice(0, 24)}));
  }, []);

  const toggleWalkPlaylistChapter = useCallback((chapterId: string) => {
    setProgress((prev) => ({
      ...prev,
      walkPlaylist: prev.walkPlaylist.includes(chapterId)
        ? prev.walkPlaylist.filter((id) => id !== chapterId)
        : [...prev.walkPlaylist, chapterId].slice(0, 24),
    }));
  }, []);

  const updateWalkReminder = useCallback((config: WalkReminderConfig) => {
    setProgress((prev) => ({...prev, walkReminder: config}));
  }, []);

  const recordCoachSession = useCallback(
    async (session: Omit<SavedCoachSession, 'id'>) => {
      const id = `sess_${Date.now()}`;
      const localEntry: SavedCoachSession = {id, ...session};
      setSavedSessions((prev) => [localEntry, ...prev].slice(0, 10));
      setProgress((prev) => ({...prev, xp: prev.xp + 35}));

      if (user && user.emailVerified) {
        const ref = doc(db, 'users', user.uid, 'coachSessions', id);
        try {
          await setDoc(ref, {
            uid: user.uid,
            mode: session.mode,
            title: session.title.slice(0, 120),
            scenarioId: (session.scenarioId || '').slice(0, 60),
            messageCount: Math.min(120, Math.max(0, Math.round(session.messageCount))),
            ...(typeof session.evaluationScore === 'number'
              ? {evaluationScore: Math.min(100, Math.max(0, Math.round(session.evaluationScore)))}
              : {}),
            summary: (session.summary || '').slice(0, 1000),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          console.error('Failed to persist coach session:', err);
        }
      }
    },
    [user],
  );

  const loginWithGoogle = useCallback(async () => {
    await signInWithGoogle();
  }, []);

  const logout = useCallback(async () => {
    await signOutUser();
  }, []);

  const value: AppContextValue = {
    activeTab,
    setActiveTab,
    radioSubTab,
    setRadioSubTab,
    cardsSubTab,
    setCardsSubTab,
    user,
    authReady,
    syncStatus,
    loginWithGoogle,
    logout,
    progress,
    savedSessions,
    toggleFavoriteChapter,
    markChapterCompleted,
    toggleLearnedCard,
    toggleFavoriteCard,
    toggleLessonCompleted,
    saveQuizScore,
    toggleChallengeCompleted,
    updatePersonalGoal,
    setWalkPlaylist,
    toggleWalkPlaylistChapter,
    updateWalkReminder,
    recordCoachSession,
    audio,
    currentChapter,
    playChapter,
    togglePlayPause,
    seekBy,
    seekTo,
    setPlaybackRate,
    setNarrationMode,
    setSleepTimer,
    playNextChapter,
    playPrevChapter,
    startWalkSession,
    stopWalkSession,
    downloadChapterOffline,
    removeChapterOffline,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
