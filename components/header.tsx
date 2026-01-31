"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  {
    name: "Faith",
    href: "/faith",
    children: [
      { name: "Adult Faith Formation", href: "/faith" },
      { name: "Sacraments", href: "/faith/sacraments" },
      { name: "RCIA", href: "/faith/rcia" },
    ],
  },
  {
    name: "Our Parish",
    href: "/our-parish",
    children: [
      { name: "Staff", href: "/our-parish" },
      { name: "Ministries", href: "/our-parish/ministries" },
      { name: "School", href: "/our-parish/school" },
    ],
  },
  { name: "Mass Schedule", href: "/mass-schedule" },
  { name: "Calendar", href: "/calendar" },
  { name: "Giving", href: "/giving" },
  { name: "News", href: "/news" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary">
            <span className="font-serif text-xl font-bold text-primary-foreground">
              SA
            </span>
          </div>
          <div className="hidden sm:block">
            <p className="font-serif text-lg font-semibold leading-tight text-foreground">
              Saint Aloysius
            </p>
            <p className="text-xs tracking-wider text-muted-foreground">
              CATHOLIC PARISH
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:items-center lg:gap-1">
          {navigation.map((item) =>
            item.children ? (
              <DropdownMenu key={item.name}>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center gap-1 font-sans text-sm"
                  >
                    {item.name}
                    <Icon icon="mdi:chevron-down" className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {item.children.map((child) => (
                    <DropdownMenuItem key={child.name} asChild>
                      <Link href={child.href}>{child.name}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className="px-3 py-2 font-sans text-sm text-foreground transition-colors hover:text-accent"
              >
                {item.name}
              </Link>
            ),
          )}
        </div>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <Button
            asChild
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <Link href="/giving">Support Our Parish</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="sr-only">Open menu</span>
          {mobileMenuOpen ? (
            <Icon icon="mdi:close" className="h-6 w-6 text-foreground" />
          ) : (
            <Icon icon="mdi:menu" className="h-6 w-6 text-foreground" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={cn("lg:hidden", mobileMenuOpen ? "block" : "hidden")}>
        <div className="space-y-1 border-t border-border px-4 py-4">
          {navigation.map((item) => (
            <div key={item.name}>
              <Link
                href={item.href}
                className="block rounded-md px-3 py-2 font-sans text-base text-foreground hover:bg-secondary"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
              {item.children && (
                <div className="ml-4 space-y-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.name}
                      href={child.href}
                      className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-secondary"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {child.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-4">
            <Button
              asChild
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Link href="/giving">Support Our Parish</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
