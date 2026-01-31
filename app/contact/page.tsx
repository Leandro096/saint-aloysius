import { Suspense } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ContactForm } from "@/components/contact-form";
import { PrayerRequestForm } from "@/components/prayer-request-form";
import { parishInfo } from "@/lib/mock-data";
import { Icon } from "@iconify/react";

export const metadata = {
  title: "Contact Us | Saint Aloysius Catholic Parish",
  description:
    "Get in touch with Saint Aloysius Parish. Find our address, phone, email, and office hours.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">
              Get in Touch
            </p>
            <h1 className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl">
              Contact Us
            </h1>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-lg text-primary-foreground/80">
              We&apos;d love to hear from you. Reach out with questions, prayer
              requests, or to learn more about our parish.
            </p>
          </div>
        </section>

        {/* Contact Info & Forms */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-3">
              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="mb-6 font-serif text-2xl font-bold text-foreground">
                    Parish Information
                  </h2>

                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary">
                        <Icon
                          icon="mdi:map-marker"
                          className="h-5 w-5 text-accent"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Address</p>
                        <p className="font-sans text-muted-foreground">
                          {parishInfo.address}
                          <br />
                          {parishInfo.city}, {parishInfo.state} {parishInfo.zip}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary">
                        <Icon
                          icon="mdi:phone"
                          className="h-5 w-5 text-accent"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Phone</p>
                        <p className="font-sans text-muted-foreground">
                          {parishInfo.phone}
                        </p>
                        <p className="font-sans text-sm text-muted-foreground">
                          Fax: {parishInfo.fax}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary">
                        <Icon
                          icon="mdi:email"
                          className="h-5 w-5 text-accent"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Email</p>
                        <a
                          href={`mailto:${parishInfo.email}`}
                          className="font-sans text-accent hover:underline"
                        >
                          {parishInfo.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary">
                        <Icon
                          icon="mdi:clock-outline"
                          className="h-5 w-5 text-accent"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">
                          Office Hours
                        </p>
                        <p className="font-sans text-muted-foreground">
                          {parishInfo.officeHours}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Media */}
                <div>
                  <h3 className="mb-4 font-serif text-lg font-semibold text-foreground">
                    Connect With Us
                  </h3>
                  <div className="flex gap-4">
                    <a
                      href={parishInfo.socialMedia.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      <Icon icon="mdi:facebook" className="h-5 w-5" />
                      <span className="sr-only">Facebook</span>
                    </a>
                    <a
                      href={parishInfo.socialMedia.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      <Icon icon="mdi:youtube" className="h-5 w-5" />
                      <span className="sr-only">YouTube</span>
                    </a>
                  </div>
                </div>

                {/* Map */}
                <div className="overflow-hidden rounded-lg border border-border">
                  <iframe
                    src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(`${parishInfo.address}, ${parishInfo.city}, ${parishInfo.state} ${parishInfo.zip}`)}`}
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Parish Location"
                  />
                </div>
              </div>

              {/* Forms */}
              <div className="space-y-8 lg:col-span-2">
                <Suspense fallback={<div>Loading...</div>}>
                  <ContactForm />
                </Suspense>
                <PrayerRequestForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
