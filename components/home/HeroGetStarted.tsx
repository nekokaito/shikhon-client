"use client";

import { ArrowUpRight } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import useAuth from "@/hooks/useAuth";

const className =
  "mt-8 h-12 gap-3 rounded-full px-5 font-bold shadow-lg shadow-violet-200";

export default function HeroGetStarted() {
  const { user, loading } = useAuth();
  const content = (
    <>
      Get started
      <span className="grid size-7 place-items-center rounded-full bg-white text-primary">
        <ArrowUpRight aria-hidden="true" className="size-4" />
      </span>
    </>
  );

  return loading ? (
    <Button size="lg" className={className} disabled>
      {content}
    </Button>
  ) : (
    <ButtonLink
      href={user ? "/courses" : "/register"}
      size="lg"
      className={className}
    >
      {content}
    </ButtonLink>
  );
}
