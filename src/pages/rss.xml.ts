import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";
import { disclaimer, profile } from "@/data/profile";

export async function GET(context: APIContext) {
  const posts = (await getCollection("blog", ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: "Amitesh Ray — Finance, Risk and Automation",
    description:
      "Essays and notes on finance, credit risk, valuation, operations and automation.",
    site: context.site ?? new URL(profile.website),
    customData: `
      <language>en-in</language>
      <copyright>${new Date().getFullYear()} Amitesh Ray</copyright>
      <description>${disclaimer}</description>
    `,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
      categories: [post.data.category, ...post.data.tags]
    }))
  });
}
