import React from "react";
import { graphql, Link } from "gatsby";
import Layout from "../layout/layout";
import { WorkCard, CATEGORY_LABELS, orderForCategory } from "../work-card/work-card";
import { useStaggerReveal } from "../../motion";
import { CATEGORY_DESCRIPTIONS } from "./descriptions";

export default function CategoryPage({ data, pageContext }) {
  const { category } = pageContext;
  const projects = data.allMarkdownRemark.nodes.filter(
    (node) => node.frontmatter.active !== false
  );
  const label = CATEGORY_LABELS[category] || category;
  const description = CATEGORY_DESCRIPTIONS[category] || "";

  const gridRef = useStaggerReveal();

  return (
    <Layout>
      <div className="wrap pagehead ed">
        <nav className="postcrumbs" style={{ paddingTop: 0 }} aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true"> / </span>
          <Link to="/work">Work</Link>
          <span aria-hidden="true"> / </span>
          <span>{label}</span>
        </nav>
        <h1 className="display" style={{ marginTop: "0.5rem" }}>
          {label}
        </h1>
        {description && (
          <div className="lead-row">
            <p className="lede">{description}</p>
          </div>
        )}
      </div>

      <div className="wrap" style={{ paddingBottom: "clamp(4rem, 9vw, 9rem)" }}>
        <div className="workgrid" ref={gridRef}>
          {orderForCategory(projects, category).map((node) => (
            <WorkCard key={node.frontmatter.slug} node={node} />
          ))}
        </div>
      </div>
    </Layout>
  );
}

export const query = graphql`
  query ($category: String!) {
    allMarkdownRemark(
      filter: {
        fileAbsolutePath: { regex: "/data/projects/" }
        frontmatter: { categories: { in: [$category] } }
      }
      sort: { frontmatter: { date: DESC } }
    ) {
      nodes {
        frontmatter {
          title
          slug
          category
          active
          role
          date
          description
          tech
          image
          imageStill
          links {
            appstore
            website
            live
            github
          }
        }
      }
    }
  }
`;
