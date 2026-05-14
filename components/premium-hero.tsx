'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, Zap } from 'lucide-react'
import Image from 'next/image'

export function PremiumHero() {
  return (
    <section className="relative min-h-screen flex items-center px-4 sm:px-6 lg:px-8 py-20 bg-background overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center w-full">
        {/* Left Content - Premium Copy */}
        <div className="space-y-8 z-10">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 w-fit animate-fade-in">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold text-accent">Trusted by Fortune 500 Companies</span>
          </div>

          {/* Main Headline */}
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight">
              Events That
              <br />
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-pulse">
                Transform Teams
              </span>
            </h1>
          </div>

          {/* Energetic Subheading */}
          <p className="text-xl md:text-2xl text-foreground/75 leading-relaxed max-w-xl">
            We don't just organize events. We create transformative experiences that unite cultures, spark innovation, and drive measurable business impact.
          </p>

          {/* Feature Highlights */}
          <div className="space-y-3 pt-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Zap className="w-4 h-4 text-primary" />
              </div>
              <span className="text-foreground/80">500+ Events Successfully Delivered</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-4 h-4 text-accent" />
              </div>
              <span className="text-foreground/80">98% Client Satisfaction Rate</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-8">
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/20 text-white font-semibold text-lg px-8 py-6 group"
            >
              Start Your Event Journey
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-foreground/20 hover:bg-foreground/5 font-semibold text-lg px-8 py-6"
            >
              View Our Portfolio
              <ArrowRight className="ml-2" />
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-6 pt-12 border-t border-foreground/10">
            <div>
              <p className="text-4xl font-bold text-primary">500+</p>
              <p className="text-sm text-foreground/60 mt-1">Events Executed</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-accent">50K+</p>
              <p className="text-sm text-foreground/60 mt-1">Happy Attendees</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-secondary">10+</p>
              <p className="text-sm text-foreground/60 mt-1">Years of Excellence</p>
            </div>
          </div>
        </div>

        {/* Right Side - Image Showcase */}
        <div className="hidden lg:grid grid-cols-2 gap-6 h-screen max-h-screen">
          {/* Main large image - top */}
          <div className="col-span-2 relative h-64 rounded-3xl overflow-hidden shadow-2xl group">
            <Image
              src="/images/hero-energetic-main.jpg"
              alt="Energetic Corporate Event"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-sm font-semibold opacity-90">Premium Event Experience</p>
            </div>
          </div>

          {/* Two smaller images - bottom */}
          <div className="relative h-48 rounded-2xl overflow-hidden shadow-xl group">
            <Image
              src="/images/hero-connection.jpg"
              alt="Professional Networking"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          <div className="relative h-48 rounded-2xl overflow-hidden shadow-xl group">
            <Image
              src="/images/hero-transformation.jpg"
              alt="Team Transformation"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <p className="text-xs text-foreground/60 font-semibold uppercase tracking-widest">Scroll to Explore</p>
          <svg className="w-6 h-6 text-foreground/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
