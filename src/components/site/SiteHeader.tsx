import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SiteLogo } from "./SiteLogo";

export const navItems = [
  { to: "/platform", label: "Platform" },
  { to: "/use-cases", label: "Use cases" },
  { to: "/methodology", label: "Methodology" },
  { to: "/resources", label: "Resources" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const close = () => setOpen(false);
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white/95 backdrop-blur">
      <div className="site-gutter flex h-18 items-center justify-between gap-4 py-3">
        <Link to="/" onClick={close} aria-label="Sthirava home" className="shrink-0">
          <SiteLogo className="h-11 md:h-12" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {navItems.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm font-medium text-ink/75 hover:text-ink"
              activeProps={{
                className: "!text-ink border-b-2 border-coral pb-0.5",
                "aria-current": "page",
              }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/book-a-walkthrough"
          className="hidden rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-mblue lg:inline-flex"
        >
          Book a walkthrough
        </Link>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-ink/15 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-ink/10 bg-white lg:hidden"
        >
          <div className="site-gutter flex flex-col py-4">
            {navItems.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={close}
                className="border-b border-ink/10 py-3 text-base font-medium text-ink/80"
                activeProps={{ className: "!text-ink font-semibold", "aria-current": "page" }}
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/book-a-walkthrough"
              onClick={close}
              className="mt-4 rounded-md bg-ink px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Book a walkthrough
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
