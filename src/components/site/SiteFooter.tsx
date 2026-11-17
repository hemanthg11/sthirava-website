import { Link } from "@tanstack/react-router";
import { SiteLogo } from "./SiteLogo";
import { navItems } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="site-gutter grid gap-10 border-t border-white/10 py-14 md:grid-cols-[1fr_auto]">
        <div>
          <Link to="/" aria-label="Sthirava home">
            <SiteLogo tone="dark" className="h-12" />
          </Link>
          <p className="mt-4 text-sm tracking-wide text-white/75">AI Trust &amp; Assurance</p>
        </div>
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm sm:grid-cols-3"
        >
          <Link to="/" className="text-white/80 hover:text-white">
            Home
          </Link>
          {navItems.map((n) => (
            <Link key={n.to} to={n.to} className="text-white/80 hover:text-white">
              {n.label}
            </Link>
          ))}
          <Link to="/book-a-walkthrough" className="text-white/80 hover:text-white">
            Book a walkthrough
          </Link>
        </nav>
      </div>
      <div className="site-gutter pb-8 text-xs text-white/60">
        © {new Date().getFullYear()} Sthirava
      </div>
    </footer>
  );
}
