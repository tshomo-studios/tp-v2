import Link from "next/link";
import SiteNav from "../components/site-nav";

const posts = [
  {
    category: "Insights",
    date: "Apr 30, 2025",
    title: "5 Design Trends That Will Define 2024",
    description: "Explore the top design trends for 2024 that will influence web, UI/UX, and branding projects, helping you stay ahead of the curve.",
    image: "/assets/cloned/images/16de1f4e0d5e.jpeg",
    href: "/blogs/5-design-trends-that-will-define-2024",
  },
  {
    category: "Tutorials",
    date: "Apr 27, 2025",
    title: "How to Streamline Your Design Workflow",
    description: "Discover practical strategies to improve your design process, save time, and deliver quality work more efficiently.",
    image: "/assets/cloned/images/2cca5ffddf21.jpeg",
    href: "/blogs/how-to-streamline-your-design-workflow",
  },
  {
    category: "Insights",
    date: "May 2, 2025",
    title: "The Power of Typography in Web Design",
    description: "Learn how typography can make or break your website and discover tips for choosing the right fonts to create impact and readability.",
    image: "/assets/cloned/images/3b33934db315.jpg",
    href: "/blogs/the-power-of-typography-in-web-design",
  },
  {
    category: "Insights",
    date: "Apr 22, 2025",
    title: "The Role of Color Psychology in Branding",
    description: "Understand how colors evoke emotions and influence brand perception to create designs that connect with your audience.",
    image: "/assets/cloned/images/5ba86575465f.jpeg",
    href: "/blogs/the-role-of-color-psychology-in-branding",
  },
  {
    category: "Resources",
    date: "Mar 30, 2025",
    title: "Mastering UI/UX Design: Key Principles for Success",
    description: "Explore the foundational principles of UI/UX design that create seamless and enjoyable experiences for users.",
    image: "/assets/cloned/images/8c2ffed32660.jpeg",
    href: "/blogs/mastering-ui-ux-design-key-principles-for-success",
  },
  {
    category: "Insights",
    date: "Apr 5, 2025",
    title: "Balancing Creativity and Functionality in Design",
    description: "Learn how to create visually stunning designs that remain functional, ensuring user needs are met without compromise.",
    image: "/assets/cloned/images/199c562b2059.jpeg",
    href: "/blogs/balancing-creativity-and-functionality-in-design",
  },
];

export default function BlogsPage() {
  return (
    <main className="subpage">
      <SiteNav />
      <section className="blogs-page">
        <header>
          <h1>Design Insights &amp; Ideas</h1>
          <p>From design trends to creative processes, these articles offer insights to help you elevate your craft, solve challenges, and spark new ideas for your projects.</p>
        </header>
        <div className="blog-grid">
          {posts.map((post) => (
            <Link className="blog-card" href={post.href} key={post.href}>
              <img src={post.image} alt="" />
              <div className="blog-meta"><span>{post.category}</span><time>{post.date}</time></div>
              <h2>{post.title}</h2>
              <p>{post.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
