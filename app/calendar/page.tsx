import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ParishCalendar } from "@/components/parish-calendar"
import { UpcomingEvents } from "@/components/upcoming-events"

export const metadata = {
  title: "Parish Calendar | Saint Aloysius Catholic Parish",
  description: "View upcoming events, activities, and important dates at Saint Aloysius Catholic Parish.",
}

export default function CalendarPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">Stay Connected</p>
            <h1 className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl">Parish Calendar</h1>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-lg text-primary-foreground/80">
              Find upcoming Masses, events, meetings, and activities at Saint Aloysius Parish.
            </p>
          </div>
        </section>

        {/* Calendar & Events */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <ParishCalendar />
              </div>
              <div>
                <UpcomingEvents />
              </div>
            </div>
          </div>
        </section>

        {/* Google Calendar Embed Info */}
        <section className="bg-secondary py-12">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <h3 className="font-serif text-xl font-semibold text-foreground">Add to Your Calendar</h3>
            <p className="mt-2 font-sans text-muted-foreground">
              Subscribe to our Google Calendar to stay updated with all parish events.
            </p>
            <a
              href="#"
              className="mt-4 inline-block rounded-md bg-accent px-6 py-2 font-sans text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
            >
              Subscribe to Calendar
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
