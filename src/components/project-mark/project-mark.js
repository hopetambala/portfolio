import React, { useEffect, useRef } from "react";
import { projectMotion } from "../../data/project-motion";
import "./project-mark.css";

const marks = {
  palette: (
    <>
      {[-44, 0, 44].map((angle, i) => (
        <g
          key={angle}
          className="swatch-leaf"
          style={{ "--angle": `${angle}deg` }}
        >
          <rect
            x="28"
            y="9"
            width="16"
            height="48"
            rx="4"
            fill={["var(--accent2)", "var(--brand)", "var(--fg)"][i]}
          />
          <path d="M32 18h8m-8 6h8" stroke="var(--bg)" />
        </g>
      ))}
      <circle cx="36" cy="49" r="2.5" fill="var(--bg)" stroke="none" />
    </>
  ),
  network: (
    <>
      <path
        className="network-edge"
        pathLength="1"
        d="M12 45 28 14 59 28 43 57 12 45 59 28M28 14l15 43"
      />
      {[
        [12, 45],
        [28, 14],
        [59, 28],
        [43, 57],
      ].map(([x, y], i) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r="6"
          fill={i % 2 ? "var(--brand)" : "var(--bg)"}
        />
      ))}
    </>
  ),
  blocks: (
    <>
      {[
        [9, 37, -6],
        [37, 37, 6],
        [23, 12, 0],
      ].map(([x, y, dx], i) => (
        <rect
          key={x}
          className="stack-block"
          x={x}
          y={y}
          width="26"
          height="23"
          rx="3"
          style={{ "--dx": `${dx}px`, "--delay": `${i * 80}ms` }}
          fill={["var(--brand)", "var(--bg)", "var(--accent2)"][i]}
        />
      ))}
    </>
  ),
  watch: (
    <>
      <rect x="25" y="5" width="22" height="62" rx="5" fill="var(--brand)" />
      <circle cx="36" cy="36" r="22" fill="var(--bg)" />
      <g className="watch-dial">
        <path
          d="M36 20a16 16 0 1 1-16 16"
          stroke="var(--brand)"
          strokeWidth="4"
        />
        <path d="M28 30l8 6 9-10" />
      </g>
    </>
  ),
  sneaker: (
    <g className="running-shoe">
      <path
        d="M8 45l3-19q9 10 16 1l4-7 17 15q4 3 12 4 6 1 5 9l-8 4H10Z"
        fill="var(--brand)"
      />
      <path d="M8 43q22 5 55 1l2 4q-1 5-9 6H10q-4-3-2-11Z" fill="var(--bg)" />
      <path d="m36 25-5 5m10-1-5 5m10-1-5 5M15 35l5 3" stroke="var(--bg)" />
    </g>
  ),
  chat: (
    <>
      <path
        className="chat-question"
        d="M16 13h25a8 8 0 0 1 8 8v11a8 8 0 0 1-8 8H25L14 48v-8q-6-1-6-8V21a8 8 0 0 1 8-8Z"
        fill="var(--brand)"
      />
      <g className="chat-answer">
        <path
          d="M34 30h22a8 8 0 0 1 8 8v8q0 7-7 8v8l-10-8H34a8 8 0 0 1-8-8v-8a8 8 0 0 1 8-8Z"
          fill="var(--bg)"
        />
        <path d="M36 42h.1m9 0h.1m9 0h.1" strokeWidth="4" />
      </g>
    </>
  ),
};

// Touch users get the same one-shot animation when the mark enters view.
// Observe the mark itself so a tall card doesn't play it above the fold.
let touchObserver;

export function ProjectMark({ slug, motion = projectMotion[slug] }) {
  const ref = useRef(null);

  useEffect(() => {
    const mark = ref.current;
    if (
      !window.matchMedia(
        "(hover: none) and (prefers-reduced-motion: no-preference)"
      ).matches
    ) {
      return;
    }
    touchObserver ??= new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    touchObserver.observe(mark);
    return () => touchObserver.unobserve(mark);
  }, []);

  return (
    <svg
      ref={ref}
      className="project-mark"
      viewBox="0 0 72 72"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {Object.hasOwn(marks, motion) ? (
        marks[motion]
      ) : (
        <path d="M16 56 56 16M20 16h36v36" />
      )}
    </svg>
  );
}
