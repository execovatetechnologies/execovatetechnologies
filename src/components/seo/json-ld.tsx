/**
 * Structured data as a native script tag — the recommended approach for
 * JSON-LD, which is data rather than executable code. `<` is escaped so a
 * value can never terminate the script element.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
