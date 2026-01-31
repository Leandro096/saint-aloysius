import Link from "next/link";
import { Icon } from "@iconify/react";
import { parishInfo } from "@/lib/mock-data";

const footerLinks = {
  quickLinks: [
    { name: "Mass Schedule", href: "/mass-schedule" },
    { name: "Parish Calendar", href: "/calendar" },
    { name: "Bulletins", href: "/bulletins" },
    { name: "Contact Us", href: "/contact" },
  ],
  faith: [
    { name: "Sacraments", href: "/faith/sacraments" },
    { name: "Adult Faith Formation", href: "/faith" },
    { name: "Religious Education", href: "/faith/religious-education" },
    { name: "RCIA", href: "/faith/rcia" },
  ],
  parish: [
    { name: "About Us", href: "/about" },
    { name: "Our Staff", href: "/our-parish" },
    { name: "Ministries", href: "/our-parish/ministries" },
    { name: "Saint Aloysius School", href: "/our-parish/school" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Parish Info */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                <span className="font-serif text-lg font-bold text-accent-foreground">
                  SA
                </span>
              </div>
              <div>
                <p className="font-serif text-lg font-semibold">
                  {parishInfo.name}
                </p>
                <p className="text-xs text-primary-foreground/70">
                  {parishInfo.tagline}
                </p>
              </div>
            </div>
            <div className="space-y-2 text-sm text-primary-foreground/80">
              <p className="flex items-start gap-2">
                <Icon icon="mdi:map-pin" className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {parishInfo.address}
                  <br />
                  {parishInfo.city}, {parishInfo.state} {parishInfo.zip}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Icon icon="mdi:phone" className="h-4 w-4 shrink-0" />
                {parishInfo.phone}
              </p>
              <p className="flex items-center gap-2">
                <Icon icon="mdi:email" className="h-4 w-4 shrink-0" />
                {parishInfo.email}
              </p>
            </div>
            <div className="mt-4 flex gap-4">
              <a
                href={parishInfo.socialMedia.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 transition-colors hover:text-accent"
              >
                <Icon icon="mdi:facebook" className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a
                href={parishInfo.socialMedia.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 transition-colors hover:text-accent"
              >
                <Icon icon="mdi:youtube" className="h-5 w-5" />
                <span className="sr-only">YouTube</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Faith */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">
              Faith & Sacraments
            </h3>
            <ul className="space-y-2">
              {footerLinks.faith.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Parish */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">
              Our Parish
            </h3>
            <ul className="space-y-2">
              {footerLinks.parish.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>
            &copy; {new Date().getFullYear()} {parishInfo.name}. All rights
            reserved.
          </p>
          <p className="mt-1">Office Hours: {parishInfo.officeHours}</p>
        </div>
      </div>
    </footer>
  );
}
