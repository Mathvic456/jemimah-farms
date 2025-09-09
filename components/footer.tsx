import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Company Info */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <h3 className="text-lg sm:text-xl font-bold text-primary">Jemimah Farms</h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Premium quality poultry and catfish, raised with care and dedication for your family's table.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="min-h-[44px] min-w-[44px]">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="min-h-[44px] min-w-[44px]">
                <Instagram className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground text-sm sm:text-base">Quick Links</h4>
            <div className="space-y-2">
              <Link
                href="/"
                className="block text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors py-1"
              >
                Home
              </Link>
              <Link
                href="/products"
                className="block text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors py-1"
              >
                Our Products
              </Link>
              <Link
                href="/about"
                className="block text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors py-1"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="block text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors py-1"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground text-sm sm:text-base">Contact Info</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm sm:text-base text-muted-foreground">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+234 8159925777</span>
              </div>
              <div className="flex items-center space-x-2 text-sm sm:text-base text-muted-foreground">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span className="break-all">info@jemimahfarms.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm sm:text-base text-muted-foreground">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span>123 Farm Road, Rural County</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground text-sm sm:text-base">Stay Updated</h4>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Subscribe to our newsletter for farm updates and special offers.
            </p>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
              <Input placeholder="Your email" className="flex-1 text-sm" />
              <Button size="sm" className="min-h-[44px] sm:min-h-auto">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-xs sm:text-sm text-muted-foreground">
          <p>&copy; 2024 Jemimah Farms. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
