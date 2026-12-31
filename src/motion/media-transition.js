// Gatsby replaces the old page during the React commit. Save the visible
// image's position just before that happens, including on history navigation.
let outgoing;

function mediaBox(element) {
  if (!element) return null;
  const rect = element.getBoundingClientRect();
  if (!rect.width || rect.bottom <= 0 || rect.top >= window.innerHeight)
    return null;
  const media = element.querySelector("img, video");
  const src =
    media?.poster || media?.currentSrc || media?.src || element.dataset.image;
  return { rect, src, radius: getComputedStyle(element).borderRadius };
}

const pathKey = (path) => CSS.escape(path.replace(/^\/|\/$/g, ""));

function preview(key) {
  return (
    document.querySelector(`[data-floating="${key}"]`) ||
    document.querySelector(`[data-preview="${key}"]`)
  );
}

function snapshot(pathname) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return null;
  const key = pathKey(pathname);
  const detail = document.querySelector("[data-detail]");
  const source = mediaBox(detail || preview(key));
  return source?.src
    ? { source, returning: detail?.dataset.detail, key }
    : null;
}

// Back and Forward can restore scroll before Gatsby starts the route update.
// Read the old page during popstate, while its image is still in place.
let historySnapshot;
export function captureHistoryMedia() {
  historySnapshot = snapshot(window.location.pathname);
}

export function captureMedia({ location, prevLocation }) {
  outgoing = null;
  if (prevLocation && prevLocation.pathname !== location.pathname) {
    outgoing =
      historySnapshot?.key === pathKey(location.pathname)
        ? historySnapshot
        : snapshot(location.pathname);
  }
  historySnapshot = null;
}

export function playMediaTransition() {
  if (!outgoing) return false;
  const { source, returning, key } = outgoing;
  outgoing = null;
  const target = returning
    ? preview(CSS.escape(returning))
    : document.querySelector(`[data-detail="${key}"]`);
  const destination = mediaBox(target);
  if (!destination) return false;

  // A lazy image may not have intrinsic dimensions yet. Keep the transition
  // independent of decoding and let the real media take over at the end.
  const image = new Image();
  image.alt = "";
  image.src = source.src;
  image.className = "traveling-preview";
  document.body.appendChild(image);
  const frame = ({ rect, radius }) => ({
    transform: `translate(${rect.left}px, ${rect.top}px)`,
    width: `${rect.width}px`,
    height: `${rect.height > 4 ? rect.height : rect.width * 0.625}px`,
    borderRadius: radius,
  });
  if (!returning) {
    target.animate([{ opacity: 0 }, { opacity: 1 }], {
      delay: 220,
      duration: 145,
      fill: "backwards",
    });
  }
  const movement = image.animate([frame(source), frame(destination)], {
    duration: 520,
    easing: "cubic-bezier(.25,.75,.2,1)",
    fill: "both",
  });
  image.animate([{ opacity: 1 }, { opacity: 0 }], {
    delay: 325,
    duration: 195,
    fill: "both",
  });
  movement.onfinish = movement.oncancel = () => image.remove();
  return true;
}
