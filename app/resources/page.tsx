import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { resources } from "@/lib/mock-data";
import { Icon } from "@iconify/react";
import Link from "next/link";

export const metadata = {
  title: "Resources | Saint Aloysius Catholic Parish",
  description:
    "Catholic resources for faith formation, Scripture study, and spiritual support from Saint Aloysius Parish.",
};

const getCategoryIcon = (category: string) => {
  const icons: Record<string, string> = {
    "Faith Formation": "mdi:book-open-page-variant",
    Scripture: "mdi:cross",
    Support: "mdi:heart",
  };
  return icons[category] || "mdi:help-circle";
};

export default function ResourcesPage() {
  // Group resources by category
  const groupedResources = resources.reduce(
    (acc, resource) => {
      if (!acc[resource.category]) {
        acc[resource.category] = [];
      }
      acc[resource.category].push(resource);
      return acc;
    },
    {} as Record<string, typeof resources>,
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">
              Faith & Learning
            </p>
            <h1 className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl">
              Resources
            </h1>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-lg text-primary-foreground/80">
              Helpful resources for your faith journey, from Scripture study to
              spiritual support.
            </p>
          </div>
        </section>

        {/* Resources by Category */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="space-y-16">
              {Object.entries(groupedResources).map(
                ([category, categoryResources]) => {
                  const iconName = getCategoryIcon(category);
                  return (
                    <div key={category}>
                      <div className="mb-8 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                          <Icon
                            icon={iconName}
                            className="h-5 w-5 text-accent-foreground"
                          />
                        </div>
                        <h2 className="font-serif text-2xl font-bold text-foreground">
                          {category}
                        </h2>
                      </div>
                      <div className="grid gap-6 md:grid-cols-2">
                        {categoryResources.map((resource) => (
                          <Card
                            key={resource.id}
                            className="border-border transition-shadow hover:shadow-lg"
                          >
                            <CardHeader>
                              <CardTitle className="font-serif text-lg">
                                {resource.title}
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <p className="mb-4 font-sans text-sm text-muted-foreground">
                                {resource.description}
                              </p>
                              <Button asChild variant="outline" size="sm">
                                <a
                                  href={resource.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  Visit Resource
                                  <Icon
                                    icon="mdi:open-in-new"
                                    className="ml-2 h-4 w-4"
                                  />
                                </a>
                              </Button>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  );
                },
              )}
            </div>
          </div>
        </section>

        {/* Be Encouraged Feature */}
        <section className="bg-secondary py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
            <Icon
              icon="mdi:heart"
              className="mx-auto h-12 w-12 text-accent"
            />
            <h2 className="mt-4 font-serif text-3xl font-bold text-foreground">
              Be Encouraged
            </h2>
            <p className="mt-4 font-sans text-lg text-muted-foreground">
              Catholic support for mental health from the Archdiocese of
              Philadelphia. Resources to assist with healing, accompaniment, and
              flourishing.
            </p>
            <p className="mt-4 font-sans text-muted-foreground">
              The website offers links to find Catholic clinicians, local crisis
              response phone numbers, and ministries that can assist with
              recovery and healing.
            </p>
            <Button
              asChild
              className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <a
                href="https://archphila.org/support"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Be Encouraged
                <Icon icon="mdi:open-in-new" className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </section>

        {/* More Resources CTA */}
        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              Looking for Something Else?
            </h2>
            <p className="mt-4 font-sans text-muted-foreground">
              Can&apos;t find what you&apos;re looking for? Contact our parish
              office and we&apos;ll be happy to help.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Button asChild variant="outline">
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/faith">Faith Formation</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
