"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 sm:h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl sm:text-2xl font-bold text-primary">Jemimah Farms</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors text-sm xl:text-base">
              Home
            </Link>
            <Link
              href="/products"
              className="text-foreground hover:text-primary transition-colors text-sm xl:text-base"
            >
              Our Products
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors text-sm xl:text-base">
              About Us
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors text-sm xl:text-base">
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 space-y-1">
            <Link
              href="/"
              className="block px-4 py-3 text-foreground hover:text-primary hover:bg-muted/50 transition-colors rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/products"
              className="block px-4 py-3 text-foreground hover:text-primary hover:bg-muted/50 transition-colors rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Our Products
            </Link>
            <Link
              href="/about"
              className="block px-4 py-3 text-foreground hover:text-primary hover:bg-muted/50 transition-colors rounded-md"
              onClick={() => setIsOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className="block px-4 py-3 text-foreground hover:text-primary hover:bg-muted/50 transition-colors rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
