import { Suspense } from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense fallback={<div className="h-20" aria-hidden="true" />}>
        <Navbar />
      </Suspense>

      <main className="flex-1">{children}</main>

      <Footer />
    </>
  );
}
