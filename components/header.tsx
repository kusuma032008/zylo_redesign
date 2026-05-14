'use client'

import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">Z</span>
            </div>
            <span className="font-bold text-xl text-foreground">Zylo</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-foreground/70 hover:text-foreground transition-colors">
              Services
            </a>
            <a href="#portfolio" className="text-foreground/70 hover:text-foreground transition-colors">
              Portfolio
            </a>
            <a href="#how-it-works" className="text-foreground/70 hover:text-foreground transition-colors">
              How It Works
            </a>
            <a href="#contact" className="text-foreground/70 hover:text-foreground transition-colors">
              Contact
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex gap-4">
            <Button variant="outline">Sign In</Button>
            <Button className="bg-accent hover:bg-accent/90">Get Started</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 space-y-4">
            <a href="#services" className="block text-foreground/70 hover:text-foreground transition-colors py-2">
              Services
            </a>
            <a href="#portfolio" className="block text-foreground/70 hover:text-foreground transition-colors py-2">
              Portfolio
            </a>
            <a href="#how-it-works" className="block text-foreground/70 hover:text-foreground transition-colors py-2">
              How It Works
            </a>
            <a href="#contact" className="block text-foreground/70 hover:text-foreground transition-colors py-2">
              Contact
            </a>
            <div className="flex flex-col gap-2 pt-4">
              <Button variant="outline" className="w-full">Sign In</Button>
              <Button className="w-full bg-accent hover:bg-accent/90">Get Started</Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
