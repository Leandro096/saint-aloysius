import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";

export const metadata = {
  title: "About Us | Saint Aloysius Catholic Parish",
  description:
    "Learn about Saint Aloysius Catholic Parish, serving the Pottstown community since 1856. Our history, mission, and patron saint.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative min-h-[50vh] overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/beautiful-catholic-church-interior.jpg"
              alt="Saint Aloysius Church"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-primary/80" />
          </div>
          <div className="relative mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center px-4 py-20 text-center lg:px-8">
            <div>
              <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">
                Our Story
              </p>
              <h1 className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl lg:text-6xl">
                About Saint Aloysius
              </h1>
              <p className="mx-auto mt-4 max-w-2xl font-serif text-xl italic text-primary-foreground/80">
                Serving our community in faith since 1856
              </p>
            </div>
          </div>
        </section>

        {/* Our Patron Saint */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-lg">
                <Image
                  src="/saint-aloysius-gonzaga-painting-with-lily-young-je.jpg"
                  alt="Saint Aloysius Gonzaga"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">
                  Our Patron Saint
                </p>
                <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
                  Saint Aloysius Gonzaga
                </h2>
                <p className="mt-2 font-sans text-lg text-muted-foreground">
                  1568 - 1591 • Feast Day: June 21
                </p>
                <div className="mt-6 space-y-4 font-sans leading-relaxed text-muted-foreground">
                  <p>
                    Saint Aloysius Gonzaga was an Italian aristocrat who became
                    a member of the Society of Jesus (Jesuits). Born into wealth
                    and nobility, he renounced his inheritance to pursue a life
                    of holiness and service to others.
                  </p>
                  <p>
                    Known for his purity, piety, and devotion to caring for the
                    sick, Aloysius died at age 23 while ministering to victims
                    of a plague epidemic in Rome. He is the patron saint of
                    youth, students, and those suffering from AIDS.
                  </p>
                  <p>
                    He is often depicted holding a lily, symbolizing his purity,
                    and wearing the black cassock and white surplice of a Jesuit
                    scholastic.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our History */}
        <section className="bg-secondary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mb-12 text-center">
              <Icon
                icon="mdi:history"
                className="mx-auto h-10 w-10 text-accent"
              />
              <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
                Our History
              </h2>
            </div>
            <div className="mx-auto max-w-4xl space-y-6 font-sans text-lg leading-relaxed text-muted-foreground">
              <p>
                Saint Aloysius Parish was founded in 1856 to serve the growing
                Catholic community in Pottstown, Pennsylvania. For over 165
                years, our parish has been a cornerstone of faith, community,
                and service in the region.
              </p>
              <p>
                The current church building, a beautiful example of sacred
                architecture, has witnessed countless baptisms, weddings,
                funerals, and daily celebrations of the Holy Eucharist. It
                stands as a testament to the faith of generations of
                parishioners who have called Saint Aloysius home.
              </p>
              <p>
                Our parish school, established to provide Catholic education to
                the children of our community, continues to form young minds and
                hearts in the faith, preparing them to be witnesses of the
                Gospel in the world.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
                Our Mission & Values
              </h2>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <Card className="border-border text-center">
                <CardContent className="p-8">
                  <Icon
                    icon="mdi:church"
                    className="mx-auto h-12 w-12 text-accent"
                  />
                  <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
                    Worship
                  </h3>
                  <p className="mt-2 font-sans text-muted-foreground">
                    Celebrating the sacred liturgy with reverence and joy,
                    drawing all people closer to Christ through the sacraments.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border text-center">
                <CardContent className="p-8">
                  <Icon
                    icon="mdi:account-group"
                    className="mx-auto h-12 w-12 text-accent"
                  />
                  <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
                    Community
                  </h3>
                  <p className="mt-2 font-sans text-muted-foreground">
                    Building a welcoming family of faith where all are invited
                    to grow in relationship with God and one another.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border text-center">
                <CardContent className="p-8">
                  <Icon
                    icon="mdi:hand-heart"
                    className="mx-auto h-12 w-12 text-accent"
                  />
                  <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
                    Service
                  </h3>
                  <p className="mt-2 font-sans text-muted-foreground">
                    Living the Gospel by serving those in need, following
                    Christ&apos;s example of love and compassion.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary py-16">
          <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-primary-foreground">
              Join Our Parish Family
            </h2>
            <p className="mt-4 font-sans text-lg text-primary-foreground/80">
              We welcome you to become part of our faith community. Register
              today and join us on our journey of faith.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button
                asChild
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <Link href="/contact?type=register">Register Now</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
              >
                <Link href="/our-parish">Meet Our Staff</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
