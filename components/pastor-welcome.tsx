import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { staff } from "@/lib/mock-data"

export function PastorWelcome() {
  const pastor = staff.find((s) => s.title === "Pastor")

  if (!pastor) return null

  return (
    <section className="bg-primary py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-lg lg:order-2">
            <Image src={pastor.image || "/placeholder.svg"} alt={pastor.name} fill className="object-cover" />
            <div className="absolute inset-0 rounded-lg ring-4 ring-accent/30" />
          </div>

          {/* Content */}
          <div className="lg:order-1">
            <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">From Our Pastor</p>
            <h2 className="font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
              Welcome to Saint Aloysius
            </h2>
            <div className="mt-6 space-y-4 font-sans text-primary-foreground/90">
              <p className="leading-relaxed">Dear Friends in Christ,</p>
              <p className="leading-relaxed">
                It is my joy to welcome you to Saint Aloysius Catholic Parish. Whether you are a long-time parishioner,
                a visitor, or someone exploring the Catholic faith, you have found a spiritual home here.
              </p>
              <p className="leading-relaxed">
                For over 165 years, our parish has been a beacon of faith, hope, and love in Pottstown. We continue this
                legacy through our vibrant liturgies, faith formation programs, and service to those in need.
              </p>
              <p className="leading-relaxed italic">May God bless you and your families.</p>
            </div>
            <div className="mt-6">
              <p className="font-serif text-lg font-semibold text-primary-foreground">{pastor.name}</p>
              <p className="text-sm text-primary-foreground/70">{pastor.title}</p>
            </div>
            <div className="mt-8">
              <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/about">Learn About Our Parish</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
