import { Geist } from "next/font/google";

const geist = Geist({ subsets: ["latin"] });

export default function CoursesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${geist.className} min-h-[calc(100dvh-5rem)]`}>
      {children}
    </div>
  );
}
