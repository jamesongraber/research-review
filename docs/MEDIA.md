# Podcast episodes and articles

The study notes are also turned into **episodes** (audio, a two-voice conversation) and **articles**
(long-form essays, Substack-style). They are for free time: listening on a walk, reading on the phone.
Each episode usually has a companion article on the same topic, with the same id.

- Show settings and speakers: `content/podcast.yaml`
- Episode scripts: `content/episodes/<id>.md`
- Articles: `content/articles/<id>.md`
- Audio: `public/audio/<id>.mp3` plus `public/audio/<id>.json` (duration, chapters, script hash),
  made by `npm run audio` (local Kokoro TTS, see `tools/tts/`)
- The build publishes a podcast feed at `<site>/podcast.xml` and shows everything under the **Listen** tab.

## Tone

Long-form, curious and rigorous, in the spirit of deep-dive science podcasts such as *Theories of Everything*:
- the host pushes on foundations and assumptions ("what is the object here, really?", "is that a theorem or a
  slogan?", "where does this break?");
- the conversation follows tangents when they illuminate, makes connections across fields, and isn't afraid
  of technical depth;
- every big claim is earned by an example.

It must not imitate any real host: no real names, no catchphrases, no show branding. The characters are
original.

**The characters** (voices in `content/podcast.yaml`):
- **DANIEL**, host: a widely read generalist with a mathematician's instincts. He asks the question the
  listener is thinking, then the one behind it. He summarizes, plays devil's advocate, and connects to what the
  owner already knows: PDE, HJB/Fokker–Planck, mean field games, optimal transport. He talks less than Nora.
- **NORA**, expert: a mathematician who has worked across probability, PDE, economics and biology. She
  explains with intuition first, then precision. She gives hypotheses when they matter and admits what isn't known.

**The listener** is the owner: a research mathematician in PDE and MFG. Don't explain what a PDE, a semigroup or
a viscosity solution is. Do explain the other field's vocabulary and why its people care.

## Episode structure (about 25–35 minutes, 3,800–5,200 words)

1. **Cold open** (30–60 s): a surprising claim, puzzle or story from the middle of the episode.
2. **Intro**: Daniel introduces the show briefly the first time ("This is Mean Field…"), then the topic and
   why it matters, in one or two lines. No sponsor reads, no "like and subscribe".
3. **Four to six sections**, each a `## Heading`. The headings become chapter markers in podcast apps.
4. **Wrap-up**: what to remember (three things at most), an open question, and which notes in the app go deeper.

## Writing for the ear

- **No symbols.** Write math the way you would say it at a blackboard: "P minus the identity", "the sum over y of
  P of x y times h of y", "e to the minus lambda t", "the expected hitting time, which we'll call k of x".
- Prefer words over formulas. Give at most one short formula per minute, and describe structure instead
  ("it's a weighted average of the neighbours").
- The build rejects `$`, `\`, `^`, `_`, `{`, `}` in spoken lines.
- Short sentences. Name things before using them, and repeat key definitions once.
- Spell out abbreviations the first time ("mean field games, M F G"). Write numbers as you'd say them
  ("one over N", "seven shuffles").
- Use natural speech (interruptions, "right", "wait, say that again") but sparingly. Never write stage
  directions for emotions ("laughs") that a TTS voice would read aloud.
- Pronunciation fixes for names go in `tools/tts/lexicon.yaml`, not in the script.

## Articles (about 2,000–3,500 words)

- An essay with a point of view, not a textbook chapter. Open with a hook, build one argument, and land it.
- Markdown with KaTeX math, used where it helps; `##` section headings. Same accuracy bar as the notes.
- End with "Go deeper", linking the source notes: `[title](#/note/<id>)`.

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
