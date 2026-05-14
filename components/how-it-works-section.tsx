'use client'

import { Card } from '@/components/ui/card'
import { CheckCircle2 } from 'lucide-react'
import Image from 'next/image'

const steps = [
  {
    number: '01',
    title: 'Discovery & Consultation',
    description: 'We start with an in-depth conversation to understand your goals, company culture, audience expectations, and budget.',
    image: '/images/planning.jpg'
  },
  {
    number: '02',
    title: 'Concept & Design',
    description: 'Our creative team crafts a unique concept with detailed designs, layouts, and creative direction aligned with your vision.',
    image: '/images/planning.jpg'
  },
  {
    number: '03',
    title: 'Planning & Logistics',
    description: 'We handle venue selection, vendor management, catering, entertainment, technical setup, and all detailed logistics.',
    image: '/images/execution.jpg'
  },
  {
    number: '04',
    title: 'Flawless Execution',
    description: 'Our experienced team ensures seamless execution on event day with professional management from start to finish.',
    image: '/images/execution.jpg'
  },
  {
    number: '05',
    title: 'Success & Follow-up',
    description: 'We gather feedback, provide impact analysis, and discuss opportunities for future events and continuous improvement.',
    image: '/images/success.jpg'
  }
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Our Process
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Our proven methodology ensures your event exceeds expectations at every step.
          </p>
        </div>

        {/* Steps with Images - Alternating Layout */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'md:auto-cols-reverse' : ''}`}
            >
              {/* Image */}
              <div className={`relative h-64 rounded-2xl overflow-hidden shadow-lg ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>

              {/* Content Card */}
              <Card
                className={`p-8 border-l-4 border-l-accent hover:shadow-lg transition-all duration-300 ${index % 2 === 1 ? 'md:order-1' : ''}`}
              >
                <div className="flex gap-6">
                  {/* Number */}
                  <div className="flex-shrink-0">
                    <div className="text-5xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-grow pt-2">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-2xl font-semibold text-foreground mb-2">
                          {step.title}
                        </h3>
                        <p className="text-foreground/70 text-sm md:text-base leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
