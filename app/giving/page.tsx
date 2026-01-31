import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { eitcInfo, parishInfo } from "@/lib/mock-data"
import { Icon } from '@iconify/react';
import Link from "next/link"

export const metadata = {
  title: "Giving | Saint Aloysius Catholic Parish",
  description:
    "Support Saint Aloysius Parish through online giving, EITC tax credits, and other donation opportunities.",
}

const givingOptions = [
  {
    title: "Weekly Offertory",
    description: "Support our parish's daily operations, ministries, and outreach programs.",
    icon: "mdi:heart",
  },
  {
    title: "Building Fund",
    description: "Help maintain and improve our beautiful church and parish facilities.",
    icon: "mdi:building",
  },
  {
    title: "School Scholarship",
    description: "Provide tuition assistance to families in need at Saint Aloysius School.",
    icon: "mdi:graduation-cap",
  },
  {
    title: "Special Collections",
    description: "Support specific causes throughout the liturgical year.",
    icon: "mdi:currency-usd",
  },
]

export default function GivingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">
              Stewardship & Support
            </p>
            <h1 className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl">Ways to Give</h1>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-lg text-primary-foreground/80">
              Your generous support enables us to continue our mission of worship, education, and service to our
              community.
            </p>
          </div>
        </section>

        {/* Giving Options */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="font-serif text-3xl font-bold text-foreground">Support Our Mission</h2>
              <p className="mt-4 font-sans text-lg text-muted-foreground">
                There are many ways to support Saint Aloysius Parish
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {givingOptions.map((option) => (
                <Card key={option.title} className="border-border text-center transition-shadow hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent">
                      <Icon icon={option.icon} className="h-7 w-7 text-accent-foreground" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-foreground">{option.title}</h3>
                    <p className="mt-2 font-sans text-sm text-muted-foreground">{option.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Online Giving */}
        <section className="bg-secondary py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground">Online Giving</h2>
            <p className="mt-4 font-sans text-lg text-muted-foreground">
              Make a one-time gift or set up recurring donations through our secure online giving platform.
            </p>
            <div className="mt-8 rounded-lg bg-card p-8 shadow-sm">
              <p className="font-sans text-muted-foreground">
                Online giving is a convenient, secure way to support Saint Aloysius Parish. You can give from anywhere,
                anytime, and your gift is recorded automatically for tax purposes.
              </p>
              <Button asChild className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
                <a href="#" target="_blank" rel="noopener noreferrer">
                  Give Online Now
                  <Icon icon="mdi:arrow-right" className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* EITC Section */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">
                  Tax Credit Program
                </p>
                <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">{eitcInfo.title}</h2>
                <p className="mt-4 font-sans text-lg leading-relaxed text-muted-foreground">{eitcInfo.description}</p>

                <div className="mt-8 space-y-4">
                  <div className="rounded-lg bg-secondary p-4">
                    <h4 className="font-serif font-semibold text-foreground">For Individuals</h4>
                    <p className="mt-1 font-sans text-sm text-muted-foreground">{eitcInfo.individualBenefit}</p>
                  </div>
                  <div className="rounded-lg bg-secondary p-4">
                    <h4 className="font-serif font-semibold text-foreground">For Businesses</h4>
                    <p className="mt-1 font-sans text-sm text-muted-foreground">{eitcInfo.businessBenefit}</p>
                  </div>
                </div>
              </div>

              <Card className="border-2 border-accent">
                <CardHeader className="bg-accent/10">
                  <CardTitle className="text-center font-serif text-2xl">Your Impact</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-center">
                    <div>
                      <p className="font-serif text-5xl font-bold text-accent">$100</p>
                      <p className="mt-1 font-sans text-sm text-muted-foreground">Your Effective Cost</p>
                    </div>
                    <div className="flex items-center justify-center">
                      <Icon icon="mdi:arrow-right" className="h-8 w-8 text-accent" />
                    </div>
                    <div>
                      <p className="font-serif text-5xl font-bold text-foreground">$1,000</p>
                      <p className="mt-1 font-sans text-sm text-muted-foreground">Student Scholarship</p>
                    </div>
                    <div className="border-t border-border pt-6">
                      <p className="font-sans text-sm text-muted-foreground">{eitcInfo.impact}</p>
                    </div>
                    <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                      <a href={eitcInfo.formUrl} target="_blank" rel="noopener noreferrer">
                        Download EITC Form
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Other Ways to Give */}
        <section className="bg-primary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <h2 className="mb-12 text-center font-serif text-3xl font-bold text-primary-foreground">
              Other Ways to Give
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-0 bg-primary-foreground/10">
                <CardContent className="p-6 text-center">
                  <h3 className="font-serif text-lg font-semibold text-primary-foreground">Mail a Check</h3>
                  <p className="mt-2 font-sans text-sm text-primary-foreground/80">
                    {parishInfo.name}
                    <br />
                    {parishInfo.address}
                    <br />
                    {parishInfo.city}, {parishInfo.state} {parishInfo.zip}
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 bg-primary-foreground/10">
                <CardContent className="p-6 text-center">
                  <h3 className="font-serif text-lg font-semibold text-primary-foreground">In-Person</h3>
                  <p className="mt-2 font-sans text-sm text-primary-foreground/80">
                    Drop your donation in the collection basket during Mass or visit the parish office during business
                    hours.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 bg-primary-foreground/10">
                <CardContent className="p-6 text-center">
                  <h3 className="font-serif text-lg font-semibold text-primary-foreground">Planned Giving</h3>
                  <p className="mt-2 font-sans text-sm text-primary-foreground/80">
                    Consider including Saint Aloysius Parish in your estate planning. Contact the parish office for more
                    information.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Thank You */}
        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
            <Icon icon="mdi:heart" className="mx-auto h-12 w-12 text-accent" />
            <h2 className="mt-4 font-serif text-2xl font-bold text-foreground">Thank You for Your Generosity</h2>
            <p className="mt-4 font-sans text-muted-foreground">
              Your gifts make it possible for us to celebrate the sacraments, educate our children, care for those in
              need, and maintain our beautiful parish. May God bless you for your generosity.
            </p>
            <Button asChild variant="outline" className="mt-6 bg-transparent">
              <Link href="/contact">Questions? Contact Us</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
