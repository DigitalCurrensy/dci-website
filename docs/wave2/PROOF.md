# W25 proof

Repo: DigitalCurrensy/dci-website
Lane: W25
Base: main
Main sha measured: d32ea22641de9391465153757eb7454160b5a057
Main subject: a06: wire auth for digitalcurrensy.com, flags off (#14)
Host: Linux x86_64
node: v22.23.3
npm: 10.9.9
Measured: 2026-12-03T08:57:31Z to 2026-12-03T08:57:32Z

## Wave line vs live

Wave proof line (2026-12-03): A06, A12, A18, A23, A29 npm test and Lighthouse NOT RUN.

Live at measurement:

- A06 #14 is MERGED. It is the main HEAD above.
- A12 #15, A18 #16, A23 #17, A29 #18 are open drafts.
- package.json:15 defines a test script.
- No package-lock.json at the repo root.

Difference: A06 is merged. npm test on main was run. Lighthouse is still NOT RUN.

## Test command

File: package.json:15

Command: npm test

Script: node --test tests/*.test.js

Install: not started. No package-lock.json. The tests require node builtins and local api files.

Time box: 240 seconds. Exit code 0. Finished. Not a timeout.

## Result

Runner summary:

- tests 28
- suites 0
- pass 28
- fail 0
- cancelled 0
- skipped 0
- todo 0
- duration_ms 787.378966
- exit 0

Test files matched by tests/*.test.js on this tree:

- tests/build-public.test.js
- tests/newsletter-resend.test.js
- tests/newsletter.test.js
- tests/playlist-pages.test.js
- tests/rate-card.test.js

tests/index.js is not a *.test.js file. It was not in the npm script glob.

## Lighthouse and S3b

command -v lighthouse: not found
command -v google-chrome: not found
command -v google-chrome-stable: not found
command -v chromium: not found
command -v chromium-browser: not found
command -v chrome: not found

Lighthouse: NOT RUN
S3b Lighthouse gate: NOT RUN
Reason: lighthouse and chrome are not on PATH. Not installed. No score. Not a PASS.

## UNKNOWN

- Lighthouse score

Draft. Do not merge without founder yes.
