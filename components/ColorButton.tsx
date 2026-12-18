"use client";

import { useState } from "react";

// Helle Farben, damit der dunkle Shimmer-Text lesbar bleibt.
const COLORS = ["#FFFFFF", "#FFF1E6", "#E8F5E9", "#E3F2FD", "#F3E5F5", "#FFF9C4"];

export default function ColorButton() {
  const [index, setIndex] = useState(0);

  function handleClick() {
    const next = (index + 1) % COLORS.length;
    setIndex(next);
    document.body.style.backgroundColor = COLORS[next];
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="mt-8 rounded-full bg-[var(--color-dark)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
    >
      Hintergrundfarbe wechseln
    </button>
  );
}
