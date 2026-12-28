"use client";

import { useEffect } from "react";

/* Plays each [data-animate] element once, when it scrolls into view. The page is
   complete without it: only elements still below the screen are hidden first, so
   nothing flashes, and nothing is lost if JavaScript or motion is turned off.
   The animations themselves are in globals.css. */
export function ScrollMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const watch = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Anything already scrolled past (a jump link, for example) is shown too
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
          (entry.target as HTMLElement).dataset.state = "in";
          watch.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    const waiting = [...document.querySelectorAll<HTMLElement>("[data-animate]")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    waiting.forEach((el) => {
      el.dataset.state = "wait";
      watch.observe(el);
    });

    return () => {
      watch.disconnect();
      waiting.forEach((el) => delete el.dataset.state);
    };
  }, []);

  return null;
}
