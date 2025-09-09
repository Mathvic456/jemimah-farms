import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Heart, Leaf, Shield, Users, Award, Clock } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Animal Welfare",
      description:
        "We prioritize the health and happiness of our animals, providing them with natural environments and stress-free living conditions.",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description:
        "Our farming practices are designed to protect the environment and ensure the long-term health of our land and water resources.",
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description:
        "Every product meets our strict quality standards through regular monitoring, testing, and adherence to best practices.",
    },
    {
      icon: Users,
      title: "Community Focus",
      description:
        "We're committed to serving our local community with fresh, healthy products and supporting local economic growth.",
    },
  ]

  const practices = [
    {
      title: "Free-Range Poultry",
      description:
        "Our chickens and turkeys roam freely on open pastures, allowing them to express natural behaviors and live stress-free lives.",
      image: "/healthy-free-range-chickens-on-farm.jpg",
    },
    {
      title: "Sustainable Aquaculture",
      description:
        "Our catfish ponds are carefully managed with optimal water quality, natural feeding programs, and environmentally responsible practices.",
      image: "/fresh-catfish-in-clean-farm-pond.jpg",
    },
    {
      title: "Natural Feed Programs",
      description:
        "We use only natural, organic feed supplements combined with what our animals naturally forage, ensuring the healthiest possible products.",
      image: "/beautiful-farm-landscape-with-green-fields-and-bar.jpg",
    },
  ]

  const timeline = [
    {
      year: "2015",
      title: "Farm Established",
      description:
        "Jemimah Farms was founded with a vision to provide premium quality, sustainably raised farm products to our community.",
    },
    {
      year: "2017",
      title: "Expanded Operations",
      description: "Added catfish ponds and expanded our poultry operations to meet growing demand for our products.",
    },
    {
      year: "2020",
      title: "Organic Certification",
      description:
        "Achieved organic certification for our farming practices, confirming our commitment to natural, sustainable agriculture.",
    },
    {
      year: "2024",
      title: "Community Partnership",
      description:
        "Established partnerships with local restaurants and markets, strengthening our community connections.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-b from-card to-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
                  About <span className="text-primary">Jemimah Farms</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed mb-8 text-pretty">
                  For nearly a decade, Jemimah Farms has been dedicated to raising premium quality poultry and catfish
                  using sustainable, ethical farming practices. Our commitment to animal welfare, environmental
                  stewardship, and community service drives everything we do.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Badge variant="secondary" className="px-4 py-2">
                    <Award className="h-4 w-4 mr-2" />
                    Organic Certified
                  </Badge>
                  <Badge variant="secondary" className="px-4 py-2">
                    <Clock className="h-4 w-4 mr-2" />
                    Est. 2015
                  </Badge>
                </div>
              </div>
              <div className="aspect-[4/3] relative overflow-hidden rounded-lg">
                <img
                  src="/beautiful-farm-landscape-with-green-fields-and-bar.jpg"
                  alt="Jemimah Farms landscape"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Our Story</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p className="text-lg leading-relaxed mb-6">
                  Jemimah Farms began as a dream to create something meaningful – a place where animals could live
                  naturally, where sustainable practices could thrive, and where our community could access the
                  freshest, highest-quality farm products. What started as a small family operation has grown into a
                  trusted source for premium poultry and catfish.
                </p>
                <p className="text-lg leading-relaxed mb-6">
                  Our founder, inspired by traditional farming methods and modern sustainable practices, established the
                  farm with a clear mission: to raise healthy animals in natural environments while protecting the land
                  for future generations. This philosophy continues to guide every decision we make.
                </p>
                <p className="text-lg leading-relaxed">
                  Today, we're proud to serve families, restaurants, and markets throughout our region, maintaining the
                  same commitment to quality and sustainability that has defined us from the beginning.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Values</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                These core principles guide everything we do at Jemimah Farms
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Farming Practices */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Farming Practices</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Sustainable, ethical methods that ensure the highest quality products
              </p>
            </div>

            <div className="space-y-16">
              {practices.map((practice, index) => (
                <div key={index} className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="aspect-[4/3] relative overflow-hidden rounded-lg">
                      <img
                        src={practice.image || "/placeholder.svg"}
                        alt={practice.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <h3 className="text-2xl font-bold text-foreground mb-4">{practice.title}</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">{practice.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Journey</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Key milestones in the growth and development of Jemimah Farms
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={index} className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-primary-foreground font-bold text-sm">{item.year}</span>
                      </div>
                    </div>
                    <div className="flex-1 pb-8">
                      <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Experience the Jemimah Farms Difference</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Ready to taste the difference that sustainable, ethical farming makes? Explore our products or get in
              touch to learn more.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/products">View Our Products</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
