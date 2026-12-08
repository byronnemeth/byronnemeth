export const metadata = {
  title: "Music & Discography | Byron Nemeth",
  description: "Explore Byron Nemeth’s releases, from guitar-driven rock and instrumental singles to cinematic music, with streaming and video links.",
  alternates: { canonical: "/discography" },
  openGraph: {
    title: "Music & Discography | Byron Nemeth",
    description: "Explore Byron Nemeth’s releases, from guitar-driven rock and instrumental singles to cinematic music, with streaming and video links.",
    url: "/discography",
    siteName: "Byron Nemeth",
    type: "website",
    images: [{ url: "/digital-god.jpg", width: 800, height: 800, alt: "Cover artwork for Digital God by Byron Nemeth" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function Layout({ children }) {
  return children;
}
