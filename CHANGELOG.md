# Changelog

All notable changes to this project are documented here. Versioning follows [SemVer](https://semver.org/); versions below 1.0.0 are unstable initial development.

## [0.15.0] (2027-01-01)

### Added

- Added a Roadmap section to the README. It links the task index in the
  GitHub issues.

### Changed

- Adopt `abuzucom/agents` v2.92.0. The set covers the policy, its copies,
  the hooks, the checkers, the skills, the policy tests, and five workflows.
  `docs/template-drift.md` lists the local differences.
- Review pull requests with `abuzucom/agents-personas` v1.19.1. The foucault,
  euler, and freeman reviews run on every pull request. The adorno, generay,
  and havel reviews run on a label.
- Skip `integrations/pi/` in Vitest. `sync-check.yml` runs that test under
  `node --test`.
- Use a placeholder user name in sample paths. The local path gate rejects
  other names.
- Drop the AgentLint step from `sync-check.yml` again.
- Update the review wiring tests for the `abuzucom/agents-personas` callers.

## [0.14.2] (2026-12-31)

Merged versions: 0.14.1.

### Security

- Updated the transitive dependency `semver` from 7.8.5 to 7.8.6. The
  update fixes the moderate denial-of-service advisory
  GHSA-rfgr-cjwv-66j6.
- Updated `ws` from 8.21.1 to 8.23.4. The update fixes five high
  severity denial-of-service advisories: GHSA-37g9-w4hg-h9qr,
  GHSA-rx28-c24h-x234, GHSA-w7p6-25gg-jppr, GHSA-8862-65x6-997w, and
  GHSA-25qv-j4h4-x525.

## [0.14.0] (2026-12-04)

### Changed

- Moved the default port from 8080 to 7380 and the dev port from 8090
  to 7390. Windows Hyper-V, WSL, Docker, and WinNAT reserve port blocks
  such as 8042-8141, and a reserved port fails with `EACCES`.
- After updating:
  - Re-run `traktor-mod\install.ps1`. The QML mod now posts to
    `http://localhost:7380`.
  - Change the OBS browser source URL to
    `http://127.0.0.1:7380/overlay`.
  - Set `TRACK_ID_PORT=8080` to keep the old port where Windows allows
    it.

### Fixed

- The server no longer crashes with a stack trace when Windows denies
  its port (`EACCES`). It now explains the reserved port range cause
  and the recovery steps, then exits.
- `start-overlay.cmd` now keeps its window open and shows the exit code
  when the launcher or the server fails. A failed start previously
  closed the window before the error was readable.

## [0.13.3] (2026-11-30)

### Fixed

- Hid the SYNC OFF badge on decks with no track loaded.
- The QML mod now re-sends play, sync, key lock, and loop state for
  empty decks every 10 seconds. A server started after a sync toggle
  now learns the real state. Re-run `traktor-mod\install.ps1` to apply
  the change.

## [0.13.2] (2026-11-24)

Merged versions: 0.13.1, 0.13.0.

### Added

- Licensed the project under the BSD 3-Clause License. Copyright
  (c) 2026, ABUZUCOM LLC.
- Added a `NOTICE` file for the Traktor QML mod. The mod adapts
  `ErikMinekus/traktor-api-client` under the MIT License.
- Added `traktor-mod/D2/LICENSE` with the upstream MIT text. The notice
  now sits beside `D2.qml` and covers the whole installed folder.
- Set the `license` field in `package.json` to `BSD-3-Clause`.
- Added a License section to the README.
- Added a pulsing SYNC OFF badge to deck cards. The badge appears only
  when a deck reports sync disengaged. It takes the header position of
  the KEY LOCK badge that 0.7.4 removed.

### Security

- Bumped `fastify` from 5.12.5 to 5.12.8. The release fixes header
  validation bypass GHSA-389g-gv7q-r4x8 and advisory GHSA-3qgw-9275-xf8w.
- Updated the transitive `fast-uri` package to 3.1.9 and 4.2.4. The
  update fixes three URI normalization advisories.
- Bumped `eslint` from 10.7.0 to 10.15.0 and `typescript-eslint` from
  8.64.0 to 8.74.0. Both pull in `minimatch` 11.0.9 for the globparts
  denial of service advisory GHSA-g3hv-75wg-m249.
- Bumped `vitest` from 4.1.11 to 4.1.12 for the hardened mocker fix.
- Refreshed transitive packages within the declared ranges. The set
  includes `vite` 8.3.8, `rolldown` 1.2.19, and `postcss` 8.5.33.

### Changed

- Approved the pinned `esbuild@0.28.1` install script in `allowScripts`.
  npm 11 skips unapproved install scripts.

### Fixed

- Aligned the `package.json` and `package-lock.json` versions with the
  changelog. Both files still read 0.12.0 after the 0.12.1 to 0.12.4
  releases.

## [0.12.4] (2026-10-12)

### Fixed

- Redirected root (`/`) and plain HTTP WebSocket (`/ws`) requests to the
  overlay endpoint (`/overlay`).

## [0.12.3] (2026-10-02)

### Fixed

- Ran the pull request security review on every completed compliance run.
  A forged `security-review` check run no longer suppresses the review.
- Removed the unvetted third-party AgentLint action from the sync check.
- Corrected the `actions/checkout` pin label in the Dependabot changelog
  workflow from `v4.2.2` to `v4.4.0`.
- Refused UNC and device paths in the cover art resolver before any
  filesystem call. A Windows `stat()` of a UNC path sends NTLM credentials.
- Replaced every control character in the logged track title. Crafted file
  tags can no longer send terminal escape sequences.
- Added `Cross-Origin-Resource-Policy: same-origin` to every response.
- Switched the first-run dependency install in both launchers to `npm ci`.
- Documented the single-user trust model of the loopback ingest routes.
- Ignored Python `__pycache__/` bytecode directories.
- Bumped the OSV-Scanner reusable workflows to v2.6.0. v1.7.1 called the
  retired `actions/upload-artifact` v3, which GitHub rejects at job setup.
  The caller also grants `actions: read`, which the v2.6.0 jobs request.
  The scan arguments drop `--skip-git`, which scanner v2 removed. Git
  roots stay unscanned by default.

## [0.12.2] (2026-09-28)

Merged versions: 0.12.1, 0.12.0.

### Fixed

- Aligned the agent prose gate with this repository's sync-check prose files.

- Extended the bounded traced-test limit for resource-heavy immutable scanning.

- The mod validator never ran on Windows. Its entry-point guard compared
  `import.meta.url` against a `file://` template built from `process.argv[1]`,
  which matches on POSIX but never on Windows, where argv carries
  `C:\path\to.mjs` and `import.meta.url` reports `file:///C:/path/to.mjs`. The
  CLI printed nothing and exited 0, so `install.ps1` read success and installed
  whatever was in the repo: the guard added for exactly this failure was inert
  on the platform that needed it. The comparison now goes through
  `pathToFileURL`, and a test invokes the CLI as a subprocess so the entry point
  is covered on every platform CI runs, which importing the function never was.
- The validator reported success when given a path holding no files to check,
  and dumped a raw stack trace when given a path that does not exist. Both now
  exit non-zero with a message naming the path.
- `ApiChannel.qml` initialized `isOnAirState` and `onAirLevelState` to `null`.
  QML holds neither type as null and coerces to `false` and `0`, both
  legitimate readings, so a channel that started off-air with its fader down
  was indistinguishable from one that had never reported, and skipped its first
  send until the 10 second keep-alive. Explicit "sent yet" gates replace the
  sentinel.

- The QML mod could not load at all: `traktor-mod/D2/D2.qml` opened a block
  comment on line 40 that nothing closed, so Traktor's QML engine swallowed
  `onMappingLoaded`, the `D2` surface, the deck wiring, and the brace closing
  `Mapping`. Traktor drops a mapping it cannot parse without saying so, which
  surfaced as the virtual Kontrol D2 being selectable under Controller Manager
  while adding no device. The closing `*/` was deleted along with the
  decorative banner comments around it. Machines still running a copy installed
  before that deletion were unaffected until the next `install.ps1` run.
- README described the now-playing display as showing "cover at".

### Added

- Added the pinned Foucault 3.3.10 pull request security reviewer. The
  default-branch caller runs after immutable compliance, skips draft and fork
  pull requests, maps only `OLLAMA_API_KEY`, and blocks unsafe or ambiguous
  verdicts.
- Added the Foucault provider adapter, response validator, review workflow,
  review architecture documentation, and focused workflow wiring test.

- Adopted upstream agent-policy enforcement for Git identity, cloud and
  infrastructure access, trusted GitHub operations, external repository
  references, and complete gate coverage.
- Added policy checkers, trusted Git helpers, gate hooks, parity tests, and
  compliance documentation from the approved upstream adoption.
- Added tailored `CONTRIBUTING.md`, `SECURITY.md`, and `plan/HANDOFF.md`.

- `scripts/check-qml-mod.mjs` is now a structural lexer rather than a
  block-comment scan. It reports unterminated comments, strings, template
  literals, and regular expressions, unmatched and mismatched brackets, and
  brackets left open at end of file, each at the line that caused it. It tells
  a regex literal from division by the preceding token, since misreading one
  miscounts every bracket after it. It proves a file cannot compile; it cannot
  prove one will, and says so, because semantic faults are visible only to
  Traktor. `Api/ApiClient.js` is now scanned too, since Traktor loads it
  through the same engine and a syntax error there breaks the mapping
  identically.
- `scripts/check-qml-mod.mjs` rejects a QML file that ends inside an
  unterminated block comment, with `scripts/check-qml-mod.test.mjs` running it
  over the shipped mod on every CI run. Nothing else in the repo reads the QML,
  so a dropped delimiter previously reached a machine before anything noticed.
- `install.ps1` and `install.sh` now validate the mod's QML before the copy and
  abort without touching Traktor if it fails, so a broken mod can no longer
  overwrite a working install. Both also verify every copied file matches its
  source afterward. They require Node.js on PATH for the check.
- Reintegrated `abuzucom/agents` upstream conventions (versions 1.0.0-1.10.0):
  `AGENTS.md` (and its synced copies) gained rules 11 and 12, no persisted
  git credentials in CI workflows and backing enforcement claims with real
  checks, plus Style rules for American spelling, English-only text, and no
  hedging/fluff/self-narration. Branch naming now bans `claude/`-prefixed
  branches and exempts Dependabot. Upstream's new Rule 12 (non-root
  containers) was pruned: this repo has no Dockerfile or compose file for
  it to check.
- Added 9 portable checker scripts (`scripts/check_persist_credentials.py`,
  `check_weak_hashing.py`, `check_secrets_heuristic.py`,
  `check_branch_name.py`, `check_commit_message.py`, `check_us_spelling.py`,
  `check_english_only.py`, `check_hedging.py`, `check_banned_agents.py`)
  copied from upstream, wired into a new
  `.github/workflows/agents-compliance.yml` and `.pre-commit-config.yaml`,
  backing the new and existing rules that previously claimed no enforcement.
- `ci.yml` and `sync-check.yml` checkout steps now set
  `persist-credentials: false`, per the new Rule 11.

### Changed

- Updated agent-policy documentation and synchronized instruction copies.
- Documented the repository-specific exclusion of the upstream container rule.
- Added Makefile and pre-commit wiring for the adopted policy checks.
- Added Codex, Gemini, and Antigravity lifecycle hook configurations.
- Tightened GitHub target matching and sanitized gate decision messages.
- Updated Antigravity policy reinjection to use native schemas for each event.

- Both installers now route every failure through one handler that prints a
  banner, states the cause, and waits for a keypress, so no failure scrolls past
  or vanishes when the window closes. A mod that will not compile now reports
  that the repository is at fault and needs the offending change reverted or
  hotfixed, rather than reading as a failed install. Both also refuse to
  proceed when the validator returns no verdict at all, so a repeat of the
  Windows no-op cannot silently reopen the hole.

- CI now cancels superseded workflow runs on the same branch/PR instead of letting them finish, `sync-check.yml` only triggers on changes to the convention files it inspects, and the OS matrix in `ci.yml` is split: PRs run typecheck/lint/test/build on `ubuntu-latest` only, while pushes to `main` cover `windows-latest` and `macos-latest` (Linux is not re-run there since the merged PR already validated it). This cuts Actions minutes usage without dropping any check: every commit on `main` still gets all three OSes validated, just split across the PR and the merge instead of run three times per push.
- `ci.yml` now skips entirely (`paths-ignore`) for changes that touch only Markdown files, the AI assistant instruction files (`.cursorrules`, `.clinerules`, `.windsurfrules`, `.copilot-instructions`), or the vendored `traktor-mod/D2/Api/LICENSE`. Documentation-only changes no longer trigger a build/test run at all, since none of those files affect the TypeScript build or test suite.

## [0.11.0] (2026-07-31)

### Security

- Every route, including the `/ws` upgrade, now requires a `Host` header naming the loopback interface and answers `403 {"error":"forbidden host"}` otherwise. Binding to `127.0.0.1` keeps other machines out but is not an origin boundary for a browser: a page can point a name it controls at `127.0.0.1` (DNS rebinding) and reach this server as same-origin, which bypasses CORS and the existing `/ws` origin check alike, because by then the origin genuinely is the attacker's own name. That gave any page the DJ visited mid-set the ability to read `/state` and to POST deck payloads onto a live overlay. The QML mod posts to `localhost:8080` and OBS loads `127.0.0.1:8080`, so both are unaffected. The `/ws` check is applied separately because the upgrade is served off the raw http server and never reaches Fastify's hooks.
- The cover-art resolver now opens a file only when its extension is a known audio type and `stat()` reports a regular file. The path it receives arrives in a POST body, so it was chosen by whoever sent the payload rather than by Traktor, which made the parser a file-existence oracle for any path on disk and, for anything with parseable embedded art, a way to read those bytes back out through `/art/<id>`.
- `/art/<id>` no longer echoes a content type taken from the track file. The value comes from the file's own picture frame, so a crafted track could name an active type and have this server serve it from its own origin. Types are normalized and restricted to `image/jpeg`, `image/png`, `image/gif`, and `image/webp`; anything else is treated as no art at all.
- Added `X-Content-Type-Options: nosniff` to every response, and a Content-Security-Policy to the overlay page. The overlay was already self-contained (no external requests, no `innerHTML`), so the policy only writes that down.
- `/updateDeck/:deck` logged `isPlaying` straight from the unvalidated body, so a string containing newlines could forge log lines. It is coerced before logging now, matching what `/deckLoaded/:deck` already did for the title.

### Fixed

- The cover-art parse timeout now stops the parse instead of only stopping the wait. `music-metadata` takes no `AbortSignal`, so the read stream is owned here and destroyed when the timer fires; previously a `Promise.race` left the parse running against a file that might never end, and repeated attempts stacked up.
- The cover-art cache is bounded by total bytes (64 MiB by default) as well as entry count. 200 entries of multi-megabyte album art could pin hundreds of megabytes on a machine already running Traktor and OBS. A cover too large to ever fit is recorded as a miss rather than evicting the cache for room it will not get.
- History is written to a temp file and renamed over the target, so a crash mid-write leaves the previous session intact. A truncated file was silently discarded as unparseable on load, which is exactly the case `--resume` exists for. Overlapping saves are also serialized, and one failed save no longer rejects the saves queued behind it.
- A failed cover-art lookup can no longer take the server down mid-set. The resolver promise had no rejection handler, so a throw became an unhandled rejection and terminated the process.

### Changed

- `docs/state-api.md` now states that `trackKey` is not an anonymizer. It is an unsalted hash of a low-entropy path, and the same snapshot carries the artist and title that make up most of that path, so a `trackKey` confirms a guessed path (username included) by offline hashing. The derivation is unchanged: `docs/state-api.md` tells consumers to reproduce it, and salting would break that contract.

## [0.10.1] (2026-07-27)

### Fixed

- `track.musicalKey` was always `null` on live decks. It was the only field on the `deckLoaded` route coerced with the strict numeric helper, which rejects strings, while Traktor's QML sends `content.musical_key` as a string. Every other number on that route (`bpm`, `tempo`, `trackLength`, `elapsedTime`) already used the lenient helper for exactly this reason. Tests posted an integer, so they passed while real decks reported no key at all. Consumers fell back to `keyText`, which comes from `content.legacy_key` and is not dependably populated, leaving them with no key for the playing track.

## [0.10.0] (2026-07-26)

Merged versions: 0.9.0.

### Added

- `track.trackKey` and `HistoryEntrySnapshot.trackKey`: a stable opaque id for a local track, the first 16 hex characters of the SHA-256 of its absolute path. Lets an external consumer join a playing deck to its own library index without this server emitting a file path, which would leak the username. Empty for streamed tracks, which carry `streamingId` instead, so between the two every track has exactly one identifier.
- History entries now carry `genre`, `keyText`, `musicalKey`, `trackLength`, `tempo`, `streamingId`, and `trackKey`, matching what `TrackSnapshot` already exposed. A consumer can reason about what was played using the same joins it uses for what is playing. Previously history offered only `resultingKey`, which is not dependably Camelot-formatted, so the reliable key was available for the current track but not for the set.
- History entries now carry `deck` and `loadId`. With several decks layered, two entries seconds apart may be a layer or a swap, and there was previously no way to tell.
- `mixer.channels[].onAirLevel`: the channel fader attenuated by crossfader position, so consumers can tell how much each deck actually contributes to the mix. The existing `level` is a pre-fader meter and reflects track loudness rather than mix contribution, so with several decks layered it cannot distinguish a deck riding at unity from one parked low. The QML mod has always computed and posted this value; the store simply discarded it.
- `track.musicalKey`: Traktor's analyzed key as a 0-23 integer, the same encoding as `<MUSICAL_KEY VALUE="n"/>` in `collection.nml`, so external consumers can join a playing deck to a library entry without parsing key strings.
- `track.streamingId`: an opaque id for a track played from a streaming source (e.g. `beatport://tracks/N`), empty for local files. Exactly one of `streamingId` and `filePath` identifies any given track.

### Changed

- `CoverArtResolver.idFor` now delegates to the new `trackKeyFor`, so the art-cache id and the join key have one definition rather than two identical implementations that could drift.

History files written before this release load unchanged: fields they predate default to `''` or `null` rather than making the entry unloadable, so `--resume` still works across the upgrade. An unrecognized `deck` value in a file is rejected rather than trusted.

### Fixed

- The QML mod no longer mangles streaming URIs into fake paths. `getFilePath()` expands macOS-style `Macintosh HD:Users:...` values by prefixing `/Volumes/` and replacing colons, which turned `beatport://tracks/N` into `/Volumes/beatport///tracks/N`. URIs are now reported as `streamingId` and `filePath` is left empty for them.
- `updateChannel` keep-alive now includes `onAirLevel`, so a server started mid-set converges on the real value instead of reading 0 for every channel until a fader moves.
- A repeated `deckLoaded` is no longer treated as a refresh when only the `streamingId` differs. Two streamed tracks sharing a title would previously have reused the load id, which history deduplicates on, so the second play went unrecorded.
- Corrected the note about the virtual Kontrol D2: it persists across ordinary Traktor restarts and only needs re-adding after `install.ps1` replaces the mapping, rather than every session.

## [0.8.0] (2026-07-25)

### Added

- `GET /state` and the `/ws` state message now include a `schemaVersion` field (currently `1`), so external consumers can distinguish "server unreachable" from "shape I don't recognize" instead of failing closed on both.
- `docs/state-api.md` documents the `/state` and `/ws` state-message contract for external consumers (e.g. chat bots polling this server), formalizing what was previously only implicit in `CLAUDE.md`'s public API surface list.

## [0.7.6] (2026-07-23)

Merged versions: 0.7.5.

### Fixed

- Cover-art extraction no longer parses arbitrarily large files or stalls on a slow parse: files over 50 MiB are skipped and any parse taking longer than 5s is abandoned, both treated the same as "no cover art" instead of tying up the resolver.

### Changed

- README now documents the `/updateMixer` ingest route and the full ingest API table, lists BPM/key/track-position in the feature summary, and mentions `npm run test:watch`.

## [0.7.4] (2026-07-22)

### Removed

- KEY LOCK badge on deck cards.

## [0.7.3] (2026-07-21)

### Changed

- Cousine utility text (stats, track position, empty-deck label) now renders at weight 700 instead of 400 for better legibility over busy video backgrounds.

## [0.7.2] (2026-07-19)

Merged versions: 0.7.1, 0.7.0, 0.6.0, 0.5.0.

### Fixed

- Camelot key never appeared in stats or the compatible-key highlight: Traktor's `track.key.resulting.precise` CSI property is not reliably Camelot-formatted, so `resultingKey` was frequently unparseable. Camelot is now derived from Open Key notation (which is reliable) whenever Open Key is recognized, falling back to `resultingKey` only when it isn't.
- Open Key and Camelot lookups now tolerate case and surrounding whitespace from the CSI payload instead of requiring an exact match, so a value like "1D" or " 1m " no longer silently fails to resolve a musical/Camelot key.
- EQ meters lagged while a knob was actively turning: the QML mod debounced EQ changes (waited for 250ms of quiet before sending), so the overlay only updated after you stopped turning the knob. Now polls at 100ms like the mixer frame, matching the level of live-ness the previous EQ rendering fix assumed but the QML side didn't actually provide.
- Track position ("0:33 / 12:47") polled once a second, visibly stepping instead of tracking playback. Now polls at the same 100ms rate as the mixer/EQ frames.
- Deck cards no longer tear down and rebuild their whole body (art/title/artist/EQ) on every mixer update (up to 10 Hz); this was causing visible lag between turning an EQ knob and the overlay reflecting it. Art/title/artist/EQ are now persistent nodes updated in place, and the marquee's layout measurement only re-runs when the track actually changes.
- BPM drops the decimal for a whole-number result (e.g. a synced deck landing on 140) instead of always showing one decimal place.
- `ApiMixer.qml` had no keep-alive: unlike the deck/channel/master-clock emitters, an idle mixer never re-sent its state, so a server restarted mid-session never learned current EQ/level/crossfader values. It now force-resends every 10 s like the others.
- The QML mod could report an empty deck as "loaded": `is_loaded`/`is_loaded_signal` also fire on the initial property binding and on eject, not just on a real load, so a deck with nothing in it sent blank title/artist. The overlay then showed "Unknown title / Unknown artist" instead of "no track loaded". The mod now only reports an actual load.
- The static-file route's error handling and the WebSocket client-error/send paths silently discarded real errors. Failures are now logged; external behavior (status codes, payload shapes) is unchanged.

### Changed

- Hero (now-playing) stats (BPM/key) moved below the artist name instead of sitting to the right of the title, giving the title more horizontal room before it needs to marquee-scroll.
- Track history now reads "Title (Mix); Artist" instead of "Artist; Title", matching the deck-card title format.
- Now-playing badges always read "ON AIR" and pulse; dropped the ON AIR (master) vs MIXING (other live decks) distinction, which didn't match a typical streaming workflow where anything shown is audible.
- EQ display moved out of the crowded deck-card header to sit beside the title/artist text, enlarged, and labeled H/M/L per band.
- Overlay: pure rendering logic (master-deck selection, stats text, theme resolution, shared types) extracted into a new, unit-tested `overlay-logic.ts`. `localStorage` access is now guarded, falling back to the default theme instead of throwing when storage is unavailable (e.g. browser privacy modes); a missing overlay-root element now fails with a clear error instead of crashing deep in DOM code.
- `src/state/store.ts` and `src/state/history-file.ts` now share one `src/state/coerce.ts` module for value coercion instead of two near-duplicate implementations.
- The build script emits a source map for the overlay bundle and reports a clear error naming the missing file if a font source can't be copied, instead of a raw filesystem stack trace.

### Added

- Standard musical key (e.g. "F#m", "Cmaj") shown alongside Open Key and Camelot notation, e.g. "7d / F#maj / 2B".
- Deck cards show elapsed/total track position ("0:33 / 12:47") below the artist.
- Open Key notation alongside the Camelot key on hero and deck stats (e.g. "7d / 8A"). Traktor's `content.legacy_key` was already captured server-side but never rendered.
- Marquee-scroll for titles/artists that overflow their box: scrolls to reveal the rest, holds, and resets, instead of ellipsis-truncating. Pure CSS animation, no `<marquee>`.
- CI now runs typecheck, lint, test, and build on every push and PR (previously only a doc-sync/style check ran). New `npm run typecheck` script covers `src/`, `src-overlay/`, and `scripts/`.

## [0.4.6] (2026-07-18)

Merged versions: 0.4.5, 0.4.4, 0.4.3, 0.4.1.

### Fixed

- Overlay WebSocket handler no longer lets a malformed frame silently stall live updates: JSON.parse failures are caught, logged, and dropped. The catch wraps only the parse step, not rendering, so a genuine rendering bug still surfaces on its own instead of being mislabeled as a parse failure.
- `start-overlay.cmd` left an orphaned node.exe process running after the launcher window closed. npm's launch chain nests four processes deep (cmd -> node(npm) -> cmd -> node(server)), and Windows does not reliably propagate a window close that far. The launcher is now a PowerShell script (`start-overlay.ps1`, invoked by the unchanged `start-overlay.cmd` entry point) that starts node directly, two hops instead of four, and binds the server's lifetime to the window through three independent mechanisms: a try/finally around the wait (Ctrl+C, `exit`, normal completion), a PowerShell.Exiting engine event, and a Windows Job Object with kill-on-close for forceful kills.

### Changed

- Synced AGENTS.md with abuzucom/agents (upstream commit 1f44950, PR #5): added critical rule 10, "Verify state before assuming workflow intent". Propagated to all synced tool copies via `python scripts/sync.py`.
- Track history box is narrower (max-width 480px -> 400px), based on how it reads in the current stream layout.

### Removed

- Per-deck VU meter and the crossfader/master-VU strip; not useful in practice. EQ ticks, LOOP/KEY LOCK tags, and the key-compatibility dot are unaffected.

## [0.4.0] (2026-07-17)

Merged versions: 0.3.0, 0.2.2, 0.2.1, 0.2.0.

### Added

- Mixer telemetry: per-channel VU bars and EQ ticks on deck cards, crossfader strip with master VU and clip flag. New `/updateMixer` ingest route fed by ApiMixer.qml at 10 Hz (idle frames skipped).
- Loop and key lock state: LOOP and KEY LOCK tags on deck cards.
- Key display: live resulting key and BPM on now-playing slots; Camelot harmonic-compatibility dot on decks matching the on-air track.
- Simulator sends EQ, crossfader sweeps, and pseudo-level mixer frames.

Re-run `traktor-mod\install.ps1` to pick up the QML changes.

- Adopt the abuzucom/agents instruction template: AGENTS.md (canonical, orientation filled for this repo, examples in TypeScript) with synced tool copies, scripts/sync.py, sync-check CI, .claudeignore, .editorconfig, .gitattributes.

- Theme system: dark (default), paper, and grey grounds from the brand palette; on-page toggle persisted in localStorage; `?theme=` URL override including `transparent` for OBS compositing.
- Now-playing hero renders one row per on-air deck (master first, ON AIR badge; others tagged MIXING) so blends show both tracks.
- Deck cards and hero rows display the Traktor mix name as `Title (Mix)`.
- End-of-track warning: playing decks pulse gently when 60 seconds or less remain.

### Changed

- .gitattributes normalizes line endings: LF in repository blobs, platform-native in working trees.
- Now-playing is a fixed 2x2 grid mirroring the deck layout (A B over C D). Slots keep their space when a deck is off air; content fades in place. The master deck shows ON AIR, other live decks show MIXING.
- Deck grid is a fixed 2x2 (A B over C D) at every window width.
- Simulator sends realistic tempo multipliers, mix names, and elapsed-time ticks.

### Fixed

- Simulator payloads are tagged; the server purges all simulated decks, history, and master clock the moment real Traktor data arrives, so demo tracks cannot linger into a live session.
- Starting while port 8080 is taken now prints a clear message and exits instead of crashing with a stack dump.
- Development (`npm run dev`, `npm run simulate`) moved to port 8090 so dev servers can never collide with or leak data into the production overlay on 8080.
- QML mod re-sends loaded deck state every 10 s, so a server started after tracks were loaded still shows them; the server treats identical re-sends as refreshes (no history duplicates). Re-run `traktor-mod\install.ps1` to pick this up.
- Live BPM: deck stats now compute `base_bpm * tempo_for_display` instead of showing the raw tempo multiplier.
- History starts empty on launch; `--resume` reloads today's session file.

## [0.1.0] (2026-07-16)

### Added

- Initial project scaffold: TypeScript, Fastify ingest server, vitest, eslint.
- Traktor Pro 4 QML mod (adapted from [traktor-api-client](https://github.com/ErikMinekus/traktor-api-client), MIT) posting deck/channel/master-clock state to `http://localhost:8080`.
- Deck state store with on-air derivation and debounced track history.
- WebSocket broadcast and OBS browser-source overlay (4 decks, now-playing hero, history, cover art).
- Cover art extraction from track files with SHA-256-keyed disk cache.
- `start-overlay.cmd` one-click launcher; auto-shutdown when the last overlay client disconnects.
- Self-hosted brand fonts (@fontsource); the overlay makes no external requests.

### Security

- WebSocket endpoint rejects non-local web origins (WebSockets bypass CORS).
- Client-facing snapshots exclude local file paths.
- History files are validated on load.
