import React from "react";

export default function HeroAccent({ children }) {
  return (
    <span className="brandword">
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {children.split(" ").map((word, i) => (
          <React.Fragment key={i}>
            {i > 0 && " "}
            <span className="accent-word">
              {Array.from(word, (letter, n) => (
                <span key={n}>{letter}</span>
              ))}
              <svg viewBox="0 0 300 16" preserveAspectRatio="none">
                <path pathLength="1" d="M3 12Q112 -1 297 7Q194 6 128 13" />
              </svg>
            </span>
          </React.Fragment>
        ))}
      </span>
    </span>
  );
}
