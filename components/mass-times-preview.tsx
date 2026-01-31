import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { massTimes, confessionTimes, adorationTimes } from "@/lib/mock-data";
import { Icon } from "@iconify/react";

export function MassTimesPreview() {
  const sundayMasses = massTimes.filter((m) => m.day === "Sunday");
  const weekdayMass = massTimes.find((m) => m.day === "Monday - Friday");
  const saturdayMass = massTimes.find((m) => m.day === "Saturday" && m.special);

  return (
    <section className="bg-secondary py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              Mass Schedule
            </h2>
            <p className="mt-2 font-sans text-lg text-muted-foreground">
              All are welcome to join us in celebrating the Holy Eucharist
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/mass-schedule">
              Full Schedule
              <Icon icon="mdi:chevron-right" className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Sunday Masses */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-serif">
                <Icon icon="mdi:clock" className="h-5 w-5 text-accent" />
                Sunday Masses
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {sundayMasses.map((mass) => (
                <div key={mass.id} className="flex justify-between text-sm">
                  <span className="font-sans text-foreground">{mass.time}</span>
                  <span className="font-sans text-muted-foreground">
                    {mass.language}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Weekday & Saturday */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-serif">
                <Icon icon="mdi:clock" className="h-5 w-5 text-accent" />
                Daily Mass
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {weekdayMass && (
                <div className="flex justify-between text-sm">
                  <span className="font-sans text-foreground">
                    {weekdayMass.day}
                  </span>
                  <span className="font-sans text-muted-foreground">
                    {weekdayMass.time}
                  </span>
                </div>
              )}
              {saturdayMass && (
                <div className="flex justify-between text-sm">
                  <span className="font-sans text-foreground">
                    Saturday Vigil
                  </span>
                  <span className="font-sans text-muted-foreground">
                    {saturdayMass.time}
                  </span>
                </div>
              )}
              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground">
                  Location: {weekdayMass?.location}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Confession & Adoration */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-serif">
                <Icon icon="mdi:clock" className="h-5 w-5 text-accent" />
                Confession & Adoration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="mb-2 text-sm font-medium text-foreground">
                  Confession
                </p>
                {confessionTimes.map((time, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="font-sans text-muted-foreground">
                      {time.day}
                    </span>
                    <span className="font-sans text-muted-foreground">
                      {time.time}
                    </span>
                  </div>
                ))}
              </div>
              <div>
                <p className="mb-2 text-sm font-medium text-foreground">
                  Adoration
                </p>
                {adorationTimes.map((time, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="font-sans text-muted-foreground">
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
  );
}
