# X04 Lighthouse: dci-website

Lane X04. Repo DigitalCurrensy/dci-website. Measured 2026-12-03. Measure only. No visual edit.

## Step 0
- origin/main: `baf380b1f69672173e1ec3c740f4b3ba8bcccdf1`. Matches the wave table.
- Branch `wave3/x04-dci-website` starts there. PR base is main.
- `gh pr list` open drafts include #20 wave2/w25 b1d72d3 and #19 wave2/w31 798b6ad. Those heads match section 5.
- Scripts: `build` is `echo 'Static HTML site - no build needed'`. `start` is `python3 -m http.server 3000` (no bind flag).
- Serve used: `python3 -m http.server 4173 --bind 127.0.0.1` from the repo root, so the listener is loopback. Root returned HTTP 200.
- Existing test command: `node --test tests/*.test.js`. Not run this lane.

## Tools
- Lighthouse 13.7.0, license Apache-2.0 (npm view, then `npx lighthouse@13.7.0 --version`).
- Chrome for Testing 156.0.8078.4, already on disk at `/opt/pw-browsers/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell`. Chromium license BSD-3-Clause. No browser install.
- `CHROME_PATH` was set to that binary. Flags: `--no-sandbox --disable-dev-shm-usage --disable-gpu`.
- Node v22.23.3. npm 10.9.9.

## Route
Root only: `http://127.0.0.1:4173/`. No verify script names a route.

## Scores
`categories.*.score` is 0 to 1. Displayed score is `round(score * 100)`.

| form | performance | accessibility | best-practices | seo | fetchTime |
|---|---|---|---|---|---|
| mobile | 0.85 (85) | 0.9 (90) | 1 (100) | 1 (100) | 2026-12-03T17:07:02.870Z |
| desktop | 0.98 (98) | 0.88 (88) | 1 (100) | 1 (100) | 2026-12-03T17:07:17.013Z |

JSON: `docs/wave3/lighthouse/mobile.json` and `docs/wave3/lighthouse/desktop.json`. Lighthouse 13.7.0. finalUrl `http://127.0.0.1:4173/`.
The raw mobile and desktop JSON each contained 2 em dashes in upstream audit text. Those characters were replaced with ` - ` before commit. Scores were not edited.

## Budget
no budget in repo

## S3b
NOT RUN. No verify script in package.json. No forbidden-string script. No palette script.
Not-Index layout: NOT RUN. Ultra 3D: NOT RUN.

## S4
Pinned house packages in package.json: none. UNKNOWN.

## Native
No `ios`, `android`, or `desktop` client directory in this repo.
Across the lane: `open-hood/apps/native` is an Expo client (scripts `ios` and `android`) with no committed `ios/` or `android/` tree. `clip-or-not/docs/native` is docs only (`FUTURE.md`, `Info.plist`, `PrivacyInfo.xcprivacy`, `README.md`). No native build.

## Needs founder yes
- Merge this draft.
- Any rerun, lockfile edit, or visual change. This lane did not edit UI, workflows, or lockfiles.
- PAYOUT_RAIL_ENABLED stays unset.

Draft. Do not merge without founder yes.

