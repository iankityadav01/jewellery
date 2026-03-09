import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 border-b border-border bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="block font-body text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4">
            Get in Touch
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-medium text-foreground mb-6 tracking-wide">
            Book a Private Consultation
          </h1>
          <p className="font-body text-lg text-foreground/70 leading-relaxed font-light max-w-2xl mx-auto">
            Experience our luxury collections in person or speak with our master jewelers regarding a bespoke creation.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Contact Form */}
            <div className="bg-card/40 backdrop-blur-sm p-8 md:p-12 border border-border/50">
              <h3 className="font-display text-3xl font-medium text-foreground mb-8 tracking-wide">
                Send an Inquiry
              </h3>
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-foreground/70">First Name</label>
                    <input type="text" className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-foreground/70">Last Name</label>
                    <input type="text" className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors text-sm" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-foreground/70">Email Address</label>
                  <input type="email" className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-foreground/70">Subject of Inquiry</label>
                  <select className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors text-sm text-foreground/80">
                    <option>Bespoke Design</option>
                    <option>Bridal Collection</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-foreground/70">Message</label>
                  <textarea rows={5} className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors text-sm resize-none"></textarea>
                </div>
                <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-body font-medium text-sm tracking-[0.1em] uppercase py-4 transition-colors">
                  Submit Request
                </button>
              </form>
            </div>

            {/* Boutique Info */}
            <div className="flex flex-col justify-center">
              <div className="space-y-12">
                <div>
                  <h3 className="font-display text-2xl font-medium text-foreground mb-6 tracking-wide">
                    Our Flagship Boutique
                  </h3>
                  <div className="space-y-4">
                    <div className="flex gap-4 items-start">
                      <MapPin className="text-primary mt-1" size={20} strokeWidth={1.5} />
                      <p className="font-body text-foreground/80 leading-relaxed">
                        125 Avenue des Champs-Élysées<br />
                        75008 Paris, France
                      </p>
                    </div>
                    <div className="flex gap-4 items-center">
                      <Phone className="text-primary" size={20} strokeWidth={1.5} />
                      <p className="font-body text-foreground/80">+33 1 40 70 00 00</p>
                    </div>
                    <div className="flex gap-4 items-center">
                      <Mail className="text-primary" size={20} strokeWidth={1.5} />
                      <p className="font-body text-foreground/80">concierge@luxejewels.com</p>
                    </div>
                    <div className="flex gap-4 items-start">
                      <Clock className="text-primary mt-1" size={20} strokeWidth={1.5} />
                      <div className="font-body text-foreground/80 leading-relaxed">
                        <p>Monday - Saturday: 10:00 AM - 7:00 PM</p>
                        <p>Sunday: By Private Appointment Only</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map Display Image Placeholder */}
                <div className="relative aspect-video bg-muted border border-border overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1577995168051-fb18c8f49896?auto=format&fit=crop&w=800&q=80" 
                    alt="Paris Boutique Location" 
                    className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700 cursor-pointer hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
