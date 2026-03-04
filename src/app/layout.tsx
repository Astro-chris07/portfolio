import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Christeen K Denny | Portfolio",
  description:
    "Cloud · AI · Software Engineering — Personal portfolio of Christeen K Denny, Computer Science student at VIT Vellore.",
  keywords: [
    "Christeen K Denny",
    "Portfolio",
    "Cloud Computing",
    "AI",
    "Machine Learning",
    "Software Engineer",
    "Next.js",
    "Azure",
  ],
  authors: [{ name: "Christeen K Denny" }],
  openGraph: {
    title: "Christeen K Denny | Portfolio",
    description: "Cloud · AI · Software Engineering",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased bg-[#050505] text-white overflow-x-hidden`}
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
