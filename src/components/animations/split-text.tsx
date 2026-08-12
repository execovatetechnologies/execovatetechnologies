import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type SplitTextProps = {
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  /** Words wrapped in *asterisks* become serif-italic accents. */
  text: string;
  delay?: number;
  className?: string;
};

/**
 * Renders a headline as plain, crawlable text and marks it for line-by-line
 * mask reveal by `ScrollReveal`. GSAP's SplitText handles the DOM splitting on
 * the client (with `aria: "auto"`, so assistive tech still reads one string).
 */
export function SplitText({
  as: Tag = "h2",
  text,
  delay,
  className,
}: SplitTextProps) {
  return (
    <Tag data-split data-split-delay={delay} className={cn("font-medium", className)}>
      {renderAccents(text)}
    </Tag>
  );
}

const ACCENT = /(\*[^*]+\*)/g;
/** Punctuation that must stay welded to the word it follows. */
const TRAILING_PUNCTUATION = /^[,.;:!?)]+/;

/** Splits on *…* pairs, rendering the enclosed run as a serif italic accent. */
export function renderAccents(text: string): ReactNode[] {
  const parts = text.split(ACCENT);
  const nodes: ReactNode[] = [];

  for (let i = 0; i < parts.length; i++) {
    const chunk = parts[i];
    if (!chunk) continue;

    const isAccent =
      chunk.startsWith("*") && chunk.endsWith("*") && chunk.length > 2;

    if (!isAccent) {
      nodes.push(<Fragment key={i}>{chunk}</Fragment>);
      continue;
    }

    // The line splitter treats the accent element as its own word, so any
    // punctuation immediately after it would be free to start a new line.
    // Pulling it inside the accent keeps it attached.
    const next = parts[i + 1] ?? "";
    const punctuation = next.match(TRAILING_PUNCTUATION)?.[0] ?? "";
    if (punctuation) parts[i + 1] = next.slice(punctuation.length);

    nodes.push(
      <em key={i} className="accent-serif">
        {`${chunk.slice(1, -1)}${punctuation}`}
      </em>,
    );
  }

  return nodes;
}
