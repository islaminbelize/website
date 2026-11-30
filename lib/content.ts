// Reads the site's content from files in the repository's /content folder.
//
//   content/articles/<slug>.md   one article per file (front matter + Markdown)
//   content/news/<slug>.md       one news item per file
//   content/categories.json      the list of categories
//   content/videos.json          video entries shown on the Articles page
//   content/galleries.json       photo galleries
//
// Everything is read while the site is being built, so a change to any of
// these files shows up after the next deployment.

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type {
  Article,
  Category,
  ContentAsset,
  Gallery,
  NewsItem,
  Video,
} from "@/types/content";

const CONTENT_DIR = path.join(process.cwd(), "content");

function asset(url: unknown, title = ""): ContentAsset | undefined {
  if (typeof url !== "string" || !url) return undefined;
  return { sys: { id: url }, fields: { title, file: { url } } };
}

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, file), "utf8")) as T;
}

const byTitle = (a: { fields: { title: string } }, b: { fields: { title: string } }) =>
  a.fields.title.localeCompare(b.fields.title, "en", { sensitivity: "base" });

/** Newest first; undated items last; same-day ties A-Z by title. */
const byNewest = (
  a: { fields: { publishDate: string; title: string } },
  b: { fields: { publishDate: string; title: string } },
) => {
  const ta = Date.parse(a.fields.publishDate);
  const tb = Date.parse(b.fields.publishDate);
  if (Number.isNaN(ta) !== Number.isNaN(tb)) return Number.isNaN(ta) ? 1 : -1;
  if (!Number.isNaN(ta) && ta !== tb) return tb - ta;
  return byTitle(a, b);
};

let cache: {
  categories: Category[];
  articles: Article[];
  news: NewsItem[];
  videos: Video[];
  galleries: Gallery[];
} | null = null;

function load() {
  if (cache) return cache;

  const categories: Category[] = readJson<any[]>("categories.json")
    .map((c) => ({
      sys: { id: c.slug },
      fields: {
        title: c.title,
        slug: c.slug,
        description: c.description,
        catimage: asset(c.image, c.title),
        showInNavbar: c.showInNavbar === true,
        showInTopic: c.showInTopic === true,
      },
    }))
    .sort(byTitle);
  const categoryByTitle = new Map(categories.map((c) => [c.fields.title, c]));

  const readDocs = (folder: string) => {
    const dir = path.join(CONTENT_DIR, folder);
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir)
      .filter((name) => name.endsWith(".md"))
      .map((name) => {
        const { data, content } = matter(fs.readFileSync(path.join(dir, name), "utf8"));
        const slug = name.replace(/\.md$/, "");
        const date = data.publishDate;
        return {
          sys: { id: `${folder}/${slug}` },
          fields: {
            title: String(data.title ?? slug),
            slug,
            excerpt: String(data.excerpt ?? ""),
            thumbnail: asset(data.thumbnail, String(data.title ?? "")),
            body: content,
            // Categories are listed by title; unknown titles are ignored.
            category: (Array.isArray(data.categories) ? data.categories : [])
              .map((title: string) => categoryByTitle.get(title))
              .filter((c: Category | undefined): c is Category => Boolean(c)),
            publishDate:
              date instanceof Date ? date.toISOString() : (date as string),
            author: data.author ? String(data.author) : undefined,
            featuredOnHomepage: data.featuredOnHomepage === true,
            showInQuranDropdown: data.showInQuranDropdown === true,
            showInHistorySection: data.showInHistorySection === true,
          },
        };
      });
  };

  const videos: Video[] = readJson<any[]>("videos.json")
    .map((v) => ({
      sys: { id: `video/${v.youtubeUrl}` },
      fields: {
        title: v.title,
        description: v.description,
        thumbnail: asset(v.thumbnail, v.title),
        youtubeUrl: v.youtubeUrl,
        publishDate: v.publishDate,
      },
    }))
    .sort(byNewest);

  const galleries: Gallery[] = readJson<any[]>("galleries.json").map((g) => ({
    sys: { id: g.slug },
    fields: {
      title: g.title,
      slug: g.slug,
      images: (g.images as string[])
        .map((url) => asset(url, g.title))
        .filter((a): a is ContentAsset => Boolean(a)),
    },
  }));

  cache = {
    categories,
    articles: (readDocs("articles") as Article[]).sort(byNewest),
    news: (readDocs("news") as NewsItem[]).sort(byNewest),
    videos,
    galleries,
  };
  return cache;
}

export async function getCategories(): Promise<Category[]> {
  return load().categories;
}

export async function getTopicCategories(): Promise<Category[]> {
  return load().categories.filter((c) => c.fields.showInTopic);
}

export async function getArticles(): Promise<Article[]> {
  return load().articles;
}

export async function getVideos(): Promise<Video[]> {
  return load().videos;
}

export async function getNews(): Promise<NewsItem[]> {
  return load().news;
}

export async function getArticleBySlug(
  slug: string,
): Promise<Article | NewsItem | null> {
  const { articles, news } = load();
  return (
    articles.find((a) => a.fields.slug === slug) ??
    news.find((n) => n.fields.slug === slug) ??
    null
  );
}

export async function getRecentArticles(limit: number = 3): Promise<Article[]> {
  return load()
    .articles.filter((a) => a.fields.featuredOnHomepage)
    .slice(0, limit);
}

export async function getQuranArticles(): Promise<Article[]> {
  return load()
    .articles.filter((a) => a.fields.showInQuranDropdown)
    .sort(byTitle);
}

export async function getHistoryArticles(): Promise<Article[]> {
  return load()
    .articles.filter((a) => a.fields.showInHistorySection)
    .sort(byTitle)
    .slice(0, 4);
}

export async function getArticlesByCategoryId(
  categoryId: string,
): Promise<Article[]> {
  return load()
    .articles.filter((a) =>
      a.fields.category.some((c) => c.sys.id === categoryId),
    )
    .sort(byTitle);
}

export async function getNavbarCategories(): Promise<
  (Category & { articles: Article[] })[]
> {
  const navbar = load().categories.filter((c) => c.fields.showInNavbar);
  return Promise.all(
    navbar.map(async (cat) => ({
      ...cat,
      articles: await getArticlesByCategoryId(cat.sys.id),
    })),
  );
}

export async function getGalleryBySlug(slug: string): Promise<Gallery | null> {
  return load().galleries.find((g) => g.fields.slug === slug) ?? null;
}
