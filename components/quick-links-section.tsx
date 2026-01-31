import Link from "next/link";
import { Icon } from "@iconify/react";
import { Card, CardContent } from "@/components/ui/card";

const quickLinks = [
  {
    title: "Mass Schedule",
    description: "Join us for daily and weekend Masses",
    icon: "mdi:clock",
    href: "/mass-schedule",
  },
  {
    title: "Parish Calendar",
    description: "Upcoming events and activities",
    icon: "mdi:calendar",
    href: "/calendar",
  },
  {
    title: "Weekly Bulletin",
    description: "Stay updated with parish news",
    icon: "mdi:book-open",
    href: "/bulletins",
  },
  {
    title: "Give Online",
    description: "Support our parish mission",
    icon: "mdi:heart",
    href: "/giving",
  },
  {
    title: "Ministries",
    description: "Get involved in parish life",
    icon: "mdi:account-group",
    href: "/our-parish/ministries",
  },
  {
    title: "Parish School",
    description: "Faith in your child's future",
    icon: "mdi:school",
    href: "/our-parish/school",
  },
];

export function QuickLinksSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
            Welcome Home
          </h2>
          <p className="mt-4 font-sans text-lg text-muted-foreground">
            Find what you need to grow in faith and connect with our community
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((link) => (
            <Link key={link.title} href={link.href}>
              <Card className="group h-full border-border bg-card transition-all hover:border-accent hover:shadow-lg">
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary transition-colors group-hover:bg-accent">
                    <Icon
                      icon={link.icon}
                      className="h-6 w-6 text-foreground transition-colors group-hover:text-accent-foreground"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-foreground">
                      {link.title}
                    </h3>
                    <p className="mt-1 font-sans text-sm text-muted-foreground">
                      {link.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
