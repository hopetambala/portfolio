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
  terminal: (
    <>
      <rect x="7" y="12" width="58" height="48" rx="6" fill="var(--bg)" />
      <path
        d="M7 25v-7a6 6 0 0 1 6-6h46a6 6 0 0 1 6 6v7Z"
        fill="var(--brand)"
      />
      <path d="M15 18.5h.1m6 0h.1m6 0h.1" strokeWidth="3.5" />
      <path d="m18 35 8 8-8 8" strokeWidth="3.5" />
      <path className="terminal-command" d="M34 50h10" strokeWidth="3.5" />
      <path
        className="terminal-cursor"
        d="M51 35v16"
        stroke="var(--brand)"
        strokeWidth="5"
      />
    </>
  ),
  network: (
    <>
      <path
        className="mark-trace"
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
  newspaper: (
    <>
      <path d="M52 22h12v32a6 6 0 0 1-6 6H46" fill="var(--brand)" />
      <path d="M8 12h46v43q0 5 5 5H14a6 6 0 0 1-6-6Z" fill="var(--bg)" />
      <path d="M16 21h30" strokeWidth="5" />
      <path d="M16 30h13v13H16Z" fill="var(--brand)" />
      <path className="column-type" d="M36 30h10m-10 7h10m-10 7h10M16 51h30" />
    </>
  ),
  healthRecord: (
    <>
      <rect x="8" y="12" width="56" height="48" rx="6" fill="var(--bg)" />
      <path
        d="M8 25v-7a6 6 0 0 1 6-6h44a6 6 0 0 1 6 6v7Z"
        fill="var(--brand)"
      />
      <path d="M16 18.5h.1m6 0h.1" strokeWidth="3.5" />
      <path
        className="mark-trace"
        pathLength="1"
        d="M15 43h10l4-7 6 16 6-21 5 12h11"
        strokeWidth="3"
      />
    </>
  ),
  survey: (
    <>
      <rect x="17" y="5" width="38" height="62" rx="7" fill="var(--bg)" />
      <path d="M31 11h10M25 21h22m-22 7h14M32 61h8" />
      <circle cx="36" cy="44" r="11" fill="var(--brand)" />
      <path className="mark-trace" pathLength="1" d="m30 44 4 4 8-9" />
    </>
  ),
  dashboard: (
    <>
      <rect x="7" y="11" width="58" height="49" rx="5" fill="var(--bg)" />
      <path d="M7 23h58M15 17h.1m6 0h.1M15 52h42" />
      {[12, 22, 17].map((height, i) => (
        <rect
          key={i}
          className="survey-bar"
          x={18 + i * 14}
          y={52 - height}
          width="8"
          height={height}
          fill={i === 1 ? "var(--brand)" : "var(--accent2)"}
          style={{ "--delay": `${i * 65}ms` }}
        />
      ))}
    </>
  ),
  gift: (
    <>
      <rect x="13" y="30" width="46" height="32" rx="3" fill="var(--brand)" />
      <path d="M31 30h10v32H31Z" fill="var(--bg)" />
      <g className="gift-lid">
        <path
          d="M36 23C14 23 15 8 24 8q8 0 12 15 4-15 12-15c9 0 10 15-12 15Z"
          fill="var(--brand)"
        />
        <rect x="9" y="23" width="54" height="12" rx="3" fill="var(--brand)" />
        <path d="M31 23h10v12H31Z" fill="var(--bg)" />
      </g>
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
  photo: (
    <>
      <rect x="7" y="10" width="58" height="42" rx="5" fill="var(--bg)" />
      <circle className="photo-sun" cx="48" cy="22" r="6" fill="var(--brand)" />
      <path
        d="m7 44 18-21 15 17 9-8 16 13v2a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5Z"
        fill="var(--brand)"
      />
      <path d="M9 62h54" />
      <circle
        className="exposure-knob"
        cx="46"
        cy="62"
        r="4.5"
        fill="var(--bg)"
      />
    </>
  ),
  mixingBowl: (
    <>
      <g className="bowl-whisk">
        <path d="M46 24C16 26 23 55 36 46q10-7 10-22Zm0 0L28 45" />
        <rect
          x="42"
          y="3"
          width="8"
          height="23"
          rx="4"
          transform="rotate(40 46 26)"
          fill="var(--brand)"
        />
      </g>
      <path d="M10 36h52q-2 20-18 25H28Q12 56 10 36Z" fill="var(--brand)" />
      <rect x="7" y="31" width="58" height="7" rx="3.5" fill="var(--bg)" />
      <path d="M19 44q2 6 8 9" stroke="var(--bg)" />
    </>
  ),
  table: (
    <>
      <rect x="7" y="12" width="58" height="48" rx="4" fill="var(--bg)" />
      <path
        d="M7 25v-9a4 4 0 0 1 4-4h50a4 4 0 0 1 4 4v9Z"
        fill="var(--brand)"
      />
      <path d="M23 12v48m21-48v48" />
      <path className="table-rows" d="M7 37h58M7 49h58" />
    </>
  ),
  accordion: (
    <>
      <rect x="8" y="10" width="56" height="16" rx="4" fill="var(--brand)" />
      <path d="M16 18h18" />
      <path className="accordion-chevron" d="m48 20 4-4 4 4" />
      <path className="accordion-content" d="M16 33h36m-36 6h24" />
      <g className="accordion-row">
        <rect x="8" y="46" width="56" height="16" rx="4" fill="var(--bg)" />
        <path d="M16 54h18m14-2 4 4 4-4" />
      </g>
    </>
  ),
  bagel: (
    <>
      <path d="M7 33v5c0 14 13 22 29 22s29-8 29-22v-5" fill="var(--bg)" />
      <ellipse cx="36" cy="33" rx="29" ry="21" fill="var(--brand)" />
      <ellipse cx="36" cy="33" rx="6" ry="4.5" fill="var(--bg)" />
      <path
        className="bagel-seeds"
        d="M15 32l1-2m8-8 2 1m10-5-1 2m11 2 2-1m7 8h2M22 42l2 1m10 4 1-2m14-4 2 2M23 28h.1M30 19h.1M44 28h.1M17 40h.1M44 41h.1M53 34h.1M30 45h.1"
      />
      <path
        className="bagel-seeds"
        d="M17 38l2 1m4-8 1 2m15-9 2-1m7 10 2-2m5 7 2-1m-28 3 2 2m10 3 2 1"
        stroke="var(--bg)"
      />
    </>
  ),
  pram: (
    <>
      <path d="m24 53 22-14m2 14L26 39" />
      <g className="pram-body">
        <path d="M6 21h3q5 0 7 10" />
        <path d="M36 31V8a23 23 0 0 1 23 23Z" fill="var(--brand)" />
        <path d="M36 8q11 6 11 23" />
        <path d="M13 31h48q-2 17-20 17h-8Q15 48 13 31Z" fill="var(--bg)" />
      </g>
      <circle cx="23" cy="58" r="6" fill="var(--brand)" />
      <circle cx="49" cy="58" r="6" fill="var(--brand)" />
    </>
  ),
  rings: (
    <>
      {/* A gap at alternating crossings makes the bands interlock. */}
      <g strokeWidth="4">
        <path d="M40.25 40.7A16.5 16.5 0 1 1 29.6 31.15" />
        <path d="M31.75 53.3A16.5 16.5 0 1 1 42.4 62.85" />
      </g>
      <path
        className="wedding-heart"
        d="M36 27C32 24 24 19 24 13a6.5 6.5 0 0 1 12-3 6.5 6.5 0 0 1 12 3c0 6-8 11-12 14Z"
        fill="var(--brand)"
      />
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
