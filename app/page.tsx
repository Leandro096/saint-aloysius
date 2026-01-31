import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { QuickLinksSection } from "@/components/quick-links-section"
import { MassTimesPreview } from "@/components/mass-times-preview"
import { NewsPreview } from "@/components/news-preview"
import { PastorWelcome } from "@/components/pastor-welcome"
import { CTASection } from "@/components/cta-section"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <QuickLinksSection />
        <MassTimesPreview />
        <PastorWelcome />
        <NewsPreview />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
