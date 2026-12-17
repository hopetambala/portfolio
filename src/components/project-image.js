import React from "react";

export default function ProjectImage({ image, imageStill, alt = "" }) {
  const preview = <img src={image} alt={alt} loading="lazy" />;
  if (!imageStill) return preview;

  return (
    <picture style={{ display: "contents" }}>
      <source media="(prefers-reduced-motion: reduce)" srcSet={imageStill} />
      {preview}
    </picture>
  );
}
