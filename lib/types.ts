// Product Types
export interface Product {
  id: string | number
  name: string
  price: number
  originalPrice?: number
  description: string
  category: 'rings' | 'necklaces' | 'bracelets' | 'earrings'
  image?: string
  images?: string[]
  rating: number
  reviews: number
  inStock: boolean
  features: string[]
  specifications: Record<string, string>
  sku?: string
  weight?: string
  isFeatured?: boolean
  isNew?: boolean
}

// Cart Types
export interface CartItem {
  id: string | number
  product: Product
  quantity: number
  addedAt: Date
}

export interface Cart {
  items: CartItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
}

// User Types
export interface User {
  id: string
  email: string
  name: string
  phone?: string
  address?: Address
  favorites?: (string | number)[]
  orders?: Order[]
  createdAt: Date
}

export interface Address {
  street: string
  city: string
  state: string
  postalCode: string
  country: string
}

// Order Types
export interface Order {
  id: string
  userId: string
  items: CartItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
  deliveryAddress: Address
  createdAt: Date
  estimatedDelivery?: Date
}

// Category Types
export interface Category {
  id: string
  name: string
  description: string
  slug: string
  image?: string
  products?: Product[]
}

// Review Types
export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  rating: number
  title: string
  content: string
  verified: boolean
  helpfulCount: number
  createdAt: Date
}

// Filter Types
export interface ProductFilter {
  category?: string
  priceMin?: number
  priceMax?: number
  rating?: number
  inStock?: boolean
  sortBy?: 'price-asc' | 'price-desc' | 'rating' | 'newest'
  search?: string
}
