'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Product } from '@/lib/mock-products'
import { useCart } from '@/lib/cart-context'
import { Button } from '@/components/ui/button'
import { ShoppingCart, Heart, Star } from 'lucide-react'

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isAdded, setIsAdded] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart(product)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group h-full"
    >
      <Link href={`/products/${product.id}`}>
        <div className="h-full rounded-xl border border-border bg-card hover:border-border/60 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 flex flex-col">
          {/* Image Container */}
          <div className="relative h-64 w-full overflow-hidden bg-muted">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {/* Discount Badge */}
            {discountPercent > 0 && (
              <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-lg text-sm font-bold">
                -{discountPercent}%
              </div>
            )}
            {/* Stock Status */}
            {product.stock <= 0 && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="text-white font-semibold">Out of Stock</span>
              </div>
            )}
            {/* Favorite Button */}
            <button
              onClick={(e) => {
                e.preventDefault()
                setIsFavorite(!isFavorite)
              }}
              className="absolute top-4 left-4 p-2 rounded-full bg-background/80 backdrop-blur hover:bg-background transition-colors"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  isFavorite ? 'fill-accent text-accent' : 'text-foreground/60'
                }`}
              />
            </button>
          </div>

          {/* Content */}
          <div className="flex flex-col flex-grow p-4">
            {/* Category */}
            <p className="text-xs font-semibold text-primary/70 uppercase tracking-wide mb-2">
              {product.category}
            </p>

            {/* Product Name */}
            <h3 className="font-semibold text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center space-x-2 mb-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? 'fill-accent text-accent'
                        : 'text-muted-foreground'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-foreground/60">
                ({product.reviews})
              </span>
            </div>

            {/* Description */}
            <p className="text-sm text-foreground/60 line-clamp-2 mb-4 flex-grow">
              {product.description}
            </p>

            {/* Price */}
            <div className="flex items-baseline space-x-2 mb-4">
              <span className="text-lg font-bold text-foreground">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-foreground/40 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Add to Cart Button */}
            <motion.div
              whileTap={{ scale: 0.98 }}
              onClick={(e) => {
                e.preventDefault()
                handleAddToCart()
              }}
            >
              <Button
                className={`w-full rounded-lg font-semibold transition-all ${
                  isAdded
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-primary hover:bg-primary/90 text-primary-foreground'
                }`}
                disabled={!product.inStock}
              >
                {isAdded ? (
                  <span className="flex items-center justify-center space-x-2">
                    <span>✓</span>
                    <span>Added</span>
                  </span>
                ) : (
                  <span className="flex items-center justify-center space-x-2">
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </span>
                )}
              </Button>
            </motion.div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
