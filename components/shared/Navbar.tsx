"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, ArrowUpRight, Menu, X } from "lucide-react";

import useAuth from "@/hooks/useAuth";
import { Button, ButtonLink } from "@/components/ui/button";

const links = [
  { name: "Home", href: "/" },
  { name: "Courses", href: "/courses" },
  { name: "About", href: "/#about" },
];

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto grid max-w-7xl auto-rows-min grid-cols-[1fr_auto] grid-rows-[5rem] items-center px-6 font-heading md:grid-cols-[1fr_auto_1fr]"
      >
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-2 text-2xl font-bold tracking-tight"
        >
          <GraduationCap
            aria-hidden="true"
            className="size-[30px] text-primary"
          />
          shikhon.
        </Link>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="grid size-10 place-items-center rounded-full hover:bg-violet-50 md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <div
          className={`${open ? "flex" : "hidden"} col-span-2 flex-wrap items-center gap-2 pb-4 md:col-span-1 md:flex md:pb-0`}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="rounded-full border border-slate-300 px-4 py-1.5 text-xs font-semibold hover:border-primary hover:text-primary aria-[current=page]:border-foreground"
              onClick={() => setOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div
          className={`${open ? "flex" : "hidden"} col-span-2 items-center gap-3 pb-5 md:col-span-1 md:flex md:justify-self-end md:pb-0 animate-in`}
        >
          {loading ? (
            <span className="text-sm text-slate-500"></span>
          ) : user ? (
            <>
              <ButtonLink
                href={`/dashboard/${user.role}`}
                variant="ghost"
                onClick={() => setOpen(false)}
              >
                Dashboard
              </ButtonLink>
              <Button
                variant="outline"
                className="rounded-full"
                onClick={() => {
                  logout();
                  setOpen(false);
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <ButtonLink
                href="/login"
                variant="ghost"
                className="rounded-full font-semibold"
                onClick={() => setOpen(false)}
              >
                Sign in
              </ButtonLink>
              <ButtonLink
                href="/register"
                variant="outline"
                className="h-10 gap-3 rounded-full border-primary/70 pr-1.5 pl-4 font-semibold text-primary hover:bg-violet-50 hover:text-primary"
                onClick={() => setOpen(false)}
              >
                Get started
                <span className="grid size-7 place-items-center rounded-full bg-primary text-primary-foreground">
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </span>
              </ButtonLink>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
