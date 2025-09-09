import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-[70vh] sm:min-h-[80vh] lg:min-h-[85vh] flex items-center justify-center bg-gradient-to-b from-card to-background">
      <div className="absolute inset-0 bg-[url('/beautiful-farm-landscape-with-green-fields-and-bar.jpg')] bg-cover bg-center opacity-10"></div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground mb-4 sm:mb-6 text-balance leading-tight">
          Welcome to <span className="text-primary">Jemimah Farms</span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl lg:text-2xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl lg:max-w-3xl mx-auto text-pretty leading-relaxed">
          Premium quality poultry and catfish, raised with care and dedication. Fresh, natural, and sustainably farmed
          for your family's table.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center max-w-md sm:max-w-none mx-auto">
          <Button asChild size="lg" className="text-base sm:text-lg px-6 sm:px-8 w-full sm:w-auto min-h-[48px]">
            <Link href="/products">Explore Our Products</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="text-base sm:text-lg px-6 sm:px-8 bg-transparent w-full sm:w-auto min-h-[48px]"
          >
            <Link href="/about">Learn About Us</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
