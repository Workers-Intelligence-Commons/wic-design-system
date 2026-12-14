Workers' Intelligence Commons holds intelligence as a means of production, in common: to everyone, or rather to no one. It works on artificial intelligence in general, whatever its form; its first projects are WPT (Workers' Pre-trained Transformer), a language model, and Wica, the applications. The look is cut paper from the years of jazz and of May 1968: Saul Bass's sleeves and title sequences (Anatomy of a Murder, scored by Duke Ellington, 1959), the screenprinted posters of the Atelier Populaire. Three inks on poster paper, letters cut with scissors, fragments that swing around a silence, liner notes in a book face, and the typed tract.

## Content fundamentals

- Say what is true, including what is missing. The project's own words: "Honest status: no checkpoint is published yet."
- State rules as rules, short and flat: "When in doubt, it is refused." "No distillation." No hedging, no hype, no superlatives, no exclamation marks.
- Speak of workers, the commons, the means of production. Speak of people who use what the association builds, never of "customers" or "consumers".
- First person singular while the project is one person ("What I'm asking for"); switch to "we" only when there is a we.
- Name the thing: the license is `AGPL-3.0-or-later`, written in full; a source is a source, not "data assets".
- Public copy is in English, like the repository. Sentence case everywhere. Kickers and labels are short lowercase italics (`aside`), like a credit on a record sleeve: never tiny spaced capitals.
- No emoji, anywhere.

## Colour: three inks on paper

- Three inks only, on `paper`: `ink` (black), `red`, `ochre` (the mustard of a jazz sleeve). `red-soft` is red at a light screen, not a fourth colour.
- `red` speaks: the primary button, slogans, the big sheet of the cover. Red text under 24px is `red-ink`; text on a red fill is `on-red`.
- `ink` reads and cuts: body text, headlines, the W of the monograms, the cut bars.
- `ochre` swings: cut bars, the tape on a notice, the quiet button's underline (always below the letters, never behind them), the pending badge. Never text on paper. Text or marks on ochre are always `on-ochre`, never `ink`: in the dark theme `ink` turns paper-coloured and disappears on it.
- Status pairs a glyph and a word with the ink, never colour alone: admitted `■` on `ink`, refused `✕` in `red-ink` on `red-soft`, pending `○` on `ochre`.
- Every text token's note names the grounds it reads on; all those pairs hold 4.5:1 in both themes.

## Type

- Readability comes before swing. Whatever someone must read to understand or act (headings, buttons, badges, labels, paragraphs) is set in a plain, steady face, level on its line. The funk lives in shapes, colour and one big slogan, never in the text people read.
- Gothic: Libre Franklin, extra bold and bold, the American gothic of 1960s posters and title credits, for `heading`, `title` and `cue` (buttons, badges, tape).
- Cut lettering: Barriecito, letters that look cut from paper, only for `poster` and `headline`: the one title at the top of a page (a Slogan or a PageTitle) and the name on a cover, 56px or larger, smaller only when its widest word would not fit its column, always with the plain text available (the Slogan component sets an `aria-label`).
- Liner notes: Libre Caslon Text for reading (`lead`, `body` at 18px, `small` for footers only) and its italic for short labels (`aside`, a few words at most, never a full sentence). A sentence that explains, such as a field's hint, an empty list or what a fold holds, is set in the reading face at the page's ink: grey italic reads as a placeholder or as disabled text.
- Ledger: Courier Prime for values only (`ledger`: licenses, checksums, revisions, paths), never for paragraphs.
- All four are OFL-licensed and ship as files under `packages/tokens/fonts/`; no font service is needed.

## Hierarchy: where the eye lands

- A page has three levels of heading and they never look alike: the page's title (`h1`, a Slogan or a PageTitle in cut lettering, 56px and up), section headings (`h2`, `heading`, 32px) and parts of a section (`h3`, `title`, 24px). Body text is 18px.
- A kicker is optional. Put one above a heading only when it adds a fact the heading does not give: who speaks, which rule, how many. A kicker that rewords its heading is left out, and most section headings have none.
- Every page gives the eye something to land on before the paragraphs: its title, then at least one of a Stats row, a set of Sheets, a Notice or a list in `order`. A page of paragraphs under headings alone is a wall.
- The numbers of a numbered list take turns in red and ink, so that one item reads apart from the next. A list that leads to numbered sections stands apart from the first of them, so that its numbers are not read as theirs.
- A long page that readers scan for one part opens with a Contents.
- A screen of an app has exactly one place where the eye goes first, and it is what the person most likely came to do. It alone carries the strongest weight: the largest reading type of the screen, a strip of tape and the screen's only red-filled button, all on that one element. Everything else steps back, and the space around it stays empty.
- On wide screens (1024px and up) the page title is set at 104px, a slogan's words at 96px and 120px, section headings at 40px and body text at 20px. The page takes the width and paragraphs keep their reading measure.
- Two columns only when each side is a different thing read alongside the other: a statement and its caveat, a Contents and the text it lists, parallel Sheets. One flow of text is never split across columns, and a heading never sits beside its own text.

## Rhythm and layout: syncopation, not a grid

- A slogan is a phrase played, not set: every third word is set larger and every fourth in the other ink, all on one baseline, never rotated (the `Slogan` component does this). One slogan per page.
- Leave a silence. Every composition keeps an empty area that the fragments swing around; do not fill it, and never let a fragment touch text.
- Fragments are cut bars of `ink`, `red` and `ochre`, tilted by `tilt-2`, `tilt-3`, never more than a handful per view, hidden on narrow screens when they would crowd the text.
- Nothing is rounded: buttons, badges, notices and cards are clipped with slightly irregular edges. Text is never rotated beyond `tilt-1`, and only on a badge of one or two words. Only inputs take `radius-1`.
- No soft shadows. `shadow-misprint` is a sheet lifted off the wall, on hover only.
- Space generously: `space-12` around slogans and between sections; `space-4` inside cards.
- Scrolling is vertical only. Each range of widths has one layout, and long code, paths and tables wrap or reflow into rows instead of scrolling sideways.

## Focus and states

- Keyboard focus: a solid 3px `ink` outline, 3px off the element, over 3:1 on every surface in both themes.
- Every click target is at least 44 by 44px, icon buttons and rows of a menu included.
- Hover: buttons and source cards lift by 2px and cast `shadow-misprint`. A quiet button only lifts: it has no sheet, and a shadow on bare letters would hurt reading. Disabled: `ink-muted`, struck through.

## Shown or hidden, passing or blocking

- What is useful only sometimes is an icon alone: statistics, reasoning, identifiers, advanced settings. Its details open on hover, focus or click, and whatever a hover shows is also reachable by tap and by keyboard. What is useful on most visits is shown.
- A tooltip shows on hover with a mouse and on keyboard focus. Escape or a click hides the one focus shows, and it never leaves the screen: near an edge it opens toward the room there is.
- What something offers besides its one action waits in one menu of words behind three dots, never in a row of bare icons. A choice that destroys stands last in it, after a rule, in red-ink.
- A section with nothing in it opens its one action instead of folding it away. A fold holds what only some people need, never the next step.
- Passing messages are toasts: a confirmation, an error that fixes itself, a notice. A blocking message, one the reader must act on to go on, stays on screen where they act.

## Motion: pasted, then lifted

- Things are pasted onto the page. A scrap arrives tilted by `tilt-1` at most, overshoots a hair along `ease-paste` and settles flat; text is never read mid-motion beyond that tilt.
- A sheet leaves quicker than it came (`motion-lift`, `ease-lift`), lifted off the wall. A sheet entering from an edge slides along `ease-slide`, without overshoot.
- Durations come from the `motion-` tokens: `motion-quick` for the hand on a button, `motion-paste` for a message, a row or a popover, `motion-sheet` for a dialog, the side drawer or a poster.
- Only what appears while the reader watches moves: a message or a row already there when a view opens is shown still.
- Motion is skipped under `prefers-reduced-motion`.

## Logos

The monograms share one construction, cut from paper: the W of the workers, in ink, runs its last stroke into the next letter, and the rest of the name is pasted in red. Each stroke is a separate scrap, with small notches where the pieces meet.

- `wpt-mark.svg`: WPT. The W rises into the stem of the P; the P's top runs on as the bar of the T.
- `wic-mark.svg`: Workers' Intelligence Commons. The W rises into the I, then the C.
- `wica-mark.svg`: Wica, the commons' app. The W's last stroke is also the first leg of the A, so the two letters share one piece.
- `-reverse` files are for dark grounds (paper W, light red); `-red` files are single-ink, for one-colour printing.
- Keep clear space of half the mark's height; minimum 24px tall; never redraw or straighten the pieces.
- On screen, the `Mark` component draws every monogram from these files in the inks of the current theme.

## Brand images

Every image of a brand outside a page is made from its monogram, the tokens and the fonts, in both themes: dark images count as much as light ones. Each brand has one phrase, set in cut lettering with the Slogan's rhythm, under a credit in small italics. The phrase and the credit are the same on every image of the brand.

- Avatar: the mark alone on paper, inside the circle a network cuts it into. There the circle's edge is the margin, so the clear space shrinks to a quarter of the mark's height.
- Banner (three by one, for X, Mastodon and Bluesky) and LinkedIn cover (six by one): the credit and the phrase on the right. The lower left stays empty, because the network lays the avatar over it, and the top and bottom edges stay empty, because phones crop them.
- Link preview and GitHub preview: the mark and the credit at the top left, the phrase under them.
- App icons: the mark on paper for a home screen, with the inner 80% circle kept for maskable icons; the browser tab icon is the mark alone, and its SVG follows the system's theme.

## Iconography

- Icons come from the organisation's [wic-icons](https://github.com/Workers-Intelligence-Commons/wic-icons) repository, recut as cut paper in one ink, like the marks: solid paper silhouettes (a hand, a factory roof, a disc), no outlines.
- Status uses the glyphs `■ ✕ ○`.
- The references are workers, their work and their music, not a party: prefer the hand, the factory and the cut bar over the hammer and sickle.

## Packages

The repository is a Bun workspace. `bun install` at the root installs it, `bun run build` builds every package into its `dist/`, and `bun run test` checks the components and the brand images.

- `packages/tokens` (`@workers-intelligence-commons/tokens`): the tokens and the fonts.
  - `tokens.json` holds every token: colours in both themes, spacing, radius, tilt, shadow, motion, fonts and text styles, each with its usage.
  - `tokens.css` is built from `tokens.json`. It sets every token as a CSS variable, loads the fonts, switches to the dark theme with the system setting or `data-theme="dark"` on the root element, and gives one class per text style.
  - `fonts/` holds the four families, each with its OFL-1.1 license.
- `packages/components` (`@workers-intelligence-commons/components`): React 19 components, each described in a guideline file beside the package manifest.
  - For pages: `Button`, `ButtonLink`, `Badge`, `Slogan`, `PageTitle`, `SectionHeading`, `Notice`, `Stats`, `Contents`, `SourceCard`, `Sheet`, `Poster`, `Dialog` and `Mark`.
  - For forms: `TextInput`, `TextArea`, `Select`, `Picker`, `Checkbox` and `Switch`, and for credentials `AccountField`, `CurrentPasswordField`, `NewPasswordField` and `SecretField`.
  - For the screens of an app: `IconButton`, `IconLink`, `Tip`, `Popover` and `Menu`.
  - For conversations with a model: `MessageList`, `Message`, `Composer`, `ConversationList`, `ConversationItem`, `BranchSwitcher`, `ToolCall`, `Question`, `Status` and `Skeleton`.
  - The package exports the components as ES modules with their types, and `styles.css` for their styles.
  - `global.js` is the same components for a page without a bundler: it reads React from `window.React` and sets `window.WIC`.
  - The `Mark` drawings are generated from `packages/brand/marks` at build time.
- `packages/brand` (`@workers-intelligence-commons/brand`): the monograms and the brand images.
  - `marks/` holds the WPT, WIC and Wica monograms: normal, reverse for dark grounds, and single red. They are the only source of every drawing of a mark.
  - `exports/` holds the brand images, one folder per use and one file per brand, theme and size. They are kept in the repository so that anyone can upload them.
  - `bun run build` in the package makes `exports/` again with Chromium (found on the PATH, or named by `WIC_CHROMIUM`). Run it after a mark, a token, a font, a phrase or a layout changes; the package's test fails until `exports/` matches its sources.
- `examples/support`: the support page of WPT, built from both packages. `bun run dev` in its folder serves it; `bun run build` writes it to `dist/`.
- `NOTICE`: the license of each part.

A page loads `tokens.css` before the components' `styles.css`.
