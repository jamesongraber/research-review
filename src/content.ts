import data from 'virtual:content';

export interface Note {
  id: string;
  title: string;
  subject: string;
  tags: string[];
  related: string[];
  created: string;
  source: string;
  file: string;
  articleHtml: string;
}

export interface CardItem {
  id: string;
  noteId: string;
  kind: 'card';
  promptHtml: string;
  answerHtml: string;
  /** Slug of the article heading that explains this item ('' = the whole note). */
  see: string;
  seeTitleHtml: string;
}

export interface QuizItem {
  id: string;
  noteId: string;
  kind: 'quiz';
  promptHtml: string;
  options: { html: string; correct: boolean }[];
  explanationHtml: string;
  see: string;
  seeTitleHtml: string;
}

export type Item = CardItem | QuizItem;

export interface Subject {
  id: string;
  name: string;
}

/** A guided tour: ordered chapters of notes, a bibliography and open questions (content/tours/*.yaml). */
export interface Tour {
  id: string;
  title: string;
  subtitle: string;
  introHtml: string;
  chapters: TourChapter[];
  papers: TourPaper[];
  questions: TourQuestion[];
}

export interface TourChapter {
  id: string;
  title: string;
  period: string;
  introHtml: string;
  stops: { note: string; whyHtml: string }[];
}

export interface TourPaper {
  key: string;
  year: number;
  authors: string;
  title: string;
  venue: string;
  doi: string;
  arxiv: string;
  url: string;
  href: string;
  chapter: string;
  notes: string[];
  noteHtml: string;
  landmark: boolean;
}

export interface TourQuestion {
  title: string;
  bodyHtml: string;
  chapter: string;
  notes: string[];
  status: string;
}

export const notes: Note[] = data.notes;
export const items: Item[] = data.items;
export const subjects: Subject[] = data.subjects.filter((s: Subject) => notes.some((n) => n.subject === s.id));
export const tours: Tour[] = data.tours ?? [];

export const noteById = new Map(notes.map((n) => [n.id, n]));
export const itemById = new Map(items.map((i) => [i.id, i]));
export const tourById = new Map(tours.map((t) => [t.id, t]));

export const itemsByNote = new Map<string, Item[]>();
for (const item of items) {
  const list = itemsByNote.get(item.noteId) ?? [];
  list.push(item);
  itemsByNote.set(item.noteId, list);
}

const subjectNames = new Map<string, string>(data.subjects.map((s: Subject) => [s.id, s.name]));
export const subjectName = (id: string) => subjectNames.get(id) ?? id;

/** Notes that list `id` in their `related` field. */
export const backlinks = (id: string) => notes.filter((n) => n.related.includes(id) && n.id !== id);

export interface TourPlacement {
  tour: Tour;
  chapter: TourChapter;
  chapterIndex: number;
  /** Position of the note within the chapter. */
  index: number;
}

/** Every place a note appears as a tour stop. */
export function tourPlacements(noteId: string): TourPlacement[] {
  const out: TourPlacement[] = [];
  for (const tour of tours) {
    tour.chapters.forEach((chapter, chapterIndex) => {
      const index = chapter.stops.findIndex((s) => s.note === noteId);
      if (index >= 0) out.push({ tour, chapter, chapterIndex, index });
    });
  }
  return out;
}

/** Bibliography entries that point at a note, across all tours. */
export function papersForNote(noteId: string): TourPaper[] {
  return tours.flatMap((t) => t.papers.filter((p) => p.notes.includes(noteId)));
}

/** All review items of a chapter, in stop order. */
export const chapterItems = (chapter: TourChapter): Item[] => chapter.stops.flatMap((s) => itemsByNote.get(s.note) ?? []);

// ---- Podcast episodes and articles (docs/MEDIA.md) ----

export type TranscriptPart =
  | { type: 'chapter'; title: string }
  | { type: 'pause'; seconds: number }
  | { type: 'turn'; speaker: string; role: string; text: string };

export interface Episode {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  notes: string[];
  article: string;
  descriptionHtml: string;
  words: number;
  transcript: TranscriptPart[];
  status: 'ready' | 'stale' | 'missing';
  audio: { url: string; duration: number; bytes: number; chapters: { title: string; start: number }[] } | null;
}

export interface Article {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  notes: string[];
  episode: string;
  html: string;
  words: number;
}

/** Newest first. */
export const episodes: Episode[] = data.episodes ?? [];
export const articles: Article[] = data.articles ?? [];
export const podcastInfo = data.podcast ?? null;
export const episodeById = new Map(episodes.map((e) => [e.id, e]));
export const articleById = new Map(articles.map((a) => [a.id, a]));

/** One entry per topic for the Listen tab: an episode with its article, or a stand-alone article. Newest first. */
export interface MediaEntry {
  id: string;
  date: string;
  title: string;
  subtitle: string;
  episode?: Episode;
  article?: Article;
}
export const mediaEntries: MediaEntry[] = [
  ...episodes.map((e) => ({
    id: e.id,
    date: e.date,
    title: e.title,
    subtitle: e.subtitle,
    episode: e,
    article: e.article ? articleById.get(e.article) : undefined,
  })),
  ...articles
    .filter((a) => !a.episode || !episodeById.has(a.episode))
    .map((a) => ({ id: a.id, date: a.date, title: a.title, subtitle: a.subtitle, article: a })),
].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
