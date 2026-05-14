'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center px-4 sm:px-6 lg:px-8 py-20 bg-background">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center w-full">
        {/* Left Content */}
        <div className="space-y-8 animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30">
            <span className="text-sm font-semibold text-accent">Trusted by 500+ Companies</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-foreground">
            Corporate Events That{' '}
            <span className="bg-gradient-to-r from-accent via-secondary to-primary bg-clip-text text-transparent">
              Create Impact
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
            We transform corporate moments into unforgettable experiences. From intimate conferences to large-scale exhibitions, we handle it all with precision and creativity.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg group">
              Plan Your Event
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="text-foreground border-border hover:bg-muted">
              Explore Services
              <ArrowRight className="ml-2" />
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
            <div>
              <p className="text-3xl font-bold text-primary">500+</p>
              <p className="text-sm text-muted-foreground">Events Executed</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">50K+</p>
              <p className="text-sm text-muted-foreground">Happy Attendees</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-secondary">10+</p>
              <p className="text-sm text-muted-foreground">Years Experience</p>
            </div>
          </div>
        </div>

        {/* Right Visual with Image */}
        <div className="hidden lg:block relative h-screen max-h-96">
          <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-3xl blur-3xl -z-10" />
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/50 h-full group">
            <Image
              src="/images/hero-event.jpg"
              alt="Premium Corporate Event"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
