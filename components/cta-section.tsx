'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ArrowRight, Phone, Mail } from 'lucide-react'

export function CTASection() {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-secondary opacity-95" />
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.5),transparent_70%)]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Content */}
          <div className="space-y-8 flex flex-col justify-center text-primary-foreground">
            {/* Headline */}
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Let&apos;s Build Your Next Corporate Experience
            </h2>

            {/* Subheading */}
            <p className="text-lg text-primary-foreground/90 leading-relaxed">
              From concept to execution, we&apos;ll create an unforgettable event that resonates with your team and reflects your brand values.
            </p>

            {/* Quick Contact Info */}
            <div className="space-y-4 pt-4 border-t border-primary-foreground/20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/80">Call us</p>
                  <p className="font-semibold">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/80">Email us</p>
                  <p className="font-semibold">hello@zylo.com</p>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="space-y-2 pt-4">
              <p className="text-sm text-primary-foreground/80 font-semibold">Why Zylo?</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary-foreground/30 flex items-center justify-center text-sm">✓</span>
                  <span>10+ years of corporate event expertise</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary-foreground/30 flex items-center justify-center text-sm">✓</span>
                  <span>500+ successful events delivered</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary-foreground/30 flex items-center justify-center text-sm">✓</span>
                  <span>Dedicated account managers</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-background rounded-2xl p-8 shadow-2xl">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Your Name</label>
                <Input
                  placeholder="John Doe"
                  className="bg-input border-border text-foreground placeholder:text-foreground/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Company</label>
                <Input
                  placeholder="Your Company"
                  className="bg-input border-border text-foreground placeholder:text-foreground/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                <Input
                  type="email"
                  placeholder="john@company.com"
                  className="bg-input border-border text-foreground placeholder:text-foreground/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Event Details</label>
                <Textarea
                  placeholder="Tell us about your event goals..."
                  className="bg-input border-border text-foreground placeholder:text-foreground/50 min-h-24"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg group font-semibold"
              >
                Request Proposal
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <p className="text-xs text-foreground/60 text-center">
                We&apos;ll get back to you within 24 hours
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
