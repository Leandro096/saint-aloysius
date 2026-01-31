import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

export function CTASection() {
  return (
    <section className="bg-secondary py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Register */}
          <div className="rounded-lg bg-card p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent">
              <Icon
                icon="mdi:account-group"
                className="h-7 w-7 text-accent-foreground"
              />
            </div>
            <h3 className="mb-3 font-serif text-xl font-semibold text-foreground">
              Join Our Parish
            </h3>
            <p className="mb-6 font-sans text-sm text-muted-foreground">
              Become a registered member of our faith community and join us on
              our journey of faith.
            </p>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/contact?type=register">Register Today</Link>
            </Button>
          </div>

          {/* Give */}
          <div className="rounded-lg bg-card p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent">
              <Icon
                icon="mdi:heart"
                className="h-7 w-7 text-accent-foreground"
              />
            </div>
            <h3 className="mb-3 font-serif text-xl font-semibold text-foreground">
              Support Our Mission
            </h3>
            <p className="mb-6 font-sans text-sm text-muted-foreground">
              Your generosity helps us serve our community and spread the Gospel
              of Jesus Christ.
            </p>
            <Button
              asChild
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Link href="/giving">Give Now</Link>
            </Button>
          </div>

          {/* Prayer Request */}
          <div className="rounded-lg bg-card p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent">
              <Icon
                icon="mdi:email"
                className="h-7 w-7 text-accent-foreground"
              />
            </div>
            <h3 className="mb-3 font-serif text-xl font-semibold text-foreground">
              Prayer Requests
            </h3>
            <p className="mb-6 font-sans text-sm text-muted-foreground">
              Share your intentions with us. Our community prays together for
              all who are in need.
            </p>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/contact?type=prayer">Submit Request</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
