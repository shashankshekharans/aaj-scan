<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/aaj-scan-logo-dark.webp" />
    <img src="public/aaj-scan-logo-90.webp" alt="AAJ Scan" width="300" />
  </picture>
  <br /><br />
  <img src="docs/assets/readme-hero.webp" alt="A stack of business cards from an expo with Sumit Kumar's AAJ card on top, the AAJ Scan review screen flagging what it is unsure about and the resulting HubSpot CSV with 10 contacts" width="100%" />

  <h3>Every card from the event, in your CRM by Monday - checked, not guessed.</h3>

  <p>
    <a href="https://github.com/shashankshekharans/aaj-scan/actions/workflows/ci.yml"><img src="https://github.com/shashankshekharans/aaj-scan/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
    <a href="https://github.com/shashankshekharans/aaj-scan/releases"><img src="https://img.shields.io/github/v/release/shashankshekharans/aaj-scan?color=c22028" alt="Latest release" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-2c2c2c" alt="MIT licence" /></a>
  </p>

  <p>
    <a href="https://aaj.contact-scan.workers.dev/"><strong>Open the live app</strong></a>
    · <a href="#watch-the-film">Watch the film</a>
    · <a href="docs/FORKING.md">Use it for your team</a>
    · <a href="#about-aaj-scm">Built by AAJ SCM</a>
  </p>
</div>

---

## The Monday after the expo

The stall is packed away. The banners are rolled up. What's left on the desk is a rubber-banded stack of business cards: two hundred conversations, each one a possible customer.

Somebody has to type them up. Name, title, company, email, phone. One card at a time, a couple of minutes each. By card eighty, a `0` becomes an `O`, an email ends in `.con` and a hot lead quietly bounces. The follow-up goes out days late, if it goes out at all.

AAJ's marketing team lived this Monday after every trade show. So we built the tool we wanted on that desk.

## So we built AAJ Scan

**Snap the card. Check what it read. Send the list to HubSpot.**

1. **Snap** the whole stack on an Android phone, one card at a time or as a fast batch, even on patchy venue Wi-Fi.
2. **Read** each card with AI that understands the layout as well as the letters, then cross-checks every value against the text actually printed on the card.
3. **Check** a clean list. Cards it is sure about are marked *looks good*. Anything uncertain is flagged in plain language, never quietly filled in.
4. **Export** a HubSpot-ready CSV in one tap, with every contact tagged to the event it came from.

## Watch the film

<p align="center">
  <a href="https://github.com/shashankshekharans/aaj-scan/raw/main/docs/assets/aaj-scan-launch.mp4"><img src="docs/assets/aaj-scan-launch-preview.webp" alt="AAJ Scan launch film: a bundle of business cards from an expo, a contact typed by hand with a typo, then the same card read by AAJ Scan on a phone, approved and exported with the rest of the stack to a HubSpot CSV" width="960" /></a>
</p>

<p align="center"><sub>Silent preview. <a href="https://github.com/shashankshekharans/aaj-scan/raw/main/docs/assets/aaj-scan-launch.mp4"><strong>Download the full film with sound</strong></a> (MP4, 37 s, 11 MB).</sub></p>

Thirty-seven seconds, one Monday. The stack lands, a contact gets typed by hand with a typo, then the same card goes through AAJ Scan: read, flagged, approved and exported with the rest of the stack.

## See it work

<p align="center">
  <img src="docs/assets/readme-screens.webp" alt="Three AAJ Scan screens on a phone: the card details screen flagging an email domain to check, a review list of ten approved contacts and the HubSpot export with a Download CSV button" width="100%" />
</p>

These are real screens from the app, taken from one batch of twelve cards. Ten were approved, one was skipped and one card that named no person was left for a closer look instead of being guessed.

<p align="center"><sub>Every company card here is shown with that company's permission. The personal names, emails and mobile numbers on the cards are sample details.</sub></p>

## Built on one principle: never guess

AI that sounds confident is easy. AI that admits doubt is useful. Before choosing a model, we tested every candidate on 20 real, hard business cards: dark backgrounds, vertical layouts, stylised fonts, cards listing three people. The measure was **silent errors**: wrong answers that would slip into the CRM without a flag.

| Engine | Silent errors on 20 real cards | Role |
|---|---:|---|
| Google Gemini | **0** | Primary |
| Cloudflare Workers AI | **0** | Automatic fallback |
| Groq | 7 | Rejected for automatic approval |
| On-device OCR alone | 38 | Used only to cross-check the AI |

The method and full results are in [Evaluation results](docs/EVALUATION_RESULTS.md).

## Why teams trust it

- **A person approves every contact.** AI output never becomes a CRM record on its own.
- **Doubt is visible.** Missing fields, guessed companies, look-alike email domains and truncated titles are flagged where you'll see them.
- **Photos stay on the phone.** Card images are processed in the moment and stay in the browser until you clear the batch. They are never backed up.
- **Approved text is recoverable.** If an export is missed, an administrator can recover the event's approved contacts as a CSV.
- **It keeps working when quotas don't.** When one AI model hits its limit, the next takes over automatically.
- **Free to run at event scale.** Built on free tiers of Cloudflare and Google AI, with no per-card fees.

## How it works

```mermaid
flowchart LR
  A[Camera or gallery] --> B[On-device resize and OCR]
  B --> C[Authenticated Worker]
  C --> D{Gemini model pool}
  D -->|success| E[Validated extraction]
  D -->|quota or availability| F[Workers AI fallback]
  F --> E
  E --> G[Human review and approval]
  G --> H[HubSpot-ready CSV]
  G --> I[(Text-only backup D1)]
  C --> J[(Privacy-safe usage D1)]
```

The phone prepares each image and reads it locally first. A Cloudflare Worker authenticates the team, sends the prepared image to the AI provider and validates the answer against the local reading. Nothing reaches the CRM until a person approves it. The full trust boundary is described in [Security](docs/SECURITY.md).

## Use it for your own team

The code is MIT-licensed and built to be forked. Every deployment gets its own Worker, databases and secrets, so your contacts never touch ours. Start with [Using it for your organisation](docs/FORKING.md), then follow [Deployment](docs/DEPLOYMENT.md).

Need cards to practise on? Twelve fictional business cards in [`demo/synthetic-cards`](demo/synthetic-cards) let you try the whole flow, record your own demos or run workshops without exposing anyone's details.

### Run locally

Requires Node.js 24 or later.

```bash
git clone https://github.com/shashankshekharans/aaj-scan.git
cd aaj-scan
npm install
npm test
npm run dev
```

## Project map

| Path | Responsibility |
|---|---|
| `src/` | React PWA: capture, review, local storage, sharing and recovery |
| `worker/` | Authentication, Gemini routing, Workers AI fallback, usage and backup APIs |
| `core/` | Provider-neutral schema, extraction rules, OCR grounding and scoring |
| `migrations/` | D1 schemas for usage metadata and approved-contact backup |
| `eval/` | Provider evaluation harness (real cards and ground truth stay private) |
| `brand/` | Source logos; `npm run brand:assets` regenerates optimised app assets |
| `demo/` | Fictional business cards for testing and workshops |
| `docs/assets/` | README images and the launch film |

## Documentation

- [Using it for your organisation](docs/FORKING.md): what to replace and the isolation rule
- [Deployment](docs/DEPLOYMENT.md): create your own Worker, D1 databases and secrets
- [Operations](docs/OPERATIONS.md): rotate credentials, recover CSVs, manage retention
- [Security](docs/SECURITY.md): data flow, trust boundary and vulnerability reporting
- [Evaluation results](docs/EVALUATION_RESULTS.md): how the AI providers were chosen
- [Product requirements](docs/PRD.md): the original problem, scope and acceptance criteria
- [Changelog](CHANGELOG.md)

## About AAJ SCM

AAJ Scan is built and run by **[AAJ Supply Chain Management](https://www.aajscm.com/)**, a full-stack supply chain partner for brands growing across India. Our marketing team meets prospects at trade shows and expos across the country. This tool is how those conversations reach our CRM while they're still warm.

We're sharing it because every team that comes home with a stack of business cards deserves better than retyping them.

<details>
<summary><strong>Does this public repository expose API keys or passcodes?</strong></summary>

No. Production secrets are encrypted Cloudflare Worker secrets and have never been committed. `.env` and `.dev.vars` are git-ignored. Because the source is public, deployments should still use strong, unique credentials and rotate them regularly.
</details>

<details>
<summary><strong>Whose business cards are in the images and the film?</strong></summary>

Real company cards, shown with each company's permission. The personal names, emails and mobile numbers printed on them were replaced with sample details before any image was made. Company names, addresses and company phone lines are the companies' own. The cards in `demo/synthetic-cards` are fully fictional. The evaluation cards, ground truth and results stay private and git-ignored.
</details>

<details>
<summary><strong>Can another organisation use this?</strong></summary>

Yes. Create your own Cloudflare resources and secrets, replace the branding and deploy. Forks must never send data to AAJ's production Worker.
</details>

## Licence

Code released under the [MIT Licence](LICENSE). The AAJ name and logo identify AAJ's reference deployment; please replace them with branding you are authorised to use. The company cards in the README images and the launch film belong to their companies and are not covered by the code licence.

---

<div align="center">

### Made by Shashank

<a href="https://github.com/shashankshekharans"><img alt="GitHub: shashankshekharans" src="https://img.shields.io/badge/GitHub-shashankshekharans-24292f?logo=github&logoColor=white"></a>
<a href="https://www.instagram.com/shashankshekharans/"><img alt="Instagram: shashankshekharans" src="https://img.shields.io/badge/Instagram-shashankshekharans-c13584?logo=instagram&logoColor=white"></a>
<a href="https://x.com/SHASHANK_ANS"><img alt="X: SHASHANK_ANS" src="https://img.shields.io/badge/X-SHASHANK__ANS-000000?logo=x&logoColor=white"></a>

<sub>Built for AAJ Supply Chain Management. Free tools only: GitHub, Cloudflare Workers, Google AI Studio and Cloudflare Workers AI free tiers.</sub>

</div>
