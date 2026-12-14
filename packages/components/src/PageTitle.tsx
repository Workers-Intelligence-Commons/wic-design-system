import { widestWord } from "./longest.ts";

export interface PageTitleProps {
  kicker?: string;
  children: string;
}

/** The h1 of a page that has no Slogan: its name in cut lettering, with a red bar cut under it. */
export function PageTitle({ kicker, children }: PageTitleProps) {
  return (
    <header className="wic-page-title">
      <span className="wic-bar wic-page-title-bar" aria-hidden="true" />
      <h1 className="wic-page-title-text" style={typeof children === "string" ? widestWord(children) : undefined}>
        {kicker && <span className="wic-page-title-kicker">{kicker}</span>}
        {children}
      </h1>
    </header>
  );
}
