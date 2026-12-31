import React, { useState } from "react";
import * as styles from "./photo-comparison.module.css";

export default function PhotoComparison({ before, after, alt }) {
  const [position, setPosition] = useState(50);

  return (
    <div className={styles.comparison} style={{ "--split": `${position}%` }}>
      <img src={after} alt={alt} />
      <img className={styles.original} src={before} alt="" />
      {position > 20 && <span className={styles.before}>Before</span>}
      {position < 80 && <span className={styles.after}>After</span>}
      <div className={styles.divider} aria-hidden="true">
        <svg width="36" height="36" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="18" fill="white" />
          <path d="M15 13l-5 5 5 5m6-10 5 5-5 5" fill="none" stroke="#171820" strokeWidth="2" />
        </svg>
      </div>
      <input
        type="range"
        aria-label="Compare the original photo with the edit"
        aria-valuetext={`${position}% original, ${100 - position}% edited`}
        value={position}
        onChange={(event) => setPosition(event.target.valueAsNumber)}
      />
    </div>
  );
}
