import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Categories } from '@/components/categories'
import { FeaturedProducts } from '@/components/featured-products'
import { Testimonials } from '@/components/testimonials'
import { CTASection } from '@/components/cta-section'
import { Gallery } from '@/components/gallery'
import { JournalSection } from '@/components/journal-section'
import { BespokeSection } from '@/components/bespoke-section'

import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedProducts />
      <BespokeSection />
      <CTASection />
      <Gallery />
      <Testimonials />
      <JournalSection />
    
      <Footer />
    </main>
  )
}
