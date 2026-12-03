# Y04 Lighthouse: dci-website

Lane Y04. Base main `570827bc0f7dfc57d926706017471c5749c60e27` (wave 3 lighthouse doc already merged).

## Tools
Same box tools: Lighthouse 13.7.0 Apache-2.0, Chrome for Testing 156.0.8078.4 BSD-3-Clause, Node PATH v22.23.3, `/tmp/node24/bin/node` v24.23.0.

## Before (wave 3 JSON, not a new run)
Source: `docs/wave3/lighthouse/mobile.json` and `desktop.json`. finalUrl `http://127.0.0.1:4173/`.
- Mobile: 85/90/100/100
- Desktop: 98/88/100/100

Accessibility failing audit ids (mobile and desktop, same set): aria-hidden-focus, color-contrast, heading-order, landmark-one-main.

Mobile lowest 5 (all audits):
- aria-hidden-focus score 0.00 weight 7: `[aria-hidden="true"]` elements contain focusable descendents
- color-contrast score 0.00 weight 7: Background and foreground colors do not have a sufficient contrast ratio.
- heading-order score 0.00 weight 3: Heading elements are not in a sequentially-descending order
- landmark-one-main score 0.00 weight 3: Document does not have a main landmark.
- mainthread-work-breakdown score 0.00 weight 0: Minimize main-thread work (2.4 s)

Desktop lowest 5:
- aria-hidden-focus score 0.00 weight 7: `[aria-hidden="true"]` elements contain focusable descendents
- color-contrast score 0.00 weight 7: Background and foreground colors do not have a sufficient contrast ratio.
- heading-order score 0.00 weight 3: Heading elements are not in a sequentially-descending order
- landmark-one-main score 0.00 weight 3: Document does not have a main landmark.
- network-dependency-tree-insight score 0.00 weight 0: Network dependency tree

## What was not edited
Allowed edits were alt, aria, lang, and link names only. Contrast or color is a QUESTION. No alt was missing on the flagged images (they already have alt). `html` already has `lang="en"` at `index.html:2`. No link-name audit failed. No source edit.

## Budget
`lighthouse-budget.json` at the repo root. Values are the wave 3 mobile measurement, rounded up, labeled baseline, not a founder target. Desktop numbers stay in this note.

## After
NOT RUN. No edit, so not remeasured. No score target was invented.

## S3b
NOT RUN. `package.json` has no `verify` script. `npm test` exists and was not this gate.

## Native
No `ios`, `android`, or `desktop` directory. Not built.

## QUESTION
- color-contrast: `assets/css/main.css:3` (`--mid:#69696A`), inline uses at `index.html:325` and `index.html:385`, footer at `assets/css/main.css:287` and `index.html:418`. A color change is not allowed.
- heading-order: `index.html:267`, `index.html:336`, `index.html:418`. Those tags are sized in `assets/css/main.css:196` and `assets/css/main.css:226`. Changing the tag can change pixels. Not in the alt, aria, lang, link name list.
- aria-hidden-focus: `index.html:459` (`div#ov`) contains the close button at `index.html:460` and links at `index.html:462`. CSS `assets/css/main.css:311` moves the overlay off screen and leaves it focusable. `inert` is outside the allowed edit list.
- landmark-one-main: `index.html:93` already has `<main>`. The measured failing node was `<html lang="en">`. Do not add a second main.
- unsized-images: not in the allowed edit list. Not edited.

## Needs founder yes
Merge this draft. Any QUESTION edit, including any contrast change. The budget is a baseline, not a target.
