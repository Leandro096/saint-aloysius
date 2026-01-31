import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { sacraments } from "@/lib/mock-data"
import { Icon } from '@iconify/react';
import Link from "next/link"

export const metadata = {
  title: "Sacraments | Saint Aloysius Catholic Parish",
  description:
    "Learn about the seven sacraments at Saint Aloysius Parish: Baptism, Communion, Confirmation, Reconciliation, Marriage, Anointing of the Sick, and Holy Orders.",
}

export default function SacramentsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">
              Encounters with Christ
            </p>
            <h1 className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl">The Sacraments</h1>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-lg text-primary-foreground/80">
              The seven sacraments are efficacious signs of grace, instituted by Christ and entrusted to the Church, by
              which divine life is dispensed to us.
            </p>
          </div>
        </section>

        {/* Sacraments Grid */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {sacraments.map((sacrament) => (
                <Card key={sacrament.id} className="flex flex-col border-border transition-shadow hover:shadow-lg">
                  <CardHeader className="bg-secondary">
                    <CardTitle className="font-serif text-xl">{sacrament.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col p-6">
                    <p className="mb-4 flex-1 font-sans text-sm text-muted-foreground">{sacrament.description}</p>

                    <div className="mb-4">
                      <p className="mb-2 text-sm font-semibold text-foreground">Requirements:</p>
                      <ul className="space-y-1">
                        {sacrament.requirements.map((req, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <Icon icon="mdi:check-circle" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto rounded-lg bg-secondary p-3">
                      <p className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Icon icon="mdi:phone" className="h-4 w-4 text-accent" />
                        {sacrament.contactInfo}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-secondary py-16">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-foreground">Ready to Begin Your Sacramental Journey?</h2>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-muted-foreground">
              Contact our parish office to learn more about sacramental preparation or to schedule a meeting with one of
              our priests.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/faith/rcia">Learn About RCIA</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
