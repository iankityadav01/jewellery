import { NextRequest, NextResponse } from 'next/server'
import { products, productsByCategory } from '@/lib/product-data'
import { ProductFilter } from '@/lib/types'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const sortBy = searchParams.get('sortBy')
    const limit = parseInt(searchParams.get('limit') || '12')
    const offset = parseInt(searchParams.get('offset') || '0')

    let filteredProducts = [...products]

    // Filter by category
    if (category && category !== 'all') {
      filteredProducts = productsByCategory[category as keyof typeof productsByCategory] || []
    }

    // Search
    if (search) {
      filteredProducts = filteredProducts.filter(
        p =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.description.toLowerCase().includes(search.toLowerCase())
      )
    }

    // Sort
    if (sortBy === 'price-asc') {
      filteredProducts.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      filteredProducts.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating') {
      filteredProducts.sort((a, b) => b.rating - a.rating)
    } else if (sortBy === 'newest') {
      filteredProducts.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
    }

    // Pagination
    const paginatedProducts = filteredProducts.slice(offset, offset + limit)

    return NextResponse.json({
      success: true,
      data: paginatedProducts,
      total: filteredProducts.length,
      limit,
      offset,
    })
  } catch (error) {
    console.error('[API] Error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
