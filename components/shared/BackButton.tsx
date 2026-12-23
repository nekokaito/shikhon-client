"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { hasPreviousPage } from "@/lib/navigation";

export default function BackButton() {
  const router = useRouter();

  function goBack() {
    if (hasPreviousPage(window)) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  return (
    <Button type="button" onClick={goBack} className="h-11 rounded-full px-5">
      <ArrowLeft aria-hidden="true" className="size-4" />
      Go back
    </Button>
  );
}
