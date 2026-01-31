import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  massTimes,
  confessionTimes,
  adorationTimes,
  parishInfo,
} from "@/lib/mock-data";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Mass Schedule | Saint Aloysius Catholic Parish",
  description:
    "View Mass times, confession schedule, and adoration hours at Saint Aloysius Catholic Parish.",
};

export default function MassSchedulePage() {
  const sundayMasses = massTimes.filter((m) => m.day === "Sunday");
  const saturdayMasses = massTimes.filter((m) => m.day === "Saturday");
  const weekdayMasses = massTimes.filter(
    (m) => m.day === "Monday - Friday" || (m.day === "Saturday" && !m.special),
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">
              Join Us
            </p>
            <h1 className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl">
              Mass Schedule
            </h1>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-lg text-primary-foreground/80">
              All are welcome to join us in celebrating the Holy Eucharist. We
              offer Masses in English and Spanish.
            </p>
          </div>
        </section>

        {/* Mass Times Grid */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {/* Sunday Masses */}
              <Card className="border-2 border-accent">
                <CardHeader className="bg-accent/10">
                  <CardTitle className="flex items-center gap-2 font-serif text-xl">
                    <Icon icon="mdi:calendar" className="h-5 w-5 text-accent" />
                    Sunday Masses
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {sundayMasses.map((mass) => (
                      <div
                        key={mass.id}
                        className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0"
                      >
                        <div>
                          <p className="font-serif text-lg font-semibold text-foreground">
                            {mass.time}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {mass.location}
                          </p>
                        </div>
                        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground">
                          {mass.language}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Saturday Masses */}
              <Card className="border-border">
                <CardHeader className="bg-secondary">
                  <CardTitle className="flex items-center gap-2 font-serif text-xl">
                    <Icon icon="mdi:calendar" className="h-5 w-5 text-accent" />
                    Saturday
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {saturdayMasses.map((mass) => (
                      <div
                        key={mass.id}
                        className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0"
                      >
                        <div>
                          <p className="font-serif text-lg font-semibold text-foreground">
                            {mass.time}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {mass.location}
                          </p>
                          {mass.special && (
                            <p className="mt-1 text-xs font-medium text-accent">
                              {mass.special}
                            </p>
                          )}
                        </div>
                        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground">
                          {mass.language}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Weekday Masses */}
              <Card className="border-border">
                <CardHeader className="bg-secondary">
                  <CardTitle className="flex items-center gap-2 font-serif text-xl">
                    <Icon icon="mdi:calendar" className="h-5 w-5 text-accent" />
                    Daily Mass
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {weekdayMasses.map((mass) => (
                      <div
                        key={mass.id}
                        className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0"
                      >
                        <div>
                          <p className="font-serif text-lg font-semibold text-foreground">
                            {mass.day}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {mass.location}
                          </p>
                        </div>
                        <span className="font-sans text-lg font-medium text-foreground">
                          {mass.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Confession & Adoration */}
        <section className="bg-secondary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
                Confession & Adoration
              </h2>
              <p className="mt-4 font-sans text-lg text-muted-foreground">
                Opportunities for reconciliation and Eucharistic adoration
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {/* Confession */}
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-serif text-2xl">
                    <Icon icon="mdi:clock" className="h-6 w-6 text-accent" />
                    Sacrament of Reconciliation
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="mb-6 font-sans text-muted-foreground">
                    Experience the healing mercy of God through the Sacrament of
                    Confession. Come as you are—all are welcome.
                  </p>
                  <div className="space-y-4">
                    {confessionTimes.map((time, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-lg bg-secondary p-4"
                      >
                        <span className="font-serif font-semibold text-foreground">
                          {time.day}
                        </span>
                        <span className="font-sans text-muted-foreground">
                          {time.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Adoration */}
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-serif text-2xl">
                    <Icon icon="mdi:clock" className="h-6 w-6 text-accent" />
                    Eucharistic Adoration
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="mb-6 font-sans text-muted-foreground">
                    Spend time in prayer before the Blessed Sacrament. Adoration
                    is a powerful way to deepen your relationship with Christ.
                  </p>
                  <div className="space-y-4">
                    {adorationTimes.map((time, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-lg bg-secondary p-4"
                      >
                        <span className="font-serif font-semibold text-foreground">
                          {time.day}
                        </span>
                        <span className="font-sans text-muted-foreground">
                          {time.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Location & Watch Online */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Location */}
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-serif text-xl">
                    <Icon icon="mdi:map-pin" className="h-5 w-5 text-accent" />
                    Location
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="font-serif text-lg font-semibold text-foreground">
                    {parishInfo.name}
                  </p>
                  <p className="mt-2 font-sans text-muted-foreground">
                    {parishInfo.address}
                    <br />
                    {parishInfo.city}, {parishInfo.state} {parishInfo.zip}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-muted-foreground">
                    <Icon icon="mdi:phone" className="h-4 w-4" />
                    <span className="font-sans">{parishInfo.phone}</span>
                  </div>
                  <div className="mt-6">
                    <Button asChild variant="outline">
                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(`${parishInfo.address}, ${parishInfo.city}, ${parishInfo.state} ${parishInfo.zip}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get Directions
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Watch Online */}
              <Card className="border-border bg-primary text-primary-foreground">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-serif text-xl text-primary-foreground">
                    <Icon icon="mdi:calendar" className="h-5 w-5 text-accent" />
                    Watch Mass Online
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="font-sans text-primary-foreground/80">
                    Can&apos;t join us in person? Watch our Sunday Mass live on
                    YouTube. Subscribe to our channel for notifications.
                  </p>
                  <div className="mt-6">
                    <Button
                      asChild
                      className="bg-accent text-accent-foreground hover:bg-accent/90"
                    >
                      <a
                        href={parishInfo.socialMedia.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Watch on YouTube
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-secondary py-12">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <p className="font-sans text-lg text-muted-foreground">
              Want to see what&apos;s happening at the parish?
            </p>
            <Button
              asChild
              className="mt-4 bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Link href="/calendar">View Parish Calendar</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
