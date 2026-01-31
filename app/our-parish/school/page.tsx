import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";

export const metadata = {
  title: "Saint Aloysius School | Saint Aloysius Catholic Parish",
  description:
    "Saint Aloysius Parish School - Catholic education for Pre-K through 8th grade. Have faith in your child's future.",
};

const features = [
  {
    title: "Faith-Based Education",
    description:
      "Catholic values integrated throughout the curriculum with daily prayer and weekly Mass.",
    icon: "mdi:heart",
  },
  {
    title: "Academic Excellence",
    description:
      "Rigorous academic program preparing students for high school and beyond.",
    icon: "mdi:book-open",
  },
  {
    title: "Small Class Sizes",
    description:
      "Individual attention and personalized learning for every student.",
    icon: "mdi:account-group",
  },
  {
    title: "Full Curriculum",
    description:
      "Art, music, physical education, technology, and world language programs.",
    icon: "mdi:school",
  },
];

export default function SchoolPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative min-h-[50vh] overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/catholic-school-children-learning-classroom.jpg"
              alt="Saint Aloysius School"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-primary/80" />
          </div>
          <div className="relative mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center px-4 py-20 text-center lg:px-8">
            <div>
              <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">
                Catholic Education
              </p>
              <h1 className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl">
                Saint Aloysius School
              </h1>
              <p className="mx-auto mt-4 max-w-2xl font-serif text-xl italic text-primary-foreground/80">
                Have faith in your child&apos;s future
              </p>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Excellence in Catholic Education
            </h2>
            <p className="mt-6 font-sans text-lg leading-relaxed text-muted-foreground">
              Saint Aloysius Parish School has been forming young minds and
              hearts in the Catholic faith for generations. Our dedicated
              faculty and staff provide a nurturing environment where students
              grow academically, spiritually, and socially.
            </p>
            <p className="mt-4 font-sans text-lg leading-relaxed text-muted-foreground">
              We offer a comprehensive Pre-K through 8th grade program that
              prepares students for success in high school and life, grounded in
              Gospel values and academic excellence.
            </p>
          </div>
        </section>

        {/* Features */}
        <section className="bg-secondary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card
                  key={feature.title}
                  className="border-border bg-card text-center"
                >
                  <CardContent className="p-6">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent">
                      <Icon
                        icon={feature.icon}
                        className="h-7 w-7 text-accent-foreground"
                      />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-2 font-sans text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* EITC Callout */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Tuition Assistance Available
            </h2>
            <p className="mt-4 font-sans text-lg text-muted-foreground">
              Through the EITC (Educational Improvement Tax Credit) program, you
              can redirect your Pennsylvania tax dollars to help students attend
              Saint Aloysius School.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button
                asChild
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <Link href="/giving">Learn About EITC</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Apply for Financial Aid</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary py-16">
          <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-primary-foreground">
              Schedule a Visit
            </h2>
            <p className="mt-4 font-sans text-lg text-primary-foreground/80">
              We invite you to tour our school and see firsthand the Saint
              Aloysius difference. Contact us to schedule a visit or learn more
              about enrollment.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button
                asChild
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <a href="#" target="_blank" rel="noopener noreferrer">
                  Visit School Website
                  <Icon icon="mdi:external-link" className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
              >
                <Link href="/contact">Contact Admissions</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
