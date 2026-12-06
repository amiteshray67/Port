import { getCollection } from "astro:content";
import type { APIContext } from "astro";
import { staticIndex } from "@/data/searchIndex";
import { withBase } from "@/lib/url";

export async function GET(_context: APIContext): Promise<Response> {
  const posts = await getCollection("blog", ({ data }) => !data.draft);

  const blogItems = posts.map((post) => ({
    code: "POST",
    title: post.data.title,
    href: withBase(`/blog/${post.id}/`),
    desc: post.data.description,
    keywords: [
      post.data.category,
      ...post.data.tags,
      "blog",
      "article",
      "post"
    ]
  }));

  const output = [
    ...staticIndex.map((item) => ({
      ...item,
      href: withBase(item.href)
    })),
    ...blogItems
  ];

  return new Response(JSON.stringify(output), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600"
    }
  });
}
