import React, { useEffect, useRef, useState } from "react";

export default function CountUp({ value }) {
  const ref = useRef(null);
  const [count, setCount] = useState(value);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    let frame;
    let offscreen = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        offscreen = true;
        return;
      }
      observer.disconnect();
      if (!offscreen || reduced.matches) return;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min(1, Math.max(0, (now - start) / 800));
        setCount(
          value.replace(/^\d+/, (n) =>
            Math.floor(n * (1 - (1 - progress) ** 3))
          )
        );
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span className="n" ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{count}</span>
    </span>
  );
}
