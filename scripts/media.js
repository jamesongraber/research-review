// Podcast episodes and articles (docs/MEDIA.md): parsing, validation, the TTS render plan,
// and the podcast RSS feed. Used by the content plugin, `npm run check` and `npm run audio`.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, basename, dirname, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { parse as parseYaml } from 'yaml';

/** Top-level content folders that hold media, not study notes. */
export const MEDIA_DIRS = ['episodes', 'articles'];

const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
/** Characters that mean LaTeX or markup slipped into a spoken line. */
const UNSPEAKABLE = /[$\\^_{}]/;
const SPEAKER_RE = /^([A-Z][A-Z0-9]*):\s*(.*)$/;
const PAUSE_RE = /^\[pause(?:\s+(\d+(?:\.\d+)?))?\]$/;

const projectRoot = (contentDir) => resolve(contentDir, '..');
export const audioDir = (contentDir) => join(projectRoot(contentDir), 'public', 'audio');

function splitFrontmatter(raw) {
  const m = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error('missing YAML frontmatter (the file must start with a --- block)');
  return { meta: parseYaml(m[1]) ?? {}, body: m[2] };
}

const asList = (v, label) => {
  if (v === undefined || v === null) return [];
  if (!Array.isArray(v)) throw new Error(`"${label}" must be a list`);
  return v.map(String);
};

export function loadPodcastConfig(contentDir) {
  const file = join(contentDir, 'podcast.yaml');
  if (!existsSync(file)) return null;
  const cfg = parseYaml(readFileSync(file, 'utf8')) ?? {};
  if (!cfg.title) throw new Error('podcast.yaml: missing "title"');
  const speakers = cfg.speakers ?? {};
  for (const [key, s] of Object.entries(speakers)) {
    if (!/^[A-Z][A-Z0-9]*$/.test(key)) throw new Error(`podcast.yaml: speaker key "${key}" must be UPPERCASE`);
    if (!s?.voice) throw new Error(`podcast.yaml: speaker ${key} needs a "voice"`);
  }
  return { ...cfg, speakers };
}

/** Pronunciation respellings applied only to the audio (tools/tts/lexicon.yaml). */
export function loadLexicon(contentDir) {
  const file = join(projectRoot(contentDir), 'tools', 'tts', 'lexicon.yaml');
  if (!existsSync(file)) return {};
  return parseYaml(readFileSync(file, 'utf8')) ?? {};
}

/** Parse a script body into chapter, speech and pause segments. */
export function parseScript(body, speakers) {
  const segments = [];
  const errors = [];
  let last = null;
  body.split('\n').forEach((rawLine, i) => {
    const line = rawLine.trim();
    const where = `line ${i + 1}`;
    if (!line) return;
    let m;
    if ((m = line.match(/^##\s+(.+)$/))) {
      segments.push({ type: 'chapter', title: m[1].trim() });
      last = null;
    } else if ((m = line.match(PAUSE_RE))) {
      segments.push({ type: 'pause', seconds: m[1] ? Number(m[1]) : 1 });
      last = null;
    } else if (line.startsWith('[')) {
      errors.push(`${where}: unknown directive "${line.slice(0, 40)}" (only [pause] and [pause <seconds>] exist)`);
    } else if ((m = line.match(SPEAKER_RE)) && (speakers[m[1]] || /^[A-Z]{2,}$/.test(m[1]))) {
      if (!speakers[m[1]]) errors.push(`${where}: unknown speaker "${m[1]}" (see content/podcast.yaml)`);
      last = { type: 'speech', speaker: m[1], text: m[2].trim() };
      segments.push(last);
    } else if (last) {
      last.text += ' ' + line;
    } else {
      errors.push(`${where}: text outside a speaker turn: "${line.slice(0, 50)}"`);
    }
  });
  for (const s of segments) {
    if (s.type !== 'speech') continue;
    const bad = s.text.match(UNSPEAKABLE);
    if (bad) {
      const at = s.text.indexOf(bad[0]);
      errors.push(`${s.speaker}: unspeakable "${bad[0]}" in "…${s.text.slice(Math.max(0, at - 30), at + 30)}…" (write math as words)`);
    }
    if (!s.text) errors.push(`${s.speaker}: empty turn`);
  }
  if (!segments.some((s) => s.type === 'speech')) errors.push('script has no speaker lines');
  return { segments, errors };
}

const wordCount = (text) => (text.match(/\S+/g) ?? []).length;

/** Phrases that mean a formula is being read aloud ("e to the minus t", "P of x y", "the sum over"). */
const MATH_SPEAK = [
  /\bto the (?:minus|power|one half|two|three|n|k|d)\b/gi,
  /\b(?:squared|cubed)\b/gi,
  /\bsquare root of\b/gi,
  /\b(?:sum|integral|product) (?:over|from|of)\b/gi,
  /\b(?:derivative|gradient|laplacian|log|logarithm) of [a-z]\b/gi,
  /\b[A-Za-z] of [a-z](?: [a-z])?\b(?=[ ,.;?])/g,
  /\b(?:equals|is equal to) [a-z0-9]/gi,
  /\b[a-z] (?:plus|minus|times|over) [a-z]\b/gi,
];

function spokenMath(segments) {
  const hits = [];
  for (const s of segments) {
    if (s.type !== 'speech') continue;
    for (const re of MATH_SPEAK) for (const m of s.text.matchAll(re)) hits.push(s.text.slice(Math.max(0, m.index - 15), m.index + m[0].length + 10).trim());
  }
  return hits;
}

function applyLexicon(text, lexicon) {
  let out = text;
  for (const [word, say] of Object.entries(lexicon)) {
    out = out.replace(new RegExp(`(?<![\\p{L}])${word.replace(/[.*+?()[\]|]/g, '\\$&')}(?![\\p{L}])`, 'gu'), String(say));
  }
  return out;
}

/** What the TTS renderer needs, with a hash that changes whenever the audio would. */
export function renderPlan(episode, podcast, lexicon) {
  const segments = episode.segments.map((s) => {
    if (s.type !== 'speech') return s;
    const sp = podcast.speakers[s.speaker];
    return { type: 'speech', speaker: s.speaker, voice: sp.voice, speed: sp.speed ?? 1, text: applyLexicon(s.text, lexicon) };
  });
  const hash = createHash('sha1').update(JSON.stringify(segments)).digest('hex').slice(0, 16);
  return { id: episode.id, title: episode.title, hash, segments };
}

function readAudioMeta(contentDir, id) {
  const meta = join(audioDir(contentDir), `${id}.json`);
  const mp3 = join(audioDir(contentDir), `${id}.mp3`);
  if (!existsSync(meta) || !existsSync(mp3)) return null;
  try {
    return { ...JSON.parse(readFileSync(meta, 'utf8')), bytes: statSync(mp3).size };
  } catch {
    return null;
  }
}

function listDir(dir) {
  return existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')).sort().map((f) => join(dir, f)) : [];
}

/**
 * Load episodes and articles. `render(md, inline)` is the notes' Markdown+KaTeX renderer.
 * Problems are collected, not thrown, like loadContent.
 */
export function loadMedia(contentDir, noteIds, render) {
  const errors = [];
  const warnings = [];
  const files = [];
  let podcast = null;
  try {
    podcast = loadPodcastConfig(contentDir);
  } catch (err) {
    errors.push(err.message);
  }
  if (podcast) files.push(join(contentDir, 'podcast.yaml'));
  const lexicon = loadLexicon(contentDir);

  const common = (file, kind) => {
    const { meta, body } = splitFrontmatter(readFileSync(file, 'utf8'));
    const id = basename(file, '.md');
    if (!SLUG_RE.test(id)) throw new Error(`file name must be lowercase letters, digits and hyphens`);
    if (!meta.title) throw new Error('frontmatter is missing "title"');
    const date = meta.date ? String(meta.date) : '';
    if (!DATE_RE.test(date)) throw new Error(`"date" must be YYYY-MM-DD`);
    const notes = asList(meta.notes, 'notes');
    for (const n of notes) if (!noteIds.has(n)) throw new Error(`note "${n}" does not exist`);
    return { id, meta, body, base: { id, kind, title: String(meta.title), subtitle: String(meta.subtitle ?? ''), date, notes } };
  };

  const articles = [];
  for (const file of listDir(join(contentDir, 'articles'))) {
    files.push(file);
    const rel = `articles/${basename(file)}`;
    try {
      const { meta, body, base } = common(file, 'article');
      if (!body.trim()) throw new Error('article body is empty');
      articles.push({ ...base, episode: meta.episode ? String(meta.episode) : '', html: render(body), words: wordCount(body) });
    } catch (err) {
      errors.push(`${rel}: ${err.message}`);
    }
  }

  const episodes = [];
  for (const file of listDir(join(contentDir, 'episodes'))) {
    files.push(file);
    const rel = `episodes/${basename(file)}`;
    try {
      if (!podcast) throw new Error('content/podcast.yaml is missing');
      const { meta, body, base } = common(file, 'episode');
      const { segments, errors: scriptErrors } = parseScript(body, podcast.speakers);
      if (scriptErrors.length) throw new Error(scriptErrors.slice(0, 5).join('; ') + (scriptErrors.length > 5 ? ` (+${scriptErrors.length - 5} more)` : ''));
      const episode = { ...base, segments };
      const plan = renderPlan(episode, podcast, lexicon);
      const audio = readAudioMeta(contentDir, base.id);
      const status = !audio ? 'missing' : audio.hash === plan.hash ? 'ready' : 'stale';
      if (status === 'missing') warnings.push(`${rel}: no audio yet (run "npm run audio")`);
      if (status === 'stale') warnings.push(`${rel}: audio is older than the script (run "npm run audio")`);
      const words = segments.filter((s) => s.type === 'speech').reduce((n, s) => n + wordCount(s.text), 0);
      const mathSpeak = spokenMath(segments);
      if (mathSpeak.length > 3) {
        warnings.push(
          `${rel}: reads math aloud ${mathSpeak.length} times (e.g. ${mathSpeak.slice(0, 3).map((m) => `"…${m}…"`).join(', ')}). ` +
            'Episodes should stay conceptual; move formulas to the article (docs/MEDIA.md).',
        );
      }
      episodes.push({
        ...base,
        article: meta.article ? String(meta.article) : '',
        descriptionHtml: render(String(meta.description ?? meta.subtitle ?? '')),
        description: String(meta.description ?? meta.subtitle ?? '').trim(),
        words,
        transcript: segments.map((s) =>
          s.type === 'speech'
            ? { type: 'turn', speaker: podcast.speakers[s.speaker].name ?? s.speaker, role: podcast.speakers[s.speaker].role ?? '', text: s.text }
            : s,
        ),
        segments,
        status,
        audio: audio && {
          url: `audio/${base.id}.mp3`,
          duration: audio.duration,
          bytes: audio.bytes,
          chapters: audio.chapters ?? [],
        },
      });
    } catch (err) {
      errors.push(`${rel}: ${err.message}`);
    }
  }

  const articleIds = new Set(articles.map((a) => a.id));
  const episodeIds = new Set(episodes.map((e) => e.id));
  for (const e of episodes) {
    // Every episode ships with its companion article (docs/MEDIA.md).
    if (!e.article) errors.push(`episodes/${e.id}.md: needs a companion article ("article:" in the frontmatter)`);
    else if (!articleIds.has(e.article)) errors.push(`episodes/${e.id}.md: article "${e.article}" does not exist`);
  }
  for (const a of articles) if (a.episode && !episodeIds.has(a.episode)) errors.push(`articles/${a.id}.md: episode "${a.episode}" does not exist`);

  const newestFirst = (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title);
  episodes.sort(newestFirst);
  articles.sort(newestFirst);
  return { podcast, episodes, articles, lexicon, errors, warnings, files };
}

// ---------- Podcast feed ----------

const esc = (s) =>
  String(s).replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]);

const hms = (sec) => {
  const s = Math.round(sec);
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, '0')).join(':');
};

/** Podcasting 2.0 chapters file for one episode. */
export function chaptersJson(episode) {
  return JSON.stringify({
    version: '1.2.0',
    chapters: (episode.audio?.chapters ?? []).map((c) => ({ startTime: Math.round(c.start * 10) / 10, title: c.title })),
  });
}

/** RSS 2.0 + iTunes + Podcasting 2.0 feed. `siteUrl` ends with a slash. */
export function podcastFeed({ podcast, episodes }, siteUrl) {
  const items = episodes
    .filter((e) => e.audio)
    .map((e) => {
      const link = `${siteUrl}#/episode/${e.id}`;
      const read = e.article ? `<p><a href="${siteUrl}#/read/${e.article}">Read the companion article</a></p>` : '';
      const notes = e.notes.length ? `<p>Notes in this episode: ${e.notes.map((n) => `<a href="${siteUrl}#/note/${n}">${n}</a>`).join(', ')}</p>` : '';
      const chapters = (e.audio.chapters ?? []).map((c) => `${hms(c.start)} ${c.title}`).join('<br/>');
      return `    <item>
      <title>${esc(e.title)}</title>
      <itunes:subtitle>${esc(e.subtitle)}</itunes:subtitle>
      <description><![CDATA[${e.descriptionHtml}${read}${chapters ? `<p>${chapters}</p>` : ''}${notes}]]></description>
      <link>${esc(link)}</link>
      <guid isPermaLink="false">research-review-episode-${e.id}</guid>
      <pubDate>${new Date(`${e.date}T12:00:00Z`).toUTCString()}</pubDate>
      <enclosure url="${esc(siteUrl + e.audio.url)}" length="${e.audio.bytes}" type="audio/mpeg"/>
      <itunes:duration>${Math.round(e.audio.duration)}</itunes:duration>
      <itunes:explicit>false</itunes:explicit>
      <podcast:chapters url="${esc(`${siteUrl}audio/${e.id}.chapters.json`)}" type="application/json+chapters"/>
    </item>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:podcast="https://podcastindex.org/namespace/1.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(podcast.title)}</title>
    <link>${esc(siteUrl)}</link>
    <atom:link href="${esc(siteUrl + 'podcast.xml')}" rel="self" type="application/rss+xml"/>
    <description>${esc((podcast.description ?? podcast.subtitle ?? '').trim())}</description>
    <language>${esc(podcast.language ?? 'en')}</language>
    <itunes:subtitle>${esc(podcast.subtitle ?? '')}</itunes:subtitle>
    <itunes:author>${esc(podcast.author ?? '')}</itunes:author>
    <itunes:image href="${esc(siteUrl + 'podcast-cover.jpg')}"/>
    <image><url>${esc(siteUrl + 'podcast-cover.jpg')}</url><title>${esc(podcast.title)}</title><link>${esc(siteUrl)}</link></image>
    <itunes:category text="${esc(podcast.category ?? 'Science')}"/>
    <itunes:explicit>${podcast.explicit ? 'true' : 'false'}</itunes:explicit>
    <itunes:block>Yes</itunes:block>
    <podcast:locked>yes</podcast:locked>
${items}
  </channel>
</rss>
`;
}
