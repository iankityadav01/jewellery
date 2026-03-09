import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const journalEntries = [
  {
    id: 1,
    title: 'The Art of Diamond Cutting: A Masterclass',
    category: 'Craftsmanship',
    date: 'March 15, 2026',
    image: 'https://images.unsplash.com/photo-1620601550596-fddde4913c1c?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Step inside our Parisian atelier as our master craftsmen reveal the meticulous process of transforming a rough diamond into an exquisite heirloom.'
  },
  {
    id: 2,
    title: 'Bridal Trends for the Modern Romantic',
    category: 'Editorial',
    date: 'February 28, 2026',
    image: '/images/cta-bg.png',
    excerpt: 'Discover the latest elevations in bridal jewelry, from subtle hidden halos to striking architectural bands that redefine the modern engagement.'
  },
  {
    id: 3,
    title: 'Ethical Sourcing: Our Commitment',
    category: 'Heritage',
    date: 'February 10, 2026',
    image: '/images/product-1.png',
    excerpt: 'Trace the journey of our Botswana-mined diamonds, ensuring every piece you wear carries a legacy of positive impact and absolute transparency.'
  },
  {
    id: 4,
    title: 'How to Care for Heirloom Platinum',
    category: 'Care Guide',
    date: 'January 22, 2026',
    image: '/images/product-7.png',
    excerpt: 'Platinum develops a distinct patina over time. Learn how to care for your precious metal pieces to preserve their unique character and luster.'
  }
]

export default function JournalPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Header Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 border-b border-border bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="block font-body text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4">
            Editorial
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-medium tracking-wide mb-6">
            The Maison Journal
          </h1>
          <p className="font-body text-lg text-foreground/70 leading-relaxed font-light max-w-2xl mx-auto">
            Dispatches from our ateliers, style guides, and stories of eternal crafts.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-20">
            {journalEntries.map((entry) => (
                <article key={entry.id} className="group cursor-pointer">
                    <div className="relative aspect-video overflow-hidden mb-8 bg-muted">
                        <img 
                            src={entry.image} 
                            alt={entry.title}
                            className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-105" 
                            style={entry.image.includes('cta-bg') ? { filter: 'brightness(0.6)' } : {}}
                        />
                    </div>
                    <div className="flex items-center gap-4 font-body text-xs uppercase tracking-widest text-foreground/50 mb-4">
                        <span className="text-primary">{entry.category}</span>
                        <span>•</span>
                        <span>{entry.date}</span>
                    </div>
                    <h2 className="font-display text-3xl font-medium mb-4 group-hover:text-primary transition-colors">
                        {entry.title}
                    </h2>
                    <p className="font-body text-foreground/70 leading-relaxed mb-6">
                        {entry.excerpt}
                    </p>
                    <div className="flex items-center gap-2 font-body text-xs uppercase tracking-[0.15em] text-primary">
                        Read Story <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
