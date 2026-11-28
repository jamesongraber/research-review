// Exposes the parsed content as `import content from 'virtual:content'`
// and reloads the dev server page whenever a note changes.
import { resolve } from 'node:path';
import { loadContent } from './content.js';
import { chaptersJson, podcastFeed } from './media.js';

const ID = 'virtual:content';
const RESOLVED = '\0' + ID;

export default function contentPlugin({ dir = 'content' } = {}) {
  let contentDir;
  let base = '/';
  let media = null;
  return {
    name: 'research-review-content',
    configResolved(config) {
      contentDir = resolve(config.root, dir);
      base = config.base;
    },
    resolveId(id) {
      if (id === ID) return RESOLVED;
    },
    load(id) {
      if (id !== RESOLVED) return;
      const content = loadContent(contentDir);
      const { notes, items, subjects, tours, errors, warnings, files } = content;
      media = content.media;
      for (const f of files) this.addWatchFile(f);
      for (const w of warnings) this.warn(w);
      if (errors.length) this.error(`Content errors:\n  ${errors.join('\n  ')}`);
      // The client gets everything except the TTS segments (the transcript carries the same text).
      const episodes = media.episodes.map(({ segments, ...e }) => e);
      const podcast = media.podcast && { title: media.podcast.title, subtitle: media.podcast.subtitle ?? '' };
      return `export default ${JSON.stringify({ notes, items, subjects, tours, episodes, articles: media.articles, podcast })};`;
    },
    generateBundle() {
      // Podcast feed for podcast apps, plus Podcasting 2.0 chapter files (docs/MEDIA.md).
      if (!media?.podcast) return;
      const siteUrl = (process.env.SITE_URL ?? `http://localhost:4173${base}`).replace(/\/?$/, '/');
      this.emitFile({ type: 'asset', fileName: 'podcast.xml', source: podcastFeed(media, siteUrl) });
      for (const e of media.episodes) {
        if (e.audio) this.emitFile({ type: 'asset', fileName: `audio/${e.id}.chapters.json`, source: chaptersJson(e) });
      }
    },
    configureServer(server) {
      server.watcher.add(contentDir);
      const onChange = (file) => {
        if (!resolve(file).startsWith(contentDir)) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', onChange);
      server.watcher.on('change', onChange);
      server.watcher.on('unlink', onChange);
    },
  };
}
