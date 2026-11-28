# Local text-to-speech for the podcast

Episodes (`content/episodes/*.md`) are rendered to MP3 with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M)
(Apache-2.0) through the [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx) runtime, on the CPU.
Nothing is sent anywhere. The virtualenv and the model files are not committed (see `.gitignore`).

## One-time setup (Windows, from the repo root)

```bash
python -m venv tools/tts/.venv
tools/tts/.venv/Scripts/python.exe -m pip install kokoro-onnx soundfile lameenc
mkdir -p tools/tts/models
curl -L -o tools/tts/models/kokoro-v1.0.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
curl -L -o tools/tts/models/voices-v1.0.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
```

The model is about 310 MB and the voices file about 27 MB.

## Use

```bash
npm run audio              # render episodes whose audio is missing or stale
npm run audio -- <id>      # re-render one episode
```

Rendering runs at roughly real time on the CPU. Output goes to `public/audio/<id>.mp3` (48 kbps mono) and
`public/audio/<id>.json` (duration, chapter times, and the hash of the plan it was made from).

## Voices and pronunciation

- Speakers and their voices are set in `content/podcast.yaml`. Good English voices include `af_heart`, `af_bella`,
  `af_nicole`, `am_michael`, `am_fenrir`, `am_puck`, `bf_emma`, `bm_george` and `bm_fable`. Changing a voice
  makes every episode stale.
- `lexicon.yaml` maps words to respellings that the TTS pronounces better. It applies to audio only, never to
  the transcript. Changing it also makes affected episodes stale.
