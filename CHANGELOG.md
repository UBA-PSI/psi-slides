# Changelog

Notable changes per release. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/);
versions follow [semantic versioning](https://semver.org/). From 1.0.0 the
**source format is the interface**: a change that stops an existing `source.md`
from building the same way is a major version.

## [Unreleased]

## [2.4.0]

### Added

- **A lecture template for the Universität Bamberg**, `templates/uni-bamberg/`: a short German deck to start from, with a cover, an agenda, three parts with one typical slide each and a closing slide. The university's logo is not included and may not be redistributed; the template's README says where staff get it and how to put it on the cover as an SVG, and its `.gitignore` keeps the logo and the built views out of a repository.

### Fixed

- **A cover picture prints whole.** On paper the `cover-image` of a `split`, `beside` or `above` cover was a banner across the measure at 16:6 that cropped the picture to fit, so a square university seal came out enlarged to the full width with its top and bottom cut off. The build now reads the picture's proportions, and the printed box takes them at about 36 square centimetres: a square seal is 6 cm, a 3:1 logo with its wordmark 10.4 × 3.5 cm, a 16:9 photograph 8 × 4.5 cm. A picture the build cannot measure, such as a remote address, prints as before.
- **`cover: above` stands inside the frame.** The projection centred the cover's words, which sit in the lower row of a slide-high grid, so the slide was lifted and the top of its picture went over the upper edge – 128 px for a logo at `cover-ratio: 30` on a 1600 × 900 window. The camera now frames the whole slide, as it already did for a slide with a dock or a panel.
- **An address alone in the cover's foot is centred under a centred cover.** Under `cover: above` and `cover: stack` a `contact:` without a `notice:` stood flush left under centred type.
- **An SVG with only a `viewBox` is drawn in an `::: overlay` card.** A card is as wide as its words, and such a picture has no width of its own, so a logo in a card came out 0 × 0 and the card was an empty box, with no word from the build or the linter. The card now takes its width word (`narrow` 19em, `standard` 29em, `wide` 42em) and the picture fills it. An SVG that writes its own `width` keeps it.
- **Unicode superscripts and subscripts are set in the lecture's own face.** The bundled fonts carry ¹ ² ³ and nothing else of U+2070–209F, so in `10¹⁰` the second digit came from another font – on a Mac an old-style figure hanging below the first. Runs of these characters in prose are now set as `<sup>` and `<sub>` around ordinary digits and letters, in every view; code, formulas and figures are untouched.
- **A `*` inside a code span no longer opens italics in a read-only cockpit note.**
- **A wide table no longer pushes the reading view sideways on a phone.** A Markdown table wider than the column, such as a letter-by-letter table of fourteen columns at 390 px, made the whole page of `print.html` and `print-notes.html` scroll sideways, prose included. On screen the table now scrolls inside its own box. A table that fits looks as before at any width, and paper and the PDF are unchanged. A `<div style="overflow-x: auto">` around a table is no longer needed.
- **The labels of a `bars` chart stay legible in the reading view on a phone.** A 26-bar histogram filled the 345 px column with its axis letters and caption at 8 px. Where a bar chart is drawn so small that its smallest free text falls under 11 px, those texts now grow to 11 px; the bars and the chart's shape stay as drawn. Wider windows, the slides, paper and the PDF are unchanged.
- **Inline code that opens a list item inside bold is no longer indented.** `- **`-z execstack`** …` rendered the code span with the leading-space treatment of a span in running text, so the item's code started a few pixels right of the other items'. The opener check now looks through `<strong>`, `<em>`, `<b>` and `<i>` around the span.
- **auto-fit sizes a masthead cover with a lede and a masthead closing slide with a body to the screen.** Under `auto-fit: true` and under `shrink` alike, both came out at the smallest zoom, 0.6, while the slide after the cover stood at 1.75. The lede field takes the room between the title and the credits, and the closing body is pinned to the foot of the slide, so the fit read either slide as the full height of the frame at every type size. The fit now measures the lede by its words and leaves the closing body out of the height it fits, as it already did for the cover's credits. On a real lecture at 1920×1080 the cover now comes out at 1.6 and the closing slide at 2.2 under full; under shrink both keep the lecturer's zoom.

### Security

- **The live views' watch socket runs on `ws` 8.23.1.** 8.22.0 answered pings without bound, a memory-exhaustion denial of service against the process `--watch` and `--present` keep running (fixed in 8.23.0).
- **The engine's `engines` field asks for Node 22.23.5 or newer**, the November security release: among its fixes are seven rated high in `http2`, `tls` and `http`. `--serve` is an HTTP server and the prompter talks TLS to OpenRouter; npm warns on an older Node and still installs.
- **The desktop builder runs on Electron 44.12.1**, which bundles Node 24.23.0 and upstream fixes to Chromium, V8, ANGLE, Skia and zstd, and closes a hole that matters to the app's PDF export: requests a Web Worker made to `file://` bypassed `protocol.handle()`, the handler the export confines a page with to the lecture's folder (fixed in 44.11.5). 2.3.0 shipped Electron 44.10.0.
- **The PDF export and the probes use Playwright 1.65.2 with Chromium 159.** Chromium 156 is affected by CVE-2026-125350, exploited in the wild, and Chromium before 155 on macOS by a GPU sandbox escape (CVE-2026-106378).
- **Build tooling only:** `cross-spawn` 7.1.2 (command injection on Windows) and `glob` 13.0.7 in the engine's development dependencies; `cross-spawn` 7.1.2 in the desktop app's packaging. Still open and in tooling only, none of it shipped: `glob` and `minimatch` under `c8` (coverage), whose fix is a downgrade of `c8`, and `tar` 7 and the `glob` / `minimatch` chain under `electron-builder`, whose fixes are a major version not yet past npm's minimum package age here.

## [2.3.0]

### Added

- **`reading-parts: script-only` keeps reading parts out of the live views.** With the key set, a part whose heading reads `# Reading: …` stays in `print.html` and `print-notes.html` and is left out of the projection, the cockpit and the prompter's deck. It is opt-in: without the key, or with `reading-parts: all-views`, every part is in every view as before. `::: script` is still the way to keep prose of one slide off the screen.

### Fixed

- **The cockpit's preview of the next step reaches `::: rows` and `::: cards`.** In a rows block the next row stood in the speaker view at full strength and without its dashed frame, so it looked like what the room already saw; a card showed its frame but at full strength. Both are now hatched at half strength like every other next step.
- **The cockpit's hatching of the next step no longer shrinks a code slide.** The hatch stood five pixels outside its box, which widened a listing's measured width at every zoom and drove the fit to its smallest step; the cockpit now sets a code slide at the size the projection does.
- **The cockpit's stage shows on an iPad or iPhone.** On a touchscreen the stage was placed in a column of zero width and stayed blank.
- **A read-only note in the cockpit sets `**bold**` and `*emphasis*`** instead of showing the asterisks. The markers come back with the field for an edit, and a double-click still puts the caret where it landed.

### Security

- **The desktop builder runs on Electron 44.10.0**, which bundles Node 24.22.1 with the fix for the out-of-bounds write in the Brotli decoder (CVE-2026-111497), plus Chromium 152.0.7977.169. 2.2.0 shipped Electron 44.8.0 with Node 24.22.0, before that fix.
- **The engine's `engines` field asks for Node 22.23.4 or newer**, the 22.x release with the same Brotli fix. The engine decodes Brotli only in the prompter's requests to OpenRouter, so a build without `--prompter` is not affected; npm warns on an older Node and still installs.

## [2.2.0]

### Added

- **A countdown timer in both live views.** `Shift`-`T` opens a field for the time – `5` is five minutes, `2:30` two and a half, `0:45` forty-five seconds; empty or `0` clears it. A 10 px bar grows along the top edge and the time left stands beside it, in the projection and the cockpit alike, over the slide and out of its layout. At the end the bar turns red and flashes a few times and three beeps sound in the window it was set in; the bell beside the number mutes them. The timer belongs to the window: slides, blank and theme do not touch it, it survives a reload, and it travels between the two windows as a message of its own that passes the freeze gate.
- **`style: {code-fit}` and `style: {spacing}`.** A `.wide` chunk that is a heading and a short listing stood at the body size with most of the frame empty. `code-fit: N` (1–2, default 1) grows top-level listings in steps of 0.2 up to N while the slide still passes the zoom fit's test; long listings and over-long lines do not grow. `spacing: even` (default `compact`) gives the frame's free height out in three: above the heading, under it, under the body. One chunk says it with `.code-fit-100` … `.code-fit-200` and `.spacing-even` / `.spacing-compact`. Live views only; print reads neither, and a deck that uses neither builds the same bytes as before.
- **`style: {soft-ink: off}`.** A question's body, the prose beside a figure, subtitles, kickers and a figure's `.muted` labels are set in the soft grey, which washes out on a projector in a lit hall. `soft-ink: off` sets the slide's grey text in full ink; the chrome round the slide keeps its grey.
- **Local edits remember the source they were begun from.** When `source.md` has moved since, a quiet line over the cockpit's notes says so, with *keep mine* and *use source*. The palette's *Forget all local edits* clears every note override, draft and base from both windows after a confirmation.
- **A running cockpit shows the next autoplay step.** A short bar at the foot of the slide fills up to the next step, in the window running the clock and in its peer.

### Changed

- **`Shift`-`E` in the cockpit exports the edited speaker notes too, and `--integrate-annotations` writes them back.** Every note override that is not what `source.md` says goes into the same marker block as the annotation drafts, as `> note:` lines under the chunk's `### <id>` (a lone `> note:` when the notes were emptied), with the source text the edit was begun from as an invisible `<!-- note-base: … -->` line (and `<!-- annot-base: … -->` for a draft). The integrator replaces a chunk's one note block in place, keeping its `from N` pin, writes a new one under a heading that had none, replaces several block by block when the edit splits into as many paragraphs, deletes on a lone `> note:`, and finds a divider's notes by its `x-section` id. An annotation draft follows the same rules, so it no longer lands beside the source annotation it was begun from: one block is replaced, an empty draft removes it, several are replaced only with the base known; without a base it replaces a single block. It parks, with the reason, an edit whose source changed since it was begun and one it cannot split across blocks. A snippet of the old shape over a chunk with no `> annot:` integrates as before. *Clear drafts now* clears the exported notes as well. The projection's `Shift`-`E` still exports the drafts alone, and says where the notes are exported from.
- **Cockpit notes are set apart from the field.** A read-only note is shown in an element of its own beside the field, its paragraphs part by a third of a line, and a mark closes every note under its last line; whether more follows is answered by the mark being in sight. A double-click still swaps the field in, with the caret where the pointer was.
- **Autoplay runs in a cockpit with no projection.** A break slide can be rehearsed in the cockpit alone; a projection that opens takes the clock over and hands it back when that window closes.
- **A reload after a rebuild brings the other live window along.** A window that hears its peer greet as another build reloads itself and keeps its slide, beats and freeze. Once per build, never under `--watch`.

### Fixed

- **A cycle figure autoplays on every visit,** not only the first: arriving at it rewinds it to its opening beat and starts the clock. A snapshot from the cockpit on the slide already up no longer stops the clock unless it changes the slide's beat or a setting a key moves.
- **The export modal's *Clear drafts* warning follows the theme.** On a dark theme light ink stood on a light box.
- **A cockpit notices a projection that reloads** without waiting for the next press.

## [2.1.0]

### Added

- **`kind: document`: a source that is read and never projected.** A
  syllabus was the first. The build writes `print.html` alone (and
  `print.pdf` with `--print-pdf`); a flag that needs a lecture – another
  view's `--*-only`, `--slides-pdf`, `--print-notes-pdf`, `--check-fit`,
  `--squint`, `--frames`, `--present`, the prompter – is refused by name
  before anything is built. The parts are numbered 1, 2, … and their
  headed chunks 1.1, 1.2, … in the headings, the printed contents (now two
  levels) and the reader's sidebar, so the source carries no numbers; the
  slide number and the type word are gone (`style: {labels: on}` brings the
  word back), the title opens the first page instead of a cover sheet, the
  contents take no page of their own, and the tab says the title alone.
  The linter stops holding a document to a slide – no word budget, no
  orphan part, any number of margin notes, none of the beat and press
  checks – and warns about a `> note:` (no view of a document prints it)
  and a key only a lecture reads (`document-no-op`). `kind: slides` is
  refused by both (`unknown-kind`).

- **Margin notes in the margin, in every printed view** –
  `style: {print-marginalia: margin}`, the default for documents and
  lectures' handouts (`print.html`, `print-notes.html`) alike. A
  `::: marginalia` stands in the right margin beside the block written after
  it, a `::: footnote` beside the block it was written after – for the usual
  footnote under the body, level with the last block – on a screen with room
  for it and on paper, stacking under the note above it, without the NOTE
  label, and a chunk ends below its notes so none stands beside the next
  heading. Under 920 px both are the blocks they were, the footnote under
  its chunk again. A document's page area moves to leave 5 cm for them. A
  reader's note card steps out of a margin note's way. **This moves every
  lecture handout that has a footnote or a marginalia**: on screen from
  920 px its reading column makes room for the margin (a handout with no
  note keeps its centred measure);
  `style: {print-marginalia: inline}` is the old handout. The projection and
  the cockpit are unchanged.

- **The documents on a dark screen, and a serif / sans switch.**
  `print.html` and `print-notes.html` – documents and lecture scripts alike
  – follow `prefers-color-scheme` on screen, in the palette of the `dark`
  theme: the text, the margin notes, tables, the contents sidebar, the
  reader's highlights and cards, code in Shiki's dark colours, `::: draw`
  figures drawn in the dark tokens, and every other picture on a panel of
  the light paper so a drawing made for a white page stays legible (a
  photograph is never inverted). The sidebar's foot carries two switches,
  *Page* (Auto / Light / Dark) and *Text* (Serif / Sans, the bundled faces),
  remembered in the browser under `psi-reader:scheme` and `psi-reader:face`
  and read before the first paint; without storage they work for the open
  page. Paper and the PDF stay the author's light page in the authored face.
  Under `reader: off` the page follows the system and has no switches.

- **A document's masthead shows `info:`** – the version line and the
  institution – quietly under the presenter, with the title chunk's own words
  under it. A lecture's cover is unchanged: there the title chunk's body still
  stands in for `info`.

- **`### Heading {#id}`** gives a subsection inside a chunk an anchor for
  `[text](#id)` in the documents; the brace leaves the words in every view.
  The id shares the chunk ids' namespace – a duplicate or a `psiINT-` one is
  refused by the build and the linter.

- **`--present` starts a talk in one flag.** It means `--watch --serve
  --open`, plus `--prompter` when the lecture has a `prompter:` block or the
  line names `--prompter`, `--prompter-dry-run` or `--prompter-model`; a key
  on the machine alone starts no prompter. `--port` still names the port.
  Beside a `--*-only` flag, `--check-fit`, `--squint`, `--frames` or a PDF
  flag it is refused, because each of those builds one view or exits. The
  addresses come after the first build – cockpit, projection, document, the
  document with notes – with one line saying the prompter needs Chrome and
  that `Shift`-`S` in the cockpit switches it on. This is what the content
  repository's `rehearse.sh` did, and most of what its `Start.command` did.

- **`--open` opens the cockpit** once it is built and served: in Google
  Chrome under `--prompter` (its speech recognition is the prompter's ear),
  in the default browser otherwise; with `--watch` alone, as a file. A
  browser that does not start costs one line saying what to open by hand,
  never the run.

- **The prompter's key can live in a file of its own**:
  `~/.config/psi-slides/openrouter.key` (under `$XDG_CONFIG_HOME` when that is
  set), holding the key alone or an `OPENROUTER_API_KEY=…` line. It is read
  only when the environment has no `OPENROUTER_API_KEY`, refused – as ssh
  refuses a private key – when another account owns it or may read it, and
  nothing else in it is read: not `OPENROUTER_BASE_URL`, and no `.env`
  anywhere, least of all one beside a lecture someone sent. The start says
  where the key came from.

- **The cockpit's clock can be moved without being restarted, and set to
  the planned start.** A talk planned for 14:20 that begins at 14:25 is five
  minutes behind every `@mm:ss` mark on its cue cards from the first word,
  and the clock said 0:00. Three small buttons now stand beside the digits,
  over the stage and in the cue cards' header alike: `−1` and `+1` (`<` and
  `>`) move the reading a minute, never below 0:00; `since 14:20` (`Z`) is
  there when the deck says `start: "14:20"` – a new top-level frontmatter
  key, local time, 24-hour `HH:MM`, refused by the build and by the linter
  (`bad-start`) when it is anything else – and sets the clock to the time
  since then. Before the planned start the clock holds at 0:00 and starts by
  itself; nothing ever sets it without a press, so a rehearsal at another
  hour opens at 0:00 as before. The drift beside the clock follows at once.
  A click on the clock still restarts it. All three are commands in
  `commands.mjs` (`clock-back`, `clock-forward`, `clock-plan`), so the `?`
  panel lists and runs them. Without `start:` nothing changes but the two
  minute buttons, and `Z` names the key that is missing.

  What a gesture set – a restart included – now survives a reload of the
  cockpit window (`sessionStorage`, this deck, twelve hours); a cockpit
  opened afresh still starts at 0:00. Under `--prompter` the cockpit tells
  the sidecar that the clock was set (`clockDelta` on a `souffleuse-move`):
  everything stamped on it moves by the same seconds in both places, nothing
  is forgotten and no call is bought, and the log says so on a line of a new
  type, `clock-set` – not `clock`, which a debrief reads as the talk
  beginning. `--prompter-replay` rebases its policy on both, which it did
  not do for a restart either.

- `pitchblack: on | off`, a twelfth viewer default: every dark theme on a
  true black ground. A projector cannot show black, so the paper of `dark`,
  `terminal-amber` and `terminal-green` (oklch 0.17, 0.12, 0.11) is a lit
  grey rectangle on the wall; under the switch `--paper` is `#000` for all
  three, and for any later dark theme, because the rule keys off `data-mode`
  and names none. It is not a theme: ink, accent, `--paper-warm`, `--rule`
  and the syntax colours stay each theme's own, a light theme shows nothing
  of it, and the switch stays set for the next press of `A`. Default `off`;
  the frontmatter pins it, otherwise the reader's stored choice holds and is
  applied before the first paint; an unknown value is refused by the build
  and by the linter (`unknown-view-default`). A deck that does not write the
  key carries no attribute in its markup. The fills that were a few per cent
  over the paper are kept visible: a figure's tones, bar fills, container
  stroke and muted words are mixed over a new `--dg-ground`, which is the
  theme's own paper under the switch and `--paper` everywhere else, so they
  are the colours they were; a panel card, a row's term cell, a
  `section: card` heading and a dock's tint go from 5% of the ink to 20%
  (26% / 20% of the accent under `neutrals: tinted`), the ground behind
  inline code under `code: tint` from 7% to 24%; a `section: tinted` divider
  and the `cover: panel` field keep the theme's own paper as their second
  colour, and `cover-ground: ink` is black. The two documents are untouched.
  For that, a dark theme now names its paper as `--paper-own` and `--paper`
  reads it, and `neutrals` tints the dark theme through `--paper-own`.

  **It is switched by a command that has no key, and commands can now exist
  without one.** In `commands.mjs`, `keys: []` is a command the key map never
  reaches: it has a label and a run function like any other, the `?` panel
  lists it among the rows it runs with *no key* in the key column (never a
  `kbd`), and the palette finds it by its words – `Ctrl/Cmd`-`K`, `pitch`,
  `Enter`, in either window; the cockpit and the projection follow each
  other, as they do for the theme. `isCommand`, `hasKey` and `NO_KEY` are
  the three new names; the start menu refuses such a command at load, and
  the `commands` gate holds a reviewed list of them (`NO_KEY_COMMANDS`) so
  that “no key” is a decision and never what an entry falls back to.
  One thing moves for an existing deck: one that pins `theme:` used to carry
  no boot script at the head of its body and now carries the two lines that
  read the stored `pitchblack` choice.

- The six skills in `.claude/skills/`, in the open Agent Skills format, are
  downloads on the project site – one ZIP per skill and one with all six –
  built from `main` by `docs/site/build-site.js`, with a note on what a
  repository path means and the address of each file a skill names, and
  `figure-design.md` bundled into the figures skill. *Writing with an AI
  assistant* on the getting-started page says what each one is for, which
  tools read the format, and how to install the skills in Claude Code and on
  claude.ai as two examples; the front page points there. Four of the six descriptions were plain
  YAML values with `: ` in them, which a strict parser refuses, and one was
  over the 1,024-character limit; all six are quoted and within it now, held
  by a new `skills` gate.

- `.bleed`, a fifth chunk width: the slide frame as one drawing's canvas.
  `## figure: … {.bare .bleed #id}` takes the chunk's padding away and lays
  its `::: draw` out on the whole frame – 50.6 × 28.5 base labels, 1600 ×
  900 px – where a `.full` picture slide has 44.6 × 22 and 1408 × 711 px. It
  is legal only on a picture slide (heading off the slide, no footnote, no
  dock, one `::: draw` as the whole on-screen body); anything else is refused
  as `bad-bleed` by the build and the linter, and so is a `frame` on that
  figure's opener. The deck's `draw-defaults: frame` does not reach such a
  chunk. A backdrop behind the drawing, an overlay on it, steps and
  `autoplay` go with it. What it buys is room: a figure that fitted its
  `.full` canvas renders at the same size, centred in the frame, and a larger
  `.figure-type-NNN` is how the room becomes type; only a figure that was
  past its canvas grows directly, to the frame instead of the column. No
  existing slide changes – none carries the word. Not in it: a deck-wide
  switch, a divider or a cover that bleeds, a gutter option.

- `figure-type` goes up to 2.0, and with it four more per-chunk steps:
  `.figure-type-170`, `-180`, `-190` and `-200`. The top was 1.6 while a
  figure had at most a `.full` column and 62 % of the slide height; on a
  picture slide or a `.bleed` chunk a drawing of a few words has room for
  labels at twice the body type. Nothing changes for a deck that does not
  write them.

- **`--prompter-debrief [LOG]` reads a talk back.** No watcher, no browser,
  no network: when the cockpit clock started and the first words after it,
  whether the run stopped cleanly, a time table against the `@mm:ss` marks
  in the speaker notes (the mark, the arrival, the drift, the budget to the
  next mark and the time actually spent), what the prompter whispered and
  how each hint went away, the cards it laid, what its rules held back, the
  calls and their cost – and then the replay `--prompter-replay` prints
  (`--no-replay` leaves it out). `--transcript` prints only the spoken words,
  per slide with the talk clock, from the clock's start on. Without LOG it
  reads the newest log beside `source.md` that is not a dry run. The marks
  are read by the cue-card grammar the cockpit's drift uses, so `@1:02:30`
  is an hour in and a time in the middle of a note's prose is no mark. This
  is what the content repository's `debrief.sh` did; that script read
  `@1:02:30` as 62 seconds and counted a walk through the deck before the
  clock started as arriving on its slides.

### Changed

- **A stepped figure's beats and a figure's pictures travel lighter.** Each
  beat of a stepped figure was written out whole, repeating every position
  and visibility of the figure; now every beat after the first carries only
  what changed, and the page makes them whole again on load – the same
  frames, key for key. And the editor's copy of a figure's raster pictures no
  longer repeats the picture: it reads it back off the drawing. On a 77-slide
  course deck with 37 figures that is 400 KB off each live view (frames 270 →
  83 KB, the editor's picture table 266 → 54 KB); 210 KB on
  `lectures/network-security`.

- **A deck full of photographs builds as fast as one without, from the
  second build on.** A PNG or JPEG inlined into a view is encoded to WebP once
  per machine rather than once per run: the encodes are kept in the user cache
  folder (`~/Library/Caches/psi-slides/webp`, `~/.cache/psi-slides/webp`),
  named by a hash of the picture, the encoder, its version and its settings,
  never in the lecture's folder; `PSI_CACHE_DIR` moves it and
  `PSI_CACHE_DIR=off` turns it off. The first build runs the encodes side by
  side instead of one after another. Measured on two lectures of 14 and 16
  photographs: 1.88 → 0.58 s on the first build, 0.29 s after; the output is
  the same bytes in every case, and the encoder's settings are unchanged.

- **A live view is about 0.9 MB lighter: the comments stay in the source.**
  The runtime, the diagram compiler, the editor and the stylesheets carried
  their documentation into every view – a third of a small deck's
  `audience.html` (2.68 → 1.77 MB on `lectures/tutorial`, 2.15 → 1.24 MB on a
  `--new` scaffold, 4.10 → 3.19 MB on a 77-slide course deck with 37
  figures); the documents lose about 80 KB each. A tokenizer
  (`strip-comments.mjs`, no dependencies) takes them out on the way into the
  output and nothing else – every script still reads token for token as
  before, every stylesheet rule as before. Third-party text (the QR encoder,
  the Pulse client, KaTeX) ships as it came. `PSI_KEEP_COMMENTS=1` keeps
  them, for reading a built page in the debugger.

- **A slide change that moves the zoom no longer restyles the whole deck.**
  Under auto-fit nearly every slide change moves the zoom, and writing it on
  `<html>` restyled and relaid every slide inside the press: 45 ms on
  `lectures/diagrams` against 10 for a change that kept the zoom, 97 ms with
  the CPU throttled 4x, and 67 / 182 ms in the cockpit of a 77-slide course.
  The zoom now goes at once onto the slides that can be on screen – the new
  one, the one being left and the two beside it – and onto the rest of the
  deck half a second later, when the stage is still and the browser idle:
  15 / 19 ms on `lectures/diagrams`, 15 / 16 ms in that cockpit. What a frame
  at rest shows is unchanged. During the half second, a slide the camera
  passes over on a long jump and the cockpit's thumbnails keep the zoom they
  had, and a slide above the one being left no longer changes height as the
  glide starts.

- **The prompter's log names carry seconds, and a dry run says so.**
  `prompter-YYYYMMDD-HHMMSS.jsonl`, and `prompter-YYYYMMDD-HHMMSS-dry.jsonl`
  for a dry run, where two runs started in one minute used to share one
  file and a dry run was told from a talk only by opening it. The `session`
  line carries `dryRun`, and a run stopped with Ctrl-C or SIGTERM ends its
  log with an `end` line, so a log without one is a run that did not stop
  cleanly. Logs with the old names are read as before; the `.gitignore`
  patterns (`prompter-*.jsonl`) cover the new ones. `--prompter-replay` now
  also finds a log named relative to `source.md`.

- **A lecture is served on a port of its own.** Without `--port`, `--serve`
  takes a port derived from where the lecture's `source.md` is (41000–44999),
  and the watch socket one at the same offset (45000–48999), where both were
  a free port per run. A restart is therefore the same address, and the
  browser keeps what it stores per address: the slide, the theme and live
  annotations not yet exported, all of which a restart used to lose. A port
  that is taken – the same lecture in another terminal, or another program –
  moves to the next free of the next ten, and the start says so. A tab left
  open across a restart reloads itself onto the new build, once; it used to
  retry a closed port every half second for as long as it stayed open, and
  now retries every half second to five.

- **No key under `--prompter` is a dry run, not a prompter that is off.**
  The start says so in one line and names the file the key goes in. A key
  that is not printable ASCII, or a key file that is refused, is the same
  dry run with its reason. `--prompter-dry-run` stays the way to ask for one.
  A key the endpoint refuses, or five failures in a row, still switch it off.

- Under `--watch --serve` the addresses are printed after the first build,
  cockpit first. On a fresh folder none used to be printed at all, and a
  second run listed the files of the first. The prompter's start is shorter,
  and Ctrl-C names this run's log and prompt file in one line.

- **`build.js` refuses a flag it does not know, and names the nearest one.**
  `--wacth`, `--serv`, `--check-fitt` and `--check-fit=true` used to build
  an ordinary deck and exit 0, doing none of what they were typed for; each
  now exits 1 with one sentence (`--wacth is not a flag of build.js. Did you
  mean --watch?`). The flags are one table, and `--help` is generated from
  it. Refused the same way, because each changed nothing where it stood: a
  value in the other form (`--port=8080`, `--pdf-zoom 1.2`), a flag where a
  value belongs (`--prompter-model --watch`), `--port` without `--serve`,
  `--viewport` without `--check-fit`, `--squint` or `--frames`,
  `--squint-out` without `--squint`, `--dry-run`, `--all` or `--max-width`
  without `--optimize-images`, `--into` without `--new`, `--check-fit`,
  `--squint` or `--frames` with `--watch` (the watcher ran and the check
  never did), any flag beside `--new`, `--optimize-images`,
  `--prompter-replay` or `--integrate-annotations`, and a second source
  file. A script that passed a flag this release does not know now stops
  where it used to carry on.

- **`D` pauses a live demo instead of ending it.** On a running demo `D`
  takes the picture off the projection and leaves the capture running, so
  the room is back on the slides; `D` again shows the same window, with no
  picker, as long as it is still open. The badge says `DEMO PAUSED` while it
  waits. `Shift`-`D` opens the picker for another window in place of the one
  shared (over loopback the new window goes into the running connection,
  with no new handshake), and a cancelled picker keeps the old one. A demo
  ends when the shared window closes, with the browser's “stop sharing”, or
  with “End the live demo” in the `?` palette, a command with no key – a `D`
  after that opens the picker again. The `DEMO` badge in the cockpit carries
  both as buttons, `other window` and `end`, for a hand that does not
  remember `Shift`-`D` mid-talk.

- A figure that is alone on its slide may stand taller. A chunk whose heading
  is off the slide (`.bare`, or none) and whose on-screen body is one
  `::: draw` gets a canvas of 22 label-heights instead of 16, and its figure
  may take 79 % of the slide height instead of 62 %. Every other figure slide
  is as it was, and a figure that fitted the old canvas renders unchanged; the
  width, and with it the size of a label, is the chunk's column as before. A
  stacked divider's figure is no longer width-capped at 62 % while its canvas
  says 72 %.

- Tests only: the browser suite runs six specs at a time by default
  (`node test/run.mjs --jobs N`; `--jobs 1` is the old serial run), each in a
  process and a Chromium of its own, with the eight specs that depend on
  timing or start a listening process run alone afterwards
  (`export const serial = true`). The harness waits for the page to hold
  still instead of sleeping a fixed time after a key, a load or an editor
  gesture, never longer than the sleep it replaced. On a twelve-core machine
  the suite went from 843 s to 238 s.

- CI only: the workflows use the current major of each GitHub action
  (checkout and setup-node v7, upload-artifact v7, download-artifact v8,
  upload-pages-artifact and deploy-pages v5), which run on Node.js 24, and
  run on pinned images (`ubuntu-24.04`, `macos-26`, `windows-2025-vs2026`)
  instead of `-latest`.

- **An incomplete installation is named in one sentence.** `build.js` reads
  22 files beside itself; a copy of the engine that lacks one (a partial
  checkout, a staging list that missed a new file) used to end in an
  `ENOENT` stack out of whichever renderer read it first. Every build, a
  partial one and each rebuild under `--watch` included, now checks them
  first and stops with "The psi-slides installation in … is incomplete:
  runtime/print.js is missing or unreadable – reinstall psi-slides, or
  restore the file from the release it came from", without a stack and
  before any view is written. The new `engine-files` gate holds the list of
  files equal to the ones `build.js` reads.
- The two last em-dashes a user reads, in the cockpit's "Clipboard blocked"
  and "No live annotations to export" messages, are en-dashes.

### Fixed

- **`###` and `####` inside a chunk, a definition list, and the last page,
  on paper.** A `###` in a chunk body printed at the browser's 1.17em, larger
  than the chunk heading over it; it is now the body size in bold, and
  `####` an italic paragraph heading. `<dl>` / `<dt>` / `<dd>` print with the
  term bold and its description indented. And the part of the last sheet
  under the last line printed in the screen's paper tone (#fafaf7) where
  every other sheet was white.

- **`-h`, `--help`, a folder and a port.** `-h` was taken for a file name
  (`Input not found: …/-h`); it now prints the help, and `--help` prints it
  to stdout with exit 0 rather than to stderr with exit 1 (a bare
  `node build.js` still prints it to stderr and exits 1). A folder in place
  of `source.md` died on `EISDIR`; one with a `source.md` in it is now built
  from that file, with one line saying so, and one without says what it
  holds. `--port 99999` died in a `RangeError` stack and `--port abc` served
  on a free port without a word; both are now one sentence. A port that is
  taken was an `EADDRINUSE` stack – under `--watch --serve` after the watcher
  had already built – and is now refused in one sentence before anything is
  built. `--viewport` is checked before the build it would measure, not after.

- **A click into the cockpit's notes no longer takes the presenter remote.**
  The key map stands back for a text field, so after one click into the notes
  `PageDown` and `PageUp` did nothing, and `B` and `.` were typed into the note
  and stored in the browser as an override of the source. The field is now
  read-only until an edit is asked for – `Shift`-`N`, the `+ note` button, or
  a double-click – and a single click does not focus it. During an edit,
  `PageDown` and `PageUp` end it and turn the page; `Esc` ends it and does
  nothing else. The `?` panel lists the double-click.
- **A note longer than the cockpit's field says so, and scrolls without a
  click.** The field was cut at three lines with no sign of more, and only
  focus made it scrollable. It now scrolls with the wheel, unfocused, and its
  last line fades while more is below. The automatic height is still one to
  three lines – measured now without the field's padding, so a note of one or
  two lines no longer stands about 28 px taller than its text – and the bar
  above the notes sets a fixed one.
- **A slide change in the cockpit forces fewer layouts.** Where the browser
  has `field-sizing: content`, the stylesheet sizes the notes field; elsewhere
  the measurement runs once per frame instead of inside the press. The
  preview strip's smooth scroll to the current slot starts a frame later as
  well. On a 39-chunk deck with a note on every slide, the forced layouts
  inside a press went from 2.0 to 1.3.
- **A save under `--watch` keeps the slide and the beat.** The live views
  remembered their place as an index and not their reveals at all, so adding
  a chunk above the one on screen reloaded the page onto its neighbour, and
  every save put the slide back to its first beat – a stepped figure took
  three presses per edit. Each window now comes back to the same chunk, by
  id, on the same beat; a deleted chunk lands on the slide at its old
  position. Projection and cockpit agree after the reload, and a frozen
  cockpit stays frozen, so a save while looking ahead no longer moves the
  room. A deck reopened after a rebuild finds its slide by id as well.
- **A failed rebuild shows in the browser.** The page used to keep the last
  good build in silence while only the terminal said why. A banner now says
  “The rebuild failed” with the first line of the error and that the page
  still shows the last good build – in the cockpit, in the two documents, and
  in the projection only while no cockpit is attached. The next good build
  takes it away. A page opened while the source is broken says so too. The
  documents hear only that the build failed, not the reason, which can quote
  `source.md`; a projection or cockpit without the diagram editor carries a
  second secret of its own for the reason, one that lets it do nothing else.
- **A cockpit with no projection says so, and opens one.** `speaker.html`
  opened on its own showed a green “● live”, `S` did nothing there, and `B`
  answered “projection blanked” with no projection to blank. The footer's
  light now reads “○ no projection” until a projection answers, and again
  when it is closed or goes to another page; a click on it, or `S`, opens
  `audience.html` in a window of its own, which then follows the cockpit.
  The same `S` is the way back from a projection closed by mistake: the new
  window attaches to the running cockpit, whose clock, freeze and cue cards
  stay as they were. Before, the way back was to open the projection by hand
  and press `S` there, which opened a second cockpit with its clock at 0:00
  while the first drove nothing; such a projection now says that a cockpit is
  open and where to press, and a second `S` opens another one anyway (in
  Chrome and Safari; Firefox keeps the storage this reads apart per file).
  Without a projection, `B` blanks nothing and says so, and `W`, `D` and a
  shown address say so too. A projection reloaded under a live cockpit is
  given the cockpit's slide within about a second instead of at the next
  press.
- **A slide commented out with `<!-- … -->` no longer takes every later slide
  with it.** A heading inside a multi-line HTML comment opened a chunk, the
  `-->` landed in the next slide's paragraph as `--&gt;`, and the browser's
  comment never closed: every slide after it, the chrome and the runtime were
  gone from all four views, with exit 0 and a clean lint. A multi-line
  comment is now taken out of the deck whole, in the build and the linter
  alike – no heading, `---`, directive or note inside it is structure, and
  none of its text is shipped in the page source. It leaves a blank line
  where it stood; text after the `-->` on its closing line stays. A comment
  never closed is refused (`unclosed-comment`), the way an open code fence
  is. A comment on one line is untouched.
- **A `> note:` inside `::: cards` / `::: rows` is a speaker note.** The
  row's body was captured before the note reader saw the line, so the note
  was a blockquote on the projection and in print, and missing from the
  cockpit. It is peeled off the row as one in an overlay or a pane is, and
  filed on the segment the row stands in; a `> annot:` likewise. The linter
  now reads a heading inside a card row as the row's text, as the build
  always did, rather than reporting an unclosed row the build never saw.
- A card row's automatic size no longer counts a nested bullet's wrapped
  second line as words of the card's head: `- **Playwright**` over a detail
  bullet broken across two source lines came out a size smaller than the
  same bullet on one line. Every line of a nested item is the detail now,
  numbered sub-items included.
- The cockpit's `P` and its palette row are covered by the check the
  projection makes before opening `print.html`: with the file gone they show
  the notice in the cockpit and open nothing. The cockpit always ran the
  projection's command; what it lacked was the build's list of missing
  views, which a `speaker.html` built without `print.html` beside it now
  carries too, for a page that cannot ask.
- A slide whose picture loads after the camera has framed it is framed
  again. An image far down the column has no height until the browser
  fetches it, so a slide reached by a long jump was centred without its
  picture and then stood off the bottom of a frame it fits – 170 px on a
  791 px slide at 1600x900, which `--check-fit` reported against a chunk
  that had nothing wrong with it. Under auto-fit the type is solved again
  as well.

### Security

- **A PDF export in the desktop builder no longer lets a deck's script read
  the disk.** In Electron a page opened from disk may `fetch()` any other
  file, a key in a dot-folder one `../` loop away included, and a deck's own
  `<script>` could write what it read into the PDF. The export window's
  session now answers `file:` itself and lets through only what the build may
  read for that lecture; the rest is answered with nothing and named in the
  export's report. `npm run confine` in `desktop/` checks it in a real
  Electron.
- **The command line's PDF exports and `--frames`, `--check-fit` and
  `--squint` load only the lecture's own files.** Chromium will not let a page
  opened from disk read another file, but it shows one: an
  `<iframe src="../../secret.txt">`, or the folder above drawn as a listing
  with the user's name in its path, landed in the PDF's text and in the
  frame's picture. A `file:` request outside what `--serve` would answer for
  the lecture is now refused and named. The rule is one file,
  `local-files.mjs`, which the build, `--serve`, both PDF drivers and the
  probes share.
- **A `source.md` directly in the home folder, or at the top of a disk, reads
  from its `assets/` and `fonts/` only**, and the build says so once. Before,
  its asset root was the folder above – every account's home – and a picture
  in a neighbouring account was inlined. `lint.js` mirrors the rule, and
  `--serve` answers such a lecture's four views, `assets/`, `fonts/` and
  `videos/` and nothing else of it.
- **`lint.js` prints what it quotes from the source through the build's
  terminal guard.** A class token carrying a clear-screen and a title change
  reached the terminal raw and could print a clean result over the real
  errors of a deck someone sent – and the linter is the first look
  `SECURITY.md` recommends.
- **`--serve` sends `Content-Security-Policy: frame-ancestors 'self'`,
  `X-Content-Type-Options: nosniff` and `Cross-Origin-Resource-Policy:
  same-origin`** with every answer, so no other site can frame the cockpit or
  load a picture from it to learn that it exists. No `Referrer-Policy`: an
  embed sets its own, because YouTube refuses to play without a Referer.
- **`ws` 8.22.0 and `js-yaml` 3.15.2 in the lockfile**, both within their
  existing ranges: `ws` 8.20.0 carried a memory exhaustion from tiny fragments
  and an uninitialised memory disclosure (GHSA-96hv-2xvq-fx4p,
  GHSA-58qx-3vcg-4xpx), and the watch socket accepts origin `null` before the
  nonce; `js-yaml` 3.14.2 carried quadratic-CPU advisories a frontmatter
  block could reach. `katex` stays at 0.18.0 for now: its advisory needs
  prototype pollution that already exists, and a KaTeX update moves the
  tracked views.

## [2.0.0]

### Breaking

A `source.md` that built under 1.0.0 may stop building, or build
differently, for one of these reasons. Each line links to the section that
holds the full entry.

- A lecture reads files only from its own folder and the folder one level up
  – never from a dot-folder, never through a link to a different kind of
  file. ([Security](#security))
- `<!-- linter: ignore … -->` silences warnings only, never an error.
  ([Security](#security))
- Every `---` is a beat: a segment with nothing in it is no longer dropped,
  so a slide can take one click more. ([Added](#added))
- Directives nested in combinations that used to render wrong with exit 0
  (`::: expand` inside `::: cols`, `::: cols` inside `::: overlay`, a
  directive inside `::: cards` …) are refused. ([Added](#added))
- A directive before the first heading is refused; 1.0.0 dropped it without
  a word. ([Added](#added))
- A code fence is what CommonMark says it is, in the build, the reveal split
  and the linter. ([Changed](#changed))
- A code fence still open at the end of the file is refused.
  ([Changed](#changed))
- A `::: cols`, `::: side`, `::: slide`, `::: script`, `::: marginalia` or
  `::: embed` left open is refused. ([Changed](#changed))
- A trailing `---` is a beat whether or not a blank line follows it.
  ([Changed](#changed))
- A directive line the build cannot read (`::: cols 4`, `::: backdrop
  {.blur}` with no picture) is refused; 1.0.0 printed it on the slide.
  ([Changed](#changed))
- Every Markdown spelling of a picture is weighed against the 2 MB cap.
  ([Changed](#changed))
- `fonts:` takes the four roles or the word `none`. ([Changed](#changed))
- An `{#id}` may not be the key a chunk without an id gets by position
  (`c<column>-<chunk>`). ([Changed](#changed))
- An `{#id}` may not start with `psiINT-`. ([Changed](#changed))
- A chunk heading's `{…}` tail refuses a token without a sigil
  (`{wide #id}`, which 1.0.0 dropped) and two answers to one slot (where
  1.0.0 let the last win). ([Changed](#changed))
- `slide-numbers` defaults to `horizontal`; the 1.0.0 rendering is
  `slide-numbers: vertical`. ([Changed](#changed))
- Building needs Node 22 or newer; Node 20 is no longer supported.
  ([Changed](#changed))

### Highlights

- `::: draw`: figures written in the lecture source, compiled to inline SVG
  at build time, with `step` blocks as beats, and a graphical editor in the
  live views.
- Slide decoration: `cover:` compositions, `## closing:`, `## outline:`,
  section dividers with content, `::: backdrop`, `::: overlay`, `::: dock`,
  `::: cards` and `::: rows`.
- A desktop builder (`desktop/`) for authors who do not use a terminal: it
  opens a `source.md`, builds on every save and opens the four views.
- PDF export: `--slides-pdf`, `--print-pdf` and `--print-notes-pdf`, and the
  same three exports in the desktop builder.
- The cockpit: cue cards (`K`), a live demo on the projection (`D`), go to a
  slide by number (`G`), fullscreen from the cockpit (`W`), and an optional
  live prompter (`--prompter`).
- Every key in the `?` panel, searchable and runnable (`Cmd-K`), and a start
  menu on the projection before the talk starts.
- The two documents have reader tools: a contents sidebar, highlights with
  notes, export and import; `::: pulse` adds self-test questions.
- Type and language: a per-lecture font roster, a `display` face for covers
  and dividers, the `style:` block, `transition:`, and `lang:` with `labels:`
  for the words the build writes itself.
- Checks: `--check-fit`, `--squint` and `--frames` against the built
  projection, and the zero-dependency gates in `test/gates/`.
- A source someone sent you can no longer run code during the build or copy
  files from elsewhere on the computer into the HTML.
  ([Security](#security))

### Security

Running `node build.js` on a `source.md` someone sent you could run code or
copy files from elsewhere on your computer into the HTML files. Four fixes,
one of them a **breaking change to the source format**:

- **Breaking: a lecture reads its pictures and other files from its own
  folder and the folder one level up, and from nowhere else.** A path such as
  `../../x.png`, and a symbolic link that leads out of that folder, used to be
  read and inlined into the HTML as a `data:` URI. A link in `assets/`
  pointing at a private key put the key in a page the author then sent on.
  The rule applies after links are resolved and covers each file `node
  build.js` reads: `![](…)`, a `::: draw` `image`, a `::: backdrop`,
  `cover-image:`, `closing-image:`, a clip, and a face in `fonts/`. A lecture
  that breaks it stops `node build.js` before any of the four files is
  written, and the message names the folder it may read from; the linter
  reports `asset-outside-root` as an error. The folder one level up is
  allowed so that lectures side by side can keep sharing a folder of pictures
  (`../shared/assets/logo.png`). When the folder above is the home folder or
  the top of a disk, only the lecture's own folder is allowed and the message
  says so, since a lecture unpacked at `~/talk` could otherwise read
  `~/anything`. Nothing is read from a folder whose name starts with a dot
  (`.ssh`, `.git`, `.config`, `.env` …), inside the lecture's folder too
  (`assets/.hidden/x.png` is refused). No lecture in this repository or in the
  content repository reads further out or from a dot-folder.
- **The settings block at the top of `source.md` (the frontmatter) is YAML
  only.** Its parser chooses a language from the word after the opening
  `---`, and `---js` ran the block through `eval` inside `node build.js`. Any
  word other than `yaml` or `yml` now stops the command, and the linter
  reports `frontmatter-language`. The parser is also given engines for
  JavaScript and CoffeeScript that refuse, so the block is refused even if
  the two ever read the opening line differently.
- **A file is never written through a link.** A folder that arrived with
  `print.html` linked to the reader's shell profile had `node build.js`
  overwrite the profile. The four HTML files, `squint.txt`, the `--frames`
  pictures, a clip copied into `videos/`, a picture the editor uploads and the
  prompter's prompt file are now written under a new name and renamed into
  place, which replaces a link and leaves its target alone. The prompter's
  log, the one file appended to, refuses a link at its path (and the prompter
  says once that this run keeps no log for a debrief); `videos/` and
  `frames/` are refused when they are links.
- **`--optimize-images` converts only files inside the lecture's own folder.**
  It replaces and deletes files, and it used to follow a reference anywhere.
  A picture one level up is listed as shared and left alone, and one further
  out is listed as refused. With ImageMagick as the encoder, the input format
  is now named from the file's extension (`png:`, `jpeg:`, `webp:`), so a
  `.png` that is really an SVG or MVG script can no longer tell ImageMagick to
  read another file into the picture. The output is named `webp:` too, which
  fixes a second bug: the temporary name ends in `.tmp`, and ImageMagick wrote
  the input's own format into it, so a conversion with `magick` produced PNG
  bytes under a `.webp` name.

A second set of fixes concerns the programs `--watch`, `--serve` and
`--prompter` leave running on your computer while you work. Any web page open
in the same browser could reach them at 127.0.0.1:

- **`--serve` answers only to its own name, and only with what a view can
  ask for.** A page that points its own host name at 127.0.0.1 (DNS
  rebinding) could read `speaker.html` – and with it the secret for the
  `--watch` connection – as well as `source.md`, the prompter's transcript and
  a `.env` beside the lecture. A request is now refused (403) unless its
  `Host` is `localhost`, `127.0.0.1` or `[::1]` with the server's own port.
  The server answers only for the views, pictures, clips, faces, stylesheets,
  scripts and PDFs: never below a name starting with a dot, never a
  `prompter-*` or `souffleuse-*` file, and never `source.md`, which no view
  reads. A file of any other kind in the lecture's folder is no longer served.
- **The `--watch` connection takes a page opened from disk or delivered by
  `--serve`, and no other.** It used to accept any web page, with the secret
  as the only guard on writing, so a page without the secret could still hear
  every reload and the message of every failed rebuild, which quotes the
  source. A connection from any other page is now refused; why a rebuild
  failed goes only to a view that has shown the secret; a message over 4 MB
  is refused before it is read and no longer stops `--watch`.
- **The two documents carry no secret.** Under `--watch`, `print.html` and
  `print-notes.html` held the same secret as the live views, which lets a
  page write to `source.md`, and they are the files an author hands on. They
  now carry the reload and nothing that can send.
- **The editor's picture list and upload stay inside the lecture.** The list
  of `assets/` named a link that leads out of the allowed folders, with the
  size of the file it points to; it now leaves out, unread, each name `node
  build.js` would refuse. An upload into an `assets/` that is itself a link is
  refused, since the file would land wherever the link points.
- **A link in `assets/` is read only when its target is the kind of file its
  name says** – a picture, a clip or a face. `assets/pic.png` pointing at a
  PDF, a key or a note inside the lecture's folder was inlined into the page
  as a picture, bytes and all. `node build.js` now refuses it, and the linter
  reports it under `asset-outside-root`.
- **The prompter keeps its key to itself.** A key with a space or a line
  break in it made the HTTP client throw an error quoting the header, and the
  key went to the log, the terminal, the cockpit's badge and `--events`. A
  key that is not printable ASCII is now refused at start, in words that do
  not contain it, and the key is removed from every string the prompter
  writes anywhere, whatever produced it. The transcript and the prompt file
  are written readable by their owner alone. A base URL that is neither
  `https` nor on this computer gets a warning at start.
- **The prompter spends what a talk needs, and no more.** A segment of heard
  speech is cut to 2,000 characters, and the newest one in the model's window
  is also cut to the window's word limit; a page could hand the model a
  megabyte per call. The seconds a segment claims to have been spoken in are
  held to the wall clock since the one before it, so a page cannot claim a
  minute of speech per message and earn a call per message. A new key,
  `prompter: {calls-per-hour}` (default 360, one per ten seconds, the lowest
  `cadence` allows), caps the calls in any hour; once they are spent, the
  prompter says so on the badge and stays quiet until the hour frees up. A
  call that times out now counts towards the five failures after which the
  prompter gives up.
- **Nothing from a model reaches the terminal as a control character.** A
  hint or a card containing one is refused (logged as `garbage`), and every
  line the prompter prints, `--prompter-replay` included, has control
  characters and bidi overrides replaced by spaces.
- **The privacy wording said something false.** “No audio is sent” and, for
  a dry run, “nothing leaves this machine” were written in the README, the
  project site, the terminal banners, the help and the cockpit's first toast.
  The prompter sends no audio, but Chrome's speech recognition sends the
  audio to Google unless it runs on the device, in a dry run too. Each of
  those places now says so, and the toast is worded for the run it is shown
  in: on-device or not, dry or not.

A third set concerns the two live views while a talk runs:

- **The projection and the cockpit listen only to each other.** Opened from
  disk, both identify themselves to other windows as `null` (their origin),
  and so does any restricted (sandboxed) frame, including one inside an
  embedded video player. Such a frame could send messages to the projection
  and be taken for the cockpit: it could blank the projection, put an address
  and QR code of its choosing on it, and send an edited figure whose markup
  ran script there. A message is now accepted only from the window that
  opened this one, a window this one opened, or the one already connected.
  The cockpit still reconnects after either window reloads.
- **An edited figure that arrives as markup keeps only what a figure is made
  of.** Under `editor: speaker` the cockpit sends the projection its edits
  compiled, and the projection used to strip event handlers and
  `javascript:` addresses from them and keep everything else, a
  `<foreignObject>` with a frame in it included. It now keeps a fixed list of
  SVG elements and attributes – what the figure compiler emits plus the
  static drawing vocabulary a vector asset may carry – and a stylesheet only
  where it styles an image inside the figure. It first reads the markup in a
  place where nothing in it can load or run. No figure in this repository
  changes.
- **A `--watch` projection carries the secret only when it can write.** It
  carried it even when the diagram editor was not included in it (`editor:
  speaker` or `none`, or a lecture without a figure), so the window on the
  projector held what lets a page change `source.md`. It now gets the reload
  alone, as the two documents do. The cockpit does the same when it has
  neither the editor nor the prompter.

A fourth set closes what a review of the whole repository found before the
tag:

- **A PDF export keeps WebRTC and a worker's sockets off the network.** The
  export refused every `http`, `https`, `ws` and `wss` request a page made,
  but a deck script could still send STUN over UDP from an
  `RTCPeerConnection`, from the command line and from the desktop builder,
  and on the command line open a WebSocket from a Worker. The browser the
  export starts now sends every connection to a proxy that does not exist
  and lets WebRTC use no UDP outside it.
- **`--frames` writes only into its folder.** It named each picture after
  the chunk id it read from the running projection, which the deck's own
  scripts can change: an id of `../../../x` wrote pictures two folders above
  the lecture. Characters other than letters, digits, `_` and `-` in that
  part of the name are now replaced by `_`.
- **What `node build.js` prints is text, and nothing else.** Its messages
  quote the source – a heading in an error, a folder or file name in a note –
  and an escape sequence written there reached the terminal raw:
  `## bogus: A ESC]0;PWNED BEL` retitled the terminal window, and the same
  kind of sequence can write the clipboard. Every control character other
  than a line break or a tab, and the characters that reverse the direction
  of text, are now printed as spaces, in every line the build writes.
- **The desktop builder cannot be steered by a line that looks like an
  event.** Under `--events`, a lecture folder or font file whose name held a
  line break followed by `{"type":"serving",…}` printed a line the app took
  for an event, and the app then opened the views at a foreign address; a
  forged `watching` line moved the file “Open source” opens. Under
  `--events`, a printed line that starts with a brace is now indented by a
  space, so only an event can start one; the app takes a `serving` address
  only when it is `http` on this computer, and keeps the lecture it opened
  whatever a `watching` line says.
- **`source.md` is not written through a link either.** The rule above
  covered every file the build makes, but `--integrate-annotations`,
  `--optimize-images` and the diagram editor wrote `source.md` in place, so a
  folder whose `source.md` linked to the reader's shell profile had the
  profile rewritten. The three now write under a new name and rename it into
  place, keeping the file's permissions. A `source.md` that is a link is
  replaced by a file, and the build says so: an author who linked it on
  purpose finds the change in the lecture's folder, not in the file the link
  pointed to.
- **The linter checks the faces in `fonts/`.** `node build.js` refused a
  face in `fonts/` that links out of the lecture's folder and the folder
  above, while `node lint.js` passed the deck. The linter now reports it as
  `asset-outside-root` on the `fonts:` line that names the family.
- **Breaking for the linter: `<!-- linter: ignore … -->` silences warnings
  only.** It silenced errors too, so a deck someone sent could carry
  `ignore asset-outside-root` or `ignore frontmatter-language` and pass the
  linter as a pre-commit gate while `node build.js` refused it. An error is
  now reported whatever the comment says. No lecture in this repository or
  in the content repository ignores an error.
- **The live prompter's call rate is measured on the computer's own clock.**
  A page holding the cockpit's token could stamp each slide change eight
  seconds after the last and each sentence with a second of speech, and got
  a call to the model per message: 78 in 20 seconds in a dry run, bounded
  only by `calls-per-hour`. The eight seconds between two slide calls and the
  speech counted towards `cadence` are now held to the seconds that actually
  passed in `node build.js`, and setting the cockpit's clock back and forth
  no longer makes a call count as the first of the run, which waits for
  nothing.
- **What a page sends the prompter reaches its log cut short.** A slide id,
  a hint id, how a hint was sent away and the name of the speech recogniser
  are cut to 200 characters, a language tag to 35; one message used to put a
  hundred kilobytes on a line of `prompter-*.jsonl`.

### Added

- **The `?` panel is a command palette in both live views.** `Cmd-K` (or
  `Ctrl-K`) opens it with the search field focused. A row that stands for one
  command can be run from the panel: typing selects the first such row, `↑`
  and `↓` move the selection, and `Enter` or a click runs it – exactly as its
  key would, so in the cockpit `W` from the panel still arms the projection.
  Rows that describe a gesture or a key with a special meaning cannot be
  selected, and they stand after all the rows that can, muted, under a line
  of their own – so `↓` always moves to the row right under the selection,
  `PageUp` and `PageDown` move by a panel, and the selection stops at either
  end. The panel is one column, filtered or not, and keeps one size while you
  type; the rows scroll inside it. While the field has text, the matches keep
  that split – the runnable rows first, then the rows for reference – best
  match first within each half (a key, then a command's own name, then a
  description), with the section each comes from at the end of its line.
  `Shift-C F A L` and `+ - 0` are one line per command, so each can be
  picked and run.
- **A start menu on the projection, before the talk starts.** Beside the `?`
  button in `audience.html`: *Fullscreen*, *Speaker cockpit* and *Print view*
  with their keys (`W`, `S`, `P`), for someone who does not know the keys
  yet. It is only there on the first slide of a freshly opened page, and the
  first move from either window, `W` or fullscreen takes it away until the
  page is opened again. The `‹` beside it puts it away for good on this
  browser. Whenever it is gone – by a move or by `‹` – a small `›` beside the
  `?` button brings it back on any slide and forgets the `‹`. It is never in the cockpit, the two
  documents, a PDF or the `--frames` pictures. A projection built without
  `speaker.html` or `print.html` beside it offers no entry for the missing
  view, and `S` or `P` then says the file is not there instead of opening a
  broken window – whether the build found it missing (`--audience-only` into
  an empty folder) or the page does when it is opened: an `audience.html`
  sent on alone, opened from disk in Chrome, Firefox or Safari, or served.
  The page's answer wins over the build's: a view a later partial build put
  beside it (`--speaker-only`, `--print-only`) is found and offered.
- **The `?` panel in both live views has a search field.** It has the focus
  when the panel opens, and typing filters the rows by key and by what the key
  does: every word has to match, case and accents are ignored, and a single
  character finds keys only, so `b` finds the `B` row. While the field has the
  focus, letters typed there do not reach the slide keys – `b` does not blank
  the projection. `Esc` empties the field, a second `Esc` closes the panel.
  The placeholder and the line shown when nothing matches follow `lang:`
  (English and German; `labels:` keys `help-search` and `help-none`).
- **Every key the live views answer is now listed in the `?` panel.** Missing
  until now: `N` (an annotation) in the audience view, `Shift-W` (fullscreen
  for the cockpit's own window) in the cockpit, `Backspace` in the `G` prompt,
  clicking the column bar along the top of the cockpit, and in the diagram
  editor's section `Backspace` (delete), `Shift-F` (the frames the other way
  round) and `?`. A new gate, `help-keys`, reads the key handlers and fails on
  a key with no row.
- **`.` blanks the projection, as `B` does**, in both live views. It is the
  key many presenter remotes send for their black-screen button. Nothing else
  in the two views answered it; the diagram editor's `.` (next figure) is
  unchanged, because the editor handles its keys before the slide's.

- **`--slides-pdf`: a PDF slide deck, one page per presentation state.** The
  export drives `audience.html` through every state a lecturer would step
  through and prints each one as a page, so a figure that arrives in four beats
  is four pages and a chunk with no beats is one. Section dividers, the cover
  and the closing slide are in it; expansions, annotations, the QR buttons and
  every piece of live chrome are not. It is the fallback for a room where the
  HTML will not run, and a classic deck to hand on – it does not replace
  `print.html` and `print-notes.html`, which are documents.

  ```
  node build.js <source.md> --slides-pdf
  node build.js <source.md> --slides-pdf --pdf-beats=final   # one page per chunk
  node build.js <source.md> --slides-pdf --pdf-size=16:10    # default 16:9
  node build.js <source.md> --slides-pdf --pdf-out=<path>
  ```

  **The order of the beats is not reimplemented.** It has one definition, in the
  audience runtime, and the export calls it through a ten-line `window.psiExport`
  hook that ships in the two live views and changes no behaviour. The export can
  therefore not be wrong about the order – only about the rendering.

  **Every chunk is sized to the page, and never enlarged past 1.35.** In a hall
  a chunk taller than the frame is *panned*, the camera pinning its head and
  following its foot down, and a sheet of paper cannot pan; auto-fit is the
  mechanism that already forces a chunk into the frame, so the export turns it
  on whatever the frontmatter says. But the live view's ceiling of 2.2 is right
  for a room and wrong for a document: a slide holding four words should fill
  the hall, and printed it makes the type jump by a factor of 3.7 between
  neighbouring pages. Measured over the five lectures, 75% of `python-intro`'s
  states and 63% of `decoration`'s sat above 1.6 while `network-security`'s
  median was 0.95. The ceiling is now 1.35 – the runtime's own default zoom, so
  the rule states itself: a page is at most as large as a slide nobody fitted,
  and smaller when it has to be. Where even the 0.6 floor is not enough the page
  is printed anyway, visibly cut, and the export names the chunk and the beat.

  **`--pdf-zoom-max=<n>` moves that ceiling**, because the two things an author
  wants of it pull against each other and neither is wrong: a low ceiling keeps
  the type even across the whole document, a high one fills each page. Measured
  on `network-security` under `--pdf-collapse=topic-bold`, the median page fill
  is 85% at 1.35, 90% at 1.6 and 92% at 2.2.

  **`--pdf-zoom=<n>` turns the fitting off** and holds every page at one zoom,
  reporting what runs off it. It is an option and not the default because the
  measurement says so: at a fixed 1.35, 85% of `network-security`'s pages and
  67% of the diagram lecture's would be cut. For a deck whose slides are alike
  it is the better answer, and for one whose slides are not it tells you, once,
  rather than page by page.

  **The export reaches no network.** HTTP(S) is routed to nothing before the
  page is even opened, because arriving at a chunk sets a hosted player's
  `iframe.src` and the live view only intercepts YouTube under `file://`. What
  was refused is counted and reported by origin. A hosted embed prints as a card
  carrying the address the lecture already writes out; a video prints its frame
  0, or a placeholder when the codec or the origin will not allow the grab.

  Text, code and `::: draw` stay vectors – selectable, searchable, and
  extractable with `pdftotext`; no page is a raster. The bundled variable fonts
  embed as Type 3 rather than as a shared subset, which is accepted for this
  version: measured over the five lectures in the repository the decks run 31 to
  50 KB a page, 1.7 to 4.8 MB in total, in 3.7 to 37 seconds.

  `playwright-core` moves to **optional** dependencies and `build.js` loads the
  exporter through one `await import()` behind the flag, so an install without a
  browser binding builds every HTML target exactly as before and refuses only
  this one, by name.

- **`--print-pdf` and `--print-notes-pdf`: the two documents as PDF.**
  `print.html` becomes `print.pdf` and `print-notes.html` becomes
  `print-notes.pdf`, beside `source.md`. What they add over printing from a
  browser is what the slide export already promises: the same file on each
  machine with the same build, no print dialog, no browser header or footer,
  and no network. The page is the view's own: A4, its margins and its page
  number, printed on `print` media. The export waits for the fonts and for
  every picture to decode, and reports a picture that did not load, a link to
  a chunk that is not in the document and any request it refused, as the slide
  export does.

  ```
  node build.js <source.md> --print-pdf
  node build.js <source.md> --print-notes-pdf
  node build.js <source.md> --slides-pdf --print-pdf --print-notes-pdf   # one browser
  ```

  Any of the three PDF flags combine, and Chromium starts once for all of
  them. Each rebuilds the view it prints and ignores `--print-only` and its
  siblings, because an export of a stale view is worse than none. The page
  count is read out of the finished file, since a document's pagination is
  the browser's and no page script knows it.

  **A `::: pulse` question prints with its answer**, as it does when a reader
  prints the document from a browser, and without the widget's buttons or the
  reader's standing. The export sends nothing to the Pulse server: it starts
  from empty browser storage, so there is no sign-in to send with. A self-test
  sheet without answers is not an export option; if it comes, it comes as a
  setting of the document, so a browser's print gets it too.

- **The PDF export's policy is a module of its own, `pdf-core.mjs`.** Which
  states become pages, what the print DOM is, every diagnostic, the option
  checks and the order in which a browser is asked for anything moved out of
  `pdf-export.mjs` into a file with no imports, so that a second browser can
  drive the same text: the desktop builder prints with Electron's own
  Chromium, and the command line keeps Playwright. `pdf-export.mjs` is now the
  Playwright half – finding a browser, launching it once, writing the file.
  The output of `--slides-pdf` did not change: page count, text and messages
  were compared before and after on the test deck and on `network-security`.
  A new gate, `pdf-core`, holds the order with a fake browser that records
  what it is asked, and `--pdf-size=constructor`, which used to be accepted
  with no size, is refused. Both drivers now refuse WebSockets as well as
  http(s), because a page built under `--watch` carries the reload socket and
  would otherwise reload in the middle of an export; that socket, refused, is
  not reported.

- **The desktop builder exports the three PDFs** (builder 0.1.4,
  a pre-release). “Export as PDF…”, beside the button that opens `source.md`
  and in the File menu, opens a sheet: the presentation, the handout or the
  handout with notes, and for the presentation whether the slides carry the
  slide text or the full text. The save dialog proposes the name the command
  line uses, beside `source.md`, and the file is the one the command line
  would write – the app drives `pdf-core.mjs` through its own Chromium, so it
  needs no Chrome and no `playwright-core` and adds nothing to the package
  beyond two small files. The slide export defaults to the slide text, where
  `--slides-pdf` follows the lecture's own setting unless `--pdf-collapse`
  says otherwise. The export uses the last build that worked; with automatic
  building off and `source.md` changed, it builds first. It never runs on a
  save, and it runs in a hidden, sandboxed window with empty storage that
  refuses every network request and cannot navigate. The result stands on a
  line of its own under the build's sentence, with the page count, *Open PDF*,
  *Show in folder* and the export's diagnostics. The desktop smoke test now
  ends by exporting the same lecture on the command line and comparing the
  three PDFs page by page – page count, text and, for the slides, the chunk
  and beat on every page.

- **Self-test questions in the documents (`::: pulse`).** A block of a
  question, a line that is exactly `---` and an answer, both Markdown, becomes
  a question in `print.html` and `print-notes.html` that the reader answers by
  revealing the answer and saying whether they knew it; the projection and the
  cockpit never show it. The widget is Pulse Embed v2 of the University of
  Bamberg, inlined into the two documents that carry a question
  (`pulse-embed.js`, a verbatim copy), so a document still opens from disk and
  sends nothing anywhere: answers stay in the browser until the reader signs
  in with an email address, after which Pulse mails the questions back at
  growing intervals. The key a question is filed under is the chunk's id, or
  `::: pulse {#key}` for a second one on a chunk; the lecture's title is the
  page. Two or more questions on one chunk are a deck: on screen one at a
  time, "Question 2 of 3" above it and a button to the next, the ones due
  first; printed, every question stands under the one before, answers
  included. Printed on paper, question and answer stand one under the other. The
  linter mirrors the build's refusals: `bad-pulse`, `bad-pulse-split`,
  `directive-in-pulse`, `duplicate-pulse-key`, `note-in-pulse` and `pulse-on-cover`, plus the
  aside rules `::: footnote` already has. A document without a question carries
  neither the widget nor its stylesheet; the reader's highlights skip a
  question, since its text changes as it is answered.
- **`--frames [DIR]`** writes every state of the projection as a PNG at
  1600x900 with contact sheets of eight – the review `--check-fit`
  (geometry) and `--squint` (text) cannot do.
- **`statement:`** – a chunk type for a slide that is a few lines of large
  type: the heading is the first line, each paragraph another at the same
  size in ink colour, `---` between them for beats.
- **`G` goes to a slide by the number in its corner**: digits, Backspace,
  Escape, Enter; a number the deck does not have shakes the prompt and
  keeps the digits. The jump goes the way a contents click goes, so the
  cockpit and the projection stay in step.
- **Breaking: every `---` is a beat.** An empty segment used to be dropped silently,
  so a question slide written heading, `---`, body opened with its body, a
  `> note: from 1` never fired, and a `---` before a `::: footnote` or a
  `> note:` bought no click. The source's count is the deck's count now;
  an empty segment paints nothing new and a footnote, a note, a backdrop
  place or an overlay `from` rides it. `lint.js` counts beats the way the
  build does and warns `empty-beat` for a `---` nothing rides. A chunk
  that ends with a `---` and nothing after it keeps its chunk notes on beat
  1: the cue cards treat the notes of a chunk as the chunk's when they all
  stand in its last segment **with words in it**, so the trailing empty
  segment does not move them to the last click, while a note standing alone
  behind a `---` is said on the beat that separator opens. A cover slide is
  the one exception in both files: `renderTitleChunk` draws a `title:` or
  `closing:` chunk from `body`, which is the segments joined, so a `---`
  there leaves no rule, no segment and no click. `lint.js` counted its
  position all the same and told an author a `> note: from 1` on a cover
  would fire; a cover's beats are now what its composition draws with the
  body – a `.beat-mark` below the top level, a figure's `step` blocks.
- **A `[Klick …]` line in a speaker note is a beat.** A bracketed direction
  whose first word is `Klick`, `Click` or `>` ends the cue card and files
  what follows one press later, the arithmetic `> note: from N` does by
  number; the words after its colon title the card. `[Pause …]` stays a
  direction. `note-advance-beyond` warns when a block's clicks outrun the
  chunk's beats.
- **`W` puts the projection into fullscreen** (the browser's own, no
  address bar); `Shift-W` fills the window the key is pressed in. A press in
  the cockpit is forwarded, and because a browser refuses a fullscreen
  request that no gesture in the receiving window started, the projection
  arms and takes the next click anywhere, with a one-line hint that lapses
  after 20 s. Leaving needs no gesture. Also on the touch palette.
- **`transition: pan | cut | fade`** – a viewer default for what a slide
  change looks like. `pan` is today's camera glide; `cut` lands with no
  motion; `fade` dips through the paper over 260 ms. Under `cut` and `fade`
  the neighbours are hidden unless the author wrote `dim`.
- **`note-button: on | off`** hides the projection's `+ note` button
  (`N` still opens an annotation), and `M` toggles it live from either
  window. **`neighbours: dim | hidden`** takes the faint previous and next
  slide off the frame for a keynote.
- **Speaker notes under a `#` heading belong to that divider**; they used
  to move silently to the next chunk. **`# Heading {.stack}`** puts a
  divider's figure under the heading at full width instead of beside it.
- **`::: draw`:** `anchor tl|top|tr|left|center|right|bl|bottom|br` on a
  placement, `zone name at X,Y w W h H "Label"` for a fixed area children
  stand in, `unheaded` on a `table`, a row height that follows `.large`,
  `.bare` with `.dashed` refused (it drew nothing), and `_` / `^` inside a
  word left literal so `hausarbeit_final.pdf` is drawn as typed.
- **`--optimize-images` sees `::: backdrop`, `cover-image:` and
  `closing-image:`**, downscales a photograph to 2560 px when WebP q92
  alone leaves it over the cap, and reports per asset.
- `lint.js`: `bad-section-stack`, and `oversized-asset` on frontmatter
  images.
- **`{.figure-type-60}` … `{.figure-type-160}`** answer `style: {figure-type}`
  for one chunk. `--check-fit` prints the deck's median settled body type
  and names every figure slide more than 15% under that, with what answers its
  case: less in the drawing or `frame WxH` for a figure over its canvas,
  `{.figure-type-N}` for one that has no canvas, and the rest of the slide
  where the figure fits.
- **`# Heading {.stack .bare}`**: a stacked divider gets the `.full` measure
  and `.bare` takes its heading off the slide while TOC, outline, cockpit
  and search keep it.
- `--check-fit` lists every chunk taller than the frame by name.

- **Inline code in running text is now spaced and sized against the prose
  face, and `style: {code: plain}` is the way back.** A monospaced space is
  about 0.55 em where the prose word space is about 0.25, so a span of more
  than one token used to open a hole in the sentence – the gap inside
  `async def` wider than the gaps around it, which reads to a room as three
  words where two were written. And the mono's x-height is the larger of the
  two – JetBrains Mono 0.550 against Literata's 0.507 – so at one font-size
  the code shouted inside its own sentence. The new key answers both:
  `spaced`, the default, widens the gaps around a multi-token span and pulls
  the ones inside it in (a single token is left alone – it has no inner gap,
  and a margin on one would indent the line it opens), and sizes the face at
  `0.96 × xHeight(prose) / xHeight(mono)`, computed per deck from the
  measured roster. `tint` puts a quiet ground behind every span instead,
  padded left and right only. `plain` puts the span back to the flat `0.92em`
  the tool drew before.

  **This is the one `style:` default that moves an existing deck's
  rendering**, which is why `plain` is listed in the 1.0.0 recipe in the
  appearance skill. A face supplied from `fonts/`, and anything under
  `fonts: none`, carries no measurement: that pairing keeps `0.92em` and the
  build says so in one `[fonts]` line rather than guessing.

- **`style: {print-neutrals: …}` answers for the page what `neutrals` answers
  for the wall, and `light-orange` clears 4.5:1.** The two grounds are not the
  same ground: print's palette is warm already (`#fafaf7` paper, `#8b2e00`
  accent) where the live one is cool at chroma 0, so a deck can reasonably
  want the page warm and the projection cool, or the reverse, and one key
  could say only one of those. The new key takes the same four words and its
  default is a deferral rather than a value – `''` is seeded and no written
  value can produce it, so an unset key stays distinguishable from all four
  and `printNeutrals()` is the one step that resolves it, exactly as
  `printSlideNums()` does for the numbering. Writing `neutrals: warm` alone
  therefore still warms both. Each stylesheet reads its own attribute, so
  neither view can answer the other's key.

  `light-orange` goes from `oklch(0.58 0.17 60)` to `0.54`. Measured against
  the paper it was 4.23:1, the only one of the four accents under 4.5, and
  the accent does land in prose because a bold phrase can be set in it – the
  other three are 8.66, 5.99 and 4.67. 0.56 clears the line at 4.57 and 0.54
  at 4.96; the wider margin is the one worth taking on a projector, where the
  room's light is the variable nobody measured. `DG_THEMES` in
  `diagram-core.mjs` mirrors the seven accents and moves with it, which is
  what the gate that caught this exists for.

- **A masthead cover with a presenter no longer sits at the auto-fit floor.**
  One `presenter:` line took such a cover from zoom 2.2 to 0.6 – minimum type
  on the opening slide – and nothing anywhere said why. `masthead` pins its
  credits to the bottom with an auto top margin, which is also what lands its
  folio rule at the top of them, inside a box `align-items: stretch` has
  already stretched to the frame. The extent from the words at the top to the
  words at the bottom is then the box's height at *every* type size, so the
  fit's height test never comes true and it walks down to its floor.

  The fix is the shape already in the file rather than a new idea: a band is
  kept out of the span and its own height added back, exactly as `panelLevel`
  does for a band overlay. The composition names its pinned block
  (`FOOT_BAND_COVERS`) instead of the probe guessing from a measured gap.

  This is the fifth construct to make the same mistake – the dock's reserved
  track, the overlay layer, a band panel, this, and the stretched
  `.chunk-content` under all of them. **A stretched or bottom-pinned box is
  not content**, and every one of the five was found by something bottoming
  out rather than by anybody reading the code, which is why `test/auto-fit.mjs`
  now watches the floor itself.

- **A built view is the same bytes whichever flags wrote it, a row's terms
  line up with the words beside them, and shadows are one ladder.** Four
  findings from reading what the live views draw rather than what the
  stylesheet says. `inlineSvgCounter` reset once per *build* rather than once
  per view, so the same figure came out `psi-fig-6-` under `--audience-only`
  and `psi-fig-8-` under a full build: content identical, bytes different,
  and a tracked view rebuilt with a partial flag read as stale to
  `release.yml` for a diff of pure id churn. The floor a view restarts from
  is not zero, because `parseLecture` splices vector assets into `::: draw`
  blocks through the same counter and that markup is shared by all four
  views. `test/reproducible.mjs` is the check, wired into `npm test` and into
  `release.yml` immediately before the staleness check it makes meaningful.
  It is not a `test/gates/` entry: that suite runs on a bare checkout with no
  `npm ci`, and this one spawns the build.

  On a `::: rows` block the anchor word did not reach the term, which *is*
  the card, so `{.top}` moved the body and left the term centred. And the
  anchor a row defaults to now follows the ground rather than being a second
  question about it: on a fill, an outline or the accent it stays `middle`,
  because a visible slab beside a longer body wants placing; with `.clear`,
  which also zeroes the padding, it is the new `baseline`, because bare words
  centred against a four-line body read as misaligned where on the baseline
  they read as the hanging indent this construction has always been.
  Measured either way: 66px of offset on a four-line body. `.baseline` on a
  `::: cards` block is refused in both files (`cards-baseline-no-body`) – a
  card has no body beside it to line up with.

  The four shadow recipes for three jobs, in two different shadow colours and
  all in absolute pixels, are now `--shadow-rest`, `--shadow-float` and
  `--shadow-quiet`, in em and following `--accent-h`. The shadow under a
  heading standing on a photograph deliberately stays outside the ladder and
  neutral, the line `ov-glass` and the invert backdrop's text-shadow are also
  on: a surface that exists to keep type legible stays outside the palette,
  a surface that groups or separates follows it.

- **Trackpad zoom follows the fingers rather than the event count, and it
  zooms where the pointer is.** The board and the focus card each answered a
  wheel event with a fixed factor picked off the sign of `deltaY` – 8 % for
  the overview, 10 % for the card – which made the zoom a function of how many
  events arrived rather than of how far the hand had moved. Measured on a
  macOS trackpad in Chrome: an event every 8.4 ms, each carrying between 0.012
  and 6 px. Twenty-two of them crossed the card's whole 1×–8× range, so 183 ms
  of contact stood it at the ceiling, and thirty-three crossed the board's
  0.08×–1× in 276 ms. Worse, macOS keeps sending an inertia tail once the
  fingers lift – `deltaY` around 0.2, gaps widening past 100 ms, the sign
  flipping as it dies out – and each of those was another full step in
  whichever direction, so the zoom went on bouncing after the gesture was
  over. The step is now `exp(-deltaY · k)` with `k` at 0.01, which is about
  208 px of finger travel for the card's full range, and the per-event delta
  is clamped at 12 px: the largest the trackpad produced was 6, so no trackpad
  event is touched, while a mouse wheel's 100–120 px notch becomes 13 % rather
  than 3.3×. Scaling by `exp()` also composes, which is what makes it safe to
  coalesce several events into one frame – two events of 1 px land exactly
  where one of 2 px does.

  The judder on top of that was a second defect and it was CSS. An event every
  8.4 ms restarted the camera's 250 ms transition from its own interpolated
  midpoint about thirty times before it could ever complete; the focus card's
  80 ms curve was re-aimed roughly ten times per frame. Dragging has had
  `transition: none` since it was written – `body.overview-zooming` and
  `body.figure-zooming` now give the wheel path the same treatment, held for
  the length of the gesture and dropped after a quiet period, since a wheel
  stream has no end event. The receiving window needed it too: a peer zooming
  with a trackpad streams `figure-view` at frame rate, and the projection is
  the half the room is looking at. Style writes and that broadcast are both
  coalesced to one per frame.

  Zoom now anchors to the pointer instead of the centre. For the card the
  correction is `pan' = pan + (1 - r) · (Q - visibleCentre)`; for the board,
  where the camera frames an anchor chunk and then adds `manualPan`, both the
  anchor and the scale cancel out and one step on `manualPan` is all that is
  left. Two things that are easy to get wrong and are worth keeping: `r` has
  to be the ratio actually achieved rather than the one requested, or at the
  8× ceiling the card goes on sliding under a cursor that is no longer zooming
  anything; and the board's arithmetic has to happen in layout space, because
  in the cockpit `#stage-viewport` is itself drawn through
  `scale(--stage-scale)`, so a `clientX` there is a shrunken pixel while
  `manualPan` and the chunk offsets are full-size ones. The `+` and `-` keys
  still zoom from the centre, because a keypress carries no pointer.

- **`style: {neutrals: …}` says what hue the greys carry, and the corner
  radius is one em ladder.** Two findings from a look at what the `A` key
  actually produces. In the four light themes that key moves `--emph` and
  nothing else – `--ink` is fixed at chroma 0.01 on hue 260, `--paper` and
  `--rule` at chroma 0 – and every quiet fill is mixed out of `--ink`, so a
  card under a warm accent is a cool grey under a warm word; `light-blue` is
  the only one where the two agree, and there by coincidence. The new key
  takes `neutral` (the default, and today's rendering byte for byte),
  `tinted` (the greys take the accent's own hue and the fills are mixed from
  `--emph`), `warm` and `cool` (a fixed hue), the last two held off the
  terminal themes because a single phosphor tone is what those are. Second,
  the corner radii were four absolute values that had accumulated (2, 3, 6,
  10 px) and a card's font-size is set per slide by auto-fit, so the same
  `::: cards` row rounded at 0.23em on one slide and 0.33em on the next; they
  are now `--radius-card` (0.3em) and `--radius-tight` (0.1em) in both
  stylesheets. The cockpit's own chrome keeps its pixels, being fixed-size UI
  at one scale.

- **A `::: dock` column is a share of the frame, and it keeps the frame's
  air.** Its track was a measure of type multiplied out against `var(--zoom)`,
  which is auto-fit's zoom rather than the lecturer's, so the same inherited
  `{.left .every}` dock stood 406, 350 and 294 px wide on three consecutive
  slides of one part and its running list walked sideways on every advance;
  the air was an em for the same reason and shrank with it, so the words
  crowded the frame and the seam hardest on the slides carrying the most
  text. A dock is part of the frame, so the widths are now `narrow` 28%,
  `standard` 37% and `wide` 46% of the slide, and `--dock-gap` is 3.5% of it,
  standing both inside the column and between the column and the words. The
  text measure a dock leaves is unchanged at the widest the old ems reached;
  what is gone is that the track grew when the lecturer zoomed, so a large
  manual zoom now wraps a dock's items instead of widening its column, the
  way a `::: overlay {.panel}` already did. `lint.js` mirrors the shares as
  `DOCK_SHARE` / `DOCK_GAP_SHARE`, where the same arithmetic was a third too
  optimistic: it read the dock's own em as the chunk's, so
  `dock-narrows-measure` now fires on a `standard` dock beside a `standard`
  chunk, which really does leave about 31em.

- **The build refuses four things it used to accept and mis-render, so it no
  longer draws what `lint.js` calls an error.** A `word:` heading prefix that
  is not one of the ten types (`## principl:`) used to fall through to a
  literal heading with no `data-tag`, leaving the search index and the speaker
  lists an untyped chunk; a duplicate `{#id}` (on two chunks, or a chunk and a
  column) shipped as invalid HTML with the two sharing one reveal/sync/
  localStorage slot; a `:::` that closes nothing rendered as a literal `:::`
  paragraph on the slide; and a `::: cards {.photo}` or a scrim with no card
  carrying a picture, or a `detail:` with no nested level, was a word the
  drawing ignored. All four now fail the build with a message, congruent with
  the linter. An intentional `:::` as content still goes in a code fence, and
  a chunk's `{#id}` is still optional in the build (`--allow-missing-ids`
  silences the linter's `missing-id` while a talk is being sketched).

- **A reveal reserves its space, everywhere.** A top-level `---` used to
  close up so the chunk grew a block per press, while a `---` inside a pane,
  a card row or an overlay kept its box – so one mark meant two things
  depending on how deep it sat. Reserving is now what a reveal is: the chunk
  stands at its final height from beat 0 and the words fade in where they
  were going to be. `style: {reveal: hold}`, which bought this for one deck
  while the question was open, never reached a release; a deck that writes
  it is refused by the build and by `lint.js`, with a message saying to
  delete the key. Measured over seven lectures before the change, the set of
  chunks taller than the frame is identical either way, because the last beat
  shows every segment under both rules – so no slide that fitted stopped
  fitting. What does change is that a slide whose later beats are long now
  stands at that height from the start.

- **A live prompter in the cockpit (`--prompter`), landing with 2.0.0.** While
  the talk runs, the cockpit listens to the room, and the running `--watch`
  program asks a language model whether anything needs saying: behind time,
  an example missing, a probable factual slip, a word about delivery, the
  tempo of the talk, or something the speaker's own notes planned and the
  talk has walked past. When something does, a short hint
  appears on a strip across the bottom of the cockpit's copy of the slide, and
  most calls produce none. `Shift`-`S` is the switch, and switching on the
  microphone is the speaker's consent: nothing listens until the switch is
  pressed. The prompter sends text to openrouter.ai – the transcript plus the
  lecture's text including the speaker notes – and openrouter.ai passes it to
  the company that runs the model. The prompter sends no audio, but the speech
  recognition is Chrome's, and Chrome sends the audio to Google unless it can
  run the recognition on the device; the cockpit says which.
  `node build.js` reads `OPENROUTER_API_KEY` and never writes it into the
  HTML, nothing reaches the projection, and nothing is written back into
  `source.md`.

  **The limits are enforced in code, whatever the model answers.** A hint
  longer than twelve words is discarded unread, one hint stands at a time,
  each hint is followed by a quiet interval overall and a separate one for its
  own kind, the first minute after the switch stays quiet, and a hint the
  speaker sent away does not come back in other words. A test checks each of
  these rules without a key, a network connection or a microphone.

  The prompter can also add a **cue card to a slide that is still to come**.
  The cockpit's `K` mode shows the speaker notes as cue cards, and an added
  card turns up there dashed. In the cockpit's ordinary layout, which shows no
  cards, it appears on the strip when you walk onto that slide, so you do not
  have to present in card mode to see it. The lecture's last slide is always
  among the slides it may add a card to, however far away it is.

  **psi-slides measures the tempo, and the model only decides whether it is
  worth a hint.** A transcript carries no speaking rate, no hesitation and no
  silence, so the running program counts them over the stretch of transcript
  it sends anyway – words a minute over the seconds actually spoken, filler
  sounds, the longest pause – and sends the figures as one line beside it.
  Each stretch of speech is timed from where the speaking started, so a pause
  counts as silence and never lowers the rate: a speaker who thinks for a
  minute and then says a sentence is counted as saying one sentence. The
  model is told that speech recognition often drops filler sounds, so a count
  of zero is not evidence that none were said.

  `duration: 45` at the top level of the frontmatter, the settings at the top
  of `source.md`, gives the clock a planned length in minutes to measure the
  talk against. A `prompter:` block sets the model, how much new speech it
  waits for before asking again (`cadence`), the quiet interval after a hint
  (`cooldown`) and whether cue cards are allowed (`cues`). Each run writes one
  log beside `source.md` (`prompter-<date>.jsonl`): every call, what came
  back, and every hint the rules stopped, with the rule. The log holds the
  spoken words verbatim; this repository's `.gitignore` covers it, and a
  lecture in a repository of its own needs the same pattern.
  `--prompter-replay` reads a log back through today's rules, and logs written
  before the prompter had its public name, called `souffleuse-*.jsonl`,
  replay the same way. It works in Chrome only, because the listening is
  Chrome's Web Speech API, and only together with `--watch`, because the
  cockpit reaches the model through that running program. A lecture that does
  not use it is untouched: without the flag none of the prompter's controls
  are written into the HTML, nothing of it enters the state the two windows
  keep in step, and the four HTML files are what they were before the flag
  existed.

- **A fourth font role: `fonts: {display: …}` gives the cover, the closing
  slide and the section dividers a typeface nothing else in the deck wears.**
  Those three are the one place where a loud face is not a mistake – nobody
  reads a divider, they see that one has arrived – and the three text roles
  cannot do that job, because they are chosen to survive a lit room at
  paragraph length. Thirty-two faces ship, SIL OFL 1.1 only, in three
  flavours: a hand, a machine, a poster. Exactly two selectors use the role
  (`.chunk-title .title-main` and `.chunk-section .section-heading`), so an
  ordinary chunk heading, a card lead and a figure label are untouched.

  **A deck that names no display face embeds nothing and builds byte for
  byte what it built before** – the role has no entry in `BUNDLED_DEFAULTS`,
  and that absence is the feature rather than an omission. It is also the
  one role not held to the rule that a bundled face is a variable latin
  subset: 21 of the 32 have no variable build, because a headline carries
  three words and no bold, and Anton *is* one weight.

  **No reader keystroke reaches it, and neither immunity cost a line of
  code.** `F` cycles a *variable* rather than a family, so pointing the two
  selectors at `--display-stack` takes them out of the cycle by
  construction; `A` re-points colour tokens only, and no theme names a
  family. Both hold only while `display` stays out of `FONT_CYCLE` and
  `--display-stack` is never assigned under a `body[data-font=…]` or
  `body[data-theme=…]` selector, which is why that is written down rather
  than left to be rediscovered. The face's *colour* still follows the theme,
  so a divider stays readable on the three dark ones.

  **Each face carries a measured `size-adjust`, not a guessed one.** These
  faces disagree about advance width by a factor of three while the cover's
  type size is tuned for Literata, so without a correction Anton looks timid
  and Press Start 2P runs off the slide. The number is the advance width of
  a real title against Literata's, measured in a browser by
  `tools/font-playground/measure-scale.mjs`. It rides as an `@font-face`
  descriptor rather than as a multiplier on a font-size, the way Noto Sans
  Mono Condensed pins its width, so it reaches the six cover compositions
  that set their own title size, print, the zoom, `auto-fit` and
  `--check-fit` without any of them knowing about it.

  A **numeric `line-height` does not follow `size-adjust`** – it resolves
  against the nominal font-size – so Anton at 120% put 98.6px of apparent
  type into a 90.3px line box and the descenders of one line landed inside
  the letters of the next. `DISPLAY_LH` is the fix, and three of the seven
  line-heights the role can wear are deliberately unequal (1.3 for the
  eyebrow kicker, 1.02/0.97 under `cover: display`, and in print the eyebrow
  subtitle's 1.12 against the title's 1.15), so a single overriding rule
  would have flattened them.

  **The tracking is the same story as the line height and was caught later.**
  Every composition sets a negative `letter-spacing` on its title, because it
  is a correction for a serif set large &ndash; `cover: display` sets `-0.042em`,
  the tightest of the ten. Applied to Anton, which is condensed and tightly
  fitted already, the letters touched. A display face is fitted by the person
  who drew it, so `DISPLAY_TRACK` lists every rule that tracks a slot the face
  wears and the conditional block resets them to `normal`. The eyebrow kicker
  is deliberately not in the list: under `headline: eyebrow` the face is on the
  subtitle, and the kicker keeps its own tracking. A gate re-reads both
  stylesheets and fails if a rule tracks such a slot without being listed,
  because an eleventh cover composition is otherwise exactly the change that
  puts the collision back on one variant, in silence.

  Under `style: {headline: eyebrow}` the face **follows the loud line**:
  `.title-subtitle` wears it and `.title-main` is handed back to the body
  font explicitly, because left merely unmentioned the unqualified rule
  still matched the kicker.

  `lint.js` mirrors the roster as a table and gets three findings from it:
  `unknown-display-font` (error, mirroring the build's refusal),
  `display-pairing` (a display serif over a serif body reads as one typeface
  set badly rather than as two – `kind` is what a face *is*, which is why
  Chakra Petch is a machine to look at and a sans to pair with) and
  `display-no-eszett` (Rubik Mono One has no ß and draws it from the
  fallback mid-word). A gate holds the two tables congruent.

  `lectures/display-face/` shows it; `tools/font-playground/` draws all 32
  into a real cover and a real divider.

- **`style: {display-scale: <n>}`, 0.6 to 1.8, multiplies that measured
  value.** The `size-adjust` numbers normalise advance width, because a line
  too many is the failure that breaks a slide – and apparent size varies as
  a consequence: against Literata's ink height Silkscreen lands at 0.38 and
  Patrick Hand at 1.34, so a Silkscreen divider is a thin band on an empty
  frame where Anton fills it. No automatic correction fixes that without
  bringing the overflow back (pulling Silkscreen's ink to 0.85 needs a scale
  of about 1.39, at which it sets 2.2× Literata's width), so the build
  answers the question it can measure and the author answers the one that is
  taste. It had to be its own key because **`heading-scale` does not reach
  `--title-lead`** – the cover title is the one heading that key never
  governed. Set on a deck that resolves no display face it fails the build,
  on the rule `cover-ratio` already follows: this format does not accept a
  silent no-op.

- **`lint.js` warns about a frontmatter key no renderer reads
  (`unknown-frontmatter-key`).** `author:` sat in four lectures in this repo
  looking like metadata and rendering nothing at all – it was stored, never
  looked at, and nothing on any slide changed when you edited it. That is the
  silent no-op the build refuses wherever it can see one (a `cover-ratio` on a
  cover that does not divide, a scrim on a row with no picture), one layer up
  where nothing could see it. It also catches the ordinary typo: `subtitel:`
  now says so instead of quietly doing nothing.

  A **warning**, and only in `lint.js`. Refusing an unknown key in the build
  would stop an existing `source.md` from building, and from 1.0.0 the source
  format is the interface – so this is the one direction the build/lint split
  allows, a warning this file raises alone, like `reveal-overuse` and
  `orphan-column`. `KNOWN_FRONTMATTER_KEYS` is the list, kept in step with
  what `build.js` actually reads.

  `author:` itself is gone rather than given a meaning. Two spellings for one
  thing is not simpler than one, and the case that might have justified a
  second key – several authors on a paper, one of them presenting – needs no
  vocabulary of its own: `info:` already takes free lines and says it in the
  author's own words.

- **A title pair can be set either way up, and the credits have four ranks
  instead of two.** Two frontmatter decisions and three new slots, all of
  them additive: a deck that writes none of them emits the same markup it
  did before.

  `style: {headline: …}` says which line of a title pair carries the weight.
  `stacked` is the default and today's rendering – the title large, the
  subtitle quieter underneath. `eyebrow` sets the title small above a
  subtitle that carries the weight: the newspaper kicker, and the shape a
  lecture title takes when the first line names the field and the second
  asks the question. It is a treatment and not a second pair of content
  keys, which is the whole point: `title:` stays the `<title>` element, the
  TOC entry and what the search index reads whichever line is loud, so
  nothing is renamed to get a different look. One key therefore serves the
  cover, the section dividers and the closing slide at once, because all
  three carry a pair.

  `style: {caps: …}` sets the small type around a title in capitals – the
  eyebrow, the presenter, the affiliation, never the headline, because a key
  that capitalises the loud line is a key that makes a talk shout. The
  *tracking* that has to come with capitals is deliberately not a setting:
  capitals at the tracking of lowercase read as one jammed word, which is a
  typographic rule rather than a preference, so the build marks any title
  slot already in capitals and tracks it out. That repairs the deck that
  typed `presenter: PROF. DR. …` years ago and never knew why it looked
  wrong.

  `affiliation:`, `contact:` and `notice:` are the three slots the credit
  block was missing. It used to be one strong line over a run of equals –
  `presenter:` set apart and everything else in `info:` – so the line that
  qualifies the speaker's name was set exactly like the one that gives the
  date, and the block read as a log file. The institution is now a rank of
  its own; the contact and the notice are a *row* along the foot, because an
  address and "the slides are online" answer the room rather than introduce
  the speaker.

  `closing-credits:` gives the closing slide those fields back, graded and
  off by default: `none`, `contact` (the foot row only) or `cover` (the
  whole block). The slide still carries nothing unasked – repeating who is
  talking and where is what makes a bookend read as a duplicate – but the
  one line a last slide is most often asked to carry is where the slides can
  be found, and that argument never covered it. `cover` is the reserved word
  `closing-image:` already uses, and for the same reason: it names *which*
  credits, where a word like `same` only says there are some.

  `cover-ground: ink` is a dark opening slide under a light deck, without a
  photograph. The machinery existed and was reachable only through one:
  `cover: hero` emits an inverted backdrop, and that re-points the ink
  tokens for one chunk. `::: backdrop` requires an asset, so a deck that
  wanted the dark opening and no picture had no path. It is a key rather
  than an eleventh composition because it is one question asked of all ten,
  the same reasoning that makes `cover-align:` a key.

  Under the hood the compositions now declare their headline's size and
  measure as `--title-lead` and `--title-measure` on the chunk rather than
  as a `font-size` and a `max-width` on `.title-main`. That is what lets the
  eyebrow mode hand both to whichever line is loud, and it is why the swap
  works on all ten compositions instead of on the default one. It also
  caught a bug: masthead's 15em cap, read at the eyebrow's much smaller em,
  computed to 483px and broke the kicker onto two lines.

- **`lang:` localises the words the build invents, and a `labels:` block
  overrides any one of them.** Everything in the four outputs that is not in
  `source.md` – the table-of-contents heading, the `Speaker Note` /
  `Presentation Note` labels, the print type eyebrow, the projection's
  `EXERCISE`, the default `note` on a `::: footnote`, the `<title>` suffixes,
  the annotation box label and the `+ note` button – was English with no way
  to say otherwise. `lang:` (which already chose the hyphenation dictionary)
  now also selects these out of a `STRINGS` table, keyed by primary subtag
  (`de-AT` → `de`); English and German ship. A language the table has no
  wording for (`lang: fr`) builds and stays English with a one-line `[lang]`
  warning, so no existing lecture stops building. A top-level `labels:` block
  overrides any single word (free-text values, a closed key set with a nested
  `type:` map; an unknown key fails the build and `lint.js` reports
  `unknown-label-key`), with or without a `lang:`, and legal beside
  `style: {labels: off}`. **A deck with no `lang:` or with `lang: en` builds
  byte-identical HTML to before.** This first pass covers the documents and
  the always-visible projection furniture; the interaction-tier `?` sheet,
  search and touch controls, and the cockpit, stay English for now.

- **A photo divider with a readable heading (`section: card`).** Over a
  `::: backdrop {.clear}` photograph the section-card plate becomes the theme's
  own paper, so the divider's heading reads on a plate instead of on the bare
  picture – the one heading that cannot move into an overlay, because the
  renderer owns it. The `text-on-picture` warning yields to it. Works in all
  seven themes, light and dark.
- **`unresolved-asset` and `deprecated-margin`.** An explicit `![](path)` that
  names no file now renders the visible placeholder rather than shipping a
  broken external `src`, and warns (`[assets] not found`, mirrored as
  `unresolved-asset` in the linter) – usually the fix is dropping the extension
  so the `assets/` shorthand resolves it. And `::: margin`, the old spelling of
  `::: footnote`, still builds but earns a `deprecated-margin` warning; a future
  major will drop the alias.

- **`--- from N` pins a beat to an advance by number.** Beats are otherwise
  taken in the order they are written, which is wrong for one shape: two
  things that should arrive together, written in two places. A stepped
  `::: draw` in one pane of a `::: side` and the prose about it in the other
  could not advance together - the figure's steps came first and the prose
  queued behind them. A pinned beat rides a beat the slide already has rather
  than adding one, so such a chunk takes one press per step instead of one
  per step plus one per paragraph. `from 0` is refused, and so is a `from`
  inside an `::: overlay from N` or a `::: dock from N`, which numbers its own
  markers already; `lint.js` warns `reveal-from-beyond` when the number is
  more than one past the last beat there is to ride.


- **A desktop builder, so the tool does not begin with a terminal.** An
  Electron window that opens a `source.md`, builds it, and then builds it
  again on every save; one line in it says whether the last save built, and
  the four views are one click away. It is not an editor and not an account:
  the window runs sandboxed with no Node integration, the preload exposes a
  fixed set of named commands and nothing else, every command re-validates
  its arguments in the main process, and nothing leaves the computer – no
  telemetry, no update check. The engine is staged out of this repository at
  package time, so the app and the lectures it builds are the same build.js.
- **What is in the lecture, in the builder's window** (builder 0.1.1). Six
  figures under the four view buttons: sections, slides, the words the
  students get, the words in the speaker notes, pictures and drawings – and
  beside them the two times that answer the question those numbers raise,
  when `source.md` was last saved and when it was last built. The engine
  supplies them: `build-success` now carries a `stats` object and a
  `sourceModifiedMs`, and `changed` carries a `modifiedMs`, so a driver that
  shows a save time is right without a watcher of its own. `lectureStats()`
  is a counting walk rather than a second parser – fence-aware, note-aware
  and aware of `::: draw`, and deliberately ignorant of the rest of the
  directive vocabulary. The block also says the thing the window could not
  say before: only `source.md` is watched, so a changed picture reaches the
  views on the next build and not on its own.
  Its own workflow (`desktop.yml`) runs its unit tests and a smoke test that
  drives the real window, then packages macOS, Windows and Linux. Until 2.0.0
  the app carries its own version and ships as a **pre-release** under a
  `builder-<version>` tag, deliberately outside the `v*` pattern `release.yml`
  listens to: a beta on a `v*` tag would become "Latest" and hand every reader
  of the site a beta engine. macOS has been tried on a real machine; the
  Windows and Linux packages are built by CI and are experimental. Design
  brief in `desktop/DESIGN.md`, the rest in `desktop/README.md`.
- **Cue cards in the cockpit (`K`).** The notes of the active slide as cards
  down a rail, the projection small in the corner, and Space walks the
  cards before it walks the reveals: a `> note:` paragraph is a card, its
  bold phrases are the bullets, and a note's place among the slide's `---`
  says which beat it is said on. The clicks on the projector stand in the
  same column as diamonds, so the interleaving is read rather than
  remembered; Backspace undoes exactly one Space; Enter goes to the next
  slide. The cursor is local to the cockpit and in front of the reveal
  counter, so the projection never learns the cards exist and nothing in
  the sync changes. `@12:30` on a card puts the drift beside the clock.
  A note can also pin itself to an advance by number with
  `> note: from N`, which is what a slide whose beats are a figure's steps
  needs – `step` blocks are beats on the same counter, but they sit inside
  one segment, so no `---` can be written between two of them. Built for a
  45-minute keynote with a written-out script and minimal slides.
  `cue-cards.mjs` is the grammar, spliced into the cockpit as text;
  `note-from-beyond` is the linter's new warning.
- **The clock is a button over the stage,** large and tabular, and a click
  restarts it at 0:00 – the word RESET appears in it on hover, because a
  clock that jumps to zero under a stray click reads as a fault unless the
  button said so first. It was an 11 px span in the footer.

- **`D` puts a live demo on the projection.** A window or a screen of the
  machine, captured with `getDisplayMedia` and shown full-frame in the
  audience window until `D` again, so a demo can run on the laptop half of an
  extended desktop without mirroring the displays around it and losing every
  window position on the way back. Pressed in the cockpit, the picker opens on
  the laptop and the room sees the picture; running alone, the audience window
  captures and shows for itself. Served over http (`--serve`) the two windows
  share an origin and the projection plays the cockpit's stream directly, with
  no encoder in between; from `file://` the stream crosses through an
  `RTCPeerConnection` on loopback, signalled over the existing `postMessage`
  link, at the cost of one encode. The very first capture on a Mac fails
  while macOS asks for screen-recording rights – press `D` again. Ungated like `B`, outside the snapshot, and
  blank hides it like everything else. Chrome's own "stop sharing" bar ends it
  too. macOS asks once for screen-recording rights for the browser.

- **The live annotation is the slide while it is typed.** `N` used to pan the
  camera a third of the way right and open a 21vw column beside the text – a
  margin note the room read at 0.56em, fine for a remark, useless for the
  word the talk turned out to need. Now the box fills the frame over a
  near-opaque scrim and the type is sized from the text alone: the largest
  size at which the longest line stands in 85% of the frame and every line in
  its height, capped at three slide sizes. A word stands large and centred,
  several lines as a left-aligned block of their longest line's width (one
  rule, not two – the block is as wide as its longest line), ASCII art keeps
  its columns. The last `http(s)://` address in the text gets a QR code above
  the words, sized by what the words leave, drawn by the same encoder the
  build uses – `qrcode-generator` now ships in both live views as text, 56 KB
  each, print unchanged. Nothing new travels in the sync snapshot: both
  windows derive the picture from the string they already share. `Esc`
  leaves the note as the margin note it was; `Shift-E` and
  `--integrate-annotations` are unchanged. `test/annotation.mjs` holds the
  geometry, the encoding and the cockpit.
- **QR codes encode UTF-8.** The encoder's default masked each code unit to
  one byte, so a link with a non-Latin-1 character in its path – a Wikipedia
  article in Cyrillic – scanned to a different string and looked right on the
  slide. Build-time codes and the live annotation's now use `TextEncoder`;
  an all-ASCII address encodes exactly as before.
- **`::: dock` – a frame element the text yields to.** An overlay lies over
  the slide; a dock is part of the frame: a `left` / `right` dock is a column
  the full height of the slide and the text column narrows beside it, a
  `top` / `bottom` dock a band across the whole width with the text above or
  below it. It carries the overlay's vocabulary – the five grounds plus
  `tint` (the card row's panel tint, and the default, because a `paper` dock
  on the slide's own paper has no edge), three widths, `from N` – plus a
  band height (`.third`, `.half`) and one word the overlay does not have:
  `.every`, legal only under a `#` heading, which puts
  the same dock on every chunk of the part, an own `::: dock` replacing it for
  one slide. A `#id` link in the body is a live marker (`done` / `now` /
  `next`, `all` on the divider, as `section: outline` draws them), and a link
  that names no chunk or column is a build error. Three uses: a running table
  of contents, a rule that stays in view under the words, a remark that
  arrives on a beat into a track the text has kept free since beat 0 – so
  nothing on the slide moves. Its own directive rather than a word on
  `::: overlay`, because a word deciding between *covers the text* and
  *moves the text* was too much weight for a class. Additive: a `source.md`
  with no dock builds as before (the ground rules are written once as
  `:is(.overlay-card, .dock)` and emit the same declarations). Print shows
  an own dock as a box after the chunk's text and an inherited one once, at
  the divider. lint.js mirrors every refusal (`bad-dock`, `bad-dock-from`,
  `bad-dock-height`, `bad-dock-beat`, `dock-on-cover`, `dock-scope`,
  `dock-in-layout`, `directive-in-dock`, `duplicate-dock`, `dock-link`,
  `marginalia-in-dock`) and warns `dock-narrows-measure` when a side dock
  leaves a chunk less than its measure; `layout-too-narrow` counts the dock.
  `test/dock.mjs` measures the geometry in a browser;
  `lectures/decoration/source.md` shows all three uses under
  *A dock at the frame's edge*.
- **What a lecture built to push the frame to its edges found.** A `---`
  inside a dock was a beat the hide rule did not reach; a panel or dock held
  to a beat was nudged past the frame while hidden and auto-fit read that as
  overflow at every zoom (both wipe in now); a panel column's width was a
  measure of type and followed the zoom to three quarters of a bare photo
  slide (it is a share of the slide now: 30 / 40 / 52 / 62 %), and its inner
  padding was the slide's text inset twice over; auto-fit could not see a
  panel's words (it looks through the layer to its panels now, as it looks
  through a dock); a bold on an ink or accent ground kept its accent colour
  in print and vanished; the slide number and the note button sat on a top
  band (they move to the foot).
- **`lectures/decoration` shows the frame work.** Two new parts – *Panels:
  the card grown to the frame* (a column, a band with a beat, the whole
  frame with a card on top) and *Beats below the top level* (six beats
  through two panes and a card row; rows one at a time) – and the dock part
  grew a `.wide` chunk with two columns beside the dock, a band at the head
  and the slot card; the overlay slot card names `shape` and `height`.
  `lectures/frame-lab/` stays as the edge-case deck, its source tracked and its views not.
- **`lint.js` reads the flow form of the `style:` block**, `style: {bold:
  accent, wrap: none}`, which the documentation writes everywhere and the
  linter never looked at - a typo in it passed the gate and failed the
  build.
- **`text-on-picture` (lint, warning).** A `::: backdrop {.clear}` under
  words that stand on the bare picture: the heading unless the chunk is
  `.bare`, prose outside an overlay or a dock, and a divider's heading or
  agenda always. Found on a divider whose agenda in grey sat on a photograph
  of a chain and could not be read from the room. The fixes it names are
  the other two scrims (drop `.clear`, or `.invert`) or a `::: overlay
  {.panel}` / `::: dock` for the words. Two more things the same lecture
  taught: a chunk with a panel is framed as a whole by the camera, and the
  words move away from a band (up for a bottom band, down for a top one),
  with auto-fit counting the band's height against the frame.
- **A directive before the first heading is refused.** It used to be
  dropped without a word – a `::: dock` above `## title:` simply vanished.
- **A `---` below the top level is a beat.** Inside a `::: side` pane, a
  `::: cards` / `::: rows` block, an `::: overlay` card or under a
  `# Heading`, a reveal separator used to split the chunk body around the
  block – the opening `<div>` in one segment, the closing in the next, and
  the browser's repair put the second pane on the first beat. Now the line
  becomes a marker the runtime honours in source order: everything after it
  inside its block waits for its beat, and the counter runs over the whole
  slide, top-level and nested mixed – left pane's second paragraph, right
  pane's first, then the card row written after the block. In an
  `::: overlay from N` the inner beats count from `N`. A nested beat keeps
  its box: the pane, the row or the card row is laid out at its final
  height from beat 0 and the words fade in where they were always going to
  be, so a row that grew a line per beat, or three cards that changed
  height when the tallest arrived, no longer make the slide jump (a
  top-level `---` reserves its box too – see *A reveal reserves its space,
  everywhere*). Print shows every
  beat at once; an `::: expand` and a `::: script` keep the rule, since
  neither is on the projection. **One meaning changes:** a `---` under a
  `# Heading`, before the first chunk, used to render a rule in the divider
  and in the printed lede and is a beat now – write `***` for the rule. No
  deck in either repository writes one. `test/beats-nested.mjs` walks a
  six-beat sequence in a browser, and a body with beats under an overlay
  that has its own.
- **`::: overlay {.panel}` – the card grown to the frame.** A photograph
  with a text area set off from it is the slide that most often wanted an
  overlay and could not quite have one: a card sits inside the slide's
  padding, sized to its words. `.panel` with `left` / `right` is a column
  the full height of the slide, with `top` / `bottom` a band the full
  width, with `center` the whole frame; the width word is the column's
  width or the band's text measure, `.third` / `.half` a band's share of
  the slide's height with the words centred in it, the ground is what sets
  the words off (`glass` went from 26% to 52% of the paper, and 68% on a
  panel, because ink on frosted glass over a mid-tone photograph fell
  under 3:1)
  (`glass` blurs the picture behind them and leaves it vivid beside them),
  and a corner place is refused. A panel held to a beat slides in from its
  edge. The overlay layer is `inset: 0` plus padding now rather than an
  inset, so a panel can be positioned against the slide; no card moves.
- **A divider takes an `::: overlay`.** A photograph behind the part's
  heading and a card of words in a corner is the composition a section
  opener most often wants, and every piece of it existed; `from N` and the
  beats inside the card work as on a chunk. The opener is read by one
  function for chunks and dividers.
- **A `::: draw` goes into an overlay, a card and a divider's card row; a
  divider takes `::: cards` / `::: rows`.** A figure is what makes a frame a
  design rather than a text column, so it now goes wherever it was opened:
  a `::: draw` inside `::: overlay` is a small drawing on the card (it used
  to land in the body behind it), one inside `::: cards` or `::: rows` is a
  card of its own beside the text cards (it used to print as text), and a
  part can open on three small figures or three names under its heading –
  `::: cards N` and `::: rows` under a `# Heading` join `::: backdrop` and
  `::: draw` as the divider's content, in the projection and in the printed
  `.column-lede`. The two places a figure still does not go are a text flow
  (`::: cols`, measured: it breaks the column count) and a caption
  (`::: embed`).
- **Breaking: what may open inside what is now a rule, in the build and in the linter.**
  The directives combined freely in the grammar and did not in the output: a
  `::: expand` inside `::: cols` handed its closer to the columns
  and folded the prose after it into the expansion; a `::: cols` inside
  `::: overlay` drew an empty column block on the slide and kept the words in
  the card; any directive inside `::: cards` printed itself as text and
  ended the row early; a second `::: flip` opened a third pane; `::: slide`
  inside `::: script` said two things at once; a `::: cols` under a column
  heading printed itself under the heading. All of it built with exit 0, and
  lint.js flagged one case of fourteen. (The `---` inside a wrapper, the
  first case found, became a feature instead – see above.) The build
  refuses each with the enclosing directive named and what to do instead;
  lint.js reports the same line under `aside-in-layout`,
  `overlay-in-layout`, `directive-in-overlay`, `directive-in-cards`,
  `directive-in-embed`, `side-in-cols`, `duplicate-flip`, `explicit-nested`,
  `stray-directive` for the divider, and the build now also refuses what
  `nested-directive` alone reported – a second aside opened while one is
  open used to close the first silently.
  Six combinations that render a slide, only not the one the author
  pictured, are warnings in the linter alone: `side-without-flip`,
  `cols-in-cols`, `explicit-in-side` (the collapse hides the other pane and
  keeps its track), `duplicate-marginalia` (both anchor at the top of the
  margin), `layout-too-narrow` (the measure divided by every open `cols`,
  `cards` and `side` pane leaves a track under 10em – calibrated so the
  widest row in the corpus, five cards in a wide chunk, passes) and
  `overlay-from-beyond` (`from N` past the last beat plus one is answered
  with empty advances). The table is in the `psi-slides-authoring` skill
  under *Nesting*; every pair is a fixture in `test/settings.mjs`. Across
  both repositories the corpus nests exactly one thing, a figure in a pane,
  so no existing lecture changes.
- **`--events` writes the build's state as JSON lines on stdout and reads
  commands on stdin.** For a program that drives the build rather than reads
  it – a desktop builder is the first – the alternative was to parse the human
  log, which would have made a rewording of `[rebuild] …` a breaking change.
  One object per line: `build-start`, `build-success` (with the views, the
  shape, the duration and the number of hosted embeds), `build-error` (with
  `userFacing` from the error object, and the stack when it is a defect here
  rather than in the deck), `watching`, `serving`, `changed`, `patch`, `asset`
  and `watch-error`. `{"type":"rebuild"}` builds now and
  `{"type":"auto","enabled":false}` turns the watcher into a reporter without
  ending the watch, because live reload and the diagram editor's write-back
  hang off its socket. The human log is untouched beside it, and without the
  flag nothing is written and stdin is not read at all.

- **`--new <slug> --into <dir>` scaffolds the lecture folder somewhere else.**
  Without `--into` nothing changes: the folder is still made under `lectures/`
  in the working directory, which is right inside a checkout of this
  repository and wrong for a content repository beside it or for a tool that
  asks the author where the project should live. The template's `presenter:`
  is now `TODO – presenter` like every other placeholder, rather than this
  repository's maintainer.

- **`style: {bold: …}` and `style: {print-bold: …}` set how a `**bold**` phrase
  looks, per view.** In this tool bold is a selection mark first – the collapse
  lifts it onto the slide as a bullet of its own – and a weight only by the
  accident of markdown, so a slide came out as a run of accent-coloured bold
  bullets and a printed page dense with them. Each key takes `plain`, `bold`,
  `italic`, `accent`, `accent-bold` or `accent-italic`; `bold` answers for the
  audience and the speaker view alike, `print-bold` for the two documents. The
  switch reaches exactly the bolds the derivation reads – prose paragraphs,
  including inside `::: cols`, `::: side`, a blockquote, a caption and
  `::: marginalia` – and leaves alone a `::: slide` block, a card's lead, a
  row's term, an overlay and a tight list, whose bolds were typed for the look.

  **`*em*` inside such a phrase is now the stress mark.** It renders upright,
  bold and in the accent in every look but `accent-bold`, where the phrase
  already has all three and the em stays italic. Outside a bold phrase `*em*`
  is the italic it always was. That is why no new syntax was needed: the
  thirty-odd `**… *word* …**` already in the lecture corpus are contrast
  stress to a one, and from now on they render as such.

- **A PNG or JPEG that is inlined now goes into the output as WebP q92, by
  default.** A `data:` URI is base64 and so a third larger than the bytes it
  carries; WebP q92 measured 12-18% of the original on real lecture assets, so
  the transcode wins far more than the encoding gives away, and the reader
  cannot see the difference. **It touches nothing on disk** - the asset stays a
  PNG and `source.md` is not rewritten - which is what separates it from
  `--optimize-images`, the explicit verb that does rewrite both and is
  unchanged. Two things deliberately are not failures: no `cwebp` or `magick`
  on PATH puts the original bytes in and says so once, and a small flat PNG
  that comes out *larger* as WebP keeps its original, because shipping a bigger
  file to honour a default is not an optimisation. `--no-optimize-images` turns
  it off, for a build that has to be byte-comparable against one made with a
  different encoder. Measured on a 90 KB screenshot: 56 KB in the page instead
  of 90, and `audience.html` 775 KB instead of 835.

- **`style: {print-body: sans}` sets the printed document in the sans.** The
  live views have answered "serif, sans or mono" since the first commit – `F`
  cycles it, `font:` pins where a lecture opens – and print answered nothing,
  because `PRINT_CSS` names the serif on `html`. `serif` is the default and
  writing it changes nothing; `print-notes.html` follows, being the same
  renderer.

  It is one declaration on `<body>`, not a list of elements, and that is the
  part worth knowing: everything in the print stylesheet that ought to be a
  sans already names one – the tag word, a figure's caption, a sub-heading,
  the contents list – so what inherits the serif off `html` is exactly the set
  that should move, namely the running text, the chunk and column headings and
  a blockquote. Code stays mono either way.

  It deliberately does **not** defer to `font:` the way `print-slide-numbers`
  defers to `slide-numbers`. That key was born deferring, so nothing moved
  under any existing deck; here, a lecture that already says `font: sans` for
  the room would start printing in a sans it never chose – and `font: mono`
  has no sensible reading as a whole printed document.

- **Four serif alternates in the bundle: Source Serif 4, Bitter, Noto Serif and
  Roboto Serif.** Literata stays the default and an existing lecture is
  unchanged; the serif role simply stops being the one role with no choice.
  `fonts: {serif: Bitter}` needs no file, the same way the sans and mono
  alternates do, and only the three families a lecture resolves to are
  embedded, so a deck that names none of them carries none of them.

  They were picked against one question – what a projector does to a typeface –
  and the numbers are measured in a browser rather than argued about. Stroke
  contrast is a capital O's stem over its hairline, and low is what survives a
  lit room; the bold column is how much wider the 600 stem is than the 400,
  which matters more here than in most tools, because `topic-bold` puts the
  first sentence and the bold fragments on the slide and nothing else.

  | | contrast | bold | advance | payload |
  |---|---|---|---|---|
  | Literata *(default)* | 1.68 | +40% | 0.560 | 106 KB |
  | Bitter | **1.35** | +51% | 0.547 | **66 KB** |
  | Roboto Serif | 1.60 | **+63%** | 0.606 | 136 KB |
  | Source Serif 4 | 1.91 | +30% | 0.559 | 100 KB |
  | Noto Serif | 2.00 | +34% | 0.560 | 83 KB |

  Bitter is the sturdiest and the cheapest of the five. Roboto Serif is the one
  that **re-wraps a finished deck** – 8% wider than Literata, which is a line
  the paragraph did not have before – and it is also the one whose width
  reaches a figure: `dgMeasure` estimates every non-mono label with `dgCharW`,
  the *sans* table, so a `.serif` label in a Roboto Serif deck may want an
  explicit `w`. Against 210 real label strings from the corpus the other three
  are **tighter** than Literata already is.

  Two obvious candidates are deliberately absent. Merriweather reads robust and
  has the worst bold separation in the field at +15%. IBM Plex Serif would pair
  with the default sans and has no variable build on `@fontsource-variable`, so
  it fails the rule that a bundled face is a variable latin subset; it is still
  available by dropping the files in `fonts/`.

- **`style: {blocks: left}` puts a code block, a figure and a display formula
  on the prose's own axis**, and four new chunk classes answer that key and
  `style.wrap` for one slide at a time: `{.blocks-left}`, `{.blocks-center}`,
  `{.wrap-none}`, `{.wrap-balance}`.

  All three of those blocks have been centred since the tool shipped, and
  centred is right when the block *is* the slide. It is wrong when the block
  is one step of an argument: a paragraph, then a formula, then a paragraph
  reads as three blocks on three axes, and the formula is the one the eye
  loses. `blocks: left` starts all three where the sentence above them starts.
  `center` is the default and writing it changes nothing.

  Which thing moves is not the same for all three. A top-level code block
  already breaks out of the text column to 72vw and is *centred as a box* –
  the listing inside it was left-aligned all along – so `left` moves the box
  and leaves its contents where they were, keeping the same 78-character
  budget by capping the breakout from the column's left edge instead of from
  the slide's middle. A figure and a display formula are already the full
  measure, so what moves is the artwork, the caption and the equation inside
  the box. A `::: draw` is deliberately untouched: its `<svg>` is emitted
  2000px wide under `max-width: 100%`, so it fills the measure at every chunk
  width and has no space beside it to sit in.

  The four classes are spelled `<key>-<value>` off the `style:` key they
  answer, so either form is guessable from the other, and both directions of
  both keys exist because under a deck-wide `wrap: none` the only way left to
  ask for balancing is to ask for it on the chunk. Only these two keys have
  chunk classes, and deliberately: they are the two whose right answer changes
  from slide to slide, where `headings`, `rules` and `labels` are decisions a
  deck makes once.

  **Unlike `.bare` and `.center`, both reach the printed document**, because
  the keys they mirror do. Those two answer where words sit on a *slide*,
  which a page does not ask; where a formula sits relative to the paragraph
  that introduced it is the same question on paper, and `style.wrap` has been
  in `PRINT_CSS` since it landed. In print, `blocks` reaches the figure and
  the formula and has no code block to move – a listing there is already
  inside the measure.

  Both are legal on a `title` or `closing` chunk, where a width, `.bare` and
  `.center` are refused: a cover's title is a heading and balances like one,
  so `.wrap-none` has something to act on. An unknown value for `blocks` fails
  the build in the pre-flight, like every other viewer default, and `lint.js`
  mirrors the enum and the class list. Purely additive: a lecture that names
  none of it emits no new attribute and its markup is byte-identical.

- **The build now warns when a `::: draw` edge label is wider than the room
  between the two elements it joins.** A node is painted after every edge that
  is not `.front`, so a label with nowhere to go is not merely tight – it is
  clipped, and the room reads `crypte` where the source says `encrypted`. The
  compiler knew the label's width and knew the gap and compared them nowhere;
  the message now states both numbers, because the fix is a number. It is a
  warning, not an error: the figure still builds, and it is the compiler's
  alone – deciding it needs the measured glyph advances and the resolved
  layout, neither of which `lint.js` may reach without pulling the whole
  compiler in behind it. Three cases that look like the defect and are not are
  excluded by construction: a label is compared on **both** axes, so a
  `side top` phrase clearing two short elements is silent; it is compared as
  ink rather than as a line box, so the font's leading is not read as overlap;
  and only the edge's **own** two ends are looked at, which is what keeps every
  `sequence` message out of it and leaves a third shape to
  `dgOverlapWarnings`. It found two in `lectures/tutorial` `#diagram` on the
  first run.

- **`print-slide-numbers` gives the printed views their own numbering.** Same
  three values as `slide-numbers`, and its default is not a value but a
  deferral: an absent key means "whatever the live views are set to", so a
  deck that writes `slide-numbers: off` prints without numbers and a deck
  that writes nothing gets the built-in default in both places. Nothing about
  an existing lecture moves. The case is a document read at arm's length and
  a projection read across a room, which are not obliged to want the same
  marker – stacked digits are legible on paper at a size that would not carry
  to the back of a hall.

- **`style: {hyphenate: …}` decides which views break a word at the end of a
  line.** `print` is the default and is exactly what the tool has always done
  – the two document views hyphenate their prose and the two live views never
  do. `all` puts it into the projection and the cockpit as well; `none` takes
  it out of the documents too.

  `lang:` still picks the dictionary and stays a key of its own: the language
  is a property of the lecture, not an opening preference, and a German deck
  may perfectly well want its projection unhyphenated. The case for `all` is
  that same German deck at `.narrow`, where one compound noun opens a hole in
  the measure that no rewriting closes. The live rule is scoped to the stage,
  so a table of contents, a search hit and the help sheet are never
  hyphenated, and it carries the same `manual` reset the print rule does,
  because `hyphens` inherits into code and URLs where a break is simply
  wrong. What it deliberately does not reach: the `hyphens: auto` inside a
  `::: cards` card and a `::: rows` term, which is not a preference but the
  rescue for a 320px measure a long word overflows outright.

- **`::: side {.middle}` centres the shorter pane against the taller one.** A
  short pane sat at the top of its half and left the rest of it blank, which
  on a two-line commentary beside a tall figure is most of a slide. The word
  rides in a brace tail against a closed slot table (`anchor: top | middle`),
  the same two words a `::: cards` row already uses for the same question, and
  the ratio stays positional: `::: side`, `::: side 2:1`, `::: side {.middle}`,
  `::: side 2:1 {.middle}`. `top` is the default and is what a bare `::: side`
  has always drawn, so no existing lecture moves – a figure captioned from the
  top is often captioned from the top on purpose.

  **It is the block's switch and not each pane's, and that is a fact about
  grids rather than a simplification.** A grid row is as tall as its tallest
  item, so the tall pane already fills the row and centring cannot move it:
  `align-items: center` therefore moves exactly the short pane, which is the
  whole of what "prose beside a tall figure" asked for. A second, per-pane
  word would only have bought the ability to leave the tall pane where it
  already is. `test/side-anchor.mjs` measures both halves of that in a browser
  – the short pane's offset changes, the tall pane's does not, and the row is
  the same height either way.

  It costs nothing downstream, by the same measure the ratio did: print sets
  `.side` to `display: block` and stacks the panes, so `PRINT_CSS` carries no
  rule and `print.html` is unchanged; the collapse mode does not touch
  `.side`. An unknown word in the tail, or two words answering the anchor,
  are both hard errors in the build and errors in `lint.js`.

- **`closing-image:` gives the closing slide a picture.** A `## closing:`
  chunk draws the deck's cover composition, and the four compositions that
  take a picture (`split`, `hero`, `beside`, `above`) drew their words with
  the picture track collapsed – a lecture could not end on the image it opened
  with. Two cases, two spellings, and only one of them is a filename:

  ```yaml
  closing-image: cover        # the picture the deck opened with
  closing-image: end-photo    # a different one - asset id, path, or https URL
  ```

  `cover` is a reserved word and names *which* picture, so a deck ending on
  its own opening image writes the filename once. (A deck with an asset
  literally called `cover` writes the path, `assets/cover.jpg`, which is one
  of the three forms anyway.) It draws through the cover's own
  `renderCoverArt` into the same slot, so the last slide divides the frame the
  way the first one did – which is why the closing slide now takes
  `cover-ratio` when, and only when, it has a picture to divide it for.

  **It does not replace `::: backdrop` on a closing chunk and is not the same
  thing.** A backdrop is a full-bleed ground *behind* the type and works on
  all ten compositions; this fills the picture slot of the four that have one.
  A backdrop written on the chunk still wins over both, exactly as it does on
  the cover, and does not lift the empty-track collapse – the track it would
  have filled is still empty.

  Three refusals, all in the `buildOnce` pre-flight so `--print-only` reaches
  them, all mirrored in `lint.js` as `bad-closing-image`: the key on one of
  the six compositions that draw no picture, `closing-image: cover` with no
  `cover-image` to reuse, and a `closing-image` in a deck with no `closing:`
  chunk. Purely additive – no existing `source.md` could have used the key,
  and every lecture in the repository builds byte-identical markup.

- **`node build.js <source.md> --squint` writes what a room would see into a
  file.** The projection shows far less than the source: collapsed, a chunk
  renders its heading, the first sentence of every paragraph and the promoted
  `**bold**` fragments, while lists, code, figures and formulas stay whole,
  `::: slide` and `::: script` change the rule for one chunk, and a
  `::: backdrop` or `::: overlay` is not inside `.chunk-body` at all. Anyone
  reading `source.md` – a person or a language model – reasons about text the
  room never gets, and the defects that follow are one shape: a slide that
  announces a list and withholds it, a sentence that points at something
  nobody can see, an instruction whose "how" sits in a continuation clause.
  The tutorial's own `#anti-patterns` chunk names the failure; nothing
  measured it. This is the squint test made mechanical, and step 8 of the
  authoring workflow – *build, open `audience.html`, press `C` on every chunk*
  – is now a command that produces a diff.

  It **reads a rendered page and never the source**, which is the whole
  design. The collapse is CSS and JS; a source-parsing extractor would be a
  second implementation of the exact rule this exists to stop people getting
  wrong, and would be wrong in the same places they are. Every line comes out
  of the built `audience.html`, walked state by state in a real browser, and
  "is this painted?" is answered by `Element.checkVisibility` rather than by a
  table of selectors. It walks **beats, not slides**: a chunk with `---` shows
  only its first segment when you arrive and an overlay with `from 2` is not
  there at all, so what arrives later is marked `+N`. And it carries the
  **withheld prose too, abridged** – the question a review actually asks is
  what the room did *not* get, and answering it in full would make the file a
  copy of `source.md`, so a hidden paragraph is one line: its word count and
  its opening. The count is the part that diffs, which says exactly the right
  thing – shortening a continuation moves nothing on the slide, and the file
  then changes one number and no text.

  The output is line-oriented and made for reading in a review and for
  `git diff`: one block per slide with its id, type, width, beats and note
  length, then one line per thing on it, each with a mark saying what it
  becomes – `.` a sentence the room reads, `-` a promoted bold, which the
  collapse renders as its own bullet, `•` a list item and `▸` the one a
  running agenda marks live, `|` code or a table row
  or a formula, `[` a block or construct that is on the slide whole, `~` prose
  the collapse withholds. Written to `squint.txt` beside the source, or where
  `--squint-out` says; `--squint-out -` writes to stdout. `--viewport WxH`
  reads at another size. Speaker notes are counted and never quoted: they are
  the one thing certain not to be on the projection, and `print-notes.html` is
  the file for reading them.

  **A construct is named with the one thing it is about**, which took three
  corrections found by reading the file rather than the lectures – each of
  them a line that named a construct and left out its subject. A `::: side`
  carries the ratio it splits on and its anchor (`side 2:1 · middle · first
  pane`), read off the wrapper's custom properties rather than off a class,
  with an equal pair reported as the `1:1` the room sees rather than as the
  nothing that was typed. A running agenda says which of its items is live and
  out of how many: a deck wearing `section: outline` draws the same list at
  every part, so without it five dividers are five identical blocks and the
  one fact that separates them is in none of them. And a two-cell list item is
  joined as the grid joins it – that last one a defect the file *induced*
  rather than reported, because `build.js` writes the agenda's numeral against
  its heading, and a `::: rows` term against its body, with no whitespace
  between them on purpose, the layout supplying the gap. Read flat that
  returns one word that is on no slide, `Anonymitycomes from the others`, and
  the review it was written for went looking for a typo the deck did not have.

  What it deliberately cannot see is in its own header: colour, contrast,
  overlap and anything below the fold. A slide can be in this file in full and
  unreadable on the wall – a `::: rows` body painted in the page colour
  measured 810×87 px, `visibility: visible`, `opacity: 1`, and was invisible.
  `--check-fit` answers the frame; this answers the words.

  It never fails a build: no `playwright-core` or no browser reports that it
  could not look and leaves the exit code alone, and with the flag absent the
  build is byte-identical and needs no browser. `--check-fit` and `--squint`
  now share one bootstrap, which also taught `--check-fit` to read
  `$PSI_CHROME` – the variable the test suite and `docs/site/shoot.mjs`
  already read, and the only way to point either at a browser that lives in
  the Playwright cache rather than in `/Applications`.

- **`{.center}` in a chunk's attribute tail sets that chunk's prose on a
  centre axis**, on the projection and in the cockpit and not in the printed
  document – the second non-width class the tail takes, beside `.bare`, and
  the same kind of switch: where words sit on a slide is not a question a
  document asks, so `PRINT_CSS` carries no rule and `print.html` is unchanged
  for every existing lecture.

  The case is the line or two under a figure. Left-aligned, a caption starts
  at the far edge of a `.wide` slide while the drawing sits in the middle, and
  the two read as two unrelated blocks. It reaches
  `.chunk-body > .reveal-segment > p` and nothing nested, so a list, a table,
  a code listing and the prose inside a `::: side` pane or a `::: cards` row
  all keep the left edge they need.

  **It is a class an author writes and deliberately not a default for the
  `figure:` tag.** That was built first and reverted on the evidence: the
  seven-line paragraph under `lectures/diagrams` `#flowchart` came out ragged
  on both edges and hard to read, and no selector knows how long a caption is.
  It moves the prose and not the heading, because where a heading sits is
  already `style.headings`'s question and a chunk class answering it too would
  be a second, stronger way to say the same thing that
  `style: {headings: left}` could no longer override. Refused on a `title` or
  `closing` chunk by the guard that already refuses `.bare` there – a cover
  composition decides the width, the heading and, through `cover-align`, where
  its words sit.

- **A gate for the two characters that mean something else inside build.js's
  template literals** (`test/gates/inlined.mjs`). Roughly two thirds of
  `build.js` is CSS and runtime JS held in template literals, where a raw
  backtick ends the literal – including one inside a comment, which is where
  it always happens – and a single-backslash regex escape is eaten by the
  literal, so `/\s+/g` ships as `/s+/g`, a regex matching the letter s. The
  first is loud but names the wrong thing: `SyntaxError: Unexpected
  identifier 'hidden'`, eight thousand lines in, in a CSS comment about an
  attribute, and it costs a build to find out. The second is silent, and cost
  a search index with every `s` stripped out of its text. The gate names the
  line and the literal in milliseconds, and both halves were verified by
  introducing each defect and watching them fail. The third documented trap –
  an unterminated `/*` swallowing every rule after it – already refuses the
  build in `assertStylesheetsWellFormed()` and is not repeated.

- **A heading can be the document's without being the slide's.**
  `## figure: How a crawl is scored {.full #loop .bare}` keeps the heading in
  `print.html` and in the search index, and takes it off the projection. `style: {headings: off}` is the same switch for a whole
  deck. The case is a talk that is a run of `::: draw` figures with speaker
  notes: the room looks at the drawing, and the deck still needs a name per
  slide to navigate by and to print. Leaving the heading text out gives up all
  four at once; this gives up only the slide.

  `off` sits in the existing `style.headings` key beside `left` and `center`
  rather than in one of its own, because the two readings are one question -
  what the projection does with a heading - and a second key's only legal
  combination with this one would have been "off, and also aligned left".

- **A backdrop can be revealed, and text can wait for the beat.**
  `::: backdrop pic {.cover} reveal full, right 45%` walks the picture's
  *window* across the slide's beats: a photograph that retreats to free the
  paper the title is written on, or – with `over` in the class tail –
  one that grows over the title and covers it. `::: overlay {.left} from 1`
  is the other half: a block of type that arrives on a beat, which is what
  makes the picture half work on a slide with no body to split.

  It is a window and not a size. `clip-path`, animated, with
  `background-size: cover` still resolved against the whole slide, so the
  photograph stays exactly where it is and the frame opens over it;
  animating a width instead zooms and slides the picture while it is being
  revealed. The places are indexed by the beat rather than pushed into the
  ordered beat list, because the backdrop is a sibling of the content and
  document order would put every one of its places before every reveal
  segment – and the move this exists for is the one where the picture
  retreats and the words arrive in the same beat.

- **`## outline:` – the agenda where the author puts it.** The same list
  `section: outline` draws, as a chunk, for the place a lecture most often
  wants its plan: right after the cover, where there is no column boundary
  for a divider to be generated at. Before the first part nothing is live
  and every item is read at full strength – a list nobody has started is a
  plan, and recession is what says *not the one we are on*. Unlike a
  divider it prints.

- **A section divider can carry its own content.** The lines between a
  `# Heading` and the first `##` chunk used to be dropped without a word;
  they are the divider's slide now. A blockquote opens the part on a
  quotation, a `::: backdrop` on a photograph, a `::: draw` on a figure –
  three things authors ask for, no vocabulary added for any of them. Those
  words print as a lede under the part title; the divider slide itself
  never has.

- **`cover: quote`** – the talk opens on a claim rather than on its own
  name. The title chunk's body is the sentence; the lecture's title reads
  as the attribution under it. **No quotation mark**: a sentence alone on a
  slide with a name under it already reads as a quotation, and the mark is
  what gets added when the composition is not trusted to say so.

### Changed

- **Breaking: a code fence is what CommonMark says it is, in every reader.**
  Three or more backticks or three or more tildes, indented at most three
  spaces, closed by a run of the same character at least as long. The
  parser and the reveal split knew only three backticks at the start of a
  line, so a `---` inside a `~~~yaml` block, or inside a four-backtick block
  that shows a three-backtick one, was cut into two beats, while the image
  readers knew `~~~` and any indent. One rule now lives in `tails.mjs`
  (`fenceTracker`) and build.js and lint.js both read through it. A deck that
  wrote a `---` inside such a block has one beat fewer, and its code block is
  whole again. A fence-looking line inside a multi-line HTML comment is the
  comment's text, as marked reads it, so a draft commented out together with
  its code no longer opens a fence that swallows the slides below it.
- **Breaking: a code fence still open at the end of the file is refused.**
  Every slide after the opener was read as one listing and the build
  exited 0, while the linter said only `orphan-column`. The build names the
  line the fence opened on; the linter reports `unclosed-fence`.
- **Breaking: a `::: cols`, `::: side`, `::: slide`, `::: script`,
  `::: marginalia` or `::: embed` left open is refused.** The build closed it
  at the next heading without a word while the linter reported
  `unclosed-directive`; it now stops with the same words and names the slide.
- **Breaking: a trailing `---` is a beat whether or not a blank line follows
  it.** Written straight above the next heading it was dropped, and a
  `::: footnote` after it arrived a beat early; with a blank line it was kept.
  The linter counted it either way. A deck with a `---` directly above a
  heading has one click more on that slide, which is what the linter already
  said it had.
- **Breaking: every Markdown spelling of a picture is weighed against the
  2 MB cap.** `![a][ref]` with a `[ref]:` definition in the same chunk and
  `![a](<path with spaces>)` were inlined by the Markdown renderer but never
  seen by the reader that applies the cap, so an oversized one shipped as an
  external path; it now fails the build like any other, and
  `--optimize-images` converts it. A path with `?v=2` or `#frag` after it is
  read and inlined as the file it names – it used to be found and then left
  external. A picture inside a code fence or a code span is no longer counted
  at all.
- **Breaking: `fonts:` takes the four roles or the word `none`.**
  `fonts: off` shipped the whole bundle and `fonts: {heading: Anton}`
  embedded nothing, both without a word. The build now refuses either; the
  linter reports `unknown-font-role`.
- **Breaking: an `{#id}` may not be the key a chunk without an id gets by
  position** (`c<column>-<chunk>`). The two articles shared one reveal slot
  and one sync target; the build refuses the pair as a duplicate id, and the
  linter reports it as `duplicate-id` on the chunk without one, under
  `--allow-missing-ids` too.
- **Breaking: building needs Node 22 or newer.** Node 20 reached its end of
  life in April 2026; `engines` in `package.json` now says `>=22`, and every
  workflow in `.github/workflows/` runs on 22, which the desktop app's jobs
  already did. No code changed for it: the change is what the project tests
  on and says it supports. The
  built HTML is unaffected: it needs a browser, not Node.

- **The live views' keys are bound in one table, `commands.mjs`.** Internal:
  the `?` panel is rendered from it and the key map looks every press up in
  it, where both used to be written by hand beside each other. No key changes
  meaning – a fixture of every press the old key map answered, per view, is
  held by the `commands` gate, which replaces `help-keys` and keeps its check
  that every answered key has a row. The table reaches both live views as
  `window.PSI_COMMANDS`, and the desktop app stages `commands.mjs` with the
  engine.
- **Breaking, strictly: an `{#id}` may not start with `psiINT-`.** Every id
  the build invents now starts with it – the cockpit's and the projection's
  chrome (`psiINT-clock`, `psiINT-stage`, `psiINT-toc`, the prompter's
  `psiINT-souffleuse-*`), the editor's `psiINT-dge-*`, the ids inside an
  inlined SVG asset (`psiINT-fig-N-`) and a figure (`psiINT-dgN-`), and a
  `::: pulse` question's element (`psiINT-pulse-<key>`, where it was
  `pulse-<key>`; the key the Pulse server files it under is unchanged). A
  chunk with an id such as `#clock`, `#stage` or `#toc` used to be the element
  the chrome's code found, so the chrome acted on the slide and the build
  exited 0; the tutorial's own `#toc` chunk needed a workaround. An author id
  in the reserved range is refused on a `##` chunk and a `#` column heading,
  by the build and by the linter as `reserved-id`. The match is
  case-sensitive, as the browser's is, so `psiint-` and `psi-` stay free. No
  lecture in this repository or in the content repository uses such an id.
- **A `--pdf-*` option that would do nothing is refused.** `--pdf-beats`,
  `--pdf-size`, `--pdf-zoom`, `--pdf-zoom-max` and `--pdf-collapse` without
  `--slides-pdf`, and `--pdf-out` without any PDF flag, used to be ignored by
  a plain build; they now stop it and say which flag they belong to. With
  `--print-pdf` or `--print-notes-pdf` alone the slide options are refused as
  well, since a document takes none, and `--pdf-out` is refused when more than
  one PDF is asked for, since it names one file. A command that used
  `--slides-pdf` refuses the same things it did, in the same order.
- **The two documents read at a screen size in a browser.** `print.html`
  and `print-notes.html` set their text at 10pt on screen, so the measure
  came out at 560 px and a figure at 450 px. On screen the root size now
  follows the window, from 15 px on a phone to 18 px on a large monitor
  (16.3 px at 1440 wide, a 685 px measure). Paper keeps its 9pt.
- **The documents have a lightbox.** Click a figure, a diagram, a code
  block or a display formula in `print.html` or `print-notes.html` and it
  opens over the page, sized to the window: the wheel or a pinch zooms under
  the pointer, a drag pans, `+` / `-` / `0` zoom from the keyboard, Esc or a
  click closes. It is the documents' first script, a few KB; without
  JavaScript the page is what it was, and none of it reaches paper.
- **The documents carry tools for the person reading them.**
  `print.html` and `print-notes.html` are read on a screen after the
  lecture as much as on paper, and both now give that reader a contents sidebar, highlights with notes, a way
  through them, an export, and highlights that print. All of it is theirs:
  it stays in their browser and nobody else sees it. It is separate from the
  lecturer's `> annot:` annotations, and the live views carry none of it.
  `reader: off` in the frontmatter ships the plain document (the lightbox
  stays); an unknown value fails the build and lints as
  `unknown-view-default`. The words it adds are 42 new label keys, all
  beginning `reader-`, so `labels:` reaches each one.
- **Contents sidebar.** The slides are listed down the left, grouped by part
  and numbered with the numbers the page prints, and the one the reader is
  in is marked as they scroll. Each part folds to its heading: the one
  being read opens by itself and closes again when the reader moves on, a
  chevron beside a heading opens any other by hand, and a folded part shows
  the sum of its highlights. From 1216 px wide it stands beside the text;
  narrower, it folds to a button top left that opens it over the page. From
  920 px the layout keeps a margin free on the right for notes. The printed
  contents page stays as it was.
- **Highlights and notes.** Select words in a slide, press the button at the
  end of the selection, and they turn yellow with a card for an optional
  note – in the right margin at the height of the highlight, or under its
  paragraph in a narrow window. A click on a highlight opens its card again,
  whose one action, *Remove*, takes the highlight and its note, acts at once
  and leaves five seconds to undo; emptying the field deletes the note
  alone. A selection that overlaps a highlight grows it. The words of a code
  block take a highlight as prose does, and only their ground turns yellow.
  A figure – a picture, an inlined vector or a `::: draw` diagram –, a code
  block and a display formula carry a *Highlight* button in the corner that
  marks them whole, without opening the lightbox. In the lightbox, *Mark a
  spot* (also `m`) sets a small yellow dot on a figure; on a diagram it
  snaps to the part under the pointer and follows that part through a
  rebuild. Speaker notes cannot be highlighted.
- **Going through them.** Once there is a highlight, a small bar at the foot
  of the window shows `‹ 3 / 12 ›` with a switch between *all* and *with
  note*; the arrows, or `n` and `p`, go to the next and previous one in page
  order and open its card, stopping at the first and the last. The contents
  sidebar shows each slide's count. With a mouse, the lightbox's *Mark a
  spot* shows `m` faintly and the *?* names the keys; a touch screen shows
  neither.
- **A finger reaches every control.** Under a coarse pointer each of the
  reader's controls takes at least 44 by 44 CSS px to the touch – the
  sidebar's entries and chevrons, the menu, the bar, the buttons on figures
  and in the lightbox, a card's field and action – while the small glyphs
  stay small.
- **Export and import.** The foot of the sidebar holds *Export highlights
  (.md)*, *Import* and *Delete all*, and a small *?* that opens a few short
  lines: what can be highlighted and how, the keys (only where a keyboard is
  likely), and why the export is the backup – the browser's storage is lost
  with its site data, in a private window, and to the browser's own
  clean-up, which in Safari follows seven days of use without this page.
  The export, `<lecture folder>-highlights.md`
  (`-markierungen.md` under `lang: de`), reads as it stands – a heading per
  slide with its number, each quote with its note under it, a figure or a
  formula named in words – so a student can send it to the lecturer. Each
  entry also rides in an HTML comment, which is all *Import* reads: it
  merges by entry, the later edit winning, and says how many were new,
  updated and not found.
- **Highlights print.** On paper a highlight stays yellow, also with the
  print dialog's background graphics switched off. One with a note ends in a
  small number, and the note stands under that number in the outer margin
  the printed page keeps free, at the height of its line. A figure's frame
  or dot prints with it. The sidebar, the bar and the buttons do not print.
- **Where highlights are kept, and what a rebuild does to them.** They are
  filed in the browser under the lecture's folder name. Opened from disk,
  Chrome and Safari share them between the two documents; Firefox keeps one
  store per file, and the export carries them across. Under `--serve` all
  three share. A rebuild that moves the words carries a highlight with
  them; one that removes them lists it with its note at the foot of the
  sidebar, and nothing is dropped. Where the browser refuses storage, the
  highlights last as long as the tab and the sidebar says so.
- **A drag on a picture in the lightbox pans.** The browser's own drag of
  the image used to end it after the first move.

- **A figure's labels are set at the size of the words beside them.** In
  the live views a `::: draw` figure used to fill its column whatever that
  did to its type, and auto-fit then grew the slide's words up to 2.2x while
  the drawing stayed put – measured on a keynote at 1600x900: body 51 px,
  footnote 40 px, figure labels 16–27 px. A figure's base label now lands at
  body size, on the fixed canvas described under *A figure is drawn on a
  canvas* below; a drawing too large for its canvas is a stop for auto-fit
  and takes its own slide's type down with it, `style: {figure-type:
  0.6–1.6}` scales the relation for a deck and `{.figure-type-N}` for one
  chunk, and the build and `--check-fit` say when a drawing is too dense for
  a room: `figure-overflows-canvas`, `figure-type-small` where the labels
  land under what a back row reads, and a label-to-body report and a
  body-type median in `--check-fit`. **This moves what an existing
  deck renders**: figures that were larger than the running text shrink to
  it, and the words on a slide with a dense figure come down to the figure.
- **`.full` is wider than `.wide`.** The 14% frame padding clipped both to
  the same 1152 px at 1600x900; an author-written `.full` chunk now pads 6%
  and reaches 1408 px. The cover, the closing slide and dividers keep the
  14% frame.
- **`.center` on a chunk centres its heading and its footnote** with the
  paragraphs, and `style: {labels: off}` hides the footnote's eyebrow in the
  live views (print keeps it).
- **`::: rows` sizes its term column to the longest term** rather than a
  share of the width, and a term in `rows` or `cards` never hyphenates.
- **A `::: footnote` written after a `---` arrives with that segment**
  instead of standing from beat 0.
- **A `[diagram]` warning names its source line**, and an edge's two
  endpoints.
- **German `+ Anmerkung` is `+ Notiz`.**
- **A figure set `style: {blocks: left}` puts its ink on the text edge**, not
  its box: diagram-core emits the reserve as `--dg-ink-x` and the stylesheet
  shifts by it. Measured on a keynote, the gap between heading and first box
  went from 20–43 px to 0. Centre stays the default, because a deck without
  `headings: left` centres its headings too.
- **One block gap** under the heading, between reveal segments and between
  paragraphs (`--block-gap`); a beat boundary used to be tighter than a
  paragraph break. Live views only, and it moves existing decks by some tens
  of px vertically.
- **A `::: rows {.clear}` stack keeps its own row gap**: the clear ground's
  `gap` shorthand tripled it (93 px between 61 px rows).
- **`emph` on a `.bare` element emphasises the ink and draws no outline**,
  the correction `bars` already had; a lit table cell is accent ink, not a
  red rectangle around one word.
- **A footnote stops following the zoom up**: `.margin-note` is clamped at
  what it measures at the opening zoom.
- **`::: expand` chips wear the author's label** instead of a three-letter
  abbreviation.
- **`--frames` and `--check-fit` wait for the slide to stop animating**
  before a screenshot; a backdrop's 620 ms reveal used to be caught halfway.
- **In the cue cards, the press on a beat's last card is the click.** It used
  to move the cursor onto the rail's entry for the click, and only the press
  after that reached the projection – one press per beat on which the room
  saw nothing. Walked on `lectures/spoken-talk`, the talk from its first
  card to its last took 34 presses and takes 25. Backspace is the mirror
  image: on a beat's first card it takes the click back and lands on the
  last card of the beat before, so each press back still undoes exactly one
  press forward. The entry the next press brings up is now drawn as the
  next one, which on a last card is the click itself.
- **A stage direction in a speaker note costs no press.** A paragraph that
  is only `[Pause.]` or `[Lachen abwarten.]` used to be a cue card of its
  own, and every card is a press. It now rides the card before it – a pause
  after words – or, where the note opens with one or a `[Klick …]` came
  between, leads the card after it; one at the head or foot of a paragraph
  rides that paragraph's card instead of being dropped beside its bolds. It
  is set as a direction, small and italic in the soft ink, with every word
  as written. `lectures/spoken-talk` walks in 23 presses instead of 25.

- **The editor writes a gap back in the unit its line wrote it in.** A drag
  on `below ufw gap 5lh` used to come back `gap 4.4` – rows, the same
  distance in a different ruler, which the next change of grid then moved.
  Three paths were worse and moved the box at once: the `side` swatches, the
  `of` field and the dock chip wrote the label-height count back with no
  suffix, where it was read as rows. Every writer of a `gap` token now goes
  through one helper that spells it the way the line does; the panel's `gap`
  field shows `5lh` and takes `0.6lh`; and the sibling-gap guide offers a gap
  written in label heights, which it used to skip as not a number, and writes
  the sibling's own spelling. A gap nobody wrote is still written in rows.

- **The overlap census compares ink, and a label is compared line by line.**
  A `text`'s box is its block of line boxes – as tall as `DG_LINE_H` per line
  where only `DG_INK_H` of it is glyphs, and as wide as its *widest* line –
  so the check carried a 24 px floor wherever either side was a text, and
  24 px is more than a whole line of figure type. The geometry it exists for
  crosses an outline by a fraction of one line by construction:
  `lectures/network-security` `#ns-a41` shipped a three-line verification
  block printed across the box above it, at 5.5 px, with a silent build, a
  clean `--check-fit` and a clean lint. A text is now the rectangles it
  actually inks, one per line, and everything meets at the same 2 px
  `DG_OVERLAP_TOL`. Both false positives the floor was raised for stay
  silent, and so does the shape that made them – a two-line value whose long
  line is nowhere near the chevron standing beside its short one. No figure
  in the repository gains a warning and no drawing moves.

- **And it says the overlap in rows, with the drawing's own px beside it.**
  "overlap by 76×15 px" described a thing the room sees as 145×28: a figure
  is scaled to fill its canvas, by about 1.9 in the case the check was
  written from, and the compiler cannot know that scale because the fit
  happens in the page. So the number is named rather than guessed –
  `overlap by 5.38×0.06 rows (215×3 px of the drawing's own grid, which the
  slide scales to fill its canvas)` – and the unit is the row, because a
  `gap` is measured in rows on both axes and a `gap` is what the sentence
  after the number tells the author to write.

- **The reference decks stand on the figure defaults.** `network-security`,
  `tutorial`, `python-intro`, `spoken-talk` and `diagrams` built with 44
  canvas warnings between them and now build with one, the box in
  `diagrams` `#typefit` that is there to show the warning. The figures were
  redrawn rather than silenced: about ninety written sizes left
  `network-security` alone (`h` 76 → 41, `same as` 69 → 29) because a chain
  of peers now settles them, its smallest base labels went from 10 px to the
  deck's 28 px body type, and its slides taller than the frame from 23 to 12.
  Four figures in the five decks carry a `frame` of their own, each a
  specimen beside its own source or a listing no arrangement folds, each
  with a comment saying so. Wording is unchanged in `network-security`;
  line breaks inside labels moved.

- **The canvas reports say how far off a figure is in px as well as in
  labels.** `figure-overflows-canvas` decides at half a pixel and reported
  the overshoot in base labels to one decimal, so "over by 0.2 across" was
  anything from 2.3 px to 3.7 px and an author shortening a label against it
  built three times to find out which. Both the complaint and
  `--check-fit`'s per-figure room line now spell `<labels> <axis> (<px> px)`.
- **An edge's `side` is judged on the beats the arrow is on screen.** Only
  the pair of words lying across the routed line can move a label, and the
  check that said so ran on every beat whether the edge was drawn in it or
  not – so an arrow revealed by the very step that levels its two ends was
  refused `side top` for a state nobody ever sees it in. It is a post-pass
  now, over the beats at which the edge is visible and carries a label. An
  edge that really does change axis while visible is still warned about, by
  beat, because the word acts on one press and not on the next. No drawing
  moves: the geometry was already per beat, only the sentence about it was
  not.
- **A brace's label hangs from the edge that faces its bar.** A label block
  is drawn centred on its origin, and a brace puts that origin a fixed 9 px
  clear of the tick end – so a two-line label on `side bottom` hung half its
  height back up and printed its first line across the bar, with nothing the
  source could do about it, because `pad` moves the brace and carries the
  label with it. The first line of a `bottom` label now sits where a one-line
  label sat and the rest grow downwards; a `top` label is the mirror. `left`
  and `right` keep the centring, because there the label runs away from the
  bar along its own anchor, and so does a `.turn`ed label. The shift is the
  block's height less that one line's, so **every one-line label in the
  corpus is byte-identical** – `lectures/spoken-talk`'s board figure carried
  a comment saying its label had to stay one line, and it no longer does.
- **A figure is drawn on a canvas.** Every `::: draw` in a chunk's own body
  gets a fixed box: the column wide, sixteen label-heights tall, labels at
  body size. A drawing inside it is never scaled and its slide settles at
  the zoom every other figure slide gets – one heading size, one figure box
  across a deck, where a box sized from the drawing's own extent made
  every figure slide settle at a zoom of its own. A drawing
  wider or taller than the canvas is scaled to fit and warned
  (`figure-overflows-canvas`, with the overshoot per axis); one using less
  than half the area is warned (`figure-underfills-canvas`).
  `::: draw frame WxH` and a `frame WxH` / `frame none` line in
  `draw-defaults` are the deliberate exceptions; `lectures/diagrams` and
  the figure manual decline the canvas because they are catalogues. The
  editor draws the canvas as a dashed rectangle. `figure-type` says how
  many labels the canvas holds, since the canvas is the column at the
  label size it sets.
  A stacked divider (`# Heading {.stack}`) is on a canvas too – `.full`
  wide and 20 labels tall, the 0.72 of the slide its rule allows.
- **A cover's figure is not in a text column, so it is not on a canvas.**
  A `title:` or `closing:` chunk's body is placed by the cover composition –
  `beside` and `above` hand it to the art panel `cover-ratio` divides the
  frame with, `masthead` and `quote` set it as a field beside the title pair
  – so the chunk canvas was several times too wide and far too short for it.
  Measured on `lectures/python-intro`, whose four stacked boxes stand
  comfortably in a 34% panel: the build reserved a `.standard` column sixteen
  labels tall and warned `figure-overflows-canvas`, and the deck answered
  with `frame none` and a comment. A cover figure now keeps the box that hugs
  it, like a figure in a card, and the workaround is gone. Two smaller
  disagreements went with it: a title or closing chunk is stored as `.full`
  wide, which is what both renderers emit and what `lint.js` already
  resolved, so `--check-fit` and the figure warnings stop naming two
  different columns for one slide; and a cover is left out of `--check-fit`'s
  body-type median in both directions, because the type on it is the
  composition's and measuring it reported "#title settles at 23 px, 26% under
  the deck – its figure is what took the slide down" about a slide nothing
  took down.
- **A gap is measured in labels, and its default clears an arrow.** The
  default `gap` on a relational placement was 0.25 rows – on a keynote's
  grid a head with no shaft, which is why no tracked deck had an unwritten
  one. It is now one label-height unjoined and about 1.6 between two
  elements an edge joins; a written gap keeps its meaning; an exposed run
  under 1.5 labels warns `edge-short`.
- **Peers share one size.** Boxes joined by `right of` / `left of` share
  width and height, boxes joined by `below` / `above` share width, both
  measured over every label a step will give a member, so a row comes out
  level and a cell never overflows a later label. `row a, b, c gap 0.8`
  and `col` say it in one line and level members against everything else
  they stand in; a written `w`/`h` on one member is the chain's number;
  `{.own}` ends a chain; `same w as` / `same h as` take one axis, on a
  `zone` too. A table row's height follows its tallest cell. A written
  `h` under its label and a written table `row` under the type's line warn.
- **A box's padding is measured in its own type**, so a `.large` box does
  not sit tight and a `.small` one does not float; a written `pad` stays a
  grid number. **`gap 1.5lh` / `pad 0.6lh`** write a spacing in label
  heights, the unit the rules are stated in. **`table b … same as a`**
  copies another table's columns and spacing. **A whole line of a label in
  `~…~` is a second register** – smaller and muted, so a question over a
  verb is one text centred as one block. **`--check-fit` prints one line
  per figure** with canvas, drawing and room per axis.
- **A size from a `default` layer is a chain's floor, not a pin**: a
  member is at least the layer's size and takes the chain's maximum where a
  peer needs more, so a `default box h 2.5` no longer keeps a row from
  levelling; a number on the element's own line still pins.
- **A zone reserves a band, and what stands in it is placed there.**
  `z.inner.left` … `z.inner.cy` name the band under the caption;
  `box a "…" in z` (with `gap N` and `left | right | top | bottom |
  center`) places an element in it, `row a, b, c in z center` a whole
  run; a zone written without `w` or `h` wraps what is placed in it, from
  beat 0; a child too large for a written band warns, and a text hung off
  a container member that lands inside the container's outline warns.
- **A picture slide opens centred.** A chunk whose body is one drawing or
  one image and nothing else, or a `statement:`, frames what it paints:
  the camera centres what the beat on screen paints rather than the box the
  reveals will fill, so a short first beat sits in the middle of the frame,
  at the cost of a camera glide per press. Every other chunk keeps its head
  at the top. `{.middle}` and `{.top}` on a chunk override that in either
  direction; a `::: footnote`, `::: marginalia` or `::: expand` does not
  count against the shape. A stacked divider keeps
  its heading as a heading. A `statement:` paragraph set entirely in
  italic is the quiet line. `hyphenate: all` leaves centred prose,
  dividers and address-like tokens alone.
- **A relabelled text keeps the edge its placement pinned.** A free text's
  width is an estimate, and its words used to be centred on the estimated
  box, so a `label` step that swapped in a longer string moved the words
  although nothing in the source moved them. The placement's held side
  (`anchor tl`, `right of`, `flush left`, `align x left`) is now the edge
  the words hang from. `.turn` joins the anchors a `style` step may not
  change.
- **A table's columns take their alignment from a tag default**:
  `default box @t-col-0 {.left}` ranges one column and leaves the others
  centred; the alignment belongs on the columns that differ, never on the
  table line, because a tail lands on every cell as its own class.
- **An elbow's arrival run is long enough to read.** The rail sits halfway
  across a roomy gap and slides toward the source in a tight one so the
  run after it is a label-height plus the head; where the gap cannot give
  both runs, `edge-short` names it.
- **The dash patterns are multiples of the line they pattern**: `.dashed`
  is 2.2 line-widths of ink to 1.5 of paper (half the old period, so a
  dashed box stops out-shouting a solid one), and `.dotted` is a disc a
  line-width across every 2.5 – it reads as dots for the first time.
- **A muted dot is a plain dot in the muted ink.** `.muted` thins a line
  to 1.05 and `.dotted` draws a disc one line-width across, so the pair drew
  dots of about 1.9 px on a slide – anti-aliased below their own colour
  (2.56:1 at the darkest pixel on the light themes, where a solid muted line
  reaches 2.76) and carrying a quarter of a muted line's ink or less on all
  seven themes. The pair is now floored at the plain weight, 1.4, with the
  gap stated against the floor, so it is `.dotted`'s pattern in `.muted`'s
  ink; a `.thick` or `.emph` line keeps its 2.6. A `plot`'s grid is this
  pair, written by the compiler, so every grid reads again. No SVG byte
  moves; the 79 strokes in `diagrams`, `tutorial` and `network-security`
  that carry the pair are the only computed styles that change.
- **`.left` / `.right` on a free text at a coordinate anchors it on that
  edge.** It used to centre the block on the point and the author wrote
  `anchor left` 37 times in one deck. A block that means the centring says
  `anchor center`.
- **The ink edge is what a reader can see.** `blocks: left` aligns a figure
  by its leftmost painted element, skipping frames that draw neither
  outline nor fill (a `.bare .clear` table), and `flush left` on a relative
  placement aligns ink to ink the same way.
- **`.muted` and `.dim` keep their contrast on a toned ground**: a muted
  word is mixed against the ink rather than a fixed token, and a dim
  element's ink alpha is separated from its ground alpha. Measured 4.1:1
  or better for dim labels on every tone.
- **A zone's caption is inset by a third of a row** (`zone … pad n` sets
  it), at the foot as at the head.
- **An edge label its own line runs through gets a paper halo.**
- **A `::: footnote` never hyphenates on the projection** and wraps
  `pretty`, or `balance` on a `.center` chunk; print keeps its hyphens.
- **An elbow rail running along the side of a box** is a compiler warning
  naming the fix. `edge 0,1.5 -> box`, an edge from a free coordinate, is documented –
  it always worked and no document said so.
- `--check-fit` measures what the camera framed (a `.middle` chunk no
  longer reports a phantom overflow) and reports each figure's canvas fill.

- **A `question:` chunk is no longer centred on the projection.** It was the
  one chunk type whose treatment set an alignment axis, and the axis reached
  half the slide: `.chunk-body` resets to left, so a question with a paragraph
  under it drew a centred heading over left-aligned prose, and the printed
  document never centred it at all, so the two views disagreed. The heading now
  sits where every other type's does. Where the axis is wanted, `{.center}` on
  the chunk sets its own paragraphs on a centre line, and
  `style: {headings: center}` sets every heading in the deck – which is the same
  split the format already makes everywhere else: centring reads well for one
  or two lines and badly for a paragraph, and only the author knows which chunk
  is which. A deck that wants exactly the old look writes
  `style: {headings: center}`. Nothing about the source format changes, and no
  deck stops building; a question slide with prose on it comes out on one axis
  instead of two.

- **The `::: draw` opener has no braces: `::: draw 150x56 autoplay 1200 cycle`.**
  It was the one block line whose tail held `key=value` options
  (`{unit=150x56 autoplay=1200 cycle}`) where every other `{…}` in the format
  holds sigil tokens – `.word`, `#word`, and inside a draw body `@word` and
  `!word`. Now the grid is positional, as the ratio is on `::: side 2:1`,
  and playback is two keywords after it. The old form is refused with the new
  spelling of that very line in the message; `tools/migrate-draw-opener.mjs`
  rewrites a whole repository (`--check` reports without writing). The
  opener's `{#id}` is gone with the braces – it was stored and used for
  nothing but the compiler's error prefix, which now names the chunk, or for a
  divider figure the column, instead of "a chunk with no id". The compiler is
  handed `unit=WxH` alone and refuses anything else; `DG_HOST_OPTS` no
  longer exists. The figure's source payload carries the whole opener as one
  formatted line, which is what the editor's clipboard tier writes – it used
  to rebuild the opener from the compiler's attributes and so dropped
  `autoplay` and `cycle` on every copy.
- **One `{…}` tail parser for build.js and lint.js**, in the new zero-dependency
  `tails.mjs`, together with the slot tables that were declared in both
  files. A word from no slot is `unknown-class` on every tail (it was
  `unknown-width` on a heading and `bad-side-class`, `bad-cards-class`,
  `bad-rows-class`, `bad-overlay-class`, `bad-backdrop-class` on the
  directives); two words from one slot are `same-slot`; a token without its
  sigil, an `#id` on a directive, or an empty `{}` is `stray-attribute`. The
  directive is named in the message, never in the code. Inside a draw body
  `bad-diagram-attribute` is split into what it meant: `name-in-tail`,
  `empty-tag`, `stray-attribute`, `duplicate-removal` and the previously
  missing `conflicting-class`. No lecture ignored any of the old codes.
- **A written default is now known to be written.** `::: rows` anchors
  `middle` unless the author wrote an anchor, and a scrim with no photo is
  refused even when the scrim word is the default – both used to re-split the
  raw tail by hand; the parser's `written` flag answers them.
- **A directive line the build cannot read is refused, never left as
  prose.** `::: backdrop {.blur}` (no picture), `::: cols 4` and
  `::: overlay {.ink} junk` printed themselves on the slide with exit 0
  while `lint.js` refused them; the build now says which line it could not
  read and what the directive takes, the guard `::: side`, `::: cards` and
  `::: rows` already had. `lint.js` gains `bad-cols` and `bad-overlay`. `autoplay N` on a figure
  with no `step` block is refused in both files – it was a number the
  drawing ignored. A source with Windows line endings used to build to a
  deck with no chunks and exit 0, because every matcher anchors on `$`;
  build and lint normalise to LF on read, and the watch server splices an
  editor patch in the same coordinates.
- **Two new gates.** `tails` holds the shared parser to its contract without a
  build; `legacy-draw-syntax` keeps the old opener out of every `source.md`
  and inventories every other survivor against a reviewed allowlist. The
  corpus gate now asserts how many blocks each file holds, and covers
  `lectures/decoration/` too.
- **`--watch` watches the folder and filters on the file name.** An editor
  that saves atomically – vim, gedit, VS Code by default – writes a temporary
  file and renames it over the original, which gives the name a new inode. On
  Linux inotify follows the inode, so a watch on `source.md` itself went quiet
  after the first such save and every later one built nothing. A directory
  watch survives the rename. The 80 ms debounce and the one rebuild per save
  are unchanged, and an event for any other name in the folder is ignored.
- **A build renders all four views before it writes any of them.** The
  pre-flights refuse what can be seen before a renderer runs, but a defect
  that only one renderer trips over used to leave two new files and two old
  ones side by side – a projection that had moved on from its handout, with
  nothing on disk saying so. Now either all four files are the new build or
  none of them is, and a failed rebuild leaves the last good one whole.
- **`ws` is a dependency, not a devDependency.** `--watch` is a documented
  command and loads `ws` through `import('ws')`, so an installation made with
  `npm ci --omit=dev` – which is what a packaged copy of the engine gets – had
  everything it needed except the one module the watch server starts with.

- **Breaking: every setting in a `{…}` tail is written with its dot, and the parsers
  refuse anything else.** `::: cards`, `::: rows`, `::: overlay`, `::: backdrop`
  and `::: side` accepted `{outline middle}` and `{.outline .middle}` alike –
  the dot was stripped – while a chunk heading and a `::: draw` box took the
  dot and nothing else, so one thing had two spellings and an author could not
  tell which was the real one. Now one sigil rule holds everywhere: `.word` is
  a setting, `#word` an id, `@word` a group. A dotless word on a slot directive
  is an error in the build and in `lint.js`, with the dotted spelling in the
  message. The chunk tail is held to the same standard from the other side: a
  token with no sigil (`{wide #id}`) was dropped in silence and the chunk built
  without its width – now a `stray-attribute` error – and two widths, or two
  answers to one `style:` key, let the last one win – now a `same-slot` error,
  the refusal the slot directives already made. The affected directives are
  post-1.0.0 and unreleased, so no released source changes meaning.
- **A chart's columns draw no outline, are filled at a column's strength,
  and `emph` on a column is a fill.** A `bars` column was an ordinary box: a
  1.4 outline standing on a 1.05 baseline, and under `emph` a 2.6 accent
  outline crossing that baseline at the foot of every marked column. The
  outline encoded nothing (Tufte's data-ink), so a column now arrives
  `.bare` – the author's own `.thick` displaces it through the stroke-weight
  slot – and `emph 2` turns column 2 solid accent, which is what `.tone-4`
  already means. Without an outline a box tone is a watermark on a
  projector, worst in the dark themes, so a column reads its tone at
  roughly twice a box's strength, in the same hue and order: no tone is a mid
  grey, `.tone-2` lighter, `.tone-3` darker, `.tone-1` a strong accent tint,
  `.tone-4` the accent. One table, `DG_BAR_FILLS`, generates the stylesheet
  rules and feeds the linter. A tone on a `bars` line is a category from here
  on, one per `series of`; `.tone-3` written only to get a fill can come off.
  `figure-design.md` says it under Charts.

- **`key "2023"` on a `bars` line, and the chart draws its legend.** A swatch
  that is a column of the run – same classes, same role, so the same colour by
  construction – and the name beside it, in a row above the frame's top-left
  corner; a `series of` line appends to the row of the chart it joined. The
  hand-built legend out of boxes showed a tone at a box's strength, which
  was never the colour of the columns. Generated names `<id>-key` and
  `<id>-key-label`; the editor offers the field with the run's data.

- **The linter measures every run of columns against the paper of all seven
  themes** (`diagram-bar-contrast`) and warns where a fill falls under 3:1,
  naming the themes, with the note that the warning can be ignored for a
  theme the lecture will not be shown in. It also warns (`diagram-bars-emph`)
  where `emph` says nothing or the wrong thing on a grouped chart: on a
  `.tone-4` run, whose columns are the accent already, and at an index a
  run above already lit, where both columns come out alike at exactly the
  place the figure is about – `dim` on the other columns is the idiom.

- **The default look of a bold phrase moved: `plain` on the slide, `bold` in
  the ink on paper.** A promoted bullet is now set like the sentence above it,
  and a printed bold no longer carries the accent colour. Both are the fourth
  line of the 1.0.0 recipe: `style: {bold: accent-bold, print-bold: accent-bold}`
  gives the old rendering back, the one difference being that a sans deck's
  promoted bullets then weigh 600 like its other bolds rather than the old
  fixed 500.

- **Breaking: slide numbers are now drawn in a row by default, where they used to be
  stacked.** This one moves what an existing deck renders: `slide-numbers` is
  a viewer default, so every lecture that does not set the key changes from
  the stacked markers to the horizontal ones. Nothing stops building and no
  source needs editing – the old rendering is `slide-numbers: vertical`, one
  line in the frontmatter, and `L` still cycles all three.

  The reason is what the stacked form does past nine: it sets each digit on
  its own line, so slide 10 reaches the room as a 1 above a 0 and the reader
  assembles the number. The content repository's house-style file had carried
  "set `slide-numbers: horizontal` in the frontmatter" as standing advice for
  long enough to be the tell – a default every deck is told to override is a
  default that is the wrong way round. Taken deliberately, and not softened
  with a compatibility switch: one more key would mean the old rendering was
  reachable two ways and neither was the answer.

- **`auto-fit` takes a third mode, `shrink`.** `true` and `false` are
  unchanged and mean what they always meant, so this is additive. The new
  mode fits a slide the same way `true` does but ceilings the fit at the
  lecturer's own zoom instead of at the global maximum, so it can only ever
  take size away: a slide that fits is left at exactly the zoom that was set,
  and a slide that does not is shrunk until it does. That is the difference
  between the two on-modes, and it is the one most lectures actually want –
  `true` grows a short slide as readily as it shrinks a long one, which is
  why a deck of one-line principles under auto-fit reads as a deck of
  posters.

  `#` is now a three-way cycle, off → shrink → on, and so is the `#` button
  in the touch palette. Unlike `C`, `F`, `A` and `L`, `Shift` does not reverse
  it: `#` is Shift-3 on a US layout and an unshifted key of its own on a
  German one, so the modifier carries no information that means the same
  thing on two keyboards. Three states are two presses from anywhere.

- **The word for what a chunk is has changed from *tag* to *type* everywhere a
  user reads it.** `## principle:` is unchanged and no `source.md` needs
  editing – the source format never contained the word. What changed is the
  prose (`README.md`, `PRD.md`, the authoring skill, the tutorial lecture) and
  two linter rule ids: `unknown-tag` is now `unknown-type` and
  `figure-tag-without-figure` is now `figure-type-without-figure`. A source
  silencing either by its old name with `<!-- linter: ignore … -->` starts
  reporting it again; rename it in the comment.

  The code keeps the old name: `VALID_TAGS`, `chunk.tag`, `parseTagPrefix` and
  the `data-tag` attribute in the published HTML are unchanged, because
  `data-tag` is what the search index and the speaker's own lists read and
  renaming it would break anyone's CSS for no reader's benefit. The `::: draw`
  `@tag` is a different thing and stays a tag.

- **A code span with no space in it is no longer broken across a line.** The
  default line-breaking rules break after any hyphen, so `---` – the segment
  separator – came out as a hyphen ending one line and two opening the next,
  which reads as two different separators. The renderer marks such a span and
  the stylesheets set `white-space: nowrap` on it. A span *with* a space in it
  is left breakable: the widest one in the tutorial is a 46-character linter
  directive already filling most of its line, and unbreakable it would leave
  the text column.

- **`::: margin` is now written `::: footnote`.** The old name was one
  keystroke from `::: marginalia`, which is a different construct in a
  different place – a marginalia goes out into the slide margin and can be
  clicked into the centre, a footnote sits under the chunk and is read where
  it is – and "margin note" named the one place the block never sits. The new
  name says where the thing goes.

  **`::: margin` still builds and always will**, so no existing `source.md`
  breaks; it is simply documented nowhere any more. Both spellings render the
  same aside, and `test/settings.mjs` asserts that they do, that both lint,
  and that an unclosed block quotes back the word the author wrote.

- **A touchscreen can now reach the knobs, and the cockpit has a rail at
  all.** There was a five-button rail – forward, back, overview, two zooms –
  and it was rendered into `audience.html` alone. That is the window a
  lecturer is least often holding: on a tablet at the lectern the cockpit is
  the one in your hands, and it had no touch controls whatsoever and a footer
  carrying freeze, layout, export and help. `C`, `F`, `A`, `#`, the search
  and text selection were unreachable there without a keyboard, and the rail
  in the other window carried only things a tap or a pinch already did.

  The rail is now shared by both live views and gains a `⋯` button that opens
  a second pill above it with `C`, `F`, `A`, `#`, search and text selection.
  Two pills rather than one row: eleven round targets do not fit a phone held
  upright, and the five that matter mid-talk should not shrink to make room
  for the six that do not. Every button calls the function its key calls and
  never a second code path, so the rail cannot drift away from the key map.

  Text selection is the one place the two models differ, on purpose. On a
  keyboard it is `Alt` held down, because a mode is state you can forget you
  are in and the state you forget here is the one where dragging no longer
  pans. A finger has no modifier to hold, so on touch it is a mode – shown as
  a pressed button, cleared by `Esc` or by pressing it again. It carries its
  own flag rather than borrowing the `Alt` one, which the `selectionchange`
  listener switches off whenever nothing is selected: without that the mode
  would have survived exactly until the next tap.

  Also on a narrow screen, an opened `::: expand` now covers the slide
  instead of being squeezed into half of a two-column grid that has no room
  for two columns.

  All of it is behind `@media (pointer: coarse)`, so a laptop never sees it
  and an iPad with a keyboard attached re-classifies and loses it again.

- **The sideways arrows now mean one thing, and `Shift` with them changes
  column – from any slide.** Up to now `→` and `←` were forward and backward
  on most slides and *next / previous column* on the first chunk of a column,
  so the same key meant two things depending on where the lecturer stood, and
  two faint marks at the viewport edge existed to say which. `→` and `←` are
  now plain forward and backward everywhere; `Shift`-`→` and `Shift`-`←` are
  the next and previous column, reachable from any chunk. `Shift`-`←` rewinds
  to the head of the column it is in before leaving it, so returning to the
  top of a part and leaving the part are one key.

  The exception cost more than it looked. It needed a guard in the key map,
  because `nextCol` fell through to the last chunk of the whole lecture and
  the head of the *last* column therefore had to be excluded by hand – one
  press otherwise skipped six slides, and on a single-column lecture all of
  them. It needed a per-chunk `sideways` field for that guard and the marks to
  read in common, so the two could not disagree about which meaning was in
  force. And it could not do the thing a lecturer actually asks for, which is
  to leave a part from the middle of it. All three are gone: the guard, the
  field, and the `‹ ›` marks, which had nothing left to announce once the key
  meant one thing. `nextCol` and `prevCol` now stand still when there is no
  column that way, the rule the chunk keys already followed at the ends of the
  deck. The `⌄` mark at the foot stays – it says where forward will *go*, not
  what a key means, which is why it survived the two that went.

  No source format changes. `test/nav.mjs` and `test/nav-cockpit.mjs` assert
  the new model, including the two cases the old one could not express.

- **An external link now carries a mark that shows its address and a QR code.**
  Up to 1.0.0 that view existed and was reachable only by `Shift`-clicking the
  link – a modifier nothing on the slide mentioned, so for most readers the
  feature did not exist and a plain click simply opened the page. A small
  button after every `https?://` link now opens the same overlay on both
  screens; `Shift`-click is unchanged, and a plain click on the link itself
  still opens the page in a new tab as before.

  It is a `<button>` rather than a second link, so it announces what it does
  and answers `Enter` or `Space`: the key map stands back for that one
  button, or the deck's own `Space` binding would advance the slide instead
  of showing the address. `style: {link-codes: off}` takes the marks away
  for a deck that would rather keep its links bare. Existing sources are
  unaffected in every other respect: the attribute is emitted only when the
  key says `off`, so a deck that says nothing produces byte-identical markup
  apart from the marks themselves. Print hides them.

- **`masthead` was rebuilt.** It read as empty, and the fault was not the
  empty middle band: measured on a real deck, *nothing on the slide spanned
  the measure* - the longest line reached 55% of the frame with a short title,
  and the credits, already described as "a row", were a left-hugging run with
  a wide space in the middle. It now carries a 2px folio rule above the
  credits, lays them out to both edges of the measure, and takes a **lede**
  from the title chunk's own body in the field between the bands, with `info:`
  still supplying the meta. With no lede the nameplate is set larger.

- **`split`'s gutter is 4.4em, up from 2.4em.** That padding is the guaranteed
  minimum distance between the type and a photograph bled off the edge, and at
  the old value a title that nearly filled its column came within about 50px
  of the picture. A long title now wraps where it did not.

- **The 1.0.0 look is reachable, as three ordinary settings.** From 1.0.0 the
  source format is the interface, and a finished deck should be able to lay
  out the way it laid out. Exactly three things have moved since that an
  existing lecture would notice, found by diffing the two stylesheets between
  the tag and HEAD rather than by reading commit titles:
  `fonts: {sans: Inter Tight}`, `style: {wrap: none}` and `ligatures: all`.
  Verified: the same source built through `git show v1.0.0:build.js` and
  through HEAD with all three set is **pixel-identical**, 0 differing pixels
  by `magick compare -metric AE`.

  A `layout: 1.0` umbrella over those three was written and then removed, and
  the reasoning is the part worth keeping: one key naming a version reads as a
  promise that the engine can rebuild any past release, which is unbounded -
  every later change to a shared stylesheet would have to be gated on a
  generation, the gates would compose, and the untested combinations would
  grow with every release. It also put the burden on the author to know which
  version their deck was authored against, and on the project to publish a
  layout-version history beside the software version. Each of the three
  settings is a preference someone might want on its own merits, so the old
  look is a recipe in the docs rather than a mechanism in the code.

- **The bundled font roster is per-lecture, and it has two alternates.**
  `fonts: {sans: Inter Tight}` or `{mono: Noto Sans Mono Condensed}` needs no
  file in `fonts/` - a bundled family is named the same way and supplies
  itself. The roster used to be a fixed list that every output carried in
  full, so adding two faces would have cost ~470 KB in every file including
  the lectures that wanted neither; only the three families a lecture resolves
  to are read at all.

  The condensed mono is a **pinned instance of a variable font**, not a
  different typeface: Noto Sans Mono carries a `wdth` axis and
  `font-variation-settings` is a legal `@font-face` descriptor, so pinning
  `wdth 62.5` yields one ordinary family nothing downstream has to know about.
  Measured, 0.50 em per character against JetBrains Mono's 0.60, with a
  slashed zero and three visibly different shapes for `I`, `l` and `1`.
  Iosevka reaches the same width and was dropped on payload - 961 KB against
  54, or 3.87 MB of base64 per view - so the rule is now that a bundled face
  has to be a variable latin subset. Iosevka is still reachable through
  `fonts/`.

- **`ligatures:` decides a question that was two questions.** `text` (the
  default) is fi and fl in prose and none in code, which is what the tool
  already did; `none` takes them out of prose as well; `all` puts the code
  ligatures back, so JetBrains Mono draws `->` as one arrow glyph again. The
  default is not `none`, because code ligatures were already off and
  defaulting to `none` would take fi and fl out of every existing lecture's
  prose - a change to finished decks made in the name of not changing
  finished decks.

- **`::: draw autoplay N` walks a figure's steps on a timer.** One delay for
  every step, so a cover figure animates while the room files in; it works on
  any chunk. `autoplay` never reaches the compiler - build.js reads it off
  the opener and puts it on the emitted figure - because playback is not part
  of the drawing and `diagram-core.mjs` also runs inside the browser editor,
  where there is no deck to play. The runtime calls the same advance the Space
  key calls, so there is one counter, one broadcast and one freeze gate, and
  the speaker view follows without knowing it exists. It runs in the audience
  only, and the first key, pointer or wheel event **on that slide** retires its
  clock: a lecturer who has touched the figure has taken over. Scoped to the
  slide rather than to the session, which is not a nicety - you reach a slide
  by pressing a key, so a session-wide flag was set by the very keypress that
  navigated to the figure, and autoplay could only ever run on a slide the deck
  happened to open on. The listener is in the capture phase, so the arrival key
  is charged to the slide being left rather than the one arriving. Bounded 200 ms to 60 s, refused
  rather than clamped. `cycle` beside it repeats the walk, rewinding through
  the same counter so the speaker view follows the rewind as it followed the
  walk; the last beat is held for one delay like any other, because a second
  number for how long to admire the finished picture is a knob nobody asked
  for. `cycle` without `autoplay` is an error in both the build and the
  linter.

- **`style: {labels: off}` hides the generated tag words.** They are two
  things wearing one name and the switch reaches both: the document renderer
  labels principle, question, definition and exercise, while the projection
  generates only EXERCISE. Its own key rather than part of `rules`, which
  hides the bar over a principle and the hairline over a definition - a word
  and a line are not one decision. A figure's all-caps heading needs no key:
  it is the chunk's own heading, so leaving it out of the source leaves it off
  the slide, at the cost of the TOC entry and the search text.

- **Three more covers, and two of them draw.** `stack` centres the title
  block on both axes, for the talk that wants a quiet opening rather than an
  asymmetric one (a `rule` variant beside it was withdrawn – see *Removed*).
  `beside` and `above`
  take their art from the **title chunk's own body**, which is what lets a
  `::: draw` be the cover: a diagram is not a file, so `cover-image` could
  never name one. `beside` insets the art beside the title and `above` puts it
  on top with the type centred in the band below. `split` bleeds where
  `beside` insets, and that is why both exist - a photograph wants the edge, a
  drawing wants a margin, because a diagram cropped by the frame reads as a
  diagram that did not fit. `cover-ratio` (15-75%) sets how much of the slide
  the picture takes on the three covers that divide it; written on one that
  does not, it is an error rather than a number the drawing ignores.

- **The cover has nine compositions, and a `subtitle:` line.** `cover:` picks
  between them and the list runs quiet to loud, which is the only question it
  asks. Five are type alone: `classic` (the lower-left third the tool always
  drew, and still the default), `masthead` (the title along the top edge, the
  credits along the bottom, the field between them left empty), `stack` (the
  block centred on both axes), `display` (the title set to fill the slide, so
  the scale is the whole design) and `panel` (the type on a full field of the
  theme's accent). Four take a picture: `split` (type left, `cover-image:`
  bled off the right edge), `hero` (the picture is the slide, the type
  reversed out of a gradient) and `beside` / `above`, which take their art
  from the title chunk's own body. `subtitle:` is the hierarchy step the cover
  was missing: without it the one line that says what the talk is *about* has
  nowhere to go but the `info` block, where it renders at meta size in soft
  ink beside the room and the date – so the subtitle is set exactly like the
  venue line. Four sizes now where there were two. An unknown `cover:` fails
  the build, and so does `split` or `hero` with no `cover-image` rather than
  drawing an empty half.

  The five type compositions each combine with `::: backdrop`, which is how a
  picture reaches a cover that has no picture slot of its own. On `panel` the
  two make something neither has alone: the field becomes the scrim, so the
  photograph reads through a plate of the accent rather than under the paper
  veil that would lighten the ground beneath type which is already reversed.

- **`## closing:` closes the arc back to the cover.** The last slide of a
  deck, drawn in whatever composition `cover:` names, so the room sees the
  shape it started with. It carries the author's own words – the heading, the
  sub-heading after the `|`, and a body – and deliberately **neither the
  presenter line nor the `info` block**: those say who is talking and where,
  which the room learned an hour ago, and repeating them in the same
  composition is a slide that reads as a mistake in the deck rather than as an
  ending. The composition is inherited and the content is written.

  It is a tag rather than a second `title:` chunk or a frontmatter key. A
  title chunk's heading is *ignored* – the cover renders from frontmatter – so
  a closing slide could only get its own words by making the heading mean
  something on the second occurrence, a positional exception to a rule frozen
  at 1.0.0; `lint.js` already warns that a second `title:` chunk does not
  render, so the two spellings would contradict each other. Adding a tag is
  additive: no existing source could have used the word, because it would have
  failed the build. `lint.js` gains `closing-count`, `closing-position` and
  `closing-heading`.

- **`::: backdrop <ref> {.classes}` fills the slide with a picture.** On any
  chunk, not only the cover. One line, no closer, and chunk-level rather than
  a body wrapper – forced rather than chosen, because `.chunk-content` sits in
  the middle track of the slide's grid and anything emitted inside the body is
  boxed by the text column and can never reach the edges. Four closed slots:
  fill (`cover`/`contain`), crop (`middle`/`top`/`bottom`), scrim
  (`veil`/`clear`/`invert`) and focus (`sharp`/`blur`). The default scrim is
  the theme's own paper at 80%, so ordinary ink stays legible over a
  photograph in all seven themes with no second palette; `invert` turns the
  slide's ink light instead.

- **`::: overlay {.classes}` lays a grounded text block over the slide.** Nine
  places, five grounds (`paper` `ink` `accent` `clear` `glass`), four widths.
  The ground is the point rather than decoration: text laid straight onto a
  photograph is unreadable at the back of a room. All overlays of one chunk go
  into one 3×3 grid layer, so two aimed at the same corner stack instead of
  overlapping.

- **`::: rows` is the card row turned ninety degrees.** A term in a card on
  the left, its body beside it, several stacked - the shape a definition
  list wants and the one a lecture reaches for when a term needs a sentence
  rather than a column. Deliberately **not** a new container: same slot
  vocabulary, same auto size, same fold, same print rules, because the only
  thing that differs is the arrangement of the item and that is one
  `display` plus a grid on the list. The list is the grid and each item
  dissolves into it, which is what gives every row one term-column width; a
  per-item grid could not.

  Four things behave differently from a card row, each for a stated reason.
  The body is wrapped in a span at render time, because CSS can place a grid
  item and an anonymous text run is not one - done on the source rather than
  on the rendered HTML, since `marked` passes inline HTML through untouched.
  `anchor` defaults to `middle` where a card defaults to `top`, because a
  one-line term set against a three-line body's first line reads as a
  mistake. `align` names how the term sits in its card and nothing else; it
  centred the body too at first, and a centred definition body is not
  something anyone wants. And the automatic size is capped at `medium`,
  because a row term is a label in a column rather than a headline across
  the slide: measured, `Separatism` overflowed a 229px term track and ran
  across the body beside it.

- **`ground: photo` makes a card's first picture its ground**, with a
  `scrim` slot - `veil`, `invert`, `plain` - answering what it is veiled
  with. Same question `::: backdrop` answers and the same reasoning: the
  veil is the theme's own paper, so ordinary ink stays legible on a
  photograph in all seven themes and in dark mode without a second palette.
  A scrim written on a row with no picture is an error, checked against the
  written tail so `{.veil}` is caught even though `veil` is the default -
  a word the drawing ignores is a silent no-op. A picture that is *not* the
  ground bleeds to the card's edges instead, which needed the `max-width:
  100%` every figure carries to be lifted: the negative margins were applied
  and the picture still did not reach the edges, 327.6px asked for and
  262.2px granted.

- **`section:` gives a column's divider slide five compositions** - `plain`,
  `tinted`, `rule`, `card`, `number` - and every one is quieter than the
  cover, because a divider that can be mistaken for the title slide has
  failed at the one job it has. The hard-coded PARAGRAPH SIGN over the
  heading is gone: it is a legal-citation mark that reads as a statute
  number to anyone outside a German law faculty, and on a projection it was
  a small grey glyph nobody could place. `section-mark:` puts a word there
  instead, and saying nothing puts nothing. `number` counts the columns that
  have a heading rather than the array index, because the anonymous opening
  column that holds the title chunk is not a part anybody is counting.

- **No word may appear in two slots of one table, and it is asserted at
  load.** `parseSlotClasses` assigns a word to whichever slot lists it first,
  so a collision makes the other slot silently unreachable; `clear` is
  already a card ground and was very nearly also the card scrim, which is
  why that value is spelled `plain` even though `::: backdrop` calls the
  same thing `clear`. Two tables may share a word; one table may not. The
  exemption is exact: a word that is the default of *every* slot holding it
  is allowed, because writing a default changes nothing whichever slot
  receives it - which is what lets `auto` be both the size and the align
  default, a collision the assertion found the moment it was written.

- **`::: cards N {.classes}` sets N equal cards in a row.** Not a second
  spelling of `::: cols N`: `cols` is one text flow the browser balances
  across N tracks, so a paragraph can spill from the foot of one column into
  the head of the next, while `cards` is N *containers* and an item is whole
  or it is nowhere.

  Seven slots - `size`, `align`, `anchor`, `detail`, `ground`, `corner`,
  `scrim` - and two of them decide themselves. `auto` size counts the words
  in the longest source item (three or fewer means large, twelve or fewer
  medium, else small) and is the block's decision rather than each card's,
  because three sizes in one row read as a mistake. `auto` align follows the
  size, except where the row carries a second level, which ranges left
  whatever its heads measure. Counts run 1 to 6: one card is a callout, and
  in a `::: side` pane it is the narrow stacked column a lecture keeps
  wanting.

  `detail: fold` is what makes one row serve two views: the nested levels are
  off the projection and present in the document, and `C` brings them back
  with no second markup. `detail: page` is the third answer, for a second
  level that is a paragraph rather than a bullet - unfolding one of those in
  place wrecks the row, so `page` never unfolds and the detail stays the
  hand-out's. What a card shows is otherwise **not** decided by bold - the
  sentence splitter walks `p` and never `li`, so a card item is never
  abridged. A leading bold run is a lead-in; a leading bold run followed by
  a hard break is a heading with air under it, which is a distinction the
  author already writes rather than one that had to be invented.

  A card row is **refused inside any directive that has already divided the
  measure** - cols, marginalia, embed, expand, margin, overlay - and the
  `cols` case is why: the row spanned the full width and defeated the column
  flow, so the author wrote `cols 2` and got one column with nothing to say
  why. `::: side` is *not* on that list, and the distinction is the one worth
  keeping: a pane is a container with a width the row can fill, while `cols`
  is a text flow the row breaks. Measured both ways rather than assumed.
  `slide` and `script` stay legal: they divide nothing, they say which half
  of the chunk is on screen.

  A card hyphenates, with a floor of eight characters: `Countermeasures`
  overflowed a 320px card by 26px once its second level widened it, and left
  to itself the browser then broke `until` into `un-` and `til`, which costs
  a reader more than the ragged edge it saved.

  The default look was reworked in the same pass: a tinted fill *and* a
  hairline is the one combination to avoid, so `panel` fills and `outline`
  strokes and neither does both; the gutter scales with the card size, the
  padding grows faster than the type, and the row keeps real air above it,
  because a card row is a block of surfaces rather than a continuation of the
  text. A centred row centres the heading over it.

- **A `style:` frontmatter block sets the type for a whole lecture.**
  `headings` (`auto` keeps the per-tag treatment, `left` overrides all of it),
  `rules` (the hairlines above principle and definition chunks), and
  `heading-scale` / `body-scale` as multipliers on the tool's own scale. The
  two scales are bounded to 0.6–1.8 rather than free: outside that range the
  collapse mode, the code-width clamp and the auto-fit camera stop agreeing
  with each other, and the result is not a look but a bug report.

- **`{!class}` takes a class off.** In an element's tail, in a `default` tail
  and in a `style` step. A step could only ever add one, and many slots express
  their base state as the absence of every member – normal prominence, a solid
  stroke, a regular size and family – so a beat could leave that state and
  never return, and an element could not opt out of a `default box {.dim}` on
  its own line either. One mark closes both, where a named neutral per slot
  would have been a word per look. It removes the exact name and not the slot:
  `!dim` does not clear `.ghost`, and a later layer may add `.dim` back. Layers
  resolve weakest first, removals before additions, so `{.c !c}` in one tail is
  refused – there is no order under which the removal is not dead – while
  `style e {!dashed}` at beat 2 and `style e {.dashed}` at beat 4 compose the
  way an author reads them. A `style` with nothing to add and nothing to remove
  is an error, because both spellings of it used to be accepted and both did
  nothing.

- **An element's name goes in front of the statement, and `{#id}` is gone.**
  On a box, dot, text, image, container, brace or a chart the name was always
  the word after the statement. The tail form existed for the two constructs
  with no name slot, and it put the name *last*, after the options, where
  neither a reader nor a language model looks for it – and on every statement
  that did not honour it the id parsed, validated and was thrown away without a
  word, so `box a "A" {#zz}` followed by a reference to `zz` reported that `zz`
  was not defined. An `edge` and a `sequence` message take an optional name in
  the slot **before** the from-endpoint: `edge wire p -> q`. It reads by
  counting rather than by lookahead, because every endpoint form is exactly one
  token, and anonymous stays exactly as short as it was.

- **Four arrow tokens, and every one of them says which ends carry a head.**
  `--` none, `->` and `<-` one, `<->` one at each end. `<->` closes a gap that
  made "a message is an edge" untrue in a `sequence`, where an unknown token
  drops a line out of the entry run and every line beneath it then reports a
  keyword nobody wrote. More importantly, `->` used to seed *nothing*: the head
  arrived as the drawn default, so `default edge {.no-head}` beat a written
  `->` while a written `--` beat `default edge {.both-heads}`, and precedence
  depended on which token you happened to type. Every token now seeds a class –
  `.no-head`, `.one-head`, `.both-heads`, one slot, three states – so no
  default can win the channel, and a head class is refused in an element's tail
  and in a `default edge` block. A `style` step is the one place to write one,
  being the one place a token cannot be re-run.

- **A leader takes the same tokens an edge does.** `text n "…" right of c gap
  0.9 -- leak` is the plain stub, which is what every leader in the corpus was;
  `-> leak` is a leader that points, which did not exist before. It used to be
  written `->` and drew no head, so one token meant *a head* on an edge and *no
  head* on a text, and the token that describes what a leader draws was refused
  there. `<-` and `<->` are refused for a stated reason: a leader names one
  operand and the words are always the other end.

- **Prominence is one channel with three names in three positions.** A class
  (`{.dim}`), a step verb (`dim a, b`), and a `bars` option taking column
  indices (`dim 0,2`) – all three off one table, so learning one teaches the
  others. It replaces `calm`, a verb that existed nowhere else in the grammar
  and had no class behind it, and it gives `.ghost` a verb it never had.
  `dim a` and `style a {.dim}` are now the same act everywhere, print included.
  Going back to the unnamed normal is `{!emph}` / `{!dim}` / `{!ghost}`, not a
  fourth word.

- **Print's prominence for an element is the prominence it carries at the
  opening beat.** *A prominence class on an element's own line is part of the
  drawing and appears in the handout; a prominence set inside a `step` is a
  lecture-time act and does not.* Everything else about print is unchanged –
  still the last beat, still not the union, still keeping tones, labels and
  visibility from the last beat. What it replaces was a provenance flag set by
  the verb and cleared by the class, so `emph a` and `style a {.emph}` were
  identical on screen and different on paper with nothing in the source to say
  so; and it was recorded per element rather than per class, so any prominence
  verb naming an element stripped a `{.dim}` the author had written on the
  element's own line, and something declared to be background came out of the
  printer as foreground. An arrowhead a step removed is no longer printed
  either: print was the last beat's line with the opening beat's head, an
  arrowhead sitting on an endpoint that was never shortened to receive it.

- **One word, one meaning, across four pairs that had two.** The placement
  option `align` is now **`flush`** – the statement keeps `align`, because that
  is what the set operation is called in every drawing tool, and `flush` is the
  word the prose already reached for when it explained the option. The centre
  word is **`middle`** on both axes, so `align x center` becomes `align x
  middle`; `center` stays as an anchor, where it names the centre of one
  element. A `plot`'s tick interval is **`tick`**, not `step`, which is the
  statement that opens a beat. And the per-unit height of a repeating thing is
  **`row`** on a `table`, **`band`** on `lanes` and **`header`** on a
  `sequence`, rather than `h`: on a box or a chart `h` is how tall the thing
  is, and reading it that way on those three was wrong by a factor of the row
  count, silently, in the direction that still draws a plausible picture. A
  `table`'s `w` is the frame now, and writing it beside `col` is refused as one
  number said twice.

- **A `gap` is comparable with any other `gap`, whichever way it points.**
  Every number in a figure is in that figure's own grid units, and there are
  two families: a number that *addresses* the grid is axis-keyed, because a
  cell has a width and a height, and a number that states a *clearance* is
  square, with one row as its ruler. `gap` was the one clearance that was not –
  multiplied by the cell's width across and its height down, so the same number
  on two adjacent lines drew two distances with nothing in the source to say
  so. Measured over the corpus, `gap 1` sideways was on median **2.9 times**
  `gap 1` downwards, which silently breaks the first rule of figure layout:
  even gaps say nothing, uneven gaps mean something. `space` on a `bars` and on
  a `table` are square for the same reason – adding `horizontal` to a `bars`
  line used to rescale its column spacing, and a table, whose whole promise is
  regularity, put 30.0px between two columns and 10.4px between two rows at one
  unit. Existing figures were migrated with the converted number written out.

- **A class is legal on a kind exactly when that kind draws something it can
  reach.** One table and one gate, replacing the two ad-hoc ones for outlines
  and for label alignment, so `.hex` on an edge, `.elbow` on a box and `.left`
  on a brace are all refused by the same rule and the refusal names the
  question the class answers: *".hex is an outline, and an edge has nothing to
  draw it with – it belongs on a box."* It reaches a `style` step too, where a
  tag expands to members that may not all be able to take the class. And **two
  classes from one slot in one attribute tail is an error**: both used to
  survive parsing and both were emitted, so which one the reader saw was
  decided by stylesheet order. The kind gate runs first and the slot check only
  on what survives it, or an edge carrying two outline classes is told "an
  element has one outline", which is false of an edge.

- **Problems are reported in causal order, never in line order.** Four phases –
  syntax, reference, semantic, layout – and the sort is by phase, stable within
  one. A syntax failure can *manufacture* a dangling reference, and the reverse
  never happens, so the cause is always in the earlier phase; a line number is
  not evidence about cause, and sorting by it puts the manufactured symptom
  first whenever the statement that caused it sits further down the block. This
  matters most in the editor, which shows one problem and nothing else. In the
  same pass, a statement that stopped reading early no longer earns a complaint
  per remaining token plus one for the placement it never reached: `rightof a`
  went from five problems to one.

- **A `step` takes one name, spelled the way an element name is.** A second
  token after it is an error naming what a step is.

- **An edge label can sit on either side of its line, and `side <word>` says
  which.** `side top` / `side bottom` beside a horizontal edge, `side left` /
  `side right` beside a vertical one, and `.turn` stands the words on end
  beside it. Two parallel edges can therefore carry a label each without the
  reader having to guess which line the lower one belongs to. Which pair
  applies depends on the direction the edge ended up running, so naming the
  pair that runs along it is a build warning rather than a parse error. It is
  a keyed option and not the four alignment classes, which on a box, a dot or
  a free text are two independent channels – the same four words would have
  meant two geometries chosen by kind, and `{.top .left}` on an edge would
  have been writable although an edge has one side to pick. A brace's side is
  `side <word>` too, for the one concept the two share.

- **`::: draw` draws five more outlines.** `.hex`, `.diamond`, `.chevron`,
  `.wedge` and `.cross` join `.round` and `.sharp` in one slot – a protocol
  message that is an arrow, an IDS sensor that is a hexagon, a size comparison
  that is a triangle, a scatter marker, and the diamond a room has been trained
  since school to read as the question a flowchart asks. `point up|down|left|right` aims the two
  that have a point, so eight orientations cost one option rather than eight
  class names. They cost nothing downstream: a shape is the same four numbers
  a rectangle carries, joined into a different path, so the extents, the
  viewBox and the tween are untouched. An outline class on any other kind, or
  inside a `style` step, is an error rather than a silent no-op.

  The diamond is the one that eats **both** axes, and in proportion to its
  label rather than to the other axis: the widest room a diamond offers is a
  strip half its width by half its height through its centre, so a label that
  fits a rectangle needs a diamond twice as wide and twice as tall. Keep a
  diamond's label to two or three words, or the decision arrives at four times
  the area of the boxes it sits between and takes the figure over.

- **`.turn` reads a label bottom-to-top.** For a tall narrow element that has
  room for a word only along its long side: a firewall bar, a confusion-matrix
  row, an axis title.

- **`bars`, `grid` and `plot`.** A column chart, a rectangular field of
  markers, and a cartesian frame with gridlines, ticks and axis titles. All
  three expand into ordinary elements, so a `brace` spans three columns of a
  chart and a `style` step tints one cell of a grid with no new vocabulary,
  and a step naming the statement reaches everything it produced. Inside a
  `plot`, `roc@0.35` names a value in the plot's own units. The spacing
  inside one of these statements is `space`; `gap` keeps the one meaning it
  has everywhere else, the distance between two elements.

- **`.smooth` draws an edge as a curve through its waypoints**, for the
  figures where a line is a measurement rather than a connection.

- **A bar chart can run sideways, and a chart can say what shape it is.**
  `horizontal` on a `bars` line turns the columns into bars: lengths from a
  shared left edge, categories stacked downwards, the tick strip a right-aligned
  column down the left margin and the baseline standing on the left. It is not a
  variant of the same picture - a reader ranks lengths more reliably than
  heights, and a category called "DNS cache poisoning" cannot be written under
  an upright column at all. Which is why a tick string containing `|` is now
  split on that rather than on spaces, so a row label may be a phrase; the same
  mark already separates a `table` row and a `lanes` name.

  `aspect W:H` on a `bars` or a `plot` states the proportion the reader sees.
  It exists because `w` and `h` are counts of *grid cells* and a grid cell is
  not square: at `unit=150x52` a plot written `w 1.9 h 1.5` arrives 285 pixels
  by 78, and nothing on the line hints at it. Write `aspect 4:3`, `aspect 1:1`,
  or one bare number meaning that many wide to one tall, and the build works
  the other dimension out. Giving `w`, `h` and `aspect` together is an error.

- **`same as <chart>` sizes a `plot` or a `bars` from another one**, for the
  row of comparable frames a shared baseline needs. It is answered while the
  line is read rather than during layout, because a chart's gridlines, ticks
  and columns are placed from its own dimensions at parse time - so the chart
  being copied has to be written above the one copying it, and the build says
  which of declared-below, not-a-chart or not-there went wrong.

- **An edge can be placed against, like anything else.** `text n "…" above w1
  gap 0.2`, `at w1.cx,w1.cy` - the box a coordinate reads is the bounding box
  of the route. A coordinate could name a box, a dot, a text or an image and
  never an edge, not by design but because edges were routed after the walk
  that places everything else; the omission bit in the wrong direction, because
  a phrase describing a wire then had to be pinned to one of the boxes at
  either end and drifted off its line on the next edit. Raising two boxes from
  `h 3.0` to `h 4.2` moves a box-anchored label from 13.5px off its wire to
  22.3px; a wire-anchored one stays where it was put. `dgEdgeRoute()` is now the
  one text that works out a route, called by the layout and by the emitter, so
  the two cannot disagree.

- **`table` and `lanes`.** A grid of labelled cells, and a set of equal bands
  with their names turned down the side. Both expand at parse time into
  ordinary boxes and texts, exactly as `bars`, `grid` and `plot` do, so a
  `brace` spans two rows of a table and a `style` step tints one cell with no
  new vocabulary anywhere downstream. They exist because the hand-built
  versions are the ones that cannot be maintained: six rows of three cost
  twenty-one declarations and a chain of `below` references to re-aim whenever
  a row is inserted. A table's heading is one string split on `|` and its body
  is the run of bare quoted strings beneath it; every cell carries two
  generated tags, `@t-row-2` and `@t-col-0`, so lighting a row per beat is one
  line of source. `lanes` is deliberately **not** a container: a container fits
  its members, so bands holding different numbers of things come out ragged at
  both ends, which is the opposite of what a swimlane means.

- **A `bars` chart can carry more than one run of columns.**
  `bars g "…" series of f` joins the first chart's frame rather than drawing
  its own – plain, it stands beside the runs before it and the cell is shared
  out, so a grouped chart takes exactly the paper a single one did; `stacked`,
  it sits on the run before it and the scale becomes the tallest stack. It is
  its own statement rather than a second values string so that each series has
  its own attribute tail: a series is a thing with a colour and a name, and one
  tail per series is how it gets one. A series refuses `w`, `h`, `space`, a
  placement and a tick strip by name, because all five belong to the chart it
  joined. `emph 1,3`, `dim 4` and `ghost 0` on any `bars` line take column
  indices and mean on the line what they already mean in a step and as a
  class, so a chart can *arrive* with one column singled out instead of only
  from beat 1 onwards.

- **`.elbow` routes an edge with one turn out and one turn in.** A rail halfway
  across the gap, on whichever axis the two ends are further apart, with both
  anchors forced onto that axis – the two waypoints every tree edge used to be
  written with by hand, said in one word. The rail is measured between the two
  *faces* rather than the two centres, which is what makes several connectors
  out of one parent share a rail and read as a single bracket. Bounded: it
  looks at nothing else in the figure, nothing steps around an obstacle, and
  there is no option to move the rail; `.elbow` together with
  `via` is an error rather than a preference the build guesses at.

- **`sequence` draws a protocol down the page.** A row of actor heads, a
  lifeline under each, numbered messages between them and notes on a lifeline,
  written as three shapes of line: `actor u "User"`, `note b "…"`, and
  `u -> br "label" ["second line"]`. It expands at parse time into the boxes,
  texts and edges the language already had, so a `brace` spans three messages
  and a `step` reaches one by name with no new vocabulary anywhere.

  The statement owns exactly one thing – the vertical rhythm. Written out by
  hand every message carries a y coordinate of its own, so inserting one in the
  middle means moving everything under it, renumbering, and re-guessing how far
  the lifelines run: measured at thirteen edits against one line. Every entry
  states the height it needs and the statement stacks the bands, so a note
  pushes what follows it down. `space n` on a `note` or a message line sets that
  one band's own gap, which is how a dense protocol is broken into phases.

  Everything it draws has a name – `wa-3` for a message, `au-life` for a
  lifeline, `wa-note-0`, plus the tags `@wa-msgs`, `@au-msgs`, `@wa-msg-3` – so
  an annotation the construct knows nothing about is an ordinary line of source.
  There is no `alt` / `else`: a `container` with a caption already encloses and
  names a group of messages, and a word freezes at the next release.

  Message labels carry a paper ground by default, and sit beside the line
  rather than on it, because a lifeline crosses every one of them and an edge
  reads a fill with no side named as "knock the line out behind the words".
  `.clear` takes the ground off, a written `.tone-n` replaces it. The numbers
  are drawn unless the line says `unnumbered`, because the visible number and
  the generated tag carry the same index: `@wa-msg-3` is the arrow the room
  reads as 4.

  `lanes` and `sequence` are the two statements authors pick the wrong one of,
  and they are one pair with the axes swapped: `lanes` puts who down the side
  and lets the reading direction carry the time, `sequence` puts who across the
  top and makes the vertical axis the time itself.

  The editor reaches all of it. A `sequence` is the one expanding statement
  whose entries are lines the author typed, so `actor`, `note` and message
  lines are selectable and their labels, classes and tails editable in the
  panel, which reads its controls off the entry statement rather than off the
  box and the edge the entry expands into. A lifeline, a message number and a
  message's second line own no text of their own and stay with the statement;
  the frame no longer swallows a click aimed at a message crossing it; and
  `unnumbered` is a checkbox.

- **An edge's label can carry a ground.** A fill class on an `edge` draws a
  rect behind the label on the same terms a free `text`'s ground is drawn, and
  `pad` and `side` are now legal `edge` options. With no side named the label
  sits **on** the line and knocks it out behind the words, which is what a
  sequence number or a port wants; with a `side` it clears the line and
  carries the ground with it. Before this, `.paper` on an edge resolved,
  emitted its class and drew nothing.

- **`figure-design.md`** – how to lay a figure out so a room reads it: ten
  rules with a wrong/right pair each, the tone-to-role table, the five
  arrangements a lecture keeps asking for (flowchart, swimlane, tree, table,
  protocol) with the construction fact each one turns on, the four-beat step
  order, and a checklist to work down before a figure is finished.

- **`::: draw` – animated infographics written in the lecture source.**
  A line-oriented DSL for boxes, dots, free text, arrows, auto-fitting
  containers, groups and braces, compiled to inline SVG at build time and
  themed through the page's own custom properties, so a diagram re-inks
  with the `A` cycle. `step` blocks show, hide, move, emphasise, restyle
  and relabel elements; **layout is re-evaluated per step rather than
  transformed**, so an arrow between two boxes re-routes when either one
  moves. Steps become beats on the existing reveal counter, so `Space`
  advances them, the speaker window follows, the freeze gate applies, and a
  revisited chunk comes back fully stepped, all without new state. Free
  `text` can grow a leader line to whatever it comments on (`-- ref` plain,
  `-> ref` pointing), which is what makes placement free without losing the
  connection. Print shows the last beat, carrying each element's prominence
  from the opening beat. There is **no automatic layout and
  no constraint solver**: placement
  is a grid cell or a relation to a neighbour, resolved as a DAG, so a
  mistake names its line instead of shifting the picture. `lint.js`
  mirrors the vocabulary and reports unknown statements, unknown classes,
  duplicate names and dangling references.

  `align x|y <edge> a,b,c` lines up one coordinate (Figma's edge words,
  with the axis stated: left/middle/right on x, top/middle/bottom on y) and `spread x|y a,…,z`
  gives equal spacing between centres. Both are an extra dependency plus a
  coordinate override in the same topological walk – no solver, no second
  pass – and both name the line on a circular authoring instead of drawing
  a plausible wrong answer. They close the commonest alignment failure:
  two columns built as separate `below` chains drift apart as soon as
  their captions differ in height. The build now also warns when an edge
  runs within a few degrees of an axis without being on it, which is what
  that drift looks like once a line is drawn across it.

  Tags (`@tag` in the attribute tail) replace the `group` statement.
  Membership sits on the element's own line, so adding an element to a set
  is a local edit and one element can belong to several sets. An edge
  endpoint may be a bare coordinate (`edge -0.8,0 -> a`) for an arrow
  arriving from outside the picture.

  `default <kind> {classes} [w n] [h n]` sets the base styling and size
  for every element of that kind – two lines replaced twelve repetitions
  in the identity-lifecycle example. It is position-independent with one
  per kind (DOT's position-dependent model makes the source
  order-sensitive invisibly), and an element's own class **displaces** a
  default in the same slot rather than stacking with it. `same as
  <element>` copies another element's width and height.

  The same statements can be written **once for the whole lecture** in a
  `draw-defaults` frontmatter key, so a series of figures looks like
  itself without repeating four lines in every block – and changing the
  look is one edit instead of twelve. Four layers now, most specific last:
  the lecture's kind default, the lecture's tag default, the block's kind
  default, the block's tag default, then the element's own attributes.
  Scope before selector, because "closer to the element wins" is the model
  everywhere else here. Anything but a `default` statement in the key is
  an error naming the line even when no diagram uses it, and a
  lecture-level `default <kind> @tag` has to be used somewhere in the
  lecture – one scope wider than a block's, since it is written once for
  twelve figures most of which will not carry the tag.

  `image <name> <asset>` puts a picture in a diagram, resolved like the
  `![](fig-id)` shorthand. A vector asset is spliced as a nested `<svg>`
  and follows the `A` theme cycle; a raster is a `data:` URI and keeps
  its own colours. `between A,B [frac n]` positions an element on the line
  joining two others, and any placement takes a trailing `offset dx,dy`. An
  anchor takes a fraction (`mix.right:0.3`) that slides the attachment point
  along that edge, which is what stops two arrows between the same pair
  of boxes from collapsing into a lens; there is no automatic fan-out,
  because it would silently redraw existing diagrams.

  Four more classes close the gaps the vocabulary could not spell.
  `.clear` is a see-through interior – `.bare` removes the *stroke*, so a
  frame you can read through had no spelling at all. `.serif` is the
  upright serif; `.hand` is the same family forced italic and accented,
  and until now the family was reachable only through that annotation
  voice. `.fit` and `.shrink` size the type to the box instead of the box
  to the type, clamped to 0.6–1.5× so a long label cannot become
  unreadable and a short one cannot become a poster; both need the box to
  be given (`w n` or `same as X`), and an element with neither is an error
  rather than a line that does nothing. A free `text` now draws a ground
  when it carries a tone, which is the same drawable a box uses read the
  other way round, and `pad` works on a box and a text as well as on a
  container and a brace – one word, one sentence, four statements. Every
  class now belongs to a slot: `.thick`/`.bare` and `.mono`/`.serif`/`.hand`
  used to stack with a `default` instead of displacing it. `.tone-4` with
  `.accent` is accent ink on an accent fill; the inversion wins and the build
  warns where the pair is live in every beat.

  Inside a label, `_sub` / `^sup` shift a run and `*accent*` / `~muted~`
  colour one. Free `text` honours `.left` / `.right`, and its anchor
  moves with them. A diagram is click-to-zoom like any other figure, and
  keeps stepping while focused. How large it lands is decided by its type –
  labels at the size of the words beside them, on a canvas the chunk's
  column wide (see *A figure is drawn on a canvas*); `unit` sets only
  the proportions inside the picture.

  Fixed before it ever shipped, from a review of the branch: a `label`
  step never switched variants live (the runtime looked labels up by the
  element id rather than the geometry key), a `.ghost` element could
  never be hidden (author CSS beat the presentation attribute the runtime
  set), hide-then-show started an element invisible, an unclosed
  `::: draw` silently swallowed the rest of the file, `align` and
  `spread` accepted containers and edges and did nothing with them, a
  `move` on a brace was a no-op, `--optimize-images` and the linter's
  oversized-asset gate could not see diagram assets that the build now
  hard-fails on, WebP and GIF images were laid out square, a diagram
  inside a collapsed expansion contributed reveal beats that changed
  nothing on the projection, a container's caption hung outside its own
  border, a long label could draw outside the viewBox, `label @tag` was a
  silent no-op, and one mistake was reported once per step.

  A coordinate may be another element's coordinate with an optional signed
  nudge – `via iv.cx,x0.cy`, `edge a.left-0.8,a.cy -> a`. Rebuilding the
  example slides had needed a browser open and three numbers read off the
  screen; all three are now relations that survive a change above them
  (verified: moving a row down by 48px moves the waypoint corner by
  exactly 48px and the leg stays vertical). The nudge's shape is a promise
  to the future editor: one signed term, no other operators, so a drag
  rewrites one token instead of replacing the reference with an absolute.

  `default <kind> @tag` refines a kind default for the elements carrying a
  tag, resolving in three layers – kind, then tag, then the element's own
  attributes.

  Rebuilding all six example slides from scratch found three more: a
  placement's `offset` was applied after `align` overrode the result, so
  an element that used both got the offset twice; a brace label was
  anchored middle and lay half across the elements it spans; and the
  `::: side` composition of a code fence beside a diagram works, which is
  what carries the buffer-overflow slide.

  A second review pass, with every doc snippet compiled and every example
  slide re-shot, tightened the grammar where it had grown two ways of
  saying one thing. `brace` measures its distance to its members with
  `pad`, the word `container` already used – `gap` everywhere else in the
  grammar is the distance between two *elements*. One coordinate grammar
  now sits behind `at X,Y`, `move … to X,Y`, waypoints and endpoints
  alike, so `box m at c1.cx,m0.cy` places a box in a column without
  measuring it, and a reference there is a real dependency the cycle
  detector sees. `via` is no longer optional in front of a waypoint, and
  one `via` carries every one of them. `default <kind>` accepts exactly
  the options that kind's own statement accepts, so `default box r 5` is
  an error naming the kind it belongs to instead of a line that parses and
  does nothing, and `default container pad` / `default brace pad …
  side <word>` now reach the elements they are about. An element name is
  restricted to letters, digits, `_` and `-`, because a name with a dot in
  it is indistinguishable from a coordinate.

  Visibility became one rule with three faces: an edge is only as visible
  as its endpoints, a `container` or `brace` only as visible as its
  members (and it fits the ones on screen), and a `text` with a leader
  only as visible as what it points at. Print became **the last beat**
  rather than the union of every beat – reprinting a `hide`n element laid
  a withdrawn arrow across whatever replaced it – and the emitted SVG now
  carries the tight print viewBox statically, with the runtime widening it
  to hold every beat on boot, so a stepped handout no longer prints a band
  of empty paper the height of wherever something started out. A class
  added by `style` displaces the one in its slot, the same rule `default`
  follows. `move @tag to …` is refused, naming `move @tag by dx,dy`: `to`
  would stack the whole set on one point.

  **Placing a picture from inside the editor.** The image tool took the
  first asset the lecture happened to reference, with no chooser, and
  refused outright when there was none, so a figure could not get its
  first picture from the editor at all. It now opens a picker over three
  sources: the assets this lecture already inlines, everything in
  `assets/` (asked from the watch server, so it costs no payload), and a
  file from the machine. Under `--watch` the whole loop closes: the bytes
  go over the socket that already carries patches, the server writes
  `assets/<name>` with five refusals rather than five sanitisations, and
  *then* the `image` line is placed – that order matters, because
  `fs.watch` is on `source.md` and the patch is what kicks the build.
  Without a watch server it writes an explicit `assets/<file>` path, which
  the grammar already accepts, and says where to copy the file. Never a
  `data:` URI in `source.md`. The primitive is a plain file input, not the
  File System Access API: for *reading* a picked file that has always been
  enough, in every browser and from `file://`.

  `.paper` joined the class vocabulary while that picker was being built. The fill
  swatch row opened with the *empty* class labelled "paper", so it meant
  "whatever a default says" – a box under `default box {.tone-3}` had no
  way back to the canvas colour, and a free `text` could not have a ground
  at all – a ground is what knocks out a line running behind it.

  `lint.js` was stricter than the build, which for the pre-commit gate is
  worse than not linting: its `between` scan did not terminate on `pad`,
  `gap`, `flush` or `same`, so a placement with any of them read their
  values as members.

  Development state: this is unreleased work on a branch, and the
  vocabulary is **experimental** – it may still change before it is
  frozen under the source-format contract, so it should carry that label
  in the notes of whichever release first includes it.

  See `PRD.md` §4.6a for the grammar and `lectures/diagrams/source.md` for
  a worked example of every construct.

- **A graphical editor for `::: draw`.** Click a diagram to focus it, then
  the button in the corner or `E`. It parses the block, records where every
  token sits, answers a drag by rewriting the smallest span it can, and
  re-runs the same compiler the build runs – so there is no second
  representation to drift, no export step that flattens relations into
  numbers, and no file the editor owns. Everything it produces is a block a
  human could have typed.

  The canvas is a **frame**, not a canvas size: the chunk's own width class
  on a slide, one pane of a `::: side` at that class, or the print measure
  where the height cap does not apply. Switching between them changes nothing
  in the source. It says out loud what is otherwise invisible until you look
  at the built page – the measure the figure lands in, how large its labels
  land there against the body type, which cap decides its width, and how much
  of the slide's canvas it fills, which it also draws as a dashed rectangle.

  Because a figure here is held together by *relations* rather than
  coordinates, and that structure is completely invisible in the picture, the
  editor draws it: the `gap` between two facing edges with its number, the
  alignment edge as a hairline through both elements, `between` as the line
  joining its references, a ref coordinate as the line it refers to, an
  `align` set's shared axis through every member, a `spread` set's equal
  distances as matched marks, `same as` as a width bracket. A drag then
  rewrites exactly one token – the `gap`, the `frac`, the signed nudge – and
  a coordinate that belongs to an `align` or `spread` set is refused **by
  name**: *"y comes from align y middle on line 40. Drag iv to move the row,
  or drop c1 from that line."* The status bar always shows the line it is
  about to write.

  Where an edit goes, in four tiers: the `--watch` socket, now two-way, which
  patches the block straight back into `source.md`; the clipboard; File
  System Access where the browser has it; and `localStorage` for a reader
  whose `audience.html` is a build artefact, with a visible way back. An edit
  syncs to the other window as its own message, gated by the freeze flag – so
  freeze, fix the figure, unfreeze, and the room gets the finished picture.

  **A relation can be re-pointed, not only stretched.** Four chips appear
  around whatever the pointer is over while dragging, and releasing on one
  docks the element to that side of that element – the placement is rewritten,
  so it follows its new reference from then on. Dragging an element through
  the thing it is measured from changes the side without leaving it. The
  placement pane reads the relation back as the three things it says – kind,
  reference, distance – and lets each be changed, including `between a,b`,
  which no drag can express. The align and distribute acts are named the way
  they would be looked for rather than the way the statement spells them.

  **A label can sit somewhere other than the middle of its box.** `.left` /
  `.right` place a horizontal run of text and `.top` / `.bottom` the block of
  lines, measured against the element's own padding – as far that way as the
  box allows, not on its border. A tall element with a short label is the case
  they exist for. With more than one line the block moves rather than the
  line, so `bottom` puts the *last* line on the inner edge. `.left` / `.right`
  previously worked on a free `text` only.

  Written where it cannot act, one of those words is now an error rather than
  a class that resolves and moves nothing. A container's caption is placed on
  its own top border, a brace's label beside the spine and an edge's at the
  middle of the route, so none of the four applies to any of the three – an
  edge says which side of its line the label sits on with `side <word>`
  instead.

  **An `align` or `spread` set can be left by dragging.** Pulling a follower
  against its shared axis holds it there, draws the axis, and says how much
  further to pull; half a cell past it, or with Alt held, the element is
  dropped from the statement and the drag goes through. It used to be a flat
  refusal telling the author to go and edit that line by hand, and the only
  way out of a set was the text.

  **Waypoints are draggable.** A hollow dot at the middle of every segment
  adds one, a square moves one, and a double-click or the chip in the panel
  takes one out. Where a waypoint holds a reference – `via iv.cx,d0.bottom+0.28`,
  which is how a routed arrow stays attached to the boxes it runs past – the
  drag rewrites the **signed nudge** on each component and never the
  reference. Each axis is decided separately, because half reference and half
  number is the normal case in a routed figure.

  An **arrow is a first-class object** in it: an edge
  has no box, because it is not placed – it is drawn between two things that
  were. Clicking one hits the line itself, a box wins over an arrow crossing
  it and an arrow wins over the container it runs through, and the selection
  traces the line rather than boxing it. Dragging either end retargets it,
  and answers with a **name** wherever it can – the arrow keeps following the
  box it now points at, instead of being frozen to the coordinates the drag
  happened to end on. Labels are multi-line, on edges as well as boxes.

  Off with `editor: none` in the frontmatter; `editor: speaker` keeps it out
  of the projection. A lecture with no diagram pays nothing.

- **Navigation follows one forward key and one backward key.** `Space`, `↓`,
  `Enter` and `PageDown` advance the reveal or diagram step on the slide and,
  when there is none left, move to the next chunk – across column boundaries,
  so a whole lecture is one key. `↑`, `PageUp` and `Backspace` are the exact
  mirror: **they take a reveal back**, and only leave the chunk once it is at
  its opening state. `→` / `←` are that same pair, and with `Shift` they
  change column (see *The sideways arrows now mean one thing*).

  Reveal used to be forward-only, on the reasoning that a revisited slide
  should simply show everything. That is still what happens when you arrive
  at a chunk from somewhere else, but it is the wrong answer while you are
  standing on the slide: a figure that assembles itself is often worth
  assembling twice, and there was no way to run it again without leaving and
  coming back. The mechanism was always symmetric; only the keys were not.

  Presenter remotes work now – `PageUp`/`PageDown` were unbound, so a
  clicker's back button did nothing at all.

  A mark at the foot of the viewport, `⌄`, says where forward will leave the
  column next. Quiet enough for a projection, absent on the overview board and
  behind a blanked screen.

  `Enter` used to open the first expansion; it is a forward key now, and
  `1`–`9` (or clicking the chevron) still opens expansions.

- **Figures sit square in their own frame.** A diagram's `viewBox` is built
  from what the compiler reserves for each drawable, and two things made it
  much larger than the drawing: a label reserved a full label-width on *each*
  side of its origin, and container captions, brace labels and edge labels
  never recorded a width at all, falling back to a hardcoded 120 whatever
  their text said. A figure whose outermost element was a caption therefore
  sat off to one side of an oversized box with an unexplained empty margin
  beside it – up to 122px on a figure 480px wide. Eight of the twelve figures
  in `lectures/diagrams` now land exactly on the margin on both sides; what is
  left is the generosity of the text-width estimate, which is about
  11% on the bundled faces and never clips.
- **The desktop builder ships on the engine's release, at the engine's
  version.** Up to 2.0.0 it had a 0.x version of its own and went out as a
  pre-release under a `builder-<version>` tag. From 2.0.0
  `desktop/package.json` carries the engine's version, and a `v*` tag builds
  the three platforms' packages with the same jobs that test the app on every
  push and attaches them to the release beside `psi-slides.tar.gz` and
  `psi-slides.zip`, whose names do not change. The release is published by
  one job that needs both halves, so a failure on either side publishes
  nothing rather than an engine without its app; the job also refuses a tag
  that `desktop/package.json` disagrees with. `desktop-release.yml` and the
  `builder-*` tags are retired; a package between two releases is the
  artefact of a `desktop.yml` run. The macOS package CI attaches is still
  unsigned until the signed and notarised one is uploaded over it, and the
  Windows and Linux packages are still experimental; the release notes say
  both.

### Removed

- **The `editorial` cover is gone, and so is `rule`.** `editorial` drew a 4px
  accent rail down the left edge of the type. A coloured bar welded to the
  side of a text block carries no information and is present only so that the
  theme colour appears somewhere on the slide; that is one of the most
  reliable tells of a machine-made layout, it is named as one in Anthropic's
  own design guidance, and it was the specific thing the lecturer objected to.
  Nothing replaced it one for one – its single good idea, the meta set as a
  row of credits instead of four stacked lines of equal weight, is what
  `masthead` runs along the bottom of the slide. `rule` went for a smaller
  reason: it was `stack` plus two hairlines, and a lecturer is not choosing
  between "centred" and "centred with lines". Both names now fail the build
  with the list of what to write instead. `::: draw` and the covers are
  unreleased, so this is not a source-format break.

### Fixed

- **The release job can publish 2.0.0.** Two things would have failed it.
  The tracked views of `lectures/diagrams` inline a PNG, which a build turns
  into WebP with whatever `cwebp` or `magick` the machine has; the runner has
  neither, so its rebuild never matched the committed bytes. The three
  tracked lectures are now built with `--no-optimize-images`, through one
  command for the maintainer and for `release.yml` alike, `npm run
  build:tracked`, and a stale view fails with that command in the message.
  And the release body was the whole changelog section, over twice the
  125,000 characters GitHub accepts. The section now opens with a
  `### Breaking` list and a `### Highlights` list, the body is those two plus
  a link to `CHANGELOG.md` at the tag, and its size is checked right after
  checkout, before anything is built.
- **`npm test` no longer leaves the tracked views modified.** The browser
  suite builds `lectures/tutorial` and `lectures/diagrams` in place, and with
  the default flags a machine with `cwebp` or `magick` re-encoded their
  inlined PNG as WebP, so every test run left the four diagrams views
  changed. It now builds with `--no-optimize-images`, as `npm run
  build:tracked` does, and the views come out the bytes that are committed.
- **The desktop builder no longer exports a PDF a save behind.** With
  auto-build turned off, a save, auto-build turned back on (which builds
  nothing) and an export, the PDF was printed from the build before the
  save. The export now builds first whenever a save has not been built,
  whatever the switch says at that moment.
- **A link the slide PDF cannot follow no longer stops or corrupts it.** A
  link to `#50%`, which is not valid percent-encoding, ended
  `--slides-pdf` (and the app's slide export) with an error, and a link to
  `#constructor` pointed at a page named after the text of a JavaScript
  function. Both are now reported as links that go nowhere and printed as
  text, as any other such link is.
- **Two lectures in folders of the same name keep their highlights apart.**
  The reader's highlights were kept in the browser under the lecture
  folder's name alone, and a browser that keeps one store for every page
  opened from disk gave two `week1/` lectures of two courses one store. The
  name of the folder above now goes into the key, as a hash, so the
  document does not name it. Highlights made before are carried across the
  first time a document is opened, each lecture taking those on its own
  slides; it took the whole old store, so two `week1/` lectures each
  listed the other's highlights as not found. A lecture moved under
  another folder starts its readers with no highlights there; the export
  carries them across. The figure edits a reader keeps in the diagram
  editor are filed under the same key, which they shared the same way;
  edits kept before are not carried across, as they never were.
- **A highlights file someone sent can no longer stop the reader for good.**
  An entry whose type was `constructor`, or whose block kind was
  `__proto__`, was stored on import and then failed on every later load of
  the document, so none of the lecture's highlights were shown again. Such
  an entry, and one whose words, note, figure name or part name are not
  text, is now refused and counted among the entries that could not be
  read; an entry that still cannot be placed is listed as not found and the
  rest are shown.
- **`--prompter-replay` reads the hints the speaker sent away.** It skipped
  the `dismiss` lines of the log, so a hint dismissed live still held the
  one place on the strip in the replay, and every quieter hint after it was
  reported as held back.
- **The live prompter measures the clock against a part's own `@mm:ss`.** A
  `> note:` under a `#` heading belongs to that part's divider slide, and the
  cockpit counted its time mark; the prompter did not see the note at all, so
  the drift it was told differed from the one on the cockpit's clock.
- **A figure focused from the cockpit stays focused on the projection.** Any
  key in the cockpit that sent a snapshot – a zoom, a theme – closed the
  card on the projection alone, and the cockpit's `+`, `−` and `0` then went
  nowhere. Only a slide change closes it now, as it does in the cockpit.
- **A figure's `step` blocks inside a container held to a beat wait for
  it.** In an `::: overlay … from N`, a `::: dock … from N` or a
  `--- from N` segment they were counted in the slide's own order, so they
  played while the card was still hidden. They now count from the
  container's beat, interleaved with its `---` markers as written.
- **Every way onto a slide lands the same way.** A figure with `autoplay`
  never played when the cockpit drove the projection onto it; it now starts
  wherever a slide is arrived at, and a press in the cockpit takes it over as
  a key on the projection does. Leaving the overview onto a slide (`O`,
  `Enter`, a click on the board, `G`) skipped auto-fit, the closing of an open
  expansion and autoplay; it now goes through the same jump as an arrow key.
  Under `transition: fade` a second press within the dip read the slide being
  left, so two forward presses moved one slide and forward then back moved
  two back; a press now acts on the slide being arrived at – and so do
  `Shift`-arrows, a click in the contents, the scrubber or the preview
  strip, a search hit, `G` and an address. An `autoplay` figure kept its
  clock through the dip, and a tick there, on a slide the cockpit had just
  left, put the cockpit back on it while the projection went on; the clock
  now stops as the slide change starts.
- **A second `S` on the projection brings the cockpit forward instead of
  reloading it.** `window.open` with the address re-navigated the open
  cockpit, which lost its freeze, its clock and its cue cursor. From
  `file://`, where one page cannot read another's address, the window it
  finds is asked which deck it shows, and only this deck's cockpit is kept;
  a tab that had gone from one deck's projection to another's used to drive
  the first deck's cockpit. Messages between the two windows now carry the
  deck, and a window of another deck is not listened to.
- **A frozen cockpit stays where the lecturer took it.** Every snapshot from
  the projection used to be applied in full, so an `autoplay` tick there, or
  `B` pressed on its keyboard, dragged the look-ahead back to the room's
  slide and overwrote its reveals and annotation drafts. Frozen, the cockpit
  now takes only the blank and the projection's size, ignores the
  projection's drag-pan, and sends no laser pointer. A projection reloaded
  under a freeze booted onto the cockpit's look-ahead, because both windows
  share the stored position; the cockpit no longer writes it while frozen,
  and thawing does. Thawing also hands over the focus card and a brought-in
  aside – open, closed, and at the cockpit's zoom – which a frozen cockpit
  did not send: a card closed while frozen stayed on the projection.
- **The linter reports what the build refuses in the frontmatter.** A
  byte-order mark before the opening `---` and a closing `--- ` with a
  trailing blank hid the whole block from it; a value on the line under its
  key, a quoted key, a block scalar and a flow map over two lines hid one
  value. `cover: split` and `cover: hero` without a `cover-image`,
  `cover: beside` and `above` with neither a picture nor a title-chunk body,
  `cover-align` on a cover that places its type itself, `lang: 123`,
  `cover-ground` and `closing-credits` out of their lists, a single value
  where `style:`, `labels:` or `draw-defaults:` takes a block, and a
  `prompter:` number out of its bounds all built nothing and linted clean.
  The other way round, `auto-fit: True` (YAML's spelling of `true`) and
  `theme: >-` were refused by the linter and accepted by the build. New
  codes: `bad-lang`, `bad-cover-align`, `bad-frontmatter`. And a title chunk
  whose only body is a speaker note running over several lines, a
  `::: footnote` or a `::: expand` is no body to the linter either, under
  `cover: quote` as under `beside` and `above`: it counted their words as
  the claim and passed a deck the build refused.
- **A frontmatter block YAML cannot read stops the build with its line.**
  `title: Security: an intro` and a key written twice ended in a
  `YAMLException` stack trace; the message now names the line and says to
  quote the value or drop the second key. The linter reports both as
  `bad-frontmatter`.
- **A clip named by its path is staged into `videos/` like a shorthand
  one.** One over the 12 MB cap kept the path it was written with, while
  the build reported it as staged. A deck whose only media are clips counted
  as a deck with nothing to inline, turned inlining off and staged a 20 KB
  clip as “too large to inline (0.0 MB)”; it now inlines what fits, and with
  inlining off the line says that is why. What fits is measured against the
  10 MB auto-inline budget the pictures are held to, which the clips share:
  each clip was inlined up to its own 12 MB cap with no total, so three 8 MB
  clips wrote about 32 MB into every view; a clip that does not fit what the
  pictures leave now plays from `videos/`, and `--inline-images` still
  inlines each one up to the cap. And two clips with one file name –
  `a/intro.mp4` and `b/intro.mp4`, or `![](intro)` and
  `../shared/intro.mp4` – were both staged as `videos/intro.mp4`, so one
  slide played the other's clip; each now gets a short hash of its path in
  its name, the same on every build.
- **The linter's `oversized-asset` warning says the build refuses the
  deck.** It said the picture would stay an external path, which stopped
  being true when the cap became a build failure.
- **`--serve` answers `Range: bytes=-500` with the last 500 bytes**, not the
  first 501, and serves a picture, clip or font the deck reads from the
  folder one level up (`../shared/logo.png`, asked for as
  `/shared/logo.png`), which was a 404 under `--no-inline-images`.

- **`--integrate-annotations` deleted every slide after a pasted snippet
  whose end marker was missing.** A `<!-- annotations:start -->` with no
  `<!-- annotations:end -->` after it was read as a block running to the end
  of the file, and the block is removed from `source.md`, so the lecture
  below it went with it. It is now refused, exit 1, with `source.md`
  untouched and a message saying where the end marker goes.
- **`--optimize-images` turned two pictures with one name into one.**
  `logo.png` and `logo.jpg` both became `logo.webp`, the second overwriting
  the first, and both originals were deleted; a `logo.webp` the lecture
  showed as a picture of its own was overwritten by the converted
  `logo.png`; and a shorthand `![](logo)` that found the PNG found the JPEG
  once the PNG was gone. A picture with another picture or clip of the same
  name beside it is now skipped before anything is encoded, and its row in
  the report names the file in the way. Every other picture is converted as
  before.
- **`--watch` kept showing the old pixels of a picture replaced under the
  same name** – by hand, or by the diagram editor's upload with `replace` –
  for as long as the watch ran, because the WebP that PNG and JPEG are
  inlined as was cached by path. The cache now also checks the file's
  bytes, so an unchanged picture is still encoded once a session.

- **The diagram editor's structured edits do what they say, and only when
  they did it.** The defects from the reviews before 2.0.0, each reproduced
  by driving `editor.mjs` against the compiler and now held by a gate of its
  own (`node test/gates/run.mjs editor`):

  - *Renaming* an element moved only what it named. Renaming `a` to `c` used
    to rewrite `emph a-b-0` – a column of a sibling `bars a-b` – to
    `emph c-b-0`, rename a step called `a` along with it, and turn the width
    keyword in `w 2` into `c 2`, so an element called `w`, `at` or `left`
    could not be renamed at all. A generated name now follows only the
    statement that generated it, a step's name is never an element's, a
    port (`a.left`) is never the name, and a word that spells the name is
    checked against the parser, in source order, before it is rewritten – so
    an actor or a chart called `at` is renamed in the message or the `series
    of` that names it. Where no rewrite can be shown safe the rename is
    refused; it no longer falls back to rewriting the keyword too.
  - *Resizing* a box written `same w as a` (or `same h as a`) was always
    refused: the span table took the `w` of `same w as` for the width keyword
    and handed the drag the token `as` to overwrite. The drag now drops the
    relation for the axis it moves and writes the number, the way it already
    did for `same as` – and a `w` after an element called `same` is still the
    width.
  - *Paste in place* of a copy holding the figure's first element pasted an
    element with no placement and was refused; it now gets the `at` it was
    drawn at.
  - *Delete, paste and adding a step op* said "deleted", "pasted" and
    "written" after the edit had been refused and rolled back.
  - *Deleting* an element with a chain of dependents – `b right of a`,
    `c right of b` – was always refused, because only direct dependents went
    with it. Whatever goes is now asked in turn what names it, coordinate
    endpoints, waypoints, a step's `move … to` and generated tags such as
    `@t-row-1` included. A member list (`over a,b,d`, `align`, a step's
    `show a, b`) loses the member and keeps its line unless too few are
    left; an actor goes with its messages; and the messages after a deleted
    one, named by their place, are renumbered in every line that names
    them rather than handing `s-1` to the next message along. The
    confirmation says what goes, what only loses a member and what moves.
  - *A `table` or a `sequence`* was handled by its first line: deleting a
    table was refused, duplicating one dropped its rows, and a sequence could
    be neither duplicated nor pasted. The compiler records where such a
    statement ends (`endLine`), and delete, duplicate, copy and paste take the
    whole statement – a sequence's actors renamed with it. Duplicating a
    table cell, a lane or a lifeline duplicates the statement that drew it,
    and an actor, a message or a note is copied into the run after itself.
  - *Pasting into another figure* could write one name twice: a clipboard
    holding `a` and `a2`, pasted where `a` exists, renamed `a` to `a2`. A
    fresh name is now fresh from the other pasted names too, and a generated
    name on the clipboard (`t-0-0`, a message's `s-1`) follows its renamed
    maker (`t2-0-0`, `s2-1`).

- **A reader's kept figure edits are filed per lecture.** The editor kept them
  in `localStorage` under the chunk id alone, and Chrome gives every page
  opened from `file://` one store – so an edit to `#fig` in one lecture was
  drawn in another lecture's `#fig`. The key is now
  `psi-diagram:v1:<source folder>:<chunk>#<n>`, the folder name the reader's
  highlights are filed under. Edits kept under the old key are not read,
  because nothing in that key says which lecture wrote them.

- **A `::: draw` grid with an enormous side is refused rather than crashing
  the build.** `::: draw 1000000000000000000000x5` passed the opener check,
  and the canonical opener formatted from it read `1e+21x5`, failed its own
  check and threw with a stack; `lint.js` passed the line. A grid side is now
  1 to 2000 px, refused as `bad-unit` by the build and the linter alike.

- **A name a chart generates that collides with an element is reported once.**
  `box a-0` beside `bars a … right of a-0` reported the duplicate name and a
  placement cycle `a-0 → a → a-0` the author never wrote; the cycle through a
  name two elements answer to is now left to the duplicate's message.

- **Nothing held `KNOWN_FRONTMATTER_KEYS` against what `build.js` reads, and
  the shape of that failure is a false warning on a valid deck.** The list is
  `lint.js`'s closed set of top-level frontmatter keys some renderer reads;
  anything else earns `unknown-frontmatter-key`, and exit 2 under `--strict`.
  A key the build reads and validates in its own pre-flight, missing from the
  list, is therefore the linter refusing a correct deck. It happened rather
  than being imagined: one branch added two top-level keys while another
  added the warning, the two edits never touch as text, git merged both
  cleanly, and it was found by building a deck that used both – not by any
  test. `node test/gates/run.mjs frontmatter` now holds the two files
  together, in milliseconds, where `gates.yml` runs it on push and PR, which
  is where a merge happens.

  The scan is the work, not the comparison. `build.js` reads a key three
  structurally different ways – `frontmatter.cover`, `frontmatter['cover-image']`,
  and `frontmatter[fmKey]` inside `viewDefaults()`'s loop – and the third is a
  *computed* read, so no grep at the read site can ever see those seven names.
  A fourth path is not a read at all: the cover spreads the whole block into
  `renderTitleBlock`'s destructured parameter list, the only place `subtitle`
  is named. The check the list's own comment used to recommend finds 23 of the
  31 and would report a correct `build.js` as carrying a dead key; that comment
  now points at the gate instead. The gate asserts the size of what it found
  before comparing anything, because a scan that silently finds nothing passes
  every comparison and guards nothing – and it earned that on its first run,
  reporting `bodyHtml` as a frontmatter key because the call site writes that
  argument in shorthand. The milder direction, a key the linter knows and no
  renderer reads, is asserted too, with an allowlist that is empty today: a
  key read by a tool rather than a renderer widens the list's own definition,
  which is a decision worth making in one place with a reason attached.

- **The packaged desktop builder staged an engine that could not build**
  (builder 0.1.2).
  `build.js` reads four files relative to itself at run time, and
  `cue-cards.mjs` – the note-to-cards grammar the cockpit is spliced from –
  was not on the hand-written list in `desktop/scripts/stage-engine.mjs`. The
  read is unconditional, inside `renderSpeaker`, with a bare `readFileSync`
  and no fallback, so the packaged app did not ship three good views and a
  broken cockpit: it threw `ENOENT` inside the render map before any view
  reached disk, and **every build in builder 0.1.0 and 0.1.1 failed** with a
  stack trace. Adding the one name is the whole fix.

  What let it happen is the shape, not the name. `tails.mjs` is missing from
  a staged engine in exactly the same way and is safe for a reason that does
  not generalise – it is a static `import`, so its absence fails at module
  load, loudly, on the first run of anything. A lazy `readFileSync` five
  thousand lines into a renderer fails only on a real build of a real deck,
  which `desktop/test/` never did. `desktop/test/stage-engine.test.mjs` now
  reads both files as text and holds every `new URL('./x', import.meta.url)`
  and every relative `import` in `build.js` against `FILES`, in both
  directions; it asserts the count of run-time reads before their membership,
  because a scan that silently finds nothing passes every comparison and
  guards nothing.

  `FILES` turned out to be the second of *three* hand-written copies of that
  list, not the second of two. `desktop.yml` is path-filtered on the engine
  files by hand as well, and `cue-cards.mjs` was on none of the three – so a
  commit touching only that file ran no desktop job at all. The packaging
  script and the workflow that would have exercised it were blind to the same
  file for the same reason, which is the other half of why this shipped
  twice. The filter now names every file the app stages, `LICENSE` included,
  and the test holds it against `FILES` exactly: a matrix run on a licence
  edit is the price of a rule with no exceptions, and that file changes about
  never.

- **The packaged engine catches up with running-text code** (builder 0.1.3).
  A re-stage rather than a defect: the app had not shipped since `style:
  {code}` landed on main, so a lecture built through the window still got the
  flat `0.92em` span the engine no longer draws by default. The staged
  engine now carries the spacing and the x-height sizing against the prose
  face, so the window and the CLI build the same running text from the same
  source.

- **A figure in a printed document can no longer be taller than the page.**
  The two documents answered how *wide* a figure may be – the measure – and
  never how tall, and with the aspect ratio fixed those are not two questions:
  an uncapped height is whatever the measure multiplied by the ratio happens
  to be. A `::: draw` block makes it worst, because it carries `width="2000"`
  so that `max-width` binds on every screen, and the print stylesheet then
  removed the live views' `max-height` on the reasoning that a `vh` cap is a
  slide proportion and paper is not a slide. True, and it left the document
  with no cap at all: `lectures/python-intro` `#scanner-pipeline` resolved to
  944 px inside a 933 px A4 text area, and `break-inside: avoid` – which keeps
  a picture whole, and should – then moved it onto a page of its own. The
  lecture's cover did the same, so the deck opened on a page carrying a
  flowchart and nothing else, with the title on page 2. A portrait screenshot
  reached the same place without a diagram anywhere near it.

  Diagrams, images and clips now share one ceiling of `34rem` in `print.html`
  and `print-notes.html` – at the 10 pt root about half the A4 text height, so
  a figure may be the largest thing on a page without being the only thing on
  it. In `rem` rather than `vh`, and the same number on screen and on paper:
  what a viewport unit means inside a page box is not something the engines
  agree on, and these documents are printed by whichever browser the reader
  has. The drawing keeps its proportions and centres in the measure. Measured
  across the corpus, the tallest figure in any of the six lectures with
  figures is now 49 % of the text area, and `lectures/python-intro` prints as
  27 pages instead of 31.

- **A card or a row is no longer sliced through the middle of a line by a page
  break.** `.cards` is a grid and its `<ul>` is `display: contents`, so every
  card and every `::: rows` row is a grid item – and WebKit does not fragment a
  grid container: an item that crosses a page boundary is cut through a line of
  type and the remainder painted on the next sheet. The `break-inside: avoid`
  each item carries does not save it, because the box being fragmented is the
  container, not the item. The hazard was always there; it only became visible
  once chunks started flowing, because until then the whole chunk moved and a
  page boundary never fell inside one.

  `::: rows` is a single column, so print draws it in block flow instead: the
  same picture, fragmenting the way prose does – between rows, each row whole
  because its own `break-inside: avoid` now has an ordinary block container to
  work in. The two-column grid *inside* a row, the one setting the term beside
  its body, is untouched. A multi-column `::: cards` block is a layout block
  flow would not reproduce, so it keeps its grid and is kept whole instead, and
  that is a promise it can hold: the tallest in the corpus is 183 px against a
  933 px page. Table rows are the same failure without the grid and now say
  `break-inside: avoid` too.

- **The printed document reads as a document: one type size smaller, chunks
  that flow, and no page it did not need.** Four things that all produced the
  same symptom – a text broken into pieces by page turns nothing on the page
  asked for. `lectures/python-intro` goes from 27 sheets to 19, and from seven
  pages under 70 % full (one at 37 %) to one.

  *The setting.* 10 pt over 1.6 is a reading size for a lit screen at arm's
  length. On paper it set the text loosely enough that four paragraphs filled
  most of a sheet, which is what pushed the next chunk over a boundary. Print
  is now 9 pt over 1.44, an ordinary book setting, with the column at 38 rem –
  about 69 characters, and 6.4 cm of margin left to write in. Everything in
  this stylesheet is in rem, so headings, figures and the diagram label size
  moved with it and the proportions are the ones that were tuned. Screen keeps
  its 10 pt.

  *Chunks flow.* `.chunk` said `break-inside: avoid`, which is right for a
  picture and wrong for a run of text: a chunk that did not fit in what was
  left of a page moved whole, and the white it left behind was however much
  that was – repeatedly, and most visibly right under a part heading, which
  `break-after: avoid` had faithfully kept on the page the following chunk
  then abandoned. Prose now breaks where prose breaks, with `orphans` and
  `widows` at 3. What must stay together still says so and is small enough to
  mean it: a figure, an outline, a card list, a heading and the line under it.

  *The cover no longer forces a blank page.* `min-height: 24cm` is A4's text
  height of 24.7 cm with 2.8 % to spare, so it fitted exactly one paper size at
  exactly these margins. On US Letter the same page area is 22.94 cm and the
  box was 4 cm too tall – and since the overflow is the padding *below* the
  title, what reached the next sheet was a blank one. A reader whose browser
  sets its own margins got the same blank page on A4. It is 19 cm now, with
  `break-after: page` saying the thing the height was standing in for, and the
  padding in rem rather than vh for the reason the figure cap is.

  *One contents list, not two.* An `outline:` chunk already is one –
  `renderOutlineList` walks the same parts `renderToc` walks – so a deck
  carrying one printed the identical run of headings twice, 29 px apart. The
  author's version wins: it has a heading they wrote, a lede, and a place in
  the argument. A deck without an outline chunk still gets the generated nav.

- **A drawing in a printed document is now sized by its type, not by the
  measure.** A slide answers how large a figure is by filling the frame: the
  figure *is* the slide, and what that does to the label type does not matter
  because nothing else is on the wall to compare it with. A page has running
  text three lines above the picture, and there the answer inverts – the type
  inside a figure belongs to the same typographic set as the type around it.

  Filling the measure got that wrong by a different amount for every figure,
  because a label's size is `DG_FONT` scaled by the measure over the viewBox
  width, and the viewBox is however many grid units the author happened to
  draw in. Measured before the change: **47 of 81 figures** in the corpus
  carried type larger than the running text, from 0.53× to 2.97× – a spread of
  5.6, invisible to the author, and nothing in a source file says which end a
  given figure lands on. After it, **2 of 81**, both `.large` labels at 1.10×,
  which is an author asking for a loud label and getting one.

  `diagram-core` now emits two numbers no stylesheet can work out for itself:
  `--dg-type-w`, the viewBox width measured in base labels, and `--dg-ar`.
  Multiplying the first by `--dg-fig-size` gives the width at which a base
  label lands at exactly that size; the second turns the height budget into a
  width so a tall figure shrinks proportionally instead of sitting letterboxed.
  Both are inert unless a rule reads them; `PRINT_CSS` was the first reader,
  and the live views read them too since figure labels there are set at
  body type. The box
  now hugs the drawing rather than spanning the measure, which is also what
  finally lets `style: {blocks}` reach a diagram – it was the one figure kind
  that could not honour the key, because its box was always full width.

  The cost is at the other end and it is small: a figure with more grid units
  than the measure can serve lands *under* the target size. Three in the whole
  corpus sit below 7 px – `lectures/diagrams` `#sequence` and two of the
  densest `network-security` figures – and all three were already the smallest
  drawings there.

- **The printed page keeps a margin to write in.** The text column was 16 cm
  because nobody had picked a width, and 16 cm of 10 pt serif is about 83
  characters to the line – half again over what a reader tracks comfortably.
  It is now 36 rem, about 65 characters, set against the left of the page area
  rather than centred in it, leaving 5.8 cm of clean paper down the outside
  edge. A handout is written on, and a note belongs next to the paragraph it
  answers; that is worth more here than symmetry. Screen keeps its centred
  42 rem – the change is about sheets of paper, and `print.html` read in a
  browser is not one.

  Code is the one thing allowed into that margin, because it cannot reflow.
  `pre` carries `overflow-x: auto` for the screen, and on paper `auto` is not a
  scrollbar but a cut: the line simply ends. That was reachable at the new
  measure – `lectures/tutorial` `#diagram-beats-rule` is 557 px wide – so print
  now sets `overflow: visible` and a long line runs into the empty margin
  instead of being trimmed. Nothing in the corpus reaches past the page area.

- **A photograph in a printed document no longer splits across a page break.**
  The sentence `DIAGRAM_CSS` says about a diagram – one picture, and splitting
  it makes two useless halves – is as true of a photograph, and only the
  diagram was hearing it. Reachable rather than theoretical, though the path
  is narrow: `.chunk` avoids breaking, so a figure in a chunk that fits a page
  was never at risk, but a chunk *taller* than a page cannot honour that and
  breaks wherever it must. `lectures/tutorial` `#images` is 1073 px on a 933 px
  page and held a 365 px figure free to split down the middle, with the caption
  landing on the next sheet. The rule sits on the `<figure>`, so the caption
  travels with the picture, and covers clips and embeds for the same reason.

- **A slide whose content fitted the frame could still be positioned outside
  it.** `focusCamera` measured the chunk *box* to decide whether to centre a
  chunk or walk it, and the box carries the breathing space above the heading -
  about 78 px, and a deliberate part of the design. So a chunk whose content
  was 793 px in an 800 px frame had a box of 871 px, failed the fit test, had
  its head pinned near the top and hung off the bottom of a frame it fitted
  inside comfortably. The room read a slide with a sentence missing. The fit
  test and the centring now use the same `.chunk-content` box that
  `--check-fit` has been measuring all along - the two were judging different
  boxes, and only one of them was the box a reader sees. A chunk whose
  *content* overflows is still walked, unchanged. `test/camera-fit.mjs` is new
  and holds the invariant: a chunk that fits the frame is inside it. With the
  fix, `lectures/tutorial` exits 0 at 1280x800 for the first time.

- **The OFL notice in an output now names the faces that output actually
  carries.** It was a literal reading "Literata, IBM Plex Sans and JetBrains
  Mono" whatever the lecture's roster was, so a deck on `sans: Inter Tight`
  already shipped a licence notice naming a font it did not embed and omitting
  one it did. Derived from the embedded set now.

- **A roster family that also sits in its own fallback stack is no longer named
  twice.** `fonts: {serif: Source Serif 4}` emitted
  `'Source Serif 4', 'Literata', 'Source Serif 4', Georgia, serif` – harmless
  to a browser, untrue about the file. It is the first roster family to collide
  with its own tail, which is why nothing had caught it.

- **A `::: marginalia` shrank the slide it belonged to.** The aside is
  absolutely positioned out past the text column, so its overhang lands in the
  chunk's `scrollWidth` like anything else that overflows – and the probe that
  decides whether a slide is being cut off sideways read that as a slide being
  cut off. It is the one thing on a chunk that overflows on purpose, and the
  fit answered by walking the type down until it stopped, which on the
  tutorial's own `#marginalia-demo` meant the 0.6 floor: the words the room was
  there to read came out at less than half the size of the slide before it,
  because of an aside the camera was not framing anyway. Then the click made it
  worse – it centred the aside in the viewport by writing into the drag-pan
  offset, which pushed the sentence the aside belongs to off the left edge, so
  the room was left reading a tangent with nothing to hang it on.

  A marginalia chunk is now framed exactly as a chunk without one: same camera,
  same centre line, same type size. The aside runs off the right edge of the
  frame and is simply cut off there, which is the whole affordance – nothing
  was added to point at it. Clicking it slides the frame right by the minimum
  that puts all of it on screen, with the same 2vw of air on its right that the
  stylesheet already gives it on its left, so the slide keeps as much of itself
  as the overhang allows. `Esc`, a click on the slide, or a second click on the
  aside gives the frame back; leaving the slide clears it.

  What it cost. The pan stopped being a number and became a state: `asidePan`
  holds which aside is in, and `focusCamera` derives the offset from where that
  aside is *now*, the way it already does for the annotation input. Written
  into the drag-pan it was a stale pixel count that survived a resize, could
  not be told apart from a hand drag by anything that reads it, and had to be
  recomputed by hand every time the layout moved. It travels between the two
  windows as its own message type rather than in the state snapshot – the
  snapshot is a full apply and would drag the receiver's slide position with it
  – and because each window solves for its own frame, the cockpit's smaller
  stage lands the aside correctly instead of adopting the projection's pixels.
  The width probe now allows for the aside's reach on the chunk's own box; the
  elements that can overflow without reflowing are still checked one by one
  beside it, which is what that list was always for. `test/marginalia.mjs`
  holds the properties, against another chunk of the same deck rather than
  against a number. Print is untouched: a marginalia still prints as an
  indented aside, and `print.html` is byte-identical.

- **An annotation whose leader pointed at an arrow was drawn before the arrow
  was.** "Anything hanging off something invisible is invisible too" held for
  an edge's endpoints and a holder's members, and for a `text` whose leader
  named a *node* – but not for one whose leader named an **edge**. The three
  faces of that rule each read the visibility the `step` blocks had written and
  never the visibility the rule itself had just derived, so a leader aimed at
  an edge saw that edge's untouched "visible" while the edge was already dark
  for want of one of its endpoints, and the words plus their stub arrived a
  beat early, pointing into empty paper. The tutorial's own `#diagram-beats`
  slide, which states the rule, is where it showed. The three faces now resolve
  together as one fixed point before anything is drawn, so the rule chains as
  far as it needs to (and a holder whose members are all *derived*-hidden goes
  with them, which it also used not to do); a written `show` or `hide` still
  overrides it, placement still implies nothing, and a leader cycle terminates
  rather than spinning.

- **Holding `Alt` could not select a line of code.** The live views turn the
  stage selectable while the key is down, but a drag across a `<pre>` still
  ends in a `click` on it, and only the camera's pointerdown stood aside – so
  the drag opened the focus card over the listing, and inside the card the
  same drag closed it. The whole click path now asks one predicate, decided at
  pointerdown so that letting go of the key before the mouse still finishes
  the selection you started; the focus card is selectable at all, which as a
  sibling of the stage it never was; and a plain click still zooms, navigates
  and closes exactly as before.

- **The run-in lead-in a card row documents did not exist, the dash in front of
  a nested item sat above its line, and an accent row's explanation was painted
  in the page colour on the page.** Three defects inside a card, one
  stylesheet neighbourhood.

  The tutorial has said since it was written that `- **A lead-in** its text`
  runs the bold into the sentence and `- **A heading**\` puts it on its own
  line, and both drew the second way. One rule forced every leading bold to
  `display: block`, and under it the card was a flex column – a flex container
  blockifies every child, so the bold was a flex item and the sentence after it
  an anonymous one, and no stylesheet rule could have brought the run-in back.
  The card is a block box now, anchored with `align-content` rather than
  `justify-content`, and *which* of the two forms an item is written in is
  answered in the renderer, by `markCardLeads`, which can see the hard break in
  the source and marks the run `.card-lead`. Keying it on `:has(+ br)` instead
  was only a second guess: a `<br>` is what the author typed, not what the
  author meant, so a bold followed by a bare text node lost its air while the
  same bold followed by a break kept it. A class also reaches the card that
  bleeds a picture, where the bold is the *second* element and a `:first-child`
  rule reached none of it – that case used to cost the block two extra
  selectors and now costs it none.

  Two things follow from the card no longer being a flex container, and both
  are the same defect as the first. An inline element that is a direct child of
  a card – a code span in a slot vocabulary, say – was blockified onto a line
  of its own, so `` `center` and the eight compass points `` broke after the
  code; it flows now. And the second level inside a card was a flex item, hence
  a formatting context, so its first and last item's margins stayed inside it;
  it is declared `display: flow-root` so that containment survives, which it
  did not for the ten minutes it was free.

  The dash in front of a nested item was placed at `top: 0.62em`, a guess at
  half a line, and the nested level is set at `0.88em` with its own leading, so
  the mark rode above the words beside it. It is `0.5lh` now, half of whatever
  line-height actually applies, so it stays put when the size, the leading or
  the face changes.

  And the accent ground reverses the ink by declaring it on the item, which in
  a `::: rows` block is `display: contents` and spans both columns while only
  the term carries the fill. The explanation beside the term came out
  `oklch(0.98 0 0)` on an `oklch(0.98 0 0)` page – laid out correctly, 810×87,
  and impossible to see, in all seven themes. The reversal now lands on
  whatever the fill is painted on; the fill itself still rides on the item,
  where the term inherits it.

  `test/cards.mjs` measures all three in a browser, `test/settings.mjs` the
  markup contract the renderer now carries. Two decoration slides state their
  option columns with hard breaks instead of relying on the blockification that
  used to produce them.

- **Clicking a display formula could hide a third of it.** The overlay
  enlarges a focused formula by setting type – 0.12 of the slide height, 108px
  at 1440×900, about three times what it had on the slide – and the card it
  sits on then caps at 98vh with `overflow-y: hidden`. Type does not know how
  tall the screen is, so for a formula with rows the two rules pull against
  each other and the card wins: eight rows of an `aligned` block measured
  435px on the slide, fully visible, and 1285px inside an 882px card once
  focused. The gesture whose whole purpose is to show the thing better made a
  third of it invisible, and neither the drag-pan nor `+`/`-` could recover it,
  because both are transforms on a box that carries its own clip.

  Scrolling is not the way out, however natural it looks beside the code
  block's `overflow: auto`: the overlay's wheel handler preventDefaults and
  zooms, and a drag pans, so a scrollbar inside the card is reachable only by
  dragging the bar and on a touchscreen not at all. The enlargement now stops
  where the screen does. KaTeX scales linearly with its font size, so the
  correction is one ratio rather than a search – 72.8px instead of 108px at
  1440×900, still twice what the slide had. A formula that already fits keeps
  the full enlargement untouched. Each window fits for itself and nothing is
  broadcast, because the projection and the cockpit's scaled stage are
  different sizes; the shared `figure-view` message still carries the
  lecturer's own zoom and pan on top.

- **The overview board could still jump the selection to the end of the
  deck.** `nextCol`/`prevCol` were changed to stand still at the ends, and
  `selectOverviewCol` – which its own comment says mirrors them – went on
  falling through to the last or first chunk of the whole lecture. So the
  behaviour that change removed was still reachable through the board, where
  the next `Enter` commits it: open the overview in the last column, press `→`,
  press `Enter`, and you are on the final slide. It stands still now, and
  `test/nav.mjs` asserts both edges beside the assertions for the keys.

- **The cockpit's touch rail sat on top of the lecturer's notes.** The rail
  clears the furniture below the stage by summing the numbers the grid rows
  are written in, and it summed two of the three. The one it missed is the
  notes pane, whose row is `auto` and therefore has no number to read:
  measured at three iPad sizes with `Shift-N` open, the opaque pill covered
  81–82% of the pane, dead centre. On a tablet at the lectern – the case the
  rail was added for – the notes were behind the buttons. It now stops
  counting and joins the grid, in the stage's own row and pinned to the bottom
  of it, so nothing below the stage can be covered by something that lives
  above it whatever is added there later. Both cockpit layouts put the stage
  in row 2 / column 1, so one rule serves them and the `Shift-V` special case
  goes with the arithmetic that needed it – and the rail now stays inside the
  stage column there instead of running under the thumbnail strip. The stage
  keeps every pixel it had. `test/touch-rail.mjs` asserts the property rather
  than the sum, in both orientations, both strip positions and with the
  palette open and closed; the old rule fails all eight.

- **The gate for build.js's template literals did not look at five of
  them.** `literalRegions` opened a region only on a line where the backtick
  was the last character, which is the shape of the seven big CSS and JS
  literals and not of the five holding inlined markup – `TOUCH_CONTROLS_HTML`,
  `OVERVIEW_BADGE_HTML`, `BLANK_BADGE_HTML`, `LINK_OVERLAY_HTML` and
  `SEARCH_PANEL_HTML` all open with a tag on the same line. A raw backtick in
  any of them ends the literal exactly as it does in the others, and markup is
  if anything the likelier place to write one, because a comment beside a
  button is where a person names an attribute. The gate reported seven
  literals and passed. It now reports twelve, keeps the content of the opening
  and closing lines rather than skipping it, and handles a literal that opens
  and closes on one line. Counter-checked with a backtick planted in each of
  the newly covered shapes, including on an opening line, plus a
  single-backslash regex escape inside inlined markup.

- **An open expansion threw away the slide it belonged to, and on a narrow
  window threw away the deck.** The stylesheet builds an expanded chunk as one
  composition – the slide's own column on the left, the pane on the right –
  and `focusCamera` then centred the *pane*, which is half of it. The words
  the pane expands slid off the left edge; measured on the tutorial at 1440,
  the chunk sat at x −272 with its heading cropped. Horizontally the frame is
  now the chunk. Vertically the pane keeps the centring it had, because it is
  what the room is reading and it can stand taller than the text beside it.

  Under 900px the same branch was worse. The pane is `position: fixed` there,
  a fixed element inside a transformed ancestor is positioned against that
  ancestor rather than the viewport, and `getOffset` walks `offsetParent` – of
  which a fixed box has none – up to the stage. So the camera was reading the
  pane's runaway coordinates and answering with `translate(-4320px,
  -40850px)`. The two errors cancelled inside the card and nowhere else: the
  card looked right, and the slide it is supposed to cover was thirty-seven
  thousand pixels away, so it floated on an empty page. The pane now takes the
  whole column and stacks under the slide's words, in flow, where the camera
  can find it. The one construct here that really does escape to the window is
  the figure overlay, and it escapes by leaving the stage.

- **An expanded chunk gave both its columns less room than the `narrow` width
  class.** The rule caps the pane at `36em` and that cap has never been what
  decides the width. A closed chunk is one text column between two `1fr`
  gutters and can afford a 14% margin each side; an expanded one has two
  panels and the same margin leaves them 72% of the slide to share. Measured
  at three window sizes, both tracks came out equal – 21.0em at 1440, 23.4em
  at 1920 – identical on a narrow, a wide and a full chunk, with the pane
  scrolling in every case. The margin now halves while a chunk is expanded, as
  the variable rather than as a padding property, because `.exps` and
  `.chunk-num` are positioned against it too and trimming the box alone would
  have left the chevrons standing 14% in, on top of the pane. Both columns go
  to 26.0em at 1440 and 28.9em at 1920, and three of the tutorial's four
  expansions stop scrolling.

- **The expansion chevrons sat on top of the words at any zoom above the
  default.** `.exps` is absolutely positioned at the foot of the slide and
  sized in `0.62em * var(--zoom)`, while the text below it simply grew. On the
  tutorial's own `#expand` a line of prose was inside the button rectangle at
  zoom 1.65, 1.95 and 2.2. A chunk that has chevrons now reserves the band, in
  the same terms the chevrons are sized in, so the reserve tracks the zoom
  key: under the words when the chunk is closed, and as the chunk's own bottom
  padding when it is expanded, because then it is the pane standing on the
  floor and the pane paints over the buttons.

- **Prose in the live views had no line-breaking treatment at all.** The
  collapsed slide line is balanced and a card is set `pretty`, so the omission
  only showed with `C` pressed once, where every paragraph fell back to greedy
  wrapping: over the tutorial's 59 multi-line paragraphs in reading mode, 31%
  ended on a line under a quarter of the measure – one word alone under a full
  line. `p` and `li` now take the `text-wrap: pretty` the document views have
  had since 1.0.0, carrying the `style: {wrap: none}` guard with them, and
  both existing rules stay more specific and keep winning. Honest about the
  size of it: measured against itself on Chromium 149, the rule re-breaks two
  of those 59 paragraphs. It is the right rule and the gap was real, but
  Chrome's `pretty` is conservative, and hyphenation – the thing that would
  actually close those lines up – is deliberately off in the live views.

- **Auto-fit sized every cover and every section divider to its smallest
  type.** `fitZoomToChunk` asked whether the chunk's own box fitted inside 94%
  of the viewport. Three families are pinned to the full slide height so their
  ground fills the frame rather than painting a band across the middle third –
  the cover (`.chunk-title`), the divider (`.chunk-section`) and any chunk
  carrying a `::: backdrop` – and a box that is as tall as the screen by
  construction can never fit inside 94% of it. The shrink loop therefore read
  “still too tall” at every step and walked the zoom down to its 0.6 floor,
  whatever was on the slide. A deck with `auto-fit: true` in its frontmatter
  met it on its first slide; every other deck met it the moment the lecturer
  pressed `#`.

  The fit now measures the flow – the extent of the chunk's in-flow children,
  which is the content column plus any expansion body open beneath it, and
  never more than the box itself, so an ordinary chunk measures exactly what
  it measured before. Two details are load-bearing. It looks one level
  through `.chunk-content`, because on a cover that element is stretched to
  the frame as well so the block can be placed at its top, middle or end; it
  is safe to look through precisely because it carries no ground of its own,
  and its padding is added back. And it reads `offsetTop`/`offsetHeight`
  rather than client rects, because the cockpit scales its whole stage with a
  transform to fit the preview cell – a client rect there is in that scaled
  space while the budget it is compared against is in layout pixels.

- **Revealing a segment now re-solves the zoom and the camera.** Every other
  change that alters what is on a slide re-solves both – `jumpTo`, the zoom
  keys, the auto-fit toggle, a window resize – and reveal re-solved neither.
  One omission, two faces:

  In auto-fit, the chunk was sized to its opening segment and everything
  revealed after that grew off the bottom of the screen: 129px of a tutorial
  chunk, with nothing on either screen saying so.

  In **both** modes the camera held still while the chunk grew downwards. A
  hidden segment took no space then, so a chunk already taller than the frame put
  each new segment further below the bottom edge – on the tutorial's own
  reveal chunk the third beat landed 430px below a 900px viewport. The
  lecturer pressed forward and the room saw nothing change. A chunk taller
  than the frame is now *walked*: its head is pinned on arrival exactly as
  before, and from the second beat onward the camera follows the revealed
  foot down, never further up than that head pin – so `back` retraces the walk
  and returns to the arrival framing exactly.

  The walk is a pure function of `revealed[]` and layout, which is what keeps
  the projection and the cockpit pointing at the same part of the slide: each
  window solves its own camera from the shared state, and neither is told
  which key caused the change. The zoom half stays auto-fit only – outside it
  the zoom is the lecturer's and is still never touched automatically – while
  the camera half applies in both, because a camera framing the wrong part of
  a slide is wrong either way.

  Deliberately **not** extended to an opened `::: expand` or a `+ NOTE` box.
  Those shift the camera to bring a panel into view and change nothing about
  the slide's own content; both already have their own branch in
  `focusCamera`, and neither should resize anything.

- **Code blocks, tables, marginalia, figure captions, overlay headings and the
  outline list grew with the square of the zoom.** Each of those rules
  multiplied by `var(--zoom)` on an `em` that its container had already
  multiplied by it, so the coefficient the stylesheet states only held at zoom
  1.0. At the default zoom of 1.35 a code block set at `0.78em` of the prose
  came out **5% larger** than the prose it sat in, and a marginalia meant to
  read as an aside outweighed the body text it hung beside. The zoom is now
  applied once, where the container applies it, and the coefficients are plain
  ratios again.

  Two consequences worth knowing. Code is visibly smaller at any zoom above
  1.0 – that is the 0.78 relationship the rule always named. And the
  code-line budget widens with it: roughly **78 characters** at the default
  zoom in a 16:9 window where it used to be 57, and about **36** inside one
  pane of a `::: side`. The same list appears both as a `## outline:` chunk
  and as a `section: outline` divider, and only the chunk was doubling – the
  zoom moved onto the divider's own list so both now scale alike.

- **A quotation on a divider grew with the square of the zoom.**
  `.chunk-section .section-body blockquote` multiplied by `var(--zoom)` on an
  `em` that `.section-body` had already multiplied by it. Invisible at 1.0,
  and at the zoom auto-fit picks for a divider the quotation was the largest
  thing on a slide whose whole job is to be quiet. Part of the same family as
  the entry above it, found first.

- **`lint.js` let through a coordinate the build refuses, on the most basic
  literal in the figure grammar.** `box a "x" at 3,` and `box a "x" at 0x10,1`
  are errors in `diagram-core.mjs`, and for a stated reason: `Number('')` is 0,
  so the empty half of a pair silently placed the element on an axis origin,
  and `Number('0x10')` is 16. The linter still tested the token with a bare
  `Number.isFinite`, which both of those pass. That is the lax direction – the
  one that merges green and fails every later build – and it was reachable
  from any lecture CI lints but does not build. The linter now spells the
  literal out, the way the compiler already did.

  Both cases had been written down for a revision. They sat in a browser spec
  that CI never runs and that asked the build alone; moving them into
  `test/gates/refusals.mjs`, where every fixture is compiled *and* linted, is
  what turned two passing assertions into a named gap.

- **A second review, by a different model, found eight more - and seven of
  them were places `build.js` and `lint.js` disagreed.** Four in the direction
  that matters, where the build accepted what the linter refuses: `section:`
  with an unknown value was read only while rendering a live divider, so it
  wrote two print files and then threw; a second `::: overlay` replaced the
  first and its words were gone from every output at exit 0; an unreadable
  `::: cards` or `::: rows` line fell through every branch and printed as
  literal text on the projection; and a `## closing:` with no heading rendered
  an empty slide. Plus two silent no-ops - `cover-image` on the six covers
  that draw no picture of their own, and a width class or `.bare` on a title
  or closing chunk, both byte-identical with and without - and two gaps where
  the linter read the frontmatter more narrowly than the build.

  Two of its findings were declined as documented decisions: the linter
  deliberately leaves the numeric `style:` scales to the build, and naming a
  slot's default explicitly is meant to produce identical output - that is
  self-documentation for a reader, not a promise of an effect.

- **A code review over the whole slide-decoration family found eighteen
  defects, and four of them were in the fixes for the first ten.** The ones
  an author would have met: an unclosed `::: cols` made every later
  `::: draw` in the lecture a hard failure naming a chunk that had no
  columns; an unclosed `::: expand` silently swallowed every slide below it
  and exited 0; a `quote` cover with no quotation built clean under
  `--print-only` and left half-written files under a full build; a divider's
  `::: backdrop` painted nothing on paper; an `outline:` chunk dropped its
  speaker notes, annotation box, expansions, backdrop and overlays; the
  backdrop reveal's crop rode into print and cropped the banner; a lone
  picture written as Markdown laid out differently from the same picture
  written as a figure; an unrecognised class was dropped by the build and
  reported by the linter; and `::: overlay … from later` printed the
  directive as literal text on the projection.

  Each has a regression test phrased as the failure that was there rather
  than the outcome that is wanted. The rules they produced are in CLAUDE.md,
  under the slide-decoration section.

- **Three things painted over each other, and they are one mistake in three
  places: chrome and grounds positioned against something other than the
  slide.** A backdrop is no longer painted on any slide but its own -
  neighbours sit at 4%, which is invisible for a paragraph and a visible grey
  band for a photograph, and a `reveal`ed one showed as a grey block in the
  corner of the next slide. The `+ note` affordance moved out of the content
  box into the slide's own gutter, where it cannot reach the text whatever
  the width class says. And the outline list caps each row in its own type
  size rather than the list in the list's, which had the live row wrapping
  after four words while a quotation beside it ran half again as wide.

- **A divider whose body is nothing but a figure now lays it beside the
  heading.** Stacked, a part title, an agenda and a drawing are three blocks
  down one axis with nothing balancing them across it.

- **An overlay card's `standard` measure was about 48 characters.** Measured
  in the card's own em, which is 0.92 of the slide's. Widened one step each
  (19 / 29 / 42em).

- **A heading inside a `::: overlay` or `::: expand` opened a column.** The
  overlay came out empty, the deck grew a divider slide carrying the
  author's title, and nothing said so – the later `:::` still closed
  something, so the unclosed-directive error never fired either. A heading
  inside a captured block is that block's content now, in the build and in
  the linter.

- **The masthead lede ran to 84 characters.** Measured on a real deck; it is
  capped at about 65 now. The folio rule is what asserts the composition's
  width, so the running text does not have to.

- **The outline divider's numerals were unreadable and oddly set.** They sat
  at one small size on every row, so on the live row a footnote-sized digit
  hung under a headline; and the recession stacked opacity on top of soft
  ink, which in `terminal-green` put the coming parts at a luminance of
  0.25 against a 0.11 ground. Each numeral takes its own row's size now,
  right-aligned in one column, and recession is a single mix toward the
  paper.

- **`section: outline` – the running agenda.** The one divider that is a
  different slide rather than a treatment of the heading: every part of the
  lecture listed, this one live, the ones behind and ahead receding. It
  answers what a coloured field cannot - not *a new part starts* but *which
  part, out of how many, and how far in are we* - and it is the recurring
  element a long lecture needs, because the room meets the same list four or
  six times and learns the shape of the hour from it.

  Three states and deliberately not three greys: two a projector can tell
  apart, three it cannot, so progress is carried by the *position* of the live
  item walking down the list and the fade only says "not this one". The
  heading is the live item rather than a second copy of it set beside the
  list. Print ignores it like every other divider variant, which is what keeps
  the family cheap.

- **`cover-align: top | middle | bottom`.** Where the type sits on the
  vertical, for the six covers that leave it any freedom (`classic`, `stack`,
  `panel`, `split`, `beside`, `hero`) - so a `split` cover can put its title
  in the lower third instead of centring it. One key rather than six more
  variant names, because `split-bottom` and `stack-top` is a list that
  multiplies every time either half of it grows. Refused on the three that
  place their own type, the same rule `cover-ratio` follows. The closing slide
  inherits it, unlike the ratio: a deck whose cover puts its title in the
  lower third and whose last slide centres it has not closed the arc.

- **The bundled mono face ligated the grammar's own tokens away.** JetBrains
  Mono draws `->` as a single arrow glyph, and `<-`, `<->`, `--` and `!=` the
  same way, so a listing on a slide, in a handout, in a `.mono` diagram label
  or in the editor's source pane showed a character the author cannot type
  back – and in this grammar `->` and `--` are two different edges. Every
  stylesheet that carries a listing now sets `font-variant-ligatures: none`;
  the value is `none` and not `no-contextual`, because the arrows live in the
  contextual set and the rest in `liga`. Only the mono channel: sans and serif
  labels keep their `fi` and `fl`, and the editor's canvas is left alone so
  the figure looks there exactly as it looks on the slide.

- **Two messages named a name that exists but is not usable yet as one that
  does not exist.** A `plot` line that failed on a later option is still
  *registered* under its name, so reading a value out of it reported that
  "q is a plot, not a plot"; it now points at the line carrying the real
  error, and says it once per name instead of once per coordinate. A
  `same as` naming a chart declared three lines lower said it named nothing
  in the block.

- **A bare `.cross` box is square.** It was 66 by 37 - the minimum box width
  against one line of type - so a plus sign came out with arms of two different
  lengths, which reads as a stretched shape rather than as a marker. Squared
  where the size is decided rather than where the path is drawn, because the
  footprint the layout reserves has to be the footprint that is drawn.

- **A label beside a vertical edge had half the clearance of one beside a
  horizontal edge.** The measured box carries the line's leading along its
  height and nothing along its width, so the same constant bought 3.9px of air
  in one direction and 2px in the other - and optically a gap across a line of
  text needs more, not less. The missing leading is added back where the
  measurement does not carry it.

- **A grounded label beside a line laid its ground back across the line.** The
  offset cleared the glyphs and not the ground, so the rect painted out the one
  thing the offset existed to keep visible.

- **`emph` on a `.tone-4` element was invisible** - an accent stroke on an
  accent fill. It is an ink ring now, checked in all seven themes.

- **A `bars … series of` line was not editable at all.** It is the one statement
  that produces no element carrying its own name, so it had no span-table entry;
  that looked like a decision and was an accident.

- **Every edge label cleared its own width, whichever way its line ran.** The
  gap between a label and its line has to clear what the words measure *across*
  the line – their height beside a horizontal one, their width beside a
  vertical one – and the test that decided which compared an angle in degrees
  against a boolean. `false !== 0` is true whatever the line does, so a
  horizontal edge pushed its label off by half the label's length. It is why
  two arrows between one pair of boxes carried their labels at two different
  heights, each proportional to how long its own word was. The number and the
  boolean are separate values now.

- **A bare `dot` was the one thing in a diagram that ignored `unit=`.** Its
  default radius was 13 raw pixels while the `r` an author writes is in grid
  units, so the smaller the unit, the fatter an unsized dot came out relative
  to everything around it – a marker inside a plot arrived taller than the cell
  it marked a point in. It is 0.18 grid units now, measured against the same
  height every other clearance is; at the default unit that is 12.96 px, so
  existing figures are unchanged to the pixel.

- **`show` or `hide` naming an edge, a container, a brace or an annotated text
  did nothing.** Those four take their visibility from what they are attached
  to – an edge from its two ends, an outline from its members, a note from what
  its leader points at – and that rule was applied *after* the step had had its
  say, so a `show` on one of them parsed, passed the reference check, wrote the
  state and was then thrown away. The downhill rule is now the default and an
  explicit `show` or `hide` overrides it, which is what makes an arrow that has
  to arrive a beat after both its ends expressible at all. A container shown by
  name also fits its whole set rather than the visible part of it: an outline
  drawn around some of what it says it holds is the same mistake read the other
  way.

- **A coordinate pair written as a single anchor crashed the build.**
  `dot m at c.center` was reported correctly by the parser and then laid out
  anyway, and the compiler died on the null pair with a TypeError. The author
  saw a stack trace where every other mistake in this language names its line.
  A pair that failed to parse is placed at the origin now, so the layout
  finishes and the message gets out.

- **`.muted` and `.dim` were hard to tell apart.** They answer different
  questions - scaffolding versus temporarily out of the way - but a lighter
  grey alone read as "slightly faint" either way. `.muted` is now drawn
  thinner as well as lighter, which is what supporting apparatus should look
  like; `.dim` is unchanged at a third of full strength.

- **`.mono` never applied to a diagram label.** The class resolved, emitted
  its marker on the `<text>` element, and changed nothing: the rule that
  styles it is one class less specific than the rule that sets the label
  family, so the label rule won. Measured before the fix, eight `i`s and
  eight `W`s in a `.mono` label came out 22.8px and 109.1px wide, which is
  the sans face. The three family classes are now all written the same way.

- **A `container` outline was drawn in the faintest line colour on the page**
  (`--rule`, which elsewhere separates two cells of a table). Dashed at that
  weight it was close to invisible on a shaded background, which is where a
  trust boundary or a network segment is usually drawn. It now strokes at a
  mix of the text and background colours, so it still follows the theme.

- **A review of the whole branch, and thirty findings closed.** The ones a
  user could meet, grouped:

  `--optimize-images` rewrote only markdown-style `](path)` references, so
  an explicit path in a `::: draw` image statement kept pointing at the
  original the command had just converted and deleted – the next build
  failed on a file the tool itself removed. Both spellings are rewritten
  now, fence-aware, and a conversion whose reference cannot be found is
  said out loud instead of reported as done. The reference collectors are
  fence-aware too, and they read a `grid … image` asset – a fenced syntax
  example can no longer get a real file converted, and an oversized grid
  asset no longer slips past the gate.

  Three promises of the live-edit sync are kept now instead of documented:
  an edit committed while the projection is frozen is held back and
  delivered on thaw ("unfreeze, and the room gets the finished picture");
  a received edit is persisted the way a local one is, so reopening the
  editor no longer loads pre-edit source whose next gesture silently
  reverted the peer's work everywhere; and under `editor: speaker` the
  cockpit sends the compiled figure along with the source, so a projection
  that ships no compiler applies the edit instead of dropping it in
  silence. The zoomed focus card – the thing the room is actually looking
  at – now follows a structural edit too; it used to keep the pre-edit
  drawing until refocused. The DOM half of all of this is one shared
  function (`dgSwapFigure`), so the editor's path and the no-editor path
  cannot drift.

  The linter agreed with the compiler in neither direction. Stricter: a
  quoted label containing braces (`"H = {0,1}^n"`) was read as an attribute
  tail and refused – set notation in exactly the lectures this vocabulary
  was built for. Laxer: the kind-gated class refusals, the `point` checks
  and the reserved-id rule were not mirrored, and a `@tag` on a `default`
  or `step` line counted as carried – so a lecture that is linted by CI but
  never built could merge green and fail every later build. The refusal
  functions are imported from `diagram-core.mjs` now, the same bend the
  naming scheme already made: they are the rule, and a second spelling of
  it here is how the gate came to disagree.

  Parser holes of the kind this grammar refuses: `at 3,` placed an
  element at 0 instead of erroring (`Number('')` is 0, and `0x10` was 16);
  `between a,b point right` consumed the newer options as member names and
  refused valid syntax order-sensitively – the stop list is derived from
  `DG_KIND_OPTS` now, so it cannot drift again; an element named
  `constructor` or `toString` broke the step runtime's frame tables at
  show time with nothing at build time to say why (refused at parse, in
  both compiler and linter); and a diagram `image` that resolved to a video
  file built without complaint and rendered an empty box – a clip is
  refused with the construct that works, `![](clip-id)` in the chunk body.

  In the editor: the span table took an element named `w`, `h`, `x` or
  `gap` – all natural diagram names – for the option keyword and spliced
  panel edits over the wrong token, up to and including a label; dragging a
  container or brace planned an `at` their statements refuse and reverted
  the whole multi-selection with it; a drag at a beat moved only the
  element under the pointer, not the selection; a resize handle on a `grid`
  spliced `w`/`h` into a statement that takes `cell`; waypoint handles on a
  `.smooth` edge sat on Bézier control points instead of the author's
  waypoints; the arrowheads row edited a class the parser had derived from
  `--`, so "both" produced one reversed head and every tail rebuild wrote
  `.no-head` into the line – the row rewrites the arrow token itself now;
  a non-numeric gap or frac was written as 0 instead of refused; a
  cancelled pointer (alt-tab, a system gesture) left the drag listeners
  armed so the next click committed an abandoned preview; and two of the
  asset picker's three insert paths appended a line the in-page compiler
  then refused, while the status said "written" – all three register the
  asset first, and "written" is only said when it stuck. A failed watch
  rebuild now reaches the page and the editor's status line; it used to be
  visible only in the terminal while the next write-back was refused with
  advice that could not help.

  And the payloads: print carried every figure's step frames and editor
  source as JSON no consumer ever parses – 346 KB of the network-security
  print file – and ships none of it now. A stepped diagram inside an
  `::: expand` was stuck on its opening beat in the live views (its steps
  consume no beats, and nothing ever advanced it); where no beat can
  reach, the finished picture is shown, which is what print always did.
  `DIAGRAM_CSS` is covered by `assertStylesheetsWellFormed` like every
  other inlined sheet, the runtime's outline table is interpolated from
  `DG_SHAPE_CLASSES` instead of hand-copied, and the browser suite starts
  one Chromium for the whole run instead of one per spec.

  In `lectures/network-security`: #ns-b57's "anomalous payload
  distribution" carried the values of #ns-b56's *training* distribution,
  so the histogram was congruent with the one it is supposed to deviate
  from; it and #ns-b55 now share one set of values for the one packet they
  both show, and the bins sum exactly to the slide's printed counts
  43 / 36 / 21. Two miscounts in the German commentary (ten packets, not
  twelve; one intermediate in the drawn `github.com` chain) and the
  diagrams lecture's statement count (fourteen, not eleven) match their
  figures again.

- Sentence extraction no longer ends the topic sentence at an abbreviation
  dot. „(Kleinberg u. a. 2017)“ used to cut the collapsed head short after
  „u.“; a single letter or digit before the dot, a small German/English
  abbreviation list (bzw., vgl., Dr., al., …), and a lowercase continuation
  after the dot now all keep the sentence open. `!` and `?` are unaffected.
  Trade-off: a sentence genuinely ending in a single character ("… um
  Faktor 3.") now keeps its continuation in the head – a too-long topic
  sentence rather than a truncated one.

- **The `above` cover ran its title off the bottom of the slide.** A
  percentage grid row resolves against the container's height, and `.chunk`
  carries only a `min-height` – so `grid-template-rows: 58% …` fell back to
  auto, the art row took the drawing's intrinsic height, the text row took the
  type's, and together they came to more than a slide. Rendered with a figure
  and four meta lines, the subtitle was cut through the middle by the frame's
  bottom edge. The height is definite now. A second defect was hiding behind
  it: `max-height: 100%` on the svg resolved to `none`, because a percentage
  max-height needs a *specified* height on the containing block and the
  `<figure>` between the two had `height: auto` – so the drawing came out
  622px tall in a 409px row. Both were found by measuring the rendered page,
  not by reading the stylesheet.

- **A closing slide on the `panel` cover printed grey type on a brown plate.**
  `.chunk-title[data-closing] .closing-body` and
  `.chunk-title[data-cover=panel] .closing-body` weigh the same, so source
  order decided it; `AUDIENCE_CSS` happened to order them the way that worked
  and `PRINT_CSS` the way that did not. Both name both attributes now and win
  by specificity rather than by luck.

## [1.0.0]

First public release. psi-slides has carried a full semester of university
teaching; everything below is in use rather than aspirational.

### The medium

- One Markdown `source.md` per lecture builds **four self-contained HTML views**:
  `audience.html` (the projection), `speaker.html` (the presenter cockpit),
  `print.html` (a reading document with cover and table of contents), and
  `print-notes.html` (the same document with `> note:` blocks folded in).
- Everything is inlined: CSS, JavaScript, images, Shiki-highlighted code,
  KaTeX-rendered maths, and the typefaces. Three families ship with the tool
  and are embedded in every output (Literata, Inter Tight, JetBrains Mono, all
  SIL OFL 1.1); an author's own fonts win per role, and `fonts: none` turns
  the bundle off. Nothing is fetched at run time; the files open from
  `file://`.
- **Collapse**: the same prose is rendered at two densities. The projection
  shows the topic sentence plus promoted `**bold**` fragments; the document
  shows all of it. `::: slide` and `::: script` are the escape hatch when no
  first-sentence rule can carve the argument up sensibly.

### Authoring

- Chunk grammar `## tag: Heading | Sub-heading {.width #id}` with eight tags
  and four widths.
- Body directives: reveal segments (`---`), `::: expand`, `::: margin`,
  `::: marginalia`, `::: cols`, `::: side` / `::: flip`, `::: slide`,
  `::: script`, `::: embed`.
- `![](fig-id)` resolves against `assets/`; SVG is spliced inline so it
  re-colours with the theme.
- Maths as `$inline$` and `$$display$$`, rendered at build time. Only the
  font families a lecture's formulas actually use are embedded.
- Video: a clip is a figure that moves. Inlined under a per-file cap, staged
  into `videos/` above it, or played from a URL.
- Hosted players via `::: embed <url>` for YouTube and Vimeo, loaded only
  while their chunk is on screen.
- Frontmatter can pin how a lecture opens: `font`, `theme`, `collapse`,
  `auto-fit`, `slide-numbers`, `lang`, and a `fonts:` block.

### Presenting

- Audience and speaker windows sync over `window.postMessage`, which works
  across `file://` origins where `BroadcastChannel` does not.
- Cockpit: column scrubber, stage mirror, editable notes, preview strip,
  timer, laser pointer, and a preview of the segment you are about to reveal.
- `V` freezes the projection so the room holds its slide while you read
  ahead; thawing catches it up. `B` blanks the projection only.
- Overview board, full-text search from anywhere, table of contents,
  per-collapse-mode zoom and auto-fit.
- Live annotations typed during a talk, exportable back into `source.md`.

### Tooling

- `lint.js`, zero-dependency, enforcing the parsing contract and per-tag word
  budgets.
- `--watch` for live reload, `--serve` for a loopback HTTP server,
  `--optimize-images`, `--integrate-annotations`, `--new`.
- A skill at `.claude/skills/psi-slides-authoring/` for writing lectures with
  an LLM assistant.
- A project site built from the same repository
  ([uba-psi.github.io/psi-slides](https://uba-psi.github.io/psi-slides/)),
  publishing three lectures in all four views so the tool can be tried before
  anything is installed.

### Known limits

Read [When *not* to use this](README.md#when-not-to-use-this) and
[the comparison](docs/comparison.md) before committing a semester to it.
There is no test suite, one author, and the format is still moving.

[Unreleased]: https://github.com/UBA-PSI/psi-slides/compare/v2.4.0...HEAD
[2.4.0]: https://github.com/UBA-PSI/psi-slides/compare/v2.3.0...v2.4.0
[2.3.0]: https://github.com/UBA-PSI/psi-slides/compare/v2.2.0...v2.3.0
[2.2.0]: https://github.com/UBA-PSI/psi-slides/compare/v2.1.0...v2.2.0
[2.1.0]: https://github.com/UBA-PSI/psi-slides/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/UBA-PSI/psi-slides/releases/tag/v2.0.0
[1.0.0]: https://github.com/UBA-PSI/psi-slides/releases/tag/v1.0.0
