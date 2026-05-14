'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'

const portfolioItems = [
  {
    title: 'Tech Innovation Summit 2024',
    company: 'TechCorp Industries',
    category: 'Product Launch',
    image: '/images/portfolio-1.jpg',
    attendees: '500+',
    description: 'A groundbreaking launch event for their flagship product with interactive demos and networking.'
  },
  {
    title: 'Global Leadership Retreat',
    company: 'Fortune 100 Company',
    category: 'Corporate Retreat',
    image: '/images/portfolio-2.jpg',
    attendees: '150+',
    description: 'Three-day immersive retreat in Bali focusing on strategic alignment and leadership development.'
  },
  {
    title: 'Annual Sales Conference',
    company: 'Growth Solutions Inc',
    category: 'Conference',
    image: '/images/portfolio-3.jpg',
    attendees: '800+',
    description: 'High-energy conference with keynote speakers, breakout sessions, and celebration dinner.'
  },
  {
    title: 'Team Building Olympics',
    company: 'Creative Agency Co',
    category: 'Team Building',
    image: '/images/portfolio-4.jpg',
    attendees: '200+',
    description: 'Full-day event with competitive sports, creative challenges, and team activities.'
  },
  {
    title: 'Customer Appreciation Gala',
    company: 'Luxury Retail Brand',
    category: 'VIP Event',
    image: '/images/portfolio-5.jpg',
    attendees: '350+',
    description: 'Elegant evening celebrating top clients with fine dining and exclusive entertainment.'
  },
  {
    title: 'Innovation Hackathon',
    company: 'Software Solutions Ltd',
    category: 'Workshop',
    image: '/images/portfolio-6.jpg',
    attendees: '100+',
    description: '24-hour hackathon bringing together teams to develop solutions for real business challenges.'
  }
]

export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Featured Events
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Explore the memorable experiences we&apos;ve created for companies across industries.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              {/* Image */}
              <div className="h-48 relative overflow-hidden bg-muted">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <Badge variant="outline" className="w-fit">
                  {item.category}
                </Badge>
                <div>
                  <h3 className="font-semibold text-lg text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-foreground/60">
                    {item.company}
                  </p>
                </div>
                <p className="text-foreground/70 text-sm">
                  {item.description}
                </p>
                <div className="pt-2 text-sm font-semibold text-primary">
                  {item.attendees} attendees
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
