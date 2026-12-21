import Link from "next/link";
import SiteNav from "../components/site-nav";

export default function AboutPage() {
  return (
    <main className="subpage">
      <SiteNav />
      <section className="about-page">
        <h1>About me</h1>
        <div className="about-copy">
          <h2>Thapelo Ramahlo</h2>
          <p>
            I&apos;m a digital designer and Framer developer passionate about
            crafting meaningful, user-centered experiences.
          </p>
          <p>
            With a strong foundation in visual design and a deep understanding
            of interactive systems, I bring ideas to life through thoughtful
            design, smooth animations, and responsive layouts.
          </p>
          <div className="about-socials" aria-label="Social links">
            <Link href="https://x.com/" aria-label="X">X</Link>
            <Link href="https://www.instagram.com/" aria-label="Instagram">◎</Link>
            <Link href="https://www.behance.net/" aria-label="Behance">Be</Link>
            <Link href="https://dribbble.com/" aria-label="Dribbble">◉</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
