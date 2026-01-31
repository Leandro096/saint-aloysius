import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

export function HeroSection() {
  return (
    <section className="relative min-h-[80vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/placeholder.svg?height=1080&width=1920"
          alt="Saint Aloysius Church Interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex min-h-[80vh] max-w-7xl items-center px-4 py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 font-sans text-sm font-medium uppercase tracking-widest text-accent">
            Welcome to
          </p>
          <h1 className="font-serif text-5xl font-bold leading-tight text-primary-foreground md:text-6xl lg:text-7xl">
            Saint Aloysius
            <span className="block text-accent">Catholic Parish</span>
          </h1>
          <p className="mt-2 font-serif text-lg italic text-primary-foreground/80">
            Serving our community in faith since 1856
          </p>
          <p className="mt-6 max-w-lg font-sans text-lg leading-relaxed text-primary-foreground/90">
            Join our vibrant faith community for Mass, sacraments, fellowship,
            and spiritual growth. All are welcome in the house of the Lord.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Link href="/mass-schedule">
                Mass Times
                <Icon icon="mdi:chevron-right" className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
