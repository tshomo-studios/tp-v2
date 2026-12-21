import Link from "next/link";
import SiteNav from "../components/site-nav";

const projects = [
  ["Summer Vibes Festival Campaign", "Graphic Design", "/assets/cloned/images/4f86653f4048.jpeg", "/projects/summer-vibes-festival-campaign"],
  ["Coral Spiral Abstract", "Branding", "/assets/cloned/images/ae9a9a6cdf77.jpg", "/projects/coral-spiral-abstract"],
  ["ShopEase Redesign Sprint", "UI / UX Design", "/assets/cloned/images/dc77bea9d6d9.jpeg", "/projects/shopease-redesign-sprint"],
  ["Black Geometric Prisms", "Branding", "/assets/cloned/images/c5e14ea617e7.jpeg", "/projects/black-geometric-prisms"],
];

export default function ProjectsPage() {
  return (
    <main className="subpage">
      <SiteNav />
      <section className="projects-page">
        <header>
          <h1>Featured Projects</h1>
          <p>These selected projects reflect my passion for blending strategy with creativity — solving real problems through thoughtful design and impactful storytelling.</p>
        </header>
        <div className="project-grid">
          {projects.map(([title, category, image, href]) => (
            <Link className="project-card" href={href} key={href}>
              <img src={image} alt="" />
              <div><span>{category}</span><h2>{title}</h2></div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
