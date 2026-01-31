import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { news } from "@/lib/mock-data";
import { Icon } from "@iconify/react";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const article = news.find((n) => n.id === id);
  if (!article) return { title: "Article Not Found" };

  return {
    title: `${article.title} | Saint Aloysius Catholic Parish`,
    description: article.excerpt,
  };
}

export default async function NewsArticlePage({ params }: PageProps) {
  const { id } = await params;
  const article = news.find((n) => n.id === id);

  if (!article) {
    notFound();
  }

  // Get related articles
  const relatedArticles = news
    .filter((n) => n.id !== id && n.category === article.category)
    .slice(0, 2);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Image */}
        <section className="relative h-[40vh] min-h-[300px] overflow-hidden lg:h-[50vh]">
          <Image
            src={article.image || "/placeholder.svg"}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="mx-auto max-w-4xl">
              <span className="mb-4 inline-block rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground">
                {article.category}
              </span>
              <h1 className="font-serif text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
                {article.title}
              </h1>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-4xl px-4 lg:px-8">
            {/* Meta */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-8">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Icon icon="mdi:calendar" className="h-5 w-5" />
                <span className="font-sans">
                  {new Date(article.date).toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Share:</span>
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <Icon icon="mdi:facebook" className="h-4 w-4" />
                  <span className="sr-only">Share on Facebook</span>
                </button>
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <Icon icon="mdi:twitter" className="h-4 w-4" />
                  <span className="sr-only">Share on Twitter</span>
                </button>
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <Icon icon="mdi:link-variant" className="h-4 w-4" />
                  <span className="sr-only">Copy link</span>
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <p className="lead font-sans text-xl leading-relaxed text-foreground">
                {article.excerpt}
              </p>
              <p className="font-sans leading-relaxed text-muted-foreground">
                {article.content}
              </p>
              {/* Additional placeholder content for a fuller article */}
              <p className="font-sans leading-relaxed text-muted-foreground">
                We invite all parishioners to participate in this wonderful
                opportunity for spiritual growth and community building. Whether
                you are a long-time member of Saint Aloysius or new to our
                parish, you are welcome to join us.
              </p>
              <p className="font-sans leading-relaxed text-muted-foreground">
                For more information, please contact the parish office or visit
                our events calendar. We look forward to seeing you!
              </p>
            </div>

            {/* Back Link */}
            <div className="mt-12 border-t border-border pt-8">
              <Button asChild variant="outline">
                <Link href="/news">
                  <Icon icon="mdi:arrow-left" className="mr-2 h-4 w-4" />
                  Back to News
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="bg-secondary py-16">
            <div className="mx-auto max-w-7xl px-4 lg:px-8">
              <h2 className="mb-8 font-serif text-2xl font-bold text-foreground">
                Related Articles
              </h2>
              <div className="grid gap-8 md:grid-cols-2">
                {relatedArticles.map((related) => (
                  <Link key={related.id} href={`/news/${related.id}`}>
                    <div className="group flex gap-4 rounded-lg bg-card p-4 transition-shadow hover:shadow-md">
                      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src={related.image || "/placeholder.svg"}
                          alt={related.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          {new Date(related.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                        <h3 className="mt-1 font-serif font-semibold text-foreground transition-colors group-hover:text-accent line-clamp-2">
                          {related.title}
                        </h3>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
