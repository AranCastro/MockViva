# Viva Ready

Practise a project viva or a job interview with questions taken from your own
report or resume. Answer in Tamil, Tanglish or English, and get your own page
back with remarks in the margin.

This is the **stage 0 demo**. It runs on one sample report and one sample resume.
Students can speak or type. The browser turns speech into text, so speaking needs
Chrome or Safari, an https address (or localhost) and permission for the microphone.
Some browsers send the sound to their own online service for this; the app never
receives it. There is no AI, sign-in, payment or server storage yet. Answers stay on the device.

## Run it

Needs Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | Work |
|---|---|
| `npm test` | Checks marking, session rules and sample content |
| `npm run typecheck` | Checks types |
| `npm run build` | Makes the production build |

## Where to change things

| To change | Edit |
|---|---|
| Sample report and its questions | `content/viva.ts` |
| Sample resume, job post and questions | `content/interview.ts` |
| Tanglish and spoken spellings, and "I did not ..." answers | `lib/heard.ts` |
| Any word on screen, English or Tamil | `lib/words.ts` |
| Marks and what counts as a good answer | `lib/marking.ts` |
| Hints and follow-ups | `lib/session.ts` |
| Browser speech, to be replaced by Sarvam | `lib/speech.ts` |
| Colours and layout | `app/globals.css` |

Tests and the production build run on GitHub for every pull request and every change to
`main` (`.github/workflows/test.yml`). Security headers are in `next.config.ts`. Link previews
use the site address that Netlify gives the build as `URL`; on another host, set `URL` yourself.

The study, person and job post in the samples are invented. The three works cited
in the sample report are real. See `docs/viva-ready_ui-build-plan_v1.md` for scope and decisions.
