import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { staff } from "@/lib/mock-data";
import { Icon } from "@iconify/react";

export const metadata = {
  title: "Our Parish | Saint Aloysius Catholic Parish",
  description:
    "Meet the staff and clergy of Saint Aloysius Parish. Learn about our ministries and parish school.",
};

export default function OurParishPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">
              Our Community
            </p>
            <h1 className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl">
              Our Parish
            </h1>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-lg text-primary-foreground/80">
              Meet the dedicated clergy and staff who serve our faith community.
            </p>
          </div>
        </section>

        {/* Staff Grid */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="font-serif text-3xl font-bold text-foreground">
                Our Staff
              </h2>
              <p className="mt-4 font-sans text-lg text-muted-foreground">
                Serving you with faith and dedication
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {staff.map((member) => (
                <Card key={member.id} className="overflow-hidden border-border">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-semibold text-foreground">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {member.title}
                    </p>
                    <div className="mt-4 space-y-2">
                      <a
                        href={`mailto:${member.email}`}
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent"
                      >
                        <Icon icon="mdi:email" className="h-4 w-4" />
                        {member.email}
                      </a>
                      {member.phone && (
                        <p className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Icon icon="mdi:phone" className="h-4 w-4" />
                          {member.phone}
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Ministries & School Links */}
        <section className="bg-secondary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2">
              {/* Ministries */}
              <Card className="border-border bg-card">
                <CardContent className="p-8">
                  <Icon
                    icon="mdi:account-group"
                    className="h-12 w-12 text-accent"
                  />
                  <h3 className="mt-4 font-serif text-2xl font-bold text-foreground">
                    Ministries
                  </h3>
                  <p className="mt-2 font-sans text-muted-foreground">
                    Discover the many ways you can get involved and serve in our
                    parish community. From liturgical ministries to outreach
                    programs, there&apos;s a place for everyone.
                  </p>
                  <Button
                    asChild
                    className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    <Link href="/our-parish/ministries">
                      Explore Ministries
                      <Icon icon="mdi:chevron-right" className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              {/* School */}
              <Card className="border-border bg-card">
                <CardContent className="p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
                    <span className="font-serif text-xl font-bold text-accent-foreground">
                      SA
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-bold text-foreground">
                    Saint Aloysius School
                  </h3>
                  <p className="mt-2 font-sans text-muted-foreground">
                    Have faith in your child&apos;s future. Our parish school
                    provides excellent Catholic education from Pre-K through 8th
                    grade.
                  </p>
                  <Button
                    asChild
                    className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    <Link href="/our-parish/school">
                      Learn About Our School
                      <Icon icon="mdi:chevron-right" className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
