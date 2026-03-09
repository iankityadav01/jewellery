# Luxe Jewels - Architecture & File Structure

## Application Structure

```
luxe-jewels/
│
├── 📁 app/                              # Next.js App Router
│   ├── layout.tsx                       # Root layout + global metadata
│   ├── page.tsx                         # Home page (/)
│   ├── globals.css                      # Global styles, animations, design tokens
│   ├── sitemap.ts                       # Dynamic sitemap for SEO
│   │
│   ├── 📁 collections/
│   │   └── page.tsx                     # Collections page with filters
│   │
│   ├── 📁 product/
│   │   └── 📁 [id]/
│   │       └── page.tsx                 # Product detail page (dynamic)
│   │
│   ├── 📁 about/
│   │   └── page.tsx                     # About us page
│   │
│   ├── 📁 contact/
│   │   └── page.tsx                     # Contact & support page
│   │
│   ├── 📁 cart/
│   │   └── page.tsx                     # Shopping cart page
│   │
│   └── 📁 api/                          # Backend API routes
│       ├── 📁 products/
│       │   └── route.ts                 # Products API endpoint
│       ├── 📁 cart/
│       │   └── route.ts                 # Cart API (structure ready)
│       └── 📁 orders/
│           └── route.ts                 # Orders API (structure ready)
│
├── 📁 components/                       # Reusable React components
│   ├── navbar.tsx                       # Navigation bar
│   ├── footer.tsx                       # Footer
│   ├── hero.tsx                         # Hero section
│   ├── categories.tsx                   # Categories grid
│   ├── featured-products.tsx            # Featured products section
│   ├── testimonials.tsx                 # Customer testimonials
│   ├── cta-section.tsx                  # Call-to-action banner
│   ├── gallery.tsx                      # Gallery/Instagram section
│   ├── gold-button.tsx                  # Custom styled button
│   ├── product-card.tsx                 # Product card component
│   │
│   └── 📁 ui/                           # shadcn/ui components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── ... (other UI components)
│
├── 📁 lib/                              # Utilities & constants
│   ├── types.ts                         # TypeScript type definitions
│   ├── product-data.ts                  # Mock product database
│   ├── structured-data.ts               # Schema.org JSON-LD data
│   └── utils.ts                         # Utility functions (cn, etc)
│
├── 📁 public/                           # Static files
│   ├── robots.txt                       # SEO robots configuration
│   ├── icon.svg                         # Favicon
│   └── ... (other assets)
│
├── 📁 styles/                           # (Optional) Additional stylesheets
│
├── tailwind.config.ts                   # Tailwind CSS configuration
├── tsconfig.json                        # TypeScript configuration
├── next.config.mjs                      # Next.js configuration
├── package.json                         # Dependencies & scripts
│
├── QUICK_START.md                       # Quick start guide
├── ECOMMERCE_ROADMAP.md                 # E-commerce development roadmap
├── IMPLEMENTATION_SUMMARY.md            # What's been implemented
└── ARCHITECTURE.md                      # This file
```

## Component Hierarchy

```
RootLayout (app/layout.tsx)
│
├── Navbar (components/navbar.tsx)
│   ├── Logo
│   ├── Nav Links
│   ├── Search
│   ├── Cart Icon
│   ├── Theme Toggle
│   └── Mobile Menu
│
├── PageContent (app/*/page.tsx)
│   ├── Hero (components/hero.tsx)
│   ├── Categories (components/categories.tsx)
│   ├── FeaturedProducts (components/featured-products.tsx)
│   │   └── ProductCard (components/product-card.tsx)
│   ├── Testimonials (components/testimonials.tsx)
│   ├── CTASection (components/cta-section.tsx)
│   └── Gallery (components/gallery.tsx)
│
└── Footer (components/footer.tsx)
    ├── Newsletter Form
    ├── Links Sections
    ├── Social Links
    └── Copyright
```

## Data Flow

```
App State
│
├── URL Params (searchParams)
│   └── Filters (category, price, sort)
│
├── Product Data (/lib/product-data.ts)
│   ├── 12 Sample Products
│   ├── Filter Functions
│   └── Search Functions
│
└── Local State (React hooks)
    ├── Theme (light/dark)
    ├── Mobile Menu
    ├── Favorites
    └── Cart Items
```

## Styling Architecture

### Global Styles (globals.css)
```css
✓ Color Variables (--primary, --secondary, etc.)
✓ Font Definitions
✓ Animation Keyframes
✓ Utility Classes
✓ Theme Variables (dark mode)
```

### Tailwind Configuration (tailwind.config.ts)
```typescript
✓ Custom Colors
✓ Font Families
✓ Border Radius
✓ Extended Theme
```

### Component Styling
```typescript
✓ Tailwind Utility Classes
✓ Design Token Variables
✓ Responsive Prefixes (md:, lg:, etc.)
✓ Custom Classes from globals.css
```

## Responsive Breakpoints

```
Mobile   →  sm: 640px
Tablet   →  md: 768px
Desktop  →  lg: 1024px
Large    →  xl: 1280px
Extra    →  2xl: 1536px
```

## Page Routes

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | app/page.tsx | Home page with all sections |
| `/collections` | collections/page.tsx | Product listing with filters |
| `/product/[id]` | product/[id]/page.tsx | Individual product details |
| `/about` | about/page.tsx | Company information |
| `/contact` | contact/page.tsx | Contact form & info |
| `/cart` | cart/page.tsx | Shopping cart |

## API Routes

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| `/api/products` | GET | Fetch products with filters | ✓ Implemented |
| `/api/cart` | GET/POST/PUT/DELETE | Cart operations | ⚙️ Ready |
| `/api/orders` | GET/POST | Order management | ⚙️ Ready |

## TypeScript Types

Located in `/lib/types.ts`:

```typescript
✓ Product              - Complete product data
✓ CartItem            - Item in cart
✓ Cart                - Full cart state
✓ User                - User profile
✓ Order               - Order details
✓ Review              - Product review
✓ Category            - Product category
✓ ProductFilter       - Filter options
✓ Address             - Shipping address
```

## Component Types

### Pages
- **Standalone**: Each page includes navbar & footer
- **Layout**: Root layout applies to all pages
- **Metadata**: Each page has SEO metadata

### Features
- **Product Display**: Show products in grid/list
- **Filtering**: Category, price, search
- **Forms**: Contact, newsletter, checkout
- **Navigation**: Routing between pages
- **Theme**: Dark/light mode toggle

## Performance Optimizations

✓ Image placeholders (ready for CDN)
✓ CSS animations (GPU accelerated)
✓ Lazy component loading
✓ Font optimization
✓ Metadata for SEO
✓ Structured data for rich snippets

## Security Considerations

For production deployment:

1. **Environment Variables**
   - Database connection strings
   - API keys (Stripe, SendGrid, etc.)
   - Secret keys

2. **Authentication**
   - Implement NextAuth.js or Supabase Auth
   - Protect API routes
   - Validate user inputs

3. **Data Validation**
   - Server-side validation
   - Input sanitization
   - CSRF protection

4. **HTTPS**
   - Enable on production
   - Redirect HTTP to HTTPS

## Scalability Path

### Current (MVP)
- Static/mock data
- No backend database
- No authentication
- UI/UX complete

### Phase 2 (Beta)
```
+ Supabase/Neon PostgreSQL
+ NextAuth authentication
+ Real product database
- Inventory tracking
```

### Phase 3 (Production)
```
+ Stripe payments
+ Admin dashboard
+ Email notifications
+ Order management
+ Analytics
```

## Development Workflow

### Adding a New Page
1. Create `app/new-page/page.tsx`
2. Add Navbar & Footer
3. Add metadata export
4. Import and use components

### Adding a New Component
1. Create `components/new-component.tsx`
2. Export function
3. Import in pages
4. Use Tailwind classes & design tokens

### Styling New Elements
1. Use Tailwind utilities
2. Reference design tokens (--primary, --accent)
3. Add custom animations if needed
4. Keep dark mode in mind

### Adding API Endpoint
1. Create `app/api/route-name/route.ts`
2. Export GET/POST/PUT/DELETE functions
3. Add error handling
4. Document in comments

## Key Dependencies

```json
{
  "next": "^16.0.0",
  "react": "^19.0.0",
  "tailwindcss": "^4.0.0",
  "lucide-react": "latest",
  "typescript": "^5.0.0"
}
```

## Environment Setup

```bash
# Required environment variables
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Optional for backend integration
DATABASE_URL=your_database_url
STRIPE_PUBLIC_KEY=your_stripe_key
SENDGRID_API_KEY=your_sendgrid_key
```

---

This architecture is designed to be scalable, maintainable, and ready for enterprise-level features. All components are properly typed, styles are organized, and data flow is clear and predictable.
