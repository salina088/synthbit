"use client";

import { useEffect, useState } from "react";

const WORDS = ["CREATE", "SHAPE", "BUILD"];

export default function TypewriterWord() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("CREATE");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = WORDS[wordIndex];

    let delay = isDeleting ? 75 : 130;

    if (!isDeleting && text === currentWord) {
      delay = 1400;
    } else if (isDeleting && text === "") {
      delay = 300;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && text !== currentWord) {
        setText(currentWord.slice(0, text.length + 1));
      } else if (!isDeleting && text === currentWord) {
        setIsDeleting(true);
      } else if (isDeleting && text !== "") {
        setText(currentWord.slice(0, text.length - 1));
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % WORDS.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex]);

  return (
    <span className="inline-flex items-center">
      <span>{text}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.9em] w-[3px] animate-pulse bg-emerald-400"
      />
    </span>
  );
}