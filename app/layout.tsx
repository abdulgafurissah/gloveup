import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { SessionProvider } from "@/components/providers/SessionProvider";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "GloveUp | Elite MMA & Fitness",
    template: "%s | GloveUp",
  },
  description: "The premier combat sports facility. Muay Thai, Boxing, BJJ, and Conditioning classes for all levels.",
  keywords: ["MMA", "Boxing", "BJJ", "Muay Thai", "Gym", "Fitness", "Training", "Self Defense"],
  authors: [{ name: "GloveUp MMA" }],
  creator: "GloveUp MMA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-background text-foreground`}
      >
        <SessionProvider>
          {children}
          <Toaster theme="dark" position="bottom-right" />
        </SessionProvider>
      </body>
    </html>
  );
}
