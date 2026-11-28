// Where "previous" and "next" go from a note: along its guided tour if it is a tour stop,
// otherwise along its subject in Browse order.
import { noteById, notes, subjectName, tourPlacements } from './content';

/** The tour the reader is moving through, so a note in two tours keeps following the right one. */
let tourContext: string | undefined;
export const setTourContext = (tourId: string | undefined) => {
  tourContext = tourId;
};

export interface NoteSequence {
  prev?: string;
  next?: string;
  /** 1-based position and length of the sequence. */
  position: number;
  total: number;
  /** What the sequence is (tour title or subject name) and where it lives. */
  label: string;
  href: string;
  tourId?: string;
}

export function noteSequence(noteId: string): NoteSequence | undefined {
  const placements = tourPlacements(noteId);
  const p = placements.find((pl) => pl.tour.id === tourContext) ?? placements[0];
  if (p) {
    const seq = p.tour.chapters.flatMap((c) => c.stops.map((s) => s.note));
    const i = p.tour.chapters.slice(0, p.chapterIndex).reduce((n, c) => n + c.stops.length, 0) + p.index;
    return {
      prev: seq[i - 1],
      next: seq[i + 1],
      position: i + 1,
      total: seq.length,
      label: p.tour.title,
      href: `#/tour/${p.tour.id}`,
      tourId: p.tour.id,
    };
  }
  const note = noteById.get(noteId);
  if (!note) return undefined;
  const seq = notes.filter((n) => n.subject === note.subject).map((n) => n.id);
  const i = seq.indexOf(noteId);
  return {
    prev: seq[i - 1],
    next: seq[i + 1],
    position: i + 1,
    total: seq.length,
    label: subjectName(note.subject),
    href: `#/browse/${note.subject}`,
  };
}

/** Bottom-tab order, for swiping between the main pages. */
export const TABS = [
  { id: 'today', label: 'Today', href: '#/' },
  { id: 'tour', label: 'Tour', href: '#/tour' },
  { id: 'listen', label: 'Listen', href: '#/listen' },
  { id: 'browse', label: 'Browse', href: '#/browse' },
  { id: 'settings', label: 'Settings', href: '#/settings' },
] as const;
