'use client'

import { Card } from '@/components/ui/card'
import { Sparkles, Users, Zap, Trophy, Lightbulb, Target } from 'lucide-react'
import Image from 'next/image'

const services = [
  {
    icon: Sparkles,
    title: 'Conferences & Seminars',
    description: 'Medical conferences, industry summits, and large-scale seminars with keynote speakers and networking opportunities.',
    image: '/images/conference.jpg'
  },
  {
    icon: Users,
    title: 'Team Building',
    description: 'Interactive activities and challenges that strengthen collaboration, communication, and trust among team members.',
    image: '/images/team-event.jpg'
  },
  {
    icon: Zap,
    title: 'Product Launches',
    description: 'High-energy events that create excitement and buzz around new initiatives, products, and company milestones.',
    image: '/images/product-launch.jpg'
  },
  {
    icon: Trophy,
    title: 'Exhibitions & Expos',
    description: 'Custom exhibition stalls, trade show management, and premium booth designs to maximize brand visibility.',
    image: '/images/exhibition.jpg'
  },
  {
    icon: Lightbulb,
    title: 'Dealer & Distributor Meets',
    description: 'Exclusive partner and distributor meets designed to strengthen relationships and drive business growth.',
    image: '/images/groundbreaking.jpg'
  },
  {
    icon: Target,
    title: 'Corporate Ceremonies',
    description: 'Ground breaking ceremonies, inaugural events, and milestone celebrations with professional execution.',
    image: '/images/hero-event.jpg'
  }
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Our Services
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            From intimate team gatherings to grand corporate celebrations, we design experiences that matter.
          </p>
        </div>

        {/* Services Grid with Images */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
              >
                {/* Image */}
                <div className="h-40 relative overflow-hidden bg-muted">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-foreground/70 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
