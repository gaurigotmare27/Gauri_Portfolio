import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/plus-jakarta-sans/300.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gauri Gotmare — Software Developer & AI/ML Portfolio",
  description:
    "Personal portfolio of Gauri Gotmare, B.Tech Computer Engineering student at St. Vincent Pallotti College of Engineering and Technology, Nagpur. Building ideas into experiences across full-stack engineering and AI/ML.",
  keywords: [
    "Gauri Gotmare",
    "Software Developer",
    "Computer Engineering",
    "AI ML Portfolio",
    "Full-Stack Developer",
    "Nagpur",
    "Next.js Portfolio",
  ],
  openGraph: {
    title: "Gauri Gotmare — Building ideas into experiences.",
    description:
      "Computer Engineering student passionate about software development, AI/ML and building technology that solves real-world problems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#040814] text-[#f2f5ff] antialiased">
        {children}
      </body>
    </html>
  );
}
