"use client";

import { useEffect, useState } from "react";

// Écrit puis efface chaque mot à tour de rôle. Les lecteurs d'écran lisent la liste complète,
// et si l'appareil demande moins d'animations, le premier mot reste affiché sans effet.
export function Typewriter({ words, srLabel, startDelay = 1100 }: { words: string[]; srLabel: string; startDelay?: number }) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    let word = 0;
    let len = words[0].length;
    let deleting = true;

    const step = () => {
      const current = words[word];
      if (deleting) {
        len -= 1;
        setText(current.slice(0, len));
        if (len === 0) {
          deleting = false;
          word = (word + 1) % words.length;
          timer = setTimeout(step, 350);
        } else timer = setTimeout(step, 35);
      } else {
        const next = words[word];
        len += 1;
        setText(next.slice(0, len));
        if (len === next.length) {
          deleting = true;
          timer = setTimeout(step, 1900);
        } else timer = setTimeout(step, 75);
      }
    };

    timer = setTimeout(step, startDelay + 1900);
    return () => clearTimeout(timer);
  }, [words, startDelay]);

  return (
    <>
      <span className="sr-only">
        {srLabel} {words.join(", ")}
      </span>
      <span aria-hidden="true">
        {text}
        <span className="caret" />
      </span>
    </>
  );
}
