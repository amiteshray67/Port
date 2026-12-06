export type SubstackPost = {
  title: string;
  link: string;
  pubDate: string;
  description: string;
};

function decodeEntities(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCharCode(Number(n)));
}

function stripHtml(value: string): string {
  return decodeEntities(value)
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tag(item: string, name: string): string {
  const match = item.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${name}>`, "i"));
  return match ? decodeEntities(match[1]).trim() : "";
}

export async function getSubstackPosts(
  publicationUrl: string,
  limit = 4
): Promise<SubstackPost[]> {
  if (!publicationUrl || publicationUrl.includes("YOURNAME")) return [];

  const publication = publicationUrl.replace(/\/+$/, "");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8_000);

  try {
    const response = await fetch(`${publication}/feed`, {
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml"
      },
      signal: controller.signal
    });

    if (!response.ok) return [];

    const xml = await response.text();
    const items = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? [];

    return items.slice(0, limit).flatMap((item) => {
      const title = stripHtml(tag(item, "title"));
      const link = stripHtml(tag(item, "link"));
      const rawDate = stripHtml(tag(item, "pubDate"));
      const description = stripHtml(
        tag(item, "description") || tag(item, "content:encoded")
      );

      if (!title || !/^https?:\/\//i.test(link)) return [];

      const date = new Date(rawDate);
      const pubDate = Number.isNaN(date.getTime())
        ? rawDate
        : date.toISOString();

      return [{
        title,
        link,
        pubDate,
        description: description.slice(0, 180)
      }];
    });
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}
