// Latest posts from the Superblog feed (served publicly at www.sellercircle.in/blog).
const FEED_URL = "https://sellercircleblog.superblog.click/rss.xml";

const decode = (s) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .trim();

const tag = (block, name) => {
  const m = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : "";
};

export async function getLatestPosts(limit = 3) {
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
    return items
      .map((item) => {
        const link = tag(item, "link");
        const img = (item.match(/<enclosure[^>]*url=['"]([^'"]+)['"]/) || [])[1];
        let href = "";
        try {
          href = new URL(link).pathname; // e.g. /blog/my-post
        } catch {}
        return {
          title: tag(item, "title"),
          description: tag(item, "description"),
          category: tag(item, "category"),
          date: tag(item, "pubDate"),
          image: img && img.startsWith("https://") ? img : "",
          href,
        };
      })
      .filter((p) => p.title && p.href)
      .slice(0, limit);
  } catch {
    return [];
  }
}
