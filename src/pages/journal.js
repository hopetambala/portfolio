import "../css/_main.css";
import React from "react";
import { graphql, Link, useStaticQuery } from "gatsby";
import Layout from "../components/layout/layout";
import { useStaggerReveal } from "../motion";

const Journal = () => {
  const data = useStaticQuery(graphql`
    query {
      allSanityPost(sort: { publishedAt: DESC }) {
        nodes {
          _id
          title
          slug
          mainImage {
            alt
            url
          }
          gallery {
            images {
              url
            }
          }
        }
      }
    }
  `);

  const posts = data.allSanityPost.nodes;
  const galleryRef = useStaggerReveal(0.05, 60);

  return (
    <Layout>
      <div className="wrap pagehead ed">
        <span className="kicker">Journal</span>
        <h1 className="display" style={{ marginTop: "0.5rem" }}>
          A few pictures I've taken.
        </h1>
        <div className="lead-row">
          <div className="lede">
            <p>
              I've had the opportunity to travel to some pretty incredible
              places, and one of my favorite things to do while traveling is
              take pictures.
            </p>
            <p>
              One of my least favorite things to do upon returning from said
              travels is narrow down the number of pictures I'd like to share
              with people.
            </p>
            <p>
              As evidenced by the Australia album, I'm still working on that.
            </p>
          </div>
        </div>
      </div>

      <div className="wrap" style={{ paddingBottom: "clamp(4rem, 9vw, 9rem)" }}>
        <div className="jgrid" ref={galleryRef}>
          {posts.map((post) => {
            const imageUrl = post.mainImage?.url;
            if (!imageUrl) return null;
            // Same count as the post page: main photo plus gallery photos.
            const photoCount =
              1 + (post.gallery?.images || []).filter((img) => img.url).length;
            return (
              <Link key={post._id} to={`/journal/${post.slug}`} className="jcard" data-preview={`journal/${post.slug}`}>
                <div className="media">
                  <img
                    src={`${imageUrl}?w=800&h=1000&fit=crop&auto=format`}
                    alt={post.mainImage?.alt || post.title}
                    loading="lazy"
                  />
                  <span className="media-cap">{post.title}</span>
                  <span className="media-count">
                    {photoCount} {photoCount === 1 ? "photo" : "photos"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};

export default Journal;
