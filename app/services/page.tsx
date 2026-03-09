import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Sparkles, ShieldCheck, PenTool, Gem } from 'lucide-react'

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Header Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 border-b border-border bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="block font-body text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4">
            Bespoke Care
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-medium tracking-wide mb-6">
            Services & Maintenance
          </h1>
          <p className="font-body text-lg text-foreground/70 leading-relaxed font-light max-w-2xl mx-auto">
            Ensuring your heirlooms remain as breathtaking as the day they were crafted.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Service 1 */}
            <div className="p-8 border border-border/50 bg-card/40 hover:bg-muted transition-colors group">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <Sparkles className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display text-2xl font-medium mb-3">Cleaning & Polish</h3>
              <p className="font-body text-foreground/70 leading-relaxed text-sm">
                Complimentary lifetime ultrasonic cleaning and hand-polishing for all pieces purchased from our maison, restoring their original brilliance.
              </p>
            </div>

            {/* Service 2 */}
            <div className="p-8 border border-border/50 bg-card/40 hover:bg-muted transition-colors group">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <ShieldCheck className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display text-2xl font-medium mb-3">Prong Check</h3>
              <p className="font-body text-foreground/70 leading-relaxed text-sm">
                Annual inspection of stone settings, prongs, and clasps by our master jewelers to ensure the security of your precious stones.
              </p>
            </div>

            {/* Service 3 */}
            <div className="p-8 border border-border/50 bg-card/40 hover:bg-muted transition-colors group">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <PenTool className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display text-2xl font-medium mb-3">Ring Resizing</h3>
              <p className="font-body text-foreground/70 leading-relaxed text-sm">
                One complimentary ring resizing within the first 60 days of purchase to ensure the perfect fit for your eternal promise.
              </p>
            </div>

            {/* Service 4 */}
            <div className="p-8 border border-border/50 bg-card/40 hover:bg-muted transition-colors group">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <Gem className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display text-2xl font-medium mb-3">Stone Upgrade</h3>
              <p className="font-body text-foreground/70 leading-relaxed text-sm">
                Our diamond upgrade program allows you to trade in your original engagement diamond for a stone of greater value.
              </p>
            </div>

          </div>

          <div className="mt-24 text-center">
             <div className="inline-block p-12 bg-muted border border-border">
                <h3 className="font-display text-3xl font-medium mb-4">Book a Service Appointment</h3>
                <p className="font-body text-foreground/70 mb-8 max-w-xl mx-auto">
                    Our concierges are available to arrange secure transport for your jewelry, or you may visit our flagship boutique.
                </p>
                <button className="bg-primary hover:bg-primary/90 text-primary-foreground font-body font-medium text-sm tracking-[0.1em] uppercase px-8 py-4 transition-colors">
                  Contact Concierge
                </button>
             </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
