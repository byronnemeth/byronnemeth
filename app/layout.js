import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata = {
  metadataBase: new URL("https://www.byronnemeth.com"),
  title: "Byron Nemeth — Guitarist · Author · AI Entrepreneur",
  description: "Music, live booking, in-home guitar lessons in Las Vegas, The Zen of Guitar books and web development from Byron Nemeth.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Byron Nemeth — Guitarist · Author · AI Entrepreneur",
    description: "Music, live booking, in-home guitar lessons in Las Vegas, The Zen of Guitar books and web development from Byron Nemeth.",
    url: "/",
    siteName: "Byron Nemeth",
    type: "website",
    images: [{ url: "/Biography5.jpg", width: 1787, height: 675, alt: "Byron Nemeth with a white guitar in front of a colorful mural" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.variable} style={{ fontFamily: "var(--font-inter), sans-serif", margin: 0, padding: 0, backgroundColor: "#080808" }}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
