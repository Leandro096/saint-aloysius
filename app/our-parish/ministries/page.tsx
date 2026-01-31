import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ministries } from "@/lib/mock-data";
import { Icon } from "@iconify/react";

export const metadata = {
  title: "Ministries | Saint Aloysius Catholic Parish",
  description:
    "Explore the ministries at Saint Aloysius Parish. Get involved and serve in our faith community.",
};

export default function MinistriesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">
              Get Involved
            </p>
            <h1 className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl">
              Parish Ministries
            </h1>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-lg text-primary-foreground/80">
              Discover the many ways you can serve God and our community through
              our parish ministries.
            </p>
          </div>
        </section>

        {/* Ministries Grid */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {ministries.map((ministry) => (
                <Card
                  key={ministry.id}
                  className="overflow-hidden border-border transition-shadow hover:shadow-lg"
                >
                  <div className="relative aspect-video">
                    <Image
                      src={ministry.image || "/placeholder.svg"}
                      alt={ministry.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-semibold text-foreground">
                      {ministry.name}
                    </h3>
                    <p className="mt-2 font-sans text-sm text-muted-foreground">
                      {ministry.description}
                    </p>
                    <div className="mt-4 space-y-2">
                      {ministry.meetingTime && (
                        <p className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Icon
                            icon="mdi:clock"
                            className="h-4 w-4 text-accent"
                          />
                          {ministry.meetingTime}
                        </p>
                      )}
                      <a
                        href={`mailto:${ministry.contact}`}
                        className="flex items-center gap-2 text-sm text-accent hover:underline"
                      >
                        <Icon icon="mdi:email" className="h-4 w-4" />
                        {ministry.contact}
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Volunteer CTA */}
        <section className="bg-secondary py-16">
          <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              Ready to Serve?
            </h2>
            <p className="mt-4 font-sans text-muted-foreground">
              Contact us to learn more about volunteer opportunities and how you
              can get involved in parish life.
            </p>
            <Button
              asChild
              className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Link href="/contact?type=ministry">
                Contact Us About Ministries
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
