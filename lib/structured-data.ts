import { Product } from './types'

export function getProductStructuredData(product: Product) {
  return {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images || [],
    brand: {
      '@type': 'Brand',
      name: 'Luxe Jewels',
    },
    manufacturer: {
      '@type': 'Organization',
      name: 'Luxe Jewels',
      url: 'https://luxejewels.com',
    },
    offers: {
      '@type': 'Offer',
      url: `https://luxejewels.com/product/${product.id}`,
      priceCurrency: 'USD',
      price: product.price.toString(),
      priceValidUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'Luxe Jewels',
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating.toString(),
      reviewCount: product.reviews.toString(),
    },
  }
}

export function getOrganizationStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Luxe Jewels',
    url: 'https://luxejewels.com',
    logo: 'https://luxejewels.com/logo.png',
    description: 'Luxury jewellery store crafting timeless elegance since 1995.',
    sameAs: [
      'https://www.facebook.com/luxejewels',
      'https://www.instagram.com/luxejewels',
      'https://www.twitter.com/luxejewels',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Luxury Avenue',
      addressLocality: 'Premium City',
      addressRegion: 'PC',
      postalCode: '12345',
      addressCountry: 'US',
    },
    telephone: '+1-555-123-4567',
    email: 'hello@luxejewels.com',
  }
}

export function getLocalBusinessStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Luxe Jewels',
    image: 'https://luxejewels.com/logo.png',
    '@id': 'https://luxejewels.com',
    url: 'https://luxejewels.com',
    telephone: '+1-555-123-4567',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Luxury Avenue',
      addressLocality: 'Premium City',
      addressRegion: 'PC',
      postalCode: '12345',
      addressCountry: 'US',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:00',
      closes: '18:00',
    },
    sameAs: [
      'https://www.facebook.com/luxejewels',
      'https://www.instagram.com/luxejewels',
      'https://www.twitter.com/luxejewels',
    ],
    priceRange: '$$$$',
  }
}
