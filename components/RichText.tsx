// src/components/RichText.tsx
import { Fragment } from "react";

// Renders **bold** and [n] citations (linked to #ref-n on the article page).
export default function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[\d+\])/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-emerald-50">
              {part.slice(2, -2)}
            </strong>
          );
        }
        const cite = part.match(/^\[(\d+)\]$/);
        if (cite) {
          return (
            <a
              key={i}
              href={`#ref-${cite[1]}`}
              className="text-emerald-400 hover:text-emerald-300 no-underline align-baseline text-[0.8em]"
            >
              [{cite[1]}]
            </a>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
