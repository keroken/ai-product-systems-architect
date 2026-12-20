"use client";

import { Link } from "@/design-system/components";
import { ThemeControls } from "@/design-system/ThemeControls";
import { usePathname } from "next/navigation";
import { navItems, profile } from "@/content/profile";

export function SiteHeader() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 sm:gap-6 sm:px-5 py-4 sm:px-8 lg:px-10">
        <Link href="/" className="ns-brand group min-w-0 w-fit">
          <span className="block max-w-full text-xs font-semibold uppercase tracking-[0.06em] text-foreground [overflow-wrap:anywhere] sm:text-sm sm:tracking-[0.22em]">
            KENICHI SHINAGAWA
          </span>
          <span className="mt-1 hidden text-xs text-muted sm:block">
            Design Systems & AI-Native Platforms
          </span>
        </Link>
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 text-sm xl:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`ns-nav-link border-b py-1 transition focus:outline-none focus:ring-2 focus:ring-focus focus:ring-offset-4 focus:ring-offset-background ${
                isActive(item.href)
                  ? "border-accent text-foreground"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link href={`mailto:${profile.email}`} variant="secondary" size="sm">Contact</Link>
        </nav>
        <div className="flex shrink-0 items-center gap-2"><ThemeControls/><details className="group relative xl:hidden" onKeyDown={event=>{if(event.key==="Escape"){event.currentTarget.open=false;event.currentTarget.querySelector("summary")?.focus();}}}>
          <summary className="cursor-pointer list-none rounded-md border border-control px-3 py-2 text-sm font-semibold text-foreground marker:content-none focus:outline-none focus:ring-2 focus:ring-focus">
            Menu
          </summary>
          <nav
            aria-label="Mobile navigation"
            onClick={event=>{if((event.target as HTMLElement).closest("a")){const menu=event.currentTarget.closest("details");if(menu)menu.open=false;}}}
            className="absolute right-0 mt-3 w-64 rounded-xl border border-border bg-background p-3 shadow-2xl"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`ns-mobile-link block rounded-lg px-4 py-3 text-sm ${
                  isActive(item.href)
                    ? "bg-surface font-semibold text-foreground"
                    : "text-muted hover:bg-surface hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href={`mailto:${profile.email}`} variant="primary" className="mt-2 w-full">Contact</Link>
          </nav>
        </details></div>
      </div>
    </header>
  );
}
