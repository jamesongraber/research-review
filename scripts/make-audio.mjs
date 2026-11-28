// Render podcast audio with the local Kokoro TTS (tools/tts/). See docs/MEDIA.md.
//   npm run audio                  # every episode whose audio is missing or older than its script
//   npm run audio -- <id> [<id>…]  # just these episodes (re-rendered even if up to date)
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadContent } from './content.js';
import { audioDir, renderPlan } from './media.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = join(root, 'content');
const tts = join(root, 'tools', 'tts');
const python = join(tts, '.venv', process.platform === 'win32' ? 'Scripts/python.exe' : 'bin/python');
const models = join(tts, 'models');

if (!existsSync(python) || !existsSync(join(models, 'kokoro-v1.0.onnx'))) {
  console.error('Kokoro TTS is not set up. See tools/tts/README.md.');
  process.exit(1);
}

const { media, errors } = loadContent(contentDir);
const requested = process.argv.slice(2);
if (errors.length) {
  for (const e of errors) console.error(`${requested.length ? 'warning' : 'error'}: ${e}`);
  // Rendering named episodes can go ahead while unrelated content is broken; a full run can't.
  if (!requested.length) process.exit(1);
}

const byId = new Map(media.episodes.map((e) => [e.id, e]));
for (const id of requested) if (!byId.has(id)) (console.error(`No episode "${id}"`), process.exit(1));
const todo = requested.length ? requested.map((id) => byId.get(id)) : media.episodes.filter((e) => e.status !== 'ready');
if (todo.length === 0) {
  console.log('All episode audio is up to date.');
  process.exit(0);
}

const out = audioDir(contentDir);
mkdirSync(out, { recursive: true });
for (const ep of todo) {
  const plan = renderPlan(ep, media.podcast, media.lexicon);
  const planFile = join(tmpdir(), `research-review-plan-${ep.id}.json`);
  writeFileSync(planFile, JSON.stringify(plan));
  console.log(`Rendering ${ep.id} (${ep.words} words, about ${Math.round(ep.words / 150)} min)…`);
  const r = spawnSync(python, [join(tts, 'render.py'), planFile, join(out, `${ep.id}.mp3`), join(out, `${ep.id}.json`), models], {
    stdio: 'inherit',
  });
  if (r.status !== 0) {
    console.error(`Rendering ${ep.id} failed.`);
    process.exit(1);
  }
}
