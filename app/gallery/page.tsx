"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { galleryImages } from "@/lib/mock-data"
import { Icon } from '@iconify/react';
import { cn } from "@/lib/utils"

const categories = ["All", "Church", "Liturgy", "Community", "Sacraments", "Outreach", "Youth", "Music"]

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [lightboxImage, setLightboxImage] = useState<(typeof galleryImages)[0] | null>(null)

  const filteredImages =
    selectedCategory === "All" ? galleryImages : galleryImages.filter((img) => img.category === selectedCategory)

  const currentIndex = lightboxImage ? filteredImages.findIndex((img) => img.id === lightboxImage.id) : -1

  const goToPrevious = () => {
    if (currentIndex > 0) {
      setLightboxImage(filteredImages[currentIndex - 1])
    }
  }

  const goToNext = () => {
    if (currentIndex < filteredImages.length - 1) {
      setLightboxImage(filteredImages[currentIndex + 1])
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <p className="mb-2 font-sans text-sm font-medium uppercase tracking-widest text-accent">Our Community</p>
            <h1 className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl">Photo Gallery</h1>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-lg text-primary-foreground/80">
              Moments of faith, fellowship, and celebration from our parish family.
            </p>
          </div>
        </section>

        {/* Category Filter */}
        <section className="border-b border-border py-6">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(selectedCategory === category && "bg-accent text-accent-foreground hover:bg-accent/90")}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            {filteredImages.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {filteredImages.map((image) => (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => setLightboxImage(image)}
                    className="group relative aspect-square overflow-hidden rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
                  >
                    <Image
                      src={image.src || "/placeholder.svg"}
                      alt={image.alt}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-primary/0 transition-colors group-hover:bg-primary/40" />
                    <div className="absolute inset-0 flex items-end p-4 opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="text-left">
                        <p className="font-serif font-semibold text-primary-foreground">{image.alt}</p>
                        <p className="text-sm text-primary-foreground/80">{image.category}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <p className="py-12 text-center text-muted-foreground">No images found in this category.</p>
            )}
          </div>
        </section>

        {/* Share Photos CTA */}
        <section className="bg-secondary py-16">
          <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-foreground">Share Your Photos</h2>
            <p className="mt-4 font-sans text-muted-foreground">
              Have photos from a parish event you&apos;d like to share? We&apos;d love to add them to our gallery!
            </p>
            <Button asChild className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
              <a href="mailto:photos@saintaloysius.net">Submit Photos</a>
            </Button>
          </div>
        </section>
      </main>
      <Footer />

      {/* Lightbox */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/95 p-4">
          {/* Close button */}
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground transition-colors hover:bg-primary-foreground/20"
          >
            <Icon icon="mdi:close" className="h-6 w-6" />
            <span className="sr-only">Close</span>
          </button>

          {/* Previous button */}
          {currentIndex > 0 && (
            <button
              type="button"
              onClick={goToPrevious}
              className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground transition-colors hover:bg-primary-foreground/20"
            >
              <Icon icon="mdi:chevron-left" className="h-8 w-8" />
              <span className="sr-only">Previous</span>
            </button>
          )}

          {/* Image */}
          <div className="relative max-h-[80vh] max-w-[90vw]">
            <Image
              src={lightboxImage.src || "/placeholder.svg"}
              alt={lightboxImage.alt}
              width={1200}
              height={800}
              className="max-h-[80vh] w-auto rounded-lg object-contain"
            />
            <div className="mt-4 text-center">
              <p className="font-serif text-lg font-semibold text-primary-foreground">{lightboxImage.alt}</p>
              <p className="text-sm text-primary-foreground/70">
                {lightboxImage.category} •{" "}
                {new Date(lightboxImage.date).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
              </p>
            </div>
          </div>

          {/* Next button */}
          {currentIndex < filteredImages.length - 1 && (
            <button
              type="button"
              onClick={goToNext}
              className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground transition-colors hover:bg-primary-foreground/20"
            >
              <Icon icon="mdi:chevron-right" className="h-8 w-8" />
              <span className="sr-only">Next</span>
            </button>
          )}
        </div>
      )}
    </div>
  )
}
