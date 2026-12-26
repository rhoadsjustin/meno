# Maestro E2E flows

End-to-end UI tests run with [Maestro](https://docs.maestro.dev). CI flows
live in `flows/`; shared subflows (onboarding, goal creation) live in `helpers/`
so the test runner doesn't execute them standalone; `manual/` holds flows that
are local-only because they misbehave on CI simulators (currently the
review deep-link flow: iOS's "Open in Meno?" scheme confirmation can appear
tens of seconds late on slow CI machines, land after the flow gave up waiting,
and then sit over the screen failing every later flow). Run those before a
release: `maestro test .maestro/manual`.

Each flow is self-contained: it launches with `clearState: true` and rebuilds
whatever state it needs via the helpers, so flows can run in any order.

## Running locally

Build and install a simulator app (any of these):

```bash
npx expo run:ios --configuration Release
```

Then run the suite (or a single flow) against the booted simulator:

```bash
maestro test .maestro/flows
```

```bash
maestro test .maestro/flows/03-practice-first-rounds.yml
```

Quick pass on just the smoke-tagged flows:

```bash
maestro test --include-tags smoke .maestro/flows
```

## The pre-PR gate

This suite is a **local gate: run it before creating any PR.**

```bash
npm run e2e
```

The script (`scripts/e2e-local.sh`) builds the app for the simulator, boots
an iOS 26 iPhone, installs the build, and runs `flows/` then `manual/`. Only
open the PR once it prints that the gate passed.

It cleans up after itself, because a Release build's derived data is several
GB and repeated runs used to fill the disk. On exit — pass, fail, or Ctrl-C —
it removes `ios/build`, uninstalls the app and Maestro's XCTest driver from
the simulator, and shuts the simulator down **only if this run booted it**.
Maestro's debug output goes to a temp directory that is deleted on success
and kept on failure (the path is printed) so screenshots survive for
diagnosis.

It builds for this Mac's architecture only (arm64 on Apple silicon), which
halves the derived data and the build time; `E2E_ARCHS="arm64 x86_64"` builds
both.

That trades the old incremental rebuild for a cold one each time. To iterate
on a failing flow, keep the build:

```bash
E2E_KEEP_BUILD=1 npm run e2e
```

## After the merge

The gate cleans its own derived data, but a merged PR still leaves its
worktree behind (node_modules + Pods, ~1.6 GB; several more if
`npx expo run:ios` built into `ios/build-*`), plus any Maestro debug output
kept from a failed run. `npm run cleanup` removes those: worktrees of merged
branches with a clean tree, build output nothing has written to for an hour,
and stale Maestro output. It skips anything a live session is using (a
device-warden lease, a running process, files touched in the last hour) and
never touches simulators (it only reports their size). The gate runs it in
the background as it exits, logging to `$TMPDIR/meno-cleanup.log`, so every
validation run also clears the previous merge's leftovers. Preview with:

```bash
npm run cleanup -- --dry-run
```

## On EAS

`flows/` can also run on EAS Workflows (`.eas/workflows/e2e.yml`), on demand:

```bash
eas workflow:run .eas/workflows/e2e.yml
```

It is manual on purpose — each run costs a paid EAS build plus Maestro
compute, and the local gate already covers every PR. Reach for it when the
suite needs to run on EAS hardware rather than the dev machine.

It builds with the `e2e-test` profile (a simulator build) and runs the flows
on EAS hardware. `manual/` is deliberately excluded: iOS's "Open in Meno?"
scheme confirmation lands late on a hosted simulator and then sits over the
screen failing everything after it. Run that one locally before a release.

Retries are set to 0 on purpose. The local gate retries once to shake off a
stale Maestro XCTest driver, and that retry has already masked a genuine
timing flake — a green run that needed a retry told us nothing. If a flow
fails on EAS, it failed.

We ran this suite on GitHub Actions for a while (`e2e.yml`, removed) but the
shared macOS runners were too flaky to gate on: simulator boots wedged for
an hour, the app crashed mid-flow on runs that pass everywhere else, and
system dialogs landed tens of seconds late. The flows themselves are stable
locally — if `npm run e2e` fails, treat it as a real regression.

Fast checks (typecheck/lint/unit tests) run in CI on every PR and push
(`.github/workflows/ci.yml`). Shipping to TestFlight is
`.github/workflows/ship.yml`: put `[ship]` in the merge commit message or
dispatch it manually (needs the `EXPO_TOKEN` repo secret). The `e2e-test`
simulator profile in `eas.json` remains handy for producing shareable
simulator builds.

## Conventions

- No `testID`s exist in the app yet — selectors use visible text and
  accessibility labels. Maestro matches text as a **full regex**, so strings
  with typographic characters (curly `’`, `·`, `—`) are matched loosely
  (e.g. `.*read it twice`) and literal `.`/`?`/`(` are escaped.
- Cold start renders a blank frame until SQLite migrations finish, and
  first-launch redirect to onboarding fires from the Today tab's focus
  effect — always open with a generous `extendedWaitUntil`.
- Avoid flows that trigger OS permission dialogs (notifications: tap "Not now";
  recitation: use "Type instead") or share sheets ("Share challenge").
- A control can be "visible" to Maestro and still out of reach: below the
  fold on a short window, or behind the floating tab bar, where a tap opens
  that tab instead. Before tapping something low on a scrolling screen, use
  `scrollUntilVisible` with `centerElement: true`.
- iPhone Duo: the flows run on the closed Duo (the cover panel), e.g.
  `maestro --udid <duo> test .maestro/flows/10-whats-new.yml` after folding
  it shut. Maestro 1.41 cannot drive the inner panel: it reads the screen but
  its taps never land, in either orientation, so the opened, rotated and
  half-open poses are checked by hand (project skill `duo-sim`).
- Speech, widgets, and Screen Time lock are device-only and can't be covered
  in simulator E2E.
