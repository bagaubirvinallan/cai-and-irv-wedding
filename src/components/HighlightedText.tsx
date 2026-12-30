import type { ReactNode } from 'react';

interface HighlightedTextProps {
  text: string;
  ranges: Array<[number, number]>;
}

export function HighlightedText({ text, ranges }: HighlightedTextProps) {
  if (!ranges.length) {
    return <>{text}</>;
  }

  // Merge overlapping ranges so each matched character renders cleanly once
  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);
  const merged: Array<[number, number]> = [];

  for (const [start, end] of sorted) {
    if (!merged.length || start > merged[merged.length - 1][1]) {
      merged.push([start, end]);
    } else {
      merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], end);
    }
  }

  const nodes: ReactNode[] = [];
  let cursor = 0;

  merged.forEach(([start, end], index) => {
    if (start > cursor) {
      nodes.push(<span key={`t-${index}`}>{text.slice(cursor, start)}</span>);
    }
    nodes.push(
      <mark
        key={`m-${index}`}
        className="rounded-sm bg-champagne/80 px-0.5 font-semibold text-burgundy-deep"
      >
        {text.slice(start, end)}
      </mark>
    );
    cursor = end;
  });

  if (cursor < text.length) {
    nodes.push(<span key="tail">{text.slice(cursor)}</span>);
  }

  return <>{nodes}</>;
}
