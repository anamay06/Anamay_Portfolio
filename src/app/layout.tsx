import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackgroundGlow } from "@/components/BackgroundGlow";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anamay Shukla | Software Engineer & AWS/AI Certified Portfolio",
  description:
    "Official portfolio of Anamay Shukla — Computer Science & Information Technology student at KIET Group of Institutions (8.8 CGPA), 3x AWS Certified Practitioner & CloudOps, Full-Stack Developer & IoT Smart Home innovator.",
  keywords: [
    "Anamay Shukla",
    "Anamay Shukla Portfolio",
    "KIET Group of Institutions",
    "Software Engineer",
    "AWS Certified Cloud Practitioner",
    "AWS Certified AI Practitioner",
    "AWS CloudOps Associate",
    "Syncora Smart Home",
    "AIM Productivity Tool",
    "HelpCall App",
    "Full Stack Developer",
  ],
  authors: [{ name: "Anamay Shukla", url: "https://github.com" }],
  openGraph: {
    title: "Anamay Shukla | Software Engineer & AWS/AI Certified Portfolio",
    description:
      "Full-Stack Web & IoT Software Engineer portfolio featuring projects, AWS certifications, leadership, and experience.",
    url: "https://anamay-shukla.vercel.app",
    siteName: "Anamay Shukla Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} font-sans bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-200`}
      >
        <ThemeProvider>
          <ScrollProgress />
          <CustomCursor />
          <BackgroundGlow />
          <div className="relative z-10 flex flex-col min-h-screen">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
