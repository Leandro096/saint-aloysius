import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Icon } from '@iconify/react';
import Link from "next/link"

export const metadata = {
  title: "RCIA | Saint Aloysius Catholic Parish",
  description:
    "Rite of Christian Initiation of Adults (RCIA) - Begin your journey into the Catholic faith at Saint Aloysius Parish.",
}

const stages = [
  {
    title: "Inquiry",
    description: "A time of exploration and questions about the Catholic faith. No commitment required.",
    icon: "mdi:book-open",
  },
  {
    title: "Catechumenate",
    description: "Deeper formation in Catholic teaching, prayer, and community life.",
    icon: "mdi:account-group",
  },
  {
    title: "Purification & Enlightenment",
    description: "Intensive spiritual preparation during Lent before receiving the sacraments.",
    icon: "mdi:heart",
  },
  {
    title: "Mystagogy",
    description: "Continued growth in faith after receiving the sacraments at Easter Vigil.",
    icon: "mdi:calendar",
  },
]

export default function RCIAPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">Journey of Faith</p>
            <h1 className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl">RCIA</h1>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-lg text-primary-foreground/80">
              Rite of Christian Initiation of Adults — Your path to becoming Catholic
            </p>
          </div>
        </section>

        {/* What is RCIA */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-4 lg:px-8">
            <h2 className="text-center font-serif text-3xl font-bold text-foreground md:text-4xl">What is RCIA?</h2>
            <div className="mt-8 space-y-4 font-sans text-lg leading-relaxed text-muted-foreground">
              <p>
                The Rite of Christian Initiation of Adults (RCIA) is the process by which adults become full members of
                the Catholic Church. Whether you are unbaptized, baptized in another Christian tradition, or a baptized
                Catholic who has not received First Communion or Confirmation, RCIA is your path.
              </p>
              <p>
                Through weekly sessions of prayer, Scripture study, and discussion, you will explore the teachings,
                traditions, and sacraments of the Catholic faith in a welcoming community of fellow seekers and
                supportive sponsors.
              </p>
            </div>
          </div>
        </section>

        {/* Who is RCIA for */}
        <section className="bg-secondary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <h2 className="mb-12 text-center font-serif text-3xl font-bold text-foreground">Who is RCIA for?</h2>
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-border bg-card">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent">
                    <Icon icon="mdi:heart" className="h-7 w-7 text-accent-foreground" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">Unbaptized Adults</h3>
                  <p className="mt-2 font-sans text-sm text-muted-foreground">
                    Those who have never been baptized in any Christian tradition and wish to receive all three
                    sacraments of initiation.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent">
                    <Icon icon="mdi:account-group" className="h-7 w-7 text-accent-foreground" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">Baptized Christians</h3>
                  <p className="mt-2 font-sans text-sm text-muted-foreground">
                    Those baptized in another Christian denomination who wish to enter into full communion with the
                    Catholic Church.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent">
                    <Icon icon="mdi:book-open" className="h-7 w-7 text-accent-foreground" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">Baptized Catholics</h3>
                  <p className="mt-2 font-sans text-sm text-muted-foreground">
                    Catholics who have not yet received First Communion and/or Confirmation and wish to complete their
                    initiation.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Journey Stages */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <h2 className="mb-12 text-center font-serif text-3xl font-bold text-foreground">The RCIA Journey</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {stages.map((stage, idx) => (
                <div key={stage.title} className="relative">
                  <div className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <span className="font-serif text-2xl font-bold">{idx + 1}</span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-foreground">{stage.title}</h3>
                    <p className="mt-2 font-sans text-sm text-muted-foreground">{stage.description}</p>
                  </div>
                  {idx < stages.length - 1 && (
                    <div className="absolute right-0 top-8 hidden h-0.5 w-full -translate-y-1/2 bg-border lg:block lg:w-1/2 lg:translate-x-1/2" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Schedule & Contact */}
        <section className="bg-primary py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-primary-foreground">Join Us</h2>
            <div className="mt-8 rounded-lg bg-primary-foreground/10 p-8">
              <div className="flex items-center justify-center gap-2 text-primary-foreground">
                <Icon icon="mdi:calendar" className="h-5 w-5 text-accent" />
                <span className="font-serif text-lg font-semibold">Sundays after 9:00 AM Mass</span>
              </div>
              <p className="mt-2 font-sans text-primary-foreground/80">Parish Hall, Room 101</p>
            </div>
            <p className="mt-8 font-sans text-lg text-primary-foreground/80">
              Sessions begin in September, but inquirers are welcome to join at any time throughout the year.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/contact?type=rcia">Contact Us About RCIA</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
