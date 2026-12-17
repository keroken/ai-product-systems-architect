"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, profile } from "@/content/profile";

export function SiteHeader() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-20 border-b border-black/10 bg-background/85 backdrop-blur-xl dark:border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-10">
        <Link href="/" className="group w-fit">
          <span className="block text-sm font-semibold uppercase tracking-[0.22em] text-foreground">
            KENICHI SHINAGAWA
          </span>
          <span className="mt-1 hidden text-xs text-muted sm:block">
            Design Systems & AI-Native Platforms
          </span>
        </Link>
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 text-sm lg:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`border-b py-1 transition focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-4 focus:ring-offset-background ${
                isActive(item.href)
                  ? "border-accent text-foreground"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full border border-foreground/20 px-4 py-2 font-semibold text-foreground transition hover:bg-foreground hover:text-background focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-4 focus:ring-offset-background"
          >
            Contact
          </a>
        </nav>
        <details className="group relative lg:hidden">
          <summary className="cursor-pointer list-none rounded-full border border-foreground/20 px-4 py-2 text-sm font-semibold text-foreground marker:content-none focus:outline-none focus:ring-2 focus:ring-accent">
            Menu
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 mt-3 w-64 rounded-xl border border-black/10 bg-background p-3 shadow-2xl dark:border-white/10"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`block rounded-lg px-4 py-3 text-sm ${
                  isActive(item.href)
                    ? "bg-surface font-semibold text-foreground"
                    : "text-muted hover:bg-surface hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`mailto:${profile.email}`}
              className="mt-2 block rounded-lg bg-foreground px-4 py-3 text-center text-sm font-semibold text-background"
            >
              Contact
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
