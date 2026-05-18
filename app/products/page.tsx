'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { mockProducts, categories } from '@/lib/mock-products'
import { ChevronDown, Search, Sliders } from 'lucide-react'

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [minRating, setMinRating] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured')
  const [showFilters, setShowFilters] = useState(false)

  const filteredProducts = useMemo(() => {
    let products = mockProducts

    // Filter by search query
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      products = products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      )
    }

    // Filter by category
    if (selectedCategory) {
      products = products.filter(p => p.category === selectedCategory)
    }

    // Filter by price range
    products = products.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])

    // Filter by rating
    products = products.filter(p => p.rating >= minRating)

    // Sort
    switch (sortBy) {
      case 'price-low':
        products = [...products].sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        products = [...products].sort((a, b) => b.price - a.price)
        break
      case 'rating':
        products = [...products].sort((a, b) => b.rating - a.rating)
        break
      default:
        // featured (original order)
        break
    }

    return products
  }, [selectedCategory, priceRange, minRating, searchQuery, sortBy])

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="border-b border-border/40 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Our Products
              </h1>
              <p className="text-foreground/60">
                Explore our {filteredProducts.length} products across {categories.length} categories
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <div className={`${showFilters ? 'block' : 'hidden'} lg:block lg:col-span-1`}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6 sticky top-24"
              >
                {/* Search in Filters */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                    <Search className="w-4 h-4" />
                    <span>Search</span>
                  </h3>
                  <Input
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="rounded-lg"
                  />
                </div>

                {/* Categories */}
                <div className="border-t border-border/40 pt-6">
                  <h3 className="font-semibold text-foreground mb-3">Categories</h3>
                  <div className="space-y-2">
                    <Button
                      variant={selectedCategory === '' ? 'default' : 'ghost'}
                      className="w-full justify-start rounded-lg"
                      onClick={() => setSelectedCategory('')}
                    >
                      All Categories
                    </Button>
                    {categories.map(category => (
                      <Button
                        key={category}
                        variant={selectedCategory === category ? 'default' : 'ghost'}
                        className="w-full justify-start rounded-lg"
                        onClick={() => setSelectedCategory(category)}
                      >
                        {category}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="border-t border-border/40 pt-6">
                  <h3 className="font-semibold text-foreground mb-4">Price Range</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-foreground/60 mb-2 block">
                        Min: ${priceRange[0]}
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="2000"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                        className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-foreground/60 mb-2 block">
                        Max: ${priceRange[1]}
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="2000"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                        className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* Rating Filter */}
                <div className="border-t border-border/40 pt-6">
                  <h3 className="font-semibold text-foreground mb-3">Min Rating</h3>
                  <div className="space-y-2">
                    {[0, 4, 4.5, 5].map(rating => (
                      <Button
                        key={rating}
                        variant={minRating === rating ? 'default' : 'ghost'}
                        className="w-full justify-start rounded-lg"
                        onClick={() => setMinRating(rating)}
                      >
                        {rating === 0 ? 'All Ratings' : `${rating}+ Stars`}
                      </Button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              {/* Toolbar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8"
              >
                <p className="text-foreground/60">
                  Showing <span className="font-semibold text-foreground">{filteredProducts.length}</span> products
                </p>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                  {/* Sort Dropdown */}
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                      className="appearance-none px-4 py-2 rounded-lg bg-background border border-border text-foreground cursor-pointer pr-10"
                    >
                      <option value="featured">Featured</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Highest Rated</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-foreground/60 pointer-events-none" />
                  </div>

                  {/* Mobile Filter Toggle */}
                  <Button
                    variant="outline"
                    className="lg:hidden rounded-lg"
                    onClick={() => setShowFilters(!showFilters)}
                  >
                    <Sliders className="w-4 h-4 mr-2" />
                    {showFilters ? 'Hide' : 'Show'} Filters
                  </Button>
                </div>
              </motion.div>

              {/* Products Grid */}
              {filteredProducts.length > 0 ? (
                <motion.div
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                >
                  {filteredProducts.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16"
                >
                  <p className="text-foreground/60 text-lg mb-4">
                    No products found matching your criteria
                  </p>
                  <Button
                    variant="outline"
                    className="rounded-lg"
                    onClick={() => {
                      setSelectedCategory('')
                      setPriceRange([0, 2000])
                      setMinRating(0)
                      setSearchQuery('')
                    }}
                  >
                    Clear Filters
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
