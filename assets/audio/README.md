# Audio assets and attribution

The project includes original listening lesson transcripts in `js/listening.js`. For lessons without a bundled recording, the interface uses the browser's English Speech Synthesis voice; this requires a compatible browser and is generated at playback time.

One real external sample recording is linked in the first Listening lesson:

- **Title:** “The North Wind and the Sun” (English, US recording)
- **Direct audio:** https://upload.wikimedia.org/wikipedia/commons/4/4b/Northwind_and_sun_english_us.mp3
- **Source / license details:** https://commons.wikimedia.org/wiki/File:Northwind_and_sun_english_us.mp3
- **Credit:** Audio hosted by Wikimedia Commons. Check the source file page for the contributor and exact license/attribution conditions before redistribution.

The linked Commons recording is streamed from its source and is not copied into this repository. An internet connection is required to play it. The sample recording is for pronunciation listening, while the lesson comprehension questions are based on the separately provided original lesson transcript; do not treat the sample as matching that lesson transcript. For production, replace the `audioUrl` and credit in `js/listening.js` with recordings whose license and transcript are confirmed, then add the permitted audio file under this directory and update the lesson to use a relative path such as `assets/audio/example.mp3`.
