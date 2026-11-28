---
name: make-episode
description: Produce the next Mean Field podcast episode and its companion Substack-style article from the study notes (notes first if the topic has none, then script, article, validation, TTS audio, commit). Use when I say "make an episode", "next episode", "turn <topic> into a podcast", or invoke /make-episode [topic or plan id].
---

# Make a podcast episode and its companion article

Input: a topic, note ids, or an id from `docs/episode-plan.md`. If nothing is given, take the first entry in
the plan whose status is `planned` or `needs notes`. If notes were added since the last episode and they fit
an unproduced entry, fold them into that entry.

1. **Read `docs/MEDIA.md` in full**: tone, characters, structure, writing for the ear, the companion-article
   rules, accuracy, and file formats. Also read `content/podcast.yaml`. To match the established voice, read one
   existing episode and its article in `content/episodes/` and `content/articles/`.
2. **Write the notes first if needed.** If the plan entry is `needs notes` (typically a topic from the Research
   Hub), write the study notes it lists using the `/study-note` rules (`.claude/skills/study-note/SKILL.md` and
   `docs/FORMAT.md`).
   - Background lives in the Research Hub card it names, at
     `C:\Users\Jameson_Graber\OneDrive - Baylor University\Documents\My Papers\_Research Hub\threads\<card>.md`.
     Read the card for what the owner is working on, and never edit it.
   - Verify definitions, theorems and citations against reliable sources, using web search and fetch.
     Mark anything unverified, and keep it out of cards.
   - Run `npm run check`, then commit the notes on their own (`Add notes: <topic>`).
3. **Read every source note in full** (`content/**/<id>.md`), plus the tour chapter intro if the topic is a
   chapter. The episode may only claim what the notes support, or standard textbook facts.
4. **Write the script** at `content/episodes/<id>.md`.
   - It must be **narrative and conceptual, with no formulas** (`docs/MEDIA.md`, "concepts on air, formulas on the
     page"): a story arc, pictures, history and intuition. No equations read aloud, and no symbols.
   - About 3,300–4,500 words: cold open, intro, four to six `##` sections, wrap-up.
   - `npm run check` warns when a script reads math aloud. Rewrite until that warning is gone.
   - Spoken lines must contain no `$ \ ^ _ { }`.
   - Keep Nora's turns mostly under about 150 words.
   - Daniel's questions must do real work: skeptical, foundational, connecting to PDE and MFG.
5. **Write the companion article** at `content/articles/<id>.md`, about 2,000–3,000 words. It carries all the
   mathematics the episode leaves out: definitions, formulas, derivations, worked numbers. It is Daniel's
   Substack-style post for the episode: first person, a hook, what the page can do that audio can't (a
   derivation, a worked example, the precise statement behind a loose phrase), one developed argument, an
   "In this episode" chapter list, and further reading linked to the notes. Cross-link with `article:` and
   `episode:`.
6. **Validate** with `npm run check` and fix every error. The "no audio yet" warning is expected.
7. **Render the audio** with `npm run audio -- <id>`. It takes about real time (20–25 minutes), so run it in the
   background and wait for it to finish. If a name is mispronounced, add a respelling to `tools/tts/lexicon.yaml`
   and re-render.
8. **Update `docs/episode-plan.md`**: set the entry to `published <date>`.
9. **Commit** the script, article, `public/audio/<id>.mp3` and `.json`, and the plan, with a message like
   `Add episode: <title>`. Push only if I ask, or if the run is the scheduled weekly one (its prompt says so).
   Pushing publishes to the app and the podcast feed.

Report the title, running time, sections, and any claims you were unsure about.
