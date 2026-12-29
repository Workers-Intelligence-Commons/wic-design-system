import { createContext, useContext } from "react";

/** The words the components write by themselves, where no prop says otherwise. */
export interface ComponentWords {
  /** The button that closes a Dialog. */
  close: string;
  /** The composer: its text box, what its keys do, and its buttons. */
  message: string;
  composerHint: string;
  send: string;
  cancel: string;
  stop: string;
  /** The versions of a message. */
  versions: string;
  previousVersion: string;
  nextVersion: string;
  /** A Picker: nothing chosen yet, its filter, the options without a group, and none found. */
  choose: string;
  filter: string;
  filterInGroups: string;
  other: string;
  nothingMatches: string;
}

const ENGLISH: ComponentWords = {
  close: "Close",
  message: "Message",
  composerHint: "Enter sends, Shift+Enter adds a line",
  send: "Send",
  cancel: "Cancel",
  stop: "Stop",
  versions: "Versions",
  previousVersion: "Previous version",
  nextVersion: "Next version",
  choose: "Choose",
  filter: "Filter",
  filterInGroups: "Filter, or group/name",
  other: "Other",
  nothingMatches: "Nothing matches.",
};

/** Gives the components under it their words in the language of the page; a word left out is in English. */
export const ComponentWordsContext = createContext<Partial<ComponentWords>>({});

export const useComponentWords = (): ComponentWords => ({
  ...ENGLISH,
  ...useContext(ComponentWordsContext),
});
