import React from "react";
import { Link } from "gatsby";
import ProjectImage from "../project-image";
import { ProjectMark } from "../project-mark/project-mark";

export const CATEGORY_LABELS = {
  "design-systems": "Design Tech and Systems",
  nonprofit: "Nonprofit",
  apps: "Apps",
  personal: "Personal Websites",
  professional: "Professional Work",
};

// Keep related projects together, with the introduction first.
const categoryOrder = {
  "design-systems": ["dlite-tokens", "dlite-mcp-cli"],
  nonprofit: ["puente-collect", "puente-manage"],
};
export function orderForCategory(projects, category) {
  const order = categoryOrder[category];
  if (!order) return projects;
  const rank = ({ frontmatter }) => {
    const index = order.indexOf(frontmatter.slug);
    return index < 0 ? order.length : index;
  };
  return [...projects].sort((a, b) => rank(a) - rank(b));
}

function primaryLink(links) {
  if (!links) return null;
  if (links.appstore) return { href: links.appstore, label: "App Store" };
  if (links.website) return { href: links.website, label: "Visit" };
  if (links.live) return { href: links.live, label: "Visit" };
  if (links.github) return { href: links.github, label: "GitHub" };
  return null;
}

export const WorkCard = ({ node }) => {
  const fm = node.frontmatter;
  const go = primaryLink(fm.links);
  return (
    <article className="wcard project-motion" data-category={fm.category}>
      <Link to={`/${fm.slug}`} className="wcard-media" data-preview={fm.slug} aria-hidden="true" tabIndex={-1}>
        <div className="media">
          {fm.image && <ProjectImage image={fm.image} imageStill={fm.imageStill} />}
          {fm.category !== "apps" && !fm.links?.appstore && (
            <span className="media-cap">{fm.title}</span>
          )}
        </div>
      </Link>
      <div className="wcard-heading">
        <div>
          <span className="wcard-cat">{CATEGORY_LABELS[fm.category] || fm.category}</span>
          <h3>
            <Link to={`/${fm.slug}`}>{fm.title}</Link>
          </h3>
        </div>
        <ProjectMark slug={fm.slug} />
      </div>
      {fm.description && <p>{fm.description}</p>}
      <div className="wcard-foot">
        <div className="wcard-tags">
          {(fm.tech || []).map((t) => (
            <span className="wtag" key={t}>
              {t}
            </span>
          ))}
        </div>
        {go && (
          <a className="wcard-go" href={go.href} target="_blank" rel="noreferrer">
            {go.label} <span className="arr">→</span>
          </a>
        )}
      </div>
    </article>
  );
};
