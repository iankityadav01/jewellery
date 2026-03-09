'use client'

import { Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Anderson',
    role: 'Bride-to-be',
    content: 'The bespoke engagement ring completely exceeded my vision. The master jewelers at Luxe truly understand the profound meaning behind every piece they craft.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: 2,
    name: 'James Mitchell',
    role: 'Private Collector',
    content: 'Having collected fine jewelry for over two decades across the globe, I can definitively say that the craftsmanship here rivals the most historic European houses.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: 3,
    name: 'Eleanor Watson',
    role: 'Anniversary Client',
    content: 'A transcendent experience from the private consultation to the thrilling reveal. The diamond necklace is not just jewelry—it is a breathtaking work of art.',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=150&q=80',
  },
]

export function Testimonials() {
  return (
    <section className="py-24 bg-muted relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-6 tracking-wide">
            Words of Reverence
          </h2>
          <div className="h-px w-24 bg-primary mx-auto mb-6"></div>
          <p className="font-body text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Discover the experiences of those who have entrusted us with their most precious moments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-card/40 backdrop-blur-md p-10 border border-border/50 relative group hover:bg-card/60 transition-colors duration-500 flex flex-col"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/10 group-hover:text-primary/20 transition-colors duration-500" />
              
              {/* Content */}
              <p className="font-display text-lg text-foreground/90 mb-10 leading-relaxed flex-grow italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-5 mt-auto">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border custom-border">
                  <img src={testimonial.image} alt={testimonial.name} className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <div>
                  <h4 className="font-body text-sm font-semibold uppercase tracking-[0.1em] text-foreground mb-1">
                    {testimonial.name}
                  </h4>
                  <p className="font-display text-primary/80 italic text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
