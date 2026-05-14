'use client'

import { Card } from '@/components/ui/card'
import { Star } from 'lucide-react'

const testimonials = [
  {
    quote: 'Zylo transformed our annual retreat into an unforgettable experience. The team came back energized and more connected than ever.',
    author: 'Sarah Johnson',
    role: 'CEO',
    company: 'TechForward Inc',
    rating: 5
  },
  {
    quote: 'From concept to execution, Zylo handled every detail flawlessly. Our product launch was the talk of the industry.',
    author: 'Michael Chen',
    role: 'VP of Marketing',
    company: 'Innovate Solutions',
    rating: 5
  },
  {
    quote: 'The team building event was exactly what we needed. Zylo understood our culture and delivered something truly special.',
    author: 'Emma Rodriguez',
    role: 'HR Director',
    company: 'Creative Minds Co',
    rating: 5
  },
  {
    quote: 'Professional, creative, and incredibly responsive. Zylo is our go-to partner for all corporate events.',
    author: 'David Park',
    role: 'Operations Manager',
    company: 'Global Enterprises',
    rating: 5
  }
]

export function TestimonialsSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            What Clients Say
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Real feedback from companies we&apos;ve had the pleasure of working with.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 hover:shadow-lg transition-all duration-300 border-l-4 border-l-accent group">
              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-accent text-accent group-hover:scale-110 transition-transform"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-lg text-foreground/80 italic leading-relaxed">
                  &quot;{testimonial.quote}&quot;
                </p>

                {/* Divider */}
                <div className="h-1 w-12 bg-gradient-to-r from-accent to-secondary" />

                {/* Author */}
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-foreground/60">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
