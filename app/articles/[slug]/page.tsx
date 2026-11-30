import { Calendar, Clock, User, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  getArticleBySlug,
  getArticles,
  getNews,
} from "@/lib/content";
import ShareButton from "./ShareButton";
import ArticleBody from "@/components/ArticleBody";

// Only the articles and news items that exist in /content are pages;
// any other address under /articles is a 404.
export const dynamicParams = false;

// Generate static params for all articles and news
export async function generateStaticParams() {
  const [articles, news] = await Promise.all([
    getArticles(),
    getNews(),
  ]);
  
  const allItems = [
    ...articles.map((a) => ({ slug: a.fields.slug })),
    ...news.map((n) => ({ slug: n.fields.slug })),
  ];

  return allItems;
}

export default async function ArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const slug = params.slug;

  const article = await getArticleBySlug(slug);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Article Not Found
          </h1>
          <Link href="/articles">
            <Button className="bg-teal-600 hover:bg-teal-700">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Articles
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // Extract article data
  const articleData = {
    title: article.fields.title,
    excerpt: article.fields.excerpt,
    category: article.fields.category?.[0]?.fields?.title || "Uncategorized",
    image: article.fields.thumbnail?.fields?.file?.url
      ? article.fields.thumbnail.fields.file.url
      : "https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&w=1200",
    date: article.fields.publishDate,
    readTime: "5 min read",
    author: article.fields.author || "Islamic Scholar",
    content: article.fields.body,
  };

  // Related articles (fetch all and filter by category)
  const allArticles = await getArticles();
  const relatedArticles = allArticles
    .filter(
      (a) =>
        a.sys.id !== article.sys.id &&
        a.fields.category?.[0]?.fields?.title === articleData.category,
    )
    .slice(0, 3)
    .map((a) => ({
      id: a.sys.id,
      slug: a.fields.slug,
      title: a.fields.title,
      excerpt: a.fields.excerpt,
      image: a.fields.thumbnail?.fields?.file?.url
        ? a.fields.thumbnail.fields.file.url
        : "https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&w=800",
      readTime: "5 min read",
    }));

  return (
    <>
      {/* Hero Section with Featured Image */}
      <section className="relative min-h-[450px] bg-gray-900 pt-20">
        <Image
          src={articleData.image}
          alt={articleData.title}
          fill
          className="w-full h-full object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
              <Link href="/articles">
                <Button
                  variant="ghost"
                  className="text-white hover:bg-white/20 w-fit"
                >
                  <ArrowLeft className="mr-2 w-4 h-4" />
                  Back to Articles
                </Button>
              </Link>
              <span className="bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-medium w-fit">
                {articleData.category}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              {articleData.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-white/90">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span>{articleData.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>
                  {new Date(articleData.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{articleData.readTime}</span>
              </div>
              <ShareButton title={articleData.title} />
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Article Body */}
          <div
            className="prose prose-lg max-w-none
              prose-headings:text-gray-900 prose-headings:font-bold
              prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4
              prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6
              prose-a:text-teal-600 prose-a:no-underline hover:prose-a:underline"
          >
            <ArticleBody markdown={articleData.content} />
          </div>

          {/* Author Bio */}
          <div className="mt-12 p-6 bg-gray-50 rounded-lg border">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {articleData.author.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  About {articleData.author}
                </h3>
                <p className="text-gray-700">
                  A dedicated Islamic scholar and educator committed to sharing
                  knowledge and promoting understanding of Islam.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map((relatedArticle) => (
                <Link
                  key={relatedArticle.id}
                  href={`/articles/${relatedArticle.slug}`}
                >
                  <Card className="h-full hover:shadow-xl transition-all duration-300 cursor-pointer group">
                    <div className="aspect-video relative overflow-hidden">
                      <Image
                        src={relatedArticle.image}
                        alt={relatedArticle.title}
                        fill
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
                        {relatedArticle.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4">
                        {relatedArticle.excerpt}
                      </p>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock className="w-4 h-4" />
                        <span>{relatedArticle.readTime}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
