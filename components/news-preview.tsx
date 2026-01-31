import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { news } from "@/lib/mock-data";
import { Icon } from "@iconify/react";

export function NewsPreview() {
  const latestNews = news.slice(0, 3);

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              Parish News & Announcements
            </h2>
            <p className="mt-2 font-sans text-lg text-muted-foreground">
              Stay connected with what&apos;s happening at Saint Aloysius
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/news">
              All News
              <Icon icon="mdi:chevron-right" className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {latestNews.map((item) => (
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
  );
}
