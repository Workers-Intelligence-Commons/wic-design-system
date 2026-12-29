import { expect, test } from "bun:test";
import { Glob } from "bun";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as components from "./index.ts";
import { type ComponentWords, ENGLISH } from "./words.ts";

const { AccountField, Badge, BranchSwitcher, Button, ButtonLink, Checkbox, ComponentWordsContext, Composer, Contents, ConversationItem, ConversationList, CurrentPasswordField, Dialog, Exchange, IconButton, IconLink, Mark, Menu, MenuRow, MenuRows, MenuRule, Message, MessageList, NewPasswordField, Notice, PageTitle, Picker, Popover, Poster, Question, SecretField, SectionHeading, Select, Sheet, Skeleton, Slogan, SourceCard, Stats, Status, Step, StepText, Switch, TextArea, TextInput, Thought, Tip, ToolCall, Turn, Work } = components;

/** Stands for every text that is given, so that any letter left is one a component wrote itself. */
const GIVEN: string = "§";
const nothing = () => {};
const field = { label: GIVEN, hint: GIVEN, error: GIVEN };
const step = { icon: null, title: GIVEN, open: true, onToggle: nothing };
const options = Array.from({ length: 12 }, (_, i) => ({ value: `${i}`, label: GIVEN, ...(i > 5 ? { group: GIVEN, slug: `${i}` } : {}) }));

/** Each component in the states where it shows words. */
const SHOWN: Record<string, ReactNode[]> = {
  AccountField: [<AccountField {...field} />],
  Badge: (["admitted", "refused", "pending"] as const).map((status) => <Badge status={status} />),
  BranchSwitcher: [<BranchSwitcher index={0} count={2} onPick={nothing} />],
  Button: [<Button label={GIVEN} busy />],
  ButtonLink: [<ButtonLink label={GIVEN} href="/" />],
  Checkbox: [<Checkbox {...field} />],
  Composer: [<Composer onSend={nothing} onStop={nothing} onCancel={nothing} />],
  Contents: [<Contents title={GIVEN} items={[{ href: "#a", label: GIVEN }]} />],
  ConversationItem: [<ConversationItem title={GIVEN} running current />],
  ConversationList: [<ConversationList>{GIVEN}</ConversationList>],
  CurrentPasswordField: [<CurrentPasswordField {...field} />],
  Dialog: [<Dialog open onClose={nothing} title={GIVEN}>{GIVEN}</Dialog>],
  Exchange: [<Exchange sides={[{ name: GIVEN, content: GIVEN }]} />],
  IconButton: [<IconButton icon={null} label={GIVEN} count={2} />],
  IconLink: [<IconLink icon={null} label={GIVEN} href="/" />],
  Mark: [<Mark name="wica" />, <Mark name="wic" label={GIVEN} />],
  Menu: [<Menu icon={null} label={GIVEN} items={[{ label: GIVEN, danger: true, onSelect: nothing }]} />],
  MenuRow: [<MenuRow danger>{GIVEN}</MenuRow>],
  MenuRows: [<MenuRows>{GIVEN}</MenuRows>],
  MenuRule: [<MenuRule />],
  Message: (["user", "assistant"] as const).flatMap((from) => (["interrupted", "failed"] as const).map((end) => <Message from={from} end={end} streaming>{GIVEN}</Message>)),
  MessageList: [<MessageList>{GIVEN}</MessageList>],
  NewPasswordField: [<NewPasswordField {...field} minLength={8} />],
  Notice: [<Notice>{GIVEN}</Notice>],
  PageTitle: [<PageTitle text={GIVEN} kicker={GIVEN} />],
  Picker: [<Picker label={GIVEN} options={options} value={null} onChange={nothing} />, <Picker label={GIVEN} options={[]} filterable value={null} onChange={nothing} />],
  Popover: [<Popover label={GIVEN} trigger={() => GIVEN}>{() => GIVEN}</Popover>],
  Poster: [<Poster>{GIVEN}</Poster>],
  Question: [<Question question={GIVEN} />],
  SecretField: [<SecretField {...field} />],
  SectionHeading: [<SectionHeading kicker={GIVEN}>{GIVEN}</SectionHeading>],
  Select: [<Select {...field} options={[{ value: "a", label: GIVEN }]} />],
  Sheet: [<Sheet title={GIVEN}>{GIVEN}</Sheet>],
  Skeleton: [<Skeleton />],
  Slogan: [<Slogan text={GIVEN} kicker={GIVEN} />],
  SourceCard: [<SourceCard name={GIVEN} license={GIVEN} credit={GIVEN} revision={GIVEN} checksum={GIVEN} decidedBy={GIVEN} />],
  Stats: [<Stats label={GIVEN} items={[{ value: "1", label: GIVEN }, { value: "2", label: GIVEN }]} />],
  Status: (["running", "waiting", "offline", "done"] as const).map((kind) => <Status kind={kind} />),
  Step: [<Step {...step} failed note={GIVEN}>{GIVEN}</Step>],
  StepText: [<StepText>{GIVEN}</StepText>],
  Switch: [<Switch {...field} />],
  TextArea: [<TextArea {...field} />],
  TextInput: [<TextInput {...field} />],
  Thought: [<Thought writing>{GIVEN}</Thought>],
  Tip: [<Tip>{GIVEN}</Tip>],
  ToolCall: (["running", "awaiting_approval", "done", "error"] as const).map((state) => <ToolCall name={GIVEN} state={state} progress={GIVEN}>{GIVEN}</ToolCall>),
  Turn: [<Turn figure={GIVEN}>{GIVEN}</Turn>],
  Work: [<Work speaker={GIVEN} title={GIVEN} summary={GIVEN} alert={GIVEN} running open onToggle={nothing}>{GIVEN}</Work>],
};

const given = Object.fromEntries(Object.entries(ENGLISH).map(([key, word]) => [key, typeof word === "function" ? () => GIVEN : GIVEN])) as unknown as ComponentWords;

/** What a person sees or hears of a page: its text, and the attributes that hold words. */
function said(html: string): string[] {
  const attributes = [...html.matchAll(/\s(?:aria-label|aria-description|aria-roledescription|aria-valuetext|title|placeholder|alt)="([^"]*)"/g)].map(([, value]) => value!);
  return [...attributes, ...html.replace(/<[^>]*>/g, "\n").split("\n")].filter((text) => /\p{L}/u.test(text.replace(/&[#\w]+;/g, "")));
}

test("every component is held to the words it is given", () => {
  const drawn = Object.keys(components).filter((name) => /^[A-Z][a-z]/.test(name) && name !== "ComponentWordsContext");
  expect(Object.keys(SHOWN).sort()).toEqual(drawn.sort());
});

test.each(Object.entries(SHOWN))("%s writes no word of its own", (_, nodes) => {
  for (const node of nodes) expect(said(renderToStaticMarkup(<ComponentWordsContext value={given}>{node}</ComponentWordsContext>))).toEqual([]);
});

// What only shows once something is pressed is not in the drawings above, so the source is read too.
test("no source of a component holds a word for a person", async () => {
  const found: string[] = [];
  for await (const file of new Glob("*.tsx").scan(import.meta.dir)) {
    if (file.includes(".test.")) continue;
    const source = (await Bun.file(`${import.meta.dir}/${file}`).text()).replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
    const words = [
      // Text between two tags.
      ...source.matchAll(/<\/?[A-Za-z][^<>{}]*>\s*([^<>{}();=]*\p{L}{2,}[^<>{}();=]*)<\//gu),
      // An attribute or a default that holds words, written out or built around a value.
      ...source.matchAll(/\b(?:aria-label|aria-description|aria-roledescription|aria-valuetext|title|placeholder|alt|\w*[lL]abel|from|hint)\s*=\s*\{?\s*(?:"[^"]*\p{L}[^"]*"|`(?:\$\{[^}]*\}|[^`$\p{L}])*\p{L}[^`]*`)/gu),
      // A word that stands in for one that was not given; `tip` holds a side, not words.
      ...source.matchAll(/(?<!\btip )\?\?\s*(?:"[^"]*\p{L}{2,}[^"]*"|`[^`]*`)/gu),
    ];
    found.push(...words.map(([text]) => `${file}: ${text.trim()}`));
  }
  expect(found).toEqual([]);
});

test("a word that is left out stays in English", () => {
  const html = renderToStaticMarkup(
    <ComponentWordsContext value={{ statusRunning: "en cours" }}>
      <Status kind="running" />
      <Status kind="done" />
    </ComponentWordsContext>,
  );
  expect(html).toContain("en cours");
  expect(html).toContain("done");
});
