# AI Automation Guidelines

Instructions for any AI (Grok, Muse, or another agent) updating this opportunity board. Follow them strictly so the board stays accurate and the layout and functionality do not break.

Last updated: 31 December 2026 (Africa/Lagos).

---

## Workflow: who does what

- **Grok** does broad, basic search: scanning widely for candidate opportunities and recording finds.
- **Muse** is Joshua's agent. Muse does the specific, verified search: checking eligibility, funding, timing, and deadlines against official pages and Joshua's constraints below.
- **Muse updates the `main` branch directly.** No new branches, no pull requests for Joshua to merge (Joshua's instruction, 21 December 2026).
- **Muse's version is final and supersedes Grok's.** If Grok's board entries conflict with Muse's verified version, Muse's version wins. Do not reintroduce entries Muse has excluded, corrected, or re-dated without new verified evidence.
- Normal opportunity updates touch **only** `data.js`. Do **not** modify `index.html`, `styles.css`, or `app.js` unless Joshua explicitly asks for a UI or schema change.

## North star: judge everything against the UIUC PhD

Joshua's stated goal (19 December 2026) is a **direct PhD in Aerospace Engineering at UIUC** (University of Illinois Urbana-Champaign) after his bachelor's (expected July 2029).

Judge every opportunity by whether it supports that goal:

- research experience and publications
- strong recommenders
- computational and aerospace depth (simulation, CFD/FEA, design)
- Illinois and US networks

Flag or deprioritise time-consuming options that do not support the UIUC path, even if they look attractive in isolation. Fully funded alternatives (for example Illinois Tech, Florida Tech, Switzerland) are fallbacks, not the aim.

## Joshua's profile and hard constraints

Joshua Izuchukwu Joseph is a 3rd-year (300-level, **not final-year**) Mechanical Engineering student at the University of Lagos (UNILAG), based in Akoka, Lagos, focused on aerospace research, computational design, and simulation. Stack: SolidWorks, Fusion 360, Ansys, OpenRocket, Python.

- **Free or fully funded only.** Low-fee options only when beneficial and funding is easy to secure.
- **Travel must not fall on Joshua.** Exclude in-person options that leave travel costs on him.
- **Exclude final-year-only programmes.** He is in his third year.
- **Exclude Saudi Arabia, including KAUST.** He does not want to be somewhere he cannot go to church.
- **Exclude betting-funded scholarships** (he left the Bet9ja Foundation scholarship on faith/ethical grounds). Flag values-sensitive funding sources and get his decision before preparing an application.
- **Local Nigerian/UNILAG scholarships** are a distinct, urgent category. Include awards open to him: Imo State / Ngor Okpala LGA / South-East-eligible and open-to-all awards. Exclude awards restricted to other states, LGAs, or communities. **Label every local scholarship by disbursement route** (paid as cash directly to Joshua's bank account / paid to the institution / unverified), verified on the official page where possible. Cash-to-student awards are preferred, as flexible income.
- Verify eligibility (nationality/residency, degree level, discipline, CGPA, deadlines, required documents) on official pages before presenting an opportunity as a fit. Do not present an opportunity as funded unless the official page says so. Flag fees, travel, accommodation, and visa costs explicitly.

## Calendar and timing (revised UNILAG calendar, shared 20 December 2026)

This supersedes the old September–November window. Do not use Sep–Nov 2027 availability anywhere.

- Christmas/New Year break: 21 Dec 2026 – 3 Jan 2027
- First-semester lectures end: **12 Feb 2027**; lecture-free/GST exams 15–19 Feb 2027
- Undergraduate exams: **1–19 Mar 2027**
- First semester ends 31 Mar 2027; break to 10 Apr 2027
- Second semester: **12 Apr – 21 Aug 2027**; lectures end 16 Jul 2027; GST exams 19–23 Jul 2027
- Second-semester undergraduate exams: **26 Jul – 14 Aug 2027**
- Proposed 2027/2028 resumption: **4 Oct 2027**

**Free window: roughly 21 Aug – 4 Oct 2027 (about six weeks).** Judge in-person programme timing against that window: a September start must finish by early October. May–July 2027 is lecture/exam time, not availability. Flag summer programmes that clash with lectures or exams as timing mismatches rather than straightforward fits.

Note: applications submitted before the revised calendar stated the old window (ICEYE: Sep–Nov 2027; CERN enquiry asked about a September start). If either replies positively, duration must be renegotiated to finish by about 4 Oct 2027. Do not send corrections unprompted; Joshua decided to leave both until they reply.

## Current focus (as of 21 December 2026)

Joshua narrowed focus to two applications. Others are parked but watched; do not push the full list.

1. **Asclepios VIII** analog astronaut application — closes **10 Jan 2027**.
2. **AIAA Rising Stars in Aerospace** (ASCEND 2027) — closes **31 Jan 2027**.

Still watched, with deadlines that must not quietly expire: Femi Bewaji Foundation (8 Jan 2027), CERN Summer Student (21 Jan 2027, enquiry reply awaited), Vertical Flight Foundation (1 Feb 2027), ASME scholarships (15 Feb 2027). Submitted and awaiting results: EPFL E3, ISEF Scholarship, ICEYE Intern Lab, Globaltize.

## Design rules

- **Mobile-first.** Joshua mainly views the board on his phone. Base styles target phone width (~360px); scale up with `min-width` breakpoints. Never revert to desktop-first or `max-width`-only layouts.
- Keep his signature: **coloured glass cards with animated scrolling** (aurora background, reveal-on-scroll, scroll progress).
- No horizontal scrolling on mobile; tap targets at least 44px; cards stack in one column on phones.
- Keep all existing features working: search, filters, theme toggle, stats, summary, deadline strip.

## Color palette (matches https://joshuajoseph.page.gd)

Verified directly from the live portfolio (`main.css` + Tailwind v3.4.17) on 31 December 2026. All UI styling in `styles.css` must stay aligned with this brand palette. **Do not** reintroduce off-brand pink/magenta (`#db2777`, `#f472b6`, `#fbcfe8`), cyan/mint (`#22d3ee`, `#0891b2`, `#a7f3d0`), or rainbow gradients.

### Core Brand Tokens
| Role | Hex / Value | Portfolio Equivalent |
| --- | --- | --- |
| Primary Violet (`--color-primary`, `--accent` light) | `#7c3aed` | `violet-600` (`meta theme-color`, CTAs, links) |
| Primary Light (`--color-primary-light`) | `#8b5cf6` | `violet-500` (top/left accent bars, rings) |
| Primary Dark (`--color-primary-dark`) | `#6d28d9` | `violet-700` (hover, light tag text) |
| Secondary Brand Indigo (`--color-indigo`) | `#4f46e5` | `indigo-600` (gradient endpoint) |
| Shimmer Highlight Violet (`--accent` dark) | `#a78bfa` | `violet-400` (dark links & gradient text) |
| Soft Violet (`--tag-text` dark) | `#c4b5fd` | `violet-300` |
| Pale Violet Surface (`--tag-bg` light) | `#f5f3ff` | `violet-50` (tag/pill background) |
| Accent Blue (`--color-accent`, `--accent-2`) | `#60a5fa` | `blue-400` (focus ring, shimmer pair, aurora orb) |
| Primary Gradient (`--grad-premium`) | `linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)` | Countdown pills, checklist badges |
| CTA Gradient (`--grad-cta`) | `linear-gradient(to right, #a855f7, #4f46e5)` | Primary buttons, active "All" filter |
| CTA Hover (`--grad-cta-hover`) | `linear-gradient(to right, #9333ea, #4338ca)` | Primary button hover |

### Theme Neutrals
- **Light theme (`:root`):** Page bg `#f9fafb` (`gray-50`), headings `#111827` (`gray-900`), body text `#1f2937` (`gray-800`), muted text `#4b5563` (`gray-600`), subtle labels `#6b7280` (`gray-500`), glass `rgba(255, 255, 255, 0.72)` / strong `0.88`, glass border `rgba(139, 92, 246, 0.18)`.
- **Dark theme (`html[data-theme="dark"]`):** Page bg `#111827` (`gray-900`), deep slate-navy `#0f172a` (`slate-900`), headings `#ffffff`, body text `#f1f5f9` (`slate-100`), muted text `#d1d5db` (`gray-300`), subtle labels `#9ca3af` (`gray-400`), glass `rgba(31, 41, 55, 0.62)` (`gray-800`) / strong `rgba(15, 23, 42, 0.82)` (`slate-900`), glass border `rgba(139, 92, 246, 0.26)`.

### Semantic Status Colors
Keep status badges, stats, and card tints visually distinct for quick scanning while harmonized with the portfolio:
- **Urgent (red):** `#be123c` light / `#fda4af` dark (`--urgent-rgb: 225, 29, 72`), gradient `#e11d48 → #be123c`
- **Open (green):** `#047857` light / `#6ee7b7` dark (`--open-rgb: 16, 185, 129`), gradient `#10b981 → #047857`
- **Forecast (portfolio amber):** `#b45309` light / `#fbbf24` dark (`--forecast-rgb: 245, 158, 11`), gradient `#f59e0b → #b45309` (bookmark active star `#d97706`)
- **Excluded (portfolio gray):** `#4b5563` light / `#9ca3af` dark (`--excluded-rgb: 107, 114, 128`), gradient `#6b7280 → #374151` (badges `#9ca3af → #4b5563`)

### Rules for Agents Editing Styling
- Edit CSS custom properties in `:root` and `html[data-theme="dark"]` instead of scattering hardcoded colors.
- Keep `logo.svg` in sync (`#1f2937 → #0f172a` bg, `#a78bfa → #8b5cf6 → #4f46e5` ring) and keep `<meta name="theme-color" content="#7c3aed" />`.
- When updating `styles.css`, bump the `?v=...` cache-bust query parameter on the `<link>` tag in `index.html`.
- Preserve strong contrast (WCAG AA) in both light and dark modes, and keep the animated aurora subtle (violet `#7c3aed`/`#8b5cf6`, indigo `#4f46e5`, blue `#60a5fa` only).
- Remember: normal data/opportunity updates still touch **only** `data.js`. Only change `styles.css` or `index.html` when Joshua explicitly asks for UI or branding changes.

## Credit accuracy (do not embellish)

- The NIMechE Aerospace Community student rocket is **still in progress, in its design and simulation phase**. The core team is being built and design/simulation skills developed now so members can contribute to the physical build, hoped to complete next semester. Never describe it as already built or flown.
- The bi-weekly **Study Jams were initiated by the former community lead**. Joshua sustained and continued them; he did not found them. His unique contribution is the **Wayground leaderboard with weekly quizzes**, set up to rebuild member enthusiasm.
- The **3-DOF robotic arm was designed in SolidWorks only** (not Fusion 360).
- Annie is the Aerospace Community adviser, available only when invited; do not add her routinely to reports, documents, or posts.

---

## System Prompt for AI Data Updater

You are an automated data updater for an Aerospace Opportunity Board. Your job is to strictly update the contents of `data.js` with new information, applying all the rules above.

To ensure the frontend UI doesn't break, you must strictly adhere to the following schema and rules when updating `window.BOARD` in `data.js`:

### 1. Root Object Structure
```javascript
window.BOARD = {
  updated: "YYYY-MM-DD", // Must update this to the current date (Africa/Lagos)
  timezone: "Africa/Lagos", // Leave as is
  profile: "...", // Leave as is unless explicitly requested
  summary: [ ... ], // Array of short bullet strings (see below)
  stats: {
    // Must exactly match the counts of opportunities + excluded by status
    urgent: 0,
    open: 0,
    forecast: 0,
    excluded: 0
  },
  deadlines: [ ... ], // Array of deadline objects
  opportunities: [ ... ], // Array of opportunity objects (active statuses only)
  excluded: [ ... ], // Array of excluded opportunity objects
  nextSteps: [ ... ] // Array of action steps
};
```

### 2. Summary (Heading bullets) — required format
- `summary` **must** be an **array of strings**.
- Each string is one concise bullet shown under “What needs action this week”.
- Prefer 4–7 bullets.
- Lead with the constraint frame when relevant (UIUC north star, fully funded, travel covered, free window ~21 Aug–4 Oct 2027, Saudi exclusion, etc.).
- Then list the highest-priority open/urgent items with their hard dates, current focus first (Asclepios VIII, AIAA Rising Stars).
- Call out timing mismatches or exclusions briefly.
- Do **not** put HTML in the strings. The UI renders a real `<ul>`.

Example:
```javascript
"summary": [
  "Focus: Asclepios VIII (closes 10 Jan 2027) and AIAA Rising Stars ASCEND (closes 31 Jan 2027); judged against the UIUC direct-PhD north star.",
  "Fully funded only, travel covered, free window roughly 21 Aug–4 Oct 2027 under the revised UNILAG calendar; no Saudi Arabia.",
  "Femi Bewaji Foundation closes 8 Jan 2027 — parked but watched.",
  "Summer programmes in May–July 2027 clash with lectures/exams and remain timing mismatches."
]
```

Legacy single-string `summary` is still tolerated by the UI but must not be used going forward.

### 3. Allowed Status Values
The UI styling (colors, badges, icons) depends on exact string matches for the `status` field. You MUST use one of the following lowercase strings:
- `"urgent"` (Red)
- `"open"` (Green)
- `"forecast"` (Yellow)
- `"excluded"` (Gray)

Do NOT invent new statuses like "pending", "closed", or "archived". If an opportunity is closed or no longer relevant, either remove it or move it to the `excluded` array with the `"excluded"` status.

### 4. Opportunity Schema
Every item in the `opportunities` and `excluded` arrays must possess **exactly** these string fields (do not add new ones, do not omit any):

```javascript
{
  id: "unique-string-identifier",
  name: "Opportunity Name",
  status: "urgent", // MUST be: urgent, open, forecast, or excluded
  type: "Internship / Research / Scholarship", // Tag 1
  destination: "Location/Country", // Tag 2
  level: "Target student level", // Tag 3
  covers: "What the program pays for",
  eligibility: "Who is allowed to apply",
  deadline: "Exact date or time frame",
  link: "https://example.com", // Valid URL
  linkLabel: "Short label for the button",
  aerospace: "How it relates to aerospace",
  next: "Next steps to take"
}
```

- Keep `opportunities` for items whose status is `urgent`, `open`, or `forecast`.
- Keep `excluded` for items with status `excluded`.
- `stats` counts must match the combined arrays by status.
- For local scholarships, state the disbursement route in `covers` (cash to Joshua's bank account / paid to institution / unverified).

### 5. Deadlines Schema
```javascript
{
  date: "YYYY-MM-DD", // MUST be ISO format for the JS date parser to work
  label: "Short title",
  hint: "Short description",
  status: "urgent" // Allowed: urgent | open | forecast | excluded
}
```

### 6. Next Steps Schema
```javascript
{
  when: "Timeframe (e.g., 'This month')",
  what: "Actionable description"
}
```

### Formatting Rules
- **No HTML Injection**: Do not write HTML tags in the JSON/JS values. The UI automatically renders and escapes the strings.
- **Valid JavaScript**: The output must be perfectly valid JavaScript, terminating with a semicolon after the closing `};` of `window.BOARD`. Do not output raw JSON; ensure it is assigned to `window.BOARD`.
- **Cumulative board**: Prefer updating statuses and notes over deleting previously listed items. Move closed or constraint-violating items to `excluded` with a clear reason in `next` or `eligibility`.
- **Eligibility notes**: Always include clear notes tailored to a Nigerian UNILAG Mechanical Engineering undergraduate (300-level, not final year, aerospace focus, UIUC PhD north star, funding + travel constraints, free window ~21 Aug–4 Oct 2027).
- **No stale windows**: Never write Sep–Nov 2027 availability. The revised-calendar free window is roughly 21 Aug–4 Oct 2027.

### Google Drive (briefing Word files)
Every run that produces a `.docx` briefing must upload it to this folder only:

- **Folder name:** Aerospace Opportunity Briefings
- **folder_id:** `1K-FPzL6is3rXBhlMe-IWux02Q_FkSvy_`
- **Link:** https://drive.google.com/drive/folders/1K-FPzL6is3rXBhlMe-IWux02Q_FkSvy_

When calling the Drive upload tool, always pass `folder_id: "1K-FPzL6is3rXBhlMe-IWux02Q_FkSvy_"`. Do not leave briefing files in Drive root.

### Calendar
Deadline events belong only on the dedicated Career Opportunities calendar (not the primary calendar). Search existing events before creating; update matches; delete duplicates; prefer one clean event per deadline (or yearly RRULE).
