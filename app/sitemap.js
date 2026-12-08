export default function sitemap() {
  const site = "https://www.byronnemeth.com";
  return ["/", "/bio", "/booking", "/discography", "/tech"].map((path) => ({
    url: `${site}${path}`,
  }));
}
