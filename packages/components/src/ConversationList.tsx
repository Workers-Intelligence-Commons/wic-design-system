import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx.ts";
import { Status } from "./Status.tsx";
import { useComponentWords } from "./words.ts";

export interface ConversationListProps {
  /** The accessible name of the navigation; "Conversations" by default. */
  label?: string | undefined;
  /** The ConversationItems. */
  children: ReactNode;
}

/** What `link` receives: the class, the current-page mark and the content of the link. */
export type ConversationLinkProps = Pick<ComponentProps<"a">, "className" | "children" | "aria-current">;

export interface ConversationItemProps {
  title: string;
  /** The open conversation: marked, and announced as the current page. */
  current?: boolean | undefined;
  /** Shows a running Status after the title. */
  running?: boolean | undefined;
  /** Arrives pasted: for a conversation added while the list is shown. */
  entering?: boolean | undefined;
  /** Where the plain link goes, when there is no `link`. */
  href?: string | undefined;
  /** Returns the application's own link element, so that a router keeps its navigation. */
  link?: ((props: ConversationLinkProps) => ReactNode) | undefined;
}

/** The column of a person's conversations: a navigation landmark that holds ConversationItems. */
export function ConversationList({ label, children }: ConversationListProps) {
  const words = useComponentWords();
  return (
    <nav className="wic-conversations" aria-label={label ?? words.conversations}>
      <ul>{children}</ul>
    </nav>
  );
}

/** One conversation of a ConversationList, as a link. */
export function ConversationItem({ title, current = false, running = false, entering = false, href, link = (props) => <a href={href} {...props} /> }: ConversationItemProps) {
  return (
    <li className={cx("wic-conversation", current && "wic-conversation-current", entering && "wic-enter")}>
      {link({
        className: "wic-conversation-link wic-focus",
        "aria-current": current ? "page" : undefined,
        children: (
          <>
            <span className="wic-conversation-title">{title}</span>
            {running && <Status kind="running" />}
          </>
        ),
      })}
    </li>
  );
}
