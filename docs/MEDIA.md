# Podcast episodes and articles

The study notes are also turned into **episodes** (audio, a two-voice conversation) and **articles**
(long-form essays, Substack-style). They are for free time: listening on a walk, reading on the phone.
Every episode has a companion article (the host's Substack-style post) on the same topic, with the same id.

- Show settings and speakers: `content/podcast.yaml`
- Episode scripts: `content/episodes/<id>.md`
- Articles: `content/articles/<id>.md`
- Audio: `public/audio/<id>.mp3` plus `public/audio/<id>.json` (duration, chapters, script hash),
  made by `npm run audio` (local Kokoro TTS, see `tools/tts/`)
- The build publishes a podcast feed at `<site>/podcast.xml` and shows everything under the **Listen** tab.

## The division of labour: concepts on air, formulas on the page

**Episodes are narrative and conceptual. Articles carry the mathematics.** Nobody remembers a formula they
heard once on a walk. What sticks from audio is a story, a picture, a surprising fact, a "why". So:

- **Episodes** explain *ideas*: what the object is, why anyone cared, the picture to hold in your head, the
  surprising consequence, how it connects to things the listener knows, and what is still open. They contain
  **no formulas, no equations read aloud, and no symbols** ("P of x y", "e to the minus lambda t", "one over the
  square root of N" are all out). A quantity can be named in words ("the spectral gap", "the mixing time") and
  described by its behaviour ("it shrinks like the square of the size"), but never written out.
- **Articles** do the technical work: definitions, formulas, derivations, tables, worked numbers, precise
  hypotheses. When the episode gestures at something technical, Nora or Daniel says it's in the article
  ("the actual formula is in the write-up"), at most two or three times per episode.

## Tone

Narrative and curious, in the spirit of long-form science podcasts such as *Theories of Everything*: big
questions, followed patiently, with room for tangents into foundations and connections across fields. It must
not imitate any real host: no real names, no catchphrases, no show branding. The characters are original.

- **Tell it as a story.** Each episode has an arc: a puzzle or question at the start, a journey through how
  people came to understand it (history, wrong turns, the key insight), and a payoff. Use concrete scenes and
  thought experiments: a gambler at a table, a deck of cards, a tumour on a scan, a firm deciding how much to
  invest.
  - Historical anecdotes and attributions are welcome when the notes support them.
  - When a story is a widely repeated quip of uncertain origin, say so rather than attributing it.
- **Concepts over computation.** Prefer analogies, pictures and "here's why it has to be true" reasoning.
  Numbers are fine when they are memorable and few ("seven shuffles", "about a third of the time", "half the
  usual dose").
- **The host pushes** on meaning and foundations: "what is the object here, really?", "is that a theorem or a
  slogan?", "why should I believe that?", "what would it look like if it were false?".
- **Every big claim is earned** by an example or an intuition, not by a formula.

**The characters** (voices in `content/podcast.yaml`):
- **DANIEL**, host: a widely read generalist with a mathematician's instincts. He asks the question the
  listener is thinking, then the one behind it. He summarizes, plays devil's advocate, and connects to what the
  owner already knows (PDE, mean field games, optimal transport) in conceptual terms. He talks less than Nora.
- **NORA**, expert: a mathematician who has worked across probability, PDE, economics and biology, and a natural
  storyteller. She explains with pictures and examples first. She states hypotheses in words when they matter
  ("this only works if the cells actually compete") and admits what isn't known.

**The listener** is the owner: a research mathematician in PDE and MFG, listening in their free time. Don't explain
what a PDE is. Do explain the other field's ideas and why its people care. Aim for "I now see the idea and would
know where to look", not "I could reproduce the proof".

## Episode structure (about 22–30 minutes, 3,300–4,500 words)

1. **Cold open** (30–60 s): a story, puzzle or surprising claim from the middle of the episode.
2. **Intro**: Daniel introduces the show briefly ("This is Mean Field…"), then the topic and why it matters, in
   one or two lines. No sponsor reads, no "like and subscribe".
3. **Four to six sections**, each a `## Heading`. The headings become chapter markers in podcast apps. Each
   section should move the story forward, not list facts.
4. **Wrap-up**: the one idea to keep, an open question, and a pointer to the companion article for the math.

## Writing for the ear

- **No formulas or symbols at all** (see above). The build also rejects `$`, `\`, `^`, `_`, `{`, `}` in spoken
  lines, but the rule is stricter than what it can check: no spoken-out equations either.
- Short sentences. Name a concept before using it, and repeat its one-line meaning once later.
- Spell out abbreviations the first time ("mean field games, M F G"). Write numbers as you'd say them.
- Use natural speech (interruptions, "right", "wait, say that again") but sparingly. Never write stage
  directions for emotions ("laughs") that a TTS voice would read aloud.
- Pronunciation fixes for names go in `tools/tts/lexicon.yaml`, not in the script.

## The companion article (required for every episode, about 2,000–3,000 words)

Every episode ships with an article, written the way a podcaster writes the Substack post that goes out with
an episode. The build rejects an episode without one.

- **Voice.** Daniel writes it, in the first person, as the show's host ("This week Nora and I…", "I came into this
  episode thinking…"). It's conversational but substantive, an essay with a point of view, not a transcript or a
  summary.
- **Opening.** A hook: the question that made the episode worth doing, or the moment in it that surprised the host.
- **What the page can do that audio can't.** This is the core of the post:
  - the derivation, formula or table that was too dense for the ear (KaTeX math);
  - a worked example with numbers;
  - the precise statement behind a phrase said loosely on air;
  - a caveat or simplification flagged honestly ("On the show Nora said X; the precise statement needs Y").
- **The argument.** One thread the host thinks is the real takeaway, developed further than the episode could.
- **"In this episode".** A short list of the chapters, with a line on each.
- **Further reading.** The source notes as `[title](#/note/<id>)`, plus key papers only if the notes cite them.
- Markdown with KaTeX math and `##` section headings, held to the same accuracy bar as the notes.

## Accuracy

The same bar as the notes (`docs/FORMAT.md`). Make only claims that the source notes support, or standard textbook
facts. Attributions and dates appear only if the notes give them without an "(unverified)" flag. When the notes
correct a common misconception, say so: that's good material.

## File formats

**Episode** `content/episodes/<id>.md`:

```markdown
---
title: The discrete heat equation                 # required
subtitle: Markov chains as PDE you can compute by hand   # one line, shown in apps
date: 2026-11-28                                   # publication date
notes: [markov-chain-basics, hitting-times-and-harmonic-functions]   # source notes (must exist)
article: discrete-heat-equation                    # optional companion article id
description: |                                     # optional show notes (Markdown); defaults to subtitle
  What the episode covers.
---

## Cold open
NORA: Here's something that should bother you…
DANIEL: Go on.

## Why chains
DANIEL: Let's start with …
A line with no speaker prefix continues the previous speaker's turn.
[pause 1.5]
```

- Speaker lines start with a speaker key from `content/podcast.yaml` (`DANIEL:`, `NORA:`).
- `## Heading` lines are chapter markers; they are not spoken.
- `[pause]` or `[pause <seconds>]` inserts silence.

**Article** `content/articles/<id>.md`:

```markdown
---
title: The discrete heat equation
subtitle: One line
date: 2026-11-28
notes: [markov-chain-basics]
episode: discrete-heat-equation        # optional companion episode id
---

Markdown body with `##` sections and math.
```

## Making audio

```bash
npm run audio                 # render every episode whose audio is missing or older than its script
npm run audio -- <id> [<id>]  # render specific episodes
```

Rendering takes about real time on this PC's CPU (roughly 25 minutes for a 30-minute episode). The script
hash in `public/audio/<id>.json` tells the build when audio is stale. Audio is committed to the repo (about
8–12 MB per episode); it is not precached by the app, so it streams.
