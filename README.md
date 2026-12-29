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
- Cut lettering: Barriecito, letters that look cut from paper, only for `poster` and `headline`: the one title at the top of a page (a Slogan or a PageTitle) and the name on a cover, 56px or larger on a wide screen and 36px or larger on a narrow one (560px or less), so that a short title keeps to one line there, smaller only when its widest word would not fit its column, always with the plain text available (the Slogan component sets an `aria-label`).
- Liner notes: Libre Caslon Text for reading (`lead`, `body` at 18px, `small` for footers only) and its italic for short labels (`aside`, a few words at most, never a full sentence). A sentence that explains, such as a field's hint, an empty list or what a fold holds, is set in the reading face at the page's ink: grey italic reads as a placeholder or as disabled text.
- Ledger: Courier Prime for values only (`ledger`: licenses, checksums, revisions, paths), never for paragraphs.
- All four are OFL-licensed and ship as files under `packages/tokens/fonts/`; no font service is needed.

## Hierarchy: where the eye lands

- A page has three levels of heading and they never look alike: the page's title (`h1`, a Slogan or a PageTitle in cut lettering, 56px and up, 36px and up on a narrow screen), section headings (`h2`, `heading`, 32px) and parts of a section (`h3`, `title`, 24px). Body text is 18px.
- A kicker is optional. Put one above a heading only when it adds a fact the heading does not give: who speaks, which rule, how many. A kicker that rewords its heading is left out, and most section headings have none.
- Every page gives the eye something to land on before the paragraphs: its title, then at least one of a Stats row, a set of Sheets, a Notice or a list in `order`. A page of paragraphs under headings alone is a wall. An article, such as a piece of news, is read from start to end like a letter and is not a wall.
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
- Hover: buttons and source cards lift by 2px and cast `shadow-misprint`. A quiet button only lifts: it has no sheet, and a shadow on bare letters would hurt reading. A row of words, such as a choice of a menu, underlines its words. Pressed: everything that can be pressed shows it took the press, for a hand that is not sure. A sheet goes back flat and 1px down, and an icon or a row takes a ground of `ink` at 14%. Disabled: `ink-muted` on a pale sheet that stays in its place, never struck through, which reads as removed.
- Busy: a control whose work is under way keeps its ink, its place and the focus, takes no second press, and runs a strip of `ink` along its foot once the work lasts longer than 150ms. Only the control that was pressed is busy; the others that would answer the same thing are disabled meanwhile.
- Names and sentences written by people wrap inside their place, however long. Only a name in a list that leads to it may end in an ellipsis.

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

## Components

Each component below follows the general sections above. Its subsection holds only its own rules.

The components' types hold the rules about their texts, lists and sizes. A text written in the code, or in a copy object declared `as const`, that breaks one fails type checking with the rule's words, such as "Slogan: six words or fewer"; a text known only at run time is not checked. The `checks` package measures the rules that only a drawn page shows. A rule neither can hold, such as whether a slogan states a rule the project holds, is kept by reading this text.

A component never writes a word in its own code, neither one that is seen nor one that only a screen reader says. Each comes from a prop or from `ComponentWordsContext`, through which an application gives all of them in the language of its page. The words in English stand in one place, `words.ts`, for those an application leaves out. The tests of the components refuse a word written anywhere else.

### Button

- A cut sheet of paper. Its label is one action in one to four words, verb first, such as "Propose a source".
- `primary` is red and appears at most once per view, for what the page is for. `ink` is for a strong secondary action. `quiet` is for everything else.
- A button that shows only an icon needs an accessible name.
- While what it was pressed for is under way, it is `busy`, not `disabled`, which would say that the press was refused and lose the focus.

### ButtonLink

- It looks like a Button and follows the same rules for its label and its variant.
- Use it when the action opens a page. Use a Button when the action happens on this page.

### Badge

- A scrap of paper pasted barely crooked. It says a source's status in one word with its glyph.
- A license name is set in the typewriter face, underlined, such as "AGPL-3.0-or-later".
- Do not invent other statuses. A source is admitted, refused or still pending a signed decision.

### Slogan

- The rhythm, the one slogan per page and the silence around it are set in Rhythm and layout. Cut bars of `ink` and `ochre` swing around it.
- Six words or fewer.
- A kicker says who speaks or which rule.
- A slogan states a rule the project actually holds, never a marketing claim.
- A page has either a Slogan or a PageTitle, never both.

### PageTitle

- The page's name in cut lettering, with a red bar cut under it. It is the `h1` of every page that has no Slogan.
- The name is one to four words.
- One per page.

### SectionHeading

- Its sizes and its kicker follow Hierarchy.

### Notice

- A cut sheet with a strip of ochre tape for its label, its text in the plain reading face.
- It holds what readers must know before trusting anything else: the honest status, a draft warning, an open legal question.
- Its text is one or two plain sentences.
- Say what is missing, not what is coming.

### Stats

- Two to four figures in large gothic, each over a short label in plain words. Each figure sits under a cut bar of `ink`, `red` or `ochre`, so the row reads as a set.
- It holds the facts a reader should see before the text: amounts received, counts, dates.
- A figure that is not known yet is written as what it is, such as "0 €" or "none", never left out.

### Contents

- Links behind a strip of ochre, under a lowercase title such as "on this page".
- It lists the parts of a page and at most one level of sub-parts.
- A short page does not need one.

### SourceCard

- One sheet of the provenance ledger under a hand-cut ink strip: the source's name in the gothic `title`, its status Badge, and its facts with italic labels and typewritten values.
- Write the license as its SPDX identifier or in its own words.
- Shorten checksums with an ellipsis.
- State the reason of a refusal in `decidedBy`.
- Stack cards in one column.

### Sheet

- A cut page of `paper-raised` with a hand-cut strip across its top. Its title is one or two words in the gothic `title`.
- It holds one option among a few parallel ones, such as the ways to give or the steps of a process.
- Give parallel sheets different tones so that they read as a set.
- A record of a source is a SourceCard, not a Sheet.

### Poster

- Raised paper with a light grain, cut edges and a strip of ochre tape at each top corner. The tape is left out on narrow screens.
- One Poster per view, for what the view is about, such as a conversation.
- A choice among a few parallel options is a set of Sheets, not a Poster.

### Dialog

- A sheet of `paper-raised` under the ink strip of a Sheet, with the page behind it laid under a screen of paper. Its title is in the gothic `title`.
- Centred, the sheet is at most 720px wide.
- The side placement is for navigation, such as a ConversationList.
- Its close button keeps its words on one line, and a long title wraps beside it.
- Closed or removed while open, it gives the focus back to what opened it.

### Mark

- Its size and clear space follow Logos.
- Give it a label when it stands alone. Leave the label out when the name is written beside it.

### TextInput, TextArea, Select, Checkbox and Switch

- A label in the gothic `cue` over a box ruled in `line-strong`, with the value in the plain reading face. A Checkbox and a Switch set the label beside the box.
- An error is set in `red-ink` after its ✕.
- A hint is one sentence under the box. The hint of a Switch says what turning it on does, and may take several sentences.
- A Switch is a square track whose knob slides right onto ochre when it is on.
- A Switch is for a setting that takes effect at once, without a form to submit.
- Write labels as nouns, such as "API key".
- Write a placeholder as an example value.
- Write an error as a plain sentence that says what to change, on the field it is about.

### Picker

- A button with the current choice typed on it, which opens a panel pasted under or over it.
- A slug is typed under its option's label in the ledger face.
- With groups, the panel sets the groups in a column, each with its mark and the count of its options, beside the options of the group shown. On a narrow screen the column becomes a row above the list. The panel keeps its size while the groups change.
- The chosen option and the group shown carry the ochre strip of the ConversationList.
- For a handful of options that need no filter, use a Select.

### AccountField, CurrentPasswordField, NewPasswordField and SecretField

- Give each form one purpose. A sign-in has an account and a current password. A sign-up has an account and a new password. A reset request has an account alone.
- A form that changes a password also shows the account, read-only, so that the password manager knows which login to update.

### IconButton and IconLink

- Its label is six words or fewer.
- Disabled, it is set in `ink-muted` and does not lift.

### Tip

- A scrap of ink.
- A tooltip says six words or fewer. Anything longer belongs on the page.

### Popover

- A small sheet of `paper-raised` pasted beside the button that names it.
- It holds a short menu or a few lines. A task that needs a form is a Dialog.
- It stays inside the window: it opens toward the side with room, and one taller than that room scrolls.
- It opens in the browser's top layer, so nothing around its button moves, cuts or covers it. Anything else that floats is measured from the window only while no box around it has a transform, a filter or a containment.

### Menu

- Its rows and the place of a choice that destroys follow Shown or hidden. The destructive choice stands apart so that a hand aiming at another row cannot reach it.
- A menu that picks one among several marks the one in use with `aria-current`, and opens on it.

### Message and MessageList

- The person's words are set on a raised scrap pasted to the right. The model's reply is printed on the page behind a rule of ink. Each is under its lowercase italic label.
- Where a figure or the place already says who wrote, `labelHidden` keeps the label for screen readers alone.
- A message being written ends with a red cursor. An interrupted or failed message says so with its glyph and word.

### Composer

- One ruled box holds the text and, under it, a row with the controls for the next message, the hint that Enter sends and Shift+Enter adds a line, and the buttons.
- The text grows with what is written, up to a third of the window.
- The hint takes the room the controls leave, on two lines when it must. On a narrow screen it goes under that row.
- A Picker among the controls drops its border until it has the pointer.
- The red Send button is the view's one primary action.

### ConversationList and ConversationItem

- The conversations stand newest first. The open one is marked by an ochre strip.
- A title is cut with an ellipsis on one line.
- Give an untitled conversation a word such as "Untitled", never an empty item.

### BranchSwitcher

- Two small arrows around the typewritten count, such as "2 / 3".
- Place it in a Message's actions.

### ToolCall

- A folded slip: the tool's name typewritten, its state in a word and its glyph, and a short italic note while it runs.

### Turn, Work and Step

- A Turn sets the figure of who speaks in a column of its own, beside what it did and said. The figure replaces the written name and the rule of ink.
- A Work is one line: how long it took in bold, what it did in muted serif, and what went wrong in `red-ink`, which shows whether the line is open or not. It opens onto its steps, hung on a rule in the order they happened.
- Each Step opens on its own, down to what was sent and received, typed in an Exchange, or to what was thought, in a Thought. What was said on the way is a StepText, at its place among the steps.
- What waits for the reader never goes inside a Work: it stands after it.
- While the work goes on, its title says what happens now, read aloud at each change, with the button that stops it beside the line.
- The line of an open Work stays at the top of what scrolls while its steps pass under it, so the way to close or stop a long work is always in sight.

### Question

- A sheet whose label is a strip of ochre tape, with the question set in the serif `lead`.
- Ask one thing per sheet.
- Put the button that answers yes or goes on first.

### Status

- One word with its glyph on a crooked scrap: running `○` on `ochre`, turning; waiting `○` on `ochre`; offline `✕` in `red-ink` on `red-soft`; done `■` on `ink`.
- The status of a source is a Badge, not a Status.

### Skeleton

- Grey cut rules where text is about to appear, so the page keeps its shape while it loads.
- Use it only for content that arrives on its own. A wait the person started is said in words on the control they used.

## Packages

The repository is a Bun workspace. `bun install` at the root installs it, `bun run build` builds every package into its `dist/`, and `bun run test` type-checks and tests the components and the checks, and checks the brand images.

- `packages/tokens` (`@workers-intelligence-commons/tokens`): the tokens and the fonts.
  - `tokens.json` holds every token: colours in both themes, spacing, radius, tilt, shadow, motion, fonts and text styles, each with its usage.
  - `tokens.css` is built from `tokens.json`. It sets every token as a CSS variable, loads the fonts, switches to the dark theme with the system setting or `data-theme="dark"` on the root element, and gives one class per text style.
  - `fonts/` holds the four families, each with its OFL-1.1 license.
- `packages/components` (`@workers-intelligence-commons/components`): React 19 components. The rules of each are in Components above, and its usage is documented on its props.
  - For pages: `Button`, `ButtonLink`, `Badge`, `Slogan`, `PageTitle`, `SectionHeading`, `Notice`, `Stats`, `Contents`, `SourceCard`, `Sheet`, `Poster`, `Dialog` and `Mark`.
  - For forms: `TextInput`, `TextArea`, `Select`, `Picker`, `Checkbox` and `Switch`, and for credentials `AccountField`, `CurrentPasswordField`, `NewPasswordField` and `SecretField`.
  - For the screens of an app: `IconButton`, `IconLink`, `Tip`, `Popover` and `Menu`.
  - For conversations with a model: `MessageList`, `Message`, `Composer`, `ConversationList`, `ConversationItem`, `BranchSwitcher`, `ToolCall`, `Turn`, `Work`, `Step`, `StepText`, `Thought`, `Exchange`, `Question`, `Status` and `Skeleton`.
  - The package exports the components as ES modules with their types, and `styles.css` for their styles.
  - `global.js` is the same components for a page without a bundler: it reads React from `window.React` and sets `window.WIC`.
  - The `Mark` drawings are generated from `packages/brand/marks` at build time.
- `packages/checks` (`@workers-intelligence-commons/checks`): the measures of the rules that only a drawn page shows, such as sideways scrolling, click targets, cut lettering, heading levels, italic sentences, contrast and the red button used once. A project opens each of its pages or screens in Chromium at the widths and themes the package names, runs the measures there, and fails on any problem they return.
  - `installMeasures` runs inside a page and gives it `wicMeasures`, whose functions return each problem as a sentence. It uses nothing from outside itself, so a tool that drives a browser can send its source into the page.
  - A project opens each of its pages or screens at every width of `WIDTHS` and in both `THEMES`, and fails when a measure finds a problem. Its own rules can be measured beside these.
- `packages/brand` (`@workers-intelligence-commons/brand`): the monograms and the brand images.
  - `marks/` holds the WPT, WIC and Wica monograms: normal, reverse for dark grounds, and single red. They are the only source of every drawing of a mark.
  - `exports/` holds the brand images, one folder per use and one file per brand, theme and size. They are kept in the repository so that anyone can upload them.
  - `bun run build` in the package makes `exports/` again with Chromium (found on the PATH, or named by `WIC_CHROMIUM`). Run it after a mark, a token, a font, a phrase or a layout changes; the package's test fails until `exports/` matches its sources.
- `examples/support`: the support page of WPT, built from both packages. `bun run dev` in its folder serves it; `bun run build` writes it to `dist/`.
- `NOTICE`: the license of each part.

A page loads `tokens.css` before the components' `styles.css`.
