"use client";

import { useEffect, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

import useAuth from "@/hooks/useAuth";
import { Button, ButtonLink } from "@/components/ui/button";

const links = [
  { name: "Home", href: "/" },
  { name: "Courses", href: "/courses" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    function closeOnDesktop() {
      if (desktop.matches) setOpen(false);
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [open]);

  const siteLinks = links.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      aria-current={pathname === link.href ? "page" : undefined}
      className="rounded-full border border-slate-300 px-4 py-1.5 text-xs font-semibold hover:border-primary hover:text-primary aria-[current=page]:border-foreground"
      onClick={() => setOpen(false)}
    >
      {link.name}
    </Link>
  ));
  const accountLinks = loading ? (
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
  );

  return (
    <header className="sticky top-0 z-50 bg-white">
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <nav
          aria-label="Main navigation"
          className="mx-auto grid max-w-7xl auto-rows-min grid-cols-[1fr_auto] grid-rows-[5rem] items-center px-6 font-heading md:grid-cols-[1fr_auto_1fr]"
        >
          <Dialog.Trigger
            aria-label="Open menu"
            className="grid size-10 place-items-center rounded-full hover:bg-violet-50 md:hidden"
          >
            <Menu aria-hidden="true" />
          </Dialog.Trigger>
          <Link
            href="/"
            className="inline-flex w-fit items-center gap-2 justify-self-end text-2xl font-bold tracking-tight md:justify-self-start"
          >
            <Image
              src="/shikhon-icon.png"
              alt=""
              width={30}
              height={30}
              unoptimized
            />
            shikhon.
          </Link>

          <div className="hidden items-center gap-2 md:flex">{siteLinks}</div>
          <div className="hidden items-center gap-3 justify-self-end md:flex">
            {accountLinks}
          </div>
        </nav>

        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-slate-950/40 transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none md:hidden" />
          <Dialog.Popup className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col gap-5 overflow-y-auto border-r border-violet-100 bg-white p-5 font-heading shadow-xl transition-transform data-ending-style:-translate-x-full data-starting-style:-translate-x-full motion-reduce:transition-none md:hidden">
            <div className="flex items-center justify-between">
              <Dialog.Title className="text-xl font-bold">Menu</Dialog.Title>
              <Dialog.Close
                aria-label="Close menu"
                className="grid size-10 place-items-center rounded-full hover:bg-violet-50"
              >
                <X aria-hidden="true" />
              </Dialog.Close>
            </div>
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col items-start gap-2"
            >
              {siteLinks}
            </nav>
            <div className="flex flex-wrap items-center gap-3 border-t border-violet-100 pt-4">
              {accountLinks}
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </header>
  );
}
