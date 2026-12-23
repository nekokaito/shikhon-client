import Link from "next/link";
import { cacheLife } from "next/cache";
import { GraduationCap } from "lucide-react";

export default async function Footer() {
  "use cache";
  cacheLife("days");

  return (
    <footer className="p-4 sm:p-6">
      <div className="mx-auto max-w-7xl rounded-3xl bg-violet-100 px-6 pt-9 pb-5 sm:px-10 sm:pt-12 lg:px-14">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:gap-12">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-primary"
            >
              <GraduationCap aria-hidden="true" className="size-7" />
              shikhon.
            </Link>

            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Keep learning.{" "}
              <span className="font-script font-normal text-primary">
                Keep growing.
              </span>
            </h2>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-6 text-sm sm:gap-12 lg:gap-20"
          >
            <div>
              <h3 className="mb-3 text-base font-bold">Explore</h3>
              <ul className="space-y-2.5 text-slate-700">
                <li>
                  <Link href="/" className="hover:text-primary hover:underline">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#courses"
                    className="hover:text-primary hover:underline"
                  >
                    Courses
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#about"
                    className="hover:text-primary hover:underline"
                  >
                    About us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-3 text-base font-bold">Account</h3>
              <ul className="space-y-2.5 text-slate-700">
                <li>
                  <Link
                    href="/login"
                    className="hover:text-primary hover:underline"
                  >
                    Log in
                  </Link>
                </li>
                <li>
                  <Link
                    href="/register"
                    className="hover:text-primary hover:underline"
                  >
                    Create account
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <p className="mt-8 border-t border-violet-200 pt-4 text-sm text-slate-600">
          © {new Date().getFullYear()} <strong>Shikhon.</strong> All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
