import React, { useRef } from "react";
import { graphql, Link } from "gatsby";
import Layout from "../layout/layout";
import ProjectImage from "../project-image";
import PhotoComparison from "./photo-comparison";
import ProjectLightbox from "./project-lightbox";
import { useScrollReveal } from "../../motion";

const CATEGORY_LABELS = {
  "design-systems": "Design Tech and Systems",
  nonprofit: "Nonprofit Engineering",
  apps: "Apps",
  personal: "Personal Websites",
  professional: "Professional Work",
};

const LINK_LABELS = {
  appstore: "App Store",
  website: "Website",
  github: "GitHub",
  npm: "npm",
  live: "Live demo",
  cli: "CLI guide",
};
const LINK_ORDER = ["appstore", "website", "live", "cli", "github", "npm"];

export default function Post({ data }) {
  const { frontmatter, html } = data.markdownRemark;
  const { title, role, category, links, image, date, tech } = frontmatter;
  const { comparison } = frontmatter;
  const intro = frontmatter.intro || (comparison && frontmatter.description);
  const categoryLabel = CATEGORY_LABELS[category] || category;
  const year = date ? new Date(date).getFullYear() : null;

  const heroRef = useScrollReveal();
  const contentRef = useScrollReveal();
  const articleRef = useRef(null);
  const Hero = comparison ? "div" : "button";

  return (
    <Layout>
      <article
        ref={articleRef}
        className={`wrap ed${comparison ? " post-split" : ""}`}
        style={{ paddingBottom: "clamp(4rem, 9vw, 9rem)" }}
      >
        <nav className="postcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true"> / </span>
          <Link to="/work">Work</Link>
          <span aria-hidden="true"> / </span>
          <span>{title}</span>
        </nav>

        <header className="pagehead" style={{ paddingTop: "clamp(1.5rem, 4vw, 3rem)" }}>
          <span className="kicker">{categoryLabel}</span>
          <h1 className="h-xl" style={{ marginTop: "0.8rem" }}>
            {title}
          </h1>
          {intro && (
            <p className="lede" style={{ marginTop: "1rem" }}>
              {intro}
            </p>
          )}
          <div className="postmeta">
            {role && <span className="mono">{role}</span>}
            {year && <span className="mono">{year}</span>}
            {(tech || []).map((t) => (
              <span className="stk" key={t}>
                {t}
              </span>
            ))}
          </div>
          {links && LINK_ORDER.some((k) => links[k]) && (
            <div className="btn-row" style={{ marginTop: "1.5rem" }}>
              {LINK_ORDER.filter((k) => links[k]).map((k, i) => (
                <a
                  key={k}
                  className={`btn ${i === 0 ? "btn-primary" : "btn-ghost"}`}
                  href={links[k]}
                  target="_blank"
                  rel="noreferrer"
                >
                  {k === "live"
                    ? links.liveLabel || (links.appstore ? "Web app" : LINK_LABELS.live)
                    : LINK_LABELS[k]}{" "}
                  <span className="arr">→</span>
                </a>
              ))}
            </div>
          )}
        </header>

        {image && (
          <Hero
            ref={heroRef}
            data-detail={frontmatter.slug}
            className="scroll-reveal posthero"
            aria-haspopup={comparison ? undefined : "dialog"}
          >
            {comparison ? (
              <>
                <PhotoComparison {...comparison} alt={frontmatter.imageAlt} />
                <button className="expand-comparison" aria-haspopup="dialog">
                  Expand comparison
                </button>
              </>
            ) : (
              <ProjectImage
                image={image}
                imageStill={frontmatter.imageStill}
                alt={frontmatter.imageAlt || `${title} screenshot`}
              />
            )}
          </Hero>
        )}

        <div
          ref={contentRef}
          className="scroll-reveal postbody body"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>
      <ProjectLightbox
        key={frontmatter.slug}
        articleRef={articleRef}
        post={data.markdownRemark}
      />
    </Layout>
  );
}

export const query = graphql`
  query ($slug: String!) {
    markdownRemark(frontmatter: { slug: { eq: $slug } }) {
      html
      frontmatter {
        title
        slug
        description
        intro
        comparison {
          before
          after
        }
        role
        category
        date
        tech
        links {
          appstore
          website
          github
          npm
          live
          liveLabel
          cli
        }
        image
        imageStill
        imageAlt
      }
    }
  }
`;
