// The rules of the README that a type can hold. A component takes each text that has a rule as a
// generic attribute, since TypeScript infers a type from a JSX attribute but not from JSX children.
// When the text is written in the code, or in a copy object declared `as const`, its words are
// known before running and the rule is checked. A text known only at run time, typed `string`,
// passes. A text that breaks a rule makes TypeScript ask for a property named after the rule,
// so the error reads, for example: Property '"Slogan: six words or fewer"' is missing.

type Trim<S extends string> = S extends ` ${infer R}` ? Trim<R> : S extends `${infer R} ` ? Trim<R> : S;

type Words<S extends string, Found extends unknown[] = []> =
  Trim<S> extends "" ? Found : Trim<S> extends `${infer W} ${infer R}` ? Words<R, [...Found, W]> : [...Found, Trim<S>];

/** The numbers from 0 to N. */
type UpTo<N extends number, Seen extends unknown[] = []> = Seen["length"] extends N ? N : Seen["length"] | UpTo<N, [...Seen, 0]>;

/** A property no value fits, named after the rule that was broken. */
type Breaks<Rule extends string> = { readonly [K in Rule]: never };

/** Nothing more to give when the value is unknown before running or keeps the rule; otherwise the rule's property. */
type Check<Known extends boolean, Holds extends boolean, Rule extends string> = [Known] extends [true] ? ([Holds] extends [true] ? unknown : Breaks<Rule>) : unknown;

/** Whether none of the values of a union is `Bad`: a text in two languages keeps a rule only if both keep it. */
type NoneIs<Values, Bad> = [Extract<Values, Bad>] extends [never] ? true : false;

/** Whether a text is written out in the code rather than only known at run time. */
type Known<T> = [T] extends [never] ? false : string extends T ? false : true;

/** The number of words of a text written out in the code; for a union, the number of each. */
export type WordCount<T extends string> = T extends string ? Words<T>["length"] : never;

/** A text of `Min` to `Max` words. */
export type WordsBetween<T extends string, Min extends number, Max extends number, Rule extends string> = Check<
  Known<T>,
  [WordCount<T>] extends [UpTo<Max>] ? NoneIs<WordCount<T>, Exclude<UpTo<Min>, Min>> : false,
  Rule
>;

/** The texts of a union that start with a capital. */
type StartsInCapital<T extends string> = T extends `${infer First}${string}` ? (First extends Lowercase<First> ? never : T) : never;

/**
 * A text that starts in lowercase, as kickers, labels and the titles of tape do. Only the first
 * letter counts, so a name or a numeral inside keeps its capitals ("title IX", "since WPT").
 */
export type InLowercase<T extends string, Rule extends string> = Check<
  Known<T>,
  [StartsInCapital<T>] extends [never] ? true : false,
  Rule
>;

/** A text without an exclamation mark, as every text of the association is. */
export type Calm<T extends string, Rule extends string> = Check<Known<T>, NoneIs<T, `${string}!${string}`>, Rule>;

/** A list of `Min` to `Max` items. */
export type ItemsBetween<L extends readonly unknown[], Min extends number, Max extends number, Rule extends string> = Check<
  number extends L["length"] ? false : true,
  [L["length"]] extends [UpTo<Max>] ? NoneIs<L["length"], Exclude<UpTo<Min>, Min>> : false,
  Rule
>;

type Digit = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
type UnderTwentyFour = `${Digit}` | `1${Digit}` | `2${0 | 1 | 2 | 3}`;

/** A size in pixels of at least 24. */
export type AtLeast24<N extends number, Rule extends string> = Check<
  number extends N ? false : true,
  `${N}` extends UnderTwentyFour | `${UnderTwentyFour}.${string}` | `-${string}` ? false : true,
  Rule
>;
