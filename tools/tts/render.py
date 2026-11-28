"""Render one podcast episode to MP3 with Kokoro TTS.

Usage: python render.py <plan.json> <out.mp3> <out.json> <models-dir>

The plan comes from scripts/make-audio.mjs (see scripts/media.js, renderPlan): a list of
chapter / speech / pause segments with the voice for each speech segment. Writes the MP3 and a
sidecar JSON with the plan hash, duration and chapter start times (used by the app and the feed).
"""

import json
import sys
import time
from datetime import datetime, timezone

import lameenc
import numpy as np
from kokoro_onnx import Kokoro

SR = 24000
GAP_TURN = 0.38  # silence between different speakers
GAP_SAME = 0.22  # silence between consecutive segments of the same speaker
LEAD_IN = 0.4
TAIL = 1.0
BITRATE = 48  # kbps, mono speech


def silence(seconds):
    return np.zeros(int(round(seconds * SR)), dtype=np.float32)


def trim(samples, threshold=0.004, pad=0.05):
    """Drop the model's leading/trailing near-silence so gaps are controlled by us."""
    idx = np.flatnonzero(np.abs(samples) > threshold)
    if idx.size == 0:
        return samples
    start = max(0, idx[0] - int(pad * SR))
    end = min(len(samples), idx[-1] + int(pad * SR))
    return samples[start:end]


def main():
    plan_path, out_mp3, out_json, models = sys.argv[1:5]
    with open(plan_path, encoding="utf-8") as f:
        plan = json.load(f)
    kokoro = Kokoro(f"{models}/kokoro-v1.0.onnx", f"{models}/voices-v1.0.bin")

    chunks = [silence(LEAD_IN)]
    t = LEAD_IN
    chapters = []
    prev = None
    speech = [s for s in plan["segments"] if s["type"] == "speech"]
    done = 0
    started = time.time()

    for seg in plan["segments"]:
        if seg["type"] == "chapter":
            chapters.append({"title": seg["title"], "start": round(t, 2)})
            continue
        if seg["type"] == "pause":
            chunks.append(silence(seg["seconds"]))
            t += seg["seconds"]
            prev = None
            continue
        if prev is not None:
            gap = GAP_SAME if seg["speaker"] == prev else GAP_TURN
            chunks.append(silence(gap))
            t += gap
        samples, sr = kokoro.create(seg["text"], voice=seg["voice"], speed=float(seg.get("speed", 1.0)), lang="en-us")
        if sr != SR:
            raise SystemExit(f"unexpected sample rate {sr}")
        samples = trim(np.asarray(samples, dtype=np.float32))
        chunks.append(samples)
        t += len(samples) / SR
        prev = seg["speaker"]
        done += 1
        if done % 10 == 0 or done == len(speech):
            elapsed = time.time() - started
            print(f"  {plan['id']}: {done}/{len(speech)} turns, {t / 60:.1f} min of audio in {elapsed / 60:.1f} min", flush=True)

    chunks.append(silence(TAIL))
    audio = np.concatenate(chunks)

    # Level: put the 99.9th percentile of |x| at about -2 dBFS, never clipping.
    ref = float(np.percentile(np.abs(audio), 99.9)) or 1.0
    audio = np.clip(audio * (0.79 / ref), -0.99, 0.99)
    pcm = (audio * 32767).astype("<i2").tobytes()

    enc = lameenc.Encoder()
    enc.set_bit_rate(BITRATE)
    enc.set_in_sample_rate(SR)
    enc.set_channels(1)
    enc.set_quality(2)
    mp3 = enc.encode(pcm) + enc.flush()
    with open(out_mp3, "wb") as f:
        f.write(mp3)

    meta = {
        "id": plan["id"],
        "hash": plan["hash"],
        "duration": round(len(audio) / SR, 2),
        "chapters": chapters,
        "engine": "kokoro-v1.0",
        "voices": sorted({s["voice"] for s in speech}),
        "generated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
    }
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=1)
    print(f"  wrote {out_mp3}: {meta['duration'] / 60:.1f} min, {len(mp3) / 1e6:.1f} MB", flush=True)


if __name__ == "__main__":
    main()
