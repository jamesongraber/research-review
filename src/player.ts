// The podcast player: one <audio> element for the whole app, so an episode keeps playing while
// you browse notes. Remembers the position in each episode, and wires up the lock-screen and
// notification controls (Media Session API) so it behaves like a podcast app with the screen off.
import { useEffect, useState } from 'preact/hooks';
import { episodeById, podcastInfo, type Episode } from './content';

const KEY = 'research-review:listening';
const RATES = [1, 1.15, 1.3, 1.5, 1.75, 2];

interface Saved {
  rate: number;
  current?: string;
  episodes: Record<string, { pos: number; done?: boolean; updated: number }>;
}

function load(): Saved {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    if (raw && typeof raw === 'object') return { rate: 1, episodes: {}, ...raw };
  } catch {
    /* fall through */
  }
  return { rate: 1, episodes: {} };
}

const saved = load();
function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(saved));
  } catch {
    /* storage full or blocked: positions just won't persist */
  }
}

let audio: HTMLAudioElement | null = null;
let current: Episode | null = null;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((f) => f());
let lastSave = 0;

const srcOf = (e: Episode) => import.meta.env.BASE_URL + e.audio!.url;

function savePosition(force = false) {
  if (!audio || !current) return;
  const now = Date.now();
  if (!force && now - lastSave < 5000) return;
  lastSave = now;
  const prev = saved.episodes[current.id];
  saved.episodes[current.id] = { pos: audio.currentTime, done: prev?.done, updated: now };
  persist();
}

function element(): HTMLAudioElement {
  if (audio) return audio;
  audio = new Audio();
  audio.preload = 'metadata';
  audio.addEventListener('timeupdate', () => {
    savePosition();
    updatePositionState();
    notify();
  });
  for (const ev of ['play', 'pause', 'loadedmetadata', 'ratechange', 'waiting', 'playing']) {
    audio.addEventListener(ev, () => {
      if (ev === 'pause') savePosition(true);
      if ('mediaSession' in navigator) navigator.mediaSession.playbackState = audio!.paused ? 'paused' : 'playing';
      notify();
    });
  }
  audio.addEventListener('ended', () => {
    if (current) {
      saved.episodes[current.id] = { pos: 0, done: true, updated: Date.now() };
      persist();
    }
    notify();
  });
  setupMediaSession();
  return audio;
}

function updatePositionState() {
  if (!audio || !('mediaSession' in navigator) || !isFinite(audio.duration)) return;
  try {
    navigator.mediaSession.setPositionState({ duration: audio.duration, playbackRate: audio.playbackRate, position: audio.currentTime });
  } catch {
    /* some browsers reject transient states */
  }
}

function setupMediaSession() {
  if (!('mediaSession' in navigator)) return;
  const ms = navigator.mediaSession;
  ms.setActionHandler('play', () => void audio?.play());
  ms.setActionHandler('pause', () => audio?.pause());
  ms.setActionHandler('seekbackward', (d) => skip(-(d.seekOffset ?? 15)));
  ms.setActionHandler('seekforward', (d) => skip(d.seekOffset ?? 30));
  ms.setActionHandler('seekto', (d) => d.seekTime !== undefined && seek(d.seekTime));
  ms.setActionHandler('previoustrack', () => chapterJump(-1));
  ms.setActionHandler('nexttrack', () => chapterJump(1));
}

function setMetadata(e: Episode) {
  if (!('mediaSession' in navigator)) return;
  navigator.mediaSession.metadata = new MediaMetadata({
    title: e.title,
    artist: podcastInfo?.title ?? 'Research Review',
    album: e.subtitle,
    artwork: [{ src: import.meta.env.BASE_URL + 'podcast-cover.jpg', sizes: '3000x3000', type: 'image/jpeg' }],
  });
}

/** Load an episode (resuming where it was left) and optionally start playing. */
export function play(id: string, autoplay = true, at?: number) {
  const e = episodeById.get(id);
  if (!e?.audio) return;
  const a = element();
  if (current?.id !== id) {
    savePosition(true);
    current = e;
    saved.current = id;
    persist();
    a.src = srcOf(e);
    const resume = at ?? (saved.episodes[id]?.done ? 0 : saved.episodes[id]?.pos ?? 0);
    a.addEventListener('loadedmetadata', () => (a.currentTime = resume), { once: true });
    setMetadata(e);
  } else if (at !== undefined) {
    a.currentTime = at;
  }
  a.playbackRate = saved.rate;
  if (autoplay) void a.play();
  notify();
}

export function toggle() {
  if (!audio || !current) return;
  if (audio.paused) void audio.play();
  else audio.pause();
}

export function seek(t: number) {
  if (!audio) return;
  audio.currentTime = Math.max(0, Math.min(t, isFinite(audio.duration) ? audio.duration - 0.5 : t));
  savePosition(true);
  notify();
}

export const skip = (delta: number) => audio && seek(audio.currentTime + delta);

/** Jump to the previous/next chapter start (previous restarts the current chapter after its first 3 s). */
export function chapterJump(dir: 1 | -1) {
  if (!audio || !current?.audio) return;
  const starts = current.audio.chapters.map((c) => c.start);
  const t = audio.currentTime;
  if (dir > 0) {
    const next = starts.find((s) => s > t + 0.5);
    if (next !== undefined) seek(next);
  } else {
    const prev = [...starts].reverse().find((s) => s < t - 3);
    seek(prev ?? 0);
  }
}

export function cycleRate() {
  const i = RATES.indexOf(saved.rate);
  saved.rate = RATES[(i + 1) % RATES.length];
  persist();
  if (audio) audio.playbackRate = saved.rate;
  notify();
}

/** Saved listening progress of an episode, as a fraction (1 when finished). */
export function progressOf(e: Episode): number {
  const s = saved.episodes[e.id];
  if (!s || !e.audio) return 0;
  if (s.done) return 1;
  return Math.min(1, s.pos / e.audio.duration);
}

export interface PlayerState {
  episode: Episode | null;
  playing: boolean;
  time: number;
  duration: number;
  rate: number;
}

function snapshot(): PlayerState {
  return {
    episode: current,
    playing: !!audio && !audio.paused,
    time: audio?.currentTime ?? 0,
    duration: audio && isFinite(audio.duration) ? audio.duration : current?.audio?.duration ?? 0,
    rate: saved.rate,
  };
}

/** Subscribe a component to the player. */
export function usePlayer(): PlayerState {
  const [, setTick] = useState(0);
  useEffect(() => {
    const f = () => setTick((n) => n + 1);
    listeners.add(f);
    return () => void listeners.delete(f);
  }, []);
  return snapshot();
}

/** Restore the last episode (paused) so the mini player is there after reopening the app. */
export function restorePlayer() {
  if (saved.current && episodeById.get(saved.current)?.audio) play(saved.current, false);
}

export function formatTime(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${r}` : `${m}:${r}`;
}
