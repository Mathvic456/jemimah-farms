import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Check, Heart, Shield, Leaf } from "lucide-react"
import Link from "next/link"

export default function ProductsPage() {
  const products = [
    {
      category: "Poultry",
      title: "Premium Free-Range Chickens",
      description:
        "Our chickens roam freely on open pastures, feeding on natural grasses and insects. This results in healthier, more flavorful meat with better texture and nutritional value.",
      image: "/healthy-free-range-chickens-on-farm.jpg",
      features: [
        "100% Free-range environment",
        "Natural organic feed",
        "No hormones or antibiotics",
        "Stress-free living conditions",
        "Regular health monitoring",
        "Sustainable farming practices",
      ],
      benefits: [
        "Higher protein content",
        "Rich in Omega-3 fatty acids",
        "Better taste and texture",
        "Ethically raised",
      ],
      availability: "Available year-round",
      sizes: ["Whole chicken (3-5 lbs)", "Cut pieces", "Specialty cuts"],
    },
    {
      category: "Poultry",
      title: "Farm-Fresh Turkeys",
      description:
        "Our turkeys are raised with the same care and attention as our chickens. Perfect for holidays, special occasions, or any time you want premium quality poultry.",
      image: "/farm-raised-turkeys-in-natural-setting.jpg",
      features: [
        "Heritage breed turkeys",
        "Pasture-raised environment",
        "Natural diet supplementation",
        "Seasonal availability",
        "Custom processing options",
        "Pre-order for holidays",
      ],
      benefits: [
        "Exceptional flavor profile",
        "Tender, juicy meat",
        "Perfect for special occasions",
        "Sustainably raised",
      ],
      availability: "Seasonal (Fall/Winter)",
      sizes: ["Small (8-12 lbs)", "Medium (12-16 lbs)", "Large (16-20 lbs)", "Extra Large (20+ lbs)"],
    },
    {
      category: "Aquaculture",
      title: "Fresh Pond-Raised Catfish",
      description:
        "Our catfish are raised in clean, well-maintained ponds with optimal water quality. We use sustainable aquaculture practices to ensure the healthiest fish possible.",
      image: "/fresh-catfish-in-clean-farm-pond.jpg",
      features: [
        "Clean pond environment",
        "Optimal water quality management",
        "Natural feeding program",
        "Regular water testing",
        "Sustainable aquaculture",
        "Fresh daily harvest",
      ],
      benefits: ["Mild, sweet flavor", "Firm, flaky texture", "High in protein", "Low in mercury"],
      availability: "Available year-round",
      sizes: ["Whole fish (1-3 lbs)", "Fillets", "Steaks", "Custom cuts"],
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-b from-card to-background">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Our Premium <span className="text-primary">Farm Products</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Discover our range of fresh, high-quality products. Each item is raised with care, dedication, and
              sustainable farming practices.
            </p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="space-y-16">
              {products.map((product, index) => (
                <div key={index} className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="aspect-[4/3] relative overflow-hidden rounded-lg">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className={`space-y-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div>
                      <Badge variant="secondary" className="mb-3">
                        {product.category}
                      </Badge>
                      <h2 className="text-3xl font-bold text-foreground mb-4">{product.title}</h2>
                      <p className="text-lg text-muted-foreground leading-relaxed">{product.description}</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader className="pb-3">
                          <CardTitle className="text-lg flex items-center gap-2">
                            <Shield className="h-5 w-5 text-primary" />
                            Key Features
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          {product.features.slice(0, 4).map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center gap-2">
                              <Check className="h-4 w-4 text-primary flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">{feature}</span>
                            </div>
                          ))}
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-3">
                          <CardTitle className="text-lg flex items-center gap-2">
                            <Heart className="h-5 w-5 text-primary" />
                            Benefits
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          {product.benefits.map((benefit, benefitIndex) => (
                            <div key={benefitIndex} className="flex items-center gap-2">
                              <Leaf className="h-4 w-4 text-primary flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">{benefit}</span>
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                    </div>

                    <div className="bg-card p-6 rounded-lg border">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Availability</h4>
                          <p className="text-muted-foreground">{product.availability}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Available Sizes</h4>
                          <div className="space-y-1">
                            {product.sizes.map((size, sizeIndex) => (
                              <p key={sizeIndex} className="text-sm text-muted-foreground">
                                • {size}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Order?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contact us today to place your order or learn more about our products. We're here to help you get the
              freshest, highest-quality farm products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent">
                <Link href="/about">Learn About Our Farm</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
