import React, { useEffect, useRef } from "react";

function ProjectLoop({ src, poster, alt }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    function update() {
      if (motion.matches) {
        if (video.hasAttribute("src")) {
          video.removeAttribute("src");
          video.load();
        }
      } else if (visible) {
        if (!video.hasAttribute("src")) video.src = src;
        // Browsers that block autoplay will continue showing the poster.
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(video);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
    };
  }, [src]);

  return (
    <video
      ref={ref}
      poster={poster}
      width="1280"
      height="800"
      muted
      playsInline
      loop
      preload="none"
      aria-label={alt || undefined}
      aria-hidden={!alt}
    />
  );
}

export default function ProjectImage({ image, imageStill, alt = "" }) {
  if (image.endsWith(".mp4")) {
    return <ProjectLoop key={image} src={image} poster={imageStill} alt={alt} />;
  }
  const preview = <img src={image} alt={alt} loading="lazy" />;
  if (!imageStill) return preview;

  return (
    <picture style={{ display: "contents" }}>
      <source media="(prefers-reduced-motion: reduce)" srcSet={imageStill} />
      {preview}
    </picture>
  );
}
