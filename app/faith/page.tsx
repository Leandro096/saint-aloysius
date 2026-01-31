import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Icon } from '@iconify/react';

export const metadata = {
  title: "Adult Faith Formation | Saint Aloysius Catholic Parish",
  description:
    "Grow in your faith through our adult formation programs, Bible studies, and spiritual resources at Saint Aloysius Parish.",
}

const programs = [
  {
    title: "Bible Study",
    description: "Weekly Scripture study groups exploring the richness of God's Word together.",
    icon: "mdi:book-open",
    schedule: "Tuesdays at 7:00 PM",
  },
  {
    title: "RCIA",
    description: "Journey of faith for those interested in becoming Catholic or completing their sacraments.",
    icon: "mdi:heart",
    schedule: "Sundays after 9:00 AM Mass",
    href: "/faith/rcia",
  },
  {
    title: "Small Faith Groups",
    description: "Intimate gatherings for prayer, reflection, and spiritual support.",
    icon: "mdi:account-group",
    schedule: "Various times",
  },
  {
    title: "Religious Education",
    description: "Faith formation for children and youth from Pre-K through Confirmation.",
    icon: "mdi:graduation-cap",
    schedule: "Sundays 10:15 AM - 11:15 AM",
  },
]

export default function FaithPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">Grow in Faith</p>
            <h1 className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl">Adult Faith Formation</h1>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-lg text-primary-foreground/80">
              Cultivate a deep and loving relationship with God through prayer, study, and fellowship.
            </p>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
            <div className="relative">
              <div className="absolute -left-4 top-0 text-6xl font-serif text-accent/20">&ldquo;</div>
              <blockquote className="relative font-serif text-xl italic leading-relaxed text-foreground md:text-2xl">
                The Adult Faith Formation Program at Saint Aloysius Parish empowers the adults of our faith community to
                cultivate a deep and loving relationship with God and to live as witnesses of the Gospel of
                Christ&apos;s mercy and love.
              </blockquote>
              <p className="mt-6 font-sans text-muted-foreground">
                We fulfill this mission through prayer, study, and fellowship.
              </p>
            </div>
          </div>
        </section>

        {/* Programs Grid */}
        <section className="bg-secondary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">Our Programs</h2>
              <p className="mt-4 font-sans text-lg text-muted-foreground">
                Explore opportunities to deepen your faith and connect with others
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {programs.map((program) => (
                <Card key={program.title} className="border-border bg-card transition-shadow hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent">
                        <Icon icon={program.icon} className="h-6 w-6 text-accent-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif text-xl font-semibold text-foreground">{program.title}</h3>
                        <p className="mt-2 font-sans text-muted-foreground">{program.description}</p>
                        <p className="mt-3 text-sm font-medium text-accent">{program.schedule}</p>
                        {program.href && (
                          <Button asChild variant="link" className="mt-2 h-auto p-0 text-accent">
                            <Link href={program.href}>
                              Learn More <Icon icon="mdi:chevron-right" className="ml-1 h-4 w-4" />
                            </Link>
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FORMED Section */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="relative aspect-video overflow-hidden rounded-lg">
                <Image
                  src="/catholic-family-watching-movie.jpg"
                  alt="Family watching FORMED content"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">
                  Free Resource
                </p>
                <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">FORMED</h2>
                <p className="mt-4 font-sans text-lg leading-relaxed text-muted-foreground">
                  We are excited to offer FORMED to our entire parish for free! With award-winning studies, inspiring
                  audio content, movies, e-books, and family-friendly programming, there is something for everyone.
                </p>
                <div className="mt-6 space-y-3 font-sans text-muted-foreground">
                  <p>
                    <strong className="text-foreground">To register:</strong>
                  </p>
                  <ol className="list-inside list-decimal space-y-2 pl-4">
                    <li>Visit signup.formed.org</li>
                    <li>Enter our parish zip code or name</li>
                    <li>Create your free account</li>
                  </ol>
                </div>
                <div className="mt-8">
                  <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <a href="https://signup.formed.org" target="_blank" rel="noopener noreferrer">
                      Sign Up for FORMED
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sacraments CTA */}
        <section className="bg-primary py-16">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-primary-foreground">The Sacraments</h2>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-lg text-primary-foreground/80">
              The seven sacraments are encounters with Christ that give us grace and strengthen our faith journey.
            </p>
            <Button asChild className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/faith/sacraments">
                Learn About Sacraments
                <Icon icon="mdi:chevron-right" className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
