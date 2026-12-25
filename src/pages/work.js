import "../css/_main.css";
import React, { useMemo, useState } from "react";
import { useStaticQuery, graphql, navigate } from "gatsby";
import Layout from "../components/layout/layout";
import { CATEGORY_DESCRIPTIONS } from "../components/category-page/descriptions";
import { WorkCard } from "../components/work-card/work-card";

const CATEGORIES = [
  { key: "design-systems", label: "Design Systems", slug: "design-systems" },
  { key: "nonprofit",       label: "Nonprofit",       slug: "nonprofit"       },
  { key: "apps",            label: "Shipped Apps",    slug: "apps"            },
  { key: "prototypes",      label: "App Prototypes",  slug: "prototypes"      },
  { key: "personal",        label: "Personal Websites", slug: "personal"      },
];
const IN_SCOPE = CATEGORIES.map((c) => c.key);

const WorkPage = ({ pageContext = {} }) => {
  const { initialCategory = "all" } = pageContext;

  const data = useStaticQuery(graphql`
    query {
      projects: allMarkdownRemark(
        filter: { fileAbsolutePath: { regex: "/data/projects/" } }
        sort: { frontmatter: { date: DESC } }
      ) {
        nodes {
          frontmatter {
            title
            slug
            category
            categories
            description
            tech
            image
            imageStill
            active
            links {
              appstore
              live
              github
            }
          }
        }
      }
    }
  `);

  const catsOf = (p) => p.frontmatter.categories || [p.frontmatter.category];

  const projects = useMemo(
    () =>
      data.projects.nodes.filter(
        (n) => n.frontmatter.active !== false && catsOf(n).some((c) => IN_SCOPE.includes(c))
      ),
    [data]
  );

  const [active, setActive] = useState(initialCategory);

  const counts = useMemo(() => {
    const c = { all: projects.length };
    for (const cat of IN_SCOPE) {
      c[cat] = projects.filter((p) => catsOf(p).includes(cat)).length;
    }
    return c;
  }, [projects]);

  // Group by primary category for the "all" view; a project appears once,
  // under its primary, even when it belongs to several categories.
  const ordered = useMemo(() => {
    const out = [];
    for (const cat of IN_SCOPE) {
      out.push(...projects.filter((p) => p.frontmatter.category === cat));
    }
    return out;
  }, [projects]);

  const visible =
    active === "all"
      ? ordered
      : projects.filter((p) => catsOf(p).includes(active));

  const pad2 = (n) => String(n).padStart(2, "0");

  const handleFilter = (key) => {
    setActive(key);
    navigate(key === "all" ? "/work/" : `/work/${key}/`, { replace: true });
  };

  return (
    <Layout>
      <div className="wrap pagehead">
        <span className="kicker">Work</span>
        <h1 className="display" style={{ marginTop: "0.5rem" }}>
          Things I've worked on.
        </h1>
        <div className="lead-row">
          <div className="lede" aria-live="polite">
            {active === "all" ? (
              <>
                <p>
                  If you're interested in what I do for a living, I'd start with
                  Etsy and Cityblock. If you're interested in how I got into
                  software engineering in the first place, I'd start with Puente.
                </p>
                <p>
                  If you're interested in how I met my wife, that's also on here
                  for some reason.
                </p>
              </>
            ) : (
              <p>{CATEGORY_DESCRIPTIONS[active]}</p>
            )}
          </div>
        </div>
      </div>

      <div className="wrap" style={{ paddingBottom: "clamp(4rem, 9vw, 9rem)" }}>
        <nav className="filterbar" aria-label="Filter projects">
          <button
            className={`filter ${active === "all" ? "is-active" : ""}`}
            onClick={() => handleFilter("all")}
            aria-current={active === "all" ? "page" : undefined}
          >
            All <span className="c">{pad2(counts.all)}</span>
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              className={`filter ${active === c.key ? "is-active" : ""}`}
              onClick={() => handleFilter(c.key)}
              aria-current={active === c.key ? "page" : undefined}
            >
              {c.label} <span className="c">{pad2(counts[c.key] || 0)}</span>
            </button>
          ))}
        </nav>

        {visible.length > 0 ? (
          <div className="workgrid">
            {visible.map((node) => (
              <WorkCard key={node.frontmatter.slug} node={node} />
            ))}
          </div>
        ) : (
          <p className="emptynote">Nothing here yet. Check back soon.</p>
        )}
      </div>
    </Layout>
  );
};

export default WorkPage;
