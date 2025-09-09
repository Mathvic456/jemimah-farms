import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function ProductHighlights() {
  const products = [
    {
      title: "Premium Chickens",
      description:
        "Free-range chickens raised with natural feed and plenty of space to roam. Fresh, tender, and full of flavor.",
      image: "/healthy-free-range-chickens-on-farm.jpg",
      features: ["Free-range", "Natural feed", "Hormone-free"],
    },
    {
      title: "Fresh Turkeys",
      description:
        "Farm-raised turkeys perfect for special occasions and family meals. Raised with the same care and attention as our chickens.",
      image: "/farm-raised-turkeys-in-natural-setting.jpg",
      features: ["Farm-raised", "Special occasions", "Family meals"],
    },
    {
      title: "Quality Catfish",
      description:
        "Fresh catfish from our clean, well-maintained ponds. Sustainably raised and harvested for the best taste and quality.",
      image: "/fresh-catfish-in-clean-farm-pond.jpg",
      features: ["Pond-raised", "Sustainably harvested", "Fresh daily"],
    },
  ]

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4">
            Our Premium Products
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl lg:max-w-2xl mx-auto leading-relaxed">
            Discover our range of fresh, high-quality farm products raised with care and dedication
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-[4/3] sm:aspect-video relative overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-lg sm:text-xl text-foreground">{product.title}</CardTitle>
                <CardDescription className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {product.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0">
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.features.map((feature, featureIndex) => (
                    <span
                      key={featureIndex}
                      className="px-2 sm:px-3 py-1 bg-primary/10 text-primary text-xs sm:text-sm rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <Button asChild variant="outline" className="w-full bg-transparent min-h-[44px]">
                  <Link href="/products">Learn More</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
