export const metadata = {
  title: "About Byron Nemeth | Guitarist, Composer & Author",
  description: "Get to know Las Vegas guitarist Byron Nemeth, from his recording and touring history to NAMM, press interviews and The Zen of Guitar.",
  alternates: { canonical: "/bio" },
  openGraph: {
    title: "About Byron Nemeth | Guitarist, Composer & Author",
    description: "Get to know Las Vegas guitarist Byron Nemeth, from his recording and touring history to NAMM, press interviews and The Zen of Guitar.",
    url: "/bio",
    siteName: "Byron Nemeth",
    type: "website",
    images: [{ url: "/Biography5.jpg", width: 1787, height: 675, alt: "Byron Nemeth with a white guitar in front of a colorful mural" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function Layout({ children }) {
  return children;
}
