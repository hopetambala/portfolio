import React, { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "gatsby";
import { ProjectMark } from "../project-mark/project-mark";
import ProjectImage from "../project-image";

export default function ProjectList({ projects }) {
  const preview = useRef(null);
  const [active, setActive] = useState(null);

  function follow(event, project) {
    if (
      event.pointerType === "touch" ||
      !project.image ||
      !window.matchMedia(
        "(hover: hover) and (prefers-reduced-motion: no-preference)"
      ).matches
    ) {
      if (active) setActive(null);
      return;
    }
    // Leave the animated mark at the right edge of the row uncovered.
    const x = Math.max(
      164,
      Math.min(
        event.currentTarget.getBoundingClientRect().right - 245,
        event.clientX + 110
      )
    );
    const y = Math.max(116, Math.min(window.innerHeight - 116, event.clientY));
    const tilt = Math.max(-6, Math.min(6, event.movementX * 0.5));
    const transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${tilt}deg)`;
    if (preview.current) preview.current.style.transform = transform;
    if (active?.project !== project) setActive({ project, transform });
  }

  return (
    <div className="listC" onPointerLeave={() => setActive(null)}>
      {projects.map((project, i) => (
        <Link
          key={project.slug}
          to={`/${project.slug}`}
          className="litem project-motion"
          onPointerEnter={(event) => follow(event, project)}
          onPointerMove={(event) => follow(event, project)}
        >
          <span className="idx">{String(i + 1).padStart(2, "0")}</span>
          <span className="tt">{project.title}</span>
          <span className="meta">
            <span className="role">{project.role}</span>
            <span className="tags">{project.tags}</span>
          </span>
          <span
            data-preview={project.slug}
            data-image={
              project.imageStill ||
              (project.image?.endsWith(".mp4") ? undefined : project.image)
            }
          >
            <ProjectMark slug={project.slug} motion={project.motion} />
          </span>
        </Link>
      ))}
      {active &&
        createPortal(
          <div
            ref={preview}
            className="peek"
            style={{ transform: active.transform }}
            data-floating={active.project.slug}
            aria-hidden="true"
          >
            <div className="media">
              <ProjectImage
                image={active.project.image}
                imageStill={active.project.imageStill}
              />
              <span className="media-cap">{active.project.title}</span>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
