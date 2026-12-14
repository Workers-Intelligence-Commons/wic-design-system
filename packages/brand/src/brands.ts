// The three brands of the association, with the words their images carry.

export type BrandId = "wic" | "wpt" | "wica";

export interface Brand {
  id: BrandId;
  /** The credit set in small italics beside or above the phrase. */
  credit: string;
  /** The phrase set in cut lettering, with the rhythm of the Slogan component. */
  phrase: string;
}

export const BRANDS: readonly Brand[] = [
  { id: "wic", credit: "workers' intelligence commons", phrase: "Intelligence is a means of production" },
  { id: "wpt", credit: "workers' pre-trained transformer", phrase: "Everyone's language model" },
  { id: "wica", credit: "the applications of the commons", phrase: "A comrade at your side, in everything you love" },
];
