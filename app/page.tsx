import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { ProductHighlights } from "@/components/product-highlights"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <ProductHighlights />
      </main>
      <Footer />
    </div>
  )
}
