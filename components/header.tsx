"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Brand } from "./brand";
import { Icon } from "./icon";
import { Button, Container } from "./ui";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink text-white">
      <Container className="flex h-16 items-center justify-between gap-3 md:h-20 md:gap-6">
        <Brand onClick={closeMenu} />
        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-3 text-[13px] transition-colors hover:text-brand ${active ? "text-white after:absolute after:bottom-1 after:left-0 after:h-0.5 after:w-4 after:bg-brand" : "text-white/60"}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden lg:block">
          <Button href="/contact" className="min-h-10 px-4 py-2 text-xs">Discuss your project</Button>
        </div>
        <button
          ref={menuButton}
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/20 md:hidden"
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </Container>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!open}
        className="max-h-[calc(100dvh-4rem-1px)] overflow-y-auto overscroll-contain border-t border-white/10 md:hidden"
      >
        <Container className="grid gap-1 py-4">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-lg px-3 py-2 text-sm hover:bg-white/5 hover:text-brand ${active ? "bg-white/5 text-brand" : "text-white/80"}`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link href="/contact" onClick={closeMenu} className="mt-2 flex min-h-12 w-full items-center justify-center gap-3 rounded-lg bg-brand px-3 py-3 text-center text-sm font-semibold text-black">
            Discuss your project<Icon name="arrow" className="h-4 w-4 shrink-0" />
          </Link>
        </Container>
      </nav>
    </header>
  );
}
