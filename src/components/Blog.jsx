
import { useState } from "react";
import { ArrowUpRight, ArrowRight, Clock3 } from "lucide-react";
import "./Blog.css";

const blogPosts = [
  {
    number: "01",
    category: "Rehabilitation",
    title: "A Better Approach to Everyday Movement",
    description:
      "Explore practical insights, expert guidance and simple ways to support your movement, recovery and overall wellbeing.",
    readTime: "5 min read",
    image: "/images/blog-1.jpg",
    link: "#",
  },
  {
    number: "02",
    category: "Physiotherapy",
    title: "Understanding Your Body and Its Needs",
    description:
      "Learn more about how personalised physiotherapy can help you move with confidence and feel supported.",
    readTime: "4 min read",
    image: "/images/blog-2.jpg",
    link: "#",
  },
  {
    number: "03",
    category: "Health & Wellbeing",
    title: "Small Steps Towards a Healthier Lifestyle",
    description:
      "Discover simple habits that can make a meaningful difference to your everyday health and wellbeing.",
    readTime: "6 min read",
    image: "/images/blog-3.jpg",
    link: "#",
  },
  {
    number: "04",
    category: "Recovery",
    title: "Making Recovery Part of Your Routine",
    description:
      "Understand the value of consistency, the right support and a recovery plan that works around your life.",
    readTime: "5 min read",
    image: "/images/blog-4.jpg",
    link: "#",
  },
  {
    number: "05",
    category: "Expert Insights",
    title: "A Closer Look at Better Health",
    description:
      "Get helpful perspectives from our team on movement, rehabilitation and living well.",
    readTime: "3 min read",
    image: "/images/blog-5.jpg",
    link: "#",
  },
];

function Blog() {
  const [activePost, setActivePost] = useState(0);

  return (
    <section className="pp-blog" id="blog">
      <div className="pp-blog-container">

        <div className="pp-blog-heading">
          <div className="pp-blog-heading-left">
            <span className="pp-blog-eyebrow">
              THE PHYSIO PARTNERS JOURNAL
            </span>

            <h2>
              Knowledge for a
              <br />
              <span>healthier you.</span>
            </h2>
          </div>

          <div className="pp-blog-heading-right">
            <p>
              Helpful advice, fresh perspectives and expert insights
              to support you through every step of your health journey.
            </p>

            <a href="/blog" className="pp-blog-all-link">
              Explore all articles
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="pp-blog-cards">
          {blogPosts.map((post, index) => (
            <button
              type="button"
              className={`pp-blog-card ${
                activePost === index ? "is-active" : ""
              }`}
              key={post.number}
              onMouseEnter={() => setActivePost(index)}
              onFocus={() => setActivePost(index)}
              onClick={() => setActivePost(index)}
              aria-expanded={activePost === index}
              aria-label={`Show ${post.title}`}
              style={{
                "--blog-card-image": `url("${post.image}")`,
              }}
            >
              <span className="pp-blog-card-overlay" />

              <span className="pp-blog-card-vertical">
                <span className="pp-blog-card-vertical-number">
                  {post.number}
                </span>
                <span className="pp-blog-card-vertical-title">
                  {post.category}
                </span>
              </span>

              <span className="pp-blog-card-content">
                <span className="pp-blog-card-topline">
                  <span className="pp-blog-card-category">
                    {post.category}
                  </span>
                  <span className="pp-blog-card-number">
                    {post.number} / 05
                  </span>
                </span>

                <span className="pp-blog-card-copy">
                  <span className="pp-blog-card-title">
                    {post.title}
                  </span>

                  <span className="pp-blog-card-description">
                    {post.description}
                  </span>
                </span>

                <span className="pp-blog-card-bottom">
                  <span className="pp-blog-read-time">
                    <Clock3 size={14} />
                    {post.readTime}
                  </span>

                  <span className="pp-blog-read-link">
                    Read article
                    <ArrowRight size={17} />
                  </span>
                </span>
              </span>
            </button>
          ))}
        </div>

        <div className="pp-blog-footer">
          <span>INSIGHTS TO HELP YOU MOVE FORWARD</span>
          <span className="pp-blog-footer-line" />
          <span>01 — 05</span>
        </div>

      </div>
    </section>
  );
}

export default Blog;
