---
name: make-episode
description: Produce the next Mean Field podcast episode and its companion article from the study notes (script, essay, validation, TTS audio, commit). Use when I say "make an episode", "next episode", "turn <topic> into a podcast", or invoke /make-episode [topic or plan id].
---

# Make a podcast episode and article

Input: a topic, note ids, or an id from `docs/episode-plan.md`. If nothing is given, take the first entry in
the plan with status `planned`. If new notes were added since the last episode, prefer a topic that
covers them.

1. **Read `docs/MEDIA.md` in full**: tone, characters, structure, writing for the ear, accuracy, and file formats.
   Also read `content/podcast.yaml`. To match the established voice, read one existing episode in
   `content/episodes/`, a recent one if possible.
2. **Read every source note in full** (`content/**/<id>.md`), plus the tour chapter intro if the topic is a
   chapter. The episode may only claim what the notes support, or standard textbook facts.
3. **Write the script** at `content/episodes/<id>.md`, about 4,500 words, with a cold open, an intro,
   four to six `##` sections and a wrap-up. Spoken lines must contain no `$ \ ^ _ { }`. Keep Nora's turns
   mostly under about 150 words. Make sure Daniel's questions do real work: skeptical, foundational,
   connecting to PDE and MFG.
4. **Write the article** at `content/articles/<id>.md`, about 2,500–3,000 words. It's an essay with its own
   angle, not a transcript, and ends with "Go deeper" links to the notes. Cross-link with `article:` and `episode:`.
5. **Validate** with `npm run check`. Fix every error. The "no audio yet" warning is expected at this point.
6. **Render audio** with `npm run audio -- <id>`. It takes about real time, so run it in the background and
   check that it finishes. If a name is mispronounced, add a respelling to `tools/tts/lexicon.yaml` and
   re-render.
7. **Update `docs/episode-plan.md`**: set the entry's status to `published` and record the id and date.
8. **Commit** the script, article, `public/audio/<id>.mp3` and `.json`, and the plan, with a message like
   `Add episode: <title>`. Push only if I ask; pushing publishes it to the app and the podcast feed.

Report the title, running time, sections, and any claims you were unsure about.
