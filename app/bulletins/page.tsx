import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { bulletins } from "@/lib/mock-data";
import { Icon } from "@iconify/react";

export const metadata = {
  title: "Parish Bulletins | Saint Aloysius Catholic Parish",
  description:
    "View and download weekly parish bulletins from Saint Aloysius Catholic Parish.",
};

export default function BulletinsPage() {
  // Group bulletins by date
  const groupedBulletins = bulletins.reduce(
    (acc, bulletin) => {
      if (!acc[bulletin.date]) {
        acc[bulletin.date] = [];
      }
      acc[bulletin.date].push(bulletin);
      return acc;
    },
    {} as Record<string, typeof bulletins>,
  );

  const sortedDates = Object.keys(groupedBulletins).sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime(),
  );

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
              Parish Bulletins
            </h1>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-lg text-primary-foreground/80">
              Download our weekly bulletins to stay updated on parish news,
              announcements, and upcoming events.
            </p>
          </div>
        </section>

        {/* Bulletins List */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-4 lg:px-8">
            <div className="space-y-8">
              {sortedDates.map((date) => (
                <div key={date}>
                  <div className="mb-4 flex items-center gap-2">
                    <Icon
                      icon="mdi:calendar"
                      className="h-5 w-5 text-accent"
                    />
                    <h2 className="font-serif text-xl font-semibold text-foreground">
                      {new Date(date).toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </h2>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {groupedBulletins[date].map((bulletin) => (
                      <Card key={bulletin.id} className="border-border">
                        <CardContent className="flex items-center justify-between p-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                              <Icon
                                icon="mdi:file-document"
                                className="h-5 w-5 text-accent"
                              />
                            </div>
                            <div>
                              <p className="font-serif font-semibold text-foreground">
                                {bulletin.language} Bulletin
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {bulletin.title}
                              </p>
                            </div>
                          </div>
                          <Button asChild variant="outline" size="sm">
                            <a
                              href={bulletin.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Icon
                                icon="mdi:download"
                                className="mr-2 h-4 w-4"
                              />
                              PDF
                            </a>
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Archive Links */}
            <div className="mt-16 rounded-lg bg-secondary p-8 text-center">
              <h3 className="font-serif text-xl font-semibold text-foreground">
                Bulletin Archives
              </h3>
              <p className="mt-2 font-sans text-muted-foreground">
                Looking for older bulletins? Browse our complete archive by
                year.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {["2026", "2025", "2024", "2023", "2022", "2021"].map(
                  (year) => (
                    <Button key={year} variant="outline" size="sm">
                      {year}
                    </Button>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
