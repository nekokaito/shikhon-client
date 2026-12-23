import type { Metadata } from "next";
import { Courgette, Geist_Mono, Lato, Quicksand } from "next/font/google";
import GoogleAuthProvider from "@/context/GoogleAuthProvider";
import AuthProvider from "@/context/AuthContext";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const lato = Lato({
  variable: "--font-lato",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

const courgette = Courgette({
  variable: "--font-courgette",
  weight: "400",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shikhon — Learn Without Limits",
  description: "Discover courses and build your skills.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lato.variable} ${quicksand.variable} ${courgette.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <GoogleAuthProvider>
          <AuthProvider>
            {children}
            <Toaster position="top-right" richColors />
          </AuthProvider>
        </GoogleAuthProvider>
      </body>
    </html>
  );
}
