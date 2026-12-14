// Each rule a type holds, broken on purpose: `tsc` fails if one of these lines stops being an
// error, and the test checks that a text known only at run time still passes.
import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { Button, ButtonLink, Contents, IconButton, Mark, Notice, PageTitle, SectionHeading, Sheet, Slogan, Stats } from "./index.ts";

const copy = { slogan: "When in doubt, refused" } as const;
const unknown: string = ["Send this message to everyone now"].join("");

export const broken = [
  // @ts-expect-error Slogan: six words or fewer
  <Slogan text="one two three four five six seven" />,
  // @ts-expect-error Slogan: no exclamation mark
  <Slogan text="Take it back!" />,
  // @ts-expect-error Slogan: the kicker is lowercase
  <Slogan text={copy.slogan} kicker="The first principle" />,
  // @ts-expect-error PageTitle: one to four words
  <PageTitle text="How the association is governed today" />,
  // @ts-expect-error Button: one to four words
  <Button label="Send this message to everyone now" />,
  // @ts-expect-error ButtonLink: one to four words
  <ButtonLink href="/" label="" />,
  // @ts-expect-error Sheet: a title of one or two words
  <Sheet title="Ways to give money">body</Sheet>,
  // @ts-expect-error Stats: two to four figures
  <Stats items={[{ value: "1", label: "one" }]} />,
  // @ts-expect-error Mark: at least 24px tall
  <Mark name="wic" height={20} />,
  // @ts-expect-error Notice: the title is lowercase
  <Notice title="Honest status">Nothing is published yet.</Notice>,
  // @ts-expect-error Contents: the title is lowercase
  <Contents title="On this page" items={[]} />,
  // @ts-expect-error SectionHeading: the kicker is lowercase
  <SectionHeading kicker="Who decides">Governance</SectionHeading>,
  // @ts-expect-error IconButton: six words or fewer
  <IconButton icon={null} label="Search every room of this organisation now" />,
];

export const kept = [
  <Slogan text={copy.slogan} kicker="the first principle" />,
  <PageTitle text="Governance" kicker="who decides" />,
  <Button label="Save" />,
  <Stats items={[{ value: "0", label: "scripts" }, { value: "1", label: "cookie" }]} />,
  <Mark name="wic" height={40} />,
  <Notice>Nothing is published yet.</Notice>,
];

test("a text known only at run time passes the types, whatever its length", () => {
  expect(renderToStaticMarkup(<Button label={unknown ?? "x"} />)).toContain("wic-btn");
  expect(renderToStaticMarkup(<Slogan text={String(unknown ?? "a b c d e f g h")} />)).toContain("wic-slogan");
});

test("an icon's accessible name is always its tooltip's words", () => {
  const out = renderToStaticMarkup(<IconButton icon={null} label="Search" {...{ "aria-label": "Find" }} />);
  expect(out).toContain('aria-label="Search"');
  expect(out).not.toContain("Find");
});

const locale = (["en", "fr"] as const)[Number(process.env.WIC_LOCALE ?? 0)]!;
const both = { en: { kicker: "the first principle", slogan: "Intelligence is a means of production" }, fr: { kicker: "Le premier principe", slogan: "L'intelligence est un moyen de production à nous tous" } } as const;
export const unions = [
  // @ts-expect-error Slogan: a text in two languages keeps the rule only if both keep it
  <Slogan text={both[locale].slogan} />,
  // @ts-expect-error Slogan: the kicker of one language starts with a capital
  <Slogan text="Intelligence is common" kicker={both[locale].kicker} />,
];
