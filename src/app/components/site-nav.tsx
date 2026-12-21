import Link from "next/link";

export default function SiteNav() {
  return (
    <nav className="site-nav" aria-label="Primary navigation">
      <Link className="site-nav-avatar" href="/" aria-label="Home">
        <img src="/assets/cloned/images/thapelo-avatar.png" alt="" />
      </Link>
      <div className="site-nav-links">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/blogs">Blogs</Link>
        <Link className="site-nav-contact" href="/#contact">Contact</Link>
      </div>
    </nav>
  );
}
