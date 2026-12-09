**English** · [Русский](README.ru.md)

# Electrodoctor Genetor

Open research software for **transparent differential diagnosis support**:
structured labs, complaints and exam findings in → a short ranked list of likely
diagnoses with **percentages** and an **explicit breakdown** of which sign pushed
the score up or down.

Live site: [32rumba.ru](https://32rumba.ru/) ·
[GitHub Pages](https://andre4561.github.io/electrodoctor/) ·
[Help (EN)](https://andre4561.github.io/electrodoctor/help.en.html) ·
[Помощь (RU)](https://andre4561.github.io/electrodoctor/help.ru.html)

---

## The problem

Clinical differential diagnosis is overloaded with markers, synonyms and
overlapping syndromes. Black-box “AI diagnosis” tools hide the path from data to
conclusion. Clinicians, researchers and educators need something they can
**inspect, argue with and recalibrate** — not a sealed oracle.

## What we build

A browser **cabinet** plus a large open **knowledge site**:

1. **Intake** — general data, vitals/exam sliders, labs (manual, catalog search,
   or AI-assisted import from photos/PDFs), studies, psych block.
2. **Scoring** — each diagnosis has explicit signs (labs / exam / other) with
   direction and weight; deviation from a reference contributes a transparent
   term to a logit-style probability.
3. **Explainability** — two independent scores where relevant (exam vs labs),
   “for / against / still missing” breakdown, links into editable sign JSON and
   articles.
4. **Articles** — diagnoses, lab tests, exams, protocols and related topics in
   Markdown (bilingual infrastructure `ru` / `en`).
5. **AI around the edges** — form helper, lab OCR/import, talk-to-doctor chats.
   AI does **not** sit inside the probability kernel.

Stack today: static site + TypeScript cabinet, local/offline-friendly storage
(browser and optional folder), open JSON catalogs (`labs`, `norms`, `signs`,
`diagnoses`). Code **AGPL-3.0**, data/docs **CC BY-SA 4.0**.

## Status

- Working MVP: cabinet, formula settings, catalogs, article tree, local preview
  and static deploy pipeline.
- Research prototype: coefficients are **provisional**, not clinically
  calibrated. **Not a medical device.** Not for self-diagnosis or treatment
  decisions. See [DISCLAIMER.md](DISCLAIMER.md).
- Solo-maintained open project with a public site and product URL.

## Cloud and AI credits needed

Credits (Cloudflare, Google Cloud, AWS Activate Founders, Azure, Neon, MongoDB,
PostHog, Sentry, etc.) would go to:

- reliable hosting and edge delivery of the static site and assets;
- AI APIs for lab recognition and doctor-agent chats (outside the core formula);
- calibrating coefficients and diagnosis signs against data;
- aligning articles with WHO guidance and other major authoritative medical
  organizations;
- observability and databases if we grow beyond pure static + browser storage.

We are not asking anyone to treat the calculator as a regulated clinical product
before calibration and legal review.

## Repo map (short)

| Path | Role |
|------|------|
| `docs/` | Site + cabinet build output (GitHub Pages / host) |
| `src/app/` | Cabinet TypeScript |
| `docs/data/` | Labs, norms, signs, diagnoses JSON |
| `docs/articles/` | Markdown articles by language |
| `tools/` | Preview server, site build, data pipelines |
| `AGENTS.md` | Full project map for humans and coding agents |

Local run: `python tools/preview.py` → http://localhost:8000/  
(see [Читать.md](Читать.md)).

## Contact

Repository: [github.com/andre4561/electrodoctor](https://github.com/andre4561/electrodoctor)  
Telegram channel: [t.me/gentorpeptides](https://t.me/gentorpeptides)
