import React, { useCallback, useEffect, useRef, useState } from "react";
import PhotoComparison from "./photo-comparison";
import * as styles from "./project-lightbox.module.css";

// Markdown can contain standalone images, pictures, and full-size image links.
// Keep links to other destinations and the comparison controls intact.
function getPreviews(article, project) {
  const previews = [];
  const hero = article.querySelector("button.posthero, .expand-comparison");
  if (hero) {
    previews.push({
      trigger: hero,
      image: hero.querySelector("img"),
      video: hero.querySelector("video"),
      comparison: project.comparison,
      alt: project.imageAlt || project.title,
    });
  }

  for (const image of article.querySelectorAll(".postbody img")) {
    const link = image.closest("a");
    if (image.closest("button, label")) continue;
    if (
      link &&
      link.href !== image.src &&
      !/\.(avif|gif|jpe?g|png|svg|webp)$/i.test(link.pathname)
    )
      continue;
    previews.push({
      trigger: link || image,
      image,
      fullSize: link && link.href !== image.src ? link.href : null,
      alt: image.alt || project.title,
    });
  }
  return previews;
}

export default function ProjectLightbox({ articleRef, post }) {
  const dialog = useRef(null);
  const stage = useRef(null);
  const [gallery, setGallery] = useState([]);
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const current = gallery[index];

  useEffect(() => {
    const modal = dialog.current;
    const project = post.frontmatter;
    const previews = getPreviews(articleRef.current, project);
    const cleanups = previews.map(({ trigger, image, alt }, i) => {
      function open(event) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        trigger.focus({ preventScroll: true });
        setGallery(previews);
        setIndex(i);
        setZoomed(false);
        modal.showModal();
      }

      function activate(event) {
        if (event.key === "Enter" || event.key === " ") open(event);
      }

      trigger.setAttribute("aria-haspopup", "dialog");
      if (trigger === image) {
        image.tabIndex = 0;
        image.setAttribute("role", "button");
        image.setAttribute("aria-label", alt);
        image.addEventListener("keydown", activate);
      }
      trigger.addEventListener("click", open);
      return () => {
        trigger.removeEventListener("click", open);
        if (trigger === image) image.removeEventListener("keydown", activate);
      };
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [articleRef, post]);

  const move = useCallback(
    (step) => {
      setZoomed(false);
      setIndex((i) => (i + step + gallery.length) % gallery.length);
    },
    [gallery.length]
  );

  useEffect(() => {
    if (!current || zoomed || gallery.length < 2) return;
    const surface = stage.current;
    let start = null;

    function begin(event) {
      start = null;
      if (event.touches.length !== 1 || event.target.closest("video, input")) return;
      const { clientX, clientY } = event.touches[0];
      start = { clientX, clientY };
    }

    function cancel() {
      start = null;
    }

    function finish(event) {
      const origin = start;
      cancel();
      if (!origin || event.touches.length) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - origin.clientX;
      const dy = touch.clientY - origin.clientY;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;

      // A swipe across the backdrop should never turn into a click to dismiss.
      if (event.cancelable) event.preventDefault();
      move(dx < 0 ? 1 : -1);
    }

    surface.addEventListener("touchstart", begin, { passive: true });
    surface.addEventListener("touchcancel", cancel);
    surface.addEventListener("touchend", finish);
    return () => {
      surface.removeEventListener("touchstart", begin);
      surface.removeEventListener("touchcancel", cancel);
      surface.removeEventListener("touchend", finish);
    };
  }, [current, gallery.length, move, zoomed]);

  useEffect(() => {
    if (!current) return;
    const modal = dialog.current;
    function dismiss(event) {
      if (event.target === modal || event.target === stage.current) modal.close();
    }
    function handleKey(event) {
      if (event.target.type === "range" || event.target.tagName === "VIDEO") return;
      if (zoomed) {
        const delta = {
          ArrowLeft: [-60, 0],
          ArrowRight: [60, 0],
          ArrowUp: [0, -60],
          ArrowDown: [0, 60],
        }[event.key];
        if (delta) {
          event.preventDefault();
          stage.current.scrollBy(...delta);
        }
      } else if (gallery.length > 1) {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }
    }
    modal.addEventListener("click", dismiss);
    modal.addEventListener("keydown", handleKey);
    return () => {
      modal.removeEventListener("click", dismiss);
      modal.removeEventListener("keydown", handleKey);
    };
  }, [current, gallery.length, move, zoomed]);

  return (
    <dialog
      ref={dialog}
      className={styles.viewer}
      aria-label={post.frontmatter.title + " previews"}
      onClose={() => setGallery([])}
    >
      <button
        className={styles.close}
        aria-label="Close lightbox"
        onClick={() => dialog.current.close()}
      >
        ×
      </button>
      {current && (
        <>
          <div ref={stage} key={index} className={styles.stage} data-zoomed={zoomed}>
            {current.comparison ? (
              <div className={styles.comparison}>
                <PhotoComparison {...current.comparison} alt={current.alt} />
              </div>
            ) : current.video ? (
              <video
                src={post.frontmatter.image}
                poster={current.video.poster}
                aria-label={current.alt}
                controls
                autoPlay={!window.matchMedia("(prefers-reduced-motion: reduce)").matches}
                muted
                playsInline
                loop
              />
            ) : (
              <img
                src={current.fullSize || current.image.currentSrc || current.image.src}
                alt={current.alt}
                onLoad={({ currentTarget: img }) => {
                  img.style.setProperty("--ratio", img.naturalWidth / img.naturalHeight);
                }}
              />
            )}
          </div>
          <div className={styles.controls}>
            {gallery.length > 1 && (
              <>
                <button aria-label="Previous image" onClick={() => move(-1)}>
                  ‹
                </button>
                <span aria-live="polite" aria-atomic="true">
                  {index + 1} / {gallery.length}
                </span>
                <button aria-label="Next image" onClick={() => move(1)}>
                  ›
                </button>
              </>
            )}
            {current.image && (
              <button className={styles.zoom} onClick={() => setZoomed(!zoomed)}>
                {zoomed ? "Fit image" : "Zoom in"}
              </button>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
