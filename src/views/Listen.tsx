import { useState } from 'preact/hooks';
import { articleById, episodeById, mediaEntries, noteById, podcastInfo, type Episode, type MediaEntry } from '../content';
import { chapterJump, cycleRate, formatTime, play, progressOf, seek, skip, toggle, usePlayer } from '../player';
import { useSwipe } from '../swipe';
import { Html } from '../util';

const feedUrl = () => new URL(import.meta.env.BASE_URL + 'podcast.xml', location.origin).href;
const minutes = (sec: number) => `${Math.round(sec / 60)} min`;
const readingTime = (words: number) => `${Math.max(1, Math.round(words / 230))} min read`;
const entryHref = (e: MediaEntry) => (e.episode ? `#/episode/${e.episode.id}` : `#/read/${e.article!.id}`);

/** Swipe between neighbouring entries of the Listen list from an episode or article page. */
function useEntrySwipe(id: string) {
  const i = mediaEntries.findIndex((e) => e.id === id || e.article?.id === id || e.episode?.id === id);
  const to = (j: number) => {
    const e = mediaEntries[j];
    return e ? { label: e.title, run: () => void (location.hash = entryHref(e)) } : undefined;
  };
  useSwipe(i < 0 ? null : { next: to(i + 1), prev: to(i - 1) });
}

/** #/listen: episodes and articles, newest first. */
export function Listen() {
  const player = usePlayer();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(feedUrl());
      setCopied(true);
    } catch {
      /* clipboard blocked: the URL is visible to copy by hand */
    }
  };

  return (
    <div class="page listen">
      <h1>{podcastInfo?.title ?? 'Listen'}</h1>
      {podcastInfo?.subtitle && <p class="meta">{podcastInfo.subtitle}</p>}

      {mediaEntries.length === 0 && <p class="muted">No episodes or articles yet.</p>}
      <ul class="media-list">
        {mediaEntries.map((m) => {
          const e = m.episode;
          const progress = e ? progressOf(e) : 0;
          const isCurrent = e && player.episode?.id === e.id;
          return (
            <li key={m.id} class="media-card">
              <a class="media-head" href={entryHref(m)}>
                <span class="title">{m.title}</span>
                {m.subtitle && <span class="subtitle">{m.subtitle}</span>}
                <span class="meta">
                  {m.date}
                  {e?.audio && ` · ${minutes(e.audio.duration)}`}
                  {m.article && ` · ${readingTime(m.article.words)}`}
                  {progress >= 1 ? ' · played' : progress > 0 ? ` · ${Math.round(progress * 100)}% heard` : ''}
                </span>
              </a>
              {progress > 0 && progress < 1 && (
                <div class="media-progress">
                  <div style={{ width: `${progress * 100}%` }} />
                </div>
              )}
              <div class="media-actions">
                {e?.audio ? (
                  <button class="button primary" onClick={() => (isCurrent ? toggle() : play(e.id))}>
                    {isCurrent && player.playing ? '❚❚ Pause' : progress > 0 && progress < 1 ? '▶ Resume' : '▶ Play'}
                  </button>
                ) : (
                  e && <span class="muted small">Audio not rendered yet</span>
                )}
                {m.article && (
                  <a class="button" href={`#/read/${m.article.id}`}>
                    Read
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <section class="panel subscribe">
        <h2>Listen in a podcast app</h2>
        <p class="small">
          For screen-off listening, downloads and speed control, add this feed to a podcast app that accepts a feed URL
          (on Android: AntennaPod, Podcast Addict or Pocket Casts → "Add podcast by URL").
        </p>
        <code class="feed-url">{feedUrl()}</code>
        <button class="button block" onClick={copy}>
          {copied ? 'Copied' : 'Copy feed URL'}
        </button>
      </section>
    </div>
  );
}

/** #/episode/<id> */
export function EpisodeView({ id }: { id: string }) {
  const e = episodeById.get(id);
  const player = usePlayer();
  useEntrySwipe(id);
  if (!e) return <NotFound what="Episode" />;

  const isCurrent = player.episode?.id === e.id;
  const time = isCurrent ? player.time : (e.audio ? progressOf(e) * e.audio.duration : 0);
  const duration = e.audio?.duration ?? 0;
  const article = e.article ? articleById.get(e.article) : undefined;
  const chapters = e.audio?.chapters ?? [];
  const currentChapter = isCurrent ? [...chapters].reverse().find((c) => c.start <= player.time + 0.5) : undefined;

  return (
    <div class="page episode">
      <a class="back" href="#/listen">
        ‹ {podcastInfo?.title ?? 'Listen'}
      </a>
      <h1>{e.title}</h1>
      {e.subtitle && <p class="meta">{e.subtitle}</p>}
      <p class="meta small">
        {e.date}
        {e.audio && ` · ${minutes(duration)}`}
        {e.status === 'stale' && ' · audio predates the latest script edits'}
      </p>

      {e.audio ? (
        <section class="player-card">
          <input
            class="scrubber"
            type="range"
            min={0}
            max={duration}
            step={1}
            value={time}
            data-noswipe
            aria-label="Position"
            onInput={(ev) => {
              const t = Number((ev.target as HTMLInputElement).value);
              if (!isCurrent) play(e.id, false, t);
              else seek(t);
            }}
          />
          <div class="times">
            <span>{formatTime(time)}</span>
            <span class="chapter-now">{currentChapter?.title ?? ''}</span>
            <span>-{formatTime(Math.max(0, duration - time))}</span>
          </div>
          <div class="controls">
            <button class="ctl" aria-label="Previous chapter" onClick={() => (isCurrent ? chapterJump(-1) : play(e.id))}>
              ⏮
            </button>
            <button class="ctl" aria-label="Back 15 seconds" onClick={() => isCurrent && skip(-15)}>
              −15
            </button>
            <button class="ctl play" aria-label={isCurrent && player.playing ? 'Pause' : 'Play'} onClick={() => (isCurrent ? toggle() : play(e.id))}>
              {isCurrent && player.playing ? '❚❚' : '▶'}
            </button>
            <button class="ctl" aria-label="Forward 30 seconds" onClick={() => isCurrent && skip(30)}>
              +30
            </button>
            <button class="ctl" aria-label="Next chapter" onClick={() => isCurrent && chapterJump(1)}>
              ⏭
            </button>
          </div>
          <button class="rate" onClick={cycleRate} aria-label="Playback speed">
            {player.rate}×
          </button>
        </section>
      ) : (
        <p class="notice">The audio for this episode hasn't been rendered yet. The transcript is below.</p>
      )}

      {article && (
        <a class="button block" href={`#/read/${article.id}`}>
          Read the companion article · {readingTime(article.words)}
        </a>
      )}

      <Html class="prose show-notes" html={e.descriptionHtml} />

      {chapters.length > 0 && (
        <section>
          <h2>Chapters</h2>
          <ol class="chapters">
            {chapters.map((c) => (
              <li key={c.start} class={currentChapter === c ? 'current' : ''}>
                <button onClick={() => play(e.id, true, c.start)}>
                  <span class="t">{formatTime(c.start)}</span>
                  <span>{c.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </section>
      )}

      <SourceNotes ids={e.notes} />

      <details class="transcript">
        <summary>Transcript</summary>
        <Transcript episode={e} />
      </details>
    </div>
  );
}

function Transcript({ episode }: { episode: Episode }) {
  return (
    <div class="prose">
      {episode.transcript.map((p, i) =>
        p.type === 'chapter' ? (
          <h3 key={i}>{p.title}</h3>
        ) : p.type === 'turn' ? (
          <p key={i} class={`turn ${p.role}`}>
            <strong>{p.speaker}:</strong> {p.text}
          </p>
        ) : null,
      )}
    </div>
  );
}

/** #/read/<id> */
export function ArticleView({ id }: { id: string }) {
  const a = articleById.get(id);
  const player = usePlayer();
  useEntrySwipe(id);
  if (!a) return <NotFound what="Article" />;
  const ep = a.episode ? episodeById.get(a.episode) : undefined;

  return (
    <div class="page article-page">
      <a class="back" href="#/listen">
        ‹ {podcastInfo?.title ?? 'Listen'}
      </a>
      <h1>{a.title}</h1>
      {a.subtitle && <p class="lede">{a.subtitle}</p>}
      <p class="meta small">
        {a.date} · {readingTime(a.words)}
      </p>
      {ep?.audio && (
        <button class="button block" onClick={() => (player.episode?.id === ep.id ? toggle() : play(ep.id))}>
          {player.episode?.id === ep.id && player.playing ? '❚❚ Pause the episode' : '▶ Listen to the episode'} ·{' '}
          {minutes(ep.audio.duration)}
        </button>
      )}
      <Html class="prose article essay" html={a.html} />
      <SourceNotes ids={a.notes} />
    </div>
  );
}

function SourceNotes({ ids }: { ids: string[] }) {
  const list = ids.map((n) => noteById.get(n)).filter((n) => n !== undefined);
  if (list.length === 0) return null;
  return (
    <section>
      <h2>Study the notes</h2>
      <ul class="list">
        {list.map((n) => (
          <li key={n.id}>
            <a href={`#/note/${n.id}`}>
              <span class="title">{n.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function NotFound({ what }: { what: string }) {
  return (
    <div class="page">
      <h1>{what} not found</h1>
      <a href="#/listen">Back to the list</a>
    </div>
  );
}

/** Compact player shown above the tab bar while an episode is loaded. */
export function MiniPlayer() {
  const p = usePlayer();
  if (!p.episode) return null;
  const frac = p.duration ? p.time / p.duration : 0;
  return (
    <div class="mini-player">
      <div class="mini-progress">
        <div style={{ width: `${frac * 100}%` }} />
      </div>
      <a class="mini-title" href={`#/episode/${p.episode.id}`}>
        <span class="t">{p.episode.title}</span>
        <span class="meta">
          {formatTime(p.time)} / {formatTime(p.duration)}
        </span>
      </a>
      <button class="mini-btn" aria-label="Back 15 seconds" onClick={() => skip(-15)}>
        −15
      </button>
      <button class="mini-btn play" aria-label={p.playing ? 'Pause' : 'Play'} onClick={toggle}>
        {p.playing ? '❚❚' : '▶'}
      </button>
    </div>
  );
}
