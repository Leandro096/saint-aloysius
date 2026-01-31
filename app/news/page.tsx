import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { news } from "@/lib/mock-data";
import { Icon } from "@iconify/react";

export const metadata = {
  title: "News & Announcements | Saint Aloysius Catholic Parish",
  description:
    "Stay updated with the latest news, announcements, and stories from Saint Aloysius Parish.",
};

export default function NewsPage() {
  // Sort by date descending
  const sortedNews = [...news].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  const featuredNews = sortedNews[0];
  const otherNews = sortedNews.slice(1);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">
              Stay Informed
            </p>
            <h1 className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl">
              News & Announcements
            </h1>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-lg text-primary-foreground/80">
              The latest updates, stories, and announcements from our parish
              community.
            </p>
          </div>
        </section>

        {/* Featured Article */}
        {featuredNews && (
          <section className="py-16 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 lg:px-8">
              <Link href={`/news/${featuredNews.id}`}>
                <Card className="group overflow-hidden border-border transition-shadow hover:shadow-xl">
                  <div className="grid gap-0 lg:grid-cols-2">
                    <div className="relative aspect-video lg:aspect-auto lg:min-h-[400px]">
                      <Image
                        src={featuredNews.image || "/placeholder.svg"}
                        alt={featuredNews.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute left-4 top-4">
                        <span className="rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground">
                          Featured
                        </span>
                      </div>
                    </div>
                    <CardContent className="flex flex-col justify-center p-8 lg:p-12">
                      <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                        <Icon icon="mdi:calendar" className="h-4 w-4" />
                        {new Date(featuredNews.date).toLocaleDateString(
                          "en-US",
                          {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          },
                        )}
                        <span className="ml-2 rounded-full bg-secondary px-2 py-0.5 text-xs">
                          {featuredNews.category}
                        </span>
                      </div>
                      <h2 className="font-serif text-2xl font-bold text-foreground transition-colors group-hover:text-accent md:text-3xl">
                        {featuredNews.title}
                      </h2>
                      <p className="mt-4 font-sans text-muted-foreground">
                        {featuredNews.excerpt}
                      </p>
                      <div className="mt-6">
                        <span className="inline-flex items-center font-sans text-sm font-medium text-accent">
                          Read More{" "}
                          <Icon
                            icon="mdi:chevron-right"
                            className="ml-1 h-4 w-4"
                          />
                        </span>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </Link>
            </div>
          </section>
        )}

        {/* Other News */}
        <section className="bg-secondary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <h2 className="mb-12 font-serif text-2xl font-bold text-foreground">
              More News
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {otherNews.map((item) => (
                <Link key={item.id} href={`/news/${item.id}`}>
                  <Card className="group h-full overflow-hidden border-border bg-card transition-all hover:shadow-lg">
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute left-4 top-4">
                        <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                          {item.category}
                        </span>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
                        <Icon icon="mdi:calendar" className="h-4 w-4" />
                        {new Date(item.date).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>
                      <h3 className="mb-2 font-serif text-xl font-semibold text-foreground transition-colors group-hover:text-accent">
                        {item.title}
                      </h3>
                      <p className="font-sans text-sm text-muted-foreground line-clamp-2">
                        {item.excerpt}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              Stay Connected
            </h2>
            <p className="mt-4 font-sans text-muted-foreground">
              Follow us on social media or check our weekly bulletin for the
              latest parish updates.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Button asChild variant="outline">
                <Link href="/bulletins">View Bulletins</Link>
              </Button>
              <Button
                asChild
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <Link href="/contact">Subscribe to Updates</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
