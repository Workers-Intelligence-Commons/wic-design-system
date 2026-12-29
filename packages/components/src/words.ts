import { createContext, useContext } from "react";

/**
 * Every word the components write by themselves, for the eye or for a screen reader. A component
 * takes each of its words from here or from its props, and never writes one in its own code.
 */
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
  /** What a screen reader calls the filter and the groups of the Picker named `label`. */
  filterOf: (label: string) => string;
  groupsOf: (label: string) => string;
  /** What a screen reader calls a MessageList, a ConversationList and a Skeleton. */
  messages: string;
  conversations: string;
  loading: string;
  /** Who wrote a Message, and how one that was not finished ended. */
  you: string;
  assistant: string;
  messageInterrupted: string;
  messageFailed: string;
  /** The states of a Status. */
  statusRunning: string;
  statusWaiting: string;
  statusOffline: string;
  statusDone: string;
  /** The states of a ToolCall. */
  toolRunning: string;
  toolAwaitingApproval: string;
  toolDone: string;
  toolError: string;
  /** Read after the title of a Step that failed, with the mark that parts the two. */
  stepFailed: string;
  /** The labels over a Question and a Notice. */
  question: string;
  notice: string;
  /** The states of a Badge, which a SourceCard shows. */
  admitted: string;
  refused: string;
  pending: string;
  /** The facts of a SourceCard. */
  license: string;
  credit: string;
  revision: string;
  checksum: string;
  decision: string;
}

export const ENGLISH: ComponentWords = {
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
  filterOf: (label) => `Filter: ${label}`,
  groupsOf: (label) => `${label}: groups`,
  messages: "Messages",
  conversations: "Conversations",
  loading: "Loading",
  you: "you",
  assistant: "assistant",
  messageInterrupted: "interrupted",
  messageFailed: "failed",
  statusRunning: "running",
  statusWaiting: "waiting",
  statusOffline: "offline",
  statusDone: "done",
  toolRunning: "running",
  toolAwaitingApproval: "awaiting approval",
  toolDone: "done",
  toolError: "error",
  stepFailed: ", failed",
  question: "a question for you",
  notice: "honest status",
  admitted: "admitted",
  refused: "refused",
  pending: "pending",
  license: "license",
  credit: "credit",
  revision: "revision",
  checksum: "checksum",
  decision: "decision",
};

/** Gives the components under it their words in the language of the page; a word left out is in English. */
export const ComponentWordsContext = createContext<Partial<ComponentWords>>({});

export const useComponentWords = (): ComponentWords => ({
  ...ENGLISH,
  ...useContext(ComponentWordsContext),
});
